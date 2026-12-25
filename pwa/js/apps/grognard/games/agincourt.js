// Written by tools/port_grognard.py from the Python game agincourt: change that instead.
import { $D, $K, $T, $add, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $in, $modn, $mul, $n, $set, $sub, $super } from "../py.js";
export default function ($req, $M) {
  let os, sys, grognard, ai, counters, hexgrid, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, FOG, DEFENSIVE_FIRE, COMBAT_SOUND, STEP_VP, CRT, WEATHER, BANNER, MAISONCELLE, PRESS, _in_mud, _stakes, COMBAT_SHIFTS, ON_TURN, ON_ELIMINATE, LEGEND, TERRAIN, MAP, HEXSIDES, RIVERS, ROADS, LABELS, OBJECTIVES, SUPPLY, _score, VICTORY, THRESHOLD, UNIT_TYPES, s_bow, s_cart, ENGLAND, KING, ARCHER, FRANCE, VANGUARD, MAIN, HORSE, REAR, PEASANT, unit, archers, maa, knights, UNITS, _line, Constable, AI_CLASS, PANELS, CHROME, FONT, HELP, ICON, draw_icon, tkinter;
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
  ID = "agincourt";
  $M.ID = ID;
  TITLE = "Agincourt";
  $M.TITLE = TITLE;
  SUBTITLE = "Saint Crispin's day, 25 October 1415";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["October 1415. Henry V has taken Harfleur at the mouth of the Seine, but the siege has cost him a third of his army in dead and sick. Against advice he marches the rest overland for Calais, nine thousand men with eight days' food.", "It takes them seventeen days. The French hold the fords of the Somme and drive them far upstream, and when they come north at last the whole army of France is across the road in front of them: the constable, the marshal, the dukes of Orléans, Bourbon and Alençon, and more men-at-arms than the English have men.", "It rains all night. In the morning the armies face each other across a ploughed field between two woods, the French on dry ground at the north end, waiting. At last Henry moves first: his line goes forward to bowshot, the archers hammer their stakes into the mud, and the first arrows fall on the French."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "fr", "name", "French", "adj", "French", "colour", "#2e4c9a", "ink", "#f0d860", "posture", "attack", "about", "Ride down the archers, then crush the English line under the weight of the vanguard and the main battle, take the king and loot his baggage at Maisoncelle."]), $d(["id", "en", "name", "English", "adj", "English", "colour", "#b8302a", "ink", "#f4ecd8", "posture", "defend", "about", "Stand behind the stakes and let the archers empty their sheaves into the French as they flounder through the mud. Keep the king alive and the line whole."])];
  $M.SIDES = SIDES;
  ORDER = ["fr", "en"];
  $M.ORDER = ORDER;
  TURNS = 8;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m, h;
    m = ((11 * 60) + ((t - 1) * 30));
    h = Math.floor(m / 60);
    return ["25 Oct 1415", $fmt("%d:%02d", [($modn((h - 1), 12) + 1), $modn(m, 60)])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 2;
  $M.STACK = STACK;
  FOG = false;
  $M.FOG = FOG;
  DEFENSIVE_FIRE = 3;
  $M.DEFENSIVE_FIRE = DEFENSIVE_FIRE;
  COMBAT_SOUND = "swords";
  $M.COMBAT_SOUND = COMBAT_SOUND;
  STEP_VP = $d(["fr", 2, "en", 1]);
  $M.STEP_VP = STEP_VP;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1"], "rows", [["A2", "A1", "A1", "EX", "EX", "DR", "D1R"], ["A1", "A1", "EX", "EX", "DR", "D1R", "D1R"], ["A1", "EX", "EX", "DR", "D1R", "D1R", "D2R"], ["A1", "EX", "DR", "D1R", "D1R", "D2R", "D2R"], ["EX", "DR", "D1R", "D1R", "D2R", "D2R", "DE"], ["DR", "D1R", "D1R", "D2R", "D2R", "DE", "DE"]]]);
  $M.CRT = CRT;
  WEATHER = $d([1, "overcast"]);
  $M.WEATHER = WEATHER;
  BANNER = hexgrid.parse("0808");
  $M.BANNER = BANNER;
  MAISONCELLE = hexgrid.parse("0813");
  $M.MAISONCELLE = MAISONCELLE;
  PRESS = 4;
  $M.PRESS = PRESS;
  _in_mud = (e, u) => {
    return ((u.hex != null) && (e.board.terrain_name(u.hex) === "mud"));
  };
  $M._in_mud = _in_mud;
  _stakes = (e, a, b) => {
    let side;
    side = e.board.river(a, b);
    return ($T(side) && $eq(side.get("name"), $get($get(HEXSIDES, "stakes"), "name")));
  };
  $M._stakes = _stakes;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out;
    out = [];
    if ((e.side === "fr")) {
      if ((($1) => {
        let u;
        for (const $2 of $1) {
          u = $2;
          if (($T(u.type.get("mounted")) && $T(_stakes(e, u.hex, target)))) return true;
        }
        return false;
      })(attackers)) {
        $n.append(out, [-1, "horses on the stakes"]);
      }
      if (($b.len(attackers) >= PRESS)) {
        $n.append(out, [-1, "the press"]);
      }
      if (($T(attackers) && (($3) => {
        let u;
        for (const $4 of $3) {
          u = $4;
          if (!(((u.kind === "maa") && $T(u.moved) && $T(_in_mud(e, u))))) return false;
        }
        return true;
      })(attackers))) {
        $n.append(out, [-1, "winded in the mud"]);
      }
      if ($T(e.flags.get("albret"))) {
        $n.append(out, [-1, "the constable is dead"]);
      }
    } else {
      if ((!$T(attackers) && $T(support) && (e.board.terrain_name(target) === "mud"))) {
        $n.append(out, [1, "floundering in the mud"]);
      }
      if ($T(e.flags.get("henry"))) {
        $n.append(out, [-1, "the king is down"]);
      }
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  ON_TURN = (e, side) => {
    if ((side === "fr")) {
      if ((e.turn === 1)) {
        e.say("The arrows fall. The French horse on the wings spur forward to ride the archers down.");
      } else if ((e.turn === 3)) {
        e.say("The main battle comes on behind the vanguard, into the same narrow field.");
      } else if ((e.turn === 6)) {
        e.say("The rearguard mounts. The counts of Marle and Fauquembergues rally what they can for one last charge.");
      }
    } else if ((e.turn === 1)) {
      e.say("\"Now strike!\" Sir Thomas Erpingham throws his baton in the air, and the archers loose.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  ON_ELIMINATE = (e, u, where) => {
    if ((u.id === "henry")) {
      $set(e.flags, "henry", true);
      e.say("The king is down! The crown is struck from his helmet, and the English waver.");
    } else if ((u.id === "york")) {
      e.say("The Duke of York is killed, crushed in the press.");
    } else if ((u.id === "albret")) {
      $set(e.flags, "albret", true);
      e.say("Charles d'Albret, Constable of France, is killed. The French have no one to give orders.");
    } else if ((u.id === "alencon")) {
      e.say("The Duke of Alençon falls, after striking at the king himself.");
    } else if ((u.id === "baggage")) {
      e.say("The baggage at Maisoncelle is plundered! Fearing a new attack, Henry orders the prisoners killed.");
    }
    return null;
  };
  $M.ON_ELIMINATE = ON_ELIMINATE;
  LEGEND = $d(["p", "mud"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["clear", $d(["name", "Stubble", "colour", "#b0ac6a", "ink", "#8e8a4a", "edge", "#6e6a34"]), "fields", $d(["name", "Wet grass", "colour", "#9cb06a", "ink", "#7a8e4a", "edge", "#5a6e34"]), "mud", $d(["name", "Ploughed mud", "colour", "#8a7250", "ink", "#6a5236", "pattern", "fields", "edge", "#4a3a24", "z", 1, "shift", 0, "open", true, "los", true, "move", $d(["foot", 2, "track", 3, "wheel", 4])]), "woods", $d(["name", "Edge of the wood", "colour", "#5a7238", "ink", "#38501e", "edge", "#203a12"]), "forest", $d(["name", "Woods", "colour", "#3a5228", "ink", "#203818", "edge", "#10240a"]), "town", $d(["name", "Village", "colour", "#b8a888", "ink", "#8a4a2e"])]);
  $M.TERRAIN = TERRAIN;
  MAP = ["F.:..:...:..:.F", "Ft.:..:..:..:.F", "Fff..:.....:.tF", "FFf.ppppppp.fFF", "FFf.ppppppp.fFF", "FFFfpppppppfFFF", "FFFfpppppppfFFF", "FFFFfpppppfFFFF", "FFFFf.ppp.fFFFF", "FFFf.:...:.fFFF", "FFf.:..:..:..fF", "Ff.:..:...:..fF", "f..:..:t:..:..f", "f.:..:.:.:..:.f"];
  $M.MAP = MAP;
  HEXSIDES = $d(["stakes", $d(["name", "Stakes", "colour", "#3a2410", "width", 2, "posts", true, "cost", $d(["foot", 1, "track", 4, "wheel", null]), "halve", false, "shift", -1])]);
  $M.HEXSIDES = HEXSIDES;
  RIVERS = [["stakes", ["0509:N,NW", "0709:N", "0909:N", "1109:N,NE"]]];
  $M.RIVERS = RIVERS;
  ROADS = [["road", ["0814", "0801"]], ["trail", ["0202", "0503"]], ["trail", ["1403", "1103"]]];
  $M.ROADS = ROADS;
  LABELS = $d(["0801", "Calais road", "0202", "Azincourt", "1403", "Tramecourt", "0813", "Maisoncelle", "0806", "The ploughed field", "0205", "Wood of Azincourt", "1405", "Wood of Tramecourt"]);
  $M.LABELS = LABELS;
  OBJECTIVES = $d(["0808", $dict($d(["name", "The king's banner", "vp", 6, "owner", "en", "stand", true]), $d(["for", "fr"])), "0813", $dict($d(["name", "Maisoncelle", "vp", 4, "owner", "en"]), $d(["for", "fr"]))]);
  $M.OBJECTIVES = OBJECTIVES;
  SUPPLY = $d(["fr", $dict($d(["from", ["N"], "range", 14])), "en", $dict($d(["from", ["S"], "range", 12]))]);
  $M.SUPPLY = SUPPLY;
  _score = (e) => {
    return $fmt("French %d VP, English %d.", [e.vp("fr"), e.vp("en")]);
  };
  $M._score = _score;
  VICTORY = (e) => {
    let m;
    m = $sub(e.vp("fr"), e.vp("en"));
    if ((m >= (THRESHOLD + 10))) {
      return ["fr", $fmt1("French victory. %s The English line is broken, and the king of England is a prisoner.", _score(e))];
    }
    if ((m >= THRESHOLD)) {
      return ["fr", $fmt1("French marginal victory. %s The English are thrown back on Maisoncelle, and will never see Calais.", _score(e))];
    }
    if ((m > (THRESHOLD - 12))) {
      return ["en", $fmt1("English marginal victory. %s The French draw off into the dusk, and the road to Calais is open.", _score(e))];
    }
    return ["en", $fmt1("English victory. %s The flower of French chivalry lies in heaps in the mud, and the heralds name it the battle of Agincourt.", _score(e))];
  };
  $M.VICTORY = VICTORY;
  THRESHOLD = 10;
  $M.THRESHOLD = THRESHOLD;
  UNIT_TYPES = $d(["maa", $d(["name", "Men-at-arms on foot", "symbol", "infantry", "move", "foot", "at", true, "fate", "is cut down"]), "longbow", $d(["name", "Longbowmen", "symbol", "bow", "move", "foot", "zoc", true, "support", true, "fight", "bow", "fate", "is overrun"]), "knight", $d(["name", "Mounted men-at-arms", "symbol", "horse", "move", "track", "armor", true, "mounted", true, "spot", 3, "sound", "hooves", "fate", "is shot down"]), "raiders", $d(["name", "Raiders", "symbol", "infantry", "move", "foot", "fate", "is driven off"]), "baggage", $d(["name", "Baggage", "symbol", "cart", "move", "wheel", "zoc", false, "fate", "is plundered"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  s_bow = grognard.symbol("bow")((p, x, y, w, h, c) => {
    let cx, cy, r, i, dx;
    { const $5 = $add(x, $mul(w, 0.4)), $6 = (y + ((h - 1) / 2));
      cx = $5;
      cy = $6;
    }
    r = Math.max(2, (Math.floor(h / 2) - 1));
    p.line(cx, (cy - r), cx, (cy + r), c);
    for (let $7 = 0, $7e = (r + 1); $7 < $7e; $7 += 1) {
      i = $7;
      dx = Math.trunc($b.round((Math.pow(((r * r) - (i * i)), 0.5) * 0.7)));
      p.set((cx + dx), (cy - i), c);
      p.set((cx + dx), (cy + i), c);
    }
    p.line((cx - 1), cy, ($add(x, w) - 1), cy, c);
    return null;
  });
  $M.s_bow = s_bow;
  s_cart = grognard.symbol("cart")((p, x, y, w, h, c) => {
    let base, r;
    base = ($add(y, h) - 3);
    p.line((x + 1), (base - Math.floor(h / 3)), ($add(x, w) - 2), (base - Math.floor(h / 3)), c);
    p.line((x + 1), (base - Math.floor(h / 3)), (x + 1), base, c);
    p.line(($add(x, w) - 2), (base - Math.floor(h / 3)), ($add(x, w) - 2), base, c);
    p.line((x + 1), base, ($add(x, w) - 2), base, c);
    r = Math.max(1.5, (h / 6));
    p.oval($add(x, $mul(w, 0.3)), (base + 1), r, r, c);
    p.oval($add(x, $mul(w, 0.7)), (base + 1), r, r, c);
    return null;
  });
  $M.s_cart = s_cart;
  $set(counters.PICTURES, "bow", ["...#.......", "...##......", "...#.#.....", "##########.", "...#.#.....", "...##......", "...#.......", "..........."]);
  $set(counters.PICTURES, "cart", ["...........", "...........", "#########..", "#.......#..", "#########..", ".##...##...", "#..#.#..#..", ".##...##..."]);
  ENGLAND = "#b8302a";
  $M.ENGLAND = ENGLAND;
  KING = "#c8402e";
  $M.KING = KING;
  ARCHER = "#c06a4a";
  $M.ARCHER = ARCHER;
  FRANCE = "#2e4c9a";
  $M.FRANCE = FRANCE;
  VANGUARD = "#3a5aa8";
  $M.VANGUARD = VANGUARD;
  MAIN = "#4a64a0";
  $M.MAIN = MAIN;
  HORSE = "#5a6eb0";
  $M.HORSE = HORSE;
  REAR = "#6a78a8";
  $M.REAR = REAR;
  PEASANT = "#8a8070";
  $M.PEASANT = PEASANT;
  unit = $f((uid, side, kind, a, d, m, hx, long, colour, formation, steps = 2, kw = new $D()) => {
    let spec;
    spec = $d(["id", uid, "name", $n.pop(kw, "name", $n.upper(uid)), "side", side, "type", kind, "size", $n.pop(kw, "size", "III"), "a", a, "d", d, "m", m, "steps", steps, "hex", hx, "long", long, "colour", colour, "formation", formation]);
    spec.update(kw);
    return spec;
  }, ["uid", "side", "kind", "a", "d", "m", "hx", "long", "colour", "formation", "steps"], true);
  $M.unit = unit;
  archers = (n, hx, formation) => {
    return $K(unit, null, [$fmt1("arch%d", n), "en", "longbow", 5, 3, 3, hx, "Longbowmen with stakes, mallets and swords", ARCHER, formation], {range: 2, name: $fmt1("ARCH %d", n)});
  };
  $M.archers = archers;
  maa = $f((uid, a, d, hx, long, colour, formation, name, kw = new $D()) => {
    let side;
    side = ($in(colour, [ENGLAND, KING]) ? "en" : "fr");
    return $K(unit, null, [uid, side, "maa", a, d, $n.pop(kw, "m", ((side === "fr") ? 4 : 3)), hx, long, colour, formation], {steps: $n.pop(kw, "steps", 3), name: name}, kw);
  }, ["uid", "a", "d", "hx", "long", "colour", "formation", "name"], true);
  $M.maa = maa;
  knights = $f((uid, a, hx, long, colour, formation, name, kw = new $D()) => {
    return $K(unit, null, [uid, "fr", "knight", a, 3, 5, hx, long, colour, formation], {name: name}, kw);
  }, ["uid", "a", "hx", "long", "colour", "formation", "name"], true);
  $M.knights = knights;
  UNITS = [$K(maa, null, ["henry", 5, 6, "0808", "King Henry V and his household", KING, "The main battle", "HENRY"], {vp: 8, size: "X"}), $K(maa, null, ["glouc", 4, 5, "0808", "Humphrey, Duke of Gloucester", ENGLAND, "The main battle", "GLOUC"], {vp: 2, steps: 2}), maa("camoys", 4, 5, "0608", "Lord Camoys and the rearguard", ENGLAND, "The rearguard", "CAMOYS"), $K(maa, null, ["york", 4, 5, "1008", "Edward, Duke of York, and the vanguard", ENGLAND, "The vanguard", "YORK"], {vp: 3}), archers(1, "0509", "Archers of the left wing"), archers(2, "0509", "Archers of the left wing"), archers(3, "0709", "Archers of the centre"), archers(4, "0909", "Archers of the centre"), archers(5, "1109", "Archers of the right wing"), archers(6, "1109", "Archers of the right wing"), $K(unit, null, ["baggage", "en", "baggage", 0, 1, 2, "0813", "The baggage, the pages and the sick", KING, "The baggage"], {steps: 1, vp: 4, size: "", name: "CARTS"}), $K(maa, null, ["bourbon", 6, 4, "0603", "John, Duke of Bourbon", VANGUARD, "The vanguard", "BOURBN"], {vp: 3}), $K(maa, null, ["albret", 6, 4, "0703", "Charles d'Albret, Constable of France", VANGUARD, "The vanguard", "ALBRET"], {vp: 3}), $K(maa, null, ["bouci", 6, 4, "0803", "Marshal Boucicaut", VANGUARD, "The vanguard", "BOUCI"], {vp: 3}), $K(maa, null, ["orleans", 6, 4, "0903", "Charles, Duke of Orléans", VANGUARD, "The vanguard", "ORLNS"], {vp: 3}), maa("eu", 6, 4, "1003", "Charles, Count of Eu", VANGUARD, "The vanguard", "EU"), knights("clignet", 6, "0404", "Clignet de Brabant's horse", HORSE, "The wings", "CLIGNT"), knights("vendome", 6, "1204", "The Count of Vendôme's horse", HORSE, "The wings", "VENDME"), $K(maa, null, ["alencon", 5, 4, "0702", "John, Duke of Alençon", MAIN, "The main battle", "ALENCN"], {vp: 3, release: 3}), $K(maa, null, ["bar", 5, 4, "0802", "Edward, Duke of Bar", MAIN, "The main battle", "BAR"], {vp: 2, release: 3}), $K(maa, null, ["nevers", 5, 4, "0902", "Philip, Count of Nevers", MAIN, "The main battle", "NEVERS"], {release: 3}), $K(maa, null, ["brabant", 5, 4, null, "Antony, Duke of Brabant, late, in a herald's tabard", MAIN, "The main battle", "BRABNT"], {vp: 2, steps: 2, arrive: 5, at: ["0801", "0701", "0901"]}), $K(knights, null, ["marle", 5, "0601", "The Count of Marle", REAR, "The rearguard", "MARLE"], {release: 6}), $K(knights, null, ["dammartin", 5, "1001", "The Count of Dammartin", REAR, "The rearguard", "DAMMTN"], {release: 6}), $K(unit, null, ["ysembart", "fr", "raiders", 3, 2, 5, null, "Ysembart d'Azincourt and the peasants of the village", PEASANT, "Raiders"], {steps: 1, arrive: 4, at: ["0114", "0113", "0214"], name: "YSMBRT", size: "II"})];
  $M.UNITS = UNITS;
  _line = (e, h) => {
    return (($8) => {
      let u;
      for (const $9 of $8) {
        u = $9;
        if (!((u.side === "en"))) continue;
        if (($T(u.spec.get("hex")) && $eq(hexgrid.parse($get(u.spec, "hex")), h))) return true;
      }
      return false;
    })(e.units.values());
  };
  $M._line = _line;
  Constable = $class("Constable", ai.AI, {
    score: function (u, h) {
      const self = this;
      let s, e;
      s = $super(Constable, "score").call(self, u, h);
      e = self.e;
      if ((self.side === "en")) {
        if (($T(u.spec.get("hex")) && $eq(hexgrid.parse($get(u.spec, "hex")), h))) {
          s = (s + 6);
        } else if ($T(_line(e, h))) {
          s = (s + 3);
        }
      } else if ((!$T(u.supports) && (u.kind !== "raiders"))) {
        s = $sub(s, $mul(hexgrid.distance(h, BANNER), 0.8));
        if ((($10) => {
          let n;
          for (const $11 of $10) {
            n = $11;
            if ($T(e.at(n, "en"))) return true;
          }
          return false;
        })(hexgrid.neighbours(h))) {
          s = (s + 5);
        }
      }
      return s;
    },
  });
  $M.Constable = Constable;
  AI_CLASS = Constable;
  $M.AI_CLASS = AI_CLASS;
  PANELS = $d(["right", ["date", "weather", "victory", "objectives", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#1a1c22", "panel", "#2a2e38", "light", "#7a7e8e", "dark", "#08080c", "accent", "#e8c860", "button", "#464c60", "button_hi", "#9098b0", "button_lo", "#1a1c22", "red", "#b03020"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  HELP = ["THE FIELD. The French move first. The field is ploughed and soaked with rain: mud costs 2 to cross (3 for horses). The woods of Azincourt and Tramecourt close in toward the English, so the French can't go round. Eight turns of half an hour, from 11 in the morning; both armies are in full view. Round the king's banner the English never give ground: driven back, they lose a step instead.", "THE ARCHERS shoot from 2 hexes and can't be hurt doing it, and gain a column shooting at men floundering in the mud. Up to 3 of them shoot into every French attack, adding their strength to the defence. Sharpened stakes guard the front of each body of archers: an attack made across them loses a column, and horsemen lose another (and pay 4 to cross).", "THE FRENCH. The vanguard and the horse on its wings go forward at once; the main battle is held until turn 3 and the mounted rearguard until turn 6, and the Duke of Brabant arrives late on turn 5. An attack by 4 units or more loses a column (the press), and so does an attack by men-at-arms who have all moved this turn and stand in the mud (winded). On turn 4 Ysembart d'Azincourt and his peasants come out of the woods in the south-west to plunder the baggage at Maisoncelle.", "WINNING. The French score 2 for every English step destroyed, the king's banner (6) and Maisoncelle (4) if they hold them at the end, King Henry 8 more, York 3, Gloucester 2 and the baggage 4. The English score every French step and each great lord (3, or 2). The French must finish 10 ahead to win, 20 for a clear victory; the English win clearly if they finish 2 or more ahead. If the king falls the English attack a column worse; if the constable does, the French."];
  $M.HELP = HELP;
  ICON = "agincourt";
  $M.ICON = ICON;
  draw_icon = grognard.icon("agincourt")((p, n) => {
    let k, x, y, s;
    p.fill("#c4c8cc");
    p.rect(0, $mul(n, 0.62), n, $mul(n, 0.38), "#7a6448");
    p.rect(0, $mul(n, 0.78), n, $mul(n, 0.22), "#5e4a34");
    for (let $12 = 0, $12e = 6; $12 < $12e; $12 += 1) {
      k = $12;
      x = $mul(n, (0.1 + (k * 0.16)));
      p.line(x, $mul(n, 0.85), $add(x, $mul(n, 0.08)), $mul(n, 0.6), "#c8a878", Math.max(1, Math.floor(n / 32)));
    }
    for (let $13 = 0, $13e = 9; $13 < $13e; $13 += 1) {
      k = $13;
      x = $mul(n, (0.06 + (k * 0.11)));
      y = $mul(n, (0.1 + ($modn((k * 37), 5) * 0.06)));
      for (let $14 = 0, $14e = 6; $14 < $14e; $14 += 1) {
        s = $14;
        p.rect($add(x, $mul($mul(s, n), 0.014)), $add(y, $mul($mul(s, n), 0.02)), $mul(n, 0.018), $mul(n, 0.018), "#2a2018");
      }
    }
    p.rect($mul(n, 0.06), $mul(n, 0.48), $mul(n, 0.1), $mul(n, 0.12), "#2e4c9a");
    p.rect($mul(n, 0.84), $mul(n, 0.48), $mul(n, 0.1), $mul(n, 0.12), "#b8302a");
    return null;
  });
  $M.draw_icon = draw_icon;
}
