// Written by tools/port_grognard.py from the Python game itter: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $getattr, $in, $min2, $modn, $mul, $n, $set, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, WEATHER, WEATHER_TYPES, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, CRT, LINE, RELIEF, EIGHTY_EIGHT, JENNY, BOROTRA, LEADERS, PRISONERS, RELIEF_UNITS, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, CAN_SUPPORT, ENTER_COST, LEGEND, TERRAIN, MAP, COLS, ROWS, _hexes, CASTLE, KEEP, GATE, APPROACH, _sides, _OUTSIDE, HEXSIDES, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, EXITS, SUPPLY, _score, VICTORY, WIN, WIN_BIG, UNIT_TYPES, s_notables, s_runner, US, US2, WH, FR, SS, SS2, SSG, unit, ss, EAST, SOUTH, WEST, UNITS, Lee, AI_CLASS, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  hexgrid = $req("hexgrid");
  $M.ai = ai;
  $M.hexgrid = hexgrid;
  ID = "itter";
  $M.ID = ID;
  TITLE = "Castle Itter";
  $M.TITLE = TITLE;
  SUBTITLE = "Tyrol, 5 May 1945";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["The Tyrol, the fourth of May 1945. Hitler has been dead five days. Schloss Itter, a castle on a crag above the Brixental, has been a prison for two years, its inmates the most valuable hostages the Reich has: two former prime ministers of France, Paul Reynaud and Edouard Daladier, two former commanders-in-chief, Generals Weygand and Gamelin, the tennis champion Jean Borotra, the trade unionist Léon Jouhaux, and de Gaulle's sister.", "That morning the SS guards ran. The prisoners sent the castle's Yugoslav handyman for help, and he found Major Josef Gangl, a Wehrmacht officer gone over to the Austrian resistance, in Wörgl. Gangl found the Americans: Lieutenant Jack Lee of the 23rd Tank Battalion, who came up the valley in his Sherman, Besotten Jenny, with a handful of his men. Gangl's own soldiers came with them, and SS-Hauptsturmführer Schrader, on leave in the village, joined them.", "Lee posts Jenny at the gate and tells the French to keep their heads down. They don't. Before dawn on the fifth the woods round the castle are full of Waffen-SS, men of the 17th SS Panzergrenadier Division, come to shoot the prisoners and the traitors with them. The relief, the 142nd Infantry, is somewhere down the valley."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "ss", "name", "SS", "adj", "SS", "colour", "#6a6e5a", "ink", "#f0ecd8", "flag", "cross", "posture", "attack", "singular", true, "about", "Break into the castle, take the keep and the prisoners before the Americans come up the valley."]), $d(["id", "al", "name", "Defenders", "adj", "Allied", "colour", "#7a8a5a", "ink", "#101010", "flag", "star", "posture", "defend", "about", "Lee's tankers, Gangl's Wehrmacht men and the French: hold the walls until the relief arrives, and keep the prisoners alive."])];
  $M.SIDES = SIDES;
  ORDER = ["ss", "al"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = (4 + t);
    return ["5 May 1945", $fmt("%d:00 %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  WEATHER = $d([1, "dawn", 2, "day"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dawn", $d(["name", "Dawn", "icon", "fog", "air", false]), "day", $d(["name", "Clear", "icon", "sun", "air", false])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "gun";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A2", "A1", "A1", "A1", "EX", "EX"], ["A2", "A1", "A1", "A1", "EX", "EX", "DR"], ["A1", "A1", "EX", "EX", "EX", "DR", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D1R"], ["EX", "DR", "DR", "D1R", "D1R", "D2R", "D2R"], ["DR", "D1R", "D1R", "D2R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  LINE = 6;
  $M.LINE = LINE;
  RELIEF = 12;
  $M.RELIEF = RELIEF;
  EIGHTY_EIGHT = "flak";
  $M.EIGHTY_EIGHT = EIGHTY_EIGHT;
  JENNY = "jenny";
  $M.JENNY = JENNY;
  BOROTRA = "borotra";
  $M.BOROTRA = BOROTRA;
  LEADERS = ["lee", "gangl"];
  $M.LEADERS = LEADERS;
  PRISONERS = ["statesmen", "generals"];
  $M.PRISONERS = PRISONERS;
  RELIEF_UNITS = ["142a", "142b", "142t", "mayr"];
  $M.RELIEF_UNITS = RELIEF_UNITS;
  ON_TURN = (e, side) => {
    let f, jenny, gun, soon, uid;
    f = e.flags;
    if ((side === "ss")) {
      if ((e.turn === 1)) {
        e.say("Shots from the woods. The SS have come for the prisoners.");
      }
      if ((e.turn === LINE)) {
        e.say("The telephone goes dead in the middle of a call to the 142nd Infantry. Jean Borotra offers to go over the wall and fetch them.");
      }
      { const $1 = $get(e.units, JENNY), $2 = $get(e.units, EIGHTY_EIGHT);
        jenny = $1;
        gun = $2;
      }
      if (($T($attr(jenny, "alive")) && $T($attr(gun, "alive")) && (hexgrid.distance(jenny.hex, gun.hex) <= (gun.range + 1)))) {
        if ((e.rng.randint(1, 6) <= 2)) {
          e.say("The 88 finds Besotten Jenny.");
          e.take_losses([jenny], 1);
        } else {
          e.say("An 88 shell bursts by Besotten Jenny.");
        }
      }
    } else {
      if (($T(e.exited.get("al")) && !($T(f.get("guided"))))) {
        $set(f, "guided", true);
        soon = Math.max((e.turn + 1), (RELIEF - 1));
        for (const $3 of RELIEF_UNITS) {
          uid = $3;
          $get(e.units, uid).arrive = $min2($get(e.units, uid).arrive, soon);
        }
        e.say("Borotra has got through. He meets the relief column on the road, borrows a uniform and a rifle, and leads them back up the valley.");
      }
      if ((e.turn === RELIEF)) {
        e.say("Four o'clock. Shermans and infantry of the 142nd come round the bend below the village.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ($eq(u.id, JENNY)) {
      e.say("Besotten Jenny burns at the gate. Her crew gets out and goes up on the walls.");
    } else if ((u.id === "gangl")) {
      e.say("Major Gangl is shot by a sniper pulling Paul Reynaud out of the line of fire.");
    } else if ((u.id === "lee")) {
      e.say("Lieutenant Lee is down.");
    } else if ($in(u.id, PRISONERS)) {
      e.say($fmt1("The SS have reached %s.", u.long));
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (($T(attackers) && ($get(e.weather(), "id") === "dawn"))) {
      $n.append(out, [-1, "half light"]);
    }
    if ((e.side === "ss")) {
      if ((($4) => {
        let u;
        for (const $5 of $4) {
          u = $5;
          if ($in(u.id, LEADERS)) return true;
        }
        return false;
      })(e.at(target, "al"))) {
        $n.append(out, [-1, "officers"]);
      }
    } else if (((($6) => {
      let u;
      for (const $7 of $6) {
        u = $7;
        if ($in(u.id, LEADERS)) return true;
      }
      return false;
    })(attackers) && ($b.len(attackers) > 1))) {
      $n.append(out, [1, "officers"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  CAN_SUPPORT = (e, u) => {
    return !(($eq(u.id, EIGHTY_EIGHT) && $T($attr($get(e.units, JENNY), "alive"))));
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  ENTER_COST = (e, unit, a, b, cost) => {
    if (($getattr(unit, "kind", null) === "notables")) {
      return null;
    }
    return cost;
  };
  $M.ENTER_COST = ENTER_COST;
  LEGEND = $d(["K", "keep", "c", "court", "G", "gatehouse", "R", "crag", "a", "approach"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Meadow", "colour", "#9cba6a", "ink", "#7c9c50", "edge", "#5e7e3c"]), "fields", $d(["name", "Hay fields", "colour", "#b4c070", "ink", "#94a456", "edge", "#768640"]), "woods", $d(["name", "Woods", "colour", "#4a7036", "ink", "#2c4c20"]), "forest", $d(["name", "Mountain forest", "colour", "#2e5426", "ink", "#183616"]), "hills", $d(["name", "Alpine slope", "colour", "#a8a272", "ink", "#7a744a", "edge", "#5a5432"]), "town", $d(["name", "Itter", "colour", "#c0b49c", "ink", "#8a4030"]), "crag", $d(["name", "The crag", "colour", "#9a927a", "ink", "#5e5644", "pattern", "rough", "edge", "#3e382c", "z", 4, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "track", null, "wheel", null])]), "approach", $d(["name", "Gate approach", "colour", "#b0a888", "ink", "#8a8266", "pattern", "grass", "edge", "#5e5844", "z", 2, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "gatehouse", $d(["name", "Gatehouse", "colour", "#b8ac94", "ink", "#6a5e4c", "pattern", "town", "edge", "#3a3226", "z", 8, "shift", -1, "open", false, "los", true, "stand", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "court", $d(["name", "Courtyard", "colour", "#c4b898", "ink", "#a49876", "pattern", "grass", "edge", "#6a5e48", "z", 3, "shift", 0, "open", false, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "keep", $d(["name", "The keep", "colour", "#c8bca0", "ink", "#7a5a3a", "pattern", "city", "edge", "#3a2e22", "z", 9, "shift", -1, "open", false, "los", true, "stand", true, "move", $d(["foot", 1, "track", null, "wheel", null])])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["hh..::.t:..ffFFF", "h..::.tt:..fFFFh", "..::...::.ffFFhh", ".:..:..:..fFFhhF", ":..:.RRRRR.fFhhF", "..:..aGcKR..ffhF", ".:..:RRcKR.f.fFF", "..:...RRRRhhffFF", ":.:..:....hhfFFF", "..:.:..:.:..ffFF", "ff....ff..fffFFF", "FFff..FFffFFFFFF"];
  $M.MAP = MAP;
  { const $8 = $b.len($get(MAP, 0)), $9 = $b.len(MAP);
    COLS = $8;
    ROWS = $9;
  }
  $M.COLS = COLS;
  $M.ROWS = ROWS;
  _hexes = (chars) => {
    return (($10) => {
      const $r = new $S();
      let r, row, c, ch;
      for (const $11 of $10) {
        const $12 = $u($11);
        r = $12[0];
        row = $12[1];
        { let $13n = 0; for (const $13 of row) {
          c = $13n++;
          ch = $13;
          if (!$in(ch, chars)) continue;
          $r.add([c, r]);
        } }
      }
      return $r;
    })($b.enumerate(MAP));
  };
  $M._hexes = _hexes;
  CASTLE = _hexes("KcG");
  $M.CASTLE = CASTLE;
  KEEP = $b.sorted(_hexes("K"), null, null);
  $M.KEEP = KEEP;
  GATE = $get($b.sorted(_hexes("G"), null, null), 0);
  $M.GATE = GATE;
  APPROACH = $get($b.sorted(_hexes("a"), null, null), 0);
  $M.APPROACH = APPROACH;
  _sides = (a_set, b_set) => {
    let out, a, n;
    out = [];
    for (const $14 of $b.sorted(a_set, null, null)) {
      a = $14;
      for (const $15 of hexgrid.neighbours(a)) {
        n = $15;
        if (($in(n, b_set) && (($16) => (0 <= $16) && ($16 < COLS))($get(n, 0)) && (($17) => (0 <= $17) && ($17 < ROWS))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid(a), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._sides = _sides;
  _OUTSIDE = $sub((() => {
    const $r = new $S();
    let r, c;
    for (let $19 = 0, $19e = ROWS; $19 < $19e; $19 += 1) {
      r = $19;
      for (let $20 = 0, $20e = COLS; $20 < $20e; $20 += 1) {
        c = $20;
        $r.add([c, r]);
      }
    }
    return $r;
  })(), CASTLE);
  $M._OUTSIDE = _OUTSIDE;
  HEXSIDES = $d(["castle", $d(["name", "Castle wall", "colour", "#d8d0b8", "width", 3, "cost", $d(["foot", 2, "track", null, "wheel", null]), "halve", false, "shift", -1]), "gate", $d(["name", "Gate", "colour", "#6a4a2a", "width", 2, "cost", $d(["foot", 0, "track", 0, "wheel", 0]), "halve", false, "shift", -1])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["castle", _sides(CASTLE, $sub(_OUTSIDE, new $S([APPROACH])))], ["gate", _sides(new $S([GATE]), new $S([APPROACH]))]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["0104", "0506", "0606"]], ["road", ["0506", "0702", "0801"]], ["trail", ["0801", "1301", "1601"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0906", "Keep", "0806", "Courtyard", "0706", "Gatehouse", "0802", "Itter", "0104", "to Wörgl", "1601", "to Hopfgarten", "1108", "Schatzberg", "0709", "Brixental"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0906", $dict($d(["name", "Keep", "vp", 8, "owner", "al"]), $d(["for", "ss"])), "0907", $dict($d(["name", "Keep, south rooms", "vp", 4, "owner", "al"]), $d(["for", "ss"])), "0806", $dict($d(["name", "Courtyard", "vp", 3, "owner", "al"]), $d(["for", "ss"])), "0706", $dict($d(["name", "Gatehouse", "vp", 3, "owner", "al"]), $d(["for", "ss"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = $d(["ss", 1, "al", 1]);
  $M.STEP_VP = STEP_VP;
  EXITS = $d(["al", $d(["hexes", ["W"], "vp", 1, "types", ["runner"]])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["ss", $dict($d(["from", ["E", "S"], "range", 20])), "al", $dict($d(["from", ["0906", "W"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("SS %d VP, defenders %d.", [e.vp("ss"), e.vp("al")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let ss, al, m, keep, gone;
    { const $21 = e.vp("ss"), $22 = e.vp("al");
      ss = $21;
      al = $22;
    }
    m = $sub(al, ss);
    keep = (e.control.get($get(KEEP, 0)) === "ss");
    gone = $b.sum((($23) => {
      const $r = [];
      let p;
      for (const $24 of $23) {
        p = $24;
        if (!(!($T($attr($get(e.units, p), "alive"))))) continue;
        $r.push(1);
      }
      return $r;
    })(PRISONERS));
    if (($T(keep) || (gone === $b.len(PRISONERS)))) {
      return ["ss", $fmt1("SS victory. %s The keep is taken and the prisoners shot; the Americans come up the road too late.", _score(e))];
    }
    if ((m < -WIN)) {
      return ["ss", $fmt1("SS marginal victory. %s The keep holds, but the castle is a ruin, its defenders few, and the SS slip away into the mountains.", _score(e))];
    }
    if (((m < WIN_BIG) || $T(gone))) {
      return ["al", $fmt1("Allied marginal victory. %s The keep holds, only just.", _score(e))];
    }
    return ["al", $fmt1("Allied victory. %s The castle holds and the SS are marched away. Reynaud and Daladier are on their way home, and still not speaking to each other.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  WIN = 8;
  $M.WIN = WIN;
  WIN_BIG = 0;
  $M.WIN_BIG = WIN_BIG;
  UNIT_TYPES = $d(["leader", $d(["name", "Officer", "symbol", "hq", "move", "foot", "zoc", false, "stack", 0, "fate", "is killed"]), "notables", $d(["name", "Prisoners", "symbol", "notables", "move", "foot", "zoc", false, "under", true, "stack", 0, "fate", "are shot"]), "runner", $d(["name", "Runner", "symbol", "runner", "move", "foot", "zoc", false, "stack", 0, "fate", "is caught"]), "grenadier", $d(["name", "Panzergrenadiers", "symbol", "infantry", "move", "foot", "at", true]), "flak", $d(["name", "88 mm gun", "symbol", "artillery", "move", "wheel", "zoc", false, "support", true, "at", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_notables = grognard.symbol("notables")((p, x, y, w, h, c) => {
    let cx, cy, r;
    { const $25 = (x + ((w - 1) / 2)), $26 = (y + ((h - 1) / 2));
      cx = $25;
      cy = $26;
    }
    r = Math.max(2, (Math.floor($min2(w, h) / 2) - 1));
    p.line(cx, (cy - r), cx, (cy + r), c);
    p.line((cx - (r * 0.5)), (cy - (r * 0.5)), (cx + (r * 0.5)), (cy - (r * 0.5)), c);
    p.line((cx - (r * 0.8)), cy, (cx + (r * 0.8)), cy, c);
    return null;
  });
  $M.s_notables = s_notables;
  s_runner = grognard.symbol("runner")((p, x, y, w, h, c) => {
    let cx, cy;
    { const $27 = (x + ((w - 1) / 2)), $28 = (y + ((h - 1) / 2));
      cx = $27;
      cy = $28;
    }
    p.oval(cx, (cy - $mul(h, 0.15)), Math.max(1.5, (w / 5)), Math.max(2, (h / 4)), c);
    p.line(cx, (cy + $mul(h, 0.1)), cx, ($add(y, h) - 1), c);
    return null;
  });
  $M.s_runner = s_runner;
  US = "#7a8a5a";
  $M.US = US;
  US2 = "#86965e";
  $M.US2 = US2;
  WH = "#8a9088";
  $M.WH = WH;
  FR = "#5a6aa8";
  $M.FR = FR;
  SS = "#6a6e5a";
  $M.SS = SS;
  SS2 = "#5e624e";
  $M.SS2 = SS2;
  SSG = "#76786a";
  $M.SSG = SSG;
  unit = $f((uid, side, kind, a, d, hx, formation, colour, long, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "***"), "a", a, "d", d, "m", $n.pop(kw, "m", 3), "steps", steps, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "hx", "formation", "colour", "long", "steps"], true);
  $M.unit = unit;
  ss = $f((uid, hx, name, long, a = 3, d = 2, steps = 3, arrive = null, at = null, colour = SS, kw = new $D()) => {
    return $K(unit, null, [uid, "ss", "grenadier", a, d, hx, "17th SS Panzergrenadier Division", colour, long], {steps: steps, m: 4, size: "I", name: name, arrive: arrive, at: at}, kw);
  }, ["uid", "hx", "name", "long", "a", "d", "steps", "arrive", "at", "colour"], true);
  $M.ss = ss;
  EAST = ["1605", "1606", "1607", "1604"];
  $M.EAST = EAST;
  SOUTH = ["0812", "0912", "0712", "1012"];
  $M.SOUTH = SOUTH;
  WEST = ["0104", "0103", "0105", "0203"];
  $M.WEST = WEST;
  UNITS = [$K(unit, null, [JENNY, "al", "armor", 5, 4, "0606", "23rd Tank Battalion", US, "Sherman \"Besotten Jenny\", 23rd Tank Battalion, 12th Armored Division"], {name: "JENNY", m: 4, vp: 3}), $K(unit, null, ["tankers", "al", "infantry", 3, 4, "0806", "23rd Tank Battalion", US2, "Lee's tank crews and riflemen, with a .30 cal off the Sherman"], {name: "LEE MEN", steps: 3}), $K(unit, null, ["gangls", "al", "infantry", 3, 4, "0706", "Austrian resistance", WH, "Major Gangl's soldiers, Wehrmacht men fighting for the Americans"], {name: "GANGL MEN", steps: 3}), $K(unit, null, ["wehr2", "al", "infantry", 2, 4, "0807", "Austrian resistance", WH, "The rest of Gangl's men, with a machine gun on the wall"], {name: "WH MG"}), $K(unit, null, ["schrader", "al", "infantry", 2, 2, "0907", "Waffen-SS", SSG, "SS-Hauptsturmführer Kurt-Siegfried Schrader, who changed sides"], {steps: 1, name: "SCHRADER"}), $K(unit, null, ["french", "al", "infantry", 1, 2, "0906", "The prisoners", FR, "Reynaud, Daladier and Borotra at the windows with rifles"], {steps: 1, name: "FRENCH"}), $K(unit, null, ["lee", "al", "leader", 1, 1, "0806", "23rd Tank Battalion", US, "Lieutenant John C. \"Jack\" Lee Jr., 23rd Tank Battalion"], {steps: 1, name: "LEE", size: "", vp: 3}), $K(unit, null, ["gangl", "al", "leader", 1, 1, "0706", "Austrian resistance", WH, "Major Josef \"Sepp\" Gangl, Wehrmacht and Austrian resistance"], {steps: 1, name: "GANGL", size: "", vp: 2}), $K(unit, null, ["statesmen", "al", "notables", 0, 1, "0906", "The prisoners", FR, "The statesmen: Reynaud, Daladier, Jouhaux, Clemenceau and de Gaulle's sister"], {steps: 1, name: "STATES", size: "", m: 0, vp: 5}), $K(unit, null, ["generals", "al", "notables", 0, 1, "0907", "The prisoners", FR, "The generals: Weygand and Gamelin, and Colonel de La Rocque"], {steps: 1, name: "GENERALS", size: "", m: 0, vp: 4}), $K(unit, null, [BOROTRA, "al", "runner", 0, 1, null, "The prisoners", FR, "Jean Borotra, the Bounding Basque of Wimbledon"], {steps: 1, name: "BOROTRA", size: "", m: 5, arrive: LINE, at: ["0806", "0807", "0706"]}), $K(unit, null, ["142a", "al", "infantry", 5, 4, null, "142nd Infantry", US2, "A company of the 142nd Infantry Regiment, 36th Division"], {size: "I", name: "142/A", steps: 3, m: 4, arrive: RELIEF, at: WEST, posture: "attack"}), $K(unit, null, ["142b", "al", "infantry", 5, 4, null, "142nd Infantry", US2, "Another company of the 142nd Infantry Regiment"], {size: "I", name: "142/B", steps: 3, m: 4, arrive: RELIEF, at: WEST, posture: "attack"}), $K(unit, null, ["142t", "al", "armor", 6, 4, null, "142nd Infantry", US, "Shermans of the 36th Division, with Lee's other tank"], {size: "***", name: "SHERMANS", m: 6, arrive: RELIEF, at: WEST, posture: "attack"}), $K(unit, null, ["mayr", "al", "infantry", 2, 2, null, "Austrian resistance", WH, "Alois Mayr's Austrian resistance fighters from Wörgl"], {size: "***", name: "MAYR", steps: 1, m: 4, arrive: RELIEF, at: ["0203", "0102"], posture: "attack"}), ss("ss1", "1206", "SS 1", "Waffen-SS, first group, in the woods east of the castle"), ss("ss2", "1204", "SS 2", "Waffen-SS, second group, by the Hopfgarten trail"), ss("ss3", "1109", "SS 3", "Waffen-SS, third group, below the crag"), $K(ss, null, ["ss4", null, "SS 4", "Waffen-SS, fourth group"], {arrive: 2, at: EAST, colour: SS2}), $K(ss, null, ["ss5", null, "SS 5", "Waffen-SS, fifth group"], {arrive: 3, at: SOUTH, colour: SS2}), $K(ss, null, ["ss6", null, "SS 6", "Waffen-SS, sixth group"], {a: 4, arrive: 4, at: EAST, colour: SS2}), $K(ss, null, ["ss7", null, "SS 7", "Waffen-SS, seventh group"], {arrive: 6, at: SOUTH, colour: SS2}), $K(unit, null, ["mg", "ss", "grenadier", 3, 2, "1307", "SS heavy weapons", SS, "Machine guns and mortars on the slope"], {m: 3, name: "MG"}), $K(unit, null, [EIGHTY_EIGHT, "ss", "flak", 4, 1, null, "SS heavy weapons", SS, "An 88 mm gun, dragged up onto the Schatzberg"], {range: 4, m: 1, name: "88", steps: 1, arrive: 4, at: ["1108", "1208"]})];
  $M.UNITS = UNITS;
  Lee = $class("Lee", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e, keep;
      s = $super(Lee, "score").call(self, u, h);
      e = self.e;
      keep = $b.min((($29) => {
        const $r = [];
        let k;
        for (const $30 of $29) {
          k = $30;
          $r.push(hexgrid.distance(h, k));
        }
        return $r;
      })(KEEP));
      if ((self.side === "al")) {
        if ($in(u.id, RELIEF_UNITS)) {
          s = (s + (4 * (8 - keep)));
        } else if ($eq(u.id, JENNY)) {
          if ($in(h, [APPROACH, GATE])) {
            s = (s + 25);
          }
        } else if ((u.kind !== "runner")) {
          if ($in(h, CASTLE)) {
            s = (s + 25);
          }
        }
      } else if (!$T(u.supports)) {
        s = (s + (2.5 * (10 - keep)));
        if ($in(h, CASTLE)) {
          s = (s + 10);
        }
      }
      return s;
    },
  });
  $M.Lee = Lee;
  AI_CLASS = Lee;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1a1c18", "panel", "#2a2e26", "light", "#7a8068", "dark", "#080a06", "accent", "#d4c48a", "button", "#40463a", "button_hi", "#8a927a", "button_lo", "#1a1c16", "red", "#a02a22"]);
  $M.CHROME = CHROME;
  HELP = ["THE CASTLE. The SS move first. The defenders hold the gatehouse, the courtyard and the keep, inside a wall that costs 2 to climb and that tanks can't cross; an SS attack made wholly across it, or through the gate, is a column worse. The keep and the gatehouse are a column more, and their defenders lose a step rather than retreat. The crag round the castle is a column more and closed to vehicles. At dawn (5:00) every attack is a column worse.", "THE DEFENDERS. Besotten Jenny, Lee's Sherman, starts at the gate. From the Schatzberg the SS 88 (from 8:00) fires on her at the start of every SS turn within 5 hexes, and she loses a step on a 1 or 2; only once she's gone does it shell the castle. Lee and Gangl in a hex cost an SS attack on it a column, and lead an attack for a column more. The prisoners, the statesmen and the generals, never leave the keep; they take losses last.", "THE RELIEF. The 142nd Infantry and its Shermans arrive from the Wörgl road at 4:00 PM. At 10:00 the telephone line is cut, and Jean Borotra may go: if he gets off the west edge the relief arrives an hour sooner.", $fmt1("WINNING. The SS win if they hold the keep's main hex at 4:00 PM, or if both prisoner counters are lost. Otherwise the points decide: the SS score the keep's south rooms (4), the courtyard (3) and the gatehouse (3) if they hold them, every defender's step, and the prisoners (5 and 4), Jenny (3), Lee (3) and Gangl (2) if they're lost; the defenders score every SS step, and 1 for Borotra. The defenders win unless they finish more than %d VP behind.", WIN)];
  $M.HELP = HELP;
  ICON = "itter";
  $M.ICON = ICON;
  draw_icon = grognard.icon("itter")((p, n) => {
    let i;
    p.fill("#e8b48a");
    p.disc($mul(n, 0.2), $mul(n, 1.15), $mul(n, 0.6), "#2e5426");
    p.disc($mul(n, 0.85), $mul(n, 1.2), $mul(n, 0.6), "#2a4c22");
    p.disc($mul(n, 0.52), $mul(n, 0.95), $mul(n, 0.36), "#9a927a");
    p.rect($mul(n, 0.3), $mul(n, 0.36), $mul(n, 0.44), $mul(n, 0.32), "#c8bca0");
    p.rect($mul(n, 0.56), $mul(n, 0.18), $mul(n, 0.14), $mul(n, 0.5), "#b8ac90");
    for (let $31 = 0, $31e = 4; $31 < $31e; $31 += 1) {
      i = $31;
      p.rect($mul(n, (0.3 + (i * 0.12))), $mul(n, 0.31), $mul(n, 0.06), $mul(n, 0.06), "#c8bca0");
    }
    p.rect($mul(n, 0.4), $mul(n, 0.52), $mul(n, 0.08), $mul(n, 0.16), "#3a2e22");
    p.rect($mul(n, 0.06), $mul(n, 0.72), $mul(n, 0.3), $mul(n, 0.1), "#5e6a44");
    p.rect($mul(n, 0.12), $mul(n, 0.66), $mul(n, 0.16), $mul(n, 0.07), "#6a784c");
    p.rect($mul(n, 0.26), $mul(n, 0.68), $mul(n, 0.16), $mul(n, 0.025), "#3e4630");
    return null;
  });
  $M.draw_icon = draw_icon;
}
