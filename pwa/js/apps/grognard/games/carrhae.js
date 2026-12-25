// Written by tools/port_grognard.py from the Python game carrhae: change that instead.
import { $D, $K, $T, $add, $attr, $b, $class, $d, $dict, $f, $fmt, $fmt1, $get, $getattr, $iadd, $in, $le, $max2, $min2, $modn, $mul, $n, $or, $set, $sub, $super } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, ai, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, NIGHT, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, WEATHER, WEATHER_TYPES, CRT, QUIVER, CAMEL_REACH, _arrows, arrows_left, night, CAN_SUPPORT, ENTER_COST, _testudo, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, _balikh, RIVERS, ROADS, LABELS, GATES, EXITS, STEP_VP, SUPPLY, _score, VICTORY, THRESHOLD, UNIT_TYPES, s_horsebow, s_camel, ROME, ROME_AUX, ROME_HORSE, CRASSUS, PARTHIA, CATA, SURENA, CAMELS, unit, legion, archers, UNITS, Surena, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  ai = $req("ai");
  $M.ai = ai;
  ID = "carrhae";
  $M.ID = ID;
  TITLE = "Carrhae";
  $M.TITLE = TITLE;
  SUBTITLE = "Mesopotamia, 53 BC";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["The summer of 53 BC. Crassus, who shares the rule of Rome with Pompey and Caesar and has everything but a great victory, has crossed the Euphrates with seven legions, four thousand light troops and four thousand horse. His Arab guide has led him away from the river, out into the open plain south of the town of Carrhae.", "There Surena, the general of the Parthian king, is waiting with nine thousand horse archers and a thousand cataphracts, men and horses armoured head to foot. They come on to the sound of kettledrums and throw off the skins that covered their armour.", "Crassus forms his army in a great square. The Romans tell each other the Parthians will soon run out of arrows. They do not yet know about the camels."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "pa", "name", "Parthians", "adj", "Parthian", "colour", "#d8c08a", "ink", "#3a2414", "posture", "attack", "about", "Surena's horsemen: shoot the legions to pieces from out of reach, keep your camels close to refill the quivers, and let the cataphracts charge when the Romans huddle under their shields."]), $d(["id", "ro", "name", "Romans", "adj", "Roman", "colour", "#a8322a", "ink", "#f0d478", "posture", "attack", "about", "Crassus's army: get the legions and their eagles back to the walls of Carrhae, and sell every step dearly."])];
  $M.SIDES = SIDES;
  ORDER = ["pa", "ro"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  NIGHT = 9;
  $M.NIGHT = NIGHT;
  TURN_NAME = (t) => {
    let h;
    h = ((12 + t) - 1);
    return ["53 BC", $fmt("%d %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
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
  WEATHER = $d([1, "clear", NIGHT, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A1", "A1", "A1", "EX", "EX", "DR", "D1R"], ["A1", "A1", "EX", "EX", "DR", "D1R", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D2R"], ["EX", "EX", "DR", "D1R", "D1R", "D2R", "D2R"], ["EX", "DR", "D1R", "D1R", "D2R", "D2R", "DE"], ["DR", "D1R", "D1R", "D2R", "D2R", "DE", "DE"]]]);
  $M.CRT = CRT;
  QUIVER = 3;
  $M.QUIVER = QUIVER;
  CAMEL_REACH = 3;
  $M.CAMEL_REACH = CAMEL_REACH;
  _arrows = (e) => {
    return e.flags.setdefault("arrows", $d([]));
  };
  $M._arrows = _arrows;
  arrows_left = (e, u) => {
    let n;
    n = _arrows(e).get(u.id, QUIVER);
    if ((e.side === "ro")) {
      n = (n - ($b.int(u.fired) + $b.int(u.dfired)));
    } else {
      n = (n - $b.int(u.fired));
    }
    return $max2(0, n);
  };
  $M.arrows_left = arrows_left;
  night = (e) => {
    return (e.turn >= NIGHT);
  };
  $M.night = night;
  CAN_SUPPORT = (e, u) => {
    if ((u.kind !== "horsearcher")) {
      return true;
    }
    return (!($T(night(e))) && (arrows_left(e, u) > 0));
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  ENTER_COST = (e, unit, a, b, cost) => {
    let x;
    if (((cost == null) || ($getattr(unit, "side", null) !== "ro") || (unit.kind === "cavalry") || $T(night(e)))) {
      return cost;
    }
    for (const $1 of e.alive("pa")) {
      x = $1;
      if (((x.kind === "horsearcher") && $le(hexgrid.distance(x.hex, b), x.range) && (arrows_left(e, x) > 0))) {
        return (cost + 1);
      }
    }
    return cost;
  };
  $M.ENTER_COST = ENTER_COST;
  _testudo = (e, u) => {
    return ((u.kind === "legion") && !$T(u.moved) && !$T(u.attacked));
  };
  $M._testudo = _testudo;
  ON_TURN = (e, side) => {
    let q, camels, full, u, n;
    if ((side === "pa")) {
      q = _arrows(e);
      camels = e.units.get("camels");
      full = 0;
      for (const $2 of e.alive("pa")) {
        u = $2;
        if ((u.kind !== "horsearcher")) {
          continue;
        }
        n = ((q.get(u.id, QUIVER) - $b.int(u.fired)) - $b.int(u.dfired));
        if (($T(camels) && $T($attr(camels, "alive")) && (hexgrid.distance(u.hex, camels.hex) <= CAMEL_REACH))) {
          if ((n < QUIVER)) {
            full = (full + 1);
          }
          n = QUIVER;
        }
        $set(q, u.id, Math.max(0, n));
      }
      if ((e.turn === 1)) {
        e.say("The kettledrums roll across the plain, and the Parthians throw off the skins that hid their armour.");
      } else if (full) {
        e.say($fmt("The camels bring up fresh arrows: %d squadron%s fill their quivers.", [full, ((full > 1) ? "s" : "")]));
      }
      if ((e.turn === NIGHT)) {
        e.say("Night falls. The Parthians never fight in the dark: they ride off, promising to come back for the rest in the morning.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("Crassus forms his army in a hollow square, twelve cohorts to a side, with the horse on the wings.");
      }
      if ((e.turn === NIGHT)) {
        e.say("In the dark the army can slip away to Carrhae, leaving the wounded behind.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "publius")) {
      $set(e.flags, "publius", true);
      e.say("Publius Crassus is dead! The Parthians ride along the square with his head on a lance, and the legions lose heart.");
    } else if ((u.id === "crassus")) {
      $set(e.flags, "crassus", true);
      e.say("Crassus has fallen! The legions fight on without hope.");
    } else if ((u.id === "camels")) {
      e.say("The camel train is taken. The Parthians will get no more arrows.");
    } else if ((u.id === "surena")) {
      $set(e.flags, "surena", true);
      e.say("Surena is down! The Parthians pull back to think again.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, t, defenders, legions, cata;
    out = [];
    t = $or(e.board.terrain(target), () => $d([]));
    defenders = e.at(target);
    legions = (($3) => {
      const $r = [];
      let u;
      for (const $4 of $3) {
        u = $4;
        if (!((u.kind === "legion"))) continue;
        $r.push(u);
      }
      return $r;
    })(defenders);
    if ((e.side === "pa")) {
      if ((!$T(attackers) && $T(support) && $T(legions) && (($5) => {
        let u;
        for (const $6 of $5) {
          u = $6;
          if (!($T(_testudo(e, u)))) return false;
        }
        return true;
      })(legions))) {
        $n.append(out, [-2, "testudo"]);
      }
      cata = (($7) => {
        const $r = [];
        let u;
        for (const $8 of $7) {
          u = $8;
          if (!((u.kind === "cataphract"))) continue;
          $r.push(u);
        }
        return $r;
      })(attackers);
      if ($T(cata)) {
        if (($T(legions) && (($9) => {
          let u;
          for (const $10 of $9) {
            u = $10;
            if (!($T(_testudo(e, u)))) return false;
          }
          return true;
        })(legions))) {
          $n.append(out, [1, "lances"]);
        } else if ((!$T(legions) && $T(t.get("open")))) {
          $n.append(out, [1, "charge"]);
        }
      }
      if ($T(night(e))) {
        $n.append(out, [-2, "darkness"]);
      }
      if ($T(e.flags.get("surena"))) {
        $n.append(out, [-1, "Surena is down"]);
      }
    } else {
      if (($T(attackers) && $T(defenders) && (($11) => {
        let u;
        for (const $12 of $11) {
          u = $12;
          if (!((u.kind === "horsearcher"))) return false;
        }
        return true;
      })(defenders) && (($13) => {
        let u;
        for (const $14 of $13) {
          u = $14;
          if (!$in(u.kind, ["legion", "aux"])) return false;
        }
        return true;
      })(attackers))) {
        $n.append(out, [-1, "they ride away"]);
      }
      if ($T(e.flags.get("publius"))) {
        $n.append(out, [-1, "Publius is dead"]);
      }
      if ($T(e.flags.get("crassus"))) {
        $n.append(out, [-1, "Crassus is dead"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["d", "dunes", "p", "palms"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "The plain", "colour", "#d4c08a", "ink", "#b8a26a", "edge", "#9a8450"]), "fields", $d(["name", "Watered fields", "colour", "#a8b86a", "ink", "#88984e", "edge", "#6e7c3e"]), "dunes", $d(["name", "Sand hills", "colour", "#e0c88c", "ink", "#b89a5e", "pattern", "hills", "edge", "#a08048", "z", 3, "shift", 0, "open", false, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "hills", $d(["name", "Low rise", "colour", "#c4ac78", "ink", "#9a8050", "edge", "#7a6438"]), "palms", $d(["name", "Palms by the Balikh", "colour", "#6a8a4a", "ink", "#3e5a2a", "pattern", "trees", "edge", "#2e4420", "z", 5, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "town", $d(["name", "Carrhae", "colour", "#c8b490", "ink", "#8a4a2a"])]);
  $M.TERRAIN = TERRAIN;
  MAP = [":p:.::.ttt::..d...", "pp:..:.::.:...dd..", ":p:.........h.....", "p::...d........d..", ":p:....h...dd.....", "pp:.d.........h...", ":p:.....d.........", "p::..h......d..d..", ":p:........h......", "pp:.dd............", ":p:.....h....dd...", "p::..d.......h....", ":p:.....d.........", "pp:.....dd.....h..", ":p:..h.........d..", "p::.......h.......", ":p:..dd......h....", "pp:.........d....."];
  $M.MAP = MAP;
  _balikh = () => {
    let out, r, n;
    out = [];
    for (let $15 = 0, $15e = $b.len(MAP); $15 < $15e; $15 += 1) {
      r = $15;
      for (const $16 of hexgrid.neighbours([2, r])) {
        n = $16;
        if ((($get(n, 0) === 3) && (($17) => (0 <= $17) && ($17 < $b.len(MAP)))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid([2, r]), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._balikh = _balikh;
  RIVERS = [["river", _balikh()]];
  $M.RIVERS = RIVERS;
  ROADS = [["trail", ["0901", "0907", "1018"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0901", "Carrhae", "0207", "Balikh", "0610", "The plain", "1205", "Sand hills", "0213", "Balikh"]);
  $M.LABELS = LABELS;
  GATES = ["0801", "0901", "1001"];
  $M.GATES = GATES;
  EXITS = $d(["ro", $d(["hexes", GATES, "vp", 1, "types", ["legion", "aux", "cavalry", "hq"]])]);
  $M.EXITS = EXITS;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  SUPPLY = $d(["pa", $dict($d(["from", ["S", "E"], "range", 24])), "ro", $dict($d(["from", ["N"], "range", 24]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Parthians %d VP, Romans %d.", [e.vp("pa"), e.vp("ro")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let pa, ro, m;
    { const $18 = e.vp("pa"), $19 = e.vp("ro");
      pa = $18;
      ro = $19;
    }
    m = $sub(pa, ro);
    if ((m >= (THRESHOLD + 10))) {
      return ["pa", $fmt1("Parthian victory. %s The eagles of Rome hang in the temples of Parthia, and Crassus's head is sent to the king.", _score(e))];
    }
    if ((m >= THRESHOLD)) {
      return ["pa", $fmt1("Parthian marginal victory. %s The Romans reach Carrhae, but they will never get home.", _score(e))];
    }
    if ((m > (THRESHOLD - 10))) {
      return ["ro", $fmt1("Roman marginal victory. %s The legions reach the walls of Carrhae with most of their eagles.", _score(e))];
    }
    return ["ro", $fmt1("Roman victory. %s The legions march into Carrhae in good order, and Surena rides off to tell the king.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 8;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["legion", $d(["name", "Legion", "symbol", "infantry", "move", "foot"]), "aux", $d(["name", "Light troops", "symbol", "infantry", "move", "foot"]), "horsearcher", $d(["name", "Horse archers", "symbol", "horsebow", "move", "track", "support", true, "sound", "hooves", "fight", "bow", "fate", "is ridden down"]), "cataphract", $d(["name", "Cataphracts", "symbol", "horse", "move", "track", "sound", "hooves"]), "camels", $d(["name", "Camel train", "symbol", "camel", "move", "track", "zoc", false, "sound", "hooves", "fate", "is taken, arrows and all"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_horsebow = grognard.symbol("horsebow")((p, x, y, w, h, c) => {
    let cx, cy, r, i, dx;
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    { const $20 = $add(x, $mul(w, 0.62)), $21 = (y + ((h - 1) / 2));
      cx = $20;
      cy = $21;
    }
    r = Math.max(2, (Math.floor(h / 2) - 1));
    p.line(cx, (cy - r), cx, (cy + r), c);
    for (let $22 = 0, $22e = (r + 1); $22 < $22e; $22 += 1) {
      i = $22;
      dx = Math.trunc($b.round((Math.pow(((r * r) - (i * i)), 0.5) * 0.6)));
      p.set((cx - dx), (cy - i), c);
      p.set((cx - dx), (cy + i), c);
    }
    return null;
  });
  $M.s_horsebow = s_horsebow;
  s_camel = grognard.symbol("camel")((p, x, y, w, h, c) => {
    let base, cx, r, i, dy;
    base = ($add(y, h) - 2);
    p.line((x + 1), base, ($add(x, w) - 2), base, c);
    cx = (x + ((w - 1) / 2));
    r = Math.max(2, Math.floor(h / 3));
    for (let $23 = -r, $23e = (r + 1); $23 < $23e; $23 += 1) {
      i = $23;
      dy = Math.trunc($b.round(Math.pow(((r * r) - (i * i)), 0.5)));
      p.line((cx + i), (base - dy), (cx + i), base, c);
    }
    p.line((x + 2), ((base - r) - 1), (x + 2), base, c);
    return null;
  });
  $M.s_camel = s_camel;
  $set(counters.PICTURES, "horsebow", ["..#....#...", ".###..#.#..", "..#..#..#..", ".#####..#..", "######.#...", ".#....#....", ".#....#....", "#.#..#.#..."]);
  $set(counters.PICTURES, "camel", ["...........", "#....##....", "##..####...", ".#########.", "..#######..", "..#.....#..", "..#.....#..", "..#.....#.."]);
  ROME = "#a8322a";
  $M.ROME = ROME;
  ROME_AUX = "#b8584a";
  $M.ROME_AUX = ROME_AUX;
  ROME_HORSE = "#b4443a";
  $M.ROME_HORSE = ROME_HORSE;
  CRASSUS = "#c84a3a";
  $M.CRASSUS = CRASSUS;
  PARTHIA = "#d8c08a";
  $M.PARTHIA = PARTHIA;
  CATA = "#b8a478";
  $M.CATA = CATA;
  SURENA = "#e4d0a0";
  $M.SURENA = SURENA;
  CAMELS = "#c8b48a";
  $M.CAMELS = CAMELS;
  unit = $f((uid, side, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "legion"), "size", $n.pop(kw, "size", "X"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  legion = (n, hx) => {
    return $K(unit, null, [$fmt1("leg%d", n), "ro", 6, 4, 3, hx, "A legion: ten cohorts and its eagle", ROME, "The legions"], {steps: 3, name: $fmt1("LEG %s", $get($n.split("I II III IV V VI VII"), (n - 1))), vp: 2});
  };
  $M.legion = legion;
  archers = (n, hx) => {
    return $K(unit, null, [$fmt1("ha%d", n), "pa", 5, 2, 6, hx, "Horse archers: some fifteen hundred riders", PARTHIA, "Horse archers"], {type: "horsearcher", range: 2, size: "III", name: $fmt1("ARCH %d", n)});
  };
  $M.archers = archers;
  UNITS = [archers(1, "0708"), archers(2, "1108"), archers(3, "0516"), archers(4, "1316"), archers(5, "1312"), archers(6, "0512"), $K(unit, null, ["cat1", "pa", 6, 4, 5, "0817", "Cataphracts: armoured lancers", CATA, "Cataphracts"], {type: "cataphract", size: "III", name: "CATA 1"}), $K(unit, null, ["cat2", "pa", 6, 4, 5, "0908", "Cataphracts: armoured lancers", CATA, "Cataphracts"], {type: "cataphract", size: "III", name: "CATA 2"}), $K(unit, null, ["surena", "pa", 5, 4, 5, "1017", "Surena and his household cataphracts", SURENA, "Surena"], {type: "cataphract", size: "II", name: "SURENA", vp: 4}), $K(unit, null, ["camels", "pa", 0, 1, 5, "1517", "The camel train: a thousand camels loaded with arrows", CAMELS, "The baggage"], {type: "camels", size: "II", steps: 1, name: "CAMELS", vp: 4}), legion(1, "0812"), legion(2, "0912"), legion(3, "1012"), legion(4, "0814"), legion(5, "0914"), legion(6, "1014"), legion(7, "0815"), $K(unit, null, ["crassus", "ro", 0, 1, 3, "0913", "Marcus Licinius Crassus, proconsul of Syria", CRASSUS, "Crassus"], {type: "hq", size: "", steps: 1, name: "CRASSUS", vp: 5}), $K(unit, null, ["publius", "ro", 4, 2, 5, "0713", "Publius Crassus with Caesar's Gallic horse", ROME_HORSE, "Publius"], {type: "cavalry", size: "III", name: "PUBLIUS", vp: 3}), $K(unit, null, ["cassius", "ro", 3, 2, 5, "1113", "Gaius Cassius, the quaestor, with the rest of the horse", ROME_HORSE, "Cavalry"], {type: "cavalry", size: "III", name: "CASSIUS"}), $K(unit, null, ["aux1", "ro", 2, 2, 4, "0913", "Light troops: slingers and archers", ROME_AUX, "Auxiliaries"], {type: "aux", size: "III", name: "AUX 1"}), $K(unit, null, ["aux2", "ro", 2, 2, 4, "1015", "Light troops: slingers and archers", ROME_AUX, "Auxiliaries"], {type: "aux", size: "III", name: "AUX 2"})];
  $M.UNITS = UNITS;
  Surena = $class("Surena", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e, camels, foes, near, bows;
      s = $super(Surena, "score").call(self, u, h);
      e = self.e;
      camels = e.units.get("camels");
      if (((u.kind === "horsearcher") && $T(camels) && $T($attr(camels, "alive")) && (arrows_left(e, u) <= 1) && !($T(night(e))))) {
        s = (s - (Math.max(0, (hexgrid.distance(h, camels.hex) - 1)) * 3));
      } else if ((u.kind === "camels")) {
        foes = (($24) => {
          const $r = [];
          let x;
          for (const $25 of $24) {
            x = $25;
            $r.push(x.hex);
          }
          return $r;
        })(e.alive("ro"));
        near = $b.min($or((($26) => {
          const $r = [];
          let f;
          for (const $27 of $26) {
            f = $27;
            $r.push(hexgrid.distance(h, f));
          }
          return $r;
        })(foes), () => [9]));
        s = $iadd(s, $mul($min2(near, 4), 2));
        bows = (($28) => {
          const $r = [];
          let x;
          for (const $29 of $28) {
            x = $29;
            if (!((x.kind === "horsearcher"))) continue;
            $r.push(x.hex);
          }
          return $r;
        })(e.alive("pa"));
        if ($T(bows)) {
          s = (s - (($b.sum((($30) => {
            const $r = [];
            let b;
            for (const $31 of $30) {
              b = $31;
              $r.push(hexgrid.distance(h, b));
            }
            return $r;
          })(bows)) / $b.len(bows)) * 0.8));
        }
      }
      return s;
    },
  });
  $M.Surena = Surena;
  AI_CLASS = Surena;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1e1810", "panel", "#30261a", "light", "#8a7454", "dark", "#080604", "accent", "#e8c070", "button", "#56442c", "button_hi", "#aa9068", "button_lo", "#1e1810", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE TRAP. The Parthians move first. Crassus's army stands in a square in the open plain; Carrhae is at the north edge. Roman units that end a move in its gates (the three town hexes) are safe and score. By day, Roman foot entering a hex in range of a horse archer with arrows pays a point more. Night falls at 8 PM: the Parthians can't shoot then and attack two columns worse.", "HORSE ARCHERS shoot from up to 2 hexes away, alone or with the cataphracts, and can't be hurt doing it; they also shoot into a Roman attack on anything near them. Each carries 3 volleys. At the start of the Parthian turn, one within 3 hexes of the camel train fills its quiver again. Take the camels and the arrows stop.", "SHIELDS. Arrows alone at a legion that stood still and didn't fight in its last turn (testudo) lose two columns. But cataphracts charging a legion in testudo gain a column, and charging anyone else in the open gain one too. Roman foot attacking only horse archers lose a column: they ride away.", "WINNING. The Romans score each step that reaches Carrhae and each Parthian step destroyed; the Parthians each Roman step, 2 more for each eagle (a legion destroyed), 3 for Publius and 5 for Crassus. The Parthians must finish 8 VP ahead to win (18 for a clear victory); the Romans win clearly if they are 2 VP ahead themselves. If Publius dies the Romans attack a column worse, and another if Crassus does."];
  $M.HELP = HELP;
  ICON = "carrhae";
  $M.ICON = ICON;
  draw_icon = grognard.icon("carrhae")((p, n) => {
    let i, k, j, x, s, y;
    p.fill("#e8d8a8");
    p.rect(0, $mul(n, 0.6), n, $mul(n, 0.4), "#d4c08a");
    for (let $32 = 0, $32e = 3; $32 < $32e; $32 += 1) {
      i = $32;
      for (let $33 = 0, $33e = 2; $33 < $33e; $33 += 1) {
        j = $33;
        { const $34 = $mul(n, (0.24 + (i * 0.18))), $35 = $mul(n, (0.62 + (j * 0.15)));
          x = $34;
          y = $35;
        }
        p.rect(x, y, $mul(n, 0.15), $mul(n, 0.13), "#a8322a");
        p.rect($add(x, $mul(n, 0.06)), $add(y, $mul(n, 0.04)), $mul(n, 0.03), $mul(n, 0.05), "#f0d478");
      }
    }
    for (let $36 = 0, $36e = 7; $36 < $36e; $36 += 1) {
      k = $36;
      x = $mul(n, (0.1 + (k * 0.12)));
      for (let $37 = 0, $37e = 6; $37 < $37e; $37 += 1) {
        s = $37;
        p.rect($add(x, $mul($mul(s, n), 0.015)), $add($mul(n, (0.1 + ($modn(k, 3) * 0.08))), $mul($mul(s, n), 0.03)), $mul(n, 0.02), $mul(n, 0.02), "#3a2414");
      }
    }
    p.disc($mul(n, 0.82), $mul(n, 0.16), $mul(n, 0.08), "#f4b040");
    return null;
  });
  $M.draw_icon = draw_icon;
}
