// Written by tools/port_grognard.py from the Python game sanjuan: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $getattr, $in, $min2, $modn, $mul, $n, $set, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, CRT, TR, RR, GATLING, ORDERS, BALLOON, DOWN, LOWER, SAN_JUAN, KETTLE, ENTER_COST, ON_TURN, HILLS, POCKET, hells_pocket, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, _river, HEXSIDES, RIVERS, LABELS, OBJECTIVES, STEP_VP, SUPPLY, VICTORY, WIN, WIN_BIG, UNIT_TYPES, s_leader, s_gatling, CAV1, CAV2, ROUGH, HAWK, WIKOFF, PEARSON, BATES, US_GUNS, TAL, SP_RES, SP_GUNS, NAVY, regt, guns, ROAD_IN, EAST, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "sanjuan";
  $M.ID = ID;
  TITLE = "San Juan Hill";
  $M.TITLE = TITLE;
  SUBTITLE = "Santiago de Cuba, 1 July 1898";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Cuba, the first of July. Three weeks after the Americans landed at Daiquirí, General Shafter's V Corps is a few miles from Santiago, where Admiral Cervera's squadron lies in the harbour. Between them and the city stand the San Juan Heights: a long ridge of trenches with a brick blockhouse on its highest point, San Juan Hill, and in front of it a lower rise crowned by an iron sugar kettle.", "There is one road, the Camino Real, a narrow track through the jungle from El Pozo, where Grimes's battery has been firing since eight, its black powder smoke drawing the Spanish shells. At the end of the track is the San Juan River, waist deep, and the only ford is in plain view of the heights. The Spanish, with smokeless Mausers, can't be seen at all.", "The Cavalry Division, dismounted, has crossed and is lying in the tall grass along the far bank, taking losses and waiting for orders. Kent's infantry is jammed in the jungle behind it. Above the ford a Signal Corps balloon hangs over the road, showing the Spanish exactly where the Americans are. In the 1st Volunteer Cavalry, Lieutenant Colonel Roosevelt, the only man still on a horse, is asking anyone who will listen for permission to attack."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "us", "name", "Americans", "adj", "American", "colour", "#5a74a8", "ink", "#f4f4f4", "posture", "attack", "about", "The V Corps: get across the ford, then take Kettle Hill and the San Juan Heights before the Spanish reserves come up from Santiago."]), $d(["id", "sp", "name", "Spanish", "adj", "Spanish", "colour", "#d0d6dc", "ink", "#1a1a1a", "posture", "defend", "about", "General Linares's few battalions: hold the heights, and make the Americans pay for every yard of the grass."])];
  $M.SIDES = SIDES;
  ORDER = ["us", "sp"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = ((12 * 60) + ((t - 1) * 30));
    return ["1 Jul 1898", $fmt("%d:%02d %s", [($modn((Math.floor(m / 60) - 1), 12) + 1), $modn(m, 60), ((m < (12 * 60)) ? "AM" : "PM")])];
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
  TR = "tr";
  $M.TR = TR;
  RR = "1usv";
  $M.RR = RR;
  GATLING = "gatlng";
  $M.GATLING = GATLING;
  ORDERS = 3;
  $M.ORDERS = ORDERS;
  BALLOON = 2;
  $M.BALLOON = BALLOON;
  DOWN = [hexgrid.parse("1007"), hexgrid.parse("1107")];
  $M.DOWN = DOWN;
  LOWER = [hexgrid.parse("1010"), hexgrid.parse("1110")];
  $M.LOWER = LOWER;
  SAN_JUAN = hexgrid.parse("0608");
  $M.SAN_JUAN = SAN_JUAN;
  KETTLE = hexgrid.parse("0804");
  $M.KETTLE = KETTLE;
  ENTER_COST = (e, unit, a, b, cost) => {
    if (($eq(new $S([a, b]), new $S(LOWER)) && (e.turn < BALLOON))) {
      return null;
    }
    if (((cost != null) && ($getattr(unit, "side", "us") === "us") && $in(b, DOWN) && (e.control.get(SAN_JUAN) !== "us"))) {
      return (cost + 1);
    }
    return cost;
  };
  $M.ENTER_COST = ENTER_COST;
  ON_TURN = (e, side) => {
    let f, tr;
    f = e.flags;
    if ((side === "us")) {
      hells_pocket(e);
      if ((e.turn === 1)) {
        e.say("Bullets come out of the heights from rifles no one can see. The men call the riverbank Hell's Pocket.");
      }
      if ((e.turn === BALLOON)) {
        e.say("From the balloon Lieutenant Colonel Derby sees a second trail forking left to a lower ford, and the balloon comes down shot through: Kent can send men across the river away from the Bloody Ford.");
        e.say("Colonel Wikoff is killed at the ford; two colonels after him fall within ten minutes.");
      }
      if ((e.turn === ORDERS)) {
        e.say("The order to advance reaches the cavalry. Roosevelt rides up and down the line on Little Texas: the Rough Riders are going up Kettle Hill.");
      }
    } else if ((e.turn === 6)) {
      e.say("In Santiago, Captain Bustamante lands a column of sailors from Cervera's squadron to reinforce the line.");
    }
    tr = e.units.get(TR);
    if (((side === "us") && $T(tr) && $T($attr(tr, "alive")) && !($T(f.get("trlate"))) && (e.turn >= 8))) {
      $set(f, "trlate", true);
      e.say("Roosevelt is still on his feet, his spectacles in his pocket and a spare pair in his hat.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  HILLS = ["heights", "sanjuan", "kettle"];
  $M.HILLS = HILLS;
  POCKET = 3;
  $M.POCKET = POCKET;
  hells_pocket = (e) => {
    let rifles, hit, u;
    rifles = (($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!((!$T(u.supports) && ($attr(u, "attack") > 0) && $in(e.board.hexes.get(u.hex), HILLS)))) continue;
        $r.push(u.hex);
      }
      return $r;
    })(e.alive("sp"));
    hit = [];
    for (const $3 of e.alive("us")) {
      u = $3;
      if ((!($T(e.board.terrain(u.hex).get("open"))) || $eq(u.id, TR))) {
        continue;
      }
      if (((($4) => {
        let r;
        for (const $5 of $4) {
          r = $5;
          if ((hexgrid.distance(u.hex, r) <= POCKET)) return true;
        }
        return false;
      })(rifles) && (e.rng.randint(1, 6) === 1))) {
        $n.append(hit, u);
      }
    }
    for (const $6 of hit) {
      u = $6;
      e.say($fmt1("Mauser fire from the heights: %s loses a step.", u.long));
      e.take_losses([u], 1);
    }
    return null;
  };
  $M.hells_pocket = hells_pocket;
  ON_ELIMINATE = (e, u, where) => {
    if ($eq(u.id, TR)) {
      $set(e.flags, "trdead", true);
      e.say("Roosevelt is down! The Rough Riders falter, and the newspapers in New York will have a different story.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, ids;
    out = [];
    if ((e.side === "us")) {
      ids = (($7) => {
        const $r = new $S();
        let u;
        for (const $8 of $7) {
          u = $8;
          $r.add(u.id);
        }
        return $r;
      })(attackers);
      if (($in(TR, ids) && ($b.len(attackers) > 1))) {
        $n.append(out, [1, "Roosevelt"]);
      }
      if ((($9) => {
        let u;
        for (const $10 of $9) {
          u = $10;
          if ($eq(u.id, GATLING)) return true;
        }
        return false;
      })(support)) {
        $n.append(out, [1, "Gatlings"]);
      }
      if (($in(RR, ids) && $T(e.flags.get("trdead")))) {
        $n.append(out, [-1, "Roosevelt lost"]);
      }
    } else if (($T(e.board.terrain(target).get("open")) && $T(attackers))) {
      $n.append(out, [1, "Mausers"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["g", "grass", "K", "heights", "k", "kettle", "S", "sanjuan", "F", "jungle", "p", "pond"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#a8b86a", "ink", "#8a9a50", "edge", "#7a8a40"]), "fields", $d(["name", "Cane fields", "colour", "#b8c46a", "ink", "#8aa04a", "edge", "#7a8a40"]), "grass", $d(["name", "Tall grass", "colour", "#c4bc6a", "ink", "#9a9448", "pattern", "fields", "edge", "#8a8440", "z", 1, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 2])]), "jungle", $d(["name", "Jungle", "colour", "#2e5a2a", "ink", "#173a14", "pattern", "trees", "edge", "#0e2a0c", "z", 6, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", null])]), "woods", $d(["name", "Palms", "colour", "#4f7a3a", "ink", "#2f5222", "edge", "#22401a"]), "hills", $d(["name", "Slopes", "colour", "#b4ac74", "ink", "#7a7446", "edge", "#6e6840"]), "heights", $d(["name", "San Juan Heights", "colour", "#b8a870", "ink", "#7a6a40", "pattern", "hills", "edge", "#5e5030", "z", 4, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "sanjuan", $d(["name", "San Juan Hill", "colour", "#c0a86c", "ink", "#8a3a2a", "pattern", "hills", "edge", "#5a4428", "z", 5, "shift", -2, "open", false, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "kettle", $d(["name", "Kettle Hill", "colour", "#b8b070", "ink", "#7a7448", "pattern", "hills", "edge", "#5e5a30", "z", 4, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "pond", $d(["name", "Pond", "colour", "#4a7aa8", "ink", "#7aa0c8", "pattern", "water", "edge", "#2a4a6a", "z", 9, "move", $d([]), "impassable", true]), "town", $d(["name", "Houses", "colour", "#c4b294", "ink", "#8a3a2a"]), "city", $d(["name", "Santiago", "colour", "#b0a494", "ink", "#7a5a4a"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["C.:.ffgggFFFFFFf:.", "Ct:..fgggFFFFFFf:.", "C:...Kgkgg.FFFFF..", "Ct:..Kgkgf.FFFFF..", "CC.:.Kgggg.FFFFhh.", "CCt..Kgpgg.FFFFhh.", "CCt..KggggFFFFFFh.", "CC:..SKggfFFFFFF..", "Ct.:.KgggfFFFFFF.:", "C:...Kgggg.FFFFf:.", "C:..fKggggFFFFFf..", "C.:.fhggfgFFFFff:.", "C...fhgggfFFFFf...", "C..:ffggffFFFff..."];
  $M.MAP = MAP;
  ROADS = [["road", ["1807", "1107", "1007", "0107"]], ["trail", ["1407", "1210", "1110", "1010", "0811"]], ["trail", ["0107", "0304", "0302"]], ["trail", ["0107", "0311", "0412"]]];
  $M.ROADS = ROADS;
  _river = () => {
    let out, r, a, n;
    out = [];
    for (let $11 = 0, $11e = $b.len(MAP); $11 < $11e; $11 += 1) {
      r = $11;
      a = [9, r];
      for (const $12 of hexgrid.neighbours(a)) {
        n = $12;
        if ((($get(n, 0) === 10) && (($13) => (0 <= $13) && ($13 < $b.len(MAP)))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid(a), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._river = _river;
  HEXSIDES = $d(["sanjuan", $d(["name", "San Juan River", "colour", "#4a86c8", "width", 2, "cost", $d(["foot", null, "track", null, "wheel", null]), "halve", true])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["sanjuan", _river()]];
  $M.RIVERS = RIVERS;
  LABELS = $d(["0608", "San Juan Hill", "0804", "Kettle Hill", "0806", "the pond", "0603", "San Juan Heights", "0107", "Santiago", "1007", "Bloody Ford", "1010", "lower ford", "1706", "El Pozo", "1207", "Camino Real", "0909", "Hell's Pocket", "0302", "to El Caney"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0608", $dict($d(["name", "San Juan Hill", "vp", 8, "owner", "sp", "shift", -1, "works", "blockhouse"]), $d(["for", "us"])), "0804", $dict($d(["name", "Kettle Hill", "vp", 4, "owner", "sp"]), $d(["for", "us"])), "0604", $dict($d(["name", "North heights", "vp", 3, "owner", "sp"]), $d(["for", "us"])), "0611", $dict($d(["name", "South heights", "vp", 3, "owner", "sp"]), $d(["for", "us"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  SUPPLY = $d(["us", $dict($d(["from", ["E"], "range", 20])), "sp", $dict($d(["from", ["W"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let us, sp, m, score;
    { const $14 = e.vp("us"), $15 = e.vp("sp");
      us = $14;
      sp = $15;
    }
    m = $sub(us, sp);
    score = $fmt("Americans %d VP, Spanish %d.", [us, sp]);
    if ((m >= WIN_BIG)) {
      if ($T($attr($get(e.units, TR), "alive"))) {
        return ["us", $fmt1("American victory. %s The heights are taken, and Colonel Roosevelt will be famous.", score)];
      }
      return ["us", $fmt1("American victory. %s The heights are taken, but Roosevelt lies in the grass below Kettle Hill.", score)];
    }
    if ((m >= WIN)) {
      return ["us", $fmt1("American marginal victory. %s The Americans are on the ridge, and Santiago is under their guns.", score)];
    }
    if ((m >= 0)) {
      return ["sp", $fmt1("Spanish marginal victory. %s The Americans hold what they took, but at such a price that Shafter thinks of falling back.", score)];
    }
    return ["sp", $fmt1("Spanish victory. %s The V Corps is stopped in the grass, and the fever will finish it.", score)];
  };
  $M.VICTORY = VICTORY;
  WIN = 4;
  $M.WIN = WIN;
  WIN_BIG = 12;
  $M.WIN_BIG = WIN_BIG;
  UNIT_TYPES = $d(["troopers", $d(["name", "Dismounted cavalry", "symbol", "horse", "move", "foot"]), "leader", $d(["name", "Leader", "symbol", "leader", "move", "foot", "zoc", false, "stack", 0, "sound", "hooves", "fate", "is shot from the saddle"]), "gatling", $d(["name", "Gatling guns", "symbol", "gatling", "move", "foot", "zoc", false, "support", true, "fight", "gun"]), "skirmish", $d(["name", "Sharpshooters", "symbol", "infantry", "move", "foot", "spot", 3])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_leader = grognard.symbol("leader")((p, x, y, w, h, c) => {
    let math, cx, cy, r, pts, i, a, rr, x0, y0, x1, y1;
    math = $req("math");
    { const $16 = (x + ((w - 1) / 2)), $17 = (y + ((h - 1) / 2));
      cx = $16;
      cy = $17;
    }
    r = Math.max(2, (($min2(w, h) / 2) - 1));
    pts = [];
    for (let $18 = 0, $18e = 10; $18 < $18e; $18 += 1) {
      i = $18;
      a = ((-math.pi / 2) + ((i * math.pi) / 5));
      rr = (($modn(i, 2) === 0) ? r : (r * 0.42));
      $n.append(pts, [(cx + (rr * math.cos(a))), (cy + (rr * math.sin(a)))]);
    }
    for (let $19 = 0, $19e = 10; $19 < $19e; $19 += 1) {
      i = $19;
      { const $20 = $get(pts, i), $21 = $get(pts, $modn((i + 1), 10));
        const $22 = $u($20);
        x0 = $22[0];
        y0 = $22[1];
        const $23 = $u($21);
        x1 = $23[0];
        y1 = $23[1];
      }
      p.line(x0, y0, x1, y1, c);
    }
    return null;
  });
  $M.s_leader = s_leader;
  s_gatling = grognard.symbol("gatling")((p, x, y, w, h, c) => {
    let cy, r, cx, k;
    cy = (y + ((h - 1) / 2));
    r = Math.max(1, Math.floor($min2(w, h) / 5));
    cx = (x + Math.floor(w / 3));
    p.oval(cx, (cy + r), r, r, c);
    for (const $24 of [-1, 0, 1]) {
      k = $24;
      p.line(cx, (cy + k), ($add(x, w) - 2), ((cy + k) - 1), c);
    }
    return null;
  });
  $M.s_gatling = s_gatling;
  CAV1 = "#4a6496";
  $M.CAV1 = CAV1;
  CAV2 = "#56709e";
  $M.CAV2 = CAV2;
  ROUGH = "#7a6a48";
  $M.ROUGH = ROUGH;
  HAWK = "#6a84b8";
  $M.HAWK = HAWK;
  WIKOFF = "#7088ba";
  $M.WIKOFF = WIKOFF;
  PEARSON = "#7890c0";
  $M.PEARSON = PEARSON;
  BATES = "#8098c4";
  $M.BATES = BATES;
  US_GUNS = "#6a82b4";
  $M.US_GUNS = US_GUNS;
  TAL = "#d8dce0";
  $M.TAL = TAL;
  SP_RES = "#c4ccd4";
  $M.SP_RES = SP_RES;
  SP_GUNS = "#e0dcd0";
  $M.SP_GUNS = SP_GUNS;
  NAVY = "#a8b4c8";
  $M.NAVY = NAVY;
  regt = $f((uid, side, a, d, hx, formation, colour, long, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "infantry"), "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", $n.pop(kw, "m", 4), "steps", steps, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "formation", "colour", "long", "steps"], true);
  $M.regt = regt;
  guns = $f((uid, side, a, rng, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "artillery"), "size", "I", "a", a, "d", 2, "m", $n.pop(kw, "m", 3), "range", rng, "steps", 1, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "rng", "hx", "formation", "colour", "long"], true);
  $M.guns = guns;
  ROAD_IN = ["1307", "1407", "1507"];
  $M.ROAD_IN = ROAD_IN;
  EAST = ["1807", "1806", "1808"];
  $M.EAST = EAST;
  UNITS = [$K(regt, null, ["3cav", "us", 3, 3, "0909", "Carroll's Brigade", CAV1, "3rd US Cavalry"], {type: "troopers", release: ORDERS}), $K(regt, null, ["6cav", "us", 3, 3, "0908", "Carroll's Brigade", CAV1, "6th US Cavalry"], {type: "troopers", release: ORDERS}), $K(regt, null, ["9cav", "us", 4, 3, "1006", "Carroll's Brigade", CAV1, "9th US Cavalry (Buffalo Soldiers)"], {type: "troopers", release: ORDERS}), $K(regt, null, ["1cav", "us", 4, 3, "1005", "Wood's Brigade", CAV2, "1st US Cavalry"], {type: "troopers", release: ORDERS}), $K(regt, null, ["10cav", "us", 4, 3, "1004", "Wood's Brigade", CAV2, "10th US Cavalry (Buffalo Soldiers)"], {type: "troopers", release: ORDERS}), $K(regt, null, [RR, "us", 5, 3, "1003", "Wood's Brigade", ROUGH, "1st US Volunteer Cavalry, the Rough Riders"], {steps: 3, type: "troopers", name: "1USV", release: ORDERS}), $K(regt, null, [TR, "us", 1, 1, "1003", "Wood's Brigade", ROUGH, "Lieutenant Colonel Theodore Roosevelt on Little Texas"], {steps: 1, type: "leader", size: "", name: "TR", m: 5, vp: 5, release: ORDERS}), regt("6inf", "us", 4, 3, "1007", "Hawkins's Brigade", HAWK, "6th US Infantry"), regt("16inf", "us", 4, 3, "1107", "Hawkins's Brigade", HAWK, "16th US Infantry"), regt("71ny", "us", 3, 3, "1206", "Hawkins's Brigade", HAWK, "71st New York Volunteers"), $K(regt, null, ["9inf", "us", 3, 3, null, "Wikoff's Brigade", WIKOFF, "9th US Infantry"], {arrive: 2, at: ROAD_IN}), $K(regt, null, ["13inf", "us", 4, 3, null, "Wikoff's Brigade", WIKOFF, "13th US Infantry"], {arrive: 2, at: ROAD_IN}), $K(regt, null, ["24inf", "us", 4, 3, null, "Wikoff's Brigade", WIKOFF, "24th US Infantry (Buffalo Soldiers)"], {arrive: 2, at: ROAD_IN}), $K(regt, null, ["2inf", "us", 3, 3, null, "Pearson's Brigade", PEARSON, "2nd US Infantry"], {arrive: 3, at: ROAD_IN}), $K(regt, null, ["10inf", "us", 3, 3, null, "Pearson's Brigade", PEARSON, "10th US Infantry"], {arrive: 3, at: ROAD_IN}), $K(regt, null, ["21inf", "us", 3, 3, null, "Pearson's Brigade", PEARSON, "21st US Infantry"], {arrive: 3, at: ROAD_IN}), $K(regt, null, ["bates", "us", 4, 4, null, "Bates's Independent Brigade", BATES, "Bates's brigade: the 3rd and 20th Infantry, up from El Caney"], {steps: 3, size: "X", name: "BATES", arrive: 7, at: EAST}), $K(guns, null, ["grimes", "us", 2, 12, "1706", "Artillery", US_GUNS, "Grimes's battery on El Pozo, firing black powder"], {m: 0}), $K(guns, null, [GATLING, "us", 4, 3, null, "Gatling Gun Detachment", US_GUNS, "Lieutenant Parker's Gatling Gun Detachment"], {type: "gatling", name: "GATLNG", m: 4, arrive: 3, at: ROAD_IN}), $K(regt, null, ["tal1", "sp", 3, 4, "0608", "Talavera Battalion", TAL, "Talavera Battalion, in the blockhouse trenches"], {size: "II"}), $K(regt, null, ["tal2", "sp", 2, 3, "0608", "Talavera Battalion", TAL, "Talavera Battalion, second companies"], {size: "II"}), $K(regt, null, ["prico", "sp", 2, 3, "0804", "Provisional Battalion", TAL, "Provisional Battalion of Puerto Rico, on Kettle Hill"], {size: "II", name: "PRICO"}), $K(regt, null, ["heiN", "sp", 3, 4, "0604", "San Juan Heights", TAL, "Companies of the Talavera and Puerto Rico battalions"], {size: "II", name: "HEIGHT"}), $K(regt, null, ["heiS", "sp", 3, 4, "0611", "San Juan Heights", TAL, "Companies of the Talavera and Puerto Rico battalions"], {size: "II", name: "HEIGHT"}), $K(regt, null, ["guer1", "sp", 1, 2, "0907", "Guerrillas", TAL, "Sharpshooters of the guerrillas, in the trees"], {steps: 1, type: "skirmish", size: "I", name: "GUERR"}), $K(regt, null, ["guer2", "sp", 1, 2, "0910", "Guerrillas", TAL, "Sharpshooters of the guerrillas, in the trees"], {steps: 1, type: "skirmish", size: "I", name: "GUERR"}), $K(guns, null, ["krupp", "sp", 3, 5, "0507", "Artillery", SP_GUNS, "Two Krupp guns on the heights"], {name: "KRUPP"}), $K(regt, null, ["cons", "sp", 3, 3, "0306", "Second line", SP_RES, "Constitución Battalion, on the second line"], {size: "II", name: "CONST"}), $K(regt, null, ["vols", "sp", 2, 3, null, "Santiago", SP_RES, "Volunteers of Santiago"], {size: "II", name: "VOLS", arrive: 4, at: ["0107", "0106", "0108"]}), $K(regt, null, ["sailor", "sp", 3, 3, null, "Cervera's Squadron", NAVY, "Captain Bustamante's sailors from Cervera's ships"], {size: "II", name: "SAILOR", arrive: 6, at: ["0107", "0106", "0108"]}), $K(regt, null, ["asia", "sp", 3, 3, null, "Asia Battalion", SP_RES, "Asia Battalion, from the city"], {size: "II", name: "ASIA", arrive: 7, at: ["0107", "0106", "0108"]})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1c1c14", "panel", "#2c2a1e", "light", "#7a765a", "dark", "#080804", "accent", "#e4c87a", "button", "#4c4834", "button_hi", "#9c9670", "button_lo", "#1c1a12", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE FORD. The Americans move first. The San Juan River can be crossed only at the Bloody Ford on the Camino Real, and from 12:30, when the balloon has found the trail to it, at the lower ford to the south. While the Spanish hold San Juan Hill, entering either bank of the Bloody Ford costs a point more.", "HELL'S POCKET. The Spanish have smokeless Mausers. At the start of each American turn, every American unit in the open (grass or pasture) within 3 hexes of a Spanish rifle on the hills has a 1 in 6 chance of losing a step. Roosevelt is spared. Spanish attacks on Americans in the open gain a column. The jungle gives a column, the heights and Kettle Hill one, San Juan Hill two.", "THE CAVALRY. The Cavalry Division starts across the river in the grass, HELD until the order to advance comes at 1:00. Kent's division comes up the road: Hawkins's brigade is at the ford, Wikoff's arrives at 12:30, Pearson's and Parker's Gatlings at 1:00, and Bates's brigade from El Caney at 3:00. The Spanish get the Santiago volunteers at 1:30, Bustamante's sailors at 2:30 and the Asia battalion at 3:00, from the city on the west edge.", "ROOSEVELT. TR is a counter of his own. When he attacks with other units, the attack gains a column. He takes losses last, but if he's killed the Spanish score 5 VP and the Rough Riders attack a column worse for the rest of the day. Parker's Gatlings support an attack from 3 hexes and give it a column more.", "WINNING. The Americans score San Juan Hill (8), Kettle Hill (4) and the north and south heights (3 each) if they hold them at the end, and every Spanish step destroyed; the Spanish score every American step. The Americans must finish 4 VP ahead to win (12 for a clear victory). The blockhouse gives its defenders a column more on top of the hill's two."];
  $M.HELP = HELP;
  ICON = "sanjuan";
  $M.ICON = ICON;
  draw_icon = grognard.icon("sanjuan")((p, n) => {
    let i;
    p.fill("#e4dcb8");
    p.disc($mul(n, 0.5), $mul(n, 1.25), $mul(n, 0.8), "#6a8a3a");
    p.disc($mul(n, 0.5), $mul(n, 1.3), $mul(n, 0.75), "#a4a45a");
    p.rect($mul(n, 0.36), $mul(n, 0.46), $mul(n, 0.28), $mul(n, 0.16), "#8a4a30");
    p.rect($mul(n, 0.33), $mul(n, 0.42), $mul(n, 0.34), $mul(n, 0.05), "#5a2a1a");
    for (let $25 = 0, $25e = 3; $25 < $25e; $25 += 1) {
      i = $25;
      p.rect($mul(n, (0.4 + (i * 0.08))), $mul(n, 0.52), $mul(n, 0.03), $mul(n, 0.03), "#2a1a10");
    }
    p.rect($mul(n, 0.7), $mul(n, 0.12), $mul(n, 0.02), $mul(n, 0.5), "#3a2a1a");
    for (let $26 = 0, $26e = 5; $26 < $26e; $26 += 1) {
      i = $26;
      p.rect($mul(n, 0.72), $mul(n, (0.12 + (i * 0.04))), $mul(n, 0.2), $mul(n, 0.02), (($modn(i, 2) === 0) ? "#b02a2a" : "#f4f4f4"));
    }
    p.rect($mul(n, 0.72), $mul(n, 0.12), $mul(n, 0.08), $mul(n, 0.08), "#2a3a8a");
    p.rect($mul(n, 0.1), $mul(n, 0.78), $mul(n, 0.8), $mul(n, 0.04), "#d8c8a0");
    return null;
  });
  $M.draw_icon = draw_icon;
}
