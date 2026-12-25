// Written by tools/port_grognard.py from the Python game cork: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $del, $dict, $eq, $f, $fmt, $fmt1, $get, $gt, $iadd, $in, $le, $lt, $min2, $modn, $mul, $n, $or, $set, $slice, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, _ai, distance, hid, parse, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TIMES, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, WEATHER, WEATHER_TYPES, CRT, EVAC, DELAY, BURN_VP, EXIT_VP, BREAKDOWN, LEGEND, TERRAIN, ROAD_TYPES, MAP, ROWS, COLS, PASSAGE, ROCHESTOWN, DOUGLAS, PATRICK_ST, CITY_HALL, VICTORIA, UNION_QUAY, STATION, CENTRE, BRIDGES, SAFE, CITY_BRIDGES, edge, BRIDGE_AT, _lee, _between, TRAMORE, HEXSIDES, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, MARGIN, SUPPLY, WAYOUT, SITES, night, evacuating, blown, burnt, ENTER_COST, ends, ACTIONS, ACT, order_evacuation, ON_TURN, ON_END_TURN, in_city, COMBAT_SHIFTS, ON_ELIMINATE, _score, VICTORY, UNIT_TYPES, DG, DG2, ARM, CITY, KIL, OUT, u, QUAY, company, column, lewis, TRAIN, UNITS, PANELS, CHROME, HELP, ICON, LINES, PUSH, STAY, Commander, AI_CLASS, DRAW_MAP, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  _ai = $req("ai");
  $M._ai = _ai;
  distance = $req("hexgrid").distance;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  $M.distance = distance;
  $M.hid = hid;
  $M.parse = parse;
  ID = "cork";
  $M.ID = ID;
  TITLE = "Cork";
  $M.TITLE = TITLE;
  SUBTITLE = "The Irish Civil War, 8-10 August 1922";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["August 1922. The Treaty with Britain has split the IRA, and since the end of June its two halves have been at war. The National Army of the Provisional Government has taken Dublin, Limerick and Waterford. The republicans hold Munster behind a line of their best men at Kilmallock, and behind that line, Cork, the second city of the country.", "Nobody has much wish for another frontal attack. Michael Collins's young general Emmet Dalton will go round by sea, in two cross-channel steamers, the Arvonia and the Lady Wicklow, with about 450 soldiers, many of them of the Dublin Guard, an 18-pounder gun and some armoured cars. Smaller parties land the same night at Youghal and Union Hall.", "Dalton meant to steam up to the city quays, but the channel by Blackrock Castle is blocked by dredgers. At two in the morning of Tuesday 8 August the Arvonia comes alongside at Passage West instead. The garrison is a handful of men and a machine gun. Between there and Cork are seven miles of hedges, woods and bridges, and the trains from Kilmallock are on their way."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "na", "name", "National Army", "adj", "National Army", "colour", "#8aa674", "ink", "#0c1408", "flag", "square", "posture", "attack", "singular", true, "about", "Get off the quays at Passage West, break the line at Rochestown and Douglas, and be in Cork by the evening of the 10th, before it can be burnt and before the republicans can get away."]), $d(["id", "ra", "name", "Republicans", "adj", "Republican", "colour", "#c8a474", "ink", "#180e04", "flag", "star", "posture", "defend", "about", "Hold the road to Cork for as long as it can be held. Then burn the barracks, blow the bridges and get your men away to the west, to fight another kind of war."])];
  $M.SIDES = SIDES;
  ORDER = ["na", "ra"];
  $M.ORDER = ORDER;
  TIMES = [[8, 2], [8, 6], [8, 10], [8, 14], [8, 18], [8, 22], [9, 6], [9, 10], [9, 14], [9, 18], [9, 22], [10, 6], [10, 10], [10, 14], [10, 18]];
  $M.TIMES = TIMES;
  TURNS = $b.len(TIMES);
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let d, h, part;
    {
      const $1 = $get(TIMES, (t - 1));
      const $2 = $u($1);
      d = $2[0];
      h = $2[1];
    }
    part = ((h === 22) ? "Night" : $fmt("%d:00 %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")]));
    return [$fmt1("%d Aug 1922", d), part];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  WEATHER = $d([1, "landing", 2, "day", 6, "night", 7, "day", 11, "night", 12, "day"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["landing", $d(["name", "Dark", "icon", "cloud", "air", false, "spot", 1]), "day", $d(["name", "Fine", "icon", "sun", "air", false]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A1", "A1", "A1", "EX", "EX", "DR", "D1R"], ["A1", "A1", "EX", "-", "DR", "DR", "D1R"], ["A1", "-", "-", "DR", "DR", "D1R", "D1R"], ["A1", "-", "DR", "DR", "D1R", "D1R", "D2R"], ["-", "DR", "DR", "D1R", "D1R", "D2R", "D2R"], ["-", "DR", "D1R", "D1R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  EVAC = 12;
  $M.EVAC = EVAC;
  DELAY = 10;
  $M.DELAY = DELAY;
  BURN_VP = 2;
  $M.BURN_VP = BURN_VP;
  EXIT_VP = 1;
  $M.EXIT_VP = EXIT_VP;
  BREAKDOWN = 4;
  $M.BREAKDOWN = BREAKDOWN;
  LEGEND = $d(["O", "friary"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#92bc66", "ink", "#74a04c", "edge", "#5a823a", "move", $d(["car", 2])]), "fields", $d(["name", "Small fields and hedges", "colour", "#a8c070", "ink", "#6c8e44", "edge", "#5a7a38", "los", false, "open", false, "move", $d(["wheel", 2, "car", null])]), "woods", $d(["name", "Woods", "move", $d(["car", null])]), "hills", $d(["name", "Heights", "colour", "#b4ac70", "ink", "#84804c", "edge", "#646238", "move", $d(["car", null])]), "town", $d(["name", "Village", "colour", "#bcb4a0", "ink", "#7a4a3a", "move", $d(["car", 1])]), "city", $d(["name", "Cork", "colour", "#aaa294", "ink", "#6a5248", "shift", -1, "stand", false, "move", $d(["car", 1])]), "friary", $d(["name", "Capuchin friary and woods", "colour", "#5c8444", "ink", "#3a2a22", "pattern", "trees", "edge", "#243e18", "z", 8, "move", $d(["foot", 2, "track", 3, "wheel", 4, "car", null]), "shift", -2, "open", false, "los", false]), "water", $d(["name", "Lough Mahon", "colour", "#44749c", "ink", "#6e9cc0"])]);
  $M.TERRAIN = TERRAIN;
  ROAD_TYPES = $d(["road", $d(["cost", $d(["foot", 1, "track", 1, "wheel", 1, "car", 0.5])]), "trail", $d(["name", "Boreen", "cost", $d(["foot", 1, "track", 1, "wheel", 1, "car", 1])]), "rail", $d(["cost", $d(["foot", 1, "track", 1, "wheel", 1, "car", null])]), "bridge", $d(["name", "Bridge", "colour", "#e8e0c8", "edge", "#3a2c20", "width", 2, "cost", $d(["foot", 1, "track", 1, "wheel", 1, "car", 0.5])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  MAP = [":hhhCChh:fh:.f:hf~~:.:.~::", ":.htCCtthhhfhhfh.~~.:..~:.", ".:ttCCCC~~~~~~~~~~~~~~~~~:", ":.tCCCCtt:.t.tt~~~~~~~~~~~", "::.ttttt.:.:.:.::~~~~~~~~~", ".:.:tt.t:f.:.:.:~~~~~~~~~~", ":.::.:.:::.~~~~~~~~~~~~~~f", ".:h:.:.:.tt~~~~~~~~~~:t~:f", ":.:h.::h.:.:.:t:.:ff.:t~t:", "::.:..:.:.h:hfOfhf:h.:t~:h", ".:.:.:.:h.hhfhhfh:hh:hf~f:", ":.:::.:.:h:hh:hh.hf:h:t~~:", ".::.:.:.:..:h.:.h:.::.f~~~"];
  $M.MAP = MAP;
  { const $3 = $b.len(MAP), $4 = $b.len($get(MAP, 0));
    ROWS = $3;
    COLS = $4;
  }
  $M.ROWS = ROWS;
  $M.COLS = COLS;
  { const $5 = "2309", $6 = "1509", $7 = "1008";
    PASSAGE = $5;
    ROCHESTOWN = $6;
    DOUGLAS = $7;
  }
  $M.PASSAGE = PASSAGE;
  $M.ROCHESTOWN = ROCHESTOWN;
  $M.DOUGLAS = DOUGLAS;
  { const $8 = "0604", $9 = "0705";
    PATRICK_ST = $8;
    CITY_HALL = $9;
  }
  $M.PATRICK_ST = PATRICK_ST;
  $M.CITY_HALL = CITY_HALL;
  { const $10 = "0601", $11 = "0805", $12 = "0802";
    VICTORIA = $10;
    UNION_QUAY = $11;
    STATION = $12;
  }
  $M.VICTORIA = VICTORIA;
  $M.UNION_QUAY = UNION_QUAY;
  $M.STATION = STATION;
  CENTRE = parse(PATRICK_ST);
  $M.CENTRE = CENTRE;
  BRIDGES = $d(["rochestown", ["Rochestown bridge", "1409", "1509"], "douglas", ["Douglas bridge", "1008", "1007"], "parnell", ["Parnell Bridge", "0705", "0704"], "parliament", ["Parliament Bridge", "0605", "0604"], "brianboru", ["Brian Boru Bridge", "0703", "0702"], "southgate", ["South Gate Bridge", "0405", "0404"], "stpatrick", ["St Patrick's Bridge", "0503", "0502"]]);
  $M.BRIDGES = BRIDGES;
  SAFE = ["southgate", "stpatrick"];
  $M.SAFE = SAFE;
  CITY_BRIDGES = ["parnell", "parliament", "brianboru"];
  $M.CITY_BRIDGES = CITY_BRIDGES;
  edge = (a, b) => {
    { const $13 = parse(a), $14 = parse(b);
      a = $13;
      b = $14;
    }
    return ($le(a, b) ? [a, b] : [b, a]);
  };
  $M.edge = edge;
  BRIDGE_AT = (($15) => {
    const $r = new $D();
    let k, _, a, b;
    for (const $16 of $15) {
      const $17 = $u($16);
      k = $17[0];
      const $18 = $u($17[1]);
      _ = $18[0];
      a = $18[1];
      b = $18[2];
      $r.set(edge(a, b), k);
    }
    return $r;
  })(BRIDGES.items());
  $M.BRIDGE_AT = BRIDGE_AT;
  _lee = () => {
    let out, c, r, n;
    out = [];
    for (let $19 = 0, $19e = 8; $19 < $19e; $19 += 1) {
      c = $19;
      for (const $20 of [2, 3]) {
        r = $20;
        for (const $21 of hexgrid.neighbours([c, r])) {
          n = $21;
          if ((!(((($22) => (0 <= $22) && ($22 < COLS))($get(n, 0)) && (($23) => (0 <= $23) && ($23 < ROWS))($get(n, 1)))) || ($get($get(MAP, $get(n, 1)), $get(n, 0)) === "~"))) {
            continue;
          }
          if (!((($get(n, 0) < 8) && $in($get(n, 1), [2, 3])))) {
            $n.append(out, [hid([c, r]), hid(n)]);
          }
        }
      }
    }
    return out;
  };
  $M._lee = _lee;
  _between = (column_rows) => {
    let out, c, r, n, k;
    out = [];
    for (const $24 of column_rows.items()) {
      const $25 = $u($24);
      c = $25[0];
      r = $25[1];
      for (const $26 of hexgrid.neighbours([(c - 1), (r - 1)])) {
        n = $26;
        k = column_rows.get(($get(n, 0) + 1));
        if (((k != null) && ($get(n, 1) < (k - 1)) && ($get($get(MAP, $get(n, 1)), $get(n, 0)) !== "~"))) {
          $n.append(out, [hid([(c - 1), (r - 1)]), hid(n)]);
        }
      }
    }
    return out;
  };
  $M._between = _between;
  TRAMORE = (() => {
    const $r = new $D();
    let c;
    for (let $28 = 3, $28e = 12; $28 < $28e; $28 += 1) {
      c = $28;
      $r.set(c, 8);
    }
    return $r;
  })();
  $M.TRAMORE = TRAMORE;
  HEXSIDES = $d(["lee", $d(["name", "The Lee", "colour", "#44749c", "width", 3, "halve", true, "cost", $d(["foot", 0, "track", 0, "wheel", 0, "car", 0])]), "brook", $d(["name", "Stream", "colour", "#5088b4", "width", 2, "halve", true, "cost", $d(["foot", 1, "track", 2, "wheel", 2, "car", null])])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["lee", _lee()], ["brook", _between(TRAMORE)], ["brook", (($29) => {
    const $r = [];
    let r;
    for (const $30 of $29) {
      r = $30;
      $r.push($fmt1("14%02d:NE,SE", r));
    }
    return $r;
  })([9, 10, 11])]];
  $M.RIVERS = RIVERS;
  ROADS = $add([["road", ["2309", "2209", "2109", "2009", "1909", "1809", "1709", "1609", "1509"]], ["road", ["1409", "1309", "1209", "1109", "1008"]], ["road", ["1007", "0906", "0806", "0705"]], ["road", ["0704", "0703"]], ["road", ["0702", "0601"]], ["road", ["2309", "2310", "2311", "2312"]], ["trail", ["2310", "2210", "2111", "1811", "1611", "1311", "1110", "1008"]], ["trail", ["1509", "1611"]], ["trail", ["1610", "1611", "1613"]], ["road", ["1008", "0909", "0813"]], ["road", ["0705", "0805", "0904", "1205", "1204", "1504"]], ["trail", ["1205", "1106", "1007"]], ["trail", ["1007", "0806", "0605", "0505", "0405"]], ["road", ["0405", "0305", "0106"]], ["road", ["0704", "0604", "0504", "0404", "0104"]], ["road", ["0503", "0504"]], ["road", ["0503", "0604"]], ["road", ["0502", "0601"]], ["road", ["0502", "0401", "0101"]], ["road", ["0502", "0602", "0702", "0802"]], ["rail", ["0802", "1602"]], ["rail", ["0805", "0904", "1204", "1305", "1605"]]], (($31) => {
    const $r = [];
    let _, a, b;
    for (const $32 of $31) {
      const $33 = $u($32);
      _ = $33[0];
      a = $33[1];
      b = $33[2];
      $r.push(["bridge", [a, b]]);
    }
    return $r;
  })(BRIDGES.values()));
  $M.ROADS = ROADS;
  LABELS = $d(["0604", "Patrick Street", "0705", "City Hall", "0601", "Victoria Barracks", "0802", "Station", "0805", "Union Quay", "1008", "Douglas", "1509", "Rochestown", "2309", "Passage West", "1510", "Friary", "1211", "Garryduff", "1810", "Old Court Woods", "2312", "Monkstown", "2509", "Carrigaloe", "1204", "Blackrock", "1504", "Blackrock Castle", "1505", "Mahon", "1905", "Lough Mahon", "0104", "To Macroom", "0101", "To Blarney", "0106", "To Bandon", "0813", "To Kinsale", "2110", "Glenbrook", "1402", "Tivoli"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d([PATRICK_ST, $dict($d(["name", "Patrick Street", "vp", 8, "owner", "ra"]), $d(["for", "na"])), CITY_HALL, $dict($d(["name", "City Hall", "vp", 5, "owner", "ra"]), $d(["for", "na"])), VICTORIA, $dict($d(["name", "Victoria Barracks", "vp", 4, "owner", "ra"]), $d(["for", "na"])), DOUGLAS, $dict($d(["name", "Douglas", "vp", 3, "owner", "ra"]), $d(["for", "na"])), ROCHESTOWN, $dict($d(["name", "Rochestown", "vp", 2, "owner", "ra"]), $d(["for", "na"])), STATION, $dict($d(["name", "The station", "vp", 2, "owner", "ra"]), $d(["for", "na"])), UNION_QUAY, $dict($d(["name", "Union Quay", "vp", 2, "owner", "ra"]), $d(["for", "na"])), PASSAGE, $d(["name", "Passage West", "vp", 4, "owner", "ra"])]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  MARGIN = 1;
  $M.MARGIN = MARGIN;
  SUPPLY = $d(["na", $dict($d(["from", [PASSAGE], "range", 20])), "ra", $dict($d(["from", $add(["W", "N", "S"], (() => {
    const $r = [];
    let c;
    for (let $35 = 0, $35e = 16; $35 < $35e; $35 += 1) {
      c = $35;
      $r.push(hid([c, (ROWS - 1)]));
    }
    return $r;
  })()), "range", 24]))]);
  $M.SUPPLY = SUPPLY;
  WAYOUT = (() => {
    const $r = [];
    let r;
    for (let $37 = 1, $37e = 9; $37 < $37e; $37 += 1) {
      r = $37;
      $r.push(parse($fmt1("01%02d", r)));
    }
    return $r;
  })();
  $M.WAYOUT = WAYOUT;
  SITES = $d([VICTORIA, "Victoria Barracks", UNION_QUAY, "Union Quay Barracks", PATRICK_ST, "the Cork Examiner's presses"]);
  $M.SITES = SITES;
  night = (e) => {
    return ($get(e.weather(), "id") === "night");
  };
  $M.night = night;
  evacuating = (e) => {
    return $T(e.flags.get("evac"));
  };
  $M.evacuating = evacuating;
  blown = (e) => {
    return e.flags.setdefault("blown", []);
  };
  $M.blown = blown;
  burnt = (e) => {
    return e.flags.setdefault("burnt", []);
  };
  $M.burnt = burnt;
  ENTER_COST = (e, unit, a, b, c) => {
    let riv, key;
    riv = e.board.river(a, b);
    key = BRIDGE_AT.get(($le(a, b) ? [a, b] : [b, a]));
    if ((key == null)) {
      if (($T(riv) && ($get(riv, "name") === "The Lee"))) {
        return null;
      }
      return c;
    }
    if (!$in(key, blown(e))) {
      return c;
    }
    return ((unit.move_class === "foot") ? 4 : null);
  };
  $M.ENTER_COST = ENTER_COST;
  ends = (e, h) => {
    return (($38) => {
      const $r = [];
      let k, _, a, b;
      for (const $39 of $38) {
        const $40 = $u($39);
        k = $40[0];
        const $41 = $u($40[1]);
        _ = $41[0];
        a = $41[1];
        b = $41[2];
        if (!($in(h, [parse(a), parse(b)]))) continue;
        $r.push(k);
      }
      return $r;
    })(BRIDGES.items());
  };
  $M.ends = ends;
  ACTIONS = (e, u) => {
    let out, why, near, k, h, w;
    if (((e.phase !== "move") || $T(u.supports) || (u.kind === "hq"))) {
      return [];
    }
    out = [];
    why = ($T(u.attacked) ? "has nothing left to do this turn" : null);
    near = (($42) => {
      let x;
      for (const $43 of $42) {
        x = $43;
        if (!(!$eq(x.side, u.side))) continue;
        if ((distance(u.hex, x.hex) <= 1)) return true;
      }
      return false;
    })(e.alive());
    if ((u.side === "ra")) {
      for (const $44 of ends(e, u.hex)) {
        k = $44;
        if (($in(k, SAFE) || $in(k, blown(e)))) {
          continue;
        }
        w = why;
        if (($in(k, CITY_BRIDGES) && !($T(evacuating(e))))) {
          w = "the order to evacuate has not come";
        }
        $n.append(out, [$fmt1("Blow %s", $get($get(BRIDGES, k), 0)), ("blow:" + k), w]);
      }
      h = hid(u.hex);
      if (($in(h, SITES) && !$in(h, burnt(e)))) {
        w = why;
        if (!($T(evacuating(e)))) {
          w = "the order to evacuate has not come";
        } else if ($T(near)) {
          w = "the enemy is too close";
        }
        $n.append(out, [$fmt1("Burn %s", $n.replace($get(SITES, h), "the ", "")), "burn", w]);
      }
    } else if ((u.kind === "engineer")) {
      for (const $45 of ends(e, u.hex)) {
        k = $45;
        if ($in(k, blown(e))) {
          w = ($T(why) ? why : ($T(near) ? "the enemy is too close" : ($T(u.moved) ? "has already moved" : null)));
          $n.append(out, [$fmt1("Mend %s", $get($get(BRIDGES, k), 0)), ("mend:" + k), w]);
        }
      }
    }
    return out;
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let k, h;
    u.mp = 0;
    u.attacked = true;
    if ($n.startswith(key, "blow:")) {
      k = $slice(key, 5);
      $n.append(blown(e), k);
      e.say($fmt1("%s is blown.", $get($get(BRIDGES, k), 0)));
      $n.append(e.events, ["popup", u.hex, "Bridge blown", "#ff9040"]);
      $n.append(e.events, ["sound", "boom"]);
    } else if ($n.startswith(key, "mend:")) {
      k = $slice(key, 5);
      $n.remove(blown(e), k);
      e.say($fmt1("The pioneers have timbers over the gap at %s.", $get($get(BRIDGES, k), 0)));
      $n.append(e.events, ["popup", u.hex, "Bridge mended", "#c0f0a0"]);
    } else if ((key === "burn")) {
      h = hid(u.hex);
      $n.append(burnt(e), h);
      { const $46 = e.bonus, $47 = "ra"; $set($46, $47, ($get($46, $47) + BURN_VP)); }
      e.say((!$eq(h, PATRICK_ST) ? $fmt1("The republicans burn %s. Smoke rolls over the city.", $get(SITES, h)) : "The republicans smash the Cork Examiner's presses with sledgehammers."));
      $n.append(e.events, ["popup", u.hex, (!$eq(h, PATRICK_ST) ? "Burnt" : "Smashed"), "#ff9040"]);
      $n.append(e.events, ["sound", "boom"]);
    }
    e.changed();
    return null;
  };
  $M.ACT = ACT;
  order_evacuation = (e, words) => {
    if (!($T(evacuating(e)))) {
      $set(e.flags, "evac", e.turn);
      e.say((words + " The order goes out from Union Quay: burn what can't be carried, and get the men away to Macroom."));
      $n.append(e.events, ["popup", CENTRE, "Evacuate!", "#ffd080"]);
      e.changed();
    }
    return null;
  };
  $M.order_evacuation = order_evacuation;
  ON_TURN = (e, side) => {
    let car;
    if ((side === "na")) {
      if ((e.turn === 1)) {
        e.say("A sentry fires a shot across the bows of the Arvonia as she comes alongside. There is nobody on deck. Then the gangways go down.");
      }
      if ((e.turn === 2)) {
        e.say("The gun and the armoured cars are swung ashore, and the Lady Wicklow ties up.");
      }
      return null;
    }
    if ((e.control.get(parse(DOUGLAS)) === "na")) {
      order_evacuation(e, "Douglas is lost.");
    } else if ((e.turn >= EVAC)) {
      order_evacuation(e, "The line can be held no longer.");
    }
    if ((e.turn === 2)) {
      e.say("In the city there are only a few dozen men. Wires go to Kilmallock and Waterford: send the best you have.");
    }
    car = e.units.get("riverlee");
    if (((car != null) && $T($attr(car, "alive")) && !$T(car.disabled) && (e.rng.randint(1, BREAKDOWN) === 1))) {
      car.disabled = true;
      e.say("The armoured car River Lee has broken down again.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_END_TURN = (e) => {
    let u;
    if ($T(evacuating(e))) {
      for (const $48 of e.alive("ra")) {
        u = $48;
        if ($in(u.hex, WAYOUT)) {
          u.status = "exited";
          u.hex = null;
          { const $49 = e.exited, $50 = "ra"; $set($49, $50, $iadd($get($49, $50), u.steps)); }
          if ((u.attack_full > 0)) {
            { const $51 = e.bonus, $52 = "ra"; $set($51, $52, $iadd($get($51, $52), $mul(EXIT_VP, u.steps))); }
            e.say($fmt("%s: away to the west (%d VP).", [u.long, $mul(EXIT_VP, u.steps)]));
          } else {
            e.say($fmt1("%s gets away to the west.", u.long));
          }
        }
      }
    }
    e.changed();
    if (((e.turn >= DELAY) && $T(in_city(e)))) {
      { const $53 = e.bonus, $54 = "ra"; $set($53, $54, ($get($53, $54) + 1)); }
      e.say("The republicans are still in Cork (1 VP).");
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  in_city = (e) => {
    return (($55) => {
      let u;
      for (const $56 of $55) {
        u = $56;
        if (((distance(u.hex, CENTRE) <= 2) && (u.attack_full > 0) && !$T(u.supports))) return true;
      }
      return false;
    })(e.alive("ra"));
  };
  $M.in_city = in_city;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, d;
    out = [];
    if (($T(attackers) && (e.turn === 1) && (e.side === "na"))) {
      $n.append(out, [1, "surprise"]);
    }
    if ($T(night(e))) {
      $n.append(out, [-1, "darkness"]);
    }
    if (((e.side === "na") && $T(attackers))) {
      d = e.units.get("dalton");
      if (((d != null) && $T($attr(d, "alive")) && (distance(d.hex, target) <= 1))) {
        $n.append(out, [1, "Dalton"]);
      }
    }
    if (((e.side === "na") && $T(attackers) && (($57) => {
      let u;
      for (const $58 of $57) {
        u = $58;
        if ((u.id === "sandow")) return true;
      }
      return false;
    })(e.at(target, "ra")))) {
      $n.append(out, [-1, "Sandow"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "dalton")) {
      { const $59 = e.bonus, $60 = "ra"; $set($59, $60, ($get($59, $60) + 3)); }
      e.say("General Dalton is hit and carried to the rear.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  _score = (e) => {
    return $fmt("National Army %d VP, republicans %d.", [e.vp("na"), e.vp("ra")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m, n, smoke;
    m = $sub(e.vp("na"), e.vp("ra"));
    n = $b.len(burnt(e));
    smoke = (n ? $fmt1(" %s of the barracks and presses went up in smoke.", $get(["None", "One", "Two", "All"], n)) : " Nothing was burnt.");
    if ((m >= (MARGIN + 8))) {
      return ["na", $fmt("National Army victory. %s%s Cork is taken almost whole, and the republicans who held it are dead or prisoners.", [_score(e), smoke])];
    }
    if (((m >= MARGIN) && (e.control.get(CENTRE) !== "na"))) {
      return ["na", $fmt("National Army marginal victory. %s%s Dalton is at the edge of the city, and there is not much left of the columns between him and Patrick Street.", [_score(e), smoke])];
    }
    if ((m >= MARGIN)) {
      return ["na", $fmt("National Army marginal victory. %s%s Dalton marches into Cork on the evening of the 10th, and the crowds come out to cheer; the men he was fighting have gone to the hills.", [_score(e), smoke])];
    }
    if ((m > (MARGIN - 8))) {
      return ["ra", $fmt("Republican marginal victory. %s%s The columns are away, with their rifles, and Cork is a bitter prize.", [_score(e), smoke])];
    }
    if ((e.control.get(CENTRE) === "ra")) {
      return ["ra", $fmt("Republican victory. %s%s The landing is penned in, and the Republic still has its city.", [_score(e), smoke])];
    }
    return ["ra", $fmt("Republican victory. %s%s Dalton has an empty city, and the columns are in the hills, all but whole.", [_score(e), smoke])];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["company", $d(["name", "Infantry company", "symbol", "infantry", "move", "foot"]), "column", $d(["name", "IRA column", "symbol", "infantry", "move", "foot"]), "lewis", $d(["name", "Lewis gun section", "symbol", "artillery", "move", "foot", "zoc", false, "support", true, "stack", 0]), "car", $d(["name", "Armoured car", "symbol", "recon", "move", "car", "armor", true, "spot", 2]), "gun", $d(["name", "18-pounder", "symbol", "artillery", "move", "wheel", "zoc", false, "support", true, "stack", 0]), "hq", $d(["name", "Commander", "symbol", "hq", "move", "foot", "zoc", false, "stack", 0, "fate", "is out of the fight", "supply", false])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  DG = "#8aa674";
  $M.DG = DG;
  DG2 = "#9ab484";
  $M.DG2 = DG2;
  ARM = "#7c9488";
  $M.ARM = ARM;
  CITY = "#c8a474";
  $M.CITY = CITY;
  KIL = "#b8905c";
  $M.KIL = KIL;
  OUT = "#d4b88c";
  $M.OUT = OUT;
  u = $f((uid, side, kind, a, d, m, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  QUAY = [PASSAGE, "2310", "2209", "2210"];
  $M.QUAY = QUAY;
  company = $f((n, arrive, colour = DG, ship = "Arvonia") => {
    return $K(u, null, [$fmt1("dg%d", n), "na", "company", 4, 3, 3, null, ship, colour, $fmt("No. %d Company, off the %s", [n, ship])], {name: $fmt1("%d COY", n), arrive: arrive, at: QUAY});
  }, ["n", "arrive", "colour", "ship"]);
  $M.company = company;
  column = $f((uid, a, d, hx, long, name, colour = CITY, steps = 2, kw = new $D()) => {
    return $K(u, null, [uid, "ra", "column", a, d, 4, hx, $n.pop(kw, "formation", "Cork No. 1 Brigade"), colour, long], {name: name, size: $n.pop(kw, "size", "***"), steps: steps}, kw);
  }, ["uid", "a", "d", "hx", "long", "name", "colour", "steps"], true);
  $M.column = column;
  lewis = $f((uid, hx, long, kw = new $D()) => {
    return $K(u, null, [uid, "ra", "lewis", 2, 1, $n.pop(kw, "m", 4), hx, "Lewis guns", $n.pop(kw, "colour", CITY), long], {name: "LEWIS", size: "", steps: 1, range: $n.pop(kw, "range", 1)}, kw);
  }, ["uid", "hx", "long"], true);
  $M.lewis = lewis;
  TRAIN = [STATION, "0702", "0902"];
  $M.TRAIN = TRAIN;
  UNITS = [company(1, 1), company(2, 1), company(3, 1), company(4, 1), company(5, 2), company(6, 2), company(7, 2, DG2, "Lady Wicklow"), company(8, 2, DG2, "Lady Wicklow"), $K(u, null, ["dalton", "na", "hq", 0, 1, 4, null, "Staff", DG, "Major-General Emmet Dalton"], {name: "DALTON", size: "", steps: 1, arrive: 1, at: QUAY}), $K(u, null, ["gun18", "na", "gun", 5, 1, 3, null, "Artillery", ARM, "The 18-pounder"], {name: "18-PDR", size: "", steps: 1, range: 3, arrive: 2, at: QUAY}), $K(u, null, ["peer1", "na", "car", 2, 3, 4, null, "Armoured cars", ARM, "A Peerless armoured car"], {name: "PEER", size: "", steps: 1, arrive: 2, at: QUAY}), $K(u, null, ["peer2", "na", "car", 2, 3, 4, null, "Armoured cars", ARM, "A Peerless armoured car"], {name: "PEER", size: "", steps: 1, arrive: 2, at: QUAY}), $K(u, null, ["pion", "na", "engineer", 1, 2, 3, null, "Pioneers", DG2, "A pioneer platoon"], {name: "PION", size: "***", steps: 1, arrive: 2, at: QUAY}), $K(column, null, ["passage", 1, 2, "2308", "The Passage West garrison", "PASSAGE"], {steps: 1}), $K(lewis, null, ["carrig", "2509", "The post at Carrigaloe, across the water"], {m: 0, range: 2}), $K(column, null, ["roches", 1, 2, ROCHESTOWN, "The Rochestown post", "ROCHES"], {steps: 1}), $K(column, null, ["city1", 2, 2, "0906", "1st Battalion, Cork city", "1 BN"], {steps: 1}), column("city2", 2, 3, "1510", "2nd Battalion, Cork city", "2 BN"), lewis("lew1", ROCHESTOWN, "A Lewis gun of the 2nd Battalion"), $K(column, null, ["barracks", 1, 2, VICTORIA, "The guard on Victoria Barracks", "GUARD"], {steps: 1}), $K(u, null, ["sandow", "ra", "hq", 0, 1, 4, "1510", "Cork No. 1 Brigade", CITY, "Dan 'Sandow' O'Donovan"], {name: "SANDOW", size: "", steps: 1}), $K(u, null, ["riverlee", "ra", "car", 3, 3, 4, null, "Cork No. 1 Brigade", CITY, "The armoured car River Lee"], {name: "R LEE", size: "", steps: 1, arrive: 2, at: [CITY_HALL, UNION_QUAY]}), $K(column, null, ["active", 3, 3, null, "The active service unit", "ASU"], {arrive: 2, at: [UNION_QUAY, CITY_HALL]}), $K(lewis, null, ["lew2", null, "A Lewis gun from Union Quay"], {arrive: 2, at: [UNION_QUAY, CITY_HALL]}), $K(column, null, ["kil1", 3, 3, null, "A column back from Kilmallock", "KIL 1", KIL], {arrive: 3, at: TRAIN, formation: "Kilmallock front"}), $K(lewis, null, ["lew3", null, "A Lewis gun from Kilmallock"], {arrive: 3, at: TRAIN, colour: KIL}), $K(column, null, ["mur", 3, 3, null, "Mick Murphy's column, by train from Waterford", "MURPHY", KIL], {arrive: 5, at: TRAIN, formation: "Waterford front", steps: 3}), $K(column, null, ["kil2", 3, 3, null, "A second column from Kilmallock", "KIL 2", KIL], {arrive: 5, at: TRAIN, formation: "Kilmallock front"}), $K(lewis, null, ["lew4", null, "A Lewis gun from Waterford"], {arrive: 5, at: TRAIN, colour: KIL}), $K(column, null, ["kil3", 3, 3, null, "The last train from Kilmallock", "KIL 3", KIL], {arrive: 7, at: TRAIN, formation: "Kilmallock front"}), $K(column, null, ["mid", 2, 3, null, "A mid-Cork company, by road", "MIDCORK", OUT], {arrive: 6, at: ["0106", "0105", "0107"], formation: "Cork No. 1 Brigade"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#141a14", "panel", "#242c24", "light", "#68786a", "dark", "#060a06", "accent", "#e8c880", "button", "#3a483a", "button_hi", "#7c907c", "button_lo", "#141a14", "red", "#b03024"]);
  $M.CHROME = CHROME;
  HELP = ["THE LANDING. The National Army moves first. Four companies come ashore at Passage West at two in the morning, with surprise (a column); the rest, with the 18-pounder, two armoured cars and the pioneers, at six. A republican post at Carrigaloe fires across the water, where only the gun can get at it. Republicans come back by train from Kilmallock and Waterford on turns 3, 5 and 7, and by road from the west on turn 6. They come in at the railway station.", $fmt1("THE COUNTRY. In the small fields and hedges, the woods and the streets a unit is seen only from the next hex. The friary woods above Rochestown give a defender two columns; heights, woods and houses give one. Armoured cars keep to the roads and open pasture. At night every attack loses a column. General Dalton gives a National Army attack a column against the hexes next to him; Sandow O'Donovan takes one off an attack on the hex he is in. The republicans' own armoured car, the River Lee, won't start one turn in %d.", BREAKDOWN), "THE BRIDGES. The Lee is crossed only by its bridges, and the streams are slow off theirs and halve an attack. A republican infantry unit at either end of a bridge can blow it (an order in its movement, and its whole turn): Rochestown and Douglas any time, Parnell, Parliament and Brian Boru bridges only once the evacuation is ordered. Men on foot cross a blown bridge by giving up a turn's movement; cars and the gun can't, until the pioneers mend it, by starting their turn at either end with no enemy next to them.", $fmt("THE EVACUATION is ordered when the National Army has Douglas at the start of a republican turn, or at 6:00 AM on the 10th (turn %d). From then on republican infantry can burn Victoria Barracks and Union Quay Barracks and wreck the Cork Examiner's presses in Patrick Street, for %d VP each, if no enemy is next to them. Any republican on the west edge at the end of the turn, from the Blarney road down to the Bandon road, gets away, for %d VP a step.", [EVAC, BURN_VP, EXIT_VP]), $fmt1("WINNING. The National Army scores the places it holds at the end (Patrick Street 8, City Hall 5, Victoria Barracks and Passage 4, Douglas 3, the rest 2) and each republican step destroyed. The republicans score each National Army step destroyed, the burnings, the steps that get away, 1 VP for every turn from turn %d that they still have infantry within two hexes of Patrick Street, 3 for Dalton, and Passage West if they can take it back. The National Army must finish ahead to win.", DELAY)];
  $M.HELP = HELP;
  ICON = "cork";
  $M.ICON = ICON;
  LINES = [[ROCHESTOWN, "1510", "1511", "1512"], ["1410", "1310", "1409", "1411"], ["1309", "1211", "1209", "1312"], ["1110", "1109", "1011", DOUGLAS]];
  $M.LINES = LINES;
  PUSH = 2.0;
  $M.PUSH = PUSH;
  STAY = ["passage", "barracks"];
  $M.STAY = STAY;
  Commander = $class("Commander", _ai.AI, {
    begin: function () {
      const self = this;
      let e, mine, theirs, free, site, h, best, x, uid, d;
      $super(Commander, "begin").call(self);
      e = self.e;
      self.leaving = false;
      self.burners = $d([]);
      if (((self.side !== "ra") || (e.phase !== "move") || !($T(evacuating(e))))) {
        return null;
      }
      mine = $b.sum((($61) => {
        const $r = [];
        let u;
        for (const $62 of $61) {
          u = $62;
          $r.push($attr(u, "attack"));
        }
        return $r;
      })(e.alive("ra")));
      theirs = $b.sum((($63) => {
        const $r = [];
        let u;
        for (const $64 of $63) {
          u = $64;
          $r.push($attr(u, "attack"));
        }
        return $r;
      })(e.alive("na")));
      self.leaving = ((e.turn >= (TURNS - 2)) || $lt(mine, $mul(0.4, theirs)));
      free = (($65) => {
        const $r = [];
        let u;
        for (const $66 of $65) {
          u = $66;
          if (!(((u.attack_full > 0) && !$T(u.supports) && (u.max_mp > 0)))) continue;
          $r.push(u);
        }
        return $r;
      })(e.alive("ra"));
      for (const $67 of SITES) {
        site = $67;
        h = parse(site);
        if (($in(site, burnt(e)) || (e.control.get(h) === "na"))) {
          continue;
        }
        best = null;
        for (const $68 of free) {
          x = $68;
          d = self.field([h], x.move_class).get(x.hex);
          if (((d != null) && (x.kind !== "car") && ((best == null) || $lt([d, x.id], $get(best, 0))))) {
            best = [[d, x.id], x];
          }
        }
        if (($T(best) && ($get($get(best, 0), 0) <= 8))) {
          $n.remove(free, $get(best, 1));
          $set(self.burners, $get(best, 1).id, h);
          $n.pop(self.assign, $get(best, 1).id, null);
        }
      }
      if ($T(self.leaving)) {
        for (const $69 of $b.list(self.assign)) {
          uid = $69;
          $del(self.assign, uid);
        }
      }
      self.reserved = (($70) => {
        const $r = new $S();
        let uid, h;
        for (const $71 of $70) {
          const $72 = $u($71);
          uid = $72[0];
          h = $72[1];
          if (!(!$eq($get(e.units, uid).hex, h))) continue;
          $r.add(h);
        }
        return $r;
      })(self.assign.items());
      return null;
    },
    line: function () {
      const self = this;
      let c, seen, posts, ps;
      c = self.e.control;
      seen = (($73) => {
        const $r = [];
        let _, h;
        for (const $74 of $73) {
          const $75 = $u($74);
          _ = $75[0];
          h = $75[1];
          $r.push(h);
        }
        return $r;
      })(self.enemies());
      for (const $76 of LINES) {
        posts = $76;
        ps = (($77) => {
          const $r = [];
          let x;
          for (const $78 of $77) {
            x = $78;
            $r.push(parse(x));
          }
          return $r;
        })(posts);
        if ((($79) => {
          let h;
          for (const $80 of $79) {
            h = $80;
            if (((c.get(h) === "na") || $in(h, self.enemy_at))) return true;
          }
          return false;
        })($slice(ps, null, 2))) {
          continue;
        }
        if (($b.sum((($81) => {
          const $r = [];
          let h;
          for (const $82 of $81) {
            h = $82;
            if (!((($get(h, 0) < ($get($get(ps, 0), 0) - 1)) && ($get(h, 1) >= 7)))) continue;
            $r.push(1);
          }
          return $r;
        })(seen)) > 1)) {
          continue;
        }
        return ps;
      }
      return [parse(DOUGLAS), parse("1007"), parse("0907")];
    },
    garrisons: function () {
      const self = this;
      let e, free, posts, h, best;
      if (((self.side !== "ra") || $T(evacuating(self.e)))) {
        return $super(Commander, "garrisons").call(self);
      }
      e = self.e;
      free = (($83) => {
        const $r = [];
        let u;
        for (const $84 of $83) {
          u = $84;
          if (!(((u.kind === "column") && !$in(u.id, STAY)))) continue;
          $r.push(u);
        }
        return $r;
      })(e.alive("ra"));
      posts = self.line();
      while (($T(free) && $T(posts))) {
        for (const $85 of posts) {
          h = $85;
          if (!$T(free)) {
            break;
          }
          best = $b.min(free, ((u) => [self.field([h], u.move_class).get(u.hex, 99), -u.defense, u.id]), null);
          $n.remove(free, best);
          $set(self.assign, best.id, h);
        }
      }
      return null;
    },
    next_action: function () {
      const self = this;
      let e, key, x, _, act, why;
      e = self.e;
      if ((!$T(e.over) && $eq(e.side, self.side) && (e.phase === "move"))) {
        key = [e.turn, e.side, e.phase];
        if (!$eq(key, $attr(self, "key"))) {
          self.key = key;
          self.begin();
        }
        for (const $86 of e.alive(self.side)) {
          x = $86;
          for (const $87 of e.actions(x)) {
            const $88 = $u($87);
            _ = $88[0];
            act = $88[1];
            why = $88[2];
            if (((why == null) && $T(self.wants(x, act)))) {
              return ["act", x.id, act];
            }
          }
        }
      }
      return $super(Commander, "next_action").call(self);
    },
    wants: function (x, act) {
      const self = this;
      let e, kind, k, _, a, b, near, home;
      e = self.e;
      if ((act === "burn")) {
        return true;
      }
      {
        const $89 = $n.split(act, ":");
        const $90 = $u($89);
        kind = $90[0];
        k = $90[1];
      }
      if ((kind === "mend")) {
        return true;
      }
      {
        const $91 = $get(BRIDGES, k);
        const $92 = $u($91);
        _ = $92[0];
        a = $92[1];
        b = $92[2];
      }
      { const $93 = parse(a), $94 = parse(b);
        a = $93;
        b = $94;
      }
      near = $b.min($or((($95) => {
        const $r = [];
        let _, h;
        for (const $96 of $95) {
          const $97 = $u($96);
          _ = $97[0];
          h = $97[1];
          $r.push($min2(distance(h, a), distance(h, b)));
        }
        return $r;
      })(self.enemies()), () => [99]));
      if ((near > 3)) {
        return false;
      }
      if ($in(k, CITY_BRIDGES)) {
        return (!$eq(x.hex, ((k !== "brianboru") ? a : b)) && !((($98) => {
          let y;
          for (const $99 of $98) {
            y = $99;
            if (!((y !== x))) continue;
            if ((($get(y.hex, 1) >= 4) && ($get(y.hex, 0) >= 6) && !$T(y.supports))) return true;
          }
          return false;
        })(e.alive("ra"))));
      }
      home = ((k === "rochestown") ? a : b);
      return (!((($100) => {
        let y;
        for (const $101 of $100) {
          y = $101;
          if (((y.kind === "car") && ($get(y.hex, 1) >= 7) && $gt($get(y.hex, 0), $get(home, 0)))) return true;
        }
        return false;
      })(e.alive("ra"))) && ((near <= 2) || $eq(x.hex, home)));
    },
    score: function (u, h) {
      const self = this;
      let s, e, friends, d, x, near, k;
      s = $super(Commander, "score").call(self, u, h);
      e = self.e;
      if ((self.side === "na")) {
        if ((($attr(u, "attack") > 0) && !$T(u.supports) && !$in(u.id, self.assign))) {
          for (const $102 of [ROCHESTOWN, DOUGLAS, CITY_HALL, PATRICK_ST]) {
            x = $102;
            if ((e.control.get(parse(x)) !== "na")) {
              s = $sub(s, $mul(PUSH, self.field([parse(x)], u.move_class).get(h, 30)));
              break;
            }
          }
        }
        if ((u.id === "dalton")) {
          near = $b.min($or((($103) => {
            const $r = [];
            let x;
            for (const $104 of $103) {
              x = $104;
              if (!((x.kind === "company"))) continue;
              $r.push(distance(h, x.hex));
            }
            return $r;
          })(e.alive("na")), () => [9]));
          s = $sub(s, $mul(4, near));
          if ($T(near)) {
            s = (s - 8);
          }
        } else if ((u.kind === "engineer")) {
          for (const $105 of blown(e)) {
            k = $105;
            d = $b.min((($106) => {
              const $r = [];
              let x;
              for (const $107 of $106) {
                x = $107;
                $r.push(self.field([parse(x)], "foot").get(h, 30));
              }
              return $r;
            })($slice($get(BRIDGES, k), 1)));
            s = (s + (14.0 / (1 + d)));
          }
        }
        return s;
      }
      if ((u.max_mp === 0)) {
        return s;
      }
      if ((u.id === "sandow")) {
        friends = $b.sum((($108) => {
          const $r = [];
          let x;
          for (const $109 of $108) {
            x = $109;
            if (!((x !== u))) continue;
            $r.push(x.defense);
          }
          return $r;
        })(e.at(h, "ra")));
        s = (s + ($mul($min2(6, friends), 2) - ($T(friends) ? 0 : 20)));
      }
      if (($in(u.id, self.assign) && !($T(evacuating(e))))) {
        d = self.field([$get(self.assign, u.id)], u.move_class).get(h, 30);
        return $sub(s, $mul(5, d));
      }
      if (($T(u.supports) && !($T(evacuating(e))))) {
        d = $b.min($or((($110) => {
          const $r = [];
          let x;
          for (const $111 of $110) {
            x = $111;
            $r.push(distance(h, x));
          }
          return $r;
        })(self.assign.values()), () => [0]));
        s = $sub(s, $mul(4, d));
        if (!((($112) => {
          let x;
          for (const $113 of $112) {
            x = $113;
            if ((x.kind === "column")) return true;
          }
          return false;
        })(e.at(h, "ra")))) {
          s = (s - 6);
        }
      }
      if (($T(self.leaving) && !$in(u.id, self.burners))) {
        d = self.field(WAYOUT, u.move_class).get(h, 30);
        return $sub($mul(s, 0.3), $mul(4, d));
      }
      if ($in(u.id, self.burners)) {
        d = self.field([$get(self.burners, u.id)], u.move_class).get(h, 30);
        return $sub($mul(s, 0.2), $mul(6, d));
      }
      return s;
    },
  });
  $M.Commander = Commander;
  AI_CLASS = Commander;
  $M.AI_CLASS = AI_CLASS;
  DRAW_MAP = (g, s) => {
    let e, v, x0c, y0c, x1c, y1c, k, x, y, dy, b, h, _, p, q, ax, ay, bx, by, mx, my, d, i, c, w;
    { const $114 = g.e, $115 = g.view;
      e = $114;
      v = $115;
    }
    {
      const $116 = v.clip();
      const $117 = $u($116);
      x0c = $117[0];
      y0c = $117[1];
      x1c = $117[2];
      y1c = $117[3];
    }
    s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
    k = Math.max(2, Math.floor(v.geo.dx / 6));
    {
      const $118 = v.to_screen(parse("2409"));
      const $119 = $u($118);
      x = $119[0];
      y = $119[1];
    }
    s.rect((x - k), (y - (2 * k)), (2 * k), (4 * k), "#20242a");
    s.rect(((x - k) + 1), (y - k), ((2 * k) - 2), (2 * k), "#d8d0bc");
    for (const $120 of [Math.floor(-k / 2), Math.floor(k / 2)]) {
      dy = $120;
      s.rect((x - 1), ($add(y, dy) - 1), Math.max(2, Math.floor(k / 2)), Math.max(2, Math.floor(k / 2)), "#b03024");
    }
    for (const $121 of blown(e)) {
      b = $121;
      {
        const $122 = $get(BRIDGES, b);
        const $123 = $u($122);
        _ = $123[0];
        p = $123[1];
        q = $123[2];
      }
      { const $124 = v.to_screen(parse(p)), $125 = v.to_screen(parse(q));
        const $126 = $u($124);
        ax = $126[0];
        ay = $126[1];
        const $127 = $u($125);
        bx = $127[0];
        by = $127[1];
      }
      { const $128 = Math.floor($add(ax, bx) / 2), $129 = Math.floor($add(ay, by) / 2);
        mx = $128;
        my = $129;
      }
      for (const $130 of [0, 1]) {
        d = $130;
        s.line(((mx - k) + d), (my - k), ((mx + k) + d), (my + k), "#e02010");
        s.line(((mx - k) + d), (my + k), ((mx + k) + d), (my - k), "#e02010");
      }
    }
    for (const $131 of burnt(e)) {
      h = $131;
      {
        const $132 = v.to_screen(parse(h));
        const $133 = $u($132);
        x = $133[0];
        y = $133[1];
      }
      y = (y + (2 * k));
      { let $134n = 0; for (const $134 of ["#e04010", "#f08020", "#ffd040"]) {
        i = $134n++;
        c = $134;
        w = Math.max(1, (k - Math.floor((i * k) / 3)));
        s.rect((x - w), (y - Math.floor(((3 - i) * k) / 2)), (2 * w), Math.max(1, Math.floor(((3 - i) * k) / 2)), c);
      } }
    }
    s.set_clip();
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  draw_icon = grognard.icon("cork")((p, n) => {
    let x, y, r, k, i, h, f;
    p.fill("#c4ccc8");
    for (const $135 of [[0.2, 0.2, 0.14], [0.34, 0.13, 0.16], [0.54, 0.1, 0.12]]) {
      const $136 = $u($135);
      x = $136[0];
      y = $136[1];
      r = $136[2];
      p.disc($mul(n, x), $mul(n, y), $mul(n, r), "#8c8c8c");
    }
    p.disc($mul(n, 0.2), $mul(n, 0.72), $mul(n, 0.34), "#6c8c54");
    { let $137n = 0; for (const $137 of [0.06, 0.16, 0.28, 0.38]) {
      k = $137n++;
      x = $137;
      h = (0.16 + ($modn(k, 2) * 0.06));
      p.rect($mul(n, x), $mul(n, (0.56 - h)), $mul(n, 0.09), $mul(n, h), "#8a7464");
    } }
    p.line($mul(n, 0.2), $mul(n, 0.18), $mul(n, 0.2), $mul(n, 0.36), "#5a463a", Math.max(1, Math.floor(n / 24)));
    p.rect(0, $mul(n, 0.6), n, $mul(n, 0.4), "#3c6890");
    for (let $138 = 0, $138e = 5; $138 < $138e; $138 += 1) {
      k = $138;
      p.rect($mul(n, (0.04 + (k * 0.2))), $mul(n, (0.84 + ($modn(k, 2) * 0.07))), $mul(n, 0.1), Math.max(1, Math.floor(n / 40)), "#6c98bc");
    }
    for (let $139 = 0, $139e = $b.int($mul(n, 0.16)); $139 < $139e; $139 += 1) {
      i = $139;
      f = (i / $mul(n, 0.16));
      p.rect($mul(n, (0.26 + (0.06 * f))), ($mul(n, 0.62) + i), $mul(n, (0.7 - (0.12 * f))), 1, "#1c2026");
    }
    p.rect($mul(n, 0.38), $mul(n, 0.53), $mul(n, 0.44), $mul(n, 0.09), "#e8e2d2");
    for (const $140 of [0.48, 0.64]) {
      x = $140;
      p.rect($mul(n, x), $mul(n, 0.36), $mul(n, 0.08), $mul(n, 0.17), "#b03024");
      p.rect($mul(n, x), $mul(n, 0.36), $mul(n, 0.08), $mul(n, 0.04), "#1c2026");
    }
    p.line($mul(n, 0.34), $mul(n, 0.3), $mul(n, 0.34), $mul(n, 0.62), "#3a2c20", Math.max(1, Math.floor(n / 48)));
    return null;
  });
  $M.draw_icon = draw_icon;
}
