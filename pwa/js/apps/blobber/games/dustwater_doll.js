// Written by tools/port_blobber.py from the Python Blobber's dustwater_doll.py: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $d, $eq, $f, $get, $in, $mod, $modn, $mul, $or, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, box, ellipse, flare, legs, mirror, shade, blend, Dress, look_of, figure_hook, held, blade, haft, clothes, pads, dome, shoes, greaves, WOOD, STEEL, BRIGHT, IRON, GOLD, BLACK, mix, rgb, LOOKS, SKINS, ODD, HAIRS, BEASTS, make, beast, plant, android, spots, eyes, natural_armor, quickness, thermal_vision, night_vision, echolocation, regeneration, increased_str, increased_dex, gigantism, combat_empathy, mental_barrier, rad_resist, toxic_blood, plant_bark, photosynthesis, android_frame, beams, third_eye, sonic, venom, dust, thorns, spores, swollen, dread, floating, healing, adjusted, screen, lantern, keen, homing, flicker, MUTATIONS, UNDER, leathers, tyres, scrapmail, riotgear, combat, ARMOUR, gun, WEAPONS, weapon, kit, DRESS, dress, backdrop, figure;
  math = $req("math");
  $M.math = math;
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
  shoes = $req("figures").shoes;
  greaves = $req("figures").greaves;
  WOOD = $req("figures").WOOD;
  STEEL = $req("figures").STEEL;
  BRIGHT = $req("figures").BRIGHT;
  IRON = $req("figures").IRON;
  GOLD = $req("figures").GOLD;
  BLACK = $req("figures").BLACK;
  $M.Dress = Dress;
  $M.look_of = look_of;
  $M.figure_hook = figure_hook;
  $M.held = held;
  $M.blade = blade;
  $M.haft = haft;
  $M.clothes = clothes;
  $M.pads = pads;
  $M.dome = dome;
  $M.shoes = shoes;
  $M.greaves = greaves;
  $M.WOOD = WOOD;
  $M.STEEL = STEEL;
  $M.BRIGHT = BRIGHT;
  $M.IRON = IRON;
  $M.GOLD = GOLD;
  $M.BLACK = BLACK;
  mix = $req("gfx").mix;
  rgb = $req("gfx").rgb;
  $M.mix = mix;
  $M.rgb = rgb;
  LOOKS = $d([["Rook", "Brawler"], $d(["man", true, "skin", "#dca880", "hair", "#22202a", "hairdo", "short", "beard", "#22202a", "eyes", "#6a3a22"]), ["Tusk", "Brawler"], $d(["man", true, "beast", "boar", "skin", "#8a6248", "eyes", "#c89020"]), ["Bolt", "Tinker"], $d(["man", true, "skin", "#b4c0cc", "eyes", "#40d8f0"]), ["Vesper", "Gunner"], $d(["man", false, "skin", "#c8a8c8", "hair", "#4a2c6c", "hairdo", "ponytail", "eyes", "#e0b020"]), ["Sorrel", "Scout"], $d(["man", false, "skin", "#8ab858", "hair", "#b04a30", "bloom", "#f07040", "eyes", "#4a3010"]), ["Quill", "Scout"], $d(["man", true, "skin", "#a8c0b0", "hair", "#e8e4d8", "hairdo", "pixie", "eyes", "#3868d0"])]);
  $M.LOOKS = LOOKS;
  SKINS = ["#f8dcc4", "#f0c8a8", "#dca880", "#c08858", "#98603c", "#6a4028"];
  $M.SKINS = SKINS;
  ODD = ["#c8a8c8", "#a8c0b0", "#d89890", "#a0b4d0", "#c8c070", "#b0a090"];
  $M.ODD = ODD;
  HAIRS = ["#22202a", "#5a3420", "#8a3a1c", "#d8702c", "#e8c860", "#b0b0b8"];
  $M.HAIRS = HAIRS;
  BEASTS = $d(["boar", ["#8a6248", "#c89080", "flop", "curl"], "wolf", ["#80848e", "#d0d0d0", "point", "brush"], "cat", ["#d08a40", "#f4e0c0", "point", "long"], "bear", ["#6a4630", "#b08a64", "round", "stub"], "rat", ["#8c8078", "#d8b8b0", "round", "long"], "lizard", ["#6a9850", "#b8c880", "none", "thick"], "hare", ["#b09878", "#f0e4d0", "tall", "stub"]]);
  $M.BEASTS = BEASTS;
  make = (c, rng, man = null) => {
    let big, look;
    if ((man == null)) {
      man = (rng.random() < 0.5);
    }
    big = ($in("gigantism", c.traits) || $in("increased_str", c.traits));
    look = $d(["man", man, "skin", rng.choice(SKINS), "hair", rng.choice(HAIRS), "eyes", rng.choice(["#6a3a22", "#3868d0", "#2a8a4a", "#707888"]), "hairdo", rng.choice(($T(man) ? ["short", "bald", "pixie"] : ["long", "bob", "ponytail", "braids", "pixie"]))]);
    $set(look, "build", ($in("gigantism", c.traits) ? "bigman" : (($T(big) || (c.cls === "Brawler")) ? "mighty" : ($T(man) ? "man" : "athletic"))));
    if ((c.race === "Mutant Human")) {
      $set(look, "skin", rng.choice(ODD));
    } else if ((c.race === "Mutant Animal")) {
      $set(look, "beast", rng.choice($b.sorted(BEASTS, null, null)));
      look.update($d(["skin", $get($get(BEASTS, $get(look, "beast")), 0), "man", true, "hairdo", "bald", "eyes", rng.choice(["#c89020", "#6a3a22", "#50a040"])]));
    } else if ((c.race === "Mutant Plant")) {
      look.update($d(["skin", rng.choice(["#8ab858", "#6aa870", "#b0b860"]), "hair", rng.choice(["#3a7a30", "#5a9030", "#b04a30"]), "bloom", rng.choice(["#f070a0", "#f0d040", "#f4f0f0", "#9060e0"]), "hairdo", "bald", "eyes", "#4a3010"]));
    } else if ((c.race === "Android")) {
      look.update($d(["skin", rng.choice(["#b4c0cc", "#d8d4c8", "#c0a070"]), "hairdo", "bald", "hair", "#58626e", "eyes", rng.choice(["#40d8f0", "#ff6040", "#70f070"])]));
    } else if (($T(man) && (rng.random() < 0.4))) {
      $set(look, "beard", $get(look, "hair"));
    }
    return look;
  };
  $M.make = make;
  beast = (d, look) => {
    let kind, fur, pale, ears, tail, dark, long_, ear, y;
    kind = $get(look, "beast");
    {
      const $1 = $get(BEASTS, kind);
      const $2 = $u($1);
      fur = $2[0];
      pale = $2[1];
      ears = $2[2];
      tail = $2[3];
    }
    fur = $get(look, "skin");
    dark = shade(fur, 0.65);
    d.skip("face", $bits("|", box(14, 10, 25, 10), box(13, 15, 26, 18)));
    d.put("skin", ellipse(20, 12, 7.8, 8), fur);
    long_ = (kind === "wolf" || kind === "lizard" || kind === "rat");
    d.put("face", ellipse(20, 17.5, 4.6, ($T(long_) ? 4 : 3.2)), pale);
    d.put("face", box(18, 15, 21, 16), "#2a1e22");
    d.put("face", box(17, 19, 22, 19), dark);
    if ((kind === "boar")) {
      d.put("face", box(17, 14, 22, 17), "#d8988c");
      d.put("face", new $S([[18, 15], [21, 15], [18, 16], [21, 16]]), "#5a2c2c");
      d.put("beard", mirror($bits("|", box(14, 13, 14, 18), new $S([[15, 18], [16, 19]]))), "#fff4d8");
      d.put("hairfront", $bits("|", box(18, 1, 21, 7), new $S([[17, 4], [22, 4]])), dark);
    } else if ((kind === "cat" || kind === "rat" || kind === "hare")) {
      d.put("face", mirror(new $S([[13, 16], [14, 16], [13, 18], [14, 18]])), "#f4f0e8");
      if ((kind !== "cat")) {
        d.put("face", box(19, 19, 20, 21), "#fffbe8");
      }
    } else if ((kind === "lizard")) {
      d.put("face", mirror(new $S([[17, 20], [19, 20]])), "#fffbe8");
      for (let $3 = 3, $3e = 12; $3 < $3e; $3 += 3) {
        y = $3;
        d.put("hairfront", box(19, y, 20, (y + 1)), "#d0a030");
      }
    } else if ((kind === "wolf")) {
      d.put("face", mirror(new $S([[17, 20], [17, 21]])), "#fffbe8");
    }
    if ((ears === "point")) {
      ear = (() => {
        const $r = new $S();
        let y, x;
        for (let $5 = 1, $5e = 9; $5 < $5e; $5 += 1) {
          y = $5;
          for (let $6 = 11, $6e = 18; $6 < $6e; $6 += 1) {
            x = $6;
            if (!((Math.abs((x - 13.5)) <= (y / 2.2)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
    } else if ((ears === "round")) {
      ear = ellipse(12, 6, 3.8, 3.8);
    } else if ((ears === "tall")) {
      ear = box(13, 1, 16, 8);
    } else if ((ears === "flop")) {
      ear = ellipse(11, 9, 3, 4);
    } else {
      ear = new $S();
    }
    d.put("ears", mirror(ear), fur);
    d.put("ears", mirror((($7) => {
      const $r = new $S();
      let x, y;
      for (const $8 of $7) {
        const $9 = $u($8);
        x = $9[0];
        y = $9[1];
        if (!((($10) => {
          let i, j;
          for (const $11 of $10) {
            const $12 = $u($11);
            i = $12[0];
            j = $12[1];
            if (!($in([$add(x, i), $add(y, j)], ear))) return false;
          }
          return true;
        })([[1, 0], [-1, 0], [0, 1], [0, -1]]))) continue;
        $r.add([x, y]);
      }
      return $r;
    })(ear)), pale);
    d.put("behind", $get($d(["curl", $sub(ellipse(32, 45, 3.4, 3.4), ellipse(32, 45, 1.6, 1.6)), "brush", ellipse(32, 52, 3.6, 9), "long", $bits("|", $bits("|", box(31, 40, 32, 58), box(32, 58, 37, 59)), box(36, 52, 37, 59)), "stub", ellipse(30, 45, 2.6, 2.6), "thick", (() => {
      const $r = new $S();
      let y, x;
      for (let $14 = 42, $14e = 69; $14 < $14e; $14 += 1) {
        y = $14;
        for (let $15 = (27 + Math.floor((y - 42) / 4)), $15e = (34 + Math.floor((y - 42) / 7)); $15 < $15e; $15 += 1) {
          x = $15;
          $r.add([x, y]);
        }
      }
      return $r;
    })()]), tail), (((tail !== "stub") || (kind !== "hare")) ? fur : "#ffffff"));
    d.skip("boots", box(0, 60, 39, 71));
    d.skip("legs", box(0, 59, 39, 71));
    d.put("body", shoes(1), fur);
    d.put("body", (($16) => {
      const $r = new $S();
      let x;
      for (const $17 of $16) {
        x = $17;
        $r.add([x, 69]);
      }
      return $r;
    })([15, 17, 22, 24]), "#f0e8d8");
    return null;
  };
  $M.beast = beast;
  plant = (d, look) => {
    let leaf, k, cx, cy, i, j, side, root, x, y;
    leaf = $get(look, "hair");
    d.skip("face", new $S([[15, 16], [24, 16]]));
    { let $18n = 0; for (const $18 of [[11, 10], [28, 10], [13, 6], [26, 6], [20, 5], [10, 16], [29, 16]]) {
      k = $18n++;
      const $19 = $u($18);
      cx = $19[0];
      cy = $19[1];
      d.put("hairback", ellipse(cx, cy, 4, 4.4), ($modn(k, 2) ? leaf : shade(leaf, 1.25)));
    } }
    d.put("hairfront", $bits("|", box(14, 4, 25, 6), new $S([[15, 7], [18, 7], [21, 7], [24, 7], [14, 8], [25, 8]])), leaf);
    for (const $20 of [[-2, 0], [2, 0], [0, -2], [0, 2]]) {
      const $21 = $u($20);
      i = $21[0];
      j = $21[1];
      d.put("ears", ellipse((26 + i), (5 + j), 1.8, 1.8), look.get("bloom", "#f070a0"));
    }
    d.put("ears", box(25, 4, 26, 5), "#fff0a0");
    for (const $22 of [-1, 1]) {
      side = $22;
      for (const $23 of d.fig.arm(side, 32, 45)) {
        const $24 = $u($23);
        x = $24[0];
        y = $24[1];
        if (($mod($add($mul(x, side), y), 5) === 0)) {
          d.put("gloves", new $S([[x, y]]), shade(leaf, 0.8));
        }
      }
    }
    d.skip("boots", box(0, 60, 39, 71));
    d.skip("legs", box(0, 60, 39, 71));
    root = "#7a5a38";
    d.put("body", $bits("|", legs(62, 67), shoes(1)), root);
    d.put("body", mirror($bits("|", $bits("|", box(10, 69, 14, 69), box(12, 68, 14, 68)), new $S([[9, 70], [18, 70], [16, 70]]))), root);
    return null;
  };
  $M.plant = plant;
  android = (d, look) => {
    let f, seam, glow, y;
    f = d.fig;
    seam = shade(d.skin, 0.55);
    glow = $get(look, "eyes");
    d.skip("face", box(12, 10, 27, 18));
    d.put("face", box(14, 11, 25, 14), "#1c242c");
    d.put("face", $bits("|", box(16, 12, 17, 13), box(22, 12, 23, 13)), glow);
    d.put("face", new $S([[17, 17], [19, 17], [20, 17], [22, 17]]), seam);
    d.put("face", $bits("|", box(19, 4, 19, 9), mirror(new $S([[13, 16], [14, 17], [15, 18]]))), seam);
    d.put("ears", mirror(box(12, 11, 12, 15)), seam);
    d.put("ears", box(28, 2, 28, 11), seam);
    d.put("glow", box(27, 1, 28, 2), glow);
    for (const $25 of [20, 22]) {
      y = $25;
      d.put("body", box(18, y, 21, y), seam);
    }
    d.skip("suit", box(0, 0, 39, 71));
    d.put("suit", $bits("|", f.torso(23, 43), f.arms(24, 45)), d.skin);
    d.put("suit", $bits("|", f.arms(34, 35), f.torso(35, 35)), seam);
    d.put("suit", ellipse(20, 29, 3, 3), seam);
    d.put("suit", ellipse(20, 29, 2, 2), glow);
    d.skip("boots", box(0, 0, 39, 71));
    d.put("boots", $bits("|", legs(57, 67), shoes()), shade(d.skin, 0.85));
    d.put("boots", legs(57, 58, 1), seam);
    return null;
  };
  $M.android = android;
  spots = (qs) => {
    let out, x, y;
    out = new $S();
    for (const $26 of qs) {
      const $27 = $u($26);
      x = $27[0];
      y = $27[1];
      out = $bits("|=", out, box(x, y, (x + 1), (y + 1)));
    }
    return out;
  };
  $M.spots = spots;
  eyes = $f((d, col, pupil = null, white = null) => {
    let ex;
    for (const $28 of [16, 22]) {
      ex = $28;
      d.put("ears", box((ex - 1), 11, (ex + 2), 14), ($T(white) ? white : col));
      d.put("ears", box(ex, 12, (ex + 1), 13), col);
      if ($T(pupil)) {
        d.put("ears", box(ex, 11, ex, 14), pupil);
      }
    }
    return null;
  }, ["d", "col", "pupil", "white"]);
  $M.eyes = eyes;
  natural_armor = (d) => {
    let f, col, side, x, y;
    f = d.fig;
    col = blend(shade(d.skin, 0.75), "#b0a080", 0.35);
    for (const $29 of [-1, 1]) {
      side = $29;
      for (const $30 of f.arm(side, 30, 43, 1)) {
        const $31 = $u($30);
        x = $31[0];
        y = $31[1];
        if (($mod(y, 4) !== 3)) {
          d.put("gloves", new $S([[x, y]]), col);
        }
      }
    }
    d.put("gloves", pads(f, 4.2), col);
    d.put("ears", mirror($bits("|", box(13, 5, 15, 8), box(13, 15, 14, 18))), col);
    return null;
  };
  $M.natural_armor = natural_armor;
  quickness = (d) => {
    let y;
    for (const $32 of [28, 36, 50, 58, 64]) {
      y = $32;
      d.put("aura", $bits("|", box(0, y, (5 + $mod(y, 3)), y), box((33 - $mod(y, 4)), (y + 3), 39, (y + 3))), "#e8f4ff");
    }
    return null;
  };
  $M.quickness = quickness;
  thermal_vision = (d) => {
    $K(eyes, null, [d, "#ffd040"], {white: "#d02818"});
    return null;
  };
  $M.thermal_vision = thermal_vision;
  night_vision = (d) => {
    $K(eyes, null, [d, "#f8e040"], {pupil: "#181008"});
    return null;
  };
  $M.night_vision = night_vision;
  echolocation = (d) => {
    let ear;
    ear = (() => {
      const $r = new $S();
      let y, x;
      for (let $34 = 0, $34e = 14; $34 < $34e; $34 += 1) {
        y = $34;
        for (let $35 = 3, $35e = 13; $35 < $35e; $35 += 1) {
          x = $35;
          if (!(((y >= ((12 - x) * 0.4)) && (x >= (3 + (Math.abs((y - 4)) * 0.7)))))) continue;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    d.put("ears", mirror(ear), shade(d.skin, 0.85));
    d.put("ears", mirror((($36) => {
      const $r = new $S();
      let x, y;
      for (const $37 of $36) {
        const $38 = $u($37);
        x = $38[0];
        y = $38[1];
        if (!((((5 < x) && (x < 11)) && $T($mod(y, 3)) && ((3 < y) && (y < 11))))) continue;
        $r.add([x, y]);
      }
      return $r;
    })(ear)), "#e0a0a0");
    return null;
  };
  $M.echolocation = echolocation;
  regeneration = (d) => {
    let x, y;
    for (const $39 of [[14, 8], [22, 16]]) {
      const $40 = $u($39);
      x = $40[0];
      y = $40[1];
      d.put("face", (() => {
        const $r = new $S();
        let k;
        for (let $42 = 0, $42e = 3; $42 < $42e; $42 += 1) {
          k = $42;
          $r.add([(x + k), (y + k)]);
        }
        return $r;
      })(), "#ff9098");
    }
    x = d.sx;
    d.put("gloves", (() => {
      const $r = new $S();
      let k;
      for (let $44 = 0, $44e = 10; $44 < $44e; $44 += 1) {
        k = $44;
        $r.add([((x - 1) + $modn(k, 3)), (32 + k)]);
      }
      return $r;
    })(), "#ff9098");
    d.put("gloves", $bits("|", box((x - 1), 35, (x + 1), 35), box((x - 1), 39, (x + 1), 39)), "#ffe0d8");
    return null;
  };
  $M.regeneration = regeneration;
  increased_str = (d) => {
    let f, side, arm;
    f = d.fig;
    for (const $45 of [-1, 1]) {
      side = $45;
      arm = (($46) => {
        const $r = new $S();
        let x, y;
        for (const $47 of $46) {
          const $48 = $u($47);
          x = $48[0];
          y = $48[1];
          $r.add([x, y]);
        }
        return $r;
      })(f.arm(side, 25, 43, 2));
      d.put("gloves", arm, d.skin);
      d.put("gloves", (($49) => {
        const $r = new $S();
        let x, y;
        for (const $50 of $49) {
          const $51 = $u($50);
          x = $51[0];
          y = $51[1];
          if (!((y === 32 || y === 33))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(arm), shade(d.skin, 0.75));
    }
    return null;
  };
  $M.increased_str = increased_str;
  increased_dex = (d) => {
    let path, x0, y0, x1, y1, k, x, y;
    path = [[27, 43], [29, 46], [31, 50], [32, 54], [32, 58], [31, 62], [32, 65], [35, 66], [37, 64], [37, 61]];
    for (const $52 of $b.zip(path, $slice(path, 1))) {
      const $53 = $u($52);
      const $54 = $u($53[0]);
      x0 = $54[0];
      y0 = $54[1];
      const $55 = $u($53[1]);
      x1 = $55[0];
      y1 = $55[1];
      for (let $56 = 0, $56e = 5; $56 < $56e; $56 += 1) {
        k = $56;
        x = $b.round((x0 + ($mul($sub(x1, x0), k) / 4)));
        y = $b.round((y0 + ($mul($sub(y1, y0), k) / 4)));
        d.put("behind", box(x, y, (x + 1), (y + 1)), shade(d.skin, 0.9));
      }
    }
    return null;
  };
  $M.increased_dex = increased_dex;
  gigantism = (d) => {
    let f;
    f = d.fig;
    d.put("gloves", $bits("|", $bits("|", $bits("|", pads(f, 5, 26), f.arms(26, 46, 2)), ellipse(d.hx, 46, 4.2, 3.6)), ellipse((d.sx + 1), 46, 4.2, 3.6)), d.skin);
    d.put("boots", $bits("|", box(10, 66, 18, 69), box(21, 66, 29, 69)), d.skin);
    return null;
  };
  $M.gigantism = gigantism;
  combat_empathy = (d) => {
    d.put("ears", mirror(new $S([[14, 4], [13, 3], [12, 2], [11, 1], [10, 1], [9, 2]])), shade(d.skin, 0.7));
    d.put("glow", mirror(box(8, 2, 9, 3)), "#ffb0e0");
    return null;
  };
  $M.combat_empathy = combat_empathy;
  mental_barrier = (d) => {
    d.put("hairfront", ellipse(20, 6, 7.4, 4), blend(d.skin, "#fff4e0", 0.55));
    d.put("hairfront", box(13, 8, 26, 9), shade(d.skin, 0.7));
    d.put("hairfront", $bits("|", $bits("|", box(16, 4, 16, 7), box(20, 3, 20, 7)), box(23, 4, 23, 7)), shade(d.skin, 0.8));
    return null;
  };
  $M.mental_barrier = mental_barrier;
  rad_resist = (d) => {
    d.put("glow", spots([[14, 16], [24, 7], [(d.hx - 1), 38], [d.sx, 34]]), "#a0ff50");
    d.put("glow", $bits("|", box(23, 17, 23, 17), new $S([[15, 6]])), "#a0ff50");
    return null;
  };
  $M.rad_resist = rad_resist;
  toxic_blood = (d) => {
    let col, x, s;
    col = "#7a3cb0";
    d.put("ears", new $S([[14, 13], [14, 14], [15, 15], [15, 16], [16, 17], [14, 17], [25, 14], [25, 15], [24, 16], [24, 17], [18, 20], [18, 21], [21, 21], [21, 22]]), col);
    for (const $57 of [[d.hx, 1], [d.sx, -1]]) {
      const $58 = $u($57);
      x = $58[0];
      s = $58[1];
      d.put("gloves", (() => {
        const $r = new $S();
        let k;
        for (let $60 = 0, $60e = 11; $60 < $60e; $60 += 1) {
          k = $60;
          $r.add([$add(x, $mul($modn(Math.floor(k / 2), 2), s)), (33 + k)]);
        }
        return $r;
      })(), col);
    }
    return null;
  };
  $M.toxic_blood = toxic_blood;
  plant_bark = (d) => {
    let f, bark, dark, px, where;
    f = d.fig;
    { const $61 = "#7a5634", $62 = "#4e3620";
      bark = $61;
      dark = $62;
    }
    for (const $63 of [[f.arms(27, 45), "gloves"], [legs(46, 67), "boots"], [box(18, 19, 21, 23), "body"]]) {
      const $64 = $u($63);
      px = $64[0];
      where = $64[1];
      d.put(where, (($65) => {
        const $r = new $D();
        let x, y;
        for (const $66 of $65) {
          const $67 = $u($66);
          x = $67[0];
          y = $67[1];
          $r.set([x, y], (($modn(($mul(x, 3) + Math.floor(y / 5)), 4) === 0) ? dark : bark));
        }
        return $r;
      })(px));
    }
    d.put("face", (($68) => {
      const $r = new $D();
      let x, y;
      for (const $69 of $68) {
        const $70 = $u($69);
        x = $70[0];
        y = $70[1];
        if (!(((Math.abs((x - 19.5)) > 4.6) || (y > 18)))) continue;
        $r.set([x, y], (($modn((x + Math.floor(y / 4)), 3) === 0) ? dark : bark));
      }
      return $r;
    })(ellipse(20, 13, 6.5, 7.5)));
    return null;
  };
  $M.plant_bark = plant_bark;
  photosynthesis = (d) => {
    let cx, cy, a, px;
    for (const $71 of [[5, 24, 1], [34, 24, -1], [7, 13, 1], [32, 13, -1]]) {
      const $72 = $u($71);
      cx = $72[0];
      cy = $72[1];
      a = $72[2];
      px = (($73) => {
        const $r = new $S();
        let x, y;
        for (const $74 of $73) {
          const $75 = $u($74);
          x = $75[0];
          y = $75[1];
          if (!(($b.abs($add($sub(x, cx), $mul(a, $sub(y, cy)))) < 7))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(ellipse(cx, cy, 6, 6.5));
      d.put("behind", px, "#58b040");
      d.put("behind", (($76) => {
        const $r = new $S();
        let x, y;
        for (const $77 of $76) {
          const $78 = $u($77);
          x = $78[0];
          y = $78[1];
          if (!($eq($sub(x, cx), $mul(a, $sub(y, cy))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), "#b8f080");
    }
    return null;
  };
  $M.photosynthesis = photosynthesis;
  android_frame = (d) => {
    let f;
    f = d.fig;
    d.put("suit", mirror(new $S([[((20 - f.half(26)) + 1), 26], [((20 - f.half(40)) + 1), 40]])), BLACK);
    return null;
  };
  $M.android_frame = android_frame;
  beams = (d, col, core) => {
    $K(eyes, null, [d, core], {white: col});
    d.put("glow", mirror($bits("|", box(9, 12, 12, 12), box(6, 13, 10, 13))), col);
    return null;
  };
  $M.beams = beams;
  third_eye = $f((d, col, shut = false) => {
    if ($T(shut)) {
      d.put("glow", $bits("|", box(18, 7, 21, 7), new $S([[17, 6], [22, 6]])), col);
    } else {
      d.put("glow", $bits("|", box(17, 6, 22, 7), box(18, 5, 21, 8)), "#f8fff0");
      d.put("glow", box(19, 5, 20, 8), col);
      d.put("glow", box(19, 6, 20, 7), "#102008");
    }
    return null;
  }, ["d", "col", "shut"]);
  $M.third_eye = third_eye;
  sonic = (d) => {
    let r, x, y;
    d.put("beard", ellipse(20, 18, 2.6, 2.4), "#5a1420");
    for (const $79 of [11, 15]) {
      r = $79;
      for (const $80 of $sub(ellipse(20, 18, r, r), ellipse(20, 18, (r - 1), (r - 1)))) {
        const $81 = $u($80);
        x = $81[0];
        y = $81[1];
        if ((Math.abs((y - 18)) < $mul(r, 0.5))) {
          d.put("aura", new $S([[x, y]]), "#c0e0ff");
        }
      }
    }
    return null;
  };
  $M.sonic = sonic;
  venom = (d) => {
    d.put("beard", new $S([[18, 18], [21, 18], [18, 19], [21, 19]]), "#ffffff");
    d.put("beard", new $S([[18, 20], [18, 21], [21, 20], [21, 21], [21, 22], [18, 24]]), "#90e030");
    return null;
  };
  $M.venom = venom;
  dust = (d) => {
    let k, a;
    for (let $82 = 0, $82e = 60; $82 < $82e; $82 += 1) {
      k = $82;
      a = (k * 0.42);
      d.put("aura", new $S([[Math.trunc((19.5 + ((8 + (k / 6)) * math.cos(a)))), Math.trunc(((69 - (k * 0.45)) + (2 * math.sin(a))))]]), "#d8a860");
    }
    return null;
  };
  $M.dust = dust;
  thorns = (d) => {
    let f, y, x;
    f = d.fig;
    for (const $83 of [25, 29, 33, 37, 41]) {
      y = $83;
      x = $b.min((($84) => {
        const $r = [];
        let q, r;
        for (const $85 of $84) {
          const $86 = $u($85);
          q = $86[0];
          r = $86[1];
          $r.push(q);
        }
        return $r;
      })(f.arm(-1, y, y)));
      d.put("gloves", mirror(new $S([[(x - 1), y], [(x - 2), (y - 1)], [x, y]])), "#e0c878");
    }
    return null;
  };
  $M.thorns = thorns;
  spores = (d) => {
    let side, q, y, r, x;
    for (const $87 of [0, 1]) {
      side = $87;
      for (const $88 of [[9, 23, 2.6], [13, 22, 2], [6, 27, 2]]) {
        const $89 = $u($88);
        q = $89[0];
        y = $89[1];
        r = $89[2];
        x = ((side === 0) ? q : (40 - q));
        d.put("belt", ellipse(x, y, r, r), "#e8d8a0");
        d.put("belt", new $S([[$b.int(x), ($b.int(y) - 1)]]), "#a07840");
      }
    }
    d.put("glow", new $S([[3, 18], [6, 14], [2, 10], [9, 11], [36, 18], [33, 13], [37, 9], [30, 10], [34, 4], [5, 4]]), "#e8e070");
    return null;
  };
  $M.spores = spores;
  swollen = (d) => {
    d.put("hairfront", ellipse(20, 7, 9.4, 6), d.skin);
    d.put("hairfront", new $S([[13, 4], [14, 5], [14, 6], [15, 7], [16, 2], [17, 3], [17, 4], [24, 2], [23, 3], [23, 4], [24, 5], [26, 5], [25, 6]]), "#b060c8");
    return null;
  };
  $M.swollen = swollen;
  dread = (d) => {
    let px;
    px = $bits("|", ellipse(25, 14, 13, 13), flare(24, 60, 17, 12, 25));
    px = $bits("|=", px, $bits("|", box(12, 0, 14, 6), box(35, 0, 37, 6)));
    d.put("aura", px, "#4a2c6c");
    d.put("aura", box(34, 12, 36, 12), "#ff6080");
    return null;
  };
  $M.dread = dread;
  floating = (d) => {
    let x, y, w, h, c;
    for (const $90 of [[2, 30, 2, 2, IRON], [35, 24, 2, 3, "#a86030"], [1, 12, 3, 1, STEEL], [34, 8, 3, 2, "#a86030"], [36, 48, 2, 2, STEEL]]) {
      const $91 = $u($90);
      x = $91[0];
      y = $91[1];
      w = $91[2];
      h = $91[3];
      c = $91[4];
      d.put("glow", box(x, y, $add(x, w), $add(y, h)), c);
      d.put("aura", box((x - 1), (y - 1), ($add(x, w) + 1), ($add(y, h) + 1)), "#a0a0ff");
    }
    return null;
  };
  $M.floating = floating;
  healing = (d) => {
    let x;
    x = d.sx;
    d.put("aura", ellipse((x + 0.5), 44, 6, 6), "#70f090");
    d.put("glow", $bits("|", box(x, 41, x, 47), box((x - 3), 44, (x + 3), 44)), "#d8ffe0");
    return null;
  };
  $M.healing = healing;
  adjusted = (d) => {
    let f;
    d.put("ears", new $S([[13, 12], [14, 11], [13, 16], [14, 17], [26, 12], [25, 11], [26, 16], [25, 17]]), "#60e8d0");
    f = d.fig;
    d.put("glow", $bits("|", f.arms(33, 33), f.arms(39, 39)), "#60e8d0");
    return null;
  };
  $M.adjusted = adjusted;
  screen = (d) => {
    let out;
    out = $sub(ellipse(20, 36, 19.5, 35.5), ellipse(20, 36, 18.2, 34.2));
    d.put("aura", (($92) => {
      const $r = new $S();
      let x, y;
      for (const $93 of $92) {
        const $94 = $u($93);
        x = $94[0];
        y = $94[1];
        if (!($T($mod($add(x, y), 3)))) continue;
        $r.add([x, y]);
      }
      return $r;
    })(out), "#80d0ff");
    return null;
  };
  $M.screen = screen;
  lantern = (d) => {
    let k, a;
    d.put("aura", $sub(ellipse(20, 12, 15, 13), ellipse(20, 12, 13, 11)), "#ffffc0");
    for (let $95 = 0, $95e = 12; $95 < $95e; $95 += 1) {
      k = $95;
      a = ((k * math.pi) / 6);
      d.put("aura", new $S([[Math.trunc((20 + (18 * math.cos(a)))), Math.trunc((13 + (15 * math.sin(a))))]]), "#ffff90");
    }
    return null;
  };
  $M.lantern = lantern;
  keen = (d) => {
    let ear;
    ear = ellipse(10, 13, 3.4, 5.4);
    d.put("ears", mirror(ear), d.skin);
    d.put("ears", mirror(ellipse(10, 13, 1.8, 3.4)), "#e0a090");
    return null;
  };
  $M.keen = keen;
  homing = (d) => {
    d.put("glow", box(19, 3, 20, 5), "#e04040");
    d.put("glow", box(19, 6, 20, 8), "#f4f4ff");
    d.put("glow", new $S([[18, 5], [21, 5], [18, 6], [21, 6]]), "#c0c8d8");
    return null;
  };
  $M.homing = homing;
  flicker = (d) => {
    let body, dx, col;
    body = new $S($get(d.layers, "skin"));
    for (const $96 of [[-8, "#d8c8f8"], [8, "#d8c8f8"], [-5, "#ffffff"], [5, "#ffffff"]]) {
      const $97 = $u($96);
      dx = $97[0];
      col = $97[1];
      d.put("aura", (($98) => {
        const $r = new $S();
        let x, y;
        for (const $99 of $98) {
          const $100 = $u($99);
          x = $100[0];
          y = $100[1];
          if (!($T($mod(y, 3)))) continue;
          $r.add([$add(x, dx), y]);
        }
        return $r;
      })(body), col);
    }
    return null;
  };
  $M.flicker = flicker;
  MUTATIONS = $d(["natural_armor", natural_armor, "quickness", quickness, "thermal_vision", thermal_vision, "night_vision", night_vision, "echolocation", echolocation, "regeneration", regeneration, "increased_str", increased_str, "increased_dex", increased_dex, "gigantism", gigantism, "combat_empathy", combat_empathy, "mental_barrier", mental_barrier, "rad_resist", rad_resist, "toxic_blood", toxic_blood, "plant_bark", plant_bark, "photosynthesis", photosynthesis, "android_frame", android_frame, "ERAY", ((d) => beams(d, "#ffe040", "#ffffff")), "SHRK", sonic, "OPTE", ((d) => beams(d, "#ff3030", "#ffc0a0")), "GAMA", ((d) => third_eye(d, "#50e020")), "POIS", venom, "TEMP", dust, "THRN", thorns, "SPOR", spores, "MTHR", swollen, "FSCR", dread, "TKIN", floating, "HEAL", healing, "BADJ", adjusted, "KDIR", screen, "PREC", ((d) => $K(third_eye, null, [d, "#ffe070"], {shut: true})), "LITE", lantern, "SENS", keen, "DIRN", homing, "TELE", flicker]);
  $M.MUTATIONS = MUTATIONS;
  UNDER = new $S(["increased_str", "gigantism", "plant_bark"]);
  $M.UNDER = UNDER;
  leathers = (d) => {
    let f;
    f = d.fig;
    d.put("over", $bits("|", $sub(f.torso(23, 41, 1), box(17, 23, 22, 41)), f.arms(24, 41)), "#6a4028");
    d.put("over", $bits("|", box(15, 23, 16, 28), box(23, 23, 24, 28)), "#8a5a3c");
    d.put("over", $bits("|", box(13, 36, 15, 36), box(24, 36, 26, 36)), STEEL);
    d.put("over", f.arms(40, 41), "#4a2c1c");
    return null;
  };
  $M.leathers = leathers;
  tyres = (d) => {
    let f, y, side, px, p;
    f = d.fig;
    for (const $101 of [25, 30, 35, 40]) {
      y = $101;
      px = f.torso(y, (y + 3), ((y === 25) ? 2 : 1));
      d.put("over", (($102) => {
        const $r = new $D();
        let x, q;
        for (const $103 of $102) {
          const $104 = $u($103);
          x = $104[0];
          q = $104[1];
          $r.set([x, q], (($mod($add(x, q), 3) === 0) ? "#54545e" : "#303038"));
        }
        return $r;
      })(px));
      d.put("over", f.torso((y + 4), (y + 4)), "#1c1c22");
    }
    for (const $105 of [0, 1]) {
      side = $105;
      p = ellipse(((20 - f.half(25)) - 1), 27, 5, 4.4);
      p = (($106) => {
        const $r = new $S();
        let x, y;
        for (const $107 of $106) {
          const $108 = $u($107);
          x = $108[0];
          y = $108[1];
          $r.add(((side === 0) ? [x, y] : [(39 - x), y]));
        }
        return $r;
      })(p);
      d.put("belt", (($109) => {
        const $r = new $D();
        let x, y;
        for (const $110 of $109) {
          const $111 = $u($110);
          x = $111[0];
          y = $111[1];
          $r.set([x, y], (($mod($add(x, y), 3) === 0) ? "#54545e" : "#303038"));
        }
        return $r;
      })(p));
    }
    d.put("boots", greaves(54, 59), "#303038");
    return null;
  };
  $M.tyres = tyres;
  scrapmail = (d) => {
    let f, cols, px;
    f = d.fig;
    cols = ["#8c96a0", "#a86030", "#6c7480", "#b08848", "#7c5040"];
    px = $bits("|", f.torso(24, 43, 1), flare(43, 49, (f.half(43) + 1), 10));
    d.put("over", (($112) => {
      const $r = new $D();
      let x, y;
      for (const $113 of $112) {
        const $114 = $u($113);
        x = $114[0];
        y = $114[1];
        $r.set([x, y], ((($mod(y, 5) === 0) && ($mod(x, 4) === 1)) ? BLACK : $get(cols, $modn((Math.floor(x / 4) + (Math.floor(y / 5) * 3)), 5))));
      }
      return $r;
    })(px));
    d.put("belt", pads(f, 4.4), "#a86030");
    d.put("belt", mirror(new $S([[((20 - f.half(25)) - 2), 25]])), STEEL);
    d.put("boots", greaves(58, 65), "#8c96a0");
    return null;
  };
  $M.scrapmail = scrapmail;
  riotgear = (d) => {
    let f, navy, pad;
    f = d.fig;
    { const $115 = "#2c3858", $116 = "#1a2036";
      navy = $115;
      pad = $116;
    }
    d.put("over", $bits("|", f.torso(23, 43, 1), f.arms(24, 43)), navy);
    d.put("belt", $sub(f.torso(25, 34), box(18, 25, 21, 26)), pad);
    d.put("belt", box(15, 29, 24, 31), "#e8ecf4");
    d.put("belt", (() => {
      const $r = new $S();
      let x;
      for (let $118 = 16, $118e = 24; $118 < $118e; $118 += 2) {
        x = $118;
        $r.add([x, 30]);
      }
      return $r;
    })(), pad);
    d.put("belt", pads(f, 4.2), pad);
    d.put("belt", f.arms(36, 40, 1), pad);
    d.put("legs", legs(45, 67), navy);
    d.put("boots", greaves(55, 65), pad);
    return null;
  };
  $M.riotgear = riotgear;
  combat = (d) => {
    let f, camo;
    f = d.fig;
    camo = (px) => {
      return (($119) => {
        const $r = new $D();
        let x, y;
        for (const $120 of $119) {
          const $121 = $u($120);
          x = $121[0];
          y = $121[1];
          $r.set([x, y], $get(["#5c6c40", "#48583a", "#7c7c50"], $modn((Math.trunc(((2 * math.sin($mul(x, 0.8))) + (2 * math.cos($mul(y, 0.7))))) + Math.floor($add(x, y) / 5)), 3)));
        }
        return $r;
      })(px);
    };
    d.put("legs", camo(legs(45, 67)));
    d.put("over", camo($bits("|", f.torso(23, 43, 1), f.arms(24, 43))));
    d.put("belt", camo(pads(f, 5)));
    d.put("belt", f.torso(26, 33, 0), "#3c4830");
    d.put("belt", $bits("|", box(14, 35, 17, 39), box(22, 35, 25, 39)), "#3c4830");
    d.put("belt", box(22, 27, 24, 28), "#e8e8e0");
    d.put("boots", camo(greaves(54, 60)));
    return null;
  };
  $M.combat = combat;
  ARMOUR = $d(["leathers", leathers, "tyres", tyres, "scrapmail", scrapmail, "riotgear", riotgear, "combat", combat]);
  $M.ARMOUR = ARMOUR;
  gun = (bottom, body, barrel, extra = []) => {
    return $add([[bottom, -1, 0, 2, "#7a5030"], [0, body, -1, 1, IRON], [(body + 1), barrel, 0, 0, "#444c58"]], $b.list(extra));
  };
  $M.gun = gun;
  WEAPONS = $d(["knife", [[-2, 2, 0, 0, WOOD], [3, 3, -1, 1, IRON], [4, 12, 0, 1, STEEL], [4, 14, 0, 0, BRIGHT]], "pipe", [[-4, 24, 0, 1, "#8c949c"], [19, 25, -1, 2, "#70787f"], [22, 22, -1, 2, "#a86030"]], "spear", [[-20, 26, 0, 0, "#a86030"], [8, 10, -1, 1, "#c8b890"], [27, 33, -1, 1, STEEL], [27, 36, 0, 0, BRIGHT]], "machete", [[-3, 2, 0, 1, "#302820"], [3, 22, -2, 1, STEEL], [3, 22, -2, -2, BRIGHT], [19, 24, -2, 0, STEEL]], "sledge", $add(haft(22, -14), [[19, 26, -4, 4, "#505862"], [19, 26, -4, -4, STEEL], [19, 26, 4, 4, STEEL]]), "vibro", blade(28, "#80f0ff", "#ffffff", BLACK, 1, BLACK), "revolver", [[-2, 2, 0, 2, "#7a5030"], [2, 6, -1, 1, IRON], [3, 5, -2, 2, STEEL], [7, 15, 0, 0, STEEL], [15, 15, 1, 1, STEEL]], "shotgun", gun(-9, 7, 24, [[8, 24, -1, 0, "#444c58"], [10, 15, -2, 1, "#7a5030"]]), "rifle", gun(-11, 14, 31, [[6, 13, 2, 3, BLACK], [12, 18, -1, 0, "#7a5030"]]), "laser", [[-2, 2, 0, 2, "#d8dce4"], [2, 8, -1, 2, "#d8dce4"], [3, 7, -2, -2, "#e05030"], [9, 14, 0, 0, "#8890a0"], [14, 16, -1, 1, "#ff4040"]], "flamer", gun(-6, 12, 25, [[0, 10, -5, -3, "#c04828"], [24, 26, -1, 1, "#444c58"]])]);
  $M.WEAPONS = WEAPONS;
  weapon = (d, iid) => {
    let x, u, y;
    if (!$T(iid)) {
      return null;
    }
    x = (d.hx - 3);
    if ((iid === "crossbow")) {
      d.put("held", held(d.hx, [[-8, 13, 0, 1, WOOD], [2, 18, 0, 0, STEEL]]));
      for (let $122 = -6, $122e = 7; $122 < $122e; $122 += 1) {
        u = $122;
        y = (29 + Math.floor(Math.abs(u) / 2));
        d.put("held", new $S([[(x + u), y], [(x + u), (y + 1)]]), "#a86030");
        d.put("held", new $S([[(x + u), (37 - Math.floor(Math.abs(u) / 2))]]), "#e8e4d8");
      }
      return null;
    }
    d.put("held", held(d.hx, $or(WEAPONS.get(iid), () => $get(WEAPONS, "pipe"))));
    if ((iid === "vibro")) {
      for (let $123 = 18, $123e = 40; $123 < $123e; $123 += 4) {
        y = $123;
        d.put("aura", new $S([[(x - 3), y], [(x + 3), (y + 2)]]), "#b0f8ff");
      }
    } else if ((iid === "flamer")) {
      d.put("glow", box((x - 1), 15, (x + 1), 17), "#ff8020");
      d.put("glow", new $S([[x, 13], [x, 14], [x, 16]]), "#ffe060");
    }
    return null;
  };
  $M.weapon = weapon;
  kit = (d, c) => {
    let f, glove, x, iid, k, a;
    f = d.fig;
    glove = c.equip.get("gloves");
    if ($T(glove)) {
      d.put("gloves", f.arms(39, 46, 1), "#d8a848");
      d.put("gloves", f.arms(39, 39, 1), "#8a5a28");
    }
    if ($T(c.equip.get("helm"))) {
      d.put("helm", dome(7, 8.6, 9), "#f0c020");
      d.put("helm", box(19, 1, 20, 7), "#fff0a0");
      d.put("helm", box(10, 8, 29, 9), "#d09c10");
    }
    weapon(d, c.equip.get("weapon"));
    if ($T(c.equip.get("weapon"))) {
      d.hand(($T(glove) ? "#d8a848" : null));
    }
    x = d.sx;
    iid = c.equip.get("shield");
    if ((iid === "riotshield")) {
      d.put("shield", box((x - 5), 26, (x + 6), 57), "#48586c");
      d.put("shield", (($124) => {
        const $r = new $D();
        let q, y;
        for (const $125 of $124) {
          const $126 = $u($125);
          q = $126[0];
          y = $126[1];
          $r.set([q, y], (($mod($add(q, y), 9) < 2) ? "#c8e4f0" : "#88a8bc"));
        }
        return $r;
      })(box((x - 4), 27, (x + 5), 56)));
      d.put("shield", box((x - 4), 42, (x + 5), 45), "#2c3858");
      d.put("shield", (() => {
        const $r = new $S();
        let q;
        for (let $128 = (x - 3), $128e = (x + 5); $128 < $128e; $128 += 2) {
          q = $128;
          $r.add([q, 43]);
        }
        return $r;
      })(), "#ffffff");
    } else if ($T(iid)) {
      d.put("shield", ellipse(x, 41, 6.5, 6.5), "#8c96a0");
      for (let $129 = 0, $129e = 6; $129 < $129e; $129 += 1) {
        k = $129;
        a = ((k * math.pi) / 3);
        d.put("shield", new $S([[Math.trunc((x + (4 * math.cos(a)))), Math.trunc((41 + (4 * math.sin(a))))]]), "#444c58");
      }
      d.put("shield", ellipse(x, 41, 2, 2), BRIGHT);
    }
    if ($T(c.equip.get("ring"))) {
      d.put("gloves", new $S([[16, 24], [17, 25], [18, 26], [23, 24], [22, 25], [21, 26]]), "#2c2420");
      d.put("gloves", ellipse(20, 29, 3, 3), "#d03030");
      d.put("gloves", box(19, 28, 20, 29), "#fff0f0");
    }
    return null;
  };
  $M.kit = kit;
  DRESS = $d(["Brawler", ["#b8a888", "#4c5870", "#4a3424"], "Gunner", ["#8c3c34", "#5c5044", "#3c2c24"], "Tinker", ["#5878a0", "#6c6c5c", "#4a3c30"], "Scout", ["#6c7c50", "#6a5840", "#4a3424"]]);
  $M.DRESS = DRESS;
  dress = (c) => {
    let look, awake, d, f, shirt, trousers, boots, odd, m, fn;
    look = look_of(c, LOOKS, make);
    awake = $and(c.alive, () => (c.status !== "asleep"));
    d = $K(Dress, null, [look], {shut: !$T(awake)});
    f = d.fig;
    {
      const $130 = DRESS.get(c.cls, $get(DRESS, "Scout"));
      const $131 = $u($130);
      shirt = $131[0];
      trousers = $131[1];
      boots = $131[2];
    }
    clothes(d, shirt, trousers, boots, 59, 31);
    d.put("belt", f.torso(37, 38), "#3c2c20");
    d.put("belt", box(19, 37, 20, 38), GOLD);
    d.put("legs", box(15, 54, 17, 56), shade(trousers, 1.3));
    if ((c.race === "Mutant Animal")) {
      beast(d, look);
    } else if ((c.race === "Mutant Plant")) {
      plant(d, look);
    } else if ((c.race === "Android")) {
      if (!$T(awake)) {
        $set(look, "eyes", "#39424c");
      }
      android(d, look);
    }
    odd = (($132) => {
      const $r = [];
      let m;
      for (const $133 of $132) {
        m = $133;
        if (!$in(m, MUTATIONS)) continue;
        $r.push(m);
      }
      return $r;
    })($add($b.list(c.traits), $b.list($attr(c, "powers"))));
    for (const $134 of odd) {
      m = $134;
      if ($in(m, UNDER)) {
        $get(MUTATIONS, m)(d);
      }
    }
    fn = ARMOUR.get(c.equip.get("armor"));
    if ($T(fn)) {
      fn(d);
    }
    for (const $135 of odd) {
      m = $135;
      if (!$in(m, UNDER)) {
        $get(MUTATIONS, m)(d);
      }
    }
    if (!$T(awake)) {
      d.skip("ears", box(14, 10, 25, 14));
    }
    kit(d, c);
    return d;
  };
  $M.dress = dress;
  backdrop = (s, x, y, w, h) => {
    let ground, j, k, bx, t;
    ground = (h - 40);
    for (let $136 = 0, $136e = ground; $136 < $136e; $136 += 1) {
      j = $136;
      s.rect(x, (y + j), w, 1, mix("#6c5878", "#e8a868", (j / ground)));
    }
    for (let $137 = 0, $137e = 13; $137 < $137e; $137 += 1) {
      k = $137;
      bx = ((k * 10) - 3);
      t = (26 + $modn((k * 37), 41));
      s.rect((x + bx), ((y + ground) - t), 8, t, rgb("#8a6468"));
      s.rect(((x + bx) + 5), (((y + ground) - t) - 5), 3, 5, rgb("#8a6468"));
    }
    s.rect(x, (y + ground), w, 40, rgb("#a87848"));
    for (let $138 = 0, $138e = 26; $138 < $138e; $138 += 1) {
      k = $138;
      s.rect((x + $modn((k * 47), w)), (((y + ground) + 3) + $modn((k * 13), 36)), 5, 1, rgb(($modn(k, 3) ? "#8a5e38" : "#c89860")));
    }
    return null;
  };
  $M.backdrop = backdrop;
  figure = figure_hook(dress, backdrop);
  $M.figure = figure;
}
