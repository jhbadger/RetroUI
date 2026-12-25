// Written by tools/port_grognard.py from the Python game trafalgar: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $eq, $f, $fmt, $fmt1, $get, $getattr, $in, $modn, $mul, $n, $set, $slice, $u } from "../py.js";
export default function ($req, $M) {
  let math, os, sys, grognard, hexgrid, rgb, panel, fit, ch, ID, TITLE, SUBTITLE, INTRO, SIDES, ORDER, TURNS, TURN_NAME, STACK, ZOC, FOG, STEP_VP, WEATHER, WEATHER_TYPES, WIND, SAILING, ENTER_COST, CRT, COMBAT_SHIFTS, ON_END_TURN, ON_TURN, COLS, ROWS, LEGEND, TERRAIN, MAP, LABELS, LINE, line_hexes, UNIT_TYPES, GB, GB_FLAG, FR, SP, RATES, ship, VAN_TURN, COMBINED, WEATHER_COLUMN, LEE_COLUMN, _units, UNITS, struck, VICTORY, Wind, s_ship, PANELS, CHROME, FONT, ZOOM, STYLE, HELP, ICON, draw_icon, tkinter;
  math = $req("math");
  $M.math = math;
  $M.os = os;
  $M.sys = sys;
  grognard = $req("grognard");
  $M.grognard = grognard;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  panel = $req("widgets").panel;
  fit = $req("widgets").fit;
  ch = $req("widgets").ch;
  $M.panel = panel;
  $M.fit = fit;
  $M.ch = ch;
  ID = "trafalgar";
  $M.ID = ID;
  TITLE = "Trafalgar";
  $M.TITLE = TITLE;
  SUBTITLE = "Nelson's last battle, 21 October 1805";
  $M.SUBTITLE = SUBTITLE;
  INTRO = ["October 1805. For two years the British have hunted the French fleet across the Atlantic and back. Now Admiral Villeneuve, with eighteen French and fifteen Spanish ships of the line, has come out of Cádiz, and Vice-Admiral Lord Nelson has caught him at sea off Cape Trafalgar.", "The wind is light, from the west, and a long swell is rolling in. Villeneuve has turned his fleet back north towards Cádiz; his line has sagged into a ragged crescent five miles long, the ships bunched two and three abreast in places, gaps in others.", "Nelson does not form a line of his own. His 27 ships come down before the wind in two columns, his own and Collingwood's, to cut the enemy line in two places and overwhelm its centre and rear before the van can turn back to help. The leading ships must sail into the enemy's broadsides for half an hour without firing a shot. At a quarter to twelve the Victory hoists a signal: England expects that every man will do his duty."];
  $M.INTRO = INTRO;
  SIDES = [$d(["id", "gb", "name", "British", "adj", "British", "colour", "#c8b070", "ink", "#101010", "posture", "attack", "singular", false, "about", "Break the enemy line, rake its ships as you pass, and take as many as you can before dark."]), $d(["id", "cf", "name", "Combined Fleet", "adj", "Combined", "colour", "#4a6ab0", "ink", "#f8f8f8", "posture", "defend", "singular", true, "about", "Hold together, make the British pay for every ship, and bring the van back south into the fight."])];
  $M.SIDES = SIDES;
  ORDER = ["gb", "cf"];
  $M.ORDER = ORDER;
  TURNS = 13;
  $M.TURNS = TURNS;
  TURN_NAME = (t) => {
    let m, h;
    m = (((11 * 60) + 30) + ((t - 1) * 30));
    h = Math.floor(m / 60);
    return ["21 Oct 1805", $fmt("%d:%02d %s", [($modn((h - 1), 12) + 1), $modn(m, 60), ((h < 12) ? "AM" : "PM")])];
  };
  $M.TURN_NAME = TURN_NAME;
  STACK = 1;
  $M.STACK = STACK;
  ZOC = false;
  $M.ZOC = ZOC;
  FOG = false;
  $M.FOG = FOG;
  STEP_VP = 0;
  $M.STEP_VP = STEP_VP;
  WEATHER = $d([1, "light", 10, "swell"]);
  $M.WEATHER = WEATHER;
  WEATHER_TYPES = $d(["light", $d(["name", "Light airs", "icon", "cloud", "air", false]), "swell", $d(["name", "Swell rising", "icon", "rain", "air", false, "move", 1.5])]);
  $M.WEATHER_TYPES = WEATHER_TYPES;
  WIND = "W";
  $M.WIND = WIND;
  SAILING = $d(["NE", 1, "SE", 1, "N", 1.5, "S", 1.5, "NW", null, "SW", null]);
  $M.SAILING = SAILING;
  ENTER_COST = (e, unit, a, b, c) => {
    let k;
    if (($getattr(unit, "move_class", null) !== "sail")) {
      return c;
    }
    k = $get(SAILING, $get(hexgrid.DIR_NAMES, hexgrid.direction(a, b)));
    return ((k == null) ? null : $mul(c, k));
  };
  $M.ENTER_COST = ENTER_COST;
  CRT = $d(["columns", ["1:3", "1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1"], "rows", [["A1", "A1", "A1", "EX", "EX", "D1", "D1"], ["A1", "A1", "-", "-", "D1", "D1", "D2"], ["-", "-", "-", "D1", "D1", "D1", "D2"], ["-", "-", "D1", "D1", "D1", "D2", "D2"], ["-", "D1", "D1", "D1", "D2", "D2", "D2"], ["D1", "D1", "D1", "D2", "D2", "D2", "DE"]]]);
  $M.CRT = CRT;
  COMBAT_SHIFTS = (e, target, attackers, support) => {
    let out, defenders, ahead;
    out = [];
    defenders = (($1) => {
      const $r = [];
      let u;
      for (const $2 of $1) {
        u = $2;
        if (!(!$eq(u.side, e.side))) continue;
        $r.push(u);
      }
      return $r;
    })(e.at(target));
    if (!$T(defenders)) {
      return out;
    }
    if ((e.side === "gb")) {
      ahead = new $S([hexgrid.neighbour(target, 0), hexgrid.neighbour(target, 3)]);
      if ((($3) => {
        let u;
        for (const $4 of $3) {
          u = $4;
          if ($in(u.hex, ahead)) return true;
        }
        return false;
      })(attackers)) {
        $n.append(out, [1, "raking"]);
      }
    } else if (!((($5) => {
      let u;
      for (const $6 of $5) {
        u = $6;
        if ($T(u.attacked)) return true;
      }
      return false;
    })(defenders))) {
      $n.append(out, [1, "bow-on"]);
    }
    return out;
  };
  $M.COMBAT_SHIFTS = COMBAT_SHIFTS;
  ON_END_TURN = (e) => {
    let v;
    v = $get(e.units, "victory");
    if (($T($attr(v, "alive")) && $T(v.attacked) && !($T(e.flags.get("nelson"))) && (e.rng.random() < 0.5))) {
      $set(e.flags, "nelson", e.turn);
      e.say("A marksman in the enemy tops shoots Nelson on the Victory's quarterdeck. He is carried below; Hardy fights on.");
    }
    return null;
  };
  $M.ON_END_TURN = ON_END_TURN;
  ON_TURN = (e, side) => {
    if (((e.turn === 1) && (side === "gb"))) {
      e.say("The Victory signals: England expects that every man will do his duty.");
    }
    if (((e.turn === VAN_TURN) && (side === "cf"))) {
      e.say("Villeneuve signals the van to come about and join the battle.");
    }
    return null;
  };
  $M.ON_TURN = ON_TURN;
  { const $7 = 37, $8 = 31;
    COLS = $7;
    ROWS = $8;
  }
  $M.COLS = COLS;
  $M.ROWS = ROWS;
  LEGEND = $d([".", "sea"]);
  $M.LEGEND = LEGEND;
  TERRAIN = $d(["sea", $d(["name", "Sea", "colour", "#3a6a9a", "ink", "#5a8abc", "pattern", "water", "edge", "#24486e", "z", 0, "shift", 0, "move", $d(["sail", 1]), "open", true, "los", true])]);
  $M.TERRAIN = TERRAIN;
  MAP = $mul([$mul(".", COLS)], ROWS);
  $M.MAP = MAP;
  LABELS = $d(["1801", "to Cádiz", "3330", "to Cape Trafalgar"]);
  $M.LABELS = LABELS;
  LINE = [1, 2, 0, 2, 1, 0, 2, 2, 0, 1, 2, 0, 2, 1, 0, 2, 2, 0, 1, 2, 0, 2, 2, 0, 1, 2, 0, 2, 1];
  $M.LINE = LINE;
  line_hexes = () => {
    let out, k, n, c, j;
    out = [];
    { let $9n = 0; for (const $9 of LINE) {
      k = $9n++;
      n = $9;
      c = (21 + $b.round((2 * math.sin(((math.pi * k) / ($b.len(LINE) - 1))))));
      for (let $10 = 0, $10e = n; $10 < $10e; $10 += 1) {
        j = $10;
        $n.append(out, hexgrid.hid([(c + j), (k + 1)]));
      }
    } }
    return out;
  };
  $M.line_hexes = line_hexes;
  UNIT_TYPES = $d(["ship", $d(["name", "Ship of the line", "symbol", "ship", "move", "sail", "zoc", false, "fate", "strikes her colours"])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  GB = "#c8b070";
  $M.GB = GB;
  GB_FLAG = "#e0c880";
  $M.GB_FLAG = GB_FLAG;
  FR = "#4a6ab0";
  $M.FR = FR;
  SP = "#b84a3a";
  $M.SP = SP;
  RATES = $d(["gb", $d([64, [3, 4, 2, 4], 74, [4, 4, 3, 4], 80, [5, 5, 3, 4], 98, [5, 6, 4, 6], 100, [6, 6, 4, 6]]), "fr", $d([74, [3, 3, 4, 4], 80, [4, 4, 4, 4]]), "sp", $d([64, [2, 2, 3, 4], 74, [2, 3, 4, 4], 80, [3, 4, 4, 4], 100, [4, 5, 5, 6], 112, [5, 5, 5, 6], 136, [6, 6, 6, 8]])]);
  $M.RATES = RATES;
  ship = $f((uid, nation, guns, hx, long, name = null, flag = null, kw = new $D()) => {
    let a, d, steps, vp, side, colour, spec;
    {
      const $11 = $get($get(RATES, nation), guns);
      const $12 = $u($11);
      a = $12[0];
      d = $12[1];
      steps = $12[2];
      vp = $12[3];
    }
    side = ((nation === "gb") ? "gb" : "cf");
    colour = $get($d(["gb", ($T(flag) ? GB_FLAG : GB), "fr", FR, "sp", SP]), nation);
    spec = $d(["id", uid, "name", ($T(name) ? name : $slice($n.upper(uid), null, 6)), "side", side, "type", "ship", "size", "", "a", a, "d", d, "m", ((side === "gb") ? 3 : 1), "steps", steps, "hex", hx, "colour", colour, "vp", (vp + ($T(flag) ? 2 : 0)), "long", $fmt("%s (%d guns)%s", [long, guns, ($T(flag) ? (", " + flag) : "")])]);
    spec.update(kw);
    return spec;
  }, ["uid", "nation", "guns", "hx", "long", "name", "flag"], true);
  $M.ship = ship;
  VAN_TURN = 5;
  $M.VAN_TURN = VAN_TURN;
  COMBINED = [["neptuno", "sp", 80, "Neptuno"], ["scipion", "fr", 74, "Scipion"], ["intrepide", "fr", 74, "Intrépide"], ["formidable", "fr", 80, "Formidable", "Dumanoir's flagship"], ["duguay", "fr", 74, "Duguay-Trouin"], ["montblanc", "fr", 74, "Mont-Blanc"], ["rayo", "sp", 100, "Rayo"], ["sanfran", "sp", 74, "San Francisco de Asís"], ["sanagustin", "sp", 74, "San Agustín"], ["heros", "fr", 74, "Héros"], ["trinidad", "sp", 136, "Santísima Trinidad"], ["bucentaure", "fr", 80, "Bucentaure", "Villeneuve's flagship"], ["neptune", "fr", 80, "Neptune"], ["redoutable", "fr", 74, "Redoutable"], ["sanleandro", "sp", 64, "San Leandro"], ["sanjusto", "sp", 74, "San Justo"], ["indomptable", "fr", 80, "Indomptable"], ["santaana", "sp", 112, "Santa Ana", "Álava's flagship"], ["fougueux", "fr", 74, "Fougueux"], ["monarca", "sp", 74, "Monarca"], ["pluton", "fr", 74, "Pluton"], ["algesiras", "fr", 74, "Algésiras", "Magon's flagship"], ["bahama", "sp", 74, "Bahama"], ["aigle", "fr", 74, "Aigle"], ["swiftsurefr", "fr", 74, "Swiftsure", null, "SWIFTF"], ["argonaute", "fr", 74, "Argonaute"], ["montanes", "sp", 74, "Montañés"], ["argonauta", "sp", 80, "Argonauta"], ["berwick", "fr", 74, "Berwick"], ["nepomuceno", "sp", 74, "San Juan Nepomuceno"], ["sanildef", "sp", 74, "San Ildefonso"], ["achillefr", "fr", 74, "Achille", null, "ACHILF"], ["principe", "sp", 112, "Príncipe de Asturias", "Gravina's flagship"]];
  $M.COMBINED = COMBINED;
  WEATHER_COLUMN = [["victory", 100, "Victory", "Nelson's flagship"], ["temeraire", 98, "Temeraire"], ["neptunegb", 98, "Neptune", null, "NEPTUN"], ["leviathan", 74, "Leviathan"], ["conqueror", 74, "Conqueror"], ["britannia", 100, "Britannia", "Northesk's flagship"], ["ajax", 74, "Ajax"], ["agamemnon", 64, "Agamemnon"], ["orion", 74, "Orion"], ["minotaur", 74, "Minotaur"], ["spartiate", 74, "Spartiate"]];
  $M.WEATHER_COLUMN = WEATHER_COLUMN;
  LEE_COLUMN = [["royalsov", 100, "Royal Sovereign", "Collingwood's flagship", "RSOVRN"], ["belleisle", 74, "Belleisle"], ["mars", 74, "Mars"], ["tonnant", 80, "Tonnant"], ["bellerophon", 74, "Bellerophon"], ["colossus", 74, "Colossus"], ["achille", 74, "Achille"], ["dreadnought", 98, "Dreadnought"], ["polyphemus", 64, "Polyphemus"], ["revenge", 74, "Revenge"], ["swiftsure", 74, "Swiftsure"], ["defiance", 74, "Defiance"], ["thunderer", 74, "Thunderer"], ["defence", 74, "Defence"], ["prince", 98, "Prince"]];
  $M.LEE_COLUMN = LEE_COLUMN;
  _units = () => {
    let out, line, row, i, h, s, col, target, head, gaps, uid, nation, guns, long, flag, name, r, c, k;
    out = [];
    line = line_hexes();
    row = $d([]);
    { let $13n = 0; for (const $13 of $b.zip(line, COMBINED)) {
      i = $13n++;
      const $14 = $u($13);
      h = $14[0];
      s = $14[1];
      {
        const $15 = $slice(s, null, 4);
        const $16 = $u($15);
        uid = $16[0];
        nation = $16[1];
        guns = $16[2];
        long = $16[3];
      }
      flag = (($b.len(s) > 4) ? $get(s, 4) : null);
      name = (($b.len(s) > 5) ? $get(s, 5) : null);
      $n.append(out, $K(ship, null, [uid, nation, guns, h, long], {name: name, flag: flag, formation: ((i < 10) ? "Dumanoir's van" : ((i < 17) ? "Villeneuve's centre" : "Gravina's rear")), release: ((i < 10) ? VAN_TURN : 0)}));
      $set(row, uid, $get(hexgrid.parse(h), 1));
    } }
    for (const $17 of [[WEATHER_COLUMN, ["bucentaure", 13, []]], [LEE_COLUMN, ["santaana", 16, [1]]]]) {
      const $18 = $u($17);
      col = $18[0];
      const $19 = $u($18[1]);
      target = $19[0];
      head = $19[1];
      gaps = $19[2];
      r = ($get(row, target) - 1);
      c = head;
      { let $20n = 0; for (const $20 of col) {
        k = $20n++;
        s = $20;
        {
          const $21 = $slice(s, null, 3);
          const $22 = $u($21);
          uid = $22[0];
          guns = $22[1];
          long = $22[2];
        }
        flag = (($b.len(s) > 3) ? $get(s, 3) : null);
        name = (($b.len(s) > 4) ? $get(s, 4) : null);
        if ($in(k, gaps)) {
          c = (c - 1);
        }
        $n.append(out, $K(ship, null, [uid, "gb", guns, hexgrid.hid([c, r]), long], {name: name, flag: flag, formation: ((col === WEATHER_COLUMN) ? "Nelson's column" : "Collingwood's column")}));
        c = (c - 1);
      } }
    }
    $n.append(out, $K(ship, null, ["africa", "gb", 64, "1602", "Africa"], {formation: "Detached to the north"}));
    return out;
  };
  $M._units = _units;
  UNITS = _units();
  $M.UNITS = UNITS;
  struck = (e, side) => {
    return (($23) => {
      const $r = [];
      let u;
      for (const $24 of $23) {
        u = $24;
        if (!(($eq(u.side, side) && (u.status === "dead")))) continue;
        $r.push(u);
      }
      return $r;
    })(e.units.values());
  };
  $M.struck = struck;
  VICTORY = (e) => {
    let cf, gb, n, score;
    { const $25 = struck(e, "cf"), $26 = struck(e, "gb");
      cf = $25;
      gb = $26;
    }
    n = ($b.len(cf) - (2 * $b.len(gb)));
    score = $fmt("%d French and Spanish ships taken, %d British.", [$b.len(cf), $b.len(gb)]);
    if ((n >= 18)) {
      return ["gb", $fmt1("British decisive victory. %s The Combined Fleet is destroyed; there will be no invasion.", score)];
    }
    if ((n >= 16)) {
      return ["gb", $fmt1("British victory. %s The Combined Fleet limps back into Cádiz, broken.", score)];
    }
    if ((n >= 10)) {
      return ["cf", $fmt1("Combined Fleet marginal victory. %s A bloody day, but the fleet survives to fight again.", score)];
    }
    return ["cf", $fmt1("Combined Fleet victory. %s The British attack has failed, and Villeneuve is a hero.", score)];
  };
  $M.VICTORY = VICTORY;
  Wind = $class("Wind", grognard.Widget, {
    height: function (g, w) {
      const self = this;
      return 44;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, cx, cy, rr, ink, k;
      {
        const $27 = r;
        const $28 = $u($27);
        x = $28[0];
        y = $28[1];
        w = $28[2];
        h = $28[3];
      }
      panel(g, s, r);
      { const $29 = (x + Math.floor(w / 2)), $30 = ((y + 4) + Math.floor((h - 17) / 2)), $31 = Math.floor((h - 17) / 2);
        cx = $29;
        cy = $30;
        rr = $31;
      }
      s.rect((x + 4), (y + 4), (w - 8), (h - 17), rgb("#2a4a6a"));
      ink = rgb("#e8e0c8");
      s.line(((cx - rr) - 6), cy, ((cx + rr) + 6), cy, ink);
      for (let $32 = 1, $32e = 3; $32 < $32e; $32 += 1) {
        k = $32;
        s.line((((cx + rr) + 6) - k), (cy - k), (((cx + rr) + 6) - k), (cy + k), ink);
      }
      for (const $33 of [-3, 3]) {
        k = $33;
        s.line(((cx - rr) - 6), (cy + k), ((cx - rr) - 2), cy, ink);
      }
      $K(s.text, s, [(x + Math.floor(w / 2)), ($add(y, h) - 12), fit("Wind from W", (w - 4)), ch(g, "text")], {align: "center"});
      return null;
    },
  });
  Wind = grognard.widget("wind")(Wind);
  $M.Wind = Wind;
  s_ship = grognard.symbol("ship")((p, x, y, w, h, c) => {
    let base, sw, k, mx;
    base = ($add(y, h) - 3);
    p.rect((x + 1), base, (w - 2), 1, c);
    p.rect((x + 2), (base + 1), (w - 4), 1, c);
    sw = Math.max(1, Math.floor(w / 9));
    for (const $35 of [0.28, 0.5, 0.72]) {
      k = $35;
      mx = $b.int($add(x, $mul((w - 1), k)));
      p.rect(mx, (y + 1), 1, ((base - y) - 1), c);
      p.rect((mx - sw), (y + 2), ((2 * sw) + 1), Math.max(1, Math.floor(((base - y) - 3) / 2)), c);
    }
    return null;
  });
  $M.s_ship = s_ship;
  $set(grognard.counters.PICTURES, "ship", ["...#..#..#.", "..###.##.##", "..###.##.##", "...#..#..#.", "#.###.##.##", "###########", ".#+#+#+#+#.", "..#######.."]);
  PANELS = $d(["right", ["date", "wind", "victory", "phase", "minimap", "scroll"], "bottom", ["unit", "orders", "log"]]);
  $M.PANELS = PANELS;
  CHROME = $d(["bg", "#101820", "panel", "#1c2a38", "light", "#5a7a98", "dark", "#04080c", "accent", "#f0d070", "button", "#2c4660", "button_hi", "#6a8ab0", "button_lo", "#101820", "red", "#b83a22"]);
  $M.CHROME = CHROME;
  FONT = $d(["family", "Georgia"]);
  $M.FONT = FONT;
  ZOOM = 1;
  $M.ZOOM = ZOOM;
  STYLE = "pictures";
  $M.STYLE = STYLE;
  HELP = ["THE WIND blows from the west. A ship sailing north-east or south-east has it behind her: 1 a hex. North or south, with the wind on the beam: 1½. Nothing sails north-west or south-west, into the wind. A heavy swell from 4:00 makes everything slower. British ships move 3; the Combined Fleet, barely making steerage way, 1. One ship a hex; ships sail past one another (no zones of control).", "THE FIGHT. Ships next to each other fight; each fires once a turn, and several may fire on one target. Hits knock out steps (a pale band); a ship that loses her last strikes her colours. Raking: a British ship firing from directly ahead of or astern of a Combined ship (the hex north or south of her) gains a column. Bow-on: a British ship that hasn't yet reached the enemy line can't reply, and Combined attacks on her gain a column.", "THE VAN. Dumanoir's ten ships at the head of the line wait for a signal: they can't move or fire until 1:30 (turn 5).", "WINNING. Count the Combined ships taken, less two for every British ship lost: 18 or more is a decisive British victory, 16 a British victory, 10 a marginal Combined victory, and fewer a Combined victory. On the day the British took or destroyed 18 and lost none. The score panel counts the ships' values (a 74 is 4, a three-decker 6, the Santísima Trinidad 8, a flagship 2 more)."];
  $M.HELP = HELP;
  ICON = "trafalgar";
  $M.ICON = ICON;
  draw_icon = grognard.icon("trafalgar")((p, n) => {
    let x, r, k, mx, j, yy, ww;
    p.fill("#8ab0d0");
    p.rect(0, $mul(n, 0.7), n, $mul(n, 0.3), "#2a5a8a");
    for (const $36 of [[0.15, 0.12], [0.85, 0.14], [0.75, 0.1]]) {
      const $37 = $u($36);
      x = $37[0];
      r = $37[1];
      p.disc($mul(n, x), $mul(n, 0.62), $mul(n, r), "#e8e8e0");
    }
    p.rect($mul(n, 0.18), $mul(n, 0.6), $mul(n, 0.64), $mul(n, 0.1), "#1a1208");
    p.rect($mul(n, 0.22), $mul(n, 0.63), $mul(n, 0.56), $mul(n, 0.025), "#e0c060");
    p.rect($mul(n, 0.24), $mul(n, 0.7), $mul(n, 0.52), $mul(n, 0.04), "#1a1208");
    { let $38n = 0; for (const $38 of [0.32, 0.5, 0.68]) {
      k = $38n++;
      mx = $38;
      p.rect($mul(n, (mx - 0.01)), $mul(n, 0.12), $mul(n, 0.02), $mul(n, 0.48), "#3a2a1a");
      { let $39n = 0; for (const $39 of [[0.16, 0.1], [0.28, 0.13], [0.42, 0.15]]) {
        j = $39n++;
        const $40 = $u($39);
        yy = $40[0];
        ww = $40[1];
        p.rect($mul(n, ((mx - (ww / 2)) - 0.0)), $mul(n, yy), $mul(n, ww), $mul(n, 0.1), "#f4f0e0");
      } }
    } }
    p.rect($mul(n, 0.5), $mul(n, 0.06), $mul(n, 0.08), $mul(n, 0.05), "#c02020");
    return null;
  });
  $M.draw_icon = draw_icon;
}
