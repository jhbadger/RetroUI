// Written by tools/port_grognard.py from the Python game emberroad: change that instead.
import { $D, $K, $S, $T, $attr, $b, $class, $d, $eq, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $in, $le, $max2, $min2, $modn, $mul, $n, $or, $set, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, sound, rgb, mix, distance, neighbours, within, hid, parse, Canvas, jitter_points, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, PARTS, TURN_NAME, WEATHER, WEATHER_TYPES, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, STYLE, FORT, DRAGON, BALLISTA, HUNTER, LANTERN, STEP_VP, EXIT_VP, LANTERN_VP, CART_VP, BURN_VP, MARGIN, FOLK, HEROES, BREATH_RANGE, BURNS, SPREADS, SPREAD_ON, fires, burning, breathed, hit_on, fire_value, fire_targets, aimed, what_at, ACTIONS, ACT, breathe, ignite, burn_out, ENTER_COST, ON_TURN, ON_ELIMINATE, lead, COMBAT_SHIFTS, _score, lantern_home, tally, VICTORY, ON_END_TURN, LEGEND, TERRAIN, HEXSIDES, MAP, PLACES, _h, _ch, ROWS, RIVERS, ROADS, LABELS, OBJECTIVES, EXITS, hero_values, folk_values, UNIT_TYPES, DALE, FOLKC, GOLD, KOBOLD, CULT, WYRM, DRAGON_STEPS, u, folk, hero, UNITS, Wyrm, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, _pictured, _name, p_flames, p_stumps, tkinter, _c, _r;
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
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.rgb = rgb;
  $M.mix = mix;
  distance = $req("hexgrid").distance;
  neighbours = $req("hexgrid").neighbours;
  within = $req("hexgrid").within;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  $M.distance = distance;
  $M.neighbours = neighbours;
  $M.within = within;
  $M.hid = hid;
  $M.parse = parse;
  Canvas = $req("terrain").Canvas;
  jitter_points = $req("terrain").jitter_points;
  $M.Canvas = Canvas;
  $M.jitter_points = jitter_points;
  ID = "emberroad";
  $M.ID = ID;
  TITLE = "The Ember Road";
  $M.TITLE = TITLE;
  SUBTITLE = "The flight from the dragon";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["For four hundred years Ashkarr the Ember Wyrm slept under the Cinder Peaks, and the Dale of Corrow forgot to be afraid of it. Three nights ago the mountain split open. Ashby burned first, and the sky over the dale has been red ever since.", "Margravine Isolde has given the only order there is to give: load the carts and take the Ember Road west to Wardenford, the old keep on the one bridge over the Lenn, and get across. Her knights, her men-at-arms and the village militia will hold the road behind them.", "The kobolds who worship the wyrm are already coming down out of the peaks, and above them flies Ashkarr itself. On the keep at Wardenford waits the Wyrmbane, a crossbow the size of a barn, and old Hallam, who says he has killed a dragon before. Nobody believes him."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "dl", "name", "Dalesfolk", "adj", "Dale", "colour", "#b8c8a0", "ink", "#101810", "flag", "cross", "posture", "defend", "singular", false, "about", "Get the refugees and the Lantern of Hollin over the bridge at Wardenford and off the west edge, and hold Wardenford until they are across."]), $d(["id", "dr", "name", "Ember Horde", "adj", "Horde", "colour", "#a04a2a", "ink", "#f4e4c4", "flag", "star", "posture", "attack", "singular", true, "about", "Burn the dale, catch the carts before they reach the bridge, and take Wardenford."])];
  $M.SIDES = SIDES;
  ORDER = ["dl", "dr"];
  $M.ORDER = ORDER;
  TURNS = 8;
  $M.TURNS = TURNS;
  PARTS = ["Morning", "Afternoon", "Evening", "Night"];
  $M.PARTS = PARTS;
  TURN_NAME = (t) => {
    return [$fmt1("Day %d", (Math.floor((t - 1) / 4) + 1)), $get(PARTS, $modn((t - 1), 4))];
  };
  $M.TURN_NAME = TURN_NAME;
  WEATHER = $d([1, "smoke", 3, "dusk", 4, "night", 5, "smoke", 7, "dusk", 8, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["smoke", $d(["name", "Smoke on the wind", "icon", "sun", "air", false]), "dusk", $d(["name", "Evening", "icon", "fog", "air", false, "spot", 2]), "night", $d(["name", "Night: the wyrm roosts", "icon", "cloud", "air", false, "spot", 1])]);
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
  FORT = "0408";
  $M.FORT = FORT;
  DRAGON = "ashkarr";
  $M.DRAGON = DRAGON;
  BALLISTA = "wyrmbane";
  $M.BALLISTA = BALLISTA;
  HUNTER = "hallam";
  $M.HUNTER = HUNTER;
  LANTERN = "lantern";
  $M.LANTERN = LANTERN;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  EXIT_VP = 2;
  $M.EXIT_VP = EXIT_VP;
  LANTERN_VP = 4;
  $M.LANTERN_VP = LANTERN_VP;
  CART_VP = 3;
  $M.CART_VP = CART_VP;
  BURN_VP = 1;
  $M.BURN_VP = BURN_VP;
  MARGIN = -8;
  $M.MARGIN = MARGIN;
  FOLK = ["folk", "relic"];
  $M.FOLK = FOLK;
  HEROES = ["hero"];
  $M.HEROES = HEROES;
  BREATH_RANGE = 2;
  $M.BREATH_RANGE = BREATH_RANGE;
  BURNS = $d(["clear", "scorched", "fields", "scorched", "woods", "charred", "forest", "charred", "town", "ruins"]);
  $M.BURNS = BURNS;
  SPREADS = ["woods", "forest"];
  $M.SPREADS = SPREADS;
  SPREAD_ON = 6;
  $M.SPREAD_ON = SPREAD_ON;
  fires = (e) => {
    return e.flags.setdefault("fires", $d([]));
  };
  $M.fires = fires;
  burning = (e, h) => {
    return (e.board.terrain_name(h) === "burning");
  };
  $M.burning = burning;
  breathed = (e) => {
    return $eq(e.flags.get("breathed"), e.turn);
  };
  $M.breathed = breathed;
  hit_on = (e, u, h) => {
    if ((e.board.terrain_name(h) === "fort")) {
      return 6;
    }
    return ($in(u.kind, FOLK) ? 3 : 4);
  };
  $M.hit_on = hit_on;
  fire_value = (e, side, h, seen) => {
    let v, u, name, p, folk;
    v = 0.0;
    for (const $1 of e.at(h)) {
      u = $1;
      if ($eq(u.side, side)) {
        return -1;
      }
      if (!$in(u.id, seen)) {
        continue;
      }
      p = ((7 - hit_on(e, u, h)) / 6.0);
      v = (v + (p * ($in(u.kind, FOLK) ? 3.0 : ($in(u.kind, HEROES) ? 4.0 : 1.0))));
    }
    name = e.board.terrain_name(h);
    if ($in(name, BURNS)) {
      v = (v + 0.2);
      folk = (($2) => {
        const $r = [];
        let u;
        for (const $3 of $2) {
          u = $3;
          if (!((!$eq(u.side, side) && $in(u.kind, FOLK) && $in(u.id, seen)))) continue;
          $r.push(u.hex);
        }
        return $r;
      })(e.alive());
      if (($T(e.board.has_road(h)) && (($4) => {
        let f;
        for (const $5 of $4) {
          f = $5;
          if (($gt($get(f, 0), $get(h, 0)) && (distance(f, h) <= 4))) return true;
        }
        return false;
      })(folk))) {
        v = (v + 1.2);
      }
      if ((!($T(e.board.terrain(h).get("los", true))) && (($6) => {
        let f;
        for (const $7 of $6) {
          f = $7;
          if ((distance(f, h) <= 1)) return true;
        }
        return false;
      })(folk))) {
        v = (v + 0.4);
      }
    }
    return v;
  };
  $M.fire_value = fire_value;
  fire_targets = (e, u) => {
    let seen, out, h, v;
    seen = e.visible(u.side);
    out = [];
    for (const $8 of within(u.hex, BREATH_RANGE)) {
      h = $8;
      if (($eq(h, u.hex) || !($T(e.board.on_map(h))) || $T(burning(e, h)))) {
        continue;
      }
      v = fire_value(e, u.side, h, seen);
      if ((v < 0)) {
        continue;
      }
      if (((v === 0) && !$in(e.board.terrain_name(h), BURNS))) {
        continue;
      }
      $n.append(out, [v, h]);
    }
    $n.sort(out, ((x) => [-$get(x, 0), $get(x, 1)]), null);
    return (($9) => {
      const $r = [];
      let v, h;
      for (const $10 of $9) {
        const $11 = $u($10);
        v = $11[0];
        h = $11[1];
        $r.push(h);
      }
      return $r;
    })(out);
  };
  $M.fire_targets = fire_targets;
  aimed = (e, u, ts) => {
    let want, h;
    want = e.flags.get("aim");
    for (const $12 of ts) {
      h = $12;
      if ($eq(hid(h), want)) {
        return h;
      }
    }
    return ($T(ts) ? $get(ts, 0) : null);
  };
  $M.aimed = aimed;
  what_at = (e, h, side) => {
    let seen, n, t;
    seen = e.visible(side);
    n = $b.len((($13) => {
      const $r = [];
      let x;
      for (const $14 of $13) {
        x = $14;
        if (!((!$eq(x.side, side) && $in(x.id, seen)))) continue;
        $r.push(x);
      }
      return $r;
    })(e.at(h)));
    t = $n.lower($get($get(e.board.T, e.board.terrain_name(h)), "name"));
    return $fmt("%s, %s", [t, (n ? $fmt("%d unit%s", [n, ((n === 1) ? "" : "s")]) : "empty")]);
  };
  $M.what_at = what_at;
  ACTIONS = (e, u) => {
    let ts, h, why;
    if ((!$eq(u.id, DRAGON) || (e.phase !== "move"))) {
      return [];
    }
    ts = fire_targets(e, u);
    h = aimed(e, u, ts);
    why = null;
    if (($get(e.weather(), "id") === "night")) {
      why = "the wyrm roosts at night";
    } else if ($T(breathed(e))) {
      why = "has breathed fire this turn";
    } else if ((h == null)) {
      why = "nothing in reach to burn";
    }
    return [[($T(h) ? $fmt1("At: %s", e.place(h)) : "No target"), "aim", (($b.len(ts) > 1) ? null : ($T(ts) ? "nothing else in reach" : $fmt1("nothing within %d hexes will burn", BREATH_RANGE)))], ["Breathe fire", "fire", why]];
  };
  $M.ACTIONS = ACTIONS;
  ACT = (e, u, key) => {
    let ts, h;
    ts = fire_targets(e, u);
    h = aimed(e, u, ts);
    if ((key === "aim")) {
      h = $get(ts, $modn(($n.index(ts, h) + 1), $b.len(ts)));
      $set(e.flags, "aim", hid(h));
      e.say($fmt("Ashkarr turns its head toward %s (%s).", [e.place(h), what_at(e, h, u.side)]), u.side);
      return null;
    }
    breathe(e, u, h);
    return null;
  };
  $M.ACT = ACT;
  breathe = (e, u, h) => {
    let hurt, t, name, alight, roll;
    $set(e.flags, "breathed", e.turn);
    $n.pop(e.flags, "aim", null);
    $n.append(e.events, ["sound", "roar"]);
    $n.append(e.events, ["popup", h, "Fire!", "#ffb040"]);
    hurt = [];
    for (const $15 of (($16) => {
      const $r = [];
      let x;
      for (const $17 of $16) {
        x = $17;
        if (!(!$eq(x.side, u.side))) continue;
        $r.push(x);
      }
      return $r;
    })(e.at(h))) {
      t = $15;
      t.seen = true;
      roll = e.rng.randint(1, 6);
      if ($ge(roll, hit_on(e, t, h))) {
        $n.append(hurt, t);
      }
    }
    name = e.board.terrain_name(h);
    alight = $in(name, BURNS);
    e.say($fmt("Ashkarr breathes fire on %s%s.", [e.place(h), ($T(alight) ? ": it catches" : "")]));
    for (const $18 of hurt) {
      t = $18;
      if ($T($attr(t, "alive"))) {
        e.say($fmt("%s %s.", [t.long, ($in(t.kind, FOLK) ? "burns" : "is caught in the flames")]));
        e.take_losses([t], 1);
      }
    }
    if ($T(alight)) {
      ignite(e, h);
    }
    e.changed();
    return null;
  };
  $M.breathe = breathe;
  ignite = (e, h) => {
    $set(fires(e), hid(h), $get(BURNS, e.board.terrain_name(h)));
    { const $19 = e.bonus, $20 = "dr"; $set($19, $20, ($get($19, $20) + BURN_VP)); }
    e.alter(h, "burning");
    return null;
  };
  $M.ignite = ignite;
  burn_out = (e) => {
    let fs, spread, k, after, n, h;
    fs = fires(e);
    if (!$T(fs)) {
      return null;
    }
    spread = [];
    for (const $21 of $b.sorted(fs.items(), null, null)) {
      const $22 = $u($21);
      k = $22[0];
      after = $22[1];
      h = parse(k);
      if ((after === "charred")) {
        for (const $23 of neighbours(h)) {
          n = $23;
          if (($in(e.board.terrain_name(n), SPREADS) && !$in(n, spread) && (e.rng.randint(1, 6) >= SPREAD_ON))) {
            $n.append(spread, n);
          }
        }
      }
    }
    for (const $24 of $b.sorted(fs.items(), null, null)) {
      const $25 = $u($24);
      k = $25[0];
      after = $25[1];
      e.alter(parse(k), after);
    }
    $set(e.flags, "fires", $d([]));
    for (const $26 of spread) {
      n = $26;
      ignite(e, n);
      e.say($fmt1("The fire spreads through the woods to %s.", e.place(n)));
      $n.append(e.events, ["popup", n, "spreads", "#ffb040"]);
    }
    return null;
  };
  $M.burn_out = burn_out;
  ENTER_COST = (e, unit, a, b, c) => {
    let mc;
    mc = $getattr(unit, "move_class", null);
    if ((mc === "fly")) {
      return 1;
    }
    if ((e.board.terrain_name(b) === "burning")) {
      if ((mc === "wheel")) {
        return null;
      }
      return (c + 2);
    }
    return c;
  };
  $M.ENTER_COST = ENTER_COST;
  ON_TURN = (e, side) => {
    if ((side === "dr")) {
      burn_out(e);
      if (($T(lantern_home(e)) && !($T(e.flags.get("lantern_scored"))))) {
        $set(e.flags, "lantern_scored", true);
        { const $27 = e.bonus, $28 = "dl"; $set($27, $28, ($get($27, $28) + LANTERN_VP)); }
        e.say($fmt1("The Lantern of Hollin is over the Lenn (%d VP more).", LANTERN_VP));
      }
    }
    if ((e.turn === 1)) {
      if ((side === "dl")) {
        e.say("The carts are loaded. Margravine Isolde rides along the column: west, to Wardenford, and do not stop.");
      } else {
        e.say("A roar rolls down from the Cinder Peaks. Ashkarr is awake, and hungry.");
      }
    }
    if (((e.turn === 2) && (side === "dr"))) {
      e.say("The Cinder-sworn, the wyrm's fanatics, come over the peaks behind the kobolds.");
    }
    if (((side === "dr") && ($get(e.weather(), "id") === "night") && ($get(e.weather((e.turn - 1)), "id") !== "night"))) {
      e.say("Night: Ashkarr settles on a hill to sleep, and the fires light the dale.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    let x;
    if ($eq(u.id, DRAGON)) {
      $set(e.flags, "dragon_dead", e.turn);
      e.say("Ashkarr the Ember Wyrm is dead! The kobolds wail and falter.");
      for (const $29 of (($30) => {
        const $r = [];
        let x;
        for (const $31 of $30) {
          x = $31;
          if (!($T(x.type.get("kobold")))) continue;
          $r.push(x);
        }
        return $r;
      })(e.alive("dr"))) {
        x = $29;
        e.take_losses([x], 1);
      }
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  lead = (e, side, hexes) => {
    let hs, n;
    hs = (($32) => {
      const $r = [];
      let u;
      for (const $33 of $32) {
        u = $33;
        if (!(($in(u.kind, HEROES) && $in(u.hex, hexes)))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive(side));
    n = $min2(2, $b.sum((($34) => {
      const $r = [];
      let u;
      for (const $35 of $34) {
        u = $35;
        $r.push(u.spec.get("lead", 0));
      }
      return $r;
    })(hs)));
    return [n, $n.join(", ", (($36) => {
      const $r = [];
      let u;
      for (const $37 of $36) {
        u = $37;
        $r.push($n.title(u.name));
      }
      return $r;
    })(hs))];
  };
  $M.lead = lead;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, me, them, there, dragon_there, n, names, h;
    out = [];
    { const $38 = e.side, $39 = e.enemy(e.side);
      me = $38;
      them = $39;
    }
    there = e.at(target, them);
    dragon_there = (($40) => {
      let u;
      for (const $41 of $40) {
        u = $41;
        if ($eq(u.id, DRAGON)) return true;
      }
      return false;
    })(there);
    if ($T(attackers)) {
      {
        const $44 = lead(e, me, (($42) => {
        const $r = new $S();
        let u;
        for (const $43 of $42) {
          u = $43;
          $r.add(u.hex);
        }
        return $r;
      })(attackers));
        const $45 = $u($44);
        n = $45[0];
        names = $45[1];
      }
      if ($T(n)) {
        $n.append(out, [n, names]);
      }
      if ($T(dragon_there)) {
        if ((($46) => {
          let u;
          for (const $47 of $46) {
            u = $47;
            if ($eq(u.id, BALLISTA)) return true;
          }
          return false;
        })(support)) {
          $n.append(out, [2, "the Wyrmbane"]);
        }
        h = e.units.get(HUNTER);
        if (($T(h) && $T($attr(h, "alive")) && $in(h.hex, (($48) => {
          const $r = new $S();
          let u;
          for (const $49 of $48) {
            u = $49;
            $r.add(u.hex);
          }
          return $r;
        })(attackers)))) {
          $n.append(out, [1, "Hallam's spear"]);
        }
      }
      if ((($50) => {
        let u;
        for (const $51 of $50) {
          u = $51;
          if ($eq(u.id, DRAGON)) return true;
        }
        return false;
      })(attackers)) {
        h = e.units.get(HUNTER);
        if (!(($T(h) && $T($attr(h, "alive")) && $eq(h.hex, target)))) {
          $n.append(out, [1, "dragonfear"]);
        }
      }
    }
    {
      const $52 = lead(e, them, new $S([target]));
      const $53 = $u($52);
      n = $53[0];
      names = $53[1];
    }
    if ($T(n)) {
      $n.append(out, [-n, names]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  _score = (e) => {
    return $fmt("Dalesfolk %d VP, Horde %d.", [e.vp("dl"), e.vp("dr")]);
  };
  $M._score = _score;
  lantern_home = (e) => {
    return ($get(e.units, LANTERN).status === "exited");
  };
  $M.lantern_home = lantern_home;
  tally = (e) => {
    let folk, safe, total, lines, lt;
    folk = (($54) => {
      const $r = [];
      let u;
      for (const $55 of $54) {
        u = $55;
        if (!((u.kind === "folk"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.units.values());
    safe = $b.sum((($56) => {
      const $r = [];
      let u;
      for (const $57 of $56) {
        u = $57;
        if (!((u.status === "exited"))) continue;
        $r.push(u.steps);
      }
      return $r;
    })(folk));
    total = $b.sum((($58) => {
      const $r = [];
      let u;
      for (const $59 of $58) {
        u = $59;
        $r.push(u.max_steps);
      }
      return $r;
    })(folk));
    lines = [$fmt("%d of %d wagonloads of refugees got across the Lenn.", [safe, total])];
    lt = $get(e.units, LANTERN);
    if ((lt.status === "exited")) {
      $n.append(lines, "The Lantern of Hollin burns in a new temple in the west.");
    } else if ((lt.status === "dead")) {
      $n.append(lines, "The Lantern of Hollin is lost, and the kobolds have put it on their altar.");
    } else {
      $n.append(lines, "The Lantern of Hollin is still on the wrong side of the river.");
    }
    if ($T(e.flags.get("dragon_dead"))) {
      $n.append(lines, "Ashkarr the Ember Wyrm is dead, and Hallam is insufferable about it.");
    } else {
      $n.append(lines, "Ashkarr sleeps on the ashes of the dale.");
    }
    return $n.join(" ", lines);
  };
  $M.tally = tally;
  VICTORY = (e) => {
    let m, w, t;
    m = $sub(e.vp("dr"), e.vp("dl"));
    if ((m >= (MARGIN + 10))) {
      { const $60 = "dr", $61 = "Horde victory. The dale is ash, and few escaped it.";
        w = $60;
        t = $61;
      }
    } else if ((m >= MARGIN)) {
      { const $62 = "dr", $63 = "Horde marginal victory. Some of the dale got away, but the wyrm has its feast.";
        w = $62;
        t = $63;
      }
    } else if ((m > (MARGIN - 10))) {
      { const $64 = "dl", $65 = "Dale marginal victory. The dale is lost, but its people are not.";
        w = $64;
        t = $65;
      }
    } else {
      { const $66 = "dl", $67 = "Dale victory. The road to the west was held.";
        w = $66;
        t = $67;
      }
    }
    return [w, $fmt("%s %s %s", [t, _score(e), tally(e)])];
  };
  $M.VICTORY = VICTORY;
  ON_END_TURN = (e) => {
    if ((e.control.get(parse(FORT)) === "dr")) {
      e.finish("dr", $fmt("Horde victory: Wardenford has fallen and the bridge is the wyrm's. Nobody else crosses the Lenn. %s %s", [_score(e), tally(e)]));
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  LEGEND = $d(["K", "fort", "a", "ash", "P", "peaks"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Meadow"]), "fields", $d(["name", "Farmland", "move", $d(["wheel", 1])]), "woods", $d(["name", "Copse", "move", $d(["ranger", 1])]), "forest", $d(["name", "The Greenwold", "move", $d(["ranger", 1])]), "hills", $d(["name", "Hills"]), "rough", $d(["name", "Moor"]), "marsh", $d(["name", "Lenn marshes"]), "town", $d(["name", "Village"]), "fort", $d(["name", "Wardenford", "colour", "#a09a8e", "ink", "#5a524a", "pattern", "city", "edge", "#2e2a26", "z", 10, "move", $d(["foot", 1, "track", 1, "wheel", 1]), "shift", -2, "open", false, "los", false, "stand", true]), "ash", $d(["name", "Cinder wastes", "colour", "#7e746a", "ink", "#5a524a", "pattern", "rough", "edge", "#3e3832", "z", 2, "move", $d(["foot", 1, "track", 1, "wheel", 2]), "shift", 0, "open", true, "los", true]), "peaks", $d(["name", "The Cinder Peaks", "colour", "#4e4440", "ink", "#2a2220", "pattern", "hills", "edge", "#1a1412", "z", 8, "move", $d(["foot", 3, "track", null, "wheel", null]), "shift", -2, "open", false, "los", false]), "burning", $d(["name", "On fire", "colour", "#b8481e", "ink", "#f4b438", "pattern", "flames", "edge", "#4a1206", "z", 11, "move", $d(["foot", 2, "track", 2, "wheel", null]), "shift", 0, "open", true, "los", true]), "scorched", $d(["name", "Scorched earth", "colour", "#6e6254", "ink", "#463c32", "pattern", "grass", "edge", "#3a3028", "z", 1, "move", $d(["foot", 1, "track", 1, "wheel", 1]), "shift", 0, "open", true, "los", true]), "charred", $d(["name", "Charred woods", "colour", "#4c4642", "ink", "#1e1a18", "pattern", "stumps", "edge", "#16120e", "z", 4, "move", $d(["foot", 2, "track", 2, "wheel", 3, "ranger", 2]), "shift", 0, "open", true, "los", true]), "ruins", $d(["name", "Burnt village", "colour", "#6c645c", "ink", "#2a2420", "pattern", "town", "edge", "#26201c", "z", 7, "move", $d(["foot", 1, "track", 1, "wheel", 1]), "shift", -1, "open", false, "los", true])]);
  $M.TERRAIN = TERRAIN;
  HEXSIDES = $d(["major", $d(["name", "The Lenn", "width", 3])]);
  $M.HEXSIDES = HEXSIDES;
  MAP = [":f..mm:.ff:..:..fff.h.rhaPPP", ".:f.m.:.f..:..:.ffF.hhrraaPP", ":.....:..::.:...f...h.rhraaP", ".:..:..:....:.:..f..:.hraaaP", ":.f..:..:.:..f.:..:..hrrraaa", ".f:.:.:..:.:.ff.:..:..hraaaa", ":.:..:..:.:....:.:..:.rhraPa", ".:..:..:.:.:..:.:..:..rraaaa", ":.:..:.:..::.:...:..f.hraaPa", ".:f.:.FF:..:..::..:ff.rhraaa", ":....FFFF.:.:..:.:.f..hraaPP", ".f:.FFFF.:.:.:..:..:.hrraaPP", ":.:.FFF.:.:..:..h.:.hhhraPPP", ".:f..FF..:.:..:hhh.hhrrrPPPP"];
  $M.MAP = MAP;
  PLACES = $d([FORT, "K", "0208", "t", "1308", "t", "1804", "t", "1812", "t", "2207", "t"]);
  $M.PLACES = PLACES;
  MAP = (($68) => {
    const $r = [];
    let r;
    for (const $69 of $68) {
      r = $69;
      $r.push($b.list(r));
    }
    return $r;
  })(MAP);
  $M.MAP = MAP;
  for (const $70 of PLACES.items()) {
    const $71 = $u($70);
    _h = $71[0];
    _ch = $71[1];
    {
      const $72 = parse(_h);
      const $73 = $u($72);
      _c = $73[0];
      _r = $73[1];
    }
    $set($get(MAP, _r), _c, _ch);
  }
  MAP = (($74) => {
    const $r = [];
    let r;
    for (const $75 of $74) {
      r = $75;
      $r.push($n.join("", r));
    }
    return $r;
  })(MAP);
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  RIVERS = [["major", (() => {
    const $r = [];
    let r;
    for (let $77 = 1, $77e = (ROWS + 1); $77 < $77e; $77 += 1) {
      r = $77;
      $r.push($fmt1("03%02d:NE,SE", r));
    }
    return $r;
  })()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["0108", "0308", FORT, "1308", "2207", "2807"]], ["trail", ["0103", "0303", "0403", "0904", "1804"]], ["trail", ["1804", "1308"]], ["trail", ["1812", "1308"]], ["trail", ["1812", "0911", "0509", FORT]], ["trail", ["1804", "2207"]]];
  $M.ROADS = ROADS;
  LABELS = $d([FORT, "Wardenford", "0208", "Westmarch", "1308", "Hollin", "1804", "Thornwick", "1812", "Brackenmoor", "2207", "Ashby", "0403", "Miller's Ford", "0812", "Greenwold", "2605", "Ashkarr's lair", "2701", "Cinder Peaks", "0105", "The West"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d([FORT, $d(["name", "Wardenford", "vp", 1, "owner", "dl"]), "1308", $d(["name", "Hollin", "vp", 3, "owner", "dl"]), "1804", $d(["name", "Thornwick", "vp", 2, "owner", "dl"]), "1812", $d(["name", "Brackenmoor", "vp", 2, "owner", "dl"]), "2207", $d(["name", "Ashby", "vp", 1, "owner", "dl"])]);
  $M.OBJECTIVES = OBJECTIVES;
  EXITS = $d(["dl", $d(["hexes", ["W"], "vp", EXIT_VP, "types", $b.list(FOLK)])]);
  $M.EXITS = EXITS;
  hero_values = (u) => {
    return $fmt("+%d-%d-%d", [u.spec.get("lead", 0), u.defense, u.max_mp]);
  };
  $M.hero_values = hero_values;
  folk_values = (u) => {
    return $fmt("%d VP-%d", [($mul(u.steps, EXIT_VP) + ($eq(u.id, LANTERN) ? LANTERN_VP : 0)), u.max_mp]);
  };
  $M.folk_values = folk_values;
  UNIT_TYPES = $d(["warden", $d(["name", "Keep garrison", "symbol", "infantry", "move", "foot"]), "foot", $d(["name", "Men-at-arms", "symbol", "infantry", "move", "foot"]), "militia", $d(["name", "Village militia", "symbol", "infantry", "move", "foot"]), "knights", $d(["name", "Knights", "symbol", "horse", "move", "track", "armor", true, "sound", "hooves"]), "rangers", $d(["name", "Rangers", "symbol", "bow", "move", "ranger", "spot", 3]), "xbows", $d(["name", "Crossbows", "symbol", "bow", "move", "foot", "zoc", false, "support", true, "fight", "bow"]), "ballista", $d(["name", "Great crossbow", "symbol", "ballista", "move", "foot", "zoc", false, "support", true, "fight", "bow", "fate", "is smashed on its tower"]), "folk", $d(["name", "Refugees", "symbol", "cart", "move", "wheel", "zoc", false, "under", true, "values", folk_values, "fate", "is overtaken, and the carts burn"]), "relic", $d(["name", "Holy relic", "symbol", "lantern", "move", "wheel", "zoc", false, "under", true, "stack", 0, "values", folk_values, "fate", "is taken, and its light goes out"]), "hero", $d(["name", "Hero", "symbol", "hero", "move", "foot", "zoc", false, "stack", 0, "under", true, "values", hero_values, "fate", "is slain"]), "kobolds", $d(["name", "Kobold warband", "symbol", "kobold", "move", "foot", "kobold", true, "fate", "scatters"]), "slingers", $d(["name", "Kobold slingers", "symbol", "sling", "move", "foot", "kobold", true, "zoc", false, "support", true]), "drake", $d(["name", "Drakes", "symbol", "drake", "move", "fly", "spot", 4, "fate", "fall out of the sky"]), "cult", $d(["name", "Cinder-sworn", "symbol", "cult", "move", "foot", "fate", "go into the fire singing"]), "dragon", $d(["name", "Dragon", "symbol", "dragon", "move", "fly", "spot", 4, "sound", "roar", "fight", "roar", "fate", "crashes to the earth, and the ground shakes"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  DALE = "#b8c8a0";
  $M.DALE = DALE;
  FOLKC = "#d8ccae";
  $M.FOLKC = FOLKC;
  GOLD = "#e8d48c";
  $M.GOLD = GOLD;
  KOBOLD = "#9a5a36";
  $M.KOBOLD = KOBOLD;
  CULT = "#6a2a22";
  $M.CULT = CULT;
  WYRM = "#c8401e";
  $M.WYRM = WYRM;
  DRAGON_STEPS = 4;
  $M.DRAGON_STEPS = DRAGON_STEPS;
  u = $f((uid, side, a, d, m, hx, kind, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "m", "hx", "kind", "formation", "colour", "long"], true);
  $M.u = u;
  folk = $f((uid, hx, place, name, kw = new $D()) => {
    return $K(u, null, [uid, "dl", 0, 1, 2, hx, "folk", "Refugees", FOLKC, $fmt1("The folk of %s", place)], {name: name, vp: CART_VP}, kw);
  }, ["uid", "hx", "place", "name"], true);
  $M.folk = folk;
  hero = $f((uid, side, d, m, hx, lead, colour, long, kw = new $D()) => {
    return $K(u, null, [uid, side, 0, d, m, hx, "hero", "Heroes", colour, long], {steps: 1, lead: lead}, kw);
  }, ["uid", "side", "d", "m", "hx", "lead", "colour", "long"], true);
  $M.hero = hero;
  UNITS = [$K(u, null, ["keep", "dl", 3, 5, 3, FORT, "warden", "Wardenford", DALE, "The Wardens of the bridge"], {name: "WARDENS", posture: "defend"}), $K(u, null, [BALLISTA, "dl", 6, 2, 0, FORT, "ballista", "Wardenford", DALE, "The Wyrmbane, the great crossbow on the keep"], {name: "WYRMBANE", range: 3, steps: 1}), $K(hero, null, [HUNTER, "dl", 2, 4, FORT, 1, GOLD, "Old Hallam the wyrm-hunter"], {name: "HALLAM", fate: "is slain, still claiming he had it", vp: 3}), $K(u, null, ["foot1", "dl", 4, 5, 4, "1308", "foot", "The Margravate", DALE, "The Margravine's men-at-arms"], {name: "MEN-AT-A"}), $K(u, null, ["xbow1", "dl", 3, 2, 4, "1308", "xbows", "The Margravate", DALE, "Crossbows of Hollin"], {name: "XBOWS", range: 2}), folk("f_hol1", "1308", "Hollin", "HOLLIN"), folk("f_hol2", "1208", "Hollin market", "MARKET"), $K(u, null, [LANTERN, "dl", 0, 1, 2, "1208", "relic", "Refugees", GOLD, "The Lantern of Hollin and its keepers"], {name: "LANTERN", steps: 1, vp: 6}), $K(u, null, ["kn1", "dl", 6, 4, 6, "1407", "knights", "The Margravate", DALE, "Knights of the Margravine"], {name: "KNIGHTS"}), $K(u, null, ["kn2", "dl", 6, 4, 6, "1409", "knights", "The Margravate", DALE, "The Ashby lances"], {name: "LANCES"}), $K(hero, null, ["isolde", "dl", 2, 6, "1407", 1, GOLD, "Margravine Isolde"], {name: "ISOLDE", move: "track", sound: "hooves", vp: 4, fate: "falls, and her banner with her"}), $K(u, null, ["mil1", "dl", 3, 3, 4, "1804", "militia", "The villages", DALE, "Thornwick militia"], {name: "THORNWK"}), $K(u, null, ["foot2", "dl", 4, 5, 4, "1904", "foot", "The Margravate", DALE, "Men-at-arms of the north march"], {name: "N MARCH"}), folk("f_thn1", "1505", "Thornwick", "THORNWK"), folk("f_thn2", "1504", "the north farms", "FARMS"), $K(u, null, ["mil2", "dl", 3, 3, 4, "1812", "militia", "The villages", DALE, "Brackenmoor militia"], {name: "BRACKEN"}), $K(u, null, ["xbow2", "dl", 3, 2, 4, "1711", "xbows", "The villages", DALE, "Brackenmoor crossbows"], {name: "B XBOWS", range: 2}), folk("f_brk", "1610", "Brackenmoor", "BRACKEN"), $K(u, null, ["rangers", "dl", 3, 3, 5, "1611", "rangers", "The villages", DALE, "Rangers of the Greenwold"], {name: "RANGERS"}), $K(u, null, ["mil3", "dl", 3, 3, 4, "2207", "militia", "The villages", DALE, "Ashby militia, what is left of it"], {name: "ASHBY", steps: 1}), folk("f_ash", "1707", "Ashby", "ASHBY"), $K(u, null, [DRAGON, "dr", 10, 8, 10, "2605", "dragon", "The wyrm", WYRM, "Ashkarr the Ember Wyrm"], {name: "ASHKARR", steps: DRAGON_STEPS, vp: 12}), $K(u, null, ["drake1", "dr", 3, 2, 8, "2604", "drake", "The wyrm", WYRM, "Drakes of the brood"], {name: "BROOD", steps: 1}), $K(u, null, ["drake2", "dr", 3, 2, 8, "2609", "drake", "The wyrm", WYRM, "Young drakes"], {name: "YOUNG", steps: 1}), $K(u, null, ["kob1", "dr", 3, 3, 6, "2406", "kobolds", "Kobolds", KOBOLD, "Scorchtail warband"], {name: "SCORCH"}), $K(u, null, ["kob2", "dr", 3, 3, 6, "2407", "kobolds", "Kobolds", KOBOLD, "Ashfang warband"], {name: "ASHFANG"}), $K(u, null, ["kob3", "dr", 3, 3, 6, "2408", "kobolds", "Kobolds", KOBOLD, "Cinderclaw warband"], {name: "CINDER"}), $K(u, null, ["kob4", "dr", 3, 3, 6, "2503", "kobolds", "Kobolds", KOBOLD, "Soot-eaters"], {name: "SOOT"}), $K(u, null, ["kob5", "dr", 3, 3, 6, "2510", "kobolds", "Kobolds", KOBOLD, "Emberkin"], {name: "EMBERKIN"}), $K(u, null, ["kob6", "dr", 3, 3, 6, "2309", "kobolds", "Kobolds", KOBOLD, "Tunnel-biters"], {name: "BITERS"}), $K(u, null, ["sling1", "dr", 2, 2, 5, "2507", "slingers", "Kobolds", KOBOLD, "Kobold slingers"], {name: "SLINGS", range: 2}), $K(u, null, ["sling2", "dr", 2, 2, 5, "2508", "slingers", "Kobolds", KOBOLD, "Stone-throwers"], {name: "STONES", range: 2}), $K(u, null, ["cult1", "dr", 5, 4, 4, null, "cult", "The Cinder-sworn", CULT, "The Cinder-sworn"], {name: "SWORN", arrive: 2, at: ["2807", "2806"]}), $K(u, null, ["cult2", "dr", 5, 4, 4, null, "cult", "The Cinder-sworn", CULT, "The Ash Choir"], {name: "CHOIR", arrive: 2, at: ["2808", "2807"]}), $K(u, null, ["kob7", "dr", 3, 3, 6, null, "kobolds", "Kobolds", KOBOLD, "Deepscale warband"], {name: "DEEPSCL", arrive: 3, at: ["2804", "2805"]}), $K(u, null, ["kob8", "dr", 3, 3, 6, null, "kobolds", "Kobolds", KOBOLD, "Smokeling warband"], {name: "SMOKE", arrive: 3, at: ["2810", "2809"]})];
  $M.UNITS = UNITS;
  Wyrm = $class("Wyrm", ai.AI, {
    begin: function () {
      const self = this;
      $super(Wyrm, "begin").call(self);
      self.breath_done = false;
      return null;
    },
    next_move: function () {
      const self = this;
      let act, e, d, ts, label, k, why;
      act = $super(Wyrm, "next_move").call(self);
      e = self.e;
      if (($eq(act, ["end"]) && (e.phase === "move") && !$T(self.breath_done))) {
        self.breath_done = true;
        d = $get(e.units, DRAGON);
        if (($eq(d.side, self.side) && $T($attr(d, "alive")))) {
          ts = fire_targets(e, d);
          if (($T(ts) && (fire_value(e, self.side, $get(ts, 0), e.visible(self.side)) >= 0.5))) {
            $set(e.flags, "aim", hid($get(ts, 0)));
            for (const $78 of e.actions(d)) {
              const $79 = $u($78);
              label = $79[0];
              k = $79[1];
              why = $79[2];
              if (((k === "fire") && !$T(why))) {
                return ["act", DRAGON, "fire"];
              }
            }
          }
        }
      }
      return act;
    },
    folk_known: function () {
      const self = this;
      return (($80) => {
        const $r = [];
        let x, h;
        for (const $81 of $80) {
          const $82 = $u($81);
          x = $82[0];
          h = $82[1];
          if (!$in(x.kind, FOLK)) continue;
          $r.push(h);
        }
        return $r;
      })(self.enemies());
    },
    score: function (u, h) {
      const self = this;
      let e, s, folk, d, b, east;
      e = self.e;
      if ($in(u.kind, HEROES)) {
        return self.hero_score(u, h);
      }
      if (((self.side === "dl") && $in(u.kind, FOLK))) {
        return self.folk_score(u, h);
      }
      s = $super(Wyrm, "score").call(self, u, h);
      if ((self.side === "dl")) {
        if ((($attr(u, "attack") > 0) && !$T(u.supports) && (u.max_mp > 0))) {
          folk = (($83) => {
            const $r = [];
            let x;
            for (const $84 of $83) {
              x = $84;
              if (!(($in(x.kind, FOLK) && (x !== u)))) continue;
              $r.push(x.hex);
            }
            return $r;
          })(e.alive("dl"));
          if ($T(folk)) {
            d = $b.min((($85) => {
              const $r = [];
              let f;
              for (const $86 of $85) {
                f = $86;
                $r.push(distance(h, f));
              }
              return $r;
            })(folk));
            east = (($87) => {
              let f;
              for (const $88 of $87) {
                f = $88;
                if (($ge($get(h, 0), $get(f, 0)) && (distance(h, f) <= 2))) return true;
              }
              return false;
            })(folk);
            s = (s + (($T(east) ? 3 : 0) - (Math.max(0, (d - 2)) * 0.6)));
          }
        }
        return s;
      }
      folk = self.folk_known();
      if ($T(folk)) {
        d = $b.min((($89) => {
          const $r = [];
          let f;
          for (const $90 of $89) {
            f = $90;
            $r.push(distance(h, f));
          }
          return $r;
        })(folk));
        if ($eq(u.id, DRAGON)) {
          s = (s + (((1 <= d) && (d <= BREATH_RANGE)) ? 14 : (10.0 / (1 + d))));
        } else if (($attr(u, "attack") > 0)) {
          s = (s + (10.0 / (1 + d)));
        }
      }
      if ($eq(u.id, DRAGON)) {
        b = $get(e.units, BALLISTA);
        if (($T($attr(b, "alive")) && $le(distance(h, b.hex), b.range))) {
          s = (s - 6);
        }
      }
      return s;
    },
    folk_score: function (u, h) {
      const self = this;
      let e, f, d, s;
      e = self.e;
      f = self.field(e.board.hex_list("W"), u.move_class);
      d = f.get(h);
      s = $mul(-3.0, ((d != null) ? d : 99));
      if ((($91) => {
        let x;
        for (const $92 of $91) {
          x = $92;
          if (!((x !== u))) continue;
          if ((($attr(x, "attack") > 0) && !$T(x.supports))) return true;
        }
        return false;
      })(e.at(h, u.side))) {
        s = (s + 1);
      }
      if ((($93) => {
        let n;
        for (const $94 of $93) {
          n = $94;
          if ($in(n, self.enemy_at)) return true;
        }
        return false;
      })(neighbours(h))) {
        s = (s - 4);
      }
      s = $sub(s, $mul(self.threat.get(h, 0), 0.05));
      if ($eq(h, u.hex)) {
        s = (s + 0.3);
      }
      return s;
    },
    hero_score: function (u, h) {
      const self = this;
      let e, friends, strength, s, known, dd, d;
      e = self.e;
      friends = (($95) => {
        const $r = [];
        let x;
        for (const $96 of $95) {
          x = $96;
          if (!(((x !== u) && ($attr(x, "attack") > 0) && !$T(x.supports) && !$in(x.kind, HEROES)))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(h, u.side));
      strength = $b.sum((($97) => {
        const $r = [];
        let x;
        for (const $98 of $97) {
          x = $98;
          $r.push($attr(x, "attack"));
        }
        return $r;
      })(friends));
      s = ($T(friends) ? $mul($min2(strength, 12), 0.5) : (-25 - $mul(self.threat.get(h, 0), 0.1)));
      if ($eq(u.id, HUNTER)) {
        d = $get(e.units, DRAGON);
        if (($T($attr(d, "alive")) && $in(d.id, self.memory))) {
          s = $sub(s, $mul(distance(h, $get(self.memory, d.id)), 0.5));
        }
      }
      known = (($99) => {
        const $r = [];
        let _, k;
        for (const $100 of $99) {
          const $101 = $u($100);
          _ = $101[0];
          k = $101[1];
          $r.push(k);
        }
        return $r;
      })(self.enemies());
      dd = $b.min($or((($102) => {
        const $r = [];
        let k;
        for (const $103 of $102) {
          k = $103;
          $r.push(distance(h, k));
        }
        return $r;
      })(known), () => [12]));
      s = (s + ((dd === 1) ? 3 : (-dd * 0.3)));
      s = $sub(s, e.board.terrain(h).get("shift", 0));
      if ($eq(h, u.hex)) {
        s = (s + 0.3);
      }
      return s;
    },
  });
  $M.Wyrm = Wyrm;
  AI_CLASS = Wyrm;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1c1410", "panel", "#2c201a", "light", "#80644e", "dark", "#0a0604", "accent", "#f0a040", "button", "#4a3426", "button_hi", "#a07a5a", "button_lo", "#1c1410", "red", "#c03a1e"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE FLIGHT. The Dalesfolk move first. Their refugees, six columns of carts and the Lantern of Hollin, must take the Ember Road west to Wardenford, cross the Lenn by its bridge or at Miller's Ford, and get off the west edge. Only the roads cross the river. The knights, men-at-arms and militia hold off the Horde behind them. Each day has four turns; in the evening units see two hexes, at night only the next.", $fmt1("THE DRAGON. Ashkarr flies over anything, and its attacks gain a column (dragonfear), unless Hallam is in the hex attacked. Once a turn in the movement phase, except at night, it breathes fire at a hex up to %d away: select the dragon and use the buttons ('At:' picks the hex). Each Dale unit there loses a step on a 4 or more, carts and the Lantern on 3, behind the walls of Wardenford on 6.", BREATH_RANGE), "FIRE. Meadow, farmland, woods and villages catch fire. A hex on fire can't be entered by carts, even along the road, and costs two more for everyone else. It burns until the Horde's next turn and then stays burnt: scorched earth, charred woods that give no cover and hide nobody, villages in ruins. A wood on fire may set the wood next to it alight. The drakes fly too.", "HEROES. Margravine Isolde and Hallam don't count for stacking and can't attack alone. With an attacking unit each gives a column; in a hex attacked each takes one away. Against the dragon the Wyrmbane, the great crossbow on the keep (range 3, it never moves), gives two more columns, and Hallam one more. If the dragon dies every kobold unit loses a step.", $fmt("WINNING. If the Horde holds Wardenford at the end of a turn it wins at once. Otherwise the Dalesfolk score %d VP for each step of refugees off the west edge and %d more for the Lantern, the Horde %d for each cart destroyed, 6 for the Lantern and %d for every hex it sets alight. Each side also scores every enemy step lost and the places it holds x, Thornwick and Brackenmoor 2, Ashby 1); the dragon is worth 12, a hero 3 or 4. The Horde wins if it finishes no more than %d VP behind.", [EXIT_VP, LANTERN_VP, CART_VP, BURN_VP, -MARGIN])];
  $M.HELP = HELP;
  ICON = "emberroad";
  $M.ICON = ICON;
  draw_icon = grognard.icon("emberroad")((p, n) => {
    let i, x, h, k, x0, t, w;
    p.fill("#5a1e10");
    p.disc($mul(n, 0.5), $mul(n, 1.35), $mul(n, 0.75), "#2a1a12");
    for (let $104 = 0, $104e = $b.int($mul(n, 0.5)); $104 < $104e; $104 += 1) {
      i = $104;
      t = (i / $mul(n, 0.5));
      w = $mul(n, (0.04 + (0.2 * t)));
      p.rect(($mul(n, 0.5) - (w / 2)), ($mul(n, 0.6) + i), w, 1, "#c8a878");
    }
    for (const $105 of [[0.12, 0.2], [0.22, 0.28], [0.3, 0.18], [0.72, 0.24], [0.82, 0.3], [0.9, 0.2]]) {
      const $106 = $u($105);
      x = $106[0];
      h = $106[1];
      p.disc($mul(n, x), $mul(n, (0.78 - (h / 2))), $mul(n, 0.06), "#f08020");
      p.disc($mul(n, x), $mul(n, (0.82 - (h / 3))), $mul(n, 0.05), "#ffd040");
    }
    k = "#e04018";
    p.line($mul(n, 0.32), $mul(n, 0.36), $mul(n, 0.62), $mul(n, 0.32), k, Math.max(2, Math.floor(n / 12)));
    p.line($mul(n, 0.62), $mul(n, 0.32), $mul(n, 0.74), $mul(n, 0.2), k, Math.max(2, Math.floor(n / 18)));
    p.disc($mul(n, 0.77), $mul(n, 0.18), $mul(n, 0.05), k);
    p.line($mul(n, 0.32), $mul(n, 0.36), $mul(n, 0.14), $mul(n, 0.44), k, Math.max(1, Math.floor(n / 24)));
    for (const $107 of [0.4, 0.5]) {
      x0 = $107;
      p.line($mul(n, x0), $mul(n, 0.34), $mul(n, (x0 - 0.14)), $mul(n, 0.08), k, Math.max(1, Math.floor(n / 24)));
      p.line($mul(n, (x0 - 0.14)), $mul(n, 0.08), $mul(n, (x0 + 0.1)), $mul(n, 0.33), k, Math.max(1, Math.floor(n / 24)));
    }
    p.disc($mul(n, 0.79), $mul(n, 0.17), $max2(1, $mul(n, 0.012)), "#ffe060");
    return null;
  });
  $M.draw_icon = draw_icon;
  counters.PICTURES.update($d(["dragon", ["#....##....", "##..####...", "###.#####.#", ".########+#", "..#######..", "...#####...", "..##...##..", ".##.....##."], "drake", ["#.........#", "##.......##", ".###.#.###.", "..#######+.", "....###....", ".....#.....", "....#.#....", "..........."], "kobold", ["....##.....", "...####+...", "...###.....", "..#####..#.", ".#.###.##..", "...###.....", "..#...#....", ".##...##..."], "sling", [".......+...", "......#.#..", ".....#...#.", "..##.#...#.", ".####.###..", "..##..#....", "..#.#.#....", ".#...#....."], "cult", ["....###....", "...#####...", "...#+.+#...", "..#######..", ".#########.", ".#########.", ".#########.", "..#######.."], "cart", ["..+++++....", ".+++++++...", "#########..", "#########.#", "#########.#", ".#.....#...", "###...###..", ".#.....#..."], "lantern", ["....###....", "...#...#...", "..#######..", "..#+++++#..", "..#+++++#..", "..#+++++#..", "..#######..", "....###...."], "ballista", ["#.........#", ".#.......#.", "..#.....#..", "###########", ".....#.....", "....###....", "...#.#.#...", "..#..#..#.."], "hero", ["...........", ".#...#...#.", ".##.###.##.", ".#########.", ".#+#+#+#+#.", ".#########.", "...........", "..........."], "bow", ["...##......", "..#..#.....", ".#....#....", ".#+++++####", ".#....#....", "..#..#.....", "...##......", "..........."]]));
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
  for (const $108 of ["dragon", "drake", "kobold", "sling", "cult", "cart", "lantern", "ballista", "hero", "bow"]) {
    _name = $108;
    _pictured(_name);
  }
  p_flames = grognard.pattern("flames")((t, s) => {
    let c, ink, hot, dark, x, y, k, h, j, half, i;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    hot = mix($get(t, "ink"), "#ffffff", 0.5);
    dark = mix($get(t, "colour"), "#000000", 0.35);
    c.speckle(dark, 0.12, 21);
    for (const $109 of jitter_points(Math.max(6, $b.int($mul(10, s))), 23, 0.5)) {
      const $110 = $u($109);
      x = $110[0];
      y = $110[1];
      k = $110[2];
      h = $b.int($mul((4 + $mul(4, k)), s));
      for (let $111 = 0, $111e = h; $111 < $111e; $111 += 1) {
        j = $111;
        half = ((h - j) * 0.35);
        for (let $112 = -(Math.trunc(half)), $112e = (Math.trunc(half) + 1); $112 < $112e; $112 += 1) {
          i = $112;
          c.set((x + i), (y - j), (((Math.abs(i) < (half * 0.4)) && (j < (h * 0.6))) ? hot : ink));
        }
      }
    }
    return c;
  });
  $M.p_flames = p_flames;
  p_stumps = grognard.pattern("stumps")((t, s) => {
    let c, ink, ash, x, y, k, h, j;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    ash = mix($get(t, "colour"), "#ffffff", 0.18);
    c.speckle(ash, 0.08, 31);
    for (const $113 of jitter_points(Math.max(6, $b.int($mul(9, s))), 33, 0.45)) {
      const $114 = $u($113);
      x = $114[0];
      y = $114[1];
      k = $114[2];
      h = ($b.int($mul((2 + $mul(3, k)), s)) + 1);
      for (let $115 = 0, $115e = h; $115 < $115e; $115 += 1) {
        j = $115;
        c.set(x, (y - j), ink);
        if ((s > 1.2)) {
          c.set((x + 1), (y - j), ink);
        }
      }
      if ((k > 0.5)) {
        c.set((x - 1), ((y - h) + 1), ink);
      }
    }
    return c;
  });
  $M.p_stumps = p_stumps;
  $set(sound.EFFECTS, "roar", (() => sound.mixdown($K(sound.tone, sound, [150, 0.9, "saw", 0.22], {slide: -80}), $K(sound.tone, sound, [96, 0.9, "square", 0.12], {slide: -40, duty: 0.3}), sound.whoosh(1.0, 0.3))));
}
