// Written by tools/port_grognard.py from the Python game heights: change that instead.
import { $D, $K, $T, $add, $b, $d, $dict, $f, $fmt, $fmt1, $get, $getattr, $in, $mul, $n, $set, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, DUSK, NIGHT, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, WEATHER, WEATHER_TYPES, CROSSING, RAFTS, KNOLL, ENTER_COST, ON_TURN, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, EXITS, SUPPLY, VICTORY, UNIT_TYPES, s_lodge, SAUK, FAMILY, DODGE, HENRY, HOCHUNK, unit, family, HENRY_AT, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  ID = "heights";
  $M.ID = ID;
  TITLE = "Wisconsin Heights";
  $M.TITLE = TITLE;
  SUBTITLE = "The Black Hawk War, 21 July 1832";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["July 1832. In April Black Hawk led the \"British Band\" of Sauk and Meskwaki, about a thousand people, back across the Mississippi into Illinois, to the lands he said a treaty of 1804 had never truly sold. The allies he had been promised never came. Since then the band has been fleeing north and west through what will be Wisconsin, trying to get home across the Mississippi.", "They are starving; some have died on the trail. Behind them come the mounted volunteers of Colonel Henry Dodge and General James D. Henry, with Ho-Chunk scouts, who today have ridden twenty-five miles from the Four Lakes on the band's trail.", "Now the band has reached the Wisconsin River. The families must build rafts and cross. Black Hawk turns with his warriors, perhaps fifty or eighty of them, to hold the heights above the river until they are over."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "sk", "name", "Sauk and Meskwaki", "adj", "Sauk", "colour", "#8a5a34", "ink", "#f4e6c8", "posture", "defend", "about", "Black Hawk's band: hold the militia off on the heights while the families get down to the river and across."]), $d(["id", "us", "name", "Militia", "adj", "Militia", "colour", "#4e6a96", "ink", "#f4f4f4", "posture", "attack", "about", "Dodge's and Henry's mounted volunteers: break through the warriors on the heights before the band is over the river."])];
  $M.SIDES = SIDES;
  ORDER = ["us", "sk"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  { const $1 = 7, $2 = 9;
    DUSK = $1;
    NIGHT = $2;
  }
  $M.DUSK = DUSK;
  $M.NIGHT = NIGHT;
  TURN_NAME = (t) => {
    let part;
    if ((t >= NIGHT)) {
      part = "Night";
    } else if ((t >= DUSK)) {
      part = "Dusk";
    } else {
      part = "Day";
    }
    return ["21 Jul 1832", part];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 0;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = $d(["sk", 2, "us", 1]);
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "clear", DUSK, "dusk", NIGHT, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 1]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  CROSSING = (($3) => {
    const $r = [];
    let h;
    for (const $4 of $3) {
      h = $4;
      $r.push(hexgrid.parse(h));
    }
    return $r;
  })(["0205", "0206", "0207"]);
  $M.CROSSING = CROSSING;
  RAFTS = 3;
  $M.RAFTS = RAFTS;
  KNOLL = hexgrid.parse("0606");
  $M.KNOLL = KNOLL;
  ENTER_COST = (e, unit, a, b, cost) => {
    if (($in(b, CROSSING) && (e.turn < RAFTS) && ($getattr(unit, "side", null) != null))) {
      return null;
    }
    return cost;
  };
  $M.ENTER_COST = ENTER_COST;
  ON_TURN = (e, side) => {
    if (((side === "us") && (e.turn === RAFTS))) {
      e.say("The rafts are ready at the river.");
    }
    if (((side === "sk") && (e.turn === (NIGHT + 1)) && !($T(e.flags.get("speech"))))) {
      $set(e.flags, "speech", true);
      e.say("Before dawn a voice calls out from the knoll in Ho-Chunk: Neapope, offering peace. No one left with the militia understands him.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, t;
    out = [];
    t = e.board.hexes.get(target);
    if ((e.side === "us")) {
      if (((t === "woods" || t === "grass") && (($5) => {
        let u;
        for (const $6 of $5) {
          u = $6;
          if ((u.kind === "warrior")) return true;
        }
        return false;
      })(e.at(target, "sk")))) {
        $n.append(out, [-1, "cover"]);
      }
      if (($b.len(attackers) >= 3)) {
        $n.append(out, [1, "bayonets"]);
      }
      if (($get(e.weather(), "id") === "night")) {
        $n.append(out, [-2, "darkness"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["x", "rafts", "g", "grass", "K", "knoll"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Prairie", "colour", "#b4bc78", "ink", "#949c58", "edge", "#7a8048"]), "grass", $d(["name", "Tall grass", "colour", "#a8b464", "ink", "#7e8c3e", "pattern", "fields", "edge", "#6a7432", "z", 1, "shift", 0, "open", false, "los", false, "move", $d(["foot", 1, "skirmish", 1, "track", 1, "wheel", 2])]), "woods", $d(["name", "Oak woods", "colour", "#5a7a3a", "ink", "#34522a", "edge", "#22401a", "move", $d(["skirmish", 1])]), "hills", $d(["name", "The heights", "colour", "#b0a066", "ink", "#82724a", "edge", "#6a5a34", "shift", -1, "move", $d(["foot", 2, "skirmish", 1, "track", 2, "wheel", 3])]), "knoll", $d(["name", "The knoll", "colour", "#a89662", "ink", "#7a6a44", "pattern", "hills", "edge", "#5a4a2e", "z", 4, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "skirmish", 1, "track", 2, "wheel", 3])]), "marsh", $d(["name", "River bottoms", "colour", "#8aa278", "ink", "#4a7a8a", "edge", "#3e6a5a", "move", $d(["foot", 2, "skirmish", 2, "track", 3])]), "rafts", $d(["name", "The crossing", "colour", "#c4b88a", "ink", "#8a7a50", "pattern", "grass", "edge", "#6a5a3a", "z", 6, "shift", 0, "open", true, "los", true]), "water", $d(["name", "Wisconsin River", "colour", "#4a76a0"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["~~mm.gfhhh..f..g..", "~~mmg.hhhf...g..f.", "~~m.g.ghhh.g..f...", "~~mm.g..hh.hh..g..", "~xm.g...h.hhh.g..f", "~xmmgK..hh.hh..g..", "~xmm.g.hhh..g.f...", "~~m.g..hhf.g...g..", "~~mm.g.hh..f..g...", "~~mmg.f.h...g..f..", "~~m.g..hh.g...g.f.", "~~mm..g.h..g..g..."];
  $M.MAP = MAP;
  ROADS = [["trail", ["1806", "1206", "0806", "0606", "0306", "0206"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0206", "The crossing", "0109", "Wisconsin River", "0606", "The knoll", "0405", "River bottoms", "1104", "The heights", "1806", "from the Four Lakes", "1306", "Militia Ridge"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0606", $dict($d(["name", "Knoll", "vp", 3, "owner", "sk"]), $d(["for", "us"])), "0206", $dict($d(["name", "Crossing", "vp", 2, "owner", "sk"]), $d(["for", "us"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  EXITS = $d(["sk", $d(["hexes", ["0205", "0206", "0207"], "vp", 4, "types", ["band"]])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["sk", $dict($d(["from", ["0205", "0206", "0207"], "range", 20])), "us", $dict($d(["from", ["E"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let sk, us, m, score;
    { const $7 = e.vp("sk"), $8 = e.vp("us");
      sk = $7;
      us = $8;
    }
    m = $sub(sk, us);
    score = $fmt("Sauk %d VP, militia %d.", [sk, us]);
    if ((m >= 6)) {
      return ["sk", $fmt1("Sauk victory. %s The band is over the river and away into the hills, and the militia must find the trail again.", score)];
    }
    if ((m >= 0)) {
      return ["sk", $fmt1("Sauk marginal victory. %s Most of the families get across in the night.", score)];
    }
    if ((m > -6)) {
      return ["us", $fmt1("Militia marginal victory. %s The warriors are driven off the heights, and the band is scattered along the river.", score)];
    }
    return ["us", $fmt1("Militia victory. %s The rearguard is broken and the band overtaken at the river.", score)];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["warrior", $d(["name", "Warriors", "symbol", "infantry", "move", "skirmish", "spot", 3]), "band", $d(["name", "Families", "symbol", "lodge", "move", "foot", "zoc", false, "fate", "is overtaken by the militia"]), "mounted", $d(["name", "Mounted volunteers", "symbol", "horse", "move", "foot", "sound", "hooves"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_lodge = grognard.symbol("lodge")((p, x, y, w, h, c) => {
    let cx, top, base, half;
    { const $9 = (x + Math.floor(w / 2)), $10 = (y + 1), $11 = ($add(y, h) - 2);
      cx = $9;
      top = $10;
      base = $11;
    }
    half = Math.max(2, Math.floor(((base - top) * 2) / 3));
    p.line(cx, top, (cx - half), base, c);
    p.line(cx, top, (cx + half), base, c);
    p.line((cx - half), base, (cx + half), base, c);
    p.line((cx - 1), ((top > y) ? (top - 1) : top), (cx + 1), (top + 1), c);
    p.line((cx + 1), ((top > y) ? (top - 1) : top), (cx - 1), (top + 1), c);
    return null;
  });
  $M.s_lodge = s_lodge;
  $set(counters.PICTURES, "lodge", ["...#.#.....", "....#......", "...#.#.....", "..#+++#....", ".#+++++#...", "#+++#++#...", "#+++#+++#..", "#########.."]);
  SAUK = "#8a5a34";
  $M.SAUK = SAUK;
  FAMILY = "#b08a62";
  $M.FAMILY = FAMILY;
  DODGE = "#4e6a96";
  $M.DODGE = DODGE;
  HENRY = "#6a82aa";
  $M.HENRY = HENRY;
  HOCHUNK = "#8a96b0";
  $M.HOCHUNK = HOCHUNK;
  unit = $f((uid, side, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "warrior"), "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  family = (k, hx) => {
    return $K(unit, null, [$fmt1("fam%d", k), "sk", 0, 1, 2, hx, "Women, children and old people of the band", FAMILY, "The band"], {steps: 1, type: "band", size: "", vp: 4, name: $fmt1("BAND%d", k)});
  };
  $M.family = family;
  HENRY_AT = ["1805", "1806", "1807"];
  $M.HENRY_AT = HENRY_AT;
  UNITS = $add($add([$K(unit, null, ["bhawk", "sk", 3, 3, 4, "1106", "Black Hawk and his warriors", SAUK, "Black Hawk"], {vp: 4, name: "BLKHWK", steps: 3}), $K(unit, null, ["w1", "sk", 2, 2, 4, "1204", "Sauk warriors", SAUK, "Warriors"], {name: "SAUK1"}), $K(unit, null, ["w2", "sk", 2, 2, 4, "1208", "Sauk warriors", SAUK, "Warriors"], {name: "SAUK2"}), $K(unit, null, ["w3", "sk", 2, 2, 4, "1005", "Meskwaki warriors", SAUK, "Warriors"], {name: "MESKW"}), $K(unit, null, ["neapope", "sk", 2, 2, 4, "1007", "Neapope's warriors", SAUK, "Warriors"], {name: "NEAPPE"}), $K(unit, null, ["riders", "sk", 2, 1, 6, "1406", "Mounted warriors", SAUK, "Warriors"], {type: "mounted", name: "RIDERS"})], (($12) => {
    const $r = [];
    let k, h;
    for (const $13 of $12) {
      const $14 = $u($13);
      k = $14[0];
      h = $14[1];
      $r.push(family(k, h));
    }
    return $r;
  })($b.enumerate(["0805", "0806", "0807", "0905", "0907", "0706"], 1))), [$K(unit, null, ["hochunk", "us", 1, 1, 6, "1606", "Ho-Chunk scouts, with Pierre Pauquette", HOCHUNK, "Scouts"], {steps: 1, type: "warrior", name: "SCOUTS", spot: 3}), $K(unit, null, ["dodge", "us", 4, 3, 5, null, "Colonel Dodge's Michigan Territory volunteers", DODGE, "Dodge"], {steps: 3, type: "mounted", size: "II", name: "DODGE", arrive: 1, at: HENRY_AT}), $K(unit, null, ["ewing", "us", 3, 3, 5, null, "Major Ewing's battalion", DODGE, "Dodge"], {steps: 3, type: "mounted", size: "II", name: "EWING", arrive: 1, at: HENRY_AT}), $K(unit, null, ["ill1", "us", 4, 3, 5, null, "Illinois mounted volunteers", HENRY, "General Henry"], {steps: 3, type: "mounted", size: "III", name: "ILL1", arrive: 2, at: HENRY_AT}), $K(unit, null, ["ill2", "us", 4, 3, 5, null, "Illinois mounted volunteers", HENRY, "General Henry"], {steps: 3, type: "mounted", size: "III", name: "ILL2", arrive: 2, at: HENRY_AT}), $K(unit, null, ["ill3", "us", 4, 3, 5, null, "Illinois mounted volunteers", HENRY, "General Henry"], {steps: 3, type: "mounted", size: "III", name: "ILL3", arrive: 3, at: HENRY_AT})]);
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1a1a14", "panel", "#2a2a20", "light", "#7a7a5a", "dark", "#060604", "accent", "#e8c878", "button", "#4a4a34", "button_hi", "#94946c", "button_lo", "#1a1a14", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE CROSSING. The militia move first. The families of the band (BAND counters, which can't fight and have no zone of control) must get down through the river bottoms to the crossing; from turn 3, when the rafts are ready, each group that ends its move there goes over the river. Two groups fit in a hex.", "THE REARGUARD. Black Hawk's warriors are few but hard to pin down: they move through woods, tall grass and up the heights at 1 a hex, and see 3 hexes. The heights and the knoll give a column, and attacking warriors in woods or tall grass costs the militia another. Militia attacking with three or more battalions charge with the bayonet and gain a column.", "THE MILITIA. Dodge's and Ewing's battalions ride in on turn 1 and Henry's Illinois regiments on turns 2 and 3; the Ho-Chunk scouts are already ahead. Dusk falls on turn 7 and night on turn 9: units see only the next hex, and militia attacks in the dark lose two columns (Dodge and Henry put off the attack until morning).", "WINNING. The Sauk score 4 for each group of the band that gets across and 2 for each militia step destroyed. The militia score each warrior step, 4 for each group of the band overtaken, 4 for Black Hawk, and the knoll (3) and the crossing (2) if they hold them at the end. The Sauk win if they're not behind, clearly if 6 ahead; the militia clearly if 6 ahead."];
  $M.HELP = HELP;
  ICON = "heights";
  $M.ICON = ICON;
  draw_icon = grognard.icon("heights")((p, n) => {
    let k;
    p.fill("#e0b880");
    p.rect(0, 0, n, $mul(n, 0.25), "#c08a5a");
    p.disc($mul(n, 0.75), $mul(n, 0.95), $mul(n, 0.6), "#8a7a4a");
    p.disc($mul(n, 0.95), $mul(n, 0.7), $mul(n, 0.35), "#5a6a32");
    p.rect(0, $mul(n, 0.7), $mul(n, 0.6), $mul(n, 0.3), "#4a76a0");
    p.rect($mul(n, 0.12), $mul(n, 0.78), $mul(n, 0.3), $mul(n, 0.06), "#6a4a2a");
    for (let $15 = 0, $15e = 3; $15 < $15e; $15 += 1) {
      k = $15;
      p.disc($mul(n, (0.18 + (k * 0.09))), $mul(n, 0.74), $mul(n, 0.035), "#3a2a1a");
    }
    p.disc($mul(n, 0.25), $mul(n, 0.15), $mul(n, 0.08), "#f8e8b0");
    return null;
  });
  $M.draw_icon = draw_icon;
}
