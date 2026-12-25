// Written by tools/port_grognard.py from the Python game roundtop: change that instead.
import { $D, $K, $T, $attr, $d, $dict, $eq, $f, $fmt, $fmt1, $in, $modn, $mul, $n, $set, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, CRT, CHARGE, MAINE, LAW, THIRST, ON_TURN, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, _plum_run, RIVERS, LABELS, OBJECTIVES, STEP_VP, SUMMIT, SUPPLY, VICTORY, UNIT_TYPES, LAW_C, TEXAS, BENNING, ANDERSON, CS_GUNS, US_III, US_V, US_RES, US_GUNS, regt, guns, VINCENT_AT, WEED_AT, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "roundtop";
  $M.ID = ID;
  TITLE = "Little Round Top";
  $M.TITLE = TITLE;
  SUBTITLE = "Gettysburg, 2 July 1863";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Gettysburg, Pennsylvania, the second day. The Union line runs south along Cemetery Ridge in the shape of a fishhook. Lee means to roll it up from the south, and Longstreet's corps, after a long march and countermarch to stay out of sight, is at last in place along Warfield Ridge.", "Hood's division of Texans, Alabamians, Arkansans and Georgians goes in first, at four o'clock. In front of it are the Slyder and Bushman farms, a stony valley cut by Plum Run, the great boulders of Devil's Den with Ward's brigade and Smith's guns on the ridge above, and two wooded hills: Big Round Top and Little Round Top.", "General Warren, Meade's chief engineer, has climbed Little Round Top and found it empty but for the signal station. From its rocks a battery could rake the whole Union line. He is sending for anyone who can get there first."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "cs", "name", "Confederates", "adj", "Confederate", "colour", "#b8b6aa", "ink", "#1a1a1a", "posture", "attack", "about", "Hood's division: take Devil's Den, then Little Round Top and the Union flank, before the Union can get men up the hill."]), $d(["id", "us", "name", "Union", "adj", "Union", "singular", true, "colour", "#6f8fc8", "ink", "#f4f4f4", "posture", "defend", "about", "Hold the left of the line: get Vincent and Weed up Little Round Top in time, and hold it to the end."])];
  $M.SIDES = SIDES;
  ORDER = ["cs", "us"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = ((16 * 60) + ((t - 1) * 20));
    return ["2 Jul 1863", $fmt("%d:%02d PM", [($modn((Math.floor(m / 60) - 1), 12) + 1), $modn(m, 60)])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A2", "A1", "A1", "A1", "EX", "EX"], ["A2", "A1", "A1", "A1", "EX", "EX", "DR"], ["A1", "A1", "EX", "EX", "EX", "DR", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D1R"], ["EX", "DR", "DR", "D1R", "D1R", "D2R", "D2R"], ["DR", "D1R", "D1R", "D2R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  CHARGE = 7;
  $M.CHARGE = CHARGE;
  MAINE = "20me";
  $M.MAINE = MAINE;
  LAW = ["4al", "15al", "47al", "44al", "48al"];
  $M.LAW = LAW;
  THIRST = 5;
  $M.THIRST = THIRST;
  ON_TURN = (e, side) => {
    let f, me;
    f = e.flags;
    me = e.units.get(MAINE);
    if ((side === "cs")) {
      if ((e.turn === 1)) {
        e.say("A shell bursts over the Bushman farm: General Hood is carried from the field with a shattered arm. Law takes the division, and the brigades drift apart.");
      }
      if (($T(f.get("ready")) && $T(me) && $T($attr(me, "alive")) && $T(me.attacked))) {
        $set(f, "ready", false);
        $set(f, "charged", true);
        e.say("The 20th Maine is spent: the charge has swept down the hill, and there will not be another.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("On the summit General Warren sees the glint of bayonets in the trees to the south-west, and sends for help.");
      }
      if (((e.turn >= CHARGE) && $T(me) && $T($attr(me, "alive")) && !($T(f.get("ready"))) && !($T(f.get("charged"))) && (($1) => {
        let n;
        for (const $2 of $1) {
          n = $2;
          if ($T(e.at(n, "cs"))) return true;
        }
        return false;
      })(hexgrid.neighbours(me.hex)))) {
        $set(f, "ready", true);
        e.say("The 20th Maine is nearly out of ammunition. Colonel Chamberlain orders bayonets fixed: its next attack is a charge.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (((e.side === "us") && $T(e.flags.get("ready")) && (($3) => {
      let u;
      for (const $4 of $3) {
        u = $4;
        if ($eq(u.id, MAINE)) return true;
      }
      return false;
    })(attackers))) {
      $n.append(out, [2, "bayonets"]);
    }
    if (((e.side === "cs") && (e.turn >= THIRST) && $T(attackers) && (($5) => {
      let u;
      for (const $6 of $5) {
        u = $6;
        if (!$in(u.id, LAW)) return false;
      }
      return true;
    })(attackers))) {
      $n.append(out, [-1, "no water"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["K", "crest", "B", "bigtop", "r", "rough", "m", "valley"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#a9b86a", "ink", "#8a9a50", "edge", "#7a8a40"]), "fields", $d(["name", "Wheat", "colour", "#d2bf72", "ink", "#b49e52", "edge", "#9a8440"]), "woods", $d(["colour", "#4f7a3a", "ink", "#2f5222", "edge", "#22401a"]), "hills", $d(["name", "Slopes", "colour", "#b0b47a", "ink", "#7a7c4a", "edge", "#6e7040", "shift", -1, "move", $d(["foot", 2, "track", 2, "wheel", 2])]), "rough", $d(["name", "Boulders", "colour", "#a8a090", "ink", "#5e5850", "edge", "#4e4a40"]), "crest", $d(["name", "Little Round Top", "colour", "#b4ac94", "ink", "#5e5648", "pattern", "rough", "edge", "#4a4234", "z", 5, "shift", -2, "open", false, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "bigtop", $d(["name", "Big Round Top", "colour", "#3e6a32", "ink", "#22401c", "pattern", "pines", "edge", "#1a3414", "z", 5, "shift", -1, "open", false, "los", false, "move", $d(["foot", 3, "track", 4, "wheel", null])]), "valley", $d(["name", "Plum Run", "colour", "#8aa278", "ink", "#4a7a8a", "pattern", "marsh", "edge", "#3e6a5a", "z", 2, "shift", 0, "open", true, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "town", $d(["name", "Farm", "colour", "#b8a888", "ink", "#8a3a2a", "shift", -1])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["hf...::f::f..f.:t.", "hf..t:.ff:f..ff.:.", "hf.:..fffhf..fhf..", "hh.::..ffhf.mhhf:.", "fh.....:fhh.mrKhf.", "fh..:..:.hh..rKhf:", "hf.t..f.:hr.mrhff.", "hf...:ff:rrm.fhf..", "hh..:.f..rrrffff..", "hf.:...:..rfBBBf..", "hf...t.:...fBBBB..", "fh.:....f.ffBBBBf.", "hf...:.ffffBBBBf..", "hh....ffffffBBBf.."];
  $M.MAP = MAP;
  ROADS = [["road", ["1801", "1814"]], ["road", ["0101", "1701"]], ["trail", ["0111", "0611", "1009"]], ["trail", ["0502", "1003"]], ["trail", ["1701", "1504"]]];
  $M.ROADS = ROADS;
  _plum_run = () => {
    let out, h, _;
    out = (() => {
      const $r = [];
      let r;
      for (let $8 = 1, $8e = 9; $8 < $8e; $8 += 1) {
        r = $8;
        $r.push($fmt1("13%02d:NW,SW", r));
      }
      return $r;
    })();
    h = hexgrid.parse("1308");
    for (let $9 = 0, $9e = 6; $9 < $9e; $9 += 1) {
      _ = $9;
      h = hexgrid.neighbour(h, 4);
      $n.append(out, (hexgrid.hid(h) + ":SE,S"));
    }
    return out;
  };
  $M._plum_run = _plum_run;
  RIVERS = [["stream", _plum_run()]];
  $M.RIVERS = RIVERS;
  LABELS = $d(["1505", "Little Round Top", "1512", "Big Round Top", "1009", "Devil's Den", "1004", "Houck's Ridge", "1202", "Plum Run", "1307", "Valley of Death", "1210", "Slaughter Pen", "0502", "Rose farm", "0611", "Slyder farm", "0407", "Bushman farm", "0105", "Warfield Ridge", "0802", "Rose's Woods", "0901", "Wheatfield", "0908", "Triangular Field", "1508", "Vincent's Spur", "1701", "Weikert farm", "1810", "Taneytown Road"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["1505", $dict($d(["name", "Summit", "vp", 8, "owner", "us"]), $d(["for", "cs"])), "1506", $dict($d(["name", "Hazlett", "vp", 3, "owner", "us"]), $d(["for", "cs"])), "1508", $dict($d(["name", "Spur", "vp", 3, "owner", "us"]), $d(["for", "cs"])), "1009", $dict($d(["name", "Devil's Den", "vp", 3, "owner", "us"]), $d(["for", "cs"])), "1007", $dict($d(["name", "Houck's", "vp", 2, "owner", "us"]), $d(["for", "cs"])), "1809", $dict($d(["name", "Rear", "vp", 3, "owner", "us"]), $d(["for", "cs"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  SUMMIT = hexgrid.parse("1505");
  $M.SUMMIT = SUMMIT;
  SUPPLY = $d(["cs", $dict($d(["from", ["W"], "range", 20])), "us", $dict($d(["from", ["N", "E"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let cs, us, m, score;
    { const $10 = e.vp("cs"), $11 = e.vp("us");
      cs = $10;
      us = $11;
    }
    m = $sub(cs, us);
    score = $fmt("Confederates %d VP, Union %d.", [cs, us]);
    if ((m >= 12)) {
      if ((e.control.get(SUMMIT) === "cs")) {
        return ["cs", $fmt1("Confederate victory. %s Guns on Little Round Top look down the length of Cemetery Ridge.", score)];
      }
      return ["cs", $fmt1("Confederate victory. %s Devil's Den and Houck's Ridge are taken, and the Union left is bled white.", score)];
    }
    if ((m >= 5)) {
      return ["cs", $fmt1("Confederate marginal victory. %s", score)];
    }
    if ((m > 0)) {
      return ["us", $fmt1("Union marginal victory. %s The hill is held, and Devil's Den is a slaughter pen.", score)];
    }
    return ["us", $fmt1("Union victory. %s The left of the line holds, and the Pennsylvania Reserves sweep down into the Valley of Death.", score)];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["skirmish", $d(["name", "Sharpshooters", "symbol", "infantry", "move", "foot", "spot", 3])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  LAW_C = "#c4bfa6";
  $M.LAW_C = LAW_C;
  TEXAS = "#b4b2a4";
  $M.TEXAS = TEXAS;
  BENNING = "#aeb0aa";
  $M.BENNING = BENNING;
  ANDERSON = "#a2a8a8";
  $M.ANDERSON = ANDERSON;
  CS_GUNS = "#c8c4b4";
  $M.CS_GUNS = CS_GUNS;
  US_III = "#6a86b8";
  $M.US_III = US_III;
  US_V = "#7896cc";
  $M.US_V = US_V;
  US_RES = "#8aa0c8";
  $M.US_RES = US_RES;
  US_GUNS = "#86a2d4";
  $M.US_GUNS = US_GUNS;
  regt = $f((uid, side, a, d, hx, formation, colour, long, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "infantry"), "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", $n.pop(kw, "m", 4), "steps", steps, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "formation", "colour", "long", "steps"], true);
  $M.regt = regt;
  guns = $f((uid, side, a, rng, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", "artillery", "size", "I", "a", a, "d", 2, "m", $n.pop(kw, "m", 3), "range", rng, "steps", 1, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "rng", "hx", "formation", "colour", "long"], true);
  $M.guns = guns;
  VINCENT_AT = ["1501", "1601", "1401"];
  $M.VINCENT_AT = VINCENT_AT;
  WEED_AT = ["1601", "1701", "1501"];
  $M.WEED_AT = WEED_AT;
  UNITS = [regt("4al", "cs", 4, 3, "0310", "Law's Brigade", LAW_C, "4th Alabama"), regt("44al", "cs", 4, 3, "0311", "Law's Brigade", LAW_C, "44th Alabama"), regt("48al", "cs", 4, 3, "0311", "Law's Brigade", LAW_C, "48th Alabama"), regt("47al", "cs", 4, 3, "0312", "Law's Brigade", LAW_C, "47th Alabama"), $K(regt, null, ["15al", "cs", 5, 3, "0313", "Law's Brigade", LAW_C, "15th Alabama (Colonel Oates)"], {steps: 3}), regt("4tx", "cs", 4, 3, "0309", "Robertson's Brigade", TEXAS, "4th Texas"), regt("5tx", "cs", 5, 3, "0309", "Robertson's Brigade", TEXAS, "5th Texas"), regt("1tx", "cs", 5, 3, "0308", "Robertson's Brigade", TEXAS, "1st Texas"), regt("3ar", "cs", 4, 3, "0307", "Robertson's Brigade", TEXAS, "3rd Arkansas"), $K(regt, null, ["ben1", "cs", 6, 4, "0210", "Benning's Brigade", BENNING, "Benning's Georgians: 2nd and 17th Georgia"], {steps: 3, size: "X", name: "BENNG1", release: 2}), $K(regt, null, ["ben2", "cs", 6, 4, "0211", "Benning's Brigade", BENNING, "Benning's Georgians: 15th and 20th Georgia"], {steps: 3, size: "X", name: "BENNG2", release: 2}), $K(regt, null, ["and1", "cs", 6, 4, "0206", "Anderson's Brigade", ANDERSON, "G. T. Anderson's Georgians: 7th, 8th and 9th Georgia"], {steps: 3, size: "X", name: "ANDSN1", release: 2}), $K(regt, null, ["and2", "cs", 5, 4, "0207", "Anderson's Brigade", ANDERSON, "G. T. Anderson's Georgians: 11th and 59th Georgia"], {steps: 3, size: "X", name: "ANDSN2", release: 2}), $K(guns, null, ["reilly", "cs", 4, 8, "0109", "Henry's battalion", CS_GUNS, "Reilly's and Latham's North Carolina batteries"], {name: "REILLY"}), $K(guns, null, ["bachmn", "cs", 3, 8, "0112", "Henry's battalion", CS_GUNS, "Bachman's and Garden's South Carolina batteries"], {name: "BACHMN"}), $K(regt, null, ["2usss", "us", 2, 2, "0710", "Ward's Brigade, III Corps", US_III, "2nd US Sharpshooters (Berdan's), skirmishing in front"], {steps: 1, type: "skirmish", size: "II", name: "2USSS"}), regt("4me", "us", 3, 3, "1109", "Ward's Brigade, III Corps", US_III, "4th Maine"), regt("124ny", "us", 3, 3, "1007", "Ward's Brigade, III Corps", US_III, "124th New York (the Orange Blossoms)"), regt("86ny", "us", 3, 3, "1006", "Ward's Brigade, III Corps", US_III, "86th New York"), regt("20in", "us", 3, 3, "1005", "Ward's Brigade, III Corps", US_III, "20th Indiana"), regt("99pa", "us", 3, 3, "1004", "Ward's Brigade, III Corps", US_III, "99th Pennsylvania"), $K(regt, null, ["detrob", "us", 4, 4, "0902", "de Trobriand's Brigade, III Corps", US_III, "de Trobriand's brigade, along the Wheatfield wall"], {steps: 3, size: "X", name: "DETROB"}), $K(guns, null, ["smith", "us", 4, 6, "1008", "III Corps artillery", US_GUNS, "Smith's 4th New York Battery, above Devil's Den"], {m: 0}), $K(regt, null, ["40ny", "us", 4, 3, null, "de Trobriand's Brigade, III Corps", US_III, "40th New York (the Mozart Regiment)"], {arrive: 3, at: ["1201", "1301"]}), $K(regt, null, ["6nj", "us", 2, 2, null, "Burling's Brigade, III Corps", US_III, "6th New Jersey"], {steps: 1, arrive: 3, at: ["1201", "1301"]}), $K(regt, null, ["20me", "us", 3, 3, null, "Vincent's Brigade, V Corps", US_V, "20th Maine (Colonel Chamberlain)"], {steps: 3, arrive: 2, at: VINCENT_AT}), $K(regt, null, ["83pa", "us", 3, 3, null, "Vincent's Brigade, V Corps", US_V, "83rd Pennsylvania"], {arrive: 2, at: VINCENT_AT}), $K(regt, null, ["44ny", "us", 3, 3, null, "Vincent's Brigade, V Corps", US_V, "44th New York (Ellsworth's Avengers)"], {arrive: 2, at: VINCENT_AT}), $K(regt, null, ["16mi", "us", 2, 2, null, "Vincent's Brigade, V Corps", US_V, "16th Michigan"], {arrive: 2, at: VINCENT_AT}), $K(regt, null, ["140ny", "us", 4, 3, null, "Weed's Brigade, V Corps", US_V, "140th New York (Colonel O'Rorke)"], {arrive: 3, at: WEED_AT, name: "140NY"}), $K(guns, null, ["hazlet", "us", 4, 8, null, "V Corps artillery", US_GUNS, "Hazlett's Battery D, 5th US, hauled up by hand"], {arrive: 3, at: WEED_AT, name: "HAZLET"}), $K(regt, null, ["weed1", "us", 3, 3, null, "Weed's Brigade, V Corps", US_V, "146th New York and 91st Pennsylvania"], {arrive: 4, at: WEED_AT, size: "X", name: "WEED1"}), $K(regt, null, ["weed2", "us", 3, 3, null, "Weed's Brigade, V Corps", US_V, "155th Pennsylvania"], {arrive: 4, at: WEED_AT, name: "155PA"}), $K(regt, null, ["mccand", "us", 5, 4, null, "Crawford's Division, V Corps", US_RES, "McCandless's brigade of Pennsylvania Reserves"], {steps: 3, size: "X", name: "MCCAND", arrive: 9, at: WEED_AT}), $K(regt, null, ["fisher", "us", 4, 4, null, "Crawford's Division, V Corps", US_RES, "Fisher's brigade of Pennsylvania Reserves"], {steps: 3, size: "X", name: "FISHER", arrive: 9, at: ["1801", "1802"]})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1a1c16", "panel", "#2a2c22", "light", "#767a5e", "dark", "#060804", "accent", "#e0c87a", "button", "#4a4c38", "button_hi", "#9a9c74", "button_lo", "#1a1c16", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE RACE. The Confederates move first. Little Round Top is empty: Vincent's four regiments come up from the north on turn 2, O'Rorke's 140th New York and Hazlett's guns on turn 3, the rest of Weed's brigade on turn 4 and Crawford's Pennsylvania Reserves on turn 9. Benning's and Anderson's Georgians follow Law and Robertson in on turn 2 (HELD until then).", "THE GROUND. Regiments move 4; woods, boulders, slopes and the crest cost 2, Big Round Top 3, Plum Run a point to cross. Boulders, woods, slopes and farms give the defender a column, the crest of Little Round Top two. In the woods and rocks you see only a hex or two of the enemy. Two regiments fit in a hex.", "THE 20TH MAINE. From 6:00, once the 20th Maine has lost a step, it is nearly out of ammunition: its next attack is a bayonet charge, two columns better. It charges only once. Law's Alabamians marched twenty-five miles that day and never filled their canteens: from 5:20 an attack made by them alone is a column worse.", "WINNING. The Confederates score the summit (8), Hazlett's position and Vincent's Spur (3 each), Devil's Den (3), Houck's Ridge (2) and the Taneytown Road in the Union rear (3) if they hold them at the end, and every Union step destroyed; the Union scores every Confederate step. The Confederates must finish 5 VP ahead to win (12 for a clear victory); the Union wins clearly if the Confederates aren't ahead at all."];
  $M.HELP = HELP;
  ICON = "roundtop";
  $M.ICON = ICON;
  draw_icon = grognard.icon("roundtop")((p, n) => {
    let x, y, r;
    p.fill("#d4dce0");
    p.disc($mul(n, 0.55), $mul(n, 1.15), $mul(n, 0.75), "#6a7a48");
    p.disc($mul(n, 0.55), $mul(n, 1.2), $mul(n, 0.7), "#8a8a62");
    for (const $12 of [[0.3, 0.62, 0.09], [0.48, 0.55, 0.11], [0.68, 0.6, 0.1], [0.4, 0.75, 0.08], [0.78, 0.74, 0.08], [0.58, 0.72, 0.07]]) {
      const $13 = $u($12);
      x = $13[0];
      y = $13[1];
      r = $13[2];
      p.disc($mul(n, x), $mul(n, y), $mul(n, r), "#a8a090");
      p.disc($mul(n, (x - 0.02)), $mul(n, (y - 0.02)), $mul($mul(n, r), 0.5), "#c4bcac");
    }
    p.rect($mul(n, 0.36), $mul(n, 0.44), $mul(n, 0.26), $mul(n, 0.05), "#2a2a2a");
    p.disc($mul(n, 0.42), $mul(n, 0.5), $mul(n, 0.05), "#5a3a1a");
    p.rect($mul(n, 0.7), $mul(n, 0.14), $mul(n, 0.02), $mul(n, 0.4), "#3a2a1a");
    p.rect($mul(n, 0.72), $mul(n, 0.14), $mul(n, 0.16), $mul(n, 0.1), "#2a4a9a");
    p.rect($mul(n, 0.72), $mul(n, 0.24), $mul(n, 0.16), $mul(n, 0.02), "#f4f4f4");
    return null;
  });
  $M.draw_icon = draw_icon;
}
