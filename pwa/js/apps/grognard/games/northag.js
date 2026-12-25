// Written by tools/port_grognard.py from the Python game northag: change that instead.
import { $D, $K, $S, $T, $add, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $le, $lt, $min2, $mod, $modn, $mul, $n, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, counters, hexgrid, sound, distance, hid, parse, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, WEATHER, WEATHER_TYPES, AIR, HANOVER, BREAKTHROUGH, BLOW_RANGE, night, LEGEND, TERRAIN, MAP, ROWS, COLS, _east_german, _sides, LEINE, OKER, CANAL, HEXSIDES, ROAD_TYPES, RIVERS, ROADS, LABELS, OBJECTIVES, STEP_VP, EXIT_VP, MARGIN, WESER, EXITS, _GDR, SUPPLY, bridges, blown, _demolitions, ROAD_CUT, DRAW_MAP, ON_TURN, ON_END_TURN, COMBAT_SHIFTS, CAN_SUPPORT, _score, VICTORY, UNIT_TYPES, UK, UK2, UK3, BW, USA, SU, SU2, SU3, u, division, brigades, MR, TK, AUTOBAHN, SOUTH, HARZ, MINDEN, HAMELN, UNITS, PANELS, CHROME, HELP, ICON, s_armcav, s_helo, _poly, draw_icon, tkinter;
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
  distance = $req("hexgrid").distance;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  $M.distance = distance;
  $M.hid = hid;
  $M.parse = parse;
  ID = "northag";
  $M.ID = ID;
  TITLE = "North German Plain";
  $M.TITLE = TITLE;
  SUBTITLE = "Lower Saxony, November 1983: a war that never was";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["November 1983, the same week as the Fulda Gap. NATO's exercise Able Archer 83 has been taken in Moscow for cover for a first strike, and the Warsaw Pact has struck first instead, without nuclear weapons, all along the inner-German border.", "In the north the ground is the best tank country in Europe: the plain of Lower Saxony, open farmland from the border at Helmstedt to the Weser at Hameln, cut by a few rivers and the Mittelland Canal. The autobahn runs straight across it from Berlin to Hanover. Coming down it is the 3rd Shock Army.", "Holding it is the British I Corps, and most of the corps is in its barracks in Westphalia, on the far side of the Weser. The covering force of armoured reconnaissance and two Bundeswehr brigades must buy time while the armoured divisions drive east to meet the attack, and the sappers wait at the bridges with their charges set."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "wp", "name", "Soviets", "adj", "Soviet", "colour", "#d0806c", "ink", "#140806", "flag", "star", "posture", "attack", "about", "Drive down the autobahn across the plain and take Hanover, or get across the Weser, before the British armour can stop you."]), $d(["id", "nato", "name", "NATO forces", "adj", "NATO", "colour", "#c8b47a", "ink", "#141008", "flag", "cross", "posture", "defend", "about", "Delay with the covering force, blow the bridges, bring the British armoured divisions forward and hold Hanover until the American III Corps can strike back."])];
  $M.SIDES = SIDES;
  ORDER = ["wp", "nato"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    return [$fmt1("%d Nov 1983", (11 + Math.floor((t - 1) / 2))), ($T($mod(t, 2)) ? "Day" : "Night")];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  WEATHER = $d([1, "strike", 2, "night", 3, "clear", 4, "night", 5, "overcast", 6, "night", 7, "rain", 8, "night", 9, "clear", 10, "night", 11, "fog", 12, "night"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["strike", $d(["name", "Clear: Soviet air", "icon", "sun", "air", false]), "clear", $d(["name", "Clear: RAF Harriers", "icon", "sun", "air", true]), "night", $d(["name", "Night", "icon", "cloud", "air", false, "spot", 1])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  AIR = ["nato"];
  $M.AIR = AIR;
  HANOVER = "0706";
  $M.HANOVER = HANOVER;
  BREAKTHROUGH = 8;
  $M.BREAKTHROUGH = BREAKTHROUGH;
  BLOW_RANGE = 3;
  $M.BLOW_RANGE = BLOW_RANGE;
  night = (e) => {
    return ($get(e.weather(), "id") === "night");
  };
  $M.night = night;
  LEGEND = $d(["g", "gdr", "G", "gdrwoods"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Open plain", "colour", "#a8b47a", "ink", "#8a9660", "edge", "#6e7a48", "move", $d(["foot", 1, "track", 1, "wheel", 1, "air", 1])]), "fields", $d(["name", "Farmland", "colour", "#bcb680", "ink", "#9c9660", "edge", "#7c7648", "move", $d(["foot", 1, "track", 1, "wheel", 2, "air", 1])]), "woods", $d(["colour", "#5a6e3c", "ink", "#3a4a22", "edge", "#24341a", "move", $d(["foot", 2, "track", 3, "wheel", 4, "air", 1])]), "forest", $d(["colour", "#3c5430", "ink", "#22361a", "edge", "#14240e", "move", $d(["foot", 2, "track", 4, "wheel", null, "air", 1])]), "hills", $d(["colour", "#b2a274", "ink", "#86764a", "edge", "#665630", "move", $d(["foot", 2, "track", 2, "wheel", 3, "air", 1])]), "marsh", $d(["name", "The Drömling", "colour", "#8aa080", "ink", "#4a7a8a", "move", $d(["foot", 3, "track", null, "wheel", null, "air", 1])]), "town", $d(["colour", "#b8ae9c", "ink", "#7a4436", "move", $d(["foot", 1, "track", 1, "wheel", 1, "air", 1])]), "city", $d(["colour", "#aaa498", "ink", "#6a5048", "stack", 4, "move", $d(["foot", 1, "track", 2, "wheel", 1, "air", 1])]), "gdr", $d(["name", "East Germany", "colour", "#c0a88a", "ink", "#a08868", "pattern", "fields", "edge", "#806848", "z", 1, "shift", 0, "open", true, "los", true, "move", $d(["foot", 1, "track", 1, "wheel", 2, "air", 1])]), "gdrwoods", $d(["name", "East Germany: the Fallstein and the Huy", "colour", "#6a6a40", "ink", "#4a4a26", "pattern", "trees", "edge", "#30301a", "z", 5, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", 4, "air", 1])])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["::...:.f:f:t..f.f:.:f.:.::", ".::..:.:f:.:FF:f::.f:::.:.", ":.::.:f:.:f:FFF:.f:FF:.mm.", ".:.:::....:::F::.:t..:mmmm", ":.:.:..:::...::::....:t.::", ":.::.CC::.::::..::::.:.:::", ":::::..:.....t..:.:.:.::ff", ".hhh.::..::.:::::.C..f..:f", ":hFh.::.:::::.::.:::FF:::t", "h::t:.:::.:..:.::::.FFf:.g", "Fh::.::..t...:.t.:t....:tg", "t::.:::hFh:::.h.::.h:.:ggg", ":::::.:hFFh:.:hh:::..:gggg", "hh:.:.hh::..:h:::..:.gGggg", "FhF:hFFh:.::::::.:..gggGgg", "FFhhhFF::.:.thhhth:hgGgggg", "hhFhFFh.::::hFFFFFtFgggggg", "FFF::.:.:.:.FFFFFFFFgggggg"];
  $M.MAP = MAP;
  ROWS = $b.len(MAP);
  $M.ROWS = ROWS;
  COLS = $b.len($get(MAP, 0));
  $M.COLS = COLS;
  _east_german = (h) => {
    return $in($get($get(MAP, $get(h, 1)), $get(h, 0)), "gG");
  };
  $M._east_german = _east_german;
  _sides = (first) => {
    let out, c, r, n;
    out = [];
    for (let $1 = 0, $1e = COLS; $1 < $1e; $1 += 1) {
      c = $1;
      for (let $2 = 0, $2e = ROWS; $2 < $2e; $2 += 1) {
        r = $2;
        if (!($T(first([c, r])))) {
          continue;
        }
        for (const $3 of hexgrid.neighbours([c, r])) {
          n = $3;
          if (((($4) => (0 <= $4) && ($4 < COLS))($get(n, 0)) && (($5) => (0 <= $5) && ($5 < ROWS))($get(n, 1)) && !($T(first(n))))) {
            $n.append(out, [hid([c, r]), hid(n)]);
          }
        }
      }
    }
    return out;
  };
  $M._sides = _sides;
  LEINE = [5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7];
  $M.LEINE = LEINE;
  OKER = [16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 16, 16, 16, 16, 16, 16, 16];
  $M.OKER = OKER;
  CANAL = [4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 7, 6, 6, 5, 5, 5, 5, 5];
  $M.CANAL = CANAL;
  HEXSIDES = $d(["river", $d(["colour", "#4a7ab0", "cost", $d(["foot", 2, "track", 3, "wheel", 3, "air", 0])]), "canal", $d(["name", "The Mittelland Canal", "colour", "#5a8ac0", "width", 2, "cost", $d(["foot", null, "track", null, "wheel", null, "air", 0]), "halve", true]), "border", $d(["name", "The inner-German border", "colour", "#e8e4d8", "width", 1, "posts", true, "halve", false, "cost", $d(["foot", 0, "track", 0, "wheel", 0, "air", 0])])]);
  $M.HEXSIDES = HEXSIDES;
  ROAD_TYPES = $d(["road", $d(["name", "Autobahn and Bundesstraße", "cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5, "air", 1])]), "trail", $d(["name", "Country road", "cost", $d(["foot", 1, "track", 1, "wheel", 1, "air", 1])])]);
  $M.ROAD_TYPES = ROAD_TYPES;
  RIVERS = [["river", _sides(((h) => $le($get(h, 0), $get(LEINE, $get(h, 1)))))], ["river", _sides(((h) => $le($get(h, 0), $get(OKER, $get(h, 1)))))], ["canal", _sides(((h) => $lt($get(h, 1), $get(CANAL, $get(h, 0)))))], ["border", _sides(_east_german)]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["2609", "2309", "1908", "1407", HANOVER, "0105"]], ["road", ["0901", "0806", "1011", "1316", "1318"]], ["road", ["0112", "0410", HANOVER]], ["road", ["0112", "1011"]], ["road", [HANOVER, "1011"]], ["road", ["1011", "1611", "1911", "2511", "2612"]], ["road", ["1908", "1911", "1917", "2117"]], ["road", ["1611", "1716"]], ["road", [HANOVER, "1201"]], ["road", ["1908", "1904", "1201"]], ["road", ["1908", "2305", "2605"]], ["trail", ["1407", "1611"]], ["trail", ["1011", "1407"]], ["trail", ["2305", "2309"]], ["trail", ["1716", "1316"]]];
  $M.ROADS = ROADS;
  LABELS = $d([HANOVER, "Hanover", "1908", "Braunschweig", "1011", "Hildesheim", "1611", "Salzgitter", "1911", "Wolfenbüttel", "1407", "Peine", "2305", "Wolfsburg", "1904", "Gifhorn", "1201", "Celle", "0112", "Hameln", "0410", "Springe", "2609", "Helmstedt", "2511", "Schöningen", "1716", "Goslar", "1917", "Bad Harzburg", "1316", "Seesen", "0105", "To the Weser crossings", "0309", "Deister", "2110", "Elm", "1517", "Harz", "1402", "Lüneburg Heath", "2414", "East Germany", "2404", "Drömling", "2309", "Königslutter"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d([HANOVER, $d(["name", "Hanover", "vp", 8, "owner", "nato"]), "1908", $d(["name", "Braunschweig", "vp", 6, "owner", "nato"]), "1011", $d(["name", "Hildesheim", "vp", 3, "owner", "nato"]), "1611", $d(["name", "Salzgitter", "vp", 3, "owner", "nato"]), "1407", $d(["name", "Peine", "vp", 2, "owner", "nato"]), "1911", $d(["name", "Wolfenbüttel", "vp", 2, "owner", "nato"]), "2305", $d(["name", "Wolfsburg", "vp", 2, "owner", "nato"]), "1201", $d(["name", "Celle", "vp", 2, "owner", "nato"]), "0112", $d(["name", "Hameln", "vp", 3, "owner", "nato"]), "1716", $d(["name", "Goslar", "vp", 1, "owner", "nato"]), "2609", $d(["name", "Helmstedt", "vp", 1, "owner", "nato"])]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  EXIT_VP = 3;
  $M.EXIT_VP = EXIT_VP;
  MARGIN = 8;
  $M.MARGIN = MARGIN;
  WESER = (() => {
    const $r = [];
    let r;
    for (let $7 = 4, $7e = 13; $7 < $7e; $7 += 1) {
      r = $7;
      $r.push($fmt1("01%02d", r));
    }
    return $r;
  })();
  $M.WESER = WESER;
  EXITS = $d(["wp", $d(["hexes", WESER, "vp", EXIT_VP])]);
  $M.EXITS = EXITS;
  _GDR = (() => {
    const $r = [];
    let r, c;
    for (let $9 = 0, $9e = ROWS; $9 < $9e; $9 += 1) {
      r = $9;
      for (let $10 = 0, $10e = COLS; $10 < $10e; $10 += 1) {
        c = $10;
        if (!($in($get($get(MAP, r), c), "gG"))) continue;
        $r.push(hid([c, r]));
      }
    }
    return $r;
  })();
  $M._GDR = _GDR;
  SUPPLY = $d(["wp", $dict($d(["from", $add((() => {
    const $r = [];
    let r;
    for (let $12 = 1, $12e = 10; $12 < $12e; $12 += 1) {
      r = $12;
      $r.push($fmt1("26%02d", r));
    }
    return $r;
  })(), _GDR), "range", 14])), "nato", $dict($d(["from", ["W", "N"], "range", 14]))]);
  $M.SUPPLY = SUPPLY;
  bridges = (e) => {
    let build;
    build = () => {
      let out, s, kind, a, b;
      out = [];
      for (const $13 of $b.sorted(e.board.rivers.items(), null, null)) {
        const $14 = $u($13);
        s = $14[0];
        kind = $14[1];
        if (((kind === "river" || kind === "canal") && $in(s, e.board.roads))) {
          {
            const $15 = s;
            const $16 = $u($15);
            a = $16[0];
            b = $16[1];
          }
          $n.append(out, [$fmt("%s/%s", [hid(a), hid(b)]), a, b]);
        }
      }
      return out;
    };
    return e.cached("bridges", build);
  };
  $M.bridges = bridges;
  blown = (e) => {
    return e.cached("blown", (() => (($19) => {
      const $r = new $S();
      let x, y;
      for (const $20 of $19) {
        const $21 = $u($20);
        x = $21[0];
        y = $21[1];
        $r.add($b.tuple($b.sorted([parse(x), parse(y)], null, null)));
      }
      return $r;
    })((($17) => {
      const $r = [];
      let s;
      for (const $18 of $17) {
        s = $18;
        $r.push($n.split(s, "/"));
      }
      return $r;
    })(e.flags.get("blown", [])))));
  };
  $M.blown = blown;
  _demolitions = (e) => {
    let done, seized, soviets, key, a, b, near;
    done = e.flags.setdefault("blown", []);
    seized = e.flags.setdefault("seized", []);
    soviets = (($22) => {
      const $r = [];
      let u;
      for (const $23 of $22) {
        u = $23;
        $r.push(u.hex);
      }
      return $r;
    })(e.alive("wp"));
    for (const $24 of bridges(e)) {
      const $25 = $u($24);
      key = $25[0];
      a = $25[1];
      b = $25[2];
      if (($in(key, done) || $in(key, seized))) {
        continue;
      }
      if (($in(a, soviets) || $in(b, soviets))) {
        $n.append(seized, key);
        e.say($fmt1("The Soviets take the bridge at %s intact.", e.place(($in(a, soviets) ? a : b))));
        continue;
      }
      near = $b.min((($26) => {
        const $r = [];
        let h;
        for (const $27 of $26) {
          h = $27;
          $r.push($min2(distance(h, a), distance(h, b)));
        }
        return $r;
      })(soviets), null, 99);
      if ((near > BLOW_RANGE)) {
        continue;
      }
      if ((e.rng.random() < (2 / 3))) {
        $n.append(done, key);
        e.say($fmt1("The Royal Engineers blow the bridge at %s.", e.place(b)));
        $n.append(e.events, ["popup", b, "Bridge blown", "#ff9040"]);
        $n.append(e.events, ["sound", "blast"]);
      } else {
        e.say($fmt1("The charges on the bridge at %s fail to go off.", e.place(b)));
      }
    }
    e.changed();
    return null;
  };
  $M._demolitions = _demolitions;
  ROAD_CUT = (e, a, b) => {
    return $in(($le(a, b) ? [a, b] : [b, a]), blown(e));
  };
  $M.ROAD_CUT = ROAD_CUT;
  DRAW_MAP = (g, s) => {
    let gone, v, x0c, y0c, x1c, y1c, k, a, b, ax, ay, bx, by, mx, my, d;
    gone = blown(g.e);
    if (!$T(gone)) {
      return null;
    }
    v = g.view;
    {
      const $28 = v.clip();
      const $29 = $u($28);
      x0c = $29[0];
      y0c = $29[1];
      x1c = $29[2];
      y1c = $29[3];
    }
    s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
    k = Math.max(2, Math.floor(v.geo.dx / 6));
    for (const $30 of gone) {
      const $31 = $u($30);
      a = $31[0];
      b = $31[1];
      { const $32 = v.to_screen(a), $33 = v.to_screen(b);
        const $34 = $u($32);
        ax = $34[0];
        ay = $34[1];
        const $35 = $u($33);
        bx = $35[0];
        by = $35[1];
      }
      { const $36 = Math.floor($add(ax, bx) / 2), $37 = Math.floor($add(ay, by) / 2);
        mx = $36;
        my = $37;
      }
      for (const $38 of [0, 1]) {
        d = $38;
        s.line(((mx - k) + d), (my - k), ((mx + k) + d), (my + k), "#e02010");
        s.line(((mx - k) + d), (my + k), ((mx + k) + d), (my - k), "#e02010");
      }
    }
    s.set_clip();
    return null;
  };
  $M.DRAW_MAP = DRAW_MAP;
  ON_TURN = (e, side) => {
    if ((side === "wp")) {
      _demolitions(e);
      if ((e.turn === 1)) {
        e.say("H-hour. The 47th Guards Tank Division comes down the autobahn from Marienborn, and the 207th Motor Rifle Division across the border at Schöningen.");
      }
      if ((e.turn === 3)) {
        e.say("The second echelon is at the border: the 12th Guards Tank Division on the autobahn, and the 10th Guards Tank Division coming round the Harz.");
      }
      if ((e.turn === 6)) {
        e.say("The 7th Guards Tank Division, the army's operational manoeuvre group, is through Helmstedt.");
      }
    } else {
      if ((e.turn === 1)) {
        e.say("The covering force goes out to its positions. The armoured divisions are loading in Westphalia, behind the Weser.");
      }
      if ((e.turn === 2)) {
        e.say("The 1st Armoured Division comes over the Weser at Minden.");
      }
      if ((e.turn === 3)) {
        e.say("The 4th Armoured Division crosses at Hameln.");
      }
      if ((e.turn === 7)) {
        e.say("The 2nd Infantry Division, flown and shipped from England, is up.");
      }
      if ((e.turn === 8)) {
        e.say("The American III Corps is coming, and NORTHAG orders the counterattack.");
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_END_TURN = (e) => {
    let held, out;
    held = (e.control.get(parse(HANOVER)) === "wp");
    out = (e.exited.get("wp", 0) >= BREAKTHROUGH);
    if (($T(held) || $T(out))) {
      e.finish("wp", $fmt("Soviet victory: breakthrough. %s I British Corps is broken, the road to the Ruhr is open, and SACEUR asks for the release of nuclear weapons. %s", [($T(held) ? "Hanover has fallen." : "Soviet tanks are over the Weser."), _score(e)]));
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (!$T(attackers)) {
      return out;
    }
    if ((e.side === "wp")) {
      if ((e.turn === 1)) {
        $n.append(out, [1, "surprise and the air offensive"]);
      } else if ($T(night(e))) {
        $n.append(out, [-1, "prepared positions at night"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  CAN_SUPPORT = (e, u) => {
    if ((u.kind !== "helo")) {
      return true;
    }
    return !$in($get(e.weather(), "id"), ["night", "fog"]);
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  _score = (e) => {
    return $fmt("Soviets %d VP, NATO %d.", [e.vp("wp"), e.vp("nato")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("wp"), e.vp("nato"));
    if ((m >= (MARGIN + 8))) {
      return ["wp", $fmt1("Soviet victory. %s Braunschweig and the plain are lost and the British corps is in pieces before Hanover.", _score(e))];
    }
    if ((m >= MARGIN)) {
      return ["wp", $fmt1("Soviet marginal victory. %s The 3rd Shock Army is deep into Lower Saxony, but the Leine holds, for now.", _score(e))];
    }
    if ((m > (MARGIN - 8))) {
      return ["nato", $fmt1("NATO marginal victory. %s The British have given ground and not broken, and the Americans are coming.", _score(e))];
    }
    return ["nato", $fmt1("NATO victory. %s The 3rd Shock Army has burnt itself out on the plain, and the war stops short of the nuclear threshold.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["armrecce", $d(["name", "Armoured reconnaissance", "symbol", "armcav", "move", "track", "armor", true, "spot", 3]), "helo", $d(["name", "Anti-tank helicopters", "symbol", "helo", "move", "air", "zoc", false, "support", true, "sound", "rotor"]), "mrr", $d(["name", "Motor rifles", "symbol", "mech", "move", "track", "armor", false]), "police", $d(["name", "Border police", "symbol", "motorized", "move", "wheel", "spot", 3])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  UK = "#c8b47a";
  $M.UK = UK;
  UK2 = "#bca86c";
  $M.UK2 = UK2;
  UK3 = "#d4c28a";
  $M.UK3 = UK3;
  BW = "#a4b4a0";
  $M.BW = BW;
  USA = "#8ab0cc";
  $M.USA = USA;
  SU = "#d0806c";
  $M.SU = SU;
  SU2 = "#c47664";
  $M.SU2 = SU2;
  SU3 = "#b86e5e";
  $M.SU3 = SU3;
  u = $f((uid, side, kind, a, d, m, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "X"), "a", a, "d", d, "m", m, "steps", $n.pop(kw, "steps", 2), "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "formation", "colour", "long"], true);
  $M.u = u;
  division = (prefix, number, formation, colour, kinds, arrive, at) => {
    let out, k, kind, tank;
    out = [];
    { let $39n = 1; for (const $39 of kinds) {
      k = $39n++;
      kind = $39;
      tank = (kind === "armor");
      $n.append(out, $K(u, null, [$fmt("%s%d", [prefix, k]), "wp", kind, ($T(tank) ? 6 : 5), 4, 6, null, formation, colour, $fmt("%s regiment, %s", [($T(tank) ? "A tank" : "A motor rifle"), formation])], {name: $fmt("%d/%d", [number, k]), arrive: arrive, size: "III", at: $add($slice(at, $modn((k - 1), $b.len(at))), $slice(at, null, $modn((k - 1), $b.len(at))))}));
    } }
    return out;
  };
  $M.division = division;
  brigades = $f((prefix, number, formation, colour, arrive, at, kinds, kw = new $D()) => {
    let out, k, kind, a, d;
    out = [];
    { let $40n = 1; for (const $40 of kinds) {
      k = $40n++;
      kind = $40;
      {
        const $41 = ((kind === "armor") ? [7, 7] : [6, 7]);
        const $42 = $u($41);
        a = $42[0];
        d = $42[1];
      }
      if ((kind === "infantry")) {
        { const $43 = 4, $44 = 6;
          a = $43;
          d = $44;
        }
      }
      $n.append(out, $K(u, null, [$fmt("%s%d", [prefix, k]), "nato", kind, a, d, kw.get("m", 6), null, formation, colour, $fmt1("A brigade of the %s", formation)], {name: $fmt("%d/%s", [k, $n.upper(prefix)]), steps: 3, arrive: arrive, at: $add($slice(at, (k - 1)), $slice(at, null, (k - 1)))}, (($45) => {
        const $r = new $D();
        let x, y;
        for (const $46 of $45) {
          const $47 = $u($46);
          x = $47[0];
          y = $47[1];
          if (!((x !== "m"))) continue;
          $r.set(x, y);
        }
        return $r;
      })(kw.items())));
    } }
    return out;
  }, ["prefix", "number", "formation", "colour", "arrive", "at", "kinds"], true);
  $M.brigades = brigades;
  { const $48 = "mrr", $49 = "armor";
    MR = $48;
    TK = $49;
  }
  $M.MR = MR;
  $M.TK = TK;
  AUTOBAHN = ["2608", "2607", "2606", "2605"];
  $M.AUTOBAHN = AUTOBAHN;
  SOUTH = ["2412", "2313", "2512", "2214"];
  $M.SOUTH = SOUTH;
  HARZ = ["2117", "2116", "2115", "2216"];
  $M.HARZ = HARZ;
  MINDEN = ["0105", "0104", "0106"];
  $M.MINDEN = MINDEN;
  HAMELN = ["0112", "0111", "0113"];
  $M.HAMELN = HAMELN;
  UNITS = $add($add($add($add($add($add($add($add($add($add([$K(u, null, ["bgs", "nato", "police", 1, 3, 5, "2609", "Bundesgrenzschutz", BW, "Bundesgrenzschutz, Helmstedt"], {size: "II", name: "BGS", steps: 1}), $K(u, null, ["rec1", "nato", "armrecce", 4, 4, 7, "2408", "I British Corps", UK, "An armoured reconnaissance regiment: Scorpions and Scimitars"], {size: "II", name: "RECCE"}), $K(u, null, ["rec2", "nato", "armrecce", 4, 4, 7, "2312", "I British Corps", UK, "An armoured reconnaissance regiment: Scorpions and Scimitars"], {size: "II", name: "RECCE"}), $K(u, null, ["pzaufkl", "nato", "armrecce", 4, 4, 7, "2205", "1st Panzer Division", BW, "Panzeraufklärungsbataillon 1"], {size: "II", name: "PZAUFKL"}), $K(u, null, ["pzb2", "nato", "armor", 7, 6, 6, "1908", "1st Panzer Division", BW, "Panzerbrigade 2 (Braunschweig)"], {name: "PZB2", steps: 3}), $K(u, null, ["pzgb1", "nato", "mech", 6, 7, 6, "1011", "1st Panzer Division", BW, "Panzergrenadierbrigade 1 (Hildesheim)"], {name: "PZGB1", steps: 3}), $K(u, null, ["hsch", "nato", "infantry", 2, 4, 3, HANOVER, "Territorialheer", BW, "A Heimatschutz battalion, Hanover"], {size: "II", name: "HSCHZ"}), $K(u, null, ["aac", "nato", "helo", 4, 2, 8, "1007", "Army Air Corps", UK, "An Army Air Corps regiment: Lynx with TOW"], {size: "III", name: "LYNX", range: 2, steps: 1}), $K(u, null, ["cart", "nato", "sp_art", 7, 2, 4, null, "I British Corps", UK, "I British Corps artillery: M110s and Lance"], {name: "1 BR", range: 4, arrive: 2, at: ["0107", "0108"]})], brigades("1ad", 1, "1st Armoured Division", UK, 2, MINDEN, ["armor", "armor", "mech"])), brigades("4ad", 4, "4th Armoured Division", UK2, 3, HAMELN, ["armor", "mech", "armor"])), brigades("3ad", 3, "3rd Armoured Division", UK3, 5, MINDEN, ["armor", "mech", "armor"])), $K(brigades, null, ["2id", 2, "2nd Infantry Division", UK3, 7, $add(MINDEN, HAMELN), ["infantry", "infantry", "infantry"]], {m: 4})), [$K(u, null, ["2ad3", "nato", "armor", 7, 7, 6, null, "2nd Armored Division", USA, "3rd Brigade, 2nd Armored Division (Forward), from Garlstedt"], {name: "3/2AD", steps: 3, arrive: 8, at: ["0101", "0201", "0102"], posture: "attack"}), $K(u, null, ["2ad1", "nato", "armor", 7, 7, 6, null, "2nd Armored Division", USA, "1st Brigade, 2nd Armored Division, from Fort Hood"], {name: "1/2AD", steps: 3, arrive: 9, at: MINDEN, posture: "attack"}), $K(u, null, ["2ad2", "nato", "mech", 6, 7, 6, null, "2nd Armored Division", USA, "2nd Brigade, 2nd Armored Division, from Fort Hood"], {name: "2/2AD", steps: 3, arrive: 9, at: MINDEN, posture: "attack"}), $K(u, null, ["desant", "wp", "para", 3, 3, 3, "1808", "3rd Shock Army", SU, "An air assault battalion, landed on the Oker bridges"], {size: "II", name: "DESNT"}), $K(u, null, ["art1", "wp", "sp_art", 7, 2, 4, null, "3rd Shock Army", SU, "An army artillery brigade"], {name: "3 SHOCK", range: 3, arrive: 1, at: AUTOBAHN}), $K(u, null, ["art2", "wp", "rocket", 6, 2, 4, null, "3rd Shock Army", SU, "An army rocket launcher regiment"], {size: "III", name: "3 SHOCK", range: 3, arrive: 1, at: SOUTH}), $K(u, null, ["hind", "wp", "helo", 5, 2, 8, null, "3rd Shock Army", SU, "An attack helicopter regiment: Mi-24 Hinds"], {size: "III", name: "HIND", range: 2, steps: 1, arrive: 1, at: AUTOBAHN})]), division("47g", 47, "47th Guards Tank Division", SU, [TK, TK, TK, MR], 1, AUTOBAHN)), division("207", 207, "207th Motor Rifle Division", SU, [MR, MR, MR, TK], 1, SOUTH)), division("12g", 12, "12th Guards Tank Division", SU2, [TK, TK, TK, MR], 3, AUTOBAHN)), division("10g", 10, "10th Guards Tank Division", SU2, [TK, TK, TK, MR], 3, HARZ)), division("7g", 7, "7th Guards Tank Division", SU3, [TK, TK, TK, MR], 6, AUTOBAHN));
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#16160f", "panel", "#262619", "light", "#74725a", "dark", "#080806", "accent", "#e0c060", "button", "#44432e", "button_hi", "#8c8a68", "button_lo", "#16160f", "red", "#c02a22"]);
  $M.CHROME = CHROME;
  HELP = ["THE ATTACK. The Soviets move first. The 47th Guards Tank Division comes down the autobahn at Helmstedt and the 207th Motor Rifle Division over the border south of the Elm on the first day, with an air assault battalion already down on the Oker west of Braunschweig. The 12th and 10th Guards Tank Divisions follow on the second day, the 10th round the Harz, and the 7th Guards Tank Division on the fourth. NATO has a covering force of British and German reconnaissance, Panzerbrigade 2 in Braunschweig and Panzergrenadierbrigade 1 in Hildesheim. The British 1st Armoured Division comes over the Weser on turn 2, the 4th on turn 3, the 3rd on turn 5 and the 2nd Infantry on turn 7, and the American 2nd Armored Division, which attacks, on turns 8 and 9.", $fmt1("THE BRIDGES. The Leine, the Oker and the Mittelland Canal can be crossed easily only on the roads' bridges, and the canal nowhere else. At the start of every Soviet turn each bridge with a Soviet unit within %d hexes of it is blown two times in three, and marked with a red cross: after that the river costs what it would anywhere, and the canal is closed there, to supply as well. A bridge with a Soviet unit on either end is taken intact and can't be blown. Attacks across a river or the canal are at half strength.", BLOW_RANGE), "DAY AND NIGHT. Each day is two turns. On the first day the Soviets have surprise and the air, and every Soviet attack gains a column. At night units see only the next hex, helicopters don't fly, and Soviet attacks lose a column. On clear days after the first, the RAF gives every NATO attack a column. Armour attacking into the open gains a column unless the defenders have armour of their own.", $fmt("WINNING. If the Soviets hold Hanover at the end of a turn, or get %d steps off the west edge between the Deister and the canal, they win at once: the British corps is broken and NATO must decide whether to go nuclear. Otherwise each side scores the enemy steps it destroys and the towns it holds at the end (Hanover 8, Braunschweig 6, Hildesheim, Salzgitter and Hameln 3, Goslar and Helmstedt 1, the rest 2), and the Soviets %d a step off the west edge. The Soviets must finish %d VP ahead to win.", [BREAKTHROUGH, EXIT_VP, MARGIN])];
  $M.HELP = HELP;
  ICON = "northag";
  $M.ICON = ICON;
  s_armcav = grognard.symbol("armcav")((p, x, y, w, h, c) => {
    $get(counters.SYMBOLS, "cavalry")(p, x, y, w, h, c);
    return null;
  });
  $M.s_armcav = s_armcav;
  s_helo = grognard.symbol("helo")((p, x, y, w, h, c) => {
    let cx, cy, l, r, t, b;
    { const $50 = (x + ((w - 1) / 2)), $51 = (y + ((h - 1) / 2));
      cx = $50;
      cy = $51;
    }
    { const $52 = (x + Math.floor(w / 5)), $53 = (($add(x, w) - 1) - Math.floor(w / 5));
      l = $52;
      r = $53;
    }
    { const $54 = (y + Math.floor(h / 4)), $55 = (($add(y, h) - 1) - Math.floor(h / 4));
      t = $54;
      b = $55;
    }
    p.line(l, t, r, b, c);
    p.line(l, b, r, t, c);
    p.line(l, t, l, b, c);
    p.line(r, t, r, b, c);
    p.set(cx, cy, c);
    return null;
  });
  $M.s_helo = s_helo;
  $set(counters.PICTURES, "helo", ["###########", ".....#.....", "..######...", "#########..", "#.#######..", "...#####...", "...#...#...", "..#######.."]);
  $set(counters.PICTURES, "armcav", $get(counters.PICTURES, "armor"));
  $set(sound.EFFECTS, "rotor", (() => sound.mixdown(sound.seq(...(() => {
    const $r = [];
    let k;
    for (let $57 = 0, $57e = 6; $57 < $57e; $57 += 1) {
      k = $57;
      $r.push($add(sound.noise(0.05, 0.35, 10, k, 0.15), $mul([0.0], 1500)));
    }
    return $r;
  })()), sound.tone(90, 0.6, "saw", 0.06))));
  $set(sound.EFFECTS, "blast", (() => sound.mixdown(sound.noise(0.9, 0.7, 3, 7, 0.5), $K(sound.tone, sound, [55, 0.9, "saw", 0.12], {slide: -25}))));
  _poly = (p, n, pts, c) => {
    let y0, y1, y, yc, xs, ax, ay, bx, by, a, b, x0, x1;
    pts = (($59) => {
      const $r = [];
      let x, y;
      for (const $60 of $59) {
        const $61 = $u($60);
        x = $61[0];
        y = $61[1];
        $r.push([$mul(x, n), $mul(y, n)]);
      }
      return $r;
    })(pts);
    y0 = $b.int($b.min((($62) => {
      const $r = [];
      let _, y;
      for (const $63 of $62) {
        const $64 = $u($63);
        _ = $64[0];
        y = $64[1];
        $r.push(y);
      }
      return $r;
    })(pts)));
    y1 = ($b.int($b.max((($65) => {
      const $r = [];
      let _, y;
      for (const $66 of $65) {
        const $67 = $u($66);
        _ = $67[0];
        y = $67[1];
        $r.push(y);
      }
      return $r;
    })(pts))) + 1);
    for (let $68 = y0, $68e = y1; $68 < $68e; $68 += 1) {
      y = $68;
      yc = (y + 0.5);
      xs = [];
      for (const $69 of $b.zip(pts, $add($slice(pts, 1), $slice(pts, null, 1)))) {
        const $70 = $u($69);
        const $71 = $u($70[0]);
        ax = $71[0];
        ay = $71[1];
        const $72 = $u($70[1]);
        bx = $72[0];
        by = $72[1];
        if (!$eq((ay <= yc), (by <= yc))) {
          $n.append(xs, (ax + ($mul((yc - ay), $sub(bx, ax)) / $sub(by, ay))));
        }
      }
      $n.sort(xs, null, null);
      for (const $73 of $b.zip($slice(xs, null, null, 2), $slice(xs, 1, null, 2))) {
        const $74 = $u($73);
        a = $74[0];
        b = $74[1];
        { const $75 = Math.trunc((a + 0.5)), $76 = Math.trunc((b + 0.5));
          x0 = $75;
          x1 = $76;
        }
        if ((x1 > x0)) {
          p.rect(x0, y, (x1 - x0), 1, c);
        }
      }
    }
    return null;
  };
  $M._poly = _poly;
  draw_icon = grognard.icon("northag")((p, n) => {
    let deck, x;
    p.fill("#b4bcc0");
    p.rect(0, $mul(n, 0.48), n, $mul(n, 0.52), "#a4a878");
    p.rect(0, $mul(n, 0.66), n, $mul(n, 0.2), "#4a74a8");
    p.rect(0, $mul(n, 0.7), n, $mul(n, 0.03), "#6a94c4");
    deck = "#5a5650";
    p.rect(0, $mul(n, 0.56), $mul(n, 0.36), $mul(n, 0.07), deck);
    p.rect($mul(n, 0.64), $mul(n, 0.56), $mul(n, 0.36), $mul(n, 0.07), deck);
    for (const $77 of [0.12, 0.28, 0.72, 0.88]) {
      x = $77;
      p.rect($mul(n, (x - 0.03)), $mul(n, 0.6), $mul(n, 0.06), $mul(n, 0.24), "#48443e");
    }
    _poly(p, n, [[0.36, 0.56], [0.44, 0.6], [0.4, 0.78], [0.33, 0.63]], deck);
    _poly(p, n, [[0.64, 0.56], [0.57, 0.62], [0.61, 0.8], [0.67, 0.62]], deck);
    p.disc($mul(n, 0.5), $mul(n, 0.46), $mul(n, 0.2), "#e86a20");
    p.disc($mul(n, 0.47), $mul(n, 0.44), $mul(n, 0.13), "#f4a838");
    p.disc($mul(n, 0.52), $mul(n, 0.47), $mul(n, 0.06), "#fff0a0");
    p.disc($mul(n, 0.36), $mul(n, 0.3), $mul(n, 0.08), "#6a625a");
    p.disc($mul(n, 0.62), $mul(n, 0.26), $mul(n, 0.1), "#7a726a");
    p.disc($mul(n, 0.5), $mul(n, 0.2), $mul(n, 0.09), "#8a827a");
    return null;
  });
  $M.draw_icon = draw_icon;
}
