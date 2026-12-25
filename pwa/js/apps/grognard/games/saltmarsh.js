// Written by tools/port_grognard.py from the Python game saltmarsh: change that instead.
import { $D, $K, $T, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $modn, $mul, $n, $set, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, PHASES, PHASE_NAMES, RANGED, OVERRUN, ZOC, FOG, STACK, CRT, COMBAT_SHIFTS, TERRAIN, ROAD_TYPES, MAP, ROADS, LABELS, OBJECTIVES, EXITS, VICTORY, UNIT_TYPES, LC, HD, unit, UNITS, _u, PANELS, CHROME, HELP, ICON, s_hover, s_missile, s_missile_hover, s_convoy, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  $M.counters = counters;
  ID = "saltmarsh";
  $M.ID = ID;
  TITLE = "Saltmarsh";
  $M.TITLE = TITLE;
  SUBTITLE = "A hover raid on the Iver Delta, 2187";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["2187. The sea took the low country a century ago and gave back the Iver Delta: forty kilometres of salt marsh, tidal channels and saltpans, crossed by one causeway road. The coastal cities of the Littoral Compact run their supply convoys up that road to the front.", "The Highland Directorate can't match the Compact's heavy armour. It doesn't try. Its raiders ride on air: skimmers that cross water and marsh as if they were a parade ground, fire, and are gone before the tanks can turn.", "Tonight the raiders are coming down out of the western hills. Their targets are the convoys on the road and the Compact's forward command post at Port Iver. The tanks are slow, the bridges are few, and the tide is out."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "hd", "name", "Directorate", "adj", "Directorate", "colour", "#d98c58", "ink", "#1a1008", "posture", "attack", "about", "Destroy convoys, the command post at Port Iver, and anything else you can catch, without losing your skimmers doing it."]), $d(["id", "lc", "name", "Compact", "adj", "Compact", "colour", "#86bcc4", "ink", "#081418", "posture", "defend", "about", "Get the convoys up the road and off the north edge, keep the command post alive, and make the raiders pay."])];
  $M.SIDES = SIDES;
  ORDER = ["hd", "lc"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = ((t) => [$fmt1("Turn %d", t), $fmt1("%02d:00", $modn((20 + t), 24))]);
  $M.TURN_NAME = TURN_NAME;
  PHASES = ["move", "combat", "move2"];
  $M.PHASES = PHASES;
  PHASE_NAMES = $d(["move2", "Second move"]);
  $M.PHASE_NAMES = PHASE_NAMES;
  RANGED = true;
  $M.RANGED = RANGED;
  OVERRUN = true;
  $M.OVERRUN = OVERRUN;
  ZOC = false;
  $M.ZOC = ZOC;
  FOG = false;
  $M.FOG = FOG;
  STACK = 3;
  $M.STACK = STACK;
  CRT = $d(["columns", ["1:3", "1:2", "1:1", "3:2", "2:1", "3:1", "4:1"], "rows", [["-", "-", "-", "-", "D", "D", "X"], ["-", "-", "-", "D", "D", "X", "X"], ["-", "-", "D", "D", "X", "X", "X"], ["-", "D", "D", "X", "X", "X", "X"], ["D", "D", "X", "X", "X", "X", "X"], ["D", "X", "X", "X", "X", "X", "X"]]]);
  $M.CRT = CRT;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let defenders, t;
    defenders = (($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!(!$eq(u.side, e.side))) continue;
        $r.push(u);
      }
      return $r;
    })(e.at(target));
    t = e.board.terrain(target);
    if (($T(defenders) && (($3) => {
      let u;
      for (const $4 of $3) {
        u = $4;
        if (!((u.kind === "infantry"))) return false;
      }
      return true;
    })(defenders) && $in(t.get("pattern"), ["town", "city"]))) {
      return [[-1, "dug in"]];
    }
    return [];
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  TERRAIN = $d(["clear", $d(["name", "Flats", "colour", "#c6b98a", "ink", "#a89a6a", "edge", "#8a7c50", "move", $d(["foot", 1, "track", 1, "wheel", 2, "hover", 1])]), "fields", $d(["name", "Saltpan", "colour", "#e2dcc8", "ink", "#c8c0a8", "pattern", "snow", "edge", "#b0a890", "open", true, "move", $d(["foot", 1, "track", 1, "wheel", 2, "hover", 1])]), "marsh", $d(["name", "Salt marsh", "colour", "#8fa07a", "ink", "#5a7f8a", "edge", "#5a6a48", "move", $d(["foot", 2, "track", 3, "wheel", null, "hover", 1])]), "water", $d(["name", "Channel", "colour", "#3e6f8c", "ink", "#6d9cb8", "edge", "#2a4a60", "impassable", false, "shift", 0, "move", $d(["foot", null, "track", null, "wheel", null, "hover", 1])]), "woods", $d(["name", "Scrub woods", "colour", "#5f7a4a", "ink", "#3a5230", "edge", "#2c3e22", "move", $d(["foot", 2, "track", 2, "wheel", 3, "hover", null])]), "hills", $d(["name", "Hills", "colour", "#a89a72", "ink", "#7a6c4a", "move", $d(["foot", 2, "track", 2, "wheel", 3, "hover", 2])]), "town", $d(["name", "Village", "colour", "#b8a890", "ink", "#6a5048", "move", $d(["foot", 1, "track", 1, "wheel", 1, "hover", 1])]), "city", $d(["name", "Port", "colour", "#a8a49c", "ink", "#4a5a6a", "move", $d(["foot", 1, "track", 1, "wheel", 1, "hover", 1]), "stand", false])]);
  $M.TERRAIN = TERRAIN;
  ROAD_TYPES = $d(["road", $d(["name", "Causeway", "colour", "#d8d0b8", "edge", "#3a3428", "cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5, "hover", 0.5])]), "trail", $d(["name", "Dyke track", "colour", "#c8b890", "edge", "#5a4a34", "cost", $d(["foot", 1, "track", 1, "wheel", 1, "hover", 1])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  MAP = ["hh.f.:~.:.m..~~m:.......", "hhf..m~mmm.mm~~m:.......", "hhff..~.m:m..~~mm...t.ff", "h.ff:.~m:m...~~.m.fff...", "......~.t:m.m~~mmf..f..f", ".h.fmmm~mm..m~~mm.....f.", "hhf...:~mmmm.m~~...f..f.", "h...m.m~...mmm~~..f...f.", "hhftmm.~....m:~~m.Cf.f..", ".hf.mm.~:...mm~~mf....f.", "hh.....~..m...~~m..ff..f", "h....m~.::..mm~~....f.f.", ".h.fm.~.mtmm...~~.....f.", "h.f...~mmm.m:m.~~fftff..", "h.....~.:~~m:mm~~...f.f.", ".h..:.~m~~.m.mm~~f..f..f"];
  $M.MAP = MAP;
  ROADS = [["road", ["1816", "2014", "1909", "2103", "2101"]], ["road", ["0109", "0409", "1009", "1309", "1909"]], ["trail", ["1009", "0905"]], ["trail", ["1009", "1013"]], ["trail", ["1013", "1414", "2014"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0905", "Reedholt", "1013", "Saltcote", "1909", "Port Iver", "2103", "Gullmouth", "2014", "Coldbank", "0409", "Fenwick", "0802", "Merrow Cut", "1503", "Iver Water"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["1909", $dict($d(["vp", 4, "owner", "lc"]), $d(["for", "hd"])), "0905", $dict($d(["vp", 1, "owner", "lc"]), $d(["for", "hd"])), "1013", $dict($d(["vp", 1, "owner", "lc"]), $d(["for", "hd"])), "2014", $dict($d(["vp", 1, "owner", "lc"]), $d(["for", "hd"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  EXITS = $d(["lc", $d(["hexes", ["N"], "vp", 4, "types", ["convoy"]])]);
  $M.EXITS = EXITS;
  VICTORY = (e) => {
    let hd, lc, m, score;
    { const $5 = e.vp("hd"), $6 = e.vp("lc");
      hd = $5;
      lc = $6;
    }
    m = $sub(hd, lc);
    score = $fmt("Directorate %d VP, Compact %d.", [hd, lc]);
    if ((m >= 6)) {
      return ["hd", $fmt1("Directorate victory. %s The delta burns.", score)];
    }
    if ((m >= -1)) {
      return ["hd", $fmt1("Directorate marginal victory. %s", score)];
    }
    if ((m > -8)) {
      return ["lc", $fmt1("Compact marginal victory. %s The road held.", score)];
    }
    return ["lc", $fmt1("Compact victory. %s The raiders are scattered and the convoys rolled on.", score)];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["skimmer", $d(["name", "Skimmer", "symbol", "hover", "move", "hover"]), "heavy", $d(["name", "Heavy tank", "symbol", "armor", "move", "track", "armor", true]), "missile", $d(["name", "Missile tank", "symbol", "missile", "move", "track"]), "mskim", $d(["name", "Missile skimmer", "symbol", "missile_hover", "move", "hover"]), "mortar", $d(["name", "Mortar carrier", "symbol", "sp_art", "move", "track"]), "command", $d(["name", "Command post", "symbol", "hq", "move", "foot"]), "convoy", $d(["name", "Convoy", "symbol", "convoy", "move", "wheel", "overrun", false])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  LC = "#86bcc4";
  $M.LC = LC;
  HD = "#d98c58";
  $M.HD = HD;
  unit = $f((uid, side, kind, a, r, d, m, vp, m2 = 0, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "side", side, "type", kind, "a", a, "range", r, "d", d, "m", m, "vp", vp, "steps", 1, "size", $n.pop(kw, "size", "I")]);
    if ($T(m2)) {
      $set(spec, "m2", m2);
    }
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "r", "d", "m", "vp", "m2"], true);
  $M.unit = unit;
  UNITS = $add($add($add([$K(unit, null, ["CP", "lc", "command", 0, 0, 2, 0, 12], {name: "CP", hex: "1909", long: "Delta forward command post", size: "X"}), $K(unit, null, ["H1", "lc", "heavy", 6, 3, 5, 3, 3], {name: "BASTN", hex: "1909", long: "Bastion heavy tank 1"}), $K(unit, null, ["H2", "lc", "heavy", 6, 3, 5, 3, 3], {name: "BASTN", hex: "1810", long: "Bastion heavy tank 2"}), $K(unit, null, ["M1", "lc", "missile", 5, 5, 3, 3, 3], {name: "HARPN", hex: "2008", long: "Harpoon missile tank 1"}), $K(unit, null, ["M2", "lc", "missile", 5, 5, 3, 3, 3], {name: "HARPN", hex: "1913", long: "Harpoon missile tank 2"}), $K(unit, null, ["S1", "lc", "skimmer", 3, 2, 3, 5, 2], {m2: 2, name: "PETRL", hex: "1306", long: "Petrel skimmer 1"}), $K(unit, null, ["S2", "lc", "skimmer", 3, 2, 3, 5, 2], {m2: 2, name: "PETRL", hex: "1210", long: "Petrel skimmer 2"}), $K(unit, null, ["S3", "lc", "skimmer", 3, 2, 3, 5, 2], {m2: 2, name: "PETRL", hex: "1112", long: "Petrel skimmer 3"}), $K(unit, null, ["I1", "lc", "infantry", 2, 1, 2, 2, 1], {name: "GUARD", hex: "0905", long: "Delta Guard squad, Reedholt"}), $K(unit, null, ["I2", "lc", "infantry", 2, 1, 2, 2, 1], {name: "GUARD", hex: "1013", long: "Delta Guard squad, Saltcote"}), $K(unit, null, ["I3", "lc", "infantry", 2, 1, 2, 2, 1], {name: "GUARD", hex: "1909", long: "Delta Guard squad, Port Iver"}), $K(unit, null, ["I4", "lc", "infantry", 2, 1, 2, 2, 1], {name: "GUARD", hex: "2014", long: "Delta Guard squad, Coldbank"}), $K(unit, null, ["G1", "lc", "mortar", 5, 5, 2, 2, 2], {name: "MORTR", hex: "2009", long: "Mortar carrier 1"}), $K(unit, null, ["G2", "lc", "mortar", 5, 5, 2, 2, 2], {name: "MORTR", hex: "2112", long: "Mortar carrier 2"})], (($7) => {
    const $r = [];
    let i, t;
    for (const $8 of $7) {
      const $9 = $u($8);
      i = $9[0];
      t = $9[1];
      $r.push($K(unit, null, [$fmt1("C%d", i), "lc", "convoy", 0, 0, 3, 4, 4], {name: "CONVY", arrive: t, at: "1816", long: $fmt1("Supply convoy %d", i)}));
    }
    return $r;
  })($b.enumerate([2, 4, 6, 8], 1))), (($10) => {
    const $r = [];
    let i, t, h;
    for (const $11 of $10) {
      const $12 = $u($11);
      i = $12[0];
      const $13 = $u($12[1]);
      t = $13[0];
      h = $13[1];
      $r.push($K(unit, null, [$fmt1("R%d", i), "hd", "skimmer", 3, 2, 3, 5, 2], {m2: 3, name: "KESTR", arrive: t, at: h, long: $fmt1("Kestrel skimmer %d", i)}));
    }
    return $r;
  })($b.enumerate([[1, "0104"], [1, "0108"], [1, "0112"], [1, "0108"], [4, "0102"], [4, "0114"], [4, "0106"], [4, "0110"]], 1))), [$K(unit, null, ["B1", "hd", "skimmer", 5, 2, 4, 4, 3], {m2: 2, name: "CORSR", arrive: 1, at: "0104", long: "Corsair heavy skimmer 1"}), $K(unit, null, ["B2", "hd", "skimmer", 5, 2, 4, 4, 3], {m2: 2, name: "CORSR", arrive: 4, at: "0114", long: "Corsair heavy skimmer 2"}), $K(unit, null, ["K1", "hd", "mskim", 4, 4, 3, 4, 3], {m2: 2, name: "JAVLN", arrive: 1, at: "0112", long: "Javelin missile skimmer 1"}), $K(unit, null, ["K2", "hd", "mskim", 4, 4, 3, 4, 3], {m2: 2, name: "JAVLN", arrive: 4, at: "0102", long: "Javelin missile skimmer 2"}), $K(unit, null, ["T1", "hd", "heavy", 4, 2, 4, 3, 2], {name: "RAM", arrive: 1, at: "0109", long: "Ram light tank 1"}), $K(unit, null, ["T2", "hd", "heavy", 4, 2, 4, 3, 2], {name: "RAM", arrive: 4, at: "0109", long: "Ram light tank 2"})]);
  $M.UNITS = UNITS;
  for (const $14 of UNITS) {
    _u = $14;
    $set(_u, "colour", (($get(_u, "side") === "lc") ? LC : HD));
  }
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#10181c", "panel", "#1c2a30", "light", "#5e8088", "dark", "#04080a", "accent", "#ffc86a", "button", "#3e5a62", "button_hi", "#7aa0a8", "button_lo", "#10181c", "red", "#b84020"]);
  $M.CHROME = CHROME;
  HELP = ["SALTMARSH uses the engine's rules for fast mechanized war. Each turn a side moves, fires, then moves again: only skimmers have a second move (the number after the + in the unit panel), so they can come out of the marsh, shoot and slip back.", "FIRE. Every unit shoots out to its range (in brackets on the counter: the missile tanks and mortars reach far). Pick a target and every unit in range joins in. There's no loss to the attacker. D disables the target: it can't move or fire in its next turn, and a second D destroys it. X destroys it. Infantry in a village or the port are dug in: one column to the left.", "TERRAIN. Skimmers cross water and marsh at a hex a point but can't enter the scrub woods. Tanks can't cross water at all except by the causeway's bridges, and slog through marsh. Convoys keep to the road. There are no zones of control: anyone can drive past anyone.", "OVERRUNS. In the first move a unit can drive straight into an enemy hex and fight there, alone, before its move ends. Clear the hex and it takes it; fail and it stops outside. A unit that overruns can't fire again that turn.", "WINNING. Each unit is worth points to whoever destroys it (the command post 12, convoys 4, tanks 3, skimmers 2 or 3, infantry 1), the Directorate scores the villages and Port Iver if it takes them, and the Compact scores 4 for each convoy that gets off the north edge. The Directorate wins if it finishes no more than 1 VP behind (6 ahead for a clear victory); the Compact needs to be 8 ahead for a clear one."];
  $M.HELP = HELP;
  ICON = "saltmarsh";
  $M.ICON = ICON;
  s_hover = grognard.symbol("hover")((p, x, y, w, h, c) => {
    let k, xx;
    p.oval((x + ((w - 1) / 2)), ((y + ((h - 1) / 2)) - 1), (((w - 1) / 2) - 2), Math.max(1, (((h - 1) / 2) - 2)), c);
    for (let $15 = 0, $15e = 3; $15 < $15e; $15 += 1) {
      k = $15;
      xx = ((x + 2) + Math.floor((k * (w - 4)) / 3));
      p.line(xx, ($add(y, h) - 2), (xx + Math.max(1, Math.floor((w - 4) / 6))), ($add(y, h) - 2), c);
    }
    return null;
  });
  $M.s_hover = s_hover;
  s_missile = grognard.symbol("missile")((p, x, y, w, h, c) => {
    let cx;
    $get(counters.SYMBOLS, "armor")(p, x, y, w, h, c);
    cx = (x + Math.floor(w / 2));
    p.line((cx - Math.floor(w / 4)), (y + Math.floor(h / 2)), (cx + Math.floor(w / 4)), (y + Math.floor(h / 2)), c);
    p.set(((cx + Math.floor(w / 4)) - 1), ((y + Math.floor(h / 2)) - 1), c);
    p.set(((cx + Math.floor(w / 4)) - 1), ((y + Math.floor(h / 2)) + 1), c);
    return null;
  });
  $M.s_missile = s_missile;
  s_missile_hover = grognard.symbol("missile_hover")((p, x, y, w, h, c) => {
    let cx;
    s_hover(p, x, y, w, h, c);
    cx = (x + Math.floor(w / 2));
    p.line((cx - Math.floor(w / 5)), ((y + Math.floor(h / 2)) - 1), (cx + Math.floor(w / 5)), ((y + Math.floor(h / 2)) - 1), c);
    return null;
  });
  $M.s_missile_hover = s_missile_hover;
  s_convoy = grognard.symbol("convoy")((p, x, y, w, h, c) => {
    let k;
    p.frame((x + 2), (y + 2), (w - 4), Math.floor(h / 2), c);
    for (const $16 of [0.3, 0.7]) {
      k = $16;
      $K(p.oval, p, [$add(x, $mul(w, k)), ($add(y, h) - 3), 1, 1, c], {fill: c});
    }
    return null;
  });
  $M.s_convoy = s_convoy;
  $set(counters.PICTURES, "hover", ["...........", "....###....", "..#######..", ".#########.", "###########", ".#+#+#+#+#.", "...........", "..........."]);
  $set(counters.PICTURES, "missile_hover", ["...........", "..#####>...", "..#######..", ".#########.", "###########", ".#+#+#+#+#.", "...........", "..........."]);
  $set(counters.PICTURES, "missile", ["...........", "..#####>...", "...######..", "#########..", ".#########.", "#.#.#.#.#..", ".#.#.#.#...", "..........."]);
  $set(counters.PICTURES, "convoy", ["...........", ".######.##.", ".######.###", ".##########", ".##########", "..#....#.#.", "...........", "..........."]);
  draw_icon = grognard.icon("saltmarsh")((p, n) => {
    let k, y;
    p.fill("#d98c58");
    p.rect(0, $mul(n, 0.55), n, $mul(n, 0.45), "#3e6f8c");
    for (let $18 = 0, $18e = 4; $18 < $18e; $18 += 1) {
      k = $18;
      y = $mul(n, (0.65 + (k * 0.08)));
      p.line($add($mul(n, 0.1), $mul($mul(k, n), 0.07)), y, $add($mul(n, 0.35), $mul($mul(k, n), 0.07)), y, "#6d9cb8", Math.max(1, Math.floor(n / 40)));
    }
    p.disc($mul(n, 0.5), $mul(n, 0.42), $mul(n, 0.3), "#1a1008");
    p.rect($mul(n, 0.15), $mul(n, 0.42), $mul(n, 0.7), $mul(n, 0.12), "#d98c58");
    p.rect($mul(n, 0.18), $mul(n, 0.38), $mul(n, 0.64), $mul(n, 0.08), "#1a1008");
    p.line($mul(n, 0.5), $mul(n, 0.2), $mul(n, 0.85), $mul(n, 0.12), "#1a1008", Math.max(2, Math.floor(n / 20)));
    return null;
  });
  $M.draw_icon = draw_icon;
}
