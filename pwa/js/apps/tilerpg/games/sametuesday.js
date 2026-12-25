// Written by tools/port_tilerpg.py from the Python TileRPG game sametuesday: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $bits, $bytes, $class, $d, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, deque, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, art_pixels, bookshelf, disc, grid_of, planks, rect, roof, shade, speckle, stone_blocks, F, MONO, keys, SAVE_FILE, START, WEEKDAYS, hm, clock_text, T0, GATE_HOURS, LOW_TIDE, DARK, LIGHT_IT, LIGHT_IT_LATE, STOPS, MIDNIGHT, TRAINS, TRAIN_WAITS, CITY_GROUND, INSIDE_FLOOR, WALKABLE, OPAQUE, SPRITES, PERSON_SHAPES, person, PEOPLE, gravel, SIGNS, draw_sign, papered, clock_face, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, Area, Mob, CITY_W, CITY_H, SITES, HOUSES, PIER_X, GATE, LADDER, LILY, TIDEBOARD, HUTS, HUT7, SHELTER, WET, make_city, ROLES, ROOM_TILES, ROOMS, make_interior, PLACES, PLACE_NAMES, PLANS, day_plan, NAMES, FIRST, JOBS, generate_world, FACTS, FACT_WORDS, WORDS, FIRST_WORDS, has, flag, at, after, both, GREET, ARTHUR_OUT, ANSWERS, NAME_WORDS, SHRUGS, BYES, TOLD, MUSIC, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, LOG_TAGS, PAGED, HELP, HOURS, ARRIVE_1, ARRIVE_N, END_TEXT, STOP_TEXT, LEAVE_PAGES, WON_PAGES, ZARA, Game, NPC_GROUND, LOOK;
  datetime = $req("datetime");
  $M.datetime = datetime;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  deque = $req("collections").deque;
  $M.deque = deque;
  tilerpg = $req("tilerpg");
  $M.tilerpg = tilerpg;
  ANDROID = $req("shell").ANDROID;
  blank = $req("core").blank;
  cap = $req("core").cap;
  DIRS = $req("core").DIRS;
  HOME_DIR = $req("shell").HOME_DIR;
  pack_bits = $req("shell").pack_bits;
  unpack_bits = $req("shell").unpack_bits;
  $M.ANDROID = ANDROID;
  $M.blank = blank;
  $M.cap = cap;
  $M.DIRS = DIRS;
  $M.HOME_DIR = HOME_DIR;
  $M.pack_bits = pack_bits;
  $M.unpack_bits = unpack_bits;
  art_pixels = $req("art").art_pixels;
  bookshelf = $req("art").bookshelf;
  disc = $req("art").disc;
  grid_of = $req("art").grid_of;
  planks = $req("art").planks;
  rect = $req("art").rect;
  roof = $req("art").roof;
  shade = $req("art").shade;
  speckle = $req("art").speckle;
  stone_blocks = $req("art").stone_blocks;
  $M.art_pixels = art_pixels;
  $M.bookshelf = bookshelf;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.planks = planks;
  $M.rect = rect;
  $M.roof = roof;
  $M.shade = shade;
  $M.speckle = speckle;
  $M.stone_blocks = stone_blocks;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "sametuesday";
  $M.SAVE_FILE = SAVE_FILE;
  START = datetime.datetime(1958, 10, 14, 7, 10);
  $M.START = START;
  WEEKDAYS = $mul(["Tuesday"], 7);
  $M.WEEKDAYS = WEEKDAYS;
  hm = (s) => {
    let h, m;
    {
      const $1 = $n.split(s, ":");
      const $2 = $u($1);
      h = $2[0];
      m = $2[1];
    }
    return (($b.int(h) * 60) + $b.int(m));
  };
  $M.hm = hm;
  clock_text = (m) => {
    return $fmt("%d:%02d", [$modn(Math.floor(m / 60), 24), $mod(m, 60)]);
  };
  $M.clock_text = clock_text;
  T0 = hm("7:10");
  $M.T0 = T0;
  GATE_HOURS = [hm("9:00"), hm("17:00")];
  $M.GATE_HOURS = GATE_HOURS;
  LOW_TIDE = hm("21:30");
  $M.LOW_TIDE = LOW_TIDE;
  DARK = hm("18:00");
  $M.DARK = DARK;
  { const $3 = hm("23:40"), $4 = hm("23:46");
    LIGHT_IT = $3;
    LIGHT_IT_LATE = $4;
  }
  $M.LIGHT_IT = LIGHT_IT;
  $M.LIGHT_IT_LATE = LIGHT_IT_LATE;
  STOPS = hm("23:52");
  $M.STOPS = STOPS;
  MIDNIGHT = (24 * 60);
  $M.MIDNIGHT = MIDNIGHT;
  TRAINS = [hm("8:05"), hm("12:40"), hm("17:15"), hm("21:40")];
  $M.TRAINS = TRAINS;
  TRAIN_WAITS = 5;
  $M.TRAIN_WAITS = TRAIN_WAITS;
  CITY_GROUND = new $S(["road", "pavement", "prom", "grass", "path", "flowers", "lamp", "sand", "wetsand", "deck", "ladder", "gate_open", "steps"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["boards", "carpet", "lino", "flags", "platform", "mat"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  WALKABLE = $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["exit"]));
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", $bits("|", new $S(["brick", "stucco", "stone", "glass", "roof_r", "roof_s", "roof_g", "roof_b", "tree", "door", "shelter", "white", "clockface", "hut", "hut7"]), (($5) => {
    const $r = new $S();
    let s;
    for (const $6 of $5) {
      s = $6;
      $r.add(("sign_" + s));
    }
    return $r;
  })(["station", "police", "post", "cottage", "office", "tea", "hall", "arcade"])), "inside", new $S(["wall", "window", "bookcase"])]);
  $M.OPAQUE = OPAQUE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "O", ["................", "......hhh.......", ".....hhhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cwwwwc.....", "....kccccccck...", "....kcccccc.t...", ".....cccccc.t...", "....pppppppp....", "...pppppppppp...", "....pppppppp....", ".....ss..ss....."], "P", ["......tttt......", ".....tttttt.....", ".....tttttt.....", "....tttttttt....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccwwccc....", "...cccccccccc...", "...cccccccccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "A", ["................", "......tttt......", "....tttttttt....", "....ttttttttt...", ".....ykkkky.....", "......ekke......", "......hhhh......", ".....ccwwcc.....", "....cccwwccc....", "...cccccccccc...", "...cccccccccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  person = $f((shape, hair, coat, pants = "#3a3a44", shoes = "#2a2420", skin = "#f0c8a0", tie = null, collar = null) => {
    return [shape, $d(["h", hair, "y", hair, "k", skin, "e", "#1a1a1a", "c", coat, "w", ($T(collar) ? collar : coat), "t", ($T(tie) ? tie : coat), "p", pants, "s", shoes])];
  }, ["shape", "hair", "coat", "pants", "shoes", "skin", "tie", "collar"]);
  $M.person = person;
  PEOPLE = $d(["you_m", $K(person, null, ["M", "#4a3020", "#b8ac90", "#4a4a54"], {tie: "#8a2a2a", collar: "#f0ece0"}), "you_f", person("F", "#4a3020", "#c83a3a", "#8a2028"), "arthur", $K(person, null, ["A", "#d8d4cc", "#2a3a5a", "#2a2e3a"], {tie: "#1e2a44", collar: "#e8e4d8"}), "rose", person("F", "#a0522a", "#e8e0c8", "#4a7a6a"), "edith", $K(person, null, ["O", "#c8c4c0", "#3a5a8a", "#2a3a5a"], {tie: "#8a5a2a", collar: "#f0f0e8"}), "vera", $K(person, null, ["F", "#1e1a1c", "#6a2a5a", "#3a1a34"], {skin: "#f4d8bc"}), "dennis", $K(person, null, ["M", "#2a2018", "#8a6a3a", "#3a4a6a"], {tie: "#c8b890", collar: "#c8b890"}), "frank", $K(person, null, ["P", "#6a4a2a", "#1e2a50", "#1a2444"], {tie: "#1a2040", collar: "#c0c0c8"})]);
  $M.PEOPLE = PEOPLE;
  gravel = (rng, base) => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.92), shade(base, 1.06)], 0.35);
    return g;
  };
  $M.gravel = gravel;
  SIGNS = $d(["station", ["#2a5a3a", "engine"], "police", ["#1a2a5a", "lamp"], "post", ["#b02020", "letter"], "cottage", ["#4a6a7a", "house"], "office", ["#5a2a4a", "coins"], "tea", ["#4a8a7a", "cup"], "hall", ["#5a5a4a", "card"], "arcade", ["#d08a20", "star"]]);
  $M.SIGNS = SIGNS;
  draw_sign = (sid) => {
    let bg, glyph, g, ink, x, i, y;
    {
      const $7 = $get(SIGNS, sid);
      const $8 = $u($7);
      bg = $8[0];
      glyph = $8[1];
    }
    g = draw_terrain(((sid === "arcade") ? "white" : "brick"));
    rect(g, 1, 2, 14, 13, "#2a2a2a");
    rect(g, 2, 3, 13, 12, bg);
    ink = "#f4f0e0";
    if ((glyph === "engine")) {
      rect(g, 4, 7, 11, 9, ink);
      rect(g, 9, 5, 11, 6, ink);
      rect(g, 5, 5, 5, 6, ink);
      for (const $9 of [5, 8, 10]) {
        x = $9;
        $set($get(g, 10), x, "#d0b050");
      }
    } else if ((glyph === "lamp")) {
      rect(g, 6, 4, 9, 9, "#4080e0");
      rect(g, 7, 10, 8, 11, ink);
    } else if ((glyph === "letter")) {
      rect(g, 4, 5, 11, 10, ink);
      for (let $10 = 0, $10e = 4; $10 < $10e; $10 += 1) {
        i = $10;
        {
          const $11 = "#8a7a6a";
          $set($get(g, (5 + i)), (4 + i), $11);
          $set($get(g, (5 + i)), (11 - i), $11);
        }
      }
    } else if ((glyph === "house")) {
      for (let $12 = 0, $12e = 4; $12 < $12e; $12 += 1) {
        i = $12;
        rect(g, (7 - i), (4 + i), (8 + i), (4 + i), ink);
      }
      rect(g, 5, 8, 10, 11, ink);
      rect(g, 7, 9, 8, 11, bg);
    } else if ((glyph === "coins")) {
      disc(g, 6, 8.5, 2.2, "#e0b840");
      disc(g, 9.5, 6.5, 2.2, "#f0d060");
    } else if ((glyph === "cup")) {
      rect(g, 4, 6, 9, 10, ink);
      rect(g, 10, 7, 11, 7, ink);
      rect(g, 11, 8, 11, 8, ink);
      rect(g, 10, 9, 11, 9, ink);
      rect(g, 3, 11, 10, 11, ink);
      {
        const $13 = "#c0d8d0";
        $set($get(g, 4), 6, $13);
        $set($get(g, 5), 7, $13);
      }
    } else if ((glyph === "card")) {
      rect(g, 5, 4, 10, 11, ink);
      for (const $14 of [[7, 6], [8, 6], [6, 7], [9, 7], [7, 7], [8, 7], [7, 8], [8, 8], [7, 9]]) {
        const $15 = $u($14);
        x = $15[0];
        y = $15[1];
        $set($get(g, y), x, "#c02020");
      }
    } else if ((glyph === "star")) {
      for (const $16 of [[7, 4], [8, 4], [7, 5], [8, 5], [4, 6], [11, 6], [5, 7], [10, 7], [6, 6], [7, 6], [8, 6], [9, 6], [6, 7], [7, 7], [8, 7], [9, 7], [6, 8], [9, 8], [7, 8], [8, 8], [5, 10], [10, 10], [6, 9], [9, 9]]) {
        const $17 = $u($16);
        x = $17[0];
        y = $17[1];
        $set($get(g, y), x, ink);
      }
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  papered = (base, stripe, dado = "#5a4a3a") => {
    let g, x;
    g = grid_of(base);
    for (let $18 = 0, $18e = 16; $18 < $18e; $18 += 4) {
      x = $18;
      rect(g, x, 0, x, 11, stripe);
    }
    rect(g, 0, 12, 15, 12, shade(dado, 1.3));
    rect(g, 0, 13, 15, 15, dado);
    return g;
  };
  $M.papered = papered;
  clock_face = (g, cx = 7.5, cy = 7.5, r = 6) => {
    let i;
    disc(g, cx, cy, r, "#3a3a3a");
    disc(g, cx, cy, (r - 1), "#f4f0dc");
    for (let $19 = 0, $19e = ($b.int(r) - 1); $19 < $19e; $19 += 1) {
      i = $19;
      $set($get(g, Math.trunc((cy - (i * 0.9)))), Math.trunc((cx - (i * 0.65))), "#1a1a1a");
    }
    for (let $20 = 0, $20e = ($b.int(r) - 3); $20 < $20e; $20 += 1) {
      i = $20;
      $set($get(g, Math.trunc((cy - i))), $b.int(cx), "#1a1a1a");
    }
    return g;
  };
  $M.clock_face = clock_face;
  draw_terrain = (name, frame = 0) => {
    let rng, g, y, x, i, c, cx, cy, r, _, h, k;
    rng = random.Random($add(name, $b.str(frame)));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ((name === "road")) {
      return gravel(rng, "#5a5c62");
    }
    if ((name === "pavement")) {
      g = gravel(rng, "#bcbab4");
      rect(g, 0, 7, 15, 7, "#9c9a94");
      rect(g, 7, 0, 7, 15, "#9c9a94");
      return g;
    }
    if ((name === "prom")) {
      g = gravel(rng, "#d0c0a8");
      for (const $21 of [0, 8]) {
        y = $21;
        rect(g, 0, y, 15, y, "#b4a48c");
      }
      return g;
    }
    if ((name === "path")) {
      return gravel(rng, "#c4b8a0");
    }
    if ((name === "grass" || name === "flowers" || name === "tree")) {
      g = grid_of("#6a9460");
      speckle(g, rng, ["#5c8454", "#78a26a", "#64905a"], 0.4);
      if ((name === "flowers")) {
        for (let $22 = 0, $22e = 7; $22 < $22e; $22 += 1) {
          _ = $22;
          { const $23 = rng.randrange(1, 15), $24 = rng.randrange(1, 15);
            x = $23;
            y = $24;
          }
          $set($get(g, y), x, rng.choice(["#e0a040", "#c04a4a", "#e8e0d0", "#9a70b0"]));
        }
      }
      if ((name === "tree")) {
        rect(g, 6, 10, 9, 15, "#5a4028");
        disc(g, 7.5, 6, 6, "#a0702a");
        disc(g, 5.5, 5, 3, "#c08a36");
        disc(g, 10, 8, 2, "#8a5a24");
      }
      return g;
    }
    if ((name === "rails")) {
      g = gravel(rng, "#6a645c");
      for (let $25 = 1, $25e = 16; $25 < $25e; $25 += 5) {
        x = $25;
        rect(g, x, 2, (x + 2), 13, "#4a3626");
      }
      rect(g, 0, 4, 15, 4, "#b0b4bc");
      rect(g, 0, 11, 15, 11, "#b0b4bc");
      return g;
    }
    if ((name === "train")) {
      g = draw_terrain("rails");
      rect(g, 0, 1, 15, 14, "#5a2028");
      rect(g, 0, 3, 15, 3, "#d8b860");
      rect(g, 2, 5, 13, 9, (!$T(frame) ? "#f0e0a0" : "#e8d490"));
      rect(g, 7, 5, 8, 9, "#5a2028");
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("prom");
      rect(g, 7, 4, 8, 15, "#2a4a40");
      disc(g, 7.5, 3, 2.5, ($T(frame) ? "#f8f0b0" : "#f0e490"));
      return g;
    }
    if ((name === "brick")) {
      return stone_blocks(rng, "#96584a", "#6a4038", 5, 3);
    }
    if ((name === "stone")) {
      return stone_blocks(rng, "#a8a498", "#74706a", 6, 4);
    }
    if ((name === "stucco")) {
      g = grid_of("#e4dccc");
      speckle(g, rng, ["#d8d0c0", "#ece6d8"], 0.4);
      return g;
    }
    if ((name === "white")) {
      g = grid_of("#f0ece4");
      for (let $26 = 0, $26e = 16; $26 < $26e; $26 += 4) {
        x = $26;
        rect(g, x, 0, x, 15, "#cfd8d8");
      }
      return g;
    }
    if ($n.startswith(name, "roof_")) {
      return roof(rng, $get($d(["roof_r", "#a05040", "roof_s", "#5c6474", "roof_g", "#4a7a72", "roof_b", "#7a5a44"]), name));
    }
    if ((name === "glass")) {
      g = grid_of("#f0ece4");
      rect(g, 1, 1, 14, 14, (!$T(frame) ? "#88b0c4" : "#94bccc"));
      rect(g, 7, 1, 8, 14, "#f0ece4");
      for (let $27 = 0, $27e = 4; $27 < $27e; $27 += 1) {
        i = $27;
        $set($get(g, (3 + i)), (3 + i), "#dcf0f8");
      }
      return g;
    }
    if ((name === "door")) {
      g = grid_of("#3a3028");
      rect(g, 2, 0, 13, 15, "#2a5a5a");
      rect(g, 4, 2, 11, 7, "#88b0c4");
      $set($get(g, 9), 11, "#f0d040");
      return g;
    }
    if ((name === "clockface")) {
      return clock_face(draw_terrain("white"));
    }
    if ((name === "railing")) {
      g = draw_terrain("prom");
      rect(g, 0, 4, 15, 5, "#3a6a64");
      rect(g, 0, 10, 15, 10, "#3a6a64");
      for (let $28 = 1, $28e = 16; $28 < $28e; $28 += 4) {
        x = $28;
        rect(g, x, 4, x, 14, "#4a7a74");
      }
      return g;
    }
    if ((name === "steps")) {
      g = grid_of("#c8b89c");
      for (let $29 = 0, $29e = 16; $29 < $29e; $29 += 4) {
        y = $29;
        rect(g, 0, y, 15, y, "#8a7a64");
      }
      return g;
    }
    if ((name === "sand")) {
      g = grid_of("#dcc890");
      speckle(g, rng, ["#ccb880", "#e8d6a0", "#c0aa74"], 0.3);
      return g;
    }
    if ((name === "wetsand")) {
      g = grid_of("#a8946c");
      speckle(g, rng, ["#9a8860", "#b4a078", "#8a9a98"], 0.3);
      return g;
    }
    if ((name === "sea")) {
      g = grid_of("#3c6a80");
      for (let $30 = (1 + frame), $30e = 16; $30 < $30e; $30 += 4) {
        y = $30;
        for (let $31 = $mod($mul(y, 3), 5), $31e = 16; $31 < $31e; $31 += 6) {
          x = $31;
          rect(g, x, y, Math.min(15, (x + 2)), y, "#6a98a8");
        }
      }
      return g;
    }
    if ((name === "deck")) {
      return planks(rng, "#a08a6c", "#6c5a44");
    }
    if ((name === "pierrail")) {
      g = draw_terrain("sea");
      rect(g, 5, 0, 10, 15, "#8a745a");
      rect(g, 7, 0, 8, 15, "#e8e4dc");
      for (let $32 = 1, $32e = 16; $32 < $32e; $32 += 5) {
        y = $32;
        rect(g, 5, y, 10, (y + 1), "#e8e4dc");
      }
      return g;
    }
    if ((name === "ladder")) {
      g = draw_terrain("deck");
      rect(g, 3, 0, 4, 15, "#4a4e54");
      rect(g, 11, 0, 12, 15, "#4a4e54");
      for (let $33 = 1, $33e = 16; $33 < $33e; $33 += 3) {
        y = $33;
        rect(g, 4, y, 11, y, "#6a7078");
      }
      return g;
    }
    if ((name === "gate_open" || name === "gate_shut")) {
      g = draw_terrain("deck");
      rect(g, 0, 0, 1, 15, "#2a4a40");
      rect(g, 14, 0, 15, 15, "#2a4a40");
      if ((name === "gate_shut")) {
        for (let $34 = 2, $34e = 14; $34 < $34e; $34 += 2) {
          x = $34;
          rect(g, x, 1, x, 14, "#2a4a40");
        }
        rect(g, 2, 7, 13, 8, "#2a4a40");
        rect(g, 7, 7, 8, 10, "#d0b040");
      }
      return g;
    }
    if ((name === "shelter")) {
      g = draw_terrain("prom");
      rect(g, 0, 2, 15, 13, "#2f6a60");
      rect(g, 0, 2, 15, 4, "#e8e4dc");
      rect(g, 2, 6, 6, 10, "#7aa0a4");
      rect(g, 9, 6, 13, 10, "#7aa0a4");
      return g;
    }
    if ((name === "bench" || name === "lilybench")) {
      g = draw_terrain("prom");
      rect(g, 1, 6, 14, 8, "#8a5a2a");
      rect(g, 1, 4, 14, 4, "#6a4a2a");
      rect(g, 2, 9, 2, 12, "#3a3a3a");
      rect(g, 13, 9, 13, 12, "#3a3a3a");
      if ((name === "lilybench")) {
        rect(g, 6, 4, 9, 5, "#e0c050");
      }
      return g;
    }
    if ((name === "tideboard")) {
      g = draw_terrain("prom");
      rect(g, 2, 1, 13, 10, "#2a4a40");
      rect(g, 3, 2, 12, 9, "#f0ecd8");
      for (const $35 of [3, 5, 7]) {
        y = $35;
        rect(g, 4, y, 11, y, "#6a7a8a");
      }
      rect(g, 7, 11, 8, 15, "#2a4a40");
      return g;
    }
    if ((name === "hut" || name === "hut7")) {
      g = draw_terrain("sand");
      c = ((name === "hut") ? rng.choice(["#5a8ab0", "#c86a5a", "#d8b050", "#6aa080"]) : "#b04a4a");
      for (let $36 = 1, $36e = 15; $36 < $36e; $36 += 1) {
        x = $36;
        rect(g, x, 3, x, 15, ($T($mod(x, 3)) ? c : shade(c, 1.25)));
      }
      for (let $37 = 0, $37e = 4; $37 < $37e; $37 += 1) {
        i = $37;
        rect(g, (6 - (2 * i)), i, (9 + (2 * i)), i, "#f0ece4");
      }
      rect(g, 5, 7, 10, 15, "#f0ece4");
      if ((name === "hut7")) {
        rect(g, 6, 9, 9, 9, "#3a3a3a");
        for (let $38 = 0, $38e = 4; $38 < $38e; $38 += 1) {
          i = $38;
          $set($get(g, (10 + i)), (9 - Math.floor(i / 2)), "#3a3a3a");
        }
      }
      return g;
    }
    if ((name === "fire")) {
      g = draw_terrain("deck");
      for (let $39 = 0, $39e = 16; $39 < $39e; $39 += 1) {
        x = $39;
        h = rng.randrange(6, 16);
        for (let $40 = (16 - h), $40e = 16; $40 < $40e; $40 += 1) {
          y = $40;
          k = ((y - (16 - h)) / h);
          $set($get(g, y), x, ((k > 0.7) ? "#f8e070" : ((k > 0.35) ? "#f09020" : "#d04018")));
        }
      }
      return g;
    }
    if ((name === "boards")) {
      return planks(rng, "#b08c62", "#84643e");
    }
    if ((name === "carpet")) {
      g = grid_of("#6a3a4e");
      speckle(g, rng, ["#5c3042", "#784658"], 0.3);
      return g;
    }
    if ((name === "lino")) {
      g = grid_of("#ccd0c4");
      for (let $41 = 0, $41e = 16; $41 < $41e; $41 += 1) {
        y = $41;
        for (let $42 = 0, $42e = 16; $42 < $42e; $42 += 1) {
          x = $42;
          if ($modn((Math.floor(x / 8) + Math.floor(y / 8)), 2)) {
            $set($get(g, y), x, "#b4c4b8");
          }
        }
      }
      return g;
    }
    if ((name === "flags")) {
      return stone_blocks(rng, "#8a867c", "#66625a", 8, 8);
    }
    if ((name === "platform")) {
      g = gravel(rng, "#a8a49a");
      rect(g, 0, 0, 15, 0, "#8a867c");
      return g;
    }
    if ((name === "mat" || name === "mat_letter")) {
      g = draw_terrain("lino");
      rect(g, 1, 4, 14, 14, "#7a5c34");
      speckle(g, rng, ["#7a5c34"], 0.02);
      if ((name === "mat_letter")) {
        rect(g, 4, 6, 11, 11, "#f4f0e0");
        rect(g, 9, 7, 10, 8, "#b02020");
      }
      return g;
    }
    if ((name === "wall")) {
      return papered("#d4ccb0", "#c4bca0");
    }
    if ((name === "window")) {
      g = draw_terrain("wall");
      rect(g, 2, 1, 13, 10, "#f4f4f4");
      rect(g, 3, 2, 12, 9, "#98bccc");
      rect(g, 7, 2, 8, 9, "#f4f4f4");
      return g;
    }
    if ((name === "exit")) {
      g = draw_terrain("boards");
      rect(g, 2, 0, 13, 15, "#2a5a5a");
      rect(g, 4, 2, 11, 8, "#98bccc");
      return g;
    }
    if ((name === "counter")) {
      g = grid_of("#6a4632");
      rect(g, 0, 0, 15, 4, "#c8b494");
      rect(g, 0, 5, 15, 5, "#4a2e20");
      return g;
    }
    if ((name === "urn")) {
      g = draw_terrain("counter");
      rect(g, 4, 1, 11, 11, "#b8bcc4");
      rect(g, 5, 0, 10, 0, "#8a8e96");
      rect(g, 7, 9, 8, 13, "#6a6e76");
      rect(g, 5, 2, 5, 9, "#e8ecf0");
      return g;
    }
    if ((name === "stove")) {
      g = grid_of("#2e2e32");
      rect(g, 1, 1, 14, 14, "#3e3e44");
      for (const $43 of [4.5, 11]) {
        cx = $43;
        disc(g, cx, 4.5, 2.5, "#1e1e20");
      }
      rect(g, 3, 9, 12, 13, ($T(frame) ? "#e07020" : "#c85a18"));
      return g;
    }
    if ((name === "bookcase")) {
      return bookshelf(rng);
    }
    if ((name === "pigeonholes")) {
      g = grid_of("#6a4a30");
      for (let $44 = 1, $44e = 16; $44 < $44e; $44 += 5) {
        y = $44;
        for (let $45 = 1, $45e = 16; $45 < $45e; $45 += 5) {
          x = $45;
          rect(g, x, y, (x + 3), (y + 3), "#3a2618");
          if ((rng.random() < 0.6)) {
            rect(g, x, (y + 1), (x + 2), (y + 3), "#e8e0cc");
          }
        }
      }
      return g;
    }
    if ((name === "table")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 12, "#f0ece0");
      for (let $46 = 1, $46e = 15; $46 < $46e; $46 += 1) {
        x = $46;
        for (let $47 = 3, $47e = 13; $47 < $47e; $47 += 1) {
          y = $47;
          if ($modn((Math.floor(x / 2) + Math.floor(y / 2)), 2)) {
            $set($get(g, y), x, "#c85a5a");
          }
        }
      }
      return g;
    }
    if ((name === "cardtable")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 12, "#2e6a48");
      for (const $48 of [[3, 5], [8, 4], [10, 8], [5, 9]]) {
        const $49 = $u($48);
        x = $49[0];
        y = $49[1];
        rect(g, x, y, (x + 1), (y + 2), "#f4f0e8");
      }
      return g;
    }
    if ((name === "chair")) {
      g = draw_terrain("boards");
      rect(g, 4, 3, 11, 5, "#6a3a1a");
      rect(g, 4, 6, 11, 11, "#8a5a2a");
      return g;
    }
    if ((name === "seat")) {
      g = draw_terrain("platform");
      rect(g, 1, 4, 14, 5, "#2a5a3a");
      rect(g, 1, 7, 14, 9, "#3a6a48");
      rect(g, 2, 10, 2, 13, "#3a3a3a");
      rect(g, 13, 10, 13, 13, "#3a3a3a");
      return g;
    }
    if ((name === "armchair")) {
      g = draw_terrain("carpet");
      rect(g, 2, 2, 13, 14, "#4a6a5a");
      rect(g, 4, 6, 11, 12, "#5c7c6a");
      return g;
    }
    if ((name === "bed")) {
      g = draw_terrain("boards");
      rect(g, 1, 1, 14, 14, "#f0ece4");
      rect(g, 1, 6, 14, 14, "#4a6a8a");
      rect(g, 2, 2, 7, 4, "#ffffff");
      return g;
    }
    if ((name === "desk")) {
      g = draw_terrain("boards");
      rect(g, 0, 3, 15, 11, "#6a4a2a");
      rect(g, 3, 4, 7, 8, "#f0ecd8");
      rect(g, 10, 4, 12, 7, "#2a2a2a");
      return g;
    }
    if ((name === "plant")) {
      g = draw_terrain("boards");
      rect(g, 5, 10, 10, 15, "#a0603a");
      disc(g, 7.5, 6, 4.5, "#4a7a4a");
      disc(g, 6, 5, 2, "#62945a");
      return g;
    }
    if ((name === "safe")) {
      g = draw_terrain("wall");
      rect(g, 1, 1, 14, 15, "#3a4440");
      rect(g, 2, 2, 13, 14, "#4e5a54");
      disc(g, 7.5, 8, 3, "#c8ccc4");
      disc(g, 7.5, 8, 1, "#3a4440");
      return g;
    }
    if ((name === "noticeboard")) {
      g = draw_terrain("wall");
      rect(g, 1, 1, 14, 11, "#a07a4a");
      for (const $50 of [[2, 2], [8, 2], [5, 6]]) {
        const $51 = $u($50);
        x = $51[0];
        y = $51[1];
        rect(g, x, y, (x + 5), (y + 4), "#f4f0e0");
        rect(g, (x + 2), (y + 1), (x + 3), (y + 2), "#3a3a3a");
      }
      return g;
    }
    if ((name === "photo")) {
      g = draw_terrain("wall");
      rect(g, 3, 1, 12, 10, "#8a6a3a");
      rect(g, 4, 2, 11, 9, "#d8ccb0");
      for (const $52 of [[5, "#4a4034"], [7, "#8a7a60"], [9, "#5a5040"]]) {
        const $53 = $u($52);
        x = $53[0];
        c = $53[1];
        rect(g, x, 4, (x + 1), 5, "#f0e4cc");
        rect(g, x, 6, (x + 1), 9, c);
      }
      return g;
    }
    if ((name === "zara" || name === "machine")) {
      g = draw_terrain("boards");
      c = ((name === "zara") ? "#8a2a4a" : "#2a5a7a");
      rect(g, 2, 0, 13, 15, c);
      rect(g, 3, 1, 12, 8, (!$T(frame) ? "#f0d890" : "#f8e8b0"));
      if ((name === "zara")) {
        rect(g, 5, 2, 10, 3, "#6a3a9a");
        rect(g, 6, 4, 9, 6, "#e0b890");
        {
          const $54 = "#1a1a1a";
          $set($get(g, 5), 6, $54);
          $set($get(g, 5), 9, $54);
        }
        rect(g, 4, 7, 11, 8, "#6a3a9a");
      } else {
        disc(g, 7.5, 4.5, 2.5, "#c04030");
      }
      rect(g, 7, 11, 8, 11, "#d0b040");
      return g;
    }
    if ((name === "works")) {
      g = grid_of("#4a4038");
      for (const $55 of [[5, 5, 4], [11, 9, 3.6], [4, 12, 2.6]]) {
        const $56 = $u($55);
        cx = $56[0];
        cy = $56[1];
        r = $56[2];
        disc(g, cx, cy, r, "#c09a40");
        disc(g, cx, cy, (r - 1.6), "#8a6c28");
      }
      if ($T(frame)) {
        {
          const $57 = "#f0d880";
          $set($get(g, 2), 11, $57);
          $set($get(g, 3), 12, $57);
        }
      }
      rect(g, 13, 0, 14, (6 + $mul(2, frame)), "#b0b4bc");
      return g;
    }
    if ((name === "oillamp")) {
      g = draw_terrain("boards");
      rect(g, 4, 10, 11, 15, "#6a4a2a");
      disc(g, 7.5, 6, 3.5, ($T(frame) ? "#f8e8a0" : "#f0d880"));
      rect(g, 6, 9, 9, 10, "#c09a40");
      return g;
    }
    if ((name === "piano")) {
      g = draw_terrain("boards");
      rect(g, 0, 1, 15, 13, "#3a2418");
      rect(g, 1, 8, 14, 10, "#f4f0e8");
      for (let $58 = 2, $58e = 15; $58 < $58e; $58 += 3) {
        x = $58;
        $set($get(g, 8), x, "#1a1a1a");
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add(["road", "pavement", "prom", "path", "grass", "flowers", "tree", "rails", "train", "lamp", "brick", "stone", "stucco", "white", "roof_r", "roof_s", "roof_g", "roof_b", "glass", "door", "clockface", "railing", "steps", "sand", "wetsand", "sea", "deck", "pierrail", "ladder", "gate_open", "gate_shut", "shelter", "bench", "lilybench", "tideboard", "hut", "hut7", "fire", "boards", "carpet", "lino", "flags", "platform", "mat", "mat_letter", "wall", "window", "exit", "counter", "urn", "stove", "bookcase", "pigeonholes", "table", "cardtable", "chair", "seat", "armchair", "bed", "desk", "plant", "safe", "noticeboard", "photo", "zara", "machine", "works", "oillamp", "piano"], (($59) => {
    const $r = [];
    let s;
    for (const $60 of $59) {
      s = $60;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SIGNS));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["train", "lamp", "glass", "sea", "fire", "stove", "zara", "machine", "works", "oillamp"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, shape, pal, px;
    tiles = $d([]);
    for (const $61 of TERRAIN) {
      name = $61;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    for (const $62 of PEOPLE.items()) {
      const $63 = $u($62);
      name = $63[0];
      const $64 = $u($63[1]);
      shape = $64[0];
      pal = $64[1];
      px = art_pixels(pal, $get(PERSON_SHAPES, shape));
      $set(tiles, name, px);
      $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
      SPRITES.add(name);
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null) {
      const self = this;
      { const $65 = kind, $66 = key, $67 = grid, $68 = name;
        self.kind = $65;
        self.key = $66;
        self.grid = $67;
        self.name = $68;
      }
      { const $69 = $b.len(grid), $70 = $b.len($get(grid, 0));
        self.h = $69;
        self.w = $70;
      }
      self.edge = edge;
      self.dark = false;
      self.mobs = [];
      self.items = $d([]);
      self.links = $d([]);
      self.labels = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.site = null;
      self.spots = $d([]);
      self.lit = new $S();
      return null;
    }, ["kind", "key", "grid", "name", "edge"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $71 of self.mobs) {
        m = $71;
        if (($eq(m.x, x) && $eq(m.y, y))) {
          return m;
        }
      }
      return null;
    },
  });
  $M.Area = Area;
  Mob = $class("Mob", null, {
    hostile: false,
    boss: false,
    ally: false,
    roam: null,
    __init__: $f(function (role, x, y) {
      const self = this;
      {
        const $72 = role;
        self.role = $72;
        self.tile = $72;
      }
      self.name = $get(NAMES, role);
      { const $73 = x, $74 = y;
        self.x = $73;
        self.y = $74;
      }
      return null;
    }, ["role", "x", "y"]),
  });
  $M.Mob = Mob;
  { const $75 = 60, $76 = 42;
    CITY_W = $75;
    CITY_H = $76;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  SITES = $d(["station", ["the railway station", 3, 11, 8, 3, "brick", "roof_s"], "police", ["the police house", 15, 21, 8, 3, "brick", "roof_s"], "post", ["the post office", 25, 31, 8, 3, "stucco", "roof_r"], "cottage", ["Arthur Pell's cottage", 43, 48, 8, 3, "stone", "roof_s"], "office", ["the Pier Company office", 5, 11, 13, 17, "stone", "roof_b"], "tea", ["Rose's Tea Rooms", 17, 24, 13, 17, "stucco", "roof_g"], "hall", ["the Mission Hall", 36, 43, 13, 17, "brick", "roof_b"], "arcade", ["the Penny Arcade", 28, 32, 27, 31, "white", "roof_r"], "clock", ["the clock-house", 28, 32, 36, 40, "white", "roof_g"]]);
  $M.SITES = SITES;
  HOUSES = [[34, 40, 8, 3, "stucco", "roof_g"], [52, 57, 8, 3, "stucco", "roof_r"], [49, 56, 13, 17, "brick", "roof_s"]];
  $M.HOUSES = HOUSES;
  PIER_X = [26, 34];
  $M.PIER_X = PIER_X;
  GATE = [30, 22];
  $M.GATE = GATE;
  LADDER = [34, 33];
  $M.LADDER = LADDER;
  LILY = [22, 19];
  $M.LILY = LILY;
  TIDEBOARD = [34, 20];
  $M.TIDEBOARD = TIDEBOARD;
  HUTS = $b.range(46, 56);
  $M.HUTS = HUTS;
  HUT7 = [52, 23];
  $M.HUT7 = HUT7;
  SHELTER = $b.range(8, 14);
  $M.SHELTER = SHELTER;
  WET = [$b.range(35, 44), $b.range(26, 38)];
  $M.WET = WET;
  make_city = () => {
    let g, rng, x, y, cols, area, blocks, sid, name, x0, x1, front, back, wall, rf, dx;
    g = blank(CITY_W, CITY_H, "grass");
    rng = random.Random(1958);
    for (let $77 = 0, $77e = CITY_W; $77 < $77e; $77 += 1) {
      x = $77;
      $set($get(g, 0), x, ($T($mod(x, 4)) ? "tree" : "grass"));
      $set($get(g, 1), x, "rails");
      $set($get(g, 2), x, "path");
      for (const $78 of [9, 12]) {
        y = $78;
        $set($get(g, y), x, "pavement");
      }
      for (const $79 of [10, 11]) {
        y = $79;
        $set($get(g, y), x, "road");
      }
      $set($get(g, 18), x, ((rng.random() < 0.3) ? "flowers" : "grass"));
      for (const $80 of [19, 20, 21]) {
        y = $80;
        $set($get(g, y), x, "prom");
      }
      $set($get(g, 22), x, "railing");
      for (const $81 of [23, 24, 25]) {
        y = $81;
        $set($get(g, y), x, "sand");
      }
      for (let $82 = 26, $82e = CITY_H; $82 < $82e; $82 += 1) {
        y = $82;
        $set($get(g, y), x, "sea");
      }
    }
    for (let $83 = 3, $83e = 18; $83 < $83e; $83 += 1) {
      y = $83;
      {
        const $84 = "tree";
        $set($get(g, y), 0, $84);
        $set($get(g, y), (CITY_W - 1), $84);
      }
    }
    for (const $85 of [2, 14, 33, 48, 58]) {
      x = $85;
      $set($get(g, 9), x, "lamp");
    }
    for (const $86 of [3, 16, 27, 36, 47, 57]) {
      x = $86;
      $set($get(g, 21), x, "lamp");
    }
    for (const $87 of [[1, 2, 3], [13, 14, 15], $b.range(26, 35), [45, 46, 47]]) {
      cols = $87;
      for (const $88 of cols) {
        x = $88;
        for (let $89 = 13, $89e = 19; $89 < $89e; $89 += 1) {
          y = $89;
          $set($get(g, y), x, "path");
        }
      }
    }
    {
      const $90 = "tree";
      $set($get(g, 14), 28, $90);
      $set($get(g, 16), 32, $90);
    }
    area = $K(Area, null, ["city", ["city"], g, "Saltmarsh Regis"], {edge: "sea"});
    for (let $91 = 22, $91e = CITY_H; $91 < $91e; $91 += 1) {
      y = $91;
      for (let $92 = $get(PIER_X, 0), $92e = ($get(PIER_X, 1) + 1); $92 < $92e; $92 += 1) {
        x = $92;
        $set($get(g, y), x, (($in(x, PIER_X) || (y === (CITY_H - 1))) ? "pierrail" : "deck"));
      }
    }
    for (let $93 = $get(PIER_X, 0), $93e = ($get(PIER_X, 1) + 1); $93 < $93e; $93 += 1) {
      x = $93;
      $set($get(g, 22), x, "white");
    }
    $set($get(g, $get(GATE, 1)), $get(GATE, 0), "gate_shut");
    $set($get(g, $get(LADDER, 1)), $get(LADDER, 0), "ladder");
    blocks = $add((($94) => {
      const $r = [];
      let sid, s;
      for (const $95 of $94) {
        const $96 = $u($95);
        sid = $96[0];
        s = $96[1];
        $r.push($add([sid], s));
      }
      return $r;
    })(SITES.items()), (($97) => {
      const $r = [];
      let h;
      for (const $98 of $97) {
        h = $98;
        $r.push($add([null, null], h));
      }
      return $r;
    })(HOUSES));
    for (const $99 of blocks) {
      const $100 = $u($99);
      sid = $100[0];
      name = $100[1];
      x0 = $100[2];
      x1 = $100[3];
      front = $100[4];
      back = $100[5];
      wall = $100[6];
      rf = $100[7];
      for (let $101 = $min2(front, back), $101e = ($max2(front, back) + 1); $101 < $101e; $101 += 1) {
        y = $101;
        for (let $102 = x0, $102e = (x1 + 1); $102 < $102e; $102 += 1) {
          x = $102;
          $set($get(g, y), x, ($in(y, [front, back]) ? wall : rf));
        }
      }
      dx = Math.floor($add(x0, x1) / 2);
      for (let $103 = x0, $103e = (x1 + 1); $103 < $103e; $103 += 1) {
        x = $103;
        if ((!$in(x, [dx, (dx + 1)]) && $T($mod($sub(x, x0), 2)))) {
          $set($get(g, front), x, "glass");
        }
      }
      $set($get(g, front), dx, "door");
      if (!$T(sid)) {
        continue;
      }
      $set($get(g, front), (dx + 1), ($in(sid, SIGNS) ? ("sign_" + sid) : "clockface"));
      $set(area.links, [dx, front], ["bld", sid]);
      $set(area.labels, [dx, front], name);
    }
    for (const $104 of [20, 42]) {
      x = $104;
      $set($get(g, 22), x, "steps");
    }
    for (const $105 of SHELTER) {
      x = $105;
      $set($get(g, 20), x, "shelter");
    }
    $set($get(g, $get(LILY, 1)), $get(LILY, 0), "lilybench");
    {
      const $106 = "bench";
      $set($get(g, 19), 39, $106);
      $set($get(g, 19), 53, $106);
    }
    $set($get(g, $get(TIDEBOARD, 1)), $get(TIDEBOARD, 0), "tideboard");
    for (const $107 of HUTS) {
      x = $107;
      $set($get(g, 23), x, "hut");
    }
    $set($get(g, $get(HUT7, 1)), $get(HUT7, 0), "hut7");
    $set(area.labels, [$get(SHELTER, 2), 20], "the shelter");
    $set(area.labels, LILY, "a bench");
    $set(area.labels, HUT7, "the beach huts");
    $set(area.labels, GATE, "the pier");
    area.start = [7, 9];
    area.lit = (() => {
      const $r = new $S();
      let y, x, dx, dy;
      for (let $109 = 0, $109e = area.h; $109 < $109e; $109 += 1) {
        y = $109;
        for (let $110 = 0, $110e = area.w; $110 < $110e; $110 += 1) {
          x = $110;
          if (!(($get($get(g, y), x) === "lamp"))) continue;
          for (let $111 = -4, $111e = 5; $111 < $111e; $111 += 1) {
            dx = $111;
            for (let $112 = -4, $112e = 5; $112 < $112e; $112 += 1) {
              dy = $112;
              if (!(((Math.abs(dx) + Math.abs(dy)) <= 5))) continue;
              $r.add([(x + dx), (y + dy)]);
            }
          }
        }
      }
      return $r;
    })();
    area.lit = $bits("|=", area.lit, (() => {
      const $r = new $S();
      let x, y;
      for (let $114 = 27, $114e = 34; $114 < $114e; $114 += 1) {
        x = $114;
        for (let $115 = 33, $115e = 37; $115 < $115e; $115 += 1) {
          y = $115;
          $r.add([x, y]);
        }
      }
      return $r;
    })());
    return area;
  };
  $M.make_city = make_city;
  ROLES = ["arthur", "rose", "edith", "vera", "dennis", "frank"];
  $M.ROLES = ROLES;
  ROOM_TILES = $d(["W", "wall", "w", "window", "E", "exit", ",", "boards", "_", "carpet", ".", "lino", ":", "flags", "r", "rails", "p", "platform", "=", "counter", "b", "bookcase", "h", "pigeonholes", "u", "urn", "S", "stove", "T", "table", "c", "chair", "e", "seat", "a", "armchair", "B", "bed", "d", "desk", "P", "plant", "X", "safe", "N", "noticeboard", "F", "photo", "Z", "zara", "m", "machine", "K", "works", "L", "oillamp", "k", "cardtable", "I", "piano", "M", "mat"]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["station", ["platform", ["rrrrrrrrrrrrrrrr", "pppppppppppppppp", "pepp6ppp23ppeppp", "pppppppppppppppp", "WWNWWWW:WWwWwWWW", "Wb:::::::::::::W", "Wb:::::::::=:::W", "WWWWWWWEWWWWWWWW"]], "post", ["lino", ["WWWWWWWWWWWW", "Whhh.3...hhW", "W=======...W", "W..........W", "WP.6....N.PW", "WWWWWEWWWWWW"]], "police", ["lino", ["WWWWWWWWWWWW", "WN.bb..bb..W", "W...d6..5..W", "W..........W", "Wc.c..3..4PW", "WWWWWEWWWWWW"]], "cottage", ["boards", ["WWWFWWWWWWWW", "WB,,,,__a_SW", "W,,,,,_1__,W", "W,Tc,,____,W", "Wb,,,,,,,,PW", "WWWWWEWWWWWW"]], "tea", ["lino", ["WWWWWWWWWWWWWW", "WS......2..bPW", "W.=====u====.W", "W............W", "W.T3..T4..T5.W", "W............W", "WP....M.....PW", "WWwWwWEWwWwWWW"]], "office", ["boards", ["WWWWWWXWWWWW", "Wb,,,4,,,,bW", "Wb,,dd,,,,bW", "W,,,,,,,,,,W", "WN,,3,,,,c,W", "WP,,,,,,,,PW", "WWWwWEWwWWWW"]], "hall", ["boards", ["WWWWWWWWWWWWWWWW", "WI,,,,,,,,==2,SW", "W,,,,,,,,,,,,,,W", "W,ck3,,4kc,,ck,W", "W,,,,,,,,,,,,,,W", "W,ckc,,ckc6,c5,W", "WN,,,,,,,,,,,,PW", "WWWwWwWEWwWwWWWW"]], "arcade", ["boards", ["WwWWWWWWWWWwW", "W,m,m,m,m,m,W", "W,,,,,,,,,,,W", "WZ,,,5,,4,,mW", "W,,,,,,,6,,,W", "W,m,m,,m,m,,W", "WWWWWWEWWWWWW"]], "clock", ["boards", ["WWWWWKKWWWWW", "W,,,,,,,,,,W", "WL,1,,2,,,cW", "W,,,,,,,,,,W", "WWwWWEWWwWWW"]]]);
  $M.ROOMS = ROOMS;
  make_interior = (sid) => {
    let floor, rows, w, h, g, area, y, row, x, ch;
    {
      const $116 = $get(ROOMS, sid);
      const $117 = $u($116);
      floor = $117[0];
      rows = $117[1];
    }
    { const $118 = $b.len($get(rows, 0)), $119 = $b.len(rows);
      w = $118;
      h = $119;
    }
    g = blank(w, h, floor);
    area = Area("inside", ["bld", sid], g, $get($get(SITES, sid), 0));
    area.site = sid;
    { let $120n = 0; for (const $120 of rows) {
      y = $120n++;
      row = $120;
      if (($b.len(row) !== w)) {
        throw $err("ValueError", $fmt("%s row %d", [sid, y]));
      }
      { let $121n = 0; for (const $121 of row) {
        x = $121n++;
        ch = $121;
        if ($n.isdigit(ch)) {
          $set(area.spots, $get(ROLES, ($b.int(ch) - 1)), [x, y]);
          continue;
        }
        $set($get(g, y), x, $get(ROOM_TILES, ch));
        if ((ch === "E")) {
          area.start = [x, (y - 1)];
        }
      } }
    } }
    return area;
  };
  $M.make_interior = make_interior;
  PLACES = $d(["station", ["bld", "ST"], "post", ["bld", "PO"], "police", ["bld", "PS"], "cottage", ["bld", "CO"], "tea", ["bld", "TR"], "office", ["bld", "OF"], "hall", ["bld", "MH"], "arcade", ["bld", "AR"], "clock", ["bld", "CH"], "gate", [$d(["arthur", [31, 21], "edith", [29, 21], "frank", [29, 20]]), "PG"], "bench", [$d(["arthur", [22, 20]]), "BE"], "shelter", [$d(["vera", [10, 21], "dennis", [11, 21]]), "SH"], "hut", [$d(["dennis", [52, 24]]), "HU"], "home_v", [[54, 9], "--"], "home_d", [[52, 12], "--"], "home_e", [[28, 9], "--"]]);
  $M.PLACES = PLACES;
  PLACE_NAMES = [["ST", "station"], ["PO", "post office"], ["PS", "police house"], ["CO", "Arthur's cottage"], ["TR", "tea rooms"], ["OF", "Pier Company office"], ["MH", "Mission Hall"], ["AR", "arcade"], ["CH", "clock-house"], ["PG", "pier gate"], ["BE", "bench"], ["SH", "shelter"], ["HU", "beach huts"], ["..", "walking"]];
  $M.PLACE_NAMES = PLACE_NAMES;
  PLANS = $d(["arthur", "cottage, 8:30 gate, 13:00+ bench, 13:35+ gate, 17:00+ clock, 18:00+ cottage, 20:45+ clock", "rose", "tea, 9:10+ station, 9:28+ tea, 18:30+ hall, 22:30+ tea", "edith", "station, 7:20 post, 8:25 tea, 8:40 office, 8:55 police, 9:08 gate, 9:25 post, 13:00+ tea, 13:40+ post, 17:45+ home_e, 18:45+ hall, 23:05+ home_e", "vera", "home_v, 8:20+ office, 12:30+ tea, 13:30+ office, 15:35+ shelter, 16:20+ office, 17:45+ home_v, 18:40+ hall", "dennis", "home_d, 7:55+ tea, 8:50+ arcade, 15:35+ shelter, 16:20+ hut, 16:55+ tea, 18:00+ home_d, 22:35+ hut, 23:20+ arcade", "frank", "station, 7:30+ police, 10:00+ gate, 10:40+ police, 14:00+ post, 14:30+ police, 18:45+ hall, 21:00+ station, 21:50+ police"]);
  $M.PLANS = PLANS;
  day_plan = (role) => {
    let stops, out, when, place;
    stops = (($122) => {
      const $r = [];
      let s;
      for (const $123 of $122) {
        s = $123;
        $r.push($n.split(s));
      }
      return $r;
    })($n.split($get(PLANS, role), ","));
    out = [[0, $get($get(stops, 0), 0), 1]];
    for (const $124 of $slice(stops, 1)) {
      const $125 = $u($124);
      when = $125[0];
      place = $125[1];
      $n.append(out, [hm($n.rstrip(when, "+")), place, $b.int($n.endswith(when, "+"))]);
    }
    return out;
  };
  $M.day_plan = day_plan;
  NAMES = $d(["arthur", "Arthur Pell", "rose", "Rose Tully", "edith", "Edith Noakes", "vera", "Vera Lomax", "dennis", "Dennis Crake", "frank", "Constable Bright"]);
  $M.NAMES = NAMES;
  FIRST = $d(["arthur", "Arthur", "rose", "Rose", "edith", "Edith", "vera", "Vera", "dennis", "Dennis", "frank", "Frank"]);
  $M.FIRST = FIRST;
  JOBS = $d(["arthur", "the keeper of the pier", "rose", "who runs the tea rooms", "edith", "the postmistress", "vera", "who owns the pier", "dennis", "who mends the machines in the arcade", "frank", "the constable"]);
  $M.JOBS = JOBS;
  generate_world = (seed) => {
    let rng;
    rng = random.Random(seed);
    return $d(["seed", seed, "number", $fmt("%d-%d-%d", [rng.randrange(10, 40), rng.randrange(40, 70), rng.randrange(70, 99)])]);
  };
  $M.generate_world = generate_world;
  FACTS = $d(["fire", ["FIRE", "The pier burns, late at night. At eight minutes to midnight its clock stops, and I'm on the platform, and it's ten past seven in the morning. Nobody else remembers."], "lamp", ["", "There was a lamp lit in the clock-house window when it burned. Somebody's in there."], "daughter", ["", "Rose Tully, at the tea rooms, is Arthur Pell's daughter. They haven't spoken in nine years."], "lily", ["LILY", "Lily Pell, Arthur's wife and Rose's mother, died in October 1949. There's a bench to her on the promenade: SHE LIKED TO HEAR IT STRIKE."], "blame", ["", "Arthur was out on the pier winding the clock when Lily died. Rose has never forgiven him."], "strike", ["STRIKE", "Lily SENT him. The clock had run down, and she wanted to hear it strike once more. She heard it. Rose doesn't know: he never told her."], "letter", ["LETTER", "Edith brings Rose a letter in Arthur's hand with the morning post. Rose puts it in her apron, unopened, and at six it goes in the stove."], "waiting", ["WAITING", "Arthur will be in the clock-house till midnight, waiting for Rose. That's what the letter says. Nobody else knows he's up there: they think he goes home at nine."], "wound", ["", "Arthur winds the clock at midnight, every night. He's never missed."], "unwound", ["", "No fire, and it made no difference. Rose didn't come, and Arthur let the clock run down. If nobody winds it at midnight, Tuesday doesn't end."], "burnt", ["", "Rose got him out, and the clock burned without them. With no clock to wind, Tuesday doesn't end."], "thick", ["SHELTER", "Edith says Vera Lomax and Dennis Crake meet in the shelter on the promenade, Tuesdays at four."], "hush", ["", "Vera and Dennis stop talking if they can see me. But the shelter has two sides."], "plan", ["PLAN", "Vera is paying Dennis a hundred pounds to burn the pier tonight. He lights it at twenty to twelve. They both think it'll be empty."], "can", ["PARAFFIN", "The paraffin goes into beach hut number 7 at about half past four, and Dennis fetches it at ten to eleven."], "vera_too", ["", "Get rid of the paraffin and Dennis goes and tells Vera, and Vera uses the lamp oil and does it herself."], "number", ["", "Vera's safe opens to %(number)s. She opens it at five past ten, and doesn't care who's in the room."], "latch", ["", "Vera has her lunch at the tea rooms from half past twelve, and leaves the office on the latch."], "policy", ["POLICY", "The pier's insured for £12,000, and the policy runs out tonight, at midnight. It's in Vera's safe, with a receipt: D. CRAKE, £50 ON ACCOUNT, £50 WEDNESDAY."], "tide", ["", "Low tide from half past nine tonight. East of the pier you can walk out on the sand to the ladder, when the gate's shut."], "delay", ["", "Get Edith gossiping before her round and she's three quarters of an hour late with it. Rose is out from ten past nine till half past, fetching the flour."]]);
  $M.FACTS = FACTS;
  FACT_WORDS = (($126) => {
    const $r = new $D();
    let f, w, _;
    for (const $127 of $126) {
      const $128 = $u($127);
      f = $128[0];
      const $129 = $u($128[1]);
      w = $129[0];
      _ = $129[1];
      if (!$T(w)) continue;
      $r.set(w, f);
    }
    return $r;
  })(FACTS.items());
  $M.FACT_WORDS = FACT_WORDS;
  WORDS = $add($add(["TODAY", "TONIGHT", "PIER", "CLOCK", "ARTHUR", "ROSE", "EDITH", "VERA", "DENNIS", "FRANK", "GOSSIP", "TIDE", "WHIST", "MONEY", "TRAIN"], $b.tuple(FACT_WORDS)), ["PAPERS"]);
  $M.WORDS = WORDS;
  FIRST_WORDS = ["TODAY", "TONIGHT", "PIER"];
  $M.FIRST_WORDS = FIRST_WORDS;
  has = (...facts) => {
    return ((g) => (($130) => {
      let f;
      for (const $131 of $130) {
        f = $131;
        if (!$in(f, g.facts)) return false;
      }
      return true;
    })(facts));
  };
  $M.has = has;
  flag = (...flags) => {
    return ((g) => (($132) => {
      let f;
      for (const $133 of $132) {
        f = $133;
        if (!($in(f, $get(g.st, "flags")))) return false;
      }
      return true;
    })(flags));
  };
  $M.flag = flag;
  at = (role, ...places) => {
    return ((g) => $in(g.place_of(role), places));
  };
  $M.at = at;
  after = (t) => {
    return ((g) => $ge(g.clock(), hm(t)));
  };
  $M.after = after;
  both = (...conds) => {
    return ((g) => (($134) => {
      let c;
      for (const $135 of $134) {
        c = $135;
        if (!($T(c(g)))) return false;
      }
      return true;
    })(conds));
  };
  $M.both = both;
  GREET = $d(["arthur", [[both(at("arthur", "clock"), flag("comes"), at("rose", "clock")), "(He has his cap off. He looks about thirty.) Come in, come in. Have you met my daughter?"], [both(at("arthur", "clock"), after("20:00")), "(He's half out of his chair before he sees it's you.) Oh. No, that's all right. I thought you were somebody else."], [at("arthur", "bench"), "Sit down if you like. She never minded company."], [at("arthur", "cottage"), "It's open! It's always open. What can I do for you?"], [null, "Morning. Pier's threepence, and you can stop as long as you like, till five. Arthur Pell. I keep it, and I keep the CLOCK."]], "rose", [[both(at("rose", "clock"), flag("comes")), "I brought him a flask. Nine years, and I brought him a FLASK."], [at("rose", "hall"), "Tea's a penny, biscuit's a ha'penny, and you're not allowed to look at anybody's hand."], [at("rose", "tea"), "Sit anywhere, love. Rose Tully. There's tea, there's toast, and there's tea."], [null, "Can't stop, love."]], "edith", [[at("edith", "station"), "Off the train? Nobody gets off the train. Not in October. Edith Noakes, Post Office. I don't GOSSIP, so don't ask me to."], [at("edith", "hall"), "Shh. Hearts are trumps. ... Well, go on, quickly."], [null, "Edith Noakes, Post Office. I don't GOSSIP, so don't ask me to."]], "vera", [[flag("arrested"), "I have nothing to say to you. I have nothing to say to anybody until Mr. Harbottle comes from Lewes."], [at("vera", "hall"), "Are you playing? No? Then you're standing in my light."], [null, "Vera Lomax. The Pier Company. If it's about a refund, write."]], "dennis", [[flag("confess"), "I told him. I told him all of it. ... I feel better. Is that daft?"], [at("dennis", "arcade"), "Mind that one, it bites. Dennis. I keep this lot going, God help me. Have a go on Madame Zara: she's the only one that works."], [both(at("dennis", "hut"), after("22:00")), "Jesus! What are you, the ghost of the beach? Go home."], [null, "All right? Dennis Crake."]], "frank", [[at("frank", "station"), "Morning, {sir}. Constable Bright. Staying long in Saltmarsh Regis? No. Nobody does."], [both(at("frank", "arcade"), flag("police")), "(In a whisper, from behind the Laughing Sailor.) Get DOWN, {sir}."], [null, "Constable Bright, {sir}. What can I do for you?"]]]);
  $M.GREET = GREET;
  ARTHUR_OUT = "I wouldn't leave now if the King came and asked me. The Queen. If she walks up that pier and there's no lamp in the window, that's that, isn't it? That's nine years and then that's that.";
  $M.ARTHUR_OUT = ARTHUR_OUT;
  ANSWERS = $d(["arthur", $d(["TODAY", [[both(after("20:00"), has("waiting")), "Same as any day. I say that. It isn't, is it?", []], [null, "Here till one, and then I have my sandwich on the bench along the promenade. Back here till five. Home by nine, bed by ten. Same as any day.", ["told:arthur"]]], "TONIGHT", [[both(at("arthur", "clock"), after("20:00")), "I'm WAITING. I wrote to Rose. My daughter. I said, I'll be in the clock-house till midnight, with the lamp lit, and if you'll come I'll tell you a thing I should have told you nine years ago. ... She'll be busy. There's the whist.", ["fact:waiting", "fact:daughter"]], [null, "Tonight? I'll be at home. (He looks at the end of the pier when he says it.) Bed by ten.", ["told:arthur"]]], "PIER", [[null, "Eighteen ninety-two, and she'll see me out. There's folk say she's finished. VERA says it, and she owns her. Dry as a biscuit, mind, after that summer. I don't let them smoke past the arcade.", []]], "CLOCK", [[null, "Ah. Now. Eight-day clock, it was built, but it only goes the one since the war. So I wind her at midnight, every night, thirty-one years. Never missed. You can't let a clock like that stop. I don't know what'd happen.", ["fact:wound"]]], "ROSE", [[flag("comes"), "(He just shakes his head, and smiles, and blows his nose.)", []], [null, "She does a lovely tea, I'm told. ... She's my daughter. We don't speak. It's her that doesn't, and she's a right to it.", ["fact:daughter"]]], "LILY", [[((g) => !(($T(at("arthur", "bench")(g)) || $T(at("arthur", "cottage")(g)) || $T(both(at("arthur", "clock"), after("20:00"))(g))))), "(His face shuts.) Not while I'm working. I have my dinner with her at one o'clock. On the bench.", ["fact:lily"]], [null, "Nine years on Sunday. Rose'll have told you I was out winding the clock when she went. So I was. But it was LILY sent me. It had run down, with me sitting up with her, and she says, Arthur, I can't hear it. Go and make it STRIKE. So I ran. And I wound it, and it struck twelve, and the doctor says she smiled. ... I never told Rose. She'd got the one parent left to be angry with. I thought, let her.", ["fact:strike", "fact:lily", "fact:blame", "fact:daughter"]]], "STRIKE", [[null, "You'd tell her that? ... I can't. I've tried it in front of the glass. If you can, if you can find the moment, I'd be obliged to you.", []]], "LETTER", [[flag("comes"), "She read it. She's coming. Is she? She said so?", []], [null, "How do you know about that? (He takes his cap off and puts it on again.) Has she opened it? ... No. Well. It says where I'll be, if she wants me.", []]], "WAITING", [[null, "Who told you that? ... Don't you say anything to anybody. They'd only be kind about it.", []]], "FIRE", [[both(at("arthur", "clock"), after("20:00")), ARTHUR_OUT, []], [null, "Fire? On my pier? (He looks at the sky, and the sea, and you.) You want to get some breakfast inside you.", []]], "PLAN", [[both(at("arthur", "clock"), after("20:00")), ("VERA would? ... She would, too. Then you want Frank Bright, not me. " + ARTHUR_OUT), []], [null, "Burn it? Miss Lomax? No. Her grandfather built it. You tell FRANK, if you think so. He'll want to see it written down.", []]], "VERA", [[null, "Miss Lomax. She's not a bad woman. She's a woman with a bad pier.", []]], "DENNIS", [[null, "Good hands. Can't keep money in them. He's all right, Dennis. He sees me off at nine, some nights, and locks up.", []]], "EDITH", [[null, "She'll tell you she doesn't GOSSIP. Don't stop her before her round, or nobody gets a letter till dinner time.", []]], "FRANK", [[null, "Frank? He was in my Sunday school class. He cried at Jonah.", []]], "TIDE", [[null, "It goes right out tonight, half past nine on. You could walk round to the landing-stage ladder and not get your socks wet. We used to, courting.", ["fact:tide"]]], "WHIST", [[null, "Not for me. Rose does the teas.", []]], "TRAIN", [[null, "Last one's twenty to ten. If you're going.", []]]]), "rose", $d(["TODAY", [[null, "Here. I'm always here. I nip up to the station for the flour at ten past nine, and then I shut at six and do the teas at the WHIST.", ["told:rose"]]], "TONIGHT", [[flag("comes"), "I'm going up the PIER. Half past ten, when I've washed up. I've still got my key, isn't that stupid? Nine years in the button box.", []], [null, "Teas at the Mission Hall till half past ten, and then bed.", ["told:rose"]]], "PIER", [[null, "I don't go on it.", []]], "CLOCK", [[flag("soft"), "I hear it every night, you know. I put the pillow over my head. She was LISTENING for it.", []], [null, "You can hear it all over town, worse luck. There's one thing that man never missed in his life, and it wasn't us.", []]], "ARTHUR", [[flag("soft"), "Dad. ... I haven't said that out loud in nine years. It sounds like somebody else's word.", []], [has("daughter"), "Yes, he's my father. No, I don't. My mother was asking for him, and he was out on that pier winding his precious CLOCK. He came back and she'd gone. That's all. There's jam or there's marmalade.", ["fact:blame"]], [null, "Keeps the pier. Did you want jam with that?", []]], "LILY", [[flag("soft"), "She'd have knocked our heads together.", []], [null, "That's my mother's name. (She puts the teapot down.) He was out winding the CLOCK. She died, and he was winding the clock. They put it on the bench like a joke.", ["fact:blame", "fact:daughter"]]], "LETTER", [[((g) => ($get(g.st, "letter") === "read")), "(She touches her apron pocket. It's open, now, and it's been folded and unfolded a good few times.)", []], [((g) => ($get(g.st, "letter") === "burnt")), "It went in the stove. They all go in the stove. ... Why? What did it say?", []], [((g) => $in($get(g.st, "letter"), [null, "mat"])), "What letter? Edith's not been.", []], [null, "He sends one every October. I know the writing. It goes in the stove at six o'clock, with the others.", ["fact:letter", "fact:daughter"]]], "STRIKE", [[flag("comes"), "I know. I know. You told me. Tell me again.", []], [((g) => $in($get(g.st, "letter"), ["pocket", "mat"])), "She SENT him? (She doesn't say anything for so long that the kettle boils dry.) She said it to me, too. 'I can't hear it, Rosie.' I thought she was wandering. I never told him that. I never told him. (She takes the letter out of her apron, and opens it with a butter knife, and reads it.) ... He'll be up there till midnight, the silly old fool. With his chest. I'll go when I've done the teas.", ["flag:soft", "do:rose_comes", "fact:waiting", "fact:letter"]], [null, "She SENT him? (She sits down, on the wrong side of the counter.) 'I can't hear it, Rosie.' She said it to me, too. I thought she was wandering. ... And he's never said. What do I do? I don't even know where he'd be.", ["flag:soft"]]], "WAITING", [[flag("comes"), "I'll be there. Half past ten.", []], [flag("soft"), "Till midnight? In the clock-house? With his chest? (She's already looking for her coat.) I'll go when I've done the teas. No: when I can. I'll go.", ["do:rose_comes"]], [null, "Then he can wait. He knows how that clock works; he can watch it. (But she's stopped drying the cup.)", []]], "FIRE", [[null, "On the pier? Good. ... No. I don't mean that.", []]], "PLAN", [[null, "VERA Lomax? She has the poached egg, every day, half past twelve to half past one, and she's never once left a tip. I'd believe anything.", ["fact:latch"]]], "VERA", [[null, "In here half past twelve on the dot, for an hour. Poached egg. She's so sure of herself she leaves her office on the latch.", ["fact:latch"]]], "DENNIS", [[null, "Breakfast and his tea, and he's had neither on the slate till this month. Horses. He's a nice boy. He'd give you his coat, if it was paid for.", []]], "EDITH", [[null, "Brings the post at half past eight. If she's late, somebody's got her started.", []]], "FRANK", [[null, "He asked me to the pictures once. In 1946. He's waiting for me to think it over.", []]], "WHIST", [[null, "Mission Hall, seven till eleven. VERA plays, EDITH cheats, and FRANK pretends not to see.", []]]]), "edith", $d(["TODAY", [[null, "Sort at the Post Office, out on my round at twenty-five past eight, Rose's first and the pier last. Then I'm behind my counter till a quarter to six, and it's the WHIST at seven.", ["told:edith"]]], "TONIGHT", [[null, "The WHIST drive, at the Mission Hall. It's all there is. VERA Lomax always stays to the end. She likes to be SEEN.", []]], "GOSSIP", [[flag("gossiped"), "I've said too much already.", []], [null, "Well! (She puts the bag down.) I don't. But. VERA Lomax has had four letters from the insurance, and one with a red stripe. And she and DENNIS Crake are in that SHELTER on the promenade every Tuesday at four, and it's not romance, dear, because he comes out looking sick. And ROSE at the tea rooms is ARTHUR Pell's own daughter, and nine years they've not spoken, since poor LILY. He writes to her. Every October. I carry it myself. She burns it. I could weep. ... Is that the TIME?", ["flag:gossiped", "fact:thick", "fact:daughter", "fact:lily", "fact:letter", "do:gossip"]]], "PIER", [[null, "It loses MONEY. It's always lost money. It was built to lose money, in a nice way, for people to walk up and down on.", []]], "CLOCK", [[null, "I set my watch by it. Everyone does. ARTHUR winds it at midnight. If it stopped I don't believe we'd know what day it was.", ["fact:wound"]]], "ARTHUR", [[null, "A saint, and a fool, and I was at school with him. Ask ROSE why they don't speak. No, don't. It was when LILY died. ... That's all you'll get. I don't GOSSIP.", ["fact:daughter"]]], "ROSE", [[null, "ARTHUR Pell's girl. You'd not know it, to see them cross the road.", ["fact:daughter"]]], "LILY", [[null, "Lily Pell. She used to sing. There's a bench.", ["fact:lily"]]], "LETTER", [[((g) => ($get(g.st, "letter") == null)), "For ROSE? It's in my bag, in ARTHUR's writing, and it's none of your business, and how did you know?", []], [null, "I delivered it. What she does with it is her own affair.", []]], "WAITING", [[null, "Till MIDNIGHT? Up there? Oh, the poor man. Somebody ought to tell Rose. Not me.", []]], "STRIKE", [[null, "(Edith Noakes, for once in her life, says nothing at all.)", []]], "VERA", [[null, "A policy here, a policy there. Four letters from the insurance since August. I only see the envelopes, dear. I can't help it if they're thin.", []]], "DENNIS", [[null, "Postal orders. To a turf accountant in Brighton. I only see the envelopes.", []]], "FRANK", [[null, "He does his rounds like a clockwork mouse. He'd not notice a murder unless it had been filled in properly.", []]], "SHELTER", [[null, "Tuesdays at four. I can see it from the sorting room, if I stand on the stool. Not that I'd HEAR anything. You'd have to be right round the back of it.", ["fact:thick"]]], "MONEY", [[null, "VERA hasn't any. She's got a pier.", []]], "FIRE", [[null, "Don't say that! With this dry wood?", []]], "POLICY", [[null, "I KNEW it was thin.", []]], "PLAN", [[null, "I must sit down. I must tell somebody. I must tell EVERYBODY. (She won't, though: it's the one thing she's ever been too frightened to repeat.)", []]], "WHIST", [[null, "Seven till eleven. I've a system.", []]], "TIDE", [[null, "It's on the board, by the pier.", []]]]), "vera", $d(["TODAY", [[null, "I am at my desk all day, as you see, with an hour for lunch. And at the WHIST this evening, until the very end. Anyone will tell you so.", ["told:vera"]]], "TONIGHT", [[null, "The WHIST drive. Until the very end. Do ask anybody.", ["told:vera"]]], "PIER", [[null, "My grandfather built it, my father painted it, and I shall have the privilege of paying for it until I die. Or it does.", []]], "CLOCK", [[null, "Four shillings a week, to have a man wind a clock.", []]], "ARTHUR", [[null, "He goes home at nine. Every night. You could set the clock by it. (It's an odd thing to say twice: but she does.) Nine.", []]], "ROSE", [[null, "Her eggs are reliable.", []]], "DENNIS", [[null, "Mr. Crake maintains the machines. I hardly know the man.", []]], "EDITH", [[null, "That woman steams things.", []]], "FRANK", [[null, "Constable Bright? I partner him at the WHIST. He trusts me completely.", []]], "MONEY", [[null, "I beg your pardon?", []]], "SHELTER", [[null, "At four o'clock? I was in my office. I'm always in my office. (She writes something down. It looks like a description of you.)", []]], "POLICY", [[null, "(She goes quite still.) I don't know who you've been talking to. All businesses are insured. Good day.", []]], "PLAN", [[null, "What an extraordinary thing to say. Do you know what they'd call you, if you said it to anyone who mattered? I'd start with 'stranger'. ... Good day.", []]], "WAITING", [[null, "(For a moment you think it's gone in.) Then Mr. Pell is where he's no business to be. He goes home at NINE. (She looks at the sea until you go away.)", []]], "FIRE", [[null, "It would be a great loss to the town.", []]], "WHIST", [[null, "Seven o'clock. I never leave before the end.", []]]]), "dennis", $d(["TODAY", [[null, "Up to my elbows in the Laughing Sailor till five, then tea at Rose's, then an early night. Why, who's asking?", ["told:dennis"]]], "TONIGHT", [[null, "Early night. I said. (He's tapping his foot like a sewing machine.)", ["told:dennis"]]], "PIER", [[null, "She's had it. The wiring's older than me. One spark and ... well. One of these days. It'd be a kindness.", []]], "CLOCK", [[null, "That's ARTHUR's. I'm not let touch it.", []]], "ARTHUR", [[null, "Salt of the earth. Taught me to solder. He's home by nine, every night, regular as you like. I CHECKED. I mean, I've seen him.", []]], "ROSE", [[null, "She lets me have it on the slate. I'm going to pay her. Wednesday.", []]], "EDITH", [[null, "She counts my postal orders.", []]], "FRANK", [[null, "What's he want?", []]], "VERA", [[null, "Miss Lomax? She pays my wages. When she pays them.", []]], "MONEY", [[null, "I'm all right for money. I will be. Wednesday.", []]], "SHELTER", [[null, "I like the view.", []]], "FIRE", [[null, "What fire? Who said fire? (He's dropped his screwdriver.)", []]], "PARAFFIN", [[null, "It's for the heater. I've got a heater.", []]], "POLICY", [[null, "I don't know about any policy. That's HER side of it. I mean.", []]], "PLAN", [[flag("confess"), "I've told FRANK. It's all right.", []], [null, "(He's gone grey.) Keep your voice down. It's an empty pier. It's planks! Nobody's on it, ARTHUR's home by nine, I wouldn't, I'd never, if there was anybody ON it. I owe people, all right? You don't know them.", []]], "WAITING", [[flag("confess"), "Don't. I keep thinking about it.", []], [null, "He's WHAT? Till midnight? Tonight? (He sits down on the nearest thing.) I'd have ... He taught me to solder. I'd have shut the gate behind me and gone home to bed. She said it was EMPTY. A hundred quid, she said, light it at twenty to twelve and it's an empty pier. ... I'm going to see FRANK Bright. Now. Before I think about it.", ["fact:plan", "do:confess"]]], "WHIST", [[null, "Cards for biscuits? No thanks.", []]]]), "frank", $d(["TODAY", [[null, "Police house, mostly. I look in at the pier at ten and the Post Office at two. The WHIST at seven, and then I see the last TRAIN off.", ["told:frank"]]], "TONIGHT", [[flag("police"), "I'll be in that arcade from eleven o'clock, {sir}, behind the Laughing Sailor. You go home to bed.", []], [null, "Quiet night. They're all quiet nights.", []]], "PIER", [[null, "Nothing ever happens on it, {sir}. It's what it's for.", []]], "CLOCK", [[null, "Never wrong. ARTHUR sees to that.", []]], "ARTHUR", [[null, "Taught me my Scripture. He and his ROSE don't speak, and it's a crying shame, and it's not a police matter.", ["fact:daughter"]]], "ROSE", [[null, "(He goes red to the helmet.) Mrs. Tully keeps a very clean establishment.", []]], "EDITH", [[null, "If it's happened, she's told me. If it hasn't, she's told me anyway.", []]], "VERA", [[null, "Miss Lomax is a very good whist player, {sir}. Never shows you a thing.", []]], "DENNIS", [[null, "He's not a bad lad. He owes some that are.", []]], "SHELTER", [[null, "It's not against the law to sit in a shelter, {sir}. We'd have nobody left.", []]], "FIRE", [[flag("police"), "Not tonight, {sir}.", []], [null, "A fire. Tonight. And how would {sir} know that? (He's got his notebook out, and he's writing, and you can see it isn't about the fire.)", []]], "PLAN", [[((g) => ($in("confess", $get(g.st, "flags")) || $in("police", $get(g.st, "flags")))), "It's all in hand, {sir}.", []], [null, "Miss LOMAX? That's a very serious thing to say about a lady, {sir}. I couldn't go near it without something in writing. Something I could hold.", []]], "POLICY", [[null, "Is that so? Then I'd want to SEE it, {sir}. In my hand.", []]], "PAPERS", [[flag("confess"), "Dennis told me there'd be a receipt. She kept a RECEIPT. Thank you, {sir}.", []], [flag("police"), "I've got them safe, {sir}.", []], [null, "(He reads the policy. He reads the receipt. He reads the policy again, with his finger under the date.) Twelve thousand pounds. Midnight TONIGHT. And she's been my whist partner for six years. ... I won't ask how you came by these, {sir}. I'll be in that arcade at eleven o'clock, in the dark. Not a word.", ["do:police"]]], "PARAFFIN", [[null, "It's not a crime to own paraffin, {sir}.", []]], "WAITING", [[null, "He's the keeper, {sir}. He can keep it as late as he likes.", []]], "STRIKE", [[null, "Then somebody ought to tell ROSE. Not me. I'd only drop something.", []]], "LILY", [[null, "Mrs. Pell. Half the town walked behind her.", []]], "WHIST", [[null, "MISS LOMAX and I are undefeated since Easter.", []]], "TRAIN", [[null, "Five past eight, twenty to one, quarter past five, and the last at twenty to ten. If you're wise, {sir}, you'll be on one.", []]]])]);
  $M.ANSWERS = ANSWERS;
  NAME_WORDS = $d(["LOMAX", "VERA", "PELL", "ARTHUR", "TULLY", "ROSE", "CRAKE", "DENNIS", "NOAKES", "EDITH", "BRIGHT", "FRANK"]);
  $M.NAME_WORDS = NAME_WORDS;
  SHRUGS = $d(["arthur", ["Couldn't tell you.", "Not that I've noticed."], "rose", ["Search me, love.", "Couldn't say. More tea?"], "edith", ["I wouldn't know. And if I wouldn't know...", "First I've heard of it, and I'm always the first."], "vera", ["I'm a busy woman.", "I really couldn't say."], "dennis", ["Dunno.", "Never heard of it."], "frank", ["I couldn't comment, {sir}.", "Not to my knowledge, {sir}."]]);
  $M.SHRUGS = SHRUGS;
  BYES = $d(["arthur", "Mind how you go.", "rose", "Ta-ta, love.", "edith", "I never said a word.", "vera", "Good day.", "dennis", "See you.", "frank", "Mind how you go, {sir}."]);
  $M.BYES = BYES;
  TOLD = $d(["arthur", $d([9, "PG", 10, "PG", 11, "PG", 13, "BE", 14, "PG", 15, "PG", 16, "PG", 21, "CO", 22, "CO", 23, "CO"]), "rose", $d([7, "TR", 8, "TR", 10, "TR", 11, "TR", 12, "TR", 13, "TR", 14, "TR", 15, "TR", 16, "TR", 17, "TR", 19, "MH", 20, "MH", 21, "MH"]), "edith", $d([7, "PO", 10, "PO", 11, "PO", 12, "PO", 14, "PO", 15, "PO", 16, "PO", 19, "MH", 20, "MH", 21, "MH", 22, "MH"]), "vera", $d([9, "OF", 10, "OF", 11, "OF", 14, "OF", 15, "OF", 16, "OF", 19, "MH", 20, "MH", 21, "MH", 22, "MH", 23, "MH"]), "dennis", $d([9, "AR", 10, "AR", 11, "AR", 12, "AR", 13, "AR", 14, "AR", 15, "AR", 16, "AR", 17, "TR", 22, "--", 23, "--"]), "frank", $d([9, "PS", 11, "PS", 12, "PS", 13, "PS", 15, "PS", 16, "PS", 17, "PS", 19, "MH", 20, "MH", 21, "ST"])]);
  $M.TOLD = TOLD;
  MUSIC = $d(["day", $d(["tempo", 132, "bar", 6, "chords", "F C7 F Bb  F C7 F C7", "lead", ["triangle", 0.5, 0.09], "melody", "\n            A4 - C5 - F5 - | E5 - - - C5 - |\n            A4 - C5 - A5 - | G5 - F5 - D5 - |\n            C5 - - - A4 - | Bb4 - G4 - E4 - |\n            F4 - A4 - C5 - | Bb4 - - - . .", "voices", [["triangle", 0.5, 0.18, "R2 - . . . ."], ["square", 0.25, 0.02, ". . T4 . F4 ."]], "drums", "k . h . h ."]), "night", $d(["tempo", 92, "bar", 6, "chords", "Dm A7 Dm Gm  Dm A7 Dm A7", "lead", ["triangle", 0.5, 0.08], "melody", "\n            F4 - A4 - D5 - | C#5 - - - A4 - |\n            F4 - A4 - F5 - | E5 - D5 - Bb4 - |\n            A4 - - - F4 - | G4 - E4 - C#4 - |\n            D4 - F4 - A4 - | C#5 - - - . .", "voices", [["triangle", 0.5, 0.18, "R2 - . . F2 ."]], "drums", "h . . h . ."]), "fire", $d(["tempo", 168, "bar", 8, "chords", "Dm Dm Bb A7  Gm Dm E7 A7", "lead", ["square", 0.25, 0.04], "melody", "\n            D5 . D5 E5 F5 . D5 . | A5 . G5 F5 E5 . D5 . |\n            Bb5 . A5 G5 F5 . D5 . | E5 - C#5 - A4 - - - |\n            G5 . G5 A5 Bb5 . G5 . | F5 . E5 D5 A4 . D5 . |\n            E5 . D5 C5 B4 . G#4 . | A4 - - - C#5 - E5 -", "voices", [["triangle", 0.5, 0.2, "R2 . R2 F2 R2 . F2 ."]], "drums", "k h s h k h s h"]), "wednesday", $d(["tempo", 126, "bar", 6, "chords", "F Bb C7 F  Dm Gm C7 F", "lead", ["triangle", 0.5, 0.1], "melody", "\n            C5 - F5 - A5 - | Bb5 - A5 - G5 - |\n            E5 - G5 - C6 - | A5 - - - F5 - |\n            D5 - F5 - A5 - | G5 - Bb5 - D6 - |\n            C6 - G5 - E5 - | F5 - - - - -", "voices", [["triangle", 0.5, 0.18, "R2 - . . . ."], ["square", 0.25, 0.025, ". . T4 . F4 ."]], "drums", "k . h . h ."])]);
  $M.MUSIC = MUSIC;
  TITLE = "The Same Tuesday";
  $M.TITLE = TITLE;
  BANNER = "THE SAME TUESDAY";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 8;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#1e4a50";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet"];
  $M.BOXED = BOXED;
  PANEL = "#16282e";
  $M.PANEL = PANEL;
  LOG_BG = "#0e1c20";
  $M.LOG_BG = LOG_BG;
  INK = "#eef0e6";
  $M.INK = INK;
  INK_DIM = "#94aab0";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#f0c878";
  $M.ACCENT = ACCENT;
  GOOD = "#98d8a0";
  $M.GOOD = GOOD;
  BAD = "#f08868";
  $M.BAD = BAD;
  TALK = "#a8d8e0";
  $M.TALK = TALK;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "quest", ACCENT]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "journal", "story"];
  $M.PAGED = PAGED;
  HELP = "THE SAME TUESDAY\n\nArrow keys / WASD   move; walk into people to\n                    talk, and into things to\n                    look at them\nSpace  wait a minute\nZ      wait longer, or until a time\nT      talk to whoever's beside you\nE      look at what's beside you\nJ      your notebook\nI      what's in your pockets\nM      map          V / B  sound / music on and off\n+ / -  zoom         N  new game\n\nIt's Tuesday. When it's over, it's Tuesday again, and\neverybody does just what they did before, at the same\nminute: except for whatever you do about it.\n\nA step takes half a minute. A question takes a whole\none. Talking to somebody who's on their way somewhere\nmakes them late.\n\nYour pockets empty every morning. Your notebook\ndoesn't. It keeps what you've found out, and the words\nyou've learned, which you can say to anybody from the\nstart of the next day. It keeps a timetable, too: who\nyou've seen where, and (in small letters) where they\ntold you they'd be. An ! is where those don't agree.\n\nFollow people. Be in the room. If you've no idea what\nto do, put your penny in Madame Zara, in the arcade.\n\nGamepad: d-pad moves, A waits or chooses, B backs\nout, X talks, Y the notebook, LB looks, RB waits\nlonger, View map, Start menu.\n\nEscape closes this; Space, Return or a tap turns\nthe page.\n";
  $M.HELP = HELP;
  HOURS = $b.range(7, 24);
  $M.HOURS = HOURS;
  ARRIVE_1 = ["Saltmarsh Regis. Tuesday, ten past seven in the morning.", "You only meant to change trains. There's a grey sea at the bottom of the street, a pier with a clock on the end of it, and nothing going your way until five past eight. It seems a pity not to look."];
  $M.ARRIVE_1 = ARRIVE_1;
  ARRIVE_N = ["Saltmarsh Regis. Tuesday, ten past seven in the morning.", "The same guard slams the same door. The same gull. 'Off the train?' says Edith Noakes to nobody in particular, because you haven't got to that bit yet."];
  $M.ARRIVE_N = ARRIVE_N;
  END_TEXT = $d(["clock", "The smoke comes up through the boards before the light does. Arthur gets to the door, and looks at it, and comes back and puts himself between you and the window. 'I'm sorry,' he says. 'I'm ever so sorry. You shouldn't have been here.' Over your heads the clock is still going. You listen to it.", "near", "By ten to twelve it's the brightest thing you've ever seen. The arcade goes first, and then the deck, plank by plank, like somebody running a thumb along a piano. There's a smell of paraffin. Out at the very end, in the clock-house window, there's a lamp. As you watch, somebody moves in front of it.", "far", "You hear the bell first, and then the shouting, and then you're at the window with everybody else. The pier's alight from the arcade to the sea. Right out at the end, in the clock-house, there's a lamp in the window. 'It's only the reflection,' somebody says. It isn't.", "saved", "They come down the landing-stage ladder with the sparks falling round them, Rose first, and then Arthur, in his good cap, with a lamp in his hand that he's forgotten to put down. They stand on the sand, holding on to each other, and watch the pier go. Nobody's hurt. Nobody's hurt! You're actually laughing. Then Arthur looks up at the clock-house, and says, very quietly: 'But who's going to wind it?'", "unwound", "Nothing burns. Ten to twelve, five to, and there's the pier in the dark with one lamp on the end of it, as it ought to be. You did it. You wait for midnight like a child on Christmas Eve. But nobody comes along the pier. And at a minute to twelve Arthur Pell looks at the door, and then at the winding-handle, and he sits down again. 'What for?' he says. The clock ticks, and ticks, and doesn't."]);
  $M.END_TEXT = END_TEXT;
  STOP_TEXT = "The clock stops.\n\nThere's a jolt, and a long squeal of brakes, and somebody slams a door.";
  $M.STOP_TEXT = STOP_TEXT;
  LEAVE_PAGES = ["The train pulls out. You get a corner seat, and watch the lights of Saltmarsh Regis go behind the hill, one at a time, with the clock last of all.", "You wake up at Lewes, and it's Wednesday. It really is. You buy a paper to make sure.\n\nThere's nothing in it about a fire. There's nothing in it about a pier. You ask at the window for a train back to Saltmarsh Regis, and the clerk runs a finger down the page, and then down the next.\n\n'Where?' says the clerk.", "You got away. They didn't. It's still Tuesday there. As far as you can tell, it always will be.\n\nUnless you were to fall asleep on that train again."];
  $M.LEAVE_PAGES = LEAVE_PAGES;
  WON_PAGES = $d(["start", "It's a minute to midnight, and there isn't a light on the pier but the one that should be there. In the clock-house Arthur Pell takes off his jacket, and folds it, and gets hold of the winding-handle. 'It's stiff,' he says. 'It wants two, really. Your mother used to.'\n\nAnd Rose puts down the flask, and takes the other side.", "strike", "It strikes twelve. You count them. You've never heard the last one before.\n\nAnd then, all over Saltmarsh Regis, with nobody taking the slightest notice, it's Wednesday.", "confess", "Dennis Crake told the magistrate all of it, and Arthur and Rose sat in the front row, and he got six months, and they kept his place for him. Rose let him off the slate. Vera Lomax got four years. Her receipt was Exhibit A.", "police", "Constable Bright stepped out from behind the Laughing Sailor with his lantern, and said the words, and got them in the right order. Dennis Crake got three years. He wouldn't look at Arthur. Vera Lomax got five. 'She never showed me a thing,' said Frank, for the rest of his life.", "expired", "The policy ran out at midnight, with a full can of paraffin and nobody to see the joke. Vera Lomax sold the pier to the council in the spring, for a pound. Dennis Crake never did say what he'd been going to do that night, but he went to see Arthur every Sunday, and nobody could get him to touch a horse.", "end", "The pier's still there. So is the clock. It takes two to wind it, these days.\n\nAnd you got off at Saltmarsh Regis to change trains, and you did. It took %s. The five past eight was on time."]);
  $M.WON_PAGES = WON_PAGES;
  ZARA = $d(["fire", "THE FLAMES REVEAL WHAT THE DAY CONCEALS. STAY UP LATE.", "lamp", "A LIGHT BURNS WHERE NONE SHOULD BE. WHO KEEPS THE CLOCK?", "tide", "THE GATE IS SHUT AT NIGHT. THE SEA IS NOT. READ THE BOARD BY THE PIER.", "waiting", "VISIT THE KEEPER OF THE HOURS AFTER NINE AT NIGHT, AND ASK HIM ABOUT TONIGHT. GO BY THE SAND.", "lily", "SOMEBODY WHO IS GONE LIKED TO HEAR IT STRIKE. SIT BY THE SEA AND READ.", "strike", "ASK AN OLD MAN ABOUT LILY. NOT AT HIS WORK. AT ONE O'CLOCK HE DINES WITH HER.", "thick", "ONE WHO DOES NOT GOSSIP KNOWS ALL. SHE HAS AN HOUR BEFORE HER ROUND.", "plan", "AT FOUR, TWO SIT LOOKING AT THE SEA. STAND BEHIND THEM. WHAT YOU CANNOT SEE CANNOT SEE YOU.", "both", "YOU HAVE ALL YOU NEED. ONE MUST BE TOLD WHO IS WAITING. ONE MUST BE TOLD WHO SENT HIM. BOTH BEFORE SIX."]);
  $M.ZARA = ZARA;
  Game = $class("Game", tilerpg.game.Game, {
    MENU_ENDINGS: ["won"],
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait_menu")], ["talk", "Talk", $attr(self, "talk_near")], ["look", "Look", $attr(self, "search")], ["journal", "Notebook", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.spent = 0;
      self.paths = $d([]);
      self.after_story = null;
      self.interrupt = false;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "talk_near"), "y", $attr(self, "journal"), "lb", $attr(self, "search"), "rb", $attr(self, "wait_menu")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["z Z", $attr(self, "wait_menu"), "t T", $attr(self, "talk_near")])));
    },
    new_game: function (who = null) {
      const self = this;
      if ((who == null)) {
        if ($T($getattr(self, "headless", false))) {
          who = "m";
        } else {
          self.reset_view();
          self.p = $d(["who", "m"]);
          if (!($T($getattr(self, "area", null)))) {
            {
              const $136 = 0;
              self.turn = $136;
              self.half = $136;
            }
            self.setup_world(1);
            self.forget();
            self.st = self.fresh_day();
            self.area = self.get_area(["bld", "station"]);
            self.pos = [7, 1];
            self.layout();
          }
          self.open_menu("Who gets off the 7:10 train?", [["A man in a fawn mackintosh", (() => self.new_game("m"))], ["A woman in a red coat", (() => self.new_game("f"))]]);
          $set(self.menu, "locked", true);
          return null;
        }
      }
      self.setup_world(random.randrange(2147483648));
      self.p = $d(["who", who]);
      self.forget();
      self.shell.log_clear();
      self.begin_day();
      self.say("Walk into people to talk to them. ? is help, and J is your notebook.", "info");
      return null;
    },
    forget: function () {
      const self = this;
      self.loop = 1;
      self.facts = [];
      self.words = $b.list(FIRST_WORDS);
      self.said = [];
      self.seen_at = $d([]);
      self.told = $d([]);
      self.history = [];
      self.city_seen = null;
      return null;
    },
    fresh_day: $static(() => {
      return $d(["flags", [], "items", ["a penny"], "letter", null, "can", null, "lit", null, "ended", null, "plans", (($137) => {
        const $r = new $D();
        let r;
        for (const $138 of $137) {
          r = $138;
          $r.set(r, day_plan(r));
        }
        return $r;
      })(ROLES)]);
    }),
    begin_day: function () {
      const self = this;
      let city, lines;
      city = self.cache.get(["city"]);
      if ($T(city)) {
        self.city_seen = city.seen;
      }
      self.cache = $d([]);
      self.reset_view();
      {
        const $139 = 0;
        self.turn = $139;
        self.half = $139;
      }
      self.spent = 0;
      self.city_pos = null;
      self.st = self.fresh_day();
      self.area = self.get_area(["bld", "station"]);
      self.pos = [7, 1];
      self.settle();
      lines = ((self.loop === 1) ? ARRIVE_1 : ARRIVE_N);
      self.say($get(lines, 0), "quest");
      self.say($get(lines, 1), "info");
      if ((self.loop > 1)) {
        self.say($fmt1("(Tuesday number %d. Your pockets are as they were, and there's a penny in one of them. Your notebook isn't as it was: it's all still there.)", self.loop), "quest");
      }
      self.sound.play("stairs");
      self.layout();
      self.see_people();
      self.save();
      return null;
    },
    saved_game: function () {
      const self = this;
      if ($T($get(self.st, "ended"))) {
        return $dict(self.notebook(), $d(["loop", (self.loop + 1), "st", self.fresh_day(), "turn", 0, "half", 0, "area", ["bld", "station"], "pos", [7, 1], "city_pos", null]));
      }
      return self.notebook();
    },
    notebook: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "who", $get(self.p, "who"), "loop", self.loop, "facts", self.facts, "words", self.words, "said", self.said, "seen_at", self.seen_at, "told", self.told, "history", self.history, "st", self.st, "turn", self.turn, "half", $attr(self, "half"), "area", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    can_save: function () {
      const self = this;
      return (($get(self.st, "ended") !== "won") && !(($T(self.menu) && $n.startswith($get(self.menu, "title"), "Who gets off"))));
    },
    restore: function (g) {
      const self = this;
      let area, x, y;
      self.setup_world($get(g, "seed"));
      if (!$in($get(g, "who"), ["m", "f"])) {
        throw $err("ValueError", "who");
      }
      self.forget();
      self.loop = $b.int($get(g, "loop"));
      self.facts = (($140) => {
        const $r = [];
        let f;
        for (const $141 of $140) {
          f = $141;
          if (!$in(f, FACTS)) continue;
          $r.push(f);
        }
        return $r;
      })($get(g, "facts"));
      self.words = (($142) => {
        const $r = [];
        let w;
        for (const $143 of $142) {
          w = $143;
          if (!$in(w, WORDS)) continue;
          $r.push(w);
        }
        return $r;
      })($get(g, "words"));
      self.said = (($144) => {
        const $r = [];
        let s;
        for (const $145 of $144) {
          s = $145;
          $r.push($b.list(s));
        }
        return $r;
      })($get(g, "said"));
      self.seen_at = (($146) => {
        const $r = new $D();
        let r, d;
        for (const $147 of $146) {
          const $148 = $u($147);
          r = $148[0];
          d = $148[1];
          $r.set(r, (($149) => {
            const $r = new $D();
            let h, c;
            for (const $150 of $149) {
              const $151 = $u($150);
              h = $151[0];
              c = $151[1];
              $r.set($b.int(h), c);
            }
            return $r;
          })(d.items()));
        }
        return $r;
      })($get(g, "seen_at").items());
      self.told = (($152) => {
        const $r = new $D();
        let r, d;
        for (const $153 of $152) {
          const $154 = $u($153);
          r = $154[0];
          d = $154[1];
          $r.set(r, (($155) => {
            const $r = new $D();
            let h, c;
            for (const $156 of $155) {
              const $157 = $u($156);
              h = $157[0];
              c = $157[1];
              $r.set($b.int(h), c);
            }
            return $r;
          })(d.items()));
        }
        return $r;
      })($get(g, "told").items());
      self.history = $b.list($get(g, "history"));
      self.st = $dict(self.fresh_day(), $get(g, "st"));
      { const $158 = $b.int($get(g, "turn")), $159 = $b.int($get(g, "half"));
        self.turn = $158;
        self.half = $159;
      }
      self.city_seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      area = self.get_area($b.tuple($get(g, "area")));
      {
        const $160 = $get(g, "pos");
        const $161 = $u($160);
        x = $161[0];
        y = $161[1];
      }
      if (!($T(area.inside(x, y)))) {
        throw $err("ValueError", "pos");
      }
      self.city_pos = $get(g, "city_pos");
      self.pos = [x, y];
      self.p = $d(["who", $get(g, "who")]);
      self.area = area;
      self.settle();
      self.say($fmt1("Saltmarsh Regis. Still Tuesday: %s.", clock_text(self.clock())), "quest");
      self.layout();
      return null;
    },
    get_area: function (key) {
      const self = this;
      let area;
      key = $b.tuple(key);
      if (!$in(key, self.cache)) {
        if ($eq(key, ["city"])) {
          area = make_city();
          if ($T(self.city_seen)) {
            area.seen = self.city_seen;
          }
        } else if ((($get(key, 0) === "bld") && $in($get(key, 1), SITES))) {
          area = make_interior($get(key, 1));
        } else {
          throw $err("ValueError", "bad area");
        }
        $set(self.cache, key, area);
      }
      return $get(self.cache, key);
    },
    front_of: function (sid) {
      const self = this;
      let x0, x1, front, back;
      {
        const $162 = $slice($get(SITES, sid), 1, 5);
        const $163 = $u($162);
        x0 = $163[0];
        x1 = $163[1];
        front = $163[2];
        back = $163[3];
      }
      return [Math.floor($add(x0, x1) / 2), (front + (($gt(front, back) && (front < 10)) ? 1 : -1))];
    },
    outside: function (role, place) {
      const self = this;
      let spot;
      if (($get(place, 0) === "@")) {
        return $b.tuple((($164) => {
          const $r = [];
          let v;
          for (const $165 of $164) {
            v = $165;
            $r.push($b.int(v));
          }
          return $r;
        })($n.split($slice(place, 1), ",")));
      }
      spot = $get($get(PLACES, place), 0);
      if ((spot === "bld")) {
        return self.front_of(place);
      }
      if ((spot instanceof $D)) {
        return $or(spot.get(role), () => $get(spot.values(), 0));
      }
      return spot;
    },
    path: function (a, b) {
      const self = this;
      let g, prev, q, out, x, y, dx, dy, n;
      if ($in([a, b], self.paths)) {
        return $get(self.paths, [a, b]);
      }
      g = self.get_area(["city"]).grid;
      { const $166 = $d([b, null]), $167 = deque([b]);
        prev = $166;
        q = $167;
      }
      while (($T(q) && !$in(a, prev))) {
        {
          const $168 = q.popleft();
          const $169 = $u($168);
          x = $169[0];
          y = $169[1];
        }
        for (const $170 of DIRS) {
          const $171 = $u($170);
          dx = $171[0];
          dy = $171[1];
          n = [$add(x, dx), $add(y, dy)];
          if (((($172) => (0 <= $172) && ($172 < CITY_W))($get(n, 0)) && (($173) => (0 <= $173) && ($173 < CITY_H))($get(n, 1)) && !$in(n, prev) && $in($get($get(g, $get(n, 1)), $get(n, 0)), NPC_GROUND))) {
            $set(prev, n, [x, y]);
            $n.append(q, n);
          }
        }
      }
      if (!$in(a, prev)) {
        throw $err("ValueError", $fmt("no way from %s to %s", [a, b]));
      }
      out = [a];
      while ($T($get(prev, $get(out, -1)))) {
        $n.append(out, $get(prev, $get(out, -1)));
      }
      $set(self.paths, [a, b], out);
      return out;
    },
    locate: function (role) {
      const self = this;
      let plan, now, i, way, gone;
      plan = $get($get(self.st, "plans"), role);
      now = $add($mul(2, self.clock()), $attr(self, "half"));
      i = $b.max((($174) => {
        const $r = [];
        let k, s;
        for (const $175 of $174) {
          const $176 = $u($175);
          k = $176[0];
          s = $176[1];
          if (!($le($mul(2, $get(s, 0)), now))) continue;
          $r.push(k);
        }
        return $r;
      })($b.enumerate(plan)));
      if ((i === 0)) {
        return [$get($get(plan, 0), 1), null];
      }
      way = self.path(self.outside(role, $get($get(plan, (i - 1)), 1)), self.outside(role, $get($get(plan, i), 1)));
      gone = $sub(now, $mul(2, $get($get(plan, i), 0)));
      if ((gone >= ($b.len(way) - 1))) {
        return [$get($get(plan, i), 1), null];
      }
      return [null, $get(way, gone)];
    },
    place_of: function (role) {
      const self = this;
      return $get(self.locate(role), 0);
    },
    clock: function () {
      const self = this;
      return $add(T0, self.turn);
    },
    hold_up: function (role, minutes) {
      const self = this;
      let plan, now, walking, i, k;
      plan = $get($get(self.st, "plans"), role);
      now = self.clock();
      walking = ($get(self.locate(role), 1) != null);
      i = $b.max((($177) => {
        const $r = [];
        let k, s;
        for (const $178 of $177) {
          const $179 = $u($178);
          k = $179[0];
          s = $179[1];
          if (!($le($get(s, 0), now))) continue;
          $r.push(k);
        }
        return $r;
      })($b.enumerate(plan)));
      if ($T(walking)) {
        { const $180 = $get(plan, i), $181 = 0; $set($180, $181, $iadd($get($180, $181), minutes)); }
      }
      for (let $182 = (i + 1), $182e = $b.len(plan); $182 < $182e; $182 += 1) {
        k = $182;
        if ($T($get($get(plan, k), 2))) {
          break;
        }
        { const $183 = $get(plan, k), $184 = 0; $set($183, $184, $iadd($get($183, $184), minutes)); }
      }
      for (let $185 = (i + 1), $185e = $b.len(plan); $185 < $185e; $185 += 1) {
        k = $185;
        $set($get(plan, k), 0, $max2($get($get(plan, k), 0), $add(now, minutes)));
      }
      for (let $186 = ($b.len(plan) - 2), $186e = 0; $186 > $186e; $186 += -1) {
        k = $186;
        $set($get(plan, k), 0, $min2($get($get(plan, k), 0), $get($get(plan, (k + 1)), 0)));
      }
      return null;
    },
    send: function (role, ...stops) {
      const self = this;
      let place, spot;
      {
        const $187 = self.locate(role);
        const $188 = $u($187);
        place = $188[0];
        spot = $188[1];
      }
      $set($get(self.st, "plans"), role, $add([[0, ($T(place) ? place : $fmt1("@%d,%d", spot)), 1]], (($189) => {
        const $r = [];
        let t, p;
        for (const $190 of $189) {
          const $191 = $u($190);
          t = $191[0];
          p = $191[1];
          $r.push([$max2(t, self.clock()), p, 1]);
        }
        return $r;
      })(stops)));
      return null;
    },
    settle: function () {
      const self = this;
      let a, role, place, spot;
      a = self.area;
      a.mobs = [];
      self.town();
      for (const $192 of ROLES) {
        role = $192;
        {
          const $193 = self.locate(role);
          const $194 = $u($193);
          place = $194[0];
          spot = $194[1];
        }
        if ((a.kind === "city")) {
          if (($T(place) && ($get(place, 0) === "@"))) {
            spot = self.outside(role, place);
          } else if (($T(place) && ($get($get(PLACES, place), 0) instanceof $D))) {
            spot = self.outside(role, place);
          }
          if (!$T(spot)) {
            continue;
          }
        } else if ($eq(place, a.site)) {
          spot = $or(a.spots.get(role), () => a.start);
        } else {
          continue;
        }
        spot = self.free_by(a, ...spot);
        if ($T(spot)) {
          $n.append(a.mobs, Mob(role, ...spot));
        }
      }
      return null;
    },
    free_by: function (a, x, y) {
      const self = this;
      let seen, q, c, dx, dy, n;
      { const $195 = new $S([[x, y]]), $196 = deque([[x, y]]);
        seen = $195;
        q = $196;
      }
      while (($T(q) && ($b.len(seen) < 80))) {
        c = q.popleft();
        if ((!($T(a.mob_at(...c))) && !$eq($b.list(c), $b.list(self.pos)))) {
          return c;
        }
        for (const $197 of DIRS) {
          const $198 = $u($197);
          dx = $198[0];
          dy = $198[1];
          n = [$add($get(c, 0), dx), $add($get(c, 1), dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && !$in(n, a.links) && $in($get($get(a.grid, $get(n, 1)), $get(n, 0)), $sub(WALKABLE, new $S(["exit"]))))) {
            seen.add(n);
            $n.append(q, n);
          }
        }
      }
      return null;
    },
    town: function () {
      const self = this;
      let t, a, g, y, row, x, r, rng;
      { const $199 = self.clock(), $200 = self.area;
        t = $199;
        a = $200;
      }
      if ((a.site === "station")) {
        $set(a.grid, 0, $mul([(($T(self.train_in()) || (self.turn < 3)) ? "train" : "rails")], a.w));
      }
      if ((a.site === "tea")) {
        { let $201n = 0; for (const $201 of $get($get(ROOMS, "tea"), 1)) {
          y = $201n++;
          row = $201;
          if ($in("M", row)) {
            $set($get(a.grid, y), $n.index(row, "M"), (($get(self.st, "letter") === "mat") ? "mat_letter" : "mat"));
          }
        } }
      }
      if ((a.kind !== "city")) {
        return null;
      }
      g = a.grid;
      $set($get(g, $get(GATE, 1)), $get(GATE, 0), ($T(self.gate_open()) ? "gate_open" : "gate_shut"));
      if ($ge(t, LOW_TIDE)) {
        for (const $202 of $get(WET, 0)) {
          x = $202;
          for (const $203 of $get(WET, 1)) {
            y = $203;
            $set($get(g, y), x, "wetsand");
          }
        }
      }
      if ($T($get(self.st, "lit"))) {
        r = (2 + $mul(1.6, $sub(t, $get(self.st, "lit"))));
        rng = random.Random(1892);
        for (let $204 = 23, $204e = (CITY_H - 1); $204 < $204e; $204 += 1) {
          y = $204;
          for (let $205 = ($get(PIER_X, 0) + 1), $205e = $get(PIER_X, 1); $205 < $205e; $205 += 1) {
            x = $205;
            if (((rng.random() < 0.6) && (Math.abs((y - 29)) <= r) && !$in([x, y], a.links))) {
              $set($get(g, y), x, "fire");
            }
          }
        }
      }
      return null;
    },
    gate_open: function () {
      const self = this;
      return ((($206) => $le($get(GATE_HOURS, 0), $206) && $lt($206, $get(GATE_HOURS, 1)))(self.clock()) || $in("unlocked", $get(self.st, "flags")));
    },
    train_in: function () {
      const self = this;
      return (($207) => {
        let d;
        for (const $208 of $207) {
          d = $208;
          if (!((($209) => ((d - TRAIN_WAITS) <= $209) && $le($209, d))(self.clock()))) continue;
          return d;
        }
        return null;
      })(TRAINS);
    },
    open_to_you: function (sid) {
      const self = this;
      let t;
      t = self.clock();
      if (((sid === "post") && !((($le(hm("7:30"), t) && $lt(t, hm("17:45"))) && (self.place_of("edith") === "post"))))) {
        return "CLOSED, says the card in the Post Office door. Mrs. Noakes is on her round, or at her tea.";
      }
      if (((sid === "tea") && !($lt(t, hm("18:10"))))) {
        return "The tea rooms are shut. The chairs are on the tables.";
      }
      if (((sid === "office") && (self.place_of("vera") !== "office") && !((($le(hm("12:30"), t) && $lt(t, hm("13:40"))) && !$in("arrested", $get(self.st, "flags")))))) {
        return "The Pier Company office is locked.";
      }
      if (((sid === "hall") && !(($le(hm("18:45"), t) && $lt(t, hm("23:59")))))) {
        return "The Mission Hall's locked. WHIST DRIVE TONIGHT, 7 TILL 11, says the board. TEAS.";
      }
      if (((sid === "arcade") && !($T(self.gate_open())))) {
        return "The arcade's locked up. Somewhere inside, in the dark, the Laughing Sailor goes off by itself, and stops.";
      }
      return null;
    },
    light_radius: function () {
      const self = this;
      if (((self.area.kind !== "city") || $lt(self.clock(), DARK))) {
        return null;
      }
      return ($T($get(self.st, "lit")) ? 7 : 5);
    },
    date_text: function () {
      const self = this;
      return $fmt1("Tuesday %s", clock_text(self.clock()));
    },
    wait: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.pass_time(1);
      return null;
    },
    wait_menu: function () {
      const self = this;
      let now, items, train, h;
      if (!($T(self.ready()))) {
        return null;
      }
      now = self.clock();
      items = [["Ten minutes", (() => self.wait_until((now + 10)))]];
      train = (($210) => {
        let d;
        for (const $211 of $210) {
          d = $211;
          if (!$gt(d, now)) continue;
          return d;
        }
        return null;
      })(TRAINS);
      for (let $212 = (Math.floor(now / 60) + 1), $212e = 24; $212 < $212e; $212 += 1) {
        h = $212;
        $n.append(items, [$fmt1("Until %d:00", h), (($h) => ((h = $h) => self.wait_until($mul(h, 60))))(h)]);
        if ((($b.len(items) === 2) && ($mod(now, 60) < 30))) {
          $n.insert(items, 1, [$fmt1("Until %d:30", Math.floor(now / 60)), (() => self.wait_until(((Math.floor(now / 60) * 60) + 30)))]);
        }
      }
      if (((self.area.site === "station") && $T(train))) {
        $n.append(items, [$fmt1("For the %s train", clock_text(train)), (() => self.wait_until((train - TRAIN_WAITS)))]);
      }
      items = $iadd(items, [["Until it's over", (() => self.wait_until(MIDNIGHT))], ["Never mind", (() => null)]]);
      self.open_menu($fmt1("It's %s. Wait how long?", clock_text(now)), items);
      return null;
    },
    wait_until: function (t) {
      const self = this;
      if ($gt(t, self.clock())) {
        self.pass_time($sub(t, self.clock()));
      }
      return null;
    },
    pass_time: function (minutes) {
      const self = this;
      let loop, _;
      self.interrupt = false;
      loop = self.loop;
      for (let $213 = 0, $213e = minutes; $213 < $213e; $213 += 1) {
        _ = $213;
        self.half = 0;
        self.turn = (self.turn + 1);
        self.minute();
        if (($T(self.overlay) || $T(self.interrupt) || !$eq(self.loop, loop))) {
          break;
        }
      }
      if (($T(self.overlay) || !$eq(self.loop, loop))) {
        return null;
      }
      if ((minutes > 1)) {
        self.say($fmt1("It's %s.", clock_text(self.clock())), "info");
      }
      self.render();
      return null;
    },
    end_turn: function (cost = 0.5) {
      const self = this;
      let loop;
      loop = self.loop;
      self.half = (self.half + 1);
      if (($attr(self, "half") >= 2)) {
        self.half = 0;
        self.turn = (self.turn + 1);
        self.minute();
      } else {
        self.settle();
      }
      if (($eq(self.loop, loop) && !$T(self.overlay))) {
        self.render();
      }
      return null;
    },
    here: function (role) {
      const self = this;
      return (($214) => {
        let m;
        for (const $215 of $214) {
          m = $215;
          if ($eq(m.role, role)) return true;
        }
        return false;
      })(self.area.mobs);
    },
    minute: function () {
      const self = this;
      let before, area, now, role;
      before = (($216) => {
        const $r = new $S();
        let m;
        for (const $217 of $216) {
          m = $217;
          $r.add(m.role);
        }
        return $r;
      })(self.area.mobs);
      area = self.area;
      self.events();
      if ($T(self.overlay)) {
        return null;
      }
      self.settle();
      if (((self.area === area) && (area.kind === "inside"))) {
        now = (($218) => {
          const $r = new $S();
          let m;
          for (const $219 of $218) {
            m = $219;
            $r.add(m.role);
          }
          return $r;
        })(area.mobs);
        for (const $220 of ROLES) {
          role = $220;
          if ($in(role, $sub(now, before))) {
            self.say($fmt1("%s comes in.", $get(NAMES, role)), "info");
            self.interrupt = true;
          } else if ($in(role, $sub(before, now))) {
            self.say($fmt1("%s goes out.", $get(NAMES, role)), "info");
          }
        }
      }
      self.see_people();
      return null;
    },
    tell: function (text, tag = "info") {
      const self = this;
      self.say(text, tag);
      self.interrupt = true;
      return null;
    },
    events: function () {
      const self = this;
      let t, st, a, flags, where, in_tea, arsonist, r;
      { const $221 = self.clock(), $222 = self.st, $223 = self.area;
        t = $221;
        st = $222;
        a = $223;
      }
      flags = $get(st, "flags");
      where = (($224) => {
        const $r = new $D();
        let r;
        for (const $225 of $224) {
          r = $225;
          $r.set(r, self.place_of(r));
        }
        return $r;
      })(ROLES);
      in_tea = (a.site === "tea");
      if ((($get(st, "letter") == null) && ($get(where, "edith") === "tea") && $lt(t, hm("12:00")))) {
        $set(st, "letter", (($get(where, "rose") === "tea") ? "pocket" : "mat"));
        if (($T(in_tea) && ($get(st, "letter") === "mat"))) {
          self.tell("Edith Noakes puts her head in, finds nobody behind the counter, and drops a letter on the mat.", "quest");
          self.learn("delay");
        } else if ($T(in_tea)) {
          self.tell("Edith gives Rose a letter. Rose looks at the handwriting, and puts it in her apron pocket, and doesn't open it. 'From Arthur again,' says Edith, to the toast rack.", "quest");
          self.learn("letter");
        }
        self.rose_reads(in_tea);
      }
      if ((($get(st, "letter") === "mat") && ($get(where, "rose") === "tea"))) {
        $set(st, "letter", "pocket");
        if ($T(in_tea)) {
          self.tell("Rose picks the letter up off the mat, looks at the handwriting, and puts it in her apron.", "quest");
        }
        self.rose_reads(in_tea);
      }
      if ((($get(st, "letter") === "pocket") && $ge(t, hm("18:00")))) {
        $set(st, "letter", "burnt");
        if ($T(in_tea)) {
          self.tell("Six o'clock. Rose opens the stove, takes the letter out of her apron, and puts it in, without opening it. She watches till it's gone.", "quest");
          self.learn("letter");
        }
      }
      if (($T(in_tea) && $eq(t, hm("18:10")))) {
        self.tell("'I'm shutting, love,' says Rose, and puts you out with the milk bottles.");
        self.go_outside();
      }
      if (($eq(t, hm("10:05")) && (a.site === "office") && ($get(where, "vera") === "office"))) {
        self.tell($fmt1("Miss Lomax gets up and opens the safe, in front of you, as if you were furniture. Click, click, click: %s. She looks at something in it, and shuts it again.", $get(self.world, "number")), "quest");
        self.learn("number");
      }
      if (($eq(t, hm("12:30")) && (a.site === "office") && ($get(where, "vera") !== "police"))) {
        self.tell("Miss Lomax puts on her hat and goes to her lunch. She doesn't lock the door.", "quest");
        self.learn("latch");
      }
      if (((($226) => $eq($get(where, "vera"), $226) && ($226 === "shelter"))($get(where, "dennis")) && !$in("overheard", flags))) {
        self.eavesdrop();
      }
      if ((($get(where, "dennis") === "hut") && !($T($get(st, "can"))) && $lt(t, DARK))) {
        $set(st, "can", "hut");
        if (((a.kind === "city") && $T(self.sees("dennis")))) {
          self.tell("Dennis Crake takes a can out from under his coat and puts it in beach hut number 7. He feels along the ledge, and leaves the key there.", "quest");
          self.learn("can");
        }
      }
      if ((($get(where, "dennis") === "hut") && $ge(t, hm("22:30")))) {
        if (($get(st, "can") === "hut")) {
          $set(st, "can", "dennis");
          if (((a.kind === "city") && $T(self.sees("dennis")))) {
            self.tell("Dennis comes out of hut number 7 with the can.", "quest");
            self.learn("can");
          }
        } else if ((($get(st, "can") === "gone") && !$in("told_vera", flags))) {
          $n.append(flags, "told_vera");
          self.send("dennis", [(t + 2), "hall"]);
          if (((a.kind === "city") && $T(self.sees("dennis")))) {
            self.tell("Dennis looks in the hut, and under it, and behind it. Then he sets off for the Mission Hall, nearly running.", "quest");
          }
        }
      }
      if (($in("told_vera", flags) && ($get(where, "dennis") === "hall") && ($get(where, "vera") === "hall") && !$in("vera_goes", flags))) {
        $n.append(flags, "vera_goes");
        self.send("vera", [(t + 3), "arcade"]);
        self.send("dennis", [(t + 5), "home_d"]);
        if ((a.site === "hall")) {
          self.tell("Dennis comes in, and says something in Vera Lomax's ear. She lays down her cards. 'I find I have to do it myself,' she says. 'One always does.'", "quest");
          self.learn("vera_too");
        }
      }
      if (($in("confess", flags) && ($get(where, "dennis") === "police") && !$in("arrested", flags))) {
        if (($get(where, "frank") !== "police")) {
          if (!$in("fetched", flags)) {
            $n.append(flags, "fetched");
            self.send("frank", [t, "police"]);
          }
        } else {
          $n.append(flags, "arrested");
          self.send("frank", [t, "police"]);
          if (($get(where, "vera") !== "police")) {
            self.send("vera", [(t + 5), "police"]);
          }
          if ((a.site === "police")) {
            self.tell("Dennis says it all in one breath, to his boots. Frank Bright writes it down, every word, and puts the cap back on his pen. 'You sit there, son,' he says. 'I'll ask Miss Lomax to step round.'", "quest");
          }
        }
      }
      arsonist = ((($get(where, "dennis") === "arcade") && ($get(st, "can") === "dennis")) ? "dennis" : ((($get(where, "vera") === "arcade") && $in("vera_goes", flags)) ? "vera" : null));
      if (($T(arsonist) && $gt(t, hm("23:00")))) {
        if (!$in("unlocked", flags)) {
          $n.append(flags, "unlocked");
        }
        if (($get(where, "frank") === "arcade")) {
          if (!$in("caught", flags)) {
            flags = $iadd(flags, ["caught", "arrested"]);
            for (const $227 of new $S([arsonist, "vera"])) {
              r = $227;
              self.send(r, [(t + 1), "police"]);
            }
            if (((a.site === "arcade") || ((a.kind === "city") && ($get(self.pos, 1) > 22)))) {
              self.tell("A lantern. 'That'll do,' says Frank Bright.", "good");
            }
          }
        } else if ((!($T($get(st, "lit"))) && $ge(t, ((arsonist === "dennis") ? LIGHT_IT : LIGHT_IT_LATE)))) {
          $set(st, "lit", t);
          self.send(arsonist, [t, ((arsonist === "dennis") ? "home_d" : "hall")]);
          if ((arsonist === "vera")) {
            self.learn("vera_too");
          }
          if ((a.site === "arcade")) {
            self.tell("There's a whoosh, like a big dog getting up, and the whole back wall is alight. You get out with your sleeve over your face.", "bad");
            self.go_outside();
          } else if ((a.kind === "city")) {
            self.tell("There's a light on the pier. It's the wrong colour.", "bad");
          } else if ((a.site === "clock")) {
            self.tell("Arthur lifts his head. 'Can you smell paraffin?'", "bad");
          }
          self.sound.play("fire");
        }
      }
      if (($T($get(st, "lit")) && (self.area.kind === "city") && $T(self.on_pier()) && (Math.abs(($get(self.pos, 1) - 29)) <= (3 + $mul(1.6, $sub(t, $get(st, "lit"))))))) {
        if (($get(self.pos, 1) < 29)) {
          self.tell("The heat comes up the deck like a hand, and puts you back through the gate.", "bad");
          self.put_on_prom();
        } else {
          self.tell("The heat drives you to the rail, and over it, and down the landing-stage ladder to the sand.", "bad");
          self.enter(self.get_area(["city"]), [36, 33]);
        }
      }
      if (($eq(t, $get(GATE_HOURS, 1)) && $T(self.on_pier()))) {
        self.tell("'Closing!' calls Arthur, and walks you to the gate, and locks it behind you.");
        self.put_on_prom();
      }
      if (($T(a.site) && (a.site !== "tea") && (self.area === a) && $in(t, [hm("17:45"), hm("13:40")]) && $T(self.open_to_you(a.site)))) {
        self.tell("You're shown out, and the door's locked.");
        self.go_outside();
      }
      if ((a.site === "station")) {
        if ((($228) => {
          let d;
          for (const $229 of $228) {
            d = $229;
            if ((t === (d - TRAIN_WAITS))) return true;
          }
          return false;
        })(TRAINS)) {
          self.tell($fmt1("The %s's in. It'll stand here for five minutes. (Walk into it to get on.)", clock_text(self.train_in())), "quest");
          self.sound.play("stairs");
        }
      }
      if (((a.kind === "city") && $eq(t, LOW_TIDE) && ($get(self.pos, 1) > 18))) {
        self.tell("The tide's gone right out. East of the pier there's wet sand all the way to the landing-stage ladder.");
      }
      if ((($T($get(st, "lit")) && $ge(t, $max2(STOPS, Math.min(($get(st, "lit") + 6), MIDNIGHT)))) || (t >= MIDNIGHT))) {
        self.day_ends();
      }
      return null;
    },
    sees: function (role) {
      const self = this;
      let m;
      m = (($230) => {
        let m;
        for (const $231 of $230) {
          m = $231;
          if (!$eq(m.role, role)) continue;
          return m;
        }
        return null;
      })(self.area.mobs);
      return $T(($T(m) ? $in([m.x, m.y], self.visible) : m));
    },
    rose_reads: function (seen) {
      const self = this;
      if ((($get(self.st, "letter") === "pocket") && $in("soft", $get(self.st, "flags")) && !$in("comes", $get(self.st, "flags")))) {
        if ($T(seen)) {
          self.tell("And then she takes it out again, and gets a butter knife, and opens it. 'In the clock-house,' she says. 'Till midnight, the silly old fool. I'll go when I've done the teas.'", "good");
          self.learn("waiting");
        }
        self.do_rose_comes();
      }
      return null;
    },
    eavesdrop: function () {
      const self = this;
      let x, y, near, role;
      if ((self.area.kind !== "city")) {
        return null;
      }
      {
        const $232 = self.pos;
        const $233 = $u($232);
        x = $233[0];
        y = $233[1];
      }
      near = $b.min((($234) => {
        const $r = [];
        let sx;
        for (const $235 of $234) {
          sx = $235;
          $r.push(($b.abs($sub(x, sx)) + Math.abs((y - 21))));
        }
        return $r;
      })([10, 11]));
      if ((near > 6)) {
        return null;
      }
      if (((y >= 21) || $T(self.sees("vera")) || $T(self.sees("dennis")))) {
        if (!$in("hush", $get(self.st, "flags"))) {
          $n.append($get(self.st, "flags"), "hush");
          self.tell("Vera Lomax and Dennis Crake are sitting in the shelter, looking at the sea. They stop talking when they see you. 'Turned out nice,' says Dennis. It hasn't.", "quest");
          self.learn("hush");
        }
        return null;
      }
      if ((near > 4)) {
        return null;
      }
      $n.append($get(self.st, "flags"), "overheard");
      self.tell("From the other side of the shelter, as clear as a wireless, Vera Lomax: 'Fifty now, and fifty on Wednesday. You light it at twenty to twelve. I shall be at the Mission Hall with six witnesses.'", "quest");
      self.say("'And there's nobody on it,' says Dennis. 'You're sure. Arthur's gone home.' 'Arthur goes home at nine. It's planks, Mr. Crake. Where's the paraffin?' 'Going in hut seven. Key's on the ledge.'", "quest");
      for (const $236 of ["vera", "dennis"]) {
        role = $236;
        $set(self.seen_at.setdefault(role, $d([])), Math.floor(self.clock() / 60), "SH");
      }
      self.learn("plan");
      self.learn("can");
      return null;
    },
    see_people: function () {
      const self = this;
      let h, m, place, code, row;
      if (!$T(self.shown)) {
        return null;
      }
      self.visible = self.compute_visible();
      h = Math.floor(self.clock() / 60);
      for (const $237 of self.area.mobs) {
        m = $237;
        if (!$in([m.x, m.y], self.visible)) {
          continue;
        }
        place = self.place_of(m.role);
        code = (($T(place) && ($get(place, 0) !== "@")) ? $get($get(PLACES, place), 1) : "..");
        row = self.seen_at.setdefault(m.role, $d([]));
        if (((code !== "..") || !$in(h, row))) {
          $set(row, h, code);
        }
      }
      return null;
    },
    day_ends: function () {
      const self = this;
      let st, t, rose, site, outdoors, pages, f, new$, how, facts, note;
      { const $238 = self.st, $239 = self.clock();
        st = $238;
        t = $239;
      }
      rose = (self.place_of("rose") === "clock");
      { const $240 = self.area.site, $241 = (self.area.kind === "city");
        site = $240;
        outdoors = $241;
      }
      if ($T($get(st, "lit"))) {
        new$ = !$in("fire", self.facts);
        how = ($T(rose) ? "saved" : ((site === "clock") ? "clock" : (($T(outdoors) && ($get(self.pos, 1) >= 18)) ? "near" : "far")));
        facts = $add(["fire"], ($T(rose) ? ["burnt"] : ["lamp"]));
        note = ($T(rose) ? "the pier burned; Rose got Arthur out" : (($in("waiting", self.facts) || (site === "clock")) ? "the pier burned, with Arthur in it" : "the pier burned"));
      } else if ($T(rose)) {
        self.win();
        return null;
      } else {
        { const $242 = false, $243 = "unwound";
          new$ = $242;
          how = $243;
        }
        facts = ["unwound", "wound"];
        note = "no fire; but nobody wound the clock";
      }
      pages = [$get(END_TEXT, how), STOP_TEXT];
      if ($T(new$)) {
        $n.append(pages, "Saltmarsh Regis. Tuesday, ten past seven in the morning.\n\n'Off the train?' says the woman with the mail bag. 'Nobody gets off the train.'\n\nShe said that yesterday. It WAS yesterday.");
      }
      for (const $244 of facts) {
        f = $244;
        $K(self.learn, self, [f], {quiet: true});
      }
      self.sound.play(($T($get(st, "lit")) ? "horror" : "chant"));
      self.finish("again", pages, note, $attr(self, "next_loop"));
      return null;
    },
    finish: function (how, pages, note, then) {
      const self = this;
      $set(self.st, "ended", how);
      $n.append(self.history, $fmt("%s: %s", [self.ordinal(self.loop), note]));
      self.end_talk();
      self.menu = null;
      self.walking = null;
      self.after_story = then;
      self.story_pages = pages;
      self.overlay = "story";
      self.overlay_text = $n.join("\n\n", pages);
      self.text_page = 0;
      self.paged_for = "story";
      self.render();
      self.save();
      return null;
    },
    ordinal: $static((n) => {
      return $fmt1("Tuesday number %d", n);
    }),
    next_loop: function () {
      const self = this;
      self.loop = (self.loop + 1);
      self.begin_day();
      return null;
    },
    win: function () {
      const self = this;
      let flags, how, n, pages, over;
      flags = $get(self.st, "flags");
      how = ($in("confess", flags) ? "confess" : ($in("caught", flags) ? "police" : "expired"));
      n = self.loop;
      pages = [$get(WON_PAGES, "start"), $get(WON_PAGES, "strike"), $get(WON_PAGES, how), $mod($get(WON_PAGES, "end"), ((n === 1) ? "one Tuesday" : $fmt1("%d Tuesdays", n)))];
      self.sound.play("quest");
      self.sound.tune = "wednesday";
      over = () => {
        self.overlay = "won";
        self.overlay_text = "THE SAME TUESDAY\n\nWednesday, at last.\n\n(Space for the menu; N for a new game.)";
        self.render();
        return null;
      };
      self.finish("won", pages, "and then it was Wednesday", over);
      return null;
    },
    leave: function () {
      const self = this;
      self.finish("left", LEAVE_PAGES, "I got on a train, and it was Wednesday; but not there", $attr(self, "left_menu"));
      return null;
    },
    left_menu: function () {
      const self = this;
      let again;
      again = () => {
        self.overlay = null;
        self.next_loop();
        return null;
      };
      self.overlay = null;
      self.open_menu("You got away.", [["Fall asleep on the train again", again], ["Leave it there (a new game)", $attr(self, "new_game")]]);
      $set(self.menu, "locked", true);
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let out, page, part;
      if ((self.overlay === "story")) {
        out = [];
        for (const $246 of self.story_pages) {
          page = $246;
          out = $iadd(out, $super(Game, "text_pages").call(self, self.fit_lines(page)));
        }
        return out;
      }
      if ((self.overlay === "journal")) {
        out = [];
        for (const $247 of $n.split(text, "\f")) {
          part = $247;
          out = $iadd(out, $super(Game, "text_pages").call(self, self.fit_lines(part)));
        }
        return out;
      }
      return $super(Game, "text_pages").call(self, self.fit_lines(text));
    },
    fit_lines: function (text) {
      const self = this;
      let W, em, width, out, line, hang, cur, word;
      W = $get(self.screen.size(), 0);
      em = $max2(1, self.screen.measure(F(...MONO), "M"));
      width = Math.max(28, Math.min(60, Math.trunc(((W - 80) / em))));
      out = [];
      for (const $248 of $n.split(text, "\n")) {
        line = $248;
        if (($b.len(line) <= width)) {
          $n.append(out, line);
          continue;
        }
        hang = (($slice(line, null, 2) === "- ") ? "  " : "");
        cur = "";
        for (const $249 of $n.split(line)) {
          word = $249;
          if (($T(cur) && ((($b.len(cur) + 1) + $b.len(word)) > width))) {
            $n.append(out, cur);
            cur = $add(hang, word);
          } else {
            cur = $iadd(cur, $add(($T(cur) ? " " : ""), word));
          }
        }
        $n.append(out, cur);
      }
      return $n.join("\n", out);
    },
    next_page: function () {
      const self = this;
      let then;
      if (((self.overlay === "story") && $T(self.after_story))) {
        { const $250 = self.after_story, $251 = null;
          then = $250;
          self.after_story = $251;
        }
        then();
        return true;
      }
      return false;
    },
    overlay_key: function (k) {
      const self = this;
      if (((self.overlay === "story") && (k === "Escape"))) {
        k = "space";
      }
      $super(Game, "overlay_key").call(self, k);
      return null;
    },
    can_open_menu: function () {
      const self = this;
      return (self.overlay !== "story");
    },
    can_stand: function (x, y) {
      const self = this;
      return $in($get($get(self.area.grid, y), x), WALKABLE);
    },
    on_pier: function () {
      const self = this;
      return ($in(self.area.site, ["arcade", "clock"]) || ((self.area.kind === "city") && ($get(self.pos, 1) > 22) && (($252) => $le($get(PIER_X, 0), $252) && $le($252, $get(PIER_X, 1)))($get(self.pos, 0))));
    },
    put_on_prom: function () {
      const self = this;
      self.enter(self.get_area(["city"]), [30, 21]);
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      self.area = area;
      self.pos = $b.list(pos);
      self.settle();
      self.sound.play(sound);
      self.layout();
      self.see_people();
      self.save();
      return null;
    },
    go_outside: function () {
      const self = this;
      let sid;
      sid = self.area.site;
      self.enter(self.get_area(["city"]), self.front_of(sid));
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let sid, why, area;
      sid = $get(link, 1);
      why = self.open_to_you(sid);
      if ($T(why)) {
        self.say(why, "info");
        self.sound.play("bump");
        return null;
      }
      self.city_pos = [x, y];
      area = self.get_area(link);
      self.enter(area, area.start);
      self.say($fmt1("You go into %s.", $get($get(SITES, sid), 0)), "info");
      if (((sid === "office") && (self.place_of("vera") !== "office"))) {
        self.say("It's on the latch. There's nobody here: a desk, a safe, and a smell of violets.", "quest");
        self.learn("latch");
      }
      if (((sid === "cottage") && (self.place_of("arthur") !== "cottage"))) {
        self.say("Nobody's in. It isn't locked: nothing in here is worth locking up, except perhaps the photograph.", "info");
      }
      if ((sid === "clock")) {
        self.say("The whole room ticks.", "info");
      }
      return null;
    },
    move: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      { const $253 = $add($get(self.pos, 0), dx), $254 = $add($get(self.pos, 1), dy);
        x = $253;
        y = $254;
      }
      if (!($T(a.inside(x, y)))) {
        self.say("There's nothing that way but more of it.", "info");
        return null;
      }
      mob = a.mob_at(x, y);
      t = $get($get(a.grid, y), x);
      if ((!$T(mob) && (t === "counter" || t === "urn" || t === "desk" || t === "cardtable"))) {
        mob = a.mob_at($add(x, dx), $add(y, dy));
      }
      if ($T(mob)) {
        self.start_talk(mob);
        return null;
      }
      if ($in([x, y], a.links)) {
        self.enter_link($get(a.links, [x, y]), x, y);
        return null;
      }
      if (!($T(self.can_stand(x, y)))) {
        if (!($T(self.touch(x, y)))) {
          self.sound.play("bump");
        }
        return null;
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.half = $min2($attr(self, "half"), 1);
        self.go_outside();
      } else if (((t === "mat_letter") || $eq([x, y], LADDER))) {
        self.touch(x, y);
      }
      self.end_turn();
      return null;
    },
    search: function () {
      const self = this;
      let x, y, found, dx, dy;
      if (!($T(self.ready()))) {
        return null;
      }
      {
        const $255 = self.pos;
        const $256 = $u($255);
        x = $256[0];
        y = $256[1];
      }
      found = false;
      for (const $257 of $add([[0, 0]], DIRS)) {
        const $258 = $u($257);
        dx = $258[0];
        dy = $258[1];
        if (($T(self.area.inside($add(x, dx), $add(y, dy))) && $T(self.touch($add(x, dx), $add(y, dy))))) {
          found = true;
          if (($T(self.menu) || $T(self.overlay))) {
            return null;
          }
        }
      }
      if (!$T(found)) {
        self.say("Nothing here you haven't seen before. That's rather the trouble.", "info");
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      self.search();
      return null;
    },
    touch: function (x, y) {
      const self = this;
      let a, t, fn, text;
      a = self.area;
      t = $get($get(a.grid, y), x);
      fn = $getattr(self, ("touch_" + t), null);
      if ($T(fn)) {
        fn(x, y);
        return true;
      }
      text = $or(LOOK.get([a.site, t]), () => LOOK.get(t));
      if ($T(text)) {
        self.say(text, "info");
      }
      return $T(text);
    },
    touch_lilybench: function (x, y) {
      const self = this;
      self.say("A brass plate on the bench, polished thin: LILY PELL, 1899 - 1949. SHE LIKED TO HEAR IT STRIKE.", "quest");
      self.learn("lily");
      return null;
    },
    touch_tideboard: function (x, y) {
      const self = this;
      self.say("TIDES, TUESDAY 14TH. High 3.20 pm. LOW from 9.30 pm: springs. In pencil, underneath, very old: A + L, round by the ladder.", "quest");
      self.learn("tide");
      return null;
    },
    touch_gate_shut: function (x, y) {
      const self = this;
      self.say($fmt1("The pier gate, shut. 9 TILL 5, ADMISSION 3d. Beyond it the deck goes off into the %s.", ($ge(self.clock(), DARK) ? "dark" : "mist")), "info");
      return null;
    },
    touch_ladder: function (x, y) {
      const self = this;
      if ($lt(self.clock(), LOW_TIDE)) {
        self.say("The landing-stage ladder. It goes down into the sea, which is in the way.", "info");
      } else {
        self.say("The landing-stage ladder. The sand's bare at the bottom of it.", "info");
      }
      return null;
    },
    touch_hut7: function (x, y) {
      const self = this;
      let tip;
      if (($get(self.st, "can") === "gone")) {
        self.say("Beach hut number 7, with nothing in it.", "info");
      } else if ((($get(self.st, "can") === "hut") && $in("can", self.facts))) {
        self.say("The key's on the ledge. Inside: two deck chairs, a windmill, and a gallon can of paraffin.", "quest");
        tip = () => {
          $set(self.st, "can", "gone");
          self.say("You carry it down to the edge and pour it into the English Channel, which has had worse.", "good");
          self.pass_time(3);
          return null;
        };
        self.open_menu("The paraffin", [["Pour it into the sea", tip], ["Leave it where it is", (() => null)]]);
      } else if (($get(self.st, "can") === "dennis")) {
        self.say("Beach hut number 7. The door's open, and whatever was in it isn't.", "info");
      } else {
        self.say("Beach hut number 7. Shut up for the winter.", "info");
      }
      return null;
    },
    touch_train: function (x, y) {
      const self = this;
      let d;
      d = self.train_in();
      if (!$T(d)) {
        self.say("It's the one you came on. It's going the wrong way.", "info");
        return null;
      }
      self.open_menu($fmt1("The %s. Get on?", clock_text(d)), [["Stay", (() => null)], ["Get on, and go", $attr(self, "leave")]]);
      return null;
    },
    touch_mat_letter: function (x, y) {
      const self = this;
      let read;
      if (($get(self.st, "letter") !== "mat")) {
        return null;
      }
      read = () => {
        self.say("It isn't even stuck down properly. 'Rose. I will be in the clock house tonight till midnight with the lamp lit. There is a thing I should have told you about your mother. If you come I will tell it you. If you don't I will not write again. Dad.'", "quest");
        self.say("You put it back on the mat, the right way up.", "info");
        self.learn("waiting");
        self.learn("letter");
        self.learn("daughter");
        self.render();
        return null;
      };
      self.open_menu("A letter for Mrs. R. Tully, in pencil", [["Read it", read], ["Leave it alone", (() => null)]]);
      return null;
    },
    touch_safe: function (x, y) {
      const self = this;
      if ($in("papers", $get(self.st, "items"))) {
        self.say("You've already had what's in there.", "info");
      } else if ((self.place_of("vera") === "office")) {
        self.say("Not with Vera Lomax sitting in front of it.", "info");
      } else if (!$in("number", self.facts)) {
        self.say("A green safe, with a dial. You try 1-8-92, and your birthday, and feel silly. Somebody would have to show you.", "info");
      } else {
        self.say($fmt1("%s. It opens like a breadbin.", $get(self.world, "number")), "good");
        self.say("An insurance policy on Saltmarsh Regis Pier, for £12,000. It runs out at midnight, tonight. Pinned to it, because Vera Lomax is a careful woman: RECEIVED, £50 ON ACCOUNT, £50 WEDNESDAY. D. CRAKE.", "quest");
        $n.append($get(self.st, "items"), "papers");
        self.say("You put them in your pocket.", "info");
        self.learn("policy");
        self.sound.play("gold");
      }
      return null;
    },
    touch_photo: function (x, y) {
      const self = this;
      self.say("A wedding group, and a little girl on the end of a pier, squinting, with her hand in her father's. On the back: Arthur, Lily and our Rose, 1931.", "quest");
      self.learn("daughter");
      return null;
    },
    touch_works: function (x, y) {
      const self = this;
      self.say("The works of the clock: brass, and oil, and a winding-handle as long as your arm, worn bright. It's got somebody's handkerchief tied round it on the side where nobody stands.", "info");
      return null;
    },
    touch_zara: function (x, y) {
      const self = this;
      let play;
      if (!$in("a penny", $get(self.st, "items"))) {
        self.say("Madame Zara looks at you, and at the slot. You've had your penny's worth, till tomorrow. That is: till today.", "info");
        return null;
      }
      play = () => {
        $n.remove($get(self.st, "items"), "a penny");
        self.say($fmt1("The eyes light up. The hand goes over the cards. A ticket drops out: %s", self.fortune()), "quest");
        self.sound.play("spell");
        self.render();
        return null;
      };
      self.open_menu("MADAME ZARA SEES ALL. 1d.", [["Put your penny in", play], ["Keep it", (() => null)]]);
      return null;
    },
    fortune: function () {
      const self = this;
      let f, need, key;
      f = self.facts;
      for (const $259 of [["fire", "fire"], ["tide", "tide"], ["waiting", "waiting"], ["lily", "lily"], ["strike", "strike"]]) {
        const $260 = $u($259);
        need = $260[0];
        key = $260[1];
        if (!$in(need, f)) {
          return $get(ZARA, key);
        }
      }
      return $get(ZARA, "both");
    },
    fill: function (text) {
      const self = this;
      return $n.replace(text, "{sir}", (($get(self.p, "who") === "m") ? "sir" : "madam"));
    },
    learn: $f(function (fid, quiet = false) {
      const self = this;
      let word;
      if ($in(fid, self.facts)) {
        return null;
      }
      $n.append(self.facts, fid);
      word = $get($get(FACTS, fid), 0);
      if (($T(word) && !$in(word, self.words))) {
        $n.append(self.words, word);
      }
      if (!$T(quiet)) {
        self.say($fmt1("(That goes in your notebook%s. J reads it.)", ($T(word) ? $fmt1(", and you can ask people about %s", word) : "")), "quest");
        self.sound.play("gold");
      }
      return null;
    }, ["fid", "quiet"]),
    hear: function (text) {
      const self = this;
      let w;
      for (const $261 of re.findall("[A-Z]{3,}", text)) {
        w = $261;
        w = NAME_WORDS.get(w, w);
        if (($in(w, WORDS) && !$in(w, FACT_WORDS) && (w !== "PAPERS") && !$in(w, self.words))) {
          $n.append(self.words, w);
        }
      }
      return null;
    },
    npc_say: function (mob, text) {
      const self = this;
      text = self.fill(text);
      self.say($fmt("%s: %s", [$get(FIRST, mob.role), text]), "talk");
      self.hear(text);
      return null;
    },
    can_say: function () {
      const self = this;
      let out;
      out = $b.list(self.words);
      if ($in("papers", $get(self.st, "items"))) {
        $n.insert(out, 0, "PAPERS");
      }
      return out;
    },
    answer: function (role, word) {
      const self = this;
      let i, when, text, then;
      { let $262n = 0; for (const $262 of $get(ANSWERS, role).get(word, [])) {
        i = $262n++;
        const $263 = $u($262);
        when = $263[0];
        text = $263[1];
        then = $263[2];
        if (((when == null) || $T(when(self)))) {
          return [i, text, then];
        }
      } }
      return null;
    },
    talk_near: function () {
      const self = this;
      let x, y, reach, dx, dy, mob;
      if (!($T(self.ready()))) {
        return null;
      }
      {
        const $264 = self.pos;
        const $265 = $u($264);
        x = $265[0];
        y = $265[1];
      }
      for (const $266 of [1, 2]) {
        reach = $266;
        for (const $267 of DIRS) {
          const $268 = $u($267);
          dx = $268[0];
          dy = $268[1];
          mob = self.area.mob_at($add(x, $mul(dx, reach)), $add(y, $mul(dy, reach)));
          if (($T(mob) && ((reach === 1) || $in($get($get(self.area.grid, $add(y, dy)), $add(x, dx)), ["counter", "urn", "desk", "cardtable"])))) {
            self.start_talk(mob);
            return null;
          }
        }
      }
      self.say("There's nobody beside you.", "info");
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let role, greet;
      role = mob.role;
      self.talk = $d(["mob", mob]);
      self.spent = 0;
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt("You talk to %s, %s.", [$get(NAMES, role), $get(JOBS, role)]), "info");
      greet = (($270) => {
        let when, text;
        for (const $271 of $270) {
          const $272 = $u($271);
          when = $272[0];
          text = $272[1];
          if (!(((when == null) || $T(when(self))))) continue;
          return text;
        }
        return $stop();
      })($get(GREET, role));
      self.npc_say(mob, greet);
      if (!$T(self.said)) {
        self.say("(Choose what to ask about with the arrow keys and Return, or type a word. People's words in CAPITALS are worth asking about. A question takes a minute. Escape ends it.)", "info");
      }
      self.talk_menu();
      return null;
    },
    talk_menu: function () {
      const self = this;
      let t, role, new$, old, w, words, near, ans;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      role = $get(t, "mob").role;
      { const $273 = [], $274 = [];
        new$ = $273;
        old = $274;
      }
      for (const $275 of self.can_say()) {
        w = $275;
        ans = self.answer(role, w);
        if (!$T(ans)) {
          continue;
        }
        $n.append(($in([role, w, $get(ans, 0)], self.said) ? old : new$), w);
      }
      words = $add((($276) => {
        const $r = [];
        let w;
        for (const $277 of $276) {
          w = $277;
          $r.push([w, w]);
        }
        return $r;
      })(new$), (($278) => {
        const $r = [];
        let w;
        for (const $279 of $278) {
          w = $279;
          $r.push([(w + "  (asked)"), w]);
        }
        return $r;
      })(old));
      near = (($b.abs($sub($get(t, "mob").x, $get(self.pos, 0))) + $b.abs($sub($get(t, "mob").y, $get(self.pos, 1)))) === 1);
      if ($T(near)) {
        $n.append(words, ["(Squeeze past)", "PAST"]);
      }
      self.open_menu($fmt1("Ask %s about:", $get(FIRST, role)), (($280) => {
        const $r = [];
        let label, w;
        for (const $281 of $280) {
          const $282 = $u($281);
          label = $282[0];
          w = $282[1];
          $r.push([label, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, [["Bye", "BYE"]])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, role, word, ans, i, text, then, act, spot, kind, what;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      role = mob.role;
      word = ($T($n.split(w)) ? re.sub("[^A-Z]", "", $get($n.split($n.upper(w)), 0)) : "BYE");
      if ((word === "BYE")) {
        self.npc_say(mob, $get(BYES, role));
        self.end_talk();
        return null;
      }
      if ((word === "PAST")) {
        spot = [mob.x, mob.y];
        self.end_talk();
        if ((!$T(self.overlay) && $T(self.ready()) && $in($get($get(self.area.grid, $get(spot, 1)), $get(spot, 0)), WALKABLE))) {
          self.pos = spot;
          self.end_turn();
        }
        return null;
      }
      word = NAME_WORDS.get(word, word);
      word = (($283) => {
        let k;
        for (const $284 of $283) {
          k = $284;
          if (!(($eq(k, word) || (($b.len(word) >= 4) && $n.startswith(k, word))))) continue;
          return k;
        }
        return word;
      })($get(ANSWERS, role));
      self.spent = (self.spent + 1);
      ans = self.answer(role, word);
      if ((!$T(ans) || ($in(word, FACT_WORDS) && !$in(word, self.words)) || ((word === "PAPERS") && !$in("papers", $get(self.st, "items"))))) {
        self.npc_say(mob, random.choice($get(SHRUGS, role)));
        return null;
      }
      {
        const $285 = ans;
        const $286 = $u($285);
        i = $286[0];
        text = $286[1];
        then = $286[2];
      }
      if (!$in([role, word, i], self.said)) {
        $n.append(self.said, [role, word, i]);
      }
      self.npc_say(mob, text);
      for (const $287 of then) {
        act = $287;
        {
          const $288 = $n.split(act, ":");
          const $289 = $u($288);
          kind = $289[0];
          what = $289[1];
        }
        if ((kind === "fact")) {
          self.learn(what);
        } else if ((kind === "flag")) {
          if (!$in(what, $get(self.st, "flags"))) {
            $n.append($get(self.st, "flags"), what);
          }
        } else if ((kind === "told")) {
          $set(self.told, what, $dict($get(TOLD, what)));
        } else {
          $getattr(self, ("do_" + what))();
        }
      }
      self.render_chrome();
      return null;
    },
    end_talk: function () {
      const self = this;
      let t, spent;
      t = self.talk;
      $super(Game, "end_talk").call(self);
      { const $290 = self.spent, $291 = 0;
        spent = $290;
        self.spent = $291;
      }
      if (($T(t) && $T(spent) && !($T($get(self.st, "ended"))))) {
        if ((!$in("confess", $get(self.st, "flags")) || ($get(t, "mob").role !== "dennis"))) {
          self.hold_up($get(t, "mob").role, spent);
        }
        self.pass_time(spent);
      }
      return null;
    },
    do_gossip: function () {
      const self = this;
      self.spent = (self.spent + 44);
      if (($lt(self.clock(), hm("8:40")) && ($get(self.st, "letter") == null))) {
        self.say("It takes three quarters of an hour, and she's going to be late with the post.", "info");
        $K(self.learn, self, ["delay"], {quiet: true});
      } else {
        self.say("It takes three quarters of an hour.", "info");
      }
      return null;
    },
    do_rose_comes: function () {
      const self = this;
      let plan;
      $n.append($get(self.st, "flags"), "comes");
      if (($get(self.st, "letter") === "pocket")) {
        $set(self.st, "letter", "read");
      }
      plan = $get($get(self.st, "plans"), "rose");
      if ($lt(self.clock(), $get($get(plan, -1), 0))) {
        $set($get(plan, -1), 1, "clock");
      } else {
        self.send("rose", [(self.clock() + 1), "clock"]);
      }
      self.sound.play("level");
      return null;
    },
    do_confess: function () {
      const self = this;
      $n.append($get(self.st, "flags"), "confess");
      if ($in($get(self.st, "can"), ["hut", "dennis"])) {
        $set(self.st, "can", "gone");
      }
      self.send("dennis", [self.clock(), "police"]);
      self.sound.play("level");
      return null;
    },
    do_police: function () {
      const self = this;
      let plan;
      $n.append($get(self.st, "flags"), "police");
      $n.remove($get(self.st, "items"), "papers");
      plan = (($293) => {
        const $r = [];
        let s;
        for (const $294 of $293) {
          s = $294;
          if (!($lt($get(s, 0), hm("21:50")))) continue;
          $r.push(s);
        }
        return $r;
      })($get($get(self.st, "plans"), "frank"));
      $n.append(plan, [$max2(hm("22:35"), (self.clock() + 1)), "arcade", 1]);
      $set($get(self.st, "plans"), "frank", plan);
      self.sound.play("level");
      return null;
    },
    questions: function () {
      const self = this;
      let f, out;
      f = new $S(self.facts);
      out = [];
      if (!$in("fire", f)) {
        return [$fmt1("Look round Saltmarsh Regis. Talk to people. There's a train at 8:05, and others at %s.", $n.join(", ", (($295) => {
          const $r = [];
          let d;
          for (const $296 of $295) {
            d = $296;
            $r.push(clock_text(d));
          }
          return $r;
        })($slice(TRAINS, 1))))];
      }
      if (!$in("waiting", f)) {
        $n.append(out, "Who's in the clock-house at midnight, and why?");
        if (!$in("tide", f)) {
          $n.append(out, "The pier shuts at five. Is there another way on to it?");
        }
      }
      if (!$in("plan", f)) {
        $n.append(out, "Pier fires don't smell of paraffin. Who lit it?");
        if ($in("thick", f)) {
          $n.append(out, "What do Vera and Dennis talk about, in the shelter at four?");
        }
      } else if ($in("waiting", f)) {
        $n.append(out, "Dennis thinks the pier's empty. What would he do if he knew who's WAITING up there?");
      } else {
        $n.append(out, "They think the pier will be empty. It isn't.");
      }
      if (($in("plan", f) && !$in("policy", f))) {
        $n.append(out, "Frank would want something in writing. What's in Vera's safe?");
      }
      if (($in("policy", f) && $in("papers", $get(self.st, "items")))) {
        $n.append(out, "Frank Bright ought to see these PAPERS.");
      }
      if (($in("daughter", f) && !$in("strike", f))) {
        $n.append(out, (!$in("blame", f) ? "Why don't Arthur and Rose speak?" : "Is there more to the night Lily died than Rose knows?"));
      }
      if ($in("strike", f)) {
        $n.append(out, "Rose ought to know why he went to make it STRIKE, before six, when she burns the letter.");
      }
      if (($in("unwound", f) || $in("burnt", f))) {
        $n.append(out, "It takes both: no fire, and somebody for Arthur to wind the clock for. On the same day.");
      }
      return out;
    },
    timetable: function () {
      const self = this;
      let out, hours, r, row, h, s, t, cell;
      out = [];
      for (const $297 of [$slice(HOURS, null, 9), $slice(HOURS, 9)]) {
        hours = $297;
        $n.append(out, ("        " + $n.join("", (($298) => {
          const $r = [];
          let h;
          for (const $299 of $298) {
            h = $299;
            $r.push($fmt1("%-4d", h));
          }
          return $r;
        })(hours))));
        for (const $300 of ROLES) {
          r = $300;
          row = $fmt1("%-8s", $get(FIRST, r));
          for (const $301 of hours) {
            h = $301;
            s = self.seen_at.get(r, $d([])).get(h);
            t = self.told.get(r, $d([])).get(h);
            if (($T(s) && $T(t) && !$in(s, [t, ".."]) && !$eq(t, s))) {
              cell = (s + "!");
            } else {
              cell = ($T(s) ? s : $n.lower(($T(t) ? t : "")));
            }
            row = $iadd(row, $fmt1("%-4s", cell));
          }
          $n.append(out, $n.rstrip(row));
        }
        $n.append(out, "");
      }
      return $n.rstrip($n.join("\n", out));
    },
    journal: function () {
      const self = this;
      let fills, parts, table, used, key, ends, facts;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      fills = $d(["number", $get(self.world, "number")]);
      parts = [$fmt("MY NOTEBOOK: %s, %s", [self.ordinal(self.loop), clock_text(self.clock())]), "TO FIND OUT, OR TO DO"];
      { const $304 = parts, $305 = -1; $set($304, $305, $iadd($get($304, $305), ("\n" + $n.join("\n", (($302) => {
        const $r = [];
        let q;
        for (const $303 of $302) {
          q = $303;
          $r.push(("- " + q));
        }
        return $r;
      })(self.questions()))))); }
      if ($T(self.facts)) {
        $n.append(parts, "WHAT I KNOW");
        facts = (($306) => {
          const $r = [];
          let f;
          for (const $307 of $306) {
            f = $307;
            $r.push(("- " + ($in("%(", $get($get(FACTS, f), 1)) ? $mod($get($get(FACTS, f), 1), fills) : $get($get(FACTS, f), 1))));
          }
          return $r;
        })(self.facts);
        { const $308 = parts, $309 = -1; $set($308, $309, $iadd($get($308, $309), ("\n" + $get(facts, 0)))); }
        parts = $iadd(parts, $slice(facts, 1));
      }
      table = [("WHO'S WHERE, AND WHEN\n" + self.timetable())];
      used = (($310) => {
        const $r = new $S();
        let d, r, c;
        for (const $311 of $310) {
          d = $311;
          for (const $312 of d.values()) {
            r = $312;
            for (const $313 of r.values()) {
              c = $313;
              $r.add(c);
            }
          }
        }
        return $r;
      })([self.seen_at, self.told]);
      key = $n.join(", ", (($314) => {
        const $r = [];
        let p;
        for (const $315 of $314) {
          p = $315;
          if (!($in($get(p, 0), used))) continue;
          $r.push($fmt1("%s %s", p));
        }
        return $r;
      })(PLACE_NAMES));
      $n.append(table, $fmt1("%s\nsmall letters: only what they told me\n! not where they said they'd be", ($T(key) ? key : "(nobody yet)")));
      ends = [];
      if ($T(self.history)) {
        $n.append(ends, ("HOW IT'S ENDED\n" + $n.join("\n", (($316) => {
          const $r = [];
          let h;
          for (const $317 of $316) {
            h = $317;
            $r.push(("- " + h));
          }
          return $r;
        })($slice(self.history, -12)))));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\f", (($318) => {
        const $r = [];
        let p;
        for (const $319 of $318) {
          p = $319;
          if (!$T(p)) continue;
          $r.push($n.join("\n\n", p));
        }
        return $r;
      })([parts, table, ends]));
      self.text_page = 0;
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let items, it;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      items = [];
      for (const $320 of $get(self.st, "items")) {
        it = $320;
        $n.append(items, $d(["papers", "Vera's insurance policy, and a receipt signed D. CRAKE"]).get(it, it));
      }
      self.overlay = "sheet";
      self.overlay_text = self.fit_lines($fmt("IN YOUR POCKETS\n\n%s\na ticket to somewhere else\nyour notebook\n\nWords you know: %s", [$or($n.join("\n", items), () => "no penny"), $n.lower($n.join(", ", self.can_say()))]));
      self.render();
      return null;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["Notebook", $attr(self, "journal")], ["Pockets", $attr(self, "show_sheet")], ["Wait...", $attr(self, "wait_menu")]];
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ((self.overlay === "won")) {
        self.new_game();
        return null;
      }
      self.open_menu("Start again from the first Tuesday, with an empty notebook?", [["Yes, a new game", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    toggle_map: function () {
      const self = this;
      let city;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      city = self.get_area(["city"]);
      if (!($b.all(city.seen))) {
        city.seen = $b.bytearray($mul($bytes([1]), $mul(city.w, city.h)));
      }
      $super(Game, "toggle_map").call(self);
      return null;
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#f0d040" : $get(self.avg, t));
    },
    map_title: function (a) {
      const self = this;
      return $fmt1("%s   (yellow: doors; any key closes)", a.name);
    },
    map_you: function (a) {
      const self = this;
      if ((self.area === a)) {
        return self.pos;
      }
      return $or(self.city_pos, () => a.start);
    },
    you_tile: function () {
      const self = this;
      return ("you_" + $get(self.p, "who"));
    },
    render_chrome: function () {
      const self = this;
      let a, here, lines, mobs, t, cond, x, y, left;
      a = self.area;
      here = a.name;
      if ((a.kind === "city")) {
        {
          const $321 = self.pos;
          const $322 = $u($321);
          x = $322[0];
          y = $322[1];
        }
        here = ($T(self.on_pier()) ? "the pier" : ((y > 22) ? "the beach" : ((y > 18) ? "the promenade" : "the High Street")));
      }
      self.shell.set_status(cap(here));
      self.shell.set_clock($add($fmt1("Tuesday %s", clock_text(self.clock())), ((self.loop > 1) ? $fmt1("   (Tuesday number %d)", self.loop) : "")));
      lines = ["HERE"];
      mobs = (($323) => {
        const $r = [];
        let m;
        for (const $324 of $323) {
          m = $324;
          if (!$in([m.x, m.y], self.visible)) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      lines = $iadd(lines, $or((($325) => {
        const $r = [];
        let m;
        for (const $326 of $325) {
          m = $326;
          $r.push(("  " + $get(NAMES, m.role)));
        }
        return $r;
      })(mobs), () => ["  nobody"]));
      lines = $iadd(lines, $add(["", "POCKETS"], $or((($327) => {
        const $r = [];
        let i;
        for (const $328 of $327) {
          i = $328;
          $r.push(("  " + i));
        }
        return $r;
      })($get(self.st, "items")), () => ["  empty"])));
      lines = $iadd(lines, ["", "NOTEBOOK", $fmt("  %d thing%s", [$b.len(self.facts), (($b.len(self.facts) === 1) ? "" : "s")])]);
      self.show_panel(lines);
      t = self.clock();
      cond = [];
      if ($T($get(self.st, "lit"))) {
        $n.append(cond, "FIRE");
      } else if (($in("fire", self.facts) && $lt(t, STOPS))) {
        left = $sub(STOPS, t);
        $n.append(cond, $fmt("%dh %02dm TO 11:52", [Math.floor(left / 60), $mod(left, 60)]));
      }
      self.shell.set_condition($n.join("\n", cond));
      if (($get(self.st, "ended") !== "won")) {
        self.sound.tune = ($T($get(self.st, "lit")) ? "fire" : ($ge(t, DARK) ? "night" : "day"));
      }
      return null;
    },
  });
  $M.Game = Game;
  NPC_GROUND = $bits("|", $sub(CITY_GROUND, new $S(["ladder", "wetsand", "grass", "flowers"])), new $S(["gate_shut"]));
  $M.NPC_GROUND = NPC_GROUND;
  LOOK = $d([["station", "noticeboard"], "TRAINS. Five past eight, twenty to one, quarter past five, and the last at twenty to ten. Somebody's written under it: why.", ["post", "noticeboard"], "WANTED: a piano tuner. LOST: one galosh. WHIST DRIVE, TUESDAY, MISSION HALL, 7 TILL 11.", ["office", "noticeboard"], "A framed photograph: the opening of the pier, 1892. Everybody in it is wearing a hat and looking at a Lomax.", ["police", "noticeboard"], "Colorado beetle: have you seen it? Underneath, in Constable Bright's best handwriting: No.", ["hall", "noticeboard"], "WHIST LEADERS: V. Lomax and F. Bright, undefeated since Easter.", ["tea", "stove"], "A black stove, with a good fire in it. There's a corner of an envelope in the ash pan, quite brown.", ["tea", "counter"], "Nobody's behind the counter.", ["post", "counter"], "Nobody's behind the counter.", ["station", "counter"], "The ticket window. BACK IN 5 MINUTES. It's been there since the war.", "pigeonholes", "Pigeonholes, every one with a name on it. PELL has a seed catalogue. LOMAX has a thin brown envelope.", "desk", "A desk, very tidy.", "machine", "It wants a penny, and it doesn't deserve one.", "hut", "A beach hut, shut up for the winter.", "shelter", "A seaside shelter, glass and green paint, with a bench on each side. You can't see through the salt.", "bench", "A bench, facing the sea.", "urn", "The tea urn. It's the warmest thing in Saltmarsh Regis.", "piano", "Two of the notes work. It's the same note.", "bookcase", "Nothing that'll help.", "sea", "The English Channel, the colour of tea.", "oillamp", "A lamp, trimmed and filled, in the window that faces the town.", "bed", "A single bed, made with corners.", "door", "Nobody you know lives here. You knock anyway. You know by now there's no one in.", "fire", "You can't. You can't get anywhere near it.", "rails", "The line goes into a tunnel at one end and a tunnel at the other.", "cardtable", "A card table, waiting for four."]);
  $M.LOOK = LOOK;
}
