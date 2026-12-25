// Written by tools/port_grognard.py from the Python game tanga: change that instead.
import { $D, $K, $T, $add, $attr, $b, $d, $dict, $f, $fmt, $fmt1, $get, $in, $max2, $modn, $mul, $n, $set, $slice, $sub } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, sound, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, WEATHER, WEATHER_TYPES, HIVES, STING, SHAKY_PANIC, SETUP, _swarm, ON_MOVE, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, HEXSIDES, _cutting, RIVERS, ROADS, LABELS, OBJECTIVES, LANDING, SUPPLY, _score, VICTORY, THRESHOLD, UNIT_TYPES, s_mg, s_ship, ASKARI, WHITES, LETTOW, LNL, INDIA, SHAKY, NAVY, unit, company, TRAIN, UNITS, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  sound = $req("sound");
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  $M.sound = sound;
  ID = "tanga";
  $M.ID = ID;
  TITLE = "Tanga";
  $M.TITLE = TITLE;
  SUBTITLE = "German East Africa, 4 November 1914";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["November 1914. The war has come to Africa. To stop the German cruisers using its harbour and to open the way into the colony, India sends a force to take Tanga, the port at the end of the Usambara railway: two brigades of Indian infantry, many of them half trained, and one British battalion, after a month at sea.", "The cruiser Fox warned the town before the landing, and Lettow-Vorbeck has had two days to bring his askari down the railway. On the 3rd the first attack from the beach at Ras Kasone was thrown back from the railway cutting in front of the town.", "Now, at noon on the 4th, General Aitken sends his whole force forward through the plantations and the bush. It is hot, the bush is thick, and the trees are full of hives."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "br", "name", "British", "adj", "British", "colour", "#c8a46a", "ink", "#2a2010", "posture", "attack", "singular", false, "about", "Push through the plantations and the bush, take Tanga and its railway station before dark, and keep the shaky battalions moving."]), $d(["id", "de", "name", "Germans", "adj", "German", "colour", "#5a6a7a", "ink", "#f0f0e8", "posture", "defend", "about", "Hold the railway cutting and the town while the trains bring up the rest of the Schutztruppe, then go for the British flank."])];
  $M.SIDES = SIDES;
  ORDER = ["br", "de"];
  $M.ORDER = ORDER;
  TURNS = 8;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = ((12 + t) - 1);
    return ["4 Nov 1914", $fmt1("%d PM", ($modn((h - 1), 12) + 1))];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "clear", 7, "dusk", 8, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 1]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  HIVES = 7;
  $M.HIVES = HIVES;
  STING = 2;
  $M.STING = STING;
  SHAKY_PANIC = 3;
  $M.SHAKY_PANIC = SHAKY_PANIC;
  SETUP = (e) => {
    let spots;
    spots = (($1) => {
      const $r = [];
      let h;
      for (const $2 of $1) {
        h = $2;
        if (!($in(e.board.terrain_name(h), ["plantation", "bush"]))) continue;
        $r.push(h);
      }
      return $r;
    })($b.sorted(e.board.hexes, null, null));
    $set(e.flags, "hives", (($3) => {
      const $r = [];
      let h;
      for (const $4 of $3) {
        h = $4;
        $r.push(hexgrid.hid(h));
      }
      return $r;
    })(e.rng.sample(spots, HIVES)));
    return null;
  };
  $M.SETUP = SETUP;
  _swarm = (e, at) => {
    let hit, u;
    hit = (($5) => {
      const $r = [];
      let u;
      for (const $6 of $5) {
        u = $6;
        if (!((hexgrid.distance(u.hex, at) <= 1))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive());
    for (const $7 of hit) {
      u = $7;
      u.disabled = true;
      u.recovering = false;
      u.mp = 0;
    }
    $n.append(e.events, ["sound", "bees"]);
    $n.append(e.events, ["popup", at, "Bees!", [240, 200, 40]]);
    e.say($fmt1("The bees! A swarm pours out of the trees at %s, and friend and foe alike throw down their rifles and run.", e.place(at)));
    for (const $8 of hit) {
      u = $8;
      if (((u.side === "br") && $T(u.type.get("shaky")) && (e.rng.randint(1, 6) <= SHAKY_PANIC))) {
        e.take_losses([u], 1);
        if ($T($attr(u, "alive"))) {
          e.say($fmt1("%s break and run for the beach.", u.long));
        }
      }
    }
    return null;
  };
  $M._swarm = _swarm;
  ON_MOVE = (e, u, path) => {
    let hives, h, k;
    hives = e.flags.get("hives", []);
    for (const $9 of $slice(path, 1)) {
      h = $9;
      k = hexgrid.hid(h);
      if (($in(k, hives) && (e.rng.randint(1, 3) <= STING))) {
        $n.remove(hives, k);
        _swarm(e, h);
        return null;
      }
    }
    return null;
  };
  $M.ON_MOVE = ON_MOVE;
  ON_TURN = (e, side) => {
    if (((side === "br") && (e.turn === 1))) {
      e.say("Noon. The whole force goes forward from Ras Kasone into the plantations.");
    } else if (((side === "de") && (e.turn === 1))) {
      e.say("Lettow-Vorbeck rides his bicycle along the railway cutting, listening for the trains.");
    } else if (((side === "de") && (e.turn === 7))) {
      e.say("Dusk. Lettow-Vorbeck orders the bugles to sound the charge all along the line.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "lettow")) {
      $set(e.flags, "lettow", true);
      e.say("Lettow-Vorbeck is down! The askari fight on alone.");
    } else if ((u.id === "fox")) {
      e.say("The Fox is hit and stands out to sea.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if ((e.side === "br")) {
      if (($T(attackers) && (($10) => {
        let u;
        for (const $11 of $10) {
          u = $11;
          if (!($T(u.type.get("shaky")))) return false;
        }
        return true;
      })(attackers))) {
        $n.append(out, [-1, "shaky troops"]);
      }
      if (($T(attackers) && $in(e.board.terrain_name(target), ["town", "city"]) && (($12) => {
        let u;
        for (const $13 of $12) {
          u = $13;
          if ($T(u.spec.get("steady"))) return true;
        }
        return false;
      })(attackers))) {
        $n.append(out, [1, "house to house"]);
      }
    } else {
      if (($T(attackers) && (e.turn >= 7))) {
        $n.append(out, [1, "the charge"]);
      }
      if ($T(e.flags.get("lettow"))) {
        $n.append(out, [-1, "Lettow-Vorbeck is down"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["P", "plantation", "B", "bush", "b", "beach"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Open ground", "colour", "#b8b070", "ink", "#988e50", "edge", "#78703a"]), "fields", $d(["name", "Native gardens", "colour", "#a8b464", "ink", "#889448", "edge", "#687430"]), "plantation", $d(["name", "Rubber plantation", "colour", "#6e8a44", "ink", "#465e28", "pattern", "trees", "edge", "#344a1c", "z", 5, "shift", 0, "open", false, "los", false, "move", $d(["foot", 1, "track", 2, "wheel", 2])]), "bush", $d(["name", "Thick bush", "colour", "#56702e", "ink", "#34481a", "pattern", "trees", "edge", "#22340e", "z", 6, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", null])]), "beach", $d(["name", "Ras Kasone beach", "colour", "#e0d0a0", "ink", "#b8a878", "pattern", "grass", "edge", "#a09060", "z", 1, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 2, "wheel", 2])]), "town", $d(["name", "Tanga", "colour", "#d0c0a0", "ink", "#9a5a3a"]), "city", $d(["name", "Tanga: the boma", "colour", "#c0b498", "ink", "#7a4a34"]), "water", $d(["name", "The harbour", "colour", "#3a7aa8", "ink", "#6aa0c8", "impassable", false, "move", $d(["foot", null, "track", null, "wheel", null, "ship", 1])])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["~~~~~~~~~~~~~~~~~~", "~tCCt...~~~~~~~~~~", "~tCCt.:PPP..~~~~~~", ".ttt..:PPPBB.bb~~~", "..tt.:PPPBBB.bb~~~", "....:.PPBBBPP.bb~~", ".:..:.PPPBBPPP..b~", ":..:..PPBBBBPP...~", "..:..BBBBPPPBB...~", ".:..BBBPPPBBB..:.~", ":..BBBB..PPBBB...~", "..:.BBB.:..BBB:..~", ".:..::BB..:..BB..~"];
  $M.MAP = MAP;
  HEXSIDES = $d(["cutting", $d(["name", "Railway cutting", "colour", "#6a5a44", "width", 2, "cost", $d(["foot", 1, "track", 2, "wheel", null]), "halve", false, "shift", -1])]);
  $M.HEXSIDES = HEXSIDES;
  _cutting = () => {
    let out, r, n;
    out = [];
    for (let $14 = 1, $14e = 9; $14 < $14e; $14 += 1) {
      r = $14;
      for (const $15 of hexgrid.neighbours([5, r])) {
        n = $15;
        if ((($get(n, 0) === 6) && (($16) => (1 <= $16) && ($16 <= 8))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid([5, r]), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._cutting = _cutting;
  RIVERS = [["cutting", _cutting()]];
  $M.RIVERS = RIVERS;
  ROADS = [["rail", ["0405", "0113"]], ["trail", ["0405", "1505"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0303", "Tanga", "0405", "Station", "1505", "Ras Kasone", "0113", "Moshi line", "0902", "Fox", "0809", "The bush", "1006", "Plantations"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0303", $dict($d(["name", "Tanga", "vp", 8, "owner", "de"]), $d(["for", "br"])), "0405", $dict($d(["name", "The station", "vp", 4, "owner", "de"]), $d(["for", "br"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  LANDING = ["1404", "1504", "1405", "1505", "1506", "1606", "1707"];
  $M.LANDING = LANDING;
  SUPPLY = $d(["br", $dict($d(["from", LANDING, "range", 14])), "de", $dict($d(["from", ["W"], "range", 14]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("British %d VP, Germans %d.", [e.vp("br"), e.vp("de")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("br"), e.vp("de"));
    if ((m >= (THRESHOLD + 8))) {
      return ["br", $fmt1("British victory. %s Tanga is taken, and the railway into the highlands lies open.", _score(e))];
    }
    if ((m >= THRESHOLD)) {
      return ["br", $fmt1("British marginal victory. %s The British hold a foothold in the town, but Lettow-Vorbeck holds the railway.", _score(e))];
    }
    if ((m > (THRESHOLD - 8))) {
      return ["de", $fmt1("German marginal victory. %s In the night Aitken orders the force back to the ships.", _score(e))];
    }
    return ["de", $fmt1("German victory. %s The expedition flees to the beach, leaving its rifles, its machine guns and its wounded, and Lettow-Vorbeck arms his askari with them.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 5;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["askari", $d(["name", "Askari field company", "symbol", "infantry", "move", "foot", "spot", 3]), "whites", $d(["name", "Settler rifles", "symbol", "infantry", "move", "foot"]), "mg", $d(["name", "Machine guns", "symbol", "mg", "move", "foot", "zoc", false, "support", true, "fate", "is overrun"]), "sepoy", $d(["name", "Indian infantry", "symbol", "infantry", "move", "foot"]), "shaky", $d(["name", "Indian infantry, half trained", "symbol", "infantry", "move", "foot", "shaky", true, "fate", "breaks and runs"]), "british", $d(["name", "British infantry", "symbol", "infantry", "move", "foot"]), "mtn", $d(["name", "Mountain guns", "symbol", "artillery", "move", "foot", "zoc", false, "support", true]), "ship", $d(["name", "Cruiser", "symbol", "ship", "move", "ship", "zoc", false, "support", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_mg = grognard.symbol("mg")((p, x, y, w, h, c) => {
    p.line(x, y, ($add(x, w) - 1), ($add(y, h) - 1), c);
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    p.rect((x + Math.floor(w / 4)), ((y + Math.floor(h / 2)) - 1), Math.floor(w / 2), 2, c);
    return null;
  });
  $M.s_mg = s_mg;
  s_ship = grognard.symbol("ship")((p, x, y, w, h, c) => {
    let base, k;
    base = ($add(y, h) - 3);
    p.rect((x + 1), base, (w - 2), 2, c);
    p.rect((x + Math.floor(w / 3)), (base - Math.floor(h / 4)), Math.floor(w / 3), Math.floor(h / 4), c);
    for (const $17 of [0.42, 0.58]) {
      k = $17;
      p.rect($b.int($add(x, $mul((w - 1), k))), (base - Math.floor(h / 2)), 1, Math.floor(h / 4), c);
    }
    return null;
  });
  $M.s_ship = s_ship;
  $set(counters.PICTURES, "mg", ["...........", "...##......", "..####.....", ".#########.", "..####.....", "..#..#.....", ".#....#....", "#......#..."]);
  $set(counters.PICTURES, "ship", ["...........", "....#.#....", "....#.#....", "...#####...", "..#######..", "###########", ".#########.", "..#######.."]);
  $set(sound.EFFECTS, "bees", (() => sound.mixdown($K(sound.tone, sound, [210, 0.9, "saw", 0.07], {slide: 30}), $K(sound.tone, sound, [236, 0.9, "saw", 0.06], {slide: -24}), $K(sound.tone, sound, [262, 0.8, "saw", 0.05], {slide: 18}))));
  ASKARI = "#5a6a7a";
  $M.ASKARI = ASKARI;
  WHITES = "#7a8a9a";
  $M.WHITES = WHITES;
  LETTOW = "#3e4e5e";
  $M.LETTOW = LETTOW;
  LNL = "#c8a46a";
  $M.LNL = LNL;
  INDIA = "#b89a62";
  $M.INDIA = INDIA;
  SHAKY = "#a89468";
  $M.SHAKY = SHAKY;
  NAVY = "#8a8a9a";
  $M.NAVY = NAVY;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "II"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  company = $f((n, a, d, hx, kw = new $D()) => {
    return $K(unit, null, [$fmt1("fk%d", n), "de", "askari", a, d, 4, hx, $fmt1("%d. Feldkompanie", n), ASKARI, "Schutztruppe"], {name: $fmt1("%d FK", n), size: "I"}, kw);
  }, ["n", "a", "d", "hx"], true);
  $M.company = company;
  TRAIN = ["0113", "0112", "0212"];
  $M.TRAIN = TRAIN;
  UNITS = [company(6, 4, 4, "0604"), company(17, 4, 4, "0606"), $K(unit, null, ["lettow", "de", "askari", 2, 2, 4, "0405", "Paul von Lettow-Vorbeck and his staff", LETTOW, "Command"], {steps: 1, vp: 4, size: "", name: "LETTOW"}), $K(unit, null, ["sk7", "de", "whites", 3, 3, 3, "0303", "7. Schützenkompanie: settlers and planters", WHITES, "Schutztruppe"], {name: "7 SK", size: "I"}), $K(unit, null, ["mg1", "de", "mg", 4, 2, 3, "0605", "Machine guns of the 6th and 17th companies", ASKARI, "Schutztruppe"], {range: 1, name: "MG", size: ""}), $K(company, null, [16, 4, 4, null], {arrive: 2, at: TRAIN}), $K(unit, null, ["sk8", "de", "whites", 3, 3, 3, null, "8. Schützenkompanie from the Usambara", WHITES, "Schutztruppe"], {name: "8 SK", size: "I", arrive: 2, at: TRAIN}), $K(company, null, [13, 5, 4, null], {arrive: 3, at: TRAIN, posture: "attack"}), $K(company, null, [4, 4, 4, null], {arrive: 4, at: TRAIN, posture: "attack"}), $K(unit, null, ["mg2", "de", "mg", 4, 2, 3, null, "Machine guns of the 13th company", ASKARI, "Schutztruppe"], {range: 1, name: "MG", size: "", arrive: 3, at: TRAIN}), $K(company, null, [1, 4, 4, null], {arrive: 5, at: TRAIN, posture: "attack"}), $K(unit, null, ["lnl", "br", "british", 5, 4, 3, "1405", "2nd Battalion, Loyal North Lancashire Regiment", LNL, "Bangalore Brigade"], {steps: 3, name: "LNL", steady: true}), $K(unit, null, ["kr2", "br", "sepoy", 4, 4, 3, "1505", "2nd Kashmir Rifles", INDIA, "Imperial Service Brigade"], {steps: 3, name: "2 KASH", steady: true}), $K(unit, null, ["kr3", "br", "sepoy", 4, 3, 3, "1404", "3rd Kashmir Rifles", INDIA, "Imperial Service Brigade"], {name: "3 KASH", steady: true}), $K(unit, null, ["g101", "br", "sepoy", 4, 3, 3, "1504", "101st Grenadiers", INDIA, "Bangalore Brigade"], {steps: 3, name: "101 GR"}), $K(unit, null, ["r13", "br", "shaky", 3, 3, 3, "1405", "13th Rajputs", SHAKY, "27th Brigade"], {steps: 3, name: "13 RAJ"}), $K(unit, null, ["p61", "br", "shaky", 3, 3, 3, "1506", "61st Pioneers", SHAKY, "27th Brigade"], {name: "61 PNR"}), $K(unit, null, ["p63", "br", "shaky", 2, 2, 3, "1606", "63rd Palamcottah Light Infantry", SHAKY, "27th Brigade"], {name: "63 PLI"}), $K(unit, null, ["i98", "br", "shaky", 3, 3, 3, "1506", "98th Infantry", SHAKY, "27th Brigade"], {name: "98 INF"}), $K(unit, null, ["gw3", "br", "sepoy", 3, 3, 3, "1505", "3rd Gwalior Infantry", INDIA, "Imperial Service Brigade"], {name: "3 GWAL"}), $K(unit, null, ["mtn28", "br", "mtn", 3, 1, 3, "1606", "28th Mountain Battery", INDIA, "Divisional troops"], {steps: 1, range: 2, name: "28 MTN", size: ""}), $K(unit, null, ["fox", "br", "ship", 4, 12, 0, "0902", "HMS Fox, light cruiser", NAVY, "Royal Navy"], {range: 3, steps: 2, vp: 4, name: "FOX", size: ""})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1c1c16", "panel", "#2c2c22", "light", "#7c7a60", "dark", "#080806", "accent", "#e8c860", "button", "#4c4a36", "button_hi", "#9c9a76", "button_lo", "#1c1c16", "red", "#b03020"]);
  $M.CHROME = CHROME;
  HELP = ["THE GROUND. The British move first, from the beach at Ras Kasone in the east. Rubber plantations hide what's in them; the thick bush hides it too, costs 2, and gives the defenders a column. The railway cutting in front of the town gives one more to defenders attacked across it. Units are seen within 2 hexes, 1 in the trees, and at dusk only next door. Eight turns of an hour from noon.", "THE BEES. Somewhere in the plantations and the bush there are 7 hives, a different place each game. A unit that moves into one rouses it two times in three: every unit in that hex and next to it, of either side, scatters and can't move or fight until the end of its next turn, and the half-trained battalions stung lose a step one time in two.", "THE FORCES. Half-trained battalions (the 13th Rajputs, the 61st, the 63rd and the 98th) lose a column attacking alone. The Loyal North Lancs and the Kashmiris gain one fighting in the town. The Fox shells anything within 3 hexes of the harbour. German companies arrive by train on the Usambara railway from turn 2, and from dusk every German attack gains a column. Machine guns fire into attacks on anything next to them.", "WINNING. The British score Tanga (8) and the station (4) if they hold them at the end, and every German step destroyed; the Germans every British step. The British must finish 5 ahead to win, 13 ahead for a clear victory; the Germans win clearly if they finish 3 or more ahead."];
  $M.HELP = HELP;
  ICON = "tanga";
  $M.ICON = ICON;
  draw_icon = grognard.icon("tanga")((p, n) => {
    let k, math, a, x, y;
    p.fill("#e8d8a0");
    p.rect(0, $mul(n, 0.28), n, $mul(n, 0.1), "#3a7aa8");
    p.rect(0, $mul(n, 0.38), n, $mul(n, 0.62), "#6e8a44");
    for (let $21 = 0, $21e = 6; $21 < $21e; $21 += 1) {
      k = $21;
      p.disc($mul(n, (0.1 + (k * 0.17))), $mul(n, 0.5), $mul(n, 0.11), "#56702e");
    }
    p.rect(0, $mul(n, 0.78), n, $mul(n, 0.22), "#465e28");
    math = $req("math");
    for (let $22 = 0, $22e = 14; $22 < $22e; $22 += 1) {
      k = $22;
      a = (k * 2.4);
      x = $mul(n, (0.5 + ((0.28 * math.cos(a)) * (0.4 + ($modn(k, 5) * 0.15)))));
      y = $mul(n, (0.55 + ((0.2 * math.sin(a)) * (0.4 + ($modn(k, 4) * 0.18)))));
      p.disc(x, y, $max2(1, $mul(n, 0.03)), "#f0b820");
      p.rect($sub(x, $mul(n, 0.012)), $sub(y, $mul(n, 0.008)), $mul(n, 0.024), $mul(n, 0.016), "#2a2010");
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
