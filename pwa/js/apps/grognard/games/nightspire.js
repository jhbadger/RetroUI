// Written by tools/port_grognard.py from the Python game nightspire: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $gt, $in, $lt, $max2, $min2, $modn, $mul, $n, $or, $set, $slice, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, sound, distance, neighbours, hid, parse, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, PARTS, TURN_NAME, WEATHER, WEATHER_TYPES, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, STYLE, CITADEL, CITY, KING, WARDEN, SAPPER, SHEEP_VP, HERO_SHEEP_VP, SAFE_VP, STEP_VP, MARGIN, SPELLS, RAISE_MAX, CASTERS, HEROES, power, spend, has_cast, worth, targets, aimed, called, warded, need, raise_hex, ACTIONS, ACT, FATES, ovinate, unbind, s_by, ON_TURN, ON_ELIMINATE, ON_END_TURN, lead, FORTRESSES, COMBAT_SHIFTS, _score, SHEEP_TALES, fate_of, epilogue, VICTORY, LEGEND, TERRAIN, HEXSIDES, MAP, ROWS, RIVERS, ROADS, LABELS, OBJECTIVES, EXITS, SUPPLY, hero_values, UNIT_TYPES, HUMAN, ELF, DWARF, GOLD, ORC, UNDEAD, BEAST, DARK, u, hero, UNITS, Host, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, _pictured, _name, MUSIC, MOOD, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  counters = $req("counters");
  sound = $req("sound");
  $M.ai = ai;
  $M.counters = counters;
  $M.sound = sound;
  distance = $req("hexgrid").distance;
  neighbours = $req("hexgrid").neighbours;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  $M.distance = distance;
  $M.neighbours = neighbours;
  $M.hid = hid;
  $M.parse = parse;
  ID = "nightspire";
  $M.ID = ID;
  TITLE = "Nightspire";
  $M.TITLE = TITLE;
  SUBTITLE = "The storming of the Witch-King's citadel";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["For three hundred years Malgrith the Witch-King has ruled the Ash Wastes from Nightspire, a black citadel on a crag among dead mountains. This spring his orcs came over the Greywater, and the smoke of burning farms can be seen from the walls of Aldermere.", "Aldermere has not stood alone. Prince Aldric has the Knights of the Silver Lance and the city's levies; out of Silverwood comes Lady Elowen Starbough with the wardens and archers of the elves; and out of the Ironhills, a day behind, Brokk Stonehelm with the axes of Ironhold and an engine for breaking walls.", "Malgrith is not afraid of swords. He and his captains, Vesska the hag and the lich Morrowgast, have a spell for armies: it turns the bravest regiment into a flock of bewildered sheep. And orcs are very fond of mutton."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "al", "name", "Alliance", "adj", "Allied", "colour", "#b8c4d8", "ink", "#101418", "flag", "cross", "posture", "attack", "singular", true, "about", "Take Nightspire and end the Witch-King, while holding Aldermere against his horde. Get any sheep he makes back off the west edge before the orcs eat them."]), $d(["id", "wk", "name", "Dark Host", "adj", "Dark", "colour", "#5c4a66", "ink", "#ece4d4", "flag", "star", "posture", "attack", "singular", true, "about", "Burn Aldermere, hold Nightspire, and turn the champions of the Alliance into sheep. Then eat the sheep."])];
  $M.SIDES = SIDES;
  ORDER = ["al", "wk"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  PARTS = ["Dawn", "Day", "Dusk", "Night"];
  $M.PARTS = PARTS;
  TURN_NAME = (t) => {
    return [$fmt1("Day %d", (Math.floor((t - 1) / 4) + 1)), $get(PARTS, $modn((t - 1), 4))];
  };
  $M.TURN_NAME = TURN_NAME;
  WEATHER = $d([1, "day", 3, "dusk", 4, "night", 5, "day", 7, "dusk", 8, "night", 9, "day", 11, "dusk", 12, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["day", $d(["name", "Daylight", "icon", "sun", "air", false]), "dusk", $d(["name", "Dusk", "icon", "fog", "air", false, "spot", 2]), "night", $d(["name", "Night: the dead walk", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  STACK = 3;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STYLE = "pictures";
  $M.STYLE = STYLE;
  CITADEL = "2207";
  $M.CITADEL = CITADEL;
  CITY = "0207";
  $M.CITY = CITY;
  KING = "malgrith";
  $M.KING = KING;
  WARDEN = "elowen";
  $M.WARDEN = WARDEN;
  SAPPER = "brokk";
  $M.SAPPER = SAPPER;
  SHEEP_VP = 2;
  $M.SHEEP_VP = SHEEP_VP;
  HERO_SHEEP_VP = 4;
  $M.HERO_SHEEP_VP = HERO_SHEEP_VP;
  SAFE_VP = 1;
  $M.SAFE_VP = SAFE_VP;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  MARGIN = 10;
  $M.MARGIN = MARGIN;
  SPELLS = $d(["sheep", $d(["name", "Sheep", "cost", 3, "need", 4, "range", 3]), "bolt", $d(["name", "Bolt", "cost", 1, "need", 4, "range", 2]), "raise", $d(["name", "Raise", "cost", 3])]);
  $M.SPELLS = SPELLS;
  RAISE_MAX = 3;
  $M.RAISE_MAX = RAISE_MAX;
  CASTERS = $d(["malgrith", $d(["power", 6, "spells", ["sheep", "bolt", "raise"], "need", -1]), "vesska", $d(["power", 3, "spells", ["sheep", "bolt"]]), "morrowgast", $d(["power", 3, "spells", ["sheep", "raise"]])]);
  $M.CASTERS = CASTERS;
  HEROES = ["hero", "mage"];
  $M.HEROES = HEROES;
  power = (e, uid) => {
    return e.flags.setdefault("power", $d([])).get(uid, $get($get(CASTERS, uid), "power"));
  };
  $M.power = power;
  spend = (e, uid, n) => {
    $set(e.flags.setdefault("power", $d([])), uid, $sub(power(e, uid), n));
    $set(e.flags.setdefault("cast", $d([])), uid, e.turn);
    return null;
  };
  $M.spend = spend;
  has_cast = (e, uid) => {
    return $eq(e.flags.get("cast", $d([])).get(uid), e.turn);
  };
  $M.has_cast = has_cast;
  worth = (t) => {
    return (($mul($add($attr(t, "attack"), t.defense), t.steps) / 2.0) + ($in(t.kind, HEROES) ? 8 : 0));
  };
  $M.worth = worth;
  targets = (e, u) => {
    let seen, out;
    seen = e.visible(u.side);
    out = (($1) => {
      const $r = [];
      let t;
      for (const $2 of $1) {
        t = $2;
        if (!((!$eq(t.side, u.side) && (t.kind !== "sheep") && $in(t.id, seen) && (distance(u.hex, t.hex) <= 3)))) continue;
        $r.push(t);
      }
      return $r;
    })(e.alive());
    $n.sort(out, ((t) => [distance(u.hex, t.hex), t.id]), null);
    return out;
  };
  $M.targets = targets;
  aimed = (e, u, ts) => {
    let want, t;
    want = e.flags.get("aim", $d([])).get(u.id);
    for (const $3 of ts) {
      t = $3;
      if ($eq(t.id, want)) {
        return t;
      }
    }
    return ($T(ts) ? $b.max(ts, ((t) => [worth(t), t.id]), null) : null);
  };
  $M.aimed = aimed;
  called = (t) => {
    if ($in(t.kind, HEROES)) {
      return t.long;
    }
    return ("the " + ($n.startswith(t.long, "The ") ? $slice(t.long, 4) : t.long));
  };
  $M.called = called;
  warded = (e, t) => {
    let w;
    w = e.units.get(WARDEN);
    return $T(($T(w) ? $and($attr(w, "alive"), () => (distance(w.hex, t.hex) <= 2)) : w));
  };
  $M.warded = warded;
  need = (e, caster, t, spell) => {
    let n;
    n = $add($get($get(SPELLS, spell), "need"), $get(CASTERS, caster.id).get("need", 0));
    if ($T(warded(e, t))) {
      n = (n + 1);
    }
    return $max2(2, $min2(6, n));
  };
  $M.need = need;
  raise_hex = (e, u) => {
    let Unit, probe, eh, cands, ok;
    Unit = $req("units").Unit;
    probe = Unit($d(["id", "?", "side", u.side, "type", "skeleton"]), e.types);
    eh = e.enemy_hexes(u.side);
    cands = $add([u.hex], (($4) => {
      const $r = [];
      let n;
      for (const $5 of $4) {
        n = $5;
        if (!(($T(e.board.on_map(n)) && (e.enter_cost(probe, u.hex, n) != null)))) continue;
        $r.push(n);
      }
      return $r;
    })(neighbours(u.hex)));
    ok = (($6) => {
      const $r = [];
      let h;
      for (const $7 of $6) {
        h = $7;
        if (!((!$in(h, eh) && $T(e.room(h, probe))))) continue;
        $r.push(h);
      }
      return $r;
    })(cands);
    $n.sort(ok, ((h) => [(($8) => {
      let n;
      for (const $9 of $8) {
        n = $9;
        if ($in(n, eh)) return true;
      }
      return false;
    })(neighbours(h)), !$eq(h, u.hex), h]), null);
    return ($T(ok) ? $get(ok, 0) : null);
  };
  $M.raise_hex = raise_hex;
  ACTIONS = (e, u) => {
    let ts, t, p, out, k, sp, why;
    if ((!$in(u.id, CASTERS) || (e.phase !== "move"))) {
      return [];
    }
    ts = targets(e, u);
    t = aimed(e, u, ts);
    p = power(e, u.id);
    out = [[$fmt("Power %d/%d", [p, $get($get(CASTERS, u.id), "power")]), "power", "power comes back a point a turn"], [($T(t) ? $fmt1("At: %s", t.name) : "No target"), "aim", (($b.len(ts) > 1) ? null : ($T(ts) ? "nothing else in reach" : "no enemy in sight within 3 hexes"))]];
    for (const $10 of $get($get(CASTERS, u.id), "spells")) {
      k = $10;
      sp = $get(SPELLS, k);
      why = null;
      if ($T(has_cast(e, u.id))) {
        why = "has cast a spell this turn";
      } else if ($lt(p, $get(sp, "cost"))) {
        why = $fmt("needs %d power, has %d", [$get(sp, "cost"), p]);
      } else if ((k === "raise")) {
        if ((e.flags.get("raised", 0) >= RAISE_MAX)) {
          why = "the barrows are empty";
        } else if ((raise_hex(e, u) == null)) {
          why = "no room for the dead to rise";
        }
      } else if ((t == null)) {
        why = "no enemy in sight within 3 hexes";
      } else if ($gt(distance(u.hex, t.hex), $get(sp, "range"))) {
        why = $fmt1("out of range: %d hexes", $get(sp, "range"));
      }
      $n.append(out, [$fmt("%s (%d)", [$get(sp, "name"), $get(sp, "cost")]), k, why]);
    }
    return out;
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let ts, t, sp, roll, n, i, h, r;
    ts = targets(e, u);
    t = aimed(e, u, ts);
    if ((key === "aim")) {
      i = $n.index(ts, t);
      t = $get(ts, $modn((i + 1), $b.len(ts)));
      $set(e.flags.setdefault("aim", $d([])), u.id, t.id);
      e.say($fmt("%s turns to %s at %s, %d hexes off (needs %d+).", [$n.title(u.name), called(t), e.place(t.hex), distance(u.hex, t.hex), need(e, u, t, "sheep")]), u.side);
      return null;
    }
    sp = $get(SPELLS, key);
    spend(e, u.id, $get(sp, "cost"));
    $n.append(e.events, ["sound", "spell"]);
    if ((key === "raise")) {
      h = raise_hex(e, u);
      $set(e.flags, "raised", (e.flags.get("raised", 0) + 1));
      r = e.spawn($d(["side", u.side, "type", "skeleton", "name", "RISEN", "long", "Risen dead of the Ash Wastes", "a", 3, "d", 3, "m", 3, "steps", 2, "hex", hid(h), "colour", UNDEAD, "formation", "The risen dead", "posture", "attack"]));
      r.mp = 0;
      r.attacked = true;
      e.say($fmt("%s raises the dead: skeletons climb out of the ash at %s.", [u.long, e.place(h)]));
      $n.append(e.events, ["popup", h, "risen", "#c0c8e0"]);
      return null;
    }
    roll = e.rng.randint(1, 6);
    n = need(e, u, t, key);
    t.seen = true;
    if ($lt(roll, n)) {
      e.say($fmt("%s casts %s at %s: rolled %d, needed %d. The spell fails.", [u.long, $n.lower($get(sp, "name")), called(t), roll, n]));
      $n.append(e.events, ["popup", t.hex, "resisted", "#c0c0ff"]);
      return null;
    }
    if ((key === "bolt")) {
      e.say($fmt("%s hurls a bolt of black fire at %s (rolled %d).", [u.long, called(t), roll]));
      $n.append(e.events, ["popup", t.hex, "blasted", "#ff80ff"]);
      e.take_losses([t], 1);
      return null;
    }
    e.say($fmt("%s casts the sheep spell at %s (rolled %d).", [u.long, called(t), roll]));
    ovinate(e, t, u);
    return null;
  };
  $M.ACT = ACT;
  FATES = ["is eaten", "ends up as mutton", "is roasted on an orc spit", "is eaten, wool and all", "goes into a troll stew"];
  $M.FATES = FATES;
  ovinate = (e, t, caster) => {
    let h, hero, s;
    h = t.hex;
    hero = $in(t.kind, HEROES);
    s = e.spawn($d(["id", ("sheep-" + t.id), "side", t.side, "type", "sheep", "name", ($T(hero) ? t.name : "SHEEP"), "a", 0, "d", 1, "m", 4, "steps", 1, "long", ($T(hero) ? $fmt1("A sheep that was %s", called(t)) : $fmt1("A flock that was %s", called(t))), "vp", ($T(hero) ? HERO_SHEEP_VP : SHEEP_VP), "hex", hid(h), "colour", "#bccc98", "formation", "The flock", "was", t.id, "by", caster.id, "fate", e.rng.choice(FATES)]));
    s.mp = 0;
    s.seen = true;
    $n.remove(e, t);
    $n.append(e.flags.setdefault("sheep", []), t.id);
    if ($T(hero)) {
      e.say($fmt1("%s is now a sheep!", t.long));
    } else {
      e.say($fmt1("Baa! The spell turns %s into a flock of sheep.", called(t)));
    }
    $n.append(e.events, ["sound", "baa"]);
    $n.append(e.events, ["popup", h, "Baa!", "#ffffff"]);
    return null;
  };
  $M.ovinate = ovinate;
  unbind = (e, caster) => {
    let back, s, u, h;
    back = [];
    for (const $11 of (($12) => {
      const $r = [];
      let x;
      for (const $13 of $12) {
        x = $13;
        if (!(((x.kind === "sheep") && $eq(s_by(x), caster.id)))) continue;
        $r.push(x);
      }
      return $r;
    })(e.alive())) {
      s = $11;
      u = $get(e.units, $get(s.spec, "was"));
      h = s.hex;
      $n.remove(e, s);
      u.status = "map";
      u.hex = h;
      u.mp = 0;
      {
        const $14 = true;
        u.moved = $14;
        u.attacked = $14;
        u.fired = $14;
      }
      $n.append(back, u);
      $n.append(e.flags.setdefault("restored", []), u.id);
      $n.append(e.events, ["popup", h, "restored", "#ffe080"]);
    }
    e.changed();
    if ($T(back)) {
      e.say($fmt("%s spells die with %s: %d sheep %s %s again.", [((caster.id === "vesska") ? "Her" : "His"), ((caster.id === "vesska") ? "her" : "him"), $b.len(back), (($b.len(back) === 1) ? "is" : "are"), (($b.len(back) === 1) ? "itself" : "themselves")]));
    }
    return null;
  };
  $M.unbind = unbind;
  s_by = (s) => {
    return s.spec.get("by", KING);
  };
  $M.s_by = s_by;
  ON_TURN = (e, side) => {
    let uid, c, u;
    if ((side === "wk")) {
      for (const $15 of CASTERS.items()) {
        const $16 = $u($15);
        uid = $16[0];
        c = $16[1];
        u = $get(e.units, uid);
        if (($T($attr(u, "alive")) && $lt(power(e, uid), $get(c, "power")))) {
          $set(e.flags.setdefault("power", $d([])), uid, (power(e, uid) + 1));
        }
      }
    }
    if ((e.turn === 1)) {
      if ((side === "al")) {
        e.say("Prince Aldric's banners go up over Aldermere. In Silverwood the elves string their bows.");
      } else {
        e.say("In Nightspire the Witch-King opens his book of spells. His horde is already on the road west.");
      }
    }
    if (((e.turn === 2) && (side === "al"))) {
      e.say("Horns in the Ironhills: the dwarves of Ironhold are coming.");
    }
    if ((($get(e.weather(), "id") === "night") && (side === "wk") && ($get(e.weather((e.turn - 1)), "id") !== "night"))) {
      e.say("Night falls, and the dead walk.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    let was, x;
    was = e.units.get(u.spec.get("was"));
    if (($in(u.kind, HEROES) || ($T(was) && $in(was.kind, HEROES)))) {
      $n.append(e.events, ["music", ((u.side === "al") ? "lament" : "triumph")]);
    }
    if ($eq(u.id, KING)) {
      $set(e.flags, "king_dead", e.turn);
      e.say("The Witch-King is dead, and the dead falter.");
      for (const $17 of (($18) => {
        const $r = [];
        let x;
        for (const $19 of $18) {
          x = $19;
          if (!($T(x.type.get("undead")))) continue;
          $r.push(x);
        }
        return $r;
      })(e.alive("wk"))) {
        x = $17;
        e.take_losses([x], 1);
      }
    }
    if ($in(u.id, CASTERS)) {
      unbind(e, u);
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  ON_END_TURN = (e) => {
    if ((e.control.get(parse(CITADEL)) === "al")) {
      e.finish("al", $fmt("Allied victory: Nightspire has fallen. The banners of Aldermere, Silverwood and Ironhold fly over the Witch-King's tower. %s %s", [_score(e), epilogue(e)]));
    } else if ((e.control.get(parse(CITY)) === "wk")) {
      e.finish("wk", $fmt("Dark victory: Aldermere burns. The Witch-King has his revenge, and the Alliance has nothing to go home to. %s %s", [_score(e), epilogue(e)]));
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  lead = (e, side, hexes) => {
    let hs, n;
    hs = (($20) => {
      const $r = [];
      let u;
      for (const $21 of $20) {
        u = $21;
        if (!(($in(u.kind, HEROES) && $in(u.hex, hexes)))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive(side));
    n = $min2(2, $b.sum((($22) => {
      const $r = [];
      let u;
      for (const $23 of $22) {
        u = $23;
        $r.push(u.spec.get("lead", 0));
      }
      return $r;
    })(hs)));
    return [n, $n.join(", ", (($24) => {
      const $r = [];
      let u;
      for (const $25 of $24) {
        u = $25;
        $r.push($n.title(u.name));
      }
      return $r;
    })(hs))];
  };
  $M.lead = lead;
  FORTRESSES = ["citadel", "tower", "city"];
  $M.FORTRESSES = FORTRESSES;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, me, them, n, names, b;
    out = [];
    { const $26 = e.side, $27 = e.enemy(e.side);
      me = $26;
      them = $27;
    }
    if ($T(attackers)) {
      {
        const $30 = lead(e, me, (($28) => {
        const $r = new $S();
        let u;
        for (const $29 of $28) {
          u = $29;
          $r.add(u.hex);
        }
        return $r;
      })(attackers));
        const $31 = $u($30);
        n = $31[0];
        names = $31[1];
      }
      if ($T(n)) {
        $n.append(out, [n, names]);
      }
      b = e.units.get(SAPPER);
      if (($T(b) && $T($attr(b, "alive")) && $eq(b.side, me) && $in(b.hex, (($32) => {
        const $r = new $S();
        let u;
        for (const $33 of $32) {
          u = $33;
          $r.add(u.hex);
        }
        return $r;
      })(attackers)) && $in(e.board.terrain_name(target), FORTRESSES))) {
        $n.append(out, [1, "Brokk's sappers"]);
      }
      if (((me === "wk") && ($get(e.weather(), "id") === "night") && (($34) => {
        let u;
        for (const $35 of $34) {
          u = $35;
          if ($T(u.type.get("undead"))) return true;
        }
        return false;
      })(attackers))) {
        $n.append(out, [1, "the dead by night"]);
      }
    }
    {
      const $36 = lead(e, them, new $S([target]));
      const $37 = $u($36);
      n = $37[0];
      names = $37[1];
    }
    if ($T(n)) {
      $n.append(out, [-n, names]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  _score = (e) => {
    return $fmt("Alliance %d VP, Dark Host %d.", [e.vp("al"), e.vp("wk")]);
  };
  $M._score = _score;
  SHEEP_TALES = $d(["aldric", $d(["grazing", "Prince Aldric ends the battle as a sheep. The king calls it a temporary arrangement, and the court tailor is measuring him for a very small crown.", "safe", "Prince Aldric was driven home with the flock and changed back by the court wizard, mostly. He still flinches at the sight of shears.", "eaten", "Prince Aldric, alas, was eaten. The orcs called him the finest mutton in the kingdom, and the minstrels have been asked not to sing about it.", "restored", "Prince Aldric turned back into himself when the spell broke, in the middle of a mouthful of grass. He insists he was scouting."]), "elowen", $d(["grazing", "Lady Elowen Starbough is still a sheep: by common consent the most graceful sheep anyone has ever seen. The elves are composing a lament of four hundred verses.", "safe", "Lady Elowen was led to safety on a silken halter. The elves are confident the spell will wear off in a century or two.", "eaten", "Lady Elowen Starbough was eaten. The orcs complained that she tasted faintly of moonlight.", "restored", "Lady Elowen came back to herself when the spell broke, and has asked that nobody, ever, mention the bleating."]), "brokk", $d(["grazing", "Brokk Stonehelm is still a sheep, a very bad-tempered one with a fleece the colour of his beard. He has head-butted two healers so far.", "safe", "Brokk Stonehelm was herded back to Aldermere by his own axemen, who will be telling the story in the halls of Ironhold for three hundred years.", "eaten", "Brokk Stonehelm was eaten by trolls, who broke three teeth on him. Ironhold has sworn a blood-feud against all trolls, and all mint sauce.", "restored", "Brokk Stonehelm turned back into a dwarf when the spell broke and went straight back to the fighting without a word. His beard has never quite lost its curl."])]);
  $M.SHEEP_TALES = SHEEP_TALES;
  fate_of = (e, s) => {
    if ((s.status === "dead")) {
      return "eaten";
    }
    if ((s.status === "exited")) {
      return "safe";
    }
    if ((s.status === "gone")) {
      return "restored";
    }
    return "grazing";
  };
  $M.fate_of = fate_of;
  epilogue = (e) => {
    let flock, lines, plain, s, n, bits, f, words, tale;
    flock = (($38) => {
      const $r = [];
      let u;
      for (const $39 of $38) {
        u = $39;
        if (!((u.kind === "sheep"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.units.values());
    lines = [];
    plain = (($40) => {
      const $r = [];
      let s;
      for (const $41 of $40) {
        s = $41;
        if (!(!$in($get(s.spec, "was"), SHEEP_TALES))) continue;
        $r.push(s);
      }
      return $r;
    })(flock);
    if ($T(plain)) {
      n = $d([]);
      for (const $42 of plain) {
        s = $42;
        f = fate_of(e, s);
        $set(n, f, (n.get(f, 0) + 1));
      }
      bits = [];
      for (const $43 of [["safe", "driven to safety"], ["eaten", "eaten"], ["restored", "turned back"], ["grazing", "still grazing"]]) {
        const $44 = $u($43);
        f = $44[0];
        words = $44[1];
        if ($T(n.get(f))) {
          $n.append(bits, $fmt("%d %s", [$get(n, f), words]));
        }
      }
      $n.append(lines, $fmt("%d regiment%s became sheep: %s.", [$b.len(plain), (($b.len(plain) === 1) ? "" : "s"), $n.join(", ", bits)]));
    }
    for (const $45 of flock) {
      s = $45;
      tale = SHEEP_TALES.get($get(s.spec, "was"));
      if ($T(tale)) {
        $n.append(lines, $get(tale, fate_of(e, s)));
      }
    }
    if ($T(e.flags.get("king_dead"))) {
      $n.append(lines, "Malgrith the Witch-King is dead.");
    } else if ($T($attr($get(e.units, KING), "alive"))) {
      $n.append(lines, "Malgrith the Witch-King still watches from his tower.");
    }
    return $n.join(" ", lines);
  };
  $M.epilogue = epilogue;
  VICTORY = (e) => {
    let m, w, t;
    m = $sub(e.vp("wk"), e.vp("al"));
    if ((m >= (MARGIN + 10))) {
      { const $46 = "wk", $47 = "Dark victory. The Alliance is broken.";
        w = $46;
        t = $47;
      }
    } else if ((m >= MARGIN)) {
      { const $48 = "wk", $49 = "Dark marginal victory. The Alliance falls back on Aldermere to count its dead, and its sheep.";
        w = $48;
        t = $49;
      }
    } else if ((m > (MARGIN - 10))) {
      { const $50 = "al", $51 = "Allied marginal victory. Nightspire still stands, but its horde is spent.";
        w = $50;
        t = $51;
      }
    } else {
      { const $52 = "al", $53 = "Allied victory. The Dark Host is broken.";
        w = $52;
        t = $53;
      }
    }
    return [w, $fmt("%s %s %s", [t, _score(e), epilogue(e)])];
  };
  $M.VICTORY = VICTORY;
  LEGEND = $d(["a", "ash", "M", "mountains", "b", "barrows", "X", "citadel", "T", "tower"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Plains", "move", $d(["fly", 1])]), "fields", $d(["name", "Farmland", "move", $d(["fly", 1])]), "woods", $d(["name", "Woods", "move", $d(["elf", 1, "fly", 1])]), "forest", $d(["name", "Silverwood", "colour", "#2e5e3e", "ink", "#183c26", "move", $d(["elf", 1, "fly", 1])]), "hills", $d(["name", "Ironhills", "move", $d(["dwarf", 1, "fly", 1])]), "rough", $d(["name", "Moor", "colour", "#9a9474", "move", $d(["dwarf", 1, "fly", 1])]), "marsh", $d(["name", "The Fenmire", "move", $d(["fly", 1])]), "town", $d(["name", "Hamlet", "move", $d(["fly", 1])]), "city", $d(["name", "Aldermere", "move", $d(["fly", 1])]), "ash", $d(["name", "Ash wastes", "colour", "#8e867a", "ink", "#6c6458", "pattern", "rough", "edge", "#4c463e", "z", 2, "move", $d(["foot", 1, "track", 1, "wheel", 2, "fly", 1]), "shift", 0, "open", true, "los", true]), "mountains", $d(["name", "Ashen peaks", "colour", "#5c5458", "ink", "#38323a", "pattern", "hills", "edge", "#28222a", "z", 8, "move", $d(["foot", 3, "track", null, "wheel", null, "elf", 3, "dwarf", 2, "fly", 1]), "shift", -2, "open", false, "los", false]), "barrows", $d(["name", "The Barrows", "colour", "#86907a", "ink", "#545c4c", "pattern", "rough", "edge", "#3a4234", "z", 4, "move", $d(["foot", 2, "track", 3, "wheel", null, "dwarf", 1, "fly", 1]), "shift", -1, "open", false, "los", true]), "citadel", $d(["name", "Nightspire", "colour", "#4a4252", "ink", "#1c1824", "pattern", "city", "edge", "#120e18", "z", 10, "move", $d(["foot", 1, "track", 2, "wheel", 2, "fly", 1]), "shift", -2, "open", false, "los", false, "stand", true]), "tower", $d(["name", "The Black Tower", "colour", "#5c5460", "ink", "#221e28", "pattern", "town", "edge", "#18121c", "z", 9, "move", $d(["foot", 1, "track", 2, "wheel", 2, "fly", 1]), "shift", -2, "open", false, "los", false, "stand", true])]);
  $M.TERRAIN = TERRAIN;
  HEXSIDES = $d(["river", $d(["name", "The Greywater", "cost", $d(["foot", 1, "track", 2, "wheel", 2, "elf", 1, "dwarf", 1, "fly", 0]), "halve", false])]);
  $M.HEXSIDES = HEXSIDES;
  MAP = [":..:.fFFFFFh.mm.rraaMMMM", ":.:..fFFFFF..mmm.raaaMMM", ".:.:.FFFFFf.mmm..rraaaMM", ":.f.:.FFFf.r.m...raaaaaM", ".:.:.:.ff...r...Trraaaaa", ":.:t.:..:....r..r.aarMMa", ".C:.:.:..:....r..raaaXMa", ":t.:.:.:..:..r..r.araMaa", ".:.:.::.:..r...r.rraaaaa", ":.:.f..h.:...rbb.raaaaaM", ".:..fhhrh...r.b..rraaaMM", ":.:.hhrhhrh..r..r.aaaMMM", ".:.hhrhhMhrh.r.r..aMMMMM", ":.:hhMMhhrhhr..r.rMMMMMM"];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  RIVERS = [["river", (() => {
    const $r = [];
    let r;
    for (let $55 = 1, $55e = (ROWS + 1); $55 < $55e; $55 += 1) {
      r = $55;
      $r.push($fmt1("11%02d:NE,SE", r));
    }
    return $r;
  })()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", [CITY, "0607", "1107", "1207", "1707", "2108", CITADEL]], ["trail", ["0406", "0705", "0903"]], ["trail", ["0507", "0811", "0914"]], ["trail", ["2108", "1905", "1705"]], ["trail", ["1707", "1510"]]];
  $M.ROADS = ROADS;
  LABELS = $d([CITY, "Aldermere", CITADEL, "Nightspire", "1705", "Black Tower", "1107", "Greyford", "1510", "Barrows", "0406", "Millbrook", "0802", "Silverwood", "0912", "Ironhills", "1402", "Fenmire", "2003", "Ash Wastes", "0914", "To Ironhold"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d([CITY, $d(["name", "Aldermere", "vp", 10, "owner", "al"]), CITADEL, $d(["name", "Nightspire", "vp", 10, "owner", "wk"]), "1705", $d(["name", "The Black Tower", "vp", 3, "owner", "wk"]), "1107", $d(["name", "Greyford", "vp", 2, "owner", "al"]), "1510", $d(["name", "The Barrows", "vp", 2, "owner", "wk"])]);
  $M.OBJECTIVES = OBJECTIVES;
  EXITS = $d(["al", $d(["hexes", ["W"], "vp", SAFE_VP, "types", ["sheep"]])]);
  $M.EXITS = EXITS;
  SUPPLY = $d(["al", $dict($d(["from", ["W"], "range", 20])), "wk", $dict($d(["from", ["E"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  hero_values = (u) => {
    return $fmt("+%d-%d-%d", [u.spec.get("lead", 0), u.defense, u.max_mp]);
  };
  $M.hero_values = hero_values;
  UNIT_TYPES = $d(["guard", $d(["name", "City watch", "symbol", "infantry", "move", "foot"]), "foot", $d(["name", "Men-at-arms", "symbol", "infantry", "move", "foot"]), "knights", $d(["name", "Knights", "symbol", "horse", "move", "track", "armor", true, "sound", "hooves"]), "outriders", $d(["name", "Light horse", "symbol", "horse", "move", "track", "spot", 3, "sound", "hooves"]), "archers", $d(["name", "Longbowmen", "symbol", "bow", "move", "foot", "zoc", false, "support", true, "fight", "bow"]), "wardens", $d(["name", "Elven wardens", "symbol", "infantry", "move", "elf"]), "elfbows", $d(["name", "Elven archers", "symbol", "bow", "move", "elf", "zoc", false, "support", true, "fight", "bow", "spot", 3]), "elfhorse", $d(["name", "Elven riders", "symbol", "horse", "move", "track", "spot", 3, "sound", "hooves"]), "axes", $d(["name", "Dwarf axemen", "symbol", "axe", "move", "dwarf", "at", true]), "xbows", $d(["name", "Dwarf crossbows", "symbol", "bow", "move", "dwarf", "zoc", false, "support", true, "fight", "bow"]), "engine", $d(["name", "Siege engine", "symbol", "artillery", "move", "dwarf", "zoc", false, "support", true, "fate", "is smashed"]), "orcs", $d(["name", "Orc warband", "symbol", "infantry", "move", "foot"]), "blackguard", $d(["name", "Black Guard", "symbol", "infantry", "move", "foot", "at", true]), "wolves", $d(["name", "Wolf riders", "symbol", "wolf", "move", "track", "spot", 3, "sound", "move"]), "orcbows", $d(["name", "Orc archers", "symbol", "bow", "move", "foot", "zoc", false, "support", true, "fight", "bow"]), "troll", $d(["name", "Troll", "symbol", "troll", "move", "foot", "at", true, "fate", "falls with a crash"]), "wyvern", $d(["name", "Wyvern", "symbol", "wyvern", "move", "fly", "spot", 4, "fate", "falls out of the sky"]), "skeleton", $d(["name", "Skeletons", "symbol", "skull", "move", "foot", "undead", true, "fate", "crumbles to dust"]), "wights", $d(["name", "Barrow-wights", "symbol", "skull", "move", "foot", "undead", true, "fate", "fades into the dark"]), "dread", $d(["name", "Dread riders", "symbol", "horse", "move", "track", "undead", true, "armor", true, "sound", "hooves", "fate", "crumbles to dust"]), "hero", $d(["name", "Hero", "symbol", "hero", "move", "foot", "zoc", false, "stack", 0, "under", true, "values", hero_values, "fate", "is slain"]), "mage", $d(["name", "Sorcerer", "symbol", "mage", "move", "foot", "zoc", false, "stack", 0, "under", true, "values", hero_values, "fate", "is slain"]), "sheep", $d(["name", "Sheep", "symbol", "sheep", "move", "foot", "zoc", false, "stack", 0, "under", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  HUMAN = "#a8bedc";
  $M.HUMAN = HUMAN;
  ELF = "#a6d09c";
  $M.ELF = ELF;
  DWARF = "#d4b48a";
  $M.DWARF = DWARF;
  GOLD = "#e8d48c";
  $M.GOLD = GOLD;
  ORC = "#6c6a48";
  $M.ORC = ORC;
  UNDEAD = "#585a70";
  $M.UNDEAD = UNDEAD;
  BEAST = "#7a4a42";
  $M.BEAST = BEAST;
  DARK = "#38283e";
  $M.DARK = DARK;
  u = $f((uid, side, a, d, m, hx, kind, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "m", "hx", "kind", "formation", "colour", "long"], true);
  $M.u = u;
  hero = $f((uid, side, d, m, hx, lead, colour, long, kw = new $D()) => {
    return $K(u, null, [uid, side, 0, d, m, hx, $n.pop(kw, "type", "hero"), $n.pop(kw, "formation", "Heroes"), colour, long], {steps: 1, lead: lead}, kw);
  }, ["uid", "side", "d", "m", "hx", "lead", "colour", "long"], true);
  $M.hero = hero;
  UNITS = [$K(u, null, ["guard1", "al", 3, 5, 3, CITY, "guard", "Aldermere", HUMAN, "City Watch of Aldermere"], {name: "WATCH", posture: "defend"}), $K(u, null, ["guard2", "al", 3, 4, 3, "0208", "guard", "Aldermere", HUMAN, "Militia of the Lower Town"], {name: "MILITIA", posture: "defend"}), $K(u, null, ["foot1", "al", 5, 5, 4, "0407", "foot", "Aldermere", HUMAN, "The King's Spears"], {name: "SPEARS"}), $K(u, null, ["foot2", "al", 5, 5, 4, "0507", "foot", "Aldermere", HUMAN, "Men-at-arms of the Marches"], {name: "MARCHES"}), $K(u, null, ["foot3", "al", 4, 5, 4, "0406", "foot", "Aldermere", HUMAN, "Levies of Millbrook"], {name: "LEVIES"}), $K(u, null, ["kn1", "al", 7, 4, 6, "0306", "knights", "Silver Lance", HUMAN, "Knights of the Silver Lance"], {name: "LANCE 1"}), $K(u, null, ["kn2", "al", 7, 4, 6, "0308", "knights", "Silver Lance", HUMAN, "Knights of the Silver Lance, second company"], {name: "LANCE 2"}), $K(u, null, ["riders", "al", 3, 2, 7, "0606", "outriders", "Aldermere", HUMAN, "Outriders of the Marches"], {name: "RIDERS", steps: 1}), $K(u, null, ["bow1", "al", 4, 3, 4, "0307", "archers", "Aldermere", HUMAN, "Longbowmen of Aldermere"], {name: "BOWS", range: 2}), $K(u, null, ["bow2", "al", 4, 3, 4, "0507", "archers", "Aldermere", HUMAN, "Yeoman archers"], {name: "YEOMEN", range: 2}), $K(hero, null, ["aldric", "al", 2, 6, "0306", 1, GOLD, "Prince Aldric of Aldermere"], {name: "ALDRIC", fate: "falls, his lance broken", move: "track", sound: "hooves", vp: 4}), $K(u, null, ["ward1", "al", 4, 5, 5, "0803", "wardens", "Silverwood", ELF, "Wardens of Silverwood"], {name: "WARDENS"}), $K(u, null, ["ward2", "al", 4, 5, 5, "1004", "wardens", "Silverwood", ELF, "Wardens of the Greywater"], {name: "GREYWAT"}), $K(u, null, ["ebow1", "al", 5, 3, 5, "0903", "elfbows", "Silverwood", ELF, "Archers of Silverwood"], {name: "ARCHERS", range: 3}), $K(u, null, ["ebow2", "al", 5, 3, 5, "1003", "elfbows", "Silverwood", ELF, "Starbough archers"], {name: "STARBOW", range: 3}), $K(u, null, ["eride", "al", 5, 3, 7, "0705", "elfhorse", "Silverwood", ELF, "Elven riders of the glades"], {name: "GLADES"}), $K(hero, null, ["elowen", "al", 2, 5, "0903", 1, GOLD, "Lady Elowen Starbough"], {name: "ELOWEN", fate: "falls, and the elves sing no more that day", move: "elf", vp: 4}), $K(u, null, ["axe1", "al", 6, 7, 3, null, "axes", "Ironhold", DWARF, "Axes of Ironhold"], {name: "AXES 1", steps: 3, arrive: 2, at: ["0814", "0914"]}), $K(u, null, ["axe2", "al", 6, 7, 3, null, "axes", "Ironhold", DWARF, "Hearthguard of Ironhold"], {name: "AXES 2", steps: 3, arrive: 2, at: ["0914", "1014"]}), $K(u, null, ["axe3", "al", 6, 7, 3, null, "axes", "Ironhold", DWARF, "Deepdelvers"], {name: "DELVERS", steps: 3, arrive: 2, at: ["1014", "0814"]}), $K(u, null, ["xbow", "al", 4, 4, 3, null, "xbows", "Ironhold", DWARF, "Crossbows of Ironhold"], {name: "XBOWS", range: 2, arrive: 2, at: ["0914"]}), $K(u, null, ["engine", "al", 6, 2, 2, null, "engine", "Ironhold", DWARF, "The Wallbreaker, a dwarf siege engine"], {name: "ENGINE", range: 3, steps: 1, arrive: 3, at: ["0914", "0814"]}), $K(hero, null, ["brokk", "al", 3, 3, null, 1, GOLD, "Brokk Stonehelm"], {name: "BROKK", fate: "falls, axe in hand, on a heap of orcs", move: "dwarf", arrive: 2, at: ["0914"], vp: 4}), $K(u, null, ["bg1", "wk", 6, 6, 3, CITADEL, "blackguard", "Nightspire", ORC, "The Black Guard"], {name: "BLACK GD", posture: "defend", steps: 3}), $K(u, null, ["bg2", "wk", 6, 6, 3, CITADEL, "blackguard", "Nightspire", ORC, "The Iron Fangs"], {name: "FANGS", posture: "defend"}), $K(hero, null, ["malgrith", "wk", 3, 5, CITADEL, 2, DARK, "Malgrith the Witch-King"], {name: "MALGRITH", type: "mage", vp: 10, fate: "falls, and his crown rolls across the stones"}), $K(u, null, ["orc3", "wk", 5, 4, 4, "1705", "orcs", "The Black Horde", ORC, "Tower warband"], {name: "TOWER", posture: "defend"}), $K(u, null, ["obow", "wk", 3, 3, 4, "1705", "orcbows", "The Black Horde", ORC, "Orc archers"], {name: "O BOWS", range: 2, posture: "defend"}), $K(u, null, ["wyvern", "wk", 5, 3, 8, "2005", "wyvern", "Beasts", BEAST, "The Witch-King's wyvern"], {name: "WYVERN"}), $K(u, null, ["orc1", "wk", 5, 4, 4, "1506", "orcs", "The Black Horde", ORC, "Skullsplitters"], {name: "SKULLS"}), $K(u, null, ["orc2", "wk", 5, 4, 4, "1507", "orcs", "The Black Horde", ORC, "Bloodhands"], {name: "BLOODHND"}), $K(u, null, ["orc4", "wk", 5, 4, 4, "1407", "orcs", "The Black Horde", ORC, "Ash Goblins"], {name: "GOBLINS"}), $K(u, null, ["troll1", "wk", 8, 6, 3, "1508", "troll", "Beasts", BEAST, "Hill trolls"], {name: "TROLLS", steps: 3}), $K(u, null, ["wolf1", "wk", 4, 3, 7, "1405", "wolves", "The Black Horde", ORC, "Wolf riders of the north"], {name: "WOLVES"}), $K(u, null, ["wolf2", "wk", 4, 3, 7, "1409", "wolves", "The Black Horde", ORC, "Wolf riders of the south"], {name: "WARGS"}), $K(hero, null, ["uzgar", "wk", 3, 5, "1506", 1, DARK, "Uzgar Skullsplitter"], {name: "UZGAR", fate: "is slain, and his warband howls", vp: 3}), $K(hero, null, ["vesska", "wk", 2, 5, "1507", 1, DARK, "Vesska the hag"], {name: "VESSKA", fate: "is cut down, cursing", type: "mage", vp: 3}), $K(u, null, ["wights", "wk", 5, 5, 3, "1510", "wights", "The dead", UNDEAD, "Barrow-wights"], {name: "WIGHTS"}), $K(u, null, ["skel1", "wk", 4, 5, 3, "1610", "skeleton", "The dead", UNDEAD, "Skeleton legion"], {name: "BONES", steps: 3}), $K(u, null, ["skel2", "wk", 4, 5, 3, "1511", "skeleton", "The dead", UNDEAD, "The drowned legion"], {name: "DROWNED", steps: 3}), $K(hero, null, ["morrowgast", "wk", 2, 4, "1610", 1, DARK, "Morrowgast the lich"], {name: "MORROW", type: "mage", vp: 3, fate: "crumbles into dust and a smell of old books"}), $K(u, null, ["troll2", "wk", 8, 6, 3, null, "troll", "Beasts", BEAST, "Cave trolls"], {name: "CAVE TRL", steps: 3, arrive: 2, at: ["2407", "2408"]}), $K(u, null, ["dread", "wk", 6, 4, 6, null, "dread", "The dead", UNDEAD, "Dread riders"], {name: "DREAD", arrive: 2, at: ["2406", "2407"]}), $K(u, null, ["orc5", "wk", 5, 4, 4, null, "orcs", "The Black Horde", ORC, "Ashmaw warband"], {name: "ASHMAW", arrive: 3, at: ["2408", "2409"]})];
  $M.UNITS = UNITS;
  Host = $class("Host", ai.AI, {
    begin: function () {
      const self = this;
      $super(Host, "begin").call(self);
      self.declined = new $S();
      return null;
    },
    next_move: function () {
      const self = this;
      let act, c;
      act = $super(Host, "next_move").call(self);
      if (($eq(act, ["end"]) && (self.e.phase === "move"))) {
        c = self.next_cast();
        if ($T(c)) {
          return c;
        }
      }
      return act;
    },
    next_cast: function () {
      const self = this;
      let e, uid, u, best, key, t, label, k, why;
      e = self.e;
      for (const $56 of $b.sorted(CASTERS, null, null)) {
        uid = $56;
        u = $get(e.units, uid);
        if ((!$eq(u.side, self.side) || !($T($attr(u, "alive"))) || $in(uid, self.declined) || $T(has_cast(e, uid)))) {
          continue;
        }
        self.declined.add(uid);
        best = self.spell_for(u);
        if ((best == null)) {
          continue;
        }
        {
          const $57 = best;
          const $58 = $u($57);
          key = $58[0];
          t = $58[1];
        }
        if ((t != null)) {
          $set(e.flags.setdefault("aim", $d([])), uid, t.id);
        }
        for (const $59 of e.actions(u)) {
          const $60 = $u($59);
          label = $60[0];
          k = $60[1];
          why = $60[2];
          if (($eq(k, key) && !$T(why))) {
            return ["act", uid, key];
          }
        }
      }
      return null;
    },
    spell_for: function (u) {
      const self = this;
      let e, p, spells, best, t, d, k, v, sp, chance;
      e = self.e;
      p = power(e, u.id);
      spells = $get($get(CASTERS, u.id), "spells");
      best = null;
      for (const $61 of targets(e, u)) {
        t = $61;
        d = distance(u.hex, t.hex);
        for (const $62 of ["sheep", "bolt"]) {
          k = $62;
          sp = $get(SPELLS, k);
          if ((!$in(k, spells) || $lt(p, $get(sp, "cost")) || $gt(d, $get(sp, "range")))) {
            continue;
          }
          chance = ((7 - need(e, u, t, k)) / 6.0);
          if ((k === "sheep")) {
            v = $mul(worth(t), chance);
          } else {
            v = (chance * (1.5 + (($in(t.kind, HEROES) && (t.steps === 1)) ? 8 : 0)));
            if (($in("sheep", spells) && ((p - 1) < $get($get(SPELLS, "sheep"), "cost")) && $ge(p, $get($get(SPELLS, "sheep"), "cost")))) {
              v = (v - 1.5);
            }
          }
          if (((best == null) || $gt(v, $get(best, 0)))) {
            best = [v, k, t];
          }
        }
      }
      if (($in("raise", spells) && $ge(p, $get($get(SPELLS, "raise"), "cost")) && (e.flags.get("raised", 0) < RAISE_MAX) && (raise_hex(e, u) != null))) {
        v = (2.0 - ($T(targets(e, u)) ? 1.5 : 0));
        if (((best == null) || $gt(v, $get(best, 0)))) {
          best = [v, "raise", null];
        }
      }
      if (((best == null) || ($get(best, 0) < 1.0))) {
        return null;
      }
      return [$get(best, 1), $get(best, 2)];
    },
    score: function (u, h) {
      const self = this;
      let e, s;
      e = self.e;
      if ($in(u.kind, HEROES)) {
        return self.hero_score(u, h);
      }
      s = $super(Host, "score").call(self, u, h);
      if ((u.kind === "sheep")) {
        s = $sub(s, $mul($get(h, 0), 1.5));
        if ((($63) => {
          let x;
          for (const $64 of $63) {
            x = $64;
            if (!((x !== u))) continue;
            if ((($attr(x, "attack") > 0) && !$T(x.supports))) return true;
          }
          return false;
        })(e.at(h, u.side))) {
          s = (s + 6);
        }
      }
      return s;
    },
    hero_score: function (u, h) {
      const self = this;
      let e, friends, strength, s, known, d;
      e = self.e;
      if ($eq(u.id, KING)) {
        return ((-(distance(h, parse(CITADEL))) * 6) + ($eq(h, u.hex) ? 0.3 : 0));
      }
      friends = (($65) => {
        const $r = [];
        let x;
        for (const $66 of $65) {
          x = $66;
          if (!(((x !== u) && ($attr(x, "attack") > 0) && !$T(x.supports) && !$in(x.kind, HEROES)))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(h, u.side));
      strength = $b.sum((($67) => {
        const $r = [];
        let x;
        for (const $68 of $67) {
          x = $68;
          $r.push($attr(x, "attack"));
        }
        return $r;
      })(friends));
      s = ($T(friends) ? $mul($min2(strength, 16), 0.5) : (-25 - $mul(self.threat.get(h, 0), 0.1)));
      known = (($69) => {
        const $r = [];
        let _, k;
        for (const $70 of $69) {
          const $71 = $u($70);
          _ = $71[0];
          k = $71[1];
          $r.push(k);
        }
        return $r;
      })(self.enemies());
      d = $b.min($or((($72) => {
        const $r = [];
        let k;
        for (const $73 of $72) {
          k = $73;
          $r.push(distance(h, k));
        }
        return $r;
      })(known), () => [12]));
      if ($in(u.id, CASTERS)) {
        s = (s + (((2 <= d) && (d <= 3)) ? 6 : ((d === 1) ? 3 : -d)));
      } else {
        s = (s + ((d === 1) ? 6 : -d));
      }
      s = $sub(s, e.board.terrain(h).get("shift", 0));
      if ($eq(h, u.hex)) {
        s = (s + 0.3);
      }
      return s;
    },
  });
  $M.Host = Host;
  AI_CLASS = Host;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#16121c", "panel", "#26202e", "light", "#6e6280", "dark", "#06040a", "accent", "#d8b870", "button", "#3e3450", "button_hi", "#8a7ca0", "button_lo", "#16121c", "red", "#b02a3a"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE WAR. The Alliance moves first. Its men, elves and dwarves must cross the Greywater and storm Nightspire, the Witch-King's citadel in the east, while his horde marches on Aldermere in the west. The dwarves arrive from the south on turn 2 and their siege engine on turn 3. Each day has four turns, dawn, day, dusk and night; at night units see only the next hex and the dead gain a column attacking.", "HEROES. Aldric, Elowen and Brokk, and Malgrith, Vesska, Morrowgast and Uzgar, don't count for stacking and can't attack alone. A hero in the hex of a unit that attacks gives the attack his lead in columns (+1, the Witch-King +2); a hero in a hex attacked takes his lead away. No more than 2 columns either way. Brokk gives one more against walls. Heroes take losses last in their hex, but alone they are easily killed.", "SPELLS. Malgrith, Vesska and Morrowgast are sorcerers. In the movement phase each can cast one spell a turn at an enemy unit the Dark Host can see: select the sorcerer and use the buttons. 'At:' picks the target. SHEEP (3 power, 3 hexes) turns the target, hero or regiment, into a sheep on a roll of 4 or more (Malgrith 3); BOLT (1 power, 2 hexes) takes a step; RAISE (3 power) brings up a band of skeletons, three in a game at most. A spell at a unit within 2 hexes of Elowen needs one more. Power comes back a point a turn.", $fmt("SHEEP. A sheep can't fight. If the Dark Host kills it, it scores %d (%d for a hero); if the Alliance gets it off the west edge it scores %d. Keep sheep stacked with troops: they take losses last. If the sorcerer who cast the spell dies, the sheep he or she made are themselves again. If Malgrith dies, the dead each lose a step too.", [SHEEP_VP, HERO_SHEEP_VP, SAFE_VP]), $fmt1("WINNING. If the Alliance holds Nightspire, or the Dark Host Aldermere, at the end of a turn, it wins at once. Otherwise each side scores every enemy step destroyed, the places it holds (Aldermere and Nightspire 10, the Black Tower 3, Greyford and the Barrows 2) and the sheep; heroes slain are worth 4 to the Dark Host and 3 to the Alliance, Malgrith 10. Aldermere's and Nightspire's walls give two columns, as do the Black Tower's, and their defenders lose a step rather than retreat. The Dark Host must finish %d VP ahead to win.", MARGIN)];
  $M.HELP = HELP;
  ICON = "nightspire";
  $M.ICON = ICON;
  draw_icon = grognard.icon("nightspire")((p, n) => {
    let i, x, y;
    p.fill("#4a3a6a");
    p.disc($mul(n, 0.8), $mul(n, 0.2), $mul(n, 0.08), "#e8e0c0");
    p.rect($mul(n, 0.52), $mul(n, 0.18), $mul(n, 0.2), $mul(n, 0.6), "#16121c");
    for (let $74 = 0, $74e = 3; $74 < $74e; $74 += 1) {
      i = $74;
      p.rect($mul(n, (0.52 + (i * 0.075))), $mul(n, 0.12), $mul(n, 0.05), $mul(n, 0.07), "#16121c");
    }
    p.rect($mul(n, 0.6), $mul(n, 0.32), $mul(n, 0.04), $mul(n, 0.06), "#e0c040");
    p.disc($mul(n, 0.5), $mul(n, 1.25), $mul(n, 0.62), "#5a8a40");
    for (const $75 of [[0.26, 0.66], [0.36, 0.62], [0.44, 0.68], [0.32, 0.74], [0.22, 0.74], [0.42, 0.76]]) {
      const $76 = $u($75);
      x = $76[0];
      y = $76[1];
      p.disc($mul(n, x), $mul(n, y), $mul(n, 0.09), "#f2eee2");
    }
    p.disc($mul(n, 0.52), $mul(n, 0.62), $mul(n, 0.07), "#26202a");
    for (const $77 of [0.24, 0.3, 0.38, 0.44]) {
      x = $77;
      p.rect($mul(n, x), $mul(n, 0.8), $mul(n, 0.03), $mul(n, 0.1), "#26202a");
    }
    return null;
  });
  $M.draw_icon = draw_icon;
  counters.PICTURES.update($d(["sheep", ["..#####.##.", ".#+++++####", "#+++++++##.", "#++++++++#.", ".#+++++++#.", "..#######..", "..#.#..#.#.", "..#.#..#.#."], "hero", ["...........", ".#...#...#.", ".##.###.##.", ".#########.", ".#+#+#+#+#.", ".#########.", "...........", "..........."], "mage", [".....#.....", "....###..+.", "...#####.#.", "..#######..", ".#########.", "....###..#.", "...#####.#.", "..#######.."], "bow", ["...##......", "..#..#.....", ".#....#....", ".#+++++####", ".#....#....", "..#..#.....", "...##......", "..........."], "axe", [".##..#..##.", "###..#..###", "####.#.####", "###..#..###", ".##..#..##.", ".....#.....", ".....#.....", ".....#....."], "troll", ["....###....", "...#####...", ".#.#####.#.", ".#########.", "...#####...", "...#####...", "...##.##...", "..###.###.."], "skull", ["...#####...", "..#+++++#..", "..#.#+#.#..", "..#+++++#..", "...#+#+#...", "...#####...", "...........", "..........."], "wolf", [".........#.", "........###", "#.######.##", ".#########.", "..#######..", "..#.....#..", "..#.....#..", ".##....##.."], "wyvern", ["#.........#", "##.......##", "###.###.###", ".#########.", "..#######..", "....###....", ".....#.....", "....#.#...."]]));
  _pictured = (name) => {
    let draw;
    draw = (p, x, y, w, h, c) => {
      counters.picture(p, name, x, y, w, h, c, c);
      return null;
    };
    grognard.symbol(name)(draw);
    return null;
  };
  $M._pictured = _pictured;
  for (const $78 of ["sheep", "hero", "mage", "bow", "axe", "troll", "skull", "wolf", "wyvern"]) {
    _name = $78;
    _pictured(_name);
  }
  $set(sound.EFFECTS, "baa", (() => sound.seq(...(() => {
    const $r = [];
    let k;
    for (let $80 = 0, $80e = 16; $80 < $80e; $80 += 1) {
      k = $80;
      $r.push(sound.tone(((410 + (40 * $modn(k, 2))) - (4 * k)), 0.035, "saw", 0.16));
    }
    return $r;
  })())));
  $set(sound.EFFECTS, "spell", (() => sound.mixdown(sound.seq(...(() => {
    const $r = [];
    let k;
    for (let $82 = 0, $82e = 10; $82 < $82e; $82 += 1) {
      k = $82;
      $r.push(sound.tone((440 * Math.pow(2, (k / 5))), 0.06, "sine", 0.16));
    }
    return $r;
  })()), sound.whoosh(0.6, 0.4))));
  MUSIC = $d(["alliance", $d(["tempo", 200, "bar", 6, "chords", "D D C D  D G A D  G G D D  C C A D", "lead", ["triangle", 0.5, 0.09], "melody", "\n            D5 - F#5 A5 - F#5 | D5 - F#5 A5 - D6 | C6 - B5 A5 - G5 |\n            F#5 - E5 D5 - .   | A4 - D5 F#5 - A5 | B5 - A5 G5 - B5 |\n            A5 - G5 E5 - C#5  | D5 - - - . .     | G5 - A5 B5 - G5 |\n            D6 - B5 G5 - B5   | A5 - F#5 D5 - F#5 | A5 - - A5 - .  |\n            G5 - E5 C5 - E5   | G5 - A5 G5 - E5  | E5 - F#5 G5 - E5 |\n            D5 - - - . .", "voices", [["square", 0.15, 0.025, "D3 - - - - -"], ["triangle", 0.5, 0.16, "R2 - . F2 - ."], ["square", 0.25, 0.015, ". T4 F4 . T4 F4"]], "drums", "k . h s . h"]), "dark", $d(["tempo", 132, "bar", 8, "chords", "Dm Eb Dm Eb  Gm A Dm Dm", "lead", ["sine", 0.5, 0.15], "melody", "\n            A4 - - - D5 - F5 -  | Eb5 - - - - - D5 - |\n            A4 - - - D5 - F5 -  | G5 - - - Eb5 - - - |\n            D5 - - - Bb4 - G4 - | A4 - - - C#5 - E5 - |\n            F5 - E5 - D5 - C#5 - | D5 - - - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - - - - - - -"], ["sine", 0.5, 0.05, "F3 - - - - - - -"], ["square", 0.12, 0.02, "R4 . . . . . F4 ."]], "drums", "k . k . . . . ."]), "lament", $d(["loop", false, "tempo", 180, "bar", 4, "tail", 0.3, "chords", "Dm A Dm", "lead", ["triangle", 0.5, 0.14], "melody", "A4 - G4 F4 | E4 - C#4 - | D4 - - -", "voices", [["sine", 0.5, 0.14, "R3 - - -"], ["triangle", 0.5, 0.12, "R2 - - -"]]]), "triumph", $d(["loop", false, "tempo", 360, "bar", 6, "tail", 0.3, "chords", "D D G D", "lead", ["square", 0.3, 0.1], "melody", "D5 . D5 . D5 . | A5 - - - - - | G5 - B5 - D6 - |\n                     D6 - - - - -", "voices", [["triangle", 0.5, 0.16, "R2 - - F2 - -"], ["square", 0.3, 0.03, "F4 - - - - -"]], "drums", "k . . . . ."])]);
  $M.MUSIC = MUSIC;
  MOOD = (e) => {
    let w;
    if ($T(e.over)) {
      w = e.winner;
    } else {
      w = (($sub(e.vp("wk"), e.vp("al")) >= MARGIN) ? "wk" : "al");
    }
    return ((w === "wk") ? "dark" : "alliance");
  };
  $M.MOOD = MOOD;
}
