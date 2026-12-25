// Written by tools/port_grognard.py from the Python game pickett: change that instead.
import { $D, $K, $T, $b, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $iadd, $in, $modn, $mul, $n, $set, $slice, $sub, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, CRT, FOG, DEFENSIVE_FIRE, RELEASE, ON_TURN, COMBAT_SHIFTS, TERRAIN, MAP, EMMITSBURG, ROADS, _fences, RIVERS, LABELS, OBJECTIVES, STEP_VP, VICTORY, PICKETT, PETTIGREW, TRIMBLE, ANDERSON, CS_GUNS, US_II, US_I, US_GUNS, brigade, guns, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "pickett";
  $M.ID = ID;
  TITLE = "Pickett's Charge";
  $M.TITLE = TITLE;
  SUBTITLE = "Gettysburg, 3 July 1863";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["Gettysburg, Pennsylvania, the third day. Lee's attacks on both ends of the Union line have failed. He believes the centre, on Cemetery Ridge, must be weak, and that one great blow will break the Army of the Potomac.", "Longstreet has the task, and doesn't believe in it. Three divisions will go in: Pickett's fresh Virginians on the right, and Pettigrew's and Trimble's men, battered on the first day, on the left. Their aiming point is a small copse of trees behind a low stone wall, near where the wall turns a right angle.", "Before the infantry go, the Confederate guns along Seminary Ridge will try to silence the Union batteries. Then the lines must cross almost a mile of open fields, climb the fences along the Emmitsburg Road, and go up the slope into the guns and the wall."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "cs", "name", "Confederates", "adj", "Confederate", "colour", "#b8b6aa", "ink", "#1a1a1a", "posture", "attack", "about", "Break the Union centre: take the Angle and the copse of trees, and hold them."]), $d(["id", "us", "name", "Union", "adj", "Union", "singular", true, "colour", "#6f8fc8", "ink", "#f4f4f4", "posture", "defend", "about", "Hold Cemetery Ridge. Let them come across the open ground into your guns."])];
  $M.SIDES = SIDES;
  ORDER = ["cs", "us"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = ((14 * 60) + ((t - 1) * 15));
    return ["3 Jul 1863", $fmt("%d:%02d PM", [($modn((Math.floor(m / 60) - 1), 12) + 1), $modn(m, 60)])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A2", "A1", "A1", "A1", "EX", "EX"], ["A2", "A1", "A1", "A1", "EX", "EX", "DR"], ["A1", "A1", "EX", "EX", "EX", "DR", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D1R"], ["EX", "DR", "DR", "D1R", "D1R", "D2R", "D2R"], ["DR", "D1R", "D1R", "D2R", "D2R", "D2R", "DE"]]]);
  $M.CRT = CRT;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  RELEASE = 3;
  $M.RELEASE = RELEASE;
  ON_TURN = (e, side) => {
    let u;
    if (((side === "cs") && (e.turn >= RELEASE))) {
      for (const $1 of e.alive("cs")) {
        u = $1;
        if (($T(u.supports) && $modn((e.turn + $b.len(u.id)), 2))) {
          u.fired = true;
        }
      }
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, d;
    out = [];
    if (((($2) => {
      let u;
      for (const $3 of $2) {
        u = $3;
        if (!(!$eq(u.side, e.side))) continue;
        if ($T(u.supports)) return true;
      }
      return false;
    })(e.at(target)) && (($4) => {
      let u;
      for (const $5 of $4) {
        u = $5;
        if ((hexgrid.distance(u.hex, target) === 1)) return true;
      }
      return false;
    })(attackers))) {
      $n.append(out, [-1, "canister"]);
    }
    if ((!$T(attackers) && $T(support))) {
      d = $b.min((($6) => {
        const $r = [];
        let u;
        for (const $7 of $6) {
          u = $7;
          $r.push(hexgrid.distance(u.hex, target));
        }
        return $r;
      })(support));
      if ((d > 6)) {
        $n.append(out, [-3, "long range"]);
      } else if ((d > 3)) {
        $n.append(out, [-1, "medium range"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  TERRAIN = $d(["clear", $d(["name", "Fields", "colour", "#a9b86a", "ink", "#8a9a50", "edge", "#7a8a40"]), "fields", $d(["name", "Wheat", "colour", "#d2bf72", "ink", "#b49e52", "edge", "#9a8440"]), "woods", $d(["colour", "#4f7a3a", "ink", "#2f5222", "edge", "#22401a"]), "hills", $d(["name", "Ridge", "colour", "#b0b47a", "ink", "#7a7c4a", "edge", "#6e7040", "shift", -1, "move", $d(["foot", 1, "track", 2, "wheel", 2])]), "town", $d(["name", "Farm", "colour", "#b8a888", "ink", "#8a3a2a", "shift", -1])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["fh...........hhhhh", "hh.........:.f.hhh", "hh...t.......hh...", "ff...:.:..:..hhh..", "hf...::......hh...", "hf...........h.ht.", "ff.:.:.......fh...", "ff...::t..::.h....", "ffff.........hh...", "fhff:....:...hhh..", "hfff....:..f.hhh..", "hff..........h....", "fff:......:..hh...", "fh...........hh..."];
  $M.MAP = MAP;
  EMMITSBURG = ["0514", "1101"];
  $M.EMMITSBURG = EMMITSBURG;
  ROADS = [["road", EMMITSBURG], ["road", ["1714", "1701"]], ["trail", ["0808", "1308"]], ["trail", ["0603", "1403"]]];
  $M.ROADS = ROADS;
  _fences = () => {
    let road, out, h, d, n;
    road = [hexgrid.parse($get(EMMITSBURG, 0))];
    road = $iadd(road, $slice(hexgrid.line($get(road, 0), hexgrid.parse($get(EMMITSBURG, 1))), 1));
    out = [];
    for (const $8 of road) {
      h = $8;
      for (const $9 of [1, 2]) {
        d = $9;
        n = hexgrid.neighbour(h, d);
        if ((!$in(n, road) && (($10) => (0 <= $10) && ($10 < 18))($get(n, 0)) && (($11) => (0 <= $11) && ($11 < 14))($get(n, 1)))) {
          $n.append(out, [h, n]);
        }
      }
    }
    return out;
  };
  $M._fences = _fences;
  RIVERS = [["wall", ["1402:NW,SW", "1403:NW,SW", "1404:NW,SW", "1405:NW,SW", "1306:NE,N,NW,SW", "1307:NW,SW", "1308:NW,SW", "1309:NW,SW", "1310:NW,SW"]], ["fence", _fences()]];
  $M.RIVERS = RIVERS;
  LABELS = $d(["0603", "Bliss farm", "0808", "Codori farm", "1306", "The Angle", "1407", "Copse", "1402", "Ziegler's Grove", "1706", "Leister house", "0102", "Seminary Ridge", "0310", "Spangler's Woods", "1513", "Cemetery Ridge", "1601", "Cemetery Hill"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["1407", $dict($d(["name", "Copse", "vp", 8, "owner", "us"]), $d(["for", "cs"])), "1306", $dict($d(["name", "Angle", "vp", 6, "owner", "us"]), $d(["for", "cs"])), "1402", $dict($d(["name", "Ziegler", "vp", 2, "owner", "us"]), $d(["for", "cs"])), "1310", $dict($d(["name", "Harrow", "vp", 2, "owner", "us"]), $d(["for", "cs"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  VICTORY = (e) => {
    let cs, us, m, score;
    { const $12 = e.vp("cs"), $13 = e.vp("us");
      cs = $12;
      us = $13;
    }
    m = $sub(cs, us);
    score = $fmt("Confederates %d VP, Union %d.", [cs, us]);
    if ((m >= 12)) {
      return ["cs", $fmt1("Confederate victory. %s The Union centre is broken.", score)];
    }
    if ((m >= 5)) {
      return ["cs", $fmt1("Confederate marginal victory. %s", score)];
    }
    if ((m > -5)) {
      return ["us", $fmt1("Union marginal victory. %s The ridge holds, at a price.", score)];
    }
    return ["us", $fmt1("Union victory. %s The high water mark: the charge breaks against the wall, and Lee says \"It is all my fault.\"", score)];
  };
  $M.VICTORY = VICTORY;
  PICKETT = "#c4bfa6";
  $M.PICKETT = PICKETT;
  PETTIGREW = "#aeb0aa";
  $M.PETTIGREW = PETTIGREW;
  TRIMBLE = "#a2a8a8";
  $M.TRIMBLE = TRIMBLE;
  ANDERSON = "#b4ae9a";
  $M.ANDERSON = ANDERSON;
  CS_GUNS = "#c8c4b4";
  $M.CS_GUNS = CS_GUNS;
  US_II = "#7896cc";
  $M.US_II = US_II;
  US_I = "#6a86b8";
  $M.US_I = US_I;
  US_GUNS = "#86a2d4";
  $M.US_GUNS = US_GUNS;
  brigade = $f((uid, side, a, d, hx, formation, colour, long, steps = 3, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", "infantry", "size", "X", "a", a, "d", d, "m", 3, "steps", steps, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    if ((side === "cs")) {
      $set(spec, "release", RELEASE);
    }
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "formation", "colour", "long", "steps"], true);
  $M.brigade = brigade;
  guns = $f((uid, side, a, rng, hx, formation, colour, long, m = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", "artillery", "size", "II", "a", a, "d", 3, "m", m, "range", rng, "steps", 1, "hex", hx, "formation", formation, "colour", colour, "long", long]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "rng", "hx", "formation", "colour", "long", "m"], true);
  $M.guns = guns;
  UNITS = [brigade("kemper", "cs", 6, 5, "0412", "Pickett's Division", PICKETT, "Kemper's Brigade"), brigade("garnett", "cs", 6, 5, "0410", "Pickett's Division", PICKETT, "Garnett's Brigade"), $K(brigade, null, ["armistd", "cs", 7, 5, "0311", "Pickett's Division", PICKETT, "Armistead's Brigade"], {name: "ARMIST"}), brigade("fry", "cs", 4, 4, "0307", "Pettigrew's Division", PETTIGREW, "Fry's (Archer's) Brigade"), $K(brigade, null, ["marshll", "cs", 5, 4, "0306", "Pettigrew's Division", PETTIGREW, "Marshall's (Pettigrew's) Brigade"], {name: "MARSHL"}), brigade("davis", "cs", 4, 4, "0305", "Pettigrew's Division", PETTIGREW, "Davis's Brigade"), $K(brigade, null, ["mayo", "cs", 3, 3, "0304", "Pettigrew's Division", PETTIGREW, "Mayo's (Brockenbrough's) Brigade"], {steps: 2}), brigade("lane", "cs", 5, 4, "0206", "Trimble's Division", TRIMBLE, "Lane's Brigade"), $K(brigade, null, ["lowrnce", "cs", 4, 4, "0207", "Trimble's Division", TRIMBLE, "Lowrance's (Scales's) Brigade"], {name: "LOWRNC"}), $K(brigade, null, ["wilcox", "cs", 4, 4, "0414", "Anderson's Division", ANDERSON, "Wilcox's Brigade"], {release: (RELEASE + 2)}), $K(brigade, null, ["lang", "cs", 2, 3, "0413", "Anderson's Division", ANDERSON, "Lang's (Perry's) Brigade"], {steps: 2, release: (RELEASE + 2)}), $K(guns, null, ["alex1", "cs", 5, 10, "0511", "Alexander's artillery", CS_GUNS, "Alexander's and Cabell's battalions"], {name: "ALEX"}), $K(guns, null, ["alex2", "cs", 4, 10, "0509", "Alexander's artillery", CS_GUNS, "Dearing's battalion"], {name: "DEARNG"}), $K(guns, null, ["eshlmn", "cs", 4, 10, "0613", "Alexander's artillery", CS_GUNS, "Eshleman's Washington Artillery"], {name: "ESHLMN"}), guns("henry", "cs", 3, 10, "0408", "Alexander's artillery", CS_GUNS, "Henry's battalion"), $K(guns, null, ["hill1", "cs", 4, 10, "0303", "Third Corps artillery", CS_GUNS, "Poague's and Pegram's battalions"], {name: "PEGRAM"}), $K(guns, null, ["hill2", "cs", 3, 10, "0302", "Third Corps artillery", CS_GUNS, "McIntosh's and Lane's battalions"], {name: "MCINTS"}), brigade("webb", "us", 4, 6, "1306", "Gibbon's Division, II Corps", US_II, "Webb's Philadelphia Brigade"), brigade("hall", "us", 4, 6, "1308", "Gibbon's Division, II Corps", US_II, "Hall's Brigade"), brigade("harrow", "us", 5, 6, "1310", "Gibbon's Division, II Corps", US_II, "Harrow's Brigade"), brigade("smyth", "us", 4, 6, "1404", "Hays's Division, II Corps", US_II, "Smyth's Brigade"), $K(brigade, null, ["sherrll", "us", 4, 4, "1503", "Hays's Division, II Corps", US_II, "Sherrill's (Willard's) Brigade"], {name: "SHERRL"}), $K(brigade, null, ["stannrd", "us", 5, 5, "1211", "Doubleday's Division, I Corps", US_I, "Stannard's Vermont Brigade"], {name: "STANRD"}), brigade("gates", "us", 3, 4, "1411", "Doubleday's Division, I Corps", US_I, "Gates's (Rowley's) Brigade"), $K(brigade, null, ["carroll", "us", 4, 4, null, "Hays's Division, II Corps", US_II, "Carroll's regiments"], {steps: 2, arrive: 4, at: "1601"}), $K(brigade, null, ["vi", "us", 5, 5, null, "VI Corps", US_I, "Brigades from the VI Corps reserve"], {name: "VI", arrive: 6, at: "1810"}), $K(guns, null, ["cushing", "us", 5, 10, "1307", "II Corps artillery", US_GUNS, "Cushing's Battery A, 4th US"], {name: "CUSHNG"}), $K(guns, null, ["arnold", "us", 5, 10, "1405", "II Corps artillery", US_GUNS, "Arnold's and Woodruff's batteries"], {name: "ARNOLD"}), guns("brown", "us", 5, 10, "1409", "II Corps artillery", US_GUNS, "Brown's and Rorty's batteries"), $K(guns, null, ["mcgilvy", "us", 10, 10, "1412", "Artillery Reserve", US_GUNS, "McGilvery's line of guns"], {name: "MCGILV"}), $K(guns, null, ["rittnhs", "us", 3, 14, "1614", "V Corps artillery", US_GUNS, "Rittenhouse's guns on Little Round Top"], {name: "RITTNH", m: 0}), $K(guns, null, ["hazard", "us", 5, 10, null, "Artillery Reserve", US_GUNS, "Fresh batteries from the Artillery Reserve"], {name: "RESRV", arrive: 5, at: "1805"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1e1a14", "panel", "#2e2820", "light", "#7a6e58", "dark", "#080604", "accent", "#e8c47a", "button", "#5a4e3a", "button_hi", "#a09070", "button_lo", "#1e1a14", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE CANNONADE. For the first two turns the Confederate infantry wait in the woods (their counters say HELD) while the guns on Seminary Ridge try to knock out the Union batteries. Artillery attacks from its range without risk to itself, and a battery defending its own hex adds its fire to the defence; up to two more within range join in. Wilcox and Lang go in two turns later, on the right.", "THE ADVANCE. Brigades move 3 hexes over open ground, and the fences along the Emmitsburg Road cost an extra point to climb. Zones of control apply, and only two brigades fit in a hex. Every big brigade can lose three steps before it's gone.", "THE WALL. Attacking across the stone wall costs a column if every attacker next to the hex is on the far side of it. Attacking a hex with a battery in it costs another (canister), and the ridge one more. Bombarding from more than 3 hexes costs a column, from more than 6 three. After the cannonade the Confederate batteries are short of ammunition and each fires only every other turn.", "WINNING. The Confederates score for the copse of trees (8), the Angle (6), Ziegler's Grove and Harrow's line (2 each) if they hold them at the end, and for every Union step destroyed; the Union scores every Confederate step. The Confederates must finish 5 VP ahead to win (12 for a clear victory); the Union wins clearly if it's 5 or more ahead."];
  $M.HELP = HELP;
  ICON = "pickett";
  $M.ICON = ICON;
  draw_icon = grognard.icon("pickett")((p, n) => {
    let x, y, r, k;
    p.fill("#cfd8e0");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#a9b86a");
    p.disc($mul(n, 0.5), $mul(n, 0.95), $mul(n, 0.55), "#b0b47a");
    for (const $14 of [[0.38, 0.45, 0.15], [0.55, 0.38, 0.18], [0.68, 0.48, 0.13], [0.47, 0.52, 0.14]]) {
      const $15 = $u($14);
      x = $15[0];
      y = $15[1];
      r = $15[2];
      p.disc($mul(n, x), $mul(n, y), $mul(n, r), "#2f5222");
    }
    p.rect(0, $mul(n, 0.7), n, $mul(n, 0.07), "#a8a498");
    for (let $16 = 0, $16e = 8; $16 < $16e; $16 += 1) {
      k = $16;
      p.rect(($mul(n, k) / 8), $mul(n, 0.7), 1, $mul(n, 0.07), "#6a6658");
    }
    p.rect($mul(n, 0.12), $mul(n, 0.18), $mul(n, 0.02), $mul(n, 0.5), "#3a2a1a");
    p.rect($mul(n, 0.14), $mul(n, 0.18), $mul(n, 0.16), $mul(n, 0.1), "#b02020");
    return null;
  });
  $M.draw_icon = draw_icon;
}
