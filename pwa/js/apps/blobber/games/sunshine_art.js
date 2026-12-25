// Written by tools/port_blobber.py from the Python Blobber's sunshine_art.py: change that instead.
import { $D, $K, $S, $T, $add, $b, $bits, $d, $dict, $eq, $f, $get, $in, $mod, $modn, $mul, $n, $or, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, random, D, tx, picture, eye, rgb, mix, scale, Painter, texture, T, fbm, overlay, glow_at, plates, S, WHITE, BLACK, GREY, RED, ORANGE, YELLOW, GREEN, TEAL, BLUE, NAVY, PURPLE, PINK, BROWN, SILVER, GOLD, RAMPS, mats, P, MAN, WOMAN, man, woman, mans_suit, mansuit, fedora, cap, shirt, hawaiian, vestjacket, tommygun, rollingpin, satchel, monocle, PEOPLE, SQUAD, squad_pieces, _trim, full, face, _register, _name, _look, _pieces, _duplicate, _n, _p, STAND, _groups, group_picture, squad_picture, _sky, _beach, plain, band, tiles, door, lamp, _t, stucco, front, _scissors, _antenna, _cross, _bird, _news, _palm, _sun, _args, shelf, lab;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  D = $req("doll");
  $M.D = D;
  tx = $req("textures");
  $M.tx = tx;
  picture = $req("art").picture;
  eye = $req("art").eye;
  $M.picture = picture;
  $M.eye = eye;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  Painter = $req("paint").Painter;
  $M.Painter = Painter;
  texture = $req("textures").texture;
  T = $req("textures").T;
  fbm = $req("textures").fbm;
  overlay = $req("textures").overlay;
  glow_at = $req("textures").glow_at;
  plates = $req("textures").plates;
  $M.texture = texture;
  $M.T = T;
  $M.fbm = fbm;
  $M.overlay = overlay;
  $M.glow_at = glow_at;
  $M.plates = plates;
  S = $req("sunshine_doll");
  $M.S = S;
  WHITE = $req("sunshine_rules").WHITE;
  BLACK = $req("sunshine_rules").BLACK;
  GREY = $req("sunshine_rules").GREY;
  RED = $req("sunshine_rules").RED;
  ORANGE = $req("sunshine_rules").ORANGE;
  YELLOW = $req("sunshine_rules").YELLOW;
  GREEN = $req("sunshine_rules").GREEN;
  TEAL = $req("sunshine_rules").TEAL;
  BLUE = $req("sunshine_rules").BLUE;
  NAVY = $req("sunshine_rules").NAVY;
  PURPLE = $req("sunshine_rules").PURPLE;
  PINK = $req("sunshine_rules").PINK;
  BROWN = $req("sunshine_rules").BROWN;
  SILVER = $req("sunshine_rules").SILVER;
  GOLD = $req("sunshine_rules").GOLD;
  $M.WHITE = WHITE;
  $M.BLACK = BLACK;
  $M.GREY = GREY;
  $M.RED = RED;
  $M.ORANGE = ORANGE;
  $M.YELLOW = YELLOW;
  $M.GREEN = GREEN;
  $M.TEAL = TEAL;
  $M.BLUE = BLUE;
  $M.NAVY = NAVY;
  $M.PURPLE = PURPLE;
  $M.PINK = PINK;
  $M.BROWN = BROWN;
  $M.SILVER = SILVER;
  $M.GOLD = GOLD;
  RAMPS = $d(["pinks", ["#6a2a48", "#a84870", "#e07898", "#f4a8b8", "#ffd8e0"], "mint", ["#1c4a44", "#347a6c", "#5cb09c", "#94d8c4", "#d4f8ec"], "sunny", ["#7a4a08", "#b87818", "#e8a830", "#f8d060", "#fff4b0"], "sea", ["#0c3050", "#18588a", "#2e8cc0", "#60c0e0", "#c0f0f8"], "chrome", ["#2a2e38", "#566070", "#8c98a8", "#c4ccd8", "#f4f8fc"], "orange", ["#5a1e08", "#9a3c10", "#d8642c", "#f09048", "#ffc890"], "gator", ["#14240c", "#2a4418", "#466a28", "#6c9440", "#a4c870"], "violet", ["#1c0c30", "#3a2060", "#5e3a94", "#8c64c8", "#c8a8f0"], "cream", ["#6a5a3c", "#a08c60", "#d0bc8c", "#ece0b8", "#fffcec"], "neon", ["#401040", "#a01880", "#ff40c0", "#ff90e0", "#ffe0f8"], "raygreen", ["#0a3010", "#1c7a28", "#40d050", "#90ff90", "#e8ffe0"]]);
  $M.RAMPS = RAMPS;
  mats = (p) => {
    let name, ramp;
    for (const $1 of RAMPS.items()) {
      const $2 = $u($1);
      name = $2[0];
      ramp = $2[1];
      $K(p.material, p, [name, ...ramp], {glow: (name === "neon" || name === "raygreen")});
    }
    p.glow = $bits("|=", p.glow, new $S(["neon", "raygreen"]));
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
  MAN = $d(["man", true, "hairdo", "short", "emblem", "none", "build", "man", "hair", "#3a2a20", "skin", "#f0c8a8", "eyes", "#4a3a30"]);
  $M.MAN = MAN;
  WOMAN = $d(["emblem", "none"]);
  $M.WOMAN = WOMAN;
  man = $f((kw = new $D()) => {
    return $dict(MAN, kw);
  }, [], true);
  $M.man = man;
  woman = $f((kw = new $D()) => {
    return $dict(WOMAN, kw);
  }, [], true);
  $M.woman = woman;
  mans_suit = (coat, shirt, tie = null) => {
    return [["legs", "trousers", [coat]], ["boots", "pumps", [BLACK]], ["suit", "mansuit", [coat, shirt, ($T(tie) ? tie : RED)]]];
  };
  $M.mans_suit = mans_suit;
  mansuit = S.shape($shell.called((f, a, b) => {
    let d, k, y, x;
    d = S.fill($bits("|", f.torso(23, 44, 1), f.arms(24, 43)), a);
    for (let $6 = 0, $6e = 9; $6 < $6e; $6 += 1) {
      k = $6;
      for (let $7 = (17 + Math.floor(k / 3)), $7e = (23 - Math.floor(k / 3)); $7 < $7e; $7 += 1) {
        x = $7;
        $set(d, [x, (23 + k)], b);
      }
    }
    for (let $8 = 24, $8e = 32; $8 < $8e; $8 += 1) {
      y = $8;
      {
        const $9 = "#a02838";
        $set(d, [19, y], $9);
        $set(d, [20, y], $9);
      }
    }
    {
      const $10 = S.shade(a, 0.6);
      $set(d, [20, 35], $10);
      $set(d, [20, 39], $10);
    }
    $set(d, [15, 29], b);
    return [["suit", d]];
  }, "mansuit"));
  $M.mansuit = mansuit;
  fedora = S.shape($shell.called((f, a, b) => {
    let d, x;
    d = S.fill($bits("|", S.ellipse(20, 6.5, 11, 2), S.box(14, 0, 25, 6)), a);
    d.update(S.fill(S.box(14, 4, 25, 5), b));
    for (const $11 of [18, 19, 20, 21]) {
      x = $11;
      $n.pop(d, [x, 0], null);
    }
    return [["hat", d]];
  }, "fedora"));
  $M.fedora = fedora;
  cap = S.shape($shell.called((f, a, b) => {
    let d;
    d = S.fill($bits("|", S.box(13, 2, 26, 6), S.box(12, 7, 27, 8)), a);
    d.update(S.fill(S.box(19, 3, 20, 5), b));
    return [["hat", d]];
  }, "cap"));
  $M.cap = cap;
  shirt = S.shape($shell.called((f, a, b) => {
    let d, y;
    d = S.fill($bits("|", S.scoop(f.torso(23, 44), 2), f.arms(24, 31)), a);
    for (let $12 = 26, $12e = 44; $12 < $12e; $12 += 4) {
      y = $12;
      $set(d, [20, y], b);
    }
    return [["suit", d]];
  }, "shirt"));
  $M.shirt = shirt;
  hawaiian = S.shape($shell.called((f, a, b) => {
    let d, x, y;
    d = S.fill($bits("|", S.scoop(f.torso(23, 45, 1), 3), f.arms(24, 31)), a);
    for (const $13 of $b.list(d)) {
      const $14 = $u($13);
      x = $14[0];
      y = $14[1];
      if (($mod($add($mul(x, 5), $mul(y, 3)), 13) < 2)) {
        $set(d, [x, y], b);
      } else if (($mod($add($mul(x, 3), $mul(y, 7)), 23) === 0)) {
        $set(d, [x, y], "#f0c030");
      }
    }
    return [["suit", d]];
  }, "hawaiian"));
  $M.hawaiian = hawaiian;
  vestjacket = S.shape($shell.called((f, a, b) => {
    let d;
    d = S.fill($sub(f.torso(23, 44, 1), S.box(17, 23, 22, 44)), a);
    d.update(S.fill(S.box(17, 25, 22, 44), b));
    d.update(S.fill(f.arms(24, 43), b));
    return [["suit", d]];
  }, "vestjacket"));
  $M.vestjacket = vestjacket;
  tommygun = S.shape($shell.called((f, a, b) => {
    let d;
    d = S.fill($bits("|", S.box(24, 40, 38, 42), S.box(29, 43, 30, 47)), a);
    d.update(S.fill($bits("|", S.ellipse(34, 45, 2.8, 2.8), S.box(22, 41, 25, 45)), b));
    return [["held", d]];
  }, "tommygun"));
  $M.tommygun = tommygun;
  rollingpin = S.shape($shell.called((f, a, b) => {
    let d;
    d = S.fill(S.box(31, 34, 34, 48), a);
    d.update(S.fill($bits("|", S.box(32, 30, 33, 33), S.box(32, 49, 33, 52)), b));
    return [["held", d]];
  }, "rollingpin"));
  $M.rollingpin = rollingpin;
  satchel = S.shape($shell.called((f, a, b) => {
    let d, y, x;
    d = $d([]);
    for (let $15 = 24, $15e = 44; $15 < $15e; $15 += 1) {
      y = $15;
      x = (25 - Math.floor((y - 24) / 2));
      {
        const $16 = b;
        $set(d, [x, y], $16);
        $set(d, [(x + 1), y], $16);
      }
    }
    d.update(S.fill(S.box(7, 42, 17, 51), a));
    d.update(S.fill(S.box(7, 42, 17, 45), S.shade(a, 1.25)));
    d.update(S.fill(S.box(11, 45, 12, 47), GOLD));
    return [["held", d]];
  }, "satchel"));
  $M.satchel = satchel;
  monocle = S.shape($shell.called((f, a, b) => {
    let d;
    d = (($17) => {
      const $r = new $D();
      let q;
      for (const $18 of $17) {
        q = $18;
        $r.set(q, GOLD);
      }
      return $r;
    })($sub(S.ellipse(23, 13.5, 2.8, 2.8), S.ellipse(23, 13.5, 1.8, 1.8)));
    d.update((() => {
      const $r = new $D();
      let y;
      for (let $20 = 15, $20e = 22; $20 < $20e; $20 += 1) {
        y = $20;
        $r.set([26, y], GOLD);
      }
      return $r;
    })());
    return [["mask", d]];
  }, "monocle"));
  $M.monocle = monocle;
  PEOPLE = $d(["dottie", [$K(woman, null, [], {hair: "#f4f0e0", hairdo: "bun", lines: true, skin: "#dca880", build: "petite"}), [["suit", "shirt", [TEAL, WHITE]], ["legs", "trousers", [WHITE]], ["boots", "sneakers", [WHITE, RED]], ["cape", "scarf", [ORANGE]]]], "tailor", [$K(woman, null, [], {hair: "#22202a", hairdo: "big", skin: "#6a4028", build: "curvy"}), [["suit", "business", [PURPLE, YELLOW]], ["boots", "pumps", [PURPLE]], ["mask", "shades", [BLACK]]]], "gadgetman", [$K(man, null, [], {hair: "#d8602c", build: "man", skin: "#f8dcc4"}), [["legs", "trousers", [BROWN]], ["boots", "sneakers", [WHITE, RED]], ["suit", "shirt", [YELLOW, BROWN]], ["mask", "goggles", [GREEN]]]], "doctor", [$K(woman, null, [], {hair: "#22202a", hairdo: "ponytail", skin: "#c08858"}), [["suit", "shirt", [TEAL, WHITE]], ["legs", "trousers", [TEAL]], ["cape", "coat", [WHITE]], ["boots", "sneakers", [WHITE, BLUE]]]], "waitress", [$K(woman, null, [], {hair: "#e868a8", hairdo: "curls", build: "curvy"}), [["suit", "uniform", [PINK, WHITE]], ["boots", "sneakers", [WHITE, PINK]], ["mask", "nursecap", [WHITE, PINK]]]], "reporter", [$K(woman, null, [], {hair: "#8a3a1c", hairdo: "pixie"}), [["suit", "trench", ["#b89868", BROWN]], ["mask", "fedora", [GREY, BLACK]], ["gizmo", "camera", [BLACK, SILVER]]]], "cop", [$K(man, null, [], {moustache: "#3a2a20", build: "bigman", skin: "#98603c", hair: "#22202a"}), [["legs", "trousers", [NAVY]], ["boots", "pumps", [BLACK]], ["suit", "shirt", [BLUE, GOLD]], ["mask", "cap", [NAVY, GOLD]], ["belt", "utility", [BLACK, GOLD]]]], "paramedic", [$K(man, null, [], {hair: "#f0cc60", skin: "#f8dcc4"}), [["legs", "trousers", [NAVY]], ["boots", "combat", [BLACK, GREY]], ["suit", "shirt", [WHITE, RED]], ["gizmo", "bag", [RED, WHITE]]]], "granny", [$K(woman, null, [], {hair: "#b0b0b8", hairdo: "bun", lines: true, build: "petite", skin: "#f8dcc4"}), [["suit", "sundress", ["#a890c8", WHITE]], ["cape", "shortcape", [PINK, WHITE]], ["boots", "pumps", [BROWN]]]], "artist", [$K(man, null, [], {hair: "#5a3420", beard: "#5a3420", build: "man"}), [["suit", "tee", [BLACK, NAVY]], ["legs", "trousers", [BLUE]], ["boots", "sneakers", [WHITE, BLACK]], ["mask", "shades", [BLACK]]]], "manager", [$K(man, null, [], {hairdo: "bald", moustache: "#6a6a70", build: "bigman"}), [["legs", "trousers", [BROWN]], ["boots", "pumps", [BLACK]], ["suit", "shirt", [WHITE, GREY]], ["belt", "sash", [RED]]]], "guard", [$K(man, null, [], {hair: "#b0b0b8", lines: true, skin: "#98603c"}), [["legs", "trousers", [GREY]], ["boots", "combat", [BLACK, GREY]], ["suit", "shirt", ["#b8c4d0", NAVY]], ["mask", "cap", [GREY, GOLD]]]], "scientist", [$K(woman, null, [], {hair: "#5a3420", hairdo: "bun", skin: "#dca880"}), [["suit", "shirt", [PINK, WHITE]], ["legs", "trousers", [BLACK]], ["cape", "coat", [WHITE]], ["mask", "shades", ["#506080"]], ["boots", "pumps", [BLACK]]]], "doorman", [$K(man, null, [], {build: "bigman", hair: "#22202a"}), [["legs", "trousers", [RED]], ["boots", "pumps", [BLACK]], ["suit", "mansuit", [RED, WHITE]], ["mask", "cap", [RED, GOLD]]]], "sal", [$K(man, null, [], {lines: true, hair: "#e8e4e0", skin: "#dca880", build: "bigman"}), [["suit", "hawaiian", [TEAL, WHITE]], ["legs", "trousers", [WHITE]], ["boots", "sandals", [BROWN]]]], "ranger", [$K(woman, null, [], {hair: "#b0b0b8", hairdo: "braids", lines: true, skin: "#98603c", build: "athletic"}), [["suit", "shirt", ["#8a8a58", BROWN]], ["legs", "trousers", ["#6a6a40"]], ["boots", "combat", [BROWN, BLACK]], ["mask", "sunhat", ["#c0a868", GREEN]]]], "hildacell", [$K(woman, null, [], {hair: "#f0cc60", hairdo: "braids", build: "mighty", skin: "#f8dcc4", eyes: "#4080c0"}), [["suit", "jumpsuit", [ORANGE, WHITE]], ["boots", "sneakers", [WHITE, GREY]]]], "goon", [$K(man, null, [], {build: "bigman"}), $add(mans_suit("#4a4a58", WHITE), [["mask", "fedora", ["#4a4a58", BLACK]]])], "gunsel", [$K(man, null, [], {moustache: "#22202a", hair: "#22202a"}), $add(mans_suit("#6a4a34", YELLOW), [["mask", "fedora", ["#6a4a34", BLACK]], ["weapon", "raygun", ["#3a3a44", BLACK]]])], "bruiser", [$K(man, null, [], {build: "bigman", hairdo: "bald", skin: "#e0b090"}), [["legs", "trousers", ["#3a3440"]], ["boots", "combat", [BLACK, GREY]], ["suit", "shirt", [WHITE, GREY]], ["gloves", "fists", [BROWN, GOLD]], ["belt", "sash", [BLACK]]]], "youngster", [$K(man, null, [], {hair: "#22202a", skin: "#f8dcc4"}), [["suit", "hawaiian", [PINK, GREEN]], ["legs", "trousers", [WHITE]], ["boots", "sneakers", [WHITE, TEAL]], ["gizmo", "pendant", [GOLD]]]], "moll", [$K(woman, null, [], {hair: "#f4f0e0", hairdo: "curls", build: "curvy"}), [["suit", "gown", [PURPLE, SILVER]], ["gloves", "long", [BLACK]], ["weapon", "tommygun", ["#3a3a44", BROWN]]]], "silk", [$K(man, null, [], {build: "bigman", hair: "#22202a", skin: "#c08858"}), $add(mans_suit("#203858", "#22202a"), [["mask", "shades", [BLACK]]])], "henchman", [man(), [["suit", "jumpsuit", [PURPLE, YELLOW]], ["boots", "combat", [BLACK, YELLOW]], ["mask", "helmet", [YELLOW, PURPLE]], ["weapon", "raygun", [SILVER, GREEN]]]], "hilda", [$K(woman, null, [], {hair: "#f0cc60", hairdo: "braids", build: "mighty", skin: "#f8dcc4", eyes: "#4080c0"}), [["suit", "scale", [SILVER, NAVY]], ["legs", "plated", [GREY, NAVY]], ["boots", "combat", [BLACK, GREY]], ["gloves", "fists", [GREY, SILVER]], ["mask", "tiara", [SILVER, RED]], ["gizmo", "satchel", [BROWN, "#5a3a20"]]]], "mama", [$K(woman, null, [], {hair: "#22202a", hairdo: "big", build: "statuesque", skin: "#dca880", lips: "#c01030"}), [["suit", "gown", [BLACK, RED]], ["gloves", "long", [RED]], ["cape", "shortcape", [WHITE, WHITE]], ["gizmo", "pendant", [RED]], ["weapon", "tommygun", [GOLD, BROWN]]]], "mamaold", [$K(woman, null, [], {hair: "#b0b0b8", hairdo: "bun", build: "petite", skin: "#dca880", lines: true}), [["suit", "sundress", [BLACK, GREY]], ["cape", "shortcape", [BLACK, BLACK]], ["boots", "pumps", [BLACK]], ["weapon", "rollingpin", ["#d8b078", BROWN]]]], "vandergeist", [$K(man, null, [], {hairdo: "bald", beard: "#e8e4e0", lines: true, skin: "#f8dcc4"}), [["legs", "trousers", [BLACK]], ["boots", "pumps", [BLACK]], ["suit", "mansuit", [PURPLE, WHITE]], ["cape", "coat", [WHITE]], ["mask", "monocle", [GOLD]]]]]);
  $M.PEOPLE = PEOPLE;
  SQUAD = $d(["Columbia", [$d(["build", "mighty", "skin", "#f0c8a8", "hair", "#5a3420", "hairdo", "long", "eyes", "#3868d0", "emblem", "star"]), $d(["suit", "leo_long", "legs", "tights", "boots", "kneeboots", "gloves", "gauntlets", "cape", "flagcape", "mask", "starmask", "belt", "buckle", "weapon", "flagstaff", "gizmo", "wristradio"]), $d(["leo_long", [NAVY, WHITE], "gauntlets", [RED, WHITE], "buckle", [WHITE, RED], "tights", [WHITE], "flagstaff", [WHITE, RED]])], "Marmalade", [$d(["build", "athletic", "skin", "#dca880", "hair", "#d8602c", "hairdo", "curls", "eyes", "#2a8a4a", "emblem", "paw"]), $d(["suit", "catsuit", "boots", "ankleboots", "gloves", "clawgloves", "mask", "catears", "belt", "tail"]), $d(["ankleboots", [ORANGE, WHITE], "catears", [ORANGE, WHITE]])], "Fern", [$d(["build", "statuesque", "skin", "#6a4028", "hair", "#22202a", "hairdo", "big", "eyes", "#c89020", "emblem", "flower"]), $d(["suit", "twopiece", "legs", "leaflegs", "boots", "sandals", "gloves", "leafcuffs", "mask", "wreath", "cape", "leafcape"]), $d(["sandals", [GOLD], "leafcape", [GREEN, YELLOW], "wreath", [GREEN, YELLOW]])], "Kilowatt", [$d(["build", "statuesque", "skin", "#98603c", "hair", "#f0cc60", "hairdo", "pixie", "eyes", "#8040c0", "emblem", "bolt"]), $d(["suit", "bodysuit", "boots", "combatboots", "gloves", "workgloves", "mask", "visor", "belt", "buckle"]), $d(["combatboots", [BLACK, YELLOW], "visor", [YELLOW], "buckle", [BLACK, YELLOW]])], "Calamine", [$d(["build", "curvy", "skin", "#f8dcc4", "hair", "#e868a8", "hairdo", "ponytail", "eyes", "#3868d0", "emblem", "cross"]), $d(["suit", "nurse", "legs", "stripes", "boots", "ankleboots", "gloves", "shortgloves", "mask", "nursecap", "belt", "medbelt", "gizmo", "medkit"]), $d(["ankleboots", [WHITE, RED]])], "Midnight Rose", [$d(["build", "petite", "skin", "#c08858", "hair", "#22202a", "hairdo", "bob", "eyes", "#707888", "emblem", "rose"]), $d(["suit", "strapless", "legs", "fishnets", "boots", "pumps", "gloves", "longgloves", "cape", "longcape", "mask", "tophat", "weapon", "magicstaff"]), $d(["magicstaff", [BLACK, PURPLE]])]]);
  $M.SQUAD = SQUAD;
  squad_pieces = (name, tone = null) => {
    let ITEMS, look, wear, dyes, out, s, iid, cols;
    ITEMS = $req("rules").ITEMS;
    {
      const $21 = $get(SQUAD, name);
      const $22 = $u($21);
      look = $22[0];
      wear = $22[1];
      dyes = $22[2];
    }
    out = [];
    for (const $23 of ["suit", "legs", "boots", "gloves", "cape", "mask", "belt", "weapon", "gizmo"]) {
      s = $23;
      iid = wear.get(s);
      if ($T(iid)) {
        cols = $or(dyes.get(iid), () => $get($get(ITEMS, iid), "colours"));
        if ($T(tone)) {
          cols = (($24) => {
            const $r = [];
            let x;
            for (const $25 of $24) {
              x = $25;
              $r.push(D.blend(x, tone, 0.45));
            }
            return $r;
          })(cols);
        }
        $n.append(out, [s, $get($get(ITEMS, iid), "shape"), $b.list(cols)]);
      }
    }
    return [$dict(look), out];
  };
  $M.squad_pieces = squad_pieces;
  _trim = (rows) => {
    while (($T(rows) && !($b.any($get(rows, 0))))) {
      rows = $slice(rows, 1);
    }
    while (($T(rows) && !($b.any($get(rows, -1))))) {
      rows = $slice(rows, null, -1);
    }
    return rows;
  };
  $M._trim = _trim;
  full = (look, pieces, size = 3) => {
    return D.image(_trim(S.rows(look, pieces)), size);
  };
  $M.full = full;
  face = (look, pieces) => {
    let r;
    r = _trim($slice(S.rows(look, pieces), null, (S.ROOM + 38)));
    return D.image($slice(r, -46), 4);
  };
  $M.face = face;
  _register = (name, look, pieces) => {
    let _full, _face, _sprite;
    _full = picture(name, 120, 216)((p) => {
      return full(look, pieces);
    });
    _face = picture((name + "_face"), 160, 160)((p) => {
      return face(look, pieces);
    });
    _sprite = $K(picture, null, [(name + "_s"), 80, 144], {height: 0.74})((p) => {
      return D.image(_trim(S.rows(look, pieces)), 2);
    });
    return null;
  };
  $M._register = _register;
  for (const $26 of PEOPLE.items()) {
    const $27 = $u($26);
    _name = $27[0];
    const $28 = $u($27[1]);
    _look = $28[0];
    _pieces = $28[1];
    _register(_name, _look, _pieces);
  }
  _duplicate = (name) => {
    let look, pieces;
    {
      const $29 = squad_pieces(name, "#8898a8");
      const $30 = $u($29);
      look = $30[0];
      pieces = $30[1];
    }
    look.update($d(["skin", "#a8b4c0", "hair", D.blend($get(look, "hair"), "#607080", 0.5), "eyes", "#ff3020", "lips", "#607080"]));
    return [look, pieces];
  };
  $M._duplicate = _duplicate;
  for (const $31 of ["Columbia", "Marmalade", "Kilowatt"]) {
    _n = $31;
    _register(("dup_" + $n.lower(_n)), ..._duplicate(_n));
  }
  for (const $32 of SQUAD) {
    _n = $32;
    _register(("sq_" + $n.replace($n.lower(_n), " ", "_")), ...squad_pieces(_n));
  }
  _p = picture("colossal", 160, 224)((p) => {
    let look, pieces, r, img;
    {
      const $33 = _duplicate("Marmalade");
      const $34 = $u($33);
      look = $34[0];
      pieces = $34[1];
    }
    r = _trim(S.rows(look, pieces));
    img = D.image($slice(r, null, 38), 6);
    return img;
  });
  $M._p = _p;
  STAND = [[176, 186], [132, 194], [98, 186], [230, 172], [44, 180], [278, 194]];
  $M.STAND = STAND;
  _groups = $d([]);
  $M._groups = _groups;
  group_picture = (dressed, big = null, sunny = false) => {
    let Image, key, w, h, px, down, back, i, img, size, rows, x0, y0, j, row, k, c, x, y;
    Image = $req("gfx").Image;
    key = $b.repr([dressed, big, sunny]);
    if ($in(key, _groups)) {
      return $get(_groups, key);
    }
    { const $35 = 320, $36 = ($T(sunny) ? 224 : 210);
      w = $35;
      h = $36;
    }
    px = ($T(sunny) ? $b.list(_beach()) : $mul([null], (w * h)));
    down = (h - 210);
    back = (($37) => {
      const $r = [];
      let i;
      for (const $38 of $37) {
        i = $38;
        if (!((i < $b.len(dressed)))) continue;
        $r.push(i);
      }
      return $r;
    })([4, 5, 2, 3, 1, 0]);
    if (((big != null) && (big !== 2))) {
      $n.remove(back, big);
      $n.insert(back, 0, big);
    }
    for (const $39 of back) {
      i = $39;
      size = ($eq(i, big) ? 3 : 2);
      rows = $get(D.SCALES, size)(_trim(S.rows(...$get(dressed, i))));
      x0 = ($get($get(STAND, i), 0) - Math.floor($b.len($get(rows, 0)) / 2));
      y0 = (Math.max((($get($get(STAND, i), 1) + ($eq(i, big) ? 40 : 0)) - $b.len(rows)), 2) + down);
      { let $40n = 0; for (const $40 of rows) {
        j = $40n++;
        row = $40;
        { let $41n = 0; for (const $41 of row) {
          k = $41n++;
          c = $41;
          { const $42 = (x0 + k), $43 = (y0 + j);
            x = $42;
            y = $43;
          }
          if (($T(c) && ((0 <= x) && (x < w)) && ((0 <= y) && (y < h)))) {
            $set(px, ((y * w) + x), rgb(c));
          }
        } }
      } }
    }
    if (($b.len(_groups) > 4)) {
      $n.clear(_groups);
    }
    {
      const $44 = Image.from_pixels(w, h, px);
      img = $44;
      $set(_groups, key, $44);
    }
    return img;
  };
  $M.group_picture = group_picture;
  squad_picture = (party, sunny = false) => {
    let tall;
    tall = (($45) => {
      const $r = [];
      let i, c;
      for (const $46 of $45) {
        const $47 = $u($46);
        i = $47[0];
        c = $47[1];
        if (!($T(c.pow.get("growth")))) continue;
        $r.push(i);
      }
      return $r;
    })($b.enumerate($slice(party, null, 6)));
    return group_picture((($48) => {
      const $r = [];
      let c;
      for (const $49 of $48) {
        c = $49;
        $r.push([S.look_of(c), S.pieces_of(c)]);
      }
      return $r;
    })($slice(party, null, 6)), ($T(tall) ? $get(tall, 0) : null), sunny);
  };
  $M.squad_picture = squad_picture;
  _p = picture("whole_squad", 320, 210)((p) => {
    return group_picture((($50) => {
      const $r = [];
      let n;
      for (const $51 of $50) {
        n = $51;
        $r.push(squad_pieces(n));
      }
      return $r;
    })(SQUAD), 2);
  });
  $M._p = _p;
  _sky = [];
  $M._sky = _sky;
  _beach = () => {
    let y, x, a, ray, d, c;
    if ($T(_sky)) {
      return _sky;
    }
    for (let $52 = 0, $52e = 224; $52 < $52e; $52 += 1) {
      y = $52;
      for (let $53 = 0, $53e = 320; $53 < $53e; $53 += 1) {
        x = $53;
        a = math.atan2((y - 150), (x - 160));
        ray = $modn(Math.trunc((((a + math.pi) / (2 * math.pi)) * 28)), 2);
        d = math.hypot((x - 160), (y - 150));
        c = rgb((ray ? "#f8c838" : "#f09828"));
        if ((d < 70)) {
          c = rgb("#fff0a0");
        } else if ((d < 76)) {
          c = rgb("#ffffff");
        }
        if ((y > 178)) {
          c = rgb(($modn(Math.floor(y / 4), 2) ? "#2e8cc0" : "#60c0e0"));
        }
        if ((y > 200)) {
          c = rgb(($modn(((x * 3) + (y * 5)), 11) ? "#f0dca0" : "#d0b878"));
        } else if (((($modn(x, 5) === 2) && ($modn(y, 5) === 2)) && (d > 76) && (y <= 178))) {
          c = mix(c, "#c83048", 0.5);
        }
        $n.append(_sky, c);
      }
    }
    return _sky;
  };
  $M._beach = _beach;
  _p = picture("sun_title", 320, 224)((p) => {
    return group_picture((($54) => {
      const $r = [];
      let n;
      for (const $55 of $54) {
        n = $55;
        $r.push(squad_pieces(n));
      }
      return $r;
    })(SQUAD), 2, true);
  });
  $M._p = _p;
  _p = picture("sun_icon", 64, 64)((p) => {
    let k, pts, a, r;
    mats(p);
    $K(p.rect, p, [2, 2, 60, 60, "sea"], {lum: 0.55, grad: 0.3});
    for (let $57 = 0, $57e = 12; $57 < $57e; $57 += 1) {
      k = $57;
      a = ((k * math.pi) / 6);
      p.limb((32 + (18 * math.cos(a))), (32 + (18 * math.sin(a))), (32 + (27 * math.cos(a))), (32 + (27 * math.sin(a))), 3, 1, "sunny");
    }
    $K(p.circle, p, [32, 32, 17, "sunny"], {bias: 0.15});
    pts = [];
    for (let $59 = 0, $59e = 10; $59 < $59e; $59 += 1) {
      k = $59;
      a = ((-math.pi / 2) + ((k * math.pi) / 5));
      r = (($modn(k, 2) === 0) ? 12 : 5);
      $n.append(pts, [(32 + (r * math.cos(a))), (32 + (r * math.sin(a)))]);
    }
    $K(p.poly, p, [pts, "crimson"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("sun_ornament", 34, 26)((p) => {
    let k, a;
    mats(p);
    for (let $61 = 0, $61e = 9; $61 < $61e; $61 += 1) {
      k = $61;
      a = (math.pi + ((k * math.pi) / 8));
      p.limb((17 + (8 * math.cos(a))), (16 + (8 * math.sin(a))), (17 + (14 * math.cos(a))), (16 + (14 * math.sin(a))), 2, 1, "sunny");
    }
    $K(p.circle, p, [17, 15, 8, "sunny"], {bias: 0.15});
    $K(p.circle, p, [14, 14, 1, "black"], {lum: 0.1});
    $K(p.circle, p, [20, 14, 1, "black"], {lum: 0.1});
    p.chain([[14, 17], [17, 19], [20, 17]], 0.7, 0.7, "crimson");
    return null;
  });
  $M._p = _p;
  _p = picture("labrat", 160, 150)((p) => {
    let x;
    mats(p);
    p.chain([[122, 124], [146, 118], [152, 92], [142, 76]], 5, 1.5, "pinks");
    $K(p.ellipse, p, [92, 108, 44, 32, "white"], {tex: 0.15});
    $K(p.ellipse, p, [52, 94, 28, 25, "white"], {tex: 0.15});
    p.ellipse(27, 104, 16, 11, "white");
    p.circle(13, 106, 4.5, "pinks");
    for (const $67 of [42, 68]) {
      x = $67;
      p.ellipse(x, 68, 11, 13, "pinks");
    }
    eye(p, 38, 92, 5);
    for (const $68 of [48, 112]) {
      x = $68;
      p.ellipse(x, 140, 13, 5, "pinks");
    }
    $K(p.rect, p, [70, 70, 10, 8, "sunny"], {lum: 0.7});
    $K(p.ellipse, p, [100, 92, 10, 6, "raygreen"], {lum: 0.6});
    $K(p.ellipse, p, [118, 108, 6, 8, "raygreen"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = picture("drone", 150, 130)((p) => {
    let x;
    mats(p);
    for (const $72 of [26, 124]) {
      x = $72;
      $K(p.ellipse, p, [x, 30, 24, 5, "chrome"], {lum: 0.85});
      p.rect((x - 2), 30, 4, 16, "iron");
      p.limb(x, 46, 75, 62, 4, 6, "chrome");
    }
    $K(p.ellipse, p, [75, 66, 34, 22, "chrome"], {bias: 0.05});
    $K(p.ellipse, p, [75, 74, 30, 14, "sea"], {lum: 0.4});
    eye(p, 75, 72, 9);
    $K(p.rect, p, [70, 88, 10, 18, "iron"], {lum: 0.5});
    $K(p.rect, p, [72, 104, 6, 8, "raygreen"], {lum: 0.8});
    return null;
  });
  $M._p = _p;
  _p = picture("guardbot", 150, 190)((p) => {
    let s, k;
    mats(p);
    for (const $78 of [-1, 1]) {
      s = $78;
      $K(p.rect, p, [((75 + $mul(s, 26)) - 14), 150, 28, 32, "black"], {lum: 0.4, gradx: -0.4});
      for (let $80 = 0, $80e = 4; $80 < $80e; $80 += 1) {
        k = $80;
        p.circle((75 + $mul(s, 26)), (154 + (k * 8)), 5, "iron");
      }
      p.limb((75 + $mul(s, 42)), 74, (75 + $mul(s, 60)), 118, 9, 8, "chrome");
      p.ellipse((75 + $mul(s, 60)), 126, 11, 12, "iron");
      p.ellipse((75 + $mul(s, 40)), 70, 15, 13, "orange");
    }
    $K(p.rect, p, [38, 62, 74, 88, "chrome"], {lum: 0.6, gradx: -0.5});
    $K(p.rect, p, [38, 104, 74, 8, "orange"], {lum: 0.6});
    $K(p.rect, p, [54, 74, 42, 20, "shadow"], {lum: 0.1});
    for (let $84 = 0, $84e = 4; $84 < $84e; $84 += 1) {
      k = $84;
      $K(p.rect, p, [(58 + (k * 9)), 78, 6, 12, "raygreen"], {lum: (0.4 + (0.15 * k))});
    }
    $K(p.ellipse, p, [75, 40, 24, 21, "chrome"], {bias: 0.05});
    $K(p.rect, p, [54, 34, 42, 10, "shadow"], {lum: 0.08});
    eye(p, 66, 39, 4);
    eye(p, 84, 39, 4);
    p.line(75, 20, 75, 6, "iron", 0.6, 2);
    p.circle(75, 6, 4, "crimson");
    return null;
  });
  $M._p = _p;
  _p = picture("warbot", 180, 214)((p) => {
    let s, k;
    mats(p);
    for (const $88 of [-1, 1]) {
      s = $88;
      p.limb((90 + $mul(s, 24)), 140, (90 + $mul(s, 34)), 196, 15, 12, "violet");
      p.ellipse((90 + $mul(s, 38)), 204, 20, 8, "iron");
      p.limb((90 + $mul(s, 54)), 76, (90 + $mul(s, 66)), 134, 15, 12, "violet");
      p.ellipse((90 + $mul(s, 54)), 66, 24, 19, "sunny");
      for (const $89 of [-1, 1]) {
        k = $89;
        p.limb(((90 + $mul(s, 66)) + $mul(k, 7)), 140, ((90 + $mul(s, 66)) + $mul(k, 9)), 162, 5, 2, "iron");
      }
    }
    $K(p.poly, p, [[[44, 56], [136, 56], [122, 146], [58, 146]], "violet"], {lum: 0.55, gradx: -0.4});
    p.circle(90, 92, 17, "iron");
    $K(p.circle, p, [90, 92, 12, "raygreen"], {lum: 0.75});
    $K(p.ellipse, p, [90, 36, 25, 23, "violet"], {bias: 0.05});
    $K(p.poly, p, [[[66, 30], [114, 30], [108, 44], [72, 44]], "shadow"], {lum: 0.08});
    eye(p, 80, 37, 5);
    eye(p, 100, 37, 5);
    for (const $94 of [-1, 1]) {
      s = $94;
      p.limb((90 + $mul(s, 20)), 22, (90 + $mul(s, 38)), 4, 5, 1, "sunny");
    }
    return null;
  });
  $M._p = _p;
  _p = picture("creeper", 160, 190)((p) => {
    let x, y, r, k, a;
    mats(p);
    $K(p.poly, p, [[[52, 148], [108, 148], [100, 188], [60, 188]], "orange"], {lum: 0.5, gradx: -0.3});
    $K(p.rect, p, [48, 142, 64, 10, "orange"], {lum: 0.6});
    for (const $97 of [[20, 70, 7], [140, 60, 7], [12, 120, 6], [150, 116, 6]]) {
      const $98 = $u($97);
      x = $98[0];
      y = $98[1];
      r = $98[2];
      p.chain([[80, 144], [((80 + x) / 2), (y + 36)], [x, y]], r, 3, "leaf");
      $K(p.ellipse, p, [x, y, 12, 7, "leaf"], {bias: 0.1});
    }
    p.limb(80, 144, 80, 70, 9, 7, "leaf");
    for (let $100 = 0, $100e = 9; $100 < $100e; $100 += 1) {
      k = $100;
      a = (((k * 2) * math.pi) / 9);
      $K(p.ellipse, p, [(80 + (34 * math.cos(a))), (54 + (30 * math.sin(a))), 17, 14, "crimson"], {tex: 0.1});
    }
    p.circle(80, 54, 24, "pinks");
    $K(p.ellipse, p, [80, 62, 17, 10, "shadow"], {lum: 0.05});
    for (let $103 = 0, $103e = 6; $103 < $103e; $103 += 1) {
      k = $103;
      $K(p.poly, p, [[[(65 + (k * 5)), 54], [(70 + (k * 5)), 54], [(67 + (k * 5)), 61]], "white"], {lum: 0.9});
      $K(p.poly, p, [[[(66 + (k * 5)), 71], [(71 + (k * 5)), 71], [(68 + (k * 5)), 64]], "white"], {lum: 0.8});
    }
    eye(p, 70, 42, 4, "eyegold");
    eye(p, 90, 42, 4, "eyegold");
    return null;
  });
  $M._p = _p;
  _p = picture("spill", 160, 130)((p) => {
    let x, y, r;
    mats(p);
    $K(p.ellipse, p, [80, 100, 72, 24, "raygreen"], {lum: 0.4});
    $K(p.ellipse, p, [78, 78, 50, 40, "raygreen"], {lum: 0.5, tex: 0.12});
    $K(p.ellipse, p, [62, 52, 24, 22, "raygreen"], {lum: 0.65});
    $K(p.limb, p, [116, 76, 146, 44, 10, 5, "raygreen"], {lum: 0.55});
    $K(p.ellipse, p, [66, 78, 20, 10, "shadow"], {lum: 0.1});
    for (const $111 of [[104, 60, 6], [92, 96, 8], [44, 94, 5], [118, 92, 4]]) {
      const $112 = $u($111);
      x = $112[0];
      y = $112[1];
      r = $112[2];
      $K(p.circle, p, [x, y, r, "raygreen"], {lum: 0.9});
    }
    eye(p, 54, 50, 6, "eyegold");
    eye(p, 74, 48, 6, "eyegold");
    $K(p.rect, p, [112, 100, 7, 18, "glass"], {lum: 0.8});
    return null;
  });
  $M._p = _p;
  _p = picture("gator", 180, 110)((p) => {
    let k, x;
    mats(p);
    $K(p.chain, p, [[[116, 66], [150, 70], [174, 56]], 18, 3, "gator"], {tex: 0.2});
    $K(p.ellipse, p, [100, 70, 46, 22, "gator"], {tex: 0.25});
    $K(p.ellipse, p, [100, 84, 42, 10, "cream"], {lum: 0.55});
    $K(p.limb, p, [64, 66, 10, 72, 17, 9, "gator"], {tex: 0.2});
    $K(p.limb, p, [62, 80, 14, 88, 10, 6, "gator"], {bias: -0.1});
    for (let $120 = 0, $120e = 8; $120 < $120e; $120 += 1) {
      k = $120;
      $K(p.poly, p, [[[(14 + (k * 6)), 77], [(18 + (k * 6)), 77], [(16 + (k * 6)), 84]], "white"], {lum: 0.95});
    }
    for (let $122 = 0, $122e = 7; $122 < $122e; $122 += 1) {
      k = $122;
      $K(p.poly, p, [[[(66 + (k * 14)), 52], [(76 + (k * 14)), 52], [(70 + (k * 14)), 42]], "gator"], {lum: 0.35});
    }
    eye(p, 56, 52, 5, "eyegold");
    for (const $124 of [72, 124]) {
      x = $124;
      p.limb(x, 82, (x - 6), 102, 9, 6, "gator");
      p.ellipse((x - 10), 104, 12, 4, "gator");
    }
    return null;
  });
  $M._p = _p;
  _p = picture("snapper", 220, 170)((p) => {
    let k, x;
    mats(p);
    $K(p.chain, p, [[[150, 112], [190, 110], [214, 84]], 28, 4, "gator"], {tex: 0.2});
    $K(p.ellipse, p, [130, 112, 62, 36, "gator"], {tex: 0.25});
    $K(p.ellipse, p, [130, 136, 56, 16, "cream"], {lum: 0.5});
    $K(p.poly, p, [[[78, 66], [4, 34], [2, 58], [76, 96]], "gator"], {lum: 0.55});
    $K(p.poly, p, [[[78, 104], [8, 118], [10, 136], [80, 132]], "gator"], {lum: 0.4});
    $K(p.poly, p, [[[76, 92], [14, 62], [18, 116], [78, 108]], "crimson"], {lum: 0.3});
    for (let $131 = 0, $131e = 9; $131 < $131e; $131 += 1) {
      k = $131;
      x = (10 + (k * 7));
      $K(p.poly, p, [[[x, (58 + (k * 3.6))], [(x + 6), (61 + (k * 3.6))], [(x + 2), (76 + (k * 3))]], "white"], {lum: 0.95});
      $K(p.poly, p, [[[x, (120 - (k * 1.4))], [(x + 6), (119 - (k * 1.4))], [(x + 3), 104]], "white"], {lum: 0.85});
    }
    for (let $134 = 0, $134e = 8; $134 < $134e; $134 += 1) {
      k = $134;
      $K(p.poly, p, [[[(80 + (k * 16)), 84], [(94 + (k * 16)), 84], [(86 + (k * 16)), 66]], "gator"], {lum: 0.3});
    }
    eye(p, 70, 62, 8, "eyegold");
    p.circle(126, 120, 11, "gold");
    $K(p.circle, p, [126, 120, 8, "white"], {lum: 0.9});
    p.line(126, 120, 126, 114, "black", 0.1, 1.5);
    p.line(126, 120, 131, 122, "black", 0.1, 1.5);
    for (const $137 of [94, 160]) {
      x = $137;
      p.limb(x, 136, (x - 8), 160, 13, 8, "gator");
      p.ellipse((x - 14), 163, 17, 5, "gator");
    }
    return null;
  });
  $M._p = _p;
  _p = picture("gatorman", 160, 210)((p) => {
    let s, k;
    mats(p);
    p.chain([[96, 150], [134, 170], [154, 200]], 13, 3, "gator");
    for (const $138 of [-1, 1]) {
      s = $138;
      $K(p.limb, p, [(80 + $mul(s, 15)), 140, (80 + $mul(s, 20)), 194, 14, 10, "gator"], {tex: 0.2});
      p.ellipse((80 + $mul(s, 24)), 202, 18, 6, "gator");
      $K(p.limb, p, [(80 + $mul(s, 34)), 78, (80 + $mul(s, 52)), 136, 13, 10, "gator"], {tex: 0.2});
      for (const $141 of [-1, 0, 1]) {
        k = $141;
        p.limb(((80 + $mul(s, 54)) + $mul(k, 6)), 142, ((80 + $mul(s, 56)) + $mul(k, 7)), 154, 3, 1, "white");
      }
    }
    $K(p.ellipse, p, [80, 102, 38, 46, "gator"], {tex: 0.2});
    $K(p.ellipse, p, [80, 108, 24, 38, "cream"], {lum: 0.55});
    $K(p.rect, p, [50, 138, 60, 18, "blue"], {lum: 0.45});
    $K(p.ellipse, p, [80, 42, 28, 24, "gator"], {tex: 0.15});
    $K(p.ellipse, p, [80, 58, 22, 14, "gator"], {bias: 0.1});
    $K(p.rect, p, [60, 62, 40, 5, "shadow"], {lum: 0.08});
    for (let $148 = 0, $148e = 6; $148 < $148e; $148 += 1) {
      k = $148;
      $K(p.poly, p, [[[(61 + $mul(k, 7)), 62], [(66 + $mul(k, 7)), 62], [(63 + $mul(k, 7)), 70]], "white"], {lum: 0.95});
    }
    for (const $150 of [-1, 1]) {
      s = $150;
      p.circle((80 + $mul(s, 16)), 24, 8, "gator");
      eye(p, (80 + $mul(s, 16)), 24, 5, "eyegold");
      $K(p.circle, p, [(80 + $mul(s, 6)), 50, 1.8, "shadow"], {lum: 0.0});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("mascot", 160, 210)((p) => {
    let s, k;
    mats(p);
    for (const $152 of [-1, 1]) {
      s = $152;
      p.limb((80 + $mul(s, 20)), 150, (80 + $mul(s, 24)), 190, 14, 12, "gator");
      p.ellipse((80 + $mul(s, 28)), 200, 22, 8, "crimson");
      p.limb((80 + $mul(s, 40)), 92, (80 + $mul(s, 62)), ((s > 0) ? 60 : 128), 11, 9, "gator");
      p.circle((80 + $mul(s, 64)), ((s > 0) ? 54 : 134), 13, "white");
    }
    p.ellipse(80, 116, 44, 46, "gator");
    $K(p.ellipse, p, [80, 122, 30, 36, "sunny"], {lum: 0.6});
    $K(p.poly, p, [[[58, 84], [102, 84], [80, 96]], "crimson"], {lum: 0.6});
    $K(p.circle, p, [80, 88, 5, "crimson"], {lum: 0.8});
    p.ellipse(80, 46, 36, 28, "gator");
    $K(p.ellipse, p, [80, 60, 32, 16, "gator"], {bias: 0.12});
    $K(p.rect, p, [52, 62, 56, 10, "shadow"], {lum: 0.08});
    for (let $158 = 0, $158e = 7; $158 < $158e; $158 += 1) {
      k = $158;
      $K(p.rect, p, [(54 + (k * 8)), 62, 6, 5, "white"], {lum: 0.95});
    }
    for (const $160 of [-1, 1]) {
      s = $160;
      $K(p.circle, p, [(80 + $mul(s, 15)), 28, 12, "white"], {lum: 0.95});
      eye(p, (80 + $mul(s, 15)), 29, 6);
    }
    $K(p.ellipse, p, [106, 110, 13, 20, "iron"], {lum: 0.4});
    for (let $163 = 0, $163e = 4; $163 < $163e; $163 += 1) {
      k = $163;
      p.line(97, (98 + (k * 8)), 115, (100 + (k * 8)), "chrome", 0.8, 1.5);
    }
    $K(p.rect, p, [58, 8, 44, 8, "sea"], {lum: 0.5});
    $K(p.rect, p, [64, -6, 32, 16, "sea"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("exosuit", 190, 222)((p) => {
    let s;
    mats(p);
    for (const $166 of [-1, 1]) {
      s = $166;
      p.limb((95 + $mul(s, 26)), 146, (95 + $mul(s, 34)), 202, 17, 15, "chrome");
      p.ellipse((95 + $mul(s, 40)), 212, 24, 9, "violet");
      p.limb((95 + $mul(s, 58)), 78, (95 + $mul(s, 74)), 142, 15, 14, "chrome");
      p.ellipse((95 + $mul(s, 58)), 66, 27, 22, "violet");
      p.ellipse((95 + $mul(s, 76)), 152, 17, 16, "violet");
      $K(p.circle, p, [(95 + $mul(s, 76)), 154, 7, "raygreen"], {lum: 0.8});
    }
    $K(p.poly, p, [[[42, 58], [148, 58], [128, 154], [62, 154]], "chrome"], {lum: 0.6, gradx: -0.4});
    $K(p.poly, p, [[[62, 72], [128, 72], [95, 118]], "violet"], {lum: 0.5});
    $K(p.circle, p, [95, 88, 13, "raygreen"], {lum: 0.75});
    $K(p.rect, p, [64, 136, 62, 9, "sunny"], {lum: 0.6});
    $K(p.ellipse, p, [95, 38, 33, 34, "sea"], {lum: 0.35});
    p.ellipse(95, 40, 17, 20, "skin");
    $K(p.ellipse, p, [95, 54, 13, 10, "white"], {lum: 0.85});
    for (const $174 of [-1, 1]) {
      s = $174;
      $K(p.circle, p, [(95 + $mul(s, 7)), 36, 2, "black"], {lum: 0.1});
      p.line((95 + $mul(s, 3)), 31, (95 + $mul(s, 12)), 28, "white", 0.8, 2);
    }
    p.line(74, 18, 84, 10, "white", 0.95, 3);
    $K(p.rect, p, [58, 62, 74, 8, "violet"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["palmtree", 110, 170], {height: 1.35})((p) => {
    let k, x, y, s;
    mats(p);
    $K(p.chain, p, [[[54, 168], [50, 120], [58, 70], [56, 44]], 7, 5, "cream"], {tex: 0.2});
    for (let $178 = 0, $178e = 9; $178 < $178e; $178 += 1) {
      k = $178;
      p.line(48, (60 + (k * 12)), 62, (58 + (k * 12)), "wood", 0.35, 1.5);
    }
    for (const $179 of [[6, 40], [14, 14], [44, 2], [78, 6], [104, 30], [100, 62], [10, 66]]) {
      const $180 = $u($179);
      x = $180[0];
      y = $180[1];
      $K(p.chain, p, [[[56, 40], [((56 + x) / 2), (((40 + y) / 2) - 12)], [x, y]], 6, 2, "leaf"], {tex: 0.2});
    }
    for (const $182 of [-5, 5]) {
      s = $182;
      p.circle((56 + s), 48, 6, "wood");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["deckchair", 80, 50], {height: 0.34})((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[8, 12], [22, 8], [38, 34], [74, 34], [74, 40], [34, 40]], "orange"], {lum: 0.6});
    for (const $184 of [30, 68]) {
      x = $184;
      p.line(x, 38, x, 50, "chrome", 0.7, 2.5);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["sun_desk", 90, 70], {height: 0.42})((p) => {
    mats(p);
    $K(p.rect, p, [6, 34, 78, 36, "wood"], {lum: 0.5, gradx: -0.3});
    $K(p.rect, p, [2, 28, 86, 7, "wood"], {lum: 0.7});
    $K(p.rect, p, [24, 4, 34, 24, "cream"], {lum: 0.6});
    $K(p.rect, p, [28, 7, 26, 16, "raygreen"], {lum: 0.35});
    $K(p.rect, p, [62, 20, 14, 8, "crimson"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["squadcar", 130, 70], {height: 0.5})((p) => {
    let x;
    mats(p);
    $K(p.rect, p, [8, 30, 114, 24, "white"], {lum: 0.8, grad: -0.3});
    $K(p.poly, p, [[[32, 30], [44, 12], [88, 12], [102, 30]], "black"], {lum: 0.45});
    $K(p.poly, p, [[[38, 28], [47, 15], [64, 15], [64, 28]], "sea"], {lum: 0.8});
    $K(p.poly, p, [[[68, 28], [68, 15], [86, 15], [95, 28]], "sea"], {lum: 0.8});
    $K(p.rect, p, [46, 34, 40, 14, "blue"], {lum: 0.6});
    $K(p.rect, p, [56, 6, 9, 6, "crimson"], {lum: 0.8});
    $K(p.rect, p, [66, 6, 9, 6, "sea"], {lum: 0.8});
    for (const $197 of [32, 98]) {
      x = $197;
      p.circle(x, 56, 12, "black");
      p.circle(x, 56, 5, "chrome");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["wreckage", 100, 56], {height: 0.38})((p) => {
    let x, y, m;
    mats(p);
    $K(p.poly, p, [[[4, 54], [20, 18], [40, 24], [60, 8], [84, 30], [98, 54]], "chrome"], {lum: 0.4});
    for (const $199 of [[22, 34, "crimson"], [40, 40, "sunny"], [58, 26, "mint"], [70, 42, "pinks"], [34, 22, "sea"], [80, 46, "orange"], [50, 48, "white"]]) {
      const $200 = $u($199);
      x = $200[0];
      y = $200[1];
      m = $200[2];
      $K(p.rect, p, [x, y, 12, 8, m], {lum: 0.6, gradx: -0.3});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["labbench", 110, 76], {height: 0.46})((p) => {
    let x, m, h;
    mats(p);
    $K(p.rect, p, [4, 38, 102, 36, "chrome"], {lum: 0.5, gradx: -0.3});
    $K(p.rect, p, [0, 32, 110, 7, "white"], {lum: 0.85});
    for (const $204 of [[16, "raygreen", 18], [34, "pinks", 24], [54, "sea", 14], [84, "orange", 22]]) {
      const $205 = $u($204);
      x = $205[0];
      m = $205[1];
      h = $205[2];
      $K(p.ellipse, p, [x, 28, 8, 7, m], {lum: 0.6});
      $K(p.rect, p, [(x - 2), (30 - h), 5, (h - 6), "glass"], {lum: 0.85});
    }
    p.chain([[34, 8], [48, 4], [54, 16]], 1.5, 1.5, "glass");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["potplant", 60, 80], {height: 0.45})((p) => {
    let k, a;
    mats(p);
    $K(p.poly, p, [[[16, 54], [44, 54], [40, 78], [20, 78]], "orange"], {lum: 0.5});
    for (let $209 = 0, $209e = 7; $209 < $209e; $209 += 1) {
      k = $209;
      a = (math.pi + ((k * math.pi) / 6));
      p.chain([[30, 54], [(30 + (14 * math.cos(a))), (34 + (14 * math.sin(a)))], [(30 + (26 * math.cos(a))), (34 + (20 * math.sin(a)))]], 4, 2, "leaf");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["cardtable", 100, 64], {height: 0.38})((p) => {
    let x, y;
    mats(p);
    $K(p.rect, p, [46, 30, 8, 32, "wood"], {lum: 0.4});
    p.ellipse(50, 28, 46, 12, "wood");
    $K(p.ellipse, p, [50, 26, 42, 10, "leaf"], {lum: 0.4});
    for (const $212 of [[24, 24], [38, 30], [60, 22], [74, 28]]) {
      const $213 = $u($212);
      x = $213[0];
      y = $213[1];
      $K(p.rect, p, [x, (y - 2), 8, 5, "white"], {lum: 0.95});
    }
    p.ellipse(50, 25, 6, 3, "gold");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["gatorstatue", 110, 150], {height: 0.95})((p) => {
    let s;
    mats(p);
    $K(p.rect, p, [20, 124, 70, 26, "cream"], {lum: 0.5, gradx: -0.3});
    p.ellipse(55, 96, 28, 32, "gator");
    $K(p.ellipse, p, [55, 100, 18, 26, "sunny"], {lum: 0.55});
    p.ellipse(55, 46, 26, 22, "gator");
    $K(p.ellipse, p, [55, 58, 22, 11, "gator"], {bias: 0.1});
    $K(p.rect, p, [38, 60, 34, 6, "shadow"], {lum: 0.1});
    for (const $219 of [-1, 1]) {
      s = $219;
      $K(p.circle, p, [(55 + $mul(s, 11)), 30, 7, "white"], {lum: 0.9});
      $K(p.circle, p, [(55 + $mul(s, 11)), 31, 3, "black"], {lum: 0.1});
      p.limb((55 + $mul(s, 26)), 84, (55 + $mul(s, 44)), 60, 7, 6, "gator");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["tube", 70, 140], {height: 0.82})((p) => {
    mats(p);
    $K(p.rect, p, [8, 118, 54, 22, "chrome"], {lum: 0.5, gradx: -0.4});
    $K(p.rect, p, [8, 0, 54, 14, "chrome"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [12, 14, 46, 104, "sea"], {lum: 0.5, gradx: -0.4});
    $K(p.ellipse, p, [35, 42, 8, 10, "sea"], {lum: 0.2});
    $K(p.poly, p, [[[24, 54], [46, 54], [42, 112], [28, 112]], "sea"], {lum: 0.2});
    $K(p.rect, p, [17, 18, 3, 94, "white"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["locker", 64, 80], {height: 0.5})((p) => {
    let x, k;
    mats(p);
    $K(p.rect, p, [8, 6, 48, 72, "chrome"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [31, 6, 2, 72, "shadow"], {lum: 0.2});
    for (const $230 of [14, 38]) {
      x = $230;
      for (let $231 = 0, $231e = 4; $231 < $231e; $231 += 1) {
        k = $231;
        $K(p.rect, p, [x, (14 + (k * 4)), 12, 2, "shadow"], {lum: 0.2});
      }
    }
    p.rect(26, 40, 4, 8, "sunny");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["locker_open", 64, 80], {height: 0.5})((p) => {
    mats(p);
    $K(p.rect, p, [8, 6, 48, 72, "shadow"], {lum: 0.15});
    $K(p.rect, p, [8, 6, 48, 3, "chrome"], {lum: 0.6});
    $K(p.rect, p, [8, 75, 48, 3, "chrome"], {lum: 0.5});
    $K(p.poly, p, [[[0, 10], [8, 6], [8, 78], [0, 80]], "chrome"], {lum: 0.6});
    $K(p.poly, p, [[[64, 10], [56, 6], [56, 78], [64, 80]], "chrome"], {lum: 0.45});
    $K(p.rect, p, [8, 40, 48, 3, "chrome"], {lum: 0.4});
    return null;
  });
  $M._p = _p;
  plain = (seed, base, grain = 0.1) => {
    let n;
    n = fbm(random.Random(seed));
    return (($239) => {
      const $r = [];
      let v;
      for (const $240 of $239) {
        v = $240;
        $r.push(scale(base, ((1 - (grain / 2)) + $mul(grain, v))));
      }
      return $r;
    })(n);
  };
  $M.plain = plain;
  band = (px, y0, y1, colour) => {
    let y, x;
    for (let $241 = y0, $241e = y1; $241 < $241e; $241 += 1) {
      y = $241;
      for (let $242 = 0, $242e = T; $242 < $242e; $242 += 1) {
        x = $242;
        $set(px, ($mul(y, T) + x), rgb(colour));
      }
    }
    return px;
  };
  $M.band = band;
  tiles = (seed, a, b, size = 16, line = null, grain = 0.1) => {
    let n, px, y, x, c, f;
    n = fbm(random.Random(seed));
    px = [];
    for (let $243 = 0, $243e = T; $243 < $243e; $243 += 1) {
      y = $243;
      for (let $244 = 0, $244e = T; $244 < $244e; $244 += 1) {
        x = $244;
        c = ($modn((Math.floor(x / size) + Math.floor(y / size)), 2) ? a : b);
        f = ((1 - (grain / 2)) + $mul(grain, $get(n, ($mul(y, T) + x))));
        if (($T(line) && (($modn(x, size) === 0) || ($modn(y, size) === 0)))) {
          c = line;
        }
        $n.append(px, scale(c, f));
      }
    }
    return px;
  };
  $M.tiles = tiles;
  door = $f((px, m = "chrome", x0 = 12, x1 = 52, y0 = 8, window = true, trim = "orange") => {
    let p, x;
    p = P(3);
    $K(p.rect, p, [(x0 - 3), (y0 - 3), ($sub(x1, x0) + 6), ($sub(T, y0) + 3), trim], {lum: 0.4});
    $K(p.rect, p, [x0, y0, $sub(x1, x0), $sub(T, y0), m], {lum: 0.6, gradx: -0.3});
    $K(p.rect, p, [31, y0, 2, $sub(T, y0), "shadow"], {lum: 0.2});
    if ($T(window)) {
      for (const $248 of [(x0 + 4), 36]) {
        x = $248;
        $K(p.rect, p, [x, (y0 + 8), 12, 14, "sea"], {lum: 0.7, gradx: -0.4});
      }
    }
    $K(p.rect, p, [28, 38, 2, 8, "gold"], {lum: 0.8});
    $K(p.rect, p, [34, 38, 2, 8, "gold"], {lum: 0.8});
    return overlay(px, p);
  }, ["px", "m", "x0", "x1", "y0", "window", "trim"]);
  $M.door = door;
  lamp = $f((px, y = 10, col = "#ff3020") => {
    let yy, x;
    for (let $252 = 2, $252e = 6; $252 < $252e; $252 += 1) {
      yy = $252;
      for (let $253 = 28, $253e = 36; $253 < $253e; $253 += 1) {
        x = $253;
        $set(px, ($mul(yy, T) + x), rgb(col));
      }
    }
    glow_at(px, 32, 4, 14, col, 0.5);
    return px;
  }, ["px", "y", "col"]);
  $M.lamp = lamp;
  _t = texture("hq_wall")(() => {
    let px;
    px = plain(1001, "#9ad0c8");
    band(px, 40, 43, "#f09048");
    band(px, 43, 64, "#4c9c98");
    band(px, 60, 64, "#2c6868");
    return px;
  });
  $M._t = _t;
  _t = texture("hq_window")(() => {
    let px, p;
    px = $b.list(tx.get("hq_wall"));
    p = P(1002);
    $K(p.rect, p, [6, 8, 52, 30, "white"], {lum: 0.9});
    $K(p.rect, p, [9, 11, 46, 14, "sea"], {lum: 0.9});
    $K(p.rect, p, [9, 24, 46, 7, "sea"], {lum: 0.55});
    $K(p.rect, p, [9, 31, 46, 5, "sunny"], {lum: 0.85});
    $K(p.circle, p, [44, 17, 4, "sunny"], {lum: 0.95});
    $K(p.rect, p, [31, 11, 2, 25, "white"], {lum: 0.9});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_door")(() => {
    return door($b.list(tx.get("hq_wall")), "white");
  });
  $M._t = _t;
  _t = texture("hq_den")(() => {
    let px, p, k;
    px = $K(plates, null, [1003, "#5a6878", "#202830"], {cols: [32, 32], rows: [32, 32]});
    p = P(1004);
    $K(p.rect, p, [8, 8, 48, 26, "shadow"], {lum: 0.1});
    for (let $261 = 0, $261e = 5; $261 < $261e; $261 += 1) {
      k = $261;
      p.line(8, (12 + (k * 5)), 56, (12 + (k * 5)), "raygreen", 0.4, 1);
      p.line((12 + (k * 10)), 8, (12 + (k * 10)), 34, "raygreen", 0.4, 1);
    }
    $K(p.circle, p, [32, 20, 6, "crimson"], {lum: 0.7});
    $K(p.rect, p, [6, 40, 52, 12, "chrome"], {lum: 0.5});
    for (let $264 = 0, $264e = 8; $264 < $264e; $264 += 1) {
      k = $264;
      $K(p.rect, p, [(10 + (k * 6)), 44, 3, 3, $get(["crimson", "sunny", "raygreen"], $modn(k, 3))], {lum: 0.8});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_closet")(() => {
    let px, p, k, m, x;
    px = plain(1005, "#c8a078");
    p = P(1006);
    $K(p.rect, p, [2, 6, 60, 54, "shadow"], {lum: 0.2});
    $K(p.rect, p, [2, 10, 60, 2, "chrome"], {lum: 0.8});
    { let $268n = 0; for (const $268 of ["crimson", "sea", "sunny", "leaf", "violet", "orange", "pinks", "white"]) {
      k = $268n++;
      m = $268;
      x = (6 + (k * 7));
      $K(p.poly, p, [[[x, 13], [(x + 5), 13], [(x + 6), (40 + ($modn(k, 3) * 5))], [(x - 1), (40 + ($modn(k, 3) * 5))]], m], {lum: 0.6, gradx: -0.3});
    } }
    for (let $270 = 0, $270e = 5; $270 < $270e; $270 += 1) {
      k = $270;
      p.ellipse((9 + (k * 12)), 57, 5, 2.5, $get(["crimson", "white", "black"], $modn(k, 3)));
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_map")(() => {
    let px, p;
    px = $b.list(tx.get("hq_wall"));
    p = P(1007);
    $K(p.rect, p, [4, 6, 56, 36, "black"], {lum: 0.4});
    $K(p.rect, p, [7, 9, 50, 30, "sea"], {lum: 0.45});
    $K(p.poly, p, [[[16, 9], [30, 9], [40, 24], [44, 38], [36, 38], [26, 26], [14, 16]], "sunny"], {lum: 0.6});
    $K(p.circle, p, [38, 24, 2, "crimson"], {lum: 0.9});
    $K(p.circle, p, [30, 16, 1.5, "crimson"], {lum: 0.9});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_bunks")(() => {
    let px, p, y, x;
    px = $b.list(tx.get("hq_wall"));
    p = P(1008);
    for (const $276 of [12, 38]) {
      y = $276;
      $K(p.rect, p, [4, y, 56, 10, "white"], {lum: 0.85});
      $K(p.rect, p, [4, (y + 8), 56, 8, ((y > 20) ? "orange" : "sea")], {lum: 0.55});
      $K(p.ellipse, p, [12, (y + 2), 7, 4, "white"], {lum: 0.98});
    }
    for (const $280 of [3, 59]) {
      x = $280;
      $K(p.rect, p, [x, 6, 3, 56, "chrome"], {lum: 0.6});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_board")(() => {
    let px, p, k, m, x, y;
    px = $b.list(tx.get("hq_wall"));
    p = P(1013);
    $K(p.rect, p, [5, 5, 54, 34, "wood"], {lum: 0.55});
    $K(p.rect, p, [8, 8, 48, 28, "cream"], {lum: 0.45, tex: 0.1});
    { let $284n = 0; for (const $284 of ["crimson", "orange", "leaf", "sunny", "pinks", "violet"]) {
      k = $284n++;
      m = $284;
      { const $285 = (11 + ($modn(k, 3) * 15)), $286 = (10 + (Math.floor(k / 3) * 13));
        x = $285;
        y = $286;
      }
      $K(p.rect, p, [x, y, 11, 11, "white"], {lum: 0.9});
      $K(p.rect, p, [(x + 2), (y + 6), 7, 4, m], {lum: 0.6});
      p.circle((x + 5), (y + 4), 2, "skin");
    } }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_cell")(() => {
    let px, p, k;
    px = $K(plates, null, [1009, "#7890a0", "#2c3840"], {cols: [32, 32], rows: [32, 32]});
    p = P(1010);
    $K(p.rect, p, [8, 6, 48, 54, "shadow"], {lum: 0.12});
    for (let $290 = 0, $290e = 6; $290 < $290e; $290 += 1) {
      k = $290;
      $K(p.rect, p, [(11 + (k * 8)), 6, 3, 54, "raygreen"], {lum: 0.7});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hq_floor")(() => {
    return tiles(1011, "#e8d8b8", "#d8b890", 16, "#b09068");
  });
  $M._t = _t;
  _t = texture("hq_ceil")(() => {
    return band(plain(1012, "#e0e8e0"), 28, 36, "#fffce0");
  });
  $M._t = _t;
  stucco = (seed, base, trim, win = "#5890b0") => {
    let px, x0, y, x, e;
    px = plain(seed, base, 0.16);
    band(px, 0, 4, trim);
    band(px, 58, 64, trim);
    for (const $292 of [8, 38]) {
      x0 = $292;
      for (let $293 = 14, $293e = 40; $293 < $293e; $293 += 1) {
        y = $293;
        for (let $294 = x0, $294e = (x0 + 18); $294 < $294e; $294 += 1) {
          x = $294;
          e = ($in(x, [x0, (x0 + 17)]) || (y === 14 || y === 39));
          $set(px, ($mul(y, T) + x), (($T(e) || (x === (x0 + 8))) ? rgb("#f4f0e8") : scale(win, ((1.2 - ((y - 14) / 60)) + (($modn((x + y), 16) < 4) ? 0.25 : 0)))));
        }
      }
    }
    return px;
  };
  $M.stucco = stucco;
  _t = texture("stucco_a")(() => {
    return stucco(1021, "#f0a8a0", "#f4e8d8");
  });
  $M._t = _t;
  _t = texture("stucco_b")(() => {
    return stucco(1022, "#90d0b8", "#f4e8d8");
  });
  $M._t = _t;
  _t = texture("stucco_c")(() => {
    return stucco(1023, "#f0d890", "#d87850");
  });
  $M._t = _t;
  _t = texture("seawall")(() => {
    let px, y, x;
    px = plain(1024, "#d8d0b8", 0.2);
    for (let $295 = 0, $295e = 30; $295 < $295e; $295 += 1) {
      y = $295;
      for (let $296 = 0, $296e = T; $296 < $296e; $296 += 1) {
        x = $296;
        $set(px, ($mul(y, T) + x), ((y < 18) ? rgb("#58b0d8") : rgb(($modn((x + (y * 3)), 13) ? "#2878a8" : "#c0e8f4"))));
      }
    }
    band(px, 30, 33, "#f4ecd0");
    return px;
  });
  $M._t = _t;
  _t = texture("street")(() => {
    let n, px, y, x;
    n = fbm(random.Random(1025));
    px = (($297) => {
      const $r = [];
      let v;
      for (const $298 of $297) {
        v = $298;
        $r.push(scale("#70707a", (0.85 + $mul(0.25, v))));
      }
      return $r;
    })(n);
    for (let $299 = 0, $299e = T; $299 < $299e; $299 += 1) {
      y = $299;
      for (let $300 = 30, $300e = 34; $300 < $300e; $300 += 1) {
        x = $300;
        if (($modn(y, 32) < 18)) {
          $set(px, ($mul(y, T) + x), rgb("#e8c850"));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sidewalk")(() => {
    return tiles(1026, "#c8bca8", "#c0b4a0", 32, "#908470", 0.16);
  });
  $M._t = _t;
  _t = texture("lawn")(() => {
    let n;
    n = fbm(random.Random(1027), [[8, 0.4], [16, 0.3], [32, 0.3]]);
    return (($301) => {
      const $r = [];
      let v;
      for (const $302 of $301) {
        v = $302;
        $r.push(scale(mix("#4a9838", "#80c050", v), (0.85 + $mul(0.3, v))));
      }
      return $r;
    })(n);
  });
  $M._t = _t;
  front = (seed, base, awning, sign, icon, glass = "sea") => {
    let px, p, k;
    px = plain(seed, base, 0.12);
    p = P(seed);
    $K(p.rect, p, [6, 4, 52, 13, sign], {lum: 0.5});
    $K(p.rect, p, [6, 4, 52, 1, "white"], {lum: 0.9});
    icon(p, 32, 10);
    for (let $305 = 0, $305e = 8; $305 < $305e; $305 += 1) {
      k = $305;
      $K(p.poly, p, [[[(4 + (k * 7)), 19], [(11 + (k * 7)), 19], [(11 + (k * 7)), 27], [(4 + (k * 7)), 27]], ($modn(k, 2) ? awning : "white")], {lum: 0.65});
    }
    $K(p.rect, p, [6, 30, 28, 22, glass], {lum: 0.7, gradx: -0.4});
    $K(p.rect, p, [40, 29, 17, 35, "wood"], {lum: 0.5});
    $K(p.rect, p, [43, 33, 11, 16, glass], {lum: 0.75, gradx: -0.3});
    $K(p.circle, p, [42, 52, 1.5, "gold"], {lum: 0.9});
    return overlay(px, p);
  };
  $M.front = front;
  _scissors = (p, x, y) => {
    let s;
    p.line((x - 8), (y - 4), (x + 6), (y + 3), "chrome", 0.95, 2);
    p.line((x - 8), (y + 4), (x + 6), (y - 3), "chrome", 0.95, 2);
    for (const $311 of [-1, 1]) {
      s = $311;
      p.circle((x + 9), $add(y, $mul(s, 3)), 2.5, "sunny");
    }
    return null;
  };
  $M._scissors = _scissors;
  _antenna = (p, x, y) => {
    let r, s;
    p.line(x, (y + 5), x, (y - 4), "chrome", 0.95, 2);
    for (const $312 of [5, 9]) {
      r = $312;
      for (const $313 of [-1, 1]) {
        s = $313;
        p.line($add(x, $mul(s, r)), (y - 4), $add(x, $mul(s, r)), (y + 2), "sunny", 0.9, 1.5);
      }
    }
    return null;
  };
  $M._antenna = _antenna;
  _cross = (p, x, y) => {
    $K(p.rect, p, [(x - 2), (y - 5), 4, 10, "crimson"], {lum: 0.7});
    $K(p.rect, p, [(x - 5), (y - 2), 10, 4, "crimson"], {lum: 0.7});
    return null;
  };
  $M._cross = _cross;
  _bird = (p, x, y) => {
    $K(p.ellipse, p, [x, y, 7, 4, "neon"], {lum: 0.6});
    p.chain([[(x + 5), (y - 1)], [(x + 10), (y - 4)], [(x + 12), (y - 1)]], 1.5, 1, "neon");
    return null;
  };
  $M._bird = _bird;
  _news = (p, x, y) => {
    let k;
    $K(p.rect, p, [(x - 9), (y - 4), 18, 9, "white"], {lum: 0.95});
    for (let $318 = 0, $318e = 3; $318 < $318e; $318 += 1) {
      k = $318;
      $K(p.rect, p, [(x - 7), ((y - 2) + (k * 2)), (14 - (k * 3)), 1, "black"], {lum: 0.2});
    }
    return null;
  };
  $M._news = _news;
  _palm = (p, x, y) => {
    let s;
    p.rect((x - 1), (y - 2), 2, 8, "wood");
    for (const $320 of [-1, 1]) {
      s = $320;
      p.chain([[x, (y - 2)], [$add(x, $mul(s, 5)), (y - 5)], [$add(x, $mul(s, 9)), y]], 1.5, 1, "raygreen");
    }
    return null;
  };
  $M._palm = _palm;
  _sun = (p, x, y) => {
    let k, a;
    $K(p.circle, p, [x, y, 4.5, "sunny"], {lum: 0.85});
    for (let $322 = 0, $322e = 8; $322 < $322e; $322 += 1) {
      k = $322;
      a = ((k * math.pi) / 4);
      p.line((x + (5 * math.cos(a))), (y + (5 * math.sin(a))), (x + (8 * math.cos(a))), (y + (7 * math.sin(a))), "sunny", 0.8, 1);
    }
    return null;
  };
  $M._sun = _sun;
  for (const $323 of $d(["front_boutique", [1031, "#e8c8d8", "violet", "violet", _scissors], "front_radio", [1032, "#b8c8b0", "sunny", "black", _antenna], "front_hosp", [1033, "#e8e8e8", "sea", "white", _cross], "front_diner", [1034, "#a0d8e0", "neon", "black", _bird], "front_news", [1035, "#d8c8a0", "black", "blue", _news], "front_palms", [1036, "#f0e0c0", "leaf", "black", _palm], "front_house", [1037, "#9ad0c8", "orange", "sea", _sun]]).items()) {
    const $324 = $u($323);
    _n = $324[0];
    _args = $324[1];
    texture(_n)((($a) => ((a = $a) => front(...a)))(_args));
  }
  _t = texture("front_farwell")(() => {
    let px, p, x, y;
    px = front(1038, "#d8e0d0", "crimson", "leaf", _cross, "shadow");
    p = P(1039);
    $K(p.poly, p, [[[38, 28], [60, 26], [62, 64], [36, 64], [42, 50], [36, 40]], "shadow"], {lum: 0.05});
    for (const $326 of [[8, 34], [16, 46], [26, 32], [30, 48]]) {
      const $327 = $u($326);
      x = $327[0];
      y = $327[1];
      $K(p.poly, p, [[[x, y], [(x + 6), (y + 2)], [(x + 2), (y + 7)]], "sea"], {lum: 0.9});
    }
    p.line(2, 56, 62, 50, "sunny", 0.9, 3);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("front_gate")(() => {
    let px, y, p, x;
    px = $b.list(tx.get("seawall"));
    for (let $329 = 6, $329e = 64; $329 < $329e; $329 += 1) {
      y = $329;
      for (let $330 = 0, $330e = T; $330 < $330e; $330 += 1) {
        x = $330;
        if ((($modn((x + y), 8) === 0) || ($modn((x - y), 8) === 0))) {
          $set(px, ($mul(y, T) + x), rgb("#a8b0b8"));
        } else if ((y >= 30)) {
          $set(px, ($mul(y, T) + x), scale("#3a5a34", (0.8 + ($modn(((x * 7) + (y * 3)), 9) / 24))));
        }
      }
    }
    p = P(1040);
    $K(p.rect, p, [8, 14, 48, 18, "sunny"], {lum: 0.7});
    $K(p.rect, p, [8, 14, 48, 2, "crimson"], {lum: 0.6});
    $K(p.rect, p, [12, 20, 40, 3, "black"], {lum: 0.2});
    $K(p.rect, p, [16, 26, 32, 2, "black"], {lum: 0.2});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("store_wall")(() => {
    let px;
    px = plain(1041, "#e8ece0");
    band(px, 10, 14, "#c83048");
    band(px, 56, 64, "#8a9a88");
    return px;
  });
  $M._t = _t;
  shelf = (seed, wreck = false) => {
    let rng, px, p, j, y, x, w, h;
    rng = random.Random(seed);
    px = plain(seed, "#b8c0b8");
    p = P(seed);
    $K(p.rect, p, [2, 4, 60, 58, "shadow"], {lum: 0.22});
    for (let $336 = 0, $336e = 4; $336 < $336e; $336 += 1) {
      j = $336;
      y = (16 + (j * 15));
      x = 4;
      while ((x < 58)) {
        w = rng.randint(4, 8);
        if ((!$T(wreck) || (rng.random() < 0.35))) {
          h = rng.randint(6, 10);
          $K(p.rect, p, [x, (y - h), w, h, rng.choice(["crimson", "sea", "sunny", "white", "mint", "pinks", "orange"])], {lum: 0.6, gradx: -0.3});
        }
        x = (x + (w + 1));
      }
      if ((!$T(wreck) || (j !== 1))) {
        $K(p.rect, p, [2, y, 60, 2, "chrome"], {lum: 0.7});
      } else {
        p.line(2, y, 62, (y + 12), "chrome", 0.6, 2.5);
      }
    }
    return overlay(px, p);
  };
  $M.shelf = shelf;
  _t = texture("store_shelf")(() => {
    return shelf(1042);
  });
  $M._t = _t;
  _t = texture("store_wreck")(() => {
    return shelf(1043, true);
  });
  $M._t = _t;
  _t = texture("store_floor")(() => {
    return tiles(1044, "#e0dcd0", "#b8c8c0", 16, "#98a098");
  });
  $M._t = _t;
  _t = texture("store_ceil")(() => {
    let px, y, x;
    px = tiles(1045, "#e8e8e0", "#e0e0d8", 32, "#b0b0a8");
    for (let $339 = 8, $339e = 24; $339 < $339e; $339 += 1) {
      y = $339;
      for (let $340 = 4, $340e = 60; $340 < $340e; $340 += 1) {
        x = $340;
        $set(px, ($mul(y, T) + x), rgb("#ffffff"));
      }
    }
    return px;
  });
  $M._t = _t;
  lab = (seed, stripe) => {
    let px;
    px = tiles(seed, "#d0dce0", "#c8d4dc", 16, "#98a8b0", 0.08);
    band(px, 30, 35, stripe);
    band(px, 58, 64, "#586870");
    return px;
  };
  $M.lab = lab;
  _t = texture("lab_wall")(() => {
    return lab(1051, "#3888b0");
  });
  $M._t = _t;
  _t = texture("lab_window")(() => {
    let px, p, x, m;
    px = $b.list(tx.get("lab_wall"));
    p = P(1052);
    $K(p.rect, p, [6, 8, 52, 34, "chrome"], {lum: 0.5});
    $K(p.rect, p, [9, 11, 46, 28, "sea"], {lum: 0.2});
    $K(p.rect, p, [9, 32, 46, 2, "chrome"], {lum: 0.6});
    for (const $344 of [[14, "raygreen"], [25, "pinks"], [36, "sunny"], [47, "raygreen"]]) {
      const $345 = $u($344);
      x = $345[0];
      m = $345[1];
      $K(p.ellipse, p, [x, 28, 4, 4, m], {lum: 0.7});
      $K(p.rect, p, [(x - 1), 18, 3, 8, "glass"], {lum: 0.8});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("lab_door")(() => {
    return $K(door, null, [$b.list(tx.get("lab_wall")), "chrome"], {trim: "sea"});
  });
  $M._t = _t;
  _t = texture("lab_locked")(() => {
    return lamp($b.list(tx.get("lab_door")));
  });
  $M._t = _t;
  _t = texture("lab_floor")(() => {
    return tiles(1053, "#8898a0", "#7c8c94", 32, "#506068");
  });
  $M._t = _t;
  _t = texture("lab_ceil")(() => {
    let px;
    px = tiles(1054, "#c0c8cc", "#b8c0c4", 32, "#8c9498");
    return band(px, 26, 38, "#f0fcff");
  });
  $M._t = _t;
  _t = texture("red_wall")(() => {
    return lab(1055, "#c83048");
  });
  $M._t = _t;
  _t = texture("red_vats")(() => {
    let px, p, x, k;
    px = $b.list(tx.get("red_wall"));
    p = P(1056);
    for (const $348 of [16, 48]) {
      x = $348;
      $K(p.rect, p, [(x - 11), 6, 22, 52, "chrome"], {lum: 0.45, gradx: -0.4});
      $K(p.rect, p, [(x - 8), 11, 16, 40, "raygreen"], {lum: 0.45, gradx: -0.4});
      for (let $351 = 0, $351e = 5; $351 < $351e; $351 += 1) {
        k = $351;
        $K(p.circle, p, [((x - 4) + $modn((k * 5), 9)), (16 + (k * 7)), 1.5, "raygreen"], {lum: 0.95});
      }
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("red_door")(() => {
    return $K(door, null, [$b.list(tx.get("red_wall")), "chrome"], {trim: "crimson"});
  });
  $M._t = _t;
  _t = texture("red_locked")(() => {
    return lamp($b.list(tx.get("red_door")));
  });
  $M._t = _t;
  _t = texture("palms_wall")(() => {
    let px, y, x, c;
    px = [];
    for (let $353 = 0, $353e = T; $353 < $353e; $353 += 1) {
      y = $353;
      for (let $354 = 0, $354e = T; $354 < $354e; $354 += 1) {
        x = $354;
        c = ($modn(Math.floor(x / 8), 2) ? "#e8d0a0" : "#e0c088");
        if (((Math.pow(($modn(x, 16) - 12), 2) + Math.pow(($modn(y, 16) - 8), 2)) < 7)) {
          c = "#c88858";
        }
        $n.append(px, rgb(c));
      }
    }
    band(px, 40, 43, "#8a5a30");
    for (let $355 = 43, $355e = 64; $355 < $355e; $355 += 1) {
      y = $355;
      for (let $356 = 0, $356e = T; $356 < $356e; $356 += 1) {
        x = $356;
        $set(px, ($mul(y, T) + x), scale("#a87848", ($in($modn(x, 16), [0, 15]) ? 0.75 : 1.05)));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("palms_art")(() => {
    let px, p;
    px = $b.list(tx.get("palms_wall"));
    p = P(1061);
    $K(p.rect, p, [14, 6, 36, 32, "gold"], {lum: 0.6});
    $K(p.rect, p, [17, 9, 30, 26, "crimson"], {lum: 0.3});
    p.ellipse(32, 20, 6, 7, "skin");
    $K(p.ellipse, p, [32, 14, 7, 4, "white"], {lum: 0.8});
    $K(p.poly, p, [[[20, 35], [25, 28], [39, 28], [44, 35]], "black"], {lum: 0.35});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("palms_door")(() => {
    return $K(door, null, [$b.list(tx.get("palms_wall")), "wood"], {window: false, trim: "gold"});
  });
  $M._t = _t;
  _t = texture("palms_locked")(() => {
    return $K(lamp, null, [$b.list(tx.get("palms_door"))], {col: "#ffb020"});
  });
  $M._t = _t;
  _t = texture("palms_floor")(() => {
    let n, px, y, x, c;
    n = fbm(random.Random(1062));
    px = [];
    for (let $361 = 0, $361e = T; $361 < $361e; $361 += 1) {
      y = $361;
      for (let $362 = 0, $362e = T; $362 < $362e; $362 += 1) {
        x = $362;
        c = "#a03048";
        if ((($modn((x + y), 16) === 0) || ($modn((x - y), 16) === 0))) {
          c = "#d8a040";
        } else if (((Math.pow(($modn(x, 16) - 8), 2) + Math.pow($modn(y, 16), 2)) < 8)) {
          c = "#e0b860";
        }
        $n.append(px, scale(c, (0.8 + $mul(0.3, $get(n, ($mul(y, T) + x))))));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("palms_ceil")(() => {
    let px, p;
    px = plain(1063, "#f0e4c8");
    p = P(1064);
    $K(p.circle, p, [32, 32, 9, "gold"], {lum: 0.7});
    $K(p.circle, p, [32, 32, 6, "white"], {lum: 1.0});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("gk_wall")(() => {
    let rng, n, px, p, k, x;
    rng = random.Random(1071);
    n = fbm(rng, [[8, 0.5], [16, 0.5]]);
    px = (($365) => {
      const $r = [];
      let v;
      for (const $366 of $365) {
        v = $366;
        $r.push(scale("#24401c", (0.6 + $mul(0.9, v))));
      }
      return $r;
    })(n);
    p = P(1072);
    for (let $367 = 0, $367e = 7; $367 < $367e; $367 += 1) {
      k = $367;
      x = ((k * 10) + rng.randint(0, 5));
      $K(p.chain, p, [[[x, 64], [(x + rng.randint(-5, 5)), 36], [(x + rng.randint(-8, 8)), 0]], 3.5, 2, "wood"], {tex: 0.2});
    }
    for (let $369 = 0, $369e = 30; $369 < $369e; $369 += 1) {
      k = $369;
      $K(p.ellipse, p, [rng.randint(0, 63), rng.randint(0, 40), 6, 3, "leaf"], {angle: $mul(rng.random(), 3)});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("gk_sign")(() => {
    let px, p, x;
    px = $b.list(tx.get("gk_wall"));
    p = P(1073);
    $K(p.rect, p, [4, 10, 56, 30, "sunny"], {lum: 0.55, tex: 0.2});
    $K(p.rect, p, [4, 10, 56, 3, "crimson"], {lum: 0.5});
    $K(p.rect, p, [4, 37, 56, 3, "crimson"], {lum: 0.5});
    p.ellipse(16, 26, 8, 6, "gator");
    $K(p.circle, p, [13, 21, 2.5, "white"], {lum: 0.9});
    $K(p.rect, p, [28, 20, 26, 4, "gator"], {lum: 0.4});
    $K(p.rect, p, [28, 28, 20, 4, "gator"], {lum: 0.4});
    for (const $377 of [10, 52]) {
      x = $377;
      p.rect(x, 40, 4, 24, "wood");
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("gk_booth")(() => {
    let px, p, k;
    px = $b.list(tx.get("gk_wall"));
    p = P(1074);
    for (let $378 = 0, $378e = 9; $378 < $378e; $378 += 1) {
      k = $378;
      $K(p.rect, p, [(4 + (k * 6)), 6, 6, 56, ($modn(k, 2) ? "crimson" : "cream")], {lum: 0.5, tex: 0.15});
    }
    $K(p.rect, p, [14, 18, 36, 20, "shadow"], {lum: 0.1});
    $K(p.rect, p, [10, 38, 44, 4, "wood"], {lum: 0.6});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("gk_jaws")(() => {
    let px, p, s, k, x;
    px = $b.list(tx.get("gk_wall"));
    p = P(1075);
    $K(p.ellipse, p, [32, 26, 32, 26, "gator"], {tex: 0.15});
    for (const $383 of [-1, 1]) {
      s = $383;
      $K(p.circle, p, [(32 + $mul(s, 16)), 8, 8, "white"], {lum: 0.9});
      $K(p.circle, p, [(32 + $mul(s, 16)), 10, 4, "black"], {lum: 0.1});
    }
    $K(p.rect, p, [6, 26, 52, 38, "crimson"], {lum: 0.25});
    for (let $387 = 0, $387e = 6; $387 < $387e; $387 += 1) {
      k = $387;
      x = (7 + (k * 9));
      $K(p.poly, p, [[[x, 26], [(x + 8), 26], [(x + 4), 46]], "white"], {lum: 0.9});
      $K(p.poly, p, [[[x, 64], [(x + 8), 64], [(x + 4), 46]], "white"], {lum: 0.75});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("gk_floor")(() => {
    let n;
    n = fbm(random.Random(1076), [[4, 0.5], [16, 0.5]]);
    return (($390) => {
      const $r = [];
      let v;
      for (const $391 of $390) {
        v = $391;
        $r.push(scale(mix("#6a5c38", "#4a6a30", v), (0.75 + $mul(0.45, v))));
      }
      return $r;
    })(n);
  });
  $M._t = _t;
  _t = texture("gk_water")(() => {
    let n;
    n = fbm(random.Random(1077), [[8, 0.6], [16, 0.4]]);
    return (($392) => {
      const $r = [];
      let v;
      for (const $393 of $392) {
        v = $393;
        $r.push(scale(mix("#20483c", "#5a9048", Math.max(0, ($mul(v, 2) - 0.9))), (0.8 + $mul(0.4, v))));
      }
      return $r;
    })(n);
  });
  $M._t = _t;
  _t = texture("lair_wall")(() => {
    let px, y, x;
    px = $K(plates, null, [1081, "#6a5a88", "#1c1430"], {cols: [32, 32], rows: [40, 24]});
    for (const $394 of [38, 39]) {
      y = $394;
      for (let $395 = 0, $395e = T; $395 < $395e; $395 += 1) {
        x = $395;
        $set(px, ($mul(y, T) + x), rgb("#70ff80"));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("lair_console")(() => {
    let rng, px, p, k;
    rng = random.Random(1082);
    px = $b.list(tx.get("lair_wall"));
    p = P(1083);
    $K(p.rect, p, [3, 6, 58, 30, "black"], {lum: 0.35});
    $K(p.rect, p, [7, 9, 28, 22, "raygreen"], {lum: 0.25});
    $K(p.chain, p, [[[8, 24], [14, 14], [20, 27], [27, 12], [34, 22]], 1, 1, "raygreen"], {lum: 0.9});
    for (let $399 = 0, $399e = 18; $399 < $399e; $399 += 1) {
      k = $399;
      $K(p.rect, p, [(39 + ($modn(k, 4) * 5)), (10 + (Math.floor(k / 4) * 5)), 3, 3, rng.choice(["crimson", "sunny", "raygreen", "sea"])], {lum: 0.75});
    }
    $K(p.rect, p, [2, 40, 60, 8, "chrome"], {lum: 0.5});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("lair_tubes")(() => {
    let px, p, x;
    px = $b.list(tx.get("lair_wall"));
    p = P(1084);
    for (const $402 of [16, 48]) {
      x = $402;
      $K(p.rect, p, [(x - 11), 3, 22, 58, "chrome"], {lum: 0.4, gradx: -0.4});
      $K(p.rect, p, [(x - 8), 8, 16, 46, "sea"], {lum: 0.45, gradx: -0.4});
      $K(p.ellipse, p, [x, 19, 4, 5, "sea"], {lum: 0.15});
      $K(p.rect, p, [(x - 5), 25, 10, 26, "sea"], {lum: 0.15});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("lair_door")(() => {
    return $K(door, null, [$b.list(tx.get("lair_wall")), "violet"], {window: false, trim: "sunny"});
  });
  $M._t = _t;
  _t = texture("lair_locked")(() => {
    return lamp($b.list(tx.get("lair_door")));
  });
  $M._t = _t;
  _t = texture("lair_floor")(() => {
    let px;
    px = $K(plates, null, [1085, "#4a4460", "#181424"], {cols: [32, 32], rows: [32, 32], grime: 0.2});
    return px;
  });
  $M._t = _t;
  _t = texture("lair_ceil")(() => {
    let px;
    px = $K(plates, null, [1086, "#34304a", "#100c1c"], {cols: [64], rows: [32, 32], rivets: false});
    return band(px, 14, 18, "#c8a8f0");
  });
  $M._t = _t;
  _t = texture("halftone")(() => {
    let px, y, x, d;
    px = [];
    for (let $407 = 0, $407e = T; $407 < $407e; $407 += 1) {
      y = $407;
      for (let $408 = 0, $408e = T; $408 < $408e; $408 += 1) {
        x = $408;
        d = math.hypot(($modn((x + ($modn(Math.floor(y / 8), 2) ? 4 : 0)), 8) - 4), ($modn(y, 8) - 4));
        $n.append(px, rgb(((d < 2.6) ? "#d87838" : "#f0b048")));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("comicframe")(() => {
    let px, y, x, d;
    px = [];
    for (let $409 = 0, $409e = T; $409 < $409e; $409 += 1) {
      y = $409;
      for (let $410 = 0, $410e = T; $410 < $410e; $410 += 1) {
        x = $410;
        d = math.hypot(($modn((x + ($modn(Math.floor(y / 8), 2) ? 4 : 0)), 8) - 4), ($modn(y, 8) - 4));
        $n.append(px, rgb(((d < 2.3) ? "#3878b8" : "#2860a0")));
      }
    }
    return px;
  });
  $M._t = _t;
}
