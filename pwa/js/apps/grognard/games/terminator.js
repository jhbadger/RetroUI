// Written by tools/port_grognard.py from the Python game terminator: change that instead.
import { $D, $K, $T, $add, $attr, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $iadd, $lt, $max2, $min2, $mul, $n, $put, $set, $slice, $sub, $super, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, hexgrid, rgb, Canvas, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, DUSK, SUN_SPOT, dusk, dark, SPOT, COMBAT_SHIFTS, ON_TURN, ON_ELIMINATE, LEGEND, MOVE, TERRAIN, ROAD_TYPES, MAP, RILLE, _rille, HEXSIDES, RIVERS, ROADS, LABELS, OBJECTIVES, PORT, SUPPLY, VICTORY, THRESHOLD, UNIT_TYPES, s_jump, s_laser, CONCORD, CONCORD2, HOLDS, HOLDS2, unit, LZ, LZ2, jumpers, UNITS, Dusk, AI_CLASS, NIGHT, _tables, _shade, DRAW_MAP, PANELS, CHROME, HELP, ICON, p_regolith, draw_icon, tkinter;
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
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  Canvas = $req("terrain").Canvas;
  $M.Canvas = Canvas;
  ID = "terminator";
  $M.ID = ID;
  TITLE = "Terminator Line";
  $M.TITLE = TITLE;
  SUBTITLE = "The dusk offensive on Tarn, 2311";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["2311. Tarn is a moon with no air, and it turns once in thirty days. Its day is fifteen days of sun hot enough to cook a man in a torn suit; its night is fifteen days of dark at two hundred below. Between them runs the terminator, the line of dusk, and it moves across the ground no faster than a man can walk.", "The Free Holds of Tarn mine ore and throw it into orbit from the mass driver at Sable Port, and two years ago they stopped selling it to the Inner Concord. Now the Concord has come for the driver. Its landing force has come down on the night side, behind the dusk, where nothing can see it.", "In the sunlight a crawler kicks up dust that glitters for twenty kilometres, and every rock throws a shadow a mile long; a soldier in the open is seen, and shot. In the dark a whole battalion can walk up to a dome unseen. The Concord's jump troops will keep up with the night. The Holders will wait for it in the sun."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "cc", "name", "Concord", "adj", "Concord", "colour", "#a8c0dc", "ink", "#0a1424", "posture", "attack", "singular", true, "about", "Follow the dusk west across Tarn, take the domes and the mine, and seize the mass driver at Sable Port. Stay in the dark, and strike what stands in the sun."]), $d(["id", "fh", "name", "Holders", "adj", "Holder", "colour", "#d8a048", "ink", "#1c1004", "posture", "defend", "about", "Hold the domes, the mine at Orrin's Pit and above all the mass driver at Sable Port. The dusk is coming: meet the Concord in it, not in the open sun."])];
  $M.SIDES = SIDES;
  ORDER = ["cc", "fh"];
  $M.ORDER = ORDER;
  TURNS = 14;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    h = ((t - 1) * 6);
    return [$fmt1("Turn %d", t), (h ? $fmt1("Dusk +%d h", h) : "Dusk at Kell")];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  DUSK = 19;
  $M.DUSK = DUSK;
  SUN_SPOT = 5;
  $M.SUN_SPOT = SUN_SPOT;
  dusk = (turn) => {
    return (DUSK - (turn - 1));
  };
  $M.dusk = dusk;
  dark = (e, h, turn = null) => {
    return ((h != null) && $ge($get(h, 0), dusk(($T(turn) ? turn : e.turn))));
  };
  $M.dark = dark;
  SPOT = (e, spotter, u, spot) => {
    if ($T(dark(e, u.hex))) {
      return 1;
    }
    return $max2(spot, SUN_SPOT);
  };
  $M.SPOT = SPOT;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    if (!($T(dark(e, target)))) {
      return [[1, "in the sun"]];
    }
    return [];
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  ON_TURN = (e, side) => {
    let col, h, o;
    e.changed();
    if ((side !== "cc")) {
      return null;
    }
    if ((e.turn === 1)) {
      e.say("Dusk on Tarn. The Concord landing force is down on the night side, east of Kell Dome, and the dark is moving west at walking pace.");
      return null;
    }
    col = dusk(e.turn);
    for (const $1 of $b.sorted(e.board.objectives.items(), null, null)) {
      const $2 = $u($1);
      h = $2[0];
      o = $2[1];
      if ($eq($get(h, 0), col)) {
        e.say($fmt1("The dusk reaches %s. Its lights go out one by one.", $get(o, "name")));
        return null;
      }
    }
    e.say($fmt1("The terminator moves west, to column %d.", (col + 1)));
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "driver")) {
      e.say("The mass driver's guard is gone.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  LEGEND = $d([".", "clear", ":", "fields", "h", "hills", "r", "rough", "t", "town", "M", "mine", "C", "city"]);
  $M.LEGEND = LEGEND;
  MOVE = $b.dict;
  $M.MOVE = MOVE;
  TERRAIN = $d(["clear", $d(["name", "Regolith plain", "colour", "#9a968c", "ink", "#7a766c", "pattern", "regolith", "edge", "#5a5650", "move", $K(MOVE, null, [], {foot: 1, jump: 1, track: 1, wheel: 1})]), "fields", $d(["name", "Dust flats", "colour", "#b4ae9e", "ink", "#9a9484", "pattern", "regolith", "edge", "#76705e", "move", $K(MOVE, null, [], {foot: 1, jump: 1, track: 1, wheel: 1})]), "hills", $d(["name", "Crater rim", "colour", "#7a7468", "ink", "#4e4a42", "pattern", "hills", "edge", "#3a3630", "shift", -1, "move", $K(MOVE, null, [], {foot: 2, jump: 1, track: 3, wheel: null})]), "rough", $d(["name", "Boulder field", "colour", "#86817a", "ink", "#55514a", "pattern", "rough", "edge", "#45413a", "shift", -1, "move", $K(MOVE, null, [], {foot: 2, jump: 1, track: 3, wheel: null})]), "town", $d(["name", "Pressure dome", "colour", "#b4b8bc", "ink", "#5a6a7a", "pattern", "town", "edge", "#3a4450", "shift", -1, "stand", true, "move", $K(MOVE, null, [], {foot: 1, jump: 1, track: 1, wheel: 1})]), "mine", $d(["name", "Mine head", "colour", "#9c8c74", "ink", "#5a4a34", "pattern", "rough", "edge", "#3e3224", "z", 7, "shift", -1, "open", false, "los", false, "stand", true, "move", $K(MOVE, null, [], {foot: 1, jump: 1, track: 1, wheel: 1})]), "city", $d(["name", "Mass driver", "colour", "#a8a8b0", "ink", "#4a4a5a", "pattern", "city", "edge", "#2a2a34", "shift", -2, "move", $K(MOVE, null, [], {foot: 1, jump: 1, track: 1, wheel: 1})])]);
  $M.TERRAIN = TERRAIN;
  ROAD_TYPES = $d(["road", $d(["name", "Haul road", "colour", "#c8c2b0", "edge", "#4a4638", "cost", $d(["foot", 0.5, "jump", 0.5, "track", 0.5, "wheel", 0.5])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  MAP = ["........................", "..........rr.....hh.....", "...h......r.r...h...h...", "..h.h........h..h...h...", "..hhh..t....h.h.hh.h....", "............hhh.........", ".:::.................r..", ".:.:...........t.....r..", ".:C:...rrr............r.", ".::::...................", "..:..h.........rr.......", "...hh.hh...M....rr.hhh..", ".r.h...h........r..h.h..", ".rrh...h.....rrr....h...", "....hhh......r.r........", "........................"];
  $M.MAP = MAP;
  RILLE = 9;
  $M.RILLE = RILLE;
  _rille = () => {
    let out, r, a, n;
    out = [];
    for (let $3 = 0, $3e = $b.len(MAP); $3 < $3e; $3 += 1) {
      r = $3;
      a = [RILLE, r];
      for (const $4 of hexgrid.neighbours(a)) {
        n = $4;
        if ((($get(n, 0) === (RILLE + 1)) && (($5) => (0 <= $5) && ($5 < $b.len(MAP)))($get(n, 1)))) {
          $n.append(out, $fmt("%s/%s", [hexgrid.hid(a), hexgrid.hid(n)]));
        }
      }
    }
    return out;
  };
  $M._rille = _rille;
  HEXSIDES = $d(["rille", $d(["name", "Rille", "colour", "#3a3630", "width", 4, "cost", $d(["foot", 2, "jump", 1, "track", null, "wheel", null]), "halve", true])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["rille", _rille()]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["2408", "1608"]], ["road", ["1608", "1212"]], ["road", ["1608", "0805", "0309"]], ["road", ["1212", "0309"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["1608", "Kell Dome", "1212", "Orrin's Pit", "0805", "Vesta Dome", "0309", "Sable Port", "0613", "Hollis Crater", "1904", "Ebon Crater", "1014", "the Long Rille", "2208", "Landing zone"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["1608", $dict($d(["name", "Kell Dome", "vp", 3, "owner", "fh"]), $d(["for", "cc"])), "1212", $dict($d(["name", "Orrin's Pit", "vp", 4, "owner", "fh"]), $d(["for", "cc"])), "0805", $dict($d(["name", "Vesta Dome", "vp", 4, "owner", "fh"]), $d(["for", "cc"])), "0309", $dict($d(["name", "Sable Port", "vp", 10, "owner", "fh", "shift", -1, "works", "blast walls"]), $d(["for", "cc"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  PORT = "0309";
  $M.PORT = PORT;
  SUPPLY = $d(["cc", $dict($d(["from", ["E"], "range", 30])), "fh", $dict($d(["from", [PORT, "W"], "range", 16]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let cc, fh, score, m;
    { const $6 = e.vp("cc"), $7 = e.vp("fh");
      cc = $6;
      fh = $7;
    }
    score = $fmt("Concord %d VP, Holders %d.", [cc, fh]);
    if ((e.control.get(hexgrid.parse(PORT)) === "cc")) {
      return ["cc", $fmt1("Concord victory. %s The mass driver is taken, and the ore of Tarn goes where the Concord says.", score)];
    }
    m = $sub(cc, fh);
    if ((m >= THRESHOLD)) {
      return ["cc", $fmt1("Concord marginal victory. %s The driver still fires, but half of Tarn is in Concord hands.", score)];
    }
    if ((m > (THRESHOLD - 10))) {
      return ["fh", $fmt1("Holders marginal victory. %s The Concord is stopped short of the port, and the sun is coming round behind it.", score)];
    }
    return ["fh", $fmt1("Holders victory. %s The landing force is bled white in the dusk, and the Free Holds keep their moon.", score)];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 10;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["jump", $d(["name", "Jump troops", "symbol", "jump", "move", "jump"]), "crawler", $d(["name", "Crawler tanks", "symbol", "armor", "move", "track", "armor", true]), "railgun", $d(["name", "Rail guns", "symbol", "sp_art", "move", "track", "zoc", false, "support", true]), "militia", $d(["name", "Militia", "symbol", "infantry", "move", "foot"]), "hauler", $d(["name", "Armed ore haulers", "symbol", "armor", "move", "track", "armor", true]), "laser", $d(["name", "Mining lasers", "symbol", "laser", "move", "track", "zoc", false, "support", true])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_jump = grognard.symbol("jump")((p, x, y, w, h, c) => {
    let math, cx, r, i, a;
    $get(counters.SYMBOLS, "infantry")(p, x, y, w, h, c);
    math = $req("math");
    { const $8 = (x + ((w - 1) / 2)), $9 = Math.max(2, (w / 3));
      cx = $8;
      r = $9;
    }
    for (let $10 = 0, $10e = 13; $10 < $10e; $10 += 1) {
      i = $10;
      a = (math.pi * (1 + (i / 12)));
      p.set((cx + (r * math.cos(a))), (((y + (h / 2)) + ((r * 0.6) * math.sin(a))) - 1), c);
    }
    return null;
  });
  $M.s_jump = s_jump;
  s_laser = grognard.symbol("laser")((p, x, y, w, h, c) => {
    p.oval((x + Math.floor(w / 4)), (y + ((h - 1) / 2)), Math.max(1, (w / 8)), Math.max(1, (h / 4)), c);
    p.line((x + Math.floor(w / 4)), (y + Math.floor((h - 1) / 2)), ($add(x, w) - 2), (y + 1), c);
    p.line((x + Math.floor(w / 4)), ((y + Math.floor((h - 1) / 2)) + 1), ($add(x, w) - 2), (y + 2), c);
    return null;
  });
  $M.s_laser = s_laser;
  $set(counters.PICTURES, "jump", ["...#####...", "..#.....#..", "....##.....", "...####.#..", "..#.##.#...", "....##.....", "...#..#....", "..#....#..."]);
  $set(counters.PICTURES, "laser", ["..........#", "........##.", "......##...", ".###.##....", "#####......", ".###.......", ".#.#.......", "###########"]);
  CONCORD = "#a8c0dc";
  $M.CONCORD = CONCORD;
  CONCORD2 = "#8eaacc";
  $M.CONCORD2 = CONCORD2;
  HOLDS = "#d8a048";
  $M.HOLDS = HOLDS;
  HOLDS2 = "#c88c3a";
  $M.HOLDS2 = HOLDS2;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "II"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  LZ = ["2406", "2407", "2408", "2409", "2410"];
  $M.LZ = LZ;
  LZ2 = ["2403", "2404", "2405", "2411", "2412"];
  $M.LZ2 = LZ2;
  jumpers = (n, arrive, at) => {
    return $K(unit, null, [$fmt1("j%d", n), "cc", "jump", 5, 4, 4, null, $fmt1("%s Jump Battalion, 9th Concord Marines", $get(["1st", "2nd", "3rd", "4th", "5th", "6th"], (n - 1))), CONCORD, "9th Marines"], {arrive: arrive, at: at, name: $fmt1("%d/9 JMP", n)});
  };
  $M.jumpers = jumpers;
  UNITS = [jumpers(1, 1, LZ), jumpers(2, 1, LZ), jumpers(3, 1, LZ), jumpers(4, 2, LZ2), jumpers(5, 2, LZ2), jumpers(6, 3, LZ), $K(unit, null, ["k1", "cc", "crawler", 6, 5, 4, null, "1st Crawler Squadron", CONCORD2, "Armour"], {arrive: 1, at: LZ, name: "1 CRWL"}), $K(unit, null, ["k2", "cc", "crawler", 6, 5, 4, null, "2nd Crawler Squadron", CONCORD2, "Armour"], {arrive: 2, at: LZ, name: "2 CRWL"}), $K(unit, null, ["k3", "cc", "crawler", 6, 5, 4, null, "3rd Crawler Squadron", CONCORD2, "Armour"], {arrive: 3, at: LZ2, name: "3 CRWL"}), $K(unit, null, ["g1", "cc", "railgun", 6, 2, 3, null, "1st Rail Gun Battery", CONCORD2, "Guns"], {steps: 1, range: 3, arrive: 1, at: LZ, name: "1 RAIL", size: "I"}), $K(unit, null, ["g2", "cc", "railgun", 6, 2, 3, null, "2nd Rail Gun Battery", CONCORD2, "Guns"], {steps: 1, range: 3, arrive: 3, at: LZ, name: "2 RAIL", size: "I"}), $K(unit, null, ["kell", "fh", "militia", 3, 4, 3, "1608", "Kell Dome Militia", HOLDS, "Militia"], {name: "KELL"}), $K(unit, null, ["orrin", "fh", "militia", 3, 4, 3, "1212", "Orrin's Pit Miners' Militia", HOLDS, "Militia"], {name: "ORRIN"}), $K(unit, null, ["ebon", "fh", "militia", 3, 4, 3, "1805", "Ebon Crater Watch", HOLDS, "Militia"], {name: "EBON"}), $K(unit, null, ["vesta", "fh", "militia", 3, 4, 3, "0805", "Vesta Dome Militia", HOLDS, "Militia"], {name: "VESTA"}), $K(unit, null, ["hollis", "fh", "militia", 3, 4, 3, "0612", "Hollis Rim Company", HOLDS, "Militia"], {name: "HOLLIS"}), $K(unit, null, ["rille", "fh", "militia", 3, 4, 3, "1007", "Rille Guard", HOLDS, "Militia"], {name: "RILLE"}), $K(unit, null, ["driver", "fh", "militia", 4, 5, 3, PORT, "Sable Port Guard", HOLDS2, "Port"], {steps: 3, name: "PORT"}), $K(unit, null, ["h1", "fh", "hauler", 5, 4, 4, "1310", "1st Hauler Column", HOLDS2, "Haulers"], {name: "1 HAUL"}), $K(unit, null, ["h2", "fh", "hauler", 5, 4, 4, "0806", "2nd Hauler Column", HOLDS2, "Haulers"], {name: "2 HAUL"}), $K(unit, null, ["l1", "fh", "laser", 5, 2, 2, "1111", "Orrin's Pit Lasers", HOLDS2, "Lasers"], {steps: 1, range: 3, name: "LASER", size: "I"}), $K(unit, null, ["l2", "fh", "laser", 5, 2, 2, "0409", "Sable Port Lasers", HOLDS2, "Lasers"], {steps: 1, range: 3, name: "LASER", size: "I"}), $K(unit, null, ["m1", "fh", "hauler", 6, 5, 4, null, "Vane's Free Company", HOLDS2, "Mercenaries"], {arrive: 6, at: ["0107", "0108", "0106"], name: "VANE"}), $K(unit, null, ["m2", "fh", "militia", 4, 4, 3, "0310", "Port Reserve", HOLDS, "Militia"], {name: "RSRV"})];
  $M.UNITS = UNITS;
  Dusk = $class("Dusk", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e, threat, behind;
      s = $super(Dusk, "score").call(self, u, h);
      e = self.e;
      if (!($T(dark(e, h)))) {
        threat = self.threat.get(h, 0);
        if ($T(threat)) {
          s = (s - (Math.min(12, (2 + $mul(threat, 0.25))) * ((u.side === "cc") ? 1.5 : 0.8)));
        }
      }
      if (((u.side === "cc") && !$T(u.supports))) {
        behind = $sub($get(h, 0), dusk(e.turn));
        if ((behind > 2)) {
          s = (s - ((behind - 2) * 0.8));
        }
      }
      return s;
    },
  });
  $M.Dusk = Dusk;
  AI_CLASS = Dusk;
  $M.AI_CLASS = AI_CLASS;
  NIGHT = "#0c1430";
  $M.NIGHT = NIGHT;
  _tables = $d([]);
  $M._tables = _tables;
  _shade = (s, v, hx, amount) => {
    let key, tabs, geo, cx, cy, x0c, y0c, x1c, y1c, W3, buf, yy, x0, n, c, y, a, b, o, seg;
    key = $b.round(amount, 2);
    tabs = _tables.get(key);
    if ((tabs == null)) {
      c = rgb(NIGHT);
      {
        const $15 = (() => {
        const $r = [];
        let k;
        for (let $12 = 0, $12e = 3; $12 < $12e; $12 += 1) {
          k = $12;
          $r.push($b.bytes((() => {
            const $r = [];
            let i;
            for (let $14 = 0, $14e = 256; $14 < $14e; $14 += 1) {
              i = $14;
              $r.push(Math.trunc((i + $mul(($get(c, k) - i), amount))));
            }
            return $r;
          })()));
        }
        return $r;
      })();
        tabs = $15;
        $set(_tables, key, $15);
      }
    }
    geo = v.geo;
    {
      const $16 = $n.center(geo, hx);
      const $17 = $u($16);
      cx = $17[0];
      cy = $17[1];
    }
    cx = $iadd(cx, $sub($get($attr(v, "rect"), 0), v.cx));
    cy = $iadd(cy, $sub($get($attr(v, "rect"), 1), v.cy));
    {
      const $18 = v.clip();
      const $19 = $u($18);
      x0c = $19[0];
      y0c = $19[1];
      x1c = $19[2];
      y1c = $19[3];
    }
    { const $20 = $mul(s.w, 3), $21 = s.buf;
      W3 = $20;
      buf = $21;
    }
    for (const $22 of geo.runs) {
      const $23 = $u($22);
      yy = $23[0];
      x0 = $23[1];
      n = $23[2];
      y = $add(cy, yy);
      if (($lt(y, y0c) || $ge(y, y1c))) {
        continue;
      }
      { const $24 = $max2($add(cx, x0), x0c), $25 = $min2($add($add(cx, x0), n), x1c);
        a = $24;
        b = $25;
      }
      if ($ge(a, b)) {
        continue;
      }
      o = $add($mul(y, W3), $mul(a, 3));
      seg = $slice(buf, o, $add(o, $mul($sub(b, a), 3)));
      $put(seg, 0, null, 3, $n.translate($b.bytes($slice(seg, 0, null, 3)), $get(tabs, 0)));
      $put(seg, 1, null, 3, $n.translate($b.bytes($slice(seg, 1, null, 3)), $get(tabs, 1)));
      $put(seg, 2, null, 3, $n.translate($b.bytes($slice(seg, 2, null, 3)), $get(tabs, 2)));
      $put(buf, o, $add(o, $mul($sub(b, a), 3)), null, seg);
    }
    return null;
  };
  $M._shade = _shade;
  DRAW_MAP = (g, s) => {
    let e, v, col, hx, d;
    e = g.e;
    v = g.view;
    col = dusk(e.turn);
    for (const $26 of v.visible_hexes()) {
      hx = $26;
      d = $sub($get(hx, 0), col);
      if ((d >= 0)) {
        _shade(s, v, hx, Math.min(0.78, (0.6 + $mul(d, 0.04))));
      } else if ((d === -1)) {
        _shade(s, v, hx, 0.3);
      }
    }
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#0c0e14", "panel", "#1a1e28", "light", "#5a6478", "dark", "#04060a", "accent", "#f0d890", "button", "#343c4e", "button_hi", "#7a86a0", "button_lo", "#0c0e14", "red", "#b84020"]);
  $M.CHROME = CHROME;
  HELP = ["THE TERMINATOR. Tarn turns slowly, and the line between day and night moves west one column at the start of every turn. The night side is shaded on the map. A unit standing in the dark is seen only from the hexes next to it; one standing in the sunlight is seen from 5 hexes off. Any attack or barrage on a hex in the sunlight gains a column: there is nowhere to hide.", "THE GROUND. The Concord moves first, landing on the night side at the east edge over the first three turns. Jump troops bound over crater rims and boulder fields at a point a hex, and cross the Long Rille for 1 more; Holders on foot pay 2 for each, and 2 to cross the rille. Crawlers and haulers can't cross the rille except by the haul road. Attacks across the rille are at half strength. Rims and boulders give their defenders a column; the domes and the mine one (and their defenders lose a step rather than retreat), the mass driver two, and its blast walls one more.", "THE HOLDERS. Militia hold Kell Dome, Orrin's Pit, Vesta Dome and Sable Port, with armed ore haulers and mining lasers (they fire up to 3 hexes, and one fires into each Concord assault). Vane's Free Company of mercenaries lands at the west edge on turn 6.", "WINNING. If the Concord holds Sable Port at the end it wins. Otherwise it scores Kell Dome (3), Orrin's Pit (4) and Vesta Dome (4) if it holds them, and every Holder step destroyed; the Holders every Concord step. The Concord must finish 10 VP ahead to win. Fourteen turns of six hours: the dusk reaches Kell on turn 4, the Pit on turn 8 and Vesta on turn 12, and never reaches the port."];
  $M.HELP = HELP;
  ICON = "terminator";
  $M.ICON = ICON;
  p_regolith = grognard.pattern("regolith")((t, s) => {
    let c, ink, lit, i, x, y, r;
    c = Canvas($get(t, "colour"));
    c.speckle($get(t, "ink"), 0.1, 3);
    c.speckle($get(t, "edge"), 0.03, 5);
    { const $27 = rgb($get(t, "ink")), $28 = rgb("#c8c4b8");
      ink = $27;
      lit = $28;
    }
    { let $29n = 0; for (const $29 of [[20, 30, 4], [70, 12, 3], [55, 66, 5], [12, 80, 3], [84, 52, 2]]) {
      i = $29n++;
      const $30 = $u($29);
      x = $30[0];
      y = $30[1];
      r = $30[2];
      c.disc(x, y, r, ((dx, dy) => ((($add($mul(dx, dx), $mul(dy, dy)) > 0.6) && ($add(dx, dy) > 0)) ? lit : (($add($mul(dx, dx), $mul(dy, dy)) > 0.5) ? ink : null))));
    } }
    return c;
  });
  $M.p_regolith = p_regolith;
  draw_icon = grognard.icon("terminator")((p, n) => {
    let k;
    p.fill("#0c1430");
    p.rect(0, 0, $mul(n, 0.5), n, "#b8b4a8");
    p.disc($mul(n, 0.5), $mul(n, 0.5), $mul(n, 0.32), "#6a665c");
    p.rect($mul(n, 0.5), 0, $mul(n, 0.5), n, "#0c1430");
    p.disc($mul(n, 0.5), $mul(n, 0.5), $mul(n, 0.24), "#8a867a");
    p.rect($mul(n, 0.5), $mul(n, 0.18), $mul(n, 0.5), $mul(n, 0.64), "#0c1430");
    for (let $31 = 0, $31e = 8; $31 < $31e; $31 += 1) {
      k = $31;
      p.rect($mul(n, 0.5), ($mul(n, k) / 8), Math.max(1, Math.floor(n / 32)), (n / 16), "#f0d890");
    }
    p.rect($mul(n, 0.62), $mul(n, 0.62), $mul(n, 0.28), $mul(n, 0.1), "#a8c0dc");
    p.rect($mul(n, 0.68), $mul(n, 0.55), $mul(n, 0.14), $mul(n, 0.08), "#a8c0dc");
    p.line($mul(n, 0.75), $mul(n, 0.58), $mul(n, 0.56), $mul(n, 0.54), "#a8c0dc", Math.max(1, Math.floor(n / 32)));
    return null;
  });
  $M.draw_icon = draw_icon;
}
