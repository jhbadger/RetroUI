// Written by tools/port_grognard.py from the Python game maida: change that instead.
import { $D, $K, $T, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $in, $modn, $mul, $n, $or, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, CRT, ROSS, HEAT, BREAK, _steps, _score, ON_TURN, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, SOUTH, _lamato, RIVERS, ROADS, LABELS, FORD, LANDING, OBJECTIVES, STEP_VP, SUPPLY, VICTORY, UNIT_TYPES, FOOT, KEMPT, ACLAND, COLE, OSWALD, ROSS_C, BR_GUNS, COMPERE, PEYRI, DIGONET, FR_HORSE, FR_GUNS, bn, guns, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "maida";
  $M.ID = ID;
  TITLE = "Maida";
  $M.TITLE = TITLE;
  SUBTITLE = "Calabria, 4 July 1806";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Southern Italy, the summer of 1806. Napoleon's brother Joseph has been made King of Naples; the Bourbon king has fled to Sicily, where a British army guards him. Calabria is in revolt against the French, and General Stuart has brought some five thousand British and foreign troops across to help it along.", "They landed on 1 July in the bay of Sant'Eufemia. General Reynier, with about six thousand French, Poles and Swiss, came down from the hills to the hill town of Maida, and this morning he has crossed the Lamato to meet them on the plain, sure that the British will not stand against his veterans.", "Stuart has no cavalry and few guns. His infantry will fight in a line two deep; the French will come on in column, as they have across Europe. The 20th Foot is still coming ashore on the beach behind the British left."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "fr", "name", "French", "adj", "French", "colour", "#4a68a8", "ink", "#f4f0e4", "posture", "attack", "about", "Reynier's division: sweep the British off the plain and back into the sea, and keep the way home over the Lamato."]), $d(["id", "br", "name", "British", "adj", "British", "colour", "#b8443a", "ink", "#f8f0e0", "posture", "attack", "about", "Stuart's little army: break the French columns with the volley and the bayonet, and seize the ford of the Lamato behind them."])];
  $M.SIDES = SIDES;
  ORDER = ["fr", "br"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = ((8 * 60) + ((t - 1) * 20));
    return ["4 Jul 1806", $fmt("%d:%02d %s", [($modn((Math.floor(m / 60) - 1), 12) + 1), $modn(m, 60), ((m < (12 * 60)) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 1;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A1", "A1", "A1", "EX", "EX", "DR"], ["A1", "A1", "A1", "EX", "EX", "DR", "D1R"], ["A1", "A1", "EX", "EX", "DR", "D1R", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D2R"], ["EX", "EX", "DR", "D1R", "D1R", "D2R", "D2R"], ["EX", "DR", "D1R", "D1R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  ROSS = 4;
  $M.ROSS = ROSS;
  HEAT = 7;
  $M.HEAT = HEAT;
  BREAK = 0.5;
  $M.BREAK = BREAK;
  _steps = (e, side) => {
    return $b.sum((($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!$eq(u.side, side)) continue;
        $r.push(u.max_steps);
      }
      return $r;
    })(e.units.values()));
  };
  $M._steps = _steps;
  _score = (e) => {
    return $fmt("British %d VP, French %d.", [e.vp("br"), e.vp("fr")]);
  };
  $M._score = _score;
  ON_TURN = (e, side) => {
    if ((side === "fr")) {
      if ((e.turn === 1)) {
        e.say("Reynier, beaten by the British in Egypt five years ago, means to settle the account. The drums beat the pas de charge.");
      }
      if (((e.turn > 1) && $ge($get(e.lost, "fr"), $mul(_steps(e, "fr"), BREAK)))) {
        e.finish("br", $fmt1("British victory. %s The French break and run for the Lamato and the road to Catanzaro; the Calabrian peasants are waiting for the stragglers.", _score(e)));
      }
    } else {
      if ((e.turn === 1)) {
        e.say("In Oswald's brigade, de Watteville's Swiss in British red look across the plain at the Swiss battalion in French service, also in red.");
      }
      if ((e.turn === ROSS)) {
        e.say("Colonel Ross brings the 20th Foot up from the boats at the double, toward the British left.");
      }
      if ((e.turn === HEAT)) {
        e.say("It is ten o'clock and blazing hot. Men in wool coats are falling down without a wound.");
      }
      if (((e.turn > 1) && $ge($get(e.lost, "br"), $mul(_steps(e, "br"), BREAK)))) {
        e.finish("fr", $fmt1("French victory. %s Stuart falls back on the beach at Sant'Eufemia, and the Navy takes what is left of his army off to Sicily.", _score(e)));
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, t, defenders, foot;
    out = [];
    t = $or(e.board.terrain(target), () => $d([]));
    defenders = e.at(target);
    foot = (($3) => {
      const $r = [];
      let u;
      for (const $4 of $3) {
        u = $4;
        if (!$in(u.kind, FOOT)) continue;
        $r.push(u);
      }
      return $r;
    })(attackers);
    if (($T(t.get("open")) && $T(attackers) && ($b.len(foot) === $b.len(attackers)) && (($5) => {
      let u;
      for (const $6 of $5) {
        u = $6;
        if ($in(u.kind, FOOT)) return true;
      }
      return false;
    })(defenders))) {
      if ((e.side === "fr")) {
        $n.append(out, [-1, "column against line"]);
      } else {
        $n.append(out, [1, "volley and bayonet"]);
      }
    }
    if (($T(t.get("open")) && (($7) => {
      let u;
      for (const $8 of $7) {
        u = $8;
        if ((u.kind === "chasseur")) return true;
      }
      return false;
    })(attackers))) {
      $n.append(out, [1, "charge"]);
    }
    if ((e.turn >= HEAT)) {
      $n.append(out, [-1, "heat"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["b", "beach", "r", "scrub", "o", "olives"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "The plain", "colour", "#c0b878", "ink", "#a09a58", "edge", "#80784a"]), "fields", $d(["name", "Wheat stubble", "colour", "#d4c07a", "ink", "#b49e56", "edge", "#9a8444"]), "scrub", $d(["name", "Myrtle scrub", "colour", "#9aa868", "ink", "#5e6e3a", "pattern", "rough", "edge", "#4e5a30", "z", 4, "shift", 0, "open", false, "los", true, "move", $d(["foot", 2, "track", 2, "wheel", 3])]), "olives", $d(["name", "Olive grove", "colour", "#7a9450", "ink", "#4a6430", "pattern", "trees", "edge", "#3a4e24", "z", 5, "shift", -1, "open", false, "los", false, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "hills", $d(["name", "Heights of Maida", "colour", "#b8a670", "ink", "#8a7448", "edge", "#6e5a32"]), "marsh", $d(["name", "Lamato marshes", "colour", "#8aa478", "ink", "#4a7a9a"]), "beach", $d(["name", "Beach", "colour", "#e4d8a8", "ink", "#c8b884", "pattern", "grass", "edge", "#a89868", "z", 1]), "water", $d(["name", "Gulf of Sant'Eufemia", "colour", "#3a6ca8", "ink", "#6a9cd0"]), "town", $d(["name", "Maida", "colour", "#c4b494", "ink", "#9a4a32"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["~~b..r..:..rr.hhhh", "~~b...r....r..ohhh", "~~b..:...r......hh", "~bb.....r....r..oh", "~b..r.......:...hh", "~b....r.......r.hh", "~b..:.....r.....oh", "~b.r.....r...:..hh", "~bb...r......r.hhh", "~~bmm....r.....ohh", "~~mm..:.o.r..:.hhh", "~~b.:..oo...:.hhhh", "~~b..o..:..o.hhtth", "~~b.:.....:.hhhhhh"];
  $M.MAP = MAP;
  SOUTH = [10, 10, 10, 10, 10, 10, 10, 9, 9, 10, 10, 10, 11, 11, 10, 10, 10, 10];
  $M.SOUTH = SOUTH;
  _lamato = () => {
    let out, c, r, n, nc, nr;
    out = [];
    for (let $9 = 0, $9e = $b.len($get(MAP, 0)); $9 < $9e; $9 += 1) {
      c = $9;
      for (let $10 = 0, $10e = $b.len(MAP); $10 < $10e; $10 += 1) {
        r = $10;
        if (((r >= $get(SOUTH, c)) || ($get($get(MAP, r), c) === "~"))) {
          continue;
        }
        for (const $11 of hexgrid.neighbours([c, r])) {
          n = $11;
          {
            const $12 = n;
            const $13 = $u($12);
            nc = $13[0];
            nr = $13[1];
          }
          if ((((0 <= nc) && (nc < $b.len($get(MAP, 0)))) && ((0 <= nr) && (nr < $b.len(MAP))) && $ge(nr, $get(SOUTH, nc)) && ($get($get(MAP, nr), nc) !== "~"))) {
            $n.append(out, $fmt("%s/%s", [hexgrid.hid([c, r]), hexgrid.hid(n)]));
          }
        }
      }
    }
    return out;
  };
  $M._lamato = _lamato;
  RIVERS = [["river", _lamato()]];
  $M.RIVERS = RIVERS;
  ROADS = [["trail", ["0302", "0903", "1306", "1312", "1613"]], ["trail", ["0302", "0312"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0302", "Sant'Eufemia", "0105", "Gulf of Sant'Eufemia", "1613", "Maida", "1311", "Ford of the Lamato", "0711", "Lamato", "0909", "The plain", "1604", "Heights", "0410", "Marshes", "0903", "Road to Maida"]);
  $M.LABELS = LABELS;
  FORD = hexgrid.parse("1311");
  $M.FORD = FORD;
  LANDING = hexgrid.parse("0302");
  $M.LANDING = LANDING;
  OBJECTIVES = $d(["1311", $dict($d(["name", "Ford", "vp", 5, "owner", "fr"]), $d(["for", "br"])), "0302", $dict($d(["name", "Sant'Eufemia", "vp", 5, "owner", "br"]), $d(["for", "fr"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  SUPPLY = $d(["fr", $dict($d(["from", ["S", "E"], "range", 20])), "br", $dict($d(["from", ["0302", "0307", "0309"], "range", 20]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let br, fr, m;
    { const $14 = e.vp("br"), $15 = e.vp("fr");
      br = $14;
      fr = $15;
    }
    m = $sub(br, fr);
    if ((m >= 6)) {
      return ["br", $fmt1("British victory. %s Reynier pulls back across the Lamato toward Catanzaro, and all Calabria rises behind him.", _score(e))];
    }
    if ((m >= 3)) {
      return ["br", $fmt1("British marginal victory. %s The French go back over the river; the British hold the plain.", _score(e))];
    }
    if ((m > -4)) {
      return ["fr", $fmt1("French marginal victory. %s Stuart holds the beach, but Reynier still holds Calabria.", _score(e))];
    }
    return ["fr", $fmt1("French victory. %s The British are pushed back to their boats, and the revolt in Calabria dies.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["light", $d(["name", "Light infantry", "symbol", "infantry", "move", "foot", "spot", 3]), "chasseur", $d(["name", "Chasseurs à cheval", "symbol", "horse", "move", "track", "spot", 3, "sound", "hooves"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  FOOT = ["infantry", "light"];
  $M.FOOT = FOOT;
  KEMPT = "#c45a48";
  $M.KEMPT = KEMPT;
  ACLAND = "#b8443a";
  $M.ACLAND = ACLAND;
  COLE = "#a83a32";
  $M.COLE = COLE;
  OSWALD = "#bc4e3e";
  $M.OSWALD = OSWALD;
  ROSS_C = "#c86450";
  $M.ROSS_C = ROSS_C;
  BR_GUNS = "#9a3a30";
  $M.BR_GUNS = BR_GUNS;
  COMPERE = "#4a68a8";
  $M.COMPERE = COMPERE;
  PEYRI = "#5a76ae";
  $M.PEYRI = PEYRI;
  DIGONET = "#3e5c9c";
  $M.DIGONET = DIGONET;
  FR_HORSE = "#5a80b8";
  $M.FR_HORSE = FR_HORSE;
  FR_GUNS = "#38508a";
  $M.FR_GUNS = FR_GUNS;
  bn = $f((uid, side, a, d, hx, formation, colour, long, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "infantry"), "size", $n.pop(kw, "size", "II"), "a", a, "d", d, "m", $n.pop(kw, "m", 4), "steps", steps, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "formation", "colour", "long", "steps"], true);
  $M.bn = bn;
  guns = $f((uid, side, a, rng, hx, formation, colour, long, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", "artillery", "size", "I", "a", a, "d", 2, "m", $n.pop(kw, "m", 3), "range", rng, "steps", 1, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "rng", "hx", "formation", "colour", "long"], true);
  $M.guns = guns;
  UNITS = [$K(bn, null, ["1lg1", "fr", 4, 3, "1307", "Compère's Brigade", COMPERE, "1st Battalion, 1er Léger"], {type: "light", name: "1LEG/1"}), $K(bn, null, ["1lg2", "fr", 4, 3, "1308", "Compère's Brigade", COMPERE, "2nd Battalion, 1er Léger"], {type: "light", name: "1LEG/2"}), $K(bn, null, ["42l1", "fr", 4, 3, "1306", "Compère's Brigade", COMPERE, "1st Battalion, 42e de Ligne"], {name: "42/1"}), $K(bn, null, ["42l2", "fr", 4, 3, "1406", "Compère's Brigade", COMPERE, "2nd Battalion, 42e de Ligne"], {name: "42/2"}), $K(bn, null, ["poles", "fr", 3, 3, "1305", "Peyri's Brigade", PEYRI, "1st Battalion, Polish Legion"], {name: "POLES"}), $K(bn, null, ["suisse", "fr", 3, 3, "1405", "Peyri's Brigade", PEYRI, "Swiss battalion (in red coats)"], {name: "SUISSE"}), $K(bn, null, ["23lg1", "fr", 4, 3, "1304", "Digonet's Brigade", DIGONET, "1st Battalion, 23e Léger"], {type: "light", name: "23LEG/1"}), $K(bn, null, ["23lg2", "fr", 4, 3, "1303", "Digonet's Brigade", DIGONET, "2nd Battalion, 23e Léger"], {type: "light", name: "23LEG/2"}), $K(bn, null, ["9chas", "fr", 4, 2, "1402", "Cavalry", FR_HORSE, "9e Chasseurs à cheval"], {type: "chasseur", m: 6, size: "III", name: "9CHAS"}), $K(guns, null, ["frart", "fr", 3, 4, "1407", "Artillery", FR_GUNS, "Reynier's foot artillery"], {name: "FR ART"}), $K(bn, null, ["light", "br", 5, 4, "0508", "Kempt's Light Brigade", KEMPT, "Light Battalion (Lt-Col Kempt): the light companies, with Corsican Rangers"], {type: "light", steps: 3, name: "KEMPT"}), $K(bn, null, ["78th", "br", 4, 3, "0506", "Acland's Brigade", ACLAND, "2nd Battalion, 78th Highlanders"], {name: "78TH"}), $K(bn, null, ["81st", "br", 4, 3, "0505", "Acland's Brigade", ACLAND, "1st Battalion, 81st Foot"], {name: "81ST"}), $K(bn, null, ["gren", "br", 5, 4, "0504", "Cole's Brigade", COLE, "Grenadier Battalion: the grenadier companies"], {steps: 3, name: "GRENS"}), $K(bn, null, ["27th", "br", 4, 3, "0503", "Cole's Brigade", COLE, "1st Battalion, 27th (Inniskilling) Foot"], {name: "27TH"}), $K(bn, null, ["58th", "br", 3, 3, "0406", "Oswald's Brigade", OSWALD, "1st Battalion, 58th Foot"], {name: "58TH"}), $K(bn, null, ["watt", "br", 3, 3, "0405", "Oswald's Brigade", OSWALD, "de Watteville's Swiss Regiment"], {name: "WATTVL"}), $K(guns, null, ["brart", "br", 3, 4, "0407", "Royal Artillery", BR_GUNS, "Royal Artillery: four-pounders and two howitzers"], {name: "RA"}), $K(bn, null, ["20th", "br", 4, 3, null, "Reinforcement", ROSS_C, "20th Foot (Lt-Col Ross), just landed"], {arrive: ROSS, at: ["0301", "0302", "0303"], name: "20TH"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1e1a14", "panel", "#2e2820", "light", "#86765a", "dark", "#080604", "accent", "#e8c878", "button", "#544630", "button_hi", "#a8946a", "button_lo", "#1e1a14", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE FIELD. The French move first. Reynier's eight battalions, the 9th Chasseurs and his guns are on the plain north of the Lamato; Stuart's seven battalions and guns face them, with the beach and the boats at Sant'Eufemia behind. The 20th Foot comes ashore there on turn 4.", "LINE AGAINST COLUMN. On open ground (the plain, stubble, the beach), when only infantry attack infantry, the French lose a column to the British volley, and the British gain one: the volley, then the bayonet. The 9th Chasseurs charging into the open gain a column. From ten o'clock the heat costs every attack a column.", "THE GROUND. Battalions move 4, the Chasseurs 6. Scrub and olive groves cost 2; the groves and the heights give the defender a column. The Lamato costs 2 to cross and halves an attack across it, except at the ford.", "WINNING. An army that has lost half its steps leaves the field at the start of its turn, and the other side wins. Otherwise each side scores the enemy's steps it destroys, the British the ford (5) and the French the beach at Sant'Eufemia (5) if they hold it at the end. The British must finish 3 VP ahead to win (6 for a clear victory); the French win clearly 4 ahead."];
  $M.HELP = HELP;
  ICON = "maida";
  $M.ICON = ICON;
  draw_icon = grognard.icon("maida")((p, n) => {
    let i, x;
    p.fill("#9ac4e0");
    p.rect(0, $mul(n, 0.45), n, $mul(n, 0.55), "#d4c07a");
    p.rect(0, $mul(n, 0.45), $mul(n, 0.18), $mul(n, 0.55), "#3a6ca8");
    p.disc($mul(n, 0.85), $mul(n, 0.5), $mul(n, 0.28), "#b8a670");
    p.rect($mul(n, 0.74), $mul(n, 0.28), $mul(n, 0.16), $mul(n, 0.08), "#e8dcc0");
    p.rect($mul(n, 0.78), $mul(n, 0.22), $mul(n, 0.04), $mul(n, 0.06), "#9a4a32");
    for (let $16 = 0, $16e = 5; $16 < $16e; $16 += 1) {
      i = $16;
      x = $mul(n, (0.26 + (i * 0.1)));
      p.rect(x, $mul(n, 0.62), $mul(n, 0.06), $mul(n, 0.14), "#b8443a");
      p.rect(x, $mul(n, 0.58), $mul(n, 0.06), $mul(n, 0.04), "#1a1a1a");
      p.rect(x, $mul(n, 0.74), $mul(n, 0.06), $mul(n, 0.04), "#f0f0e8");
    }
    for (let $17 = 0, $17e = 3; $17 < $17e; $17 += 1) {
      i = $17;
      x = $mul(n, (0.3 + (i * 0.14)));
      p.rect(x, $mul(n, 0.84), $mul(n, 0.1), $mul(n, 0.1), "#4a68a8");
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
