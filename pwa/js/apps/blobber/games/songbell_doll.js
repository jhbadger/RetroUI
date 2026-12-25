// Written by tools/port_blobber.py from the Python Blobber's songbell_doll.py: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $d, $dict, $eq, $f, $fmt, $get, $getattr, $iadd, $in, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, zlib, font, Image, mix, rgb, Painter, mats, PW, PH, PLAQUE, MX, MY, HX, HY, GROUND, OUTLINE, DOS, LOOKS, COATS, EYES, look_of, INKS, MARK_ART, mark_pixels, outlined, cloths, reclothe, seams, leg, raised, tail, mane_back, forelock, wing, face, barding, collar, hat, ring, trinket, WORN, book, held, worn_on_body, worn_on_neck, paint, glow, _cache, image, SCENE, backdrop, figure, c_light;
  math = $req("math");
  $M.math = math;
  zlib = $shell.zlib;
  $M.zlib = zlib;
  font = $req("font");
  $M.font = font;
  Image = $req("gfx").Image;
  mix = $req("gfx").mix;
  rgb = $req("gfx").rgb;
  $M.Image = Image;
  $M.mix = mix;
  $M.rgb = rgb;
  Painter = $req("paint").Painter;
  $M.Painter = Painter;
  mats = $req("songbell_art").mats;
  $M.mats = mats;
  { const $1 = 124, $2 = 138;
    PW = $1;
    PH = $2;
  }
  $M.PW = PW;
  $M.PH = PH;
  PLAQUE = 54;
  $M.PLAQUE = PLAQUE;
  { const $3 = 92, $4 = 85;
    MX = $3;
    MY = $4;
  }
  $M.MX = MX;
  $M.MY = MY;
  { const $5 = 19, $6 = 91;
    HX = $5;
    HY = $6;
  }
  $M.HX = HX;
  $M.HY = HY;
  GROUND = 130;
  $M.GROUND = GROUND;
  OUTLINE = rgb("#2a1e2e");
  $M.OUTLINE = OUTLINE;
  DOS = ["long", "curly", "short", "braid"];
  $M.DOS = DOS;
  LOOKS = $d([["Bramble", "Bucker"], ["mocha", "manered", "eyeamber", "short"], ["Juniper", "Animal Friend"], ["mint", "manepurple", "eyeviolet", "braid"], ["Marigold", "Baker"], ["butter", "manered", "eyemint", "curly"], ["Sterling", "Spellsmith"], ["slate", "maneteal", "eyeblue", "short"], ["Pennywhistle", "Musician"], ["sky", "manepink", "eyeviolet", "curly"], ["Fennel", "Healer"], ["cream", "manegreen", "eyemint", "long"]]);
  $M.LOOKS = LOOKS;
  COATS = [["rose", ["manepurple", "maneteal", "manewhite", "manebrown"]], ["butter", ["manered", "manepink", "maneteal", "manebrown"]], ["sky", ["manepink", "manegold", "manewhite", "manepurple"]], ["mint", ["manepurple", "manered", "manebrown", "manepink"]], ["lilac", ["manegold", "maneteal", "manewhite", "manepurple"]], ["peach", ["manebrown", "maneteal", "manepurple", "manegreen"]], ["cream", ["manered", "manepink", "manegreen", "manebrown"]], ["mocha", ["manegold", "manewhite", "maneteal", "manepink"]], ["slate", ["manepink", "manegold", "manered", "manewhite"]]];
  $M.COATS = COATS;
  EYES = ["eyeblue", "eyeviolet", "eyeamber", "eyemint"];
  $M.EYES = EYES;
  look_of = (c) => {
    let look, own, n, coat, manes, mane;
    look = LOOKS.get([c.name, c.cls]);
    if ((look == null)) {
      n = zlib.crc32($fmt("%s/%s/%s", [c.name, c.race, c.cls]));
      {
        const $7 = $get(COATS, $mod(n, $b.len(COATS)));
        const $8 = $u($7);
        coat = $8[0];
        manes = $8[1];
      }
      n = Math.floor(n / $b.len(COATS));
      mane = $get(manes, $mod(n, $b.len(manes)));
      n = Math.floor(n / $b.len(manes));
      look = [coat, mane, $get(EYES, $mod(n, 4)), $get(DOS, $modn(Math.floor(n / 4), 4))];
    }
    own = $or($getattr(c, "look", null), () => $d([]));
    return $b.tuple((($9) => {
      const $r = [];
      let k, v;
      for (const $10 of $9) {
        const $11 = $u($10);
        k = $11[0];
        v = $11[1];
        $r.push(own.get(k, v));
      }
      return $r;
    })($b.zip(["coat", "mane", "eyes", "do"], look)));
  };
  $M.look_of = look_of;
  INKS = $d(["R", "#d83048", "r", "#8a1830", "P", "#ff8ab8", "O", "#f08030", "Y", "#ffdc50", "y", "#c8901c", "G", "#50b848", "g", "#24702c", "B", "#4088e8", "b", "#24408c", "C", "#90e4f8", "V", "#a060e0", "v", "#5c2c98", "W", "#ffffff", "w", "#c4c8d4", "K", "#2a2030", "k", "#7c7c8c", "N", "#9a6434", "n", "#5c3818", "T", "#e8c890"]);
  $M.INKS = INKS;
  MARK_ART = $d(["Healer", "\n        ...RRR..RRR...\n        ..RPPRRRRRRR..\n        ..RPRRRRRRRR..\n        ..RRRRRRRRRR..\n        ..RRRRRRRRRR..\n        G..RRRRRRRR..G\n        GG..RRRRRR..GG\n        GGG..RRRR..GGG\n        GgGG..RR..GGgG\n        GGgGG....GGgGG\n        .GGgGG..GGgGG.\n        ..GGgGGGGgGG..\n        ...GGGggGGG...\n        .....GggG.....", "Musician", "\n        .....VVVVVVVVV\n        .....VVVVVVVVV\n        .....V.......V\n        .....V.......V\n        .....V.......V\n        .....V.......V\n        ...VVV.....VVV\n        ..VVVV....VVVV\n        ...VV..YY..VV.\n        .......YYY....\n        .......Y.YY...\n        .......Y..Y...\n        .....YYY......\n        ....YYYY......\n        .....YY.......", "Baker", "\n        .......g......\n        ......gg......\n        .....RRR......\n        ....RRPRR.....\n        ....RRRRR.....\n        ...TTRRRTT....\n        ..TTTTTTTTTT..\n        .TRTTRRTTRRTT.\n        TTRRTTRRTTRRTT\n        TTTTTTTTTTTTTT\n        NNNNNNNNNNNNNN\n        .wWwWwWwWwWwW.\n        ..wWwWwWwWwW..\n        ...wwwwwwww...", "Clown", "\n        ....RRRYYY....\n        ..RRRRRYYYYY..\n        .WRRRRRYYYYYB.\n        .WWRRRRYYYYBB.\n        WWWWKRRYYKBBBB\n        WWWWKWRYBKBBBB\n        WWWWKWWBBKBBBB\n        GGGGGWWBBRRRRR\n        GGGGGGWBRRRRRR\n        GKGGGGGRRRRRKR\n        .GKKGGGRRRKKR.\n        .GGGKKKKKKRRR.\n        ..GGGGGRRRRR..\n        ....GGGRRR....", "Designer", "\n        ...........ww.\n        ..........wKKw\n        ..........wKKw\n        .........www..\n        PPP.....www...\n        PRPPP..www....\n        PP.PPPwww.....\n        ....PPwwPPP...\n        .....wwwPPPPP.\n        ....www...PPP.\n        ...www...PPP..\n        ..www...PPP...\n        .ww....PPPPPP.\n        ww.......PPRP.", "Naturalist", "\n        ....wwwww.....\n        ..wwCCCCCww...\n        .wwCCnnCCCww..\n        .wCCnnnnCCCw..\n        wCCnNnNnnCCCw.\n        wCCnnnnnnCCCw.\n        wCCCTTTTCWCCw.\n        wCCCTTTTCCWCw.\n        .wCCCTTCCCCw..\n        .wwCCCCCCCww..\n        ..wwCCCCCwwnn.\n        ....wwwww.nnnn\n        ...........nnn\n        ............n.", "Scholar", "\n        ......O.......\n        .....OYO......\n        .....OYO......\n        ......Y.......\n        .....WWW......\n        .....WwW......\n        .....WwW......\n        BWWW.WwW.WWWB.\n        BWWWWWwWWWWWB.\n        BWkkkWbWkkkWB.\n        BWWWWWbWWWWWB.\n        BWkkkWbWkkkWB.\n        BWWWWWbWWWWWB.\n        BBBWWWbWWWBBB.\n        ...BBBbBBB....", "Spellsmith", "\n        ....VVCVVV....\n        ..VVV....VVV..\n        .VC...YY...CV.\n        .V....YY....V.\n        VV....YY....VV\n        V..YYYYYYYY..V\n        C...YYYYYY...C\n        V....YYYY....V\n        VV..YYYYYY..VV\n        .V..YY..YY..V.\n        .VC.Y....Y.CV.\n        ..VVV....VVV..\n        ....VVVCVV....", "Animal Friend", "\n        ....BBB.......\n        ...BBBBB......\n        .OOBKBBB...BB.\n        ...BBBBBBBBB..\n        ...BCCCBBB....\n        ....CCCB......\n        .....O.O......\n        ....NN.NN.....\n        .NN.NN.NN.NN..\n        .NN.......NN..\n        ....NNNNN.....\n        ...NNNNNNN....\n        ...NNNNNNN....\n        ....NN.NN.....", "Bucker", "\n        Y.....Y......Y\n        .Y..........Y.\n        ...www..www...\n        ...wkw..wkw...\n        ..www....www..\n        ..wkw....wkw..\n        ..www....www..\n        ..wkw....wkw..\n        ..www....www..\n        ..wwww..wwww..\n        ...wkwwwwkw...\n        ....wwkkww....\n        .Y...wwww...Y.\n        Y.....YY.....Y", "Shadow", "\n        ....YYYY......\n        ..YYYY........\n        .YYYY.........\n        .YYY..........\n        YYYY....kkk...\n        YYYY...kk.kk..\n        YYYY..kk...kk.\n        YYYY..kk...kk.\n        .YYY..kk...kk.\n        .YYYY..k...k..\n        ..YYYY......Y.\n        ...YYYYYYYYY..\n        .....YYYYY....", "Climber", "\n        ......WW......\n        .....WWWW.....\n        .....WWWW.....\n        ....WWwWkk....\n        ....kkWwkk....\n        ...kkkkkkkk...\n        ...kkkkkkkkWW.\n        .YYYYkkkkkWWWW\n        .Y.YYYYkkkkkkk\n        .YYYYkYYYkkkkk\n        kkkkkkkkYYkkkk\n        kkkkkkkkkYYkkk\n        kkkkkkkkkkYkkk\n        ..........YY..", "Seer", "\n        ..........Y...\n        ..........Y...\n        ....VVV.YYWYY.\n        ...VVVVV..Y...\n        ..VVV.VV..Y...\n        ..VV..........\n        ..VVV.........\n        ...VVVV.......\n        ....VVVVV.....\n        ......VVVV....\n        .Y.....VVV....\n        YWY....VVV....\n        .Y...VVVV.....\n        ...VVVVV......\n        ..VVV.........", "Handypony", "\n        kkkk.......RR.\n        kkkkk.....RRR.\n        kkkk......RRR.\n        ..N.......kk..\n        ..N..www..N...\n        ..NNwwwww.N...\n        ...Nwwwww.N...\n        ...Nwwwww.N...\n        ...N.www.N....\n        ...NN.w..N....\n        ....N.w..N....\n        ....N.w..N....\n        ....N.w.N.....\n        ......w.N.....", "Steadfast", "\n        ....GGGG....C.\n        ..GGGGGGGG..C.\n        .GGGgGGGGGGC..\n        GGGGGGGgGGGC..\n        GgGGGGGGGGGG..\n        GGGGGgGGGGgG..\n        .GGGGGGGGGG.C.\n        C.GGgNNGGG..C.\n        C...nNNn...C..\n        C....NN....C..\n        ....nNN.......\n        ....nNNN......\n        ...nnNNNN.....\n        .nnnnNNNNNN...", "Weatherpony", "\n        .......Y......\n        ...Y...Y...Y..\n        ....Y.....Y...\n        .....YYYYY....\n        ....YYYYYYY...\n        YY..YYYYYYY.YY\n        ...WWWWYYYY...\n        ..WWWWWWYYY...\n        .WWWWWWWWWW...\n        WWWWWWWWWWWWW.\n        WWWWWWWWWWWWWW\n        WWWWWWWWWWWWWW\n        .wwwwwwwwwwww.", "Flier", "\n        W...........W.\n        WW.........WW.\n        WWW.......WWW.\n        WWWW.....WWWW.\n        wWWWW...WWWWw.\n        WwWWW...WWWwW.\n        WWwWWW.WWWwWW.\n        .WWwWWYWWwWW..\n        .wWWwWYWwWWw..\n        ..wWWWYWWWw...\n        ...wWWYWWw....\n        ....wWYWw.....\n        ......Y.......", "Warder", "\n        YYYYYYYYYYYY..\n        YBBBBBCCCCCY..\n        YBBBBBCCCCCY..\n        YBBBBWWCCCCY..\n        YBBBWWWWCCCY..\n        YBBWWWWWWCCY..\n        YCCWWWWWWBBY..\n        YCCCWWWWBBBY..\n        .YCCCWWBBBY...\n        .YCCCCBBBBY...\n        ..YCCCBBBY....\n        ...YCCBBY.....\n        ....YYYY......\n        .....YY.......", "Sparker", "\n        ......YYYYYY..\n        .....YYYYYY...\n        .....YYYYY....\n        ....YYYYY.....\n        ....YYYY......\n        ...YYYYYYYY...\n        ..OYYYYYYY....\n        .....YYYY.....\n        ....YYYY......\n        ....YYY.......\n        ...YYY........\n        ...YY.........\n        ..YY..........\n        ..Y...........", "Starer", "\n        K...K....K...K\n        .K..K....K..K.\n        ....KKKKKK....\n        ..KKWWWWWWKK..\n        .KWWWGGGGWWWK.\n        KWWWGGKKGGWWWK\n        KWWWGKKWKGWWWK\n        KWWWGKKKKGWWWK\n        KWWWGGKKGGWWWK\n        .KWWWGGGGWWWK.\n        ..KKWWWWWWKK..\n        ....KKKKKK....", "Blinker", "\n        ......YY......\n        ..P..YYYY..C..\n        .PPP..YY..CCC.\n        ..P........C..\n        ..............\n        YY..........YY\n        YYY........YYY\n        YY..........YY\n        ..............\n        ..C........P..\n        .CCC..YY..PPP.\n        ..C..YYYY..P..\n        ......YY......", "Finder", "\n        ......R.......\n        ......Rr......\n        .....RRr......\n        ..Y..RRrr..Y..\n        ...YYRRrrYY...\n        ...YYRRrrYY...\n        ..RRRRWWwwww..\n        WWWWWWWWRRRRRR\n        ..wwwwWWRRRR..\n        ...YYwwWWYY...\n        ...YYwwWWYY...\n        ..Y..wwWW..Y..\n        ......wW......\n        ......wW......\n        .......W......", "Mover", "\n        ..........WWW.\n        ........WWWWC.\n        .......WWWWCC.\n        ......WWWCCC..\n        .....WWWCCCB..\n        ....WWWCCBB...\n        ....WWCCCB....\n        ...WWCCBB.....\n        ...WCCB.......\n        ...kC.........\n        ..k....V......\n        .k..V.....V...\n        ..V....V......"]);
  $M.MARK_ART = MARK_ART;
  mark_pixels = (mark) => {
    let rows, px;
    rows = $n.split(MARK_ART.get(mark, ".YY.\nYYYY\n.YY."));
    px = (($12) => {
      const $r = new $D();
      let y, row, x, ch;
      for (const $13 of $12) {
        const $14 = $u($13);
        y = $14[0];
        row = $14[1];
        { let $15n = 0; for (const $15 of row) {
          x = $15n++;
          ch = $15;
          if (!((ch !== "."))) continue;
          $r.set([x, y], rgb($get(INKS, ch)));
        } }
      }
      return $r;
    })($b.enumerate(rows));
    return [px, $b.max((($16) => {
      const $r = [];
      let r;
      for (const $17 of $16) {
        r = $17;
        $r.push($b.len(r));
      }
      return $r;
    })(rows)), $b.len(rows)];
  };
  $M.mark_pixels = mark_pixels;
  outlined = (px) => {
    let out, x, y, q;
    out = $dict(px);
    for (const $18 of px) {
      const $19 = $u($18);
      x = $19[0];
      y = $19[1];
      for (const $20 of [[(x + 1), y], [(x - 1), y], [x, (y + 1)], [x, (y - 1)]]) {
        q = $20;
        out.setdefault(q, OUTLINE);
      }
    }
    return out;
  };
  $M.outlined = outlined;
  cloths = (p) => {
    p.material("pad", "#141c3a", "#26366a", "#3c5498", "#5c7cc4", "#90b0ec");
    p.material("coat_", "#3a0a14", "#701828", "#a83040", "#d0505c", "#f08a8c");
    p.material("oilskin", "#4a3000", "#8a5c04", "#c89010", "#f0c028", "#ffe878");
    p.material("cloak", "#0c0a1c", "#1c1838", "#302a58", "#4a427e", "#6e66a8");
    $K(p.material, p, ["magic", "#5a2a9a", "#9a5ae0", "#d0a0ff", "#f4e0ff", "#ffffff"], {glow: true});
    return null;
  };
  $M.cloths = cloths;
  reclothe = (p, coat, test, m, bias = 0.0) => {
    let y, x, i;
    for (let $22 = 0, $22e = $attr(p, "h"); $22 < $22e; $22 += 1) {
      y = $22;
      for (let $23 = 0, $23e = p.w; $23 < $23e; $23 += 1) {
        x = $23;
        i = ($mul(y, p.w) + x);
        if (($eq($get(p.mat, i), coat) && $T(test(x, y)))) {
          $set(p.mat, i, m);
          { const $24 = p.lum, $25 = i; $set($24, $25, $iadd($get($24, $25), bias)); }
        }
      }
    }
    return null;
  };
  $M.reclothe = reclothe;
  seams = (p, m, test, f = 0.72) => {
    let y, x, i;
    for (let $26 = 0, $26e = $attr(p, "h"); $26 < $26e; $26 += 1) {
      y = $26;
      for (let $27 = 0, $27e = p.w; $27 < $27e; $27 += 1) {
        x = $27;
        i = ($mul(y, p.w) + x);
        if (($eq($get(p.mat, i), m) && $T(test(x, y)))) {
          { const $28 = p.lum, $29 = i; $set($28, $29, $mul($get($28, $29), f)); }
        }
      }
    }
    return null;
  };
  $M.seams = seams;
  leg = $f((p, x, y0, coat, shod, shaggy, bias = 0.0, r = 7.0) => {
    let k;
    $K(p.limb, p, [x, y0, x, (GROUND - 5), r, (r - 1.2), coat], {bias: bias});
    if ($T(shaggy)) {
      for (let $31 = -1, $31e = 2; $31 < $31e; $31 += 1) {
        k = $31;
        $K(p.limb, p, [(x + (k * 4)), (GROUND - 14), (x + (k * 6)), (GROUND - 5), 3.5, 2, "white"], {bias: bias});
      }
    }
    $K(p.rect, p, [($sub(x, r) + 1), (GROUND - 6), ($mul(2, r) - 2), 6, "hoof"], {lum: (0.55 + bias), gradx: -0.3});
    if ($T(shod)) {
      $K(p.rect, p, [($sub(x, r) + 1), (GROUND - 4), ($mul(2, r) - 2), 4, "tin"], {lum: (0.9 + bias)});
    }
    return null;
  }, ["p", "x", "y0", "coat", "shod", "shaggy", "bias", "r"]);
  $M.leg = leg;
  raised = (p, coat, shod, shaggy) => {
    $K(p.limb, p, [51, 94, 37, 103, 7.5, 6.2, coat], {bias: 0.04});
    $K(p.limb, p, [37, 103, 28, 101, 6.2, 5.2, coat], {bias: 0.04});
    if ($T(shaggy)) {
      p.limb(31, 105, 27, 108, 3, 1.5, "white");
      p.limb(34, 106, 31, 110, 3, 1.5, "white");
    }
    p.ellipse(25, 100, 4.5, 6, "hoof");
    if ($T(shod)) {
      $K(p.rect, p, [20, 95, 3, 11, "tin"], {lum: 0.9});
    }
    return null;
  };
  $M.raised = raised;
  tail = (p, mane, do$) => {
    let pts, x, y, r, k;
    pts = [[108, 76], [117, 84], [117, 102], [110, 118]];
    if ((do$ === "curly")) {
      for (const $38 of [[112, 80, 7], [116, 91, 8], [112, 103, 8], [116, 113, 7], [110, 120, 5]]) {
        const $39 = $u($38);
        x = $39[0];
        y = $39[1];
        r = $39[2];
        p.circle($min2(x, 115), y, r, mane);
      }
    } else if ((do$ === "braid")) {
      for (let $40 = 0, $40e = 6; $40 < $40e; $40 += 1) {
        k = $40;
        p.ellipse((111 + ($modn(k, 2) * 3)), (80 + (k * 7)), 6.5, 5, mane);
      }
      $K(p.rect, p, [108, 115, 9, 3, "redcap"], {lum: 0.7});
      p.ellipse(112, 121, 5, 5, mane);
    } else if ((do$ === "short")) {
      p.chain($slice(pts, null, 3), 7, 4, mane);
    } else {
      p.chain(pts, 8, 3, mane);
      $K(p.chain, p, [[[112, 80], [112, 100], [103, 120]], 5, 2, mane], {bias: -0.1});
      p.line(114, 84, 115, 106, mane, 0.35, 1.2);
    }
    return null;
  };
  $M.tail = tail;
  mane_back = (p, mane, do$) => {
    let x, y, r, k;
    if ((do$ === "curly")) {
      for (const $43 of [[58, 26, 9], [66, 36, 9], [67, 49, 9], [66, 62, 8], [63, 72, 6]]) {
        const $44 = $u($43);
        x = $44[0];
        y = $44[1];
        r = $44[2];
        p.circle(x, y, r, mane);
      }
    } else if ((do$ === "braid")) {
      p.ellipse(58, 34, 10, 13, mane);
      for (let $45 = 0, $45e = 5; $45 < $45e; $45 += 1) {
        k = $45;
        p.ellipse((65 - ($modn(k, 2) * 3)), (46 + (k * 7)), 6.5, 5, mane);
      }
      $K(p.rect, p, [60, 77, 8, 3, "redcap"], {lum: 0.7});
      p.ellipse(63, 83, 4, 4, mane);
    } else if ((do$ === "short")) {
      for (let $47 = 0, $47e = 6; $47 < $47e; $47 += 1) {
        k = $47;
        { const $48 = (55 + (k * 2.4)), $49 = (22 + (k * 9));
          x = $48;
          y = $49;
        }
        $K(p.poly, p, [[[(x - 6), (y - 5)], [(x + 10), (y - 1)], [(x + 1), (y + 11)]], mane], {lum: (0.62 - (0.03 * k)), gradx: 0.25});
      }
    } else {
      p.chain([[52, 24], [66, 36], [68, 54], [63, 74], [68, 82]], 10, 3, mane);
      p.line(60, 28, 69, 46, mane, 0.35, 1.2);
      p.line(62, 42, 64, 66, mane, 0.35, 1.2);
    }
    return null;
  };
  $M.mane_back = mane_back;
  forelock = (p, mane, do$) => {
    let x, y, r;
    if ((do$ === "curly")) {
      for (const $51 of [[48, 24, 7], [39, 25, 6], [32, 30, 5]]) {
        const $52 = $u($51);
        x = $52[0];
        y = $52[1];
        r = $52[2];
        p.circle(x, y, r, mane);
      }
    } else if ((do$ === "short")) {
      $K(p.poly, p, [[[54, 20], [34, 24], [28, 34], [40, 32], [52, 32]], mane], {lum: 0.6, gradx: -0.2});
    } else {
      p.chain([[52, 22], [40, 25], [31, 34], [29, 43]], 7, 2, mane);
      p.line(46, 24, 34, 33, mane, 0.35, 1.0);
    }
    return null;
  };
  $M.forelock = forelock;
  wing = (p, coat, bias = 0.0, dx = 0, dy = 0) => {
    let x, y, r;
    for (const $54 of [[103, 53, 4], [101, 42, 4.5], [94, 34, 4.5], [84, 31, 4.5]]) {
      const $55 = $u($54);
      x = $55[0];
      y = $55[1];
      r = $55[2];
      $K(p.limb, p, [(72 + dx), (72 + dy), $add(x, dx), $add(y, dy), 7, r, coat], {bias: bias});
      p.line((80 + dx), (66 + dy), $add(x, dx), $add(y, dy), coat, (0.45 + bias), 1.0);
    }
    $K(p.ellipse, p, [(74 + dx), (68 + dy), 10, 8, coat], {angle: -0.6, bias: (bias + 0.06)});
    return null;
  };
  $M.wing = wing;
  face = (p, coat, eye, shut) => {
    let k;
    if ($T(shut)) {
      for (let $58 = 0, $58e = 9; $58 < $58e; $58 += 1) {
        k = $58;
        $K(p.circle, p, [(30 + k), (49 + (2.2 * math.sin(((k * math.pi) / 8)))), 0.9, "black"], {lum: 0.15});
      }
    } else {
      $K(p.ellipse, p, [34, 46, 6.5, 8.5, "white"], {lum: 0.95});
      p.ellipse(32.5, 47, 4.8, 6.8, eye);
      $K(p.ellipse, p, [32, 48, 2.6, 4, "black"], {lum: 0.1});
      $K(p.circle, p, [30.5, 44, 1.8, "white"], {lum: 1.0});
      $K(p.chain, p, [[[27.5, 41], [31, 37.5], [36, 37], [40, 40], [44, 38.5]], 0.8, 0.7, "black"], {lum: 0.15});
    }
    $K(p.circle, p, [15.5, 57, 1.3, "mouth"], {lum: 0.4});
    $K(p.chain, p, [[[15, 62], [20, 64], [26, 62], [28, 59]], 0.6, 0.6, "mouth"], {lum: 0.7});
    return null;
  };
  $M.face = face;
  barding = (p, coat, iid) => {
    let on, y;
    if ((iid === "padded")) {
      on = (x, y) => {
        return ((x <= 73) && (((75 - (Math.abs((x - 54)) / 5)) <= y) && (y <= 99)));
      };
      reclothe(p, coat, on, "pad", 0.04);
      seams(p, "pad", ((x, y) => (($mod($add(x, y), 9) === 0) || ($mod($sub(x, y), 9) === 0))));
      $K(p.rect, p, [71, 69, 3, 31, "honey"], {lum: 0.7});
    } else if ((iid === "quilted")) {
      on = (x, y) => {
        return ((x <= 74) && ((72 <= y) && (y <= 110)));
      };
      reclothe(p, coat, on, "coat_", 0.04);
      seams(p, "coat_", ((x, y) => (($mod(y, 8) === 0) || ($modn((x + ($modn(Math.floor(y / 8), 2) * 5)), 10) === 0))));
      p.limb(74, 69, 74, 101, 2.4, 2.4, "cream");
    } else if ((iid === "stormcoat")) {
      on = (x, y) => {
        return ((x <= 75) && ((70 <= y) && (y <= 114)));
      };
      reclothe(p, coat, on, "oilskin");
      seams(p, "oilskin", ((x, y) => (x === 66)), 0.6);
      $K(p.limb, p, [75, 69, 75, 105, 1.6, 1.6, "pad"], {lum: 0.35});
      for (const $68 of [80, 89, 98]) {
        y = $68;
        $K(p.rect, p, [60, y, 6, 3, "black"], {lum: 0.35});
        $K(p.circle, p, [59, (y + 1.5), 2, "honey"], {lum: 0.8});
      }
    } else if ($T(iid)) {
      reclothe(p, coat, ((x, y) => ((x <= 73) && ((74 <= y) && (y <= 99)))), "leather");
    }
    return null;
  };
  $M.barding = barding;
  collar = (p, iid) => {
    if ((iid === "padded")) {
      $K(p.chain, p, [[[42, 73], [54, 77], [66, 73]], 2.2, 2.2, "honey"], {lum: 0.65});
    } else if ((iid === "quilted")) {
      p.chain([[41, 70], [53, 74], [66, 70]], 4, 4, "cream");
      $K(p.circle, p, [46, 86, 2, "honey"], {lum: 0.8});
      $K(p.circle, p, [45, 94, 2, "honey"], {lum: 0.8});
    } else if ((iid === "stormcoat")) {
      $K(p.chain, p, [[[40, 68], [52, 73], [67, 68]], 4.5, 4.5, "oilskin"], {bias: -0.06});
      p.line(39, 73, 53, 78, "oilskin", 0.3, 1.2);
      p.line(53, 78, 68, 73, "oilskin", 0.3, 1.2);
    }
    return null;
  };
  $M.collar = collar;
  hat = (p, iid) => {
    let k;
    if ((iid === "woolhat")) {
      p.ellipse(45, 26, 16, 12, "redcap");
      $K(p.ellipse, p, [44, 18, 12, 8, "white"], {bias: -0.05});
      p.ellipse(45, 14, 9, 7, "redcap");
      p.limb(30, 30, 59, 28, 4, 4, "white");
      $K(p.circle, p, [47, 6, 5.5, "white"], {tex: 0.2});
    } else if ((iid === "helmet")) {
      $K(p.ellipse, p, [45, 25, 18, 15, "velvet"], {bias: 0.15});
      $K(p.poly, p, [[[22, 33], [34, 25], [58, 28], [62, 33]], "velvet"], {lum: 0.35});
      p.line(22, 33, 62, 32, "honey", 0.6, 1.5);
      $K(p.circle, p, [45, 10.5, 2, "honey"], {lum: 0.8});
      $K(p.chain, p, [[[56, 34], [54, 52], [44, 66]], 1.2, 1.2, "leather"], {lum: 0.5});
    } else if ((iid === "brasshelm")) {
      p.chain([[38, 8], [50, 6], [61, 13], [66, 25]], 5, 4, "redcap");
      p.ellipse(45, 25, 18, 15, "honey");
      $K(p.limb, p, [26, 33, 63, 31, 2.8, 2.8, "honey"], {bias: 0.1});
      for (let $82 = 0, $82e = 5; $82 < $82e; $82 += 1) {
        k = $82;
        $K(p.circle, p, [(30 + (k * 7.5)), (32.6 - (k * 0.4)), 1.2, "honey"], {lum: 0.2});
      }
      $K(p.chain, p, [[[57, 34], [54, 52], [44, 66]], 1.2, 1.2, "leather"], {lum: 0.5});
    } else if ($T(iid)) {
      p.ellipse(45, 24, 17, 12, "leather");
    }
    return null;
  };
  $M.hat = hat;
  ring = (p, x, y, rx, ry, m, lum = 0.7, r = 1.0) => {
    let n, k, a;
    n = $b.int($mul(8, $max2(rx, ry)));
    for (let $85 = 0, $85e = n; $85 < $85e; $85 += 1) {
      k = $85;
      a = (((k * 2) * math.pi) / n);
      $K(p.circle, p, [$add(x, $mul(rx, math.cos(a))), $add(y, $mul(ry, math.sin(a))), r, m], {lum: lum});
    }
    return null;
  };
  $M.ring = ring;
  trinket = (p, iid) => {
    let dx, dy;
    if ((iid === "spectacles")) {
      p.line(42, 45, 56, 42, "honey", 0.6, 1.6);
      ring(p, 33.5, 46.5, 9, 9.5, "honey", 0.65, 1.1);
      p.line(24, 44, 20, 46, "honey", 0.65, 1.6);
    } else if ((iid === "clover")) {
      p.line(58, 36, 64, 44, "grass", 0.45, 1.6);
      for (const $87 of [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]]) {
        const $88 = $u($87);
        dx = $88[0];
        dy = $88[1];
        $K(p.circle, p, [(58 + dx), (34 + dy), 3.8, "grass"], {lum: 0.8});
      }
      $K(p.circle, p, [58, 34, 1.4, "grass"], {lum: 0.4});
    } else if ((iid === "frostscale")) {
      $K(p.chain, p, [[[40, 70], [47, 80], [64, 70]], 1.0, 1.0, "leather"], {lum: 0.3});
      $K(p.poly, p, [[[47, 78], [54, 86], [47, 98], [40, 86]], "ice"], {lum: 0.8, gradx: -0.4});
      p.line(47, 80, 47, 95, "white", 0.95, 1.2);
    } else if ($T(iid)) {
      $K(p.chain, p, [[[40, 70], [47, 80], [64, 70]], 1.0, 1.0, "leather"], {lum: 0.3});
      p.circle(47, 84, 4, "honey");
    }
    return null;
  };
  $M.trinket = trinket;
  WORN = new $S(["horseshoes", "shadowcloak", "toolbelt", "jesterbells", "monocle"]);
  $M.WORN = WORN;
  book = (p, m, emblem) => {
    $K(p.rect, p, [7, 78, 24, 27, "white"], {lum: 0.85});
    $K(p.rect, p, [6, 76, 23, 27, m], {lum: 0.55, gradx: -0.15});
    $K(p.rect, p, [26, 76, 3, 27, m], {lum: 0.3});
    emblem(16, 89);
    return null;
  };
  $M.book = book;
  held = (p, iid) => {
    let x, y, w, k, leaf, sun, star, dx, t, pts, a, b;
    { const $97 = HX, $98 = HY;
      x = $97;
      y = $98;
    }
    if ((iid === "lute")) {
      p.limb((x - 2), (y - 2), (x - 10), (y - 24), 2, 1.8, "bark");
      p.line((x - 14), (y - 22), (x - 7), (y - 26), "bark", 0.5, 4);
      $K(p.ellipse, p, [(x - 1), (y + 4), 11, 13, "thatch"], {angle: -0.3});
      $K(p.circle, p, [(x - 2), (y + 2), 3.5, "bark"], {lum: 0.15});
      p.line((x + 1), (y + 12), (x - 10), (y - 22), "white", 0.9, 1);
      p.line((x - 4), (y + 12), (x + 2), (y + 11), "bark", 0.3, 2);
    } else if ((iid === "whisk")) {
      p.limb((x + 4), (y + 14), x, y, 2.4, 2, "bark");
      for (const $101 of [8, 4.5, 1]) {
        w = $101;
        ring(p, (x - 4), (y - 13), w, 13, "tin", 0.85, 0.8);
      }
    } else if ((iid === "sewingkit")) {
      $K(p.rect, p, [(x - 11), (y - 8), 20, 20, "redcap"], {lum: 0.6});
      for (let $103 = 0, $103e = 5; $103 < $103e; $103 += 1) {
        k = $103;
        p.line((x - 11), ((y - 6) + (k * 4)), (x + 9), ((y - 5) + (k * 4)), "redcap", 0.35, 1);
      }
      $K(p.rect, p, [(x - 13), (y - 13), 24, 5, "thatch"], {lum: 0.7});
      $K(p.rect, p, [(x - 13), (y + 11), 24, 5, "thatch"], {lum: 0.6});
      p.line((x - 10), (y + 8), (x + 6), (y - 24), "tin", 0.95, 1.8);
    } else if ((iid === "fieldguide")) {
      leaf = (a, b) => {
        $K(p.ellipse, p, [a, b, 5, 8, "mint"], {lum: 0.85, angle: 0.5});
        p.line((a + 4), (b - 7), (a - 5), (b + 9), "grass", 0.3, 1);
        return null;
      };
      book(p, "grass", leaf);
    } else if ((iid === "almanac")) {
      sun = (a, b) => {
        let k, t;
        $K(p.circle, p, [a, b, 4.5, "honey"], {lum: 0.85});
        for (let $108 = 0, $108e = 8; $108 < $108e; $108 += 1) {
          k = $108;
          t = ((k * math.pi) / 4);
          p.line((a + (6 * math.cos(t))), (b + (6 * math.sin(t))), (a + (8.5 * math.cos(t))), (b + (8.5 * math.sin(t))), "honey", 0.85, 1.2);
        }
        return null;
      };
      book(p, "bark", sun);
    } else if ((iid === "runebook")) {
      star = (a, b) => {
        let pts, k, r, t;
        pts = [];
        for (let $109 = 0, $109e = 10; $109 < $109e; $109 += 1) {
          k = $109;
          r = (($modn(k, 2) === 0) ? 8.5 : 3.6);
          t = (((k * math.pi) / 5) - (math.pi / 2));
          $n.append(pts, [(a + (r * math.cos(t))), (b + (r * math.sin(t)))]);
        }
        $K(p.poly, p, [pts, "butter"], {lum: 0.8});
        return null;
      };
      book(p, "manepurple", star);
    } else if ((iid === "medbag")) {
      ring(p, (x - 1), (y - 10), 7, 6, "leather", 0.45, 1.4);
      $K(p.poly, p, [[[(x - 12), (y - 9)], [(x + 10), (y - 9)], [(x + 13), (y + 13)], [(x - 15), (y + 13)]], "white"], {lum: 0.88, grad: -0.15});
      $K(p.rect, p, [(x - 13), (y - 10), 24, 3, "leather"], {lum: 0.5});
      $K(p.rect, p, [(x - 3), (y - 5), 5, 15, "redcap"], {lum: 0.65});
      $K(p.rect, p, [(x - 8), y, 15, 5, "redcap"], {lum: 0.65});
    } else if ((iid === "birdwhistle")) {
      p.ellipse((x - 1), y, 10, 8, "sky");
      p.circle((x - 8), (y - 8), 6, "sky");
      $K(p.poly, p, [[[(x - 13), (y - 11)], [(x - 19), (y - 8)], [(x - 13), (y - 5)]], "honey"], {lum: 0.75});
      $K(p.circle, p, [(x - 10), (y - 9), 1.3, "black"], {lum: 0.1});
      $K(p.poly, p, [[[(x + 6), (y - 2)], [(x + 13), (y - 11)], [(x + 10), (y + 3)]], "sky"], {lum: 0.45});
      $K(p.circle, p, [x, (y - 1), 2, "black"], {lum: 0.15});
    } else if ((iid === "pitons")) {
      ring(p, x, (y + 3), 11, 10, "thatch", 0.7, 2.0);
      ring(p, x, (y + 3), 7, 6, "thatch", 0.5, 1.4);
      for (const $119 of [-9, 0]) {
        dx = $119;
        $K(p.poly, p, [[[((x + dx) - 1), (y - 17)], [((x + dx) + 5), (y - 17)], [((x + dx) + 1), (y + 15)]], "tin"], {lum: 0.75, gradx: -0.4});
        ring(p, ((x + dx) + 2), (y - 19), 3, 3, "tin", 0.8, 1.0);
      }
    } else if ((iid === "wand")) {
      ring(p, x, y, 9, 10, "crystal", 0.75, 2.4);
    } else if ((iid === "compass")) {
      p.circle((x - 1), y, 13, "honey");
      $K(p.circle, p, [(x - 1), y, 10, "white"], {lum: 0.9});
      $K(p.poly, p, [[[(x + 5), (y - 8)], [(x + 1), (y + 2)], [(x - 3), (y - 1)]], "redcap"], {lum: 0.65});
      $K(p.poly, p, [[[(x - 7), (y + 8)], [(x + 1), (y + 2)], [(x - 3), (y - 1)]], "black"], {lum: 0.4});
      ring(p, (x - 1), (y - 16), 3, 3, "honey", 0.7, 1);
    } else if ((iid === "weathervane")) {
      p.line(x, (y + 14), x, (y - 20), "tin", 0.6, 2);
      p.line((x - 10), (y + 2), (x + 10), (y + 2), "tin", 0.7, 1.6);
      p.circle((x - 10), (y + 2), 2, "honey");
      p.circle((x + 10), (y + 2), 2, "honey");
      p.line((x - 12), (y - 12), (x + 12), (y - 12), "honey", 0.7, 2);
      $K(p.poly, p, [[[(x - 17), (y - 12)], [(x - 9), (y - 18)], [(x - 9), (y - 6)]], "honey"], {lum: 0.8});
      $K(p.poly, p, [[[(x + 8), (y - 12)], [(x + 14), (y - 18)], [(x + 14), (y - 6)]], "honey"], {lum: 0.6});
      $K(p.poly, p, [[[(x - 5), (y - 14)], [(x - 3), (y - 23)], [(x + 5), (y - 25)], [(x + 6), (y - 14)]], "redcap"], {lum: 0.6});
    } else if ((iid === "shieldcharm")) {
      $K(p.poly, p, [[[(x - 13), (y - 12)], [(x - 1), (y - 16)], [(x + 11), (y - 12)], [(x + 9), (y + 5)], [(x - 1), (y + 15)], [(x - 11), (y + 5)]], "honey"], {lum: 0.65});
      $K(p.poly, p, [[[(x - 10), (y - 9)], [(x - 1), (y - 12)], [(x + 8), (y - 9)], [(x + 6), (y + 4)], [(x - 1), (y + 11)], [(x - 8), (y + 4)]], "ice"], {lum: 0.65, gradx: -0.5});
      $K(p.circle, p, [(x - 1), (y - 2), 3, "white"], {lum: 0.95});
    } else if ((iid === "sparkrod")) {
      $K(p.limb, p, [(x + 5), (y + 14), (x - 4), (y - 8), 2.2, 2.2, "velvet"], {bias: 0.2});
      for (let $131 = 0, $131e = 3; $131 < $131e; $131 += 1) {
        k = $131;
        p.line(((x + 3) - (k * 3)), ((y + 4) - (k * 5)), ((x - 2) - (k * 3)), ((y + 5) - (k * 5)), "honey", 0.8, 2);
      }
      $K(p.circle, p, [(x - 6), (y - 13), 5.5, "warmglow"], {lum: 0.85});
      for (let $133 = 0, $133e = 6; $133 < $133e; $133 += 1) {
        k = $133;
        t = (((k * math.pi) / 3) + 0.3);
        p.line(((x - 6) + (7 * math.cos(t))), ((y - 13) + (7 * math.sin(t))), ((x - 6) + (10 * math.cos(t))), ((y - 13) + (10 * math.sin(t))), "warmglow", 0.95, 1.4);
      }
    } else if ((iid === "starmap")) {
      $K(p.rect, p, [(x - 13), (y - 12), 25, 22, "pad"], {lum: 0.22});
      p.limb((x - 14), (y - 13), (x + 13), (y - 13), 2.8, 2.8, "cream");
      p.limb((x - 14), (y + 11), (x + 13), (y + 11), 2.8, 2.8, "cream");
      pts = [[(x - 9), (y - 5)], [(x - 3), (y - 2)], [(x + 2), (y - 6)], [(x + 8), y], [(x + 3), (y + 5)]];
      for (const $135 of $b.zip(pts, $slice(pts, 1))) {
        const $136 = $u($135);
        a = $136[0];
        b = $136[1];
        p.line($get(a, 0), $get(a, 1), $get(b, 0), $get(b, 1), "ice", 0.5, 0.8);
      }
      for (const $137 of pts) {
        const $138 = $u($137);
        a = $138[0];
        b = $138[1];
        $K(p.circle, p, [a, b, 1.5, "butter"], {lum: 0.95});
      }
    } else if ((iid === "tuningfork")) {
      p.limb(x, (y + 14), x, y, 2, 2, "tin");
      $K(p.chain, p, [[[(x - 6), (y - 24)], [(x - 6), (y - 3)], [x, (y + 1)], [(x + 6), (y - 3)], [(x + 6), (y - 24)]], 2, 2, "tin"], {bias: 0.1});
    } else if ($T(iid)) {
      $K(p.rect, p, [(x - 9), (y - 9), 18, 18, "leather"], {lum: 0.55});
    }
    return null;
  };
  $M.held = held;
  worn_on_body = (p, coat, iid) => {
    let a, b;
    if ((iid === "toolbelt")) {
      $K(p.rect, p, [60, 68, 7, 33, "leather"], {lum: 0.5, gradx: -0.2});
      $K(p.rect, p, [59, 80, 9, 8, "honey"], {lum: 0.75});
      $K(p.rect, p, [61, 82, 5, 4, "leather"], {lum: 0.2});
      p.line(55, 88, 55, 104, "bark", 0.65, 2.4);
      $K(p.rect, p, [50, 86, 11, 5, "tin"], {lum: 0.7});
      p.line(72, 90, 72, 103, "tin", 0.75, 2.4);
      $K(p.circle, p, [72, 89, 3.4, "tin"], {lum: 0.75});
      $K(p.circle, p, [72, 87, 1.6, "black"], {lum: 0.1});
    } else if ((iid === "shadowcloak")) {
      $K(p.poly, p, [[[44, 66], [64, 66], [76, 72], [77, 108], [70, 104], [63, 111], [55, 105], [47, 110], [40, 100]], "cloak"], {lum: 0.5, gradx: -0.3});
      for (const $149 of [[52, 49], [60, 60], [69, 71]]) {
        const $150 = $u($149);
        a = $150[0];
        b = $150[1];
        p.line(a, 74, b, 103, "cloak", 0.2, 1.4);
      }
    }
    return null;
  };
  $M.worn_on_body = worn_on_body;
  worn_on_neck = (p, iid) => {
    let x, y;
    if ((iid === "shadowcloak")) {
      $K(p.chain, p, [[[39, 70], [52, 79], [68, 68]], 5.5, 6.5, "cloak"], {bias: 0.1});
      $K(p.circle, p, [45, 77, 3.2, "tin"], {lum: 0.85});
    } else if ((iid === "jesterbells")) {
      $K(p.chain, p, [[[40, 70], [52, 78], [66, 70]], 2.6, 2.6, "redcap"], {lum: 0.6});
      for (const $154 of [[42, 77], [52, 84], [62, 78]]) {
        const $155 = $u($154);
        x = $155[0];
        y = $155[1];
        p.circle(x, y, 4, "honey");
        p.line((x - 2), (y + 1.5), (x + 2), (y + 1.5), "black", 0.1, 1.2);
      }
    }
    return null;
  };
  $M.worn_on_neck = worn_on_neck;
  paint = (race, mark, look, worn, shut = false) => {
    let coat, mane, eye, do$, tool, arm, earth, unicorn, pegasus, ringed, shod, in_hoof, lifted, p, r, trinket_on_neck, img, px, stamp, w, h, x, y, col, k;
    {
      const $156 = look;
      const $157 = $u($156);
      coat = $157[0];
      mane = $157[1];
      eye = $157[2];
      do$ = $157[3];
    }
    tool = worn.get("weapon");
    arm = worn.get("armor");
    {
      const $160 = (($158) => {
      const $r = [];
      let k;
      for (const $159 of $158) {
        k = $159;
        $r.push($eq(race, k));
      }
      return $r;
    })(["Earth Pony", "Unicorn", "Pegasus"]);
      const $161 = $u($160);
      earth = $161[0];
      unicorn = $161[1];
      pegasus = $161[2];
    }
    ringed = ((tool === "wand") && unicorn);
    shod = ((tool === "horseshoes") || $T(worn.get("gloves")));
    in_hoof = (($T(tool) && !$in(tool, WORN) && !$T(ringed)) ? tool : null);
    lifted = ($T(in_hoof) ? !$T(unicorn) : in_hoof);
    p = Painter(PW, PH, 7);
    mats(p);
    cloths(p);
    if ($T(pegasus)) {
      wing(p, coat, -0.18, 5, -6);
    }
    tail(p, mane, do$);
    leg(p, 63, 92, coat, shod, earth, -0.2);
    leg(p, 83, 92, coat, shod, earth, -0.2);
    r = ($T(earth) ? 1.5 : 0);
    p.ellipse(71, 84, 28, (16 + r), coat);
    p.circle(55, 84, (16 + r), coat);
    $K(p.ellipse, p, [MX, MY, 19, (18 + (r / 2)), coat], {bias: 0.04});
    $K(leg, null, [p, 98, 92, coat, shod, earth], {r: (7.5 + (r / 2))});
    if ($T(lifted)) {
      raised(p, coat, shod, earth);
    } else {
      $K(leg, null, [p, 50, 92, coat, shod, earth], {r: (7 + (r / 2))});
    }
    p.limb(54, 80, 49, 52, 12, 11, coat);
    barding(p, coat, arm);
    if ($T(worn.get("shield"))) {
      p.ellipse(74, 70, 9, 5, "leather");
      $K(p.rect, p, [72, 71, 4, 28, "leather"], {lum: 0.45});
    }
    worn_on_body(p, coat, tool);
    collar(p, arm);
    worn_on_neck(p, tool);
    trinket_on_neck = !$in(worn.get("ring"), [null, "spectacles", "clover"]);
    if ($T(trinket_on_neck)) {
      trinket(p, $get(worn, "ring"));
    }
    mane_back(p, mane, do$);
    if ($T(pegasus)) {
      wing(p, coat);
    }
    p.ellipse(41, 43, 21, 20, coat);
    $K(p.ellipse, p, [23, 57, 13, 10.5, coat], {bias: 0.06});
    $K(p.circle, p, [44, 57, 4.5, "rose"], {lum: 0.55});
    face(p, coat, eye, shut);
    if (!($T(worn.get("helm")))) {
      forelock(p, mane, do$);
    }
    hat(p, worn.get("helm"));
    $K(p.poly, p, [[[49, 31], [54, 9], [63, 30]], coat], {lum: 0.68, gradx: -0.3});
    $K(p.poly, p, [[[53, 29], [55.5, 16], [60, 29]], "rose"], {lum: 0.5});
    if ($T(unicorn)) {
      $K(p.poly, p, [[[30, 29], [17, 1], [40, 25]], "butter"], {lum: 0.75, gradx: -0.4});
      for (let $169 = 0, $169e = 4; $169 < $169e; $169 += 1) {
        k = $169;
        p.line((21 + (k * 2.8)), (12 + (k * 5)), (26 + (k * 3.3)), (9 + (k * 5)), "butter", 0.4, 1.2);
      }
      if ($T(ringed)) {
        p.limb(21, 19, 33, 13, 3, 3, "crystal");
        $K(p.circle, p, [26, 15, 2, "white"], {lum: 0.95});
      }
    }
    if ((tool === "monocle")) {
      ring(p, 33.5, 46.5, 9, 9.5, "tin", 0.9, 1.3);
      $K(p.chain, p, [[[42, 50], [46, 60], [44, 72]], 0.8, 0.8, "tin"], {lum: 0.7});
    }
    if (!$T(trinket_on_neck)) {
      trinket(p, worn.get("ring"));
    }
    if ($T(in_hoof)) {
      held(p, in_hoof);
      if ($T(lifted)) {
        $K(p.ellipse, p, [28, 103, 4, 4.5, "hoof"], {bias: 0.1});
      }
    }
    img = $K(p.image, p, [], {outline: "#2a1e2e"});
    px = img.pixels();
    if (($T(in_hoof) && $T(unicorn))) {
      glow(px);
    }
    {
      const $174 = mark_pixels(mark);
      const $175 = $u($174);
      stamp = $175[0];
      w = $175[1];
      h = $175[2];
    }
    for (const $176 of outlined(stamp).items()) {
      const $177 = $u($176);
      const $178 = $u($177[0]);
      x = $178[0];
      y = $178[1];
      col = $177[1];
      $set(px, ((((((MY - Math.floor(h / 2)) + y) * PW) + MX) - Math.floor(w / 2)) + x), col);
    }
    return Image.from_pixels(PW, PH, px);
  };
  $M.paint = paint;
  glow = (px) => {
    let near, halo, x, y, d, dx, dy, i, q;
    near = (() => {
      const $r = [];
      let y, x;
      for (let $180 = (HY - 30), $180e = (HY + 24); $180 < $180e; $180 += 1) {
        y = $180;
        for (let $181 = 0, $181e = 37; $181 < $181e; $181 += 1) {
          x = $181;
          if (!((($get(px, ((y * PW) + x)) != null) && (y > 69)))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    halo = $d([]);
    for (const $182 of near) {
      const $183 = $u($182);
      x = $183[0];
      y = $183[1];
      for (let $184 = -2, $184e = 3; $184 < $184e; $184 += 1) {
        dx = $184;
        for (let $185 = -2, $185e = 3; $185 < $185e; $185 += 1) {
          dy = $185;
          q = [$add(x, dx), $add(y, dy)];
          if (((($186) => (0 <= $186) && ($186 < 37))($get(q, 0)) && ($get(q, 1) > 67) && ($get(px, $add($mul($get(q, 1), PW), $get(q, 0))) == null))) {
            d = Math.max($b.abs(dx), $b.abs(dy));
            $set(halo, q, $min2(d, halo.get(q, 9)));
          }
        }
      }
    }
    for (const $187 of halo.items()) {
      const $188 = $u($187);
      const $189 = $u($188[0]);
      x = $189[0];
      y = $189[1];
      d = $188[1];
      if (((d === 1) || $T($mod($add(x, y), 2)))) {
        $set(px, $add($mul(y, PW), x), rgb(((d === 1) ? "#e8c8ff" : "#b070f0")));
      }
    }
    for (const $190 of [[4, 68], [9, 44], [12, 22], [5, 31], [33, 72], [10, 8]]) {
      const $191 = $u($190);
      x = $191[0];
      y = $191[1];
      for (const $192 of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const $193 = $u($192);
        dx = $193[0];
        dy = $193[1];
        i = $add($add($mul($add(y, dy), PW), x), dx);
        if (($get(px, i) == null)) {
          $set(px, i, rgb((($eq(dx, dy) && (dy === 0)) ? "#ffffff" : "#d0a0ff")));
        }
      }
    }
    return null;
  };
  $M.glow = glow;
  _cache = $d([]);
  $M._cache = _cache;
  image = $f((c) => {
    let worn, key, img;
    worn = (($194) => {
      const $r = new $D();
      let k, v;
      for (const $195 of $194) {
        const $196 = $u($195);
        k = $196[0];
        v = $196[1];
        if (!$T(v)) continue;
        $r.set(k, v);
      }
      return $r;
    })(c.equip.items());
    key = [c.race, c.cls, look_of(c), $b.tuple($b.sorted(worn.items(), null, null)), (!$T(c.alive) || (c.status === "asleep"))];
    img = _cache.get(key);
    if ((img == null)) {
      if (($b.len(_cache) > 60)) {
        $n.clear(_cache);
      }
      {
        const $197 = paint(c.race, c.cls, look_of(c), worn, $get(key, -1));
        img = $197;
        $set(_cache, key, $197);
      }
    }
    return img;
  }, ["c"]);
  $M.image = image;
  SCENE = ["#78b0e0", "#f4d8c8", "#88a878", "#5c8c48"];
  $M.SCENE = SCENE;
  backdrop = (s, x, y, w, h, scene) => {
    let top, low, hill, grass, horizon, j, i, t;
    {
      const $198 = scene;
      const $199 = $u($198);
      top = $199[0];
      low = $199[1];
      hill = $199[2];
      grass = $199[3];
    }
    horizon = Math.floor($mul(h, 2) / 3);
    for (let $200 = 0, $200e = h; $200 < $200e; $200 += 1) {
      j = $200;
      s.rect(x, (y + j), w, 1, mix(top, low, Math.min(1, (j / horizon))));
    }
    for (let $201 = 0, $201e = w; $201 < $201e; $201 += 1) {
      i = $201;
      t = ((horizon + (5 * math.sin((i / 17.0)))) + (3 * math.sin(((i / 7.0) + 1))));
      s.rect((x + i), (y + Math.trunc(t)), 1, (h - Math.trunc(t)), rgb(hill));
    }
    s.rect(x, ($add(y, h) - 22), w, 22, rgb(grass));
    for (let $202 = 0, $202e = w; $202 < $202e; $202 += 5) {
      i = $202;
      s.rect((x + i), (($add(y, h) - 24) + $modn((i * 7), 4)), 2, 3, rgb(grass));
      s.rect(((x + i) + 1), (($add(y, h) - 16) + $modn((i * 11), 13)), 2, 1, mix(grass, hill, 0.6));
    }
    return null;
  };
  $M.backdrop = backdrop;
  figure = (g, s, c, x, y, w, h) => {
    let scene, ph, img, j, half, px, mw, mh, k, ox, oy, mx, my, col, tx, lines, ty, line;
    scene = $getattr(g.d, "DOLL_SCENE", SCENE);
    ph = (h - PLAQUE);
    s.set_clip(x, y, w, h);
    backdrop(s, x, y, w, ph, scene);
    img = image(c);
    { let $203n = 0; for (const $203 of [50, 54, 52]) {
      j = $203n++;
      half = $203;
      s.rect((((x + Math.floor(w / 2)) + 8) - half), (((y + ph) - 11) + (j * 2)), $mul(2, half), 2, mix($get(scene, 3), "#000000", 0.35));
    } }
    s.blit(img, (x + Math.floor((w - PW) / 2)), ((y + ph) - PH));
    s.rect(x, (y + ph), w, PLAQUE, mix(c_light($get(look_of(c), 0)), "#ffffff", 0.25));
    s.rect(x, (y + ph), w, 1, rgb("#8a7a5a"));
    {
      const $204 = mark_pixels(c.cls);
      const $205 = $u($204);
      px = $205[0];
      mw = $205[1];
      mh = $205[2];
    }
    k = 3;
    ox = ((x + 28) - Math.floor($mul(mw, k) / 2));
    oy = ((y + ph) + Math.floor((PLAQUE - $mul(mh, k)) / 2));
    for (const $206 of outlined(px).items()) {
      const $207 = $u($206);
      const $208 = $u($207[0]);
      mx = $208[0];
      my = $208[1];
      col = $207[1];
      s.rect((ox + $mul(mx, k)), (oy + $mul(my, k)), k, k, col);
    }
    tx = (x + 56);
    lines = $n.split(c.cls);
    ty = (((y + ph) + Math.floor((PLAQUE - $mul(font.LINE, $b.len(lines))) / 2)) + 1);
    for (const $209 of lines) {
      line = $209;
      s.text(tx, ty, line, OUTLINE);
      ty = (ty + font.LINE);
    }
    s.set_clip();
    s.frame((x - 1), (y - 1), (w + 2), (h + 2), rgb("#8a7a5a"));
    return null;
  };
  $M.figure = figure;
  c_light = (coat) => {
    let RAMPS;
    RAMPS = $req("songbell_art").RAMPS;
    return $get($get(RAMPS, coat), 4);
  };
  $M.c_light = c_light;
}
