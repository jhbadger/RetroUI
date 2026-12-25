// Written by tools/port_grognard.py from the Python game nagashino: change that instead.
import { $D, $K, $T, $add, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $modn, $mul, $n, $set, $sub, $super } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, STEP_VP, WEATHER, GOKURAKUJI, DANJO, LINE_COL, BROKEN, _empty, ON_TURN, CAN_SUPPORT, GENERALS, ON_ELIMINATE, COMBAT_SHIFTS, _palisade, LEGEND, TERRAIN, MAP, HEXSIDES, GAPS, _between, _river, RIVERS, ROADS, LABELS, OBJECTIVES, SUPPLY, _score, VICTORY, THRESHOLD, UNIT_TYPES, s_gun, ODA, TOKUGAWA, GUNS, TAKEDA, RED, SIEGE, unit, guns, spears, general, SAKAI_AT, UNITS, _line, Nobunaga, AI_CLASS, PANELS, CHROME, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  counters = $req("counters");
  hexgrid = $req("hexgrid");
  $M.ai = ai;
  $M.counters = counters;
  $M.hexgrid = hexgrid;
  ID = "nagashino";
  $M.ID = ID;
  TITLE = "Nagashino";
  $M.TITLE = TITLE;
  SUBTITLE = "Shitaragahara, 28 June 1575";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Summer 1575. Takeda Shingen, the Tiger of Kai, is two years dead, and his son Katsuyori means to show he is as great. He has come out of the mountains with fifteen thousand men and laid siege to Nagashino, a small castle of the Tokugawa on a cliff where two rivers meet.", "Its five hundred defenders are starving. One of them, Torii Sune'emon, slipped out through the Takeda lines to beg for help, and was caught on his way back and crucified in sight of the walls, shouting to his friends that help was coming. It was: Oda Nobunaga and Tokugawa Ieyasu with thirty-eight thousand men.", "They stop at Shitaragahara, three miles west of the castle, and dig in behind a palisade along the Rengo stream, with three thousand matchlock men behind it. In the night Sakai Tadatsugu takes a column round through the hills to fall on the Takeda forts at Tobigasu. At dawn Katsuyori's generals beg him to withdraw. He orders the charge."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "tk", "name", "Takeda", "adj", "Takeda", "colour", "#a82a24", "ink", "#f4e0a0", "posture", "attack", "singular", true, "about", "Break through the palisade and take Nobunaga's camp at Gokurakuji or Ieyasu's at Danjōyama. The guns must reload after every volley: strike while they do."]), $d(["id", "od", "name", "Oda-Tokugawa", "adj", "Oda-Tokugawa", "colour", "#2a2a2e", "ink", "#e8e0c8", "posture", "defend", "singular", true, "about", "Hold the palisade and let the guns do the work. Keep a volley ready for each charge. Sakai's raid will free the castle."])];
  $M.SIDES = SIDES;
  ORDER = ["tk", "od"];
  $M.ORDER = ORDER;
  TURNS = 8;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = ((6 + t) - 1);
    return ["28 Jun 1575", $fmt("%d %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "overcast", 3, "clear"]);
  $M.WEATHER = WEATHER;
  GOKURAKUJI = hexgrid.parse("0205");
  $M.GOKURAKUJI = GOKURAKUJI;
  DANJO = hexgrid.parse("0510");
  $M.DANJO = DANJO;
  LINE_COL = 5;
  $M.LINE_COL = LINE_COL;
  BROKEN = 3;
  $M.BROKEN = BROKEN;
  _empty = (e) => {
    return e.flags.setdefault("empty", []);
  };
  $M._empty = _empty;
  ON_TURN = (e, side) => {
    let guns;
    guns = (($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!((u.kind === "teppo"))) continue;
        $r.push(u);
      }
      return $r;
    })(e.alive("od"));
    if ((side === "tk")) {
      $set(e.flags, "empty", (($3) => {
        const $r = [];
        let u;
        for (const $4 of $3) {
          u = $4;
          if (!$T(u.fired)) continue;
          $r.push(u.id);
        }
        return $r;
      })(guns));
      if ((e.turn === 1)) {
        e.say("The drums of the Takeda roll. The first wave goes down into the paddies.");
      }
    } else {
      $set(e.flags, "empty", (($5) => {
        const $r = [];
        let u;
        for (const $6 of $5) {
          u = $6;
          if (!$T(u.dfired)) continue;
          $r.push(u.id);
        }
        return $r;
      })(guns));
      if ((e.turn === 1)) {
        e.say("\"Hold your fire until they reach the palisade.\"");
      }
      if ((e.turn === 2)) {
        e.say("Sakai Tadatsugu's column comes down on the forts at Tobigasu from the hills behind them.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  CAN_SUPPORT = (e, u) => {
    return ((u.kind !== "teppo") || !$in(u.id, _empty(e)));
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  GENERALS = ["yamagata", "baba", "naito", "sanada", "tsuchiya", "hara"];
  $M.GENERALS = GENERALS;
  ON_ELIMINATE = (e, u, where) => {
    let n;
    if ($in(u.id, GENERALS)) {
      {
        const $7 = (e.flags.get("generals", 0) + 1);
        n = $7;
        $set(e.flags, "generals", $7);
      }
      e.say($fmt1("%s is killed before the palisade.", u.long));
      if ((n === BROKEN)) {
        e.say("So many of the old generals are dead that the Takeda army loses heart.");
      }
    } else if ((u.id === "katsuyori")) {
      $set(e.flags, "katsuyori", true);
      e.say("Takeda Katsuyori is killed! The house of Takeda falls.");
    } else if ((u.id === "nobunaga")) {
      $set(e.flags, "nobunaga", true);
      e.say("Oda Nobunaga is killed! His army wavers.");
    } else if ((u.id === "ieyasu")) {
      e.say("Tokugawa Ieyasu is killed.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if ((e.side === "tk")) {
      if ((($8) => {
        let u;
        for (const $9 of $8) {
          u = $9;
          if (($T(u.type.get("mounted")) && $T(_palisade(e, u.hex, target)))) return true;
        }
        return false;
      })(attackers)) {
        $n.append(out, [-1, "horses at the palisade"]);
      }
      if (((e.flags.get("generals", 0) >= BROKEN) || $T(e.flags.get("katsuyori")))) {
        $n.append(out, [-1, "the generals are dead"]);
      }
    } else if ($T(e.flags.get("nobunaga"))) {
      $n.append(out, [-1, "Nobunaga is dead"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  _palisade = (e, a, b) => {
    let side;
    side = e.board.river(a, b);
    return ($T(side) && $eq(side.get("name"), $get($get(HEXSIDES, "palisade"), "name")));
  };
  $M._palisade = _palisade;
  LEGEND = $d(["w", "paddy", "k", "castle", "T", "fort"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Dry fields", "colour", "#b4b47a", "ink", "#94945a", "edge", "#727240"]), "fields", $d(["name", "Barley", "colour", "#c4b870", "ink", "#a09450", "edge", "#7a7038"]), "paddy", $d(["name", "Rice paddies", "colour", "#88a888", "ink", "#5a8a9a", "pattern", "fields", "edge", "#4a6a5a", "z", 1, "shift", 0, "open", true, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 4])]), "hills", $d(["name", "Wooded hills", "colour", "#8a9a5a", "ink", "#5e6e36", "pattern", "hills", "shift", -1]), "woods", $d(["name", "Woods", "colour", "#4e6e34", "ink", "#2e4a1c"]), "forest", $d(["name", "Mountain forest", "colour", "#3a5228", "ink", "#203818"]), "town", $d(["name", "Shitara village", "colour", "#c0b494", "ink", "#7a4a34"]), "castle", $d(["name", "Nagashino castle", "colour", "#a8a090", "ink", "#4a4440", "pattern", "city", "edge", "#3a342e", "z", 8, "shift", -2, "open", false, "los", false, "stand", true, "move", $d(["foot", 1, "track", 2, "wheel", 2])]), "fort", $d(["name", "Tobigasu forts", "colour", "#a49a7a", "ink", "#5a4a3a", "pattern", "town", "edge", "#3e342a", "z", 7, "shift", -1, "open", false, "los", false, "move", $d(["foot", 1, "track", 2, "wheel", 2])])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["ff:.h.ww.:hhffFF", "fh:.h.ww:.hhh.fF", "fh.:h.ww..:hh.fF", "f.:.h.ww.:.hh.ff", "hh..h.ww:..h..ff", "hh:.h.ww.:.hh.f.", "f.:th.ww..:hh...", "f.:.h.ww:..h.:..", "fh.:h.ww.:.hh...", "hh..h.ww..:hh.k.", "h.:.h.ww.:..:.h.", "f..:h.ww..:..ff.", "ff.:..ww.:.:fTf.", "Ff.:..ww..:.fff."];
  $M.MAP = MAP;
  HEXSIDES = $d(["palisade", $d(["name", "Palisade", "colour", "#3a2410", "width", 2, "posts", true, "cost", $d(["foot", 2, "track", 4, "wheel", null]), "halve", false, "shift", -1])]);
  $M.HEXSIDES = HEXSIDES;
  GAPS = [];
  $M.GAPS = GAPS;
  _between = (col, rows, skip = []) => {
    let out, r, n;
    out = [];
    for (const $10 of rows) {
      r = $10;
      if ($in(r, skip)) {
        continue;
      }
      for (const $11 of hexgrid.neighbours([col, r])) {
        n = $11;
        if ((($get(n, 0) === (col + 1)) && (($12) => (0 <= $12) && ($12 < $b.len(MAP)))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid([col, r]), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._between = _between;
  _river = () => {
    let out, c, n;
    out = [];
    for (let $13 = 9, $13e = 16; $13 < $13e; $13 += 1) {
      c = $13;
      for (const $14 of hexgrid.neighbours([c, 10])) {
        n = $14;
        if ((($get(n, 1) === 11) && (($15) => (9 <= $15) && ($15 < 16))($get(n, 0)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid([c, 10]), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._river = _river;
  RIVERS = [["palisade", _between(LINE_COL, $b.range($b.len(MAP)), GAPS)], ["stream", _between(7, $b.range($b.len(MAP)))], ["river", _river()]];
  $M.RIVERS = RIVERS;
  ROADS = [["trail", ["0107", "0607", "1607"]], ["trail", ["1510", "1314"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0205", "Gokurakuji", "0510", "Danjōyama", "0407", "Shitara", "1510", "Nagashino", "1413", "Tobigasu", "0802", "Rengo stream", "1206", "Takeda camp", "1607", "to Kai"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0205", $dict($d(["name", "Nobunaga's camp", "vp", 8, "owner", "od"]), $d(["for", "tk"])), "0510", $dict($d(["name", "Ieyasu's camp", "vp", 6, "owner", "od"]), $d(["for", "tk"])), "1510", $dict($d(["name", "Nagashino castle", "vp", 4, "owner", "od"]), $d(["for", "tk"])), "1413", $dict($d(["name", "Tobigasu", "vp", 3, "owner", "tk"]), $d(["for", "od"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["tk", $dict($d(["from", ["E"], "range", 16])), "od", $dict($d(["from", ["W", "1510"], "range", 16]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("Takeda %d VP, Oda-Tokugawa %d.", [e.vp("tk"), e.vp("od")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("tk"), e.vp("od"));
    if ((m >= (THRESHOLD + 8))) {
      return ["tk", $fmt1("Takeda victory. %s The palisade is broken and the horsemen ride through the camps.", _score(e))];
    }
    if ((m >= THRESHOLD)) {
      return ["tk", $fmt1("Takeda marginal victory. %s The allies draw back, and the castle must starve.", _score(e))];
    }
    if ((m > (THRESHOLD - 5))) {
      return ["od", $fmt1("Oda-Tokugawa marginal victory. %s Katsuyori lifts the siege and goes home to Kai.", _score(e))];
    }
    return ["od", $fmt1("Oda-Tokugawa victory. %s The Takeda horse lies dead before the palisade with most of the old generals, and the house of Takeda never recovers.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 2;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["teppo", $d(["name", "Matchlock men", "symbol", "gun", "move", "foot", "support", true, "fight", "gun", "fate", "is ridden down"]), "yari", $d(["name", "Spearmen", "symbol", "infantry", "move", "foot", "at", true]), "samurai", $d(["name", "Samurai on foot", "symbol", "infantry", "move", "foot", "fight", "swords"]), "kiba", $d(["name", "Mounted samurai", "symbol", "horse", "move", "track", "armor", true, "mounted", true, "sound", "hooves", "fate", "goes down under the guns"]), "ashigaru", $d(["name", "Ashigaru", "symbol", "infantry", "move", "foot"]), "garrison", $d(["name", "Castle garrison", "symbol", "infantry", "move", "foot"]), "hq", $d(["name", "Commander", "symbol", "hq", "move", "foot", "zoc", false, "stack", 0])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_gun = grognard.symbol("gun")((p, x, y, w, h, c) => {
    p.line(x, y, ($add(x, w) - 1), ($add(y, h) - 1), c);
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    p.line((x + 1), (y + Math.floor(h / 2)), ($add(x, w) - 2), (y + Math.floor(h / 2)), c);
    p.set(($add(x, w) - 2), ((y + Math.floor(h / 2)) - 1), c);
    return null;
  });
  $M.s_gun = s_gun;
  $set(counters.PICTURES, "gun", ["...........", "....##.....", "...####....", "#########..", "...####.##.", "....##.....", "...#..#....", "...#..#...."]);
  ODA = "#2a2a2e";
  $M.ODA = ODA;
  TOKUGAWA = "#3e3a2a";
  $M.TOKUGAWA = TOKUGAWA;
  GUNS = "#4a4a52";
  $M.GUNS = GUNS;
  TAKEDA = "#a82a24";
  $M.TAKEDA = TAKEDA;
  RED = "#b8302a";
  $M.RED = RED;
  SIEGE = "#8a3a2e";
  $M.SIEGE = SIEGE;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  guns = $f((n, hx, colour = GUNS, formation = "The guns") => {
    return $K(unit, null, [$fmt1("gun%d", n), "od", "teppo", 5, 2, 0, hx, "Five hundred matchlock men", colour, formation], {range: 1, name: $fmt1("GUNS %d", n), size: "II"});
  }, ["n", "hx", "colour", "formation"]);
  $M.guns = guns;
  spears = (n, hx, colour = ODA, formation = "Oda") => {
    return $K(unit, null, [$fmt1("yari%d", n), "od", "yari", 3, 4, 0, hx, "Ashigaru with long spears", colour, formation], {name: $fmt1("YARI %d", n)});
  };
  $M.spears = spears;
  general = $f((uid, a, hx, long, colour = TAKEDA, kw = new $D()) => {
    return $K(unit, null, [uid, "tk", "kiba", a, 3, 4, hx, long, colour, "The generals"], {vp: 2, name: $n.pop(kw, "name", $n.upper(uid))}, kw);
  }, ["uid", "a", "hx", "long", "colour"], true);
  $M.general = general;
  SAKAI_AT = ["1614", "1613", "1514"];
  $M.SAKAI_AT = SAKAI_AT;
  UNITS = [$K(unit, null, ["nobunaga", "od", "hq", 0, 2, 3, "0205", "Oda Nobunaga", ODA, "Command"], {steps: 1, vp: 6, size: "", name: "NOBNGA"}), $K(unit, null, ["ieyasu", "od", "hq", 0, 2, 3, "0510", "Tokugawa Ieyasu", TOKUGAWA, "Command"], {steps: 1, vp: 4, size: "", name: "IEYASU"}), guns(1, "0602"), guns(2, "0604"), guns(3, "0606"), guns(4, "0608"), guns(5, "0610", TOKUGAWA, "Tokugawa"), guns(6, "0612", TOKUGAWA, "Tokugawa"), spears(1, "0603"), spears(2, "0605"), spears(3, "0607"), spears(4, "0609", TOKUGAWA, "Tokugawa"), spears(5, "0611", TOKUGAWA, "Tokugawa"), spears(6, "0613", TOKUGAWA, "Tokugawa"), $K(unit, null, ["sakuma", "od", "samurai", 5, 4, 3, "0503", "Sakuma Nobumori", ODA, "Oda"], {name: "SAKUMA"}), $K(unit, null, ["hashiba", "od", "samurai", 5, 4, 3, "0505", "Hashiba Hideyoshi", ODA, "Oda"], {name: "HASHBA"}), $K(unit, null, ["niwa", "od", "samurai", 5, 4, 3, "0507", "Niwa Nagahide", ODA, "Oda"], {name: "NIWA"}), $K(unit, null, ["honda", "od", "samurai", 5, 4, 3, "0509", "Honda Tadakatsu", TOKUGAWA, "Tokugawa"], {name: "HONDA"}), $K(unit, null, ["okubo", "od", "samurai", 5, 4, 3, "0512", "The Ōkubo brothers", TOKUGAWA, "Tokugawa"], {name: "OKUBO"}), $K(unit, null, ["sakai", "od", "samurai", 4, 3, 4, null, "Sakai Tadatsugu's raiders", TOKUGAWA, "Sakai"], {arrive: 2, at: SAKAI_AT, name: "SAKAI", posture: "attack"}), $K(unit, null, ["kanamori", "od", "ashigaru", 4, 3, 4, null, "Kanamori Nagachika with Oda matchlocks", ODA, "Sakai"], {arrive: 2, at: SAKAI_AT, name: "KNAMRI", posture: "attack"}), $K(unit, null, ["okudaira", "od", "garrison", 2, 4, 2, "1510", "Okudaira Sadamasa and the starving garrison", TOKUGAWA, "Nagashino"], {name: "OKUDRA"}), $K(unit, null, ["katsuyori", "tk", "hq", 0, 2, 3, "1306", "Takeda Katsuyori", TAKEDA, "Command"], {steps: 1, vp: 6, size: "", name: "KATSYR"}), $K(general, null, ["baba", 6, "1203", "Baba Nobuharu"], {name: "BABA"}), $K(general, null, ["sanada", 6, "1104", "The Sanada brothers"], {name: "SANADA"}), $K(general, null, ["naito", 6, "1206", "Naitō Masatoyo"], {name: "NAITO"}), $K(general, null, ["tsuchiya", 5, "1108", "Tsuchiya Masatsugu"], {name: "TSCHYA"}), $K(general, null, ["hara", 5, "1209", "Hara Masatane"], {name: "HARA"}), $K(general, null, ["yamagata", 7, "1210", "Yamagata Masakage and the red regiment"], {colour: RED, name: "YAMGTA"}), $K(unit, null, ["foot1", "tk", "ashigaru", 4, 3, 3, "1103", "Takeda ashigaru", TAKEDA, "The foot"], {name: "FOOT 1"}), $K(unit, null, ["foot2", "tk", "ashigaru", 4, 3, 3, "1105", "Takeda ashigaru", TAKEDA, "The foot"], {name: "FOOT 2"}), $K(unit, null, ["foot3", "tk", "ashigaru", 4, 3, 3, "1107", "Takeda ashigaru", TAKEDA, "The foot"], {name: "FOOT 3"}), $K(unit, null, ["foot4", "tk", "ashigaru", 4, 3, 3, "1209", "Takeda ashigaru", TAKEDA, "The foot"], {name: "FOOT 4"}), $K(unit, null, ["siege", "tk", "ashigaru", 3, 3, 3, "1410", "The siege lines before the castle", SIEGE, "The siege"], {name: "SIEGE"}), $K(unit, null, ["nobuzane", "tk", "ashigaru", 3, 3, 3, "1413", "Takeda Nobuzane in the Tobigasu forts", SIEGE, "The siege"], {name: "NOBZNE", vp: 2})];
  $M.UNITS = UNITS;
  _line = (e, h) => {
    return (($16) => {
      let u;
      for (const $17 of $16) {
        u = $17;
        if (!((u.side === "od"))) continue;
        if (($T(u.spec.get("hex")) && $eq(hexgrid.parse($get(u.spec, "hex")), h))) return true;
      }
      return false;
    })(e.units.values());
  };
  $M._line = _line;
  Nobunaga = $class("Nobunaga", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e;
      s = $super(Nobunaga, "score").call(self, u, h);
      e = self.e;
      if ((self.side === "od")) {
        if ($in(u.spec.get("formation"), ["Sakai", "Nagashino"])) {
          return s;
        }
        if (($T(u.spec.get("hex")) && $eq(hexgrid.parse($get(u.spec, "hex")), h))) {
          s = (s + ($in(u.kind, ["teppo", "yari"]) ? 20 : 6));
        } else if ($T(_line(e, h))) {
          s = (s + 3);
        }
        if (($get(h, 0) > LINE_COL)) {
          s = (s - 6);
        }
      } else if ($in(u.formation, ["The generals", "The foot"])) {
        s = (s - (Math.max(0, (($get(h, 0) - LINE_COL) - 1)) * 1.2));
        if ((($18) => {
          let n;
          for (const $19 of $18) {
            n = $19;
            if ($T(e.at(n, "od"))) return true;
          }
          return false;
        })(hexgrid.neighbours(h))) {
          s = (s + 6);
        }
      }
      return s;
    },
  });
  $M.Nobunaga = Nobunaga;
  AI_CLASS = Nobunaga;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1e1a18", "panel", "#2e2824", "light", "#7e6e64", "dark", "#0a0806", "accent", "#e8c070", "button", "#4e423a", "button_hi", "#9e8a7a", "button_lo", "#1e1a18", "red", "#b03020"]);
  $M.CHROME = CHROME;
  HELP = ["THE FIELD. The Takeda move first, from the hills in the east. Between the armies lie rice paddies, 2 to cross (3 for horses), and the Rengo stream. Along its far bank runs the palisade, the length of the field: an attack across it loses a column, horsemen lose another, and horses pay 4 to cross it. Eight turns of an hour from six in the morning.", "THE GUNS. Matchlock men fire from next door and can't be hurt doing it, alone or with an attack, and up to 2 fire into each Takeda attack. But a gun that fires must reload: if it fired in the allies' turn it can't fire into the next Takeda attack, and if it fired into an attack it can't fire in the allies' next turn. The guns and the spearmen don't move from behind the palisade; spearmen cancel the horses' shock.", "THE CASTLE. Nagashino stands on a cliff above the rivers: its defenders gain two columns and never give ground. On turn 2 Sakai Tadatsugu's raiders come out of the hills in the south-east for the Takeda forts at Tobigasu. When 3 of the six old generals are dead, or Katsuyori, the Takeda attack a column worse; with Nobunaga dead, the allies do.", "WINNING. The Takeda score Nobunaga's camp at Gokurakuji (8), Ieyasu's at Danjōyama (6) and the castle (4) if they hold them at the end, every allied step destroyed, Nobunaga 6 more and Ieyasu 4. The allies score every Takeda step, Tobigasu (3), each general 2 more and Katsuyori 6. The Takeda must finish 2 ahead to win, 10 ahead for a clear victory; the allies win clearly if they finish 3 or more ahead."];
  $M.HELP = HELP;
  ICON = "nagashino";
  $M.ICON = ICON;
  draw_icon = grognard.icon("nagashino")((p, n) => {
    let k, x;
    p.fill("#d8d0b8");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#88a888");
    p.line($mul(n, 0.78), $mul(n, 0.12), $mul(n, 0.78), $mul(n, 0.6), "#3a2a1a", Math.max(1, Math.floor(n / 40)));
    p.rect($mul(n, 0.78), $mul(n, 0.12), $mul(n, 0.14), $mul(n, 0.24), "#a82a24");
    p.disc($mul(n, 0.85), $mul(n, 0.24), $mul(n, 0.04), "#f4e0a0");
    for (let $20 = 0, $20e = 5; $20 < $20e; $20 += 1) {
      k = $20;
      p.disc($mul(n, (0.12 + (k * 0.12))), $mul(n, (0.42 - ($modn(k, 2) * 0.05))), $mul(n, 0.09), "#f0f0ec");
    }
    for (let $21 = 0, $21e = 7; $21 < $21e; $21 += 1) {
      k = $21;
      x = $mul(n, (0.06 + (k * 0.1)));
      p.line(x, $mul(n, 0.85), x, $mul(n, 0.5), "#6a4a2a", Math.max(1, Math.floor(n / 32)));
    }
    p.line(0, $mul(n, 0.6), $mul(n, 0.7), $mul(n, 0.6), "#6a4a2a", Math.max(1, Math.floor(n / 40)));
    p.line(0, $mul(n, 0.72), $mul(n, 0.7), $mul(n, 0.72), "#6a4a2a", Math.max(1, Math.floor(n / 40)));
    return null;
  });
  $M.draw_icon = draw_icon;
}
