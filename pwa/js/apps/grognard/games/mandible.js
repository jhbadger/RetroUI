// Written by tools/port_grognard.py from the Python game mandible: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $del, $dict, $eq, $f, $fmt, $fmt1, $get, $getattr, $iadd, $in, $lt, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, rgb, distance, direction, hid, parse, within, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, OVERRUN, COMBAT_SOUND, SUPPLY_WORD, STYLE, CRT, WORKERS, CARRY, LADEN, COMMAND, CHARGE_MP, OVERRUN_ODDS, GRAIN, FOOD, PREY, WARRIORS, CHARGERS, beats, LEGEND, MOVE, TERRAIN, NORTH, MIDDLE, COLS, ROWS, mirror, _map, MAP, MOUNDS, FACING_REAR, LABELS, piles, pile_at, add_food, take_food, load, set_load, carried, stored, on_field, unload, side_flag, charging, winded, SUPPLY_SOURCES, ROOM, ENTER_COST, ATTACK_STRENGTH, gather_why, unload_why, charge_why, ACTIONS, ACT, spawn_worker, hatch, SETUP, ON_TURN, ON_ELIMINATE, ON_END_TURN, VICTORY, THRESHOLD, MARGIN, UNIT_TYPES, _picture_symbol, _n, STATS, NAMES, SHIFT, OCHRE, _units, UNITS, Hivemind, AI_CLASS, DRAW_MAP, Harvest, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  counters = $req("counters");
  $M.ai = ai;
  $M.counters = counters;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  distance = $req("hexgrid").distance;
  direction = $req("hexgrid").direction;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  within = $req("hexgrid").within;
  $M.distance = distance;
  $M.direction = direction;
  $M.hid = hid;
  $M.parse = parse;
  $M.within = within;
  ID = "mandible";
  $M.ID = ID;
  TITLE = "Mandible";
  $M.TITLE = TITLE;
  SUBTITLE = "The harvest war of the hives of Kessa";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Kessa is a world of long years and short autumns, and the thinking insects that built its hive-cities have one thought at the end of every summer: food. Whatever the hive has stored when the frost comes is all it will eat until the thaw.", "Between the Ochre Mound and the Cinder Mound lies a valley of wild grain, cut by the Sallow river. Every autumn both hives send their harvest columns into it: workers to gather, a Voice or two to carry the hive-mind's will, and the warrior castes to keep the other hive's workers off the grain.", "A hive does not mourn. A warrior is worth what it wins, and a warrior that dies is food: its own hive's workers will carry it home as gladly as the enemy's. Fill the larder, by the grain or by the dead. The frost is fifteen days away."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "oc", "name", "Ochre Hive", "adj", "Ochre", "colour", "#c89a38", "ink", "#241606", "posture", "attack", "singular", true, "about", "The northern hive, heavy in Crushers and Scythers. Gather the grain and the dead and carry them north to the Ochre Mound."]), $d(["id", "ci", "name", "Cinder Hive", "adj", "Cinder", "colour", "#6e2a24", "ink", "#f4dcc0", "posture", "attack", "singular", true, "about", "The southern hive, heavy in Lancers and Crushers. Gather the grain and the dead and carry them south to the Cinder Mound."])];
  $M.SIDES = SIDES;
  ORDER = ["oc", "ci"];
  $M.ORDER = ORDER;
  TURNS = 15;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let left;
    left = (TURNS - t);
    return [$fmt1("Day %d", t), ((left === 0) ? "frost tonight" : $fmt("%d day%s to frost", [left, ((left === 1) ? "" : "s")]))];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 0;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  OVERRUN = true;
  $M.OVERRUN = OVERRUN;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  SUPPLY_WORD = "command";
  $M.SUPPLY_WORD = SUPPLY_WORD;
  STYLE = "pictures";
  $M.STYLE = STYLE;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1", "6:1"], "rows", [["A2", "A1", "A1", "A1", "D", "EX", "D1R", "D1R"], ["A1", "A1", "A1", "D", "EX", "D1R", "D1R", "D2"], ["A1", "A1", "D", "EX", "D1R", "D1R", "D2", "D2R"], ["A1", "D", "EX", "D1R", "D1R", "D2", "D2R", "DE"], ["D", "EX", "DR", "D1R", "D2", "D2R", "DE", "DE"], ["DR", "D1R", "D1R", "D2", "D2R", "DE", "DE", "DE"]]]);
  $M.CRT = CRT;
  WORKERS = 6;
  $M.WORKERS = WORKERS;
  CARRY = 8;
  $M.CARRY = CARRY;
  LADEN = 1.5;
  $M.LADEN = LADEN;
  COMMAND = 3;
  $M.COMMAND = COMMAND;
  CHARGE_MP = 2;
  $M.CHARGE_MP = CHARGE_MP;
  OVERRUN_ODDS = 5;
  $M.OVERRUN_ODDS = OVERRUN_ODDS;
  GRAIN = $d(["g", 5, "G", 10]);
  $M.GRAIN = GRAIN;
  FOOD = $d(["crusher", 4, "lancer", 3, "scyther", 3, "ripper", 3, "voice", 3, "worker", 1]);
  $M.FOOD = FOOD;
  PREY = $d(["crusher", "scyther", "scyther", "ripper", "ripper", "lancer", "lancer", "crusher"]);
  $M.PREY = PREY;
  WARRIORS = $b.tuple(PREY);
  $M.WARRIORS = WARRIORS;
  CHARGERS = ["crusher", "lancer"];
  $M.CHARGERS = CHARGERS;
  beats = (a, b) => {
    return $eq(PREY.get(a.kind), b.kind);
  };
  $M.beats = beats;
  LEGEND = $d([".", "meadow", "g", "grain", "G", "grain", "~", "river", "f", "sporewood", "s", "scree", "X", "spire", "M", "mound", "N", "mound"]);
  $M.LEGEND = LEGEND;
  MOVE = $b.dict;
  $M.MOVE = MOVE;
  TERRAIN = $d(["meadow", $d(["name", "Meadow", "colour", "#a4b46a", "ink", "#88984e", "pattern", "grass", "edge", "#6a7a3a", "z", 0, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "grain", $d(["name", "Wild grain", "colour", "#c8b860", "ink", "#a8943c", "pattern", "fields", "edge", "#7a6a2a", "z", 1, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "river", $d(["name", "Sallow river", "colour", "#5a8aa8", "ink", "#3a6a8a", "pattern", "marsh", "edge", "#2a4a6a", "z", 2, "shift", 0, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 2, wade: 1})]), "sporewood", $d(["name", "Sporewood", "colour", "#6a5a7a", "ink", "#4a3a5a", "pattern", "trees", "edge", "#2a1e3a", "z", 5, "shift", -1, "open", false, "los", false, "move", $K(MOVE, null, [], {foot: 2, scuttle: 1})]), "scree", $d(["name", "Scree slope", "colour", "#a8988a", "ink", "#786a5a", "pattern", "rough", "edge", "#5a4e42", "z", 4, "shift", -1, "open", false, "los", true, "move", $K(MOVE, null, [], {foot: 2, scuttle: 1})]), "stubble", $d(["name", "Stubble", "colour", "#b4ac74", "ink", "#94884e", "pattern", "grass", "edge", "#6a6034", "z", 1, "shift", 0, "open", true, "los", true, "move", $K(MOVE, null, [], {foot: 1})]), "spire", $d(["name", "Rock spire", "colour", "#6a625a", "ink", "#3a342e", "pattern", "hills", "edge", "#2a2420", "z", 9, "shift", 0, "impassable", true, "move", $d([])]), "mound", $d(["name", "Hive mound", "colour", "#8a6a4a", "ink", "#5a4028", "pattern", "town", "edge", "#3a2818", "z", 7, "shift", -1, "open", false, "los", false, "move", $K(MOVE, null, [], {foot: 1})])]);
  $M.TERRAIN = TERRAIN;
  NORTH = ["MMMMMMMMMMMMMMMMM", "...f.....s...f...", ".ff..g.......sf..", "....s..g..f...g..", ".g..ff.....X.....", "...s...g.ss...g..", "f~...~.~.~G~...~f"];
  $M.NORTH = NORTH;
  MIDDLE = "~~~~~~~~G~~~~~~~~";
  $M.MIDDLE = MIDDLE;
  { const $1 = $b.len($get(NORTH, 0)), $2 = 15;
    COLS = $1;
    ROWS = $2;
  }
  $M.COLS = COLS;
  $M.ROWS = ROWS;
  mirror = (h) => {
    let c, r;
    {
      const $3 = (typeof h === "string" ? parse(h) : h);
      const $4 = $u($3);
      c = $4[0];
      r = $4[1];
    }
    return [((COLS - 1) - c), ((($mod(c, 2) === 0) ? (ROWS - 1) : (ROWS - 2)) - r)];
  };
  $M.mirror = mirror;
  _map = () => {
    let rows, c, r, mc, mr, ch;
    rows = $add((($5) => {
      const $r = [];
      let r;
      for (const $6 of $5) {
        r = $6;
        $r.push($b.list(r));
      }
      return $r;
    })(NORTH), (() => {
      const $r = [];
      let _;
      for (let $8 = 0, $8e = (ROWS - $b.len(NORTH)); $8 < $8e; $8 += 1) {
        _ = $8;
        $r.push($mul([" "], COLS));
      }
      return $r;
    })());
    for (let $9 = 0, $9e = COLS; $9 < $9e; $9 += 2) {
      c = $9;
      $set($get(rows, $b.len(NORTH)), c, $get(MIDDLE, c));
    }
    for (let $10 = $b.len(NORTH), $10e = ROWS; $10 < $10e; $10 += 1) {
      r = $10;
      for (let $11 = 0, $11e = COLS; $11 < $11e; $11 += 1) {
        c = $11;
        if ((($modn(c, 2) === 0) && (r === $b.len(NORTH)))) {
          continue;
        }
        {
          const $12 = mirror([c, r]);
          const $13 = $u($12);
          mc = $13[0];
          mr = $13[1];
        }
        if (((0 <= mr) && (mr < $b.len(NORTH)))) {
          ch = $get($get(NORTH, mr), mc);
          $set($get(rows, r), c, ((ch === "M") ? "N" : ch));
        }
      }
    }
    return (($14) => {
      const $r = [];
      let r;
      for (const $15 of $14) {
        r = $15;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows);
  };
  $M._map = _map;
  MAP = _map();
  $M.MAP = MAP;
  MOUNDS = $d(["oc", (() => {
    const $r = [];
    let c;
    for (let $17 = 0, $17e = COLS; $17 < $17e; $17 += 1) {
      c = $17;
      $r.push([c, 0]);
    }
    return $r;
  })(), "ci", (() => {
    const $r = [];
    let c;
    for (let $19 = 0, $19e = COLS; $19 < $19e; $19 += 1) {
      c = $19;
      $r.push(mirror([c, 0]));
    }
    return $r;
  })()]);
  $M.MOUNDS = MOUNDS;
  FACING_REAR = $d(["oc", [0, 1, 5], "ci", [2, 3, 4]]);
  $M.FACING_REAR = FACING_REAR;
  LABELS = $d(["0901", "Ochre Mound", hid(mirror("0901")), "Cinder Mound", "0908", "Sallow ford", "1205", "Needle", hid(mirror("1205")), "Spur", "0605", "Ash brake", hid(mirror("0605")), "Thorn brake"]);
  $M.LABELS = LABELS;
  piles = (e) => {
    return e.flags.setdefault("food", $d([]));
  };
  $M.piles = piles;
  pile_at = (e, h) => {
    let p;
    p = piles(e).get(hid(h));
    return ($T(p) ? $b.sum(p) : 0);
  };
  $M.pile_at = pile_at;
  add_food = $f((e, h, grain = 0, flesh = 0) => {
    let p;
    if (((grain <= 0) && (flesh <= 0))) {
      return null;
    }
    p = piles(e).setdefault(hid(h), [0, 0]);
    { const $20 = p, $21 = 0; $set($20, $21, $iadd($get($20, $21), grain)); }
    { const $22 = p, $23 = 1; $set($22, $23, $iadd($get($22, $23), flesh)); }
    return null;
  }, ["e", "h", "grain", "flesh"]);
  $M.add_food = add_food;
  take_food = (e, h, n) => {
    let k, p, g, f;
    k = hid(h);
    p = piles(e).get(k);
    if (!$T(p)) {
      return 0;
    }
    g = $min2($get(p, 0), n);
    f = $min2($get(p, 1), $sub(n, g));
    { const $24 = p, $25 = 0; $set($24, $25, $sub($get($24, $25), g)); }
    { const $26 = p, $27 = 1; $set($26, $27, $sub($get($26, $27), f)); }
    if (($T(g) && !($T($get(p, 0))) && (e.board.terrain_name(h) === "grain"))) {
      e.alter(h, "stubble");
    }
    if (!($T($b.sum(p)))) {
      $del(piles(e), k);
    }
    return $add(g, f);
  };
  $M.take_food = take_food;
  load = (u) => {
    return ((u.kind === "worker") ? u.spec.get("load", 0) : 0);
  };
  $M.load = load;
  set_load = (u, n) => {
    $set(u.spec, "load", n);
    {
      const $28 = ($T(n) ? $fmt1("Carrying %d food", n) : "Empty-handed");
      $set(u.spec, "formation", $28);
      u.formation = $28;
    }
    return null;
  };
  $M.set_load = set_load;
  carried = (e, side) => {
    return $b.sum((($29) => {
      const $r = [];
      let u;
      for (const $30 of $29) {
        u = $30;
        $r.push(load(u));
      }
      return $r;
    })(e.alive(side)));
  };
  $M.carried = carried;
  stored = (e, side) => {
    return $get(e.bonus, side);
  };
  $M.stored = stored;
  on_field = (e) => {
    return $b.sum((($31) => {
      const $r = [];
      let p;
      for (const $32 of $31) {
        p = $32;
        $r.push($b.sum(p));
      }
      return $r;
    })(piles(e).values()));
  };
  $M.on_field = on_field;
  unload = (e, u, quiet = false) => {
    let n;
    n = load(u);
    if (!$T(n)) {
      return 0;
    }
    { const $33 = e.bonus, $34 = u.side; $set($33, $34, $iadd($get($33, $34), n)); }
    set_load(u, 0);
    $n.append(e.events, ["popup", u.hex, $fmt1("+%d", n), [250, 220, 120]]);
    if (!$T(quiet)) {
      e.say($fmt("%s brings %d food into the %s.", [u.long, n, ((u.side === "oc") ? "Ochre Mound" : "Cinder Mound")]));
    }
    e.changed();
    return n;
  };
  $M.unload = unload;
  side_flag = (e, key, side) => {
    return e.flags.setdefault(key, $d([])).setdefault(side, []);
  };
  $M.side_flag = side_flag;
  charging = (e, u) => {
    return $in(u.id, e.flags.get("charging", $d([])).get(u.side, []));
  };
  $M.charging = charging;
  winded = (e, u) => {
    return $in(u.id, e.flags.get("winded", $d([])).get(u.side, []));
  };
  $M.winded = winded;
  SUPPLY_SOURCES = (e, side) => {
    return [(($35) => {
      const $r = [];
      let u;
      for (const $36 of $35) {
        u = $36;
        if (!((u.kind === "voice"))) continue;
        $r.push(u.hex);
      }
      return $r;
    })(e.alive(side)), COMMAND];
  };
  $M.SUPPLY_SOURCES = SUPPLY_SOURCES;
  ROOM = (e, h, unit) => {
    if (!$in(unit.kind, WARRIORS)) {
      return true;
    }
    return (($37) => {
      let x;
      for (const $38 of $37) {
        x = $38;
        if (!((x !== unit))) continue;
        if (!(($eq(x.kind, unit.kind) || !$in(x.kind, WARRIORS)))) return false;
      }
      return true;
    })(e.at(h, unit.side));
  };
  $M.ROOM = ROOM;
  ENTER_COST = (e, unit, a, b, c) => {
    let side, o;
    side = $getattr(unit, "side", null);
    if ((side == null)) {
      return c;
    }
    if (((e.board.terrain_name(b) === "mound") && !$in(b, $get(MOUNDS, side)))) {
      return null;
    }
    if ((unit.kind === "worker")) {
      if (($in(b, e.enemy_zoc(side)) && !((($39) => {
        let x;
        for (const $40 of $39) {
          x = $40;
          if (!((x !== unit))) continue;
          if ((x.attack_full > 0)) return true;
        }
        return false;
      })(e.at(b, side))))) {
        return null;
      }
      if ($T(load(unit))) {
        c = $mul(c, LADEN);
      }
    }
    if ($in(b, e.enemy_hexes(side))) {
      if (!$eq(side, e.side)) {
        return null;
      }
      o = e.odds(b, [unit]);
      if ($lt($get(o, "att"), $mul(OVERRUN_ODDS, $get(o, "dfn")))) {
        return null;
      }
    }
    if ($T(winded(e, unit))) {
      c = $mul(c, 2);
    }
    return c;
  };
  $M.ENTER_COST = ENTER_COST;
  ATTACK_STRENGTH = (e, target, attackers, support, att, notes) => {
    let defenders, kinds, caste, rear, behind, charge;
    defenders = (($41) => {
      const $r = [];
      let x;
      for (const $42 of $41) {
        x = $42;
        if (!(!$eq(x.side, e.side))) continue;
        $r.push(x);
      }
      return $r;
    })(e.at(target));
    if (!$T(defenders)) {
      return att;
    }
    kinds = (($43) => {
      const $r = new $S();
      let x;
      for (const $44 of $43) {
        x = $44;
        $r.add(x.kind);
      }
      return $r;
    })(defenders);
    caste = $b.sum((($45) => {
      const $r = [];
      let u;
      for (const $46 of $45) {
        u = $46;
        if (!($in(PREY.get(u.kind), kinds))) continue;
        $r.push(1);
      }
      return $r;
    })(attackers));
    rear = $get(FACING_REAR, $get(defenders, 0).side);
    behind = $b.sum((($47) => {
      const $r = [];
      let u;
      for (const $48 of $47) {
        u = $48;
        if (!($in(direction(target, u.hex), rear))) continue;
        $r.push(1);
      }
      return $r;
    })(attackers));
    charge = $b.sum((($49) => {
      const $r = [];
      let u;
      for (const $50 of $49) {
        u = $50;
        if (!($T(charging(e, u)))) continue;
        $r.push(($attr(u, "attack") / ($T(u.oos) ? 2 : 1)));
      }
      return $r;
    })(attackers));
    if ($T(caste)) {
      $n.append(notes, $fmt1("castes +%d", caste));
    }
    if ($T(behind)) {
      $n.append(notes, $fmt1("rear +%d", behind));
    }
    if ($T(charge)) {
      $n.append(notes, $fmt1("charge +%d", charge));
    }
    return $add($add($add(att, caste), behind), charge);
  };
  $M.ATTACK_STRENGTH = ATTACK_STRENGTH;
  gather_why = (e, u) => {
    if ((e.phase !== "move")) {
      return "only in the movement phase";
    }
    if ($T(u.attacked)) {
      return "has gathered this turn";
    }
    if (!($T(pile_at(e, u.hex)))) {
      return "no food here";
    }
    return null;
  };
  $M.gather_why = gather_why;
  unload_why = (e, u) => {
    if ((e.phase !== "move")) {
      return "only in the movement phase";
    }
    if (!$in(u.hex, $get(MOUNDS, u.side))) {
      return "only at the hive mound";
    }
    return null;
  };
  $M.unload_why = unload_why;
  charge_why = (e, u) => {
    if ((e.phase !== "move")) {
      return "only in the movement phase";
    }
    if ($T(charging(e, u))) {
      return "is charging";
    }
    if ($T(winded(e, u))) {
      return "is winded from its last charge";
    }
    if ($T(u.moved)) {
      return "only before it moves";
    }
    if ($T(u.oos)) {
      return "out of command";
    }
    if ($T(u.disabled)) {
      return "is stunned";
    }
    return null;
  };
  $M.charge_why = charge_why;
  ACTIONS = (e, u) => {
    let n;
    if ((e.phase !== "move")) {
      return [];
    }
    if ((u.kind === "worker")) {
      if ($T(load(u))) {
        return [[$fmt1("Unload (%d food)", load(u)), "unload", unload_why(e, u)]];
      }
      n = pile_at(e, u.hex);
      return [[$fmt1("Gather%s", ($T(n) ? $fmt1(" %d food", $min2(n, CARRY)) : "")), "gather", gather_why(e, u)]];
    }
    if ($in(u.kind, CHARGERS)) {
      return [["Charge", "charge", charge_why(e, u)]];
    }
    return [];
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let n;
    if (((key === "gather") && !($T(gather_why(e, u))))) {
      n = take_food(e, u.hex, CARRY);
      set_load(u, n);
      u.mp = 0;
      u.attacked = true;
      $n.append(e.events, ["popup", u.hex, $fmt1("%d food", n), [250, 220, 120]]);
      e.say($fmt("%s takes up %d food at %s.", [u.long, n, e.place(u.hex)]));
    } else if (((key === "unload") && !($T(unload_why(e, u))))) {
      unload(e, u);
    } else if (((key === "charge") && !($T(charge_why(e, u))))) {
      $n.append(side_flag(e, "charging", u.side), u.id);
      u.mp = (u.mp + CHARGE_MP);
      $n.append(e.events, ["sound", "hooves"]);
      e.say($fmt1("%s charges!", u.long));
    }
    return null;
  };
  $M.ACT = ACT;
  spawn_worker = (e, side, h) => {
    let n, u;
    n = (e.flags.setdefault("hatched", $d([])).get(side, 0) + 1);
    $set($get(e.flags, "hatched"), side, n);
    u = e.spawn($d(["id", $fmt("%s-w%d", [side, n]), "name", "WORK", "side", side, "type", "worker", "a", 0, "d", 1, "m", 5, "steps", 1, "hex", hid(h), "size", "", "long", $fmt1("%s workers", ((side === "oc") ? "Ochre" : "Cinder")), "formation", "Empty-handed", "load", 0]));
    return u;
  };
  $M.spawn_worker = spawn_worker;
  hatch = (e, side) => {
    let have, mid, spots, ez, free, n;
    have = $b.len((($51) => {
      const $r = [];
      let u;
      for (const $52 of $51) {
        u = $52;
        if (!((u.kind === "worker"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive(side)));
    mid = Math.floor(COLS / 2);
    spots = $b.sorted($get(MOUNDS, side), ((h) => [Math.abs(($get(h, 0) - mid)), $get(h, 0)]), null);
    ez = e.enemy_zoc(side);
    free = $or((($53) => {
      const $r = [];
      let h;
      for (const $54 of $53) {
        h = $54;
        if (!(!$in(h, ez))) continue;
        $r.push(h);
      }
      return $r;
    })(spots), () => spots);
    n = 0;
    while ((have < WORKERS)) {
      spawn_worker(e, side, $get(free, $modn(n, $b.len(free))));
      have = (have + 1);
      n = (n + 1);
    }
    return n;
  };
  $M.hatch = hatch;
  SETUP = (e) => {
    let r, row, side, c, ch;
    { let $55n = 0; for (const $55 of MAP) {
      r = $55n++;
      row = $55;
      { let $56n = 0; for (const $56 of row) {
        c = $56n++;
        ch = $56;
        if ($in(ch, GRAIN)) {
          $K(add_food, null, [e, [c, r]], {grain: $get(GRAIN, ch)});
        }
      } }
    } }
    for (const $57 of ["oc", "ci"]) {
      side = $57;
      hatch(e, side);
    }
    return null;
  };
  $M.SETUP = SETUP;
  ON_TURN = (e, side) => {
    let ch, u, n;
    ch = e.flags.setdefault("charging", $d([]));
    $set(e.flags.setdefault("winded", $d([])), side, ch.get(side, []));
    $set(ch, side, []);
    for (const $58 of e.alive(side)) {
      u = $58;
      if (($T(load(u)) && $in(u.hex, $get(MOUNDS, side)))) {
        unload(e, u);
      }
    }
    n = hatch(e, side);
    if (($T(n) && (e.turn > 1))) {
      e.say($fmt("%d new worker%s come%s out of the %s.", [n, ((n === 1) ? "" : "s"), ((n === 1) ? "s" : ""), ((side === "oc") ? "Ochre Mound" : "Cinder Mound")]));
    }
    if (((e.turn === 1) && (side === "oc"))) {
      e.say("The harvest columns go out into the valley of the Sallow. Fifteen days to the frost.");
    }
    if (((e.turn === TURNS) && (side === "oc"))) {
      e.say("The last day: the frost comes tonight.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((where == null)) {
      return null;
    }
    $K(add_food, null, [e, where], {grain: load(u), flesh: FOOD.get(u.kind, 2)});
    if ($T(load(u))) {
      set_load(u, 0);
    }
    if ((u.kind === "voice")) {
      e.say($fmt1("A Voice of the %s falls silent.", e.side_name(u.side)));
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  ON_END_TURN = (e) => {
    let u;
    if ((e.turn === TURNS)) {
      for (const $59 of e.alive()) {
        u = $59;
        if (($T(load(u)) && $in(u.hex, $get(MOUNDS, u.side)))) {
          unload(e, u);
        }
      }
    } else if ((!($T(on_field(e))) && !($T(carried(e, "oc"))) && !($T(carried(e, "ci"))))) {
      e.finish();
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  VICTORY = (e) => {
    let oc, ci, score, m, w;
    { const $60 = stored(e, "oc"), $61 = stored(e, "ci");
      oc = $60;
      ci = $61;
    }
    score = $fmt("The Ochre Mound has stored %d food, the Cinder Mound %d.", [oc, ci]);
    m = ($sub(oc, ci) - THRESHOLD);
    if ((m === 0)) {
      return [null, $fmt1("A hungry winter for both. %s", score)];
    }
    w = ((m > 0) ? "oc" : "ci");
    if ((Math.abs(m) >= MARGIN)) {
      return [w, $fmt("%s great harvest. %s Its brood will swarm in the spring.", [e.side_name(w, "adj"), score])];
    }
    return [w, $fmt("%s victory. %s The %s will see the thaw a little fatter.", [e.side_name(w, "adj"), score, e.side_name(w)])];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 0;
  $M.THRESHOLD = THRESHOLD;
  MARGIN = 15;
  $M.MARGIN = MARGIN;
  UNIT_TYPES = $d(["crusher", $d(["name", "Crushers", "symbol", "crusher", "move", "wade", "fight", "swords", "fate", "are broken open"]), "lancer", $d(["name", "Lancers", "symbol", "lancer", "move", "foot", "fight", "swords", "fate", "are cut down"]), "scyther", $d(["name", "Scythers", "symbol", "scyther", "move", "foot", "fight", "swords", "fate", "are torn apart"]), "ripper", $d(["name", "Rippers", "symbol", "ripper", "move", "scuttle", "fight", "swords", "fate", "are crushed"]), "voice", $d(["name", "Voice", "symbol", "voice", "move", "foot", "supply", false, "fate", "is silenced"]), "worker", $d(["name", "Workers", "symbol", "worker", "move", "foot", "zoc", false, "stack", 0, "under", true, "supply", false, "values", ((u) => ($T(load(u)) ? $fmt1("+%d", load(u)) : "0-1-5")), "fate", "are killed"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  $set(counters.PICTURES, "crusher", ["#.........#", ".#.#####.#.", "..#######..", ".#+#####+#.", "#.#######.#", ".#.#####.#.", "#..#####..#", "....###...."]);
  $set(counters.PICTURES, "lancer", [".....#.....", ".....#.....", "....###....", "..#.#+#.#..", ".#.#####.#.", "#..#####..#", ".#..###..#.", "#...#.#...#"]);
  $set(counters.PICTURES, "scyther", ["##.......##", "..#.....#..", "...#.#.#...", "..#.###.#..", "....#+#....", "...#####...", "..#.###.#..", ".#..#.#..#."]);
  $set(counters.PICTURES, "ripper", ["...........", "#.........#", ".#.#.#.#.#.", ".#########.", "##+#####+##", ".#########.", "#.#.#.#.#.#", "..........."]);
  $set(counters.PICTURES, "voice", ["#.........#", ".#.......#.", "..#.###.#..", "...#+++#...", "...#+#+#...", "...#####...", "....###....", "...#.#.#..."]);
  $set(counters.PICTURES, "worker", ["...........", ".#.......#.", "..#.....#..", "...##.##...", "..##.#.##..", "..##.#.##..", ".#..#.#..#.", "..........."]);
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
  for (const $62 of ["crusher", "lancer", "scyther", "ripper", "voice", "worker"]) {
    _n = $62;
    _picture_symbol(_n);
  }
  STATS = $d(["crusher", [5, 4, 3], "lancer", [4, 3, 4], "scyther", [4, 3, 4], "ripper", [3, 3, 5], "voice", [1, 2, 4]]);
  $M.STATS = STATS;
  NAMES = $d(["crusher", "CRUSH", "lancer", "LANCE", "scyther", "SCYTH", "ripper", "RIP", "voice", "VOICE"]);
  $M.NAMES = NAMES;
  SHIFT = $d(["crusher", "lancer", "scyther", "crusher", "ripper", "scyther", "lancer", "ripper", "voice", "voice"]);
  $M.SHIFT = SHIFT;
  OCHRE = [["crusher", "0304"], ["crusher", "0704"], ["crusher", "1104"], ["crusher", "1504"], ["scyther", "0403"], ["scyther", "0903"], ["scyther", "1203"], ["ripper", "0203"], ["ripper", "1503"], ["lancer", "0504"], ["lancer", "1304"], ["voice", "0503"], ["voice", "1303"]];
  $M.OCHRE = OCHRE;
  _units = () => {
    let out, count, side, adj, kind, h, a, d, m, k;
    out = [];
    count = $d([]);
    for (const $63 of [["oc", "Ochre"], ["ci", "Cinder"]]) {
      const $64 = $u($63);
      side = $64[0];
      adj = $64[1];
      for (const $65 of OCHRE) {
        const $66 = $u($65);
        kind = $66[0];
        h = $66[1];
        if ((side === "ci")) {
          { const $67 = $get(SHIFT, kind), $68 = hid(mirror(h));
            kind = $67;
            h = $68;
          }
        }
        {
          const $69 = $get(STATS, kind);
          const $70 = $u($69);
          a = $70[0];
          d = $70[1];
          m = $70[2];
        }
        {
          const $71 = (count.get([side, kind], 0) + 1);
          k = $71;
          $set(count, [side, kind], $71);
        }
        $n.append(out, $d(["id", $fmt("%s-%s%d", [side, kind, k]), "name", $get(NAMES, kind), "side", side, "type", kind, "a", a, "d", d, "m", m, "hex", h, "size", "", "steps", ((kind === "voice") ? 1 : 2), "long", ((kind !== "voice") ? $fmt("%s %s %d", [adj, $n.lower($get($get(UNIT_TYPES, kind), "name")), k]) : $fmt("%s Voice %d", [adj, k])), "formation", $fmt1("The %s harvest column", adj)]));
      }
    }
    return out;
  };
  $M._units = _units;
  UNITS = _units();
  $M.UNITS = UNITS;
  Hivemind = $class("Hivemind", ai.AI, {
    begin: function () {
      const self = this;
      let e;
      $super(Hivemind, "begin").call(self);
      e = self.e;
      self.home = $get(MOUNDS, self.side);
      self.food = (($72) => {
        const $r = new $D();
        let k, v;
        for (const $73 of $72) {
          const $74 = $u($73);
          k = $74[0];
          v = $74[1];
          $r.set(parse(k), $b.sum(v));
        }
        return $r;
      })(piles(e).items());
      self.danger = self.dangers();
      self.plan_workers();
      return null;
    },
    dangers: function () {
      const self = this;
      let e, out, x, xh, mp, h;
      e = self.e;
      out = $d([]);
      for (const $75 of self.enemies()) {
        const $76 = $u($75);
        x = $76[0];
        xh = $76[1];
        if ((!$in(x.kind, WARRIORS) || !($T($attr(x, "alive"))))) {
          continue;
        }
        mp = x.max_mp;
        if ($in(x.id, e.flags.get("charging", $d([])).get(x.side, []))) {
          mp = Math.floor(mp / 2);
        } else if ($in(x.kind, CHARGERS)) {
          mp = (mp + CHARGE_MP);
        }
        for (const $77 of within(xh, (mp + 1))) {
          h = $77;
          $set(out, h, $add(out.get(h, 0), x.attack_full));
        }
      }
      return out;
    },
    worker_threat: function (h) {
      const self = this;
      return $attr(self, "danger").get(h, 0);
    },
    plan_workers: function () {
      const self = this;
      let e, free, cands, p, n, left, cost, uid, f, danger, u, d;
      e = self.e;
      self.target = $d([]);
      free = (($78) => {
        const $r = [];
        let u;
        for (const $79 of $78) {
          u = $79;
          if (!(((u.kind === "worker") && !($T(load(u)))))) continue;
          $r.push(u);
        }
        return $r;
      })(e.alive(self.side));
      if ((!$T(free) || !$T(self.food))) {
        return null;
      }
      cands = [];
      for (const $80 of self.food.items()) {
        const $81 = $u($80);
        p = $81[0];
        n = $81[1];
        f = self.field([p], "foot");
        danger = self.worker_threat(p);
        for (const $82 of free) {
          u = $82;
          d = f.get(u.hex);
          if ((d == null)) {
            continue;
          }
          cost = $add($sub(d, $mul($min2(n, CARRY), 0.35)), $mul(danger, 0.15));
          $n.append(cands, [cost, u.id, p]);
        }
      }
      $n.sort(cands, null, null);
      left = $dict(self.food);
      for (const $83 of cands) {
        const $84 = $u($83);
        cost = $84[0];
        uid = $84[1];
        p = $84[2];
        if (($in(uid, self.target) || (left.get(p, 0) <= 0))) {
          continue;
        }
        $set(self.target, uid, p);
        { const $85 = left, $86 = p; $set($85, $86, ($get($85, $86) - CARRY)); }
      }
      return null;
    },
    next_move: function () {
      const self = this;
      let e, u;
      e = self.e;
      if ((e.phase === "move")) {
        for (const $87 of e.alive(self.side)) {
          u = $87;
          if ((u.kind === "worker")) {
            if (($T(load(u)) && !($T(unload_why(e, u))))) {
              return ["act", u.id, "unload"];
            }
            if ((!($T(load(u))) && !($T(gather_why(e, u))))) {
              return ["act", u.id, "gather"];
            }
          } else if (($in(u.kind, CHARGERS) && !$in(u.id, self.done) && !($T(charge_why(e, u))) && $T(self.charge_worth(u)))) {
            return ["act", u.id, "charge"];
          }
        }
      }
      return $super(Hivemind, "next_move").call(self);
    },
    charge_worth: function (u) {
      const self = this;
      let reach, x, h, d;
      reach = ((u.mp + CHARGE_MP) + 1);
      for (const $88 of self.enemies()) {
        const $89 = $u($88);
        x = $89[0];
        h = $89[1];
        d = distance(u.hex, h);
        if (((d <= reach) && ((d > Math.floor(u.mp / 2)) || $T(beats(u, x)) || (x.kind === "worker")))) {
          return true;
        }
      }
      return false;
    },
    score: function (u, h) {
      const self = this;
      let s, e, near, x, xh, p, n, voices, d;
      if ((u.kind === "worker")) {
        return self.worker_score(u, h);
      }
      if ((u.kind === "voice")) {
        return self.voice_score(u, h);
      }
      s = $super(Hivemind, "score").call(self, u, h);
      e = self.e;
      near = (($90) => {
        const $r = [];
        let x, xh;
        for (const $91 of $90) {
          const $92 = $u($91);
          x = $92[0];
          xh = $92[1];
          if (!((distance(h, xh) === 1))) continue;
          $r.push(x);
        }
        return $r;
      })(self.enemies());
      for (const $93 of near) {
        x = $93;
        if ($T(beats(u, x))) {
          s = (s + 2.5);
        }
        if ($T(beats(x, u))) {
          s = (s - 3.0);
        }
        if ((x.kind === "worker")) {
          s = (s + (1.5 + $mul(load(x), 0.4)));
        }
      }
      for (const $94 of self.enemies()) {
        const $95 = $u($94);
        x = $95[0];
        xh = $95[1];
        if ((x.kind === "worker")) {
          d = distance(h, xh);
          s = (s + (((1.0 + $mul(load(x), 0.3)) * 2.0) / (1 + (d / 2))));
        } else if ($T(beats(u, x))) {
          s = (s + (1.2 / (1 + (distance(h, xh) / 2))));
        }
      }
      for (const $96 of self.food.items()) {
        const $97 = $u($96);
        p = $97[0];
        n = $97[1];
        d = distance(h, p);
        if ((d <= 4)) {
          s = (s + ($mul($min2(n, 10), 0.08) / (1 + d)));
        }
      }
      voices = (($98) => {
        const $r = [];
        let x;
        for (const $99 of $98) {
          x = $99;
          if (!((x.kind === "voice"))) continue;
          $r.push(x.hex);
        }
        return $r;
      })(e.alive(self.side));
      if (($T(voices) && ($b.min((($100) => {
        const $r = [];
        let v;
        for (const $101 of $100) {
          v = $101;
          $r.push(distance(h, v));
        }
        return $r;
      })(voices)) > COMMAND))) {
        s = (s - 4);
      }
      return s;
    },
    worker_score: function (u, h) {
      const self = this;
      let e, s, friends, thr, adj, n, t, d, live;
      e = self.e;
      s = 0.0;
      friends = (($102) => {
        const $r = [];
        let x;
        for (const $103 of $102) {
          x = $103;
          if (!(((x !== u) && (x.attack_full > 0)))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(h, self.side));
      thr = self.worker_threat(h);
      if ($T(thr)) {
        s = (s - ($T(friends) ? $mul(thr, 0.2) : (8 + $mul(thr, 0.6))));
      }
      adj = $b.sum((($104) => {
        const $r = [];
        let x, xh;
        for (const $105 of $104) {
          const $106 = $u($105);
          x = $106[0];
          xh = $106[1];
          if (!(((distance(h, xh) === 1) && (x.attack_full > 0)))) continue;
          $r.push(1);
        }
        return $r;
      })(self.enemies()));
      s = (s - $mul(adj, ($T(friends) ? 4 : 12)));
      n = load(u);
      if ($T(n)) {
        d = self.field(self.home, "foot").get(h, 99);
        s = (s + ((20 + n) - $mul(d, (3 + $mul(n, 0.3)))));
        if ($in(h, self.home)) {
          s = (s + 20);
        }
        return s;
      }
      t = self.target.get(u.id);
      if (((t == null) || !($T(pile_at(e, t))))) {
        live = (($107) => {
          const $r = [];
          let p;
          for (const $108 of $107) {
            p = $108;
            if (!($T(pile_at(e, p)))) continue;
            $r.push(p);
          }
          return $r;
        })(self.food);
        if (!$T(live)) {
          d = self.field(self.home, "foot").get(h, 99);
          return (s - d);
        }
        t = $b.min(live, ((p) => $sub(distance(u.hex, p), $mul($min2(pile_at(e, p), CARRY), 0.35))), null);
        $set(self.target, u.id, t);
      }
      d = self.field([t], "foot").get(h, 99);
      s = (s + (30 - $mul(d, 3)));
      if ($eq(h, t)) {
        s = (s + 15);
      }
      return s;
    },
    voice_score: function (u, h) {
      const self = this;
      let e, mine, within, s, adj;
      e = self.e;
      mine = (($109) => {
        const $r = [];
        let x;
        for (const $110 of $109) {
          x = $110;
          if (!$in(x.kind, WARRIORS)) continue;
          $r.push(x);
        }
        return $r;
      })(e.alive(self.side));
      within = $b.sum((($111) => {
        const $r = [];
        let x;
        for (const $112 of $111) {
          x = $112;
          if (!((distance(h, x.hex) <= (COMMAND - 1)))) continue;
          $r.push(1);
        }
        return $r;
      })(mine));
      s = $mul(within, 2.0);
      if ($T(mine)) {
        s = $sub(s, $mul($b.min((($113) => {
          const $r = [];
          let x;
          for (const $114 of $113) {
            x = $114;
            $r.push(distance(h, x.hex));
          }
          return $r;
        })(mine)), 0.5));
      }
      s = $sub(s, $mul(self.threat.get(h, 0), 0.25));
      adj = $b.sum((($115) => {
        const $r = [];
        let x, xh;
        for (const $116 of $115) {
          const $117 = $u($116);
          x = $117[0];
          xh = $117[1];
          if (!(((distance(h, xh) === 1) && (x.attack_full > 0)))) continue;
          $r.push(1);
        }
        return $r;
      })(self.enemies()));
      s = $sub(s, $mul(adj, 8));
      if ((($118) => {
        let x;
        for (const $119 of $118) {
          x = $119;
          if ($in(x.kind, WARRIORS)) return true;
        }
        return false;
      })(e.at(h, self.side))) {
        s = (s + 2);
      }
      if ($eq(h, u.hex)) {
        s = (s + 0.3);
      }
      return s;
    },
    expected: function (target, attackers, support) {
      const self = this;
      let v, o, ds;
      {
        const $120 = $super(Hivemind, "expected").call(self, target, attackers, support);
        const $121 = $u($120);
        v = $121[0];
        o = $121[1];
      }
      if ((v > -99)) {
        ds = (($122) => {
          const $r = [];
          let x;
          for (const $123 of $122) {
            x = $123;
            if (!(!$eq(x.side, self.side))) continue;
            $r.push(x);
          }
          return $r;
        })(self.e.at(target));
        v = $iadd(v, $mul($b.sum((($124) => {
          const $r = [];
          let x;
          for (const $125 of $124) {
            x = $125;
            $r.push(load(x));
          }
          return $r;
        })(ds)), 0.15));
        v = $iadd(v, $b.sum((($126) => {
          const $r = [];
          let x;
          for (const $127 of $126) {
            x = $127;
            if (!((x.kind === "voice"))) continue;
            $r.push(0.6);
          }
          return $r;
        })(ds)));
      }
      return [v, o];
    },
    choose_advance: function (result) {
      const self = this;
      let out, cands;
      out = $super(Hivemind, "choose_advance").call(self, result);
      if ((!$T(out) && $T(pile_at(self.e, $get(result, "target"))))) {
        cands = (($128) => {
          const $r = [];
          let u;
          for (const $129 of $128) {
            u = $129;
            if (!($T($attr(u, "alive")))) continue;
            $r.push(u);
          }
          return $r;
        })(result.get("advance", []));
        out = (($130) => {
          const $r = [];
          let u;
          for (const $131 of $130) {
            u = $131;
            $r.push(u.id);
          }
          return $r;
        })($slice(cands, null, 1));
      }
      return out;
    },
  });
  $M.Hivemind = Hivemind;
  AI_CLASS = Hivemind;
  $M.AI_CLASS = AI_CLASS;
  DRAW_MAP = (g, s) => {
    let e, v, shown, geo, x0c, y0c, x1c, y1c, k, gr, fl, h, sx, sy, x, y, r, n, gold, dark, i, hx;
    e = g.e;
    v = g.view;
    shown = new $S(v.visible_hexes());
    geo = v.geo;
    {
      const $132 = v.clip();
      const $133 = $u($132);
      x0c = $133[0];
      y0c = $133[1];
      x1c = $133[2];
      y1c = $133[3];
    }
    for (const $134 of piles(e).items()) {
      const $135 = $u($134);
      k = $135[0];
      const $136 = $u($135[1]);
      gr = $136[0];
      fl = $136[1];
      h = parse(k);
      if (!$in(h, shown)) {
        continue;
      }
      {
        const $137 = v.to_screen(h);
        const $138 = $u($137);
        sx = $138[0];
        sy = $138[1];
      }
      x = $b.int($sub(sx, $mul(geo.dx, 0.42)));
      y = $b.int($add(sy, $mul(geo.dy, 0.12)));
      r = Math.max(2, Math.floor(geo.dy / 9));
      s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
      if ($T(gr)) {
        { const $139 = rgb("#f0d060"), $140 = rgb("#6a5010");
          gold = $139;
          dark = $140;
        }
        for (const $141 of [-1, 0, 1]) {
          i = $141;
          s.rect((x + $mul(i, r)), (y - (r * 2)), (Math.max(1, Math.floor(r / 2)) + 1), (r * 3), dark);
          s.rect((x + $mul(i, r)), (y - (r * 2)), Math.max(1, Math.floor(r / 2)), ((r * 3) - 1), gold);
        }
        s.rect((x - r), y, ((r * 2) + 2), Math.max(1, Math.floor(r / 2)), dark);
      }
      if ($T(fl)) {
        hx = (x + ($T(gr) ? (r * 3) : 0));
        s.rect((hx - r), (y - r), ((r * 2) + 1), (r * 2), rgb("#2a1008"));
        s.rect(((hx - r) + 1), ((y - r) + 1), ((r * 2) - 1), ((r * 2) - 2), rgb("#a04a30"));
      }
      n = $add(gr, fl);
      if (($attr(v, "zoom") >= 1)) {
        s.text((x - r), ((y - (r * 2)) - 11), $b.str(n), [255, 250, 220], [0, 0, 0]);
      } else {
        counters.tiny_text(s, ((x - r) + 1), ((y - (r * 2)) - 5), $b.str(n), [0, 0, 0]);
        counters.tiny_text(s, (x - r), ((y - (r * 2)) - 6), $b.str(n), [255, 250, 220]);
      }
      s.set_clip();
    }
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  Harvest = $class("Harvest", grognard.Widget, {
    height: function (g, w) {
      const self = this;
      return (14 + (11 * 3));
    },
    draw: function (g, s, r) {
      const self = this;
      let panel, ch, x, y, w, h, e, yy, sid, side, c;
      panel = $req("widgets").panel;
      ch = $req("widgets").ch;
      {
        const $142 = r;
        const $143 = $u($142);
        x = $143[0];
        y = $143[1];
        w = $143[2];
        h = $143[3];
      }
      panel(g, s, r, "Harvest");
      e = g.e;
      yy = (y + 13);
      for (const $144 of $attr(e, "order")) {
        sid = $144;
        side = $get($attr(e, "sides"), sid);
        s.rect((x + 5), (yy + 1), 7, 7, rgb($get(side, "colour")));
        s.frame((x + 5), (yy + 1), 7, 7, [0, 0, 0]);
        s.text((x + 15), yy, $b.str(stored(e, sid)), ch(g, "accent"));
        c = carried(e, sid);
        if ($T(c)) {
          $K(s.text, s, [($add(x, w) - 5), yy, $fmt1("+%d", c), ch(g, "text")], {align: "right"});
        }
        yy = (yy + 11);
      }
      s.text((x + 5), yy, "Field", ch(g, "dim"));
      $K(s.text, s, [($add(x, w) - 5), yy, $b.str(on_field(e)), ch(g, "text")], {align: "right"});
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      g.show_score();
      return true;
    },
  });
  Harvest = grognard.widget("harvest")(Harvest);
  $M.Harvest = Harvest;
  PANELS = $d(["right", ["date", "harvest", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#181410", "panel", "#2a2218", "light", "#7a6a50", "dark", "#060402", "accent", "#f0c850", "button", "#4a3e2c", "button_hi", "#9a8664", "button_lo", "#181410", "red", "#c03020"]);
  $M.CHROME = CHROME;
  HELP = ["THE HARVEST. The Ochre Hive's mound is the top edge of the map and the Cinder Hive's the bottom. Food lies in the valley between: grain in the fields (a sheaf, with how much) and the dead (a husk) wherever anything falls. A worker on food can Gather it (Orders, in the movement phase), up to 8, which ends its move; a laden worker moves slower (a hex costs half as much again) and Unloads on any hex of its own mound. The fuller larder at the frost, after day 15, wins; by 15 or more, a great harvest.", "WORKERS can't fight and have no zone of control, take no room in a hex, are hit last in a stack, and can't go into an enemy zone of control unless a warrior of theirs is already there. Each mound keeps six in the valley: lost ones are replaced at the start of the hive's turn. A dead worker drops what it carried, and leaves a body worth 1 more.", "THE CASTES. Crushers break Scythers, Scythers cut down Rippers, Rippers gut Lancers, and Lancers pierce Crushers: each attacker adds 1 to the attack if a defender is of the caste it's good against. Castes don't share a hex. Crushers wade the river for 1 (it costs others 2); Rippers scuttle through sporewood and scree for 1 (others 2, and the defenders gain a column there). Each hive faces the other: an attacker from the defenders' rear (the side of their own mound) adds 1 more.", "CHARGES AND COMMAND. A Crusher or Lancer that hasn't moved can Charge: 2 more to move, and its strength doubles in its attacks this turn, but it's winded through its next turn (every hex costs double) and can't charge again. A warrior more than 3 hexes from a Voice of its hive (or cut off by the enemy) at the start of its turn is out of command: half speed, half strength, no charge. A unit can overrun a hex in its move at 5 to 1. A D result stuns the defenders for their next turn."];
  $M.HELP = HELP;
  ICON = "mandible";
  $M.ICON = ICON;
  draw_icon = grognard.icon("mandible")((p, n) => {
    let k, w, sgn, x, cx;
    p.fill("#2a2016");
    p.rect(0, $mul(n, 0.72), n, $mul(n, 0.28), "#6a5a30");
    for (const $147 of [-1, 0, 1]) {
      k = $147;
      x = $mul(n, (0.5 + $mul(k, 0.08)));
      p.line(x, $mul(n, 0.78), $add(x, $mul($mul(k, n), 0.05)), $mul(n, 0.3), "#f0d060", Math.max(1, Math.floor(n / 20)));
      p.disc($add(x, $mul($mul(k, n), 0.05)), $mul(n, 0.3), $mul(n, 0.045), "#f0d060");
    }
    w = Math.max(2, Math.floor(n / 12));
    for (const $148 of [-1, 1]) {
      sgn = $148;
      cx = $add($mul(n, 0.5), $mul($mul(sgn, n), 0.34));
      p.line(cx, $mul(n, 0.86), $sub(cx, $mul($mul(sgn, n), 0.04)), $mul(n, 0.5), "#c89a38", w);
      p.line($sub(cx, $mul($mul(sgn, n), 0.04)), $mul(n, 0.5), $sub(cx, $mul($mul(sgn, n), 0.2)), $mul(n, 0.2), "#c89a38", w);
      p.line($sub(cx, $mul($mul(sgn, n), 0.2)), $mul(n, 0.2), $sub(cx, $mul($mul(sgn, n), 0.12)), $mul(n, 0.32), "#c89a38", Math.max(1, (w - 1)));
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
