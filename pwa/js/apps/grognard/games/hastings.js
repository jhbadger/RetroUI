// Written by tools/port_grognard.py from the Python game hastings: change that instead.
import { $D, $K, $T, $add, $b, $class, $d, $dict, $f, $fmt, $fmt1, $get, $gt, $in, $lt, $modn, $mul, $n, $or, $set, $sub, $super } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, STEP_VP, CRT, WEATHER, WEATHER_TYPES, STANDARD, FEINT, HIGH, PURSUE, LEADERS, _lures, _below, _chase_to, _pursuit, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, SUPPLY, _score, VICTORY, UNIT_TYPES, s_axe, s_bow, ENGLAND, THEGN, FYRD, NORMAN, DUKE, BRETON, FRENCH, unit, huscarls, thegns, fyrd, archers, foot, knights, UNITS, _crest, Duke, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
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
  ID = "hastings";
  $M.ID = ID;
  TITLE = "Hastings";
  $M.TITLE = TITLE;
  SUBTITLE = "Senlac Hill, 14 October 1066";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["October 1066. In January Edward the Confessor died without a son, and the great men of England made Harold Godwinson, earl of Wessex, their king. Across the Channel William, duke of Normandy, says the crown was promised to him, and the Pope agrees.", "In September Harald Hardrada, king of Norway, landed in the north. Harold marched up from London and destroyed his army at Stamford Bridge. Three days later the wind turned, and William's fleet crossed to Pevensey. Harold hurried south again, gathering men on the road.", "On the morning of the 14th the English hold a ridge across the London road, seven miles from Hastings: the housecarls and thegns in front, shield to shield, and the levies of the shires behind them. Below, the duke forms his army in three divisions, archers in front, foot behind them and the knights last. Harold has only to stand. William must break the wall before night."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "no", "name", "Normans", "adj", "Norman", "colour", "#3e5c8e", "ink", "#f0e4c0", "posture", "attack", "about", "Break the shield wall and take the ridge before dark. Let the archers thin it, and when the levies come running down after you, turn the knights on them in the open."]), $d(["id", "en", "name", "English", "adj", "English", "colour", "#a8382c", "ink", "#f4dc90", "posture", "defend", "about", "Hold the ridge until nightfall and keep Harold's standard. Whatever happens, keep the levies in the line: they will run after a beaten enemy if they can."])];
  $M.SIDES = SIDES;
  ORDER = ["no", "en"];
  $M.ORDER = ORDER;
  TURNS = 9;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = ((9 + t) - 1);
    return ["14 Oct 1066", $fmt("%d %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A1", "A1", "EX", "EX", "DR", "D1R"], ["A1", "A1", "EX", "EX", "DR", "D1R", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D2R"], ["A1", "EX", "DR", "D1R", "D1R", "D2R", "D2R"], ["EX", "DR", "D1R", "D1R", "D2R", "D2R", "DE"], ["DR", "D1R", "D1R", "D2R", "D2R", "DE", "DE"]]]);
  $M.CRT = CRT;
  WEATHER = $d([1, "clear", 9, "dusk"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  STANDARD = hexgrid.parse("0804");
  $M.STANDARD = STANDARD;
  FEINT = 4;
  $M.FEINT = FEINT;
  HIGH = 7;
  $M.HIGH = HIGH;
  PURSUE = 3;
  $M.PURSUE = PURSUE;
  LEADERS = ["harold", "gyrth", "leofwine"];
  $M.LEADERS = LEADERS;
  _lures = (e) => {
    let was, out, u;
    was = e.flags.get("nsteps", $d([]));
    out = [];
    for (const $1 of e.alive("no")) {
      u = $1;
      if (!$T(u.attacked)) {
        continue;
      }
      if (($gt(was.get(u.id, u.steps), u.steps) || ((e.turn >= FEINT) && (u.kind === "knight")))) {
        $n.append(out, u);
      }
    }
    return out;
  };
  $M._lures = _lures;
  _below = (e, h) => {
    return !$in(e.board.terrain_name(h), ["crest", "caldbec"]);
  };
  $M._below = _below;
  _chase_to = (e, u, lure) => {
    let best, n, t, d, key;
    best = null;
    for (const $2 of hexgrid.neighbours(lure.hex)) {
      n = $2;
      if ((!($T(e.board.on_map(n))) || $T(e.at(n)) || !($T(_below(e, n))))) {
        continue;
      }
      t = $or(e.board.terrain(n), () => $d([]));
      if (($T(t.get("impassable")) || (t.get("move", $d([])).get("foot") == null))) {
        continue;
      }
      d = hexgrid.distance(u.hex, n);
      key = [d, -$get(n, 1), n];
      if (((best == null) || $lt(key, $get(best, 0)))) {
        best = [key, n];
      }
    }
    return ($T(best) ? $get(best, 1) : null);
  };
  $M._chase_to = _chase_to;
  _pursuit = (e) => {
    let lures, chance, u, near, lords, n, lure, h, old;
    lures = _lures(e);
    if (!$T(lures)) {
      return null;
    }
    chance = (PURSUE + ($T(e.flags.get("harold")) ? 1 : 0));
    for (const $3 of $b.sorted(e.alive("en"), ((u) => u.id), null)) {
      u = $3;
      if ((!($T(u.type.get("rash"))) || $T(u.disabled))) {
        continue;
      }
      near = (($4) => {
        const $r = [];
        let x;
        for (const $5 of $4) {
          x = $5;
          if (!((hexgrid.distance(x.hex, u.hex) === 1))) continue;
          $r.push(x);
        }
        return $r;
      })(lures);
      if (!$T(near)) {
        continue;
      }
      lords = (($6) => {
        const $r = [];
        let x;
        for (const $7 of $6) {
          x = $7;
          if (!(($in(x.id, LEADERS) && (hexgrid.distance(x.hex, u.hex) <= 1)))) continue;
          $r.push(x);
        }
        return $r;
      })(e.alive("en"));
      n = (chance - ($T(lords) ? 1 : 0));
      if ((e.rng.randint(1, 6) > n)) {
        continue;
      }
      lure = $get(near, 0);
      h = _chase_to(e, u, lure);
      if ((h == null)) {
        continue;
      }
      old = u.hex;
      u.hex = h;
      u.disabled = true;
      u.recovering = false;
      e.take(h, "en");
      e.changed();
      $n.append(e.events, ["move", u.id, [old, h]]);
      e.say($fmt("The %s at %s break ranks and run down the hill after the %s! They are out of the line this turn.", [((u.kind === "thegn") ? "thegns" : "levies"), e.place(old), $n.lower(lure.type.get("name", "enemy"))]));
    }
    return null;
  };
  $M._pursuit = _pursuit;
  ON_TURN = (e, side) => {
    if ((side === "no")) {
      $set(e.flags, "nsteps", (($8) => {
        const $r = new $D();
        let u;
        for (const $9 of $8) {
          u = $9;
          $r.set(u.id, u.steps);
        }
        return $r;
      })(e.alive("no")));
      if ((e.turn === 1)) {
        e.say("The trumpets sound, and the duke's archers go forward up the slope.");
      } else if ((e.turn === FEINT)) {
        e.say("The duke has seen the levies run after the Bretons. Now his knights will turn and run on purpose.");
      } else if ((e.turn === HIGH)) {
        e.say("William orders the archers to shoot high, so the arrows fall behind the shields.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("\"Out! Out!\" The English beat their shields and wait.");
      }
      _pursuit(e);
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "harold")) {
      $set(e.flags, "harold", true);
      e.say("Harold is down! The king lies dead beneath his standard, and the English lose heart.");
    } else if ($in(u.id, ["gyrth", "leofwine"])) {
      e.say($fmt1("Earl %s, the king's brother, has fallen.", $n.title(u.id)));
    } else if ((u.id === "william")) {
      $set(e.flags, "william", true);
      e.say("The duke is dead! The Normans falter.");
    } else if ((u.id === "odo")) {
      e.say("Bishop Odo is unhorsed and lost.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, wall;
    out = [];
    wall = (($10) => {
      let u;
      for (const $11 of $10) {
        u = $11;
        if ($T(u.spec.get("wall"))) return true;
      }
      return false;
    })(e.at(target, "en"));
    if ((e.side === "no")) {
      if (($T(wall) && $T(attackers) && (($12) => {
        let u;
        for (const $13 of $12) {
          u = $13;
          if (!((u.kind === "knight"))) return false;
        }
        return true;
      })(attackers))) {
        $n.append(out, [-1, "shield wall"]);
      }
      if (($T(wall) && !$T(attackers) && $T(support) && (e.turn < HIGH))) {
        $n.append(out, [-1, "shields"]);
      }
      if ($T(e.flags.get("william"))) {
        $n.append(out, [-1, "the duke is dead"]);
      }
    } else if ($T(e.flags.get("harold"))) {
      $n.append(out, [-1, "Harold is dead"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["S", "crest", "l", "slope", "k", "hillock", "c", "caldbec"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Rough pasture", "colour", "#9cb46a", "ink", "#7c9450", "edge", "#5e7438"]), "fields", $d(["name", "Stubble", "colour", "#c4b872", "ink", "#a0944e", "edge", "#7e7238"]), "woods", $d(["name", "Woods", "colour", "#5a7a3a", "ink", "#34521e", "edge", "#1e3a12"]), "forest", $d(["name", "The Weald", "colour", "#3a5a2a", "ink", "#20401a", "edge", "#10280a"]), "crest", $d(["name", "Senlac ridge", "colour", "#b8ac6e", "ink", "#8a7a46", "pattern", "hills", "edge", "#6a5a30", "z", 4, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "slope", $d(["name", "The slope", "colour", "#a8b06c", "ink", "#848a4a", "pattern", "hills", "edge", "#646a34", "z", 3, "shift", 0, "open", true, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "caldbec", $d(["name", "Caldbec Hill", "colour", "#b0a46a", "ink", "#867646", "pattern", "hills", "edge", "#665830", "z", 3, "shift", 0, "open", false, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "hills", $d(["name", "Telham Hill", "colour", "#b4a86e", "ink", "#887a4a"]), "hillock", $d(["name", "The hillock", "colour", "#b0a468", "ink", "#867646", "pattern", "hills", "edge", "#665830", "z", 3, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "rough", $d(["name", "Steep ground", "colour", "#9a906a", "ink", "#6a6046"]), "marsh", $d(["name", "Boggy valley", "colour", "#7e9c76", "ink", "#4a7a9a", "edge", "#3e6a6a"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["FF:.:.....:.:.FFF", "F.:.:...:..:..:FF", "Ff.:ccccccccc.:fF", "Fr.SSSSSSSSSSS.rF", "FrlllllllllllllrF", "fmm...........mmf", "fm.............mf", "mm.:.....:.....mm", "f..:..k....:...ff", "f.:.....:......:f", ".:..:..:...:..:..", ".f.:.hhhhhh..:.f.", "ff..hhhhhhhh.:.ff", "ff.:hhhhhhhhh..ff"];
  $M.MAP = MAP;
  ROADS = [["road", ["0914", "0901"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0804", "Harold's standard", "0901", "London road", "0914", "to Hastings", "0709", "The hillock", "0713", "Telham Hill", "0503", "Caldbec Hill", "1205", "The slope", "0206", "Marsh", "1607", "Marsh"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0804", $dict($d(["name", "Harold's standard", "vp", 8, "owner", "en", "stand", true, "shift", -1, "works", "the king's household"]), $d(["for", "no"])), "0404", $dict($d(["name", "West of the ridge", "vp", 2, "owner", "en"]), $d(["for", "no"])), "1404", $dict($d(["name", "East of the ridge", "vp", 2, "owner", "en"]), $d(["for", "no"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["no", $dict($d(["from", ["S"], "range", 12])), "en", $dict($d(["from", ["N"], "range", 12]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Normans %d VP, English %d.", [e.vp("no"), e.vp("en")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let taken, dead;
    taken = (e.control.get(STANDARD) === "no");
    dead = $T(e.flags.get("harold"));
    if (($T(taken) && $T(dead))) {
      return ["no", $fmt1("Norman victory. %s Harold lies dead beneath his standard, and the duke will be crowned in Westminster at Christmas.", _score(e))];
    }
    if ($T(taken)) {
      return ["no", $fmt1("Norman marginal victory. %s The standard is taken, but Harold has got away to raise another army.", _score(e))];
    }
    if ($T(dead)) {
      return ["no", $fmt1("Norman marginal victory. %s Harold is dead, and though his housecarls hold the standard till dark, England has no king.", _score(e))];
    }
    if ($gt(e.vp("no"), e.vp("en"))) {
      return ["en", $fmt1("English marginal victory. %s The wall holds till nightfall, and the duke must think again.", _score(e))];
    }
    return ["en", $fmt1("English victory. %s The Normans are thrown back down the hill, and the duke rides for his ships.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["huscarl", $d(["name", "Housecarls", "symbol", "axe", "move", "foot", "at", true, "fight", "swords", "fate", "falls where it stood"]), "thegn", $d(["name", "Thegns", "symbol", "infantry", "move", "foot", "at", true, "rash", true]), "fyrd", $d(["name", "Levies of the fyrd", "symbol", "infantry", "move", "foot", "rash", true, "fate", "is cut down"]), "foot", $d(["name", "Foot", "symbol", "infantry", "move", "foot"]), "knight", $d(["name", "Knights", "symbol", "horse", "move", "track", "armor", true, "spot", 3, "sound", "hooves", "fate", "is unhorsed"]), "archer", $d(["name", "Archers", "symbol", "bow", "move", "foot", "zoc", false, "support", true, "fight", "bow", "fate", "is ridden down"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_axe = grognard.symbol("axe")((p, x, y, w, h, c) => {
    let bx, by, r, i;
    p.line((x + 1), ($add(y, h) - 1), ($add(x, w) - 2), y, c);
    { const $14 = $add(x, $mul(w, 0.62)), $15 = $add(y, $mul(h, 0.1));
      bx = $14;
      by = $15;
    }
    r = Math.max(2, Math.floor(h / 3));
    for (let $16 = 0, $16e = (r + 1); $16 < $16e; $16 += 1) {
      i = $16;
      p.line((bx + (i * 0.5)), (by + i), (bx + r), (by + (i * 0.6)), c);
    }
    return null;
  });
  $M.s_axe = s_axe;
  s_bow = grognard.symbol("bow")((p, x, y, w, h, c) => {
    let cx, cy, r, i, dx;
    { const $17 = $add(x, $mul(w, 0.4)), $18 = (y + ((h - 1) / 2));
      cx = $17;
      cy = $18;
    }
    r = Math.max(2, (Math.floor(h / 2) - 1));
    p.line(cx, (cy - r), cx, (cy + r), c);
    for (let $19 = 0, $19e = (r + 1); $19 < $19e; $19 += 1) {
      i = $19;
      dx = Math.trunc($b.round((Math.pow(((r * r) - (i * i)), 0.5) * 0.7)));
      p.set((cx + dx), (cy - i), c);
      p.set((cx + dx), (cy + i), c);
    }
    p.line((cx - 1), cy, ($add(x, w) - 1), cy, c);
    return null;
  });
  $M.s_bow = s_bow;
  $set(counters.PICTURES, "axe", [".......###.", "......####.", ".....#####.", "....#.###..", "...#.......", "..#........", ".#.........", "#.........."]);
  $set(counters.PICTURES, "bow", ["...#.......", "...##......", "...#.#.....", "##########.", "...#.#.....", "...##......", "...#.......", "..........."]);
  ENGLAND = "#a8382c";
  $M.ENGLAND = ENGLAND;
  THEGN = "#b44a3a";
  $M.THEGN = THEGN;
  FYRD = "#c06a52";
  $M.FYRD = FYRD;
  NORMAN = "#3e5c8e";
  $M.NORMAN = NORMAN;
  DUKE = "#2e4a7e";
  $M.DUKE = DUKE;
  BRETON = "#4e7a8a";
  $M.BRETON = BRETON;
  FRENCH = "#5a6aa2";
  $M.FRENCH = FRENCH;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  huscarls = $f((uid, a, d, hx, long, formation, steps = 3, kw = new $D()) => {
    return $K(unit, null, [uid, "en", "huscarl", a, d, 2, hx, long, ENGLAND, formation], {steps: steps, wall: true}, kw);
  }, ["uid", "a", "d", "hx", "long", "formation", "steps"], true);
  $M.huscarls = huscarls;
  thegns = (n, hx) => {
    return $K(unit, null, [$fmt1("thegn%d", n), "en", "thegn", 4, 4, 2, hx, "Thegns of the shires, in mail", THEGN, "The select fyrd"], {wall: true, name: $fmt1("THEGN%d", n)});
  };
  $M.thegns = thegns;
  fyrd = $f((n, hx, kw = new $D()) => {
    return $K(unit, null, [$fmt1("fyrd%d", n), "en", "fyrd", 3, 3, 3, hx, $n.pop(kw, "long", "Levies of the fyrd: farmers with spears"), FYRD, "The fyrd"], {name: $fmt1("FYRD%d", n)}, kw);
  }, ["n", "hx"], true);
  $M.fyrd = fyrd;
  archers = (uid, hx, long, colour, formation, name) => {
    return $K(unit, null, [uid, "no", "archer", 3, 1, 3, hx, long, colour, formation], {steps: 1, range: 2, size: "II", name: name});
  };
  $M.archers = archers;
  foot = $f((uid, hx, long, colour, formation, name, a = 4, d = 3) => {
    return $K(unit, null, [uid, "no", "foot", a, d, 3, hx, long, colour, formation], {name: name});
  }, ["uid", "hx", "long", "colour", "formation", "name", "a", "d"]);
  $M.foot = foot;
  knights = $f((uid, a, d, hx, long, colour, formation, name, kw = new $D()) => {
    return $K(unit, null, [uid, "no", "knight", a, d, 5, hx, long, colour, formation], {name: name}, kw);
  }, ["uid", "a", "d", "hx", "long", "colour", "formation", "name"], true);
  $M.knights = knights;
  UNITS = [$K(huscarls, null, ["harold", 6, 7, "0804", "Harold Godwinson and his household", "The king's household"], {vp: 6, name: "HAROLD", size: "X"}), $K(huscarls, null, ["gyrth", 5, 6, "0604", "Earl Gyrth and his housecarls", "The king's household"], {vp: 3, name: "GYRTH"}), $K(huscarls, null, ["leofwine", 5, 6, "1004", "Earl Leofwine and his housecarls", "The king's household"], {vp: 3, name: "LEOFWN"}), $K(huscarls, null, ["hus1", 5, 6, "0804", "The king's housecarls", "The king's household"], {name: "HUSCL1"}), $K(huscarls, null, ["hus2", 5, 6, "0704", "The king's housecarls", "The king's household"], {name: "HUSCL2"}), thegns(1, "0504"), thegns(2, "0904"), thegns(3, "1204"), fyrd(1, "0404"), fyrd(2, "0604"), fyrd(3, "1104"), fyrd(4, "1304"), fyrd(5, "1404"), fyrd(6, "0703"), $K(fyrd, null, [7, null], {long: "Men of the shires, late on the road", arrive: 3, at: ["0901", "0801", "1001"]}), archers("bre_a", "0407", "Breton archers", BRETON, "Bretons", "BR ARC"), foot("bre_f", "0408", "Breton foot", BRETON, "Bretons", "BR FT"), knights("bre_k", 5, 3, "0409", "Breton knights under Alan the Red", BRETON, "Bretons", "BR KN"), archers("nor_a1", "0707", "Norman archers", NORMAN, "Normans", "ARCH1"), archers("nor_a2", "0907", "Norman crossbowmen", NORMAN, "Normans", "XBOW"), $K(foot, null, ["nor_f1", "0708", "Norman foot", NORMAN, "Normans", "FOOT1"], {a: 5, d: 4}), $K(foot, null, ["nor_f2", "0908", "Norman foot", NORMAN, "Normans", "FOOT2"], {a: 5, d: 4}), knights("nor_k1", 6, 3, "0709", "Norman knights", NORMAN, "Normans", "KNTS1"), knights("nor_k2", 6, 3, "0909", "Norman knights", NORMAN, "Normans", "KNTS2"), $K(knights, null, ["william", 6, 4, "0809", "Duke William and his household", DUKE, "The duke", "WILLM"], {vp: 6, size: "X"}), $K(knights, null, ["odo", 4, 3, "0810", "Bishop Odo of Bayeux, with a club", DUKE, "The duke", "ODO"], {vp: 2, size: "II", steps: 1}), archers("fr_a", "1207", "French and Flemish archers", FRENCH, "French", "FR ARC"), foot("fr_f", "1208", "French and Flemish foot", FRENCH, "French", "FR FT"), knights("fr_k", 5, 3, "1209", "French knights under Eustace of Boulogne", FRENCH, "French", "FR KN")];
  $M.UNITS = UNITS;
  _crest = (e, h) => {
    return ((h != null) && (e.board.terrain_name(h) === "crest"));
  };
  $M._crest = _crest;
  Duke = $class("Duke", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e;
      s = $super(Duke, "score").call(self, u, h);
      e = self.e;
      if ((self.side === "en")) {
        if ($T(_crest(e, h))) {
          s = (s + 8);
        } else if ($T(_crest(e, u.hex))) {
          s = (s - 8);
        }
      } else if (!$T(u.supports)) {
        s = $sub(s, $mul(hexgrid.distance(h, STANDARD), 1.0));
        if ((($20) => {
          let n;
          for (const $21 of $20) {
            n = $21;
            if (($T(_crest(e, n)) && $T(e.at(n, "en")))) return true;
          }
          return false;
        })(hexgrid.neighbours(h))) {
          s = (s + 7);
        }
      }
      return s;
    },
  });
  $M.Duke = Duke;
  AI_CLASS = Duke;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1a1a1e", "panel", "#2a2a30", "light", "#74707e", "dark", "#08080a", "accent", "#e8c070", "button", "#4a4658", "button_hi", "#948ea8", "button_lo", "#1a1a1e", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE BATTLE. The Normans move first. The English stand on the crest of the ridge, which costs 2 to climb (3 for horses) and gives the defenders a column. The slope below it is open ground. The valley is boggy at both ends, where horses can't go. Nine turns of an hour, until dusk; both armies are in full view. Round Harold's standard the king's household gives the defenders another column, and never gives ground: driven back, they lose a step instead.", "THE SHIELD WALL. Housecarls and thegns stand shield to shield: knights get no shock against them even in the open, knights alone lose a column attacking them, and so do archers shooting alone, until 3 PM, when William orders them to shoot high. Archers shoot from 2 hexes and can't be hurt doing it.", "THE LEVIES. At the start of the English turn, each unit of thegns or levies next to a Norman unit that attacked and lost a step runs down after it one time in two (one in three if Harold or an earl is next to it, two in three if Harold is dead). From noon on, any knights that attacked will do: they run away on purpose. Those that run are out of the line, can't move or fight that turn, and stand in the open, where knights attacking levies gain a column.", "WINNING. The Normans score Harold's standard (8) and each end of the ridge (2) if they hold them at the end, every English step destroyed, Harold 6 more and his brothers 3. The English score every Norman step, William 6 more and Odo 2. But the day turns on the standard and the king: the standard in Norman hands at the end and Harold dead is a Norman victory, either one a marginal one. Otherwise the English win, clearly if the Normans aren't ahead on points. If Harold dies the English attack a column worse; if William does, the Normans."];
  $M.HELP = HELP;
  ICON = "hastings";
  $M.ICON = ICON;
  draw_icon = grognard.icon("hastings")((p, n) => {
    let k, x, s;
    p.fill("#c8d4e0");
    p.rect(0, $mul(n, 0.55), n, $mul(n, 0.45), "#7e9a4e");
    p.disc($mul(n, 0.5), $mul(n, 1.6), $mul(n, 1.05), "#94a85e");
    p.line($mul(n, 0.5), $mul(n, 0.1), $mul(n, 0.5), $mul(n, 0.55), "#4a3420", Math.max(1, Math.floor(n / 40)));
    p.rect($mul(n, 0.5), $mul(n, 0.1), $mul(n, 0.26), $mul(n, 0.16), "#d8b040");
    p.disc($mul(n, 0.7), $mul(n, 0.18), $mul(n, 0.05), "#a8382c");
    for (let $22 = 0, $22e = 6; $22 < $22e; $22 += 1) {
      k = $22;
      x = $mul(n, (0.1 + (k * 0.16)));
      p.disc(x, $mul(n, 0.6), $mul(n, 0.085), "#a8382c");
      p.disc(x, $mul(n, 0.6), $mul(n, 0.03), "#f4dc90");
    }
    for (let $23 = 0, $23e = 4; $23 < $23e; $23 += 1) {
      k = $23;
      x = $mul(n, (0.12 + (k * 0.22)));
      for (let $24 = 0, $24e = 5; $24 < $24e; $24 += 1) {
        s = $24;
        p.rect($add(x, $mul($mul(s, n), 0.012)), $add($mul(n, 0.18), $mul($mul(s, n), 0.03)), $mul(n, 0.02), $mul(n, 0.02), "#2a2018");
      }
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
