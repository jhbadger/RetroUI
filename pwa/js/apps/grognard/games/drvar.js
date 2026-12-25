// Written by tools/port_grognard.py from the Python game drvar: change that instead.
import { $D, $K, $T, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $mod, $modn, $mul, $n, $set, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TIMES, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, ESCAPE, SECOND, DUSK, NIGHT, RELIEF, TITO, WEATHER, WEATHER_TYPES, AIR, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROWS, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, ESCAPE_VP, MARGIN, EXITS, SUPPLY, _score, VICTORY, UNIT_TYPES, SS, SS2, WH, ESC, NJ, NJ2, u, UNITS, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ID = "drvar";
  $M.ID = ID;
  TITLE = "Drvar";
  $M.TITLE = TITLE;
  SUBTITLE = "Bosnia, 25-26 May 1944";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Spring 1944. In the mountains of western Bosnia the Partisans hold a liberated territory the size of a small country. Its capital is Drvar, a sawmill town in the valley of the Unac, and there, in a cave in the cliff above the river, Marshal Tito has his headquarters. The Allied missions are in the villages round about.", "The Germans have found him. On 25 May, Tito's fifty-second birthday, the 500th SS Parachute Battalion, a punishment unit given a chance to redeem itself, is to drop on the town by parachute and glider while ground columns converge from every side. The orders are to take Tito alive if they can.", "Seven in the morning. The Stukas have just finished with the town. Out of the smoke come the parachutes, and the gliders crash down in the fields by the river. In the town the Partisans' youth congress has been celebrating the birthday all night. At Šipovljani, up the road, are the cadets of the officers' school."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "de", "name", "Germans", "adj", "German", "colour", "#9ea490", "ink", "#101010", "flag", "cross", "posture", "attack", "about", "Find Tito and take him, dead or alive; then hold out in Drvar until the ground columns get through."]), $d(["id", "nj", "name", "Partisans", "adj", "Partisan", "colour", "#b88a5e", "ink", "#101010", "flag", "star", "posture", "attack", "about", "Get Tito out of his cave and away over the mountains, then destroy the paratroopers before they are relieved."])];
  $M.SIDES = SIDES;
  ORDER = ["de", "nj"];
  $M.ORDER = ORDER;
  TIMES = [7, 8, 9, 10, 11, 12, 13, 14, 15, 18, 21, 24, 27, 30];
  $M.TIMES = TIMES;
  TURNS = $b.len(TIMES);
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h, day;
    h = $get(TIMES, (t - 1));
    day = ((h < 24) ? "25 May 1944" : "26 May 1944");
    h = $mod(h, 24);
    return [day, $fmt("%d:00 %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  ESCAPE = 3;
  $M.ESCAPE = ESCAPE;
  SECOND = 6;
  $M.SECOND = SECOND;
  DUSK = 10;
  $M.DUSK = DUSK;
  NIGHT = 11;
  $M.NIGHT = NIGHT;
  RELIEF = 14;
  $M.RELIEF = RELIEF;
  TITO = "tito";
  $M.TITO = TITO;
  WEATHER = $d([1, "day", DUSK, "dusk", NIGHT, "night", RELIEF, "dawn"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["day", $d(["name", "Clear: Luftwaffe", "icon", "sun", "air", true, "airdrop", "de"]), "dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 1]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1]), "dawn", $d(["name", "Dawn", "icon", "fog", "air", false])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  AIR = ["de"];
  $M.AIR = AIR;
  ON_TURN = (e, side) => {
    if ($T(e.flags.get("tito"))) {
      e.finish("de", $fmt1("German victory. Tito is dead. The Partisan movement has lost its leader on his birthday, and the 500th SS Parachute Battalion its stain. %s", _score(e)));
      return null;
    }
    if ((side === "de")) {
      if ((e.turn === 1)) {
        e.say("Hauptsturmführer Rybka's men gather by the gliders. Somewhere in this town is Tito.");
      }
      if ((e.turn === SECOND)) {
        e.say("Noon: the second wave drops into the valley, straight into Partisan fire.");
      }
      if ((e.turn === NIGHT)) {
        e.say("Darkness. The paratroopers are out of ammunition and the Luftwaffe cannot find them.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("Tito's escort holds the mouth of the cave. Below it the paratroopers are in the streets.");
      }
      if ((e.turn === ESCAPE)) {
        e.say("The escort has cut a hole in the floor of the cave. Tito climbs down a rope to the stream bed below.");
      }
      if ((e.turn === RELIEF)) {
        e.say("Dawn. The German column from Bihać is in the valley.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ($eq(u.id, TITO)) {
      $set(e.flags, "tito", true);
      e.say("Tito is dead!");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (($T(attackers) && $in($get(e.weather(), "id"), ["dusk", "night"]))) {
      $n.append(out, ((e.side === "nj") ? [1, "knowing the ground"] : [-1, "darkness"]));
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["g", "cemetery", "c", "cave"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Meadows", "colour", "#94b866", "ink", "#7a9c50", "edge", "#5e7e3c"]), "fields", $d(["name", "Fields", "colour", "#b0c070", "ink", "#94a456", "edge", "#768640"]), "hills", $d(["name", "Hillside", "colour", "#a8a070", "ink", "#7c7248", "edge", "#5e5432"]), "forest", $d(["name", "Mountain forest", "colour", "#34603a", "ink", "#1c3e22"]), "town", $d(["name", "Drvar", "colour", "#b4ac98", "ink", "#7a3e2c"]), "cemetery", $d(["name", "Cemetery", "colour", "#a8a890", "ink", "#6a6a5a", "pattern", "rough", "edge", "#4a4a3a", "z", 7, "move", $d(["foot", 1, "track", 2, "wheel", 2]), "shift", -2, "open", false, "los", true, "stand", true]), "cave", $d(["name", "Tito's cave", "colour", "#8a7c5a", "ink", "#3a3020", "pattern", "rough", "edge", "#2a2418", "z", 8, "move", $d(["foot", 2, "track", null, "wheel", null]), "shift", -1, "open", false, "los", false])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["FFFhhF..:.hFFFhFFF", "FFhh..:.:..hhFFhFF", "Fhh.:..:.:..hhFFhF", "Fh..:.:t..:..hhhFF", "h.:.:..g:..:..hFFF", "h..:..tttc..h.hhFF", "F.t:.:ttt..hhh.hFF", "Fh.:..:tt:..hhhFFF", "Fht..:..:...:.hhFF", "FFh.:.:..:..:..hhF", "FFhh..:.:.:..:.hFF", "FFFh.:..:..:..hhFF", "FFFhh.:...:.:hhFFF", "FFFFhh.:.:.:hhFFFF"];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  RIVERS = [["river", (() => {
    const $r = [];
    let r;
    for (let $2 = 1, $2e = (ROWS + 1); $2 < $2e; $2 += 1) {
      r = $2;
      $r.push($fmt1("09%02d:NE,SE", r));
    }
    return $r;
  })()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["0801", "0805", "0807", "0814"]], ["road", ["0807", "1006", "1206", "1808"]], ["road", ["0807", "0507", "0307", "0108"]], ["trail", ["1006", "1304", "1802"]], ["trail", ["0309", "0114"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0807", "Drvar", "0805", "Cemetery", "1006", "Tito's cave", "0307", "Šipovljani", "0801", "To Petrovac and Bihać", "0814", "To Grahovo", "1802", "To Potoci", "1808", "To Mlinište", "1010", "Unac", "0704", "Šobić Glavica"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0807", $d(["name", "Drvar", "vp", 5, "owner", "nj"]), "0805", $d(["name", "Cemetery", "vp", 4, "owner", "nj"]), "1006", $d(["name", "Tito's cave", "vp", 3, "owner", "nj"]), "0307", $d(["name", "Šipovljani", "vp", 2, "owner", "nj"])]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  ESCAPE_VP = 8;
  $M.ESCAPE_VP = ESCAPE_VP;
  MARGIN = 1;
  $M.MARGIN = MARGIN;
  EXITS = $d(["nj", $d(["hexes", ["E"], "vp", ESCAPE_VP, "types", ["leader"]])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["de", $dict($d(["from", ["N"], "range", 20])), "nj", $dict($d(["from", ["E", "S", "W"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Germans %d VP, Partisans %d.", [e.vp("de"), e.vp("nj")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let de, nj, m, escaped, away;
    { const $3 = e.vp("de"), $4 = e.vp("nj");
      de = $3;
      nj = $4;
    }
    m = $sub(de, nj);
    escaped = e.exited.get("nj");
    away = ($T(escaped) ? " Tito is safe in the mountains." : " Tito is still hiding in the valley.");
    if ((m >= (MARGIN + 6))) {
      return ["de", $fmt("German victory. %s%s The paratroopers hold Drvar until the columns come.", [_score(e), away])];
    }
    if ((m >= MARGIN)) {
      return ["de", $fmt("German marginal victory. %s%s", [_score(e), away])];
    }
    if ((m > (MARGIN - 8))) {
      return ["nj", $fmt("Partisan marginal victory. %s%s The paratroopers are relieved, but Drvar cost them dear.", [_score(e), away])];
    }
    return ["nj", $fmt("Partisan victory. %s%s The 500th SS Parachute Battalion is all but destroyed, and the Knight's Move has failed.", [_score(e), away])];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["leader", $d(["name", "Leader", "symbol", "hq", "move", "foot", "zoc", false, "stack", 0, "fate", "is killed"]), "partisan", $d(["name", "Partisans", "symbol", "infantry", "move", "foot"]), "cadets", $d(["name", "Cadets", "symbol", "infantry", "move", "foot"]), "youth", $d(["name", "Youth congress", "symbol", "infantry", "move", "foot"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  SS = "#a4aa8c";
  $M.SS = SS;
  SS2 = "#98a084";
  $M.SS2 = SS2;
  WH = "#a6aaa4";
  $M.WH = WH;
  ESC = "#c49466";
  $M.ESC = ESC;
  NJ = "#b88a5e";
  $M.NJ = NJ;
  NJ2 = "#a87e58";
  $M.NJ2 = NJ2;
  u = $f((uid, side, a, d, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", ((side === "de") ? "para" : "partisan")), "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", $n.pop(kw, "m", 4), "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  UNITS = [$K(u, null, ["panther", "de", 5, 4, "0907", "Gliders", SS, "Assault group Panther: the \"citadel\""], {name: "PANTHER", steps: 3}), $K(u, null, ["greifer", "de", 3, 3, "0705", "Gliders", SS, "Assault group Greifer: the British mission"], {name: "GREIFER"}), $K(u, null, ["sturmer", "de", 3, 3, "0508", "Gliders", SS, "Assault group Stürmer: the Soviet mission"], {name: "STURMER"}), $K(u, null, ["brecher", "de", 3, 3, "0909", "Gliders", SS, "Assault group Brecher: the American mission"], {name: "BRECHER"}), $K(u, null, ["drauf", "de", 3, 3, "0606", "Gliders", SS, "Assault group Draufgänger: the signals centre"], {name: "DRAUF"}), $K(u, null, ["rot", "de", 4, 3, "0804", "Parachute companies", SS2, "Parachute group Red"], {name: "ROT"}), $K(u, null, ["gruen", "de", 4, 3, "0610", "Parachute companies", SS2, "Parachute group Green"], {name: "GRUEN"}), $K(u, null, ["blau", "de", 4, 3, "0908", "Parachute companies", SS2, "Parachute group Blue"], {name: "BLAU"}), $K(u, null, ["welle", "de", 5, 4, null, "Parachute companies", SS2, "The second wave"], {arrive: SECOND, at: ["0803", "0904", "0703"], name: "2 WELLE", steps: 3}), $K(u, null, ["373", "de", 6, 5, null, "373rd (Croatian) Division", WH, "Kampfgruppe of the 373rd Division, from Bihać"], {type: "infantry", size: "II", arrive: RELIEF, at: ["0801", "0701"], name: "373", steps: 3}), $K(u, null, ["92mot", "de", 6, 5, null, "92nd Motorized Regiment", WH, "92nd Motorized Grenadier Regiment, from Petrovac"], {type: "motorized", size: "II", arrive: RELIEF, at: ["0801", "0901"], m: 6, name: "92 MOT", steps: 3}), $K(u, null, [TITO, "nj", 0, 1, "1006", "Supreme Headquarters", ESC, "Marshal Josip Broz Tito"], {type: "leader", size: "", steps: 1, release: ESCAPE, name: "TITO"}), $K(u, null, ["esc1", "nj", 3, 4, "1006", "Escort Battalion", ESC, "1st Company, Tito's Escort Battalion"], {name: "ESC 1"}), $K(u, null, ["esc2", "nj", 3, 3, "1105", "Escort Battalion", ESC, "2nd Company, Tito's Escort Battalion"], {name: "ESC 2"}), $K(u, null, ["youth", "nj", 1, 2, "0807", "Youth congress", NJ, "Delegates of the youth congress (SKOJ)"], {type: "youth", steps: 1, name: "SKOJ"}), $K(u, null, ["town", "nj", 2, 2, "0707", "Drvar garrison", NJ, "Drvar town guard and the workshops"], {steps: 1, name: "DRVAR"}), $K(u, null, ["cadets", "nj", 4, 4, "0307", "Officers' school", NJ, "Cadets of the officers' school at Šipovljani"], {type: "cadets", size: "II", name: "CADETS"}), $K(u, null, ["3lk1", "nj", 4, 4, null, "6th Lika Division", NJ2, "1st Battalion, 3rd Lika Brigade"], {size: "II", arrive: 2, at: ["0814", "0714"], name: "3LK/1"}), $K(u, null, ["3lk2", "nj", 4, 4, null, "6th Lika Division", NJ2, "2nd Battalion, 3rd Lika Brigade"], {size: "II", arrive: 4, at: ["0814", "0914"], name: "3LK/2"}), $K(u, null, ["3lk3", "nj", 4, 4, null, "6th Lika Division", NJ2, "3rd Battalion, 3rd Lika Brigade"], {size: "II", arrive: 7, at: ["1808", "1809"], name: "3LK/3"}), $K(u, null, ["1pr", "nj", 5, 4, null, "1st Proletarian Division", NJ2, "A battalion of the 1st Proletarian Brigade"], {size: "II", arrive: DUSK, at: ["0108", "0109"], name: "1PR", steps: 3}), $K(u, null, ["5kr", "nj", 4, 4, null, "1st Proletarian Division", NJ2, "A battalion of the 5th Krajina Brigade"], {size: "II", arrive: NIGHT, at: ["1808", "1809"], name: "5KR"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1c1a16", "panel", "#2c2822", "light", "#7e765e", "dark", "#080604", "accent", "#d0a868", "button", "#4a4232", "button_hi", "#968a6a", "button_lo", "#1c1a16", "red", "#b02a22"]);
  $M.CHROME = CHROME;
  HELP = ["THE RAID. The Germans move first. The 500th SS Parachute Battalion has just landed round Drvar: five glider assault groups and three parachute companies, with a second wave at noon. Tito is in his cave across the Unac with his escort, and can't leave it until 9:00, when the escort has cut a way out through the floor.", "THE DAY AND THE NIGHT. Turns are an hour until 3:00 PM, then three hours. In daylight the Luftwaffe gives German attacks a column and drops them supplies; at 6:00 PM dusk falls, and from 9:00 the paratroopers are on their own: units see only the next hex, the Partisans gain a column attacking and the Germans lose one, and Germans cut off from the Petrovac road are out of supply. The German ground columns arrive at dawn on the 26th. The Unac costs 2 to cross and halves an attack across it, except on the bridge.", $fmt("WINNING. If Tito is killed the Germans win at once. Tito getting off the east edge scores the Partisans %d. Otherwise each side scores every enemy step destroyed and the places it holds at the end (Drvar 5, the cemetery 4, the cave 3, Šipovljani 2). The cemetery's walls give its defenders two columns, and they lose a step rather than retreat. The Germans must finish %d VP ahead to win.", [ESCAPE_VP, MARGIN])];
  $M.HELP = HELP;
  ICON = "drvar";
  $M.ICON = ICON;
  draw_icon = grognard.icon("drvar")((p, n) => {
    let x, y;
    p.fill("#9ec4e0");
    p.disc($mul(n, 0.15), $mul(n, 1.0), $mul(n, 0.55), "#34603a");
    p.disc($mul(n, 0.9), $mul(n, 1.05), $mul(n, 0.6), "#2c5432");
    p.rect(0, $mul(n, 0.82), n, $mul(n, 0.18), "#94b866");
    for (const $5 of [[0.3, 0.22], [0.6, 0.14], [0.74, 0.42], [0.44, 0.5]]) {
      const $6 = $u($5);
      x = $6[0];
      y = $6[1];
      p.disc($mul(n, x), $mul(n, y), $mul(n, 0.1), "#e8e4d8");
      p.rect($mul(n, (x - 0.1)), $mul(n, y), $mul(n, 0.2), $mul(n, 0.05), "#9ec4e0");
      p.line($mul(n, (x - 0.09)), $mul(n, y), $mul(n, x), $mul(n, (y + 0.14)), "#4a4a40");
      p.line($mul(n, (x + 0.09)), $mul(n, y), $mul(n, x), $mul(n, (y + 0.14)), "#4a4a40");
      p.rect($mul(n, (x - 0.02)), $mul(n, (y + 0.13)), $mul(n, 0.04), $mul(n, 0.05), "#5a5e48");
    }
    p.disc($mul(n, 0.5), $mul(n, 0.88), $mul(n, 0.07), "#c02a22");
    return null;
  });
  $M.draw_icon = draw_icon;
}
