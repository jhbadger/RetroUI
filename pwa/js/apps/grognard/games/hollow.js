// Written by tools/port_grognard.py from the Python game hollow: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $del, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $mul, $n, $set, $slice, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, hexgrid, rgb, distance, neighbours, hid, parse, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, CRT, SHUTTLE, EVAC_VP, SEAL_VP, SWARM_MAX, HATCH, SENTRY, AMMO, LEGEND, MOVE, TERRAIN, MAP, ROADS, ROAD_TYPES, BURROWS, PAD, LABELS, OBJECTIVES, SUPPLY, is_open, open_burrows, CHORUS, LONG, PURPLE, PURPLE2, PURPLE3, brood, hatch, seal_why, ACTIONS, ACT, evacuate, sentries, ON_TURN, ON_END_TURN, ON_ELIMINATE, VICTORY, THRESHOLD, UNIT_TYPES, s_claw, s_spitter, s_brute, s_loader, s_turret, s_colonists, SEC, MINE, CIV, unit, UNITS, Hive, AI_CLASS, DRAW_MAP, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.ai = ai;
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  distance = $req("hexgrid").distance;
  neighbours = $req("hexgrid").neighbours;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  $M.distance = distance;
  $M.neighbours = neighbours;
  $M.hid = hid;
  $M.parse = parse;
  ID = "hollow";
  $M.ID = ID;
  TITLE = "Hollow Station";
  $M.TITLE = TITLE;
  SUBTITLE = "The siege of a mining colony on Calyx, 2290";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["2290. Calyx is a moon of ice, and Hollow Station is a mining colony of five domes on it, named for the hollow in the ice where the first prospectors found heavy water. Three days ago the deep shaft broke into a cavern a kilometre below, warm and wet and full of sound. The miners called it the Chorus.", "Last night the Chorus came up the shaft. Then it came up through the ice itself, out of burrows it bored in hours: things the size of dogs that run in packs, things that spit acid across a corridor, and things as big as a loader that walk through pressure doors.", "The relief shuttle Petrel is nine hours out. Security has four squads, two turrets and a cargo loader in a work frame; the miners have their cutting lasers and charges to bring a burrow down. Hold the domes, seal the burrows if you can, and get the colonists to the pad when the Petrel lands."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "ch", "name", "Chorus", "adj", "Chorus", "colour", "#7a3a6a", "ink", "#f4dcf0", "posture", "attack", "singular", true, "about", "Pour out of the burrows, overrun the domes and take the colonists before the shuttle comes. There is always more of you."]), $d(["id", "hu", "name", "Colony", "adj", "Colony", "colour", "#d8d4c4", "ink", "#1a1c20", "posture", "defend", "singular", true, "about", "Hold the domes, seal the burrows with the miners' charges, and get the colonists onto the pad when the Petrel lands."])];
  $M.SIDES = SIDES;
  ORDER = ["ch", "hu"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    return [$fmt1("Turn %d", t), $fmt1("%02d:00 station", t)];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A2", "A1", "A1", "A1", "EX", "EX"], ["A2", "A1", "A1", "A1", "EX", "EX", "DR"], ["A1", "A1", "EX", "EX", "EX", "DR", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D1R"], ["EX", "DR", "DR", "D1R", "D1R", "D2R", "D2R"], ["DR", "D1R", "D1R", "D2R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  SHUTTLE = 9;
  $M.SHUTTLE = SHUTTLE;
  EVAC_VP = 6;
  $M.EVAC_VP = EVAC_VP;
  SEAL_VP = 2;
  $M.SEAL_VP = SEAL_VP;
  SWARM_MAX = 26;
  $M.SWARM_MAX = SWARM_MAX;
  HATCH = 0.35;
  $M.HATCH = HATCH;
  SENTRY = 2;
  $M.SENTRY = SENTRY;
  AMMO = 40;
  $M.AMMO = AMMO;
  LEGEND = $d([".", "clear", "r", "ridge", "v", "crevasse", "y", "deck", "D", "dome", "O", "ops", "P", "pad", "B", "burrow"]);
  $M.LEGEND = LEGEND;
  MOVE = $b.dict;
  $M.MOVE = MOVE;
  TERRAIN = $d(["clear", $d(["name", "Ice plain", "colour", "#c8d4dc", "ink", "#a8b8c4", "pattern", "snow", "edge", "#8a9aa8", "move", $K(MOVE, null, [], {foot: 1, track: 1, wheel: 1})]), "ridge", $d(["name", "Pressure ridge", "colour", "#a8b8c8", "ink", "#7a8ca0", "pattern", "rough", "edge", "#5a6a7e", "z", 4, "shift", -1, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 2, track: 3, wheel: null})]), "crevasse", $d(["name", "Crevasse", "colour", "#4a6a8a", "ink", "#2a4a6a", "pattern", "water", "edge", "#1a3050", "z", 9, "shift", 0, "impassable", true, "move", $d([])]), "deck", $d(["name", "Station deck", "colour", "#9a9ca0", "ink", "#7a7c80", "pattern", "plain", "edge", "#5a5c60", "z", 2, "shift", 0, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 1, track: 1, wheel: 1})]), "dome", $d(["name", "Dome", "colour", "#b8c0c8", "ink", "#5a6a7a", "pattern", "town", "edge", "#3a4450", "z", 7, "shift", -1, "open", false, "los", false, "stand", true, "move", $K(MOVE, null, [], {foot: 1, track: 1, wheel: 1})]), "ops", $d(["name", "Operations", "colour", "#a8b0bc", "ink", "#3a4a5e", "pattern", "city", "edge", "#2a3440", "z", 8, "shift", -2, "open", false, "los", false, "stand", true, "move", $K(MOVE, null, [], {foot: 1, track: 1, wheel: 1})]), "pad", $d(["name", "Landing pad", "colour", "#7a7e86", "ink", "#e8c040", "pattern", "plain", "edge", "#4a4e56", "z", 2, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1, track: 1, wheel: 1})]), "burrow", $d(["name", "Burrow", "colour", "#6a5a6e", "ink", "#3a2a40", "pattern", "rough", "edge", "#2a1a30", "z", 5, "shift", 0, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 1, track: 2, wheel: null})])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["...r....B...r...", "..rr.........r..", "......yy.....B..", "....yDyDy.......", "...yyyyyy..r....", ".PyyOyyyyy.rr..B", ".PyyyyDyyy......", "...yyDyy...v....", "....yyy....vv...", "..r.........v...", ".rr.....B....B..", "................"];
  $M.MAP = MAP;
  ROADS = [["trail", ["0206", "0506"]]];
  $M.ROADS = ROADS;
  ROAD_TYPES = $d(["trail", $d(["name", "Pad causeway", "colour", "#d0d2d8", "edge", "#4a4e56", "cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  BURROWS = (($1) => {
    const $r = [];
    let r, row, c, ch;
    for (const $2 of $1) {
      const $3 = $u($2);
      r = $3[0];
      row = $3[1];
      { let $4n = 0; for (const $4 of row) {
        c = $4n++;
        ch = $4;
        if (!((ch === "B"))) continue;
        $r.push([c, r]);
      } }
    }
    return $r;
  })($b.enumerate(MAP));
  $M.BURROWS = BURROWS;
  PAD = (($5) => {
    const $r = [];
    let r, row, c, ch;
    for (const $6 of $5) {
      const $7 = $u($6);
      r = $7[0];
      row = $7[1];
      { let $8n = 0; for (const $8 of row) {
        c = $8n++;
        ch = $8;
        if (!((ch === "P"))) continue;
        $r.push([c, r]);
      } }
    }
    return $r;
  })($b.enumerate(MAP));
  $M.PAD = PAD;
  LABELS = $d(["0506", "Operations", "0604", "Garden", "0804", "Workshop", "0707", "Habitat", "0608", "Reactor", "0206", "Landing pad", "0901", "North burrow", "1403", "Ridge burrow", "1606", "East burrow", "0911", "South burrow", "1411", "Deep burrow"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0506", $dict($d(["name", "Operations", "vp", 5, "owner", "hu"]), $d(["for", "ch"])), "0707", $dict($d(["name", "Habitat", "vp", 4, "owner", "hu"]), $d(["for", "ch"])), "0604", $dict($d(["name", "Garden", "vp", 2, "owner", "hu"]), $d(["for", "ch"])), "0804", $dict($d(["name", "Workshop", "vp", 2, "owner", "hu"]), $d(["for", "ch"])), "0608", $dict($d(["name", "Reactor", "vp", 3, "owner", "hu"]), $d(["for", "ch"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["hu", $dict($d(["from", ["0506", "0707"], "range", 6]))]);
  $M.SUPPLY = SUPPLY;
  is_open = (e, h) => {
    return !$in(hid(h), e.flags.get("sealed", []));
  };
  $M.is_open = is_open;
  open_burrows = (e) => {
    return (($9) => {
      const $r = [];
      let h;
      for (const $10 of $9) {
        h = $10;
        if (!($T(is_open(e, h)))) continue;
        $r.push(h);
      }
      return $r;
    })(BURROWS);
  };
  $M.open_burrows = open_burrows;
  CHORUS = $d(["drone", $d(["name", "DRONE", "a", 3, "d", 2, "m", 4, "steps", 1]), "spitter", $d(["name", "SPIT", "a", 3, "d", 1, "m", 3, "steps", 1, "range", 2]), "brute", $d(["name", "BRUTE", "a", 6, "d", 4, "m", 3, "steps", 2])]);
  $M.CHORUS = CHORUS;
  LONG = $d(["drone", "Pack of drones", "spitter", "Spitters", "brute", "Brute"]);
  $M.LONG = LONG;
  PURPLE = "#7a3a6a";
  $M.PURPLE = PURPLE;
  PURPLE2 = "#8e4a7c";
  $M.PURPLE2 = PURPLE2;
  PURPLE3 = "#5e2a52";
  $M.PURPLE3 = PURPLE3;
  brood = (e, kind, h) => {
    let spec;
    spec = $dict($get(CHORUS, kind), $d(["side", "ch", "type", kind, "hex", hid(h), "long", $get(LONG, kind), "formation", "The Chorus", "size", "", "colour", $get($d(["drone", PURPLE, "spitter", PURPLE2, "brute", PURPLE3]), kind)]));
    return e.spawn(spec);
  };
  $M.brood = brood;
  hatch = (e) => {
    let n, h, r, kind;
    if (($b.len(e.alive("ch")) >= SWARM_MAX)) {
      return 0;
    }
    n = 0;
    for (const $11 of open_burrows(e)) {
      h = $11;
      if (($T(e.at(h, "hu")) || ($b.len(e.alive("ch")) >= SWARM_MAX))) {
        continue;
      }
      if ((e.rng.random() >= HATCH)) {
        continue;
      }
      r = e.rng.random();
      if (((e.turn <= 2) || (r < 0.55))) {
        kind = "drone";
      } else if ((r < 0.8)) {
        kind = "spitter";
      } else {
        kind = "brute";
      }
      if (!($T($K(e.room, e, [h], {side: "ch"})))) {
        continue;
      }
      brood(e, kind, h);
      n = (n + 1);
    }
    return n;
  };
  $M.hatch = hatch;
  seal_why = (e, u) => {
    let near, clear;
    if (((u.kind !== "miners") || !$T(e.moving) || (e.phase !== "move"))) {
      return ["only miners, in the movement phase", null];
    }
    if ($T(u.attacked)) {
      return ["has already set charges this turn", null];
    }
    near = (($13) => {
      const $r = [];
      let h;
      for (const $14 of $13) {
        h = $14;
        if (!((distance(u.hex, h) <= 1))) continue;
        $r.push(h);
      }
      return $r;
    })(open_burrows(e));
    if (!$T(near)) {
      return ["no open burrow next to it", null];
    }
    clear = (($15) => {
      const $r = [];
      let h;
      for (const $16 of $15) {
        h = $16;
        if (!(!($T(e.at(h, "ch"))))) continue;
        $r.push(h);
      }
      return $r;
    })(near);
    if (!$T(clear)) {
      return ["the Chorus is in the burrow", null];
    }
    return [null, $get(clear, 0)];
  };
  $M.seal_why = seal_why;
  ACTIONS = (e, u) => {
    let why, _;
    if (((u.kind !== "miners") || (e.phase !== "move"))) {
      return [];
    }
    {
      const $17 = seal_why(e, u);
      const $18 = $u($17);
      why = $18[0];
      _ = $18[1];
    }
    return [["Seal burrow", "seal", why]];
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let why, h;
    {
      const $19 = seal_why(e, u);
      const $20 = $u($19);
      why = $20[0];
      h = $20[1];
    }
    if ($T(why)) {
      return null;
    }
    $n.append(e.flags.setdefault("sealed", []), hid(h));
    { const $21 = e.bonus, $22 = "hu"; $set($21, $22, ($get($21, $22) + SEAL_VP)); }
    u.mp = 0;
    u.attacked = true;
    $n.append(e.events, ["sound", "boom"]);
    $n.append(e.events, ["popup", h, "Sealed", [240, 220, 160]]);
    e.say($fmt("%s bring down the %s with cutting charges.", [u.long, e.place(h)]));
    if ((e.rng.randint(1, 6) <= 2)) {
      e.say("Something comes up through the falling ice first.");
      e.take_losses([u], 1);
    }
    return null;
  };
  $M.ACT = ACT;
  evacuate = (e) => {
    let u;
    if ((e.turn < SHUTTLE)) {
      return null;
    }
    if ((e.turn === SHUTTLE)) {
      e.say("The Petrel comes down on the landing pad in a cloud of steam. Get the colonists aboard!");
    }
    for (const $23 of e.alive("hu")) {
      u = $23;
      if (((u.kind === "colonists") && $in(u.hex, PAD))) {
        e.say($fmt1("%s are aboard the Petrel.", u.long));
        { const $24 = e.bonus, $25 = "hu"; $set($24, $25, ($get($24, $25) + EVAC_VP)); }
        $n.remove(e, u);
        $set(e.flags, "saved", (e.flags.get("saved", 0) + 1));
      }
    }
    return null;
  };
  $M.evacuate = evacuate;
  sentries = (e) => {
    let hits, t, z;
    hits = 0;
    for (const $26 of (($27) => {
      const $r = [];
      let u;
      for (const $28 of $27) {
        u = $28;
        if (!((u.kind === "turret"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("hu"))) {
      t = $26;
      for (const $29 of e.alive("ch")) {
        z = $29;
        if ((e.flags.get("ammo", AMMO) <= 0)) {
          break;
        }
        if ((distance(t.hex, z.hex) > SENTRY)) {
          continue;
        }
        $set(e.flags, "ammo", (e.flags.get("ammo", AMMO) - 1));
        if ((e.rng.randint(1, 6) === 1)) {
          e.take_losses([z], 1);
          hits = (hits + 1);
        }
      }
    }
    if (hits) {
      $n.append(e.events, ["sound", "gun"]);
      e.say($fmt("The sentry turrets sweep the deck: %d hit%s.", [hits, ((hits === 1) ? "" : "s")]));
    }
    return null;
  };
  $M.sentries = sentries;
  ON_TURN = (e, side) => {
    let n;
    if ((side === "ch")) {
      if ((e.turn === 1)) {
        e.say("01:00. The Chorus is up out of the ice: the station sirens go, and the bulkheads close.");
      }
      sentries(e);
      n = hatch(e);
      if ($T(n)) {
        e.say($fmt("%d more of the Chorus come%s up out of the burrows.", [n, ((n === 1) ? "s" : "")]));
      }
    } else {
      evacuate(e);
      if ((e.turn === (SHUTTLE - 2))) {
        e.say("The Petrel calls in: two hours out. Get the colonists moving to the pad.");
      }
    }
    if (!($T((($30) => {
      const $r = [];
      let u;
      for (const $31 of $30) {
        u = $31;
        if (!(((u.attack_full > 0) || (u.kind === "colonists")))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("hu"))))) {
      e.finish("ch", "Chorus victory. Hollow Station is silent, and the Petrel finds no one to take off.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_END_TURN = (e) => {
    if ((e.turn === TURNS)) {
      e.active = 1;
      evacuate(e);
      e.active = 0;
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.kind === "colonists")) {
      e.say("The Chorus is among the colonists.");
    } else if ((u.kind === "turret")) {
      e.say("A sentry turret goes silent.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  VICTORY = (e) => {
    let ch, hu, m, saved, score;
    { const $32 = e.vp("ch"), $33 = e.vp("hu");
      ch = $32;
      hu = $33;
    }
    m = $sub(hu, ch);
    saved = e.flags.get("saved", 0);
    score = $fmt("Chorus %d VP, colony %d; %d of 3 colonist groups saved.", [ch, hu, saved]);
    if ((m >= (THRESHOLD + 8))) {
      return ["hu", $fmt1("Colony victory. %s The Petrel lifts off with the station's people, and leaves the Chorus a sealed and empty hole in the ice.", score)];
    }
    if ((m >= THRESHOLD)) {
      return ["hu", $fmt1("Colony marginal victory. %s The Petrel gets away, and the Chorus has the station.", score)];
    }
    if ((m > (THRESHOLD - 10))) {
      return ["ch", $fmt1("Chorus marginal victory. %s The Petrel lifts off half empty.", score)];
    }
    return ["ch", $fmt1("Chorus victory. %s Hollow Station belongs to the Chorus now.", score)];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 4;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["trooper", $d(["name", "Security", "symbol", "infantry", "move", "foot", "fate", "is overrun"]), "miners", $d(["name", "Miners", "symbol", "engineer", "move", "foot", "fate", "are torn apart"]), "loader", $d(["name", "Loader frame", "symbol", "loader", "move", "track", "armor", true, "fate", "goes down"]), "turret", $d(["name", "Sentry turret", "symbol", "turret", "move", "foot", "zoc", false, "support", true, "fate", "is torn off its mount"]), "colonists", $d(["name", "Colonists", "symbol", "colonists", "move", "foot", "zoc", false, "under", true, "stack", 0, "fate", "are taken"]), "drone", $d(["name", "Drones", "symbol", "claw", "move", "foot", "fight", "swords", "fate", "are burned down"]), "spitter", $d(["name", "Spitters", "symbol", "spitter", "move", "foot", "zoc", false, "support", true, "fate", "are burned down"]), "brute", $d(["name", "Brute", "symbol", "brute", "move", "foot", "armor", true, "fight", "swords", "fate", "falls"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_claw = grognard.symbol("claw")((p, x, y, w, h, c) => {
    let k, x0;
    for (const $34 of [-1, 0, 1]) {
      k = $34;
      x0 = ((x + Math.floor(w / 2)) + $mul(k, Math.max(2, Math.floor(w / 5))));
      p.line((x0 - 1), (y + 1), (x0 + 1), ($add(y, h) - 2), c);
    }
    return null;
  });
  $M.s_claw = s_claw;
  s_spitter = grognard.symbol("spitter")((p, x, y, w, h, c) => {
    s_claw(p, x, y, w, h, c);
    p.line((x + 1), ($add(y, h) - 2), ($add(x, w) - 2), ($add(y, h) - 2), c);
    return null;
  });
  $M.s_spitter = s_spitter;
  s_brute = grognard.symbol("brute")((p, x, y, w, h, c) => {
    s_claw(p, x, y, w, h, c);
    p.frame((x + 1), (y + 1), (w - 2), (h - 2), c);
    return null;
  });
  $M.s_brute = s_brute;
  s_loader = grognard.symbol("loader")((p, x, y, w, h, c) => {
    $get(counters.SYMBOLS, "armor")(p, x, y, w, h, c);
    p.line(x, (y + 1), (x + Math.floor(w / 4)), (y + Math.floor(h / 2)), c);
    p.line(($add(x, w) - 1), (y + 1), (($add(x, w) - 1) - Math.floor(w / 4)), (y + Math.floor(h / 2)), c);
    return null;
  });
  $M.s_loader = s_loader;
  s_turret = grognard.symbol("turret")((p, x, y, w, h, c) => {
    p.oval((x + Math.floor(w / 2)), ($add(y, h) - 3), Math.max(2, (w / 4)), Math.max(1, (h / 4)), c);
    p.line((x + Math.floor(w / 2)), ($add(y, h) - 4), ($add(x, w) - 2), (y + 2), c);
    return null;
  });
  $M.s_turret = s_turret;
  s_colonists = grognard.symbol("colonists")((p, x, y, w, h, c) => {
    let k, cx;
    for (const $35 of [0.33, 0.67]) {
      k = $35;
      cx = $add(x, $mul(w, k));
      p.oval(cx, $add(y, $mul(h, 0.35)), Math.max(1, (w / 10)), Math.max(1, (h / 8)), c);
      p.line((cx - (w / 8)), ($add(y, h) - 2), (cx + (w / 8)), ($add(y, h) - 2), c);
    }
    return null;
  });
  $M.s_colonists = s_colonists;
  $set(counters.PICTURES, "claw", ["..#..#..#..", "..#..#..#..", "..#..#..#..", ".#..#..#...", ".#..#..#...", "#..#..#....", "#..#..#....", "..........."]);
  $set(counters.PICTURES, "spitter", ["......#.#..", "..#...#.#..", ".###....#..", "#####......", ".###.......", "#.#.#......", "...........", "..........."]);
  $set(counters.PICTURES, "brute", ["...####....", "..######...", ".#.####.#..", "#..####..#.", "...####....", "..##..##...", "..#....#...", ".##....##.."]);
  $set(counters.PICTURES, "loader", ["..#####....", "..#...#....", "#########..", "#.#####.#..", "#.#####.#..", "...#.#.....", "...#.#.....", "..##.##...."]);
  $set(counters.PICTURES, "turret", ["..........#", "........##.", "......##...", "...####....", "..######...", ".########..", "###########", "..........."]);
  $set(counters.PICTURES, "colonists", ["...........", "..##...##..", "..##...##..", "...........", ".####.####.", ".####.####.", ".####.####.", "..........."]);
  SEC = "#d8d4c4";
  $M.SEC = SEC;
  MINE = "#e0c070";
  $M.MINE = MINE;
  CIV = "#c4d8e8";
  $M.CIV = CIV;
  unit = $f((uid, kind, a, d, m, hx, long, colour, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", "hu", "type", kind, "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", $n.pop(kw, "formation", "Hollow Station")]);
    spec.update(kw);
    return spec;
  }, ["uid", "kind", "a", "d", "m", "hx", "long", "colour", "steps"], true);
  $M.unit = unit;
  UNITS = $add([$K(unit, null, ["sec1", "trooper", 3, 5, 3, "0506", "Security, first squad", SEC], {steps: 3, name: "SEC 1"}), $K(unit, null, ["sec2", "trooper", 3, 5, 3, "0707", "Security, second squad", SEC], {steps: 3, name: "SEC 2"}), $K(unit, null, ["sec3", "trooper", 3, 5, 3, "0804", "Security, third squad", SEC], {steps: 3, name: "SEC 3"}), $K(unit, null, ["sec4", "trooper", 3, 5, 3, "0608", "Security, fourth squad", SEC], {steps: 3, name: "SEC 4"}), $K(unit, null, ["min1", "miners", 4, 3, 3, "0604", "Shaft gang", MINE], {name: "SHAFT"}), $K(unit, null, ["min2", "miners", 4, 3, 3, "0907", "Ice gang", MINE], {name: "ICE"}), $K(unit, null, ["load", "loader", 5, 5, 2, "0806", "Cargo loader in a work frame", MINE], {name: "LOADER"}), $K(unit, null, ["tur1", "turret", 4, 2, 0, "0705", "Sentry turret, north", SEC], {steps: 1, range: 2, name: "TURRET"}), $K(unit, null, ["tur2", "turret", 4, 2, 0, "0507", "Sentry turret, south", SEC], {steps: 1, range: 2, name: "TURRET"}), $K(unit, null, ["civ1", "colonists", 0, 1, 3, "0506", "Colonists from the habitat", CIV], {steps: 1, vp: EVAC_VP, name: "CIVS"}), $K(unit, null, ["civ2", "colonists", 0, 1, 3, "0506", "Colonists from operations", CIV], {steps: 1, vp: EVAC_VP, name: "CIVS"}), $K(unit, null, ["civ3", "colonists", 0, 1, 3, "0506", "Colonists from the garden", CIV], {steps: 1, vp: EVAC_VP, name: "CIVS"})], (($36) => {
    const $r = [];
    let i, h;
    for (const $37 of $36) {
      const $38 = $u($37);
      i = $38[0];
      h = $38[1];
      $r.push($dict($get(CHORUS, "drone"), $d(["id", $fmt1("first%d", i), "side", "ch", "type", "drone", "hex", hid(h), "long", $get(LONG, "drone"), "formation", "The Chorus", "size", "", "colour", PURPLE])));
    }
    return $r;
  })($b.enumerate($slice(BURROWS, null, 3), 1)));
  $M.UNITS = UNITS;
  Hive = $class("Hive", ai.AI, {
    garrisons: function () {
      const self = this;
      let uid;
      $super(Hive, "garrisons").call(self);
      for (const $39 of $b.list(self.assign)) {
        uid = $39;
        if (($get(self.e.units, uid).kind === "miners")) {
          $del(self.assign, uid);
        }
      }
      return null;
    },
    next_move: function () {
      const self = this;
      let e, act, u;
      e = self.e;
      if (((self.side === "hu") && (e.phase === "move"))) {
        for (const $40 of e.alive("hu")) {
          u = $40;
          if (((u.kind === "miners") && !($T($get(seal_why(e, u), 0))))) {
            return ["act", u.id, "seal"];
          }
        }
      }
      act = $super(Hive, "next_move").call(self);
      return act;
    },
    score: function (u, h) {
      const self = this;
      let e, s, near, d;
      e = self.e;
      if ((u.kind === "colonists")) {
        return self.civ_score(u, h);
      }
      s = $super(Hive, "score").call(self, u, h);
      if ((u.kind === "miners")) {
        near = (($41) => {
          const $r = [];
          let b;
          for (const $42 of $41) {
            b = $42;
            if (!(!($T(e.at(b, "ch"))))) continue;
            $r.push(b);
          }
          return $r;
        })(open_burrows(e));
        if (($T(near) && (u.steps > 1))) {
          d = $b.min((($43) => {
            const $r = [];
            let b;
            for (const $44 of $43) {
              b = $44;
              $r.push(distance(h, b));
            }
            return $r;
          })(near));
          s = (s + (8.0 / (1 + Math.max(0, (d - 1)))));
        }
      }
      if (((self.side === "hu") && (e.turn >= (SHUTTLE - 3)) && (u.attack_full > 0))) {
        s = (s + (2.0 / (1 + $b.min((($45) => {
          const $r = [];
          let p;
          for (const $46 of $45) {
            p = $46;
            $r.push(distance(h, p));
          }
          return $r;
        })(PAD)))));
      }
      return s;
    },
    civ_score: function (u, h) {
      const self = this;
      let e, s, t;
      e = self.e;
      s = (-(self.threat.get(h, 0)) * 0.4);
      if ((($47) => {
        let x;
        for (const $48 of $47) {
          x = $48;
          if (!((x !== u))) continue;
          if ((($attr(x, "attack") > 0) && !$T(x.supports))) return true;
        }
        return false;
      })(e.at(h, "hu"))) {
        s = (s + 4);
      }
      if ((e.turn >= (SHUTTLE - 2))) {
        s = (s - $mul($b.min((($49) => {
          const $r = [];
          let p;
          for (const $50 of $49) {
            p = $50;
            $r.push(distance(h, p));
          }
          return $r;
        })(PAD)), 6));
        if ($in(h, PAD)) {
          s = (s + 30);
        }
      } else {
        t = e.board.terrain(h);
        s = (s - $mul(t.get("shift", 0), 3));
      }
      if ($eq(h, u.hex)) {
        s = (s + 0.3);
      }
      return s;
    },
  });
  $M.Hive = Hive;
  AI_CLASS = Hive;
  $M.AI_CLASS = AI_CLASS;
  DRAW_MAP = (g, s) => {
    let e, v, shown, geo, r, h, sx, sy, c, k;
    e = g.e;
    v = g.view;
    shown = new $S(v.visible_hexes());
    geo = v.geo;
    r = Math.max(3, Math.floor(geo.dy / 3));
    for (const $51 of BURROWS) {
      h = $51;
      if ((!$in(h, shown) || $T(is_open(e, h)))) {
        continue;
      }
      v.tint(s, h, "#c8d4dc", 0.75);
      {
        const $52 = v.to_screen(h);
        const $53 = $u($52);
        sx = $53[0];
        sy = $53[1];
      }
      c = rgb("#3a2a40");
      for (let $54 = -r, $54e = (r + 1); $54 < $54e; $54 += 1) {
        k = $54;
        s.rect((sx + k), (sy + k), 2, 2, c);
        s.rect((sx + k), (sy - k), 2, 2, c);
      }
    }
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#10141a", "panel", "#1e2630", "light", "#6a7a8c", "dark", "#04060a", "accent", "#e8c040", "button", "#3a4656", "button_hi", "#8494a8", "button_lo", "#10141a", "red", "#b03040"]);
  $M.CHROME = CHROME;
  HELP = ["THE CHORUS. The Chorus moves first. At the start of each of its turns each open burrow that no colony unit stands on may give up a creature (a chance in three): drones on the first two turns, then drones, spitters (they fire 2 hexes, like guns) or brutes. No more than 26 can be above the ice at once. Its losses score nothing: there is always more of it.", "THE STATION. Five domes and the deck between them. The domes give a column (Operations two), and their defenders lose a step rather than fall back. The two sentry turrets can't move; they fire 2 hexes, up to two fire into every Chorus assault, and at the start of each Chorus turn each sweeps every creature within 2 hexes, hitting on a 1 (40 rounds in all). The colonists, all in Operations, can't fight, take no room in a hex, and take losses last.", "SEALING. A miner gang next to or in an open burrow, with none of the Chorus in it, can bring it down with charges (Orders, in the movement phase): that ends its move and its turn, and on a 1 or 2 it loses a step doing it. A sealed burrow gives up nothing more and is worth 2 VP to the colony.", "WINNING. The Petrel lands at 09:00. From then, colonists who start a colony turn on the landing pad (or end the game there) go aboard: 6 VP each. The Chorus scores Operations (5), the Habitat (4), the Reactor (3), the Garden and the Workshop (2 each) if it holds them at the end, and 6 for each group of colonists it takes. The colony must finish 4 VP ahead to win."];
  $M.HELP = HELP;
  ICON = "hollow";
  $M.ICON = ICON;
  draw_icon = grognard.icon("hollow")((p, n) => {
    let k, x;
    p.fill("#10182a");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#c8d4dc");
    p.disc($mul(n, 0.36), $mul(n, 0.62), $mul(n, 0.26), "#b8c0c8");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.04), "#8a9aa8");
    p.disc($mul(n, 0.36), $mul(n, 0.5), $mul(n, 0.05), "#e8c040");
    p.disc($mul(n, 0.72), $mul(n, 0.82), $mul(n, 0.14), "#3a2a40");
    for (const $55 of [-1, 0, 1]) {
      k = $55;
      x = $mul(n, (0.72 + $mul(k, 0.07)));
      p.line(x, $mul(n, 0.82), $add(x, $mul($mul(n, 0.03), k)), $mul(n, 0.6), "#b85aa0", Math.max(1, Math.floor(n / 24)));
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
