// Written by tools/port_blobber.py from the Python Blobber's sunshine2_art.py: change that instead.
import { $D, $K, $S, $T, $add, $b, $bits, $d, $dict, $get, $in, $min2, $mod, $modn, $mul, $n, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let random, D, tx, picture, eye, rgb, scale, texture, T, fbm, overlay, S, A, P, mats, man, woman, mans_suit, plain, band, tiles, door, lamp, front, _register, _trim, WHITE, BLACK, GREY, RED, ORANGE, YELLOW, GREEN, TEAL, BLUE, NAVY, PURPLE, PINK, BROWN, SILVER, GOLD, shape, fill, box, ellipse, mirror, flare, legs, shade, blend, ballgown, cocktail, swimsuit, wetsuit, boardshorts, pyjamas, nightgown, masterpiece, bunnies, flipflops, divemask, surfboard, shears, joints, stand, apron, sprayer, atomiser, lampgun, tape, santacoat, santahat, topknot, JOINTS, STAND, wax, MISSING, _n, _look, _pieces, _hair, PEOPLE, _without_her, _p, _rack, _gown_sign, _wave, _moon, _args, _t, _planks, _window, _window_px, WHERE, _windows, window_picture, DISPLAYS, SHOES, decor_picture, _title_figures, _front;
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
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.scale = scale;
  texture = $req("textures").texture;
  T = $req("textures").T;
  fbm = $req("textures").fbm;
  overlay = $req("textures").overlay;
  $M.texture = texture;
  $M.T = T;
  $M.fbm = fbm;
  $M.overlay = overlay;
  S = $req("sunshine_doll");
  $M.S = S;
  A = $req("sunshine_art");
  $M.A = A;
  P = $req("sunshine_art").P;
  mats = $req("sunshine_art").mats;
  man = $req("sunshine_art").man;
  woman = $req("sunshine_art").woman;
  mans_suit = $req("sunshine_art").mans_suit;
  plain = $req("sunshine_art").plain;
  band = $req("sunshine_art").band;
  tiles = $req("sunshine_art").tiles;
  door = $req("sunshine_art").door;
  lamp = $req("sunshine_art").lamp;
  front = $req("sunshine_art").front;
  _register = $req("sunshine_art")._register;
  _trim = $req("sunshine_art")._trim;
  $M.P = P;
  $M.mats = mats;
  $M.man = man;
  $M.woman = woman;
  $M.mans_suit = mans_suit;
  $M.plain = plain;
  $M.band = band;
  $M.tiles = tiles;
  $M.door = door;
  $M.lamp = lamp;
  $M.front = front;
  $M._register = _register;
  $M._trim = _trim;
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
  { const $1 = S.shape, $2 = S.fill, $3 = S.box, $4 = S.ellipse, $5 = S.mirror, $6 = S.flare, $7 = S.legs, $8 = S.shade, $9 = S.blend;
    shape = $1;
    fill = $2;
    box = $3;
    ellipse = $4;
    mirror = $5;
    flare = $6;
    legs = $7;
    shade = $8;
    blend = $9;
  }
  $M.shape = shape;
  $M.fill = fill;
  $M.box = box;
  $M.ellipse = ellipse;
  $M.mirror = mirror;
  $M.flare = flare;
  $M.legs = legs;
  $M.shade = shade;
  $M.blend = blend;
  ballgown = shape($shell.called((f, a, b) => {
    let d, sk, x, y;
    d = fill($sub(f.torso(26, 39), ellipse(20, 25, 3, 2.5)), a);
    d.update(fill(mirror(ellipse(((20 - f.half(25)) - 1), 26, 3, 2.4)), a));
    sk = $d([]);
    for (const $10 of flare(37, 69, 6, 17)) {
      const $11 = $u($10);
      x = $11[0];
      y = $11[1];
      $set(sk, [x, y], (($modn(($mul(x, 2) + Math.floor(y / 12)), 7) === 0) ? shade(a, 0.82) : a));
    }
    for (let $12 = 3, $12e = 37; $12 < $12e; $12 += 1) {
      x = $12;
      y = (60 + Math.abs(($mod(x, 8) - 4)));
      if ($in([x, y], sk)) {
        {
          const $13 = b;
          $set(sk, [x, y], $13);
          $set(sk, [x, (y + 1)], $13);
        }
      }
    }
    d.update(fill(f.torso(37, 38), b));
    return [["suit", d], ["skirt", sk]];
  }, "ballgown"));
  $M.ballgown = ballgown;
  cocktail = shape($shell.called((f, a, b) => {
    let d, sk, x, y;
    d = fill($bits("|", $bits("|", f.torso(26, 41), box(16, 23, 17, 26)), box(22, 23, 23, 26)), a);
    sk = fill(flare(38, 52, 7, 9), a);
    for (const $14 of $add($b.list(d), $b.list(sk))) {
      const $15 = $u($14);
      x = $15[0];
      y = $15[1];
      if (($mod($add($mul(x, 5), $mul(y, 3)), 19) === 0)) {
        $set(($in([x, y], d) ? d : sk), [x, y], b);
      }
    }
    return [["suit", d], ["skirt", sk]];
  }, "cocktail"));
  $M.cocktail = cocktail;
  swimsuit = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = fill($bits("|", $bits("|", $bits("|", f.torso(25, 44), legs(45, 49)), box(16, 22, 17, 25)), box(22, 22, 23, 25)), a);
    for (const $16 of $b.list(d)) {
      const $17 = $u($16);
      x = $17[0];
      y = $17[1];
      if (((y > 25) && (($18) => (1.5 < $18) && ($18 < 3))(((Math.abs((x - 19.5)) - f.half($min2(y, 44))) + 4)))) {
        $set(d, [x, y], b);
      }
    }
    return [["suit", d]];
  }, "swimsuit"));
  $M.swimsuit = swimsuit;
  wetsuit = shape($shell.called((f, a, b) => {
    let low, d, y;
    low = fill($bits("|", f.torso(43, 44), legs(45, 62)), a);
    d = fill($bits("|", f.torso(22, 44), f.arms(24, 41)), a);
    d.update(fill(f.torso(25, 30), b));
    d.update(fill(f.arms(39, 41), b));
    low.update(fill(legs(60, 62), b));
    for (let $19 = 23, $19e = 40; $19 < $19e; $19 += 1) {
      y = $19;
      $set(d, [20, y], shade(a, 1.8));
    }
    return [["legs", low], ["suit", d]];
  }, "wetsuit"));
  $M.wetsuit = wetsuit;
  boardshorts = shape($shell.called((f, a, b) => {
    let d, low, x, y;
    d = fill($bits("|", f.torso(23, 41), f.arms(24, 36)), a);
    d.update(fill(f.arms(35, 36), b));
    low = fill($bits("|", f.torso(41, 44), $sub(legs(45, 56, 1), box(19, 46, 20, 57))), b);
    for (const $20 of $b.list(low)) {
      const $21 = $u($20);
      x = $21[0];
      y = $21[1];
      if (($mod($add($mul(x, 3), $mul(y, 5)), 17) < 2)) {
        $set(low, [x, y], a);
      }
    }
    return [["legs", low], ["suit", d]];
  }, "boardshorts"));
  $M.boardshorts = boardshorts;
  pyjamas = shape($shell.called((f, a, b) => {
    let d, low, px, y, k, x;
    d = fill($bits("|", f.torso(23, 45, 1), f.arms(24, 43)), a);
    low = fill($bits("|", f.torso(43, 44), legs(45, 67, 1)), a);
    for (const $22 of [d, low]) {
      px = $22;
      for (const $23 of $b.list(px)) {
        const $24 = $u($23);
        x = $24[0];
        y = $24[1];
        if (($mod(x, 4) === 0)) {
          $set(px, [x, y], blend(a, b, 0.6));
        }
      }
    }
    for (let $25 = 27, $25e = 45; $25 < $25e; $25 += 4) {
      y = $25;
      $set(d, [20, y], b);
    }
    for (let $26 = 0, $26e = 4; $26 < $26e; $26 += 1) {
      k = $26;
      {
        const $27 = b;
        $set(d, [(17 + Math.floor(k / 2)), (23 + k)], $27);
        $set(d, [(22 - Math.floor(k / 2)), (23 + k)], $27);
      }
    }
    d.update(fill($bits("|", box(23, 30, 25, 30), f.arms(43, 43)), b));
    return [["legs", low], ["suit", d]];
  }, "pyjamas"));
  $M.pyjamas = pyjamas;
  nightgown = shape($shell.called((f, a, b) => {
    let d, sk, x, y;
    d = fill($bits("|", S.scoop(f.torso(23, 44, 1), 2), f.arms(24, 42)), a);
    sk = fill(flare(36, 66, 7, 12), a);
    for (const $28 of $b.list(sk)) {
      const $29 = $u($28);
      x = $29[0];
      y = $29[1];
      if ((($mod(x, 5) === 0) && (y > 42))) {
        $set(sk, [x, y], shade(a, 0.86));
      }
    }
    sk.update(fill(flare(65, 66, 12, 12), b));
    d.update(fill(f.arms(41, 42), b));
    d.update(fill($bits("|", $bits("|", box(18, 26, 21, 27), box(17, 28, 17, 30)), box(22, 28, 22, 30)), b));
    return [["suit", d], ["skirt", sk]];
  }, "nightgown"));
  $M.nightgown = nightgown;
  masterpiece = shape($shell.called((f, a, b) => {
    let low, d, k, x, y, sk;
    low = fill($bits("|", f.torso(43, 44), legs(45, 67)), a);
    d = fill($bits("|", f.torso(23, 44), f.arms(24, 43)), a);
    for (let $30 = 0, $30e = 9; $30 < $30e; $30 += 1) {
      k = $30;
      for (const $31 of [(19 - Math.floor(k / 2)), (20 + Math.floor(k / 2))]) {
        x = $31;
        $set(d, [x, (36 - k)], b);
      }
    }
    for (const $32 of legs(45, 67)) {
      const $33 = $u($32);
      x = $33[0];
      y = $33[1];
      if ((!$in([x, y], legs(45, 67, -1)) && (Math.abs((x - 19.5)) > 4))) {
        $set(low, [x, y], b);
      }
    }
    d.update(fill($bits("|", $bits("|", f.torso(23, 24), f.arms(24, 25, 1)), f.torso(37, 38)), b));
    sk = fill($sub(flare(40, 62, 7, 13), flare(40, 62, 5, 4)), blend(a, b, 0.18));
    sk.update((($34) => {
      const $r = new $D();
      let x, y;
      for (const $35 of $34) {
        const $36 = $u($35);
        x = $36[0];
        y = $36[1];
        if (!((y > 60))) continue;
        $r.set([x, y], b);
      }
      return $r;
    })(sk));
    return [["legs", low], ["suit", d], ["skirt", sk]];
  }, "masterpiece"));
  $M.masterpiece = masterpiece;
  bunnies = shape($shell.called((f, a, b) => {
    let d, x;
    d = fill(mirror(ellipse(16, 67.5, 3.6, 2.6)), a);
    d.update(fill(mirror($bits("|", box(14, 62, 14, 65), box(17, 62, 17, 65))), a));
    d.update(fill(mirror(box(13, 69, 18, 69)), b));
    for (const $37 of [15, 17, 22, 24]) {
      x = $37;
      $set(d, [x, 67], "#2a1e2e");
    }
    return [["boots", d]];
  }, "bunnies"));
  $M.bunnies = bunnies;
  flipflops = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", box(14, 69, 18, 70), box(21, 69, 25, 70)), a);
    d.update(fill(mirror(box(15, 67, 17, 67)), b));
    return [["boots", d]];
  }, "flipflops"));
  $M.flipflops = flipflops;
  divemask = shape($shell.called((f, a, b) => {
    let d, glass;
    d = fill(box(13, 10, 26, 15), b);
    glass = fill(box(14, 11, 25, 14), blend(a, "#e8ffff", 0.35));
    d.update((($38) => {
      const $r = new $D();
      let q, c;
      for (const $39 of $38) {
        const $40 = $u($39);
        q = $40[0];
        c = $40[1];
        if (!(!$in($get(q, 0), [19, 20]))) continue;
        $r.set(q, c);
      }
      return $r;
    })(glass.items()));
    d.update(fill(box(28, 3, 28, 17), a));
    return [["mask", d]];
  }, "divemask"));
  $M.divemask = divemask;
  surfboard = shape($shell.called((f, a, b) => {
    let d, y, w;
    d = $d([]);
    for (let $41 = 10, $41e = 69; $41 < $41e; $41 += 1) {
      y = $41;
      w = Math.min(4, (Math.floor((y - 9) / 2) + 1), (Math.floor((70 - y) / 2) + 1));
      d.update(fill(box((34 - w), y, (33 + w), y), a));
      {
        const $42 = b;
        $set(d, [33, y], $42);
        $set(d, [34, y], $42);
      }
    }
    return [["held", d]];
  }, "surfboard"));
  $M.surfboard = surfboard;
  shears = shape($shell.called((f, a, b) => {
    let d, k, s;
    d = $d([]);
    for (let $43 = 0, $43e = 22; $43 < $43e; $43 += 1) {
      k = $43;
      for (const $44 of [-1, 1]) {
        s = $44;
        $set(d, [(33 + $mul(s, Math.floor(k / 8))), (42 - k)], a);
        $set(d, [((33 + $mul(s, Math.floor(k / 8))) + 1), (42 - k)], shade(a, 1.2));
      }
    }
    d.update(fill($bits("|", $sub(ellipse(30.5, 47, 3, 4), ellipse(30.5, 47, 1.4, 2.2)), $sub(ellipse(36.5, 47, 3, 4), ellipse(36.5, 47, 1.4, 2.2))), b));
    return [["held", d]];
  }, "shears"));
  $M.shears = shears;
  joints = shape($shell.called((f, a, b) => {
    let d;
    d = (($45) => {
      const $r = new $D();
      let q;
      for (const $46 of $45) {
        q = $46;
        $r.set(q, a);
      }
      return $r;
    })($bits("|", f.arms(33, 33), f.arms(42, 42)));
    d.update((($47) => {
      const $r = new $D();
      let q;
      for (const $48 of $47) {
        q = $48;
        $r.set(q, a);
      }
      return $r;
    })(legs(56, 56)));
    d.update((() => {
      const $r = new $D();
      let x;
      for (let $50 = 18, $50e = 22; $50 < $50e; $50 += 1) {
        x = $50;
        $r.set([x, 21], a);
      }
      return $r;
    })());
    return [["legs", (($51) => {
      const $r = new $D();
      let q, c;
      for (const $52 of $51) {
        const $53 = $u($52);
        q = $53[0];
        c = $53[1];
        if (!(($get(q, 1) > 44))) continue;
        $r.set(q, c);
      }
      return $r;
    })(d.items())], ["gloves", (($54) => {
      const $r = new $D();
      let q, c;
      for (const $55 of $54) {
        const $56 = $u($55);
        q = $56[0];
        c = $56[1];
        if (!((($57) => (23 < $57) && ($57 <= 44))($get(q, 1)))) continue;
        $r.set(q, c);
      }
      return $r;
    })(d.items())], ["clasp", (($58) => {
      const $r = new $D();
      let q, c;
      for (const $59 of $58) {
        const $60 = $u($59);
        q = $60[0];
        c = $60[1];
        if (!(($get(q, 1) <= 23))) continue;
        $r.set(q, c);
      }
      return $r;
    })(d.items())]];
  }, "joints"));
  $M.joints = joints;
  stand = shape($shell.called((f, a, b) => {
    let d;
    d = fill(ellipse(20, 70, 12, 1.6), a);
    d.update(fill(box(19, 48, 20, 69), b));
    return [["behind", d]];
  }, "stand"));
  $M.stand = stand;
  apron = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", f.torso(28, 44, -1), flare(40, 56, 6, 7)), a);
    d.update((($61) => {
      const $r = new $D();
      let q;
      for (const $62 of $61) {
        q = $62;
        $r.set(q, a);
      }
      return $r;
    })($bits("|", box(16, 23, 16, 28), box(23, 23, 23, 28))));
    d.update(fill($bits("|", $bits("|", box(16, 44, 23, 44), box(16, 44, 16, 49)), box(23, 44, 23, 49)), b));
    return [["over", d]];
  }, "apron"));
  $M.apron = apron;
  sprayer = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(29, 40, 35, 52), a);
    d.update(fill($bits("|", $bits("|", box(30, 36, 34, 39), box(24, 41, 29, 43)), box(27, 34, 30, 36)), b));
    d.update(fill(box(30, 45, 34, 47), "#ffd8b0"));
    return [["held", d]];
  }, "sprayer"));
  $M.sprayer = sprayer;
  atomiser = shape($shell.called((f, a, b) => {
    let d;
    d = fill(ellipse(33, 46, 4, 4.4), a);
    d.update(fill($bits("|", box(32, 39, 34, 41), box(28, 39, 31, 40)), b));
    d.update(fill(ellipse(38, 41, 1.8, 2), b));
    return [["held", d]];
  }, "atomiser"));
  $M.atomiser = atomiser;
  lampgun = shape($shell.called((f, a, b) => {
    let d, flex;
    d = fill(ellipse(34, 36, 5.4, 6.5), a);
    d.update(fill(ellipse(31.5, 36, 3, 5), "#ffe8a0"));
    d.update(fill(box(32, 43, 35, 50), b));
    flex = (() => {
      const $r = new $D();
      let y;
      for (let $64 = 50, $64e = 69; $64 < $64e; $64 += 1) {
        y = $64;
        $r.set([(36 + $modn(Math.floor(y / 3), 2)), y], b);
      }
      return $r;
    })();
    return [["held", d], ["behind", flex]];
  }, "lampgun"));
  $M.lampgun = lampgun;
  tape = shape($shell.called((f, a, b) => {
    let d, y, x;
    d = $d([]);
    for (let $65 = 22, $65e = 44; $65 < $65e; $65 += 1) {
      y = $65;
      for (const $66 of [14, 15, 24, 25]) {
        x = $66;
        $set(d, [x, y], ((($modn(y, 3) === 0) && (x === 14 || x === 25)) ? b : a));
      }
    }
    d.update(fill(box(15, 21, 24, 22), a));
    return [["clasp", d]];
  }, "tape"));
  $M.tape = tape;
  santacoat = shape($shell.called((f, a, b) => {
    let d, low;
    d = fill($bits("|", f.torso(23, 46, 3), f.arms(24, 43, 1)), a);
    d.update(fill($bits("|", box(18, 23, 21, 46), f.arms(41, 43, 1)), b));
    d.update(fill(f.torso(38, 40, 3), "#2a2430"));
    d.update(fill(box(18, 38, 21, 40), GOLD));
    low = fill(legs(45, 60, 1), a);
    return [["legs", low], ["suit", d]];
  }, "santacoat"));
  $M.santacoat = santacoat;
  santahat = shape($shell.called((f, a, b) => {
    let d, k;
    d = $d([]);
    for (let $67 = 0, $67e = 9; $67 < $67e; $67 += 1) {
      k = $67;
      d.update(fill(box((13 + k), (5 - k), (26 - Math.floor(k / 3)), (5 - k)), a));
    }
    d.update(fill($bits("|", box(12, 5, 27, 7), ellipse(28, -1, 2.4, 2.4)), b));
    return [["hat", d]];
  }, "santahat"));
  $M.santahat = santahat;
  topknot = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", box(14, 1, 25, 4), box(18, -2, 21, 1)), a);
    d.update(fill(box(14, 4, 25, 5), b));
    return [["hat", d]];
  }, "topknot"));
  $M.topknot = topknot;
  JOINTS = ["gizmo", "joints", ["#b89878"]];
  $M.JOINTS = JOINTS;
  STAND = ["cape", "stand", ["#b8c0c8", "#8890a0"]];
  $M.STAND = STAND;
  wax = (look, pieces, jointed = true) => {
    return [S.waxen(look), $add($b.list(pieces), ($T(jointed) ? [JOINTS] : []))];
  };
  $M.wax = wax;
  MISSING = $d(["bea", [$K(woman, null, [], {hair: "#8a3a1c", hairdo: "pixie", skin: "#f0c8a8"}), [["suit", "gown", [GREEN, GOLD]], ["gloves", "long", [BLACK]], ["boots", "pumps", [BLACK]]]], "judge", [$K(woman, null, [], {hair: "#b0b0b8", hairdo: "bob", skin: "#98603c", build: "curvy", lines: true}), [["suit", "ballgown", [PURPLE, SILVER]]]], "darleen", [$K(woman, null, [], {hair: "#22202a", hairdo: "ponytail", skin: "#dca880", build: "athletic"}), [["suit", "cocktail", [RED, GOLD]], ["boots", "pumps", [RED]], ["mask", "sunhat", [RED, BLACK]]]], "guard2", [$K(woman, null, [], {hair: "#f0cc60", hairdo: "ponytail", build: "athletic", skin: "#dca880"}), [["suit", "swimsuit", [RED, WHITE]], ["boots", "flipflops", [WHITE, RED]], ["mask", "shades", [BLACK]]]], "wilma", [$K(woman, null, [], {hair: "#b0b0b8", hairdo: "braids", lines: true, skin: "#98603c", build: "athletic"}), [["suit", "boardshorts", [GREEN, YELLOW]], ["mask", "sunhat", ["#e8c878", GREEN]], ["weapon", "surfboard", [WHITE, GREEN]]]], "coach", [$K(woman, null, [], {hair: "#22202a", hairdo: "curls", build: "mighty", skin: "#6a4028"}), [["suit", "wetsuit", [NAVY, ORANGE]], ["mask", "divemask", [TEAL, BLACK]]]], "marge", [$K(woman, null, [], {hair: "#e868a8", hairdo: "curls", build: "curvy"}), [["suit", "robe", [TEAL, WHITE]], ["boots", "bunnies", [PINK, WHITE]]]], "okafor", [$K(woman, null, [], {hair: "#5a3420", hairdo: "bun", skin: "#dca880"}), [["suit", "pyjamas", [YELLOW, WHITE]], ["boots", "bunnies", [WHITE, PINK]]]], "librarian", [$K(woman, null, [], {hair: "#d8602c", hairdo: "long", build: "petite", skin: "#f8dcc4"}), [["suit", "nightgown", [WHITE, BLUE]], ["mask", "topknot", [WHITE, BLUE]]]], "odette2", [$K(woman, null, [], {hair: "#22202a", hairdo: "big", skin: "#6a4028", build: "curvy"}), [["suit", "business", [PURPLE, YELLOW]], ["boots", "pumps", [PURPLE]], ["mask", "shades", [BLACK]]]]]);
  $M.MISSING = MISSING;
  for (const $68 of MISSING.items()) {
    const $69 = $u($68);
    _n = $69[0];
    const $70 = $u($69[1]);
    _look = $70[0];
    _pieces = $70[1];
    _register(_n, _look, _pieces);
    {
      const $71 = wax(_look, _pieces);
      const $72 = $u($71);
      _look = $72[0];
      _pieces = $72[1];
    }
    _register(("m_" + _n), _look, $add(_pieces, [STAND]));
  }
  for (const $73 of [["plaster_a", "#f0e4d0", [["suit", "sundress", [BLUE, WHITE]]]], ["plaster_b", "#f0e4d0", [["suit", "twopiece", [ORANGE, WHITE]], ["legs", "skirt", [TEAL, WHITE]]]], ["plaster_c", "#f0e4d0", [["suit", "robe", [BLUE, WHITE]]]], ["plaster_d", "#f0e4d0", mans_suit("#5a6878", WHITE)]]) {
    const $74 = $u($73);
    _n = $74[0];
    _hair = $74[1];
    _pieces = $74[2];
    _register(_n, $d(["man", (_n === "plaster_d"), "build", ((_n === "plaster_d") ? "man" : "statuesque"), "skin", "#f4ecdc", "hair", _hair, "hairdo", "bald", "eyes", "#d8ccb8", "lips", "#d8ccb8", "emblem", "none"]), $add(_pieces, [JOINTS, STAND]));
  }
  PEOPLE = $d(["editor", [$K(man, null, [], {hairdo: "bald", lines: true, moustache: "#b0b0b8", build: "bigman", skin: "#f8dcc4"}), [["legs", "trousers", [BROWN]], ["boots", "pumps", [BLACK]], ["suit", "shirt", [WHITE, GREY]], ["belt", "sash", [RED]]]], "harbour", [$K(man, null, [], {hair: "#b0b0b8", beard: "#b0b0b8", lines: true, skin: "#c08858"}), [["legs", "trousers", [NAVY]], ["boots", "combat", [BLACK, GREY]], ["suit", "shirt", [YELLOW, NAVY]], ["mask", "cap", [NAVY, WHITE]]]], "hilda2", [$K(woman, null, [], {hair: "#f0cc60", hairdo: "braids", build: "mighty", skin: "#f8dcc4", eyes: "#4080c0"}), [["suit", "sundress", [BLUE, WHITE]], ["boots", "sneakers", [WHITE, GREY]], ["cape", "scarf", [RED]]]], "dummy", [S.waxen($K(woman, null, [], {hair: "#d8602c", hairdo: "bob"})), [["suit", "cocktail", [TEAL, WHITE]], ["gloves", "long", [WHITE]], ["boots", "pumps", [TEAL]], JOINTS]], "surfer", [S.waxen($K(woman, null, [], {hair: "#f0cc60", hairdo: "long", build: "athletic"})), [["suit", "boardshorts", [PINK, TEAL]], ["boots", "flipflops", [YELLOW, PINK]], ["weapon", "surfboard", [YELLOW, PINK]], JOINTS]], "sleeper", [S.waxen($K(woman, null, [], {hair: "#5a3420", hairdo: "braids"})), [["suit", "nightgown", ["#c8d4f0", BLUE]], ["mask", "topknot", ["#c8d4f0", BLUE]], JOINTS]], "spritzer", [S.waxen($K(woman, null, [], {hair: "#22202a", hairdo: "bun", build: "petite"})), [["suit", "business", [PINK, WHITE]], ["boots", "pumps", [PINK]], ["weapon", "atomiser", ["#d8a0e8", GOLD]], JOINTS]], "floorwalker", [S.waxen($K(man, null, [], {hair: "#22202a", moustache: "#22202a"})), $add(mans_suit("#2a2c38", "#f4f0e8"), [["gloves", "short", [WHITE]], JOINTS])], "santa", [$dict(S.waxen($K(man, null, [], {hair: "#f4f0e8", beard: "#f4f0e8", build: "bigman"})), $d(["eyes", "#ff3020"])), [["suit", "santacoat", [RED, WHITE]], ["boots", "combat", [BLACK, GREY]], ["mask", "santahat", [RED, WHITE]], ["gloves", "fists", [BLACK, GREY]]]], "clerk", [$K(man, null, [], {hair: "#8a3a1c"}), [["legs", "trousers", [GREY]], ["boots", "sneakers", [WHITE, GREY]], ["suit", "shirt", ["#b8c4d0", GREY]], ["belt", "apron", [PURPLE, YELLOW]], ["weapon", "sprayer", [RED, SILVER]]]], "lackey", [$K(man, null, [], {hair: "#f0cc60"}), [["legs", "trousers", [RED]], ["boots", "pumps", [BLACK]], ["suit", "mansuit", [RED, WHITE]], ["mask", "cap", [RED, GOLD]], ["weapon", "sprayer", [SILVER, GOLD]]]], "vera", [$K(woman, null, [], {hair: "#f4f0e0", hairdo: "bob", build: "statuesque", skin: "#f8dcc4", eyes: "#707888", lips: "#c01030"}), [["suit", "business", [BLACK, WHITE]], ["legs", "tights", [BLACK]], ["boots", "pumps", [RED]], ["gloves", "short", [RED]], ["cape", "shortcape", [BLACK, RED]], ["weapon", "shears", [SILVER, RED]]]], "maniac", [$K(man, null, [], {hair: "#22202a", moustache: "#22202a", lines: true, skin: "#f4e0d0", eyes: "#8040c0", build: "man"}), $add(mans_suit("#5a2a6a", "#f0d860"), [["mask", "monocle", [GOLD]], ["gizmo", "tape", [YELLOW, BLACK]], ["gloves", "short", [WHITE]], ["weapon", "lampgun", [SILVER, "#3a3440"]]])]]);
  $M.PEOPLE = PEOPLE;
  for (const $75 of PEOPLE.items()) {
    const $76 = $u($75);
    _n = $76[0];
    const $77 = $u($76[1]);
    _look = $77[0];
    _pieces = $77[1];
    _register(_n, _look, _pieces);
  }
  _without_her = (pieces) => {
    let worn_, ls, look;
    worn_ = (($78) => {
      const $r = new $S();
      let k, _;
      for (const $79 of $78) {
        const $80 = $u($79);
        k = $80[0];
        _ = $80[1];
        _ = $80[2];
        $r.add(k);
      }
      return $r;
    })(pieces);
    {
      const $81 = S.layers($d(["emblem", "none", "build", "curvy"]), pieces);
      const $82 = $u($81);
      ls = $82[0];
      look = $82[1];
    }
    ls = (($83) => {
      const $r = [];
      let n, px;
      for (const $84 of $83) {
        const $85 = $u($84);
        n = $85[0];
        px = $85[1];
        if (!$in(n, worn_)) continue;
        $r.push([n, (($86) => {
          const $r = new $D();
          let x, y, c;
          for (const $87 of $86) {
            const $88 = $u($87);
            const $89 = $u($88[0]);
            x = $89[0];
            y = $89[1];
            c = $88[1];
            $r.set([x, $add(y, S.ROOM)], c);
          }
          return $r;
        })(px.items())]);
      }
      return $r;
    })(ls);
    return _trim($K(D.compose, D, [ls, $add(D.DH, S.ROOM)], {plain: D.PLAIN}));
  };
  $M._without_her = _without_her;
  _p = picture("emptygown", 150, 220)((p) => {
    return D.image(_without_her([["suit", "ballgown", [BLACK, RED]], ["gloves", "longglove", [RED]]]), 4);
  });
  $M._p = _p;
  _p = $K(picture, null, ["emptygown_s", 80, 144], {height: 0.74})((p) => {
    return D.image(_without_her([["suit", "ballgown", [BLACK, RED]], ["gloves", "longglove", [RED]]]), 2);
  });
  $M._p = _p;
  _p = picture("hangers", 160, 150)((p) => {
    let x, y, r, m;
    mats(p);
    for (const $91 of [[44, 44, 24], [108, 34, 20], [78, 84, 28], [126, 98, 22], [34, 112, 22]]) {
      const $92 = $u($91);
      x = $92[0];
      y = $92[1];
      r = $92[2];
      m = ((r > 22) ? "wood" : "chrome");
      p.line($sub(x, r), $add(y, $mul(r, 0.6)), x, y, m, 0.65, 4);
      p.line(x, y, $add(x, r), $add(y, $mul(r, 0.6)), m, 0.8, 4);
      p.line($sub(x, r), $add(y, $mul(r, 0.6)), $add(x, r), $add(y, $mul(r, 0.6)), m, 0.5, 4);
      $K(p.chain, p, [[[x, y], [x, (y - 8)], [(x + 6), (y - 13)], [(x + 1), (y - 18)], [(x - 5), (y - 14)]], 1.6, 1.4, "chrome"], {lum: 0.85});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("sprayer", 160, 160)((p) => {
    let s, x, y, r;
    mats(p);
    for (const $94 of [-1, 1]) {
      s = $94;
      p.line(80, 30, (80 + $mul(s, 46)), 24, "chrome", 0.7, 3);
      $K(p.ellipse, p, [(80 + $mul(s, 44)), 22, 30, 4, "glass"], {lum: 0.8});
    }
    $K(p.rect, p, [54, 46, 52, 76, "crimson"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [54, 66, 52, 26, "cream"], {lum: 0.7, gradx: -0.3});
    $K(p.ellipse, p, [80, 46, 26, 9, "chrome"], {lum: 0.6});
    $K(p.rect, p, [70, 28, 20, 14, "white"], {lum: 0.9, gradx: -0.4});
    $K(p.rect, p, [58, 32, 14, 6, "black"], {lum: 0.3});
    eye(p, 80, 79, 9, "eyegold");
    $K(p.ellipse, p, [80, 122, 26, 8, "chrome"], {lum: 0.4});
    for (const $102 of [-1, 1]) {
      s = $102;
      p.limb((80 + $mul(s, 22)), 122, (80 + $mul(s, 30)), 146, 4, 2, "chrome");
    }
    for (const $103 of [[44, 34, 5], [32, 28, 7], [18, 36, 5], [30, 42, 4]]) {
      const $104 = $u($103);
      x = $104[0];
      y = $104[1];
      r = $104[2];
      $K(p.circle, p, [x, y, r, "orange"], {lum: 0.85});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("dressform", 150, 215)((p) => {
    let s, y, rng, k, x;
    mats(p);
    $K(p.rect, p, [72, 140, 6, 56, "wood"], {lum: 0.5});
    for (const $107 of [-1, 1]) {
      s = $107;
      p.limb(75, 184, (75 + $mul(s, 34)), 206, 5, 4, "wood");
    }
    $K(p.ellipse, p, [75, 76, 38, 30, "cream"], {tex: 0.1});
    $K(p.ellipse, p, [75, 102, 27, 26, "cream"], {tex: 0.1, bias: -0.05});
    $K(p.ellipse, p, [75, 128, 36, 24, "cream"], {tex: 0.1, bias: -0.05});
    $K(p.rect, p, [66, 34, 18, 18, "cream"], {lum: 0.6});
    $K(p.ellipse, p, [75, 33, 10, 6, "wood"], {lum: 0.7});
    p.line(75, 46, 75, 150, "black", 0.3, 1.5);
    for (const $113 of [88, 104, 126]) {
      y = $113;
      p.line(44, y, 106, y, "crimson", 0.6, 1.5);
    }
    rng = random.Random(7);
    for (let $114 = 0, $114e = 26; $114 < $114e; $114 += 1) {
      k = $114;
      { const $115 = rng.randint(44, 106), $116 = rng.randint(56, 144);
        x = $115;
        y = $116;
      }
      p.line(x, y, $add(x, rng.randint(-9, 9)), (y - 9), "chrome", 0.95, 1.2);
      $K(p.circle, p, [x, y, 2, rng.choice(["crimson", "sea", "sunny"])], {lum: 0.8});
    }
    for (const $118 of [-1, 1]) {
      s = $118;
      $K(p.ellipse, p, [(75 + $mul(s, 14)), 70, 6, 8, "shadow"], {lum: 0.05});
      $K(p.circle, p, [(75 + $mul(s, 14)), 71, 2.5, "crimson"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("till", 180, 190)((p) => {
    let k, s, j;
    mats(p);
    $K(p.rect, p, [26, 128, 128, 34, "gold"], {lum: 0.4, gradx: -0.3});
    $K(p.rect, p, [14, 140, 152, 22, "wood"], {lum: 0.5});
    $K(p.rect, p, [22, 144, 136, 14, "shadow"], {lum: 0.1});
    for (let $124 = 0, $124e = 12; $124 < $124e; $124 += 1) {
      k = $124;
      $K(p.circle, p, [(30 + (k * 11)), 150, 5, ($modn(k, 3) ? "chrome" : "gold")], {lum: 0.8});
    }
    $K(p.poly, p, [[[38, 128], [46, 62], [134, 62], [142, 128]], "gold"], {lum: 0.55});
    $K(p.rect, p, [44, 30, 92, 34, "gold"], {lum: 0.5, gradx: -0.3});
    $K(p.rect, p, [51, 36, 78, 21, "black"], {lum: 0.15});
    for (const $129 of [-1, 1]) {
      s = $129;
      eye(p, (90 + $mul(s, 20)), 46, 9, "eyegold");
    }
    for (let $130 = 0, $130e = 4; $130 < $130e; $130 += 1) {
      j = $130;
      for (let $131 = 0, $131e = 6; $131 < $131e; $131 += 1) {
        k = $131;
        $K(p.circle, p, [((56 + (k * 13.5)) - j), (76 + (j * 13)), 4.6, ((j < 3) ? "white" : "crimson")], {lum: 0.85});
      }
    }
    p.line(148, 100, 168, 66, "chrome", 0.8, 5);
    $K(p.circle, p, [168, 62, 8, "crimson"], {lum: 0.7});
    for (const $134 of [-1, 1]) {
      s = $134;
      p.limb((90 + $mul(s, 44)), 162, (90 + $mul(s, 54)), 182, 7, 5, "chrome");
      $K(p.ellipse, p, [(90 + $mul(s, 58)), 185, 13, 5, "black"], {lum: 0.3});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("kahuna", 220, 224)((p) => {
    let s, x, y;
    mats(p);
    $K(p.ellipse, p, [176, 120, 15, 98, "sunny"], {lum: 0.6});
    $K(p.rect, p, [174, 28, 4, 184, "crimson"], {lum: 0.6});
    for (const $138 of [-1, 1]) {
      s = $138;
      $K(p.limb, p, [(96 + $mul(s, 24)), 150, (96 + $mul(s, 34)), 196, 25, 17, "orange"], {bias: 0.05});
      p.ellipse((96 + $mul(s, 40)), 206, 26, 13, "orange");
    }
    p.limb(140, 92, 170, 116, 20, 15, "orange");
    p.limb(52, 92, 24, 56, 20, 15, "orange");
    $K(p.circle, p, [20, 46, 17, "orange"], {bias: 0.1});
    $K(p.ellipse, p, [96, 108, 52, 54, "orange"], {bias: 0.05});
    $K(p.ellipse, p, [96, 152, 50, 24, "sea"], {lum: 0.55});
    for (const $143 of [[62, 148], [88, 160], [116, 146], [134, 158]]) {
      const $144 = $u($143);
      x = $144[0];
      y = $144[1];
      $K(p.circle, p, [x, y, 6, "white"], {lum: 0.9});
    }
    $K(p.circle, p, [96, 42, 36, "orange"], {bias: 0.1});
    $K(p.ellipse, p, [96, 14, 36, 14, "sunny"], {lum: 0.75});
    for (const $148 of [-1, 1]) {
      s = $148;
      $K(p.ellipse, p, [(96 + $mul(s, 15)), 37, 14, 10, "black"], {lum: 0.15});
      $K(p.ellipse, p, [((96 + $mul(s, 15)) - 4), 34, 4, 2.5, "white"], {lum: 0.95});
    }
    $K(p.poly, p, [[[72, 52], [120, 52], [108, 70], [84, 70]], "white"], {lum: 0.95});
    p.line(72, 60, 120, 60, "black", 0.2, 1.5);
    $K(p.circle, p, [96, 112, 5, "black"], {lum: 0.3});
    $K(p.ellipse, p, [74, 92, 9, 15, "white"], {lum: 0.9, angle: 0.4});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["kahuna_s", 100, 130], {height: 0.95})((p) => {
    let art;
    art = $req("art");
    return art.get("kahuna").scaled(110, 112);
  });
  $M._p = _p;
  _p = picture("ted", 220, 224)((p) => {
    let s, x, y, k;
    mats(p);
    for (const $154 of [-1, 1]) {
      s = $154;
      $K(p.circle, p, [(110 + $mul(s, 38)), 28, 17, "wood"], {tex: 0.2});
      $K(p.circle, p, [(110 + $mul(s, 38)), 28, 10, "pinks"], {lum: 0.6});
      $K(p.ellipse, p, [(110 + $mul(s, 40)), 196, 30, 24, "wood"], {tex: 0.25});
      $K(p.ellipse, p, [(110 + $mul(s, 44)), 200, 17, 15, "pinks"], {lum: 0.65});
      $K(p.limb, p, [(110 + $mul(s, 52)), 108, (110 + $mul(s, 82)), ((s < 0) ? 70 : 150), 22, 18, "wood"], {tex: 0.25});
    }
    $K(p.ellipse, p, [110, 138, 62, 60, "wood"], {tex: 0.25});
    $K(p.ellipse, p, [110, 146, 40, 42, "cream"], {lum: 0.5, tex: 0.15});
    $K(p.circle, p, [110, 58, 44, "wood"], {tex: 0.2, bias: 0.05});
    $K(p.ellipse, p, [110, 72, 22, 17, "cream"], {lum: 0.6});
    $K(p.ellipse, p, [110, 63, 8, 5, "black"], {lum: 0.25});
    p.line(110, 68, 110, 80, "black", 0.2, 2);
    p.line(98, 84, 122, 78, "black", 0.2, 2);
    eye(p, 92, 50, 8, "eyegold");
    $K(p.circle, p, [128, 50, 8, "black"], {lum: 0.4});
    for (const $166 of [[125, 47], [131, 47], [125, 53], [131, 53]]) {
      const $167 = $u($166);
      x = $167[0];
      y = $167[1];
      $K(p.circle, p, [x, y, 1.2, "white"], {lum: 0.9});
    }
    $K(p.poly, p, [[[76, 24], [150, 20], [168, 0], [112, 2]], "sea"], {lum: 0.6});
    $K(p.rect, p, [74, 20, 78, 8, "white"], {lum: 0.9});
    $K(p.circle, p, [172, 6, 9, "white"], {lum: 0.95});
    $K(p.poly, p, [[[82, 104], [110, 112], [82, 122]], "crimson"], {lum: 0.6});
    $K(p.poly, p, [[[138, 104], [110, 112], [138, 122]], "crimson"], {lum: 0.6});
    $K(p.circle, p, [110, 113, 7, "crimson"], {lum: 0.8});
    for (let $175 = 0, $175e = 6; $175 < $175e; $175 += 1) {
      k = $175;
      p.line((74 + (k * 5)), (150 + (k * 2)), (78 + (k * 5)), (158 + (k * 2)), "black", 0.2, 1.5);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["ted_s", 100, 130], {height: 0.9})((p) => {
    let art;
    art = $req("art");
    return art.get("ted").scaled(110, 112);
  });
  $M._p = _p;
  _rack = (p, cols) => {
    let x, k, m;
    $K(p.rect, p, [8, 26, 64, 3, "chrome"], {lum: 0.8});
    for (const $177 of [9, 68]) {
      x = $177;
      $K(p.rect, p, [x, 26, 3, 78, "chrome"], {lum: 0.6});
      $K(p.rect, p, [(x - 6), 102, 15, 3, "chrome"], {lum: 0.5});
    }
    { let $180n = 0; for (const $180 of cols) {
      k = $180n++;
      m = $180;
      x = (14 + (k * 9));
      $K(p.poly, p, [[[x, 30], [(x + 8), 30], [(x + 9), (74 + ($modn(k, 3) * 7))], [(x - 1), (74 + ($modn(k, 3) * 7))]], m], {lum: 0.6, gradx: -0.3});
    } }
    return null;
  };
  $M._rack = _rack;
  _p = $K(picture, null, ["rack", 80, 108], {height: 0.62})((p) => {
    mats(p);
    _rack(p, ["crimson", "violet", "sunny", "leaf", "sea", "pinks"]);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["surfrack", 80, 120], {height: 0.75})((p) => {
    let k, m;
    mats(p);
    { let $182n = 0; for (const $182 of ["sunny", "crimson", "sea"]) {
      k = $182n++;
      m = $182;
      $K(p.ellipse, p, [(18 + (k * 22)), 60, 10, 52, m], {lum: 0.6});
      $K(p.rect, p, [(17 + (k * 22)), 10, 2, 100, "white"], {lum: 0.9});
    } }
    $K(p.rect, p, [2, 84, 76, 6, "wood"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bed", 110, 80], {height: 0.42})((p) => {
    mats(p);
    $K(p.rect, p, [4, 10, 8, 66, "wood"], {lum: 0.5});
    $K(p.rect, p, [98, 30, 8, 46, "wood"], {lum: 0.5});
    $K(p.rect, p, [10, 44, 90, 22, "white"], {lum: 0.85});
    $K(p.rect, p, [40, 40, 62, 26, "violet"], {lum: 0.6});
    $K(p.ellipse, p, [26, 40, 15, 8, "white"], {lum: 0.98});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["crates", 100, 90], {height: 0.5})((p) => {
    let x, y, w;
    mats(p);
    for (const $191 of [[4, 40, 46], [50, 46, 42], [22, 4, 40]]) {
      const $192 = $u($191);
      x = $192[0];
      y = $192[1];
      w = $192[2];
      $K(p.rect, p, [x, y, w, (w - 4), "wood"], {lum: 0.5, tex: 0.2});
      p.line(x, y, $add(x, w), ($add(y, w) - 4), "wood", 0.75, 3);
      $K(p.rect, p, [x, y, w, 4, "wood"], {lum: 0.7});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["plinth", 90, 60], {height: 0.28})((p) => {
    mats(p);
    $K(p.rect, p, [12, 14, 66, 40, "cream"], {lum: 0.55, gradx: -0.3});
    $K(p.ellipse, p, [45, 14, 34, 8, "white"], {lum: 0.9});
    $K(p.rect, p, [30, 30, 30, 12, "gold"], {lum: 0.7});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["counter", 100, 80], {height: 0.45})((p) => {
    let k, m;
    mats(p);
    $K(p.rect, p, [4, 26, 92, 50, "wood"], {lum: 0.45, gradx: -0.2});
    $K(p.rect, p, [10, 34, 80, 24, "sea"], {lum: 0.7});
    $K(p.rect, p, [2, 22, 96, 6, "chrome"], {lum: 0.8});
    { let $201n = 0; for (const $201 of ["violet", "sunny", "pinks", "crimson", "mint"]) {
      k = $201n++;
      m = $201;
      $K(p.rect, p, [(14 + (k * 16)), (8 + ($modn(k, 2) * 4)), 9, (14 - ($modn(k, 2) * 4)), m], {lum: 0.7});
      $K(p.circle, p, [(18 + (k * 16)), (6 + ($modn(k, 2) * 4)), 2.5, "gold"], {lum: 0.9});
    } }
    return null;
  });
  $M._p = _p;
  _gown_sign = (p, x, y) => {
    $K(p.poly, p, [[[(x - 3), (y - 5)], [(x + 3), (y - 5)], [(x + 8), (y + 5)], [(x - 8), (y + 5)]], "white"], {lum: 0.9});
    return null;
  };
  $M._gown_sign = _gown_sign;
  _wave = (p, x, y) => {
    let k;
    for (let $205 = 0, $205e = 3; $205 < $205e; $205 += 1) {
      k = $205;
      $K(p.chain, p, [[[((x - 14) + (k * 10)), (y + 3)], [((x - 9) + (k * 10)), (y - 4)], [((x - 5) + (k * 10)), (y + 2)]], 2, 1.5, "sea"], {lum: 0.9});
    }
    return null;
  };
  $M._wave = _wave;
  _moon = (p, x, y) => {
    let a, b;
    $K(p.circle, p, [x, y, 5, "sunny"], {lum: 0.9});
    $K(p.circle, p, [(x + 3), (y - 1), 4.4, "violet"], {lum: 0.2});
    for (const $209 of [[-12, -2], [12, 2], [15, -3]]) {
      const $210 = $u($209);
      a = $210[0];
      b = $210[1];
      $K(p.circle, p, [$add(x, a), $add(y, b), 1.2, "white"], {lum: 1});
    }
    return null;
  };
  $M._moon = _moon;
  for (const $212 of $d(["front_monique", [2031, "#e8dcc8", "black", "crimson", _gown_sign], "front_wipeout", [2032, "#f0c860", "sea", "white", _wave], "front_whispers", [2033, "#c8b8e0", "violet", "violet", _moon]]).items()) {
    const $213 = $u($212);
    _n = $213[0];
    _args = $213[1];
    const $214 = _args;
    _front = (a = $214) => {
      let px, p;
      px = front(...a);
      p = P(($get(a, 0) + 50));
      $K(p.ellipse, p, [20, 35, 2.2, 2.8, "cream"], {lum: 0.8});
      $K(p.poly, p, [[[17, 39], [23, 39], [25, 52], [15, 52]], (($get(a, 0) === 2031) ? "crimson" : (($get(a, 0) === 2032) ? "orange" : "white"))], {lum: 0.6});
      return overlay(px, p);
    };
    texture(_n)(_front);
  }
  _t = texture("stone_hall")(() => {
    let px, y, x;
    px = plain(2041, "#b8b0a4", 0.2);
    for (const $217 of [0, 21, 42]) {
      y = $217;
      band(px, y, (y + 1), "#8a8276");
    }
    for (let $218 = 0, $218e = T; $218 < $218e; $218 += 1) {
      y = $218;
      for (const $219 of [0, 1, 30, 31]) {
        x = $219;
        $set(px, $add($mul(y, T), x), scale("#d0c8ba", (0.9 + $mul($mod(x, 2), 0.1))));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("front_halloran")(() => {
    let px, p, k, y;
    px = $b.list(tx.get("stone_hall"));
    p = P(2042);
    $K(p.rect, p, [2, 3, 60, 12, "black"], {lum: 0.25});
    $K(p.rect, p, [2, 3, 60, 1, "gold"], {lum: 0.8});
    $K(p.rect, p, [2, 14, 60, 1, "gold"], {lum: 0.8});
    for (let $223 = 0, $223e = 9; $223 < $223e; $223 += 1) {
      k = $223;
      $K(p.rect, p, [(7 + (k * 6)), 6, 3, 6, "gold"], {lum: 0.75});
    }
    $K(p.rect, p, [10, 20, 44, 44, "gold"], {lum: 0.45});
    $K(p.rect, p, [13, 23, 38, 41, "sea"], {lum: 0.25, gradx: -0.4});
    $K(p.rect, p, [31, 23, 2, 41, "gold"], {lum: 0.7});
    for (const $228 of [34, 48]) {
      y = $228;
      p.line(8, (y + 5), 56, (y - 4), "wood", 0.6, 4);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("halloran_window")(() => {
    let px, p, k, x, m;
    px = $b.list(tx.get("stone_hall"));
    p = P(2043);
    $K(p.rect, p, [3, 6, 58, 50, "gold"], {lum: 0.5});
    $K(p.rect, p, [5, 8, 54, 46, "violet"], {lum: 0.25});
    for (let $231 = 0, $231e = 5; $231 < $231e; $231 += 1) {
      k = $231;
      $K(p.poly, p, [[[(5 + (k * 11)), 8], [(16 + (k * 11)), 8], [(10 + (k * 11)), 16]], "crimson"], {lum: 0.5});
    }
    for (const $233 of [[18, "white"], [44, "leaf"]]) {
      const $234 = $u($233);
      x = $234[0];
      m = $234[1];
      $K(p.ellipse, p, [x, 24, 3, 4, "cream"], {lum: 0.75});
      $K(p.poly, p, [[[(x - 4), 29], [(x + 4), 29], [(x + 8), 52], [(x - 8), 52]], m], {lum: 0.6});
      p.line((x + 4), 31, (x + 10), 24, "cream", 0.7, 2);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("works_front")(() => {
    let px, p, k;
    px = _planks(2044, "#6a7078");
    p = P(2045);
    $K(p.rect, p, [8, 18, 48, 46, "chrome"], {lum: 0.4});
    for (let $238 = 0, $238e = 9; $238 < $238e; $238 += 1) {
      k = $238;
      $K(p.rect, p, [8, (20 + (k * 5)), 48, 1, "black"], {lum: 0.2});
    }
    $K(p.rect, p, [10, 4, 44, 10, "cream"], {lum: 0.6});
    for (let $241 = 0, $241e = 6; $241 < $241e; $241 += 1) {
      k = $241;
      $K(p.rect, p, [(14 + (k * 6)), 7, 4, 4, "black"], {lum: 0.2});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _planks = (seed, base, wide = 8) => {
    let n, px, y, x, f;
    n = fbm(random.Random(seed));
    px = [];
    for (let $243 = 0, $243e = T; $243 < $243e; $243 += 1) {
      y = $243;
      for (let $244 = 0, $244e = T; $244 < $244e; $244 += 1) {
        x = $244;
        f = (($modn(x, wide) === 0) ? 0.6 : (0.85 + $mul(0.3, $get(n, ($mul(Math.floor(y / 2), T) + x)))));
        $n.append(px, scale(base, f));
      }
    }
    return px;
  };
  $M._planks = _planks;
  _t = texture("dress_wall")(() => {
    let px, y, x, c;
    px = [];
    for (let $245 = 0, $245e = T; $245 < $245e; $245 += 1) {
      y = $245;
      for (let $246 = 0, $246e = T; $246 < $246e; $246 += 1) {
        x = $246;
        c = ($modn(Math.floor(x / 4), 2) ? "#e8d8d4" : "#dcc4c4");
        $n.append(px, rgb(c));
      }
    }
    band(px, 0, 4, "#c8a050");
    band(px, 52, 64, "#f4ece0");
    return band(px, 52, 53, "#c8a050");
  });
  $M._t = _t;
  _window = (base, seed, dresses) => {
    let px, p, k, m, x;
    px = $b.list(tx.get(base));
    p = P(seed);
    $K(p.rect, p, [4, 8, 56, 42, "gold"], {lum: 0.5});
    $K(p.rect, p, [6, 10, 52, 38, "shadow"], {lum: 0.25});
    { let $249n = 0; for (const $249 of dresses) {
      k = $249n++;
      m = $249;
      x = (15 + (k * 17));
      $K(p.ellipse, p, [x, 18, 2.5, 3, "cream"], {lum: 0.8});
      $K(p.poly, p, [[[(x - 3), 23], [(x + 3), 23], [(x + 6), 45], [(x - 6), 45]], m], {lum: 0.6, gradx: -0.3});
    } }
    return overlay(px, p);
  };
  $M._window = _window;
  _t = texture("dress_show")(() => {
    return _window("dress_wall", 2051, ["crimson", "leaf", "violet"]);
  });
  $M._t = _t;
  _t = texture("dress_curtain")(() => {
    let px, y, x, v;
    px = [];
    for (let $252 = 0, $252e = T; $252 < $252e; $252 += 1) {
      y = $252;
      for (let $253 = 0, $253e = T; $253 < $253e; $253 += 1) {
        x = $253;
        v = (0.62 + (0.4 * Math.abs((($modn(x, 10) / 5) - 1))));
        $n.append(px, scale("#a02848", (v * ((y < 6) ? 1.1 : 1))));
      }
    }
    return band(band(px, 6, 8, "#e0b860"), 61, 64, "#e0b860");
  });
  $M._t = _t;
  _t = texture("dress_floor")(() => {
    let n;
    n = fbm(random.Random(2052));
    return (() => {
      const $r = [];
      let y, x;
      for (let $255 = 0, $255e = T; $255 < $255e; $255 += 1) {
        y = $255;
        for (let $256 = 0, $256e = T; $256 < $256e; $256 += 1) {
          x = $256;
          $r.push(scale(($modn((Math.floor(x / 2) + Math.floor(y / 2)), 7) ? "#c8a8b4" : "#b890a0"), (0.85 + $mul(0.25, $get(n, ($mul(y, T) + x))))));
        }
      }
      return $r;
    })();
  });
  $M._t = _t;
  _t = texture("surf_wall")(() => {
    let px;
    px = _planks(2053, "#78c8d0");
    return band(band(px, 44, 47, "#f8f0d8"), 47, 50, "#f07838");
  });
  $M._t = _t;
  _t = texture("surf_show")(() => {
    let px, p, k, m;
    px = $b.list(tx.get("surf_wall"));
    p = P(2054);
    { let $257n = 0; for (const $257 of ["sunny", "orange", "pinks", "mint"]) {
      k = $257n++;
      m = $257;
      $K(p.ellipse, p, [(10 + (k * 15)), 32, 6, 28, m], {lum: 0.6});
      $K(p.rect, p, [(9 + (k * 15)), 5, 2, 54, "white"], {lum: 0.9});
    } }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("surf_floor")(() => {
    let n;
    n = fbm(random.Random(2055), [[4, 0.5], [16, 0.5]]);
    return (($260) => {
      const $r = [];
      let v;
      for (const $261 of $260) {
        v = $261;
        $r.push(scale("#e8d4a0", (0.82 + $mul(0.3, v))));
      }
      return $r;
    })(n);
  });
  $M._t = _t;
  _t = texture("slumber_wall")(() => {
    let px, rng, _, x, y, dx, dy;
    px = plain(2056, "#8078b8", 0.08);
    rng = random.Random(2057);
    for (let $262 = 0, $262e = 14; $262 < $262e; $262 += 1) {
      _ = $262;
      { const $263 = rng.randint(2, 61), $264 = rng.randint(2, 44);
        x = $263;
        y = $264;
      }
      for (const $265 of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const $266 = $u($265);
        dx = $266[0];
        dy = $266[1];
        $set(px, $add($add($mul($add(y, dy), T), x), dx), rgb("#f0e0a0"));
      }
    }
    return band(band(px, 50, 64, "#e8e0f4"), 50, 52, "#b0a0d8");
  });
  $M._t = _t;
  _t = texture("slumber_show")(() => {
    let px, p, j, k;
    px = $b.list(tx.get("slumber_wall"));
    p = P(2058);
    $K(p.rect, p, [4, 10, 56, 40, "white"], {lum: 0.8});
    $K(p.rect, p, [6, 12, 52, 36, "shadow"], {lum: 0.3});
    for (let $269 = 0, $269e = 3; $269 < $269e; $269 += 1) {
      j = $269;
      for (let $270 = 0, $270e = 5; $270 < $270e; $270 += 1) {
        k = $270;
        $K(p.rect, p, [(8 + (k * 10)), (15 + (j * 11)), 8, 7, $get(["pinks", "mint", "sea", "cream", "violet"], $modn((j + k), 5))], {lum: 0.65});
      }
      $K(p.rect, p, [6, (22 + (j * 11)), 52, 2, "white"], {lum: 0.9});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("slumber_door")(() => {
    return $K(door, null, [$b.list(tx.get("slumber_wall")), "violet"], {trim: "cream"});
  });
  $M._t = _t;
  _t = texture("slumber_floor")(() => {
    let n;
    n = fbm(random.Random(2059), [[2, 0.5], [8, 0.5]]);
    return (($273) => {
      const $r = [];
      let v;
      for (const $274 of $273) {
        v = $274;
        $r.push(scale("#b0a0d0", (0.8 + $mul(0.35, v))));
      }
      return $r;
    })(n);
  });
  $M._t = _t;
  _t = texture("shop_ceil")(() => {
    let px, p;
    px = plain(2060, "#f0ece4");
    p = P(2061);
    $K(p.circle, p, [32, 32, 7, "sunny"], {lum: 0.95});
    $K(p.circle, p, [32, 32, 4, "white"], {lum: 1});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("works_wall")(() => {
    let px;
    px = _planks(2062, "#7a7468", 16);
    return band(px, 30, 34, "#504a40");
  });
  $M._t = _t;
  _t = texture("works_shelf")(() => {
    let px, p, hair, j, k, x, y;
    px = $b.list(tx.get("works_wall"));
    p = P(2063);
    $K(p.rect, p, [3, 4, 58, 56, "shadow"], {lum: 0.2});
    hair = ["black", "wood", "sunny", "orange", "pinks", "white"];
    for (let $278 = 0, $278e = 3; $278 < $278e; $278 += 1) {
      j = $278;
      for (let $279 = 0, $279e = 4; $279 < $279e; $279 += 1) {
        k = $279;
        { const $280 = (11 + (k * 14)), $281 = (13 + (j * 19));
          x = $280;
          y = $281;
        }
        $K(p.ellipse, p, [x, y, 4, 5, "cream"], {lum: 0.75});
        $K(p.rect, p, [(x - 1), (y + 4), 3, 4, "cream"], {lum: 0.6});
        $K(p.ellipse, p, [x, (y - 3), 5, 3.5, $get(hair, $modn(((j * 4) + (k * 5)), 6))], {lum: 0.5});
      }
      $K(p.rect, p, [3, (21 + (j * 19)), 58, 2, "wood"], {lum: 0.6});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("works_vat")(() => {
    let px, p, x, y, r;
    px = $b.list(tx.get("works_wall"));
    p = P(2064);
    $K(p.rect, p, [8, 6, 48, 56, "chrome"], {lum: 0.45, gradx: -0.5});
    $K(p.rect, p, [14, 16, 36, 26, "orange"], {lum: 0.7, gradx: -0.3});
    for (const $288 of [[22, 34, 3], [34, 28, 4], [42, 36, 2], [28, 22, 2]]) {
      const $289 = $u($288);
      x = $289[0];
      y = $289[1];
      r = $289[2];
      $K(p.circle, p, [x, y, r, "sunny"], {lum: 0.95});
    }
    $K(p.rect, p, [8, 10, 48, 3, "black"], {lum: 0.3});
    $K(p.rect, p, [26, 0, 12, 8, "chrome"], {lum: 0.5});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("works_door")(() => {
    return $K(door, null, [$b.list(tx.get("works_wall")), "chrome"], {window: false, trim: "wood"});
  });
  $M._t = _t;
  _t = texture("works_floor")(() => {
    let n, rng, px, _;
    n = fbm(random.Random(2065));
    rng = random.Random(2066);
    px = (($293) => {
      const $r = [];
      let v;
      for (const $294 of $293) {
        v = $294;
        $r.push(scale("#8a8478", (0.8 + $mul(0.3, v))));
      }
      return $r;
    })(n);
    for (let $295 = 0, $295e = 60; $295 < $295e; $295 += 1) {
      _ = $295;
      { const $296 = rgb(rng.choice(["#f0b070", "#e8dcc8", "#d05060"]));
        $set(px, rng.randrange($mul(T, T)), $296);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("works_ceil")(() => {
    return band(_planks(2067, "#4a463e", 16), 28, 32, "#302c28");
  });
  $M._t = _t;
  _t = texture("hall_wall")(() => {
    let px, y, x, c;
    px = [];
    for (let $297 = 0, $297e = T; $297 < $297e; $297 += 1) {
      y = $297;
      for (let $298 = 0, $298e = T; $298 < $298e; $298 += 1) {
        x = $298;
        c = "#7a3a4a";
        if (((Math.pow(($mod(x, 16) - 8), 2) + Math.pow(($modn(y, 16) - 8), 2)) < 10)) {
          c = "#a86a58";
        }
        $n.append(px, rgb(c));
      }
    }
    band(px, 0, 5, "#d0a850");
    band(px, 40, 64, "#4a2c24");
    band(px, 40, 42, "#d0a850");
    for (const $299 of [0, 31]) {
      x = $299;
      for (let $300 = 42, $300e = T; $300 < $300e; $300 += 1) {
        y = $300;
        $set(px, $add($mul(y, T), x), rgb("#2e1a16"));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("hall_show")(() => {
    return _window("hall_wall", 2071, ["white", "sea", "sunny"]);
  });
  $M._t = _t;
  _t = texture("hall_mirror")(() => {
    let px, p;
    px = $b.list(tx.get("hall_wall"));
    p = P(2072);
    $K(p.rect, p, [14, 6, 36, 50, "gold"], {lum: 0.65});
    $K(p.rect, p, [17, 9, 30, 44, "sea"], {lum: 0.75, gradx: -0.4});
    p.line(20, 40, 36, 12, "white", 0.95, 3);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hall_door")(() => {
    return $K(door, null, [$b.list(tx.get("hall_wall")), "wood"], {trim: "gold"});
  });
  $M._t = _t;
  _t = texture("hall_lift")(() => {
    let px, p, k;
    px = $b.list(tx.get("hall_wall"));
    p = P(2073);
    $K(p.rect, p, [8, 6, 48, 58, "gold"], {lum: 0.55});
    $K(p.rect, p, [12, 16, 40, 48, "shadow"], {lum: 0.2});
    for (let $305 = 0, $305e = 7; $305 < $305e; $305 += 1) {
      k = $305;
      p.line((12 + (k * 7)), 16, (12 + (k * 7)), 64, "gold", 0.7, 1.5);
    }
    $K(p.ellipse, p, [32, 11, 8, 4, "cream"], {lum: 0.9});
    p.line(32, 13, 37, 9, "black", 0.2, 1.5);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hall_locked")(() => {
    return $K(lamp, null, [$b.list(tx.get("hall_lift"))], {col: "#ffb020"});
  });
  $M._t = _t;
  _t = texture("hall_floor")(() => {
    return tiles(2074, "#e8e0d4", "#3a343c", 16, null, 0.14);
  });
  $M._t = _t;
  _t = texture("hall_ceil")(() => {
    let px, p, x, y;
    px = plain(2075, "#d8ccb4");
    p = P(2076);
    $K(p.circle, p, [32, 32, 14, "gold"], {lum: 0.6});
    $K(p.circle, p, [32, 32, 11, "cream"], {lum: 0.75});
    for (const $309 of [[24, 26], [40, 26], [32, 40]]) {
      const $310 = $u($309);
      x = $310[0];
      y = $310[1];
      $K(p.circle, p, [x, y, 3, "white"], {lum: 1});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _window_px = (w, h) => {
    let px, y, k, x, c, q;
    px = $mul([null], $mul(w, h));
    for (let $312 = 0, $312e = h; $312 < $312e; $312 += 1) {
      y = $312;
      for (let $313 = 0, $313e = w; $313 < $313e; $313 += 1) {
        x = $313;
        if ((y > (h - 44))) {
          c = scale("#b87848", (1.1 - ($modn(Math.floor((x * 3) / 40), 2) * 0.1)));
        } else {
          c = scale(($modn(Math.floor(x / 20), 2) ? "#5a3a80" : "#523474"), (0.75 + ((0.5 * Math.max(0, (1 - (Math.abs((x - (w / 2))) / $mul(w, 0.6))))) * (y / h))));
        }
        $set(px, ($mul(y, w) + x), c);
      }
    }
    for (let $314 = 0, $314e = (Math.floor(w / 20) + 1); $314 < $314e; $314 += 1) {
      k = $314;
      for (let $315 = 0, $315e = 16; $315 < $315e; $315 += 1) {
        y = $315;
        for (let $316 = 0, $316e = (20 - Math.floor((y * 5) / 4)); $316 < $316e; $316 += 1) {
          x = $316;
          q = (((k * 20) + x) + Math.floor((y * 5) / 8));
          if ((q < w)) {
            $set(px, ($mul((y + 6), w) + q), rgb($get([RED, YELLOW, TEAL, ORANGE], $modn(k, 4))));
          }
        }
      }
    }
    for (let $317 = 0, $317e = h; $317 < $317e; $317 += 1) {
      y = $317;
      for (let $318 = 0, $318e = w; $318 < $318e; $318 += 1) {
        x = $318;
        if ((Math.min(x, y, ((w - 1) - x), ((h - 1) - y)) < 5)) {
          $set(px, ($mul(y, w) + x), rgb((!$in(Math.min(x, y, ((w - 1) - x), ((h - 1) - y)), [0, 4]) ? "#d0a850" : "#6a4a20")));
        }
      }
    }
    return px;
  };
  $M._window_px = _window_px;
  WHERE = [[137, 192], [186, 182], [88, 182], [235, 192], [40, 192], [281, 182]];
  $M.WHERE = WHERE;
  _windows = $d([]);
  $M._windows = _windows;
  window_picture = (figures, w = 320, h = 210) => {
    let Image, key, px, order, i, img, cx, feet, dy, rows, x0, y0, j, row, half, x, k, c, y;
    Image = $req("gfx").Image;
    key = $b.repr([figures, w, h]);
    if ($in(key, _windows)) {
      return $get(_windows, key);
    }
    px = _window_px(w, h);
    order = $b.sorted($b.range(Math.min(6, $b.len(figures))), ((i) => $get($get(WHERE, i), 1)), null);
    for (const $319 of order) {
      i = $319;
      {
        const $320 = $get(WHERE, i);
        const $321 = $u($320);
        cx = $321[0];
        feet = $321[1];
      }
      feet = (feet + (h - 210));
      for (let $322 = 0, $322e = 9; $322 < $322e; $322 += 1) {
        dy = $322;
        half = 25;
        for (let $323 = (cx - half), $323e = (cx + half); $323 < $323e; $323 += 1) {
          x = $323;
          y = ((feet - 2) + dy);
          if ((((0 <= x) && (x < w)) && (y < (h - 5)))) {
            $set(px, ($mul(y, w) + x), rgb(((dy < 3) ? "#f4ecd8" : "#b8a888")));
          }
        }
      }
      rows = $get(D.SCALES, 2)(_trim(S.rows(...$get(figures, i))));
      { const $324 = (cx - Math.floor($b.len($get(rows, 0)) / 2)), $325 = (feet - $b.len(rows));
        x0 = $324;
        y0 = $325;
      }
      { let $326n = 0; for (const $326 of rows) {
        j = $326n++;
        row = $326;
        { let $327n = 0; for (const $327 of row) {
          k = $327n++;
          c = $327;
          if (($T(c) && (($328) => (5 <= $328) && ($328 < (w - 5)))((x0 + k)) && (($329) => (5 <= $329) && ($329 < h))((y0 + j)))) {
            $set(px, (($mul((y0 + j), w) + x0) + k), rgb(c));
          }
        } }
      } }
    }
    if (($b.len(_windows) > 4)) {
      $n.clear(_windows);
    }
    {
      const $330 = Image.from_pixels(w, h, px);
      img = $330;
      $set(_windows, key, $330);
    }
    return img;
  };
  $M.window_picture = window_picture;
  DISPLAYS = $d(["dress", [[["suit", "ballgown", [RED, WHITE]]], [["suit", "gown", [ORANGE, GOLD]]], [["suit", "sundress", [GREEN, YELLOW]], ["mask", "sunhat", ["#e8c878", GREEN]]], [["suit", "cocktail", [YELLOW, WHITE]]], [["suit", "ballgown", [PINK, WHITE]]], [["suit", "gown", [PURPLE, SILVER]]]], "surf", [[["suit", "wetsuit", [NAVY, RED]], ["weapon", "surfboard", [WHITE, RED]]], [["suit", "boardshorts", [ORANGE, TEAL]]], [["suit", "wetsuit", [GREEN, YELLOW]]], [["suit", "boardshorts", [YELLOW, BLACK]]], [["suit", "sundress", [PINK, WHITE]], ["mask", "sunhat", ["#e8c878", PINK]]], [["suit", "wetsuit", [BLACK, PURPLE]], ["mask", "divemask", [TEAL, BLACK]]]], "slumber", [[["suit", "robe", [RED, WHITE]]], [["suit", "pyjamas", [ORANGE, WHITE]]], [["suit", "nightgown", [WHITE, GREEN]]], [["suit", "pyjamas", [YELLOW, WHITE]]], [["suit", "robe", [PINK, WHITE]]], [["suit", "nightgown", ["#d0c0f0", PURPLE]]]]]);
  $M.DISPLAYS = DISPLAYS;
  SHOES = ["boots", "pumps", [BLACK]];
  $M.SHOES = SHOES;
  decor_picture = (party, theme = "dress") => {
    let out, c, pieces;
    out = [];
    for (const $331 of $b.zip($slice(party, null, 6), $get(DISPLAYS, theme))) {
      const $332 = $u($331);
      c = $332[0];
      pieces = $332[1];
      $n.append(out, wax(c.look, $add(pieces, [SHOES])));
    }
    return window_picture(out);
  };
  $M.decor_picture = decor_picture;
  _title_figures = () => {
    let out, k, n;
    out = [$get(PEOPLE, "maniac")];
    { let $333n = 0; for (const $333 of ["Columbia", "Marmalade"]) {
      k = $333n++;
      n = $333;
      $n.append(out, wax($get($get(A.SQUAD, n), 0), $get($get(DISPLAYS, "dress"), k)));
    } }
    $n.append(out, wax(...A.squad_pieces("Kilowatt")));
    $n.append(out, wax(...$get(MISSING, "bea")));
    $n.append(out, wax($get($get(A.SQUAD, "Fern"), 0), $get($get(DISPLAYS, "dress"), 2)));
    return out;
  };
  $M._title_figures = _title_figures;
  _p = picture("sun2_title", 320, 224)((p) => {
    return window_picture(_title_figures(), 320, 224);
  });
  $M._p = _p;
  _p = picture("decor", 320, 210)((p) => {
    return window_picture((($334) => {
      const $r = [];
      let n;
      for (const $335 of $334) {
        n = $335;
        $r.push(wax(...A.squad_pieces(n)));
      }
      return $r;
    })(A.SQUAD));
  });
  $M._p = _p;
  _p = picture("sun2_icon", 64, 64)((p) => {
    let s;
    mats(p);
    $K(p.rect, p, [0, 0, 64, 64, "violet"], {lum: 0.35});
    $K(p.ellipse, p, [32, 60, 26, 14, "crimson"], {lum: 0.6});
    $K(p.rect, p, [26, 40, 12, 14, "cream"], {lum: 0.6});
    $K(p.ellipse, p, [32, 27, 18, 18, "orange"], {lum: 0.5});
    $K(p.ellipse, p, [32, 29, 13, 16, "cream"], {lum: 0.8});
    $K(p.poly, p, [[[18, 22], [46, 22], [42, 10], [22, 10]], "orange"], {lum: 0.6});
    for (const $342 of [-1, 1]) {
      s = $342;
      $K(p.ellipse, p, [(32 + $mul(s, 6)), 29, 3.2, 2, "sea"], {lum: 0.5});
      p.line((32 + $mul(s, 10)), 26, (32 + $mul(s, 3)), 26, "black", 0.1, 1.4);
    }
    $K(p.ellipse, p, [32, 38, 4, 2, "crimson"], {lum: 0.6});
    p.line(25, 48, 39, 48, "wood", 0.4, 1.4);
    return null;
  });
  $M._p = _p;
  _p = picture("lamp", 160, 180)((p) => {
    mats(p);
    $K(p.rect, p, [74, 70, 10, 90, "chrome"], {lum: 0.6});
    $K(p.ellipse, p, [79, 164, 40, 9, "chrome"], {lum: 0.5});
    $K(p.ellipse, p, [84, 50, 44, 38, "chrome"], {lum: 0.65});
    $K(p.ellipse, p, [58, 56, 18, 28, "sunny"], {lum: 0.9});
    $K(p.rect, p, [94, 84, 22, 34, "crimson"], {lum: 0.55});
    p.line(105, 94, 122, 82, "black", 0.3, 3);
    $K(p.circle, p, [123, 80, 5, "raygreen"], {lum: 0.8});
    return null;
  });
  $M._p = _p;
}
