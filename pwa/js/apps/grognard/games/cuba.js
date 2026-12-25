// Written by tools/port_grognard.py from the Python game cuba: change that instead.
import { $D, $K, $S, $T, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $mod, $mul, $n, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hid, parse, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, DAYS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, WEATHER, WEATHER_TYPES, AIR, MILITIA_PER_TURN, MILITIA_MAX, LEGEND, TERRAIN, _t, _k, ROAD_TYPES, MAP, ROWS, COLS, HAVANA, ROADS, LABELS, OBJECTIVES, STEP_VP, LUNA_VP, MARGIN, BEACHES, JOSE_MARTI, SAN_ANTONIO, BARACOA, SUPPLY, LUNA_SITES, SETUP, _raise_militia, ON_ELIMINATE, ON_TURN, CAN_SUPPORT, _score, _lunas, VICTORY, UNIT_TYPES, USMC, USA, USA2, NAVY, FAR, MILITIA, SOV, u, marines, battle_group, far, militia, UNITS, PANELS, CHROME, HELP, ICON, s_ship, _poly, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  $M.counters = counters;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  $M.hid = hid;
  $M.parse = parse;
  ID = "cuba";
  $M.ID = ID;
  TITLE = "Cuba";
  $M.TITLE = TITLE;
  SUBTITLE = "Havana, October 1962: an invasion that never was";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["October 1962. American U-2s have photographed Soviet ballistic missiles in western Cuba, and the navy has thrown a quarantine round the island. In the Pentagon the plans for an invasion, OPLAN 316, are taken out and brought up to date, and a quarter of a million men are moved to Florida and Georgia to carry them out.", "In this game the bargaining between Kennedy and Khrushchev fails. At dawn on 30 October the 2nd Marine Division lands on the beaches at Tarará and Guanabo, east of Havana, and the 82nd and 101st Airborne Divisions drop on the airfields south and west of the city. The 1st Armored Division will follow over the beaches.", "Waiting for them are the Cuban army and its militia, a hundred thousand men and more in the province of Havana alone, and the Soviet motorized rifle regiments that the Americans think are advisers. Each regiment has a battery of Luna rockets, and the warheads for them are in a bunker at Bejucal. Washington does not know they are there."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "us", "name", "Americans", "adj", "American", "colour", "#a0b4c4", "ink", "#0a1018", "flag", "star", "posture", "attack", "about", "Take Havana and its airfields, find and destroy the Soviet Luna rockets, and seize the warheads at Bejucal, without losing so many men that the country turns against the war."]), $d(["id", "cu", "name", "Cubans and Soviets", "adj", "Cuban", "colour", "#7c8a5a", "ink", "#0c1006", "flag", "star", "posture", "defend", "about", "Hold Havana, make the Americans pay for every town, and keep the Lunas hidden: every American step lost counts twice."])];
  $M.SIDES = SIDES;
  ORDER = ["us", "cu"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  DAYS = ["30 Oct", "31 Oct", "1 Nov", "2 Nov", "3 Nov", "4 Nov"];
  $M.DAYS = DAYS;
  TURN_NAME = (t) => {
    return [$fmt1("%s 1962", $get(DAYS, Math.floor((t - 1) / 2))), ($T($mod(t, 2)) ? "Day" : "Night")];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  WEATHER = $d([1, "clear", 2, "night", 3, "clear", 4, "night", 5, "squall", 6, "night", 7, "clear", 8, "night", 9, "clear", 10, "night", 11, "overcast", 12, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["clear", $d(["name", "Clear: American air", "icon", "sun", "air", true]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1]), "squall", $d(["name", "Squalls", "icon", "rain", "air", false, "move", 1.5])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  AIR = ["us"];
  $M.AIR = AIR;
  MILITIA_PER_TURN = 3;
  $M.MILITIA_PER_TURN = MILITIA_PER_TURN;
  MILITIA_MAX = 20;
  $M.MILITIA_MAX = MILITIA_MAX;
  LEGEND = $d(["A", "airfield"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#a8c070", "ink", "#88a454", "edge", "#688440"]), "fields", $d(["name", "Sugar cane", "colour", "#b8c870", "ink", "#94a84c", "edge", "#748838", "los", false]), "woods", $d(["name", "Palms and scrub", "colour", "#5a8a40", "ink", "#3a6428", "edge", "#244a16"]), "hills", $d(["colour", "#bca870", "ink", "#8c7848", "edge", "#6c5830"]), "marsh", $d(["name", "Swamp", "colour", "#86a888", "ink", "#4a7a8e"]), "airfield", $d(["name", "Airfield", "colour", "#b0c088", "ink", "#7a7a6a", "pattern", "grass", "edge", "#6a8a4a", "z", 2, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "town", $d(["colour", "#d0c4a8", "ink", "#a0583c"]), "city", $d(["name", "Havana", "colour", "#c4b8a4", "ink", "#7a5448", "stack", 4])]);
  $M.TERRAIN = TERRAIN;
  for (const $1 of TERRAIN.values()) {
    _t = $1;
    $set(_t.setdefault("move", $d([])), "ship", null);
  }
  for (const $2 of ["clear", "fields", "woods", "hills", "marsh", "town", "city"]) {
    _k = $2;
    $set($get(TERRAIN, _k), "move", $d(["ship", null]));
  }
  $set(TERRAIN, "water", $d(["name", "The sea", "colour", "#3a78a8", "ink", "#68a2cc", "impassable", false, "stack", 0, "move", $d(["foot", null, "track", null, "wheel", null, "ship", 1])]));
  ROAD_TYPES = $d(["road", $d(["name", "Highway", "cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5, "ship", null])]), "trail", $d(["name", "Country road", "cost", $d(["foot", 1, "track", 1, "wheel", 1, "ship", null])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  MAP = ["~~~~~~~~~~~~~~~~~~~~~~~~~~", "~~~~~~~~~~~~C~:.t::t.:.:t:", "~~~~~~~~~~.CC:.:::::.:.::.", "~~~~~~~~.:t::....h::..h:::", "~~~~.:A..:...::t.:h:hhffh:", ".~.::::::.:A.:::::.:hfhh:.", "hth:.:.t::::t.f:.:::.hth.:", "hh:t..f:...t.::...tf......", "hf:h...:A:f.:.:f:...:....:", "f:f:.f::t::::::.:f:.:::.f.", ":t::.:.f.f:..f...:...t...:", "::..f:::.:.:f:.:f:::....:.", ".m:m:m.m:::....:.::..:.:::", "mmmmmmmmmmm..:t:mm.mm.mm:.", "~~~~~~~~~~~~~~~~~~~~~~~~~~"];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  COLS = $b.len($get(MAP, 0));
  $M.COLS = COLS;
  HAVANA = "1303";
  $M.HAVANA = HAVANA;
  ROADS = [["road", [HAVANA, "1104", "0807", "0408", "0211"]], ["road", [HAVANA, "1605", "1908", "2211"]], ["road", [HAVANA, "1206", "1307", "1208", "1514"]], ["road", [HAVANA, "1702", "2002", "2502"]], ["road", ["1104", "0705", "0207"]], ["road", ["0207", "0408"]], ["road", ["0910", "1307"]], ["trail", ["0807", "0909", "0910", "0211"]], ["trail", ["2002", "2307"]], ["trail", ["1605", "2307"]], ["trail", ["2211", "1514"]], ["trail", ["1908", "1208"]]];
  $M.ROADS = ROADS;
  LABELS = $d([HAVANA, "Havana", "1104", "Marianao", "0207", "Mariel", "0807", "Bauta", "0408", "Guanajay", "0211", "Artemisa", "0910", "San Antonio de los Baños", "0909", "San Antonio airfield", "0705", "Baracoa airfield", "1206", "José Martí airport", "1307", "Santiago de las Vegas", "1208", "Bejucal", "1605", "Cotorro", "1702", "Tarará", "2002", "Guanabo", "2502", "Santa Cruz del Norte", "2307", "Jaruco", "1908", "San José de las Lajas", "2211", "Güines", "1514", "Batabanó", "1401", "Havana Bay", "1001", "Straits of Florida", "2205", "Escaleras de Jaruco", "0715", "Gulf of Batabanó"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d([HAVANA, $dict($d(["name", "Havana", "vp", 8, "owner", "cu"]), $d(["for", "us"])), "1208", $dict($d(["name", "Bejucal: the warheads", "vp", 5, "owner", "cu"]), $d(["for", "us"])), "1206", $dict($d(["name", "José Martí airport", "vp", 3, "owner", "cu"]), $d(["for", "us"])), "0909", $dict($d(["name", "San Antonio airfield", "vp", 3, "owner", "cu"]), $d(["for", "us"])), "0207", $dict($d(["name", "Mariel", "vp", 3, "owner", "cu"]), $d(["for", "us"])), "0705", $dict($d(["name", "Baracoa airfield", "vp", 2, "owner", "cu"]), $d(["for", "us"])), "1104", $dict($d(["name", "Marianao", "vp", 2, "owner", "cu"]), $d(["for", "us"])), "1307", $dict($d(["name", "Santiago de las Vegas", "vp", 2, "owner", "cu"]), $d(["for", "us"])), "1605", $dict($d(["name", "Cotorro", "vp", 2, "owner", "cu"]), $d(["for", "us"])), "0211", $dict($d(["name", "Artemisa", "vp", 1, "owner", "cu"]), $d(["for", "us"])), "1908", $dict($d(["name", "San José de las Lajas", "vp", 1, "owner", "cu"]), $d(["for", "us"])), "0807", $dict($d(["name", "Bauta", "vp", 1, "owner", "cu"]), $d(["for", "us"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = $d(["us", 1, "cu", 2]);
  $M.STEP_VP = STEP_VP;
  LUNA_VP = 6;
  $M.LUNA_VP = LUNA_VP;
  MARGIN = 11;
  $M.MARGIN = MARGIN;
  BEACHES = ["1702", "1802", "1902", "2002", "1602"];
  $M.BEACHES = BEACHES;
  JOSE_MARTI = "1206";
  $M.JOSE_MARTI = JOSE_MARTI;
  SAN_ANTONIO = "0909";
  $M.SAN_ANTONIO = SAN_ANTONIO;
  BARACOA = "0705";
  $M.BARACOA = BARACOA;
  SUPPLY = $d(["us", $dict($d(["from", $add(BEACHES, [JOSE_MARTI, SAN_ANTONIO, BARACOA]), "range", 9])), "cu", $dict($d(["from", $add(["W", "E"], (() => {
    const $r = [];
    let c;
    for (let $4 = 1, $4e = (COLS + 1); $4 < $4e; $4 += 1) {
      c = $4;
      $r.push($fmt1("%02d14", c));
    }
    return $r;
  })()), "range", 16]))]);
  $M.SUPPLY = SUPPLY;
  LUNA_SITES = $d(["luna1", ["1507", "1609", "1411", "1109", "1312", "1408"], "luna2", ["0110", "0209", "0610", "0512", "0811", "0310"]]);
  $M.LUNA_SITES = LUNA_SITES;
  SETUP = (e) => {
    let uid, sites, u;
    for (const $5 of $b.sorted(LUNA_SITES.items(), null, null)) {
      const $6 = $u($5);
      uid = $6[0];
      sites = $6[1];
      u = $get(e.units, uid);
      u.hex = parse(e.rng.choice(sites));
      u.status = "map";
    }
    return null;
  };
  $M.SETUP = SETUP;
  _raise_militia = (e) => {
    let raised, near_us, x, towns, n, h;
    raised = e.flags.get("militia", 0);
    if ((raised >= MILITIA_MAX)) {
      return null;
    }
    near_us = new $S();
    for (const $7 of e.alive("us")) {
      x = $7;
      near_us.add(x.hex);
      near_us.update(grognard.hexgrid.neighbours(x.hex));
    }
    towns = $b.sorted((($8) => {
      const $r = [];
      let h, o;
      for (const $9 of $8) {
        const $10 = $u($9);
        h = $10[0];
        o = $10[1];
        if (!(((e.control.get(h) === "cu") && !$in(h, near_us) && $in(e.board.terrain_name(h), ["town", "city"])))) continue;
        $r.push(h);
      }
      return $r;
    })(e.board.objectives.items()), null, null);
    e.rng.shuffle(towns);
    n = 0;
    for (const $11 of towns) {
      h = $11;
      if (((raised >= MILITIA_MAX) || (n >= MILITIA_PER_TURN))) {
        break;
      }
      if (!($T($K(e.room, e, [h], {side: "cu"})))) {
        continue;
      }
      raised = (raised + 1);
      n = (n + 1);
      e.spawn($d(["id", $fmt1("mil%d", raised), "side", "cu", "type", "militia", "a", 1, "d", 2, "m", 2, "steps", 1, "size", "II", "name", "MIL", "colour", MILITIA, "formation", "Milicias Nacionales Revolucionarias", "long", $fmt1("A militia battalion raised in %s", e.place(h)), "hex", hid(h)]));
      e.say($fmt1("A militia battalion turns out in %s.", e.place(h)));
    }
    $set(e.flags, "militia", raised);
    return null;
  };
  $M._raise_militia = _raise_militia;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.kind === "militia")) {
      { const $13 = e.bonus, $14 = "us"; $set($13, $14, $sub($get($13, $14), $mul($get(STEP_VP, "cu"), u.max_steps))); }
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  ON_TURN = (e, side) => {
    if ((side === "us")) {
      if ((e.turn === 1)) {
        e.say("H-hour. The 2nd Marine Division comes ashore at Tarará and Guanabo under the guns of the fleet, and the paratroopers of the 82nd and 101st jump over the airfields.");
      }
      if ((e.turn === 4)) {
        e.say("The 1st Armored Division is coming ashore over the beaches.");
      }
    } else {
      _raise_militia(e);
      if ((e.turn === 1)) {
        e.say("Fidel orders the whole country to arms. In the woods south of Havana, a Soviet colonel reads his orders about the Lunas again.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  CAN_SUPPORT = (e, u) => {
    return (u.kind !== "luna");
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  _score = (e) => {
    return $fmt("Americans %d VP, Cubans and Soviets %d.", [e.vp("us"), e.vp("cu")]);
  };
  $M._score = _score;
  _lunas = (e) => {
    return (($15) => {
      const $r = [];
      let u;
      for (const $16 of $15) {
        u = $16;
        if (!((u.kind === "luna"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("cu"));
  };
  $M._lunas = _lunas;
  VICTORY = (e) => {
    let m, left, warheads, coda;
    m = $sub(e.vp("us"), e.vp("cu"));
    left = $b.len(_lunas(e));
    warheads = (e.control.get(parse("1208")) === "us");
    coda = "";
    if ((left && !$T(warheads))) {
      coda = $fmt1(" Somewhere in the cane, %s still waiting for orders, and the warheads are still at Bejucal.", ((left === 1) ? "a Luna battery is" : "two Luna batteries are"));
    } else if (left) {
      coda = $fmt1(" The warheads are taken, but %s still out there.", ((left === 1) ? "a Luna battery is" : "two Luna batteries are"));
    }
    if ((m >= (MARGIN + 10))) {
      return ["us", $fmt("American victory. %s Havana has fallen and the Cuban army is broken.%s", [_score(e), coda])];
    }
    if ((m >= MARGIN)) {
      return ["us", $fmt("American marginal victory. %s The Americans hold the airfields and the edge of Havana, at a price the country did not expect.%s", [_score(e), coda])];
    }
    if ((m > (MARGIN - 10))) {
      return ["cu", $fmt("Cuban marginal victory. %s The invasion is stuck short of Havana, the casualty lists are long, and the United Nations demands a ceasefire.%s", [_score(e), coda])];
    }
    return ["cu", $fmt("Cuban victory. %s The Marines are pinned on the beaches and the paratroopers cut off. Patria o muerte.%s", [_score(e), coda])];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["ship", $d(["name", "Warship", "symbol", "ship", "move", "ship", "zoc", false, "support", true, "stack", 0, "fate", "is sunk"]), "militia", $d(["name", "Militia", "symbol", "infantry", "move", "foot", "fate", "is overrun"]), "smrr", $d(["name", "Soviet motorized rifles", "symbol", "mech", "move", "track", "armor", true]), "luna", $d(["name", "Luna rocket battery", "symbol", "rocket", "move", "wheel", "zoc", false, "fate", "is overrun, and its rockets taken"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  USMC = "#b4a888";
  $M.USMC = USMC;
  USA = "#a0b4c4";
  $M.USA = USA;
  USA2 = "#94a8b8";
  $M.USA2 = USA2;
  NAVY = "#8a8a9a";
  $M.NAVY = NAVY;
  FAR = "#7c8a5a";
  $M.FAR = FAR;
  MILITIA = "#94a070";
  $M.MILITIA = MILITIA;
  SOV = "#c47664";
  $M.SOV = SOV;
  u = $f((uid, side, kind, a, d, m, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  marines = $f((uid, number, arrive, at, formation = "2nd Marine Division", colour = USMC) => {
    return $K(u, null, [uid, "us", "infantry", 5, 6, 3, null, formation, colour, $fmt("%s Marines, %s", [number, formation])], {name: $fmt1("%s MAR", $n.rstrip(number, "thdsrn")), steps: 3, arrive: arrive, at: at});
  }, ["uid", "number", "arrive", "at", "formation", "colour"]);
  $M.marines = marines;
  battle_group = (uid, name, division, arrive, at, colour = USA) => {
    return $K(u, null, [uid, "us", "para", 4, 4, 3, null, division, colour, $fmt1("An airborne battle group of the %s", division)], {name: name, arrive: arrive, at: at});
  };
  $M.battle_group = battle_group;
  far = $f((uid, hx, where, a = 4, d = 6, kw = new $D()) => {
    return $K(u, null, [uid, "cu", "infantry", a, d, 3, hx, "Western Army", FAR, $fmt1("A FAR infantry division, %s", where)], {size: "XX", name: "FAR", steps: 3}, kw);
  }, ["uid", "hx", "where", "a", "d"], true);
  $M.far = far;
  militia = (uid, hx, where) => {
    return $K(u, null, [uid, "cu", "militia", 1, 2, 2, hx, "Milicias Nacionales Revolucionarias", MILITIA, $fmt1("A militia battalion, %s", where)], {size: "II", name: "MIL", steps: 1});
  };
  $M.militia = militia;
  UNITS = [marines("2mar", "2nd", 1, BEACHES), marines("6mar", "6th", 1, $add($slice(BEACHES, 1), $slice(BEACHES, null, 1))), marines("8mar", "8th", 1, $add($slice(BEACHES, 2), $slice(BEACHES, null, 2))), $K(u, null, ["2tank", "us", "armor", 6, 3, 5, null, "2nd Marine Division", USMC, "2nd Tank Battalion: M48s"], {size: "II", name: "2 TK", arrive: 1, at: $add($slice(BEACHES, 3), $slice(BEACHES, null, 3))}), $K(u, null, ["10mar", "us", "artillery", 5, 2, 3, null, "2nd Marine Division", USMC, "10th Marines: the division's artillery"], {name: "10 MAR", range: 2, arrive: 2, at: BEACHES}), marines("5meb", "1st", 3, BEACHES, "5th Marine Expeditionary Brigade", "#c0b494"), battle_group("82a", "1/82", "82nd Airborne Division", 1, [JOSE_MARTI]), battle_group("82b", "2/82", "82nd Airborne Division", 1, [JOSE_MARTI]), battle_group("82c", "3/82", "82nd Airborne Division", 1, [SAN_ANTONIO]), battle_group("101a", "1/101", "101st Airborne Division", 1, [BARACOA], USA2), battle_group("101b", "2/101", "101st Airborne Division", 1, [BARACOA], USA2), battle_group("82d", "4/82", "82nd Airborne Division", 2, [JOSE_MARTI, SAN_ANTONIO]), $K(u, null, ["1adA", "us", "armor", 7, 5, 6, null, "1st Armored Division", USA, "Combat Command A, 1st Armored Division"], {size: "X", name: "CCA", steps: 3, arrive: 4, at: BEACHES}), $K(u, null, ["1adB", "us", "armor", 7, 5, 6, null, "1st Armored Division", USA, "Combat Command B, 1st Armored Division"], {size: "X", name: "CCB", steps: 3, arrive: 5, at: BEACHES}), $K(u, null, ["1adart", "us", "sp_art", 6, 2, 4, null, "1st Armored Division", USA, "1st Armored Division Artillery"], {name: "1 AD", range: 3, arrive: 5, at: BEACHES}), $K(u, null, ["nn", "us", "ship", 6, 6, 3, null, "US Navy", NAVY, "USS Newport News, heavy cruiser"], {size: "", name: "CA-148", range: 3, hex: "1301"}), $K(u, null, ["dd", "us", "ship", 3, 5, 4, null, "US Navy", NAVY, "A destroyer squadron"], {size: "", name: "DESRON", range: 2, hex: "1801"}), far("far1", HAVANA, "Havana"), far("far2", "1203", "Havana"), far("far3", "1104", "Marianao"), far("far4", "1605", "Cotorro"), $K(far, null, ["far5", "2003", "behind the beaches"], {a: 2, d: 4}), far("far6", "0408", "Guanajay"), $K(far, null, ["far7", "1306", "south of Havana"], {posture: "attack"}), $K(far, null, ["far8", "2105", "in the Escaleras de Jaruco"], {posture: "attack"}), militia("m1", "1302", "Havana harbour"), militia("m2", "1703", "Tarará"), militia("m3", "1903", "Guanabo"), militia("m4", "0207", "Mariel"), militia("m5", "0807", "Bauta"), militia("m6", "0910", "San Antonio de los Baños"), $K(u, null, ["t34a", "cu", "armor", 4, 3, 5, null, "Western Army", FAR, "A Cuban tank battalion: T-34s and IS-2s"], {size: "II", name: "T-34", hex: "1405", posture: "attack"}), $K(u, null, ["t34b", "cu", "armor", 4, 3, 5, null, "Western Army", FAR, "A Cuban tank battalion: T-34s and IS-2s"], {size: "II", name: "T-34", hex: "0906", posture: "attack"}), $K(u, null, ["cart", "cu", "artillery", 5, 2, 3, null, "Western Army", FAR, "Cuban artillery: Soviet 122 mm guns"], {name: "FAR", range: 2, hex: "1304"}), $K(u, null, ["smr1", "cu", "smrr", 6, 6, 5, "1407", "Group of Soviet Forces", SOV, "A Soviet motorized rifle regiment, Santiago de las Vegas"], {name: "SOV", steps: 3, posture: "attack"}), $K(u, null, ["smr2", "cu", "smrr", 6, 6, 5, "0310", "Group of Soviet Forces", SOV, "A Soviet motorized rifle regiment, Artemisa"], {name: "SOV", steps: 3, posture: "attack"}), $K(u, null, ["sguard", "cu", "infantry", 3, 5, 0, "1208", "Group of Soviet Forces", SOV, "The guard on the warhead bunker at Bejucal"], {size: "II", name: "BEJUCAL"}), $K(u, null, ["luna1", "cu", "luna", 0, 1, 0, null, "Group of Soviet Forces", SOV, "A Luna battery: two launchers, and nuclear warheads at Bejucal"], {size: "I", name: "LUNA", steps: 1, vp: LUNA_VP}), $K(u, null, ["luna2", "cu", "luna", 0, 1, 0, null, "Group of Soviet Forces", SOV, "A Luna battery: two launchers, and nuclear warheads at Bejucal"], {size: "I", name: "LUNA", steps: 1, vp: LUNA_VP})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#101618", "panel", "#1c2a2c", "light", "#5e7478", "dark", "#040808", "accent", "#f0c868", "button", "#324446", "button_hi", "#76908e", "button_lo", "#101618", "red", "#c02a22"]);
  $M.CHROME = CHROME;
  HELP = ["THE INVASION. The Americans move first. On the first morning the 2nd, 6th and 8th Marines and a tank battalion land on the beaches between Tarará and Guanabo, three airborne battle groups of the 82nd drop on José Martí airport and San Antonio airfield, and two of the 101st on Baracoa. More paratroopers and the Marines' artillery come on turn 2, a regiment of the 5th Marine Expeditionary Brigade on turn 3, and the 1st Armored Division over the beaches on turns 4 and 5. The heavy cruiser Newport News and a destroyer squadron fire on the coast like guns.", $fmt("THE DEFENCE. Six Cuban divisions, two tank battalions, artillery and militia hold Havana and the towns; two Soviet motorized rifle regiments, with tanks, are south of Havana and near Artemisa, and a Soviet guard holds the warhead bunker at Bejucal. Each Cuban turn up to %d militia battalions turn out in towns the Cubans still hold with no American next to them, until %d have.", [MILITIA_PER_TURN, MILITIA_MAX]), $fmt1("THE LUNAS. Two batteries of Luna rockets are hidden in the woods and cane near the Soviet regiments, somewhere different each game. They can't move and can't fight; the game stops short of their being used. Each destroyed is worth %d VP to the Americans. Fog of war hides them until an American unit is close, and the cane, like woods and towns, lets units see only next door.", LUNA_VP), $fmt1("WINNING. The Americans score the places they hold at the end (Havana 8, Bejucal 5, José Martí, San Antonio and Mariel 3, Baracoa, Marianao, Santiago de las Vegas and Cotorro 2, the rest 1), every Cuban and Soviet step destroyed, and the Lunas. The Cubans score every American step destroyed twice. The Americans must finish %d VP or more ahead to win. On clear days American air power gives every American attack a column.", MARGIN)];
  $M.HELP = HELP;
  ICON = "cuba";
  $M.ICON = ICON;
  s_ship = grognard.symbol("ship")((p, x, y, w, h, c) => {
    let base;
    base = ($add(y, h) - 3);
    p.rect((x + 1), base, (w - 2), 2, c);
    p.rect((x + Math.floor(w / 3)), (base - Math.floor(h / 4)), Math.floor(w / 3), Math.floor(h / 4), c);
    p.rect(Math.trunc((x + ((w - 1) * 0.58))), (base - Math.floor(h / 3)), 2, Math.floor(h / 3), c);
    return null;
  });
  $M.s_ship = s_ship;
  $set(counters.PICTURES, "ship", ["...........", ".....#.....", "....##.#...", "...######..", ".#########.", "###########", ".#########.", "..........."]);
  _poly = (p, n, pts, c) => {
    let y0, y1, y, yc, xs, ax, ay, bx, by, a, b, x0, x1;
    pts = (($17) => {
      const $r = [];
      let x, y;
      for (const $18 of $17) {
        const $19 = $u($18);
        x = $19[0];
        y = $19[1];
        $r.push([$mul(x, n), $mul(y, n)]);
      }
      return $r;
    })(pts);
    y0 = $b.int($b.min((($20) => {
      const $r = [];
      let _, y;
      for (const $21 of $20) {
        const $22 = $u($21);
        _ = $22[0];
        y = $22[1];
        $r.push(y);
      }
      return $r;
    })(pts)));
    y1 = ($b.int($b.max((($23) => {
      const $r = [];
      let _, y;
      for (const $24 of $23) {
        const $25 = $u($24);
        _ = $25[0];
        y = $25[1];
        $r.push(y);
      }
      return $r;
    })(pts))) + 1);
    for (let $26 = y0, $26e = y1; $26 < $26e; $26 += 1) {
      y = $26;
      yc = (y + 0.5);
      xs = [];
      for (const $27 of $b.zip(pts, $add($slice(pts, 1), $slice(pts, null, 1)))) {
        const $28 = $u($27);
        const $29 = $u($28[0]);
        ax = $29[0];
        ay = $29[1];
        const $30 = $u($28[1]);
        bx = $30[0];
        by = $30[1];
        if (!$eq((ay <= yc), (by <= yc))) {
          $n.append(xs, (ax + ($mul((yc - ay), $sub(bx, ax)) / $sub(by, ay))));
        }
      }
      $n.sort(xs, null, null);
      for (const $31 of $b.zip($slice(xs, null, null, 2), $slice(xs, 1, null, 2))) {
        const $32 = $u($31);
        a = $32[0];
        b = $32[1];
        { const $33 = Math.trunc((a + 0.5)), $34 = Math.trunc((b + 0.5));
          x0 = $33;
          x1 = $34;
        }
        if ((x1 > x0)) {
          p.rect(x0, y, (x1 - x0), 1, c);
        }
      }
    }
    return null;
  };
  $M._poly = _poly;
  draw_icon = grognard.icon("cuba")((p, n) => {
    let k, dx, dy, x;
    p.fill("#9cc4dc");
    p.rect(0, $mul(n, 0.5), n, $mul(n, 0.12), "#3a78a8");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#a8b868");
    for (let $35 = 0, $35e = 7; $35 < $35e; $35 += 1) {
      k = $35;
      p.rect($mul(n, (0.04 + (k * 0.14))), $mul(n, 0.66), Math.max(1, Math.floor(n / 40)), $mul(n, 0.3), "#8a9c4c");
    }
    p.rect($mul(n, 0.8), $mul(n, 0.22), Math.max(2, Math.floor(n / 24)), $mul(n, 0.5), "#d8d0bc");
    for (const $36 of [[-0.14, 0.04], [0.14, 0.04], [-0.1, -0.06], [0.1, -0.06], [0, -0.08]]) {
      const $37 = $u($36);
      dx = $37[0];
      dy = $37[1];
      p.line($mul(n, 0.81), $mul(n, 0.22), $mul(n, (0.81 + dx)), $mul(n, ((0.22 + dy) + 0.06)), "#3a6a28", Math.max(2, Math.floor(n / 20)));
    }
    p.rect($mul(n, 0.1), $mul(n, 0.72), $mul(n, 0.56), $mul(n, 0.1), "#4a5a3a");
    for (const $38 of [0.18, 0.32, 0.46, 0.58]) {
      x = $38;
      p.disc($mul(n, x), $mul(n, 0.84), $mul(n, 0.045), "#1a1e16");
    }
    _poly(p, n, [[0.2, 0.7], [0.56, 0.2], [0.62, 0.24], [0.27, 0.73]], "#c8ccc4");
    _poly(p, n, [[0.56, 0.2], [0.64, 0.12], [0.62, 0.24]], "#b02a20");
    p.rect($mul(n, 0.5), $mul(n, 0.66), $mul(n, 0.12), $mul(n, 0.08), "#3a4a2c");
    return null;
  });
  $M.draw_icon = draw_icon;
}
