// Written by tools/port_grognard.py from the Python game fulda: change that instead.
import { $D, $K, $T, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $mod, $modn, $mul, $n, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, sound, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, WEATHER, WEATHER_TYPES, AIR, GELNHAUSEN, BREAKTHROUGH, night, ON_TURN, ON_END_TURN, COMBAT_SHIFTS, CAN_SUPPORT, TERRAIN, HEXSIDES, ROAD_TYPES, MAP, ROWS, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, EXIT_VP, MARGIN, HANAU, EXITS, SUPPLY, _score, VICTORY, UNIT_TYPES, US, US2, BW, SU, SU2, SU3, u, division, MR, TK, NORTH, SOUTH, UNITS, PANELS, CHROME, HELP, ICON, s_armcav, s_helo, _poly, _star, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  sound = $req("sound");
  $M.counters = counters;
  $M.sound = sound;
  ID = "fulda";
  $M.ID = ID;
  TITLE = "Fulda Gap";
  $M.TITLE = TITLE;
  SUBTITLE = "Hesse, November 1983: a war that never was";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["November 1983. Detente is dead. The Americans are putting Pershing missiles into West Germany, a Korean airliner has been shot down over Sakhalin, and in Moscow the KGB is hunting for signs that the West means to strike first. Then NATO begins Able Archer 83, an exercise in which its headquarters practise, in new codes and with new procedures, the release of nuclear weapons.", "In this game the men in Moscow believe it. On the night of 10 November, as the exercise reaches its climax, the Group of Soviet Forces in Germany is ordered to strike before NATO can: at once, and without nuclear weapons, in the hope of reaching the Rhine before the West decides to use its own.", "The road to Frankfurt runs through the Fulda Gap, the low country between the Vogelsberg and the Rhön. On the border is the 11th Armored Cavalry Regiment, the Blackhorse. Behind it the 3rd Armored Division is still in its barracks round Frankfurt. Coming at them is the 8th Guards Army, the army that took Berlin."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "wp", "name", "Soviets", "adj", "Soviet", "colour", "#d0806c", "ink", "#140806", "flag", "star", "posture", "attack", "about", "Break through the Fulda Gap and down the Kinzig valley to Gelnhausen before NATO can stop you, or before it decides it must go nuclear to do so."]), $d(["id", "nato", "name", "NATO forces", "adj", "NATO", "colour", "#8ab0cc", "ink", "#081018", "flag", "cross", "posture", "defend", "about", "Hold the covering force line as long as it can live, bring up the 3rd Armored and the 8th Infantry Divisions, and keep the Soviets out of the Kinzig valley."])];
  $M.SIDES = SIDES;
  ORDER = ["wp", "nato"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    return [$fmt1("%d Nov 1983", (11 + Math.floor((t - 1) / 2))), ($T($mod(t, 2)) ? "Day" : "Night")];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  WEATHER = $d([1, "strike", 2, "night", 3, "overcast", 4, "night", 5, "rain", 6, "night", 7, "clear", 8, "night", 9, "fog", 10, "night", 11, "clear", 12, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["strike", $d(["name", "Clear: Soviet air", "icon", "sun", "air", false]), "clear", $d(["name", "Clear: A-10s", "icon", "sun", "air", true]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  AIR = ["nato"];
  $M.AIR = AIR;
  GELNHAUSEN = "0816";
  $M.GELNHAUSEN = GELNHAUSEN;
  BREAKTHROUGH = 4;
  $M.BREAKTHROUGH = BREAKTHROUGH;
  night = (e) => {
    return ($get(e.weather(), "id") === "night");
  };
  $M.night = night;
  ON_TURN = (e, side) => {
    if ((side === "wp")) {
      if ((e.turn === 1)) {
        e.say("H-hour. The barrage lifts from the border, and the first regiments of the 39th Guards come across at Rasdorf and Tann.");
      }
      if ((e.turn === 3)) {
        e.say("The 79th Guards Tank Division, the second echelon, is at the border.");
      }
      if ((e.turn === 7)) {
        e.say("The 1st Guards Tank Army is coming up behind the 8th Guards Army.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("Able Archer is called off. Every unit in V Corps is ordered to its war positions, hours too late.");
      }
      if ((e.turn === 2)) {
        e.say("The Bundeswehr's Panzerbrigade 14 comes down from Neustadt, and the rest of the 3rd Armored from Friedberg and Kirch-Göns.");
      }
      if ((e.turn === 5)) {
        e.say("The 8th Infantry Division is coming up the Kinzig from Frankfurt.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_END_TURN = (e) => {
    let held, out;
    held = (e.control.get(grognard.hexgrid.parse(GELNHAUSEN)) === "wp");
    out = (e.exited.get("wp", 0) >= BREAKTHROUGH);
    if (($T(held) || $T(out))) {
      e.finish("wp", $fmt("Soviet victory: breakthrough. %s The road to Frankfurt is open, and SACEUR asks for the release of nuclear weapons. The war that was to stay conventional is about to end being so. %s", [($T(held) ? "Gelnhausen has fallen." : "Soviet tanks are past Hanau."), _score(e)]));
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (!$T(attackers)) {
      return out;
    }
    if ((e.side === "wp")) {
      if ((e.turn === 1)) {
        $n.append(out, [1, "surprise and the air offensive"]);
      } else if ($T(night(e))) {
        $n.append(out, [-1, "NATO thermal sights"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  CAN_SUPPORT = (e, u) => {
    if ((u.kind !== "helo")) {
      return true;
    }
    return !$in($get(e.weather(), "id"), ["night", "fog"]);
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  TERRAIN = $d(["clear", $d(["name", "Open", "colour", "#a8b27a", "ink", "#8a9660", "edge", "#6e7a48", "move", $d(["foot", 1, "track", 1, "wheel", 1, "air", 1])]), "fields", $d(["name", "Farmland", "colour", "#bcb47e", "ink", "#9c9460", "edge", "#7c7448", "move", $d(["foot", 1, "track", 1, "wheel", 2, "air", 1])]), "woods", $d(["colour", "#5a6e3c", "ink", "#3a4a22", "edge", "#24341a", "move", $d(["foot", 2, "track", 3, "wheel", 4, "air", 1])]), "forest", $d(["colour", "#3c5430", "ink", "#22361a", "edge", "#14240e", "move", $d(["foot", 2, "track", 4, "wheel", null, "air", 1])]), "hills", $d(["colour", "#b2a274", "ink", "#86764a", "edge", "#665630", "move", $d(["foot", 2, "track", 2, "wheel", 3, "air", 1])]), "town", $d(["colour", "#b8ae9c", "ink", "#7a4436", "move", $d(["foot", 1, "track", 1, "wheel", 1, "air", 1])]), "city", $d(["name", "Fulda", "colour", "#aaa498", "ink", "#6a5048", "stack", 4, "move", $d(["foot", 1, "track", 2, "wheel", 1, "air", 1])])]);
  $M.TERRAIN = TERRAIN;
  HEXSIDES = $d(["river", $d(["name", "The Fulda", "colour", "#4a7ab0", "cost", $d(["foot", 2, "track", 3, "wheel", 3, "air", 0])])]);
  $M.HEXSIDES = HEXSIDES;
  ROAD_TYPES = $d(["road", $d(["name", "Autobahn and Bundesstraße", "cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5, "air", 1])]), "trail", $d(["name", "Country road", "cost", $d(["foot", 1, "track", 1, "wheel", 1, "air", 1])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  MAP = ["::.:.hhfhh.:..f..:..t.FFFF", ".:.:hhhfhh..:.ff.:..:.FfF.", ":.:.hhFhhh...f..:.:..:.ff.", ".::.hhFFhh.:.:...:..:.:..:", ":.:.hFFhhh.:...:..:..t...:", ".:.:hhFhh..:t...:..:.:..:.", ":.:..hFhh.:...:.:..:..:.h.", ".:.:.hhh.:..:...:.:..:.hhh", ":.:.:.h.:.:..:.:..:C..hhFh", ".:.:..:.:..:...:.hh:.:hFFh", ":.:.:.:..:..:..hhf..:.hhFF", ".:..:.:.:.ff..hhf.:.:hhFhh", ":.:.:..::ff.:.t:hf...:hhhF", ".:.:..:fff:t.::fff.F..hFhh", ":.:..f::FFF.:FFFF.FF.fhhhF", ".:.:..:t:FFFFFFFFFFF.ffhhh", ":.:..:.:FFFFFFFFFFF..f.hhh", ".:..:.FFFFFFFFFFFFF.:..f.h"];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  RIVERS = [["river", (() => {
    const $r = [];
    let r;
    for (let $2 = 1, $2e = 13; $2 < $2e; $2 += 1) {
      r = $2;
      $r.push($fmt1("20%02d:NE,SE", r));
    }
    return $r;
  })()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["2101", "2105", "2009", "2115", "2218"]], ["road", ["2606", "2205", "2009"]], ["road", ["2009", "1513", "1214", "0816", "0117"]], ["road", ["2009", "1306", "0105"]], ["road", ["2101", "0102"]], ["trail", ["2612", "2411", "2009"]], ["trail", ["1306", "0910", "0816"]], ["trail", ["2205", "2603"]], ["trail", ["2115", "1513"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["2009", "Fulda", "2205", "Hünfeld", "2101", "Bad Hersfeld", "1306", "Lauterbach", "1513", "Schlüchtern", "1214", "Steinau", "0816", "Gelnhausen", "2606", "Rasdorf (Point Alpha)", "2612", "Tann", "0117", "To Hanau and Frankfurt", "0105", "To Alsfeld", "0102", "To Kassel", "0608", "Vogelsberg", "2414", "Rhön", "2412", "Wasserkuppe", "1316", "Spessart", "2402", "Seulingswald"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["2009", $d(["name", "Fulda", "vp", 6, "owner", "nato"]), "2205", $d(["name", "Hünfeld", "vp", 2, "owner", "nato"]), "2101", $d(["name", "Bad Hersfeld", "vp", 3, "owner", "nato"]), "1306", $d(["name", "Lauterbach", "vp", 2, "owner", "nato"]), "1513", $d(["name", "Schlüchtern", "vp", 3, "owner", "nato"]), "1214", $d(["name", "Steinau", "vp", 2, "owner", "nato"]), GELNHAUSEN, $d(["name", "Gelnhausen", "vp", 4, "owner", "nato"])]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  EXIT_VP = 3;
  $M.EXIT_VP = EXIT_VP;
  MARGIN = 6;
  $M.MARGIN = MARGIN;
  HANAU = (() => {
    const $r = [];
    let r;
    for (let $4 = 14, $4e = 19; $4 < $4e; $4 += 1) {
      r = $4;
      $r.push($fmt1("01%02d", r));
    }
    return $r;
  })();
  $M.HANAU = HANAU;
  EXITS = $d(["wp", $d(["hexes", HANAU, "vp", EXIT_VP])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["wp", $dict($d(["from", ["E"], "range", 14])), "nato", $dict($d(["from", ["W", "S"], "range", 14]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Soviets %d VP, NATO %d.", [e.vp("wp"), e.vp("nato")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("wp"), e.vp("nato"));
    if ((m >= (MARGIN + 8))) {
      return ["wp", $fmt1("Soviet victory. %s Fulda and the gap are lost, and V Corps is broken. NATO must choose between the Rhine and the bomb.", _score(e))];
    }
    if ((m >= MARGIN)) {
      return ["wp", $fmt1("Soviet marginal victory. %s The gap is through, but the Kinzig valley holds, for now.", _score(e))];
    }
    if ((m > (MARGIN - 8))) {
      return ["nato", $fmt1("NATO marginal victory. %s V Corps has bent and not broken. In Moscow and Washington, someone has time to pick up a telephone.", _score(e))];
    }
    return ["nato", $fmt1("NATO victory. %s The 8th Guards Army has spent itself in the gap, and the war stops short of the nuclear threshold.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["armcav", $d(["name", "Armored cavalry", "symbol", "armcav", "move", "track", "armor", true, "spot", 3]), "helo", $d(["name", "Attack helicopters", "symbol", "helo", "move", "air", "zoc", false, "support", true, "sound", "rotor"]), "mrr", $d(["name", "Motor rifles", "symbol", "mech", "move", "track", "armor", false])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  US = "#8ab0cc";
  $M.US = US;
  US2 = "#9cbcd2";
  $M.US2 = US2;
  BW = "#a4b4a0";
  $M.BW = BW;
  SU = "#d0806c";
  $M.SU = SU;
  SU2 = "#c47664";
  $M.SU2 = SU2;
  SU3 = "#b86e5e";
  $M.SU3 = SU3;
  u = $f((uid, side, kind, a, d, m, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  division = (prefix, number, formation, colour, kinds, arrive, at) => {
    let out, k, kind, tank;
    out = [];
    { let $5n = 1; for (const $5 of kinds) {
      k = $5n++;
      kind = $5;
      tank = (kind === "armor");
      $n.append(out, $K(u, null, [$fmt("%s%d", [prefix, k]), "wp", kind, ($T(tank) ? 6 : 5), 4, 6, null, formation, colour, $fmt("%s regiment, %s", [($T(tank) ? "A tank" : "A motor rifle"), formation])], {name: $fmt("%d/%d", [number, k]), arrive: arrive, at: $add($slice(at, $modn((k - 1), $b.len(at))), $slice(at, null, $modn((k - 1), $b.len(at))))}));
    } }
    return out;
  };
  $M.division = division;
  { const $6 = "mrr", $7 = "armor";
    MR = $6;
    TK = $7;
  }
  $M.MR = MR;
  $M.TK = TK;
  NORTH = ["2604", "2605", "2606", "2607"];
  $M.NORTH = NORTH;
  SOUTH = ["2611", "2612", "2610", "2613"];
  $M.SOUTH = SOUTH;
  UNITS = $add($add($add($add($add([$K(u, null, ["1acr", "nato", "armcav", 5, 5, 7, "2406", "11th Armored Cavalry", US, "1st Squadron, 11th Armored Cavalry (Fulda)"], {size: "II", name: "1/11"}), $K(u, null, ["2acr", "nato", "armcav", 5, 5, 7, "2303", "11th Armored Cavalry", US, "2nd Squadron, 11th Armored Cavalry (Bad Hersfeld)"], {size: "II", name: "2/11"}), $K(u, null, ["3acr", "nato", "armcav", 5, 5, 7, "2411", "11th Armored Cavalry", US, "3rd Squadron, 11th Armored Cavalry (Bad Kissingen)"], {size: "II", name: "3/11"}), $K(u, null, ["4acr", "nato", "helo", 3, 2, 8, "2108", "11th Armored Cavalry", US, "4th (Air Cavalry) Squadron, 11th Armored Cavalry"], {size: "II", name: "4/11", range: 2, steps: 1}), $K(u, null, ["jg", "nato", "infantry", 2, 4, 3, "2009", "Territorialheer", BW, "Heimatschutz battalion, Fulda"], {size: "II", name: "HSCHZ"}), $K(u, null, ["3ad2", "nato", "armor", 7, 7, 6, GELNHAUSEN, "3rd Armored Division", US2, "2nd Brigade, 3rd Armored Division (Gelnhausen)"], {size: "X", name: "2/3AD", steps: 3}), $K(u, null, ["3ad1", "nato", "armor", 7, 7, 6, null, "3rd Armored Division", US2, "1st Brigade, 3rd Armored Division (Kirch-Göns)"], {size: "X", name: "1/3AD", steps: 3, arrive: 2, at: ["0107", "0108", "0106"]}), $K(u, null, ["3ad3", "nato", "mech", 6, 7, 6, null, "3rd Armored Division", US2, "3rd Brigade, 3rd Armored Division (Friedberg)"], {size: "X", name: "3/3AD", steps: 3, arrive: 2, at: ["0110", "0111", "0109"]}), $K(u, null, ["3adart", "nato", "sp_art", 6, 2, 4, "0915", "3rd Armored Division", US2, "3rd Armored Division Artillery"], {size: "III", name: "3AD", range: 3}), $K(u, null, ["3adav", "nato", "helo", 4, 2, 8, "0714", "3rd Armored Division", US2, "3rd Armored Division aviation: AH-1 Cobras"], {size: "II", name: "COBRA", range: 2, steps: 1}), $K(u, null, ["vart", "nato", "sp_art", 7, 2, 4, null, "V Corps", US2, "V Corps Artillery"], {size: "X", name: "V CORPS", range: 4, arrive: 2, at: ["0113", "0112"]}), $K(u, null, ["pzb14", "nato", "armor", 7, 6, 6, null, "5th Panzer Division", BW, "Panzerbrigade 14 (Neustadt in Hessen)"], {size: "X", name: "PZB14", steps: 3, arrive: 2, at: ["0601", "0701", "0501"]}), $K(u, null, ["8id1", "nato", "mech", 6, 7, 6, null, "8th Infantry Division", US, "1st Brigade, 8th Infantry Division (Mechanized)"], {size: "X", name: "1/8ID", steps: 3, arrive: 4, at: ["0117", "0118", "0116"]}), $K(u, null, ["8id2", "nato", "mech", 6, 7, 6, null, "8th Infantry Division", US, "2nd Brigade, 8th Infantry Division (Mechanized)"], {size: "X", name: "2/8ID", steps: 3, arrive: 5, at: ["0117", "0116", "0118"]}), $K(u, null, ["8id3", "nato", "armor", 7, 7, 6, null, "8th Infantry Division", US, "3rd Brigade, 8th Infantry Division (Mechanized)"], {size: "X", name: "3/8ID", steps: 3, arrive: 6, at: ["0117", "0118", "0116"]}), $K(u, null, ["desant", "wp", "para", 3, 3, 3, "2007", "35th Air Assault Brigade", SU, "An air assault battalion, landed on the Fulda bridges"], {size: "II", name: "DESNT"}), $K(u, null, ["art1", "wp", "sp_art", 7, 2, 4, null, "8th Guards Army", SU, "An army artillery brigade"], {size: "X", name: "8GA", range: 3, arrive: 1, at: NORTH}), $K(u, null, ["art2", "wp", "rocket", 6, 2, 4, null, "8th Guards Army", SU, "An army rocket launcher regiment"], {size: "III", name: "8GA", range: 3, arrive: 1, at: SOUTH}), $K(u, null, ["hind", "wp", "helo", 5, 2, 8, null, "8th Guards Army", SU, "An attack helicopter regiment: Mi-24 Hinds"], {size: "III", name: "HIND", range: 2, steps: 1, arrive: 1, at: NORTH})], division("39g", 39, "39th Guards Motor Rifle Division", SU, [MR, MR, MR, TK], 1, NORTH)), division("57g", 57, "57th Guards Motor Rifle Division", SU, [MR, MR, MR, TK], 1, SOUTH)), division("79g", 79, "79th Guards Tank Division", SU2, [TK, TK, TK, MR], 3, NORTH)), division("27g", 27, "27th Guards Motor Rifle Division", SU2, [MR, MR, MR, TK], 5, SOUTH)), division("1gta", 1, "1st Guards Tank Army", SU3, [TK, TK, TK, MR], 7, NORTH));
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#14181a", "panel", "#22282a", "light", "#647276", "dark", "#06080a", "accent", "#e0b050", "button", "#3a4448", "button_hi", "#7c8c90", "button_lo", "#14181a", "red", "#c02a22"]);
  $M.CHROME = CHROME;
  HELP = ["THE ATTACK. The Soviets move first. The 39th and 57th Guards Motor Rifle Divisions cross the border at Rasdorf and Tann on the first day, with an air assault battalion already down on the bridges north of Fulda. The 79th Guards Tank Division follows on the second day, the 27th Guards on the third, and a division of the 1st Guards Tank Army on the fourth. NATO has the 11th Armored Cavalry on the border, the 2nd Brigade of the 3rd Armored at Gelnhausen, the rest of the 3rd Armored and Panzerbrigade 14 on the second turn, and the 8th Infantry Division from the fourth.", "DAY AND NIGHT. Each day is two turns. On the first day the Soviets have surprise and the air, and every Soviet attack gains a column. At night units see only the next hex, helicopters don't fly, and Soviet attacks lose a column to NATO's thermal sights. On clear days after the first, NATO's A-10s give every NATO attack a column. The Fulda river costs 2 or 3 to cross and halves an attack across it, except on the roads' bridges.", "HELICOPTERS. The Cobras, the Blackhorse's air cavalry and the Hinds are support units, like guns: they fly a point a hex over anything, have no zone of control, and add their strength to attacks (and to the defence) within two hexes, or attack alone.", $fmt("WINNING. If the Soviets hold Gelnhausen at the end of a turn, or get %d steps off the west edge toward Frankfurt, they win at once: the road to the Rhine is open and NATO must decide whether to go nuclear. Otherwise each side scores the enemy steps it destroys and the towns it holds at the end (Fulda 6, Gelnhausen 4, Bad Hersfeld and Schlüchtern 3, the rest 2), and the Soviets %d a step off the west edge. The Soviets must finish %d VP ahead to win.", [BREAKTHROUGH, EXIT_VP, MARGIN])];
  $M.HELP = HELP;
  ICON = "fulda";
  $M.ICON = ICON;
  s_armcav = grognard.symbol("armcav")((p, x, y, w, h, c) => {
    $get(counters.SYMBOLS, "cavalry")(p, x, y, w, h, c);
    return null;
  });
  $M.s_armcav = s_armcav;
  s_helo = grognard.symbol("helo")((p, x, y, w, h, c) => {
    let cx, cy, l, r, t, b;
    { const $8 = (x + ((w - 1) / 2)), $9 = (y + ((h - 1) / 2));
      cx = $8;
      cy = $9;
    }
    { const $10 = (x + Math.floor(w / 5)), $11 = (($add(x, w) - 1) - Math.floor(w / 5));
      l = $10;
      r = $11;
    }
    { const $12 = (y + Math.floor(h / 4)), $13 = (($add(y, h) - 1) - Math.floor(h / 4));
      t = $12;
      b = $13;
    }
    p.line(l, t, r, b, c);
    p.line(l, b, r, t, c);
    p.line(l, t, l, b, c);
    p.line(r, t, r, b, c);
    p.set(cx, cy, c);
    return null;
  });
  $M.s_helo = s_helo;
  $set(counters.PICTURES, "helo", ["###########", ".....#.....", "..######...", "#########..", "#.#######..", "...#####...", "...#...#...", "..#######.."]);
  $set(counters.PICTURES, "armcav", $get(counters.PICTURES, "armor"));
  $set(sound.EFFECTS, "rotor", (() => sound.mixdown(sound.seq(...(() => {
    const $r = [];
    let k;
    for (let $15 = 0, $15e = 6; $15 < $15e; $15 += 1) {
      k = $15;
      $r.push($add(sound.noise(0.05, 0.35, 10, k, 0.15), $mul([0.0], 1500)));
    }
    return $r;
  })()), sound.tone(90, 0.6, "saw", 0.06))));
  _poly = (p, n, pts, c) => {
    let y0, y1, y, yc, xs, ax, ay, bx, by, a, b, x0, x1;
    pts = (($16) => {
      const $r = [];
      let x, y;
      for (const $17 of $16) {
        const $18 = $u($17);
        x = $18[0];
        y = $18[1];
        $r.push([$mul(x, n), $mul(y, n)]);
      }
      return $r;
    })(pts);
    y0 = $b.int($b.min((($19) => {
      const $r = [];
      let _, y;
      for (const $20 of $19) {
        const $21 = $u($20);
        _ = $21[0];
        y = $21[1];
        $r.push(y);
      }
      return $r;
    })(pts)));
    y1 = ($b.int($b.max((($22) => {
      const $r = [];
      let _, y;
      for (const $23 of $22) {
        const $24 = $u($23);
        _ = $24[0];
        y = $24[1];
        $r.push(y);
      }
      return $r;
    })(pts))) + 1);
    for (let $25 = y0, $25e = y1; $25 < $25e; $25 += 1) {
      y = $25;
      yc = (y + 0.5);
      xs = [];
      for (const $26 of $b.zip(pts, $add($slice(pts, 1), $slice(pts, null, 1)))) {
        const $27 = $u($26);
        const $28 = $u($27[0]);
        ax = $28[0];
        ay = $28[1];
        const $29 = $u($27[1]);
        bx = $29[0];
        by = $29[1];
        if (!$eq((ay <= yc), (by <= yc))) {
          $n.append(xs, (ax + ($mul((yc - ay), $sub(bx, ax)) / $sub(by, ay))));
        }
      }
      $n.sort(xs, null, null);
      for (const $30 of $b.zip($slice(xs, null, null, 2), $slice(xs, 1, null, 2))) {
        const $31 = $u($30);
        a = $31[0];
        b = $31[1];
        { const $32 = Math.trunc((a + 0.5)), $33 = Math.trunc((b + 0.5));
          x0 = $32;
          x1 = $33;
        }
        if ((x1 > x0)) {
          p.rect(x0, y, (x1 - x0), 1, c);
        }
      }
    }
    return null;
  };
  $M._poly = _poly;
  _star = (p, n, cx, cy, r, c) => {
    let math, pts, k, a, rr;
    math = $req("math");
    pts = [];
    for (let $34 = 0, $34e = 10; $34 < $34e; $34 += 1) {
      k = $34;
      a = ((-math.pi / 2) + ((k * math.pi) / 5));
      rr = (($modn(k, 2) === 0) ? r : $mul(r, 0.4));
      $n.append(pts, [$add(cx, $mul(rr, math.cos(a))), $add(cy, $mul(rr, math.sin(a)))]);
    }
    _poly(p, n, pts, c);
    return null;
  };
  $M._star = _star;
  draw_icon = grognard.icon("fulda")((p, n) => {
    let ink, k;
    p.fill("#b8c0c2");
    p.rect(0, $mul(n, 0.3), n, $mul(n, 0.3), "#a8b0b2");
    p.disc($mul(n, 0.02), $mul(n, 0.74), $mul(n, 0.42), "#587448");
    p.disc($mul(n, 1.0), $mul(n, 0.7), $mul(n, 0.44), "#4c6640");
    p.rect(0, $mul(n, 0.78), n, $mul(n, 0.22), "#8a8458");
    ink = "#141a14";
    p.rect($mul(n, 0.17), $mul(n, 0.7), $mul(n, 0.66), $mul(n, 0.1), ink);
    p.disc($mul(n, 0.17), $mul(n, 0.75), $mul(n, 0.05), ink);
    p.disc($mul(n, 0.83), $mul(n, 0.75), $mul(n, 0.05), ink);
    for (let $35 = 0, $35e = 6; $35 < $35e; $35 += 1) {
      k = $35;
      p.disc($mul(n, (0.22 + (k * 0.112))), $mul(n, 0.755), $mul(n, 0.035), "#4a544a");
    }
    _poly(p, n, [[0.1, 0.62], [0.2, 0.58], [0.88, 0.58], [0.9, 0.66], [0.86, 0.71], [0.16, 0.71]], "#263024");
    _poly(p, n, [[0.36, 0.58], [0.4, 0.5], [0.48, 0.46], [0.62, 0.46], [0.7, 0.5], [0.72, 0.58]], "#2e3a2a");
    p.line($mul(n, 0.04), $mul(n, 0.5), $mul(n, 0.4), $mul(n, 0.52), "#263024", Math.max(2, Math.floor(n / 28)));
    _star(p, n, 0.56, 0.525, 0.055, "#d8301e");
    return null;
  });
  $M.draw_icon = draw_icon;
}
