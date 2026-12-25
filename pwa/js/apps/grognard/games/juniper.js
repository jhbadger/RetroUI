// Written by tools/port_grognard.py from the Python game juniper: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $class, $d, $dict, $eq, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $mul, $n, $or, $set, $slice, $stop, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, widgets, rgb, distance, hid, neighbours, parse, within, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, DAYS, hour, TURN_NAME, night, STACK, FOG, ZOC, DEFENSIVE_FIRE, COMBAT_SOUND, STYLE, BRIEFING, CRT, MOVERS, WANDER, START_TAKEN, POD, CAPTURE, DRAGGED, LEGEND, MOVE, TERRAIN, COLS, ROWS, STREET_ROWS, STREET_COLS, BUILDINGS, CANDIDATES, HOUSES, _map, MAP, LABELS, indoors, PEOPLE, TOWN_START, LAWMEN, DOCTOR, PLAIN, SKEPTIC, WARY, CAPTIVE, UNIT_TYPES, _picture_symbol, _n, UNITS, state, is_pod, residents, taken, free, exposed, captive, wary, skeptic, inf, refresh, set_side, expose, movers, town_strength, quiet_strength, SPOT, ROOM, ENTER_COST, CAN_ATTACK, CAN_TARGET, persuade_chance, takeover_chance, treat_chance, witnesses, adjacent, can_act, ACTIONS, ACT, spent, takeover, persuade, fail, question, treat, hq, candidates_left, clear, check_last, search, reveal_pod, ON_MOVE, SETUP, revive, wander, ON_TURN, ON_ELIMINATE, ON_END_TURN, standing, needed, VICTORY, HIDDEN_SCORE, SCORE, risk, Neighbours, AI_CLASS, DRAW_MAP, Census, Orders, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  counters = $req("counters");
  widgets = $req("widgets");
  $M.ai = ai;
  $M.counters = counters;
  $M.widgets = widgets;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  distance = $req("hexgrid").distance;
  hid = $req("hexgrid").hid;
  neighbours = $req("hexgrid").neighbours;
  parse = $req("hexgrid").parse;
  within = $req("hexgrid").within;
  $M.distance = distance;
  $M.hid = hid;
  $M.neighbours = neighbours;
  $M.parse = parse;
  $M.within = within;
  ID = "juniper";
  $M.ID = ID;
  TITLE = "The Quiet";
  $M.TITLE = TITLE;
  SUBTITLE = "Something has come to Juniper Falls, October 1957";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Juniper Falls, Oregon: a mill, a depot, a main street, eight hundred people. A week after the Russians put their moon up, something else came down in the hills above the town, and the Ostrom boy swore he saw it fall. Nobody believed him.", "Since then a few of the townsfolk have gone quiet. They're polite, they smile, they go to work. But they don't laugh any more, and they've taken to visiting their neighbours late at night. Whatever came down is growing something in them, and it wants the town.", "The Quiet must take Juniper Falls one neighbour at a time, without being seen doing it. The town must win its people over, find out who is still themselves, and hunt down the Mother Pod before Monday morning."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "quiet", "name", "The Quiet", "adj", "Quiet", "colour", "#7aa848", "ink", "#101808", "posture", "attack", "singular", true, "about", "The things that ride in the townsfolk. Every resident not with the town moves for you, but only five a turn; the rest wander. Take people over where nobody can see, keep the Mother Pod hidden, and keep the town from holding half its standing on Monday morning."]), $d(["id", "town", "name", "Juniper Falls", "adj", "Town", "colour", "#3a5ea8", "ink", "#f0f0ff", "posture", "attack", "singular", true, "about", "The Sheriff, the deputy and the doctor, and whoever they can win over. Talk to people (it also smokes out the taken), fight the ones who show themselves, question and treat captives, and search the town for the Mother Pod. Kill it and the town is saved; or hold half the town's standing on Monday morning."])];
  $M.SIDES = SIDES;
  ORDER = ["quiet", "town"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  DAYS = ["Saturday", "Sunday", "Monday"];
  $M.DAYS = DAYS;
  hour = (t) => {
    return (8 + (4 * (t - 1)));
  };
  $M.hour = hour;
  TURN_NAME = (t) => {
    let h, day, names;
    h = hour(t);
    day = $get(DAYS, Math.floor(h / 24));
    h = $mod(h, 24);
    names = $d([0, "midnight", 12, "noon"]);
    return [day, $or(names.get(h), () => $fmt("%d %s", [$or($mod(h, 12), () => 12), ((h < 12) ? "AM" : "PM")]))];
  };
  $M.TURN_NAME = TURN_NAME;
  night = (e, t = null) => {
    return $in($mod(hour(($T(t) ? t : e.turn)), 24), [20, 0, 4]);
  };
  $M.night = night;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  ZOC = false;
  $M.ZOC = ZOC;
  DEFENSIVE_FIRE = 0;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STYLE = "pictures";
  $M.STYLE = STYLE;
  BRIEFING = true;
  $M.BRIEFING = BRIEFING;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1"], "rows", [["A1", "A1", "A1", "-", "DR", "D1"], ["A1", "A1", "-", "DR", "D1", "D1"], ["A1", "-", "DR", "D1", "D1", "D1"], ["-", "DR", "EX", "D1", "D1", "D1"], ["DR", "EX", "D1", "D1", "D1", "D1"], ["EX", "D1", "D1", "D1", "D1", "D1"]]]);
  $M.CRT = CRT;
  MOVERS = 5;
  $M.MOVERS = MOVERS;
  WANDER = 0.75;
  $M.WANDER = WANDER;
  START_TAKEN = 2;
  $M.START_TAKEN = START_TAKEN;
  POD = 12;
  $M.POD = POD;
  CAPTURE = (2 / 3.0);
  $M.CAPTURE = CAPTURE;
  DRAGGED = 0.5;
  $M.DRAGGED = DRAGGED;
  LEGEND = $d([".", "yard", "s", "street", "h", "house", "B", "hall", "f", "woods", "~", "river", "b", "bridge", "#", "rail", "c", "cemetery", "p", "square", ":", "farm"]);
  $M.LEGEND = LEGEND;
  MOVE = $b.dict;
  $M.MOVE = MOVE;
  TERRAIN = $d(["yard", $d(["name", "Yards and fences", "colour", "#8aa860", "ink", "#6e8c48", "pattern", "grass", "edge", "#5a7038", "z", 1, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 2})]), "street", $d(["name", "Street", "colour", "#8c8a84", "ink", "#6a6864", "pattern", "grass", "edge", "#5a5854", "z", 2, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "house", $d(["name", "Houses", "colour", "#9a9278", "ink", "#7a3a2a", "pattern", "town", "edge", "#4a4434", "z", 6, "shift", -1, "open", false, "los", true, "indoors", true, "move", $K(MOVE, null, [], {foot: 1})]), "hall", $d(["name", "Building", "colour", "#a09a8c", "ink", "#5a4a6a", "pattern", "city", "edge", "#3a342e", "z", 7, "shift", -1, "open", false, "los", true, "indoors", true, "move", $K(MOVE, null, [], {foot: 1})]), "woods", $d(["name", "Woods", "colour", "#4e7a34", "ink", "#2f5420", "pattern", "pines", "edge", "#1f3a14", "z", 5, "shift", -1, "open", false, "los", true, "indoors", true, "move", $K(MOVE, null, [], {foot: 2})]), "river", $d(["name", "Juniper River", "colour", "#3a6aa8", "ink", "#6a9ad0", "pattern", "water", "edge", "#20406a", "z", 9, "move", $d([]), "shift", 0, "open", false, "los", true, "impassable", true]), "bridge", $d(["name", "Mill Street bridge", "colour", "#7a7064", "ink", "#5a5048", "pattern", "rough", "edge", "#3a3028", "z", 8, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "rail", $d(["name", "Railroad", "colour", "#8a7a64", "ink", "#4a3a2a", "pattern", "rough", "edge", "#4a3a2a", "z", 3, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "cemetery", $d(["name", "Cemetery", "colour", "#7a9a68", "ink", "#c8c8c0", "pattern", "rough", "edge", "#4a6a3a", "z", 2, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "square", $d(["name", "Town square", "colour", "#7ab060", "ink", "#5a9048", "pattern", "grass", "edge", "#4a7a30", "z", 2, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "farm", $d(["name", "Farmland", "colour", "#b4b46e", "ink", "#98944c", "pattern", "fields", "edge", "#7a7a40", "z", 1, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 2})])]);
  $M.TERRAIN = TERRAIN;
  { const $1 = 24, $2 = 16;
    COLS = $1;
    ROWS = $2;
  }
  $M.COLS = COLS;
  $M.ROWS = ROWS;
  STREET_ROWS = [3, 7, 11];
  $M.STREET_ROWS = STREET_ROWS;
  STREET_COLS = [2, 8, 14, 20];
  $M.STREET_COLS = STREET_COLS;
  BUILDINGS = [["Sheriff's Office", "0607", false], ["Phone Exchange", "0707", false], ["Town Hall", "1107", false], ["Bank", "1207", false], ["Diner", "1309", false], ["Drugstore", "1407", false], ["Bijou Theatre", "1707", true], ["Hardware", "1807", false], ["Beauty Parlor", "2209", false], ["Garage", "0509", false], ["Clinic", "0709", false], ["Library", "1711", false], ["Lodge Hall", "1909", true], ["Church", "0603", false], ["Depot", "1303", true], ["Old Schoolhouse", "1803", true], ["Clarion", "0505", false], ["School", "1205", false], ["Grange Hall", "1705", true], ["Ice House", "0413", true], ["Lumber Mill", "0813", true], ["Feed and Seed", "1213", true], ["Motel", "1913", true], ["Cannery", "1716", true]];
  $M.BUILDINGS = BUILDINGS;
  CANDIDATES = (($3) => {
    const $r = [];
    let _, h, c;
    for (const $4 of $3) {
      const $5 = $u($4);
      _ = $5[0];
      h = $5[1];
      c = $5[2];
      if (!$T(c)) continue;
      $r.push(h);
    }
    return $r;
  })(BUILDINGS);
  $M.CANDIDATES = CANDIDATES;
  HOUSES = ["0103", "0203", "0805", "1005", "1405", "1905", "2003", "2303", "0107", "0207", "1007", "2207", "0111", "0411", "0611", "1611", "1811", "2011", "2309", "2211", "2411", "1001", "0701", "2313", "1413", "1013"];
  $M.HOUSES = HOUSES;
  _map = () => {
    let rows, c, r, h, _;
    rows = (() => {
      const $r = [];
      let _;
      for (let $7 = 0, $7e = ROWS; $7 < $7e; $7 += 1) {
        _ = $7;
        $r.push($mul(["."], COLS));
      }
      return $r;
    })();
    for (let $8 = 0, $8e = COLS; $8 < $8e; $8 += 1) {
      c = $8;
      $set($get(rows, 0), c, ":");
      $set($get(rows, 1), c, "#");
      {
        const $9 = "~";
        $set($get(rows, 13), c, $9);
        $set($get(rows, 14), c, $9);
      }
      $set($get(rows, 15), c, "f");
    }
    for (const $10 of [0, 1, 2, 21, 22, 23]) {
      c = $10;
      $set($get(rows, 0), c, "f");
    }
    for (let $11 = 8, $11e = 13; $11 < $11e; $11 += 1) {
      r = $11;
      $set($get(rows, r), 0, "f");
    }
    for (const $12 of STREET_ROWS) {
      r = $12;
      for (let $13 = 0, $13e = COLS; $13 < $13e; $13 += 1) {
        c = $13;
        $set($get(rows, r), c, "s");
      }
    }
    for (const $14 of STREET_COLS) {
      c = $14;
      for (let $15 = 2, $15e = 13; $15 < $15e; $15 += 1) {
        r = $15;
        $set($get(rows, r), c, "s");
      }
    }
    for (const $16 of [13, 14]) {
      r = $16;
      $set($get(rows, r), 14, "b");
    }
    {
      const $17 = "s";
      $set($get(rows, 15), 14, $17);
      $set($get(rows, 15), 15, $17);
    }
    for (const $18 of [21, 22, 23]) {
      c = $18;
      for (const $19 of [4, 5, 6]) {
        r = $19;
        $set($get(rows, r), c, "c");
      }
    }
    for (let $20 = 9, $20e = 14; $20 < $20e; $20 += 1) {
      c = $20;
      for (const $21 of [8, 9, 10]) {
        r = $21;
        $set($get(rows, r), c, "p");
      }
    }
    for (const $22 of HOUSES) {
      h = $22;
      {
        const $23 = parse(h);
        const $24 = $u($23);
        c = $24[0];
        r = $24[1];
      }
      if ($in($get($get(rows, r), c), ".:")) {
        $set($get(rows, r), c, "h");
      }
    }
    for (const $25 of BUILDINGS) {
      const $26 = $u($25);
      _ = $26[0];
      h = $26[1];
      _ = $26[2];
      {
        const $27 = parse(h);
        const $28 = $u($27);
        c = $28[0];
        r = $28[1];
      }
      $set($get(rows, r), c, "B");
    }
    $set($get(rows, 0), 6, "h");
    return (($29) => {
      const $r = [];
      let r;
      for (const $30 of $29) {
        r = $30;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows);
  };
  $M._map = _map;
  MAP = _map();
  $M.MAP = MAP;
  LABELS = $dict((($31) => {
    const $r = new $D();
    let n, h, _;
    for (const $32 of $31) {
      const $33 = $u($32);
      n = $33[0];
      h = $33[1];
      _ = $33[2];
      $r.set(h, n);
    }
    return $r;
  })(BUILDINGS), $d(["0701", "Ostrom farm", "2306", "Cemetery", "1210", "Town square", "1514", "Bridge", "0302", "Railroad"]));
  $M.LABELS = LABELS;
  indoors = (e, h) => {
    let t;
    t = e.board.terrain(h);
    return $T(($T(t) ? t.get("indoors") : t));
  };
  $M.indoors = indoors;
  PEOPLE = [["brody", "BRODY", "Sheriff Walt Brody", "Sheriff", 14, 5, 4, "Sheriff's Office"], ["pruitt", "PRUITT", "Deputy Earl Pruitt", "Deputy sheriff", 8, 4, 4, "Sheriff's Office"], ["lund", "LUND", "Reverend Amos Lund", "Pastor", 19, 1, 3, "Church"], ["teddy", "TEDDY", "Teddy Lund", "The pastor's boy", 3, 2, 5, "Church"], ["granger", "MAYOR", "Mayor Hollis Granger", "Mayor", 17, 2, 3, "Town Hall"], ["edna", "EDNA", "Edna Granger", "President, Women's Club", 12, 1, 3, "Town Hall"], ["okada", "OKADA", "Dr. Ruth Okada", "Town doctor", 16, 2, 4, "Clinic"], ["ida", "IDA", "Ida Pell", "Schoolteacher", 13, 1, 3, "School"], ["jimmy", "JIMMY", "Jimmy Pell", "Paperboy", 2, 1, 6, "Clarion"], ["mott", "MOTT", "Frank Mott", "Editor of the Clarion", 13, 1, 3, "Clarion"], ["webb", "WEBB", "Cyrus Webb", "Bank manager", 15, 1, 3, "Bank"], ["lou", "LOU", "Lou Castellano", "Owns the diner", 10, 2, 3, "Diner"], ["dot", "DOT", "Dot Castellano", "Waitress", 7, 1, 4, "Diner"], ["ferris", "FERRIS", "Nate Ferris", "Pharmacist", 11, 1, 3, "Drugstore"], ["agnes", "AGNES", "Agnes Moore", "Telephone operator", 9, 1, 3, "Phone Exchange"], ["dozier", "DOZIER", "Hank Dozier", "Mechanic", 6, 4, 4, "Garage"], ["coach", "COACH", "Ray Tolliver", "Football coach", 10, 4, 4, "School"], ["larkin", "LARKIN", "Bud Larkin", "Mill foreman", 9, 4, 4, "Lumber Mill"], ["swede", "SWEDE", "Swede Halvorsen", "Logger", 4, 5, 4, "Lumber Mill"], ["gus", "GUS", "Gus Tate", "Handyman, and a drinker", 3, 3, 4, "Ice House"], ["vance", "VANCE", "Gertrude Vance", "Librarian", 10, 1, 3, "Library"], ["beck", "BECK", "Lyle Beck", "Station agent", 7, 2, 3, "Depot"], ["ostrom", "OSTROM", "Carl Ostrom", "Farmer", 5, 3, 3, "Ostrom farm"], ["rosa", "ROSA", "Rosa Ibarra", "Keeps the motel", 6, 2, 3, "Motel"], ["vern", "VERN", "Vern Sickles", "Hardware store", 8, 3, 3, "Hardware"], ["mae", "MAE", "Mae Dupree", "Beautician", 8, 1, 3, "Beauty Parlor"], ["sid", "SID", "Sid Marsh", "Projectionist", 5, 2, 3, "Bijou Theatre"]];
  $M.PEOPLE = PEOPLE;
  TOWN_START = ["brody", "pruitt", "okada"];
  $M.TOWN_START = TOWN_START;
  LAWMEN = ["brody", "pruitt"];
  $M.LAWMEN = LAWMEN;
  DOCTOR = "okada";
  $M.DOCTOR = DOCTOR;
  { const $34 = "#dccfae", $35 = "#b0a690", $36 = "#ecd47a", $37 = "#5e7a44";
    PLAIN = $34;
    SKEPTIC = $35;
    WARY = $36;
    CAPTIVE = $37;
  }
  $M.PLAIN = PLAIN;
  $M.SKEPTIC = SKEPTIC;
  $M.WARY = WARY;
  $M.CAPTIVE = CAPTIVE;
  UNIT_TYPES = $d(["folk", $d(["name", "", "symbol", "person", "move", "foot", "supply", false, "fate", "goes down", "values", ((u) => $fmt("%d-%d-%d", [u.spec.get("inf", 0), $attr(u, "attack"), u.max_mp]))]), "pod", $d(["name", "", "symbol", "pod", "move", "foot", "supply", false, "stack", 0, "fate", "bursts", "zoc", false])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  $set(counters.PICTURES, "person", ["....###....", "....###....", ".....#.....", "...#####...", "..#.###.#..", "....###....", "....#.#....", "...##.##..."]);
  $set(counters.PICTURES, "lawman", ["...#####...", ".#########.", "....###....", "...##+##...", "..#.###.#..", "....###....", "....#.#....", "...##.##..."]);
  $set(counters.PICTURES, "pod", ["....###....", "..##+++##..", ".##+###+##.", ".#########.", "##.#####.##", ".#########.", "..#######..", "#..#.#.#..#"]);
  _picture_symbol = (name) => {
    let draw;
    draw = (p, x, y, w, h, c) => {
      counters.picture(p, name, x, y, w, h, c, c);
      return null;
    };
    grognard.symbol(name)(draw);
    return null;
  };
  $M._picture_symbol = _picture_symbol;
  for (const $38 of ["person", "lawman", "pod"]) {
    _n = $38;
    _picture_symbol(_n);
  }
  UNITS = [];
  $M.UNITS = UNITS;
  state = (e, u) => {
    return e.flags.setdefault("r", $d([])).setdefault(u.id, $d([]));
  };
  $M.state = state;
  is_pod = (u) => {
    return (u.kind === "pod");
  };
  $M.is_pod = is_pod;
  residents = (e, side = null) => {
    return (($39) => {
      const $r = [];
      let u;
      for (const $40 of $39) {
        u = $40;
        if (!(!($T(is_pod(u))))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive(side));
  };
  $M.residents = residents;
  taken = (e, u) => {
    return ((u.side === "quiet") && !($T(is_pod(u))) && $T(state(e, u).get("t")));
  };
  $M.taken = taken;
  free = (e, u) => {
    return ((u.side === "quiet") && !($T(is_pod(u))) && !($T(state(e, u).get("t"))));
  };
  $M.free = free;
  exposed = (e, u) => {
    return ((u.side === "quiet") && $or(is_pod(u), () => $T(state(e, u).get("x"))));
  };
  $M.exposed = exposed;
  captive = (e, u) => {
    return ((u.side === "quiet") && $T(state(e, u).get("cap")));
  };
  $M.captive = captive;
  wary = (e, u) => {
    return $T(state(e, u).get("w"));
  };
  $M.wary = wary;
  skeptic = (e, u) => {
    return $T(state(e, u).get("sk"));
  };
  $M.skeptic = skeptic;
  inf = (u) => {
    return u.spec.get("inf", 0);
  };
  $M.inf = inf;
  refresh = (e, u) => {
    let st, job, col, what;
    if ($T(is_pod(u))) {
      return null;
    }
    st = state(e, u);
    job = u.spec.get("job", "");
    if ((u.side === "town")) {
      { const $41 = null, $42 = $fmt1("%s. With the town", job);
        col = $41;
        what = $42;
      }
    } else if ($T(st.get("cap"))) {
      { const $43 = CAPTIVE, $44 = "Taken. Tied up, a prisoner";
        col = $43;
        what = $44;
      }
    } else if ($T(st.get("x"))) {
      { const $45 = null, $46 = "Taken! One of the Quiet";
        col = $45;
        what = $46;
      }
    } else if ($T(st.get("w"))) {
      { const $47 = WARY, $48 = $fmt1("%s. Wary: saw something", job);
        col = $47;
        what = $48;
      }
    } else if ($T(st.get("sk"))) {
      { const $49 = SKEPTIC, $50 = $fmt1("%s. Skeptical", job);
        col = $49;
        what = $50;
      }
    } else {
      { const $51 = PLAIN, $52 = job;
        col = $51;
        what = $52;
      }
    }
    if ($T(col)) {
      $set(u.spec, "colour", col);
    } else {
      $n.pop(u.spec, "colour", null);
    }
    {
      const $53 = what;
      $set(u.spec, "formation", $53);
      u.formation = $53;
    }
    e.changed();
    return null;
  };
  $M.refresh = refresh;
  set_side = (e, u, side) => {
    {
      const $54 = side;
      $set(u.spec, "side", $54);
      u.side = $54;
    }
    refresh(e, u);
    return null;
  };
  $M.set_side = set_side;
  expose = (e, u, why) => {
    if (((u.side !== "quiet") || $T(state(e, u).get("x")))) {
      return null;
    }
    $set(state(e, u), "x", 1);
    refresh(e, u);
    e.say($fmt("%s %s", [u.long, why]));
    $n.append(e.events, ["popup", u.hex, "one of them!", "#a0ff60"]);
    return null;
  };
  $M.expose = expose;
  movers = (e) => {
    return (($55) => {
      const $r = [];
      let u;
      for (const $56 of $55) {
        u = $56;
        if (!$T(u.moved)) continue;
        $r.push(u);
      }
      return $r;
    })(residents(e, "quiet"));
  };
  $M.movers = movers;
  town_strength = (e) => {
    return $b.sum((($57) => {
      const $r = [];
      let u;
      for (const $58 of $57) {
        u = $58;
        $r.push(inf(u));
      }
      return $r;
    })(residents(e, "town")));
  };
  $M.town_strength = town_strength;
  quiet_strength = (e) => {
    return $b.sum((($59) => {
      const $r = [];
      let u;
      for (const $60 of $59) {
        u = $60;
        if (!(($T(taken(e, u)) && !($T(captive(e, u)))))) continue;
        $r.push(inf(u));
      }
      return $r;
    })(residents(e, "quiet")));
  };
  $M.quiet_strength = quiet_strength;
  SPOT = (e, spotter, unit, spot) => {
    return 99;
  };
  $M.SPOT = SPOT;
  ROOM = (e, h, unit) => {
    if (((unit.side !== "quiet") || $T(is_pod(unit)))) {
      return true;
    }
    return !((($61) => {
      let x;
      for (const $62 of $61) {
        x = $62;
        if (!(((x !== unit) && !($T(is_pod(x)))))) continue;
        if ($T(x)) return true;
      }
      return false;
    })(e.at(h, "quiet")));
  };
  $M.ROOM = ROOM;
  ENTER_COST = (e, unit, a, b, c) => {
    if ((($getattr(unit, "side", null) !== "quiet") || (e.side !== "quiet"))) {
      return c;
    }
    if (($T(is_pod(unit)) || $T(captive(e, unit)) || $T(wary(e, unit)))) {
      return null;
    }
    if ((!$T(unit.moved) && ($b.len(movers(e)) >= MOVERS))) {
      return null;
    }
    return c;
  };
  $M.ENTER_COST = ENTER_COST;
  CAN_ATTACK = (e, u) => {
    if ((u.side === "quiet")) {
      return $and(taken(e, u), () => (!($T(captive(e, u))) && (!$in(u.id, e.flags.get("took", [])) && !$in(u.id, e.flags.get("new", [])))));
    }
    return true;
  };
  $M.CAN_ATTACK = CAN_ATTACK;
  CAN_TARGET = (e, h) => {
    if ((e.side === "quiet")) {
      return $T(e.at(h, "town"));
    }
    return (($63) => {
      let u;
      for (const $64 of $63) {
        u = $64;
        if (($T(exposed(e, u)) && !($T(captive(e, u))))) return true;
      }
      return false;
    })(e.at(h, "quiet"));
  };
  $M.CAN_TARGET = CAN_TARGET;
  persuade_chance = (e, p, t) => {
    let c;
    c = (0.3 + $mul($sub(inf(p), inf(t)), 0.02));
    if ($T(wary(e, t))) {
      c = (c + 0.2);
    }
    if ($T(skeptic(e, t))) {
      c = (c - 0.15);
    }
    c = (c + $mul(0.05, $min2(4, e.flags.get("evidence", 0))));
    return Math.max(0.05, Math.min(0.9, c));
  };
  $M.persuade_chance = persuade_chance;
  takeover_chance = (e, taker, victim) => {
    return Math.max(0.3, Math.min(0.85, (0.85 - $mul(inf(victim), 0.025))));
  };
  $M.takeover_chance = takeover_chance;
  treat_chance = (e, u) => {
    return ((3 + ($eq(u.id, DOCTOR) ? 1 : 0)) / 6.0);
  };
  $M.treat_chance = treat_chance;
  witnesses = (e, taker, victim, th = null) => {
    let vh, inside, out, w, d, c;
    { const $65 = victim.hex, $66 = ($T(th) ? th : taker.hex);
      vh = $65;
      th = $66;
    }
    inside = indoors(e, vh);
    out = [];
    for (const $67 of e.alive()) {
      w = $67;
      if (((w === taker) || (w === victim) || $T(is_pod(w)) || $eq(w.hex, th))) {
        continue;
      }
      if (((w.side === "quiet") && ($T(taken(e, w)) || $T(captive(e, w))))) {
        continue;
      }
      d = $min2(distance(w.hex, vh), distance(w.hex, th));
      if ($T(inside)) {
        c = ((d <= 1) ? 0.6 : 0.0);
      } else {
        c = $d([0, 0.9, 1, 0.8, 2, 0.5, 3, 0.2]).get(d, 0.0);
        if (((d > 1) && $T(indoors(e, w.hex)))) {
          c = 0.0;
        }
      }
      if ($T(night(e))) {
        c = $mul(c, 0.5);
      }
      if ((c > 0)) {
        $n.append(out, [w, c]);
      }
    }
    return out;
  };
  $M.witnesses = witnesses;
  adjacent = (e, u, side) => {
    return (($68) => {
      const $r = [];
      let n, x;
      for (const $69 of $68) {
        n = $69;
        for (const $70 of e.at(n, side)) {
          x = $70;
          $r.push(x);
        }
      }
      return $r;
    })(neighbours(u.hex));
  };
  $M.adjacent = adjacent;
  can_act = (e, u) => {
    return ((e.phase === "move") && (!$T(u.attacked) && $attr(u, "alive")));
  };
  $M.can_act = can_act;
  ACTIONS = (e, u) => {
    let out, why, x, w;
    if (((e.phase !== "move") || $T(is_pod(u)))) {
      return [];
    }
    out = [];
    if ((u.side === "town")) {
      why = ($T(can_act(e, u)) ? null : "has done its talking");
      for (const $71 of adjacent(e, u, "quiet")) {
        x = $71;
        if ($T(is_pod(x))) {
          continue;
        }
        if ($T(captive(e, x))) {
          w = ($T(why) ? why : ($in(x.id, e.flags.get("worked", [])) ? "seen to this turn" : null));
          $n.append(out, [$fmt1("Ask %s", x.name), ("q:" + x.id), w]);
          $n.append(out, [$fmt1("Treat %s", x.name), ("c:" + x.id), w]);
        } else if (!($T(exposed(e, x)))) {
          $n.append(out, [$fmt("%s %d%%", [x.name, $b.round($mul(100, persuade_chance(e, u, x)))]), ("p:" + x.id), why]);
        }
      }
      return out;
    }
    if (($T(captive(e, u)) || $T(wary(e, u)))) {
      return [];
    }
    if ($T(taken(e, u))) {
      why = (($T(can_act(e, u)) && !$in(u.id, e.flags.get("took", []))) ? null : "has done enough this turn");
      if ($in(u.id, e.flags.get("new", []))) {
        why = "is still changing";
      }
      for (const $72 of adjacent(e, u, "quiet")) {
        x = $72;
        if (($T(free(e, x)) && !($T(wary(e, x))) && !($T(is_pod(x))))) {
          $n.append(out, [$fmt("%s %d%%", [x.name, $b.round($mul(100, takeover_chance(e, u, x)))]), ("t:" + x.id), why]);
        }
      }
    }
    if (!$T(u.moved)) {
      $n.append(out, ["Stay put", "hold", (($b.len(movers(e)) < MOVERS) ? null : "five have moved")]);
    }
    return out;
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let kind, xid, x;
    if ((key === "hold")) {
      u.moved = true;
      u.mp = 0;
      return null;
    }
    {
      const $73 = $n.split(key, ":", 1);
      const $74 = $u($73);
      kind = $74[0];
      xid = $74[1];
    }
    x = $get(e.units, xid);
    if ((kind === "t")) {
      takeover(e, u, x);
    } else if ((kind === "p")) {
      persuade(e, u, x);
    } else if ((kind === "q")) {
      question(e, u, x);
    } else if ((kind === "c")) {
      treat(e, u, x);
    }
    return null;
  };
  $M.ACT = ACT;
  spent = (u) => {
    u.mp = 0;
    u.attacked = true;
    return null;
  };
  $M.spent = spent;
  takeover = (e, u, x) => {
    let seen, w, ok;
    $n.append(e.flags.setdefault("took", []), u.id);
    seen = (($75) => {
      const $r = [];
      let w, c;
      for (const $76 of $75) {
        const $77 = $u($76);
        w = $77[0];
        c = $77[1];
        if (!($lt(e.rng.random(), c))) continue;
        $r.push(w);
      }
      return $r;
    })(witnesses(e, u, x));
    if ($lt(e.rng.random(), takeover_chance(e, u, x))) {
      $set(state(e, x), "t", 1);
      $n.append(e.flags.setdefault("new", []), x.id);
      e.say($fmt("%s takes %s at %s.", [u.long, x.long, e.place(x.hex)]), "quiet");
      ok = true;
    } else {
      e.say($fmt("%s fights %s off at %s, and is wary now.", [x.long, u.long, e.place(x.hex)]), "quiet");
      $n.append(seen, x);
      ok = false;
    }
    for (const $78 of seen) {
      w = $78;
      if ((w.side === "town")) {
        expose(e, u, $fmt("was seen attacking %s by %s!", [x.long, w.long]));
        if ($T(ok)) {
          expose(e, x, $fmt1("has been taken: %s saw it.", w.long));
        } else {
          $set(state(e, x), "w", 1);
          refresh(e, x);
        }
      } else if ((!($T(taken(e, w))) && !($T(state(e, w).get("w"))))) {
        $set(state(e, w), "w", 1);
        $set(e.flags.setdefault("saw", $d([])), w.id, u.id);
        refresh(e, w);
        $n.append(e.events, ["popup", w.hex, "wary", "#ffe080"]);
        e.say($fmt1("%s looks frightened.", w.long));
      }
    }
    return null;
  };
  $M.takeover = takeover;
  persuade = (e, u, x) => {
    let c, roll, saw;
    spent(u);
    c = persuade_chance(e, u, x);
    roll = e.rng.random();
    if ($T(taken(e, x))) {
      if ($lt(roll, c)) {
        expose(e, x, $fmt1("gives itself away to %s!", u.long));
        $n.append(e.events, ["sound", "boom"]);
      } else {
        fail(e, u, x);
      }
      return null;
    }
    if ($lt(roll, c)) {
      $n.pop(state(e, x), "sk", null);
      $n.pop(state(e, x), "w", null);
      set_side(e, x, "town");
      x.mp = 0;
      x.attacked = true;
      e.say($fmt1("%s joins the town.", x.long));
      $n.append(e.events, ["popup", x.hex, "with us", "#a0c0ff"]);
      $n.append(e.events, ["sound", "turn"]);
      saw = $n.pop(e.flags.get("saw", $d([])), x.id, null);
      if (($T(saw) && $T($attr($get(e.units, saw), "alive")) && $T(taken(e, $get(e.units, saw))))) {
        expose(e, $get(e.units, saw), $fmt1("was seen taking someone, %s says.", $n.title(x.name)));
      }
      search(e, x, [x.hex]);
    } else {
      fail(e, u, x);
    }
    return null;
  };
  $M.persuade = persuade;
  fail = (e, u, x) => {
    $set(state(e, x), "sk", 1);
    refresh(e, x);
    e.say($fmt("%s won't hear %s out.", [x.long, u.long]));
    $n.append(e.events, ["popup", x.hex, "no", "#d0c0a0"]);
    return null;
  };
  $M.fail = fail;
  question = (e, u, x) => {
    let roll, left, gone, h;
    spent(u);
    $n.append(e.flags.setdefault("worked", []), x.id);
    roll = e.rng.randint(1, 6);
    if (((roll === 6) && !($T(e.flags.get("found"))))) {
      e.say($fmt("%s, questioned by %s, gives up the hiding place.", [x.long, u.long]));
      reveal_pod(e);
    } else if ((roll >= 3)) {
      left = (($79) => {
        const $r = [];
        let h;
        for (const $80 of $79) {
          h = $80;
          if (!(!$eq(h, hq(e)))) continue;
          $r.push(h);
        }
        return $r;
      })(candidates_left(e));
      e.rng.shuffle(left);
      gone = $slice(left, null, 3);
      for (const $81 of gone) {
        h = $81;
        clear(e, parse(h));
      }
      if ($T(gone)) {
        e.say($fmt("%s lets slip that the Pod isn't at %s.", [x.long, $n.join(", ", (($82) => {
          const $r = [];
          let h;
          for (const $83 of $82) {
            h = $83;
            $r.push(e.place(parse(h)));
          }
          return $r;
        })(gone))]));
      } else {
        e.say($fmt1("%s says nothing new.", x.long));
      }
      check_last(e);
    } else {
      e.say($fmt("%s only smiles at %s.", [x.long, u.long]));
    }
    return null;
  };
  $M.question = question;
  treat = (e, u, x) => {
    let roll, st, k;
    spent(u);
    $n.append(e.flags.setdefault("worked", []), x.id);
    roll = e.rng.randint(1, 6);
    if ((roll === 1)) {
      e.say($fmt("%s tries to cut the thing out of %s; it kills its host.", [u.long, x.long]));
      e.eliminate(x);
      return null;
    }
    if (((roll + ($eq(u.id, DOCTOR) ? 1 : 0)) >= 4)) {
      st = state(e, x);
      for (const $84 of ["t", "x", "cap", "sk"]) {
        k = $84;
        $n.pop(st, k, null);
      }
      set_side(e, x, "town");
      x.mp = 0;
      x.attacked = true;
      $set(e.flags, "evidence", (e.flags.get("evidence", 0) + 1));
      e.say($fmt("%s cuts the seed out of %s, who joins the town. The evidence will help convince others.", [u.long, x.long]));
      $n.append(e.events, ["popup", x.hex, "freed!", "#a0c0ff"]);
    } else {
      e.say($fmt("%s can't get at the thing in %s.", [u.long, x.long]));
    }
    return null;
  };
  $M.treat = treat;
  hq = (e) => {
    return e.flags.get("hq");
  };
  $M.hq = hq;
  candidates_left = (e) => {
    let cl;
    cl = e.flags.get("cleared", []);
    return (($85) => {
      const $r = [];
      let h;
      for (const $86 of $85) {
        h = $86;
        if (!(!$in(h, cl))) continue;
        $r.push(h);
      }
      return $r;
    })(CANDIDATES);
  };
  $M.candidates_left = candidates_left;
  clear = (e, h) => {
    let k;
    k = hid(h);
    if (($in(k, CANDIDATES) && !$in(k, e.flags.setdefault("cleared", [])))) {
      $n.append($get(e.flags, "cleared"), k);
    }
    return null;
  };
  $M.clear = clear;
  check_last = (e) => {
    let left;
    left = candidates_left(e);
    if ((($b.len(left) === 1) && !($T(e.flags.get("found"))))) {
      reveal_pod(e);
    }
    return null;
  };
  $M.check_last = check_last;
  search = (e, u, hexes) => {
    let h, k, out;
    if ($T(e.flags.get("found"))) {
      return null;
    }
    for (const $87 of hexes) {
      h = $87;
      k = hid(h);
      if (!$in(k, candidates_left(e))) {
        continue;
      }
      if ($eq(k, hq(e))) {
        if ($eq(u.hex, h)) {
          out = e.retreat_hex(u, h, [h]);
          if ((out == null)) {
            e.say($fmt1("%s finds the Pod and doesn't come back.", u.long));
            e.eliminate(u);
          } else {
            u.hex = out;
            u.mp = 0;
            e.changed();
          }
        }
        e.say($fmt("%s finds something in the cellar of %s!", [u.long, e.place(h)]));
        reveal_pod(e);
        return null;
      }
      clear(e, h);
      $n.append(e.events, ["popup", h, "nothing", "#d0d0d0"]);
    }
    check_last(e);
    return null;
  };
  $M.search = search;
  reveal_pod = (e) => {
    let h, pod;
    if ($T(e.flags.get("found"))) {
      return null;
    }
    $set(e.flags, "found", true);
    h = parse(hq(e));
    pod = $get(e.units, "pod");
    pod.status = "map";
    pod.hex = h;
    e.changed();
    e.say($fmt1("The Mother Pod is in %s!", e.place(h)));
    $n.append(e.events, ["popup", h, "THE POD", "#a0ff60"]);
    $n.append(e.events, ["sound", "boom"]);
    return null;
  };
  $M.reveal_pod = reveal_pod;
  ON_MOVE = (e, u, path) => {
    if ((u.side === "town")) {
      search(e, u, $slice(path, 1));
    } else if (((e.side === "quiet") && !$in(u.id, e.flags.setdefault("steered", [])))) {
      $n.append($get(e.flags, "steered"), u.id);
    }
    return null;
  };
  $M.ON_MOVE = ON_MOVE;
  SETUP = (e) => {
    let where, used, pid, name, long, job, i, c, m, at, pod, others, u, side, h, spots;
    where = (($88) => {
      const $r = new $D();
      let h, n;
      for (const $89 of $88) {
        const $90 = $u($89);
        h = $90[0];
        n = $90[1];
        $r.set(n, parse(h));
      }
      return $r;
    })(LABELS.items());
    used = new $S();
    for (const $91 of PEOPLE) {
      const $92 = $u($91);
      pid = $92[0];
      name = $92[1];
      long = $92[2];
      job = $92[3];
      i = $92[4];
      c = $92[5];
      m = $92[6];
      at = $92[7];
      side = ($in(pid, TOWN_START) ? "town" : "quiet");
      h = $get(where, at);
      if ((side === "quiet")) {
        spots = $add([h], (($93) => {
          const $r = [];
          let n;
          for (const $94 of $93) {
            n = $94;
            if (!(!$eq(n, h))) continue;
            $r.push(n);
          }
          return $r;
        })(within(h, 2)));
        h = (($95) => {
          let x;
          for (const $96 of $95) {
            x = $96;
            if (!(($T(e.board.on_map(x)) && !($T(e.board.terrain(x).get("impassable"))) && !$in(x, used)))) continue;
            return x;
          }
          return $stop();
        })(spots);
        used.add(h);
      }
      e.spawn($d(["id", pid, "name", name, "long", long, "job", job, "inf", i, "side", side, "type", "folk", "a", c, "d", c, "m", m, "steps", 1, "hex", hid(h), "size", "", "symbol", ($in(pid, LAWMEN) ? "lawman" : "person"), "formation", job]));
    }
    pod = e.spawn($d(["id", "pod", "name", "POD", "long", "The Mother Pod", "side", "quiet", "type", "pod", "a", 0, "d", POD, "rd", (Math.floor(POD / 2) + 1), "m", 0, "steps", 2, "size", "", "hex", $get(CANDIDATES, 0), "formation", "The thing that came down"]));
    pod.status = "gone";
    pod.hex = null;
    $set(e.flags, "hq", e.rng.choice(CANDIDATES));
    others = (($97) => {
      const $r = [];
      let u;
      for (const $98 of $97) {
        u = $98;
        if (!((inf(u) <= 12))) continue;
        $r.push(u);
      }
      return $r;
    })(residents(e, "quiet"));
    for (const $99 of e.rng.sample(others, START_TAKEN)) {
      u = $99;
      $set(state(e, u), "t", 1);
    }
    for (const $100 of residents(e)) {
      u = $100;
      refresh(e, u);
    }
    return null;
  };
  $M.SETUP = SETUP;
  revive = (e) => {
    let uid, h, kind, u, spots, side, spot, st;
    for (const $101 of $n.pop(e.flags, "pending", [])) {
      const $102 = $u($101);
      uid = $102[0];
      h = $102[1];
      kind = $102[2];
      u = $get(e.units, uid);
      h = parse(h);
      spots = $add([h], (($103) => {
        const $r = [];
        let n;
        for (const $104 of $103) {
          n = $104;
          $r.push(n);
        }
        return $r;
      })(neighbours(h)));
      side = "quiet";
      spot = (($105) => {
        let x;
        for (const $106 of $105) {
          x = $106;
          if (!(($T(e.board.on_map(x)) && !($T(e.board.terrain(x).get("impassable"))) && !((($107) => {
            let y;
            for (const $108 of $107) {
              y = $108;
              if ((y.side === "town")) return true;
            }
            return false;
          })(e.at(x))) && !((($109) => {
            let y;
            for (const $110 of $109) {
              y = $110;
              if (!($T(is_pod(y)))) return true;
            }
            return false;
          })(e.at(x, "quiet")))))) continue;
          return x;
        }
        return null;
      })(spots);
      if ((spot == null)) {
        e.say($fmt1("%s is never seen again.", u.long));
        continue;
      }
      st = state(e, u);
      $n.pop(st, "w", null);
      $n.pop(st, "sk", null);
      {
        const $111 = 1;
        $set(st, "t", $111);
        $set(st, "x", $111);
      }
      if ((kind === "captive")) {
        $set(st, "cap", 1);
        $n.pop(st, "fresh", null);
      }
      u.status = "map";
      u.hex = spot;
      u.steps = u.max_steps;
      {
        const $112 = side;
        $set(u.spec, "side", $112);
        u.side = $112;
      }
      u.mp = 0;
      u.attacked = true;
      refresh(e, u);
      if ((kind === "captive")) {
        e.say($fmt("%s is tied up at %s.", [u.long, e.place(spot)]));
      } else {
        e.say($fmt1("%s was dragged off, and comes back one of the Quiet.", u.long));
      }
    }
    return null;
  };
  $M.revive = revive;
  wander = (e) => {
    let goals, places, took, folk, u, g, reach, best, path;
    goals = e.flags.setdefault("goal", $d([]));
    places = $add((($113) => {
      const $r = [];
      let _, h;
      for (const $114 of $113) {
        const $115 = $u($114);
        _ = $115[0];
        h = $115[1];
        _ = $115[2];
        $r.push(parse(h));
      }
      return $r;
    })(BUILDINGS), [parse("0701"), parse("1210"), parse("2306")]);
    took = e.flags.get("took", []);
    folk = (($116) => {
      const $r = [];
      let u;
      for (const $117 of $116) {
        u = $117;
        if (!((!$T(u.moved) && !$in(u.id, took) && !($T(exposed(e, u))) && !($T(captive(e, u)))))) continue;
        $r.push(u);
      }
      return $r;
    })(residents(e, "quiet"));
    e.rng.shuffle(folk);
    for (const $118 of folk) {
      u = $118;
      if ((e.rng.random() > WANDER)) {
        continue;
      }
      g = goals.get(u.id);
      if (((g == null) || $eq(parse(g), u.hex) || (e.rng.random() < 0.2))) {
        g = hid(e.rng.choice(places));
        $set(goals, u.id, g);
      }
      g = parse(g);
      reach = $K(e.reachable, e, [u], {mp: u.max_mp});
      if (!$T(reach)) {
        continue;
      }
      best = $b.min(reach, ((h) => [distance(h, g), e.rng.random()]), null);
      if ($ge(distance(best, g), distance(u.hex, g))) {
        continue;
      }
      path = e.path(u, best, reach);
      u.hex = best;
      e.changed();
      $n.append(e.events, ["move", u.id, path]);
    }
    return null;
  };
  $M.wander = wander;
  ON_TURN = (e, side) => {
    let took, u, names;
    revive(e);
    if ((side === "quiet")) {
      $set(e.flags, "took", []);
      $set(e.flags, "new", []);
      $set(e.flags, "steered", []);
      if ((e.turn === 1)) {
        e.say($fmt1("The Pod is hidden in %s.", e.place(parse(hq(e)))), "quiet");
        names = (($120) => {
          const $r = [];
          let u;
          for (const $121 of $120) {
            u = $121;
            if (!($T(taken(e, u)))) continue;
            $r.push(u.long);
          }
          return $r;
        })(residents(e, "quiet"));
        e.say($fmt1("%s are already yours.", $n.join(" and ", names)), "quiet");
        e.say("Saturday morning in Juniper Falls. The Sheriff has heard some odd things this week.");
      }
      if (($T(night(e)) && !($T(night(e, ((e.turn > 1) ? (e.turn - 1) : 1)))))) {
        e.say("Night falls. Fewer eyes are about.");
      }
      return null;
    }
    took = e.flags.get("took", []);
    for (const $122 of residents(e, "quiet")) {
      u = $122;
      if (($T(u.attacked) && !$in(u.id, took) && $T(taken(e, u)) && !$in(u.id, e.flags.get("new", [])))) {
        expose(e, u, "turned on the town!");
      }
    }
    wander(e);
    $set(e.flags, "worked", []);
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    let pend;
    if ($T(is_pod(u))) {
      e.finish("town", $fmt("The Mother Pod is dead, and the Quiet die with it. Juniper Falls is saved. (Town %d, Quiet %d.)", [town_strength(e), quiet_strength(e)]));
      return null;
    }
    if ((where == null)) {
      return null;
    }
    pend = e.flags.setdefault("pending", []);
    if ((u.side === "quiet")) {
      if ($T(free(e, u))) {
        $set(e.flags, "penalty", $add(e.flags.get("penalty", 0), inf(u)));
        e.say($fmt1("%s, who was only ever themselves, is badly hurt. The town will not forget it.", u.long));
      } else if ($T(captive(e, u))) {
        e.say($fmt1("%s dies.", u.long));
      } else if ((e.rng.random() < CAPTURE)) {
        $n.append(pend, [u.id, hid(where), "captive"]);
      } else {
        e.say($fmt1("%s dies, and something dies with them.", u.long));
      }
    } else if ((e.rng.random() < DRAGGED)) {
      $n.append(pend, [u.id, hid(where), "taken"]);
    } else {
      e.say($fmt1("%s is dead.", u.long));
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  ON_END_TURN = (e) => {
    let u;
    for (const $123 of residents(e, "quiet")) {
      u = $123;
      if (($T(captive(e, u)) && !($T(adjacent(e, u, "town"))))) {
        $n.pop(state(e, u), "cap", null);
        refresh(e, u);
        e.say($fmt1("%s works free of the ropes, unwatched.", u.long));
      }
    }
    if (!($T(residents(e, "town")))) {
      e.finish("quiet", "There is no one left to stand up to the Quiet. Juniper Falls is theirs.");
    } else if ((e.turn === (TURNS - 1))) {
      e.say("The last night. By morning it will be decided.");
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  standing = (e) => {
    return $b.sum((($124) => {
      const $r = [];
      let u;
      for (const $125 of $124) {
        u = $125;
        $r.push(inf(u));
      }
      return $r;
    })(residents(e)));
  };
  $M.standing = standing;
  needed = (e) => {
    return Math.floor((standing(e) + 1) / 2);
  };
  $M.needed = needed;
  VICTORY = (e) => {
    let t, q, score;
    t = $sub(town_strength(e), e.flags.get("penalty", 0));
    q = quiet_strength(e);
    score = $fmt("The town has %d influence of %d (it needed %d); the Quiet have %d.", [t, standing(e), needed(e), q]);
    if ($ge(t, needed(e))) {
      return ["town", $fmt1("Monday morning, and Juniper Falls is still itself. %s", score)];
    }
    return ["quiet", $fmt1("Monday morning, and Juniper Falls has gone quiet. %s", score)];
  };
  $M.VICTORY = VICTORY;
  HIDDEN_SCORE = true;
  $M.HIDDEN_SCORE = HIDDEN_SCORE;
  SCORE = (e, side) => {
    return ((side === "town") ? town_strength(e) : quiet_strength(e));
  };
  $M.SCORE = SCORE;
  risk = (ws, side) => {
    let miss, w, c;
    miss = 1.0;
    for (const $126 of ws) {
      const $127 = $u($126);
      w = $127[0];
      c = $127[1];
      if ($eq((w.side === "town"), (side === "town"))) {
        miss = (miss * (1 - c));
      }
    }
    return (1 - miss);
  };
  $M.risk = risk;
  Neighbours = $class("Neighbours", ai.AI, {
    begin: function () {
      const self = this;
      let e;
      e = self.e;
      self.look();
      self.done = new $S();
      self.stage = $d([]);
      self.fields = $d([]);
      if (((self.side === "town") && (e.phase === "move"))) {
        self.update_suspicion();
      }
      return null;
    },
    next_action: function () {
      const self = this;
      let e, key;
      e = self.e;
      if (($T(e.over) || !$eq(e.side, self.side))) {
        return ["end"];
      }
      key = [e.turn, e.side, e.phase];
      if (!$eq(key, $attr(self, "key"))) {
        self.key = key;
        self.begin();
      }
      if ($T(e.moving)) {
        return ((self.side === "town") ? self.town_move() : self.quiet_move());
      }
      return self.fight();
    },
    choose_advance: function (result) {
      const self = this;
      return [];
    },
    update_suspicion: function () {
      const self = this;
      let e, sus, last, prior, x, s;
      e = self.e;
      sus = e.flags.setdefault("sus", $d([]));
      last = e.flags.setdefault("seen_at", $d([]));
      prior = (0.06 + $mul(0.03, e.turn));
      for (const $128 of residents(e, "quiet")) {
        x = $128;
        if ($T(exposed(e, x))) {
          continue;
        }
        if ($T(wary(e, x))) {
          $set(sus, x.id, 0.0);
          continue;
        }
        s = $max2(sus.get(x.id, prior), prior);
        if ($in(x.id, e.flags.get("steered", []))) {
          s = (s + 0.18);
        }
        if (($eq(last.get(x.id), hid(x.hex)) && $in(hid(x.hex), CANDIDATES))) {
          s = (s + 0.12);
        }
        $set(sus, x.id, $min2(0.9, s));
        $set(last, x.id, hid(x.hex));
      }
      return null;
    },
    suspicion: function (x) {
      const self = this;
      return self.e.flags.get("sus", $d([])).get(x.id, 0.1);
    },
    talk_value: function (u, x) {
      const self = this;
      let e, p, s, v;
      e = self.e;
      p = persuade_chance(e, u, x);
      s = self.suspicion(x);
      v = $add($mul((1 - s), inf(x)), $mul(s, 16));
      if ($T(wary(e, x))) {
        v = (inf(x) + 3);
      }
      return $mul(p, v);
    },
    town_acts: function (u, h) {
      const self = this;
      let e, best, worked, left, n, x, tv;
      e = self.e;
      best = [0.0, null];
      if ($T(u.attacked)) {
        return best;
      }
      worked = e.flags.get("worked", []);
      left = $b.len(candidates_left(e));
      for (const $129 of neighbours(h)) {
        n = $129;
        for (const $130 of e.at(n, "quiet")) {
          x = $130;
          if ($T(is_pod(x))) {
            continue;
          }
          if ($T(captive(e, x))) {
            if ($in(x.id, worked)) {
              continue;
            }
            if ((!($T(e.flags.get("found"))) && (left > 1))) {
              best = $max2(best, [(7.0 + (3.0 / left)), ("q:" + x.id)]);
            }
            tv = ($mul(treat_chance(e, u), (inf(x) + 6)) - (inf(x) / 6));
            best = $max2(best, [tv, ("c:" + x.id)]);
          } else if (!($T(exposed(e, x)))) {
            best = $max2(best, [self.talk_value(u, x), ("p:" + x.id)]);
          }
        }
      }
      return best;
    },
    town_score: function (u, h) {
      const self = this;
      let e, s, found, left, mine, danger, x, n, pod, d, far, others;
      e = self.e;
      s = $get(self.town_acts(u, h), 0);
      found = e.flags.get("found");
      left = candidates_left(e);
      if ((!$T(found) && $in(hid(h), left))) {
        s = (s + (3 + (6.0 / $b.len(left))));
      }
      if ($T(found)) {
        pod = $get(e.units, "pod");
        if (($T($attr(pod, "alive")) && ($attr(u, "attack") >= 2))) {
          d = distance(h, pod.hex);
          s = (s + (Math.max(0, (30 - $mul(3, d))) + ((d === 1) ? 8 : 0)));
        }
      } else if ($T(left)) {
        d = $b.min((($131) => {
          const $r = [];
          let k;
          for (const $132 of $131) {
            k = $132;
            $r.push(distance(h, parse(k)));
          }
          return $r;
        })(left));
        s = (s + (2.5 / (1 + d)));
      }
      mine = $add($b.sum((($133) => {
        const $r = [];
        let x;
        for (const $134 of $133) {
          x = $134;
          if (!((x !== u))) continue;
          $r.push($attr(x, "attack"));
        }
        return $r;
      })(e.at(h, "town"))), $attr(u, "attack"));
      danger = 0;
      for (const $135 of residents(e, "quiet")) {
        x = $135;
        if ((!($T(exposed(e, x))) || $T(captive(e, x)))) {
          continue;
        }
        d = distance(h, x.hex);
        if ((d === 1)) {
          s = (s + 2.5);
        }
        if ((d <= 2)) {
          danger = (danger + $attr(x, "attack"));
        }
      }
      if ((danger > mine)) {
        s = (s - ((danger - mine) * 1.2));
      }
      for (const $136 of neighbours(h)) {
        n = $136;
        for (const $137 of e.at(n, "quiet")) {
          x = $137;
          if ($T(captive(e, x))) {
            others = (($138) => {
              const $r = [];
              let y;
              for (const $139 of $138) {
                y = $139;
                if (!((y !== u))) continue;
                $r.push(y);
              }
              return $r;
            })(adjacent(e, x, "town"));
            s = (s + ($T(others) ? 1.0 : 6.0));
          }
        }
      }
      if ((($140) => {
        let x;
        for (const $141 of $140) {
          x = $141;
          if (!((x !== u))) continue;
          if ((distance(h, x.hex) <= 1)) return true;
        }
        return false;
      })(e.alive("town"))) {
        s = (s + 1.0);
      }
      if (!$T(u.attacked)) {
        far = (($142) => {
          const $r = [];
          let x;
          for (const $143 of $142) {
            x = $143;
            if (!((!($T(exposed(e, x))) && (distance(h, x.hex) <= 8)))) continue;
            $r.push((self.talk_value(u, x) / (2 + distance(h, x.hex))));
          }
          return $r;
        })(residents(e, "quiet"));
        if ($T(far)) {
          s = $iadd(s, $mul($b.max(far), 0.6));
        }
      }
      if ($eq(h, u.hex)) {
        s = (s + 0.2);
      }
      return s;
    },
    town_move: function () {
      const self = this;
      let e, units, u, v, key, reach, here, best, h;
      e = self.e;
      units = $b.sorted(residents(e, "town"), ((u) => [-(inf(u)), u.id]), null);
      for (const $144 of units) {
        u = $144;
        if ($in(u.id, self.done)) {
          continue;
        }
        if (((self.stage.get(u.id) == null) && (u.mp > 0))) {
          $set(self.stage, u.id, "moved");
          reach = e.reachable(u);
          here = self.town_score(u, u.hex);
          best = [here, u.hex];
          for (const $145 of reach) {
            h = $145;
            v = $add(self.town_score(u, h), self.rng.uniform(0, 0.3));
            if ($gt(v, $get(best, 0))) {
              best = [v, h];
            }
          }
          if (!$eq($get(best, 1), u.hex)) {
            return ["move", u.id, $get(best, 1)];
          }
        }
        self.done.add(u.id);
        {
          const $146 = self.town_acts(u, u.hex);
          const $147 = $u($146);
          v = $147[0];
          key = $147[1];
        }
        if (($T(key) && (v >= 1.2))) {
          return ["act", u.id, key];
        }
      }
      return ["end"];
    },
    tk_value: function (u, x, th = null) {
      const self = this;
      let e, c, ws, rt, rf;
      e = self.e;
      c = takeover_chance(e, u, x);
      ws = witnesses(e, u, x, th);
      { const $148 = risk(ws, "town"), $149 = risk(ws, "free");
        rt = $148;
        rf = $149;
      }
      return ($sub($sub($mul(c, (inf(x) + 5)), $mul(rt, ($add(inf(u), $mul(c, inf(x))) + 8))), $mul(rf, 2.5)) - ((1 - c) * 2.5));
    },
    free_near: function (h, u) {
      const self = this;
      let e, out, n, x;
      e = self.e;
      out = [];
      for (const $150 of neighbours(h)) {
        n = $150;
        for (const $151 of e.at(n, "quiet")) {
          x = $151;
          if (((x !== u) && $T(free(e, x)) && !($T(wary(e, x))) && !($T(is_pod(x))))) {
            $n.append(out, x);
          }
        }
      }
      return out;
    },
    town_near: function (h, r) {
      const self = this;
      return (($152) => {
        const $r = [];
        let x;
        for (const $153 of $152) {
          x = $153;
          if (!($le(distance(h, x.hex), r))) continue;
          $r.push(x);
        }
        return $r;
      })(self.e.alive("town"));
    },
    hunter_score: function (u, h) {
      const self = this;
      let e, s, t, q, far, vs, d, guards;
      e = self.e;
      s = 0.0;
      if (!$in(u.id, e.flags.get("new", []))) {
        vs = (($154) => {
          const $r = [];
          let x;
          for (const $155 of $154) {
            x = $155;
            $r.push(self.tk_value(u, x, h));
          }
          return $r;
        })(self.free_near(h, u));
        if ($T(vs)) {
          s = (s + $max2(0, $b.max(vs)));
        }
      }
      for (const $156 of self.town_near(h, 3)) {
        t = $156;
        d = distance(h, t.hex);
        s = (s - $mul($mul(persuade_chance(e, t, u), ($mul(inf(u), 0.6) + 5)), ((d === 1) ? 1.0 : 0.35)));
      }
      q = parse(hq(e));
      if ((!($T(e.flags.get("found"))) && $T(self.town_near(q, 6)))) {
        guards = (($157) => {
          const $r = [];
          let x;
          for (const $158 of $157) {
            x = $158;
            if (!((!($T(is_pod(x))) && (x !== u)))) continue;
            $r.push(x);
          }
          return $r;
        })(e.at(q, "quiet"));
        if (($eq(h, q) && !$T(guards))) {
          s = (s + 9);
        }
      }
      far = (($159) => {
        const $r = [];
        let x;
        for (const $160 of $159) {
          x = $160;
          if (!(($T(free(e, x)) && !($T(wary(e, x))) && (($161) => (2 <= $161) && ($161 <= 6))(distance(h, x.hex))))) continue;
          $r.push(inf(x));
        }
        return $r;
      })(residents(e, "quiet"));
      s = (s + Math.min(4, ($b.len(far) * 0.3)));
      return s;
    },
    fighter_score: function (u, h) {
      const self = this;
      let e, s, ours, t, danger, lone, help_, c, d;
      e = self.e;
      s = 0.0;
      ours = (($162) => {
        const $r = [];
        let x;
        for (const $163 of $162) {
          x = $163;
          if (!(($T(taken(e, x)) && !($T(captive(e, x))) && (x !== u)))) continue;
          $r.push(x);
        }
        return $r;
      })(residents(e, "quiet"));
      for (const $164 of self.town_near(h, 1)) {
        t = $164;
        help_ = $add($b.sum((($165) => {
          const $r = [];
          let x;
          for (const $166 of $165) {
            x = $166;
            if (!((distance(x.hex, t.hex) === 1))) continue;
            $r.push($attr(x, "attack"));
          }
          return $r;
        })(ours)), $attr(u, "attack"));
        if ($ge(help_, $mul(t.defense, 1.5))) {
          s = (s + (3 + $mul(inf(t), 0.2)));
        }
        for (const $167 of residents(e, "quiet")) {
          c = $167;
          if (($T(captive(e, c)) && (distance(c.hex, t.hex) === 1))) {
            s = (s + 3);
          }
        }
      }
      danger = $b.sum((($168) => {
        const $r = [];
        let t;
        for (const $169 of $168) {
          t = $169;
          $r.push($attr(t, "attack"));
        }
        return $r;
      })(self.town_near(h, 2)));
      s = (s - $mul($max2(0, $sub(danger, $mul(u.defense, 2))), 0.8));
      lone = (($170) => {
        const $r = [];
        let t;
        for (const $171 of $170) {
          t = $171;
          if (!(!((($172) => {
            let y;
            for (const $173 of $172) {
              y = $173;
              if (!((y !== t))) continue;
              if ((distance(t.hex, y.hex) <= 1)) return true;
            }
            return false;
          })(e.alive("town"))))) continue;
          $r.push(t);
        }
        return $r;
      })(e.alive("town"));
      if ($T(lone)) {
        d = $b.min((($174) => {
          const $r = [];
          let t;
          for (const $175 of $174) {
            t = $175;
            $r.push(distance(h, t.hex));
          }
          return $r;
        })(lone));
        s = (s + (3.0 / (1 + d)));
      }
      return s;
    },
    quiet_move: function () {
      const self = this;
      let e, took, new$, best, u, q, cand, x, fn, here, h, v, folk, reach;
      e = self.e;
      took = e.flags.get("took", []);
      new$ = e.flags.get("new", []);
      best = null;
      for (const $176 of residents(e, "quiet")) {
        u = $176;
        if ((!($T(taken(e, u))) || $T(captive(e, u)) || $T(u.attacked) || $in(u.id, took) || $in(u.id, new$))) {
          continue;
        }
        for (const $177 of self.free_near(u.hex, u)) {
          x = $177;
          v = self.tk_value(u, x);
          if (((v > 0.8) && ((best == null) || $gt(v, $get(best, 0))))) {
            best = [v, u, x];
          }
        }
      }
      if ($T(best)) {
        return ["act", $get(best, 1).id, ("t:" + $get(best, 2).id)];
      }
      if (($b.len(movers(e)) >= MOVERS)) {
        return ["end"];
      }
      q = parse(hq(e));
      cand = null;
      for (const $178 of residents(e, "quiet")) {
        u = $178;
        if (($T(u.moved) || $in(u.id, self.done) || $T(captive(e, u)) || $T(wary(e, u)) || $in(u.id, new$) || $in(u.id, took))) {
          continue;
        }
        if (!($T(taken(e, u)))) {
          continue;
        }
        fn = ($T(exposed(e, u)) ? $attr(self, "fighter_score") : $attr(self, "hunter_score"));
        here = fn(u, u.hex);
        if (($eq(u.hex, q) && !($T(exposed(e, u))) && !($T(e.flags.get("found"))) && $T(self.town_near(q, 6)))) {
          if (((cand == null) || (5 > $get(cand, 0)))) {
            cand = [5, u, "hold"];
          }
          continue;
        }
        for (const $179 of e.reachable(u)) {
          h = $179;
          v = $add($sub(fn(u, h), here), self.rng.uniform(0, 0.2));
          if (((v > 0.5) && ((cand == null) || $gt(v, $get(cand, 0))))) {
            cand = [v, u, h];
          }
        }
      }
      if ($T(cand)) {
        {
          const $180 = cand;
          const $181 = $u($180);
          v = $181[0];
          u = $181[1];
          h = $181[2];
        }
        self.done.add(u.id);
        if ((h === "hold")) {
          return ["act", u.id, "hold"];
        }
        return ["move", u.id, h];
      }
      if ((self.stage.get("decoys", 0) < 3)) {
        $set(self.stage, "decoys", (self.stage.get("decoys", 0) + 1));
        folk = (($182) => {
          const $r = [];
          let u;
          for (const $183 of $182) {
            u = $183;
            if (!(($T(free(e, u)) && !($T(wary(e, u))) && !$T(u.moved) && !$in(u.id, self.done) && $T(self.town_near(u.hex, 5))))) continue;
            $r.push(u);
          }
          return $r;
        })(residents(e, "quiet"));
        if ($T(folk)) {
          u = self.rng.choice(folk);
          self.done.add(u.id);
          reach = $b.list(e.reachable(u));
          if ($T(reach)) {
            return ["move", u.id, self.rng.choice(reach)];
          }
        }
      }
      return ["end"];
    },
    fight: function () {
      const self = this;
      let e, best, target, att, options, a, _, shown, v;
      e = self.e;
      best = null;
      for (const $184 of e.targets()) {
        target = $184;
        att = $b.sorted(e.attackers_for(target), ((x) => -$attr(x, "attack")), null);
        options = [att];
        if ((self.side === "quiet")) {
          shown = (($185) => {
            const $r = [];
            let x;
            for (const $186 of $185) {
              x = $186;
              if (!($T(exposed(e, x)))) continue;
              $r.push(x);
            }
            return $r;
          })(att);
          if (($T(shown) && ($b.len(shown) < $b.len(att)))) {
            $n.append(options, shown);
          }
        }
        for (const $187 of options) {
          a = $187;
          if (!$T(a)) {
            continue;
          }
          v = self.attack_value(target, a);
          if (((v != null) && ((best == null) || $gt(v, $get(best, 0))))) {
            best = [v, target, a];
          }
        }
      }
      if (($T(best) && ($get(best, 0) > 0))) {
        {
          const $188 = best;
          const $189 = $u($188);
          _ = $189[0];
          target = $189[1];
          a = $189[2];
        }
        return ["attack", target, (($190) => {
          const $r = [];
          let x;
          for (const $191 of $190) {
            x = $191;
            $r.push(x.id);
          }
          return $r;
        })(a), []];
      }
      return ["end"];
    },
    attack_value: function (target, att) {
      const self = this;
      let e, o, dfn, pod, lose, total, r, v, win;
      e = self.e;
      o = e.odds(target, att);
      if (($get(o, "final") < 0)) {
        return null;
      }
      dfn = (($192) => {
        const $r = [];
        let x;
        for (const $193 of $192) {
          x = $193;
          if (!(!$eq(x.side, self.side))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(target));
      pod = (($194) => {
        const $r = [];
        let x;
        for (const $195 of $194) {
          x = $195;
          if (!($T(is_pod(x)))) continue;
          $r.push(x);
        }
        return $r;
      })(dfn);
      if ($T(pod)) {
        if ((($get(o, "final") < 1) && (e.turn < TURNS))) {
          return null;
        }
        win = (60.0 / $get(pod, 0).steps);
      } else if ((self.side === "town")) {
        win = ($mul($b.max((($196) => {
          const $r = [];
          let x;
          for (const $197 of $196) {
            x = $197;
            $r.push(inf(x));
          }
          return $r;
        })(dfn)), 0.8) + 6);
      } else {
        win = ($mul($b.max((($198) => {
          const $r = [];
          let x;
          for (const $199 of $198) {
            x = $199;
            $r.push(inf(x));
          }
          return $r;
        })(dfn)), (1 + DRAGGED)) + 5);
      }
      lose = ((($b.sum((($200) => {
        const $r = [];
        let x;
        for (const $201 of $200) {
          x = $201;
          $r.push(inf(x));
        }
        return $r;
      })(att)) / $b.len(att)) * 0.6) + 4);
      if ((self.side === "quiet")) {
        lose = (lose + 2);
      }
      total = 0.0;
      for (const $202 of e.outcomes($get(o, "final"))) {
        r = $202;
        if (($T($get(r, "d")) || $T($get(r, "de")))) {
          total = (total + win);
        } else if ($T($get(r, "retreat"))) {
          total = (total + 1.0);
        }
        if (($T($get(r, "a")) || $T($get(r, "ae")))) {
          total = (total - lose);
        }
      }
      v = (total / $b.len(e.outcomes($get(o, "final"))));
      if ((self.side === "quiet")) {
        v = (v - $b.sum((($203) => {
          const $r = [];
          let x;
          for (const $204 of $203) {
            x = $204;
            if (!(!($T(exposed(e, x))))) continue;
            $r.push(($mul(inf(x), 0.5) + 3));
          }
          return $r;
        })(att)));
      }
      return v;
    },
  });
  $M.Neighbours = Neighbours;
  AI_CLASS = Neighbours;
  $M.AI_CLASS = AI_CLASS;
  DRAW_MAP = (g, s) => {
    let e, v, viewer, shown, cl, x0c, y0c, x1c, y1c, r, k, u, h, sx, sy, x, y, col;
    e = g.e;
    v = g.view;
    viewer = g.viewer();
    shown = new $S(v.visible_hexes());
    cl = e.flags.get("cleared", []);
    {
      const $205 = v.clip();
      const $206 = $u($205);
      x0c = $206[0];
      y0c = $206[1];
      x1c = $206[2];
      y1c = $206[3];
    }
    s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
    r = Math.max(3, Math.floor(v.geo.dy / 5));
    for (const $207 of CANDIDATES) {
      k = $207;
      h = parse(k);
      if (!$in(h, shown)) {
        continue;
      }
      {
        const $208 = v.to_screen(h);
        const $209 = $u($208);
        sx = $209[0];
        sy = $209[1];
      }
      { const $210 = $b.int($add(sx, $mul(v.geo.dx, 0.3))), $211 = $b.int($sub(sy, $mul(v.geo.dy, 0.3)));
        x = $210;
        y = $211;
      }
      if ($in(k, cl)) {
        col = rgb("#c03020");
        s.line((x - r), (y - r), (x + r), (y + r), col);
        s.line((x - r), (y + r), (x + r), (y - r), col);
      } else if (((viewer !== "town") && $eq(k, hq(e)) && !($T(e.flags.get("found"))))) {
        s.rect((x - r), (y - r), (2 * r), (2 * r), rgb("#203010"));
        s.rect(((x - r) + 1), ((y - r) + 1), ((2 * r) - 2), ((2 * r) - 2), rgb("#90e050"));
      } else {
        s.rect((x - 1), (y - r), 3, ((2 * r) - 3), rgb("#ffe060"));
        s.rect((x - 1), ((y + r) - 2), 3, 2, rgb("#ffe060"));
      }
    }
    s.set_clip();
    if ((viewer === "town")) {
      return null;
    }
    for (const $212 of residents(e, "quiet")) {
      u = $212;
      if (($T(taken(e, u)) && !($T(exposed(e, u))) && $in(u.hex, shown))) {
        v.outline(s, u.hex, rgb("#90ff40"), 2);
      }
    }
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  Census = $class("Census", grognard.Widget, {
    height: function (g, w) {
      const self = this;
      return (14 + (11 * 7));
    },
    draw: function (g, s, r) {
      const self = this;
      let panel, ch, x, y, w, h, e, viewer, yy, rows, col, label, val;
      panel = $req("widgets").panel;
      ch = $req("widgets").ch;
      {
        const $213 = r;
        const $214 = $u($213);
        x = $214[0];
        y = $214[1];
        w = $214[2];
        h = $214[3];
      }
      panel(g, s, r, "Census");
      e = g.e;
      viewer = g.viewer();
      yy = (y + 13);
      rows = [["#3a5ea8", "Town", $b.str($sub(town_strength(e), e.flags.get("penalty", 0)))], ["#3a5ea8", "Need", $b.str(needed(e))]];
      if ((viewer !== "town")) {
        $n.append(rows, ["#7aa848", "Quiet", $b.str(quiet_strength(e))]);
      }
      $n.append(rows, ["#7aa848", "Shown", $b.str($b.len((($215) => {
        const $r = [];
        let u;
        for (const $216 of $215) {
          u = $216;
          if (!(($T(exposed(e, u)) && !($T(captive(e, u)))))) continue;
          $r.push(u);
        }
        return $r;
      })(residents(e, "quiet"))))]);
      $n.append(rows, [CAPTIVE, "Tied", $b.str($b.len((($217) => {
        const $r = [];
        let u;
        for (const $218 of $217) {
          u = $218;
          if (!($T(captive(e, u)))) continue;
          $r.push(u);
        }
        return $r;
      })(residents(e, "quiet"))))]);
      $n.append(rows, [WARY, "Wary", $b.str($b.len((($219) => {
        const $r = [];
        let u;
        for (const $220 of $219) {
          u = $220;
          if (!($T(wary(e, u)))) continue;
          $r.push(u);
        }
        return $r;
      })(residents(e, "quiet"))))]);
      if ($T(e.flags.get("found"))) {
        $n.append(rows, ["#a0ff60", "Pod", "found"]);
      } else {
        $n.append(rows, ["#ffe060", "Pod", $fmt("%d/%d", [($b.len(CANDIDATES) - $b.len(candidates_left(e))), $b.len(CANDIDATES)])]);
      }
      for (const $221 of rows) {
        const $222 = $u($221);
        col = $222[0];
        label = $222[1];
        val = $222[2];
        s.rect((x + 5), (yy + 1), 7, 7, rgb(col));
        s.frame((x + 5), (yy + 1), 7, 7, [0, 0, 0]);
        s.text((x + 15), yy, label, ch(g, "text"));
        $K(s.text, s, [($add(x, w) - 5), yy, val, ch(g, "accent")], {align: "right"});
        yy = (yy + 11);
      }
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      return true;
    },
  });
  Census = grognard.widget("census")(Census);
  $M.Census = Census;
  Orders = $class("Orders", widgets.Orders, {
    width: function (g, h) {
      const self = this;
      return 236;
    },
  });
  Orders = grognard.widget("neighbours")(Orders);
  $M.Orders = Orders;
  PANELS = $d(["right", ["date", "census", "phase", "minimap", "scroll"], "bottom", ["unit", "neighbours", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#141418", "panel", "#24242c", "light", "#6a6a80", "dark", "#04040a", "accent", "#b8e070", "button", "#3a3a4a", "button_hi", "#8a8aa4", "button_lo", "#141418", "red", "#c03020"]);
  $M.CHROME = CHROME;
  HELP = ["THE TOWN. Every resident not with the town is drawn in plain colours, and moves for the Quiet: the town can't tell the taken from the rest. The Quiet move (or hold with Stay put) up to five of them a turn; everyone else then wanders about their business. Pale yellow counters are wary (they saw something), grey ones skeptical, green ones exposed, dark green ones captives.", "TAKING PEOPLE. A taken resident next to a free one can Take them (Orders, in the movement phase), once a turn: the harder, the more influence they have (the first number on the counter). The town's people within 3 hexes (only next door indoors, half as often at night) may see it and expose both; free townsfolk who see it turn wary, and so does a victim who fights the Quiet off. The Quiet can't move the wary or take them over.", "TALKING. A town unit next to a resident can Talk to them (Orders): the chance depends on the two influences, better if they're wary, worse if they're skeptical, and better with every captive freed. A free resident who's won over joins the town; one who isn't turns skeptical. A taken one, talked to, may give itself away; if not, it turns skeptical just the same. Talking ends a unit's turn.", "FIGHTING. The town fights only the exposed and the Pod; the Quiet may fall on anyone with the town, but a taken resident who fights is exposed. A beaten Quiet is usually taken alive and tied up; a beaten townsman may be dragged off and come back one of them. A captive with no one of the town beside it at the end of a turn works free.", "CAPTIVES AND THE POD. Next to a captive, a town unit can Ask (which may rule out buildings, or give up the Pod's) or Treat (the doctor is better at it: freed, the captive joins the town). The Pod is hidden in one of the ten buildings marked with a !; a town unit that walks in searches it (a red cross: not here). Kill the Pod and the town wins.", "WINNING. At dawn on Monday, after turn 12, the town wins if its people hold at least half the influence of everyone left in town (the Census shows what it needs): the Quiet, the free and the captives all count against it, and harming a free resident costs it their influence. If the town has no one left, the Quiet win at once."];
  $M.HELP = HELP;
  ICON = "juniper";
  $M.ICON = ICON;
  draw_icon = grognard.icon("juniper")((p, n) => {
    p.fill("#141830");
    p.disc($mul(n, 0.72), $mul(n, 0.62), $mul(n, 0.3), "#2a4a20");
    p.disc($mul(n, 0.72), $mul(n, 0.62), $mul(n, 0.2), "#5a9a30");
    p.disc($mul(n, 0.72), $mul(n, 0.62), $mul(n, 0.1), "#b0f060");
    p.rect(0, $mul(n, 0.8), n, $mul(n, 0.2), "#0a0c14");
    p.rect($mul(n, 0.2), $mul(n, 0.42), $mul(n, 0.22), $mul(n, 0.42), "#0a0c14");
    p.line($mul(n, 0.31), $mul(n, 0.12), $mul(n, 0.18), $mul(n, 0.44), "#0a0c14", Math.max(1, Math.floor(n / 14)));
    p.line($mul(n, 0.31), $mul(n, 0.12), $mul(n, 0.44), $mul(n, 0.44), "#0a0c14", Math.max(1, Math.floor(n / 14)));
    p.rect($mul(n, 0.29), $mul(n, 0.05), $mul(n, 0.04), $mul(n, 0.12), "#0a0c14");
    p.rect($mul(n, 0.27), $mul(n, 0.52), $mul(n, 0.08), $mul(n, 0.1), "#f0d060");
    return null;
  });
  $M.draw_icon = draw_icon;
}
