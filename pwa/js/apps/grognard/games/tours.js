// Written by tools/port_grognard.py from the Python game tours: change that instead.
import { $D, $K, $T, $add, $d, $dict, $f, $fmt, $fmt1, $get, $modn, $mul, $n, $set, $sub } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, CRT, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, STEP_VP, WEATHER, WEATHER_TYPES, CREST, MOUSSAIS, CAMP, PLUNDER, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, EXITS, SUPPLY, VICTORY, ARAB, BERBER, EMIR, FRANK, NEUSTRIA, LEVY, AQUITAINE, UNIT_TYPES, unit, horse, wall, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "tours";
  $M.ID = ID;
  TITLE = "Tours";
  $M.TITLE = TITLE;
  SUBTITLE = "Between Poitiers and Tours, October 732";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Autumn 732. Abd al-Rahman al-Ghafiqi, governor of al-Andalus for the Umayyad caliph, has led a great raid over the Pyrenees. He beat Duke Odo of Aquitaine by the Garonne, sacked Bordeaux, and burnt the church of Saint-Hilaire outside Poitiers. His camp is heavy with the plunder of Aquitaine.", "Now his horsemen ride north up the old Roman road for a richer prize: the abbey of Saint-Martin at Tours. Odo has fled to the Franks and bowed to their mayor of the palace, Charles, who has brought his army south to meet the raiders.", "For a week the two armies have watched each other. Charles has chosen his ground: a wooded rise across the road, between the rivers Clain and Vienne, where horsemen can't ride round him. His men stand on foot, shield to shield. The cavalry of al-Andalus have never yet failed to break an army that waited for them."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "um", "name", "Umayyads", "adj", "Umayyad", "colour", "#e4dcc4", "ink", "#1e4a2a", "posture", "attack", "about", "Break the Frankish shield wall and ride on to Tours, and don't lose the plunder in the camp."]), $d(["id", "fr", "name", "Franks", "adj", "Frankish", "colour", "#a8443a", "ink", "#f8ecd0", "posture", "defend", "about", "Stand on the rise, shield to shield, and let the horsemen break themselves on you. Odo and his Aquitanians will come for the camp."])];
  $M.SIDES = SIDES;
  ORDER = ["um", "fr"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = ((8 + t) - 1);
    return ["Oct 732", $fmt("%d %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A1", "A1", "EX", "EX", "DR", "D1R"], ["A1", "A1", "EX", "EX", "DR", "D1R", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D2R"], ["A1", "EX", "DR", "D1R", "D1R", "D2R", "D2R"], ["EX", "DR", "D1R", "D1R", "D2R", "D2R", "DE"], ["DR", "D1R", "D1R", "D2R", "D2R", "DE", "DE"]]]);
  $M.CRT = CRT;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 0;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "clear", 10, "dusk"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  CREST = hexgrid.parse("0904");
  $M.CREST = CREST;
  MOUSSAIS = hexgrid.parse("1106");
  $M.MOUSSAIS = MOUSSAIS;
  CAMP = hexgrid.parse("0913");
  $M.CAMP = CAMP;
  PLUNDER = 6;
  $M.PLUNDER = PLUNDER;
  ON_TURN = (e, side) => {
    if ((!($T(e.flags.get("plundered"))) && (($1) => {
      let u;
      for (const $2 of $1) {
        u = $2;
        if ((u.side === "fr")) return true;
      }
      return false;
    })(e.at(CAMP)))) {
      $set(e.flags, "plundered", true);
      { const $3 = e.bonus, $4 = "fr"; $set($3, $4, ($get($3, $4) + PLUNDER)); }
      e.say($fmt1("The Franks are in the camp! The plunder of Aquitaine is scattered (%d VP).", PLUNDER));
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "emir")) {
      $set(e.flags, "emir", true);
      e.say("Abd al-Rahman is dead! The Umayyad army loses heart.");
    } else if ((u.id === "charles")) {
      $set(e.flags, "charles", true);
      e.say("Charles has fallen! The Franks waver.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if ((e.side === "um")) {
      if (($T(attackers) && (($5) => {
        let u;
        for (const $6 of $5) {
          u = $6;
          if (!((u.kind === "cavalry"))) return false;
        }
        return true;
      })(attackers) && (($7) => {
        let u;
        for (const $8 of $7) {
          u = $8;
          if ($T(u.spec.get("wall"))) return true;
        }
        return false;
      })(e.at(target, "fr")))) {
        $n.append(out, [-1, "shield wall"]);
      }
      if ($T(e.flags.get("emir"))) {
        $n.append(out, [-1, "the emir is dead"]);
      }
    } else if ($T(e.flags.get("charles"))) {
      $n.append(out, [-1, "Charles is dead"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["H", "woodhill", "c", "camp"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Open ground", "colour", "#b4b878", "ink", "#949a58", "edge", "#7a7e48"]), "fields", $d(["name", "Stubble", "colour", "#cbb874", "ink", "#a8964e", "edge", "#8a7a40"]), "woods", $d(["colour", "#5e7a3a", "ink", "#3a5222", "edge", "#24401a"]), "forest", $d(["name", "Forest", "colour", "#3a5a2a", "ink", "#22401a", "edge", "#122a0c"]), "hills", $d(["name", "The rise", "colour", "#b4a46e", "ink", "#86744a", "edge", "#6a5a34", "shift", 0, "move", $d(["foot", 1, "track", 2, "wheel", 2])]), "woodhill", $d(["name", "Wooded rise", "colour", "#6e7a40", "ink", "#3e5224", "pattern", "trees", "edge", "#2a3a18", "z", 5, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", 4])]), "marsh", $d(["name", "Water meadows", "colour", "#8aa47a", "ink", "#4a7a9a", "edge", "#3e6a6a"]), "town", $d(["name", "Hamlet", "colour", "#c0b090", "ink", "#8a4a2e"]), "camp", $d(["name", "The camp", "colour", "#d8cca8", "ink", "#a04030", "pattern", "town", "edge", "#6a5a40", "z", 7, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "water", $d(["colour", "#4a74a8"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["~..FFF:.:.:FFFm~~", "~.FF.:..:..:FFm~~", "~.Ff.hhHhhh.fFm~~", "~f.f.hHHhHHh.fm~~", "~.:.hhhhhhhhh.m~~", "~.:..h.h.ht...m~~", "~f.:...........m~", "~:.:..:...:..:.m~", "~.:....:.......m~", "~.f..:...:...:.m~", "~:..:.......:..m~", "~f.:..f..:.f...m~", "~.:..:..c..:...m~", "~.f..:..:....:.m~"];
  $M.MAP = MAP;
  ROADS = [["road", ["0914", "0901"]], ["trail", ["0913", "1307", "1106"]], ["trail", ["1106", "1302", "1401"]], ["trail", ["0913", "0310"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0904", "The crest", "1106", "Moussais", "0913", "The camp", "0901", "to Tours", "0914", "to Poitiers", "0108", "Clain", "1609", "Vienne", "1401", "Vieux-Poitiers", "0605", "The rise"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0904", $dict($d(["name", "Crest", "vp", 6, "owner", "fr"]), $d(["for", "um"])), "1106", $dict($d(["name", "Moussais", "vp", 2, "owner", "fr"]), $d(["for", "um"])), "0913", $dict($d(["name", "Camp", "vp", 8, "owner", "um"]), $d(["for", "fr"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  EXITS = $d(["um", $d(["hexes", ["N"], "vp", 1])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["um", $dict($d(["from", ["S", "0913"], "range", 12])), "fr", $dict($d(["from", ["N"], "range", 12]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let um, fr, m, score;
    { const $9 = e.vp("um"), $10 = e.vp("fr");
      um = $9;
      fr = $10;
    }
    m = $sub(um, fr);
    score = $fmt("Umayyads %d VP, Franks %d.", [um, fr]);
    if ((m >= 6)) {
      return ["um", $fmt1("Umayyad victory. %s The Frankish wall breaks, and the road to Tours lies open.", score)];
    }
    if ((m >= 1)) {
      return ["um", $fmt1("Umayyad marginal victory. %s The Franks give ground, and Charles must fight again another day.", score)];
    }
    if ((m > -5)) {
      return ["fr", $fmt1("Frankish marginal victory. %s The wall holds, and in the night the raiders slip away south.", score)];
    }
    return ["fr", $fmt1("Frankish victory. %s The Franks stand like a wall of ice; at dawn they find the tents empty, and the raiders' power north of the Pyrenees broken.", score)];
  };
  $M.VICTORY = VICTORY;
  ARAB = "#e4dcc4";
  $M.ARAB = ARAB;
  BERBER = "#d4c8a4";
  $M.BERBER = BERBER;
  EMIR = "#f0ead8";
  $M.EMIR = EMIR;
  FRANK = "#a8443a";
  $M.FRANK = FRANK;
  NEUSTRIA = "#b4584a";
  $M.NEUSTRIA = NEUSTRIA;
  LEVY = "#bc7262";
  $M.LEVY = LEVY;
  AQUITAINE = "#c8846a";
  $M.AQUITAINE = AQUITAINE;
  UNIT_TYPES = $d(["spear", $d(["name", "Spearmen", "symbol", "infantry", "move", "foot", "at", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  unit = $f((uid, side, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "infantry"), "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  horse = $f((uid, side, a, d, m, hx, long, colour, formation, kw = new $D()) => {
    return $K(unit, null, [uid, side, a, d, m, hx, long, colour, formation], {type: "cavalry"}, kw);
  }, ["uid", "side", "a", "d", "m", "hx", "long", "colour", "formation"], true);
  $M.horse = horse;
  wall = $f((uid, a, d, hx, long, colour, formation, steps = 3, kw = new $D()) => {
    return $K(unit, null, [uid, "fr", a, d, 2, hx, long, colour, formation], {steps: steps, type: "spear", wall: true}, kw);
  }, ["uid", "a", "d", "hx", "long", "colour", "formation", "steps"], true);
  $M.wall = wall;
  UNITS = [$K(horse, null, ["emir", "um", 6, 4, 5, "0911", "Abd al-Rahman al-Ghafiqi and his guard", EMIR, "The emir"], {vp: 4, size: "II"}), $K(horse, null, ["yaman", "um", 6, 3, 5, "0810", "Arab horse of the Yemeni tribes", ARAB, "Arab horse"], {steps: 3, name: "YAMAN"}), $K(horse, null, ["qays", "um", 6, 3, 5, "1010", "Arab horse of the Qaysi tribes", ARAB, "Arab horse"], {steps: 3, name: "QAYS"}), $K(horse, null, ["syria", "um", 5, 3, 5, "0710", "Syrian horse of the junds", ARAB, "Arab horse"], {steps: 3, name: "SYRIA"}), $K(horse, null, ["andal", "um", 5, 3, 5, "1110", "Horsemen of al-Andalus", ARAB, "Arab horse"], {steps: 3, name: "ANDLUS"}), $K(horse, null, ["ber1", "um", 4, 2, 6, "0509", "Berber light horse", BERBER, "Berber horse"], {name: "BERBR1"}), $K(horse, null, ["ber2", "um", 4, 2, 6, "1309", "Berber light horse", BERBER, "Berber horse"], {name: "BERBR2"}), $K(horse, null, ["ber3", "um", 4, 2, 6, "0411", "Berber light horse", BERBER, "Berber horse"], {name: "BERBR3"}), $K(horse, null, ["ber4", "um", 4, 2, 6, "1211", "Berber light horse", BERBER, "Berber horse"], {name: "BERBR4"}), $K(unit, null, ["foot1", "um", 3, 3, 3, "0812", "Berber foot", BERBER, "Foot"], {name: "FOOT1"}), $K(unit, null, ["foot2", "um", 3, 3, 3, "1012", "Berber foot", BERBER, "Foot"], {name: "FOOT2"}), $K(unit, null, ["camp", "um", 1, 2, 2, "0913", "Camp guards, servants and the plunder train", BERBER, "The camp"], {steps: 1, size: "II", name: "CAMP"}), $K(wall, null, ["charles", 6, 6, "0904", "Charles and his household warriors", FRANK, "Charles's host"], {vp: 4, name: "CHARLS", size: "X"}), $K(wall, null, ["aus1", 4, 5, "0904", "Austrasian veterans", FRANK, "Charles's host"], {name: "AUSTR1"}), $K(wall, null, ["aus2", 4, 5, "0805", "Austrasian veterans", FRANK, "Charles's host"], {name: "AUSTR2"}), $K(wall, null, ["aus3", 4, 5, "1005", "Austrasian veterans", FRANK, "Charles's host"], {name: "AUSTR3"}), $K(wall, null, ["aus4", 4, 5, "0605", "Austrasian veterans", FRANK, "Charles's host"], {name: "AUSTR4"}), $K(wall, null, ["neu1", 3, 4, "0505", "Neustrian foot", NEUSTRIA, "Neustrians"], {name: "NEUST1"}), $K(wall, null, ["neu2", 3, 4, "1205", "Neustrian foot", NEUSTRIA, "Neustrians"], {name: "NEUST2"}), $K(wall, null, ["neu3", 3, 4, "1305", "Neustrian foot", NEUSTRIA, "Neustrians"], {name: "NEUST3"}), $K(unit, null, ["lev1", "fr", 2, 3, 2, "0304", "Frankish levies", LEVY, "Levies"], {name: "LEVY1"}), $K(unit, null, ["lev2", "fr", 2, 3, 2, "1404", "Frankish levies", LEVY, "Levies"], {name: "LEVY2"}), $K(horse, null, ["odo", "fr", 5, 3, 5, null, "Duke Odo's Aquitanian horse", AQUITAINE, "Duke Odo of Aquitaine"], {arrive: 4, at: ["0212", "0213", "0214"], name: "ODO", posture: "attack"}), $K(horse, null, ["gascon", "fr", 4, 2, 6, null, "Gascon horsemen", AQUITAINE, "Duke Odo of Aquitaine"], {arrive: 4, at: ["0212", "0213", "0214"], name: "GASCON", posture: "attack"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1e1812", "panel", "#2e261c", "light", "#7e6a4e", "dark", "#080604", "accent", "#e8c070", "button", "#5a4630", "button_hi", "#a08462", "button_lo", "#1e1812", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE BATTLE. The Umayyads move first. The Franks stand on a rise across the old Roman road, the river Clain on one side of the field and the Vienne on the other. The rise costs 2 to climb and gives a column; where it's wooded, two. The Franks are hidden: units are seen only within 2 hexes (1 in woods), and at dusk only next door.", "HORSE AND FOOT. Almost the whole Umayyad army is mounted, and in the open cavalry gain a column for their shock, unless the defenders are spearmen in close order: Charles's veterans and the Neustrians. Against them an attack by horsemen alone loses a column too (the shield wall). The Frankish foot move only 2.", "THE CAMP. On turn 4 Duke Odo's Aquitanian and Gascon horse ford the Clain in the south-west and make for the Umayyad camp and its plunder. If Abd al-Rahman is killed, Umayyad attacks lose a column for the rest of the day; if Charles is, Frankish attacks do.", "WINNING. The Umayyads score the crest (6) and Moussais (2) if they hold them at the end, 1 for each step that rides off the north edge for Tours, and every Frankish step destroyed (Charles 4 more). The Franks score the camp (8) if they hold it at the end, 6 more the first time they get into it (the plunder is scattered), and every Umayyad step (the emir 4 more). The Umayyads must finish ahead to win, 6 ahead for a clear victory; the Franks win clearly if 5 or more ahead."];
  $M.HELP = HELP;
  ICON = "tours";
  $M.ICON = ICON;
  draw_icon = grognard.icon("tours")((p, n) => {
    let k, x;
    p.fill("#e8b070");
    p.rect(0, 0, n, $mul(n, 0.3), "#c87a4a");
    p.disc($mul(n, 0.5), $mul(n, 1.25), $mul(n, 0.75), "#6e7a40");
    for (let $11 = 0, $11e = 5; $11 < $11e; $11 += 1) {
      k = $11;
      x = $mul(n, (0.14 + (k * 0.18)));
      p.line($add(x, $mul(n, 0.03)), $mul(n, 0.12), $add(x, $mul(n, 0.03)), $mul(n, 0.6), "#3a2a1a", Math.max(1, Math.floor(n / 48)));
      p.rect($add(x, $mul(n, 0.015)), $mul(n, 0.1), $mul(n, 0.03), $mul(n, 0.05), "#d8d8d0");
    }
    for (let $12 = 0, $12e = 5; $12 < $12e; $12 += 1) {
      k = $12;
      x = $mul(n, (0.14 + (k * 0.18)));
      p.disc(x, $mul(n, 0.62), $mul(n, 0.11), "#a8443a");
      p.disc(x, $mul(n, 0.62), $mul(n, 0.035), "#d8c070");
    }
    p.rect(0, $mul(n, 0.82), n, $mul(n, 0.18), "#4e5a2a");
    return null;
  });
  $M.draw_icon = draw_icon;
}
