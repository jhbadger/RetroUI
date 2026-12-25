// Written by tools/port_grognard.py from the Python game severn: change that instead.
import { $D, $K, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $gt, $modn, $mul, $n, $set } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, CRT, FOG, DEFENSIVE_FIRE, STEP_VP, BOATS, SHIP, CLEARING, BREAK, _steps, ON_TURN, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, PU_AT, EXITS, SUPPLY, _score, VICTORY, UNIT_TYPES, s_ship, MD, MD_PROT, PISC, PU, LYON, company, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  ID = "severn";
  $M.ID = ID;
  TITLE = "The Severn";
  $M.TITLE = TITLE;
  SUBTITLE = "Maryland, 25 March 1655";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["March 1655. In England, Cromwell rules. In Maryland, Lord Baltimore's colony on the Chesapeake, the Puritans who settled at Providence on the Severn have taken the government, backed by the commissioners Parliament sent to Virginia. They have put out the governor, William Stone, and repealed the law that let Catholics and Protestants worship side by side.", "Stone has come up the bay to take the colony back: Baltimore's Catholics and loyal Protestants from St. Mary's, and Piscataway warriors, partly by land and partly in boats, under Baltimore's black and yellow colours. A week of messages came to nothing. Yesterday the merchant ship Golden Lyon, in Providence harbour, fired on his boats, and he landed on a wooded neck out of reach of her guns. In the night her captain, Roger Heamans, heard Stone's men meant to burn her, and moved her into a creek.", "This morning William Fuller, the Puritan governor, has marched out of Providence with the men of the settlement, under an English flag borrowed from the Golden Lyon. Both sides say they are loyal to the Commonwealth. Across a clearing in the woods, one side cheers \"Hey for St. Mary's!\", the other \"God is our strength.\""];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "md", "name", "Proprietary", "adj", "Proprietary", "singular", true, "colour", "#e0b830", "ink", "#1a1a1a", "posture", "attack", "about", "Governor Stone's force for Lord Baltimore: break Fuller's men, march on Providence, and burn the ship that fired on your boats."]), $d(["id", "pu", "name", "Puritans", "adj", "Puritan", "colour", "#ece8dc", "ink", "#b02020", "posture", "attack", "about", "Governor Fuller's men of Providence: meet Stone in the woods, take his boats, and make him lay down his arms."])];
  $M.SIDES = SIDES;
  ORDER = ["pu", "md"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = ((8 * 60) + ((t - 1) * 15));
    return ["25 Mar 1655", $fmt("%d:%02d AM", [Math.floor(m / 60), $modn(m, 60)])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1"], "rows", [["A1", "A1", "EX", "EX", "D1", "D1R"], ["A1", "EX", "EX", "D1", "D1R", "D1R"], ["EX", "EX", "D1", "D1R", "D1R", "D2R"], ["EX", "D1", "D1R", "D1R", "D2R", "D2R"], ["D1", "D1R", "D1R", "D2R", "D2R", "DE"], ["D1R", "D1R", "D2R", "D2R", "DE", "DE"]]]);
  $M.CRT = CRT;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  BOATS = hexgrid.parse("1707");
  $M.BOATS = BOATS;
  SHIP = hexgrid.parse("1010");
  $M.SHIP = SHIP;
  CLEARING = hexgrid.parse("0707");
  $M.CLEARING = CLEARING;
  BREAK = 0.5;
  $M.BREAK = BREAK;
  _steps = (e, side) => {
    return $b.sum((($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!(($eq(u.side, side) && (u.attack_full > 0) && (u.id !== "lyon")))) continue;
        $r.push(u.max_steps);
      }
      return $r;
    })(e.units.values()));
  };
  $M._steps = _steps;
  ON_TURN = (e, side) => {
    if ((side === "md")) {
      if (($ge($get(e.lost, "md"), $mul(_steps(e, "md"), BREAK)) || ($get(e.units, "stone").status === "dead"))) {
        e.finish("pu", $fmt1("Puritan victory. %s Stone orders his men to lay down their arms; some escape into the woods, the rest are marched to Providence as prisoners.", _score(e)));
      }
    } else if (((e.turn > 1) && $ge($get(e.lost, "pu"), $mul(_steps(e, "pu"), BREAK)))) {
      e.finish("md", $fmt1("Proprietary victory. %s Fuller falls back on Providence, and the Puritans must treat with Lord Baltimore's governor.", _score(e)));
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (((e.side === "pu") && (($3) => {
      let u;
      for (const $4 of $3) {
        u = $4;
        if (((u.kind === "foot") && (hexgrid.distance(u.hex, target) === 1))) return true;
      }
      return false;
    })(attackers))) {
      $n.append(out, [1, "volley"]);
    }
    if (((e.board.hexes.get(target) === "woods") && (($5) => {
      let u;
      for (const $6 of $5) {
        u = $6;
        if ((u.kind === "native")) return true;
      }
      return false;
    })(e.at(target)))) {
      $n.append(out, [-1, "Piscataway"]);
    }
    if ($eq(target, SHIP)) {
      $n.append(out, [-1, "from the shore"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["S", "creek", "b", "landing"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Clearing", "colour", "#a8b070", "ink", "#88924e", "edge", "#6e7840"]), "fields", $d(["name", "Tobacco field", "colour", "#bca868", "ink", "#96844a", "edge", "#7a6a3a"]), "woods", $d(["colour", "#4a6e3a", "ink", "#2a4a20", "edge", "#1a3412", "move", $d(["skirmish", 1])]), "marsh", $d(["name", "Salt marsh", "colour", "#8a9e74", "ink", "#4a7a8a"]), "water", $d(["colour", "#3e6a94", "ink", "#6a94c0"]), "creek", $d(["name", "The creek", "colour", "#4a7aa0", "ink", "#7aa4c8", "pattern", "water", "edge", "#2a4a6a", "z", 9, "shift", 0, "open", false, "los", true, "move", $d(["foot", null, "skirmish", null, "track", null, "wheel", null, "ship", 1])]), "landing", $d(["name", "The landing", "colour", "#d0c494", "ink", "#a89a6a", "pattern", "grass", "edge", "#8a7a50", "z", 2])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["~~~~~~~~~~~~~~~~~~", ".f~~~~~~~~~~~~~~~~", "ff.ff~~~~~~~~~~~~~", "fff.fff.ffff~~~~~~", ".f.ff.f..fff.ff~~~", "..ff....fff..ff.~~", ".f.f.....ff.f.m.b~", "ff.f....fff..ff.~~", "f.fff.f.ff.ff.m~~~", ".ff.ff.ffSff.m~~~~", "ff.:f~~~~~~~~~~~~~", "~~~~~~~~~~~~~~~~~~"];
  $M.MAP = MAP;
  ROADS = [["trail", ["0107", "0707", "1307", "1707"]], ["trail", ["0707", "0909"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0707", "The clearing", "1707", "Stone's boats", "1010", "Golden Lyon", "0107", "to Providence", "0802", "Severn River", "1211", "The creek", "1504", "Chesapeake Bay"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["1707", $dict($d(["name", "Boats", "vp", 4, "owner", "md"]), $d(["for", "pu"])), "0707", $dict($d(["name", "Clearing", "vp", 3, "owner", null]), $d(["for", "md"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  PU_AT = ["0106", "0107", "0108"];
  $M.PU_AT = PU_AT;
  EXITS = $d(["md", $d(["hexes", PU_AT, "vp", 1])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["md", $dict($d(["from", ["1707"], "range", 12])), "pu", $dict($d(["from", ["W"], "range", 12]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Proprietary %d VP, Puritans %d.", [e.vp("md"), e.vp("pu")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let md, pu;
    { const $7 = e.vp("md"), $8 = e.vp("pu");
      md = $7;
      pu = $8;
    }
    if ($gt(md, pu)) {
      return ["md", $fmt1("Proprietary marginal victory. %s Fuller pulls back to Providence, and Stone is still in the field.", _score(e))];
    }
    return ["pu", $fmt1("Puritan marginal victory. %s Stone falls back to his boats, and the Puritans keep the colony.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["foot", $d(["name", "Musketeers", "symbol", "infantry", "move", "foot"]), "native", $d(["name", "Piscataway warriors", "symbol", "infantry", "move", "skirmish", "spot", 3]), "ship", $d(["name", "Ship", "symbol", "ship", "move", "ship", "zoc", false, "support", true, "fate", "is set on fire and burns"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_ship = grognard.symbol("ship")((p, x, y, w, h, c) => {
    let base, sw, k, mx;
    base = ($add(y, h) - 3);
    p.rect((x + 1), base, (w - 2), 1, c);
    p.rect((x + 2), (base + 1), (w - 4), 1, c);
    sw = Math.max(1, Math.floor(w / 9));
    for (const $9 of [0.28, 0.5, 0.72]) {
      k = $9;
      mx = $b.int($add(x, $mul((w - 1), k)));
      p.rect(mx, (y + 1), 1, ((base - y) - 1), c);
      p.rect((mx - sw), (y + 2), ((2 * sw) + 1), Math.max(1, Math.floor(((base - y) - 3) / 2)), c);
    }
    return null;
  });
  $M.s_ship = s_ship;
  $set(counters.PICTURES, "ship", ["...#..#..#.", "..###.##.##", "..###.##.##", "...#..#..#.", "#.###.##.##", "###########", ".#+#+#+#+#.", "..#######.."]);
  MD = "#e0b830";
  $M.MD = MD;
  MD_PROT = "#d4b450";
  $M.MD_PROT = MD_PROT;
  PISC = "#c8a86a";
  $M.PISC = PISC;
  PU = "#ece8dc";
  $M.PU = PU;
  LYON = "#d8d4c8";
  $M.LYON = LYON;
  company = $f((uid, side, a, d, hx, long, colour, formation, m = 3, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "foot"), "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "long", "colour", "formation", "m"], true);
  $M.company = company;
  UNITS = [$K(company, null, ["stone", "md", 3, 2, "1307", "Governor William Stone and his officers", MD, "Stone"], {vp: 3, name: "STONE"}), $K(company, null, ["stm1", "md", 3, 2, "1206", "St. Mary's men", MD, "St. Mary's County"], {name: "STMRY1"}), $K(company, null, ["stm2", "md", 3, 2, "1208", "St. Mary's men", MD, "St. Mary's County"], {name: "STMRY2"}), $K(company, null, ["stm3", "md", 3, 2, "1406", "St. Mary's men", MD, "St. Mary's County"], {name: "STMRY3"}), $K(company, null, ["prot1", "md", 2, 2, "1407", "Loyal Protestant planters", MD_PROT, "The Protestants"], {name: "PLNTR1"}), $K(company, null, ["prot2", "md", 2, 2, "1308", "Loyal Protestant planters", MD_PROT, "The Protestants"], {name: "PLNTR2"}), $K(company, null, ["pisc1", "md", 3, 2, "1105", "Piscataway warriors", PISC, "The Piscataway"], {type: "native", m: 4, name: "PISC1"}), $K(company, null, ["pisc2", "md", 3, 2, "1109", "Piscataway warriors", PISC, "The Piscataway"], {type: "native", m: 4, name: "PISC2"}), $K(company, null, ["boatmen", "md", 1, 2, "1707", "Boatmen and the baggage", MD, "The boats"], {steps: 1, name: "BOATS"}), $K(company, null, ["fuller", "pu", 3, 2, null, "Governor William Fuller and his officers", PU, "Fuller"], {vp: 3, name: "FULLER", arrive: 1, at: PU_AT}), $K(company, null, ["prov1", "pu", 3, 2, null, "Men of Providence", PU, "Providence"], {name: "PROV1", arrive: 1, at: PU_AT}), $K(company, null, ["prov2", "pu", 3, 2, null, "Men of Providence", PU, "Providence"], {name: "PROV2", arrive: 1, at: PU_AT}), $K(company, null, ["prov3", "pu", 3, 2, null, "Men of Providence", PU, "Providence"], {name: "PROV3", arrive: 1, at: PU_AT}), $K(company, null, ["prov4", "pu", 3, 2, null, "Men of the Severn plantations", PU, "Providence"], {name: "SEVRN", arrive: 2, at: PU_AT}), $K(company, null, ["lyon", "pu", 3, 14, "1010", "The Golden Lyon's guns", LYON, "Captain Roger Heamans"], {type: "ship", range: 3, m: 0, steps: 2, size: "", vp: 4, name: "LYON"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#141a14", "panel", "#232c22", "light", "#6a7e5e", "dark", "#060806", "accent", "#e0b830", "button", "#3e4c38", "button_hi", "#7e9470", "button_lo", "#141a14", "red", "#b02020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE FIGHT. The Puritans move first: Fuller's men march in from Providence, to the west, on the first two turns. Stone's force has landed at the tip of the neck and is in the woods around its boats. Companies of twenty or thirty men, two to a hex; woods hide them until the enemy is next door.", "THE VOLLEY. Puritan musketeers attacking from the next hex gain a column (their volley was far more effective). The Piscataway move through the woods as if it were open ground, see farther, and attacking them in the woods costs a column.", "THE GOLDEN LYON lies in the creek to the south. Her guns support Puritan attacks within 3 hexes and fire on attacks there; she can't move. Stone's men can attack her from the shore, a column down and against a strong defence: burnt, she's worth 4 VP to them.", "BREAKING. At the start of its turn a side that has lost half its steps gives up: Stone orders a surrender, or Fuller falls back on Providence. So does Stone's force if Stone is down. Otherwise, at the end, the score decides: the clearing (3), each step that gets down the path to Providence at the west edge (1), the ship (4) and Puritan steps for Stone; his boats (4), Stone himself (3) and his steps for the Puritans, who win ties."];
  $M.HELP = HELP;
  ICON = "severn";
  $M.ICON = ICON;
  draw_icon = grognard.icon("severn")((p, n) => {
    let i, j, c;
    p.fill("#9ab8d0");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#3e6a94");
    p.rect(0, $mul(n, 0.55), n, $mul(n, 0.1), "#4a6e3a");
    p.rect($mul(n, 0.18), $mul(n, 0.12), $mul(n, 0.03), $mul(n, 0.5), "#3a2a1a");
    for (let $10 = 0, $10e = 4; $10 < $10e; $10 += 1) {
      i = $10;
      for (let $11 = 0, $11e = 2; $11 < $11e; $11 += 1) {
        j = $11;
        c = ($modn((i + j), 2) ? "#e0b830" : "#1a1a1a");
        p.rect($mul(n, (0.21 + (i * 0.07))), $mul(n, (0.12 + (j * 0.1))), $mul(n, 0.07), $mul(n, 0.1), c);
      }
    }
    p.rect($mul(n, 0.68), $mul(n, 0.2), $mul(n, 0.03), $mul(n, 0.42), "#3a2a1a");
    p.rect($mul(n, 0.71), $mul(n, 0.2), $mul(n, 0.24), $mul(n, 0.16), "#f4f0e8");
    p.rect($mul(n, 0.81), $mul(n, 0.2), $mul(n, 0.04), $mul(n, 0.16), "#c02020");
    p.rect($mul(n, 0.71), $mul(n, 0.26), $mul(n, 0.24), $mul(n, 0.04), "#c02020");
    return null;
  });
  $M.draw_icon = draw_icon;
}
