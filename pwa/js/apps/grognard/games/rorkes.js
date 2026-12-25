// Written by tools/port_grognard.py from the Python game rorkes: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $getattr, $in, $max2, $min2, $modn, $mul, $n, $set, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, DUSK, NIGHT, WEATHER, WEATHER_TYPES, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, CRT, FIRE_FROM, AMMO, VOLLEY, LIGHT, LEADERS, PATIENTS, dark, burning, ENTER_COST, volleys, carry_out, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, INSIDE, WEST, HOSPITAL, STORE, _sides, _outside, HEXSIDES, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, SUPPLY, VICTORY, WIN, WIN_BIG, UNIT_TYPES, s_leader, s_patients, s_shield, B24, B24_2, STAFF, SICK, ULUND, UDLO, INDL, INDY, RIFLES, unit, impi, SE, SW, NW, UNITS, Dabulamanzi, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  hexgrid = $req("hexgrid");
  $M.ai = ai;
  $M.hexgrid = hexgrid;
  ID = "rorkes";
  $M.ID = ID;
  TITLE = "Rorke's Drift";
  $M.TITLE = TITLE;
  SUBTITLE = "Natal, 22-23 January 1879";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Natal, the twenty-second of January. Lord Chelmsford's column crossed into Zululand at the drift over the Buffalo River eleven days ago, and left a company of the 2nd Battalion, 24th Foot, to guard the crossing and the stores at the old mission: a thatched house turned into a hospital, and a stone church turned into a storehouse.", "At a quarter past three two officers ride in from Isandlwana with the news that the camp there has been overrun and the column destroyed, and that the Zulu reserve, the uThulwana, uDloko, inDlondlo and inDluyengwe, is coming on to Rorke's Drift under Prince Dabulamanzi kaMpande.", "Lieutenant Chard of the Royal Engineers, who has the station, and Lieutenant Bromhead, who has the company, decide to stay: in the open, with the sick, they would be caught and killed. With Assistant Commissary Dalton they build a wall of mealie bags and biscuit boxes from the hospital to the storehouse and round the cattle kraal. At half past four the first of the Zulus come round the shoulder of Shiyane hill."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "zu", "name", "Zulus", "adj", "Zulu", "colour", "#5a3e28", "ink", "#f0e4cc", "posture", "attack", "about", "Dabulamanzi's regiments: break into the station before dawn, take the storehouse, and kill the redcoats."]), $d(["id", "br", "name", "British", "adj", "British", "colour", "#b0302a", "ink", "#f4f0e4", "posture", "defend", "about", "B Company, 2nd/24th: hold the barricade until dawn, save the sick, and keep the storehouse to the end."])];
  $M.SIDES = SIDES;
  ORDER = ["zu", "br"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m, day;
    m = (((16 * 60) + 30) + ((t - 1) * 60));
    day = ((m < (24 * 60)) ? "22 Jan 1879" : "23 Jan 1879");
    m = $modn(m, (24 * 60));
    return [day, $fmt("%d:%02d %s", [($modn((Math.floor(m / 60) - 1), 12) + 1), $modn(m, 60), ((m < (12 * 60)) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  DUSK = 3;
  $M.DUSK = DUSK;
  NIGHT = 4;
  $M.NIGHT = NIGHT;
  WEATHER = $d([1, "clear", DUSK, "dusk", NIGHT, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["dusk", $d(["name", "Dusk", "icon", "fog", "air", false]), "night", $d(["name", "Night", "icon", "cloud", "air", false])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "gun";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A2", "A1", "A1", "A1", "EX", "EX"], ["A2", "A1", "A1", "A1", "EX", "EX", "DR"], ["A1", "A1", "EX", "EX", "EX", "DR", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D1R"], ["EX", "DR", "DR", "D1R", "D1R", "D2R", "D2R"], ["DR", "D1R", "D1R", "D2R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  FIRE_FROM = 3;
  $M.FIRE_FROM = FIRE_FROM;
  AMMO = 100;
  $M.AMMO = AMMO;
  VOLLEY = 2;
  $M.VOLLEY = VOLLEY;
  LIGHT = 4;
  $M.LIGHT = LIGHT;
  LEADERS = ["chard", "bromhd"];
  $M.LEADERS = LEADERS;
  PATIENTS = "sick";
  $M.PATIENTS = PATIENTS;
  dark = (e, h) => {
    if (($get(e.weather(), "id") !== "night")) {
      return false;
    }
    if ($T(e.flags.get("fire"))) {
      return ($b.min((($1) => {
        const $r = [];
        let x;
        for (const $2 of $1) {
          x = $2;
          $r.push(hexgrid.distance(h, x));
        }
        return $r;
      })(HOSPITAL)) > LIGHT);
    }
    return true;
  };
  $M.dark = dark;
  burning = (e, h) => {
    return $and(e.flags.get("fire"), () => $in(h, HOSPITAL));
  };
  $M.burning = burning;
  ENTER_COST = (e, unit, a, b, cost) => {
    if ($T(burning(e, b))) {
      return null;
    }
    if (($eq($getattr(unit, "id", null), PATIENTS) && !$in(b, STORE))) {
      return null;
    }
    return cost;
  };
  $M.ENTER_COST = ENTER_COST;
  volleys = (e) => {
    let rifles, hits, z;
    rifles = (($3) => {
      const $r = [];
      let u;
      for (const $4 of $3) {
        u = $4;
        if (!((u.kind === "redcoats"))) continue;
        $r.push(u.hex);
      }
      return $r;
    })(e.alive("br"));
    hits = 0;
    for (const $5 of e.alive("zu")) {
      z = $5;
      if (($get(e.flags, "ammo") <= 0)) {
        break;
      }
      if (!($T(e.board.terrain(z.hex).get("los", true)))) {
        continue;
      }
      if (!((($6) => {
        let r;
        for (const $7 of $6) {
          r = $7;
          if ((hexgrid.distance(z.hex, r) <= VOLLEY)) return true;
        }
        return false;
      })(rifles))) {
        continue;
      }
      { const $8 = e.flags, $9 = "ammo"; $set($8, $9, ($get($8, $9) - 1)); }
      if ((e.rng.randint(1, 6) <= ($T(dark(e, z.hex)) ? 1 : 2))) {
        e.take_losses([z], 1);
        hits = (hits + 1);
      }
    }
    if (hits) {
      e.say($fmt("Volleys from the barricade: the Zulus lose %d step%s.", [hits, ((hits === 1) ? "" : "s")]));
    }
    return null;
  };
  $M.volleys = volleys;
  carry_out = (e) => {
    let sick, n;
    sick = $get(e.units, PATIENTS);
    if ((!($T($attr(sick, "alive"))) || !$in(sick.hex, HOSPITAL))) {
      return null;
    }
    if ((!($T(e.flags.get("fire"))) && !((($10) => {
      let h, n;
      for (const $11 of $10) {
        h = $11;
        for (const $12 of hexgrid.neighbours(h)) {
          n = $12;
          if ($T(e.at(n, "zu"))) return true;
        }
      }
      return false;
    })(HOSPITAL)))) {
      return null;
    }
    for (const $13 of $add(STORE, $b.sorted($sub($sub(INSIDE, WEST), new $S(STORE)), null, null))) {
      n = $13;
      if ((!($T(e.at(n, "zu"))) && $T(e.room(n, sick)))) {
        sick.hex = n;
        e.changed();
        e.say("Private Hook and Private Williams hack through the inner walls with a pick; the sick are passed out of a window and carried across the yard, under fire, to the storehouse.");
        return null;
      }
    }
    e.say("The sick are trapped in the hospital: there is no room for them behind the biscuit boxes.");
    return null;
  };
  $M.carry_out = carry_out;
  ON_TURN = (e, side) => {
    let f, u;
    f = e.flags;
    f.setdefault("ammo", AMMO);
    if ((side === "zu")) {
      if ((e.turn === 1)) {
        e.say("Captain Stephenson's company of the Natal Native Contingent climbs the barricade and runs; a corporal is shot as he goes. The wall is too long for the men left: Chard starts a line of biscuit boxes across the yard.");
      }
      if ($T(f.get("fire"))) {
        for (const $14 of (($15) => {
          const $r = [];
          let u;
          for (const $16 of $15) {
            u = $16;
            if (!$in(u.hex, HOSPITAL)) continue;
            $r.push(u);
          }
          return $r;
        })(e.alive("br"))) {
          u = $14;
          e.say($fmt1("The roof falls in on %s.", u.long));
          e.take_losses([u], 1);
        }
      }
      volleys(e);
      if ((!($T(f.get("fire"))) && (e.turn >= FIRE_FROM) && (($17) => {
        let z, n;
        for (const $18 of $17) {
          z = $18;
          for (const $19 of hexgrid.neighbours(z.hex)) {
            n = $19;
            if ($in(n, HOSPITAL)) return true;
          }
        }
        return false;
      })(e.alive("zu")))) {
        $set(f, "fire", true);
        e.say("The Zulus set the hospital thatch alight. Anyone left inside at the start of the next Zulu turn will be caught in it; but the blaze lights the ground round the station.");
      }
    } else {
      carry_out(e);
      if ((($get(f, "ammo") <= 0) && !($T(f.get("dry"))))) {
        $set(f, "dry", true);
        e.say("The last box of cartridges is broken open. From now on it is the bayonet.");
      } else {
        e.say($fmt1("Boxes of cartridges left: %d.", $max2(0, $get(f, "ammo"))));
      }
      if ((e.turn === TURNS)) {
        e.say("Dawn. The Zulus are drawing off over Shiyane, and on the far side of the river Chelmsford's column is in sight.");
      }
    }
    if (!($T(e.alive("br")))) {
      e.finish("zu", "Zulu victory. The station is taken and burned, and no one is left alive to tell of it.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ($in(u.id, LEADERS)) {
      e.say($fmt1("%s is killed. The men at the wall waver.", u.long));
    } else if ($eq(u.id, PATIENTS)) {
      e.say("The last of the sick are lost.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if ((e.side === "zu")) {
      if ((($20) => {
        let u;
        for (const $21 of $20) {
          u = $21;
          if ($in(u.id, LEADERS)) return true;
        }
        return false;
      })(e.at(target, "br"))) {
        $n.append(out, [-1, "officers"]);
      }
      if (($T(attackers) && $T(dark(e, target)))) {
        $n.append(out, [-1, "darkness"]);
      }
      if ((e.flags.get("ammo", AMMO) <= 0)) {
        $n.append(out, [1, "no cartridges"]);
      }
    } else if (((($22) => {
      let u;
      for (const $23 of $22) {
        u = $23;
        if ($in(u.id, LEADERS)) return true;
      }
      return false;
    })(attackers) && ($b.len(attackers) > 1))) {
      $n.append(out, [1, "officers"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["H", "hospital", "S", "store", "k", "kraal", "y", "yard", "L", "ledge", "b", "bush"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Veld", "colour", "#b4b070", "ink", "#94904e", "edge", "#7a7640"]), "fields", $d(["name", "Mealie garden", "colour", "#a8b45e", "ink", "#7a8a3a", "edge", "#6a7a30"]), "bush", $d(["name", "Bush and orchard", "colour", "#5e7a3a", "ink", "#3a5222", "pattern", "trees", "edge", "#2a4018", "z", 5, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", null])]), "ledge", $d(["name", "Rocky ledge", "colour", "#a89a7a", "ink", "#6e624c", "pattern", "rough", "edge", "#5e543e", "z", 4, "shift", 0, "open", false, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", null])]), "rough", $d(["name", "Terraces", "colour", "#a49870", "ink", "#6a604a", "edge", "#5a5038"]), "hills", $d(["name", "Shiyane", "colour", "#8a8a58", "ink", "#5e5e3a", "edge", "#4e4e2e", "shift", -1]), "yard", $d(["name", "Yard", "colour", "#c4b48a", "ink", "#a49468", "pattern", "grass", "edge", "#8a7a54", "z", 2, "shift", 0, "open", false, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 1])]), "hospital", $d(["name", "Hospital", "colour", "#c8b490", "ink", "#8a6a3a", "pattern", "town", "edge", "#4a3a24", "z", 8, "shift", -1, "open", false, "los", true, "stand", true, "move", $d(["foot", 1, "track", 2, "wheel", null])]), "store", $d(["name", "Storehouse", "colour", "#b4a890", "ink", "#6a5a4a", "pattern", "town", "edge", "#3a3024", "z", 8, "shift", -1, "open", false, "los", true, "stand", true, "move", $d(["foot", 1, "track", 2, "wheel", null])]), "kraal", $d(["name", "Cattle kraal", "colour", "#a89878", "ink", "#6a5a44", "pattern", "rough", "edge", "#4a3e2a", "z", 6, "shift", -1, "open", false, "los", true, "move", $d(["foot", 1, "track", 2, "wheel", null])])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["bb..::bbb.::..bb", "b.::bbb.....::.b", "..::bb......::..", "..b..LLLLLLL..b.", ".b...HyyySkk...b", ".....HyyySkk....", "...:..........:.", "..::...rr.rr....", ".::.rrrrrrrrr...", "..rrhhhhhhhhrr..", ".rhhhhhhhhhhhhr.", "rhhhhhhhhhhhhhhr"];
  $M.MAP = MAP;
  INSIDE = (($24) => {
    const $r = new $S();
    let r, row, c, ch;
    for (const $25 of $24) {
      const $26 = $u($25);
      r = $26[0];
      row = $26[1];
      { let $27n = 0; for (const $27 of row) {
        c = $27n++;
        ch = $27;
        if (!$in(ch, "HySk")) continue;
        $r.add([c, r]);
      } }
    }
    return $r;
  })($b.enumerate(MAP));
  $M.INSIDE = INSIDE;
  WEST = (($28) => {
    const $r = new $S();
    let h;
    for (const $29 of $28) {
      h = $29;
      if (!(($get(h, 0) <= 7))) continue;
      $r.add(h);
    }
    return $r;
  })(INSIDE);
  $M.WEST = WEST;
  HOSPITAL = (($30) => {
    const $r = [];
    let h;
    for (const $31 of $30) {
      h = $31;
      if (!(($get($get(MAP, $get(h, 1)), $get(h, 0)) === "H"))) continue;
      $r.push(h);
    }
    return $r;
  })(INSIDE);
  $M.HOSPITAL = HOSPITAL;
  STORE = (($32) => {
    const $r = [];
    let h;
    for (const $33 of $32) {
      h = $33;
      if (!(($get($get(MAP, $get(h, 1)), $get(h, 0)) === "S"))) continue;
      $r.push(h);
    }
    return $r;
  })(INSIDE);
  $M.STORE = STORE;
  _sides = (a_set, b_set) => {
    let out, a, n;
    out = [];
    for (const $34 of $b.sorted(a_set, null, null)) {
      a = $34;
      for (const $35 of hexgrid.neighbours(a)) {
        n = $35;
        if (($in(n, b_set) && (($36) => (0 <= $36) && ($36 < 16))($get(n, 0)) && (($37) => (0 <= $37) && ($37 < $b.len(MAP)))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid(a), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._sides = _sides;
  _outside = () => {
    return $sub((() => {
      const $r = new $S();
      let r, c;
      for (let $39 = 0, $39e = $b.len(MAP); $39 < $39e; $39 += 1) {
        r = $39;
        for (let $40 = 0, $40e = 16; $40 < $40e; $40 += 1) {
          c = $40;
          $r.add([c, r]);
        }
      }
      return $r;
    })(), INSIDE);
  };
  $M._outside = _outside;
  HEXSIDES = $d(["mealies", $d(["name", "Mealie-bag barricade", "colour", "#e0d4a8", "width", 3, "cost", $d(["foot", 2, "track", 3, "wheel", null]), "halve", false, "shift", -2]), "boxes", $d(["name", "Biscuit-box wall", "colour", "#b08a5a", "width", 2, "cost", $d(["foot", 1, "track", 2, "wheel", null]), "halve", false, "shift", -1])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["mealies", _sides(INSIDE, _outside())], ["boxes", _sides(WEST, $sub(INSIDE, WEST))]];
  $M.RIVERS = RIVERS;
  ROADS = [["trail", ["1001", "1004"]], ["trail", ["1001", "1601"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0605", "Hospital", "1005", "Storehouse", "1106", "Kraal", "0805", "Yard", "0904", "the ledge", "0811", "Shiyane", "1001", "to the drift", "0301", "Orchard", "0108", "Mealies"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["1005", $dict($d(["name", "Storehouse", "vp", 8, "owner", "br"]), $d(["for", "zu"])), "1006", $dict($d(["name", "Store door", "vp", 3, "owner", "br"]), $d(["for", "zu"])), "0805", $dict($d(["name", "Yard", "vp", 3, "owner", "br"]), $d(["for", "zu"])), "1106", $dict($d(["name", "Kraal", "vp", 2, "owner", "br"]), $d(["for", "zu"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = $d(["zu", 3, "br", 1]);
  $M.STEP_VP = STEP_VP;
  SUPPLY = $d(["zu", $dict($d(["from", ["S", "E", "W"], "range", 20])), "br", $dict($d(["from", ["1005"], "range", 4]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let zu, br, m, score, sick;
    { const $41 = e.vp("zu"), $42 = e.vp("br");
      zu = $41;
      br = $42;
    }
    m = $sub(br, zu);
    score = $fmt("Zulus %d VP, British %d.", [zu, br]);
    if (((e.control.get(hexgrid.parse("1005")) === "zu") || (m <= -WIN_BIG))) {
      return ["zu", $fmt1("Zulu victory. %s The storehouse is taken, and the way into Natal is open.", score)];
    }
    if ((m < WIN)) {
      return ["zu", $fmt1("Zulu marginal victory. %s The barricade is broken, and the survivors hold out in the storehouse.", score)];
    }
    if ((m < WIN_BIG)) {
      return ["br", $fmt1("British marginal victory. %s The station holds, but few of its defenders are left on their feet.", score)];
    }
    sick = $attr($get(e.units, PATIENTS), "alive");
    return ["br", $fmt("British victory. %s The station holds%s. Eleven Victoria Crosses will be given for this night.", [score, ($T(sick) ? ", and the sick are saved" : "")])];
  };
  $M.VICTORY = VICTORY;
  WIN = 3;
  $M.WIN = WIN;
  WIN_BIG = 15;
  $M.WIN_BIG = WIN_BIG;
  UNIT_TYPES = $d(["redcoats", $d(["name", "Infantry", "symbol", "infantry", "move", "foot", "fate", "is overwhelmed"]), "leader", $d(["name", "Officer", "symbol", "leader", "move", "foot", "zoc", false, "stack", 0, "fate", "is killed"]), "patients", $d(["name", "The sick", "symbol", "patients", "move", "foot", "zoc", false, "under", true, "stack", 0, "fate", "are killed"]), "impi", $d(["name", "Warriors", "symbol", "shield", "move", "foot", "fight", "swords", "fate", "is shot down"]), "marksmen", $d(["name", "Riflemen", "symbol", "infantry", "move", "foot", "zoc", false, "support", true, "fate", "is driven off"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_leader = grognard.symbol("leader")((p, x, y, w, h, c) => {
    let math, cx, cy, r, pts, i, a, rr, x0, y0, x1, y1;
    math = $req("math");
    { const $43 = (x + ((w - 1) / 2)), $44 = (y + ((h - 1) / 2));
      cx = $43;
      cy = $44;
    }
    r = Math.max(2, (($min2(w, h) / 2) - 1));
    pts = [];
    for (let $45 = 0, $45e = 10; $45 < $45e; $45 += 1) {
      i = $45;
      a = ((-math.pi / 2) + ((i * math.pi) / 5));
      rr = (($modn(i, 2) === 0) ? r : (r * 0.42));
      $n.append(pts, [(cx + (rr * math.cos(a))), (cy + (rr * math.sin(a)))]);
    }
    for (let $46 = 0, $46e = 10; $46 < $46e; $46 += 1) {
      i = $46;
      { const $47 = $get(pts, i), $48 = $get(pts, $modn((i + 1), 10));
        const $49 = $u($47);
        x0 = $49[0];
        y0 = $49[1];
        const $50 = $u($48);
        x1 = $50[0];
        y1 = $50[1];
      }
      p.line(x0, y0, x1, y1, c);
    }
    return null;
  });
  $M.s_leader = s_leader;
  s_patients = grognard.symbol("patients")((p, x, y, w, h, c) => {
    let cx, cy, r, k;
    { const $51 = (x + ((w - 1) / 2)), $52 = (y + ((h - 1) / 2));
      cx = $51;
      cy = $52;
    }
    r = Math.max(2, (Math.floor($min2(w, h) / 2) - 1));
    for (const $53 of [-1, 0, 1]) {
      k = $53;
      p.line((cx - r), (cy + k), (cx + r), (cy + k), c);
      p.line((cx + k), (cy - r), (cx + k), (cy + r), c);
    }
    return null;
  });
  $M.s_patients = s_patients;
  s_shield = grognard.symbol("shield")((p, x, y, w, h, c) => {
    let cx, cy;
    { const $54 = (x + ((w - 1) / 2)), $55 = (y + ((h - 1) / 2));
      cx = $54;
      cy = $55;
    }
    p.oval(cx, cy, Math.max(1.5, (w / 6)), Math.max(2, ((h / 2) - 1)), c);
    p.line(cx, y, cx, ($add(y, h) - 1), c);
    p.line((x + 1), ($add(y, h) - 1), ($add(x, w) - 2), y, c);
    return null;
  });
  $M.s_shield = s_shield;
  B24 = "#b0302a";
  $M.B24 = B24;
  B24_2 = "#a42a26";
  $M.B24_2 = B24_2;
  STAFF = "#c0403a";
  $M.STAFF = STAFF;
  SICK = "#d8c8b8";
  $M.SICK = SICK;
  ULUND = "#e8e0d0";
  $M.ULUND = ULUND;
  UDLO = "#8a5a3a";
  $M.UDLO = UDLO;
  INDL = "#4a3a2e";
  $M.INDL = INDL;
  INDY = "#3a2e24";
  $M.INDY = INDY;
  RIFLES = "#6a5a44";
  $M.RIFLES = RIFLES;
  unit = $f((uid, side, kind, a, d, hx, formation, colour, long, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", $n.pop(kw, "m", 3), "steps", steps, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "hx", "formation", "colour", "long", "steps"], true);
  $M.unit = unit;
  impi = $f((uid, hx, colour, regiment, long, arrive = null, at = null, kw = new $D()) => {
    return $K(unit, null, [uid, "zu", "impi", $n.pop(kw, "a", 3), $n.pop(kw, "d", 2), hx, regiment, colour, long], {steps: $n.pop(kw, "steps", 3), m: 5, size: "II", arrive: arrive, at: at}, kw);
  }, ["uid", "hx", "colour", "regiment", "long", "arrive", "at"], true);
  $M.impi = impi;
  SE = ["1612", "1611", "1610", "1609", "1608"];
  $M.SE = SE;
  SW = ["0112", "0111", "0110", "0109", "0108"];
  $M.SW = SW;
  NW = ["0101", "0102", "0103", "0201"];
  $M.NW = NW;
  UNITS = [$K(unit, null, ["sec1", "br", "redcoats", 3, 4, "0705", "B Company, 2nd/24th", B24, "1st Section, B Company, 2nd/24th Foot"], {name: "1/B24", steps: 3}), $K(unit, null, ["sec2", "br", "redcoats", 3, 4, "0805", "B Company, 2nd/24th", B24, "2nd Section, B Company, 2nd/24th Foot"], {name: "2/B24", steps: 3}), $K(unit, null, ["sec3", "br", "redcoats", 3, 4, "0605", "B Company, 2nd/24th", B24, "3rd Section, B Company, 2nd/24th Foot"], {name: "3/B24", steps: 3}), $K(unit, null, ["sec4", "br", "redcoats", 3, 4, "0905", "B Company, 2nd/24th", B24_2, "4th Section, B Company, 2nd/24th Foot"], {name: "4/B24", steps: 3}), $K(unit, null, ["sec5", "br", "redcoats", 3, 4, "1106", "B Company, 2nd/24th", B24_2, "5th Section, B Company, 2nd/24th Foot"], {name: "5/B24", steps: 3}), $K(unit, null, ["sec6", "br", "redcoats", 3, 4, "1005", "B Company, 2nd/24th", B24_2, "6th Section, B Company, 2nd/24th Foot"], {name: "6/B24", steps: 3}), $K(unit, null, ["hook", "br", "redcoats", 2, 3, "0606", "Hospital", B24, "Privates Hook, Williams and the Joneses, holding the hospital"], {name: "HOOK"}), $K(unit, null, ["dalton", "br", "redcoats", 2, 3, "1006", "Commissariat", STAFF, "Assistant Commissary Dalton's men, and the station's odds and ends"], {name: "DALTON"}), $K(unit, null, [PATIENTS, "br", "patients", 0, 1, "0606", "Hospital", SICK, "The sick and wounded from the hospital"], {name: "SICK", m: 2, vp: 4}), $K(unit, null, ["chard", "br", "leader", 1, 1, "0805", "Royal Engineers", STAFF, "Lieutenant John Chard, Royal Engineers, in command"], {steps: 1, name: "CHARD", size: "", vp: 3}), $K(unit, null, ["bromhd", "br", "leader", 1, 1, "0905", "B Company, 2nd/24th", STAFF, "Lieutenant Gonville Bromhead, commanding B Company"], {steps: 1, name: "BROMHD", size: "", vp: 3}), impi("udl1", null, UDLO, "uDloko", "uDloko, first company", 1, SE), impi("udl2", null, UDLO, "uDloko", "uDloko, second company", 1, SE), impi("udl3", null, UDLO, "uDloko", "uDloko, third company", 1, SE), impi("udl4", null, UDLO, "uDloko", "uDloko, fourth company", 1, SE), $K(impi, null, ["ndy1", null, INDY, "inDluyengwe", "inDluyengwe, the young men, first company", 1, SE], {a: 4}), $K(impi, null, ["ndy2", null, INDY, "inDluyengwe", "inDluyengwe, the young men, second company", 1, SE], {a: 4}), $K(unit, null, ["rifles", "zu", "marksmen", 2, 1, null, "Riflemen", RIFLES, "Riflemen in the caves and terraces of Shiyane, with guns taken over the years and that afternoon"], {steps: 1, range: 4, m: 2, size: "I", arrive: 1, at: ["0810", "0910"]}), impi("thu1", null, ULUND, "uThulwana", "uThulwana, the king's own regiment", 2, SW), impi("thu2", null, ULUND, "uThulwana", "uThulwana, second company", 2, SW), impi("thu3", null, ULUND, "uThulwana", "uThulwana, third company", 2, SW), impi("thu4", null, ULUND, "uThulwana", "uThulwana, fourth company", 2, SW), impi("ndl1", null, INDL, "inDlondlo", "inDlondlo, first company", 3, NW), impi("ndl2", null, INDL, "inDlondlo", "inDlondlo, second company", 3, NW), impi("ndl3", null, INDL, "inDlondlo", "inDlondlo, third company", 3, NW), impi("ndl4", null, INDL, "inDlondlo", "inDlondlo, fourth company", 3, NW)];
  $M.UNITS = UNITS;
  Dabulamanzi = $class("Dabulamanzi", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s;
      s = $super(Dabulamanzi, "score").call(self, u, h);
      if ((self.side === "br")) {
        if (($in(h, HOSPITAL) && $T(self.e.flags.get("fire")))) {
          s = (s - 50);
        }
        if ($eq(u.id, PATIENTS)) {
          s = (s + (3 * (5 - $b.min((($56) => {
            const $r = [];
            let x;
            for (const $57 of $56) {
              x = $57;
              $r.push(hexgrid.distance(h, x));
            }
            return $r;
          })([hexgrid.parse("1005"), hexgrid.parse("1006")])))));
        }
      }
      return s;
    },
  });
  $M.Dabulamanzi = Dabulamanzi;
  AI_CLASS = Dabulamanzi;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1e1810", "panel", "#30261a", "light", "#8a7454", "dark", "#0a0804", "accent", "#e8c47a", "button", "#4e3e2a", "button_hi", "#9e8a64", "button_lo", "#1e160e", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE STATION. The Zulus move first. The British hold the hospital, the storehouse, the yard between them and the cattle kraal, behind a barricade of mealie bags (2 to climb, and a Zulu attack made wholly across it is two columns worse). A wall of biscuit boxes runs across the yard between the hospital's end and the storehouse's (one column). The hospital and storehouse give a column more, and their defenders lose a step rather than retreat.", "VOLLEYS. At the start of each Zulu turn every Zulu unit within 2 hexes of a British section, outside the bush, is fired on, and loses a step on a 1 or 2 (a 1 at night, away from the firelight). Each costs a box of cartridges, and there are 50. When they're gone, Zulu attacks gain a column. From 7:30 PM it's dark, and Zulu attacks away from the firelight lose a column.", "THE HOSPITAL. From 6:30 PM a Zulu next to the hospital sets its thatch alight. After that no one may go in, and at the start of each Zulu turn every British unit still inside loses a step. Once the Zulus are at the hospital, at the start of a British turn Hook and Williams pass the sick out and they're carried to the storehouse, where they stay. They take no room in a hex, and take losses last. The fire lights the night for 4 hexes round. Chard and Bromhead in a hex cost a Zulu attack a column, and lead a British one for a column more.", "WINNING. The Zulus score the storehouse (8), its door (3), the yard (3) and the kraal (2) if they hold them at dawn, 3 for every British step, and 4 more for the sick and 3 for each officer killed; the British score every Zulu step. The British must finish 3 VP ahead and hold the storehouse at dawn; otherwise the Zulus win."];
  $M.HELP = HELP;
  ICON = "rorkes";
  $M.ICON = ICON;
  draw_icon = grognard.icon("rorkes")((p, n) => {
    let i;
    p.fill("#1e2438");
    p.disc($mul(n, 0.5), $mul(n, 1.3), $mul(n, 0.75), "#4a4a2a");
    p.rect($mul(n, 0.22), $mul(n, 0.42), $mul(n, 0.56), $mul(n, 0.26), "#c8b490");
    for (let $58 = 0, $58e = 6; $58 < $58e; $58 += 1) {
      i = $58;
      p.disc($mul(n, (0.28 + (i * 0.09))), $mul(n, (0.38 - ($modn(i, 2) * 0.05))), $mul(n, 0.07), "#e8742a");
      p.disc($mul(n, (0.28 + (i * 0.09))), $mul(n, (0.33 - ($modn(i, 2) * 0.05))), $mul(n, 0.04), "#f8c84a");
    }
    for (let $59 = 0, $59e = 5; $59 < $59e; $59 += 1) {
      i = $59;
      p.rect($mul(n, (0.08 + (i * 0.17))), $mul(n, 0.7), $mul(n, 0.15), $mul(n, 0.08), "#e0d4a8");
      p.rect($mul(n, (0.16 + (i * 0.17))), $mul(n, 0.79), $mul(n, 0.15), $mul(n, 0.08), "#d0c498");
    }
    p.rect($mul(n, 0.46), $mul(n, 0.52), $mul(n, 0.06), $mul(n, 0.12), "#b0302a");
    return null;
  });
  $M.draw_icon = draw_icon;
}
