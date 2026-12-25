// Written by tools/port_grognard.py from the Python game sealion: change that instead.
import { $D, $K, $T, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $iadd, $in, $lt, $min2, $mod, $modn, $mul, $n, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, hid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, WEATHER, WEATHER_TYPES, AIR, NAVY_TURN, night, gale, LEGEND, TERRAIN, _t, _k, ROAD_TYPES, MAP, ROWS, COLS, _land, MARSH, _in_marsh, _canal, HEXSIDES, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, MARGIN, BEACH_B, BEACH_C, BEACH_D, PORTS, SUPPLY, ON_END_TURN, ON_TURN, COMBAT_SHIFTS, _score, VICTORY, UNIT_TYPES, DE, DE2, DE3, FJ, BR, BR2, HG, NZ, CAN, RN, u, regiment, brigade, home_guard, UNITS, PANELS, CHROME, HELP, ICON, s_ship, _poly, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  hid = $req("hexgrid").hid;
  $M.hid = hid;
  ID = "sealion";
  $M.ID = ID;
  TITLE = "Sea Lion";
  $M.TITLE = TITLE;
  SUBTITLE = "Kent and Sussex, September 1940: an invasion that never was";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["September 1940. France has fallen, and the British army has come home from Dunkirk without its guns. Hitler has ordered an invasion of England, Operation Sea Lion, for as soon as the Luftwaffe has driven the RAF from the sky over the Channel. Two thousand river barges, tugs and motor boats wait in the ports from Rotterdam to Le Havre.", "In this game the Luftwaffe is judged to have done enough, and on the morning of 22 September the first wave lands: two divisions between Hythe and Dymchurch, two more on the shingle from Dungeness to Rye, two on the beaches by Hastings and Bexhill, and the paratroops of the 7th Flieger Division on the Downs behind Folkestone.", "Holding the coast are two thin divisions and the Home Guard. Behind them, round London, is General Brooke's reserve. And in Portsmouth, Sheerness and Harwich are the destroyers of the Royal Navy, waiting for the barges that must bring the second wave across."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "de", "name", "Germans", "adj", "German", "colour", "#9aa0a4", "ink", "#0c0e10", "flag", "cross", "posture", "attack", "about", "Get off the beaches, take the ports at Folkestone and Dover, and push inland to Ashford and Canterbury before the British reserve and the Royal Navy can drive you back into the sea."]), $d(["id", "br", "name", "British", "adj", "British", "colour", "#c4a870", "ink", "#140e06", "flag", "cross", "posture", "defend", "about", "Hold the Royal Military Canal and the ports, sink the barges of the later waves, and throw the invaders back into the sea with Brooke's reserve."])];
  $M.SIDES = SIDES;
  ORDER = ["de", "br"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    return [$fmt1("%d Sep 1940", (22 + Math.floor((t - 1) / 2))), ($T($mod(t, 2)) ? "Day" : "Night")];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  WEATHER = $d([1, "clear", 2, "night", 3, "clear", 4, "night", 5, "overcast", 6, "night", 7, "gale", 8, "galenight", 9, "clear", 10, "night", 11, "overcast", 12, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["clear", $d(["name", "Clear: the Luftwaffe", "icon", "sun", "air", true]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1]), "gale", $d(["name", "Gale", "icon", "rain", "air", false, "move", 1.5]), "galenight", $d(["name", "Gale, night", "icon", "rain", "air", false, "move", 1.5, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  AIR = ["de"];
  $M.AIR = AIR;
  NAVY_TURN = 2;
  $M.NAVY_TURN = NAVY_TURN;
  night = (e, turn = null) => {
    return $in($get(e.weather(turn), "id"), ["night", "galenight"]);
  };
  $M.night = night;
  gale = (e, turn = null) => {
    return $in($get(e.weather(turn), "id"), ["gale", "galenight"]);
  };
  $M.gale = gale;
  LEGEND = $d(["s", "shingle", "A", "airfield"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#9cba6c", "ink", "#80a052", "edge", "#628040"]), "fields", $d(["name", "Orchards and hop gardens", "colour", "#aebc6c", "ink", "#8c9c4c", "edge", "#6c7c38"]), "woods", $d(["name", "The Weald", "colour", "#4e7234", "ink", "#2e4e1e", "edge", "#1e3612"]), "hills", $d(["name", "The Downs", "colour", "#c4c08c", "ink", "#94905c", "edge", "#74703e"]), "marsh", $d(["name", "Romney Marsh", "colour", "#8cae84", "ink", "#4a7a8e", "move", $d(["foot", 2, "track", 3, "wheel", 3]), "shift", 0]), "shingle", $d(["name", "Dungeness shingle", "colour", "#cec6aa", "ink", "#a49c84", "pattern", "rough", "edge", "#8a8268", "z", 2, "shift", 0, "open", true, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "airfield", $d(["name", "Airfield", "colour", "#a8c47c", "ink", "#7a7a6a", "pattern", "grass", "edge", "#6a8a4a", "z", 2, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "town", $d(["colour", "#c0b49c", "ink", "#8a4a38"]), "city", $d(["name", "Dover", "colour", "#b4ac9c", "ink", "#6a5048", "stack", 4])]);
  $M.TERRAIN = TERRAIN;
  for (const $1 of TERRAIN.values()) {
    _t = $1;
    $set(_t.setdefault("move", $d([])), "ship", null);
  }
  for (const $2 of ["clear", "fields", "woods", "hills", "town", "city"]) {
    _k = $2;
    $set($get(TERRAIN, _k), "move", $d(["ship", null]));
  }
  $set(TERRAIN, "water", $d(["name", "The Channel", "colour", "#3e6e9c", "ink", "#6a98c4", "impassable", false, "stack", 0, "move", $d(["foot", null, "track", null, "wheel", null, "ship", 1])]));
  ROAD_TYPES = $d(["road", $d(["cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5, "ship", null])]), "trail", $d(["cost", $d(["foot", 1, "track", 1, "wheel", 1, "ship", null])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  MAP = [":.::..::.:.:.:::....::.:..", "..t.::..::f.:.:::t.:::..::", ":.:hhhh:.::.f.::.::f:..:::", ".::.:.:hhhh:hhf::.:::f.::t", "f:f:.:f:...h::hhh.f:h...:.", ":f.:f.::.:.:::::hhh:hhhh:~", ".:.f.f.:f::t.::.:.hh:..C~~", "f:..:f::.f:::..:.::A:.~~~~", ".f::..tf:.:::..A.t.t~~~~~~", ".:f.f::..h....mmm~~~~~~~~~", "f:..:.f.h.mmmmtm~~~~~~~~~~", "::hf:::.:mmmmtmm~~~~~~~~~~", ":f.h:..:mmmmmmm~~~~~~~~~~~", "hhhf.::tmmmmtms~~~~~~~~~~~", "hthhh:.~~~~~sss~~~~~~~~~~~", "hfhfhh~~~~~~~~~~~~~~~~~~~~", "t::t~~~~~~~~~~~~~~~~~~~~~~", "~~~~~~~~~~~~~~~~~~~~~~~~~~"];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  COLS = $b.len($get(MAP, 0));
  $M.COLS = COLS;
  _land = (h) => {
    let c, r;
    {
      const $3 = h;
      const $4 = $u($3);
      c = $4[0];
      r = $4[1];
    }
    return (((0 <= c) && (c < COLS)) && ((0 <= r) && (r < ROWS)) && ($get($get(MAP, r), c) !== "~"));
  };
  $M._land = _land;
  MARSH = $d([8, 12, 9, 11, 10, 10, 11, 10, 12, 10, 13, 10, 14, 9, 15, 9, 16, 9]);
  $M.MARSH = MARSH;
  _in_marsh = (h) => {
    return ($in($get(h, 0), MARSH) && ($ge($get(h, 1), $get(MARSH, $get(h, 0))) && _land(h)));
  };
  $M._in_marsh = _in_marsh;
  _canal = () => {
    let out, c, r, n;
    out = [];
    for (let $5 = 0, $5e = COLS; $5 < $5e; $5 += 1) {
      c = $5;
      for (let $6 = 0, $6e = ROWS; $6 < $6e; $6 += 1) {
        r = $6;
        if (!($T(_in_marsh([c, r])))) {
          continue;
        }
        for (const $7 of hexgrid.neighbours([c, r])) {
          n = $7;
          if (($T(_land(n)) && !($T(_in_marsh(n))))) {
            $n.append(out, [hid([c, r]), hid(n)]);
          }
        }
      }
    }
    return out;
  };
  $M._canal = _canal;
  HEXSIDES = $d(["canal", $d(["name", "The Royal Military Canal", "colour", "#4a80b4", "width", 2, "cost", $d(["foot", 2, "track", 3, "wheel", 3, "ship", null]), "halve", true])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["canal", _canal()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["0302", "1207", "2009", "2407"]], ["road", ["0101", "0901", "1802", "2407"]], ["road", ["1207", "1802"]], ["road", ["1207", "0709", "0417"]], ["road", ["0117", "0417", "0814", "1412", "1511", "1809", "2009"]], ["road", ["0417", "0215", "0109"]], ["road", ["1207", "1010", "1412"]], ["road", ["2604", "2407"]], ["trail", ["1314", "1412"]], ["trail", ["2009", "2008", "1802"]], ["trail", ["1809", "1609", "1207"]], ["trail", ["0709", "0814"]], ["trail", ["0302", "0709"]], ["trail", ["2604", "1802"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["2407", "Dover", "2009", "Folkestone", "1809", "Hythe", "1511", "Dymchurch", "1412", "New Romney", "1314", "Lydd", "0814", "Rye", "0417", "Hastings", "0117", "Bexhill", "0215", "Battle", "0709", "Tenterden", "1207", "Ashford", "1802", "Canterbury", "0302", "Maidstone", "2604", "Deal", "1609", "Lympne", "2008", "Hawkinge", "1415", "Dungeness", "1211", "Romney Marsh", "0306", "The Weald", "1004", "North Downs", "1915", "English Channel", "2511", "Strait of Dover", "0101", "To London"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["2407", $dict($d(["name", "Dover", "vp", 6, "owner", "br"]), $d(["for", "de"])), "2009", $dict($d(["name", "Folkestone", "vp", 5, "owner", "br"]), $d(["for", "de"])), "1207", $dict($d(["name", "Ashford", "vp", 4, "owner", "br"]), $d(["for", "de"])), "1802", $dict($d(["name", "Canterbury", "vp", 4, "owner", "br"]), $d(["for", "de"])), "0417", $dict($d(["name", "Hastings", "vp", 3, "owner", "br"]), $d(["for", "de"])), "1809", $dict($d(["name", "Hythe", "vp", 2, "owner", "br"]), $d(["for", "de"])), "0814", $dict($d(["name", "Rye", "vp", 2, "owner", "br"]), $d(["for", "de"])), "0709", $dict($d(["name", "Tenterden", "vp", 2, "owner", "br"]), $d(["for", "de"])), "1609", $dict($d(["name", "Lympne", "vp", 2, "owner", "br"]), $d(["for", "de"])), "2008", $dict($d(["name", "Hawkinge", "vp", 2, "owner", "br"]), $d(["for", "de"])), "1412", $dict($d(["name", "New Romney", "vp", 1, "owner", "br"]), $d(["for", "de"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  MARGIN = 2;
  $M.MARGIN = MARGIN;
  BEACH_B = ["1710", "1611", "1612", "1512"];
  $M.BEACH_B = BEACH_B;
  BEACH_C = ["1214", "1114", "1014", "0914"];
  $M.BEACH_C = BEACH_C;
  BEACH_D = ["0117", "0217", "0516", "0616"];
  $M.BEACH_D = BEACH_D;
  PORTS = ["2009", "2407"];
  $M.PORTS = PORTS;
  SUPPLY = $d(["de", $dict($d(["from", $add($add($add(BEACH_B, BEACH_C), BEACH_D), PORTS), "range", 7])), "br", $dict($d(["from", ["N", "W"], "range", 14]))]);
  $M.SUPPLY = SUPPLY;
  ON_END_TURN = (e) => {
    let nxt, crossing, ships, p, u;
    nxt = (e.turn + 1);
    if ((nxt > TURNS)) {
      return null;
    }
    crossing = (($8) => {
      const $r = [];
      let u;
      for (const $9 of $8) {
        u = $9;
        if (!(((u.side === "de") && (u.status === "pending") && (u.arrive === nxt)))) continue;
        $r.push(u);
      }
      return $r;
    })(e.units.values());
    if (!$T(crossing)) {
      return null;
    }
    if ($T(gale(e, nxt))) {
      for (const $10 of crossing) {
        u = $10;
        u.arrive = (u.arrive + 1);
      }
      e.say("A gale in the Channel. The barges stay in harbour.");
      e.changed();
      return null;
    }
    ships = $b.sum((($11) => {
      const $r = [];
      let u;
      for (const $12 of $11) {
        u = $12;
        if (!((u.kind === "ship"))) continue;
        $r.push(1);
      }
      return $r;
    })(e.alive("br")));
    if (!$T(ships)) {
      return null;
    }
    p = $min2(0.8, $mul(ships, ($T(night(e, nxt)) ? (1 / 3) : (1 / 6))));
    for (const $13 of $b.sorted(crossing, ((u) => u.id), null)) {
      u = $13;
      if ($lt(e.rng.random(), p)) {
        { const $14 = e.lost, $15 = "de"; $set($14, $15, $iadd($get($14, $15), u.steps)); }
        u.steps = 0;
        u.status = "dead";
        e.say($fmt1("The Royal Navy finds the barges carrying %s: they are sunk in the Channel.", u.long));
      }
    }
    e.changed();
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  ON_TURN = (e, side) => {
    if ((side === "de")) {
      if ((e.turn === 1)) {
        e.say("Dawn. The barges ground on the beaches from Hythe to Bexhill, the tanks of the Tauchpanzer battalions come up out of the sea, and the parachutes open over the Downs behind Folkestone.");
      }
      if ((e.turn === 3)) {
        e.say("The rest of the first wave's divisions are coming ashore.");
      }
      if ((e.turn === 5)) {
        e.say("The second wave, the panzer divisions, is ready to cross.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("Cromwell. The church bells ring across Kent and Sussex, and the Home Guard stand to.");
      }
      if ((e.turn === 2)) {
        e.say("The New Zealanders are coming down from Maidstone.");
      }
      if ((e.turn === NAVY_TURN)) {
        e.say("The destroyers of the Home Fleet are in the Channel.");
      }
      if ((e.turn === 4)) {
        e.say("The 1st Canadian Division, Brooke's best, is on the way.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    if (($T(attackers) && (e.side === "de") && (e.turn === 1))) {
      return [[1, "surprise"]];
    }
    return [];
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  _score = (e) => {
    return $fmt("Germans %d VP, British %d.", [e.vp("de"), e.vp("br")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("de"), e.vp("br"));
    if ((m >= (MARGIN + 7))) {
      return ["de", $fmt1("German victory. %s The ports are taken and the lodgement is safe. The panzers are ashore, and the road to London is open.", _score(e))];
    }
    if ((m >= MARGIN)) {
      return ["de", $fmt1("German marginal victory. %s The beachhead holds, but it is fed through one port and some beaches, and the Navy is still in the Channel.", _score(e))];
    }
    if ((m > (MARGIN - 7))) {
      return ["br", $fmt1("British marginal victory. %s The invaders are penned on the coast and starving for supplies; in Berlin they talk of evacuation.", _score(e))];
    }
    return ["br", $fmt1("British victory. %s The invasion has failed, and the Channel is full of wrecked barges. England will not be invaded again.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["ship", $d(["name", "Destroyer flotilla", "symbol", "ship", "move", "ship", "zoc", false, "support", true, "stack", 0, "fate", "is sunk"]), "homeguard", $d(["name", "Home Guard", "symbol", "infantry", "move", "foot", "fate", "is overrun"]), "coastal", $d(["name", "Coastal guns", "symbol", "artillery", "move", "foot", "zoc", false, "support", true]), "tauch", $d(["name", "Submersible tanks", "symbol", "armor", "move", "track", "armor", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  DE = "#9aa0a4";
  $M.DE = DE;
  DE2 = "#8c9298";
  $M.DE2 = DE2;
  DE3 = "#aab0b4";
  $M.DE3 = DE3;
  FJ = "#b4b08c";
  $M.FJ = FJ;
  BR = "#c4a870";
  $M.BR = BR;
  BR2 = "#b89c64";
  $M.BR2 = BR2;
  HG = "#d4c08c";
  $M.HG = HG;
  NZ = "#a8ac6c";
  $M.NZ = NZ;
  CAN = "#bc9c5c";
  $M.CAN = CAN;
  RN = "#8a8a9a";
  $M.RN = RN;
  u = $f((uid, side, kind, a, d, m, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  regiment = $f((div, reg, kind, colour, arrive, at, a = 4, d = 4, m = 3, kw = new $D()) => {
    let names;
    names = $d(["infantry", "Infantry Regiment", "mountain", "Gebirgsjäger Regiment"]);
    return $K(u, null, [$fmt("%s_%s", [div, reg]), "de", kind, a, d, m, null, $fmt1("%s Division", div), colour, $fmt("%s %s, %s Division", [names.get(kind, "Regiment"), reg, div])], {name: $fmt("%s/%s", [reg, $get($n.split(div), 0)]), arrive: arrive, at: at}, kw);
  }, ["div", "reg", "kind", "colour", "arrive", "at", "a", "d", "m"], true);
  $M.regiment = regiment;
  brigade = $f((uid, name, formation, colour, hx, long, a = 4, d = 5, m = 3, kw = new $D()) => {
    return $K(u, null, [uid, "br", $n.pop(kw, "kind", "infantry"), a, d, m, hx, formation, colour, long], {name: name, size: "X", steps: 3}, kw);
  }, ["uid", "name", "formation", "colour", "hx", "long", "a", "d", "m"], true);
  $M.brigade = brigade;
  home_guard = (uid, hx, town) => {
    return $K(u, null, [uid, "br", "homeguard", 1, 2, 2, hx, "Home Guard", HG, $fmt1("The %s Home Guard", town)], {size: "II", name: "HG", steps: 1});
  };
  $M.home_guard = home_guard;
  UNITS = $add([brigade("1ld1", "1/1LON", "1st London Division", BR, "1609", "A brigade of the 1st London Division, Lympne"), brigade("1ld2", "2/1LON", "1st London Division", BR, "1209", "A brigade of the 1st London Division, behind the marsh"), brigade("1ld3", "3/1LON", "1st London Division", BR, "2009", "A brigade of the 1st London Division, Folkestone"), brigade("45d1", "1/45", "45th Division", BR2, "0315", "A brigade of the 45th Division, behind Hastings"), brigade("45d2", "2/45", "45th Division", BR2, "0712", "A brigade of the 45th Division, by Rye"), $K(u, null, ["dover", "br", "infantry", 3, 6, 2, "2407", "Dover garrison", BR2, "The Dover garrison"], {size: "X", name: "DOVER", steps: 3}), $K(u, null, ["guns", "br", "coastal", 5, 2, 0, "2407", "Dover garrison", BR2, "The coast artillery of Dover"], {name: "DOVER", range: 3, steps: 1}), $K(u, null, ["ra", "br", "artillery", 5, 2, 3, "1308", "XII Corps", BR, "XII Corps field artillery"], {name: "XII", range: 2}), home_guard("hg1", "1809", "Hythe"), home_guard("hg2", "0814", "Rye"), home_guard("hg3", "0417", "Hastings"), home_guard("hg4", "1207", "Ashford"), home_guard("hg5", "1802", "Canterbury"), home_guard("hg6", "1412", "New Romney"), $K(brigade, null, ["nz4", "4/NZ", "2nd New Zealand Expeditionary Force", NZ, null, "A New Zealand brigade group"], {a: 5, m: 4, arrive: 2, at: ["0302", "0202", "0402"], posture: "attack"}), $K(brigade, null, ["nz5", "5/NZ", "2nd New Zealand Expeditionary Force", NZ, null, "A New Zealand brigade group"], {a: 5, m: 4, arrive: 2, at: ["0402", "0302", "0202"], posture: "attack"}), $K(brigade, null, ["1arm2", "2/1ARM", "1st Armoured Division", BR, null, "A tank brigade of the 1st Armoured Division"], {a: 6, d: 4, m: 6, kind: "armor", arrive: 3, at: ["0901", "1001", "0801"], posture: "attack"}), $K(brigade, null, ["1arm3", "3/1ARM", "1st Armoured Division", BR, null, "A tank brigade of the 1st Armoured Division"], {a: 6, d: 4, m: 6, kind: "armor", arrive: 3, at: ["1001", "0901", "1101"], posture: "attack"}), $K(brigade, null, ["1can1", "1/1CAN", "1st Canadian Division", CAN, null, "1st Canadian Infantry Brigade"], {a: 5, m: 4, arrive: 4, at: ["0101", "0201", "0102"], posture: "attack"}), $K(brigade, null, ["1can2", "2/1CAN", "1st Canadian Division", CAN, null, "2nd Canadian Infantry Brigade"], {a: 5, m: 4, arrive: 4, at: ["0201", "0101", "0301"], posture: "attack"}), $K(brigade, null, ["1can3", "3/1CAN", "1st Canadian Division", CAN, null, "3rd Canadian Infantry Brigade"], {a: 5, m: 4, arrive: 4, at: ["0102", "0101", "0201"], posture: "attack"}), $K(brigade, null, ["43d1", "1/43", "43rd (Wessex) Division", BR2, null, "A brigade of the 43rd (Wessex) Division"], {arrive: 6, at: ["0110", "0109", "0111"], posture: "attack"}), $K(brigade, null, ["43d2", "2/43", "43rd (Wessex) Division", BR2, null, "A brigade of the 43rd (Wessex) Division"], {arrive: 6, at: ["0109", "0110", "0108"], posture: "attack"}), $K(u, null, ["rn1", "br", "ship", 3, 5, 4, null, "Royal Navy", RN, "A destroyer flotilla from Portsmouth"], {size: "", name: "RN", range: 2, arrive: NAVY_TURN, at: ["1016", "1116", "0916"]}), $K(u, null, ["rn2", "br", "ship", 3, 5, 4, null, "Royal Navy", RN, "A destroyer flotilla from Harwich and the Nore"], {size: "", name: "RN", range: 2, arrive: NAVY_TURN, at: ["1913", "2012", "1813"]}), $K(u, null, ["tauchA", "de", "tauch", 5, 3, 4, null, "Panzer-Abteilung A", DE3, "Panzer-Abteilung A: submersible Panzer IIIs"], {size: "II", name: "TAUCH A", arrive: 1, at: BEACH_B}), $K(u, null, ["tauchB", "de", "tauch", 5, 3, 4, null, "Panzer-Abteilung B", DE3, "Panzer-Abteilung B: submersible Panzer IIIs"], {size: "II", name: "TAUCH B", arrive: 1, at: BEACH_C}), $K(u, null, ["tauchC", "de", "tauch", 5, 3, 4, null, "Panzer-Abteilung C", DE3, "Panzer-Abteilung C: submersible Panzer IIIs"], {size: "II", name: "TAUCH C", arrive: 1, at: BEACH_D}), $K(u, null, ["fj1", "de", "para", 4, 3, 3, "1807", "7th Flieger Division", FJ, "Fallschirmjäger Regiment 1, dropped at Lyminge"], {name: "FJR1"}), $K(u, null, ["fj3", "de", "para", 4, 3, 3, "1707", "7th Flieger Division", FJ, "Fallschirmjäger Regiment 3, dropped on the Downs"], {name: "FJR3"})], [regiment("17th", 21, "infantry", DE, 1, BEACH_B), regiment("35th", 34, "infantry", DE2, 1, BEACH_B), regiment("7th", 19, "infantry", DE, 1, BEACH_C), regiment("1st Mountain", 98, "mountain", DE2, 1, BEACH_C), regiment("34th", 80, "infantry", DE, 1, BEACH_D), regiment("26th", 39, "infantry", DE2, 1, BEACH_D), regiment("17th", 55, "infantry", DE, 3, $add($slice(PORTS, null, 1), BEACH_B)), regiment("35th", 109, "infantry", DE2, 3, BEACH_B), regiment("7th", 61, "infantry", DE, 3, BEACH_C), regiment("1st Mountain", 99, "mountain", DE2, 3, BEACH_C), regiment("34th", 107, "infantry", DE, 3, BEACH_D), regiment("26th", 77, "infantry", DE2, 3, BEACH_D), $K(u, null, ["art17", "de", "artillery", 5, 2, 3, null, "XIII Corps", DE, "XIII Corps artillery"], {name: "XIII", range: 2, arrive: 3, at: BEACH_B}), $K(u, null, ["art34", "de", "artillery", 5, 2, 3, null, "VIII Corps", DE, "VIII Corps artillery"], {name: "VIII", range: 2, arrive: 3, at: BEACH_D}), $K(u, null, ["8pz", "de", "armor", 7, 4, 6, null, "8th Panzer Division", DE3, "Panzer Regiment 10, 8th Panzer Division"], {name: "10/8PZ", arrive: 5, at: $add(PORTS, BEACH_B)}), $K(u, null, ["8pzs", "de", "motorized", 5, 4, 5, null, "8th Panzer Division", DE3, "Schützen Regiment 8, 8th Panzer Division"], {name: "8/8PZ", arrive: 5, at: $add(PORTS, BEACH_B)}), $K(u, null, ["10pz", "de", "armor", 7, 4, 6, null, "10th Panzer Division", DE3, "Panzer Regiment 7, 10th Panzer Division"], {name: "7/10PZ", arrive: 5, at: BEACH_C}), $K(u, null, ["10pzs", "de", "motorized", 5, 4, 5, null, "10th Panzer Division", DE3, "Schützen Regiment 86, 10th Panzer Division"], {name: "86/10PZ", arrive: 5, at: BEACH_C}), $K(u, null, ["29mot", "de", "motorized", 5, 4, 5, null, "29th Motorized Division", DE2, "Infantry Regiment 15 (motorized), 29th Motorized Division"], {name: "15/29", arrive: 7, at: $add(PORTS, BEACH_B)}), $K(u, null, ["29mot2", "de", "motorized", 5, 4, 5, null, "29th Motorized Division", DE2, "Infantry Regiment 71 (motorized), 29th Motorized Division"], {name: "71/29", arrive: 7, at: BEACH_C}), $K(u, null, ["gd", "de", "motorized", 6, 5, 5, null, "Großdeutschland", DE3, "Infantry Regiment Großdeutschland (motorized)"], {name: "GD", arrive: 7, at: $add(PORTS, BEACH_B)})]);
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#12161a", "panel", "#202830", "light", "#62707c", "dark", "#06080a", "accent", "#e8d090", "button", "#384450", "button_hi", "#7a8a98", "button_lo", "#12161a", "red", "#b02820"]);
  $M.CHROME = CHROME;
  HELP = ["THE LANDING. The Germans move first. At dawn a regiment of each of six divisions comes ashore, two on each of the three beaches (Hythe to Dymchurch, Dungeness to Rye, Hastings and Bexhill), each beach with a battalion of submersible tanks, and two parachute regiments are already down behind Folkestone. The rest of the divisions follow on turn 3, two panzer divisions on turn 5, and motorized troops on turn 7. Reinforcements come in at a port the Germans hold, or on the beaches.", $fmt1("THE CHANNEL. From turn %d two Royal Navy destroyer flotillas are in the Channel. Every German unit crossing is sunk, and its steps lost, one time in six for each flotilla afloat by day (the Luftwaffe keeps them off) and one time in three at night. In a gale the barges don't sail at all, and wait. The destroyers can also fire on the coast, like guns, within two hexes.", NAVY_TURN), "THE GROUND. The Royal Military Canal runs along the back of Romney Marsh from Hythe to Rye: it costs 2 or 3 to cross off the roads, and halves an attack across it. The marsh is slow going, the Downs and the Weald help a defender. German supply runs at most 7 hexes from the beaches or a port. On clear days the Luftwaffe gives every German attack a column, and on the first morning surprise gives another.", $fmt1("WINNING. Only the Germans score ground: the places they hold at the end (Dover 6, Folkestone 5, Ashford and Canterbury 4, Hastings 3, New Romney 1, the rest 2), and the British steps they destroy. The British score every German step destroyed, ashore or sunk at sea. The Germans must finish %d VP or more ahead to win.", MARGIN)];
  $M.HELP = HELP;
  ICON = "sealion";
  $M.ICON = ICON;
  s_ship = grognard.symbol("ship")((p, x, y, w, h, c) => {
    let base;
    base = ($add(y, h) - 3);
    p.rect((x + 1), base, (w - 2), 2, c);
    p.rect((x + Math.floor(w / 3)), (base - Math.floor(h / 4)), Math.floor(w / 4), Math.floor(h / 4), c);
    p.rect(Math.trunc((x + ((w - 1) * 0.6))), (base - Math.floor(h / 3)), 2, Math.floor(h / 3), c);
    return null;
  });
  $M.s_ship = s_ship;
  $set(counters.PICTURES, "ship", ["...........", ".....#.....", "....##.#...", "...######..", ".#########.", "###########", ".#########.", "..........."]);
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
  draw_icon = grognard.icon("sealion")((p, n) => {
    let x, k;
    p.fill("#b8c4cc");
    _poly(p, n, [[0.52, 0.56], [0.62, 0.3], [1.0, 0.26], [1.0, 0.56]], "#eceae0");
    _poly(p, n, [[0.6, 0.34], [0.62, 0.28], [1.0, 0.24], [1.0, 0.3]], "#6a8a4a");
    for (const $34 of [0.68, 0.78, 0.9]) {
      x = $34;
      p.rect($mul(n, x), $mul(n, 0.34), Math.max(1, Math.floor(n / 48)), $mul(n, 0.2), "#c8c6bc");
    }
    p.rect(0, $mul(n, 0.56), n, $mul(n, 0.44), "#3e6890");
    for (let $35 = 0, $35e = 5; $35 < $35e; $35 += 1) {
      k = $35;
      p.rect($mul(n, (0.05 + (k * 0.2))), $mul(n, (0.62 + ($modn(k, 2) * 0.1))), $mul(n, 0.1), Math.max(1, Math.floor(n / 40)), "#6a94bc");
    }
    _poly(p, n, [[0.06, 0.7], [0.62, 0.7], [0.56, 0.84], [0.1, 0.84]], "#2a2c2e");
    for (let $36 = 0, $36e = 6; $36 < $36e; $36 += 1) {
      k = $36;
      p.disc($mul(n, (0.14 + (k * 0.08))), $mul(n, 0.68), $mul(n, 0.035), "#4a5048");
    }
    p.line($mul(n, 0.62), $mul(n, 0.72), $mul(n, 0.74), $mul(n, 0.66), "#1a1a1a", Math.max(1, Math.floor(n / 48)));
    _poly(p, n, [[0.72, 0.66], [0.96, 0.66], [0.92, 0.76], [0.74, 0.76]], "#2a2c2e");
    p.rect($mul(n, 0.8), $mul(n, 0.56), $mul(n, 0.06), $mul(n, 0.1), "#3a3c3e");
    return null;
  });
  $M.draw_icon = draw_icon;
}
