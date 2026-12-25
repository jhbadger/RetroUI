// Written by tools/port_grognard.py from the Python game chapultepec: change that instead.
import { $D, $K, $S, $T, $b, $bits, $d, $dict, $f, $fmt, $fmt1, $get, $in, $le, $modn, $mul, $n, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, CASTLE, RELEASE, WORTH, RESERVE, COMBAT_SHIFTS, LEGEND, TERRAIN, HEXSIDES, MAP, ROADS, GROVE, _park_wall, RIVERS, LABELS, OBJECTIVES, VICTORY, UNIT_TYPES, US_REG, US_VOL, US_GUNS, MX_LINE, MX_GUARD, MX_GUNS, unit, guns, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "chapultepec";
  $M.ID = ID;
  TITLE = "Chapultepec";
  $M.TITLE = TITLE;
  SUBTITLE = "The storming of the castle, 12-13 September 1847";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["September 1847. General Winfield Scott's army has marched and fought its way from the coast at Veracruz to the Valley of Mexico. Five days ago it took the mills of Molino del Rey at a terrible price. Mexico City is in sight.", "Between the Americans and the city's western gates rises the hill of Chapultepec, crowned by a castle that houses the Military College. General Nicolás Bravo holds it with under a thousand men, among them the college's young cadets. Santa Anna keeps most of his army back to guard the southern gates.", "Beyond the hill, two raised causeways run east across flooded meadows to the city: one to the Belén gate, one to San Cosme. Tomorrow the guns will pound the castle all day. The day after, the infantry go up the hill with scaling ladders."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "us", "name", "Americans", "adj", "American", "colour", "#8298c6", "ink", "#f8f8f8", "posture", "attack", "about", "Take the castle, then push along the causeways and force the Belén and San Cosme gates before dark."]), $d(["id", "mx", "name", "Mexicans", "adj", "Mexican", "colour", "#86ac78", "ink", "#101010", "posture", "defend", "about", "Hold the castle as long as you can, then hold the gates. Santa Anna may send help, late."])];
  $M.SIDES = SIDES;
  ORDER = ["us", "mx"];
  $M.ORDER = ORDER;
  TURNS = 12;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let h;
    if ((t <= 2)) {
      return ["12 Sep 1847", ((t === 1) ? "AM" : "PM")];
    }
    h = (8 + (t - 3));
    return ["13 Sep 1847", $fmt("%d %s", [($modn((h - 1), 12) + 1), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 3;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  CASTLE = hexgrid.parse("0707");
  $M.CASTLE = CASTLE;
  RELEASE = 3;
  $M.RELEASE = RELEASE;
  WORTH = 5;
  $M.WORTH = WORTH;
  RESERVE = 8;
  $M.RESERVE = RESERVE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, t, near;
    out = [];
    if (((e.side === "us") && (e.control.get(CASTLE) === "us"))) {
      $n.append(out, [1, "Chapultepec has fallen"]);
    }
    t = e.board.terrain(target);
    near = (($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!((hexgrid.distance(u.hex, target) === 1))) continue;
        $r.push(u);
      }
      return $r;
    })(attackers);
    if (((t.get("name") === "Castle") && $T(near) && !((($3) => {
      let u;
      for (const $4 of $3) {
        u = $4;
        if ((u.kind === "engineer")) return true;
      }
      return false;
    })(near)))) {
      $n.append(out, [-1, "no ladders"]);
    }
    if ((!$T(attackers) && $T(support) && ($b.min((($5) => {
      const $r = [];
      let u;
      for (const $6 of $5) {
        u = $6;
        $r.push(hexgrid.distance(u.hex, target));
      }
      return $r;
    })(support)) > 4))) {
      $n.append(out, [-1, "long range"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["K", "castle", "G", "gate"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Fields", "colour", "#c4b27c", "ink", "#a8945c", "edge", "#8a7848"]), "fields", $d(["name", "Maguey", "colour", "#a8b070", "ink", "#6e8048", "edge", "#6a7040"]), "marsh", $d(["name", "Wet meadow", "colour", "#8aa48a", "ink", "#4e7a8e", "edge", "#4a6a5a", "shift", 0, "move", $d(["foot", 3, "track", null, "wheel", null])]), "woods", $d(["name", "Cypress grove", "colour", "#4a6e3e", "ink", "#2a4a24", "edge", "#1e3618", "pattern", "trees"]), "hills", $d(["name", "Slope", "colour", "#a8946a", "ink", "#7a6440", "edge", "#6a5430", "shift", -1, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "castle", $d(["name", "Castle", "colour", "#b8aa96", "ink", "#7a5a48", "pattern", "city", "edge", "#4a3a30", "z", 10, "shift", -1, "stand", true, "los", false, "open", false, "move", $d(["foot", 2, "track", 3, "wheel", 3])]), "town", $d(["name", "Village", "colour", "#c0b49c", "ink", "#8a4a32", "shift", -1]), "gate", $d(["name", "Garita", "colour", "#c0b49c", "ink", "#8a4a32", "pattern", "town", "edge", "#5a4a3a", "z", 7, "shift", 0, "los", false, "open", false]), "city", $d(["name", "Mexico City", "colour", "#b4aa9c", "ink", "#7a5848"])]);
  $M.TERRAIN = TERRAIN;
  HEXSIDES = $d(["cliff", $d(["name", "Cliffs", "colour", "#5a4a3a", "width", 2, "cost", $d(["foot", null, "track", null, "wheel", null]), "halve", false]), "wall", $d(["name", "Park wall"])]);
  $M.HEXSIDES = HEXSIDES;
  MAP = [".:...:..m..mm.mm..CC", "....:::.mmm..m....CC", "..:.....mmm.t...G.CC", ":.t.....m...mm....CC", "........m.mm.m.m..CC", ".t..fhhh.m.m.mm..mCC", ":..ffhKhmm..mmmm.mCC", "...fffh...m.m.mmmmCC", "...fff......m...m.CC", ":.......mm.m.m...GCC", ".:......mm.m..mm..CC", "........mm..m...mmCC", "....:.t.m.m.m..mm.CC", "........mm...m.mmmCC"];
  $M.MAP = MAP;
  ROADS = [["road", ["0808", "1810"]], ["road", ["0806", "1203", "1703"]], ["road", ["0713", "0708"]], ["road", ["0713", "0211", "0304"]], ["trail", ["0708", "0707"]], ["trail", ["0304", "0405"]]];
  $M.ROADS = ROADS;
  GROVE = ["0507", "0407", "0508", "0408", "0608", "0509", "0609", "0409", "0506"];
  $M.GROVE = GROVE;
  _park_wall = () => {
    let grove, hill, out, h, n;
    grove = (($7) => {
      const $r = new $S();
      let h;
      for (const $8 of $7) {
        h = $8;
        $r.add(hexgrid.parse(h));
      }
      return $r;
    })(GROVE);
    hill = $bits("|", new $S([hexgrid.parse("0707")]), new $S(hexgrid.neighbours(hexgrid.parse("0707"))));
    out = [];
    for (const $9 of grove) {
      h = $9;
      for (const $10 of hexgrid.neighbours(h)) {
        n = $10;
        if ((!$in(n, grove) && !$in(n, hill) && (($11) => (0 <= $11) && ($11 < 20))($get(n, 0)) && (($12) => (0 <= $12) && ($12 < 14))($get(n, 1)))) {
          $n.append(out, [h, n]);
        }
      }
    }
    return out;
  };
  $M._park_wall = _park_wall;
  RIVERS = [["cliff", ["0707:N,NE"]], ["wall", _park_wall()]];
  $M.RIVERS = RIVERS;
  LABELS = $d(["0707", "Chapultepec", "0304", "Molino del Rey", "0206", "Casa Mata", "0713", "Tacubaya", "1810", "Belén gate", "1703", "San Cosme gate", "1303", "La Verónica", "0409", "Cypress grove", "1907", "Mexico City"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0707", $dict($d(["name", "Castle", "vp", 6, "owner", "mx", "shift", -1, "works", "walls"]), $d(["for", "us"])), "1810", $dict($d(["name", "Belén", "vp", 4, "owner", "mx", "shift", -1, "works", "gate"]), $d(["for", "us"])), "1703", $dict($d(["name", "S. Cosme", "vp", 4, "owner", "mx", "shift", -1, "works", "gate"]), $d(["for", "us"])), "1303", $dict($d(["name", "Verónica", "vp", 1, "owner", "mx"]), $d(["for", "us"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  VICTORY = (e) => {
    let us, mx, score, castle, gates;
    { const $13 = e.vp("us"), $14 = e.vp("mx");
      us = $13;
      mx = $14;
    }
    score = $fmt("Americans %d VP, Mexicans %d.", [us, mx]);
    castle = (e.control.get(CASTLE) === "us");
    gates = (($15) => {
      const $r = [];
      let h;
      for (const $16 of $15) {
        h = $16;
        if (!((e.control.get(hexgrid.parse(h)) === "us"))) continue;
        $r.push(h);
      }
      return $r;
    })(["1810", "1703"]);
    if (($T(castle) && ($b.len(gates) === 2))) {
      return ["us", $fmt1("American victory. %s Both gates are forced; in the morning the city surrenders.", score)];
    }
    if (($T(castle) && $T(gates) && $le($get(e.lost, "us"), $get(e.lost, "mx")))) {
      return ["us", $fmt1("American marginal victory. %s A gate is forced and the army is in the city.", score)];
    }
    if ($T(castle)) {
      return ["mx", $fmt1("Mexican marginal victory. %s Chapultepec has fallen, but the gates hold for tonight.", score)];
    }
    return ["mx", $fmt1("Mexican victory. %s Chapultepec holds, and the cadets are heroes of a victory.", score)];
  };
  $M.VICTORY = VICTORY;
  UNIT_TYPES = $d(["horse", $d(["name", "Cavalry", "symbol", "horse", "move", "foot", "sound", "hooves"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  US_REG = "#8298c6";
  $M.US_REG = US_REG;
  US_VOL = "#94a6cc";
  $M.US_VOL = US_VOL;
  US_GUNS = "#a4b4d4";
  $M.US_GUNS = US_GUNS;
  MX_LINE = "#86ac78";
  $M.MX_LINE = MX_LINE;
  MX_GUARD = "#a0b88e";
  $M.MX_GUARD = MX_GUARD;
  MX_GUNS = "#b0c4a2";
  $M.MX_GUNS = MX_GUNS;
  unit = $f((uid, side, kind, a, d, hx, long, colour, steps = 2, m = 3, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", ((steps >= 3) ? "X" : "II")), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "hx", "long", "colour", "steps", "m"], true);
  $M.unit = unit;
  guns = $f((uid, side, a, rng, hx, long, colour, m = 2, kw = new $D()) => {
    return $K(unit, null, [uid, side, "artillery", a, 2, hx, long, colour], {steps: 1, m: m, range: rng}, kw);
  }, ["uid", "side", "a", "rng", "hx", "long", "colour", "m"], true);
  $M.guns = guns;
  UNITS = [$K(unit, null, ["cadwal", "us", "infantry", 5, 4, "0305", "Cadwalader's brigade", US_REG], {steps: 3, name: "CADWAL", formation: "Pillow's division", release: RELEASE}), $K(unit, null, ["pierce", "us", "infantry", 4, 4, "0204", "Pierce's brigade", US_VOL], {steps: 3, formation: "Pillow's division", release: RELEASE}), $K(unit, null, ["volt", "us", "infantry", 4, 3, "0306", "Regiment of Voltigeurs", US_REG], {m: 4, name: "VOLTIG", formation: "Pillow's division", release: RELEASE}), $K(unit, null, ["shields", "us", "infantry", 5, 4, "0712", "Shields's brigade (New York and South Carolina)", US_VOL], {steps: 3, name: "SHIELD", formation: "Quitman's division", release: RELEASE}), $K(unit, null, ["psmith", "us", "infantry", 4, 4, "0812", "Persifor Smith's brigade", US_REG], {steps: 3, name: "PSMITH", formation: "Quitman's division", release: RELEASE}), $K(unit, null, ["marines", "us", "infantry", 3, 3, "0613", "Battalion of Marines", US_REG], {name: "USMC", formation: "Quitman's division", release: RELEASE}), $K(unit, null, ["casey", "us", "engineer", 4, 3, "0405", "Casey's storming party, with ladders", US_REG], {steps: 1, size: "I", name: "CASEY", formation: "Worth's division", release: RELEASE}), $K(unit, null, ["ssmith", "us", "engineer", 4, 3, "0711", "Major Twiggs's and Smith's storming party", US_REG], {steps: 1, size: "I", name: "STORM", formation: "Quitman's division", release: RELEASE}), $K(unit, null, ["garland", "us", "infantry", 5, 4, "0203", "Garland's brigade", US_REG], {steps: 3, name: "GARLND", formation: "Worth's division", release: WORTH}), $K(unit, null, ["clarke", "us", "infantry", 5, 4, "0103", "Clarke's brigade", US_REG], {steps: 3, name: "CLARKE", formation: "Worth's division", release: WORTH}), $K(guns, null, ["huger", "us", 7, 5, "0610", "Huger's siege guns", US_GUNS], {m: 1, formation: "Siege train"}), $K(guns, null, ["molino", "us", 5, 5, "0304", "The heavy battery at Molino", US_GUNS], {m: 1, formation: "Siege train", name: "MOLINO"}), $K(guns, null, ["drum", "us", 3, 4, "0712", "Drum's battery", US_GUNS], {m: 4, formation: "Quitman's division"}), $K(guns, null, ["magrud", "us", 3, 4, "0205", "Magruder's battery", US_GUNS], {m: 3, formation: "Pillow's division", name: "MAGRUD"}), $K(guns, null, ["duncan", "us", 3, 4, "0103", "Duncan's battery", US_GUNS], {m: 4, formation: "Worth's division"}), $K(unit, null, ["cadets", "mx", "infantry", 1, 2, "0707", "The cadets of the Military College", MX_LINE], {steps: 1, size: "I", name: "COLEG", formation: "Bravo's garrison"}), $K(unit, null, ["bravo", "mx", "infantry", 3, 4, "0707", "Bravo's garrison: the Mina and Querétaro battalions", MX_GUARD], {name: "BRAVO", formation: "Bravo's garrison"}), $K(guns, null, ["castle", "mx", 3, 4, "0707", "The castle guns", MX_GUNS], {m: 0, formation: "Bravo's garrison", name: "CASTLE"}), $K(unit, null, ["sanblas", "mx", "infantry", 3, 4, "0807", "The San Blas battalion (Xicoténcatl)", MX_LINE], {name: "SNBLAS", formation: "Reinforcement"}), $K(unit, null, ["grove", "mx", "infantry", 2, 3, "0507", "Skirmishers in the cypress grove", MX_GUARD], {name: "BOSQUE", formation: "Bravo's garrison"}), $K(unit, null, ["vero", "mx", "infantry", 2, 3, "1303", "The post at La Verónica", MX_GUARD], {name: "VERON", formation: "Rangel's brigade"}), $K(unit, null, ["rangel", "mx", "infantry", 3, 3, "1703", "Rangel's brigade at the San Cosme gate", MX_LINE], {steps: 2, name: "RANGEL", formation: "Rangel's brigade"}), $K(guns, null, ["cosmeg", "mx", 3, 3, "1703", "Guns at the San Cosme gate", MX_GUNS], {m: 0, name: "GUNS", formation: "Rangel's brigade"}), $K(unit, null, ["terres", "mx", "infantry", 3, 3, "1810", "Terrés's brigade at the Belén gate", MX_LINE], {steps: 2, name: "TERRES", formation: "Terrés's brigade"}), $K(guns, null, ["beleng", "mx", 3, 3, "1810", "Guns at the Belén gate", MX_GUNS], {m: 0, name: "GUNS", formation: "Terrés's brigade"}), $K(guns, null, ["causeg", "mx", 2, 3, "1310", "A battery on the Belén causeway", MX_GUNS], {m: 1, name: "BATT", formation: "Terrés's brigade"}), $K(unit, null, ["alvarez", "mx", "horse", 2, 2, "0114", "Álvarez's cavalry", MX_GUARD], {m: 5, name: "ALVREZ", formation: "Cavalry"}), $K(unit, null, ["sa1", "mx", "infantry", 4, 4, null, "Santa Anna's reserve", MX_LINE], {steps: 3, name: "RESRV", arrive: RESERVE, at: "2008", formation: "Army of the North"}), $K(unit, null, ["sa2", "mx", "infantry", 3, 4, null, "Santa Anna's reserve", MX_LINE], {steps: 3, name: "RESRV", arrive: RESERVE, at: "2004", formation: "Army of the North"})];
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1c1812", "panel", "#2c261c", "light", "#7c6c50", "dark", "#080604", "accent", "#f0c46a", "button", "#5c4c34", "button_hi", "#a4906a", "button_lo", "#1c1812", "red", "#b83a22"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE BOMBARDMENT. The first two turns are the 12th: the American infantry wait (their counters say HELD) while the siege guns pound the castle. Guns firing from more than 4 hexes lose a column. Worth's division joins in later, and Santa Anna's reserves may come from the city in the afternoon.", "THE STORM. The castle hex is hard: a column for the castle and one for its walls, its defenders lose a step rather than retreat, and its north face is a cliff that can't be climbed or attacked across. The slopes below cost 2 to climb and shift attacks a column, and the cypress grove has a wall round it. Storming the castle without one of the storming parties (they have the scaling ladders) costs another column.", "THE CAUSEWAYS. East of the hill the meadows are flooded: 3 to enter, and nothing on wheels at all. The two causeways run straight to the Belén and San Cosme gates, which are fortified (a column). Once the castle has fallen the defenders are shaken: every American attack gains a column.", "WINNING. If the Americans hold the castle and both gates at the end, they win; the castle and one gate is a marginal American victory, unless they've lost more steps than the Mexicans. The castle alone is a marginal Mexican victory, and a castle that holds a clear one. The score (the castle 6, each gate 4, La Verónica 1, and each step destroyed) is kept for the record."];
  $M.HELP = HELP;
  ICON = "chapultepec";
  $M.ICON = ICON;
  draw_icon = grognard.icon("chapultepec")((p, n) => {
    let k, x, r;
    p.fill("#d8c8a0");
    p.disc($mul(n, 0.5), $mul(n, 1.05), $mul(n, 0.62), "#8a7450");
    p.rect($mul(n, 0.28), $mul(n, 0.38), $mul(n, 0.44), $mul(n, 0.16), "#e8e0d0");
    p.rect($mul(n, 0.38), $mul(n, 0.28), $mul(n, 0.24), $mul(n, 0.12), "#e8e0d0");
    for (let $17 = 0, $17e = 5; $17 < $17e; $17 += 1) {
      k = $17;
      p.rect($mul(n, (0.3 + (k * 0.09))), $mul(n, 0.42), $mul(n, 0.04), $mul(n, 0.06), "#5a4a3a");
    }
    p.rect($mul(n, 0.49), $mul(n, 0.08), $mul(n, 0.02), $mul(n, 0.22), "#3a2a1a");
    p.rect($mul(n, 0.51), $mul(n, 0.08), $mul(n, 0.07), $mul(n, 0.09), "#2a6a3a");
    p.rect($mul(n, 0.58), $mul(n, 0.08), $mul(n, 0.07), $mul(n, 0.09), "#f0f0f0");
    p.rect($mul(n, 0.65), $mul(n, 0.08), $mul(n, 0.07), $mul(n, 0.09), "#b02020");
    for (const $18 of [[0.15, 0.09], [0.25, 0.1], [0.8, 0.08]]) {
      const $19 = $u($18);
      x = $19[0];
      r = $19[1];
      p.disc($mul(n, x), $mul(n, 0.72), $mul(n, r), "#3a5a30");
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
