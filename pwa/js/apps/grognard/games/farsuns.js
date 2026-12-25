// Written by tools/port_grognard.py from the Python game farsuns: change that instead.
import { $D, $S, $T, $add, $attr, $b, $bits, $class, $d, $dict, $eq, $fmt, $fmt1, $ge, $get, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $mul, $n, $or, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, random, sys, grognard, hexgrid, font, hid, parse, distance, rgb, mix, panel, fit, ch, Canvas, hsh, TILE, picture, StockAI, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, PLAYERS, TURNS, TURN_NAME, STACK, ZOC, FOG, BRIEFING, HIDDEN_SCORE, STEP_VP, RESOURCE, TREASURY, GROWTH, CRT, COLS, ROWS, HOME_SPOTS, HOME_APART, STAR_NAMES, STAR_KINDS, _sky, MAP, LABELS, STARS, LEGEND, star_glyph, SPACE, STAR_LOOK, TERRAIN, _name, _col, _size, _long, p_void, p_nebula, WORLDS, HOME, CHANCES, NATIVE_CHANCE, RACES, planets, world, most, ore, world_name, worth, colony_at, natives_at, explored, explore, SETUP, found, UNIT_TYPES, _race, _d, _steps, _where, _pic, BUILDS, SHIPYARD, BUILD_SITES, blockaded, CAN_BUILD, ON_BUILD, upkeep, INCOME, ACTIONS, ACT, ON_MOVE, ON_TURN, ON_ELIMINATE, empire, SCORE, VICTORY, Strategist, AI_CLASS, MUSTER, DRAW_MAP, Empire, System, _symbol, UNITS, PANELS, CHROME, STYLE, ZOOM, REACH, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  random = $req("random");
  $M.random = random;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  font = $req("font");
  $M.hexgrid = hexgrid;
  $M.font = font;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  distance = $req("hexgrid").distance;
  $M.hid = hid;
  $M.parse = parse;
  $M.distance = distance;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.rgb = rgb;
  $M.mix = mix;
  panel = $req("widgets").panel;
  fit = $req("widgets").fit;
  ch = $req("widgets").ch;
  $M.panel = panel;
  $M.fit = fit;
  $M.ch = ch;
  Canvas = $req("terrain").Canvas;
  hsh = $req("terrain").hsh;
  TILE = $req("terrain").TILE;
  $M.Canvas = Canvas;
  $M.hsh = hsh;
  $M.TILE = TILE;
  picture = $req("counters").picture;
  $M.picture = picture;
  StockAI = $req("ai").AI;
  $M.StockAI = StockAI;
  ID = "farsuns";
  $M.ID = ID;
  TITLE = "Far Suns";
  $M.TITLE = TITLE;
  SUBTITLE = "Exploration and conquest among the stars";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Two empires have learned to cross the dark between the stars. Each holds one world, its home, somewhere in a cluster of forty suns. Neither knows where the other lies.", "Every world you hold works for you: its people and its ore pay for ships. Scouts go out to look at the stars, and bring back word of the worlds that circle them: gardens and oceans, jungles and deserts, ice and bare rock. Colony ships carry settlers to the best of them, and a colony grows, and pays in its turn.", "Some worlds are already taken. Their peoples (mammals, birds, reptiles, sea-dwellers, insect hives, even machines) won't be settled among until your warships have pacified them.", "Sooner or later your scouts will find the enemy, and the enemy will find you. The war ends when one homeworld falls."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "cc", "name", "Concord", "adj", "Concord", "colour", "#3a74c8", "ink", "#f4f6ff", "posture", "attack", "singular", true, "about", "Explore, settle the best worlds you find, and build a fleet strong enough to find and take the Kesh homeworld before they take yours."]), $d(["id", "kd", "name", "Kesh", "adj", "Kesh", "colour", "#c0502a", "ink", "#fff4e8", "posture", "attack", "singular", false, "about", "Explore, settle the best worlds you find, and build a fleet strong enough to find and take the Concord homeworld before they take yours."]), $d(["id", "nat", "name", "Natives", "adj", "Native", "colour", "#6e8a3a", "ink", "#f4f0d8"])];
  $M.SIDES = SIDES;
  ORDER = ["cc", "kd"];
  $M.ORDER = ORDER;
  PLAYERS = ORDER;
  $M.PLAYERS = PLAYERS;
  TURNS = 40;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    return [$fmt1("Turn %d", t), ""];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 10;
  $M.STACK = STACK;
  ZOC = false;
  $M.ZOC = ZOC;
  FOG = true;
  $M.FOG = FOG;
  BRIEFING = false;
  $M.BRIEFING = BRIEFING;
  HIDDEN_SCORE = true;
  $M.HIDDEN_SCORE = HIDDEN_SCORE;
  STEP_VP = 0;
  $M.STEP_VP = STEP_VP;
  RESOURCE = "Industry";
  $M.RESOURCE = RESOURCE;
  TREASURY = $d(["cc", 10, "kd", 10]);
  $M.TREASURY = TREASURY;
  GROWTH = 3;
  $M.GROWTH = GROWTH;
  CRT = $d(["columns", ["1:2", "1:1", "3:2", "2:1", "3:1", "4:1", "5:1", "6:1"], "rows", [["A1", "A1", "A1", "EX", "EX", "D1", "D2", "D2"], ["A1", "A1", "EX", "D1", "D1", "D2", "D2", "D3"], ["A1", "EX", "D1", "D1", "D2", "D2", "D3", "D3"], ["-", "D1", "D1", "D2", "D2", "D3", "D3", "D4"], ["-", "D1", "D2", "D2", "D3", "D3", "D4", "D4"], ["D1", "D2", "D2", "D3", "D3", "D4", "D4", "DE"]]]);
  $M.CRT = CRT;
  { const $1 = 34, $2 = 26;
    COLS = $1;
    ROWS = $2;
  }
  $M.COLS = COLS;
  $M.ROWS = ROWS;
  HOME_SPOTS = [[3, 3], [30, 3], [3, 22], [30, 22], [16, 2], [17, 23], [2, 12], [31, 13]];
  $M.HOME_SPOTS = HOME_SPOTS;
  HOME_APART = 19;
  $M.HOME_APART = HOME_APART;
  STAR_NAMES = ["Achernar", "Aldebaran", "Algol", "Alcor", "Altair", "Antares", "Arcturus", "Bellatrix", "Betelgeuse", "Canopus", "Capella", "Castor", "Deneb", "Diphda", "Elnath", "Enif", "Fomalhaut", "Gienah", "Hadar", "Hamal", "Izar", "Kochab", "Markab", "Menkar", "Merak", "Mira", "Mirach", "Mizar", "Nunki", "Phecda", "Polaris", "Pollux", "Procyon", "Regulus", "Rigel", "Sabik", "Scheat", "Shaula", "Sirius", "Spica", "Thuban", "Vega", "Wezen", "Zosma"];
  $M.STAR_NAMES = STAR_NAMES;
  STAR_KINDS = [["Y", "yellow", 30], ["O", "orange", 25], ["R", "red", 25], ["W", "white", 12], ["B", "blue", 8]];
  $M.STAR_KINDS = STAR_KINDS;
  _sky = () => {
    let rng, stars, tries, nebula, _, rows, r, names, labels, h, row, c, k, letter, share;
    rng = random.Random(1977);
    stars = (($3) => {
      const $r = new $D();
      let h;
      for (const $4 of $3) {
        h = $4;
        $r.set(h, "Y");
      }
      return $r;
    })(HOME_SPOTS);
    tries = 0;
    while ((($b.len(stars) < 40) && (tries < 20000))) {
      tries = (tries + 1);
      h = [rng.randrange(1, (COLS - 1)), rng.randrange(1, (ROWS - 1))];
      if ((($5) => {
        let s;
        for (const $6 of $5) {
          s = $6;
          if (!((distance(h, s) >= 3))) return false;
        }
        return true;
      })(stars)) {
        k = rng.randrange(100);
        for (const $7 of STAR_KINDS) {
          const $8 = $u($7);
          letter = $8[0];
          _ = $8[1];
          share = $8[2];
          if ($lt(k, share)) {
            break;
          }
          k = $sub(k, share);
        }
        $set(stars, h, letter);
      }
    }
    nebula = new $S();
    for (let $9 = 0, $9e = 5; $9 < $9e; $9 += 1) {
      _ = $9;
      while (true) {
        c = [rng.randrange(4, (COLS - 4)), rng.randrange(4, (ROWS - 4))];
        if ((($10) => {
          let s;
          for (const $11 of $10) {
            s = $11;
            if (!((distance(c, s) >= 5))) return false;
          }
          return true;
        })(HOME_SPOTS)) {
          break;
        }
      }
      for (const $12 of hexgrid.within(c, 2)) {
        h = $12;
        if ((((distance(h, c) <= 1) || (rng.random() < 0.45)) && (($13) => (0 <= $13) && ($13 < COLS))($get(h, 0)) && (($14) => (0 <= $14) && ($14 < ROWS))($get(h, 1)) && !$in(h, stars))) {
          nebula.add(h);
        }
      }
    }
    rows = [];
    for (let $15 = 0, $15e = ROWS; $15 < $15e; $15 += 1) {
      r = $15;
      row = "";
      for (let $16 = 0, $16e = COLS; $16 < $16e; $16 += 1) {
        c = $16;
        row = $iadd(row, $or(stars.get([c, r]), () => ($in([c, r], nebula) ? "n" : ".")));
      }
      $n.append(rows, row);
    }
    names = $b.list(STAR_NAMES);
    rng.shuffle(names);
    labels = (($17) => {
      const $r = new $D();
      let i, h;
      for (const $18 of $17) {
        const $19 = $u($18);
        i = $19[0];
        h = $19[1];
        $r.set(hid(h), $get(names, i));
      }
      return $r;
    })($b.enumerate($b.sorted(stars, null, null)));
    return [rows, labels];
  };
  $M._sky = _sky;
  {
    const $20 = _sky();
    const $21 = $u($20);
    MAP = $21[0];
    LABELS = $21[1];
  }
  $M.MAP = MAP;
  $M.LABELS = LABELS;
  STARS = $b.sorted((($22) => {
    const $r = [];
    let h;
    for (const $23 of $22) {
      h = $23;
      $r.push(parse(h));
    }
    return $r;
  })(LABELS), null, null);
  $M.STARS = STARS;
  LEGEND = $d([".", "space", "n", "nebula"]);
  $M.LEGEND = LEGEND;
  LEGEND.update((($24) => {
    const $r = new $D();
    let letter, name, _;
    for (const $25 of $24) {
      const $26 = $u($25);
      letter = $26[0];
      name = $26[1];
      _ = $26[2];
      $r.set(letter, name);
    }
    return $r;
  })(STAR_KINDS));
  star_glyph = (colour, size) => {
    let draw;
    draw = (s, cx, cy, sc, h) => {
      let R, rf, f, col, r, ir, yy, sp, n, w;
      R = $max2(1.5, $mul(size, sc));
      for (const $27 of [[2.3, 0.86], [1.7, 0.66], [1.25, 0.35], [1.0, 0.0], [0.5, -0.7]]) {
        const $28 = $u($27);
        rf = $28[0];
        f = $28[1];
        col = ((f < 0) ? mix(colour, "#ffffff", -f) : mix(colour, SPACE, f));
        r = $mul(R, rf);
        ir = Math.trunc((r + 0.5));
        for (let $29 = -ir, $29e = (ir + 1); $29 < $29e; $29 += 1) {
          yy = $29;
          w = (($mul(r, r) >= (yy * yy)) ? Math.trunc((Math.pow(($mul(r, r) - (yy * yy)), 0.5) + 0.5)) : -1);
          if ((w >= 0)) {
            s.rect(Math.trunc((cx - w)), Math.trunc((cy + yy)), ((2 * w) + 1), 1, col);
          }
        }
      }
      if ((size >= 4)) {
        sp = mix(colour, SPACE, 0.4);
        n = $b.int($mul(R, 2.8));
        s.rect(Math.trunc((cx - n)), $b.int(cy), ((2 * n) + 1), 1, sp);
        s.rect($b.int(cx), Math.trunc((cy - n)), 1, ((2 * n) + 1), sp);
      }
      return null;
    };
    return draw;
  };
  $M.star_glyph = star_glyph;
  SPACE = "#0a0e1c";
  $M.SPACE = SPACE;
  STAR_LOOK = $d(["yellow", ["#ffd860", 3.5, "Yellow sun"], "orange", ["#ff9a40", 3.2, "Orange sun"], "red", ["#e8483a", 2.6, "Red dwarf"], "white", ["#eef0ff", 3.8, "White sun"], "blue", ["#8ab0ff", 4.2, "Blue giant"]]);
  $M.STAR_LOOK = STAR_LOOK;
  TERRAIN = $d(["space", $d(["name", "Deep space", "colour", SPACE, "ink", "#c8d0f0", "pattern", "void", "edge", SPACE, "z", 0, "shift", 0, "move", $d(["space", 1]), "open", true, "los", true]), "nebula", $d(["name", "Nebula", "colour", "#24163a", "ink", "#6a3a7a", "pattern", "nebula", "edge", "#2e1e48", "z", 2, "shift", -1, "move", $d(["space", 2]), "open", false, "los", false])]);
  $M.TERRAIN = TERRAIN;
  for (const $30 of STAR_LOOK.items()) {
    const $31 = $u($30);
    _name = $31[0];
    const $32 = $u($31[1]);
    _col = $32[0];
    _size = $32[1];
    _long = $32[2];
    $set(TERRAIN, _name, $d(["name", _long, "colour", SPACE, "ink", "#c8d0f0", "pattern", "void", "edge", SPACE, "z", 0, "shift", 0, "move", $d(["space", 1]), "open", true, "los", true, "glyph", star_glyph(_col, _size), "star", true]));
  }
  p_void = grognard.pattern("void")((t, s) => {
    let c;
    c = Canvas($get(t, "colour"));
    c.speckle(mix($get(t, "colour"), $get(t, "ink"), 0.3), 0.007, 41);
    c.speckle(mix($get(t, "colour"), $get(t, "ink"), 0.75), 0.0015, 43);
    return c;
  });
  $M.p_void = p_void;
  p_nebula = grognard.pattern("nebula")((t, s) => {
    let c, n, cell, y, x, gx, gy, i, j, fx, fy, v, k;
    c = Canvas($get(t, "colour"));
    n = 4;
    cell = Math.floor(TILE / n);
    for (let $33 = 0, $33e = TILE; $33 < $33e; $33 += 1) {
      y = $33;
      for (let $34 = 0, $34e = TILE; $34 < $34e; $34 += 1) {
        x = $34;
        { const $35 = (x / cell), $36 = (y / cell);
          gx = $35;
          gy = $36;
        }
        { const $37 = Math.trunc(gx), $38 = Math.trunc(gy);
          i = $37;
          j = $38;
        }
        { const $39 = (gx - i), $40 = (gy - j);
          fx = $39;
          fy = $40;
        }
        { const $41 = ((fx * fx) * (3 - (2 * fx))), $42 = ((fy * fy) * (3 - (2 * fy)));
          fx = $41;
          fy = $42;
        }
        v = (a, b) => {
          return hsh($mod(a, n), $mod(b, n), 5);
        };
        k = $add($mul($add($mul(v(i, j), (1 - fx)), $mul(v((i + 1), j), fx)), (1 - fy)), $mul($add($mul(v(i, (j + 1)), (1 - fx)), $mul(v((i + 1), (j + 1)), fx)), fy));
        k = (k + ((hsh(x, y, 9) - 0.5) * 0.12));
        c.set(x, y, mix($get(t, "colour"), $get(t, "ink"), $max2(0.0, $min2(1.0, k))));
      }
    }
    c.speckle(mix($get(t, "colour"), "#ffffff", 0.5), 0.002, 47);
    return c;
  });
  $M.p_nebula = p_nebula;
  WORLDS = $d(["terran", ["Garden world", 8, 1, "#4ab04a"], "ocean", ["Ocean world", 6, 0, "#3a7ae0"], "jungle", ["Jungle world", 5, 1, "#2a7a3a"], "desert", ["Desert world", 4, 2, "#d0a860"], "ice", ["Ice world", 3, 2, "#d8e8f0"], "rock", ["Barren rock", 2, 3, "#8a8478"]]);
  $M.WORLDS = WORLDS;
  HOME = ["Homeworld", 10, 2];
  $M.HOME = HOME;
  CHANCES = $d(["yellow", $d(["terran", 30, "ocean", 20, "jungle", 15, "desert", 12, "ice", 5, "rock", 6]), "orange", $d(["terran", 14, "ocean", 14, "jungle", 20, "desert", 20, "ice", 10, "rock", 10]), "red", $d(["desert", 14, "ice", 25, "rock", 30]), "white", $d(["terran", 10, "ocean", 10, "desert", 18, "ice", 20, "rock", 20]), "blue", $d(["ice", 20, "rock", 40])]);
  $M.CHANCES = CHANCES;
  NATIVE_CHANCE = $d(["terran", 55, "ocean", 45, "jungle", 55, "desert", 30, "ice", 15, "rock", 10]);
  $M.NATIVE_CHANCE = NATIVE_CHANCE;
  RACES = $d(["mammalian", ["Mammalian", 4, 2, "terran jungle desert", "n_mammal"], "avian", ["Avian", 3, 2, "terran jungle desert ice", "n_avian"], "reptilian", ["Reptilian", 5, 2, "jungle desert terran", "n_reptile"], "aquatic", ["Aquatic", 4, 2, "ocean", "n_aquatic"], "insectoid", ["Insectoid hive", 6, 3, "terran jungle desert", "n_insect"], "robotic", ["Robotic", 8, 3, "ice rock desert terran", "n_robot"]]);
  $M.RACES = RACES;
  planets = (e) => {
    return $get(e.flags, "planets");
  };
  $M.planets = planets;
  world = (e, h) => {
    let p;
    p = planets(e).get(hid(h));
    return (($T(p) && $T(p.get("kind"))) ? p : null);
  };
  $M.world = world;
  most = (p) => {
    return ($T(p.get("home")) ? $get(HOME, 1) : $get($get(WORLDS, $get(p, "kind")), 1));
  };
  $M.most = most;
  ore = (p) => {
    return ($T(p.get("home")) ? $get(HOME, 2) : $get($get(WORLDS, $get(p, "kind")), 2));
  };
  $M.ore = ore;
  world_name = (p) => {
    return ($T(p.get("home")) ? $get(HOME, 0) : $get($get(WORLDS, $get(p, "kind")), 0));
  };
  $M.world_name = world_name;
  worth = (p) => {
    return $add(most(p), $mul(1.5, ore(p)));
  };
  $M.worth = worth;
  colony_at = (e, h) => {
    let u;
    for (const $43 of e.at(h)) {
      u = $43;
      if ((u.kind === "colony")) {
        return u;
      }
    }
    return null;
  };
  $M.colony_at = colony_at;
  natives_at = (e, h) => {
    let u;
    for (const $44 of e.at(h)) {
      u = $44;
      if ((u.side === "nat")) {
        return u;
      }
    }
    return null;
  };
  $M.natives_at = natives_at;
  explored = (e, side) => {
    return $get(e.flags, "explored").setdefault(side, $d([]));
  };
  $M.explored = explored;
  explore = (e, side, hexes, r) => {
    let ex, h, s;
    ex = explored(e, side);
    for (const $45 of hexes) {
      h = $45;
      for (const $46 of STARS) {
        s = $46;
        if (($le(distance(h, s), r) && !$in(hid(s), ex))) {
          $set(ex, hid(s), e.turn);
        }
      }
    }
    return null;
  };
  $M.explore = explore;
  SETUP = (e) => {
    let rng, pairs, homes, ps, h, side, home, colour, k, kind, name, share, p, near, s, races, d, steps, _, pic, u;
    rng = e.rng;
    pairs = (($47) => {
      const $r = [];
      let a, b;
      for (const $48 of $47) {
        a = $48;
        for (const $49 of HOME_SPOTS) {
          b = $49;
          if (!((!$eq(a, b) && (distance(a, b) >= HOME_APART)))) continue;
          $r.push([a, b]);
        }
      }
      return $r;
    })(HOME_SPOTS);
    homes = $dict($b.zip(ORDER, rng.choice(pairs)));
    $set(e.flags, "home", (($50) => {
      const $r = new $D();
      let s, h;
      for (const $51 of $50) {
        const $52 = $u($51);
        s = $52[0];
        h = $52[1];
        $r.set(s, hid(h));
      }
      return $r;
    })(homes.items()));
    $set(e.flags, "explored", (($53) => {
      const $r = new $D();
      let s;
      for (const $54 of $53) {
        s = $54;
        $r.set(s, $d([]));
      }
      return $r;
    })(ORDER));
    $set(e.flags, "built", $d([]));
    {
      const $55 = $d([]);
      ps = $55;
      $set(e.flags, "planets", $55);
    }
    for (const $56 of STARS) {
      h = $56;
      colour = e.board.terrain_name(h);
      if ($in(h, homes.values())) {
        $set(ps, hid(h), $d(["kind", "terran", "home", true]));
        continue;
      }
      k = rng.randrange(100);
      kind = null;
      for (const $57 of $get(CHANCES, colour).items()) {
        const $58 = $u($57);
        name = $58[0];
        share = $58[1];
        if ($lt(k, share)) {
          kind = name;
          break;
        }
        k = $sub(k, share);
      }
      p = $d(["kind", kind]);
      if (($T(kind) && $lt(rng.randrange(100), $get(NATIVE_CHANCE, kind)))) {
        races = (($59) => {
          const $r = [];
          let r, spec;
          for (const $60 of $59) {
            const $61 = $u($60);
            r = $61[0];
            spec = $61[1];
            if (!($in(kind, $get(spec, 3)))) continue;
            $r.push(r);
          }
          return $r;
        })(RACES.items());
        $set(p, "natives", rng.choice(races));
      }
      $set(ps, hid(h), p);
    }
    for (const $62 of homes.items()) {
      const $63 = $u($62);
      side = $63[0];
      home = $63[1];
      near = $b.sorted((($64) => {
        const $r = [];
        let s;
        for (const $65 of $64) {
          s = $65;
          if (!(!$in(s, homes.values()))) continue;
          $r.push(s);
        }
        return $r;
      })(STARS), ((s) => [distance(s, home), s]), null);
      for (const $66 of $slice(near, null, 2)) {
        s = $66;
        p = $get(ps, hid(s));
        if ((!($T(p.get("kind"))) || $T(p.get("natives")))) {
          $n.clear(p);
          $set(p, "kind", rng.choice(["ocean", "jungle", "desert"]));
        }
      }
      p = $get(ps, hid($get(near, 2)));
      if ((!($T(p.get("kind"))) || !($T(p.get("natives"))))) {
        $n.clear(p);
        $set(p, "kind", "terran");
        $set(p, "natives", rng.choice(["mammalian", "avian", "reptilian"]));
      }
    }
    for (const $67 of STARS) {
      h = $67;
      p = $get(ps, hid(h));
      if ($T(p.get("natives"))) {
        {
          const $68 = $get(RACES, $get(p, "natives"));
          const $69 = $u($68);
          name = $69[0];
          d = $69[1];
          steps = $69[2];
          _ = $69[3];
          pic = $69[4];
        }
        e.spawn($d(["id", ("nat-" + hid(h)), "side", "nat", "type", ("n_" + $get(p, "natives")), "name", e.place(h), "long", $fmt("%s natives of %s", [name, e.place(h)]), "a", 0, "d", d, "m", 0, "steps", steps, "hex", hid(h)]));
      }
    }
    for (const $70 of homes.items()) {
      const $71 = $u($70);
      side = $71[0];
      h = $71[1];
      found(e, side, h, 8);
      for (const $72 of ["scout", "scout", "colony_ship", "escort"]) {
        kind = $72;
        u = e.spawn($dict($get($get(BUILDS, kind), "unit"), $d(["side", side, "type", kind, "hex", hid(h), "id", $fmt("%s-%s%d", [side, kind, (e.serial + 1)])])));
        e.serial = (e.serial + 1);
        ON_BUILD(e, u);
      }
      explore(e, side, [h], 1);
    }
    return null;
  };
  $M.SETUP = SETUP;
  found = (e, side, h, pop) => {
    let p, home, u;
    p = world(e, h);
    home = p.get("home");
    e.serial = (e.serial + 1);
    u = e.spawn($d(["id", $fmt1("col%d", e.serial), "side", side, "type", "colony", "name", e.place(h), "long", ($T(home) ? $fmt("%s, the %s homeworld", [e.place(h), e.side_name(side)]) : $fmt("%s colony (%s)", [e.place(h), $n.lower(world_name(p))])), "a", 0, "d", ($T(home) ? 12 : most(p)), "m", 0, "steps", most(p), "hex", hid(h), "home", $T(home)]));
    u.steps = $min2(pop, most(p));
    return u;
  };
  $M.found = found;
  UNIT_TYPES = $d(["scout", $d(["name", "Scout", "symbol", "scout", "move", "space", "zoc", false, "spot", 3, "explore", 2]), "colony_ship", $d(["name", "Colony ship", "symbol", "colonyship", "move", "space", "zoc", false]), "escort", $d(["name", "Escort", "symbol", "escort", "move", "space"]), "cruiser", $d(["name", "Cruiser", "symbol", "cruiser", "move", "space"]), "dreadnought", $d(["name", "Dreadnought", "symbol", "dread", "move", "space"]), "starbase", $d(["name", "Starbase", "symbol", "starbase", "move", "space"]), "colony", $d(["name", "Colony", "symbol", "colony", "move", "space", "zoc", false, "under", true, "stack", 0, "fate", "falls", "values", ((u) => $fmt("%d-%d", [u.steps, u.max_steps]))])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  for (const $73 of RACES.items()) {
    const $74 = $u($73);
    _race = $74[0];
    const $75 = $u($74[1]);
    _name = $75[0];
    _d = $75[1];
    _steps = $75[2];
    _where = $75[3];
    _pic = $75[4];
    $set(UNIT_TYPES, ("n_" + _race), $d(["name", $fmt1("%s natives", _name), "symbol", _pic, "move", "space", "zoc", false, "fate", "are pacified"]));
  }
  BUILDS = $d(["scout", $d(["name", "Scout", "cost", 4, "about", "Fast and far-sighted: explores the stars.", "unit", $d(["name", "SC", "a", 0, "d", 1, "m", 6, "steps", 1])]), "colony_ship", $d(["name", "Colony ship", "cost", 8, "about", "Settlers for a new colony, or to swell one.", "unit", $d(["name", "CS", "a", 0, "d", 1, "m", 3, "steps", 1])]), "escort", $d(["name", "Escort", "cost", 6, "upkeep", 1, "about", "A light warship. Upkeep 1.", "unit", $d(["name", "ES", "a", 2, "d", 2, "m", 5, "steps", 1])]), "cruiser", $d(["name", "Cruiser", "cost", 12, "upkeep", 2, "about", "The line of battle. Upkeep 2.", "unit", $d(["name", "CR", "a", 4, "d", 4, "m", 4, "steps", 2])]), "dreadnought", $d(["name", "Dreadnought", "cost", 24, "upkeep", 4, "about", "Slow and mighty; needs a world of 6 billion. Upkeep 4.", "unit", $d(["name", "DN", "a", 8, "d", 8, "m", 3, "steps", 3])]), "starbase", $d(["name", "Starbase", "cost", 10, "upkeep", 1, "about", "Guards a world, never moves; two a world. Upkeep 1.", "unit", $d(["name", "SB", "a", 3, "d", 6, "m", 0, "steps", 2])])]);
  $M.BUILDS = BUILDS;
  SHIPYARD = 3;
  $M.SHIPYARD = SHIPYARD;
  BUILD_SITES = (e, side) => {
    return $b.sorted((($76) => {
      const $r = [];
      let u;
      for (const $77 of $76) {
        u = $77;
        if (!(((u.kind === "colony") && (u.steps >= SHIPYARD)))) continue;
        $r.push(u.hex);
      }
      return $r;
    })(e.alive(side)), null, null);
  };
  $M.BUILD_SITES = BUILD_SITES;
  blockaded = (e, c) => {
    let n, u;
    for (const $78 of hexgrid.neighbours(c.hex)) {
      n = $78;
      for (const $79 of e.at(n)) {
        u = $79;
        if ((!$eq(u.side, c.side) && $in(u.side, ORDER) && ($attr(u, "attack") > 0) && (u.max_mp > 0))) {
          return true;
        }
      }
    }
    return false;
  };
  $M.blockaded = blockaded;
  CAN_BUILD = (e, side, kind, h) => {
    let c;
    c = colony_at(e, h);
    if (((c != null) && $T(blockaded(e, c)))) {
      return "blockaded";
    }
    if (((kind === "dreadnought") && ((c == null) || (c.steps < 6)))) {
      return "needs a world of 6 billion";
    }
    if (((kind === "starbase") && ($b.sum((($80) => {
      const $r = [];
      let u;
      for (const $81 of $80) {
        u = $81;
        if (!((u.kind === "starbase"))) continue;
        $r.push(1);
      }
      return $r;
    })(e.at(h, side))) >= 2))) {
      return "two starbases here already";
    }
    return null;
  };
  $M.CAN_BUILD = CAN_BUILD;
  ON_BUILD = (e, u) => {
    let built, key, n;
    built = e.flags.setdefault("built", $d([]));
    key = $fmt("%s:%s", [u.side, u.kind]);
    {
      const $82 = (built.get(key, 0) + 1);
      $set(built, key, $82);
      n = $82;
    }
    {
      const $83 = $fmt("%s%d", [$get($get($get(BUILDS, u.kind), "unit"), "name"), n]);
      u.name = $83;
      $set(u.spec, "name", $83);
    }
    {
      const $84 = $fmt("%s %s %d", [e.side_name(u.side, "adj"), $n.lower($get($get(BUILDS, u.kind), "name")), n]);
      u.long = $84;
      $set(u.spec, "long", $84);
    }
    {
      const $85 = $fmt1("%s fleet", e.side_name(u.side, "adj"));
      u.formation = $85;
      $set(u.spec, "formation", $85);
    }
    explore(e, u.side, [u.hex], u.type.get("explore", 1));
    return null;
  };
  $M.ON_BUILD = ON_BUILD;
  upkeep = (e, side) => {
    return $b.sum((($86) => {
      const $r = [];
      let u;
      for (const $87 of $86) {
        u = $87;
        if (!$in(u.kind, BUILDS)) continue;
        $r.push($get(BUILDS, u.kind).get("upkeep", 0));
      }
      return $r;
    })(e.alive(side)));
  };
  $M.upkeep = upkeep;
  INCOME = (e, side) => {
    let n, u;
    n = -(upkeep(e, side));
    for (const $88 of e.alive(side)) {
      u = $88;
      if (((u.kind === "colony") && !($T(blockaded(e, u))))) {
        n = (n + $add(u.steps, ore(world(e, u.hex))));
      }
    }
    return Math.max(n, -$get(e.treasury, side));
  };
  $M.INCOME = INCOME;
  ACTIONS = (e, u) => {
    let p, c;
    if ((u.kind !== "colony_ship")) {
      return [];
    }
    if (!$T(e.moving)) {
      return [];
    }
    if (!$in(u.hex, STARS)) {
      return [["Colonize", "colonize", "only at a star"]];
    }
    p = world(e, u.hex);
    if ((p == null)) {
      return [["Colonize", "colonize", "no world here fit to live on"]];
    }
    c = colony_at(e, u.hex);
    if ((c != null)) {
      return [["Settle", "settle", ($lt(c.steps, c.max_steps) ? null : "the colony is full")]];
    }
    return [["Colonize", "colonize", null]];
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let h, p, c;
    h = u.hex;
    p = world(e, h);
    if ((key === "colonize")) {
      c = found(e, u.side, h, ($T(p.get("pacified")) ? 2 : 1));
      e.say($fmt("%s %s a colony at %s.", [e.side_name(u.side), e.verb(u.side, "found"), e.place(h)]), u.side);
    } else {
      c = colony_at(e, h);
      c.steps = (c.steps + 1);
      e.say($fmt1("Settlers swell the colony at %s.", e.place(h)), u.side);
    }
    $n.remove(e, u);
    $n.append(e.events, ["capture", h, c.side]);
    return null;
  };
  $M.ACT = ACT;
  ON_MOVE = (e, u, path) => {
    explore(e, u.side, path, u.type.get("explore", 1));
    return null;
  };
  $M.ON_MOVE = ON_MOVE;
  ON_TURN = (e, side) => {
    let u;
    if (($mod(e.turn, GROWTH) === 0)) {
      for (const $89 of e.alive(side)) {
        u = $89;
        if (((u.kind === "colony") && $lt(u.steps, u.max_steps) && !($T(blockaded(e, u))))) {
          u.steps = (u.steps + 1);
        }
      }
      e.changed();
    }
    for (const $90 of e.alive(side)) {
      u = $90;
      explore(e, side, [u.hex], u.type.get("explore", 1));
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    let win;
    if ((u.side === "nat")) {
      $set($get(planets(e), hid(where)), "pacified", true);
      return null;
    }
    if (((u.kind === "colony") && $T(u.spec.get("home")) && !$T(e.over))) {
      win = $get((($91) => {
        const $r = [];
        let s;
        for (const $92 of $91) {
          s = $92;
          if (!(!$eq(s, u.side))) continue;
          $r.push(s);
        }
        return $r;
      })(ORDER), 0);
      e.finish(win, $fmt("The %s %s %s, the %s homeworld. %s", [e.side_name(win, "adj"), "fleet conquers", e.place(where), e.side_name(u.side, "adj"), $fmt1("The stars belong to the %s.", e.side_name(win))]));
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  empire = (e, side) => {
    let cols;
    cols = (($93) => {
      const $r = [];
      let u;
      for (const $94 of $93) {
        u = $94;
        if (!((u.kind === "colony"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive(side));
    return [$b.len(cols), $b.sum((($95) => {
      const $r = [];
      let u;
      for (const $96 of $95) {
        u = $96;
        $r.push(u.steps);
      }
      return $r;
    })(cols))];
  };
  $M.empire = empire;
  SCORE = (e, side) => {
    return $get(empire(e, side), 1);
  };
  $M.SCORE = SCORE;
  VICTORY = (e) => {
    let wa, pa, wb, pb, tally, win;
    { const $97 = empire(e, "cc"), $98 = empire(e, "kd");
      const $99 = $u($97);
      wa = $99[0];
      pa = $99[1];
      const $100 = $u($98);
      wb = $100[0];
      pb = $100[1];
    }
    tally = $fmt("The Concord rules %d world%s and %d billion people; the Kesh %d world%s and %d billion.", [wa, ((wa === 1) ? "" : "s"), pa, wb, ((wb === 1) ? "" : "s"), pb]);
    if ($eq(pa, pb)) {
      return [null, $fmt1("Neither homeworld fell, and neither empire is the greater. %s", tally)];
    }
    win = ($gt(pa, pb) ? "cc" : "kd");
    return [win, $fmt("Neither homeworld fell, but the %s empire is the greater. %s", [e.side_name(win, "adj"), tally])];
  };
  $M.VICTORY = VICTORY;
  Strategist = $class("Strategist", StockAI, {
    WAR: ["escort", "cruiser", "dreadnought"],
    going: null,
    begin: function () {
      const self = this;
      let e, known, seen;
      StockAI.begin(self);
      e = self.e;
      self.enemy_side = $get((($101) => {
        const $r = [];
        let s;
        for (const $102 of $101) {
          s = $102;
          if (!(!$eq(s, self.side))) continue;
          $r.push(s);
        }
        return $r;
      })(ORDER), 0);
      self.planned = false;
      self.target = $d([]);
      known = explored(e, self.side);
      self.known = (($103) => {
        const $r = new $S();
        let h;
        for (const $104 of $103) {
          h = $104;
          $r.add(parse(h));
        }
        return $r;
      })(known);
      self.unexplored = (($105) => {
        const $r = [];
        let s;
        for (const $106 of $105) {
          s = $106;
          if (!(!$in(s, self.known))) continue;
          $r.push(s);
        }
        return $r;
      })(STARS);
      seen = self.enemies();
      self.foe_ships = (($107) => {
        const $r = [];
        let u, h;
        for (const $108 of $107) {
          const $109 = $u($108);
          u = $109[0];
          h = $109[1];
          if (!(($eq(u.side, self.enemy_side) && $in(u.kind, $add(self.WAR, ["starbase"]))))) continue;
          $r.push([u, h]);
        }
        return $r;
      })(seen);
      self.foe_cols = (($110) => {
        const $r = [];
        let u, h;
        for (const $111 of $110) {
          const $112 = $u($111);
          u = $112[0];
          h = $112[1];
          if (!((u.kind === "colony"))) continue;
          $r.push([u, h]);
        }
        return $r;
      })(seen);
      self.natives = (($113) => {
        const $r = new $D();
        let u, h;
        for (const $114 of $113) {
          const $115 = $u($114);
          u = $115[0];
          h = $115[1];
          if (!((u.side === "nat"))) continue;
          $r.set(h, u);
        }
        return $r;
      })(seen);
      self.home = parse($get($get(e.flags, "home"), self.side));
      if ((self.going == null)) {
        self.going = new $S();
      }
      return null;
    },
    free_worlds: function () {
      const self = this;
      let e, taken, out, h, p;
      e = self.e;
      taken = $bits("|", $bits("|", (($116) => {
        const $r = new $S();
        let _, h;
        for (const $117 of $116) {
          const $118 = $u($117);
          _ = $118[0];
          h = $118[1];
          $r.add(h);
        }
        return $r;
      })(self.foe_cols), new $S(self.natives)), (($119) => {
        const $r = new $S();
        let u;
        for (const $120 of $119) {
          u = $120;
          if (!((u.kind === "colony"))) continue;
          $r.add(u.hex);
        }
        return $r;
      })(e.alive(self.side)));
      out = [];
      for (const $121 of self.known) {
        h = $121;
        p = world(e, h);
        if (((p == null) || $in(h, taken) || $T(p.get("home")))) {
          continue;
        }
        $n.append(out, [(worth(p) + ($T(p.get("pacified")) ? 1 : 0)), h]);
      }
      return out;
    },
    danger: function (h, reach = 4) {
      const self = this;
      return $b.sum((($122) => {
        const $r = [];
        let u, fh;
        for (const $123 of $122) {
          const $124 = $u($123);
          u = $124[0];
          fh = $124[1];
          if (!(($le(distance(h, fh), reach) && (u.max_mp > 0)))) continue;
          $r.push($attr(u, "attack"));
        }
        return $r;
      })(self.foe_ships));
    },
    count: function (kind) {
      const self = this;
      return $b.sum((($125) => {
        const $r = [];
        let u;
        for (const $126 of $125) {
          u = $126;
          if (!$eq(u.kind, kind)) continue;
          $r.push(1);
        }
        return $r;
      })(self.e.alive(self.side)));
    },
    wishes: function () {
      const self = this;
      let e, t, sites, yard, foe, front, big, dread_yard, out, scouts, free, ships, bases, cash, spare, best, near;
      e = self.e;
      t = e.turn;
      sites = e.build_sites(self.side);
      if (!$T(sites)) {
        return [];
      }
      yard = $b.max(sites, ((h) => [colony_at(e, h).steps, h]), null);
      foe = (($127) => {
        const $r = [];
        let u, h;
        for (const $128 of $127) {
          const $129 = $u($128);
          u = $129[0];
          h = $129[1];
          if (!($T(u.spec.get("home")))) continue;
          $r.push(h);
        }
        return $r;
      })(self.foe_cols);
      front = ($T(foe) ? $b.min(sites, ((h) => [distance(h, $get(foe, 0)), h]), null) : yard);
      big = (($130) => {
        const $r = [];
        let h;
        for (const $131 of $130) {
          h = $131;
          if (!((colony_at(e, h).steps >= 6))) continue;
          $r.push(h);
        }
        return $r;
      })(sites);
      dread_yard = (($T(foe) && $T(big)) ? $b.min(big, ((h) => [distance(h, $get(foe, 0)), h]), null) : yard);
      out = [];
      scouts = $n.count(self, "scout");
      if (($T(self.unexplored) && (scouts < Math.min(3, (1 + Math.floor($b.len(self.unexplored) / 8)))))) {
        $n.append(out, ["scout", yard]);
      }
      free = $b.sorted(self.free_worlds(), null, true);
      ships = $n.count(self, "colony_ship");
      if (($T(free) && (ships < Math.min($b.len(free), ((t < 20) ? 3 : 1))))) {
        best = $get($get(free, 0), 1);
        near = $b.min(sites, ((h) => [distance(h, best), h]), null);
        $n.append(out, ["colony_ship", near]);
        if (($lt($get(e.treasury, self.side), $get($get(BUILDS, "colony_ship"), "cost")) && (t < 25))) {
          return out;
        }
      }
      bases = $b.sum((($132) => {
        const $r = [];
        let u;
        for (const $133 of $132) {
          u = $133;
          if (!((u.kind === "starbase"))) continue;
          $r.push(1);
        }
        return $r;
      })(e.at(self.home, self.side)));
      if (($T(colony_at(e, self.home)) && (($T(self.danger(self.home, 7)) && (bases < 2)) || ((t >= 18) && (bases < 1))))) {
        $n.append(out, ["starbase", self.home]);
      }
      cash = $get(e.treasury, self.side);
      spare = $sub($add(INCOME(e, self.side), upkeep(e, self.side)), $mul(upkeep(e, self.side), 1.15));
      if (((t >= 10) && $ge(cash, $get($get(BUILDS, "dreadnought"), "cost")) && (spare >= 4))) {
        $n.append(out, ["dreadnought", dread_yard]);
      }
      if (($ge(cash, $get($get(BUILDS, "cruiser"), "cost")) && (spare >= 2) && ((t < 10) || (cash < 24) || $T($mod(t, 2))))) {
        $n.append(out, ["cruiser", front]);
      }
      if (((t < 8) && ($n.count(self, "escort") < 3) && (spare >= 1))) {
        $n.append(out, ["escort", front]);
      }
      return out;
    },
    next_build: function () {
      const self = this;
      let e, kind, h;
      e = self.e;
      for (const $134 of self.wishes()) {
        const $135 = $u($134);
        kind = $135[0];
        h = $135[1];
        if ((e.build_reason(kind, h) == null)) {
          return ["build", kind, h];
        }
      }
      return null;
    },
    next_act: function () {
      const self = this;
      let e, u, goal, label, key, why;
      e = self.e;
      for (const $136 of e.alive(self.side)) {
        u = $136;
        if ((u.kind !== "colony_ship")) {
          continue;
        }
        goal = $get(self.target.get(u.id, [null]), 0);
        if ((!$in(goal, [null, u.hex]) && (colony_at(e, u.hex) == null))) {
          continue;
        }
        for (const $137 of e.actions(u)) {
          const $138 = $u($137);
          label = $138[0];
          key = $138[1];
          why = $138[2];
          if (((key === "colonize") && !$T(why))) {
            return ["act", u.id, key];
          }
        }
      }
      return null;
    },
    plan: function () {
      const self = this;
      let e, mine, left, u, free, war, strength, missions, d, foe_home, h, c, pacify, _, need, stop, all_in, radius, spots, s, v, p, free_war, got, group, near, go, guard, spot;
      e = self.e;
      self.target = $d([]);
      mine = e.alive(self.side);
      left = $b.list(self.unexplored);
      for (const $139 of $b.sorted((($140) => {
        const $r = [];
        let u;
        for (const $141 of $140) {
          u = $141;
          if (!((u.kind === "scout"))) continue;
          $r.push(u);
        }
        return $r;
      })(mine), ((u) => u.id), null)) {
        u = $139;
        if (!$T(left)) {
          $set(self.target, u.id, [self.home, 2]);
          continue;
        }
        s = $b.min(left, ((s) => [distance(u.hex, s), s]), null);
        $n.remove(left, s);
        $set(self.target, u.id, [s, 1]);
      }
      free = self.free_worlds();
      for (const $142 of $b.sorted((($143) => {
        const $r = [];
        let u;
        for (const $144 of $143) {
          u = $144;
          if (!((u.kind === "colony_ship"))) continue;
          $r.push(u);
        }
        return $r;
      })(mine), ((u) => u.id), null)) {
        u = $142;
        if (!$T(free)) {
          $set(self.target, u.id, [self.home, 0]);
          continue;
        }
        {
          const $145 = $b.max(free, ((vh) => [($get(vh, 0) - ($mul(0.6, distance(u.hex, $get(vh, 1))) / $max2(1, u.max_mp))), $get(vh, 1)]), null);
          const $146 = $u($145);
          v = $146[0];
          h = $146[1];
        }
        $n.remove(free, [v, h]);
        $set(self.target, u.id, [h, 0]);
      }
      self.filling = $d([]);
      war = (($147) => {
        const $r = [];
        let u;
        for (const $148 of $147) {
          u = $148;
          if (!$in(u.kind, self.WAR)) continue;
          $r.push(u);
        }
        return $r;
      })(mine);
      strength = $b.sum((($149) => {
        const $r = [];
        let u;
        for (const $150 of $149) {
          u = $150;
          $r.push($attr(u, "attack"));
        }
        return $r;
      })(war));
      missions = [];
      d = self.danger(self.home, 3);
      if ($T(d)) {
        $n.append(missions, [self.home, d, 0, false, 8]);
      }
      foe_home = null;
      for (const $151 of self.foe_cols) {
        const $152 = $u($151);
        u = $152[0];
        h = $152[1];
        if ($T(u.spec.get("home"))) {
          foe_home = h;
          guard = $b.sum((($153) => {
            const $r = [];
            let x, fh;
            for (const $154 of $153) {
              const $155 = $u($154);
              x = $155[0];
              fh = $155[1];
              if (!$eq(fh, h)) continue;
              $r.push(x.defense);
            }
            return $r;
          })(self.foe_ships));
          need = ($mul($add(u.defense, guard), 2) + 2);
          if ($ge(strength, need)) {
            $n.append(missions, [h, need, 1, true, null]);
          }
        }
      }
      for (const $156 of $b.sorted((($157) => {
        const $r = [];
        let u;
        for (const $158 of $157) {
          u = $158;
          if (!(((u.kind === "colony") && !($T(u.spec.get("home")))))) continue;
          $r.push(u);
        }
        return $r;
      })(mine), ((c) => [-c.steps, c.id]), null)) {
        c = $156;
        d = self.danger(c.hex, 3);
        if (($T(d) && (c.steps >= 3))) {
          $n.append(missions, [c.hex, $mul(d, 0.7), 0, false, 5]);
        }
      }
      for (const $159 of $b.sorted(self.foe_cols, ((uh) => [distance(self.home, $get(uh, 1)), $get(uh, 1)]), null)) {
        const $160 = $u($159);
        u = $160[0];
        h = $160[1];
        if (!($T(u.spec.get("home")))) {
          guard = $b.sum((($161) => {
            const $r = [];
            let x, fh;
            for (const $162 of $161) {
              const $163 = $u($162);
              x = $163[0];
              fh = $163[1];
              if (!$eq(fh, h)) continue;
              $r.push(x.defense);
            }
            return $r;
          })(self.foe_ships));
          $n.append(missions, [h, ($mul($add(u.defense, guard), 2) + 2), 1, false, 12]);
        }
      }
      pacify = [];
      for (const $164 of self.natives.items()) {
        const $165 = $u($164);
        h = $165[0];
        u = $165[1];
        p = world(e, h);
        if (($T(p) && !((($166) => {
          let _, fh;
          for (const $167 of $166) {
            const $168 = $u($167);
            _ = $168[0];
            fh = $168[1];
            if ($eq(fh, h)) return true;
          }
          return false;
        })(self.foe_cols)))) {
          $n.append(pacify, [$sub(worth(p), $mul(0.3, distance(self.home, h))), h, u]);
        }
      }
      $n.sort(pacify, null, true);
      for (const $169 of $slice(pacify, null, 2)) {
        const $170 = $u($169);
        _ = $170[0];
        h = $170[1];
        u = $170[2];
        $n.append(missions, [h, ($mul(u.defense, 2) + 1), 1, false, null]);
      }
      for (const $171 of missions) {
        const $172 = $u($171);
        h = $172[0];
        need = $172[1];
        stop = $172[2];
        all_in = $172[3];
        radius = $172[4];
        free_war = (($173) => {
          const $r = [];
          let u;
          for (const $174 of $173) {
            u = $174;
            if (!((!$in(u.id, self.target) && ((radius == null) || $le(distance(u.hex, h), radius))))) continue;
            $r.push(u);
          }
          return $r;
        })(war);
        if ($lt($b.sum((($175) => {
          const $r = [];
          let u;
          for (const $176 of $175) {
            u = $176;
            $r.push($attr(u, "attack"));
          }
          return $r;
        })(free_war)), need)) {
          continue;
        }
        $n.sort(free_war, ((u) => [distance(u.hex, h), u.id]), null);
        got = 0;
        group = [];
        for (const $177 of free_war) {
          u = $177;
          if (((got >= need) && !$T(all_in))) {
            break;
          }
          $n.append(group, u);
          got = (got + $attr(u, "attack"));
        }
        near = $b.sum((($178) => {
          const $r = [];
          let u;
          for (const $179 of $178) {
            u = $179;
            if (!((distance(u.hex, h) <= MUSTER))) continue;
            $r.push($attr(u, "attack"));
          }
          return $r;
        })(group));
        go = ((stop === 0) || $ge(near, need) || ($in(hid(h), self.going) && $ge(near, $mul(need, 0.5))));
        if (($T(go) && $T(stop))) {
          self.going.add(hid(h));
        } else {
          self.going.discard(hid(h));
        }
        spots = (!$T(go) ? self.muster_hexes(h) : []);
        for (const $180 of group) {
          u = $180;
          if (($T(go) || !$T(spots))) {
            $set(self.target, u.id, [h, stop]);
            continue;
          }
          spot = $get(spots, 0);
          $set(self.target, u.id, [spot, 0]);
          $set(self.filling, spot, (self.filling.get(spot, 0) + 1));
          if (($get(self.filling, spot) >= STACK)) {
            $n.pop(spots, 0);
          }
        }
      }
      spots = ($T(foe_home) ? self.muster_hexes(foe_home) : []);
      for (const $181 of war) {
        u = $181;
        if ($in(u.id, self.target)) {
          continue;
        }
        if ($T(spots)) {
          spot = $get(spots, 0);
          $set(self.target, u.id, [spot, 0]);
          $set(self.filling, spot, (self.filling.get(spot, 0) + 1));
          if ((($get(self.filling, spot) >= STACK) && ($b.len(spots) > 1))) {
            $n.pop(spots, 0);
          }
        } else {
          $set(self.target, u.id, [self.home, 0]);
        }
      }
      return null;
    },
    muster_hexes: function (h) {
      const self = this;
      let e, out, x, t;
      e = self.e;
      out = [];
      for (const $182 of hexgrid.ring(h, MUSTER)) {
        x = $182;
        t = e.board.terrain(x);
        if (((t == null) || (t.get("los") === false) || $in(x, e.enemy_hexes(self.side)) || (self.filling.get(x, 0) >= STACK))) {
          continue;
        }
        $n.append(out, x);
      }
      $n.sort(out, ((x) => [distance(x, self.home), x]), null);
      return out;
    },
    best_hex: function (u) {
      const self = this;
      let e, goal, stop, f, reach, unarmed, best, best_s, h, d, s;
      e = self.e;
      if (!$in(u.id, self.target)) {
        self.plan();
      }
      {
        const $183 = self.target.get(u.id, [u.hex, 0]);
        const $184 = $u($183);
        goal = $184[0];
        stop = $184[1];
      }
      f = self.field([goal], u.move_class);
      reach = e.reachable(u);
      unarmed = ($attr(u, "attack") === 0);
      { const $185 = null, $186 = null;
        best = $185;
        best_s = $186;
      }
      for (const $187 of $add($b.list(reach), [u.hex])) {
        h = $187;
        d = f.get(h, 99);
        s = ($ge(d, stop) ? -$sub(d, stop) : (-$sub(stop, d) * 1.5));
        if ($T(unarmed)) {
          s = (s - $mul(self.danger(h, 3), 0.5));
        } else if (($T(stop) && $eq(d, stop))) {
          s = (s + $mul(0.4, $b.sum((($188) => {
            const $r = [];
            let x;
            for (const $189 of $188) {
              x = $189;
              if (!$in(x.kind, self.WAR)) continue;
              $r.push(1);
            }
            return $r;
          })(e.at(h, self.side)))));
        }
        if ($eq(h, u.hex)) {
          s = (s + 0.05);
        }
        s = (s + self.rng.uniform(0, 0.02));
        if (((best_s == null) || (s > best_s))) {
          { const $190 = h, $191 = s;
            best = $190;
            best_s = $191;
          }
        }
      }
      return best;
    },
    next_move: function () {
      const self = this;
      let e, a, units, u, b, dest;
      e = self.e;
      if ($eq(e.phase, $get(e.phases, 0))) {
        b = self.next_build();
        if ($T(b)) {
          return b;
        }
      }
      if (!$T(self.planned)) {
        self.plan();
        self.planned = true;
      }
      a = self.next_act();
      if ($T(a)) {
        return a;
      }
      units = (($192) => {
        const $r = [];
        let u;
        for (const $193 of $192) {
          u = $193;
          if (!((!$in(u.id, self.done) && (u.mp > 0)))) continue;
          $r.push(u);
        }
        return $r;
      })(e.alive(self.side));
      $n.sort(units, ((u) => [!$in(u.kind, self.WAR), u.id]), null);
      for (const $194 of units) {
        u = $194;
        self.done.add(u.id);
        dest = self.best_hex(u);
        if (((dest != null) && !$eq(dest, u.hex))) {
          return ["move", u.id, dest];
        }
      }
      return ["end"];
    },
    step_value: function (u) {
      const self = this;
      let b, p;
      if ((u.kind === "colony")) {
        return ($T(u.spec.get("home")) ? 14 : 4);
      }
      if ((u.side === "nat")) {
        p = world(self.e, u.hex);
        return (($T(p) ? $mul(worth(p), 1.2) : 3) / u.max_steps);
      }
      b = BUILDS.get(u.kind);
      return ($T(b) ? ($get(b, "cost") / $max2(1, u.max_steps)) : 3);
    },
    expected: function (target, attackers, support) {
      const self = this;
      let e, o, defenders, dsteps, asteps, dval, aval, prize, x, total, res, dl, al, v;
      e = self.e;
      o = e.odds(target, attackers, support);
      if (($get(o, "final") < 0)) {
        return [-99, o];
      }
      defenders = (($195) => {
        const $r = [];
        let x;
        for (const $196 of $195) {
          x = $196;
          if (!(!$eq(x.side, self.side))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(target));
      dsteps = $b.sum((($197) => {
        const $r = [];
        let x;
        for (const $198 of $197) {
          x = $198;
          $r.push(x.steps);
        }
        return $r;
      })(defenders));
      asteps = $b.sum((($199) => {
        const $r = [];
        let x;
        for (const $200 of $199) {
          x = $200;
          $r.push(x.steps);
        }
        return $r;
      })(attackers));
      dval = ($b.sum((($201) => {
        const $r = [];
        let x;
        for (const $202 of $201) {
          x = $202;
          $r.push($mul(self.step_value(x), x.steps));
        }
        return $r;
      })(defenders)) / $max2(1, dsteps));
      aval = ($b.sum((($203) => {
        const $r = [];
        let x;
        for (const $204 of $203) {
          x = $204;
          $r.push($mul(self.step_value(x), x.steps));
        }
        return $r;
      })(attackers)) / $max2(1, asteps));
      prize = 0;
      for (const $205 of defenders) {
        x = $205;
        if (((x.kind === "colony") && $T(x.spec.get("home")))) {
          prize = (prize + 500);
        } else if (((x.side === "nat") || (x.kind === "colony"))) {
          prize = (prize + 4);
        }
      }
      total = 0.0;
      for (const $206 of e.outcomes($get(o, "final"))) {
        res = $206;
        dl = ($T($get(res, "de")) ? dsteps : $min2($get(res, "d"), dsteps));
        al = ($T($get(res, "ae")) ? asteps : $min2($get(res, "a"), asteps));
        v = $sub($mul(dl, dval), $mul(al, aval));
        if ($ge(dl, dsteps)) {
          v = (v + prize);
        }
        total = (total + v);
      }
      return [((total / $b.len(e.outcomes($get(o, "final")))) / 3), o];
    },
  });
  $M.Strategist = Strategist;
  AI_CLASS = Strategist;
  $M.AI_CLASS = AI_CLASS;
  MUSTER = 2;
  $M.MUSTER = MUSTER;
  DRAW_MAP = (g, s) => {
    let e, v, viewer, known, shown, geo, r, x0, y0, x1, y1, h, sx, sy, px, py, p, col;
    e = g.e;
    v = g.view;
    viewer = g.viewer();
    known = ((viewer == null) ? null : explored(e, viewer));
    shown = new $S(v.visible_hexes());
    geo = v.geo;
    r = $get([1, 2, 3], $attr(v, "zoom"));
    {
      const $207 = v.clip();
      const $208 = $u($207);
      x0 = $208[0];
      y0 = $208[1];
      x1 = $208[2];
      y1 = $208[3];
    }
    s.set_clip(x0, y0, $sub(x1, x0), $sub(y1, y0));
    for (const $209 of STARS) {
      h = $209;
      if ((!$in(h, shown) || ((known != null) && !$in(hid(h), known)))) {
        continue;
      }
      {
        const $210 = v.to_screen(h);
        const $211 = $u($210);
        sx = $211[0];
        sy = $211[1];
      }
      { const $212 = $b.int($sub(sx, $mul(geo.dx, 0.42))), $213 = $b.int($sub(sy, $mul(geo.dy, 0.28)));
        px = $212;
        py = $213;
      }
      p = world(e, h);
      if ((p == null)) {
        s.rect(px, py, 1, 1, rgb("#707070"));
        continue;
      }
      col = ($T(p.get("home")) ? rgb("#ffffff") : rgb($get($get(WORLDS, $get(p, "kind")), 3)));
      s.rect((px - r), ((py - r) + 1), ($mul(2, r) + 1), ($mul(2, r) - 1), [0, 0, 0]);
      s.rect(((px - r) + 1), (py - r), ($mul(2, r) - 1), ($mul(2, r) + 1), [0, 0, 0]);
      s.rect(((px - r) + 1), ((py - r) + 1), ($mul(2, r) - 1), ($mul(2, r) - 1), col);
    }
    s.set_clip();
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  Empire = $class("Empire", grognard.Widget, {
    sides: function (g) {
      const self = this;
      let v;
      v = g.viewer();
      return ($T(v) ? [v] : $b.list(ORDER));
    },
    height: function (g, w) {
      const self = this;
      return (14 + (31 * $b.len(self.sides(g))));
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, yy, sid, worlds, pop;
      {
        const $214 = r;
        const $215 = $u($214);
        x = $215[0];
        y = $215[1];
        w = $215[2];
        h = $215[3];
      }
      panel(g, s, r, "Empire");
      yy = (y + 13);
      for (const $216 of self.sides(g)) {
        sid = $216;
        {
          const $217 = empire(g.e, sid);
          const $218 = $u($217);
          worlds = $218[0];
          pop = $218[1];
        }
        s.rect((x + 5), (yy + 1), 7, 7, rgb($get($get($attr(g.e, "sides"), sid), "colour")));
        s.frame((x + 5), (yy + 1), 7, 7, [0, 0, 0]);
        s.text((x + 15), yy, fit($fmt("%d world%s", [worlds, ((worlds === 1) ? "" : "s")]), (w - 18)), ch(g, "text"));
        s.text((x + 5), (yy + 10), fit($fmt1("%d billion", pop), (w - 8)), ch(g, "dim"));
        s.text((x + 5), (yy + 20), fit($fmt("stars %d/%d", [$b.len(explored(g.e, sid)), $b.len(STARS)]), (w - 8)), ch(g, "dim"));
        yy = (yy + 31);
      }
      return null;
    },
  });
  Empire = grognard.widget("empire")(Empire);
  $M.Empire = Empire;
  System = $class("System", grognard.Widget, {
    flex: true,
    height: function (g, w) {
      const self = this;
      return 80;
    },
    lines: function (g) {
      const self = this;
      let e, play, u, h, viewer, out, p, vis, c, n;
      e = g.e;
      play = $attr(g, "play");
      if ((play == null)) {
        return [];
      }
      u = play.selected_unit();
      h = ((u != null) ? u.hex : play.cursor);
      if (((h == null) || !$in(h, STARS))) {
        return [["dim", "Tap a star to see what you know of it."]];
      }
      viewer = g.viewer();
      out = [["accent", e.place(h)], ["dim", $get(e.board.terrain(h), "name")]];
      if (((viewer != null) && !$in(hid(h), explored(e, viewer)))) {
        $n.append(out, ["text", "Unexplored. Send a ship near it."]);
        return out;
      }
      p = world(e, h);
      if ((p == null)) {
        $n.append(out, ["text", "No world fit to live on."]);
        return out;
      }
      $n.append(out, ["text", world_name(p)]);
      $n.append(out, ["text", $fmt("Up to %d billion people, ore %d.", [most(p), ore(p)])]);
      vis = e.visible(viewer);
      c = colony_at(e, h);
      if (((c != null) && ($in(c.id, vis) || (viewer == null)))) {
        $n.append(out, ["accent", $fmt("%s colony, %d billion people.", [e.side_name(c.side, "adj"), c.steps])]);
      }
      n = natives_at(e, h);
      if ((n != null)) {
        $n.append(out, ["red", $fmt("%s, defence %d. Pacify them first.", [$get(n.type, "name"), n.defense])]);
      } else if (($T(p.get("natives")) && $T(p.get("pacified")))) {
        $n.append(out, ["dim", $fmt1("The %s natives are pacified.", $n.lower($get($get(RACES, $get(p, "natives")), 0)))]);
      }
      if (((c == null) && (n == null) && !($T(p.get("home"))))) {
        $n.append(out, ["dim", "Free to settle."]);
      }
      return out;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, yy, col, text, ln;
      {
        const $219 = r;
        const $220 = $u($219);
        x = $220[0];
        y = $220[1];
        w = $220[2];
        h = $220[3];
      }
      panel(g, s, r, "Star");
      yy = (y + 13);
      for (const $221 of self.lines(g)) {
        const $222 = $u($221);
        col = $222[0];
        text = $222[1];
        for (const $223 of font.wrap(text, (w - 8))) {
          ln = $223;
          if (((yy + 9) > $add(y, h))) {
            return null;
          }
          s.text((x + 4), yy, ln, ch(g, col));
          yy = (yy + 10);
        }
      }
      return null;
    },
  });
  System = grognard.widget("system")(System);
  $M.System = System;
  grognard.counters.PICTURES.update($d(["scout", [".....#.....", "....###....", "....#+#....", "...#####...", "..##.#.##..", ".#...#...#.", "...........", "..........."], "colonyship", ["...........", "...######..", ".##++++++#.", "###++++++##", ".##++++++#.", "...######..", "...........", "..........."], "escort", ["...........", "#.........#", "##...#...##", ".#########.", "##...#...##", "#.........#", "...........", "..........."], "cruiser", ["...........", ".....##....", "..#######..", "###########", "..#######..", ".....##....", "...........", "..........."], "dread", ["##.........", "#####......", "#########..", "###########", "#########..", "#####......", "##.........", "..........."], "starbase", ["...#####...", "..#.....#..", ".#..###..#.", "####+++####", ".#..###..#.", "..#.....#..", "...#####...", "..........."], "colony", ["....###....", "..##+++##..", ".#+++++++#.", ".#+++++++#.", ".#########.", "..#######..", "....###....", "..........."], "n_mammal", ["..#.....#..", "..##...##..", "...#####...", "..#+###+#..", "..#######..", "...#.#.#...", "....###....", "..........."], "n_avian", ["#.........#", "##.......##", ".###.#.###.", "..#######..", "....###....", "....#.#....", "...........", "..........."], "n_insect", [".#.......#.", "..#.....#..", "...#####...", "#.#######.#", ".#########.", "#.#######.#", "...#####...", "..#.....#.."], "n_reptile", ["...........", ".......###.", "......##+##", "#....#####.", ".#######...", "..#.#.#....", "...........", "..........."], "n_aquatic", ["...........", ".##.....#..", "####...###.", ".#########.", "####...###.", ".##.....#..", "...........", "..........."], "n_robot", [".....#.....", "..#######..", "..#+###+#..", "..#######..", "...#####...", ".#########.", ".#.#####.#.", "...#...#..."]]));
  _symbol = (name) => {
    let draw;
    draw = grognard.symbol(name)((p, x, y, w, h, c) => {
      picture(p, name, x, y, w, h, c, c);
      return null;
    });
    return draw;
  };
  $M._symbol = _symbol;
  for (const $224 of ["scout", "colonyship", "escort", "cruiser", "dread", "starbase", "colony", "n_mammal", "n_avian", "n_insect", "n_reptile", "n_aquatic", "n_robot"]) {
    _pic = $224;
    _symbol(_pic);
  }
  UNITS = [];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "treasury", "empire", "phase", "system", "minimap"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#06080e", "panel", "#141a2a", "light", "#4a5a80", "dark", "#000000", "accent", "#ffd25a", "button", "#2a3858", "button_hi", "#5a6c98", "button_lo", "#06080e", "bar", "#000000", "red", "#e05040"]);
  $M.CHROME = CHROME;
  STYLE = "pictures";
  $M.STYLE = STYLE;
  ZOOM = 1;
  $M.ZOOM = ZOOM;
  REACH = "#3a8ae8";
  $M.REACH = REACH;
  HELP = ["THE STARS. Your homeworld and a few ships start somewhere in a cluster of forty suns; so does the enemy's, and neither of you knows where the other is. A star a ship of yours has passed (next to it, or two hexes away for a scout) is explored: a dot by it shows the colour of its world (grey: nothing fit to live on). Tap a star to see what you know of it.", "INDUSTRY. At the start of every turn each of your worlds pays its people and its ore. Select a world of 3 billion people or more and tap Build to spend it: scouts (4), colony ships (8), escorts (6), cruisers (12), dreadnoughts (24, from a world of 6 billion) and starbases (10, which guard a world and never move). New ships can move at once.", "SETTLING. Fly a colony ship to a star with a free world and tap Colonize: a colony of 1 billion (2 on a world whose natives you pacified). Every third turn each colony grows by a billion, up to what its world can hold. A colony ship at one of your own colonies can Settle instead, adding a billion. A world's counter shows its people, in billions, and the most it can hold.", "NATIVES. Many worlds have people already. Ships can't enter their star; warships must attack them from next door until they're pacified. They don't fight back except in defence.", "WAR. Warships next to an enemy hex may attack it in the combat phase, together, each once a turn: odds and a die, as on the chart (T). There are no retreats. A world under a fleet loses people only once the ships over it are gone. Space is wide: ships fly past one another. Nebulae cost 2 to cross, hide what's in them and make it harder to hit.", "WINNING. Take the enemy's homeworld (wipe out its last billion) and you win at once. If neither falls in 40 turns, the empire with more people wins."];
  $M.HELP = HELP;
  ICON = "farsuns";
  $M.ICON = ICON;
  draw_icon = grognard.icon("farsuns")((p, n) => {
    let i, x, y;
    p.fill("#0a0e1c");
    for (let $225 = 0, $225e = 40; $225 < $225e; $225 += 1) {
      i = $225;
      { const $226 = $mul(hsh(i, 1, 3), n), $227 = $mul(hsh(i, 2, 3), n);
        x = $226;
        y = $227;
      }
      p.rect(x, y, Math.max(1, Math.floor(n / 64)), Math.max(1, Math.floor(n / 64)), "#c8d0f0");
    }
    p.disc($mul(n, 0.78), $mul(n, 0.22), $mul(n, 0.2), "#806010");
    p.disc($mul(n, 0.78), $mul(n, 0.22), $mul(n, 0.15), "#ffd860");
    p.disc($mul(n, 0.78), $mul(n, 0.22), $mul(n, 0.07), "#fff8e0");
    p.disc($mul(n, 0.42), $mul(n, 0.6), $mul(n, 0.3), "#1e4a8a");
    p.disc($mul(n, 0.4), $mul(n, 0.57), $mul(n, 0.26), "#3a74c8");
    p.disc($mul(n, 0.32), $mul(n, 0.5), $mul(n, 0.08), "#4ab04a");
    p.disc($mul(n, 0.48), $mul(n, 0.66), $mul(n, 0.06), "#4ab04a");
    p.line($mul(n, 0.02), $mul(n, 0.74), $mul(n, 0.84), $mul(n, 0.44), "#d8c890", Math.max(1, Math.floor(n / 24)));
    return null;
  });
  $M.draw_icon = draw_icon;
}
