// Written by tools/port_grognard.py from the Python game belem: change that instead.
import { $D, $K, $T, $add, $attr, $b, $d, $dict, $f, $fmt, $fmt1, $get, $in, $modn, $mul, $n, $u } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, WEATHER, WEATHER_TYPES, PARK, MERCES, PALACE, FORT, QUARTEL3, RELEASE, WAVER, ON_TURN, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, SUPPLY, VICTORY, PAT, PAT_CIV, PAT_GUNS, PT, PT_GUARD, PT_GUNS, unit, guns, third, UNITS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  ID = "belem";
  $M.ID = ID;
  TITLE = "Belém";
  $M.TITLE = TITLE;
  SUBTITLE = "The rising of 14 April 1823";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["April 1823. Seven months ago Dom Pedro declared Brazil independent of Portugal. The south and the centre follow him; Bahia is at war. But Grão-Pará, at the mouth of the Amazon, is nearer Lisbon than Rio de Janeiro, and its governing junta and garrison stay loyal to King João VI.", "In Belém the friends of independence have had enough. Tonight, the 13th, about a hundred of them, officers, soldiers and townsmen, meet at João Baptista Balbi's house. At first light Antonio de Loureiro Barreto, passing himself off as a colonel, will walk into the artillery park and take it, and rockets will call the city out.", "Then the march to the Largo das Mercês to proclaim Dom Pedro. Men of the third regiment have promised to join. But the governor knows of the plot: he has ordered his officers to keep to their barracks, and by full daylight Colonels Villaça and Barata will be in the streets."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "pat", "name", "Patriots", "adj", "Patriot", "colour", "#5c9a4e", "ink", "#fff4a0", "posture", "attack", "about", "Hold the artillery park and the Largo das Mercês, bring the third regiment over, and take the palace or the fort if you can."]), $d(["id", "pt", "name", "Loyalists", "adj", "Loyalist", "colour", "#5a74b0", "ink", "#f8f8f8", "posture", "defend", "about", "Keep the palace and the fort, and retake the artillery park and the Largo das Mercês before the morning is out."])];
  $M.SIDES = SIDES;
  ORDER = ["pat", "pt"];
  $M.ORDER = ORDER;
  TURNS = 10;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = (((4 * 60) + 30) + ((t - 1) * 30));
    return ["14 Apr 1823", $fmt("%d:%02d AM", [Math.floor(m / 60), $modn(m, 60)])];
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
  WEATHER = $d([1, "night", 3, "dawn", 5, "overcast"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["night", $d(["name", "Dark", "icon", "cloud", "air", false, "spot", 1]), "dawn", $d(["name", "Dawn", "icon", "fog", "air", false])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  PARK = hexgrid.parse("0903");
  $M.PARK = PARK;
  MERCES = hexgrid.parse("0504");
  $M.MERCES = MERCES;
  PALACE = hexgrid.parse("0612");
  $M.PALACE = PALACE;
  FORT = hexgrid.parse("0410");
  $M.FORT = FORT;
  QUARTEL3 = hexgrid.parse("1105");
  $M.QUARTEL3 = QUARTEL3;
  RELEASE = 3;
  $M.RELEASE = RELEASE;
  WAVER = [2, 3, 4];
  $M.WAVER = WAVER;
  ON_TURN = (e, side) => {
    let k, pat, pt, chance;
    if (((side !== "pat") || !$in(e.turn, WAVER))) {
      return null;
    }
    k = $n.index(WAVER, e.turn);
    { const $1 = $get(e.units, $fmt1("r3%d_pat", k)), $2 = $get(e.units, $fmt1("r3%d_pt", k));
      pat = $1;
      pt = $2;
    }
    if (((pat.status !== "pending") || (pt.status !== "pending"))) {
      return null;
    }
    chance = (1 + $b.sum((($3) => {
      const $r = [];
      let h;
      for (const $4 of $3) {
        h = $4;
        $r.push((e.control.get(h) === "pat"));
      }
      return $r;
    })([PARK, MERCES])));
    if ((($5) => {
      let n, u;
      for (const $6 of $5) {
        n = $6;
        for (const $7 of e.at(n)) {
          u = $7;
          if ((u.side === "pt")) return true;
        }
      }
      return false;
    })(hexgrid.neighbours(QUARTEL3))) {
      chance = (chance - 1);
    }
    if (($mul(e.rng.random(), 4) < chance)) {
      pat.arrive = e.turn;
      e.say($fmt1("%s turns out for Dom Pedro!", pat.long));
      e.arrivals("pat");
    } else {
      pt.arrive = e.turn;
      e.say($fmt1("%s stays loyal to the King.", pt.long));
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if (($get(e.weather(), "id") === "night")) {
      $n.append(out, [-1, "darkness"]);
    } else if (((e.side === "pat") && ($get(e.weather(), "id") === "dawn") && (($8) => {
      let u;
      for (const $9 of $8) {
        u = $9;
        if ($T(u.spec.get("regular"))) return true;
      }
      return false;
    })(e.at(target)))) {
      $n.append(out, [-1, "hold your fire"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["K", "fort", "P", "park", "G", "palace", "Q", "barracks", "A", "arsenal", "l", "largo"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Open ground", "colour", "#b8b47a", "ink", "#989458", "edge", "#7a7848"]), "fields", $d(["name", "Roças", "colour", "#a4b46a", "ink", "#6e8444", "edge", "#6a7a3e"]), "woods", $d(["name", "Forest", "colour", "#2e5a2a", "ink", "#1a3a18", "edge", "#0e260c", "pattern", "pines", "move", $d(["foot", 2, "track", 3, "wheel", null])]), "marsh", $d(["name", "Piri swamp", "colour", "#6e9a78", "ink", "#3e6a8e", "edge", "#3e6a5a", "shift", 0, "move", $d(["foot", 3, "track", null, "wheel", null])]), "town", $d(["name", "Houses", "colour", "#d0c0a0", "ink", "#a04a2e", "edge", "#6a5040", "shift", -1]), "largo", $d(["name", "Largo", "colour", "#d8ccaa", "ink", "#b8a884", "pattern", "grass", "edge", "#8a7a5a", "z", 1]), "fort", $d(["name", "Forte do Castelo", "colour", "#b0a690", "ink", "#6a5040", "pattern", "city", "edge", "#3a3028", "z", 10, "shift", -1, "stand", true, "los", false, "open", false, "move", $d(["foot", 2, "track", 2, "wheel", 2])]), "park", $d(["name", "Artillery park", "colour", "#c4b496", "ink", "#7a5a3a", "pattern", "city", "edge", "#4a3a2a", "z", 9, "shift", -1, "stand", true, "los", false, "open", false, "stack", 3]), "palace", $d(["name", "Palace", "colour", "#e0d4b8", "ink", "#8a6a4a", "pattern", "city", "edge", "#5a4a38", "z", 9, "shift", -1, "stand", true, "los", false, "open", false]), "barracks", $d(["name", "Barracks", "colour", "#c8b494", "ink", "#8a4a32", "pattern", "town", "edge", "#5a4030", "z", 8, "shift", -1, "los", false, "open", false, "stack", 4]), "arsenal", $d(["name", "Arsenal", "colour", "#bcae98", "ink", "#6a5a52", "pattern", "town", "edge", "#4a4038", "z", 8, "shift", -1, "los", false, "open", false])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["~~~ttttt:t::::ff", "~~~ttttttt:::ff:", "~~~ttttPtt.::::f", "~~~tltttttt:::f:", "~~~tttttttQ::::f", "~~~tttttttl::::f", "~~~lttttttt:::f:", "~~~.mmmmmmmmm:::", "~~~tmmmmmmmmmm::", "~~~Kltttmmmmm.::", "~~~tltttttttt:::", "~~~ttGltttQtt::f", "~~~ttttttttt.:::", "~~~Attttttt::::f", "~~~tttttt::::fff"];
  $M.MAP = MAP;
  ROADS = [["road", ["0504", "0407", "0408", "0510", "0511"]], ["road", ["0511", "0612", "1012", "1311"]], ["road", ["0504", "0903", "1103", "1603"]], ["road", ["0903", "1105", "1106"]], ["road", ["1106", "1410", "1311"]], ["trail", ["0504", "0706", "1106"]], ["trail", ["0414", "0612"]], ["trail", ["1311", "1614"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0504", "Largo das Mercês", "0903", "Artillery park", "0706", "Balbi's house", "1105", "3rd regiment", "0407", "Ver-o-Peso", "0410", "Forte do Castelo", "0612", "Palace", "1012", "Barracks", "0414", "Arsenal", "0909", "Piri swamp", "1503", "to Nazaré"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0903", $dict($d(["name", "Park", "vp", 4, "owner", "pat"]), $d(["for", "pat"])), "0504", $dict($d(["name", "Mercês", "vp", 3, "owner", "pat"]), $d(["for", "pat"])), "0612", $dict($d(["name", "Palace", "vp", 6, "owner", "pt", "shift", -1, "works", "walls"]), $d(["for", "pat"])), "0410", $dict($d(["name", "Fort", "vp", 6, "owner", "pt", "shift", -1, "works", "walls"]), $d(["for", "pat"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["pat", $dict($d(["from", ["E", "0903"], "range", 8])), "pt", $dict($d(["from", ["0410", "0612", "0414", "1012"], "range", 10]))]);
  $M.SUPPLY = SUPPLY;
  VICTORY = (e) => {
    let pat, pt, score, ctl, held;
    { const $10 = e.vp("pat"), $11 = e.vp("pt");
      pat = $10;
      pt = $11;
    }
    score = $fmt("Patriots %d VP, Loyalists %d.", [pat, pt]);
    ctl = $attr(e.control, "get");
    if (((ctl(PALACE) === "pat") || (ctl(FORT) === "pat"))) {
      return ["pat", $fmt1("Patriot victory. %s The junta gives way, and Pará declares for Dom Pedro.", score)];
    }
    held = (($12) => {
      const $r = [];
      let h;
      for (const $13 of $12) {
        h = $13;
        if (!((ctl(h) === "pat"))) continue;
        $r.push(h);
      }
      return $r;
    })([PARK, MERCES]);
    if (($b.len(held) === 2)) {
      return ["pat", $fmt1("Patriot marginal victory. %s The rising holds out, and the governor must treat with it.", score)];
    }
    if ($T(held)) {
      return ["pt", $fmt1("Loyalist marginal victory. %s The rising is broken, though not yet beaten.", score)];
    }
    return ["pt", $fmt1("Loyalist victory. %s The rising is crushed; its leaders are taken, to be shipped to Lisbon.", score)];
  };
  $M.VICTORY = VICTORY;
  PAT = "#5c9a4e";
  $M.PAT = PAT;
  PAT_CIV = "#7cae64";
  $M.PAT_CIV = PAT_CIV;
  PAT_GUNS = "#94bc7c";
  $M.PAT_GUNS = PAT_GUNS;
  PT = "#5a74b0";
  $M.PT = PT;
  PT_GUARD = "#7488be";
  $M.PT_GUARD = PT_GUARD;
  PT_GUNS = "#8c9ccc";
  $M.PT_GUNS = PT_GUNS;
  unit = $f((uid, side, a, d, hx, long, colour, steps = 2, m = 3, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", $n.pop(kw, "type", "infantry"), "size", $n.pop(kw, "size", "I"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "a", "d", "hx", "long", "colour", "steps", "m"], true);
  $M.unit = unit;
  guns = $f((uid, side, a, rng, hx, long, colour, m = 2, kw = new $D()) => {
    return $K(unit, null, [uid, side, a, 2, hx, long, colour], {steps: 1, m: m, type: "artillery", range: rng, size: "***"}, kw);
  }, ["uid", "side", "a", "rng", "hx", "long", "colour", "m"], true);
  $M.guns = guns;
  third = (k, name) => {
    let out, side, colour;
    out = [];
    for (const $14 of [["pat", PAT], ["pt", PT]]) {
      const $15 = $u($14);
      side = $15[0];
      colour = $15[1];
      $n.append(out, $K(unit, null, [$fmt("r3%d_%s", [k, side]), side, 3, 3, null, $fmt1("%s company of the 3rd regiment", name), colour], {name: $fmt1("3/%s", $get(name, 0)), arrive: 99, at: "1105", regular: (side === "pt"), formation: "3rd regiment"}));
    }
    return out;
  };
  $M.third = third;
  UNITS = $add($add($add($add([$K(unit, null, ["barreto", "pat", 3, 3, "0903", "Loureiro Barreto's men, who took the park", PAT], {name: "BARRTO", formation: "The artillery park"}), $K(guns, null, ["parkguns", "pat", 4, 3, "0903", "The guns of the artillery park", PAT_GUNS], {m: 1, name: "PARK", formation: "The artillery park"}), $K(unit, null, ["boavent", "pat", 3, 2, "0804", "Boaventura Ferreira da Silva's soldiers and townsmen", PAT], {name: "BOAVNT", formation: "The rising"}), $K(unit, null, ["balbi", "pat", 2, 2, "0706", "Balbi's conspirators", PAT_CIV], {steps: 1, name: "BALBI", formation: "The rising"}), $K(unit, null, ["cardoso", "pat", 2, 2, "1004", "Dias Cardoso's party", PAT_CIV], {steps: 1, name: "CARDSO", formation: "The rising"}), $K(unit, null, ["povo", "pat", 1, 2, "0504", "The crowd at the Mercês", PAT_CIV], {name: "POVO", formation: "The rising"}), $K(unit, null, ["rocha", "pat", 3, 3, "0604", "Costa Rocha's men of the 3rd regiment", PAT], {name: "ROCHA", formation: "3rd regiment"})], third(0, "First")), third(1, "Second")), third(2, "Third")), [$K(unit, null, ["guard", "pt", 2, 3, "0612", "The governor's guard", PT_GUARD], {name: "GUARD", formation: "The palace"}), $K(unit, null, ["fortgar", "pt", 2, 3, "0410", "The garrison of the Castelo", PT_GUARD], {name: "CASTLO", formation: "Forte do Castelo"}), $K(guns, null, ["fortguns", "pt", 4, 4, "0410", "The guns of the Castelo", PT_GUNS], {m: 0, name: "CASTLO", formation: "Forte do Castelo"}), $K(guns, null, ["nunes", "pt", 3, 3, "1106", "Lt-Col Nunes's gun", PT_GUNS], {m: 2, name: "NUNES", formation: "Artillery"}), $K(unit, null, ["moura", "pt", 4, 3, "1012", "Moura's grenadiers (the 1st regiment)", PT], {name: "MOURA", release: RELEASE, regular: true, formation: "1st regiment", posture: ["attack", RELEASE]}), $K(unit, null, ["villaca", "pt", 4, 3, "1012", "Colonel Villaça's battalion", PT], {name: "VILACA", release: RELEASE, regular: true, formation: "1st regiment", posture: ["attack", RELEASE]}), $K(unit, null, ["barata", "pt", 4, 3, "1112", "Colonel Barata's battalion", PT], {name: "BARATA", release: RELEASE, regular: true, formation: "2nd regiment", posture: ["attack", RELEASE]}), $K(unit, null, ["r2b", "pt", 3, 3, "0912", "A company of the 2nd regiment", PT], {name: "2/2", release: RELEASE, regular: true, formation: "2nd regiment", posture: ["attack", RELEASE]}), $K(unit, null, ["marinha", "pt", 2, 2, null, "Sailors from the Arsenal", PT_GUARD], {name: "MARINH", arrive: 4, at: "0414", formation: "The Arsenal"}), $K(guns, null, ["arsgun", "pt", 2, 3, null, "A field gun from the Arsenal", PT_GUNS], {name: "ARSNL", arrive: 5, at: "0414", formation: "The Arsenal"})]);
  $M.UNITS = UNITS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#16201a", "panel", "#24322a", "light", "#6a8a6e", "dark", "#060a08", "accent", "#f4d860", "button", "#3a5442", "button_hi", "#7a9e80", "button_lo", "#16201a", "red", "#b83a22"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE RISING. The Patriots move first. They start with the artillery park and the Largo das Mercês. Enemy units show only within two hexes of your own. Before first light (two turns) everyone sees only the next hex and every attack loses a column; at first light, Patriots attacking the regiments lose another (their men are loath to fire on their own officers).", "THE THIRD REGIMENT. On turns 2, 3 and 4 a company of the 3rd regiment comes out of its barracks in the Campina. It joins the Patriots one time in four, plus one in four for each of the park and the Mercês they hold, less one if Loyalists stand next to the barracks. Otherwise it joins the governor.", "THE GOVERNOR. The regiments in the Cidade Velha are under orders to keep to their barracks: they're held until turn 3. Sailors and a gun come from the Arsenal later. The Piri swamp divides the old city from the Campina: the river street by the Ver-o-Peso, or round the swamp's east end. The park, the palace and the fort are strong: their defenders lose a step rather than retreat.", "WINNING. The palace or the fort in Patriot hands at the end is a Patriot victory; the park and the Mercês both a marginal one. One of the two is a marginal Loyalist victory, and neither a Loyalist victory. The score (the palace and the fort 6, the park 4, the Mercês 3, and each step destroyed) is kept for the record."];
  $M.HELP = HELP;
  ICON = "belem";
  $M.ICON = ICON;
  draw_icon = grognard.icon("belem")((p, n) => {
    let math, x, y, c, k, a;
    math = $req("math");
    p.fill("#1e2a48");
    for (const $16 of [[0.3, 0.2, "#f4d860"], [0.7, 0.16, "#7ccc6a"], [0.52, 0.3, "#f8f0c0"]]) {
      const $17 = $u($16);
      x = $17[0];
      y = $17[1];
      c = $17[2];
      for (let $18 = 0, $18e = 8; $18 < $18e; $18 += 1) {
        k = $18;
        a = ((k * math.pi) / 4);
        p.line($mul(n, x), $mul(n, y), $mul(n, (x + (math.cos(a) * 0.1))), $mul(n, (y + (math.sin(a) * 0.1))), c, Math.max(1, Math.floor(n / 40)));
      }
    }
    p.rect(0, $mul(n, 0.55), n, $mul(n, 0.45), "#c4b496");
    for (let $19 = 0, $19e = 6; $19 < $19e; $19 += 1) {
      k = $19;
      p.rect($mul(n, (0.02 + (k * 0.17))), $mul(n, 0.49), $mul(n, 0.1), $mul(n, 0.07), "#c4b496");
    }
    p.rect($mul(n, 0.34), $mul(n, 0.66), $mul(n, 0.32), $mul(n, 0.34), "#3a2a1a");
    p.rect($mul(n, 0.36), $mul(n, 0.76), $mul(n, 0.3), $mul(n, 0.06), "#1a1a1a");
    p.disc($mul(n, 0.44), $mul(n, 0.88), $mul(n, 0.07), "#6a4a2a");
    p.rect($mul(n, 0.0), $mul(n, 0.95), n, $mul(n, 0.05), "#7a6a50");
    return null;
  });
  $M.draw_icon = draw_icon;
}
