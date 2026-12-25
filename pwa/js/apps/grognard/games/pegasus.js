// Written by tools/port_grognard.py from the Python game pegasus: change that instead.
import { $D, $K, $T, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $modn, $mul, $n, $set, $slice, $sub } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, PARAS, SCHMIDT, DAWN, LOVAT, COMMANDOS, HOWARD, WEATHER, WEATHER_TYPES, dark, ON_TURN, ON_MOVE, COMBAT_SHIFTS, LEGEND, TERRAIN, HEXSIDES, MAP, ROWS, CANAL_COL, ORNE_COL, RIVERS, ROADS, LABELS, CANAL_EAST, RELIEF_VP, OBJECTIVES, CANAL_BRIDGE, STEP_VP, MARGIN, SUPPLY, _score, VICTORY, UNIT_TYPES, OXF, RE, PARA, CDO, GR, PZ, u, UNITS, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "pegasus";
  $M.ID = ID;
  TITLE = "Pegasus Bridge";
  $M.TITLE = TITLE;
  SUBTITLE = "Normandy, 6 June 1944";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["The night of 5 June 1944. Before the seaborne landings at dawn, the British 6th Airborne Division is to drop east of the Orne and guard the left flank of the invasion. Its only way back to the beaches is over two bridges a few hundred yards apart: one over the Caen Canal at Bénouville, one over the River Orne.", "Major John Howard's D Company of the 2nd Oxfordshire and Buckinghamshire Light Infantry, with a party of Royal Engineers, has come in by glider to take them before they can be blown. At sixteen minutes past midnight the first glider ploughed through the wire fifty yards from the canal bridge. Lieutenant Brotheridge led his platoon across it and was shot down at the far end.", "Both bridges are taken. The sappers find the charges were never laid in them. The wireless operator is sending the codewords: Ham and Jam.", "Now the company must hold. The 7th Parachute Battalion is gathering on its drop zone east of the Orne and will come over the bridges to help. The 21st Panzer Division is south of Caen. And Lord Lovat's commandos are to land on Sword Beach at dawn and march here, to be across the bridges by noon."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "de", "name", "Germans", "adj", "German", "colour", "#9aa2a4", "ink", "#101010", "flag", "cross", "posture", "attack", "about", "Retake the bridges, the canal bridge above all, and cut the airborne division off from the beaches."]), $d(["id", "br", "name", "British", "adj", "British", "colour", "#b4a474", "ink", "#101010", "posture", "defend", "about", "Hold both bridges until relieved: the 7th Parachute Battalion tonight, Lovat's commandos at midday."])];
  $M.SIDES = SIDES;
  ORDER = ["de", "br"];
  $M.ORDER = ORDER;
  TURNS = 14;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m, h;
    m = (30 + ((t - 1) * 60));
    h = Math.floor(m / 60);
    return ["6 Jun 1944", $fmt("%d:%02d %s", [($modn((h - 1), 12) + 1), $modn(m, 60), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  PARAS = 3;
  $M.PARAS = PARAS;
  SCHMIDT = 2;
  $M.SCHMIDT = SCHMIDT;
  DAWN = 6;
  $M.DAWN = DAWN;
  LOVAT = 13;
  $M.LOVAT = LOVAT;
  COMMANDOS = ["6cdo", "45cdo"];
  $M.COMMANDOS = COMMANDOS;
  HOWARD = "howard";
  $M.HOWARD = HOWARD;
  WEATHER = $d([1, "night", DAWN, "dawn", (DAWN + 1), "clear"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1]), "dawn", $d(["name", "First light", "icon", "fog", "air", false])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  dark = (e) => {
    return ($get(e.weather(), "id") === "night");
  };
  $M.dark = dark;
  ON_TURN = (e, side) => {
    if ((side === "de")) {
      if ((e.turn === 1)) {
        e.say("In Bénouville the garrison is stirring. Shots from the gardens; flares over the canal.");
      }
      if ((e.turn === SCHMIDT)) {
        e.say("Major Schmidt, the bridge commandant, drives up from Ranville in his car to see what the firing is about, and is taken prisoner at the Orne bridge.");
      }
      if ((e.turn === (DAWN + 1))) {
        e.say("A Luftwaffe bomber drops a bomb on the canal bridge. It bounces off the girders and fails to go off.");
      }
    } else {
      if ((e.turn === PARAS)) {
        e.say("The first of the 7th Parachute Battalion come over the Orne at the double: Lieutenant-Colonel Pine-Coffin has a third of his men.");
      }
      if ((e.turn === DAWN)) {
        e.say("First light. Out at sea the bombardment of Sword Beach rolls like thunder.");
      }
      if ((e.turn === LOVAT)) {
        e.say("Bagpipes on the Ouistreham road. Lord Lovat's commandos are coming, piper Bill Millin playing \"Blue Bonnets over the Border\".");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_MOVE = (e, unit, path) => {
    if (($in(unit.id, COMMANDOS) && !($T(e.flags.get("relieved"))) && (($1) => {
      let h;
      for (const $2 of $1) {
        h = $2;
        if ((hexgrid.distance(h, CANAL_EAST) === 0)) return true;
      }
      return false;
    })($slice(path, 1)))) {
      $set(e.flags, "relieved", true);
      { const $3 = e.bonus, $4 = "br"; $set($3, $4, ($get($3, $4) + RELIEF_VP)); }
      e.say("The commandos march over the canal bridge under fire. Lovat shakes Howard's hand and apologises for being two and a half minutes late.");
    }
    return null;
  };
  $M.ON_MOVE = ON_MOVE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (($T(attackers) && $T(dark(e)))) {
      $n.append(out, [-1, "darkness"]);
    }
    if (((e.side === "de") && (($5) => {
      let u;
      for (const $6 of $5) {
        u = $6;
        if ($eq(u.id, HOWARD)) return true;
      }
      return false;
    })(e.at(target)))) {
      $n.append(out, [-1, "Howard"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["c", "cafe", "p", "park"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#8eb466", "ink", "#76984e", "edge", "#5e7e3e"]), "fields", $d(["name", "Fields", "colour", "#b0be6e", "ink", "#94a456", "edge", "#76863e"]), "woods", $d(["name", "Orchards and woods", "colour", "#4e7a3a", "ink", "#2e5424"]), "marsh", $d(["name", "Water meadows", "colour", "#7a9e7e", "ink", "#4a7a98"]), "town", $d(["name", "Village", "colour", "#b4ac96", "ink", "#7e3e2e"]), "cafe", $d(["name", "Café Gondrée", "colour", "#b4ac96", "ink", "#8a4a32", "pattern", "town", "edge", "#5a5048", "z", 7, "move", $d(["foot", 1, "track", 1, "wheel", 1]), "shift", -1, "open", false, "los", false, "stand", true]), "park", $d(["name", "Château park", "colour", "#5a8446", "ink", "#36602c", "pattern", "trees", "edge", "#24401a", "z", 5, "move", $d(["foot", 2, "track", 3, "wheel", 4]), "shift", -1, "open", false, "los", false])]);
  $M.TERRAIN = TERRAIN;
  HEXSIDES = $d(["canal", $d(["name", "Caen Canal", "colour", "#2e64b0", "width", 3, "cost", $d(["foot", null, "track", null, "wheel", null]), "halve", true]), "orne", $d(["name", "River Orne", "colour", "#3a74c0", "width", 3, "cost", $d(["foot", null, "track", null, "wheel", null]), "halve", true])]);
  $M.HEXSIDES = HEXSIDES;
  MAP = [":.:.::..:.mm.m:.::", ".:..:...:.m.mm.:.:", ":..:.f..:.mm.m.f..", "..:..tt.:.m..:.ff:", ".:..:.tt:..:.:..:.", ":..:...:...:.:.:..", "..:..:..c::.:tt..:", ".:..:..:.:..:t.:.:", "..:..tt.:..:..::t.", ":.:..ttt..m.m.:tt:", "..:..:t.:mm.m:.:..", ".:..fp..:.mm.m.:.:", "..:.ppt.:..m.m:..:", ":..:.p.:.:mm.m.:.."];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  CANAL_COL = 9;
  $M.CANAL_COL = CANAL_COL;
  ORNE_COL = 12;
  $M.ORNE_COL = ORNE_COL;
  RIVERS = [["canal", (() => {
    const $r = [];
    let r;
    for (let $8 = 1, $8e = (ROWS + 1); $8 < $8e; $8 += 1) {
      r = $8;
      $r.push($fmt("%02d%02d:NE,SE", [CANAL_COL, r]));
    }
    return $r;
  })()], ["orne", (() => {
    const $r = [];
    let r;
    for (let $10 = 1, $10e = (ROWS + 1); $10 < $10e; $10 += 1) {
      r = $10;
      $r.push($fmt("%02d%02d:NE,SE", [ORNE_COL, r]));
    }
    return $r;
  })()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["0801", "0814"]], ["road", ["0807", "0907", "1007", "1307", "1407", "1608", "1709", "1809"]], ["road", ["0805", "0104"]], ["road", ["0810", "0111"]], ["trail", ["1307", "1301"]], ["trail", ["1709", "1814"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0907", "Canal bridge", "1307", "Orne bridge", "0705", "Le Port", "0710", "Bénouville", "0613", "Château", "1508", "Le Bas de Ranville", "1710", "Ranville", "1104", "Water meadows", "0801", "To Ouistreham", "0814", "To Caen", "0104", "To Colleville"]);
  $M.LABELS = LABELS;
  CANAL_EAST = hexgrid.parse("1007");
  $M.CANAL_EAST = CANAL_EAST;
  RELIEF_VP = 2;
  $M.RELIEF_VP = RELIEF_VP;
  OBJECTIVES = $d(["0907", $d(["name", "Canal bridge", "vp", 10, "owner", "br"]), "1307", $d(["name", "Orne bridge", "vp", 6, "owner", "br"]), "0705", $d(["name", "Le Port", "vp", 3, "owner", "de"]), "0710", $d(["name", "Bénouville", "vp", 3, "owner", "de"])]);
  $M.OBJECTIVES = OBJECTIVES;
  CANAL_BRIDGE = hexgrid.parse("0907");
  $M.CANAL_BRIDGE = CANAL_BRIDGE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  MARGIN = 13;
  $M.MARGIN = MARGIN;
  SUPPLY = $d(["de", $dict($d(["from", ["W", "S"], "range", 12])), "br", $dict($d(["from", ["E", "1007", "1107"], "range", 12]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("British %d VP, Germans %d.", [e.vp("br"), e.vp("de")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let br, de, m, held;
    { const $11 = e.vp("br"), $12 = e.vp("de");
      br = $11;
      de = $12;
    }
    m = $sub(br, de);
    held = (e.control.get(CANAL_BRIDGE) === "br");
    if (($T(held) && (m >= (MARGIN + 4)))) {
      return ["br", $fmt1("British victory. %s The bridges hold, the airborne division east of the Orne is joined to the beaches, and the café is serving champagne.", _score(e))];
    }
    if (($T(held) && (m >= MARGIN))) {
      return ["br", $fmt1("British marginal victory. %s The canal bridge holds, at a price.", _score(e))];
    }
    if ($T(held)) {
      return ["de", $fmt1("German marginal victory. %s The British still hold the canal bridge, but the 21st Panzer has the villages round it under its guns.", _score(e))];
    }
    return ["de", $fmt1("German victory. %s The canal bridge is German again; the 6th Airborne Division is cut off east of the Orne.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["leader", $d(["name", "Commander", "symbol", "hq", "move", "foot", "zoc", false, "stack", 0, "fate", "is killed"]), "piat", $d(["name", "PIAT", "symbol", "antitank", "move", "foot", "at", true]), "sniper", $d(["name", "Snipers", "symbol", "infantry", "move", "foot", "spot", 3]), "commando", $d(["name", "Commandos", "symbol", "infantry", "move", "foot"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  OXF = "#c8b880";
  $M.OXF = OXF;
  RE = "#b4a46c";
  $M.RE = RE;
  PARA = "#c0a478";
  $M.PARA = PARA;
  CDO = "#a8b070";
  $M.CDO = CDO;
  GR = "#a6aaa4";
  $M.GR = GR;
  PZ = "#94a0b0";
  $M.PZ = PZ;
  u = $f((uid, side, a, d, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "infantry"), "size", $n.pop(kw, "size", "***"), "a", a, "d", d, "m", $n.pop(kw, "m", 4), "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  UNITS = [$K(u, null, [HOWARD, "br", 0, 1, "1007", "D Company", OXF, "Major John Howard"], {type: "leader", size: "", steps: 1, vp: 3, name: "HOWARD"}), $K(u, null, ["25pl", "br", 3, 3, "0907", "D Company", OXF, "25 Platoon (Lt Brotheridge's, now Sgt Ollis's)"], {name: "25 PL"}), $K(u, null, ["14pl", "br", 3, 3, "0807", "D Company", OXF, "14 Platoon (Lt Smith, wounded)"], {name: "14 PL"}), $K(u, null, ["24pl", "br", 3, 3, "1007", "D Company", OXF, "24 Platoon (Lt Wood, wounded)"], {name: "24 PL"}), $K(u, null, ["17pl", "br", 3, 3, "1207", "D Company", OXF, "17 Platoon (Lt Fox)"], {name: "17 PL"}), $K(u, null, ["23pl", "br", 3, 3, "1307", "D Company", OXF, "23 Platoon (Lt Sweeney)"], {name: "23 PL"}), $K(u, null, ["piat", "br", 2, 2, "0807", "D Company", OXF, "Sgt Thornton's PIAT team"], {type: "piat", steps: 1, name: "PIAT"}), $K(u, null, ["sappers", "br", 2, 2, "1107", "Royal Engineers", RE, "249th Field Company RE (Capt Neilson)"], {type: "engineer", steps: 1, name: "RE"}), $K(u, null, ["7a", "br", 4, 4, null, "7th Parachute Battalion", PARA, "A Company, 7th Parachute Battalion"], {type: "para", size: "I", arrive: PARAS, at: ["1809", "1808"], name: "7 A"}), $K(u, null, ["7b", "br", 4, 4, null, "7th Parachute Battalion", PARA, "B Company, 7th Parachute Battalion"], {type: "para", size: "I", arrive: (PARAS + 1), at: ["1809", "1808"], name: "7 B"}), $K(u, null, ["7c", "br", 4, 4, null, "7th Parachute Battalion", PARA, "C Company, 7th Parachute Battalion"], {type: "para", size: "I", arrive: (PARAS + 1), at: ["1809", "1810"], name: "7 C"}), $K(u, null, ["6cdo", "br", 6, 5, null, "1st Special Service Brigade", CDO, "No. 6 Commando"], {type: "commando", size: "II", steps: 3, arrive: LOVAT, at: ["0104", "0103"], posture: "attack", name: "6 CDO"}), $K(u, null, ["45cdo", "br", 5, 5, null, "1st Special Service Brigade", CDO, "No. 45 (Royal Marine) Commando"], {type: "commando", size: "II", steps: 3, arrive: LOVAT, at: ["0104", "0105"], posture: "attack", name: "45 CDO"}), $K(u, null, ["wache", "de", 2, 2, "0710", "736th Grenadier Regiment", GR, "The bridge guard, what is left of it"], {steps: 1, name: "WACHE"}), $K(u, null, ["sniper", "de", 1, 2, "0705", "736th Grenadier Regiment", GR, "Snipers in the church tower at Le Port"], {type: "sniper", steps: 1, name: "SNIPER"}), $K(u, null, ["736", "de", 4, 4, null, "736th Grenadier Regiment", GR, "A company of the 736th Grenadiers, from Ouistreham"], {size: "I", arrive: 5, at: ["0801", "0701"], name: "736"}), $K(u, null, ["pz", "de", 5, 3, null, "21st Panzer Division", PZ, "Panzer IVs of the 22nd Panzer Regiment"], {type: "armor", arrive: SCHMIDT, at: ["0814", "0714"], m: 8, name: "PZ IV"}), $K(u, null, ["1/192", "de", 4, 4, null, "192nd Panzergrenadier Regiment", PZ, "1st Company, 192nd Panzergrenadiers"], {type: "mech", size: "I", arrive: SCHMIDT, at: ["0814", "0914"], m: 6, name: "1/192"}), $K(u, null, ["2/192", "de", 4, 4, null, "192nd Panzergrenadier Regiment", PZ, "2nd Company, 192nd Panzergrenadiers"], {type: "mech", size: "I", arrive: 3, at: ["0111", "0112"], m: 6, name: "2/192"}), $K(u, null, ["3/192", "de", 4, 4, null, "192nd Panzergrenadier Regiment", PZ, "3rd Company, 192nd Panzergrenadiers"], {type: "mech", size: "I", arrive: 4, at: ["0814", "0714"], m: 6, name: "3/192"}), $K(u, null, ["grw", "de", 4, 2, null, "192nd Panzergrenadier Regiment", PZ, "Mortars of the 192nd Panzergrenadiers"], {type: "artillery", size: "I", range: 3, steps: 1, arrive: 4, at: ["0114", "0214"], m: 3, name: "GRW"}), $K(u, null, ["pz2", "de", 5, 3, null, "21st Panzer Division", PZ, "More Panzer IVs of the 22nd Panzer Regiment"], {type: "armor", arrive: DAWN, at: ["0111", "0112"], m: 8, name: "PZ IV"}), $K(u, null, ["stug", "de", 6, 4, null, "21st Panzer Division", PZ, "Major Becker's assault guns"], {type: "armor", arrive: 8, at: ["0814", "0714"], m: 8, name: "STUG"}), $K(u, null, ["aufkl", "de", 3, 3, null, "21st Panzer Division", PZ, "A troop of the 21st Panzer Reconnaissance Battalion"], {type: "recon", size: "I", arrive: 6, at: ["1814", "1714"], m: 8, name: "AUFKL"}), $K(u, null, ["2/125", "de", 4, 4, null, "125th Panzergrenadier Regiment", PZ, "A company of von Luck's 125th Panzergrenadiers"], {type: "mech", size: "I", arrive: 9, at: ["1814", "1714"], m: 6, name: "2/125"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#181c1e", "panel", "#262c2e", "light", "#748078", "dark", "#06080a", "accent", "#c8b06a", "button", "#3e4a46", "button_hi", "#8a9a90", "button_lo", "#181c1e", "red", "#a8302a"]);
  $M.CHROME = CHROME;
  HELP = ["THE BRIDGES. The Germans move first. D Company holds both bridges: the canal bridge, with the Café Gondrée at its western end, and the Orne bridge a few hundred yards east. The canal and the river can be crossed only at the bridges, and an attack over a bridge is made at half strength.", "THE NIGHT. Until 5:30 it's dark: units see only the next hex, and every attack is a column worse. The 7th Parachute Battalion comes over the Orne from 2:30. The 21st Panzer Division's tanks and panzergrenadiers come up the Caen road and in from the west from 1:30, with more tanks at 5:30 and assault guns at 7:30; the 716th Division's grenadiers down from Ouistreham at 4:30, and von Luck's men up the east bank from 5:30. Major Howard in a hex costs a German attack on it a column.", "THE COMMANDOS. Lord Lovat's No. 6 and No. 45 Commandos come in on the Colleville road at 12:30. The first of them over the canal bridge scores the British 2 VP.", $fmt("WINNING. Each side scores the objectives it holds at the end (the canal bridge 10, the Orne bridge 6, Le Port and Bénouville 3 each) and every enemy step destroyed (Howard 3 more). The British must still hold the canal bridge and finish %d VP ahead to win (%d for a clear victory); otherwise the Germans win, clearly if they hold the canal bridge.", [MARGIN, (MARGIN + 4)])];
  $M.HELP = HELP;
  ICON = "pegasus";
  $M.ICON = ICON;
  draw_icon = grognard.icon("pegasus")((p, n) => {
    let i, x;
    p.fill("#1a2236");
    p.disc($mul(n, 0.8), $mul(n, 0.2), $mul(n, 0.08), "#e8e4c8");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#3e5a34");
    p.rect(0, $mul(n, 0.7), n, $mul(n, 0.14), "#2e64b0");
    p.rect($mul(n, 0.1), $mul(n, 0.6), $mul(n, 0.8), $mul(n, 0.06), "#6a7480");
    p.rect($mul(n, 0.18), $mul(n, 0.36), $mul(n, 0.18), $mul(n, 0.24), "#5a6470");
    p.disc($mul(n, 0.27), $mul(n, 0.34), $mul(n, 0.1), "#5a6470");
    for (let $13 = 0, $13e = 4; $13 < $13e; $13 += 1) {
      i = $13;
      x = $mul(n, (0.4 + (i * 0.12)));
      p.line(x, $mul(n, 0.6), $add(x, $mul(n, 0.06)), $mul(n, 0.48), "#7a848e");
    }
    p.line($mul(n, 0.36), $mul(n, 0.48), $mul(n, 0.9), $mul(n, 0.48), "#7a848e");
    p.rect($mul(n, 0.2), $mul(n, 0.88), $mul(n, 0.6), $mul(n, 0.05), "#c8b880");
    p.rect($mul(n, 0.42), $mul(n, 0.85), $mul(n, 0.08), $mul(n, 0.1), "#c8b880");
    p.rect($mul(n, 0.72), $mul(n, 0.84), $mul(n, 0.04), $mul(n, 0.06), "#c8b880");
    return null;
  });
  $M.draw_icon = draw_icon;
}
