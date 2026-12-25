// Written by tools/port_grognard.py from the Python game dracula: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $gt, $iadd, $in, $le, $lt, $max2, $mod, $mul, $n, $or, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, heapq, grognard, ai, counters, widgets, rgb, distance, hid, neighbours, parse, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, STACK, FOG, BRIEFING, ZOC, DEFENSIVE_FIRE, COMBAT_SOUND, STYLE, HIDDEN_SCORE, NIGHT, WOLF, BAT, MIST, DAY, FORMS, COUNT_STEPS, BRIDE_NIGHT, BRIDE_DAY, ASLEEP, BOXES, REAL_SITES, DUMMIES, DIES, DECLINE, REPORTED, BROOD, TAINT, HUNGER, night, TURN_NAME, CRT, LEGEND, MOVE, TERRAIN, MAP, COLS, ROWS, H, SITES, SITE_HEXES, ASYLUM, CARTERS, BERKELEY, TOMB, LABELS, NAMES_ONLY, DISTRICTS, SOUNDS, NAMES, _districts, DISTRICT_OF, UNIT_TYPES, _picture_symbol, _n, HUNTERS, HUNTER_M, CAB_M, DOCTORS, UNITS, F, count, count_alive, shown, count_hex, form, boxes, total_boxes, marks, known_real, victims, brides, hunters, mina, taint, site_name, where, feedable, set_stats, set_form, flood, district_hexes, SPOT, ROOM, CAN_ATTACK, CAN_TARGET, COMBAT_SHIFTS, can_act, ACTIONS, ship_targets, ACT, spent, feed, die, visit_mina, ship, search, transfuse, hypnotise, carters, belief, set_belief, belief_remove, belief_keep, update_belief, SETUP, watchers, ON_TURN, count_turn, dusk, rise, check_brood, dawn, band_turn, END_WARNING, ON_MOVE, ON_ELIMINATE, ON_END_TURN, VICTORY, SCORE, Referee, AI_CLASS, DRAW_MAP, Hunt, Orders, PANELS, CHROME, HELP, MUSIC, MOOD, ICON, _fill, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  heapq = $req("heapq");
  $M.heapq = heapq;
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
  $M.distance = distance;
  $M.hid = hid;
  $M.neighbours = neighbours;
  $M.parse = parse;
  ID = "dracula";
  $M.ID = ID;
  TITLE = "Dracula";
  $M.TITLE = TITLE;
  SUBTITLE = "The hunt through London, October 1893";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Lucy Westenra is dead, and does not rest. The Count has come to London from Transylvania with fifty great boxes of his native earth, and his carters have scattered them across the city, to houses he has bought under other names.", "By day he must lie on that earth, a man and no more. By night he walks where he will, as a man, a wolf, a bat or a mist, and he feeds. Those he feeds on sicken, and die, and rise again as he is.", "Professor Van Helsing has gathered his friends at Dr Seward's asylum at Purfleet, beside the Count's own house of Carfax. They have the Host, the crucifix, garlic and the knife. They must sterilise every box of earth, or find the Count asleep in one."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "count", "name", "Count Dracula", "adj", "Vampire", "colour", "#6a1424", "ink", "#f4d8d8", "posture", "attack", "singular", true, "about", "Nobody sees you unless you show yourself. By night, feed (your victims sicken and rise as your brides), visit Mina Harker, or fall on a hunter; by dawn be within a day's walk of a box of your earth, for you must end the day on one. Raise three brides at once, or make Mina yours, or still be in London on the eighth day."]), $d(["id", "band", "name", "The hunters", "adj", "Hunters", "colour", "#d8ccaa", "ink", "#1c1810", "posture", "attack", "about", "Van Helsing's friends. Search the crates the carters left (a search sterilises any earth there), save the Count's victims with transfusions, keep watch by night and never leave Mina alone. Find the Count asleep by day and drive the stake home, or leave him no earth to sleep on."])];
  $M.SIDES = SIDES;
  ORDER = ["count", "band"];
  $M.ORDER = ORDER;
  TURNS = 14;
  $M.TURNS = TURNS;
  STACK = 6;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  BRIEFING = false;
  $M.BRIEFING = BRIEFING;
  ZOC = false;
  $M.ZOC = ZOC;
  DEFENSIVE_FIRE = 0;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STYLE = "pictures";
  $M.STYLE = STYLE;
  HIDDEN_SCORE = true;
  $M.HIDDEN_SCORE = HIDDEN_SCORE;
  NIGHT = $d(["a", 6, "d", 5, "m", 6]);
  $M.NIGHT = NIGHT;
  WOLF = $d(["a", 9, "d", 5, "m", 6]);
  $M.WOLF = WOLF;
  BAT = $d(["a", 0, "d", 5, "m", 9]);
  $M.BAT = BAT;
  MIST = $d(["a", 0, "d", 5, "m", 4]);
  $M.MIST = MIST;
  DAY = $d(["a", 2, "d", 5, "m", 3]);
  $M.DAY = DAY;
  FORMS = $d(["man", NIGHT, "wolf", WOLF, "bat", BAT, "mist", MIST]);
  $M.FORMS = FORMS;
  COUNT_STEPS = 3;
  $M.COUNT_STEPS = COUNT_STEPS;
  BRIDE_NIGHT = $d(["a", 3, "d", 3, "m", 5]);
  $M.BRIDE_NIGHT = BRIDE_NIGHT;
  BRIDE_DAY = $d(["a", 0, "d", 1, "m", 0]);
  $M.BRIDE_DAY = BRIDE_DAY;
  ASLEEP = 1;
  $M.ASLEEP = ASLEEP;
  BOXES = 14;
  $M.BOXES = BOXES;
  REAL_SITES = 4;
  $M.REAL_SITES = REAL_SITES;
  DUMMIES = 7;
  $M.DUMMIES = DUMMIES;
  DIES = 3;
  $M.DIES = DIES;
  DECLINE = 0.6;
  $M.DECLINE = DECLINE;
  REPORTED = 0.5;
  $M.REPORTED = REPORTED;
  BROOD = 3;
  $M.BROOD = BROOD;
  TAINT = 3;
  $M.TAINT = TAINT;
  HUNGER = 2;
  $M.HUNGER = HUNGER;
  night = (e, t = null) => {
    return ($mod(($T(t) ? t : e.turn), 2) === 1);
  };
  $M.night = night;
  TURN_NAME = (t) => {
    return [$fmt1("%d Oct 1893", (1 + Math.floor(t / 2))), ($T($mod(t, 2)) ? "night" : "day")];
  };
  $M.TURN_NAME = TURN_NAME;
  CRT = $d(["columns", ["1:3", "1:2", "1:1", "2:1", "3:1", "4:1", "6:1"], "rows", [["A1", "A1", "A1", "A1", "DR", "D1", "D1"], ["A1", "A1", "A1", "DR", "D1", "D1", "DE"], ["A1", "A1", "DR", "D1", "D1", "DE", "DE"], ["A1", "DR", "D1", "D1", "EX", "DE", "DE"], ["DR", "D1", "D1", "EX", "DE", "DE", "DE"], ["D1", "EX", "EX", "DE", "DE", "DE", "DE"]]]);
  $M.CRT = CRT;
  LEGEND = $d(["m", "mansions", ".", "houses", "s", "slums", "p", "park", "c", "cemetery", "d", "docks", "k", "marsh", "~", "thames", "=", "bridge", "a", "asylum", "C", "carfax"]);
  $M.LEGEND = LEGEND;
  MOVE = $b.dict;
  $M.MOVE = MOVE;
  TERRAIN = $d(["mansions", $d(["name", "Mansions", "colour", "#b4aa90", "ink", "#5a4a3a", "pattern", "city", "edge", "#4a4234", "z", 6, "shift", 0, "open", false, "los", true, "feed", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "houses", $d(["name", "Streets and houses", "colour", "#a89c84", "ink", "#6a3a2a", "pattern", "town", "edge", "#4a4030", "z", 5, "shift", 0, "open", false, "los", true, "feed", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "slums", $d(["name", "Slums", "colour", "#8a8070", "ink", "#4a3a30", "pattern", "town", "edge", "#3a3228", "z", 4, "shift", 0, "open", false, "los", true, "feed", true, "slum", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "park", $d(["name", "Park and heath", "colour", "#6e9a58", "ink", "#4e7a3a", "pattern", "trees", "edge", "#3a5a2a", "z", 2, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "cemetery", $d(["name", "Cemetery", "colour", "#7a9070", "ink", "#d0d0c4", "pattern", "rough", "edge", "#4a5a40", "z", 3, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "docks", $d(["name", "Docks and wharves", "colour", "#7a7468", "ink", "#4a443a", "pattern", "city", "edge", "#2a2620", "z", 7, "shift", 0, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "marsh", $d(["name", "Essex marshes", "colour", "#7f9a7a", "ink", "#4a6a8a", "pattern", "marsh", "edge", "#4a6a4a", "z", 1, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 2, bat: 1})]), "thames", $d(["name", "The Thames", "colour", "#34587a", "ink", "#5a82a8", "pattern", "water", "edge", "#1a3050", "z", 9, "move", $d([]), "shift", 0, "open", false, "los", true, "impassable", true]), "bridge", $d(["name", "Bridge", "colour", "#8a8274", "ink", "#5a5248", "pattern", "rough", "edge", "#3a3228", "z", 8, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "asylum", $d(["name", "Dr Seward's asylum", "colour", "#a49c8c", "ink", "#4a4a6a", "pattern", "city", "edge", "#2a2a3a", "z", 8, "shift", 0, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})]), "carfax", $d(["name", "Carfax", "colour", "#5a7048", "ink", "#2a3a20", "pattern", "trees", "edge", "#1a2a10", "z", 6, "shift", 0, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 1, bat: 1})])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["..mpppc.cc......kkkkkk", "..mpp..........ss.kkkk", "..m..pp......ssss.kkkk", "mmmm.pp.....sssss.kkkk", "mmppmmm.....sssss.kCkk", "mmppmmm.....sssss.kkkk", "mmmmmmm.....sssdddkkak", "....mmm.....ssdddddkkk", "~=~~~=~=~=~=~~~~~~~~~~", "............ssssddkkkk", "............ssssdd..kk", "...........sssss....kk", "..pp............p...kk", "....................kk"];
  $M.MAP = MAP;
  { const $1 = $b.len($get(MAP, 0)), $2 = $b.len(MAP);
    COLS = $1;
    ROWS = $2;
  }
  $M.COLS = COLS;
  $M.ROWS = ROWS;
  H = (c, r) => {
    return hid([c, r]);
  };
  $M.H = H;
  SITES = [["347 Piccadilly", H(5, 5)], ["Carfax", H(19, 4)], ["Chicksand Street", H(14, 4)], ["Jamaica Lane", H(13, 10)], ["Westenra tomb", H(6, 0)], ["Highgate", H(9, 0)], ["St Katharine's", H(13, 7)], ["West India Docks", H(16, 6)], ["Surrey Docks", H(16, 9)], ["Walworth", H(9, 11)], ["Chelsea", H(1, 7)], ["Bayswater", H(2, 3)], ["Islington", H(12, 1)], ["Bloomsbury", H(8, 3)], ["Greenwich", H(19, 11)], ["Lambeth", H(5, 10)], ["Bow", H(16, 2)]];
  $M.SITES = SITES;
  SITE_HEXES = (($3) => {
    const $r = [];
    let _, h;
    for (const $4 of $3) {
      const $5 = $u($4);
      _ = $5[0];
      h = $5[1];
      $r.push(h);
    }
    return $r;
  })(SITES);
  $M.SITE_HEXES = SITE_HEXES;
  ASYLUM = H(20, 6);
  $M.ASYLUM = ASYLUM;
  CARTERS = H(10, 5);
  $M.CARTERS = CARTERS;
  BERKELEY = H(4, 5);
  $M.BERKELEY = BERKELEY;
  TOMB = H(6, 0);
  $M.TOMB = TOMB;
  LABELS = $dict((($6) => {
    const $r = new $D();
    let n, h;
    for (const $7 of $6) {
      const $8 = $u($7);
      n = $8[0];
      h = $8[1];
      $r.set(h, n);
    }
    return $r;
  })(SITES), $d([ASYLUM, "Seward's asylum", CARTERS, "Carter Paterson's", H(5, 2), "Regent's Park", H(2, 12), "Clapham Common", H(3, 8), "The Thames"]));
  $M.LABELS = LABELS;
  NAMES_ONLY = $d([BERKELEY, "the Berkeley Hotel"]);
  $M.NAMES_ONLY = NAMES_ONLY;
  DISTRICTS = [["Hampstead", [4, 0], false], ["Kensington", [1, 4], false], ["Mayfair", [5, 5], false], ["Westminster", [4, 7], false], ["Bloomsbury", [8, 3], false], ["Islington", [11, 1], false], ["the City", [10, 6], false], ["Whitechapel", [14, 4], false], ["the Docks", [16, 7], false], ["the Essex marshes", [19, 3], false], ["Lambeth", [4, 11], true], ["Southwark", [9, 10], true], ["Bermondsey", [13, 10], true], ["Greenwich", [18, 11], true]];
  $M.DISTRICTS = DISTRICTS;
  SOUNDS = $d(["mansions", "a clock ticking in an empty room, and dust sheets", "houses", "cabs in the street, and a church bell", "slums", "a crowd, and a barrel organ, and someone crying", "park", "wind in the trees, and the leaves falling", "cemetery", "earth all around, and silence", "docks", "water lapping, and timbers creaking", "marsh", "wind over reeds, and the water birds", "bridge", "running water, close by", "asylum", "men shouting, and a door being locked", "carfax", "old stone, and rats"]);
  $M.SOUNDS = SOUNDS;
  NAMES = ["Ada Fenwick", "Clara Holt", "Edith Marchbanks", "Florence Pye", "Harriet Dowse", "Ivy Cresswell", "Jane Tull", "Kitty Ormerod", "Lavinia Speke", "Maud Ashdown", "Nell Garroway", "Olive Penhaligon", "Phoebe Lark", "Rose Kettering", "Susan Abernethy", "Violet Crane", "Winifred Hale", "Agnes Stroud", "Beatrice Lumb", "Dora Quill"];
  $M.NAMES = NAMES;
  _districts = () => {
    let out, r, c, south, best;
    out = $d([]);
    for (let $9 = 0, $9e = ROWS; $9 < $9e; $9 += 1) {
      r = $9;
      for (let $10 = 0, $10e = COLS; $10 < $10e; $10 += 1) {
        c = $10;
        south = (r > 8);
        best = $b.min((($11) => {
          const $r = [];
          let d;
          for (const $12 of $11) {
            d = $12;
            if (!($eq($get(d, 2), south))) continue;
            $r.push(d);
          }
          return $r;
        })(DISTRICTS), ((d) => distance([c, r], $get(d, 1))), null);
        $set(out, [c, r], $get(best, 0));
      }
    }
    return out;
  };
  $M._districts = _districts;
  DISTRICT_OF = _districts();
  $M.DISTRICT_OF = DISTRICT_OF;
  UNIT_TYPES = $d(["vampire", $d(["name", "", "symbol", "count", "move", "foot", "supply", false, "fate", "is destroyed", "zoc", false]), "bride", $d(["name", "", "symbol", "bride", "move", "foot", "supply", false, "fate", "is laid to rest", "zoc", false]), "hunter", $d(["name", "", "symbol", "hunter", "move", "foot", "supply", false, "fate", "is killed", "zoc", false]), "madman", $d(["name", "", "symbol", "madman", "move", "foot", "supply", false, "fate", "is killed", "zoc", false, "stack", 0])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  $set(counters.PICTURES, "count", ["....###....", ".#..###..#.", ".##.#+#.##.", ".#########.", "..#######..", "..#######..", "...#####...", "...##.##..."]);
  $set(counters.PICTURES, "bride", ["....###....", "...#####...", "....#+#....", "...#####...", "..#######..", "..#######..", ".#########.", ".#########."]);
  $set(counters.PICTURES, "hunter", ["...#####...", "..#######..", "....###....", "...#####...", "..#.###.#..", "....###....", "....#.#....", "...##.##..."]);
  $set(counters.PICTURES, "cross", ["....###....", "....###....", ".#########.", ".#########.", "....###....", "....###....", "....###....", "....###...."]);
  $set(counters.PICTURES, "lady", ["....###....", "...#####...", "....###....", "...##+##...", "..#######..", "..#######..", ".#########.", ".#########."]);
  $set(counters.PICTURES, "madman", ["....###....", "....###....", ".....#.....", "..#######..", "..#######..", "...#####...", "....#.#....", "...##.##..."]);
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
  for (const $13 of ["count", "bride", "hunter", "cross", "lady", "madman"]) {
    _n = $13;
    _picture_symbol(_n);
  }
  HUNTERS = [["vh", "VAN HELSING", "Professor Van Helsing", 2, 2, 2, "cross", ASYLUM], ["seward", "SEWARD", "Dr John Seward", 2, 2, 2, "hunter", ASYLUM], ["jonathan", "HARKER", "Jonathan Harker", 3, 2, 2, "hunter", ASYLUM], ["mina", "MINA", "Mina Harker", 0, 1, 2, "lady", ASYLUM], ["arthur", "GODALMING", "Arthur Holmwood, Lord Godalming", 3, 3, 2, "hunter", BERKELEY], ["quincey", "MORRIS", "Quincey P. Morris", 4, 3, 2, "hunter", BERKELEY]];
  $M.HUNTERS = HUNTERS;
  HUNTER_M = 4;
  $M.HUNTER_M = HUNTER_M;
  CAB_M = 5;
  $M.CAB_M = CAB_M;
  DOCTORS = ["vh", "seward"];
  $M.DOCTORS = DOCTORS;
  UNITS = [];
  $M.UNITS = UNITS;
  F = (e) => {
    return e.flags;
  };
  $M.F = F;
  count = (e) => {
    return $get(e.units, "count");
  };
  $M.count = count;
  count_alive = (e) => {
    return !($T(F(e).get("dead")));
  };
  $M.count_alive = count_alive;
  shown = (e) => {
    return $T(F(e).get("shown"));
  };
  $M.shown = shown;
  count_hex = (e) => {
    let u, at;
    u = count(e);
    if ($T($attr(u, "alive"))) {
      return u.hex;
    }
    at = F(e).get("at");
    return (($T(at) && $T(count_alive(e))) ? parse(at) : null);
  };
  $M.count_hex = count_hex;
  form = (e) => {
    return F(e).get("form", "man");
  };
  $M.form = form;
  boxes = (e) => {
    return F(e).setdefault("boxes", $d([]));
  };
  $M.boxes = boxes;
  total_boxes = (e) => {
    return $b.sum(boxes(e).values());
  };
  $M.total_boxes = total_boxes;
  marks = (e) => {
    return F(e).setdefault("marks", []);
  };
  $M.marks = marks;
  known_real = (e) => {
    return F(e).setdefault("known", []);
  };
  $M.known_real = known_real;
  victims = (e) => {
    return F(e).setdefault("vic", $d([]));
  };
  $M.victims = victims;
  brides = (e) => {
    return (($14) => {
      const $r = [];
      let u;
      for (const $15 of $14) {
        u = $15;
        if (!((u.kind === "bride"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("count"));
  };
  $M.brides = brides;
  hunters = $f((e, mina = true) => {
    return (($16) => {
      const $r = [];
      let u;
      for (const $17 of $16) {
        u = $17;
        if (!(((u.kind === "hunter") && ($T(mina) || (u.id !== "mina"))))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("band"));
  }, ["e", "mina"]);
  $M.hunters = hunters;
  mina = (e) => {
    let u;
    u = e.units.get("mina");
    return (((u != null) && $T($attr(u, "alive"))) ? u : null);
  };
  $M.mina = mina;
  taint = (e) => {
    return F(e).get("taint", 0);
  };
  $M.taint = taint;
  site_name = (h) => {
    return LABELS.get(h, h);
  };
  $M.site_name = site_name;
  where = (e, h) => {
    let n;
    n = $or(LABELS.get(hid(h)), () => NAMES_ONLY.get(hid(h)));
    return ($T(n) ? n : $fmt1("a street in %s", $get(DISTRICT_OF, h)));
  };
  $M.where = where;
  feedable = (e, h) => {
    let t;
    t = e.board.terrain(h);
    return $T(($T(t) ? t.get("feed") : t));
  };
  $M.feedable = feedable;
  set_stats = (u, st) => {
    let k;
    for (const $18 of ["a", "d", "m"]) {
      k = $18;
      $set(u.spec, k, $get(st, k));
    }
    u.max_mp = $get(st, "m");
    return null;
  };
  $M.set_stats = set_stats;
  set_form = (e, f) => {
    let u;
    u = count(e);
    $set(F(e), "form", f);
    set_stats(u, $get(FORMS, f));
    $set(u.spec, "move", ((f === "bat") ? "bat" : "foot"));
    u.mp = u.max_mp;
    {
      const $19 = $get($d(["man", "The Count", "wolf", "A great grey wolf", "bat", "A bat", "mist", "A mist"]), f);
      $set(u.spec, "formation", $19);
      u.formation = $19;
    }
    e.changed();
    return null;
  };
  $M.set_form = set_form;
  flood = (e, starts, mp, mc = "foot", block = []) => {
    let dist, heap, h, b, c, n, t, k, nc;
    dist = $d([]);
    heap = [];
    for (const $20 of starts) {
      h = $20;
      if (!$in(h, block)) {
        $set(dist, h, 0);
        $n.append(heap, [0, h]);
      }
    }
    heapq.heapify(heap);
    b = e.board;
    while ($T(heap)) {
      {
        const $21 = heapq.heappop(heap);
        const $22 = $u($21);
        c = $22[0];
        h = $22[1];
      }
      if ($gt(c, $get(dist, h))) {
        continue;
      }
      for (const $23 of neighbours(h)) {
        n = $23;
        t = b.terrain(n);
        if (((t == null) || $T(t.get("impassable")) || $in(n, block))) {
          continue;
        }
        k = $get(t, "move").get(mc, $get(t, "move").get("foot"));
        if ((k == null)) {
          continue;
        }
        nc = $add(c, k);
        if (($le(nc, mp) && $lt(nc, dist.get(n, 1000000000.0)))) {
          $set(dist, n, nc);
          heapq.heappush(heap, [nc, n]);
        }
      }
    }
    return dist;
  };
  $M.flood = flood;
  district_hexes = (name) => {
    return (($24) => {
      const $r = [];
      let h, d;
      for (const $25 of $24) {
        const $26 = $u($25);
        h = $26[0];
        d = $26[1];
        if (!$eq(d, name)) continue;
        $r.push(h);
      }
      return $r;
    })(DISTRICT_OF.items());
  };
  $M.district_hexes = district_hexes;
  SPOT = (e, spotter, unit, spot) => {
    if (((unit.id === "count") && !($T(shown(e))))) {
      return null;
    }
    return 99;
  };
  $M.SPOT = SPOT;
  ROOM = (e, h, unit) => {
    if ((unit.side !== "count")) {
      return true;
    }
    return !((($27) => {
      let x;
      for (const $28 of $27) {
        x = $28;
        if (!((x !== unit))) continue;
        if ($T(x)) return true;
      }
      return false;
    })(e.at(h, "count")));
  };
  $M.ROOM = ROOM;
  CAN_ATTACK = (e, u) => {
    if ((u.id === "count")) {
      return (!$in(form(e), ["bat", "mist"]) && !($T(F(e).get("fed"))));
    }
    return ($attr(u, "attack") > 0);
  };
  $M.CAN_ATTACK = CAN_ATTACK;
  CAN_TARGET = (e, h) => {
    if ((e.side === "band")) {
      return !((($29) => {
        let u;
        for (const $30 of $29) {
          u = $30;
          if (((u.id === "count") && (form(e) === "mist"))) return true;
        }
        return false;
      })(e.at(h, "count")));
    }
    return true;
  };
  $M.CAN_TARGET = CAN_TARGET;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, dfn, vh;
    out = [];
    dfn = e.at(target);
    vh = (($31) => {
      let u;
      for (const $32 of $31) {
        u = $32;
        if ((u.id === "vh")) return true;
      }
      return false;
    })(attackers);
    if ((e.side === "band")) {
      if ((($33) => {
        let u;
        for (const $34 of $33) {
          u = $34;
          if ((u.id === "count")) return true;
        }
        return false;
      })(dfn)) {
        if (($T(F(e).get("asleep")) && !($T(night(e))))) {
          $n.append(out, [ASLEEP, "asleep on his earth"]);
        } else if (!($T(night(e)))) {
          $n.append(out, [1, "by daylight"]);
        } else if ($T(night(e))) {
          $n.append(out, [($T(vh) ? -1 : -2), ("by night" + ($T(vh) ? ", the crucifix" : ""))]);
        }
      } else if ((($35) => {
        let u;
        for (const $36 of $35) {
          u = $36;
          if ((u.kind === "bride")) return true;
        }
        return false;
      })(dfn)) {
        if (!($T(night(e)))) {
          $n.append(out, [3, "asleep in her coffin"]);
        } else if (!$T(vh)) {
          $n.append(out, [-1, "by night"]);
        }
      }
    } else if ((($37) => {
      let u;
      for (const $38 of $37) {
        u = $38;
        if ((u.id === "vh")) return true;
      }
      return false;
    })(dfn)) {
      $n.append(out, [-2, "the Host and the crucifix"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  can_act = (e, u) => {
    return $and(e.moving, () => $and($attr(u, "alive"), () => !$T(u.attacked)));
  };
  $M.can_act = can_act;
  ACTIONS = (e, u) => {
    let out, why, h, v, m, done, f, label, alone, dest, name;
    if (!$T(e.moving)) {
      return [];
    }
    out = [];
    if ((u.id === "count")) {
      if ($T(night(e))) {
        if ((!$T(u.moved) && !$T(u.attacked))) {
          for (const $39 of [["man", "As a man"], ["wolf", "Wolf"], ["bat", "Bat"], ["mist", "Mist"]]) {
            const $40 = $u($39);
            f = $40[0];
            label = $40[1];
            if (!$eq(f, form(e))) {
              $n.append(out, [label, ("form:" + f), null]);
            }
          }
        }
        why = null;
        if ($T(F(e).get("fed"))) {
          why = "has fed tonight";
        } else if ((form(e) !== "man")) {
          why = "only as a man";
        } else if (!($T(can_act(e, u)))) {
          why = "has fought";
        }
        if ($T(feedable(e, u.hex))) {
          v = victims(e).get(hid(u.hex));
          $n.append(out, [(!$T(v) ? "Feed" : $fmt1("Feed on %s", $get($n.split($get(v, "name")), -1))), "feed", why]);
        }
        m = mina(e);
        if (($T(m) && (distance(m.hex, u.hex) === 1))) {
          alone = !($T((($41) => {
            const $r = [];
            let x;
            for (const $42 of $41) {
              x = $42;
              if (!(((x !== m) && (x.kind === "hunter")))) continue;
              $r.push(x);
            }
            return $r;
          })(e.at(m.hex, "band"))));
          $n.append(out, ["Visit Mina", "mina", ($T(why) ? why : ($T(alone) ? null : "she is not alone"))]);
        }
      } else {
        h = hid(u.hex);
        if ($T(boxes(e).get(h))) {
          why = ($T(F(e).get("shipped")) ? "has sent one today" : null);
          for (const $43 of ship_targets(e, u.hex)) {
            dest = $43;
            name = site_name(dest);
            $n.append(out, [$fmt1("Box to %s", name), ("box:" + dest), ($T(why) ? why : (($get(boxes(e), h) > 1) ? null : "the last box here"))]);
            $n.append(out, [$fmt1("Crate to %s", name), ("crate:" + dest), why]);
          }
        }
      }
      return out;
    }
    if (((u.side !== "band") || (u.kind !== "hunter"))) {
      return out;
    }
    why = ($T(can_act(e, u)) ? null : "has done enough");
    h = hid(u.hex);
    if ($in(h, marks(e))) {
      $n.append(out, [$fmt1("Search %s", site_name(h)), "search", why]);
    }
    v = victims(e).get(h);
    if (($T(v) && $T($get(v, "known")) && !($T(v.get("dead"))) && $in(u.id, DOCTORS))) {
      done = $in(h, F(e).get("transfused", []));
      $n.append(out, [$fmt1("Transfuse %s", $get($n.split($get(v, "name")), -1)), "transfuse", ($T(why) ? why : ($T(done) ? "done today" : null))]);
    }
    m = mina(e);
    if (((u.id === "vh") && $T(m) && $eq(m.hex, u.hex) && $T(taint(e)))) {
      $n.append(out, ["Hypnotise Mina", "hypnotise", ($T(why) ? why : ($T(F(e).get("hypnotised")) ? "done this turn" : null))]);
    }
    if (((u.id === "jonathan") && $eq(h, CARTERS))) {
      $n.append(out, ["Ask the carters", "carters", ($T(why) ? why : ($T(F(e).get("asked")) ? "done today" : null))]);
    }
    return out;
  };
  $M.ACTIONS = ACTIONS;
  ship_targets = (e, frm) => {
    let taken, out;
    taken = (($44) => {
      const $r = new $S();
      let u;
      for (const $45 of $44) {
        u = $45;
        $r.add(hid(u.hex));
      }
      return $r;
    })(e.alive("band"));
    out = (($46) => {
      const $r = [];
      let h;
      for (const $47 of $46) {
        h = $47;
        if (!((!$eq(h, hid(frm)) && !$in(h, taken)))) continue;
        $r.push(h);
      }
      return $r;
    })(SITE_HEXES);
    $n.sort(out, ((h) => [distance(parse(h), frm), h]), null);
    return $slice(out, null, 3);
  };
  $M.ship_targets = ship_targets;
  ACT = (e, u, key) => {
    if ($n.startswith(key, "form:")) {
      set_form(e, $slice(key, 5));
      e.say($fmt1("The Count takes the shape of %s.", $get($d(["man", "a man", "wolf", "a wolf", "bat", "a bat", "mist", "a mist"]), $slice(key, 5))), "count");
    } else if ((key === "feed")) {
      feed(e, u);
    } else if ((key === "mina")) {
      visit_mina(e, u);
    } else if (($n.startswith(key, "box:") || $n.startswith(key, "crate:"))) {
      ship(e, u, key);
    } else if ((key === "search")) {
      search(e, u);
    } else if ((key === "transfuse")) {
      transfuse(e, u);
    } else if ((key === "hypnotise")) {
      hypnotise(e, u);
    } else if ((key === "carters")) {
      carters(e, u);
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
  feed = (e, u) => {
    let h, vs, v, t, used, name;
    h = hid(u.hex);
    u.mp = 0;
    $set(F(e), "fed", true);
    vs = victims(e);
    v = vs.get(h);
    if ((v == null)) {
      used = $bits("|", (($48) => {
        const $r = new $S();
        let x;
        for (const $49 of $48) {
          x = $49;
          $r.add($get(x, "name"));
        }
        return $r;
      })(vs.values()), new $S(F(e).get("names", [])));
      name = (($50) => {
        let n;
        for (const $51 of $50) {
          n = $51;
          if (!(!$in(n, used))) continue;
          return n;
        }
        return $fmt1("Miss %d", $b.len(used));
      })(NAMES);
      $n.append(F(e).setdefault("names", []), name);
      {
        const $52 = $d(["n", 0, "name", name, "known", false]);
        v = $52;
        $set(vs, h, $52);
      }
    }
    { const $53 = v, $54 = "n"; $set($53, $54, ($get($53, $54) + 1)); }
    t = e.board.terrain(u.hex);
    if (($T($get(v, "known")) || !($T(t.get("slum"))) || (e.rng.random() < REPORTED))) {
      $n.append(F(e).setdefault("reports", []), h);
    }
    e.say($fmt("%s feeds on %s at %s (%d of %d).", ["The Count", $get(v, "name"), where(e, u.hex), $get(v, "n"), DIES]), "count");
    if (($get(v, "n") >= DIES)) {
      die(e, h);
    }
    return null;
  };
  $M.feed = feed;
  die = (e, h) => {
    let v;
    v = $get(victims(e), h);
    $set(v, "dead", true);
    e.say($fmt1("%s dies, and will rise at dusk.", $get(v, "name")), "count");
    if ($T($get(v, "known"))) {
      e.say($fmt1("%s is dead. Unless someone watches by her tonight, she will rise.", $get(v, "name")), "band");
    }
    return null;
  };
  $M.die = die;
  visit_mina = (e, u) => {
    let m;
    u.mp = 0;
    $set(F(e), "fed", true);
    $set(F(e), "taint", (taint(e) + 1));
    $set(F(e), "mina_hex", hid(mina(e).hex));
    m = mina(e);
    e.say($fmt("The Count comes to Mina Harker in the night, at %s, and makes her drink his blood (%d of %d).", [where(e, m.hex), taint(e), TAINT]));
    $n.append(e.events, ["popup", m.hex, "the Count!", "#ff8080"]);
    $n.append(e.events, ["sound", "lose"]);
    if ((taint(e) >= TAINT)) {
      e.finish("count", "Mina Harker is the Count's now, body and soul, and through her he knows everything the hunters do. The Count wins.");
    }
    return null;
  };
  $M.visit_mina = visit_mina;
  ship = $f((e, u, key) => {
    let kind, dest, here, new$;
    {
      const $55 = $n.split(key, ":", 1);
      const $56 = $u($55);
      kind = $56[0];
      dest = $56[1];
    }
    here = hid(u.hex);
    $set(F(e), "shipped", true);
    if ((kind === "box")) {
      { const $57 = boxes(e), $58 = here; $set($57, $58, ($get($57, $58) - 1)); }
      $set(boxes(e), dest, (boxes(e).get(dest, 0) + 1));
    }
    new$ = !$in(dest, marks(e));
    if ($T(new$)) {
      $n.append(marks(e), dest);
    }
    if (($in(dest, known_real(e)) && (kind === "crate"))) {
    }
    e.say($fmt("The carters take %s from %s to %s.", [((kind === "box") ? "a box of earth" : "an empty crate"), site_name(here), site_name(dest)]), "count");
    e.say($fmt1("Carters were seen delivering a great box at %s.", site_name(dest)), "band");
    if ($T(new$)) {
      $n.append(e.events, ["popup", parse(dest), "a crate", "#e0c080"]);
    }
    return null;
  }, ["e", "u", "key"]);
  $M.ship = ship;
  search = (e, u) => {
    let h, n;
    spent(u);
    h = hid(u.hex);
    n = $n.pop(boxes(e), h, 0);
    if ($in(h, marks(e))) {
      $n.remove(marks(e), h);
    }
    if ($in(h, known_real(e))) {
      $n.remove(known_real(e), h);
    }
    if ($T(n)) {
      e.say($fmt("%s finds %d box%s of earth at %s and sterilises %s with the Host.", [u.long, n, ((n === 1) ? "" : "es"), where(e, u.hex), ((n === 1) ? "it" : "them")]));
      $n.append(e.events, ["popup", u.hex, $fmt1("%d sterilised", n), "#ffffff"]);
      $n.append(e.events, ["sound", "bugle"]);
      $set(F(e), "sterilised", $add(F(e).get("sterilised", 0), n));
    } else {
      e.say($fmt("%s searches %s: nothing but an empty crate.", [u.long, where(e, u.hex)]));
      $n.append(e.events, ["popup", u.hex, "empty", "#c0c0c0"]);
    }
    belief_remove(e, [u.hex]);
    return null;
  };
  $M.search = search;
  transfuse = (e, u) => {
    let h, v, donors, n, who;
    spent(u);
    h = hid(u.hex);
    v = $get(victims(e), h);
    $n.append(F(e).setdefault("transfused", []), h);
    donors = (($59) => {
      const $r = [];
      let x;
      for (const $60 of $59) {
        x = $60;
        if (!(((x !== u) && (x.kind === "hunter") && (x.id !== "mina")))) continue;
        $r.push(x);
      }
      return $r;
    })(e.at(u.hex, "band"));
    n = ($T(donors) ? 2 : 1);
    { const $61 = v, $62 = "n"; $set($61, $62, ($get($61, $62) - n)); }
    who = ($T(donors) ? $fmt1(" with blood from %s", $get(donors, 0).long) : "");
    if (($get(v, "n") <= 0)) {
      $del(victims(e), h);
      e.say($fmt("%s gives %s a transfusion%s. She will live.", [u.long, $get(v, "name"), who]));
      $n.append(e.events, ["popup", u.hex, "saved", "#a0ffa0"]);
    } else {
      e.say($fmt("%s gives %s a transfusion%s; she is a little stronger.", [u.long, $get(v, "name"), who]));
    }
    return null;
  };
  $M.transfuse = transfuse;
  hypnotise = (e, u) => {
    let h, name, t;
    spent(u);
    $set(F(e), "hypnotised", true);
    h = count_hex(e);
    if ((h == null)) {
      return null;
    }
    name = $get(DISTRICT_OF, h);
    t = e.board.terrain_name(h);
    $set(F(e), "district", name);
    e.say($fmt("In her trance Mina whispers: \"I hear %s.\" He is somewhere in %s.", [SOUNDS.get(t, "nothing"), name]), "band");
    e.say($fmt1("Van Helsing hypnotises Mina: she can tell them you are in %s.", name), "count");
    belief_keep(e, district_hexes(name));
    return null;
  };
  $M.hypnotise = hypnotise;
  carters = (e, u) => {
    let unk, h;
    spent(u);
    $set(F(e), "asked", true);
    unk = (($63) => {
      const $r = [];
      let h;
      for (const $64 of $63) {
        h = $64;
        if (!(!$in(h, known_real(e)))) continue;
        $r.push(h);
      }
      return $r;
    })(marks(e));
    if (!$T(unk)) {
      e.say("The carters have nothing more to tell.", "band");
      return null;
    }
    h = e.rng.choice($b.sorted(unk, null, null));
    if ($T(boxes(e).get(h))) {
      $n.append(known_real(e), h);
      e.say($fmt1("The carters' books show heavy boxes of earth delivered to %s.", site_name(h)), "band");
      e.say($fmt1("Jonathan Harker has traced your boxes at %s.", site_name(h)), "count");
      $n.append(e.events, ["popup", parse(h), "earth!", "#ff8060"]);
    } else {
      $n.remove(marks(e), h);
      e.say($fmt1("The carters' books show only an empty crate went to %s.", site_name(h)), "band");
    }
    return null;
  };
  $M.carters = carters;
  belief = (e) => {
    return (($65) => {
      const $r = [];
      let h;
      for (const $66 of $65) {
        h = $66;
        $r.push(parse(h));
      }
      return $r;
    })(F(e).get("P", []));
  };
  $M.belief = belief;
  set_belief = (e, hexes) => {
    $set(F(e), "P", $b.sorted((($67) => {
      const $r = new $S();
      let h;
      for (const $68 of $67) {
        h = $68;
        $r.add(hid(h));
      }
      return $r;
    })(hexes), null, null));
    return null;
  };
  $M.set_belief = set_belief;
  belief_remove = (e, hexes) => {
    let gone;
    gone = (($69) => {
      const $r = new $S();
      let h;
      for (const $70 of $69) {
        h = $70;
        $r.add(hid(h));
      }
      return $r;
    })(hexes);
    $set(F(e), "P", (($71) => {
      const $r = [];
      let h;
      for (const $72 of $71) {
        h = $72;
        if (!(!$in(h, gone))) continue;
        $r.push(h);
      }
      return $r;
    })(F(e).get("P", [])));
    return null;
  };
  $M.belief_remove = belief_remove;
  belief_keep = (e, hexes) => {
    let keep, left;
    keep = (($73) => {
      const $r = new $S();
      let h;
      for (const $74 of $73) {
        h = $74;
        $r.add(hid(h));
      }
      return $r;
    })(hexes);
    left = (($75) => {
      const $r = [];
      let h;
      for (const $76 of $75) {
        h = $76;
        if (!$in(h, keep)) continue;
        $r.push(h);
      }
      return $r;
    })(F(e).get("P", []));
    $set(F(e), "P", ($T(left) ? left : $b.sorted(keep, null, null)));
    return null;
  };
  $M.belief_keep = belief_keep;
  update_belief = (e) => {
    let block, P, new$, h, reach, rep, start, w, r, near, mh;
    if (!($T(count_alive(e)))) {
      $set(F(e), "P", []);
      return null;
    }
    if (($T(shown(e)) && $T($attr(count(e), "alive")))) {
      set_belief(e, [count(e).hex]);
      return null;
    }
    block = $bits("|", (($77) => {
      const $r = new $S();
      let u;
      for (const $78 of $77) {
        u = $78;
        if (!((u.kind === "hunter"))) continue;
        $r.add(u.hex);
      }
      return $r;
    })(e.alive("band")), (($79) => {
      const $r = new $S();
      let u;
      for (const $80 of $79) {
        u = $80;
        $r.add(u.hex);
      }
      return $r;
    })(brides(e)));
    P = $or(belief(e), () => (($81) => {
      const $r = [];
      let h;
      for (const $82 of $81) {
        h = $82;
        $r.push(parse(h));
      }
      return $r;
    })(marks(e)));
    if ($T(night(e))) {
      reach = flood(e, P, $get(BAT, "m"), "bat", block);
    } else {
      rep = (($83) => {
        const $r = [];
        let h;
        for (const $84 of $83) {
          h = $84;
          $r.push(h);
        }
        return $r;
      })(F(e).get("heard", []));
      start = ($T(rep) ? (($85) => {
        const $r = [];
        let h;
        for (const $86 of $85) {
          h = $86;
          $r.push(parse(h));
        }
        return $r;
      })(rep) : P);
      reach = flood(e, start, $get(DAY, "m"), "foot", block);
    }
    new$ = new $S(reach);
    for (const $87 of F(e).get("watch", [])) {
      h = $87;
      w = parse(h);
      new$ = $sub(new$, $bits("|", new $S([w]), new $S(neighbours(w))));
    }
    if ($T(night(e))) {
      r = F(e).get("raves");
      near = (($88) => {
        const $r = new $S();
        let h;
        for (const $89 of $88) {
          h = $89;
          if (!((distance(h, parse(ASYLUM)) <= 3))) continue;
          $r.add(h);
        }
        return $r;
      })(new$);
      if ((r === true)) {
        new$ = $bits("&=", new$, near);
      } else if ((r === false)) {
        new$ = $sub(new$, near);
      }
      mh = F(e).get("mina_hex");
      if ($T(mh)) {
        new$ = $bits("&=", new$, new $S(neighbours(parse(mh))));
      }
    } else {
      new$ = $bits("&=", new$, (($90) => {
        const $r = new $S();
        let h;
        for (const $91 of $90) {
          h = $91;
          $r.add(parse(h));
        }
        return $r;
      })(marks(e)));
    }
    if (!$T(new$)) {
      new$ = (!($T(night(e))) ? (($92) => {
        const $r = new $S();
        let h;
        for (const $93 of $92) {
          h = $93;
          $r.add(parse(h));
        }
        return $r;
      })(marks(e)) : new $S(reach));
    }
    set_belief(e, new$);
    return null;
  };
  $M.update_belief = update_belief;
  SETUP = (e) => {
    let hid_, name, long, a, d, steps, sym, at, sites, real, left, i, h, dummies, start, n;
    for (const $94 of HUNTERS) {
      const $95 = $u($94);
      hid_ = $95[0];
      name = $95[1];
      long = $95[2];
      a = $95[3];
      d = $95[4];
      steps = $95[5];
      sym = $95[6];
      at = $95[7];
      e.spawn($d(["id", hid_, "name", name, "long", long, "side", "band", "type", "hunter", "a", a, "d", d, "m", HUNTER_M, "steps", steps, "symbol", sym, "hex", at, "size", "", "formation", "Van Helsing's band"]));
    }
    e.spawn($d(["id", "renfield", "name", "RENFIELD", "long", "R. M. Renfield", "side", "band", "type", "madman", "a", 0, "d", 1, "m", 0, "steps", 1, "hex", ASYLUM, "size", "", "formation", "Dr Seward's patient"]));
    e.spawn($d(["id", "lucy", "name", "LUCY", "long", "Lucy Westenra, undead", "side", "count", "type", "bride", "a", $get(BRIDE_NIGHT, "a"), "d", $get(BRIDE_NIGHT, "d"), "m", $get(BRIDE_NIGHT, "m"), "steps", 1, "hex", TOMB, "size", "", "formation", "The Bloofer Lady"]));
    sites = (($96) => {
      const $r = [];
      let h;
      for (const $97 of $96) {
        h = $97;
        if (!(!$eq(h, TOMB))) continue;
        $r.push(h);
      }
      return $r;
    })(SITE_HEXES);
    real = e.rng.sample(sites, REAL_SITES);
    left = BOXES;
    { let $98n = 0; for (const $98 of real) {
      i = $98n++;
      h = $98;
      n = ((i === ($b.len(real) - 1)) ? left : Math.max(1, (Math.floor(BOXES / REAL_SITES) + e.rng.randint(-1, 1))));
      $set(boxes(e), h, n);
      left = (left - n);
    } }
    dummies = e.rng.sample((($99) => {
      const $r = [];
      let h;
      for (const $100 of $99) {
        h = $100;
        if (!(!$in(h, real))) continue;
        $r.push(h);
      }
      return $r;
    })(sites), DUMMIES);
    $set(F(e), "marks", $b.sorted($add(real, dummies), null, null));
    start = e.rng.choice(real);
    e.spawn($d(["id", "count", "name", "DRACULA", "long", "Count Dracula", "side", "count", "type", "vampire", "a", $get(NIGHT, "a"), "d", $get(NIGHT, "d"), "m", $get(NIGHT, "m"), "steps", COUNT_STEPS, "hex", start, "size", "", "formation", "The Count"]));
    $set(F(e), "at", start);
    $set(F(e), "P", $b.sorted($get(F(e), "marks"), null, null));
    $set(F(e), "form", "man");
    return null;
  };
  $M.SETUP = SETUP;
  watchers = (e) => {
    return (($101) => {
      const $r = [];
      let u;
      for (const $102 of $101) {
        u = $102;
        if (!(((u.kind === "hunter") && (u.id !== "mina") && !$T(u.moved)))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("band"));
  };
  $M.watchers = watchers;
  ON_TURN = (e, side) => {
    if ((side === "count")) {
      count_turn(e);
    } else {
      band_turn(e);
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  count_turn = (e) => {
    let f, u;
    f = F(e);
    u = count(e);
    if (($T(count_alive(e)) && !($T($attr(u, "alive"))))) {
      u.status = "map";
      u.hex = parse($get(f, "at"));
      e.changed();
    }
    $set(f, "shown", false);
    $set(f, "watch", (($103) => {
      const $r = [];
      let w;
      for (const $104 of $103) {
        w = $104;
        $r.push(hid(w.hex));
      }
      return $r;
    })(watchers(e)));
    $set(f, "mina_hex", null);
    $set(f, "raves", null);
    $set(f, "heard", []);
    $set(f, "district", null);
    if ($T(night(e))) {
      dusk(e);
    } else {
      dawn(e);
    }
    return null;
  };
  $M.count_turn = count_turn;
  dusk = (e) => {
    let f, u, b, h, v;
    f = F(e);
    if ((e.turn > 1)) {
      e.say("Night falls over London.");
    }
    u = count(e);
    if (($T($n.pop(f, "slept", false)) && $lt(u.steps, u.max_steps))) {
      u.steps = (u.steps + 1);
      e.say("The Count wakes on his earth, stronger.", "count");
    }
    set_form(e, "man");
    $set(f, "fed", false);
    for (const $105 of brides(e)) {
      b = $105;
      set_stats(b, BRIDE_NIGHT);
    }
    for (const $106 of $b.sorted(victims(e).items(), null, null)) {
      const $107 = $u($106);
      h = $107[0];
      v = $107[1];
      if (!($T(v.get("dead")))) {
        continue;
      }
      $del(victims(e), h);
      if ($T(e.at(parse(h), "band"))) {
        e.say($fmt("At dusk the hunters at %s drive a stake through the heart of %s before she can rise.", [where(e, parse(h)), $get(v, "name")]));
        continue;
      }
      rise(e, parse(h), $get(v, "name"));
    }
    return null;
  };
  $M.dusk = dusk;
  rise = (e, h, name) => {
    let f, b;
    f = F(e);
    $set(f, "risen", (f.get("risen", 0) + 1));
    b = e.spawn($d(["id", $fmt1("bride%d", $get(f, "risen")), "name", $n.upper($get($n.split(name), -1)), "long", $fmt1("%s, undead", name), "side", "count", "type", "bride", "a", $get(BRIDE_NIGHT, "a"), "d", $get(BRIDE_NIGHT, "d"), "m", $get(BRIDE_NIGHT, "m"), "steps", 1, "hex", hid(h), "size", "", "formation", "One of his brides"]));
    b.mp = b.max_mp;
    e.say($fmt("%s rises from her coffin at %s, one of the undead.", [name, where(e, h)]));
    $n.append(e.events, ["popup", h, "she rises", "#ff6080"]);
    $n.append(e.events, ["music", "rise"]);
    check_brood(e);
    return null;
  };
  $M.rise = rise;
  check_brood = (e) => {
    if ((($b.len(brides(e)) >= BROOD) && !$T(e.over))) {
      e.finish("count", $fmt1("%d brides of the Count walk London by night. His new brood is established; he wins.", $b.len(brides(e))));
    }
    return null;
  };
  $M.check_brood = check_brood;
  dawn = (e) => {
    let f, u, b, h, v;
    f = F(e);
    e.say("Dawn.");
    u = count(e);
    if (!($T(f.get("fed")))) {
      $set(f, "hunger", (f.get("hunger", 0) + 1));
      if ((($get(f, "hunger") >= HUNGER) && (u.steps > 1))) {
        u.steps = (u.steps - 1);
        e.say("The Count has not fed, and weakens.", "count");
      }
    } else {
      $set(f, "hunger", 0);
    }
    set_form(e, "man");
    set_stats(u, DAY);
    u.mp = u.max_mp;
    $set(f, "shipped", false);
    for (const $108 of brides(e)) {
      b = $108;
      set_stats(b, BRIDE_DAY);
    }
    for (const $109 of $b.sorted(victims(e).items(), null, null)) {
      const $110 = $u($109);
      h = $110[0];
      v = $110[1];
      if ($T(v.get("dead"))) {
        continue;
      }
      if ($T(e.at(parse(h), "band"))) {
        continue;
      }
      if ((e.rng.random() < DECLINE)) {
        { const $111 = v, $112 = "n"; $set($111, $112, ($get($111, $112) + 1)); }
        if ($T($get(v, "known"))) {
          e.say($fmt1("%s is weaker this morning.", $get(v, "name")), "band");
        }
        if (($get(v, "n") >= DIES)) {
          die(e, h);
        }
      }
    }
    if (((total_boxes(e) <= 0) && $T(count_alive(e)))) {
      e.finish("band", "Every box of the Count's earth in London is sterilised. He flees for Transylvania with nowhere to rest; the hunters have driven him out, and will follow.");
    }
    return null;
  };
  $M.dawn = dawn;
  band_turn = (e) => {
    let f, u, h, show, heard, rf, v, w;
    f = F(e);
    u = count(e);
    $set(f, "transfused", []);
    $set(f, "hypnotised", false);
    $set(f, "asked", false);
    for (const $113 of hunters(e)) {
      h = $113;
      {
        const $114 = ($T(night(e)) ? HUNTER_M : CAB_M);
        $set(h.spec, "m", $114);
        h.max_mp = $114;
      }
    }
    if (($T(count_alive(e)) && $T($attr(u, "alive")))) {
      $set(f, "at", hid(u.hex));
      show = $or(shown(e), () => u.attacked);
      if (!$T(show)) {
        for (const $115 of f.get("watch", [])) {
          h = $115;
          if ((distance(parse(h), u.hex) <= 1)) {
            w = (($116) => {
              let x;
              for (const $117 of $116) {
                x = $117;
                if (!((x.kind === "hunter"))) continue;
                return x;
              }
              return null;
            })(e.at(parse(h), "band"));
            if ($T(w)) {
              e.say($fmt("%s, keeping watch, sees a tall figure in the dark at %s.", [w.long, where(e, u.hex)]));
            }
            show = true;
            break;
          }
        }
      }
      if ($T(night(e))) {
        rf = e.units.get("renfield");
        if (($T(rf) && $T($attr(rf, "alive")))) {
          $set(f, "raves", (distance(u.hex, rf.hex) <= 3));
          if ($T($get(f, "raves"))) {
            e.say("Renfield raves in his cell: \"The Master is near! He is coming!\"", "band");
          }
        }
        $set(f, "asleep", false);
      } else if ($T(boxes(e).get(hid(u.hex)))) {
        $set(f, "asleep", true);
        $set(f, "slept", true);
      } else {
        $set(f, "asleep", false);
        $set(f, "slept", false);
        show = true;
        e.say($fmt1("A tall thin man in a straw hat is seen by daylight, at %s.", where(e, u.hex)));
        if ((u.steps > 1)) {
          u.steps = (u.steps - 1);
          e.say("Away from his earth, the day saps the Count's strength.", "count");
        }
      }
      if ($T(show)) {
        $set(f, "shown", true);
        e.say($fmt1("The Count is at %s!", where(e, u.hex)));
        $n.append(e.events, ["popup", u.hex, "the Count", "#ff6060"]);
      } else {
        u.status = "gone";
        u.hex = null;
        e.changed();
      }
    }
    if (!($T(night(e)))) {
      heard = [];
      for (const $118 of $n.pop(f, "reports", [])) {
        h = $118;
        v = victims(e).get(h);
        if ((v == null)) {
          continue;
        }
        if ($T($get(v, "known"))) {
          e.say($fmt("%s was visited again in the night, at %s.", [$get(v, "name"), where(e, parse(h))]));
        } else {
          e.say($fmt("The morning papers: %s found pale and weak at %s, with two little wounds in her throat.", [$get(v, "name"), where(e, parse(h))]));
        }
        $set(v, "known", true);
        $n.append(e.events, ["popup", parse(h), "a victim", "#ff9090"]);
        $n.append(heard, h);
      }
      $set(f, "heard", heard);
    }
    update_belief(e);
    $set(f, "heard", []);
    return null;
  };
  $M.band_turn = band_turn;
  END_WARNING = (e) => {
    let u;
    u = count(e);
    if (((e.side !== "count") || !$T(e.moving) || $T(night(e)) || !($T($attr(u, "alive"))) || $T(boxes(e).get(hid(u.hex))))) {
      return null;
    }
    return "The Count is not on a box of his earth. If the day ends with him here he will be seen by the hunters, lose a step and not heal tonight.";
  };
  $M.END_WARNING = END_WARNING;
  ON_MOVE = (e, u, path) => {
    let c, at, i, stop, asleep;
    if (((u.side !== "band") || (e.side !== "band"))) {
      return null;
    }
    c = count(e);
    if (($T(count_alive(e)) && !($T($attr(c, "alive"))) && $T(F(e).get("at")))) {
      at = parse($get(F(e), "at"));
      if ($in(at, $slice(path, 1))) {
        i = $n.index(path, at);
        stop = $get(path, (i - 1));
        u.hex = stop;
        u.mp = 0;
        c.status = "map";
        c.hex = at;
        $set(F(e), "shown", true);
        e.changed();
        asleep = $and(F(e).get("asleep"), () => !($T(night(e))));
        e.say($fmt("%s comes upon the Count at %s%s!", [u.long, where(e, at), ($T(asleep) ? ", asleep in his box of earth" : "")]));
        $n.append(e.events, ["popup", at, "the Count!", "#ff6060"]);
        $n.append(e.events, ["sound", "boom"]);
        path = $slice(path, null, i);
      }
    }
    belief_remove(e, path);
    return null;
  };
  $M.ON_MOVE = ON_MOVE;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "count")) {
      $set(F(e), "dead", true);
      $n.append(e.events, ["music", "stake"]);
      e.finish("band", "Jonathan's knife and Quincey's Bowie knife go home, and the Count crumbles into dust. The hunters win.");
      return null;
    }
    if ((u.kind === "bride")) {
      $set(F(e), "staked", (F(e).get("staked", 0) + 1));
      $n.append(e.events, ["music", "stake"]);
      return null;
    }
    if (((u.side === "band") && (u.kind === "hunter"))) {
      $n.append(e.events, ["music", "rise"]);
      if (!($T($K(hunters, null, [e], {mina: false})))) {
        e.finish("count", "There is no one left to hunt the Count. London is his.");
      }
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  ON_END_TURN = (e) => {
    check_brood(e);
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  VICTORY = (e) => {
    let n;
    n = total_boxes(e);
    return ["count", $fmt("A week has passed and the Count is still in London, with %d box%s of earth to rest on. He wins.", [n, ((n === 1) ? "" : "es")])];
  };
  $M.VICTORY = VICTORY;
  SCORE = (e, side) => {
    if ((side === "count")) {
      return ((($b.len(brides(e)) * 3) + $mul(taint(e), 3)) + total_boxes(e));
    }
    return $add(F(e).get("sterilised", 0), $mul(3, F(e).get("staked", 0)));
  };
  $M.SCORE = SCORE;
  Referee = $class("Referee", ai.AI, {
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
        self.done = new $S();
        self.plan = $d([]);
      }
      if ($T(e.moving)) {
        if ((self.side === "count")) {
          return self.count_move();
        }
        return self.band_move();
      }
      return self.fight();
    },
    choose_advance: function (result) {
      const self = this;
      return [];
    },
    hunter_hexes: function () {
      const self = this;
      return (($119) => {
        const $r = [];
        let u;
        for (const $120 of $119) {
          u = $120;
          if (!((u.kind === "hunter"))) continue;
          $r.push(u.hex);
        }
        return $r;
      })(self.e.alive("band"));
    },
    site_risk: function (s) {
      const self = this;
      let e, r, h, P, d;
      e = self.e;
      r = 0.0;
      for (const $121 of self.hunter_hexes()) {
        h = $121;
        d = distance(h, s);
        r = (r + Math.pow(Math.max(0.0, (((CAB_M + 3) - d) / (CAB_M + 1.0))), 2));
      }
      if ($in(hid(s), known_real(e))) {
        r = (r + 0.8);
      }
      P = F(e).get("P", []);
      if (($in(hid(s), P) && $T(P))) {
        r = (r + (3.0 / $b.len(P)));
      }
      return r;
    },
    real_sites: function () {
      const self = this;
      return (($122) => {
        const $r = [];
        let h, n;
        for (const $123 of $122) {
          const $124 = $u($123);
          h = $124[0];
          n = $124[1];
          if (!((n > 0))) continue;
          $r.push(parse(h));
        }
        return $r;
      })(boxes(self.e).items());
    },
    refuge: function (h) {
      const self = this;
      let best, reach, s, r;
      best = null;
      reach = flood(self.e, [h], $get(DAY, "m"), "foot", new $S(self.hunter_hexes()));
      for (const $125 of self.real_sites()) {
        s = $125;
        if ($in(s, reach)) {
          r = self.site_risk(s);
          if (((best == null) || $lt(r, best))) {
            best = r;
          }
        }
      }
      return best;
    },
    danger: function (h) {
      const self = this;
      return $b.sum((($126) => {
        const $r = [];
        let x;
        for (const $127 of $126) {
          x = $127;
          if (!((distance(x, h) <= 7))) continue;
          $r.push(1);
        }
        return $r;
      })(self.hunter_hexes()));
    },
    spotted: function (h) {
      const self = this;
      return (($128) => {
        let w;
        for (const $129 of $128) {
          w = $129;
          if ((distance(parse(w), h) <= 1)) return true;
        }
        return false;
      })(F(self.e).get("watch", []));
    },
    night_value: function (h, mode) {
      const self = this;
      let e, ref, v, vic, hunger, val, t, rep, near, m, best, n, us, dfn, vh, ratio;
      e = self.e;
      ref = self.refuge(h);
      v = ((ref == null) ? -30.0 : $mul(-6.0, ref));
      if ($T(self.spotted(h))) {
        v = (v - (10 + $mul(2, self.danger(h))));
      }
      if (((mode === "feed") && $T(feedable(e, h)))) {
        vic = victims(e).get(hid(h));
        if (($T(vic) && $T(vic.get("dead")))) {
          return null;
        }
        hunger = F(e).get("hunger", 0);
        val = (7 + $mul(3, hunger));
        if ($T(vic)) {
          val = (val + $mul(5, $get(vic, "n")));
        }
        t = e.board.terrain(h);
        rep = (($T(vic) && $T($get(vic, "known"))) ? 0.0 : ($T(t.get("slum")) ? REPORTED : 1.0));
        near = (($130) => {
          const $r = [];
          let s;
          for (const $131 of $130) {
            s = $131;
            if (!((distance(s, h) <= 3))) continue;
            $r.push(s);
          }
          return $r;
        })(self.real_sites());
        val = (val - (rep * (($b.len(near) <= 1) ? 6.0 : 3.0)));
        v = (v + val);
      } else if ((mode === "mina")) {
        m = mina(e);
        if ((!$T(m) || (distance(m.hex, h) !== 1))) {
          return null;
        }
        if ($T((($132) => {
          const $r = [];
          let x;
          for (const $133 of $132) {
            x = $133;
            if (!(((x !== m) && (x.kind === "hunter")))) continue;
            $r.push(x);
          }
          return $r;
        })(e.at(m.hex, "band")))) {
          return null;
        }
        v = (v + (40 + $mul(15, taint(e))));
      } else if ((mode === "attack")) {
        best = null;
        for (const $134 of neighbours(h)) {
          n = $134;
          us = (($135) => {
            const $r = [];
            let x;
            for (const $136 of $135) {
              x = $136;
              $r.push(x);
            }
            return $r;
          })(e.at(n, "band"));
          if (!$T(us)) {
            continue;
          }
          dfn = $b.sum((($137) => {
            const $r = [];
            let x;
            for (const $138 of $137) {
              x = $138;
              $r.push(x.defense);
            }
            return $r;
          })(us));
          vh = (($139) => {
            let x;
            for (const $140 of $139) {
              x = $140;
              if ((x.id === "vh")) return true;
            }
            return false;
          })(us);
          ratio = ($get(WOLF, "a") / $max2(1, dfn));
          if (($T(vh) || (ratio < 2))) {
            continue;
          }
          val = ((6 + (4 * ratio)) + ((($141) => {
            let x;
            for (const $142 of $141) {
              x = $142;
              if ((x.id === "mina")) return true;
            }
            return false;
          })(us) ? 8 : 0));
          best = $max2(($T(best) ? best : 0), val);
        }
        if ((best == null)) {
          return null;
        }
        v = (v + ((best - 4) - self.danger(h)));
      } else {
        v = (v + ($T(feedable(e, h)) ? 0.5 : 0.0));
      }
      return v;
    },
    plan_night: function () {
      const self = this;
      let e, u, best, man, cands, h, mode, reach, f, v;
      e = self.e;
      u = count(e);
      best = [-1000000000.0, u.hex, "none", "man"];
      man = $K(e.reachable, e, [u], {mp: $get(NIGHT, "m")});
      cands = $bits("|", new $S(man), new $S([u.hex]));
      for (const $144 of cands) {
        h = $144;
        for (const $145 of ["feed", "mina", "attack", "none"]) {
          mode = $145;
          f = ((mode === "attack") ? "wolf" : "man");
          v = self.night_value(h, mode);
          if ((v == null)) {
            continue;
          }
          v = $iadd(v, self.rng.uniform(0, 1.0));
          if ($gt(v, $get(best, 0))) {
            best = [v, h, mode, f];
          }
        }
      }
      if (((F(e).get("hunger", 0) === 0) && ($get(best, 2) === "none"))) {
        reach = flood(e, [u.hex], $get(BAT, "m"), "bat", $bits("|", new $S(self.hunter_hexes()), (($146) => {
          const $r = new $S();
          let b;
          for (const $147 of $146) {
            b = $147;
            $r.add(b.hex);
          }
          return $r;
        })(brides(e))));
        for (const $148 of reach) {
          h = $148;
          v = self.night_value(h, "none");
          if (((v != null) && ((v + 1.5) > $get(best, 0)))) {
            best = [(v + 1.5), h, "none", "bat"];
          }
        }
      }
      return best;
    },
    count_move: function () {
      const self = this;
      let e, u, v, dest, mode, f, keys, k;
      e = self.e;
      u = count(e);
      if ((!($T(count_alive(e))) || !($T($attr(u, "alive"))))) {
        return self.brides_move();
      }
      if (!$in("count", $attr(self, "plan"))) {
        if ($T(night(e))) {
          $set($attr(self, "plan"), "count", self.plan_night());
        } else {
          $set($attr(self, "plan"), "count", self.plan_day());
        }
      }
      {
        const $149 = $get($attr(self, "plan"), "count");
        const $150 = $u($149);
        v = $150[0];
        dest = $150[1];
        mode = $150[2];
        f = $150[3];
      }
      if (($T(night(e)) && !$eq(form(e), f) && !$T(u.moved))) {
        return ["act", "count", ("form:" + f)];
      }
      if ((!$eq(dest, u.hex) && !$in("count-moved", self.done))) {
        self.done.add("count-moved");
        if ($in(dest, e.reachable(u))) {
          return ["move", "count", dest];
        }
      }
      if (!$in("count-acted", self.done)) {
        self.done.add("count-acted");
        keys = (($151) => {
          const $r = new $S();
          let _, k, why;
          for (const $152 of $151) {
            const $153 = $u($152);
            _ = $153[0];
            k = $153[1];
            why = $153[2];
            if (!(!$T(why))) continue;
            $r.add(k);
          }
          return $r;
        })(e.actions(u));
        if (((mode === "feed") && $in("feed", keys))) {
          return ["act", "count", "feed"];
        }
        if (((mode === "mina") && $in("mina", keys))) {
          return ["act", "count", "mina"];
        }
        if ((mode === "ship")) {
          k = self.ship_choice(keys);
          if ($T(k)) {
            return ["act", "count", k];
          }
        }
      }
      return self.brides_move();
    },
    plan_day: function () {
      const self = this;
      let e, u, reach, best, s, far, r;
      e = self.e;
      u = count(e);
      reach = $dict(e.reachable(u));
      $set(reach, u.hex, [0, null]);
      best = null;
      for (const $154 of self.real_sites()) {
        s = $154;
        if ($in(s, reach)) {
          r = $add($sub(self.site_risk(s), $mul(0.1, $get(boxes(e), hid(s)))), self.rng.uniform(0, 0.3));
          if (((best == null) || $lt(r, $get(best, 0)))) {
            best = [r, s];
          }
        }
      }
      if ($T(best)) {
        return [0, $get(best, 1), "ship", "man"];
      }
      far = $b.max(reach, ((h) => $b.min($or((($155) => {
        const $r = [];
        let x;
        for (const $156 of $155) {
          x = $156;
          $r.push(distance(h, x));
        }
        return $r;
      })(self.hunter_hexes()), () => [99]))), null);
      return [0, far, "none", "man"];
    },
    ship_choice: function (keys) {
      const self = this;
      let e, opts, here, n_here, sites, val;
      e = self.e;
      opts = (($157) => {
        const $r = [];
        let k;
        for (const $158 of $157) {
          k = $158;
          if (!(($n.startswith(k, "box:") || $n.startswith(k, "crate:")))) continue;
          $r.push(k);
        }
        return $r;
      })(keys);
      if (!$T(opts)) {
        return null;
      }
      here = hid(count(e).hex);
      n_here = boxes(e).get(here, 0);
      sites = $b.len(self.real_sites());
      val = (k) => {
        let kind, dest, d, v;
        {
          const $159 = $n.split(k, ":", 1);
          const $160 = $u($159);
          kind = $160[0];
          dest = $160[1];
        }
        d = parse(dest);
        v = $mul(-2.0, self.site_risk(d));
        if ((kind === "box")) {
          v = (v + ((n_here >= 3) ? 3 : ((n_here === 2) ? 1 : -5)));
          v = (v + ((sites < 5) ? 2 : 0));
          v = (v + (!($T(boxes(e).get(dest))) ? 2 : 0));
        } else {
          v = (v + (!$in(dest, marks(e)) ? 2.5 : 0.5));
        }
        return $add(v, self.rng.uniform(0, 0.5));
      };
      return $b.max(opts, val, null);
    },
    brides_move: function () {
      const self = this;
      let e, b, reach, best, h, v, x, n, d, us, dfn;
      e = self.e;
      for (const $161 of brides(e)) {
        b = $161;
        if ($in(b.id, self.done)) {
          continue;
        }
        self.done.add(b.id);
        if ((!($T(night(e))) || (b.mp <= 0))) {
          continue;
        }
        reach = $dict(e.reachable(b));
        $set(reach, b.hex, [0, null]);
        best = null;
        for (const $162 of reach) {
          h = $162;
          if ($T(e.at(h, "band"))) {
            continue;
          }
          v = 0.0;
          for (const $163 of self.hunter_hexes()) {
            x = $163;
            d = distance(x, h);
            if ((d <= (HUNTER_M + 1))) {
              v = (v - 2.5);
            }
          }
          for (const $164 of neighbours(h)) {
            n = $164;
            us = e.at(n, "band");
            if (($T(us) && !((($165) => {
              let x;
              for (const $166 of $165) {
                x = $166;
                if ((x.id === "vh")) return true;
              }
              return false;
            })(us)))) {
              dfn = $b.sum((($167) => {
                const $r = [];
                let x;
                for (const $168 of $167) {
                  x = $168;
                  $r.push(x.defense);
                }
                return $r;
              })(us));
              if ($ge($attr(b, "attack"), $mul(2, dfn))) {
                v = (v + 6);
              }
            }
          }
          v = (v + self.rng.uniform(0, 0.5));
          if (((best == null) || (v > $get(best, 0)))) {
            best = [v, h];
          }
        }
        $set($attr(self, "plan"), b.id, $get(best, 1));
        if (!$eq($get(best, 1), b.hex)) {
          return ["move", b.id, $get(best, 1)];
        }
      }
      return ["end"];
    },
    weights: function () {
      const self = this;
      let P;
      P = belief(self.e);
      return ($T(P) ? (($169) => {
        const $r = new $D();
        let h;
        for (const $170 of $169) {
          h = $170;
          $r.set(h, (1.0 / $b.len(P)));
        }
        return $r;
      })(P) : $d([]));
    },
    band_move: function () {
      const self = this;
      let e, order, uid, u, k, w, reach, best, h, v;
      e = self.e;
      order = ["vh", "quincey", "arthur", "jonathan", "seward", "mina"];
      if (!($T(night(e)))) {
        order = ["jonathan", "quincey", "arthur", "seward", "vh", "mina"];
      }
      if (!$in("claimed", $attr(self, "plan"))) {
        $set($attr(self, "plan"), "claimed", new $S());
      }
      for (const $171 of order) {
        uid = $171;
        u = e.units.get(uid);
        if (((u == null) || !($T($attr(u, "alive"))) || $in(uid, self.done))) {
          continue;
        }
        if (($attr(self, "plan").get(uid) == null)) {
          $set($attr(self, "plan"), uid, "moved");
          if (((u.mp > 0) && !$T(u.attacked))) {
            w = self.weights();
            reach = e.reachable(u);
            best = [(self.band_score(u, u.hex, w) + 1.0), u.hex];
            for (const $172 of reach) {
              h = $172;
              v = $add(self.band_score(u, h, w), self.rng.uniform(0, 0.3));
              if ($gt(v, $get(best, 0))) {
                best = [v, h];
              }
            }
            self.claim(u, $get(best, 1));
            if (!$eq($get(best, 1), u.hex)) {
              return ["move", uid, $get(best, 1)];
            }
          }
        }
        self.done.add(uid);
        k = self.band_action(u);
        if ($T(k)) {
          return ["act", uid, k];
        }
      }
      return ["end"];
    },
    claim: function (u, h) {
      const self = this;
      if ($in(hid(h), marks(self.e))) {
        $get($attr(self, "plan"), "claimed").add(hid(h));
      }
      return null;
    },
    band_action: function (u) {
      const self = this;
      let e, keys, k;
      e = self.e;
      keys = (($173) => {
        const $r = new $S();
        let _, k, why;
        for (const $174 of $173) {
          const $175 = $u($174);
          _ = $175[0];
          k = $175[1];
          why = $175[2];
          if (!(!$T(why))) continue;
          $r.add(k);
        }
        return $r;
      })(e.actions(u));
      for (const $176 of ["hypnotise", "transfuse", "search", "carters"]) {
        k = $176;
        if ($in(k, keys)) {
          return k;
        }
      }
      return null;
    },
    friends_at: function (u, h) {
      const self = this;
      return (($177) => {
        const $r = [];
        let x;
        for (const $178 of $177) {
          x = $178;
          if (!(((x !== u) && (x.kind === "hunter")))) continue;
          $r.push(x);
        }
        return $r;
      })(self.e.at(h, "band"));
    },
    band_score: function (u, h, w) {
      const self = this;
      let e, s, hh, c, here, b, vh_, v, m, d, best, vx, vh, n, val;
      e = self.e;
      s = 0.0;
      hh = hid(h);
      c = count(e);
      here = self.friends_at(u, h);
      if (($T($attr(c, "alive")) && $T(shown(e)))) {
        d = distance(h, c.hex);
        if ($T(night(e))) {
          if (((d === 1) && (u.id !== "mina"))) {
            s = (s + ((($b.len(here) >= 1) || (u.id === "vh")) ? 14 : 4));
          } else if ((d <= 2)) {
            s = (s + 2);
          }
        } else {
          s = (s + (((d === 1) && (u.id !== "mina")) ? 60 : Math.max(0, (30 - $mul(4, d)))));
        }
      }
      for (const $179 of brides(e)) {
        b = $179;
        d = distance(h, b.hex);
        if ($T(night(e))) {
          if (((d === 1) && ($b.len(here) === 0) && (u.id !== "vh"))) {
            s = (s - 6);
          }
        } else if ((u.id !== "mina")) {
          s = (s + ((d === 1) ? 30 : Math.max(0, (20 - $mul(2, d)))));
        }
      }
      if ((!($T(night(e))) || ($b.len(here) >= 1))) {
        best = 0.0;
        for (const $180 of marks(e)) {
          m = $180;
          if ($in(m, $get($attr(self, "plan"), "claimed"))) {
            continue;
          }
          val = ((5 + ($in(m, known_real(e)) ? 8 : 0)) + $mul(45, w.get(parse(m), 0)));
          if ($T(night(e))) {
            val = (val * 0.4);
          }
          d = distance(h, parse(m));
          best = Math.max(best, ((d === 0) ? (val + 3) : ((val * 0.7) / (1 + d))));
        }
        s = (s + best);
      }
      for (const $181 of victims(e).items()) {
        const $182 = $u($181);
        vh_ = $182[0];
        v = $182[1];
        if (!($T($get(v, "known")))) {
          continue;
        }
        vx = parse(vh_);
        d = distance(h, vx);
        if ($T(v.get("dead"))) {
          if (((d === 0) && !($T((($183) => {
            const $r = [];
            let x;
            for (const $184 of $183) {
              x = $184;
              $r.push(x);
            }
            return $r;
          })(here))))) {
            s = (s + 30);
          } else if ((u.id !== "mina")) {
            s = (s + (16.0 / (1 + d)));
          }
          continue;
        }
        if (($in(u.id, DOCTORS) && !($T(night(e))) && !$in(vh_, F(e).get("transfused", [])))) {
          s = (s + ((d === 0) ? (8 + $mul(4, $get(v, "n"))) : ((4 + $mul(2, $get(v, "n"))) / (1 + d))));
        }
        if (($T(night(e)) && (d === 0) && (u.id !== "mina"))) {
          s = (s + (5 + $mul(2, $get(v, "n"))));
        }
      }
      m = mina(e);
      if (((u.id === "vh") && $T(m) && $T(taint(e)) && !($T(F(e).get("hypnotised"))))) {
        s = (s + ($eq(h, m.hex) ? 12 : (4.0 / (1 + distance(h, m.hex)))));
      }
      if ((u.id === "mina")) {
        vh = e.units.get("vh");
        if (($T(vh) && $T($attr(vh, "alive")))) {
          s = (s + ($eq(h, vh.hex) ? 8 : (3.0 / (1 + distance(h, vh.hex)))));
        }
      }
      if (((u.id === "jonathan") && !($T(F(e).get("asked"))) && !($T(night(e))) && $T((($185) => {
        const $r = [];
        let x;
        for (const $186 of $185) {
          x = $186;
          if (!(!$in(x, known_real(e)))) continue;
          $r.push(x);
        }
        return $r;
      })(marks(e))))) {
        s = (s + ($eq(hh, CARTERS) ? 7 : (2.0 / (1 + distance(h, parse(CARTERS))))));
      }
      if ($T(night(e))) {
        n = $b.len(here);
        if ((n === 0)) {
          s = (s - ((u.id === "mina") ? 40 : 10));
        }
        s = (s + (3 * Math.min(n, 3)));
        if ((($187) => {
          let x;
          for (const $188 of $187) {
            x = $188;
            if ((x.id === "vh")) return true;
          }
          return false;
        })(here)) {
          s = (s + 3);
        }
        if (($T(m) && (u.id !== "mina") && $eq(h, m.hex) && ($b.len(here) <= 1))) {
          s = (s + (10 + $mul(4, taint(e))));
        }
      } else {
        s = (s + (0.5 * $b.len(here)));
      }
      if (($eq(h, u.hex) && $T(night(e)))) {
        s = (s + 1.5);
      }
      return s;
    },
    fight: function () {
      const self = this;
      let e, best, target, att, v, _;
      e = self.e;
      best = null;
      for (const $189 of e.targets()) {
        target = $189;
        att = $b.list(e.attackers_for(target));
        if (!$T(att)) {
          continue;
        }
        v = self.attack_value(target, att);
        if (((v != null) && ((best == null) || $gt(v, $get(best, 0))))) {
          best = [v, target, att];
        }
      }
      if (($T(best) && ($get(best, 0) > 0))) {
        {
          const $190 = best;
          const $191 = $u($190);
          _ = $191[0];
          target = $191[1];
          att = $191[2];
        }
        return ["attack", target, (($192) => {
          const $r = [];
          let x;
          for (const $193 of $192) {
            x = $193;
            $r.push(x.id);
          }
          return $r;
        })(att), []];
      }
      return ["end"];
    },
    attack_value: function (target, att) {
      const self = this;
      let e, o, dfn, total, r, lose, kill, hurt;
      e = self.e;
      o = e.odds(target, att);
      if (($get(o, "final") < 0)) {
        return null;
      }
      dfn = (($194) => {
        const $r = [];
        let x;
        for (const $195 of $194) {
          x = $195;
          if (!(!$eq(x.side, self.side))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(target));
      if ((self.side === "band")) {
        if ((($196) => {
          let x;
          for (const $197 of $196) {
            x = $197;
            if ((x.id === "count")) return true;
          }
          return false;
        })(dfn)) {
          { const $198 = 120.0, $199 = 25.0;
            kill = $198;
            hurt = $199;
          }
        } else {
          { const $200 = 25.0, $201 = 25.0;
            kill = $200;
            hurt = $201;
          }
        }
        lose = 9.0;
      } else {
        kill = $b.sum((($202) => {
          const $r = [];
          let x;
          for (const $203 of $202) {
            x = $203;
            $r.push((12 + ((x.id === "mina") ? 10 : 0)));
          }
          return $r;
        })(dfn));
        hurt = 8.0;
        lose = ((($204) => {
          let x;
          for (const $205 of $204) {
            x = $205;
            if ((x.id === "count")) return true;
          }
          return false;
        })(att) ? 16.0 : 6.0);
        if (((($206) => {
          let x;
          for (const $207 of $206) {
            x = $207;
            if ((x.id === "count")) return true;
          }
          return false;
        })(att) && !($T(shown(e))))) {
          lose = (lose + 3);
        }
      }
      total = 0.0;
      for (const $208 of e.outcomes($get(o, "final"))) {
        r = $208;
        if ($T($get(r, "de"))) {
          total = (total + kill);
        } else if ($T($get(r, "d"))) {
          total = (total + $mul(hurt, $get(r, "d")));
        } else if ($T($get(r, "retreat"))) {
          total = (total + 1.0);
        }
        if (($T($get(r, "a")) || $T($get(r, "ae")))) {
          total = (total - lose);
        }
      }
      return (total / $b.len(e.outcomes($get(o, "final"))));
    },
  });
  $M.Referee = Referee;
  AI_CLASS = Referee;
  $M.AI_CLASS = AI_CLASS;
  DRAW_MAP = (g, s) => {
    let e, v, viewer, secret, shown_, x0c, y0c, x1c, y1c, r, dist, k, vic, h, sx, sy, x, y, n, col, u;
    e = g.e;
    v = g.view;
    viewer = g.viewer();
    secret = (viewer !== "band");
    shown_ = new $S(v.visible_hexes());
    {
      const $209 = v.clip();
      const $210 = $u($209);
      x0c = $210[0];
      y0c = $210[1];
      x1c = $210[2];
      y1c = $210[3];
    }
    s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
    r = Math.max(3, Math.floor(v.geo.dy / 5));
    dist = F(e).get("district");
    if (($T(dist) && (viewer !== "count"))) {
      for (const $211 of district_hexes(dist)) {
        h = $211;
        if ($in(h, shown_)) {
          v.outline(s, h, rgb("#c0a0ff"), 1);
        }
      }
    }
    for (const $212 of marks(e)) {
      k = $212;
      h = parse(k);
      if (!$in(h, shown_)) {
        continue;
      }
      {
        const $213 = v.to_screen(h);
        const $214 = $u($213);
        sx = $214[0];
        sy = $214[1];
      }
      { const $215 = $b.int($add(sx, $mul(v.geo.dx, 0.28))), $216 = $b.int($sub(sy, $mul(v.geo.dy, 0.3)));
        x = $215;
        y = $216;
      }
      n = boxes(e).get(k, 0);
      col = rgb("#c09048");
      s.rect((x - r), ((y - r) + 1), (2 * r), ((2 * r) - 2), rgb("#2a1a0a"));
      s.rect(((x - r) + 1), ((y - r) + 2), ((2 * r) - 2), ((2 * r) - 4), col);
      s.line(((x - r) + 1), y, ((x + r) - 2), y, rgb("#5a3a1a"));
      if ($T(secret)) {
        if ($T(n)) {
          $K(s.text, s, [x, (y - 5), $b.str(n), [255, 255, 255]], {align: "center"});
        }
      } else if ($in(k, known_real(e))) {
        $K(s.text, s, [x, (y - 5), "!", [255, 90, 60]], {align: "center"});
      } else {
        $K(s.text, s, [x, (y - 5), "?", [40, 24, 8]], {align: "center"});
      }
    }
    for (const $220 of victims(e).items()) {
      const $221 = $u($220);
      k = $221[0];
      vic = $221[1];
      if (!(($T(secret) || $T($get(vic, "known"))))) {
        continue;
      }
      h = parse(k);
      if (!$in(h, shown_)) {
        continue;
      }
      {
        const $222 = v.to_screen(h);
        const $223 = $u($222);
        sx = $223[0];
        sy = $223[1];
      }
      { const $224 = $b.int($sub(sx, $mul(v.geo.dx, 0.3))), $225 = $b.int($sub(sy, $mul(v.geo.dy, 0.3)));
        x = $224;
        y = $225;
      }
      col = ($T(vic.get("dead")) ? rgb("#202020") : rgb("#c01020"));
      s.rect(((x - r) + 1), ((y - r) + 1), ((2 * r) - 2), ((2 * r) - 2), col);
      s.frame(((x - r) + 1), ((y - r) + 1), ((2 * r) - 2), ((2 * r) - 2), rgb("#ffd0d0"));
      $K(s.text, s, [x, (y - 5), ($T(vic.get("dead")) ? "+" : $b.str($get(vic, "n"))), [255, 255, 255]], {align: "center"});
    }
    s.set_clip();
    if (($T(secret) && (viewer != null))) {
      u = count(e);
      if (($T($attr(u, "alive")) && $in(u.hex, shown_) && !($T(shown(e))))) {
        v.outline(s, u.hex, rgb("#ff4040"), 2);
      }
    }
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  Hunt = $class("Hunt", grognard.Widget, {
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
        const $227 = r;
        const $228 = $u($227);
        x = $228[0];
        y = $228[1];
        w = $228[2];
        h = $228[3];
      }
      panel(g, s, r, "The hunt");
      e = g.e;
      viewer = g.viewer();
      yy = (y + 13);
      rows = [[($T(night(e)) ? "#202040" : "#e0d080"), ($T(night(e)) ? "Night" : "Day"), $b.str(($T(night(e)) ? (Math.floor(e.turn / 2) + 1) : Math.floor(e.turn / 2)))], ["#c04060", "Brood", $b.str($b.len(brides(e)))], ["#e0c0c0", "Mina", $b.str(taint(e))], ["#c09048", "Crates", $b.str($b.len(marks(e)))], ["#ffffff", "Burnt", $b.str(F(e).get("sterilised", 0))]];
      if ((viewer !== "band")) {
        $n.append(rows, ["#6a1424", "Earth", $b.str(total_boxes(e))]);
        $n.append(rows, ["#6a1424", "Unfed", $b.str(F(e).get("hunger", 0))]);
      } else {
        $n.append(rows, ["#c01020", "Prey", $b.str($b.len((($229) => {
          const $r = [];
          let v;
          for (const $230 of $229) {
            v = $230;
            if (!($T($get(v, "known")))) continue;
            $r.push(v);
          }
          return $r;
        })(victims(e).values())))]);
      }
      for (const $231 of rows) {
        const $232 = $u($231);
        col = $232[0];
        label = $232[1];
        val = $232[2];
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
  Hunt = grognard.widget("hunt")(Hunt);
  $M.Hunt = Hunt;
  Orders = $class("Orders", widgets.Orders, {
    width: function (g, h) {
      const self = this;
      return 236;
    },
  });
  Orders = grognard.widget("deeds")(Orders);
  $M.Orders = Orders;
  PANELS = $d(["right", ["date", "hunt", "phase", "minimap", "scroll"], "bottom", ["unit", "deeds", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#120c10", "panel", "#241a20", "light", "#6a5060", "dark", "#040204", "accent", "#e0b0a0", "button", "#3a2a30", "button_hi", "#8a6a74", "button_lo", "#120c10", "red", "#c03020"]);
  $M.CHROME = CHROME;
  HELP = ["THE COUNT is never seen unless he shows himself: when a hunter walks into his hex (the hunter stops next to him), when he fights, when a hunter standing watch sees him pass next door, or when he is caught away from his earth by day. Where he was last seen is drawn faintly. The panel on the right counts the nights and days (seven of each), the brood (three wins it for the Count), Mina's visits (three), the crates, the boxes burnt and the victims.", "NIGHT AND DAY. Turns alternate, from the night of 1 October to the eighth day. By night the Count moves 6, as a man (who may feed), a wolf (who fights hard), a bat (who flies 9) or a mist (who can't be fought); choose before he moves. By day he walks 3, weak, and must end the day on a box of his earth, where he sleeps and heals; caught elsewhere he is seen, and loses a step. Unfed for two nights, he weakens.", "FEEDING. A bite in houses, mansions or slums makes a victim (red, with her bites). She sickens at dawn unless a hunter is with her, and at three dies; the next dusk she rises as a bride unless a hunter stands in her room. The morning papers report each bite, except in the slums, where only half are noticed. Three brides at once and the Count wins. Brides walk and feed by night and lie helpless by day.", "THE HUNTERS go 5 by day, in cabs, and 4 on foot by night. Search a crate (?) by standing on it: earth there is sterilised. Van Helsing and Seward can transfuse a victim (twice as well with another hunter in the room). Jonathan can ask the carters, at Carter Paterson's in the City, about one crate (! means earth). A hunter who stands still keeps watch next door. The carters are seen whenever the Count sends a box, or an empty crate, somewhere new.", "MINA. If she is ever alone at night next to the Count, he may visit her; three visits and she is his, and he wins. But once he has, Van Helsing can hypnotise her, and she tells them the district he is in (outlined). Renfield, in the asylum, raves when his Master is within 3 hexes at night.", "FIGHTING. Against the Count by night the hunters lose two columns (one with Van Helsing's crucifix); by day, asleep or awake, they gain one. Brides asleep by day are easy. The Count and his brides lose two columns against Van Helsing. Destroy the Count, or sterilise all his earth so he must flee, and the hunters win; if he is still in London after the seventh day, he does."];
  $M.HELP = HELP;
  MUSIC = $d(["night", $d(["tempo", 150, "bar", 6, "chords", "Dm A Dm Gm  Dm A Dm Dm", "lead", ["triangle", 0.5, 0.12], "melody", "\n            D5 - - - F5 E5 | C#5 - - - A4 - | D5 - F5 - A5 - |\n            Bb5 - - - G5 - | A5 - G5 - F5 - | E5 - D5 - C#5 - |\n            D5 - - - - -   | . . . . . .", "voices", [["triangle", 0.5, 0.18, "R2 - - - - -"], ["square", 0.25, 0.025, ". . T4 . F4 ."]]]), "day", $d(["tempo", 220, "bar", 8, "chords", "Gm D Gm F  Bb F Gm D", "lead", ["square", 0.3, 0.07], "melody", "\n            G4 - Bb4 - D5 - - - | F#4 - A4 - D5 - - - |\n            G4 - Bb4 - D5 - G5 - | F5 - - - C5 - - - |\n            D5 - Bb4 - F5 - D5 - | C5 - A4 - F4 - - - |\n            G4 - Bb4 - D5 - C5 Bb4 | A4 - - - D4 - - -", "voices", [["triangle", 0.5, 0.14, "R2 - F2 - R2 - F2 -"]], "drums", "k . h . s . h ."]), "rise", $d(["loop", false, "tempo", 120, "bar", 4, "tail", 0.4, "chords", "Dm Bb A", "lead", ["sine", 0.5, 0.16], "melody", "D4 - - - | C#4 - - - | D4 - - -", "voices", [["triangle", 0.5, 0.16, "R2 - - -"]]]), "stake", $d(["loop", false, "tempo", 300, "bar", 6, "tail", 0.3, "chords", "D G D", "lead", ["square", 0.3, 0.1], "melody", "D5 . D5 . A5 - | B5 - G5 - D6 - | D6 - - - - -", "voices", [["triangle", 0.5, 0.16, "R2 - - F2 - -"]], "drums", "k . . . . ."])]);
  $M.MUSIC = MUSIC;
  MOOD = (e) => {
    return ($T(night(e)) ? "night" : "day");
  };
  $M.MOOD = MOOD;
  ICON = "dracula";
  $M.ICON = ICON;
  _fill = (p, n, pts, c) => {
    let y0, y1, y, yy, xs, ax, ay, bx, by, i, x0, x1;
    pts = (($234) => {
      const $r = [];
      let x, y;
      for (const $235 of $234) {
        const $236 = $u($235);
        x = $236[0];
        y = $236[1];
        $r.push([$mul(x, n), $mul(y, n)]);
      }
      return $r;
    })(pts);
    y0 = $b.int($b.min((($237) => {
      const $r = [];
      let _, y;
      for (const $238 of $237) {
        const $239 = $u($238);
        _ = $239[0];
        y = $239[1];
        $r.push(y);
      }
      return $r;
    })(pts)));
    y1 = ($b.int($b.max((($240) => {
      const $r = [];
      let _, y;
      for (const $241 of $240) {
        const $242 = $u($241);
        _ = $242[0];
        y = $242[1];
        $r.push(y);
      }
      return $r;
    })(pts))) + 1);
    for (let $243 = y0, $243e = y1; $243 < $243e; $243 += 1) {
      y = $243;
      yy = (y + 0.5);
      xs = [];
      for (const $244 of $b.zip(pts, $add($slice(pts, 1), $slice(pts, null, 1)))) {
        const $245 = $u($244);
        const $246 = $u($245[0]);
        ax = $246[0];
        ay = $246[1];
        const $247 = $u($245[1]);
        bx = $247[0];
        by = $247[1];
        if ((((ay <= yy) && (yy < by)) || ((by <= yy) && (yy < ay)))) {
          $n.append(xs, (ax + ($mul((yy - ay), $sub(bx, ax)) / $sub(by, ay))));
        }
      }
      $n.sort(xs, null, null);
      for (let $248 = 0, $248e = ($b.len(xs) - 1); $248 < $248e; $248 += 2) {
        i = $248;
        { const $249 = Math.trunc(($get(xs, i) + 0.5)), $250 = Math.trunc(($get(xs, (i + 1)) + 0.5));
          x0 = $249;
          x1 = $250;
        }
        if ((x1 > x0)) {
          p.rect(x0, y, (x1 - x0), 1, c);
        }
      }
    }
    return null;
  };
  $M._fill = _fill;
  draw_icon = grognard.icon("dracula")((p, n) => {
    let k, wing, sgn, x, hgt;
    p.fill("#2a0a14");
    p.disc($mul(n, 0.5), $mul(n, 0.42), $mul(n, 0.32), "#d8cca8");
    p.disc($mul(n, 0.5), $mul(n, 0.42), $mul(n, 0.29), "#f0e6c8");
    k = "#120408";
    wing = [[0.0, 0.0], [0.1, -0.07], [0.25, -0.1], [0.34, -0.03], [0.29, 0.02], [0.24, 0.0], [0.2, 0.07], [0.14, 0.03], [0.09, 0.09], [0.03, 0.05]];
    for (const $251 of [-1, 1]) {
      sgn = $251;
      _fill(p, n, (($252) => {
        const $r = [];
        let x, y;
        for (const $253 of $252) {
          const $254 = $u($253);
          x = $254[0];
          y = $254[1];
          $r.push([(0.5 + $mul(sgn, x)), (0.4 + y)]);
        }
        return $r;
      })(wing), k);
      _fill(p, n, [[(0.5 + $mul(sgn, 0.005)), 0.33], [(0.5 + $mul(sgn, 0.035)), 0.27], [(0.5 + $mul(sgn, 0.04)), 0.34]], k);
    }
    p.disc($mul(n, 0.5), $mul(n, 0.42), $mul(n, 0.045), k);
    p.disc($mul(n, 0.5), $mul(n, 0.35), $mul(n, 0.035), k);
    p.rect(0, $mul(n, 0.8), n, $mul(n, 0.2), k);
    for (const $255 of [[0.0, 0.08], [0.12, 0.15], [0.3, 0.07], [0.42, 0.12], [0.6, 0.18], [0.76, 0.1], [0.88, 0.14]]) {
      const $256 = $u($255);
      x = $256[0];
      hgt = $256[1];
      p.rect($mul(n, x), $mul(n, (0.8 - hgt)), $mul(n, 0.12), ($mul(n, hgt) + 1), k);
    }
    p.rect($mul(n, 0.64), $mul(n, 0.55), $mul(n, 0.03), $mul(n, 0.08), k);
    p.rect($mul(n, 0.16), $mul(n, 0.7), $mul(n, 0.03), $mul(n, 0.03), "#f0c040");
    p.rect($mul(n, 0.47), $mul(n, 0.73), $mul(n, 0.03), $mul(n, 0.03), "#f0c040");
    p.rect($mul(n, 0.8), $mul(n, 0.75), $mul(n, 0.03), $mul(n, 0.03), "#f0c040");
    return null;
  });
  $M.draw_icon = draw_icon;
}
