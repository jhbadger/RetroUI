// Written by tools/port_grognard.py from the Python game cowpens: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $dict, $f, $fmt, $fmt1, $get, $max2, $modn, $mul, $n, $set, $sub, $super } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, STEP_VP, WEATHER, RISE, POST, HIDE, VOLLEYS, RALLY, WORN, TURN_ABOUT, _volleys, volleys_left, CAN_SUPPORT, ON_TURN, ON_ELIMINATE, COMBAT_SHIFTS, LEGEND, TERRAIN, MAP, ROADS, LABELS, OBJECTIVES, SUPPLY, _score, VICTORY, THRESHOLD, UNIT_TYPES, BRITISH, LEGION, HIGHLAND, ARTY, CONT, VIRGINIA, MILITIA, RIFLES, HORSE, unit, UNITS, Morgan, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  ai = $req("ai");
  hexgrid = $req("hexgrid");
  $M.ai = ai;
  $M.hexgrid = hexgrid;
  ID = "cowpens";
  $M.ID = ID;
  TITLE = "Cowpens";
  $M.TITLE = TITLE;
  SUBTITLE = "South Carolina, 17 January 1781";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["January 1781. Cornwallis has sent Banastre Tarleton, the most feared officer in the South, to destroy Daniel Morgan's little army before it can raise the back country against him. Tarleton has his British Legion, light infantry, the 7th and the 71st, two small guns, and a name for giving no quarter.", "Morgan has stopped at the Cowpens, an open pasture where drovers rest their cattle, with the Broad River six miles behind him and no way out. He means to fight there. All night he walks among the militia's fires: two volleys, boys, at the men with the epaulettes, and then fall back. Old Morgan will be there.", "Tarleton's men have marched since three in the morning. At sunrise they come out of the trees on the Green River road and see the riflemen in front, the militia behind them, and on the rise the Continentals of Maryland and Delaware. Tarleton forms his line at once and attacks."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "br", "name", "British", "adj", "British", "colour", "#b02a24", "ink", "#f4ecd8", "posture", "attack", "about", "Drive the militia off and break the Continentals on the rise before the Americans can get away. Don't spend the 71st too soon."]), $d(["id", "am", "name", "Americans", "adj", "American", "colour", "#2e4a86", "ink", "#f0e0b0", "posture", "defend", "about", "Let the riflemen and the militia fire their volleys and fall back to rally near Morgan; hold the rise with the Continentals; and keep Washington's horse out of sight until the British are worn out."])];
  $M.SIDES = SIDES;
  ORDER = ["am", "br"];
  $M.ORDER = ORDER;
  TURNS = 8;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m;
    m = ((7 * 60) + ((t - 1) * 10));
    return ["17 Jan 1781", $fmt("%d:%02d", [Math.floor(m / 60), $modn(m, 60)])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = true;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 2;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  STEP_VP = 1;
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "clear"]);
  $M.WEATHER = WEATHER;
  RISE = hexgrid.parse("0706");
  $M.RISE = RISE;
  POST = hexgrid.parse("0705");
  $M.POST = POST;
  HIDE = hexgrid.parse("0702");
  $M.HIDE = HIDE;
  VOLLEYS = 2;
  $M.VOLLEYS = VOLLEYS;
  RALLY = 2;
  $M.RALLY = RALLY;
  WORN = 5;
  $M.WORN = WORN;
  TURN_ABOUT = 6;
  $M.TURN_ABOUT = TURN_ABOUT;
  _volleys = (e) => {
    return e.flags.setdefault("volleys", $d([]));
  };
  $M._volleys = _volleys;
  volleys_left = (e, u) => {
    let n;
    n = _volleys(e).get(u.id, VOLLEYS);
    if ((e.side === "br")) {
      n = (n - ($b.int(u.fired) + $b.int(u.dfired)));
    } else {
      n = (n - $b.int(u.fired));
    }
    return $max2(0, n);
  };
  $M.volleys_left = volleys_left;
  CAN_SUPPORT = (e, u) => {
    if (!($T(u.type.get("volleys")))) {
      return true;
    }
    return (volleys_left(e, u) > 0);
  };
  $M.CAN_SUPPORT = CAN_SUPPORT;
  ON_TURN = (e, side) => {
    let v, morgan, foes, rallied, u, n;
    if ((side === "am")) {
      v = _volleys(e);
      morgan = e.units.get("morgan");
      foes = (($1) => {
        const $r = [];
        let x;
        for (const $2 of $1) {
          x = $2;
          $r.push(x.hex);
        }
        return $r;
      })(e.alive("br"));
      rallied = 0;
      for (const $3 of e.alive("am")) {
        u = $3;
        if (!($T(u.type.get("volleys")))) {
          continue;
        }
        n = ((v.get(u.id, VOLLEYS) - $b.int(u.fired)) - $b.int(u.dfired));
        if (($T(morgan) && $T($attr(morgan, "alive")) && (hexgrid.distance(u.hex, morgan.hex) <= RALLY) && (($4) => {
          let f;
          for (const $5 of $4) {
            f = $5;
            if (!((hexgrid.distance(u.hex, f) > 1))) return false;
          }
          return true;
        })(foes))) {
          if ((n < VOLLEYS)) {
            rallied = (rallied + 1);
          }
          n = VOLLEYS;
        }
        $set(v, u.id, Math.max(0, n));
      }
      if ((e.turn === 1)) {
        e.say("\"Two volleys, boys, at the men with the epaulettes!\"");
      } else if (rallied) {
        e.say($fmt("Morgan rides among the militia: %d compan%s load and form again.", [rallied, ((rallied > 1) ? "ies" : "y")]));
      }
    } else if ((e.turn === 1)) {
      e.say("Tarleton forms his line across the road and the drums beat the advance.");
    } else if ((e.turn === WORN)) {
      e.say("The British have marched since three in the morning. They are worn out.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "tarleton")) {
      e.say("Tarleton is down! The Legion scatters.");
    } else if ((u.id === "morgan")) {
      $set(e.flags, "morgan", true);
      e.say("Morgan has fallen! The militia lose heart.");
    } else if ((u.kind === "gun")) {
      e.say("A grasshopper is taken, its gunners dead around it.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if ((e.side === "br")) {
      if (($T(attackers) && (e.turn >= WORN))) {
        $n.append(out, [-1, "worn out"]);
      }
    } else {
      if (($b.len((($6) => {
        const $r = new $S();
        let u;
        for (const $7 of $6) {
          u = $7;
          $r.add(u.hex);
        }
        return $r;
      })(attackers)) >= 3)) {
        $n.append(out, [1, "surrounded"]);
      }
      if ($T(e.flags.get("morgan"))) {
        $n.append(out, [-1, "Morgan is down"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  LEGEND = $d(["p", "park", "m", "ravine"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Pasture", "colour", "#b4b47a", "ink", "#94945a", "edge", "#727240"]), "fields", $d(["name", "Winter grass", "colour", "#c0b880", "ink", "#9c9460", "edge", "#7a7244"]), "park", $d(["name", "Scattered trees", "colour", "#98a466", "ink", "#5e7240", "pattern", "trees", "edge", "#566234", "z", 4, "shift", 0, "open", true, "los", false, "move", $d(["foot", 1, "track", 1, "wheel", 2])]), "hills", $d(["name", "The rise", "colour", "#c4b27a", "ink", "#9a8656", "edge", "#7a6838", "shift", 0, "move", $d(["foot", 1, "track", 1, "wheel", 2])]), "ravine", $d(["name", "Wet ravine", "colour", "#7e9470", "ink", "#4a7a8a", "pattern", "marsh", "edge", "#3e6460", "z", 2, "shift", -1, "open", false, "los", true, "move", $d(["foot", 2, "track", null, "wheel", null])]), "woods", $d(["name", "Woods", "colour", "#5a7038", "ink", "#36501e"]), "forest", $d(["name", "Pine woods", "colour", "#3e5a2c", "ink", "#203a16"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["Ff.p..:..p.fF", "f.p..hhh..p.f", "m..p.hhh.p..m", "m.p.......p.m", "m..hhhhhhh..m", "mp.hhhhhhh.pm", "m.p.......p.m", "mp..p...p..pm", "m...p.p.p...m", "m.p.......p.m", "mp..p.p.p..pm", "m..p.....p..m", ".p..p...p..p.", "p..:...:...p."];
  $M.MAP = MAP;
  ROADS = [["road", ["1114", "0705", "0301"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0705", "The rise", "0602", "Second rise", "0301", "to Broad River", "1114", "Green River road", "0109", "Ravine", "1309", "Ravine"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0706", $dict($d(["name", "The rise", "vp", 6, "owner", "am"]), $d(["for", "br"])), "0705", $dict($d(["name", "Morgan's post", "vp", 3, "owner", "am"]), $d(["for", "br"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["br", $dict($d(["from", ["S"], "range", 14])), "am", $dict($d(["from", ["N"], "range", 14]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("British %d VP, Americans %d.", [e.vp("br"), e.vp("am")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("br"), e.vp("am"));
    if ((m >= (THRESHOLD + 8))) {
      return ["br", $fmt1("British victory. %s Morgan's army is destroyed and the back country is quiet.", _score(e))];
    }
    if ((m >= THRESHOLD)) {
      return ["br", $fmt1("British marginal victory. %s Morgan gets away over the Broad River with what he can save.", _score(e))];
    }
    if ((m > (THRESHOLD - 8))) {
      return ["am", $fmt1("American marginal victory. %s Tarleton draws off, and Morgan marches north with his prisoners.", _score(e))];
    }
    return ["am", $fmt1("American victory. %s Tarleton's army is caught between the Continentals and the horse and taken almost to a man.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 4;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["line", $d(["name", "Line infantry", "symbol", "infantry", "move", "foot"]), "light", $d(["name", "Light infantry", "symbol", "infantry", "move", "foot", "spot", 3]), "rifles", $d(["name", "Riflemen", "symbol", "infantry", "move", "foot", "support", true, "volleys", true, "zoc", false, "fate", "is ridden down"]), "militia", $d(["name", "Militia", "symbol", "infantry", "move", "foot", "support", true, "volleys", true, "fate", "scatters"]), "dragoons", $d(["name", "Dragoons", "symbol", "horse", "move", "track", "armor", true, "spot", 3, "sound", "hooves"]), "gun", $d(["name", "Grasshopper", "symbol", "artillery", "move", "wheel", "zoc", false, "support", true, "fate", "is taken"]), "hq", $d(["name", "Commander", "symbol", "hq", "move", "track", "zoc", false, "stack", 0])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  BRITISH = "#b02a24";
  $M.BRITISH = BRITISH;
  LEGION = "#2a5a3a";
  $M.LEGION = LEGION;
  HIGHLAND = "#a43a2e";
  $M.HIGHLAND = HIGHLAND;
  ARTY = "#3a3a5a";
  $M.ARTY = ARTY;
  CONT = "#2e4a86";
  $M.CONT = CONT;
  VIRGINIA = "#4a5e8a";
  $M.VIRGINIA = VIRGINIA;
  MILITIA = "#7a6a4a";
  $M.MILITIA = MILITIA;
  RIFLES = "#5e6a3a";
  $M.RIFLES = RIFLES;
  HORSE = "#e0d8c0";
  $M.HORSE = HORSE;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "II"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  UNITS = [$K(unit, null, ["rif1", "am", "rifles", 3, 2, 4, "0511", "McDowell's North Carolina riflemen", RIFLES, "Skirmishers"], {steps: 1, range: 2, name: "MCDWL", size: "I"}), $K(unit, null, ["rif2", "am", "rifles", 3, 2, 4, "0911", "Cunningham's Georgia riflemen", RIFLES, "Skirmishers"], {steps: 1, range: 2, name: "CNNGHM", size: "I"}), $K(unit, null, ["mil1", "am", "militia", 2, 2, 3, "0409", "South Carolina militia", MILITIA, "Pickens's militia"], {range: 1, name: "SC MIL"}), $K(unit, null, ["mil2", "am", "militia", 2, 2, 3, "0709", "Pickens's own men", MILITIA, "Pickens's militia"], {range: 1, name: "PICKNS"}), $K(unit, null, ["mil3", "am", "militia", 2, 2, 3, "1009", "North Carolina and Georgia militia", MILITIA, "Pickens's militia"], {range: 1, name: "NC MIL"}), $K(unit, null, ["va1", "am", "line", 4, 4, 3, "0506", "Virginia militia, old Continentals: Triplett's", VIRGINIA, "Howard's line"], {name: "TRPLT"}), $K(unit, null, ["md", "am", "line", 5, 4, 3, "0706", "The Maryland Continentals under Howard", CONT, "Howard's line"], {steps: 3, name: "MD", vp: 2, posture: ["attack", TURN_ABOUT]}), $K(unit, null, ["de", "am", "line", 5, 4, 3, "0806", "The Delaware Continentals under Kirkwood", CONT, "Howard's line"], {name: "DE", posture: ["attack", TURN_ABOUT]}), $K(unit, null, ["va2", "am", "line", 4, 4, 3, "1006", "Virginia militia, old Continentals: Tate's", VIRGINIA, "Howard's line"], {name: "TATE"}), $K(unit, null, ["wash", "am", "dragoons", 5, 3, 6, "0702", "William Washington's Continental dragoons", HORSE, "Washington's horse"], {name: "WASHTN", posture: ["attack", WORN]}), $K(unit, null, ["mccall", "am", "dragoons", 4, 2, 6, "0602", "McCall's mounted militia", HORSE, "Washington's horse"], {name: "MCCALL", posture: ["attack", WORN]}), $K(unit, null, ["morgan", "am", "hq", 0, 1, 5, "0705", "Daniel Morgan", CONT, "Morgan"], {steps: 1, vp: 4, size: "", name: "MORGAN"}), $K(unit, null, ["drag1", "br", "dragoons", 5, 3, 6, "0313", "British Legion dragoons", LEGION, "The Legion"], {name: "LEG DR"}), $K(unit, null, ["drag2", "br", "dragoons", 5, 3, 6, "1113", "British Legion dragoons", LEGION, "The Legion"], {name: "LEG DR"}), $K(unit, null, ["lgd17", "br", "dragoons", 4, 3, 6, "0714", "17th Light Dragoons", BRITISH, "The Legion"], {name: "17 LD", size: "I"}), $K(unit, null, ["light", "br", "light", 4, 3, 4, "0413", "Light infantry companies", BRITISH, "The line"], {name: "LIGHT"}), $K(unit, null, ["legion", "br", "line", 4, 3, 3, "0613", "British Legion infantry", LEGION, "The line"], {name: "LEG INF"}), $K(unit, null, ["fus7", "br", "line", 4, 3, 3, "0913", "7th Foot, the Fusiliers", BRITISH, "The line"], {steps: 3, name: "7TH"}), $K(unit, null, ["gun1", "br", "gun", 3, 1, 3, "0713", "A three-pounder", ARTY, "The guns"], {steps: 1, range: 2, vp: 2, name: "GUN 1", size: ""}), $K(unit, null, ["gun2", "br", "gun", 3, 1, 3, "0813", "A three-pounder", ARTY, "The guns"], {steps: 1, range: 2, vp: 2, name: "GUN 2", size: ""}), $K(unit, null, ["hl71", "br", "line", 5, 4, 3, "0814", "1st Battalion, 71st Highlanders (Fraser's)", HIGHLAND, "The reserve"], {steps: 3, name: "71ST", release: 3}), $K(unit, null, ["tarleton", "br", "dragoons", 3, 2, 6, "0714", "Banastre Tarleton", LEGION, "Tarleton"], {steps: 1, vp: 4, size: "", name: "TARLTN"})];
  $M.UNITS = UNITS;
  Morgan = $class("Morgan", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e, morgan, start;
      s = $super(Morgan, "score").call(self, u, h);
      e = self.e;
      if ((self.side === "am")) {
        morgan = e.units.get("morgan");
        if (($T(u.type.get("volleys")) && $T(morgan) && $T($attr(morgan, "alive")) && (volleys_left(e, u) === 0))) {
          s = (s - (Math.max(0, (hexgrid.distance(h, morgan.hex) - 1)) * 4));
        } else if (((u.kind === "line") && (e.turn < TURN_ABOUT))) {
          start = hexgrid.parse($get(u.spec, "hex"));
          s = $sub(s, $mul(hexgrid.distance(h, start), 3));
        } else if (((u.kind === "dragoons") && (e.turn < WORN))) {
          s = $sub(s, $mul(hexgrid.distance(h, HIDE), 4));
        } else if ((u.id === "morgan")) {
          s = $sub(s, $mul(hexgrid.distance(h, POST), 6));
        }
      } else if (((u.kind !== "gun") && (u.kind !== "hq"))) {
        s = $sub(s, $mul(hexgrid.distance(h, RISE), 1.2));
        if ((($8) => {
          let n;
          for (const $9 of $8) {
            n = $9;
            if ($T(e.at(n, "am"))) return true;
          }
          return false;
        })(hexgrid.neighbours(h))) {
          s = (s + 7);
        }
      }
      return s;
    },
  });
  $M.Morgan = Morgan;
  AI_CLASS = Morgan;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1c1a16", "panel", "#2c2820", "light", "#7c7058", "dark", "#080604", "accent", "#e8c878", "button", "#4e4634", "button_hi", "#9e9070", "button_lo", "#1c1a16", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE FIELD. The Americans move first. A cattle pasture with scattered trees, wet ravines on both flanks (no horses), and two low rises: the Continentals on the first, and Washington's horse out of sight behind the second. Units are seen within 2 hexes, 1 among the trees. Eight turns of ten minutes from seven in the morning.", "VOLLEYS. Riflemen (range 2) and militia (range 1) don't attack: like guns they fire into attacks and into the British attacks on anyone near them, and can't be hurt firing. Each has 2 volleys. At the start of the American turn, one within 2 hexes of Morgan and not next to a British unit loads again. Up to 2 fire into each British attack.", "THE TRAP. From 7:40 the British have been marching for nearly five hours, and attack a column worse. An American attack made from 3 hexes or more gains a column: surrounded. The 71st is held in reserve until turn 3. If Morgan falls, American attacks lose a column.", "WINNING. The British score the rise (6) and Morgan's post (3) if they hold them at the end, every American step destroyed, and Morgan 4 more. The Americans score every British step, Tarleton 4 more and each gun 2. The British must finish 4 ahead to win, 12 ahead for a clear victory; the Americans win clearly if they finish 4 or more ahead."];
  $M.HELP = HELP;
  ICON = "cowpens";
  $M.ICON = ICON;
  draw_icon = grognard.icon("cowpens")((p, n) => {
    let k, x;
    p.fill("#d4dce4");
    p.disc($mul(n, 0.5), $mul(n, 1.5), $mul(n, 0.95), "#b4b47a");
    p.rect(0, $mul(n, 0.82), n, $mul(n, 0.18), "#94945a");
    for (let $10 = 0, $10e = 5; $10 < $10e; $10 += 1) {
      k = $10;
      x = $mul(n, (0.16 + (k * 0.17)));
      p.rect($sub(x, $mul(n, 0.04)), $mul(n, 0.5), $mul(n, 0.08), $mul(n, 0.16), "#2e4a86");
      p.disc(x, $mul(n, 0.47), $mul(n, 0.04), "#e8d8b0");
      p.disc($add(x, $mul(n, 0.06)), $mul(n, 0.4), $mul(n, 0.06), "#f4f4f0");
    }
    p.line($mul(n, 0.08), $mul(n, 0.2), $mul(n, 0.08), $mul(n, 0.55), "#4a3420", Math.max(1, Math.floor(n / 48)));
    p.rect($mul(n, 0.08), $mul(n, 0.2), $mul(n, 0.18), $mul(n, 0.12), "#2e4a86");
    for (let $11 = 0, $11e = 13; $11 < $11e; $11 += 1) {
      k = $11;
      p.rect($mul(n, (0.09 + ($modn(k, 4) * 0.04))), $mul(n, (0.21 + (Math.floor(k / 4) * 0.03))), $mul(n, 0.015), $mul(n, 0.015), "#f4f4f0");
    }
    return null;
  });
  $M.draw_icon = draw_icon;
}
