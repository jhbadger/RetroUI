// Written by tools/port_grognard.py from the Python game belleau: change that instead.
import { $D, $K, $T, $add, $attr, $d, $dict, $f, $fmt, $fmt1, $get, $modn, $mul, $n, $or, $set, $slice, $sub } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, WEATHER, WEATHER_TYPES, EVENING, GRAZE, GRAZE_RANGE, _dark, ON_MOVE, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, SUPPLY, _score, VICTORY, THRESHOLD, UNIT_TYPES, s_mg, MARINE5, MARINE6, MGBN, ARMY, GERMAN, GERMAN2, GERMAN_MG, unit, marines, nest, UNITS, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  ID = "belleau";
  $M.ID = ID;
  TITLE = "Belleau Wood";
  $M.TITLE = TITLE;
  SUBTITLE = "The Marne, 6 June 1918";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["June 1918. In ten days the German offensive on the Aisne has carried them forty miles to the Marne at Château-Thierry, and the road to Paris is open. The French put in the only fresh troops they have: the American 2nd Division, half of it Marines.", "On the 3rd and 4th the Marines stop the Germans in the wheat in front of Lucy-le-Bocage. A French officer advises them to fall back. 'Retreat? Hell, we just got here.'", "Now they attack. At dawn on the 6th the 1st Battalion, 5th Marines goes for Hill 142 on the left. At five in the afternoon, with almost no artillery to help them, three more battalions cross the wheat toward Belleau Wood, a square mile of trees and boulders full of machine-gun nests, and the village of Bouresches beyond."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "us", "name", "Marines", "adj", "Marine", "colour", "#5a6a3e", "ink", "#f0e8c8", "posture", "attack", "about", "Take Hill 142 at dawn; in the evening cross the wheat, get into Belleau Wood and take Bouresches. Find the machine guns and close with them."]), $d(["id", "de", "name", "Germans", "adj", "German", "colour", "#6a7480", "ink", "#f0f0e8", "posture", "defend", "about", "Hold the wood and the village. Let the machine guns cut the Marines down in the wheat, and counterattack in the dark."])];
  $M.SIDES = SIDES;
  ORDER = ["us", "de"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = (4 + ((t - 1) * 2));
    return ["6 Jun 1918", $fmt("%d %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "dawn", 2, "clear", 9, "dusk", 10, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dawn", $d(["name", "Dawn", "icon", "fog", "air", false, "spot", 1]), "dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 1]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  EVENING = 7;
  $M.EVENING = EVENING;
  GRAZE = 2;
  $M.GRAZE = GRAZE;
  GRAZE_RANGE = 2;
  $M.GRAZE_RANGE = GRAZE_RANGE;
  _dark = (e) => {
    return (e.weather().get("spot") === 1);
  };
  $M._dark = _dark;
  ON_MOVE = (e, u, path) => {
    let wheat, guns, at;
    if (((u.side !== "us") || $T(_dark(e)) || !($T($attr(u, "alive"))))) {
      return null;
    }
    wheat = (($1) => {
      const $r = [];
      let h;
      for (const $2 of $1) {
        h = $2;
        if (!((e.board.terrain_name(h) === "wheat"))) continue;
        $r.push(h);
      }
      return $r;
    })($slice(path, 1));
    if (!$T(wheat)) {
      return null;
    }
    guns = (($3) => {
      const $r = [];
      let x;
      for (const $4 of $3) {
        x = $4;
        if (!(((x.kind === "mg") && !$T(x.disabled)))) continue;
        $r.push(x);
      }
      return $r;
    })(e.alive("de"));
    if (!((($5) => {
      let g, h;
      for (const $6 of $5) {
        g = $6;
        for (const $7 of wheat) {
          h = $7;
          if ((hexgrid.distance(g.hex, h) <= GRAZE_RANGE)) return true;
        }
      }
      return false;
    })(guns))) {
      return null;
    }
    if ((e.rng.randint(1, 6) <= GRAZE)) {
      at = $get(wheat, -1);
      $n.append(e.events, ["sound", "gun"]);
      $n.append(e.events, ["popup", at, "Cut down", [240, 220, 200]]);
      e.say($fmt1("Machine guns sweep the wheat: %s lose a step crossing it.", u.long));
      e.take_losses([u], 1);
    }
    return null;
  };
  $M.ON_MOVE = ON_MOVE;
  ON_TURN = (e, side) => {
    if ((side === "us")) {
      if ((e.turn === 1)) {
        e.say("3:45 AM. The 1st Battalion, 5th Marines goes forward against Hill 142 in four waves, bayonets fixed.");
      } else if ((e.turn === EVENING)) {
        e.say("Afternoon. The 3rd Battalions of the 5th and 6th Marines and the 2nd of the 6th form up in the wheat. \"Come on, you sons of bitches! Do you want to live forever?\"");
      }
    } else if ((e.turn === 9)) {
      e.say("Dusk. The German reserves come down through the wood to counterattack.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if (((u.kind === "mg") && (u.side === "de"))) {
      e.say("A machine-gun nest is taken with grenades and bayonets.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, t;
    out = [];
    t = $or(e.board.terrain(target), () => $d([]));
    if ((e.side === "us")) {
      if (($T(attackers) && $T(t.get("open")))) {
        $n.append(out, [1, "aimed fire"]);
      }
    } else if (($T(attackers) && $T(_dark(e)))) {
      $n.append(out, [1, "they know the wood"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["W", "belleau", "r", "boulders", "w", "wheat"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#a8b46a", "ink", "#88944c", "edge", "#687434"]), "fields", $d(["name", "Hay", "colour", "#b8bc70", "ink", "#989c50", "edge", "#787c38"]), "wheat", $d(["name", "Wheat, waist high", "colour", "#d4c478", "ink", "#b0a050", "pattern", "fields", "edge", "#8a7a38", "z", 1, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 2])]), "belleau", $d(["name", "Belleau Wood", "colour", "#3e5a2a", "ink", "#22401a", "pattern", "trees", "edge", "#122a0c", "z", 6, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", null])]), "boulders", $d(["name", "Boulders in the wood", "colour", "#5a6450", "ink", "#3a4234", "pattern", "rough", "edge", "#22281c", "z", 7, "shift", -2, "open", false, "los", false, "move", $d(["foot", 2, "track", 4, "wheel", null])]), "woods", $d(["name", "Copse", "colour", "#4e6e34", "ink", "#2e4a1c"]), "hills", $d(["name", "Hill 142", "colour", "#a8a066", "ink", "#80784a"]), "town", $d(["name", "Village", "colour", "#bcae94", "ink", "#7a4a34"])]);
  $M.TERRAIN = TERRAIN;
  MAP = [":.t..:..:.t..:..", ".:..:.fWWW.:..:.", ":h..:WWWrWW.:..:", "hh.:.WWrWWWW..:.", "hhh..wWWWrWW.:..", "hh.w.wWWWWWw.:..", "f..ww.WWWWw..:..", ".:.www.wWWww.:.f", ":..wwww.www.w..:", ".:..www.www..tt.", ":.f..:..:..::..:", ".:.t.:..f..:.:..", ":.tt..:..ff..:..", "..:..:..:..:..:."];
  $M.MAP = MAP;
  ROADS = [["road", ["0313", "0410", "1410"]], ["trail", ["0313", "0201"]], ["trail", ["1110", "1101"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0204", "Hill 142", "0313", "Lucy-le-Bocage", "1410", "Bouresches", "0301", "Torcy", "1101", "Belleau", "0805", "Belleau Wood", "0509", "The wheat"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0204", $dict($d(["name", "Hill 142", "vp", 4, "owner", "de"]), $d(["for", "us"])), "1410", $dict($d(["name", "Bouresches", "vp", 6, "owner", "de"]), $d(["for", "us"])), "0807", $dict($d(["name", "South of the wood", "vp", 4, "owner", "de"]), $d(["for", "us"])), "0803", $dict($d(["name", "North of the wood", "vp", 6, "owner", "de"]), $d(["for", "us"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["us", $dict($d(["from", ["S"], "range", 14])), "de", $dict($d(["from", ["N"], "range", 14]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Marines %d VP, Germans %d.", [e.vp("us"), e.vp("de")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("us"), e.vp("de"));
    if ((m >= (THRESHOLD + 8))) {
      return ["us", $fmt1("Marine victory. %s The Germans are driven out of the wood, and the French rename it the Wood of the Marine Brigade.", _score(e))];
    }
    if ((m >= THRESHOLD)) {
      return ["us", $fmt1("Marine marginal victory. %s The Marines hold a foothold in the wood. It will take them three more weeks to clear it.", _score(e))];
    }
    if ((m > (THRESHOLD - 8))) {
      return ["de", $fmt1("German marginal victory. %s The Marines are thrown back into the wheat, with the worst losses in the history of the Corps.", _score(e))];
    }
    return ["de", $fmt1("German victory. %s The attack is shattered in the wheat, and the road to Paris is open again.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 10;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["marine", $d(["name", "Marine battalion", "symbol", "infantry", "move", "foot"]), "inf", $d(["name", "Infantry battalion", "symbol", "infantry", "move", "foot"]), "mg", $d(["name", "Machine guns", "symbol", "mg", "move", "foot", "support", true, "fate", "is overrun"]), "art", $d(["name", "Artillery", "symbol", "artillery", "move", "wheel", "zoc", false, "support", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_mg = grognard.symbol("mg")((p, x, y, w, h, c) => {
    p.line(x, y, ($add(x, w) - 1), ($add(y, h) - 1), c);
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    p.rect((x + Math.floor(w / 4)), ((y + Math.floor(h / 2)) - 1), Math.floor(w / 2), 2, c);
    return null;
  });
  $M.s_mg = s_mg;
  $set(counters.PICTURES, "mg", ["...........", "...##......", "..####.....", ".#########.", "..####.....", "..#..#.....", ".#....#....", "#......#..."]);
  MARINE5 = "#5a6a3e";
  $M.MARINE5 = MARINE5;
  MARINE6 = "#6a7a46";
  $M.MARINE6 = MARINE6;
  MGBN = "#4e5a36";
  $M.MGBN = MGBN;
  ARMY = "#7a7a4a";
  $M.ARMY = ARMY;
  GERMAN = "#6a7480";
  $M.GERMAN = GERMAN;
  GERMAN2 = "#7a8490";
  $M.GERMAN2 = GERMAN2;
  GERMAN_MG = "#4e5662";
  $M.GERMAN_MG = GERMAN_MG;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "II"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  marines = $f((bn, reg, hx, kw = new $D()) => {
    return $K(unit, null, [$fmt("m%d_%d", [bn, reg]), "us", "marine", 6, 4, 3, hx, $fmt("%s Battalion, %dth Marines", [$get(["1st", "2nd", "3rd"], (bn - 1)), reg]), ((reg === 5) ? MARINE5 : MARINE6), $fmt1("%dth Marines", reg)], {steps: 3, name: $fmt("%d/%d", [bn, reg])}, kw);
  }, ["bn", "reg", "hx"], true);
  $M.marines = marines;
  nest = (n, hx) => {
    return $K(unit, null, [$fmt1("mg%d", n), "de", "mg", 4, 3, 2, hx, "Machine-gun nest among the rocks", GERMAN_MG, "The nests"], {steps: 1, range: 2, size: "I", name: $fmt1("MG %d", n)});
  };
  $M.nest = nest;
  UNITS = [marines(1, 5, "0207"), marines(2, 5, "0108"), $K(marines, null, [3, 5, "0410"], {release: EVENING}), $K(marines, null, [3, 6, "0611"], {release: EVENING}), $K(marines, null, [2, 6, "1011"], {release: EVENING}), marines(1, 6, "0712"), $K(unit, null, ["mgb1", "us", "mg", 4, 2, 3, "0511", "6th Machine Gun Battalion", MGBN, "Machine guns"], {range: 2, name: "6 MG", size: "I"}), $K(unit, null, ["mgb2", "us", "mg", 4, 2, 3, "0911", "6th Machine Gun Battalion", MGBN, "Machine guns"], {range: 2, name: "6 MG", size: "I"}), $K(unit, null, ["art", "us", "art", 5, 1, 2, "0814", "2nd Field Artillery Brigade", ARMY, "2nd Division"], {range: 3, steps: 1, name: "ARTY", size: "X"}), $K(unit, null, ["i461a", "de", "inf", 4, 4, 3, "0806", "I Battalion, 461st Infantry", GERMAN, "237th Division"], {name: "I/461"}), $K(unit, null, ["i461b", "de", "inf", 4, 4, 3, "0905", "II Battalion, 461st Infantry", GERMAN, "237th Division"], {name: "II/461"}), $K(unit, null, ["i460", "de", "inf", 4, 4, 3, "0703", "III Battalion, 460th Infantry", GERMAN, "237th Division"], {name: "III/460"}), $K(unit, null, ["hill", "de", "inf", 3, 4, 3, "0204", "II Battalion, 460th Infantry on Hill 142", GERMAN, "237th Division"], {name: "II/460"}), $K(unit, null, ["i398", "de", "inf", 4, 4, 3, "1410", "I Battalion, 398th Infantry", GERMAN2, "10th Division"], {name: "I/398"}), nest(1, "0807"), nest(2, "0906"), nest(3, "1005"), nest(4, "0305"), nest(5, "1209"), $K(unit, null, ["gart", "de", "art", 5, 1, 2, "0901", "Artillery of the 237th Division", GERMAN, "237th Division"], {range: 3, steps: 1, name: "ARTY", size: "X"}), $K(unit, null, ["i273", "de", "inf", 5, 4, 3, null, "I Battalion, 273rd Reserve Infantry", GERMAN2, "Reserves"], {arrive: 8, at: ["0801", "0701", "0901"], name: "I/273", posture: "attack"}), $K(unit, null, ["i40", "de", "inf", 5, 4, 3, null, "II Battalion, 40th Fusiliers", GERMAN2, "Reserves"], {arrive: 9, at: ["1101", "1201", "1001"], name: "II/40", posture: "attack"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1a1c18", "panel", "#2a2e26", "light", "#767c6a", "dark", "#080a06", "accent", "#e0c878", "button", "#464c3e", "button_hi", "#94997e", "button_lo", "#1a1c18", "red", "#b03020"]);
  $M.CHROME = CHROME;
  HELP = ["THE GROUND. The Marines move first, from Lucy-le-Bocage in the south-west. Belleau Wood is dense trees and boulders: 2 to enter, a column to its defenders, two among the boulders, and nothing in it is seen from more than next door. Units elsewhere are seen within 2 hexes, and at dawn, dusk and night only next door. Ten turns of two hours from four in the morning.", "THE WHEAT. By daylight, a Marine unit that moves through wheat within 2 hexes of a German machine gun loses a step one time in three, to fire it never sees. Machine guns fire from 2 hexes and can't be hurt doing it, and up to 2 guns fire into each attack. Marines attacking anything in the open gain a column: aimed rifle fire.", "THE DAY. At dawn the 1st and 2nd Battalions of the 5th Marines go for Hill 142. The battalions for the evening attack (3/5, 3/6 and 2/6) are held until 4 PM. German reserves come down from the north at dusk, and by night German attacks gain a column.", "WINNING. The Marines score Hill 142 (4), Bouresches (6), and the south (4) and north (6) of the wood if they hold them at the end, and every German step destroyed; the Germans every Marine step. The Marines must finish 10 ahead to win, 18 ahead for a clear victory; the Germans win clearly if the Marines finish no more than 2 ahead."];
  $M.HELP = HELP;
  ICON = "belleau";
  $M.ICON = ICON;
  draw_icon = grognard.icon("belleau")((p, n) => {
    let k, x, y;
    p.fill("#c8ccc0");
    p.rect(0, $mul(n, 0.55), n, $mul(n, 0.45), "#d4c478");
    for (let $8 = 0, $8e = 7; $8 < $8e; $8 += 1) {
      k = $8;
      p.disc($mul(n, (0.04 + (k * 0.155))), $mul(n, 0.42), $mul(n, 0.16), "#3e5a2a");
    }
    p.rect(0, $mul(n, 0.42), n, $mul(n, 0.14), "#3e5a2a");
    for (let $9 = 0, $9e = 9; $9 < $9e; $9 += 1) {
      k = $9;
      x = $mul(n, (0.05 + (k * 0.11)));
      p.line(x, $mul(n, 0.95), $add(x, $mul(n, 0.03)), $mul(n, 0.66), "#b0a050", Math.max(1, Math.floor(n / 48)));
    }
    for (let $10 = 0, $10e = 3; $10 < $10e; $10 += 1) {
      k = $10;
      y = $mul(n, (0.6 + (k * 0.08)));
      p.line($mul(n, 0.15), $sub(y, $mul(n, 0.04)), $mul(n, 0.8), y, "#f8e070", Math.max(1, Math.floor(n / 64)));
    }
    p.disc($mul(n, 0.88), $mul(n, 0.16), $mul(n, 0.07), "#f4f0d0");
    return null;
  });
  $M.draw_icon = draw_icon;
}
