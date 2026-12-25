// Written by tools/port_tilerpg.py from the Python TileRPG game wishful: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, deque, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, art_pixels, bookshelf, disc, grid_of, planks, rect, roof, shade, speckle, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, WEEKDAYS, T0, CLASS, SAT_CLASS, ROLL_CALL, FESTIVAL, FIREWORKS, SUNDAY, turn_at, THE_END, CITY_GROUND, INSIDE_FLOOR, WALKABLE, WATER, OPAQUE, SPRITES, STATS, BASE, CLUBS, HAIR, GLASSES, NAMES, PERSON_SHAPES, EYE, SKIN, person, GAKURAN, SAILOR, PEOPLE, ANIMAL_SHAPES, animal_pal, ANIMAL_ART, ART, FX, ITEMS_ON_MAP, player_art, EFFECT_ANIMATED, grass, gravel, plaster, window_in, papered, SIGNS, draw_sign, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, Area, Mob, CITY_W, CITY_H, NORTH_ROOF, NORTH_FRONT, STREET, SOUTH_FRONT, SOUTH_ROOF, SITES, SCHOOL_DOOR, TORII, SACRED_TREE, BAMBOO, OFFERING, STALLS, POND, CITY_SPOTS, DATE_SPOTS, make_city, ROOM_TILES, ROOMS, ROOM_NAMES, FLOOR_OF, KEEPER, STAIRS, SCHOOL_PARTS, make_interior, room_part, WEEK, SCHEDULE, ROLES, FIXED_NAMES, CATS, ANIMALS, ROAMERS, SHOP, ITEM_TEXT, GIFT_LIKES, generate_world, fill, make_person, BYES, HEALTH, TOPICS, ROLE_TALK, PARI_TALK, PARI_GREET, CAT_TALK, WISHES, WISH_ORDER, REFUSED, REFUSE_WORDS, EFFECT_NAMES, EFFECT_STATS, AFTER_WISH, EFFECT_REACT, TROPES, ANIMAL_NOISE, TANZAKU, ROLE_EXTRA, GIFT_TEXT, OUTINGS, PARI_HELPS_WELL, PARI_HELPS_BADLY, PARI_FREE_DATE, HARUKA_YES, HARUKA_FRIENDS, HARUKA_NO, PARI_YES_FREE, PARI_YES_BOUND, PARI_FRIENDS, MIDNIGHT, END_HARUKA, END_PARI_FREE, END_PARI_PASSED, END_PARI_SEALED, END_PARI_UNFOUND, END_DAI, END_RYUJI, ENDING_TITLES, MUSIC, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, GENIE, LOG_TAGS, PAGED, HELP, CLUES, CLUE_WORDS, LOVED_TOPICS, PARI_FIRSTS, Game;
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
  SAVE_FILE = "wishful";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2024, 7, 1, 6, 30);
  $M.START = START;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  T0 = ((6 * 60) + 30);
  $M.T0 = T0;
  CLASS = [[510, 750], [800, 930]];
  $M.CLASS = CLASS;
  SAT_CLASS = [[510, 720]];
  $M.SAT_CLASS = SAT_CLASS;
  ROLL_CALL = 525;
  $M.ROLL_CALL = ROLL_CALL;
  FESTIVAL = [1080, 1380];
  $M.FESTIVAL = FESTIVAL;
  FIREWORKS = (21 * 60);
  $M.FIREWORKS = FIREWORKS;
  SUNDAY = 6;
  $M.SUNDAY = SUNDAY;
  turn_at = (day, minute) => {
    return ($add($mul(day, DAY), minute) - T0);
  };
  $M.turn_at = turn_at;
  THE_END = turn_at(7, 0);
  $M.THE_END = THE_END;
  CITY_GROUND = new $S(["road", "sidewalk", "street", "grass", "path", "dirt", "sand", "stone", "torii", "woods", "pier", "flowers", "crossing"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["boards", "lino", "tiles", "tatami", "carpet", "rug", "concrete", "chair", "spacefloor"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  WALKABLE = $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["exit", "stairs_up", "stairs_down"]));
  $M.WALKABLE = WALKABLE;
  WATER = new $S(["sea", "pond"]);
  $M.WATER = WATER;
  OPAQUE = $d(["city", $bits("|", new $S(["wall_plaster", "wall_shop", "wall_konbini", "wall_neon", "wall_concrete", "window_ext", "roof_kawara", "roof_red", "roof_green", "roof_flat", "door", "tree", "hedge", "woods", "hall", "sacred_tree", "bamboo"]), (($1) => {
    const $r = new $S();
    let s;
    for (const $2 of $1) {
      s = $2;
      $r.add(("sign_" + s));
    }
    return $r;
  })(["konbini", "cafe", "arcade", "books", "antique", "koban", "ramen", "boutique", "karaoke", "flowers"])), "inside", new $S(["wall", "window", "bookcase", "blackboard", "lockers", "fridge", "curios", "clothes", "screen", "arcade_cab", "crane"])]);
  $M.OPAQUE = OPAQUE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  STATS = ["Nerve", "Smarts", "Style"];
  $M.STATS = STATS;
  BASE = $d(["Nerve", 6, "Smarts", 12, "Style", 5]);
  $M.BASE = BASE;
  CLUBS = $d(["Anime", [$d(["Nerve", 2, "Style", -1]), "the Anime Appreciation Society (three members, one of them Dai)", "you know every trope, and you've been to conventions in costume, so very little embarrasses you any more"], "Games", [$d(["Nerve", 1, "Smarts", 1]), "the Retro Games Club", "you are the best crane-game player in Hoshimizu, and possibly the prefecture"], "Science", [$d(["Smarts", 3, "Nerve", -1]), "the Science Club", "tests hold no fear for you; girls hold all of it"], "Stars", [$d(["Smarts", 1]), "the Astronomy Club (one member: you)", "you know every star in the summer sky, and so, as it turns out, does Haruka"]]);
  $M.CLUBS = CLUBS;
  HAIR = $d(["Black", "#1e1a20", "Brown", "#5a3a24", "Dark blue", "#22305a", "Dyed blond", "#e8c860"]);
  $M.HAIR = HAIR;
  GLASSES = $d(["Round", "#c8a040", "Square", "#1a1a1a", "None", null]);
  $M.GLASSES = GLASSES;
  NAMES = ["Kenta", "Shota", "Yuto", "Haruto", "Ren", "Sota", "Daiki", "Kaito", "Riku", "Takumi", "Yuki", "Minato", "Itsuki", "Akira"];
  $M.NAMES = NAMES;
  PERSON_SHAPES = $d(["B", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....kgeggegk....", "....kkkkkkkk....", ".....kkkkkk.....", "....wcccccccw...", "...ccccbcccccc..", "...ccccbcccccc..", "...kcccbcccck...", "....pppppppp....", "....ppp..ppp....", "....ppp..ppp....", "...sss....sss..."], "G", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "...hhhkkkkhhh...", "...hhkekkekhh...", "...hhkkkkkkhh...", "...hh.kkkk.hh...", "...hhwwwwwwhh...", "...hwwwttwwwh...", "...kcccttccck...", "...kcccccccck...", "...pppppppppp...", "..pppppppppppp..", ".....kk..kk.....", ".....ss..ss....."], "J", [".......hh.......", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "...hhhkkkkhhh...", "...hhkekkekhh...", "...hhkkkkkkhh...", "..hhh.kkkk.hhh..", "..hh.cccccc.hh..", "...bkkkkkkkkb...", "....pppppppp....", "...pppppppppp...", "....pppppppp....", ".....pppppp.....", "......ssss......", ".......ss......."], "M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cwwwwc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "O", ["................", "................", "......kkkk......", ".....kkkkkk.....", "....hkkkkkkh....", "....hgeggegh....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....cccttccc....", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "D", ["................", "....tttttttt....", "...tttttttttt...", "....hkkkkkkh....", "....kekkkkek....", "....kkkkkkkk....", "....kkkwwkkk....", "...cccccccccc...", "..cccccbcccccc..", "..ccccccbccccc..", "..kcccccbcccck..", "..kcccccbcccck..", "...pppppppppp...", "...pppp..pppp...", "...pppp..pppp...", "..ssss....ssss.."], "Q", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hekkkkeh....", "....hkkkkkkh....", "....hhkkkkhh....", "....hcccccch....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", "...pppppppppp...", "...pppppppppp...", "...pppp..pppp...", "....ss....ss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a2a";
  $M.EYE = EYE;
  SKIN = ["#f6dcc4", "#f0cca8", "#e0b48c", "#c89870", "#a87850"];
  $M.SKIN = SKIN;
  person = $f((shape, hair, shirt, pants = "#2a2a36", shoes = "#2a2220", skin = $get(SKIN, 0), tie = null, collar = null, buttons = null, glasses = null) => {
    return [shape, $d(["h", hair, "y", hair, "k", skin, "e", ($T(glasses) ? "#e4f2ff" : EYE), "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes, "b", ($T(buttons) ? buttons : shirt), "g", ($T(glasses) ? glasses : skin)])];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "buttons", "glasses"]);
  $M.person = person;
  GAKURAN = "#1e2030";
  $M.GAKURAN = GAKURAN;
  SAILOR = ["#f4f4f8", "#24306a", "#d83a4a"];
  $M.SAILOR = SAILOR;
  PEOPLE = $d(["pari", ["J", $d(["h", "#38d0c0", "y", "#38d0c0", "k", "#d8a878", "e", "#5a2a8a", "c", "#b890f0", "w", "#b890f0", "t", "#f0c040", "b", "#f0c040", "p", "#e070c0", "s", "#d8c8ff", "g", "#d8a878"])], "haruka", $K(person, null, ["G", "#1a1620", $get(SAILOR, 0), $get(SAILOR, 1), "#3a2a2a", $get(SKIN, 0)], {tie: $get(SAILOR, 2), collar: $get(SAILOR, 1)}), "emi", $K(person, null, ["G", "#8a4a22", $get(SAILOR, 0), $get(SAILOR, 1), "#3a2a2a", $get(SKIN, 1)], {tie: $get(SAILOR, 2), collar: $get(SAILOR, 1)}), "fan", $K(person, null, ["G", "#f0a0c0", "#f8d0e0", "#e05a9a", "#f4f4f4", $get(SKIN, 0)], {tie: "#ffffff", collar: "#e05a9a"}), "dai", $K(person, null, ["D", "#2a1a10", GAKURAN, "#1a1a24", "#2a2220", $get(SKIN, 2)], {tie: "#e04a3a", collar: "#f0f0f0", buttons: "#e0b840"}), "ryuji", $K(person, null, ["B", "#f0d060", "#2a3a6a", "#2a2a3a", "#3a2a1a", $get(SKIN, 1)], {collar: "#f4f4f4", buttons: "#c0c0c8"}), "gondo", $K(person, null, ["M", "#1a1a1a", "#c83a3a", "#c83a3a", "#f4f4f4", $get(SKIN, 3)], {tie: "#f4f4f4", collar: "#f4f4f4"}), "hanazawa", $K(person, null, ["F", "#3a2a2a", "#8a9ac0", "#4a4a6a"], {skin: $get(SKIN, 1), collar: "#f4f4f4"}), "mom", $K(person, null, ["F", "#3a2418", "#e88a6a", "#4a5a8a"], {skin: $get(SKIN, 0), collar: "#f8f0e0"}), "hmom", $K(person, null, ["F", "#1a1620", "#7ab08a", "#3a4a3a"], {skin: $get(SKIN, 0), collar: "#f4f4f4"}), "hdad", $K(person, null, ["M", "#2a2a2a", "#f4f4f4", "#3a3a4a"], {skin: $get(SKIN, 1), tie: "#2a3a6a", collar: "#f4f4f4"}), "clerk", $K(person, null, ["M", "#4a2a1a", "#3aa0e0", "#2a2a3a"], {skin: $get(SKIN, 1), tie: "#f0f0f0", collar: "#30c070"}), "master", $K(person, null, ["M", "#d0d0d0", "#3a2a1a", "#2a2a2a"], {skin: $get(SKIN, 2), tie: "#a02a2a", collar: "#f4f4f4"}), "fumi", $K(person, null, ["F", "#8a8a8a", "#c0a070", "#5a4a3a"], {skin: $get(SKIN, 1), collar: "#f0e8d8"}), "kuramoto", $K(person, null, ["O", "#d8d8d8", "#5a4a3a", "#3a3028"], {skin: $get(SKIN, 2), tie: "#8a6a2a", collar: "#e8e0c8", glasses: "#2a2a2a"}), "hayashi", $K(person, null, ["M", "#1a2a5a", "#2a3a7a", "#2a3a6a"], {skin: $get(SKIN, 1), tie: "#1a1a2a", collar: "#c0c0d0"}), "mori", $K(person, null, ["M", "#f4f4f4", "#f4f4f4", "#3a3a3a"], {skin: $get(SKIN, 3), tie: "#2a2a2a", collar: "#f4f4f4"}), "rio", $K(person, null, ["F", "#f070b0", "#2a2a2a", "#2a2a2a"], {skin: $get(SKIN, 0), collar: "#f070b0"}), "kclerk", $K(person, null, ["M", "#7a3ac0", "#2a2a3a", "#1a1a2a"], {skin: $get(SKIN, 0), tie: "#f0e040", collar: "#2a2a3a"}), "kaoru", $K(person, null, ["F", "#3a2418", "#5a9a5a", "#4a3a2a"], {skin: $get(SKIN, 1), collar: "#f0f0e0"}), "sayo", $K(person, null, ["Q", "#1a1620", "#f8f8f8", "#c82a2a"], {skin: $get(SKIN, 0), tie: "#c82a2a"}), "salaryman", $K(person, null, ["M", "#1a1a1a", "#3a3a4a", "#2a2a3a"], {skin: $get(SKIN, 1), tie: "#3a6ac8", collar: "#f4f4f4"}), "granny", $K(person, null, ["F", "#e0e0e0", "#9a6aa0", "#5a4a5a"], {skin: $get(SKIN, 2), collar: "#f0f0f0"}), "kid", $K(person, null, ["B", "#3a2418", "#f0c030", "#3a5aa0"], {skin: $get(SKIN, 1), collar: "#f0c030", buttons: "#f0c030"}), "yatai", $K(person, null, ["M", "#2a2a2a", "#2a4a8a", "#2a2a3a"], {skin: $get(SKIN, 3), tie: "#f4f4f4", collar: "#f4f4f4"})]);
  $M.PEOPLE = PEOPLE;
  ANIMAL_SHAPES = $d(["cat", ["................", "................", "....f.....f.....", "....ff...ff.....", "....fffffff.....", "....fefffef.....", "....ffpnpff.....", ".....fffff......", ".....fflff......", "....fffllff.....", "....fffllff..f..", "...ffffllfff.f..", "...ffffffffff...", "...ffffffffff...", "....ff....ff....", "................"], "fatcat", ["................", "................", "................", "...f......f.....", "...ff....ff.....", "...ffffffff.....", "...fefffeff.....", "...ffpnpfff.....", "..ffffffffff....", ".ffflllllfffff..", ".ffllllllfffff..", ".fffllllffffff.f", ".ffffffffffffff.", "..ffffffffffff..", "...ff......ff...", "................"], "crow", ["................", "................", "................", "........fff.....", ".......fffef....", ".......ffffbb...", "......fffff.b...", ".....ffffff.....", "....fffdfff.....", "...fffddfff.....", "..ffffdffff.....", ".ff..ffffff.....", "......k..k......", ".....kk.kk......", "................", "................"]]);
  $M.ANIMAL_SHAPES = ANIMAL_SHAPES;
  animal_pal = $f((fur, eye = "#1a1a1a", more = new $D()) => {
    let pal;
    pal = $d(["f", fur, "d", shade(fur, 0.62), "l", shade(fur, 1.35), "e", eye, "n", "#2a1a1a", "p", "#f0a0a8", "b", "#2a2a2a", "k", "#6a6a6a"]);
    pal.update(more);
    if ((fur === "#f4f4f0")) {
      $set(pal, "l", "#ffffff");
    }
    return pal;
  }, ["fur", "eye"], true);
  $M.animal_pal = animal_pal;
  ANIMAL_ART = $d(["daifuku", ["fatcat", $K(animal_pal, null, ["#f4f4f0", "#3a8ac0"], {d: "#c8c8c0"})], "mikan", ["cat", animal_pal("#e8902a", "#5a9a2a")], "kuro", ["cat", $K(animal_pal, null, ["#22202a", "#e8d020"], {l: "#3a3840", p: "#4a3a4a"})], "crow", ["crow", $K(animal_pal, null, ["#22222c", "#e0e0e0"], {d: "#3a3a4a", b: "#3a3a40"})]]);
  $M.ANIMAL_ART = ANIMAL_ART;
  ART = $d(["bottle", [$d(["g", "#3a7ad8", "l", "#a0d0ff", "c", "#d0a040", "s", "#e0c8ff"]), ["................", "........s.......", ".......s........", "......cc........", "......gg........", "......gg........", ".....gggg.......", "....gglggg......", "...gglllggg.....", "...glggggggg....", "...gggggggggg...", "....gggggggg....", ".....gggggg.....", "................", "................", "................"]], "sack", [$d(["s", "#b08a50", "d", "#7a5a30", "y", "#f0d040"]), ["................", "................", "................", "......d..d......", ".......dd.......", "......ssss......", ".....ssssss.....", "....ssssssss....", "...ssssssssss...", "...sssyssssss...", "...ssssssyss....", "....ssssssss....", ".....ssssss.....", "................", "................", "................"]], "camel", [$d(["s", "#c08040", "d", "#8a5020", "p", "#d8d8e0", "g", "#e8e0f0", "r", "#e04040"]), ["................", "................", "................", "................", ".....dd.........", "....ssss.ss.....", "...ssssssssss.r.", "..sssssssssssss.", "..ssssssssssss..", "..sddsssssssds..", "pppppppppppppppp", ".gppppppppppppg.", "..gggggggggggg..", "................", "................", "................"]], "hit", [$d(["y", "#fff080", "o", "#f0a020"]), ["................", "................", "................", ".......y........", "...y...y...y....", "....y..o..y.....", ".....yoooy......", "..yyyoooooyyy...", ".....yoooy......", "....y..o..y.....", "...y...y...y....", ".......y........", "................", "................", "................", "................"]], "puff", [$d(["y", "#d8b8ff", "w", "#ffffff", "p", "#f0a0e0"]), ["................", "......yyy.......", "....yyywyyy.....", "...yywwwwwyy....", "..yywwppwwwyy...", "..ywwpppppwwy...", ".yywwppwppwwyy..", ".ywwwpwwwpwwwy..", ".yywwppwppwwyy..", "..ywwpppppwwy...", "..yywwppwwwyy...", "...yywwwwwyy....", "....yyywyyy.....", "......yyy.......", "................", "................"]], "heart", [$d(["r", "#ff5a9a", "w", "#ffd0e8"]), ["................", "................", "...rrr....rrr...", "..rwwrr..rrrrr..", ".rwwrrrrrrrrrrr.", ".rwrrrrrrrrrrrr.", ".rrrrrrrrrrrrrr.", "..rrrrrrrrrrrr..", "...rrrrrrrrrr...", "....rrrrrrrr....", ".....rrrrrr.....", "......rrrr......", ".......rr.......", "................", "................", "................"]], "firework", [$d(["r", "#ff5a7a", "y", "#ffe060", "b", "#70c0ff", "w", "#ffffff"]), [".......y........", "..r....y....b...", "...r...y...b....", "....r..y..b.....", ".....r.y.b......", "......rwb.......", "yyyyyyywwyyyyyyy", "......bwr.......", ".....b.y.r......", "....b..y..r.....", "...b...y...r....", "..b....y....r...", ".......y........", "................", "................", "................"]], "star", [$d(["y", "#fff0a0", "w", "#ffffff"]), ["................", ".......y........", ".......y........", "......yyy.......", "..yyyyywyyyyy...", "......yyy.......", ".......y........", ".......y....y...", "...........yyy..", "..y.........y...", ".yyy............", "..y.............", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FX = new $S(["hit", "puff", "heart", "firework", "star"]);
  $M.FX = FX;
  ITEMS_ON_MAP = new $S(["bottle", "sack", "camel"]);
  $M.ITEMS_ON_MAP = ITEMS_ON_MAP;
  player_art = (p, effect = null, frame = 0) => {
    let shape, pal, rows, extra, x, y, x0, x1, keep, glow, src;
    {
      const $3 = $K(person, null, ["B", $get(HAIR, $get(p, "hair")), GAKURAN, "#1a1a24", "#3a2a1a", $get(SKIN, p.get("skin", 0))], {collar: GAKURAN, buttons: "#e0b840", glasses: $get(GLASSES, $get(p, "glasses"))});
      const $4 = $u($3);
      shape = $4[0];
      pal = $4[1];
    }
    rows = (($5) => {
      const $r = [];
      let r;
      for (const $6 of $5) {
        r = $6;
        $r.push($b.list(r));
      }
      return $r;
    })($get(PERSON_SHAPES, shape));
    extra = $d([]);
    if ((effect === "idol")) {
      pal.update($d(["c", "#f060b0", "w", "#ffffff", "b", "#fff0a0", "p", "#f8f8ff"]));
      for (const $7 of [[1, 2], [14, 4], [2, 9], [13, 12]]) {
        const $8 = $u($7);
        x = $8[0];
        y = $8[1];
        $set($get(rows, y), x, "z");
      }
      $set(extra, "z", ($T(frame) ? "#fff27a" : "#ffffff"));
    } else if ((effect === "tux")) {
      pal.update($d(["c", "#f4f4f4", "w", "#f4f4f4", "b", "#1a1a1a", "p", "#f4f4f4", "s", "#1a1a1a"]));
      for (const $9 of [[0, 5, 10], [1, 5, 10], [2, 5, 10], [3, 3, 12]]) {
        const $10 = $u($9);
        y = $10[0];
        x0 = $10[1];
        x1 = $10[2];
        for (let $11 = x0, $11e = (x1 + 1); $11 < $11e; $11 += 1) {
          x = $11;
          $set($get(rows, y), x, "z");
        }
      }
      $set(extra, "z", "#1a1a1a");
    } else if ((effect === "tall")) {
      keep = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 13, 14, 14, 15];
      rows = (($12) => {
        const $r = [];
        let i;
        for (const $13 of $12) {
          i = $13;
          $r.push($b.list($get($get(PERSON_SHAPES, shape), i)));
        }
        return $r;
      })(keep);
      for (let $14 = 0, $14e = 16; $14 < $14e; $14 += 1) {
        y = $14;
        $set(rows, y, $add($add($mul(["."], 2), $slice($get(rows, y), 3, 13)), $mul(["."], 4)));
      }
    } else if ((effect === "cloud")) {
      for (let $15 = 0, $15e = 3; $15 < $15e; $15 += 1) {
        y = $15;
        for (let $16 = 2, $16e = 14; $16 < $16e; $16 += 1) {
          x = $16;
          if ((((Math.pow((x - 7.5), 2) / 36) + (Math.pow((y - 1.2), 2) / 2.2)) <= 1)) {
            $set($get(rows, y), x, "z");
          }
        }
      }
      for (const $17 of [[4, (4 + $mul(frame, 2))], [8, (6 - frame)], [11, (5 + $mul(frame, 3))], [3, (9 - frame)], [12, (10 + frame)]]) {
        const $18 = $u($17);
        x = $18[0];
        y = $18[1];
        if (($get($get(rows, y), x) === ".")) {
          $set($get(rows, y), x, "r");
        }
      }
      extra.update($d(["z", "#8a90a0", "r", "#6ab0f0"]));
    } else if ((effect === "lion")) {
      for (const $19 of [[4, 0], [4, 1], [11, 0], [11, 1]]) {
        const $20 = $u($19);
        x = $20[0];
        y = $20[1];
        $set($get(rows, y), x, "z");
      }
      for (const $21 of [[13, 9], [14, 10], [14, 11], [13, 12], [14, 13], [15, 13]]) {
        const $22 = $u($21);
        x = $22[0];
        y = $22[1];
        $set($get(rows, y), x, "z");
      }
      $set(extra, "z", "#d8a040");
    } else if ((effect === "carpet")) {
      $set(rows, 14, $b.list("zzzzzzzzzzzzzzzz"));
      $set(rows, 15, $b.list("y.y.y.y.y.y.y.y."));
      for (const $23 of [12, 13]) {
        y = $23;
        $set(rows, y, $b.list("...pppppppppp..."));
      }
      extra.update($d(["z", "#c03040", "y", "#f0c040"]));
    } else if ((effect === "glow")) {
      glow = ($T(frame) ? "#fff27a" : "#ffd84a");
      src = (($24) => {
        const $r = [];
        let r;
        for (const $25 of $24) {
          r = $25;
          $r.push($slice(r));
        }
        return $r;
      })(rows);
      for (let $26 = 0, $26e = 16; $26 < $26e; $26 += 1) {
        y = $26;
        for (let $27 = 0, $27e = 16; $27 < $27e; $27 += 1) {
          x = $27;
          if ((($get($get(src, y), x) === ".") && (($28) => {
            let dx, dy;
            for (const $29 of $28) {
              const $30 = $u($29);
              dx = $30[0];
              dy = $30[1];
              if (((($31) => (0 <= $31) && ($31 < 16))($add(x, dx)) && (($32) => (0 <= $32) && ($32 < 16))($add(y, dy)) && ($get($get(src, $add(y, dy)), $add(x, dx)) !== "."))) return true;
            }
            return false;
          })(DIRS))) {
            $set($get(rows, y), x, "z");
          }
        }
      }
      $set(extra, "z", glow);
    } else if ((effect === "cats")) {
      for (const $33 of [[12, 13], [13, 12], [14, 13], [12, 14], [13, 14], [14, 14], [15, 14], [12, 15], [14, 15]]) {
        const $34 = $u($33);
        x = $34[0];
        y = $34[1];
        $set($get(rows, y), x, "z");
      }
      $set(extra, "z", "#e8902a");
    }
    pal.update(extra);
    return [pal, (($35) => {
      const $r = [];
      let r;
      for (const $36 of $35) {
        r = $36;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows)];
  };
  $M.player_art = player_art;
  EFFECT_ANIMATED = new $S(["idol", "cloud", "glow"]);
  $M.EFFECT_ANIMATED = EFFECT_ANIMATED;
  grass = (rng, base = "#5aa04a") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.85), shade(base, 1.12), "#70b85a"], 0.4);
    return g;
  };
  $M.grass = grass;
  gravel = (rng, base = "#a8a49c", p = 0.35) => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.92), shade(base, 1.06)], p);
    return g;
  };
  $M.gravel = gravel;
  plaster = (rng, base = "#ece4d4") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.96), shade(base, 1.03)], 0.3);
    rect(g, 0, 14, 15, 15, shade(base, 0.7));
    return g;
  };
  $M.plaster = plaster;
  window_in = (g, frame = 0, x0 = 3, y0 = 3, x1 = 12, y1 = 10, glass = "#8ac8f0") => {
    rect(g, (x0 - 1), (y0 - 1), (x1 + 1), (y1 + 1), "#4a3a2a");
    rect(g, x0, y0, x1, y1, (!$T(frame) ? glass : shade(glass, 1.08)));
    rect(g, Math.floor($add(x0, x1) / 2), y0, Math.floor($add(x0, x1) / 2), y1, "#4a3a2a");
    {
      const $37 = "#e0f4ff";
      $set($get(g, (y0 + 1)), (x0 + 1), $37);
      $set($get(g, (y0 + 2)), (x0 + 2), $37);
    }
    return g;
  };
  $M.window_in = window_in;
  papered = (rng, base = "#ece0c8", stripe = "#e0d4bc", dado = "#7a5a3a") => {
    let g, x;
    g = grid_of(base);
    for (let $38 = 0, $38e = 16; $38 < $38e; $38 += 4) {
      x = $38;
      rect(g, x, 0, x, 11, stripe);
    }
    rect(g, 0, 12, 15, 12, shade(dado, 1.3));
    rect(g, 0, 13, 15, 15, dado);
    return g;
  };
  $M.papered = papered;
  SIGNS = $d(["konbini", ["#30a060", "mart"], "cafe", ["#6a3a2a", "cup"], "arcade", ["#2a1a4a", "star"], "books", ["#2a4a7a", "book"], "antique", ["#5a3a1a", "lamp"], "koban", ["#1a2a5a", "badge"], "ramen", ["#c03030", "bowl"], "boutique", ["#e070b0", "scissors"], "karaoke", ["#3a1a5a", "mic"], "flowers", ["#f0f0e0", "flower"]]);
  $M.SIGNS = SIGNS;
  draw_sign = (sid) => {
    let bg, glyph, g, ink, x, y, i, cx, cy;
    {
      const $39 = $get(SIGNS, sid);
      const $40 = $u($39);
      bg = $40[0];
      glyph = $40[1];
    }
    g = draw_terrain("wall_shop");
    rect(g, 1, 2, 14, 12, "#2a2a2a");
    rect(g, 2, 3, 13, 11, bg);
    ink = ((bg === "#f0f0e0") ? "#1a1a1a" : "#f8f4e8");
    if ((glyph === "mart")) {
      rect(g, 2, 3, 13, 4, "#f0f0f0");
      rect(g, 2, 10, 13, 11, "#3a7ad8");
      rect(g, 4, 6, 11, 8, ink);
      rect(g, 5, 7, 10, 7, bg);
    } else if ((glyph === "cup")) {
      rect(g, 4, 6, 10, 10, "#f4f0e8");
      rect(g, 11, 7, 12, 9, "#f4f0e8");
      {
        const $41 = "#d8d0c8";
        $set($get(g, 4), 6, $41);
        $set($get(g, 3), 7, $41);
        $set($get(g, 4), 8, $41);
      }
    } else if ((glyph === "star")) {
      for (const $42 of [[7, 3], [8, 3], [6, 5], [7, 5], [8, 5], [9, 5], [3, 5], [4, 5], [5, 5], [10, 5], [11, 5], [12, 5], [6, 7], [7, 7], [8, 7], [9, 7], [5, 9], [6, 8], [9, 8], [10, 9], [7, 4], [8, 4], [7, 6], [8, 6]]) {
        const $43 = $u($42);
        x = $43[0];
        y = $43[1];
        $set($get(g, y), x, "#f8e040");
      }
    } else if ((glyph === "book")) {
      rect(g, 4, 5, 11, 10, "#f0ecd8");
      rect(g, 7, 5, 8, 10, "#8a6a3a");
    } else if ((glyph === "lamp")) {
      rect(g, 4, 8, 10, 9, "#e0b840");
      rect(g, 5, 7, 8, 7, "#e0b840");
      rect(g, 10, 6, 12, 7, "#e0b840");
      rect(g, 6, 10, 8, 10, "#c09830");
      {
        const $44 = "#d8c8ff";
        $set($get(g, 5), 7, $44);
        $set($get(g, 4), 6, $44);
      }
    } else if ((glyph === "badge")) {
      disc(g, 7.5, 7, 3.5, "#e0b840");
      disc(g, 7.5, 7, 1.5, "#f8f0c0");
    } else if ((glyph === "bowl")) {
      rect(g, 4, 7, 11, 8, "#f4f0e8");
      rect(g, 5, 9, 10, 10, "#f4f0e8");
      for (const $45 of [6, 8, 10]) {
        x = $45;
        {
          const $46 = "#f4f0e8";
          $set($get(g, 4), x, $46);
          $set($get(g, 5), (x - 1), $46);
        }
      }
    } else if ((glyph === "scissors")) {
      disc(g, 5, 9, 1.6, ink);
      disc(g, 10, 9, 1.6, ink);
      for (let $47 = 0, $47e = 5; $47 < $47e; $47 += 1) {
        i = $47;
        {
          const $48 = ink;
          $set($get(g, (7 - i)), (5 + i), $48);
          $set($get(g, (7 - i)), (10 - i), $48);
        }
      }
    } else if ((glyph === "mic")) {
      disc(g, 7.5, 5.5, 2, "#d0d0e0");
      rect(g, 7, 7, 8, 11, ink);
      for (const $49 of [[3, 4], [12, 5], [3, 8], [12, 9]]) {
        const $50 = $u($49);
        x = $50[0];
        y = $50[1];
        $set($get(g, y), x, "#f070c0");
      }
    } else if ((glyph === "flower")) {
      for (const $51 of [[7.5, 4.5], [5, 7], [10, 7], [6, 9.5], [9, 9.5]]) {
        const $52 = $u($51);
        cx = $52[0];
        cy = $52[1];
        disc(g, cx, cy, 1.4, "#f070a0");
      }
      disc(g, 7.5, 7.5, 1.3, "#f8d040");
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, _, base, y, c1, c2, cols, i, cx, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ((name === "road")) {
      g = gravel(rng, "#5a5a62");
      return g;
    }
    if ((name === "crossing")) {
      g = gravel(rng, "#5a5a62");
      for (let $53 = 0, $53e = 16; $53 < $53e; $53 += 4) {
        x = $53;
        rect(g, x, 0, (x + 1), 15, "#e8e8e8");
      }
      return g;
    }
    if ((name === "sidewalk")) {
      g = gravel(rng, "#c8c0b4");
      rect(g, 0, 7, 15, 7, "#aaa298");
      rect(g, 7, 0, 7, 15, "#aaa298");
      return g;
    }
    if ((name === "street")) {
      return stone_blocks(rng, "#c8a888", "#9a8068", 4, 4);
    }
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $54 = 0, $54e = 7; $54 < $54e; $54 += 1) {
        _ = $54;
        { const $55 = rng.randrange(1, 15), $56 = rng.randrange(1, 15);
          x = $55;
          y = $56;
        }
        c = rng.choice(["#f0d040", "#f06a9a", "#f4f4f4", "#a080e0"]);
        $set($get(g, y), x, c);
        if (($T(frame) && (x < 15))) {
          $set($get(g, y), (x + 1), shade(c, 0.8));
        }
      }
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#d8c098");
      speckle(g, rng, ["#c8b088", "#e4d0a8"], 0.4);
      return g;
    }
    if ((name === "dirt")) {
      g = grid_of("#c8a070");
      speckle(g, rng, ["#b89060", "#d8b080"], 0.4);
      return g;
    }
    if ((name === "sand")) {
      g = grid_of("#f0dca0");
      speckle(g, rng, ["#e4cc90", "#f8e8b8", "#d8c088"], 0.35);
      return g;
    }
    if ((name === "sea" || name === "pond")) {
      base = ((name === "sea") ? "#2a70b8" : "#3a8a9a");
      g = grid_of(base);
      for (let $57 = (1 + frame), $57e = 16; $57 < $57e; $57 += 4) {
        y = $57;
        for (let $58 = $mod($mul(y, 3), 5), $58e = 16; $58 < $58e; $58 += 6) {
          x = $58;
          rect(g, x, y, (x + 2), y, shade(base, 1.35));
        }
      }
      return g;
    }
    if ((name === "pier")) {
      g = $K(planks, null, [rng, "#9a7a5a", "#6a5038"], {vertical: true});
      return g;
    }
    if ((name === "tree")) {
      g = grass(rng);
      rect(g, 6, 10, 9, 15, "#6a4a2a");
      disc(g, 7.5, 6, 6, "#3a8a3a");
      disc(g, 5.5, 5, 3, "#4a9a4a");
      return g;
    }
    if ((name === "hedge")) {
      g = grid_of("#3a7a3a");
      speckle(g, rng, ["#4a8a42", "#2a6a2a", "#5a9a4a"], 0.6);
      return g;
    }
    if ((name === "woods")) {
      g = grid_of("#1e4a24");
      speckle(g, rng, ["#2a5a2a", "#163a1a", "#3a6a32", "#0e2a12"], 0.7);
      for (let $59 = 0, $59e = 3; $59 < $59e; $59 += 1) {
        _ = $59;
        x = rng.randrange(1, 15);
        rect(g, x, rng.randrange(8, 13), x, 15, "#4a3a22");
      }
      return g;
    }
    if ((name === "fence")) {
      g = draw_terrain("grass");
      rect(g, 0, 5, 15, 6, "#8a8a92");
      rect(g, 0, 11, 15, 12, "#8a8a92");
      for (let $60 = 1, $60e = 16; $60 < $60e; $60 += 4) {
        x = $60;
        rect(g, x, 3, x, 14, "#6a6a72");
      }
      return g;
    }
    if ((name === "gatepost")) {
      g = draw_terrain("sidewalk");
      rect(g, 3, 0, 12, 15, "#a8a8a0");
      rect(g, 4, 2, 11, 9, "#d8d4c0");
      rect(g, 5, 4, 10, 4, "#3a3a3a");
      rect(g, 5, 6, 10, 6, "#3a3a3a");
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("sidewalk");
      rect(g, 7, 4, 8, 15, "#3a3a42");
      disc(g, 7.5, 3, 2.5, ($T(frame) ? "#f8f0a0" : "#f0e080"));
      return g;
    }
    if ((name === "bench")) {
      g = draw_terrain("grass");
      rect(g, 1, 6, 14, 8, "#8a5a2a");
      rect(g, 1, 4, 14, 4, "#6a4a2a");
      rect(g, 2, 9, 2, 12, "#3a3a3a");
      rect(g, 13, 9, 13, 12, "#3a3a3a");
      return g;
    }
    if ((name === "vending")) {
      g = grid_of("#c8c0b4");
      rect(g, 1, 0, 14, 15, "#d83040");
      rect(g, 2, 1, 13, 8, "#f4f4f8");
      for (let $61 = 3, $61e = 13; $61 < $61e; $61 += 3) {
        x = $61;
        rect(g, x, 2, (x + 1), 4, rng.choice(["#3a7ad8", "#f0a020", "#40b060", "#e04070"]));
        rect(g, x, 5, (x + 1), 7, rng.choice(["#80d0f0", "#f0e040", "#a060d0"]));
      }
      rect(g, 3, 10, 7, 11, "#2a2a2a");
      $set($get(g, 10), 11, ($T(frame) ? "#60f060" : "#208020"));
      return g;
    }
    if ((name === "binoculars")) {
      g = draw_terrain("grass");
      rect(g, 7, 8, 8, 15, "#5a5a62");
      rect(g, 4, 3, 11, 7, "#3a8a6a");
      rect(g, 3, 4, 4, 6, "#2a2a2a");
      rect(g, 11, 4, 12, 6, "#2a2a2a");
      return g;
    }
    if ((name === "wall_plaster")) {
      g = plaster(rng);
      return window_in(g, frame, 4, 4, 11, 9);
    }
    if ((name === "wall_shop")) {
      g = $K(planks, null, [rng, "#8a5a3a", "#6a4028"], {vertical: true});
      rect(g, 0, 0, 15, 1, "#3a2a1a");
      return g;
    }
    if ((name === "window_ext")) {
      g = $K(planks, null, [rng, "#8a5a3a", "#6a4028"], {vertical: true});
      rect(g, 0, 0, 15, 1, "#d84a4a");
      for (let $62 = 0, $62e = 16; $62 < $62e; $62 += 4) {
        x = $62;
        rect(g, x, 1, (x + 1), 2, "#f4f4f4");
      }
      return window_in(g, frame, 2, 5, 13, 13, "#f8e0a0");
    }
    if ((name === "wall_konbini")) {
      g = grid_of("#f4f4f4");
      rect(g, 0, 1, 15, 2, "#30a060");
      rect(g, 0, 3, 15, 3, "#3a7ad8");
      rect(g, 0, 4, 15, 4, "#f0a020");
      return window_in(g, frame, 1, 7, 14, 14, "#c8f0ff");
    }
    if ((name === "wall_neon")) {
      g = grid_of("#1a1428");
      {
        const $63 = ($T(frame) ? ["#f060c0", "#60e0f0"] : ["#60e0f0", "#f060c0"]);
        const $64 = $u($63);
        c1 = $64[0];
        c2 = $64[1];
      }
      rect(g, 0, 1, 15, 1, c1);
      rect(g, 0, 14, 15, 14, c2);
      return window_in(g, 0, 2, 4, 13, 11, "#3a2a6a");
    }
    if ((name === "wall_concrete")) {
      g = grid_of("#d0ccc4");
      speckle(g, rng, ["#c4c0b8", "#dcd8d0"], 0.3);
      return window_in(g, frame, 3, 3, 12, 10, "#9ad0f0");
    }
    if ($n.startswith(name, "roof_")) {
      if ((name === "roof_flat")) {
        g = grid_of("#9a9a98");
        speckle(g, rng, ["#8e8e8c", "#a8a8a4"], 0.3);
        rect(g, 0, 0, 15, 0, "#7a7a78");
        return g;
      }
      return roof(rng, $get($d(["roof_kawara", "#4a5a70", "roof_red", "#a8483a", "roof_green", "#4a7a5a"]), name));
    }
    if ((name === "door")) {
      g = grid_of("#5a3a1a");
      rect(g, 2, 0, 13, 15, "#8a5a32");
      rect(g, 4, 2, 11, 8, "#9ad0f0");
      rect(g, 7, 2, 8, 15, "#5a3a1a");
      return g;
    }
    if ((name === "stone")) {
      return stone_blocks(rng, "#b8b4a8", "#8a867c", 5, 4);
    }
    if ((name === "torii")) {
      g = draw_terrain("stone");
      rect(g, 0, 1, 15, 2, "#d02a20");
      rect(g, 0, 0, 15, 0, "#2a2a2a");
      rect(g, 1, 5, 14, 5, "#d02a20");
      rect(g, 2, 1, 3, 15, "#d02a20");
      rect(g, 12, 1, 13, 15, "#d02a20");
      rect(g, 6, 3, 9, 4, "#2a2a2a");
      return g;
    }
    if ((name === "hall")) {
      g = grid_of("#6a3020");
      rect(g, 0, 0, 15, 3, "#3a3a42");
      rect(g, 0, 4, 15, 4, "#c8a040");
      for (let $65 = 1, $65e = 16; $65 < $65e; $65 += 5) {
        x = $65;
        rect(g, x, 5, (x + 1), 15, "#a02a20");
      }
      return g;
    }
    if ((name === "offering")) {
      g = draw_terrain("stone");
      rect(g, 2, 5, 13, 13, "#6a4020");
      for (let $66 = 3, $66e = 13; $66 < $66e; $66 += 2) {
        x = $66;
        rect(g, x, 6, x, 9, "#3a2010");
      }
      rect(g, 2, 4, 13, 4, "#8a5a30");
      disc(g, 7.5, 1.5, 1.4, "#e0c040");
      rect(g, 7, 2, 8, 3, "#d8c8a0");
      return g;
    }
    if ((name === "sacred_tree")) {
      g = grass(rng);
      rect(g, 5, 8, 10, 15, "#5a3a20");
      disc(g, 7.5, 5, 7, "#2a6a2a");
      disc(g, 5, 4, 3.5, "#3a7a32");
      rect(g, 4, 11, 11, 11, "#e8dcb0");
      for (const $67 of [5, 8, 11]) {
        x = $67;
        rect(g, x, 12, x, 13, "#f4f4f4");
      }
      {
        const $68 = "#1a1a22";
        $set($get(g, 2), 10, $68);
        $set($get(g, 2), 11, $68);
      }
      return g;
    }
    if ((name === "bamboo")) {
      g = draw_terrain("stone");
      for (const $69 of [3, 8, 12]) {
        x = $69;
        rect(g, x, 0, (x + 1), 15, "#6ab04a");
        for (let $70 = 2, $70e = 16; $70 < $70e; $70 += 5) {
          y = $70;
          rect(g, x, y, (x + 1), y, "#3a7a2a");
        }
      }
      cols = ["#f05a7a", "#f0d040", "#5ac0f0", "#a070e0", "#70d070", "#f8f8f8"];
      for (let $71 = 0, $71e = 9; $71 < $71e; $71 += 1) {
        i = $71;
        x = rng.randrange(0, 15);
        y = $add(rng.randrange(1, 12), ($modn(i, 2) ? frame : 0));
        rect(g, x, $min2(15, y), x, Math.min(15, (y + 2)), $get(cols, $modn(i, $b.len(cols))));
      }
      return g;
    }
    if ((name === "lantern")) {
      g = draw_terrain("stone");
      rect(g, 6, 9, 9, 15, "#a8a498");
      rect(g, 4, 6, 11, 8, "#b8b4a8");
      rect(g, 6, 6, 9, 7, ($T(frame) ? "#f0c050" : "#e0a030"));
      rect(g, 3, 4, 12, 5, "#8a867c");
      rect(g, 7, 2, 8, 3, "#8a867c");
      return g;
    }
    if ((name === "stall" || name === "stall_open")) {
      g = draw_terrain("stone");
      rect(g, 0, 0, 15, 4, ((name === "stall_open") ? "#d02a2a" : "#7a6a5a"));
      for (let $72 = 0, $72e = 16; $72 < $72e; $72 += 4) {
        x = $72;
        rect(g, x, 0, (x + 1), 4, ((name === "stall_open") ? "#f4f4f4" : "#9a8a7a"));
      }
      rect(g, 1, 5, 1, 15, "#6a4a2a");
      rect(g, 14, 5, 14, 15, "#6a4a2a");
      if ((name === "stall_open")) {
        rect(g, 2, 9, 13, 11, "#8a5a2a");
        for (const $73 of [4, 8, 11]) {
          x = $73;
          disc(g, x, 8, 1.3, "#f0a040");
        }
        disc(g, 7.5, 2.5, 1.6, ($T(frame) ? "#f8f0a0" : "#f0d060"));
      } else {
        rect(g, 2, 5, 13, 14, "#8a7a6a");
        for (let $74 = 6, $74e = 15; $74 < $74e; $74 += 2) {
          y = $74;
          rect(g, 2, y, 13, y, "#6a5a4a");
        }
      }
      return g;
    }
    if ((name === "boards")) {
      return planks(rng, "#c89a6a", "#9a7048");
    }
    if ((name === "lino")) {
      g = grid_of("#c8ccc4");
      for (let $75 = 0, $75e = 16; $75 < $75e; $75 += 4) {
        y = $75;
        rect(g, 0, y, 15, y, "#b4b8b0");
      }
      return g;
    }
    if ((name === "tiles")) {
      g = grid_of("#eceae4");
      for (let $76 = 0, $76e = 16; $76 < $76e; $76 += 8) {
        i = $76;
        rect(g, i, 0, i, 15, "#d0cec8");
        rect(g, 0, i, 15, i, "#d0cec8");
      }
      return g;
    }
    if ((name === "tatami")) {
      g = grid_of("#c8c088");
      for (let $77 = 0, $77e = 16; $77 < $77e; $77 += 1) {
        y = $77;
        for (let $78 = 0, $78e = 16; $78 < $78e; $78 += 1) {
          x = $78;
          if (($mod($add(x, $mul(y, 3)), 5) === 0)) {
            $set($get(g, y), x, "#b8b078");
          }
        }
      }
      rect(g, 0, 0, 15, 0, "#4a5a3a");
      return g;
    }
    if ((name === "carpet")) {
      g = grid_of("#7a4a6a");
      speckle(g, rng, ["#6a3a5a", "#8a5a7a"], 0.3);
      return g;
    }
    if ((name === "spacefloor")) {
      g = grid_of("#1a1830");
      for (let $79 = 0, $79e = 6; $79 < $79e; $79 += 1) {
        _ = $79;
        { const $80 = rng.choice(["#f060c0", "#60e0f0", "#f0e060"]);
          $set($get(g, rng.randrange(16)), rng.randrange(16), $80);
        }
      }
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#a04a3a");
      rect(g, 1, 1, 14, 14, "#c0703a");
      rect(g, 3, 3, 12, 12, "#a04a3a");
      return g;
    }
    if ((name === "concrete")) {
      g = gravel(rng, "#b0aca4", 0.25);
      return g;
    }
    if ((name === "wall")) {
      return papered(rng);
    }
    if ((name === "window")) {
      g = papered(rng);
      rect(g, 2, 1, 13, 10, "#f4f4f4");
      rect(g, 3, 2, 12, 9, (!$T(frame) ? "#8ac8f0" : "#9ad0f4"));
      rect(g, 7, 2, 8, 9, "#f4f4f4");
      return g;
    }
    if ((name === "exit")) {
      g = draw_terrain("boards");
      rect(g, 2, 0, 13, 15, "#8a5a32");
      rect(g, 4, 2, 11, 8, "#9ad0f0");
      return g;
    }
    if ((name === "fence_roof")) {
      g = draw_terrain("concrete");
      rect(g, 0, 3, 15, 4, "#5a9a6a");
      rect(g, 0, 11, 15, 11, "#5a9a6a");
      for (let $81 = 0, $81e = 16; $81 < $81e; $81 += 3) {
        x = $81;
        rect(g, x, 3, x, 15, "#4a8a5a");
      }
      return g;
    }
    if ((name === "stairs_up" || name === "stairs_down")) {
      g = draw_terrain("lino");
      for (let $82 = 0, $82e = 4; $82 < $82e; $82 += 1) {
        i = $82;
        c = ((name === "stairs_up") ? shade("#8a8a8a", (1 + (i * 0.12))) : shade("#8a8a8a", (1 - (i * 0.15))));
        rect(g, (1 + i), (1 + (i * 4)), (14 - i), (3 + (i * 4)), c);
      }
      return g;
    }
    if ((name === "counter")) {
      g = grid_of("#7a4a2a");
      rect(g, 0, 0, 15, 4, "#d8c0a0");
      rect(g, 0, 5, 15, 5, "#4a2a1a");
      return g;
    }
    if ((name === "table")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 12, "#8a5a3a");
      rect(g, 2, 4, 13, 11, "#a06a40");
      disc(g, 7.5, 7.5, 1.5, "#f4f4f4");
      return g;
    }
    if ((name === "chair")) {
      g = draw_terrain("boards");
      rect(g, 4, 3, 11, 5, "#6a3a1a");
      rect(g, 4, 6, 11, 11, "#8a5a2a");
      return g;
    }
    if ((name === "sofa")) {
      g = draw_terrain("carpet");
      rect(g, 1, 3, 14, 14, "#3a4a8a");
      rect(g, 3, 7, 12, 12, "#4a5aa0");
      return g;
    }
    if ((name === "bed")) {
      g = draw_terrain("boards");
      rect(g, 1, 1, 14, 14, "#f4f4f4");
      rect(g, 1, 6, 14, 14, "#4a7ac0");
      rect(g, 2, 2, 7, 4, "#ffffff");
      return g;
    }
    if ((name === "pcdesk")) {
      g = draw_terrain("boards");
      rect(g, 0, 6, 15, 12, "#6a4a2a");
      rect(g, 3, 1, 12, 7, "#2a2a32");
      rect(g, 4, 2, 11, 6, ($T(frame) ? "#5ab0f0" : "#4aa0e0"));
      for (const $83 of [[5, 3], [7, 4], [9, 3]]) {
        const $84 = $u($83);
        x = $84[0];
        y = $84[1];
        $set($get(g, y), x, "#f070c0");
      }
      return g;
    }
    if ((name === "desk")) {
      g = draw_terrain("lino");
      rect(g, 1, 2, 14, 10, "#c8a070");
      rect(g, 1, 11, 14, 11, "#8a6a4a");
      rect(g, 2, 12, 2, 15, "#6a6a72");
      rect(g, 13, 12, 13, 15, "#6a6a72");
      return g;
    }
    if ((name === "mydesk")) {
      g = draw_terrain("desk");
      rect(g, 4, 4, 9, 8, "#f4f4f4");
      rect(g, 10, 3, 12, 8, "#3a7ad8");
      {
        const $85 = "#3a3a3a";
        $set($get(g, 5), 5, $85);
        $set($get(g, 6), 7, $85);
      }
      return g;
    }
    if ((name === "blackboard")) {
      g = papered(rng, "#e0d8c4", "#d8d0bc");
      rect(g, 0, 1, 15, 11, "#2a4a3a");
      rect(g, 0, 12, 15, 12, "#8a6a4a");
      for (const $86 of [[2, 3], [3, 3], [5, 4], [8, 3], [9, 3], [10, 5], [3, 7], [4, 8], [12, 7]]) {
        const $87 = $u($86);
        x = $87[0];
        y = $87[1];
        $set($get(g, y), x, "#e8e8e0");
      }
      return g;
    }
    if ((name === "bookcase")) {
      return bookshelf(rng);
    }
    if ((name === "studytable")) {
      g = draw_terrain("lino");
      rect(g, 0, 3, 15, 12, "#a87a4a");
      rect(g, 3, 5, 7, 9, "#f0ecd8");
      rect(g, 9, 6, 12, 10, "#c04a3a");
      return g;
    }
    if ((name === "lockers")) {
      g = grid_of("#9aa0a8");
      for (let $88 = 0, $88e = 16; $88 < $88e; $88 += 4) {
        y = $88;
        for (let $89 = 0, $89e = 15; $89 < $89e; $89 += 5) {
          x = $89;
          rect(g, x, y, (x + 3), (y + 2), "#b8bec6");
          $set($get(g, (y + 1)), (x + 3), "#4a4a52");
        }
      }
      return g;
    }
    if ((name === "range")) {
      g = grid_of("#2a2a2e");
      rect(g, 1, 1, 14, 14, "#3a3a40");
      for (const $90 of [4.5, 11]) {
        cx = $90;
        disc(g, cx, 4.5, 2.5, "#1a1a1a");
        disc(g, cx, 4.5, 1, ($T(frame) ? "#3a70e0" : "#2a50c0"));
      }
      rect(g, 2, 9, 13, 13, "#5a5a60");
      return g;
    }
    if ((name === "sink")) {
      g = grid_of("#c8ccd4");
      rect(g, 2, 4, 13, 12, "#8a9aa8");
      rect(g, 7, 1, 8, 4, "#a0a4ac");
      return g;
    }
    if ((name === "fridge")) {
      g = grid_of("#e8ecf0");
      rect(g, 1, 1, 14, 14, "#2a3a4a");
      for (const $91 of [2, 6, 10]) {
        y = $91;
        for (let $92 = 2, $92e = 14; $92 < $92e; $92 += 3) {
          x = $92;
          rect(g, x, y, (x + 1), (y + 2), rng.choice(["#f04040", "#40a0f0", "#f0c030", "#60d060", "#f0f0f0"]));
        }
      }
      rect(g, 1, 0, 14, 0, ($T(frame) ? "#a0e0ff" : "#80c0f0"));
      return g;
    }
    if ((name === "shelf")) {
      g = bookshelf(rng, ["#f04a4a", "#f0c040", "#4a9af0", "#60c060", "#f4f4f4", "#f08a30"]);
      return g;
    }
    if ((name === "magazines")) {
      g = draw_terrain("tiles");
      rect(g, 1, 4, 14, 14, "#8a8a92");
      for (let $93 = 2, $93e = 14; $93 < $93e; $93 += 4) {
        x = $93;
        rect(g, x, 5, (x + 2), 9, rng.choice(["#f070a0", "#60c0f0", "#f0d040", "#f4f4f4"]));
        rect(g, x, 10, (x + 2), 13, rng.choice(["#a070e0", "#60e080", "#f08040"]));
      }
      return g;
    }
    if ((name === "tv")) {
      g = draw_terrain("tatami");
      rect(g, 1, 2, 14, 12, "#2a2a2a");
      rect(g, 3, 4, 12, 10, ($T(frame) ? "#a0c8f0" : "#80b0e0"));
      rect(g, 5, 13, 10, 14, "#3a3a3a");
      return g;
    }
    if ((name === "plant")) {
      g = draw_terrain("boards");
      rect(g, 5, 10, 10, 15, "#a0603a");
      disc(g, 7.5, 6, 4.5, "#3a8a3a");
      disc(g, 6, 5, 2, "#5aaa4a");
      return g;
    }
    if ((name === "crane")) {
      g = grid_of("#2a1838");
      rect(g, 1, 0, 14, 15, "#f060a0");
      rect(g, 2, 1, 13, 10, "#c8f0ff");
      for (const $94 of [[3, "#e8902a"], [6, "#f4f4f4"], [9, "#e8902a"], [11, "#60a0f0"]]) {
        const $95 = $u($94);
        x = $95[0];
        c = $95[1];
        disc(g, (x + 0.5), 8.5, 1.5, c);
      }
      cx = (5 + $mul(frame, 4));
      rect(g, cx, 1, cx, 4, "#5a5a62");
      rect(g, (cx - 1), 5, (cx + 1), 5, "#c0c0c8");
      rect(g, 2, 12, 13, 14, "#a03070");
      return g;
    }
    if ((name === "arcade_cab")) {
      g = grid_of("#1a1428");
      rect(g, 2, 0, 13, 15, "#3a2a7a");
      rect(g, 3, 2, 12, 8, "#102010");
      for (let $96 = 0, $96e = 5; $96 < $96e; $96 += 1) {
        _ = $96;
        { const $97 = ($T(frame) ? rng.choice(["#f0f040", "#40f0f0", "#f040a0"]) : "#60f060");
          $set($get(g, rng.randrange(3, 9)), rng.randrange(3, 13), $97);
        }
      }
      rect(g, 3, 10, 12, 12, "#2a2a3a");
      disc(g, 5, 11, 1, "#f04040");
      {
        const $98 = "#40a0f0";
        $set($get(g, 11), 9, $98);
        $set($get(g, 11), 11, $98);
      }
      return g;
    }
    if ((name === "curios")) {
      g = bookshelf(rng, ["#c09830", "#a0603a", "#6a8ac0", "#d8d0c0", "#8a3a3a", "#3a7a5a"]);
      return g;
    }
    if ((name === "glasscase")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 14, "#4a3020");
      rect(g, 2, 4, 13, 12, "#c8e0f0");
      rect(g, 4, 9, 10, 10, "#e0b840");
      rect(g, 10, 8, 12, 9, "#e0b840");
      rect(g, 5, 8, 7, 8, "#e0b840");
      return g;
    }
    if ((name === "koban_desk")) {
      g = draw_terrain("lino");
      rect(g, 0, 3, 15, 11, "#6a6a72");
      rect(g, 2, 4, 7, 8, "#f4f4f4");
      rect(g, 10, 4, 13, 6, "#2a2a2a");
      return g;
    }
    if ((name === "mapboard")) {
      g = papered(rng);
      rect(g, 1, 1, 14, 11, "#e8e0c0");
      rect(g, 2, 2, 13, 10, "#a8d0a0");
      rect(g, 2, 7, 13, 7, "#8a8a8a");
      rect(g, 8, 2, 8, 10, "#8a8a8a");
      rect(g, 2, 9, 13, 10, "#5a9ad0");
      $set($get(g, 4), 5, "#d02a2a");
      return g;
    }
    if ((name === "stockpot")) {
      g = grid_of("#3a3a40");
      disc(g, 7.5, 9, 6, "#8a8a92");
      disc(g, 7.5, 8, 4.5, "#e0c890");
      {
        const $99 = "#f4f4f4";
        $set($get(g, (2 + frame)), 6, $99);
        $set($get(g, (3 - frame)), 9, $99);
        $set($get(g, 1), (7 + frame), $99);
      }
      return g;
    }
    if ((name === "barber")) {
      g = draw_terrain("tiles");
      rect(g, 4, 2, 11, 12, "#c03040");
      rect(g, 5, 3, 10, 7, "#d84050");
      rect(g, 7, 13, 8, 15, "#8a8a92");
      return g;
    }
    if ((name === "mirror")) {
      g = papered(rng, "#f0e0ec", "#e8d4e2");
      rect(g, 2, 1, 13, 12, "#c0a040");
      rect(g, 3, 2, 12, 11, "#d8f0f8");
      for (let $100 = 0, $100e = 4; $100 < $100e; $100 += 1) {
        i = $100;
        $set($get(g, (3 + i)), (4 + i), "#ffffff");
      }
      return g;
    }
    if ((name === "clothes")) {
      g = grid_of("#f0e0ec");
      rect(g, 0, 1, 15, 1, "#8a8a92");
      { let $101n = 0; for (const $101 of $b.range(1, 15, 3)) {
        i = $101n++;
        x = $101;
        c = $get(["#e070b0", "#3a6ac8", "#f0d040", "#40a060", "#f4f4f4"], $modn(i, 5));
        rect(g, x, 2, (x + 2), 13, c);
      } }
      return g;
    }
    if ((name === "screen")) {
      g = grid_of("#1a1428");
      rect(g, 1, 2, 14, 12, "#000000");
      cols = ($T(frame) ? ["#f060c0", "#60e0f0"] : ["#60e0f0", "#f060c0"]);
      rect(g, 2, 3, 13, 11, "#2a1a5a");
      rect(g, 3, 9, 12, 9, $get(cols, 0));
      rect(g, 3, 10, 9, 10, $get(cols, 1));
      disc(g, 7.5, 5.5, 2, $get(cols, 1));
      return g;
    }
    if ((name === "mic")) {
      g = draw_terrain("carpet");
      rect(g, 7, 6, 8, 15, "#8a8a92");
      disc(g, 7.5, 4, 2.2, "#d0d0e0");
      $set($get(g, 2), 6, "#ffffff");
      return g;
    }
    if ((name === "flowerpots")) {
      g = draw_terrain("tiles");
      for (const $102 of [1, 6, 11]) {
        x = $102;
        rect(g, x, 9, (x + 3), 15, "#4a6a9a");
        c = rng.choice(["#f070a0", "#f0d040", "#f4f4f4", "#e04040", "#a070e0"]);
        for (let $103 = 3, $103e = 9; $103 < $103e; $103 += 1) {
          y = $103;
          rect(g, $add(x, $mod(y, 2)), y, ((x + 2) + $mod(y, 2)), y, "#4a9a3a");
        }
        disc(g, (x + 1.5), 3, 1.6, c);
        disc(g, (x + 2.5), 5, 1.3, c);
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add(["road", "crossing", "sidewalk", "street", "grass", "flowers", "path", "dirt", "sand", "sea", "pond", "pier", "tree", "hedge", "woods", "fence", "gatepost", "lamp", "bench", "vending", "binoculars", "wall_plaster", "wall_shop", "window_ext", "wall_konbini", "wall_neon", "wall_concrete", "roof_flat", "roof_kawara", "roof_red", "roof_green", "door", "stone", "torii", "hall", "offering", "sacred_tree", "bamboo", "lantern", "stall", "stall_open", "boards", "lino", "tiles", "tatami", "carpet", "spacefloor", "rug", "concrete", "wall", "window", "exit", "fence_roof", "stairs_up", "stairs_down", "counter", "table", "chair", "sofa", "bed", "pcdesk", "desk", "mydesk", "blackboard", "bookcase", "studytable", "lockers", "range", "sink", "fridge", "shelf", "magazines", "tv", "plant", "crane", "arcade_cab", "curios", "glasscase", "koban_desk", "mapboard", "stockpot", "barber", "mirror", "clothes", "screen", "mic", "flowerpots"], (($104) => {
    const $r = [];
    let s;
    for (const $105 of $104) {
      s = $105;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SIGNS));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["flowers", "sea", "pond", "lamp", "vending", "window_ext", "wall_neon", "lantern", "stall_open", "bamboo", "pcdesk", "range", "fridge", "tv", "crane", "arcade_cab", "stockpot", "screen", "window"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, px;
    tiles = $d([]);
    for (const $106 of TERRAIN) {
      name = $106;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $107 of PEOPLE.items()) {
      const $108 = $u($107);
      name = $108[0];
      const $109 = $u($108[1]);
      shape = $109[0];
      pal = $109[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $110 of ANIMAL_ART.items()) {
      const $111 = $u($110);
      name = $111[0];
      const $112 = $u($111[1]);
      shape = $112[0];
      pal = $112[1];
      $set(sprites, name, art_pixels(pal, $get(ANIMAL_SHAPES, shape)));
    }
    for (const $113 of ART.items()) {
      const $114 = $u($113);
      name = $114[0];
      const $115 = $u($114[1]);
      pal = $115[0];
      rows = $115[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    for (const $116 of sprites.items()) {
      const $117 = $u($116);
      name = $117[0];
      px = $117[1];
      $set(tiles, name, px);
      SPRITES.add(name);
      if (($in(name, FX) || $in(name, ITEMS_ON_MAP))) {
        continue;
      }
      $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null) {
      const self = this;
      { const $118 = kind, $119 = key, $120 = grid, $121 = name;
        self.kind = $118;
        self.key = $119;
        self.grid = $120;
        self.name = $121;
      }
      { const $122 = $b.len(grid), $123 = $b.len($get(grid, 0));
        self.h = $122;
        self.w = $123;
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
      for (const $124 of self.mobs) {
        m = $124;
        if (($eq(m.x, x) && $eq(m.y, y))) {
          return m;
        }
      }
      return null;
    },
  });
  $M.Area = Area;
  Mob = $class("Mob", null, {
    __init__: $f(function (tile, name, x, y) {
      const self = this;
      { const $125 = tile, $126 = name, $127 = x, $128 = y;
        self.tile = $125;
        self.name = $126;
        self.x = $127;
        self.y = $128;
      }
      self.kind = null;
      self.hostile = false;
      self.boss = false;
      self.title = name;
      self.role = null;
      { const $129 = $d([]), $130 = "";
        self.talk = $129;
        self.greet = $130;
      }
      self.known = false;
      self.roam = null;
      self.home = null;
      self.ally = false;
      self.night_owl = false;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  { const $131 = 56, $132 = 40;
    CITY_W = $131;
    CITY_H = $132;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  { const $133 = [15, 16], $134 = 17;
    NORTH_ROOF = $133;
    NORTH_FRONT = $134;
  }
  $M.NORTH_ROOF = NORTH_ROOF;
  $M.NORTH_FRONT = NORTH_FRONT;
  STREET = [18, 19, 20];
  $M.STREET = STREET;
  { const $135 = 21, $136 = [22, 23];
    SOUTH_FRONT = $135;
    SOUTH_ROOF = $136;
  }
  $M.SOUTH_FRONT = SOUTH_FRONT;
  $M.SOUTH_ROOF = SOUTH_ROOF;
  SITES = $d(["home", ["your house", 2, 7, "N", "wall_plaster", "roof_red", 4, false], "konbini", ["SunnyMart", 9, 14, "N", "wall_konbini", "roof_flat", 11, true], "cafe", ["Café Stella", 16, 21, "N", "wall_shop", "roof_green", 18, true], "arcade", ["Galaxy Arcade", 27, 32, "N", "wall_neon", "roof_flat", 29, true], "books", ["Hoshi Books", 34, 39, "N", "wall_shop", "roof_kawara", 36, true], "antique", ["Kuramoto Curios", 41, 46, "N", "wall_shop", "roof_kawara", 43, true], "koban", ["the koban", 48, 52, "N", "wall_concrete", "roof_flat", 50, true], "haruka", ["the Shiomis' house", 2, 7, "S", "wall_plaster", "roof_kawara", 4, false], "ramen", ["Mori Ramen", 9, 14, "S", "wall_shop", "roof_red", 11, true], "boutique", ["Snip & Style", 16, 21, "S", "wall_shop", "roof_green", 18, true], "karaoke", ["Echo Box Karaoke", 27, 32, "S", "wall_neon", "roof_flat", 29, true], "flowers", ["Hana Flowers", 34, 39, "S", "wall_shop", "roof_red", 36, true]]);
  $M.SITES = SITES;
  SCHOOL_DOOR = [12, 4];
  $M.SCHOOL_DOOR = SCHOOL_DOOR;
  TORII = [43, 9];
  $M.TORII = TORII;
  SACRED_TREE = [35, 4];
  $M.SACRED_TREE = SACRED_TREE;
  BAMBOO = [[47, 5], [48, 5]];
  $M.BAMBOO = BAMBOO;
  OFFERING = [43, 4];
  $M.OFFERING = OFFERING;
  STALLS = [[39, 6], [41, 6], [45, 6]];
  $M.STALLS = STALLS;
  POND = [18, 28];
  $M.POND = POND;
  CITY_SPOTS = $d(["sayo", [37, 6], "kuro", [34, 6], "crow", [35, 5], "daifuku", [11, 14], "mikan", [9, 27], "haruka_fest", [49, 6], "emi_fest", [47, 8], "dai_fest", [40, 7], "ryuji_fest", [48, 7], "gondo_fest", [44, 8], "gate", [12, 10], "ryuji_gate", [13, 10], "lookout", [48, 28], "beach", [20, 33], "bottle", [21, 34], "yatai_t", [39, 7], "yatai_g", [45, 7], "walk1", [31, 13], "walk2", [20, 19], "walk3", [26, 27], "torii_in", [43, 8], "pier_end", [40, 37]]);
  $M.CITY_SPOTS = CITY_SPOTS;
  DATE_SPOTS = $d(["beach", [22, 33], "lookout", [48, 28], "pier", [41, 36]]);
  $M.DATE_SPOTS = DATE_SPOTS;
  make_city = (world) => {
    let g, rng, W, x, y, area, sid, name, x0, x1, side, wall, rf, dx, sign, front, roofs, r;
    g = blank(CITY_W, CITY_H, "grass");
    rng = random.Random($get(world, "seed"));
    W = CITY_W;
    for (let $137 = 0, $137e = W; $137 < $137e; $137 += 1) {
      x = $137;
      $set($get(g, 0), x, "tree");
    }
    for (let $138 = 0, $138e = CITY_H; $138 < $138e; $138 += 1) {
      y = $138;
      {
        const $139 = ((y < 32) ? "tree" : "sea");
        $set($get(g, y), 0, $139);
        $set($get(g, y), (W - 1), $139);
      }
    }
    for (let $140 = 1, $140e = 10; $140 < $140e; $140 += 1) {
      y = $140;
      {
        const $141 = "fence";
        $set($get(g, y), 1, $141);
        $set($get(g, y), 22, $141);
      }
    }
    for (let $142 = 1, $142e = 23; $142 < $142e; $142 += 1) {
      x = $142;
      $set($get(g, 9), x, "fence");
    }
    for (let $143 = 1, $143e = 4; $143 < $143e; $143 += 1) {
      y = $143;
      for (let $144 = 2, $144e = 22; $144 < $144e; $144 += 1) {
        x = $144;
        $set($get(g, y), x, "roof_flat");
      }
    }
    for (let $145 = 2, $145e = 22; $145 < $145e; $145 += 1) {
      x = $145;
      $set($get(g, 4), x, "wall_concrete");
      for (let $146 = 5, $146e = 9; $146 < $146e; $146 += 1) {
        y = $146;
        $set($get(g, y), x, "dirt");
      }
    }
    $set($get(g, $get(SCHOOL_DOOR, 1)), $get(SCHOOL_DOOR, 0), "door");
    for (const $147 of [[3, 6], [20, 6], [3, 8], [20, 8]]) {
      const $148 = $u($147);
      x = $148[0];
      y = $148[1];
      $set($get(g, y), x, "tree");
    }
    {
      const $149 = "gatepost";
      $set($get(g, 9), 10, $149);
      $set($get(g, 9), 13, $149);
    }
    {
      const $150 = "path";
      $set($get(g, 9), 11, $150);
      $set($get(g, 9), 12, $150);
    }
    for (let $151 = 1, $151e = 9; $151 < $151e; $151 += 1) {
      y = $151;
      for (let $152 = 23, $152e = 32; $152 < $152e; $152 += 1) {
        x = $152;
        $set($get(g, y), x, (($mod($add($mul(x, 3), $mul(y, 5)), 4) === 0) ? "tree" : "grass"));
      }
    }
    for (let $153 = 23, $153e = (W - 1); $153 < $153e; $153 += 1) {
      x = $153;
      $set($get(g, 9), x, "hedge");
    }
    for (let $154 = 1, $154e = 9; $154 < $154e; $154 += 1) {
      y = $154;
      for (let $155 = 32, $155e = (W - 1); $155 < $155e; $155 += 1) {
        x = $155;
        $set($get(g, y), x, "grass");
      }
    }
    for (let $156 = 32, $156e = (W - 1); $156 < $156e; $156 += 1) {
      x = $156;
      $set($get(g, 1), x, "woods");
    }
    for (let $157 = 1, $157e = 9; $157 < $157e; $157 += 1) {
      y = $157;
      $set($get(g, y), 32, "woods");
      for (let $158 = 50, $158e = (W - 1); $158 < $158e; $158 += 1) {
        x = $158;
        $set($get(g, y), x, "woods");
      }
    }
    for (let $159 = 32, $159e = 39; $159 < $159e; $159 += 1) {
      x = $159;
      $set($get(g, 2), x, "woods");
    }
    for (let $160 = 48, $160e = (W - 1); $160 < $160e; $160 += 1) {
      x = $160;
      $set($get(g, 2), x, "woods");
    }
    {
      const $161 = "woods";
      $set($get(g, 3), 33, $161);
      $set($get(g, 4), 33, $161);
    }
    for (let $162 = 39, $162e = 48; $162 < $162e; $162 += 1) {
      x = $162;
      {
        const $163 = "hall";
        $set($get(g, 2), x, $163);
        $set($get(g, 3), x, $163);
      }
      $set($get(g, 4), x, "stone");
    }
    for (let $164 = 4, $164e = 9; $164 < $164e; $164 += 1) {
      y = $164;
      $set($get(g, y), 43, "stone");
    }
    $set($get(g, $get(OFFERING, 1)), $get(OFFERING, 0), "offering");
    $set($get(g, $get(SACRED_TREE, 1)), $get(SACRED_TREE, 0), "sacred_tree");
    for (const $165 of BAMBOO) {
      const $166 = $u($165);
      x = $166[0];
      y = $166[1];
      $set($get(g, y), x, "bamboo");
    }
    for (const $167 of [[38, 4], [48, 4], [35, 8], [49, 8]]) {
      const $168 = $u($167);
      x = $168[0];
      y = $168[1];
      $set($get(g, y), x, "lantern");
    }
    for (const $169 of STALLS) {
      const $170 = $u($169);
      x = $170[0];
      y = $170[1];
      $set($get(g, y), x, "stall");
    }
    for (let $171 = 39, $171e = 48; $171 < $171e; $171 += 1) {
      x = $171;
      $set($get(g, 7), x, "stone");
    }
    $set($get(g, $get(TORII, 1)), $get(TORII, 0), "torii");
    for (let $172 = 1, $172e = (W - 1); $172 < $172e; $172 += 1) {
      x = $172;
      {
        const $173 = "sidewalk";
        $set($get(g, 10), x, $173);
        $set($get(g, 13), x, $173);
      }
      {
        const $174 = "road";
        $set($get(g, 11), x, $174);
        $set($get(g, 12), x, $174);
      }
      $set($get(g, 14), x, "path");
    }
    for (const $175 of [11, 12, 43]) {
      x = $175;
      {
        const $176 = "crossing";
        $set($get(g, 11), x, $176);
        $set($get(g, 12), x, $176);
      }
    }
    for (const $177 of [6, 20, 34, 52]) {
      x = $177;
      $set($get(g, 10), x, "lamp");
    }
    for (const $178 of [16, 30, 46]) {
      x = $178;
      $set($get(g, 13), x, "lamp");
    }
    for (const $179 of STREET) {
      y = $179;
      for (let $180 = 1, $180e = (W - 1); $180 < $180e; $180 += 1) {
        x = $180;
        $set($get(g, y), x, "street");
      }
    }
    for (const $181 of $add($add($b.list(NORTH_ROOF), [NORTH_FRONT, SOUTH_FRONT]), $b.list(SOUTH_ROOF))) {
      y = $181;
      for (let $182 = 1, $182e = (W - 1); $182 < $182e; $182 += 1) {
        x = $182;
        $set($get(g, y), x, ((y < 18) ? "path" : "path"));
      }
    }
    for (let $183 = 13, $183e = 25; $183 < $183e; $183 += 1) {
      y = $183;
      {
        const $184 = "road";
        $set($get(g, y), 24, $184);
        $set($get(g, y), 25, $184);
      }
    }
    for (const $185 of STREET) {
      y = $185;
      {
        const $186 = "crossing";
        $set($get(g, y), 24, $186);
        $set($get(g, y), 25, $186);
      }
    }
    area = $K(Area, null, ["city", ["city"], g, "Hoshimizu"], {edge: "tree"});
    for (const $187 of SITES.items()) {
      const $188 = $u($187);
      sid = $188[0];
      const $189 = $u($188[1]);
      name = $189[0];
      x0 = $189[1];
      x1 = $189[2];
      side = $189[3];
      wall = $189[4];
      rf = $189[5];
      dx = $189[6];
      sign = $189[7];
      front = ((side === "N") ? NORTH_FRONT : SOUTH_FRONT);
      roofs = ((side === "N") ? NORTH_ROOF : SOUTH_ROOF);
      for (const $190 of roofs) {
        y = $190;
        for (let $191 = x0, $191e = (x1 + 1); $191 < $191e; $191 += 1) {
          x = $191;
          $set($get(g, y), x, rf);
        }
      }
      for (let $192 = x0, $192e = (x1 + 1); $192 < $192e; $192 += 1) {
        x = $192;
        $set($get(g, front), x, (((wall === "wall_shop") && ($mod($sub(x, x0), 2) === 0)) ? "window_ext" : wall));
      }
      $set($get(g, front), dx, "door");
      if ($T(sign)) {
        $set($get(g, front), (dx + 1), ("sign_" + sid));
      }
      $set(area.links, [dx, front], ["bld", sid]);
      $set(area.labels, [dx, front], name);
    }
    $set(area.links, SCHOOL_DOOR, ["bld", "school"]);
    $set(area.labels, SCHOOL_DOOR, "Hoshimizu High");
    for (const $193 of $add([SOUTH_FRONT], SOUTH_ROOF)) {
      y = $193;
      for (let $194 = 41, $194e = (W - 1); $194 < $194e; $194 += 1) {
        x = $194;
        $set($get(g, y), x, "grass");
      }
    }
    {
      const $195 = "vending";
      $set($get(g, 21), 42, $195);
      $set($get(g, 21), 43, $195);
    }
    $set($get(g, 22), 47, "bench");
    {
      const $196 = "tree";
      $set($get(g, 22), 52, $196);
      $set($get(g, 23), 53, $196);
    }
    for (let $197 = 25, $197e = 32; $197 < $197e; $197 += 1) {
      y = $197;
      for (let $198 = 1, $198e = (W - 1); $198 < $198e; $198 += 1) {
        x = $198;
        r = rng.random();
        $set($get(g, y), x, (((r < 0.06) && (y === 25 || y === 31)) ? "tree" : ((r < 0.18) ? "flowers" : "grass")));
      }
    }
    for (let $199 = 25, $199e = 32; $199 < $199e; $199 += 1) {
      y = $199;
      for (let $200 = 1, $200e = 39; $200 < $200e; $200 += 1) {
        x = $200;
        if (((Math.pow(($sub(x, $get(POND, 0)) / 6.2), 2) + Math.pow(($sub(y, $get(POND, 1)) / 2.3), 2)) <= 1)) {
          $set($get(g, y), x, "pond");
        }
      }
    }
    for (let $201 = 25, $201e = 32; $201 < $201e; $201 += 1) {
      y = $201;
      $set($get(g, y), 39, ($T($mod(y, 2)) ? "tree" : "hedge"));
    }
    {
      const $202 = "path";
      $set($get(g, 29), 39, $202);
      $set($get(g, 28), 39, $202);
    }
    for (let $203 = 1, $203e = 39; $203 < $203e; $203 += 1) {
      x = $203;
      if (!$in($get($get(g, 31), x), ["pond"])) {
        $set($get(g, 31), x, "path");
      }
    }
    {
      const $204 = "bench";
      $set($get(g, 26), 10, $204);
      $set($get(g, 26), 27, $204);
    }
    $set($get(g, 27), 48, "bench");
    $set($get(g, 26), 50, "binoculars");
    for (let $205 = 25, $205e = 32; $205 < $205e; $205 += 1) {
      y = $205;
      {
        const $206 = "path";
        $set($get(g, y), 24, $206);
        $set($get(g, y), 25, $206);
      }
    }
    for (let $207 = 32, $207e = 36; $207 < $207e; $207 += 1) {
      y = $207;
      for (let $208 = 1, $208e = (W - 1); $208 < $208e; $208 += 1) {
        x = $208;
        $set($get(g, y), x, "sand");
      }
    }
    for (let $209 = 36, $209e = CITY_H; $209 < $209e; $209 += 1) {
      y = $209;
      for (let $210 = 0, $210e = W; $210 < $210e; $210 += 1) {
        x = $210;
        $set($get(g, y), x, "sea");
      }
    }
    for (let $211 = 32, $211e = 38; $211 < $211e; $211 += 1) {
      y = $211;
      {
        const $212 = "pier";
        $set($get(g, y), 40, $212);
        $set($get(g, y), 41, $212);
      }
    }
    area.labels.update($d([[43, 4], "the shrine", [35, 3], "the sacred tree", [47, 5], "the wishing bamboo", [18, 26], "the pond", [48, 26], "the lookout", [40, 32], "the pier", [20, 32], "the beach", [51, 2], "the woods", [42, 21], "vending machines"]));
    area.start = $get(CITY_SPOTS, "beach");
    area.lit = (() => {
      const $r = new $S();
      let y, x, dx, dy;
      for (let $214 = 0, $214e = area.h; $214 < $214e; $214 += 1) {
        y = $214;
        for (let $215 = 0, $215e = area.w; $215 < $215e; $215 += 1) {
          x = $215;
          if (!($in($get($get(g, y), x), ["lamp", "lantern", "vending"]))) continue;
          for (let $216 = -3, $216e = 4; $216 < $216e; $216 += 1) {
            dx = $216;
            for (let $217 = -3, $217e = 4; $217 < $217e; $217 += 1) {
              dy = $217;
              if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
              $r.add([(x + dx), (y + dy)]);
            }
          }
        }
      }
      return $r;
    })();
    area.woods = (() => {
      const $r = [];
      let y, x;
      for (let $219 = 0, $219e = area.h; $219 < $219e; $219 += 1) {
        y = $219;
        for (let $220 = 0, $220e = area.w; $220 < $220e; $220 += 1) {
          x = $220;
          if (!((($get($get(g, y), x) === "woods") && (y >= 1)))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    return area;
  };
  $M.make_city = make_city;
  ROOM_TILES = $d(["W", "wall", "w", "window", "E", "exit", "_", "tatami", ":", "tiles", "#", "concrete", "r", "rug", "B", "bed", "D", "pcdesk", "b", "bookcase", "T", "table", "h", "chair", "k", "range", "S", "sink", "R", "fridge", "v", "tv", "a", "sofa", "p", "plant", "=", "counter", "s", "shelf", "M", "magazines", "K", "blackboard", "x", "desk", "m", "mydesk", "L", "lockers", "t", "studytable", "C", "crane", "A", "arcade_cab", "c", "curios", "G", "glasscase", "d", "koban_desk", "Q", "mapboard", "O", "stockpot", "Z", "barber", "I", "mirror", "H", "clothes", "V", "screen", "J", "mic", "f", "flowerpots", "F", "fence_roof", "U", "stairs_up", "u", "stairs_down"]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["school", ["WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW", "Wbbbbbbbbbb,WKKKKKKKKKKKKKWd,,UW", "W,,,,,@,,,,,W,,,,,,1,,,,,,W,2,,W", "W,tt,,,,,tt,W,x,x,x,x,x,x,W,,,,W", "W,h6,,,,,hh,W,h,h,h,h,h,h,W,,,,W", "W,tt,,,,,tt,W,x,x,m,x,x,x,W,,,,W", "W,hh,,,,,hh,W,3,h,h,h,4,5,W,,,,W", "WWWWW,WWWWWWWWWWWW,WWWWWWWWW,WWW", "W,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,W", "W,LLLL,LLLL,,,,,,,,,,,,,LLLL,LLW", "WWWWWWWWWWWWWWWEWWWWWWWWWWWWWWWW"], "roof", ["FFFFFFFFFFFFFFFF", "F##############F", "F##p######1#2##F", "F##############F", "F###########3#uF", "FFFFFFFFFFFFFFFF"], "home", ["WWWWWWWWWWWWWW", "WB,,DbWk,S,R,W", "W,,,,,W,,1,,,W", "W,,,,,,,,T,,,W", "Wp,,,,W__a_v_W", "WWWWEWWWWWWWWW"], "haruka", ["WWWWWWWWWWWW", "W__a___b,,kW", "W___1__,,2,W", "Wv__T__,,S,W", "Wp_____,3,,W", "WWWWWEWWWWWW"], "konbini", ["WWWWWWWWWWWW", "WRRRR::::=@W", "W::::::::=,W", "Wss:ss:ss=,W", "WM:::::::::W", "WWWWWEWWWWWW"], "cafe", ["WWWWWWWWWWWW", "W,,,,,,,,=@W", "WhTh,hTh,=,W", "W,,,,,,,,=,W", "W2Th,hT1,,pW", "WWWWWEWWWWWW"], "arcade", ["WWWWWWWWWWWWWW", "WAAAA,,CC,,CCW", "W,,,,,,,,,2,,W", "WAA,,,1,,,,,,W", "WAA,,,,,,,,,pW", "WWWWWWEWWWWWWW"], "books", ["WWWWWWWWWWWW", "Wbbbb,bbbbbW", "W,,,1,,,,,,W", "Wbb,bb,,=@,W", "W,,,,,,,,,pW", "WWWWWEWWWWWW"], "antique", ["WWWWWWWWWWWW", "Wcccc,Gccc,W", "W,,,,,,,,,,W", "Wcc,G,,,=@,W", "Wr,,,,,,,,pW", "WWWWWEWWWWWW"], "koban", ["WWWWWWWWWW", "WQ,,d@,,,W", "W,,,,,,,,W", "Wh,,,,,,pW", "WWWWEWWWWW"], "ramen", ["WWWWWWWWWWWW", "WOOkS,@,,,RW", "W=========,W", "Wh,h,h,h,h,W", "W,,,,1,,,,pW", "WWWWWEWWWWWW"], "boutique", ["WWWWWWWWWWWW", "WIIZ,,HHHH,W", "W,,,,1,,,,,W", "WHH,,,,=@,,W", "W,,,,,,,,,pW", "WWWWWEWWWWWW"], "karaoke", ["WWWWWWWWWWWW", "WVVJ,W,,,=@W", "Waaa,W,,,=,W", "W,,,,,,,,,,W", "W,,,,W,,,,pW", "WWWWWWWEWWWW"], "flowers", ["WWWWWWWWWWWW", "Wffff,ffff,W", "W,,,,,,,,,,W", "Wff,,1,,=@,W", "Wp,,,,,,,,fW", "WWWWWEWWWWWW"]]);
  $M.ROOMS = ROOMS;
  ROOM_NAMES = $d(["school", "Hoshimizu High", "roof", "the school roof"]);
  $M.ROOM_NAMES = ROOM_NAMES;
  FLOOR_OF = $d(["school", "lino", "roof", "concrete", "home", "boards", "haruka", "boards", "konbini", "tiles", "cafe", "boards", "arcade", "spacefloor", "books", "boards", "antique", "boards", "koban", "lino", "ramen", "boards", "boutique", "tiles", "karaoke", "carpet", "flowers", "tiles"]);
  $M.FLOOR_OF = FLOOR_OF;
  KEEPER = $d(["home", null, "haruka", null, "konbini", "clerk", "cafe", "master", "arcade", null, "books", "fumi", "antique", "kuramoto", "koban", "hayashi", "ramen", "mori", "boutique", "rio", "karaoke", "kclerk", "flowers", "kaoru", "school", "hanazawa", "roof", null]);
  $M.KEEPER = KEEPER;
  STAIRS = $d([["school", [30, 1]], ["roof", [13, 4]], ["roof", [14, 4]], ["school", [29, 1]]]);
  $M.STAIRS = STAIRS;
  SCHOOL_PARTS = $d(["library", [1, 11], "classroom", [13, 25], "teachers' room", [27, 30]]);
  $M.SCHOOL_PARTS = SCHOOL_PARTS;
  make_interior = (world, sid) => {
    let rows, w, h, floor, g, name, area, y, row, x, ch, t;
    rows = $get(ROOMS, sid);
    { const $221 = $b.len($get(rows, 0)), $222 = $b.len(rows);
      w = $221;
      h = $222;
    }
    floor = $get(FLOOR_OF, sid);
    g = blank(w, h, floor);
    name = $or(ROOM_NAMES.get(sid), () => $get($get(SITES, sid), 0));
    area = Area("inside", ["bld", sid], g, name);
    area.site = sid;
    { let $223n = 0; for (const $223 of rows) {
      y = $223n++;
      row = $223;
      if (($b.len(row) !== w)) {
        throw $err("ValueError", $fmt("%s row %d", [sid, y]));
      }
      { let $224n = 0; for (const $224 of row) {
        x = $224n++;
        ch = $224;
        if (((ch === ",") || (ch === "@") || $n.isdigit(ch))) {
          t = floor;
          if ((ch !== ",")) {
            $set(area.spots, ch, [x, y]);
          }
        } else {
          t = $get(ROOM_TILES, ch);
        }
        $set($get(g, y), x, t);
        if ((ch === "E")) {
          area.start = [x, (y - 1)];
        }
      } }
    } }
    if ((sid === "roof")) {
      area.start = [13, 4];
    }
    return area;
  };
  $M.make_interior = make_interior;
  room_part = (area, x) => {
    let name, x0, x1;
    for (const $225 of SCHOOL_PARTS.items()) {
      const $226 = $u($225);
      name = $226[0];
      const $227 = $u($226[1]);
      x0 = $227[0];
      x1 = $227[1];
      if (($le(x0, x) && $le(x, x1))) {
        return name;
      }
    }
    return "corridor";
  };
  $M.room_part = room_part;
  WEEK = "0123456";
  $M.WEEK = WEEK;
  SCHEDULE = $d(["haruka", [["01234", 0, 465, "haruka:2"], ["01234", 465, 750, "school:4"], ["01234", 750, 800, "roof:1"], ["01234", 800, 930, "school:4"], ["3", 930, 945, "city:gate"], ["02", 935, 1050, "school:6"], ["14", 960, 1080, "flowers:1"], ["3", 950, 1050, "cafe:1"], ["0124", 1080, 1440, "haruka:2"], ["3", 1050, 1440, "haruka:2"], ["5", 0, 465, "haruka:2"], ["5", 465, 720, "school:4"], ["5", 780, 840, "books:1"], ["5", 840, 990, "cafe:1"], ["5", 990, 1440, "haruka:2"], ["6", 0, 1080, "haruka:2"], ["6", 1080, 1320, "city:haruka_fest"], ["6", 1320, 1440, "haruka:2"]], "emi", [["01234", 465, 750, "school:5"], ["01234", 750, 800, "roof:2"], ["01234", 800, 930, "school:5"], ["023", 950, 1080, "cafe:2"], ["5", 465, 720, "school:5"], ["5", 840, 990, "cafe:2"], ["6", 1080, 1320, "city:emi_fest"]], "dai", [["01234", 465, 930, "school:3"], ["5", 465, 720, "school:3"], ["01234", 940, 1140, "arcade:1"], ["5", 760, 1140, "arcade:1"], ["6", 600, 1050, "arcade:1"], ["012345", 1140, 1290, "ramen:1"], ["6", 1080, 1320, "city:dai_fest"]], "ryuji", [["01234", 750, 800, "roof:3"], ["3", 925, 945, "city:ryuji_gate"], ["024", 950, 1080, "boutique:1"], ["5", 780, 960, "arcade:2"], ["6", 1080, 1320, "city:ryuji_fest"]], "gondo", [["01234", 465, 750, "school:1"], ["01234", 750, 800, "school:2"], ["01234", 800, 930, "school:1"], ["01234", 930, 1080, "school:2"], ["5", 465, 720, "school:1"], ["5", 720, 900, "school:2"], ["6", 1140, 1320, "city:gondo_fest"]], "hanazawa", [["012345", 480, 1050, "school:@"]], "mom", [[WEEK, 0, 1440, "home:1"]], "hmom", [[WEEK, 420, 1320, "haruka:1"]], "hdad", [["01234", 1110, 1380, "haruka:3"], ["56", 480, 1380, "haruka:3"]], "clerk", [[WEEK, 0, 1440, "konbini:@"]], "master", [[WEEK, 600, 1260, "cafe:@"]], "fumi", [[WEEK, 600, 1200, "books:@"]], "kuramoto", [[WEEK, 600, 1080, "antique:@"]], "hayashi", [[WEEK, 0, 1440, "koban:@"]], "mori", [[WEEK, 660, 1320, "ramen:@"]], "rio", [[WEEK, 600, 1200, "boutique:@"]], "kclerk", [[WEEK, 720, 1440, "karaoke:@"]], "kaoru", [[WEEK, 540, 1080, "flowers:@"]], "sayo", [["012345", 540, 1080, "city:sayo"], ["6", 540, 1380, "city:sayo"]], "daifuku", [[WEEK, 0, 1440, "city:daifuku"]], "mikan", [[WEEK, 360, 1200, "city:mikan"]], "kuro", [[WEEK, 0, 1440, "city:kuro"]], "crow", [[WEEK, 300, 1200, "city:crow"]], "salaryman", [["01234", 420, 540, "city:walk1"], ["01234", 1080, 1260, "city:walk1"]], "granny", [[WEEK, 540, 1020, "city:walk2"]], "kid", [["012345", 930, 1080, "city:walk3"], ["6", 600, 1080, "city:walk3"]], "yatai_t", [["6", 1020, 1380, "city:yatai_t"]], "yatai_g", [["6", 1020, 1380, "city:yatai_g"]]]);
  $M.SCHEDULE = SCHEDULE;
  ROLES = $d(["pari", ["pari", "Pari, a genie", "F"], "haruka", ["haruka", "Haruka Shiomi, who sits by the window", "F"], "emi", ["emi", "Emi Tanaka, Haruka's best friend", "F"], "dai", ["dai", "Dai Mori, your best friend", "M"], "ryuji", ["ryuji", "Ryuji Kurosawa, a third-year, and a model", "M"], "gondo", ["gondo", "Mr. Gondo, your homeroom teacher", "M"], "hanazawa", ["hanazawa", "Ms. Hanazawa, the librarian", "F"], "mom", ["mom", "your mum", "F"], "hmom", ["hmom", "Mrs. Shiomi, Haruka's mother", "F"], "hdad", ["hdad", "Mr. Shiomi, Haruka's father", "M"], "clerk", ["clerk", "the night-and-day clerk at SunnyMart", "M"], "master", ["master", "the Master of Café Stella", "M"], "fumi", ["fumi", "Mrs. Fumi of Hoshi Books", "F"], "kuramoto", ["kuramoto", "old Mr. Kuramoto, of Kuramoto Curios", "M"], "hayashi", ["hayashi", "Officer Hayashi, at the koban", "M"], "mori", ["mori", "Mr. Mori, Dai's dad, of Mori Ramen", "M"], "rio", ["rio", "Rio, the stylist at Snip & Style", "F"], "kclerk", ["kclerk", "the clerk at Echo Box Karaoke", "M"], "kaoru", ["kaoru", "Ms. Kaoru, of Hana Flowers, Haruka's aunt", "F"], "sayo", ["sayo", "Sayo, the shrine maiden", "F"], "daifuku", ["daifuku", "a very fat white cat", "F"], "mikan", ["mikan", "an orange cat", "F"], "kuro", ["kuro", "a black cat", "F"], "crow", ["crow", "a crow", "M"], "salaryman", ["salaryman", "a salaryman, late for something", "M"], "granny", ["granny", "an old lady with a shopping cart", "F"], "kid", ["kid", "a small boy with a bug net", "M"], "yatai_t", ["yatai", "the takoyaki man", "M"], "yatai_g", ["yatai", "the goldfish man", "M"]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["pari", "Pari", "haruka", "Haruka", "emi", "Emi", "dai", "Dai", "ryuji", "Ryuji", "gondo", "Mr. Gondo", "hanazawa", "Ms. Hanazawa", "mom", "Mum", "hmom", "Mrs. Shiomi", "hdad", "Mr. Shiomi", "clerk", "the clerk", "master", "the Master", "fumi", "Mrs. Fumi", "kuramoto", "Mr. Kuramoto", "hayashi", "Officer Hayashi", "mori", "Mr. Mori", "rio", "Rio", "kclerk", "the karaoke clerk", "kaoru", "Ms. Kaoru", "sayo", "Sayo", "daifuku", "Daifuku", "mikan", "Mikan", "kuro", "Kuro", "crow", "the crow", "salaryman", "the salaryman", "granny", "the old lady", "kid", "the boy", "yatai_t", "the takoyaki man", "yatai_g", "the goldfish man"]);
  $M.FIXED_NAMES = FIXED_NAMES;
  CATS = new $S(["daifuku", "mikan", "kuro"]);
  $M.CATS = CATS;
  ANIMALS = $bits("|", CATS, new $S(["crow"]));
  $M.ANIMALS = ANIMALS;
  ROAMERS = $d(["salaryman", new $S(["sidewalk", "street", "crossing"]), "granny", new $S(["street", "sidewalk"]), "kid", new $S(["grass", "flowers", "path"])]);
  $M.ROAMERS = ROAMERS;
  SHOP = $d(["clerk", [["melon bread", 150], ["ramune", 120], ["tuna onigiri", 130]], "fumi", [["star chart", 1500], ["manga", 600]], "kaoru", [["sunflower", 400]], "yatai_t", [["takoyaki", 500], ["ramune", 150]], "master", [["parfait", 800]]]);
  $M.SHOP = SHOP;
  ITEM_TEXT = $d(["melon bread", "a melon bread, still warm", "ramune", "a bottle of ramune, with the marble in the neck", "tuna onigiri", "a tuna-mayo onigiri", "star chart", "a star chart of the summer sky, with the Summer Triangle in silver", "manga", "the new volume of 'Magical Girl Ultra-Delta'", "sunflower", "a sunflower, as tall as your arm", "cat plush", "a plush cat from the crane game, enormously fat", "takoyaki", "a boat of takoyaki, too hot to eat", "parfait", "a strawberry parfait (you'll have to eat it here)", "dinars", "a sack of gold dinars of the Caliph, very heavy", "hairpin", "Haruka's hairpin: a little silver star", "dates", "a box of the finest dates from the oases of Arabia", "goldfish", "a goldfish in a plastic bag, looking at you"]);
  $M.ITEM_TEXT = ITEM_TEXT;
  GIFT_LIKES = $d(["haruka", $d(["melon bread", 4, "ramune", 1, "star chart", 8, "manga", -2, "sunflower", 3, "cat plush", 7, "takoyaki", 2, "goldfish", 4, "tuna onigiri", 0, "dates", 1]), "pari", $d(["melon bread", 2, "ramune", 6, "star chart", 2, "manga", 4, "sunflower", 4, "cat plush", 6, "takoyaki", 4, "goldfish", 3, "tuna onigiri", 1, "dates", 5])]);
  $M.GIFT_LIKES = GIFT_LIKES;
  generate_world = (seed) => {
    let rng, people, role, tile, job, sex, name;
    rng = random.Random(seed);
    people = $d([]);
    for (const $228 of ROLES.items()) {
      const $229 = $u($228);
      role = $229[0];
      const $230 = $u($229[1]);
      tile = $230[0];
      job = $230[1];
      sex = $230[2];
      name = $get(FIXED_NAMES, role);
      $set(people, role, $d(["name", name, "job", job]));
    }
    return $d(["seed", seed, "people", people, "pin", rng.choice(["nest", "pond", "alley"]), "crane", rng.randrange(3), "dnames", $d([])]);
  };
  $M.generate_world = generate_world;
  fill = (text, world, extra = null) => {
    let names, role, p;
    names = $dict(world.get("dnames", $d([])));
    for (const $231 of $get(world, "people").items()) {
      const $232 = $u($231);
      role = $232[0];
      p = $232[1];
      names.setdefault(role, $get(p, "name"));
    }
    if ($T(extra)) {
      names.update(extra);
    }
    return re.sub("\\{(\\w+)\\}", ((m) => $b.str(names.get(m.group(1), m.group(0)))), text);
  };
  $M.fill = fill;
  make_person = (world, role, x, y) => {
    let tile, job, sex, p, m, greet, talk;
    {
      const $233 = $get(ROLES, role);
      const $234 = $u($233);
      tile = $234[0];
      job = $234[1];
      sex = $234[2];
    }
    p = $get($get(world, "people"), role);
    m = Mob(tile, $get(p, "name"), x, y);
    m.role = role;
    m.title = job;
    m.known = (role === "dai" || role === "mom" || role === "haruka" || role === "emi" || role === "gondo" || role === "pari");
    {
      const $235 = ROLE_TALK.get(role, ["Hello.", $d([])]);
      const $236 = $u($235);
      greet = $236[0];
      talk = $236[1];
    }
    { const $237 = greet, $238 = $dict(talk);
      m.greet = $237;
      m.talk = $238;
    }
    m.home = [x, y];
    m.roam = ROAMERS.get(role);
    return m;
  };
  $M.make_person = make_person;
  BYES = ["See you.", "Bye-bye.", "Take care.", "Mind how you go."];
  $M.BYES = BYES;
  HEALTH = ["Hot, isn't it?", "Can't complain.", "It's the rainy season. It just forgot to rain.", "Better for seeing you."];
  $M.HEALTH = HEALTH;
  TOPICS = $d(["tana", "TANABATA, the Star Festival, is on Sunday. Wishes on paper strips, on the bamboo at the shrine, and FIREWORKS at nine.", "fest", "The Star FESTIVAL's on Sunday evening, up at the shrine. Everyone goes.", "fire", "The fireworks go up at nine on Sunday, over the bay. Best seen from the shrine.", "shri", "The shrine's up the hill, past the torii, across the road from the shopping street.", "haru", "Shiomi-san? Class representative. Very serious. Very pretty. Very out of your league, no offence.", "test", "There's a maths test on Thursday at Hoshimizu High. Poor things.", "geni", "A genie? Like in the cartoons? Ha!", "bott", "Bottles wash up on the beach all the time. Mostly ramune.", "ryuj", "Ryuji Kurosawa? The surf model? He's on the posters at the station."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["haruka", ["Oh. Um. {me}-kun, right?", $d(["name", "Haruka Shiomi. We've been in the same class for a year and a half, {me}-kun.", "job", "I'm class representative. Which mostly means I collect homework and worry about people who skip CLASS.", "news", ["There's a maths TEST on Thursday. And the Star FESTIVAL on Sunday!", "I'm all right. I just... I lost something.", "The TEST is tomorrow. I've been studying in the LIBRARY every day after school.", "Kurosawa-senpai has been looking at me in the corridor. It's... strange.", "They've put the bamboo up at the shrine. You write your WISH on a paper strip and tie it on.", "Tomorrow's the FESTIVAL. Mum's lending me her old YUKATA.", "The fireworks start at nine. From the shrine you can see them over the whole bay."], "star", "Stars? I love stars. Vega and Altair: the Weaver and the Cowherd, on either side of the Milky Way. They're only allowed to meet one night a year, on TANABATA. Isn't that the saddest, most beautiful thing?", "astr", "Astronomy? My grandmother had a telescope. I used to sit on her roof with her and name STARS until I fell asleep.", "cat", "Cats are perfect. They don't care what anyone thinks of them. I want one so much, but Dad's allergic.", "melo", "Melon bread is the best food in the world. The SunnyMart kind, warm. Please don't tell anyone I said that.", "tana", "On Tanabata I've written the same WISH every year since I was seven.", "test", "Thursday. Maths. If you want to study, I'm in the LIBRARY after school on Monday and Wednesday.", "libr", "The library's quiet. I study there on Mondays and Wednesdays.", "clas", "You should come to class, {me}-kun. It's not the same when... when people skip.", "flow", "My aunt Kaoru has the flower shop on the shopping street. I help out on Tuesdays and Fridays.", "emi", "Emi's been my best friend since kindergarten. She talks a lot. Mostly about me. Don't believe anything she says.", "yuka", "Mum's lending me her old yukata. Navy blue, with white morning glories. I hope it fits.", "dai", "Mori-kun? He's funny. He told me you're the smartest person he knows. Is that true?", "gond", "Mr. Gondo cries at every sunset. Did you know? Emi saw him at the beach."])], "emi", ["Oh-ho? {me}-kun. Looking for HARUKA, are we?", $d(["name", "Emi Tanaka. Haruka's best friend, bodyguard and press officer.", "job", "Knowing everything. I'm extremely good at it.", "news", ["Kurosawa-senpai, RYUJI, the third-year who models, asked about Haruka. Twice. I'm watching him.", "Haruka lost her grandmother's HAIRPIN yesterday after school. She's heartbroken. Don't make it weird.", "Ryuji's going to ask Haruka to the FESTIVAL. Tomorrow, after school, at the gate. I heard him practising in the toilets.", "Today's the day Ryuji asks her. Three-thirty. At the gate.", "Did you know Haruka's aunt has the flower shop? She works there Fridays. Just saying.", "Tomorrow, everyone goes to the festival with someone. Or they go with me. Choose wisely.", "The fireworks are at nine. If someone were going to tell someone something, that would be the time."], "haru", "Haruka? She LIKES stars, cats and melon bread. She hates people who skip class and people who show off. Write that down.", "like", "Stars, cats, melon bread. In that order. I've known her since we were four.", "ryuj", "Ryuji Kurosawa. Third-year. Models for a surf catalogue. Rich, tall, polite, and he's going to ask her to the FESTIVAL on Thursday, after school, at the gate.", "hair", "Her grandmother's hairpin, a little silver star. On Monday after school she went up to the shrine, then sat by the POND in the park, then got melon bread at SunnyMart. It's somewhere on that walk.", "pond", "She feeds the ducks at the pond. She names them. After stars, obviously.", "fest", "Everyone goes to the festival. If you want to go WITH someone, you have to ask them. Hint, hint, hint.", "test", "I'm going to fail. I've accepted it. I'm at peace."])], "dai", ["Yo, {me}! Did you see the new episode?", $d(["name", "Dai Mori. Your sworn brother. Since nursery. Don't you remember the blood oath? With the ketchup?", "job", "School, the arcade, and washing dishes at Dad's ramen shop. Ask him for WORK if you're broke.", "news", ["There's a maths TEST on Thursday. I'm going to need a miracle.", "Did you hear Shiomi lost her hairpin? Everyone's looking. Nobody's finding.", "Test tomorrow. I've decided to rely on instinct.", "Kurosawa-senpai's asking Shiomi to the FESTIVAL after school. It's like watching a tsunami come in.", "The crane game's got a new fat cat in it. A big one. Shiomi loves cats, you know. Just saying. Just saying.", "Festival tomorrow! Takoyaki! Goldfish! Loneliness!", "Tonight's the night, bro. Fireworks at nine. In every anime ever, that's when it happens."], "geni", "A GENIE? In a BOTTLE? Bro. BRO. That's the first episode of every romantic comedy ever made. Rule one: she misunderstands everything. Rule two: you end up with somebody. Depends on the ROUTE.", "pari", "Your genie? She's cute, bro. Too cute. Dangerously cute. That's a main-heroine level of cute. Think about the ROUTE.", "rout", "Every harem anime's got two routes: the girl you liked from the start, or the magical girl who fell out of the sky. Nobody ever asks the magical girl what SHE wants. That's the secret. Ask her what she wishes for.", "haru", "Shiomi? Out of your league, bro. Out of everyone's league. Unless you have a genie. Wait.", "anim", "Ask me about TROPES. I know them all.", "trop", "", "cran", "The crane game at Galaxy Arcade? Grab low, and hold the button half a beat longer than feels right. Or be in the Retro Games Club, like a sensible person.", "work", "Dad always needs dishes washed at the ramen shop, five till nine. A thousand yen an hour. Ask him.", "ryuj", "Kurosawa-senpai? Tall, rich, a model, nice to old ladies. I hate him so much.", "fest", "I'm going to the festival for the takoyaki and the goldfish. Alone. Like a lone wolf. A lone wolf who's fine.", "test", "The test's Thursday, first thing. I'm going to pray at the shrine. That counts as studying."])], "ryuji", ["Hm? You're in Shiomi's class, aren't you.", $d(["name", "Ryuji Kurosawa. You've probably seen the posters.", "job", "Third-year. Some modelling. Surf catalogues, mostly. I can't actually surf.", "news", "I hate being looked at all the time. Funny, for a model.", "haru", "Shiomi-san? She's different. She looked at a star once, in the middle of a conversation with me, and forgot I was there. Nobody's ever done that to me.", "fest", "I'm going to ask her to the festival. Thursday. Not that it's any of your business.", "surf", "I've been on a surfboard twice. I fell off both times. They airbrush the wave in."])], "gondo", ["{me}! Back straight! Eyes front!", $d(["name", "Mr. Gondo, to you. Former judo champion of the prefecture.", "job", "I teach maths, and I teach LIFE. Mostly maths.", "news", "The Star Festival on Sunday! I go every year. I always cry at the fireworks. It's very manly.", "test", "THURSDAY, first thing. Study in the LIBRARY. Or don't, and come to remedial CLASS on Saturday afternoon.", "clas", "Class is half past eight till half past three, noon on Saturday. Sit at your DESK. Absences go to your mother.", "desk", "Your desk is in the middle row. Sit at it.", "fest", "Fireworks at nine. Bring a handkerchief. Bring two.", "remed", "Remedial class: Saturday, one o'clock, for anyone who fails on Thursday."])], "hanazawa", ["Shh. Welcome to the library.", $d(["name", "Ms. Hanazawa. Shh.", "job", "Books. Silence. Occasionally both at once.", "news", "Shiomi-san studies here on Mondays and Wednesdays. She's the only one who returns her books on time.", "stud", "Sit at a study table and STUDY. Every half hour counts, they say. I say it.", "test", "The maths test? Sit at a study table and STUDY. Half an hour at a time.", "geni", "Genies. There is a book: 'The Djinn: A Field Guide.' A djinn grants what is SAID, never what is meant. And a djinn who is wished FREE becomes, it says, 'as one of us'. Shh.", "djin", "A djinn grants what is SAID, never what is meant. Shh.", "free", "'As one of us,' the book says. Whatever that means. Shh.", "star", "Astronomy is the third shelf. Shiomi-san has read all of it. Twice."])], "mom", ["There you are! Have you eaten?", $d(["name", "Your mother, last time I looked.", "job", "I draw shoujo manga. Romance. Twenty years. Don't make that face.", "news", ["Did you find something on the beach? You look like you found something on the beach.", "I'm on deadline. Chapter forty: the confession. My heroine won't confess. She's stubborn. Like you.", "You've been talking to yourself in your room, love. Or to SOMEONE.", "There's a maths test today, isn't there? Did you study? Don't answer that.", "The festival's on Sunday. I'll iron your shirt. Not the anime one.", "Your father proposed to me at the Tanabata fireworks. Did I ever tell you? He walked backwards into the river.", "Tonight's the night, isn't it? Don't look at me like that. I've drawn this scene four hundred times."], "love", "Your father confessed to me at the Tanabata fireworks. He was so nervous he walked backwards into the river. I said yes before he'd climbed out. Say it plainly, love. Plain words work.", "conf", "Just say it plainly. Plain words, at the right moment. Fireworks help.", "haru", "Haruka? The Shiomi girl? Oh, love. Oh, LOVE. I'm going to draw this.", "fest", "Wear something nice. Not the anime T-shirt. Rio at Snip & Style rents out yukata.", "bott", "A bottle from the beach? Put it on your desk. It's pretty.", "slee", "Your bed's where you left it. Walk into it after eight.", "bed", "Your bed's where you left it. Walk into it after eight.", "mone", "Money? ...Fine. But wash some dishes at the Moris' if you want more. Dai's dad always needs help."])], "hmom", ["Oh! A friend of Haruka's? Come in, come in!", $d(["name", "Mrs. Shiomi. Haruka's mother. Have you eaten?", "job", "I run this house, which is harder than it looks.", "news", "Haruka's going to wear my old yukata to the festival. I cried when I saw her in it. Don't tell her.", "haru", "She named every goldfish she ever had after a star. We've had eleven Vegas.", "fest", "She's going to the festival on Sunday. With someone, I hope. She never says."])], "hdad", ["...Who are you.", $d(["name", "Shiomi. Her father.", "job", "Accountant. I count things. I'm counting you.", "news", "Nothing is new. I like it that way.", "haru", "My daughter is studying. Always. Is that understood.", "cat", "I am allergic to cats. Severely. My daughter wants a cat. My daughter cannot have a cat."])], "clerk", ["Irasshaimase! Welcome to SunnyMart!", $d(["name", "Just the clerk. Day shift, night shift. Mostly night.", "job", "Melon bread, ramune, onigiri. Ask to BUY.", "news", "Shiomi-san from your school buys a melon bread every day. Warm. She looks so happy. I warm them specially.", "melo", "Melon bread, a hundred and fifty yen. Warm.", "ramu", "Ramune, a hundred and twenty. The marble's free.", "onig", "Tuna-mayo onigiri. The crows love them. So do the cats. So do I."])], "master", ["Welcome to Café Stella.", $d(["name", "Everyone calls me Master. I prefer it.", "job", "Coffee. Parfaits. Advice, free.", "news", "Shiomi-san and Tanaka-san come on Thursdays after school, and on Saturday afternoons. Always the window table.", "parf", "A strawberry parfait, eight hundred yen. A tower of cream. Order one, ask for two spoons. Worked for me in 1989.", "advi", "Listen more than you talk. And never order the parfait with one spoon.", "date", "Bring a girl here, order one parfait, two spoons. Works every time."])], "fumi", ["Welcome to Hoshi Books.", $d(["name", "Mrs. Fumi. Forty years in this shop.", "job", "Books, magazines, maps of the sky. Ask to BUY.", "news", "Shiomi-san comes in every Saturday at one for the astronomy magazine. Regular as a clock.", "star", "The star chart? The summer sky in silver ink. Fifteen hundred yen. Shiomi-san has been looking at it for a month and not buying it.", "mang", "The new 'Magical Girl Ultra-Delta'. Six hundred yen. Mori-kun bought three."])], "kuramoto", ["Hm. A customer. Look, don't touch.", $d(["name", "Kuramoto. My grandfather opened this shop.", "job", "Old things. Odd things. I buy and I sell.", "news", "Nothing new comes in here. That's the point.", "bott", "", "djin", "A djinn grants what you SAY, not what you mean. The old stories are full of men who wished for long life and got long beards.", "geni", "A djinn grants what you SAY, not what you mean. The old stories are full of men who wished for long life and got long beards.", "free", "In the old tales a master could wish his djinn FREE, with his last wish. Almost no one ever did. Men are greedy, boy.", "lamp", "The Lamp Board? My grandmother used to say the djinn are graded on Tanabata, the seventh night of the seventh month, by seven old ones on a cloud. I thought she made it up.", "boar", "The Lamp Board? My grandmother used to say the djinn are graded on Tanabata. I thought she made it up.", "dina", "", "sell", ""])], "hayashi", ["Officer Hayashi. Lost something?", $d(["name", "Hayashi. Twelve years at this koban. Nothing's ever happened.", "job", "Directions, lost property, cats up trees.", "news", "Quiet town. Nothing happens here. I like it that way.", "lost", "Lost property: four umbrellas, a set of dentures, a goldfish. No hairpins.", "hair", "A hairpin? No. Try the places she went. Things don't go far in Hoshimizu.", "cat", "The fat white cat behind SunnyMart? Daifuku. She steals shiny things. I've had my whistle back twice.", "crow", "The crow at the shrine collects shiny things in his nest. I've seen keys up there. Coins."])], "mori", ["Irasshai! Ramen?", $d(["name", "Mori. Dai's dad. Thirty years of ramen.", "job", "Ramen. And I need someone to wash dishes, evenings, five till nine. A thousand yen an hour. Ask for WORK.", "news", "My son spends all his money on the crane game. If you see a plush cat in this town, that's where my money went.", "work", "", "dai", "He's a good boy. Lazy, but good. Like his mother. Don't tell her."])], "rio", ["Darling! Sit down, let me look at you. ...Oh, honey.", $d(["name", "Rio. Stylist to the stars. The stars of Hoshimizu, anyway.", "job", "HAIR, two thousand yen. CLOTHES, a smart shirt, three thousand. And for the festival I rent a YUKATA, three thousand.", "news", "Ryuji comes in every other day to have his hair done. It takes an hour. It looks exactly the same.", "hair", "", "clot", "", "yuka", ""])], "kclerk", ["Welcome to Echo Box! A room's five hundred yen for half an hour. Want to SING?", $d(["name", "Just the karaoke guy.", "job", "I unlock the room. I take the money. I hear things through the walls I'll take to my grave.", "news", "Gondo-sensei comes in on Fridays and sings enka for two hours. Weeping.", "sing", ""])], "kaoru", ["Welcome to Hana Flowers!", $d(["name", "Kaoru. Haruka's aunt. The fun one.", "job", "Flowers! Sunflowers are four hundred yen this week. Ask to BUY.", "news", "Haruka helps me here on Tuesdays and Fridays. She talks to the flowers when she thinks nobody's listening.", "haru", "She told the sunflowers about a boy once. I didn't catch the name. She went pink to the ears.", "flow", "Sunflowers face the sun. Like a girl in love, my mother used to say. Corny, but true.", "sunf", "Four hundred yen. Haruka likes them. Everyone likes them. They're sunflowers."])], "sayo", ["Welcome to Hoshimizu Shrine.", $d(["name", "Sayo. I keep the shrine, with my grandfather.", "job", "Sweeping. Charms. And this week, the wishing BAMBOO.", "news", "The bamboo's up for TANABATA. Anyone can write a wish on a TANZAKU and tie it on.", "tana", "Orihime the Weaver and Hikoboshi the Cowherd loved each other so much they forgot their work, and the Sky King set the Milky Way between them. One night a year, the seventh of the seventh, the magpies make a bridge.", "tanz", "A tanzaku is a strip of coloured paper. Write your wish on it, and tie it to the BAMBOO. Walk up to the bamboo to write one.", "bamb", "Walk up to the bamboo to write your wish on a tanzaku.", "wish", "Write it plainly. The stars are very literal.", "fest", "The festival's on Sunday evening, six till eleven. Stalls, lanterns, and the FIREWORKS at nine.", "fire", "Nine o'clock, over the bay. The best place to watch is right here, by the bamboo.", "crow", "The crow in the sacred tree loves onigiri. Tuna-mayo, especially. He'd trade his own mother for one.", "tree", "The camphor tree is eight hundred years old. A crow lives in it. He's very rude.", "hair", "", "pari", "Your friend is not from around here. Is she. The fox spirits are very excited.", "pray", "Walk up to the offering box and throw in five yen. Go-en: five yen, and good fortune in love. It's a pun. The gods love puns."])], "salaryman", ["Can't talk. Late. Always late.", $d(["name", "Suzuki. Sales. Late.", "job", "Sales. Late.", "news", "Did you see a boy in a pink sequined jacket? Singing? I think I need a holiday."])], "granny", ["Oh, what a nice young man.", $d(["name", "Just an old lady, dear.", "job", "I shop. I sit. I watch.", "news", "Are you courting? You look like you're courting. My husband looked just like that, in 1961.", "cour", "Take her a flower. Take her to see the fireworks. Then say it, plainly. That's all there is to it, dear."])], "kid", ["I'm catching CICADAS.", $d(["name", "Kota. I'm seven.", "job", "Cicadas.", "news", "There's a man in the woods behind the shrine shouting 'HELLO?' Is he a cicada?", "cica", "Do you want one? It's alive."])], "yatai_t", ["Takoyaki! Hot takoyaki! Cold ramune!", $d(["name", "Takoyaki-man. Thirty years at this festival.", "job", "Ask to BUY.", "news", "Fireworks at nine. Best seen from right by the bamboo."])], "yatai_g", ["Goldfish! Scoop a goldfish! Three hundred yen a go!", $d(["name", "Goldfish-man.", "job", "Goldfish. Paper scoops. Disappointment. Ask to SCOOP.", "news", "Nobody's caught one all night. The paper's very thin.", "scoo", ""])]]);
  $M.ROLE_TALK = ROLE_TALK;
  PARI_TALK = $d(["name", "Pari, of the Bottle of the Seventh Star, apprentice djinniya, second class. Twelve hundred and six years old. You can call me Pari! Everybody does. Did.", "job", "I grant WISHES! Seven of them, by the seventh night of the seventh month, or the LAMP BOARD fails me.", "news", ["Everything is so LOUD now. And bright. And the carriages have no horses! Where did all the horses go?", "I watched your magic glass all night. A man sold knives for three hours. I wished six of them into the bottle. They're very sharp.", "The SunnyMart doors open by themselves! I went through forty times. The clerk clapped.", "I'm not worried about the Board. I'm a little worried about the Board.", "I tied a wish on the bamboo at the shrine. Don't read it.", "Tomorrow's Tanabata. My smoke goes pink when I'm nervous. Is it pink? Don't look.", "Tonight. Whatever happens tonight, master: thank you for this week. It's been the best week in a thousand years."], "wish", "", "free", "", "lamp", "The Lamp Board! Seven ancient djinn on a cloud over Baghdad, with clipboards. If I grant seven wishes by Tanabata, I pass: they give me a proper licence and send me to a new MASTER, far away. If I don't, it's back in the bottle for a thousand years.", "boar", "The Board grades us at midnight on Tanabata. Seven wishes, or a thousand years in the bottle.", "exam", "Seven wishes by midnight on Sunday. That's the exam.", "mast", "My masters? A sultan who wished for a bigger palace (I made it out of cheese). A pirate who wished for the sea to obey him (it did, but it was very rude about it). An English lady who wished, in 1793, for 'a nice cup of tea, forever'. I made her tea for forty-one years. Then she died, and I went back in the bottle. I miss her.", "bott", "My bottle! It's roomy inside. There's a cushion. RUB it (R) to call me out, or to let me rest.", "rub", "Rub the bottle (R) and I come out. Rub it again and I go in. Either way I'll hear you WISH (F).", "rule", "The rules of genie-ing: no making anyone fall in LOVE. No raising the dead. No wishing for more wishes. Everything else, if you SAY it right.", "love", "Love is the one thing no djinn can make. It has to be real, or it's nothing. That's rule one. It's the only rule I like.", "home", "Home? Baghdad, a long time ago. The House of Wisdom, the river full of boats. I used to sit on the roofs at night and watch the astronomers. It's all gone now. I checked your magic glass.", "you", "Me? You're asking about ME? Nobody asks about me. I like RAMUNE. I like your automatic doors. I like you, master! As a master. As a master.", "star", "Your astronomers call it Vega. We called it al-Nasr al-Waqi, the swooping eagle. I've watched it for twelve hundred years. It hasn't changed. Everything else has.", "tana", "The Weaver Princess and the Cowherd! They meet once a year on a bridge of magpies. Twelve hundred years, and I've never had anyone to meet on a bridge.", "ramu", "RAMUNE! A drink, in a bottle, with a marble trapped in it! It's like me! I love it so much.", "fest", "A festival of wishes! Thousands of wishes on paper strips! And nobody's granting any of them! It's a scandal, master.", "haru", "", "sorr", "Don't be sorry, master. I'm the one who keeps turning you into things.", "magi", "Magic's easy. Words are hard. You say one thing and mean another, all of you, all the time. How does anyone manage?"]);
  $M.PARI_TALK = PARI_TALK;
  PARI_GREET = ["Yes, master? Is it a wish? Is it?", "{me}! I mean, master! What is it?", "{me}."];
  $M.PARI_GREET = PARI_GREET;
  CAT_TALK = $d(["daifuku", ["Mrrow. A human who TALKS. Finally. Bring me a TUNA onigiri and I'll tell you anything.", $d(["name", "Daifuku. Queen of the alley behind SunnyMart. Bow.", "job", "Sitting. Judging. Collecting SHINY things.", "news", "The clerk gives me the onigiri nobody buys. I let him live.", "shin", "", "tuna", "Tuna. Mayo. Onigiri. Give me one and you can have anything in my box.", "box", "My box. Behind SunnyMart. Full of treasures. Don't touch it."])], "mikan", ["Mrr? Oh, you can understand me. How embarrassing for you.", $d(["name", "Mikan. I live in the park. I'm the park's.", "job", "Watching the ducks. Planning things about the ducks.", "news", "", "pond", "", "duck", "Don't talk to me about ducks.", "haru", "The girl with the long black hair? She sits by the POND and names the ducks after stars. Vega. Deneb. She talks to them about some boy."])], "kuro", ["Mrrrow. A genie's boy. You smell like a thousand years and rose-water.", $d(["name", "Kuro. The shrine's cat. The shrine's ONLY cat.", "job", "Guarding the shrine from the crow.", "news", "", "crow", "", "pari", "The genie girl? Nice. She smells like old cushions. She scratched my ears for an hour. She's lonely, that one.", "fox", "The fox spirits want to meet your genie. I told them no. They'll only show off."])]]);
  $M.CAT_TALK = CAT_TALK;
  WISHES = $d(["popular", ["I wish I were popular.", ["popular", "famous", "cool", "liked"], "'Pop-u-lar!' Pari claps her hands. 'Like the POP music on your magic glass!' Glitter. You are wearing a pink sequined jacket, and somewhere a jingle is playing. Your face is on a poster on the nearest wall, and the poster is singing. In the distance, and getting closer, you hear the screaming of FANS.", "idol"], "money", ["I wish I had lots of money.", ["money", "rich", "yen", "cash", "gold"], "Pari screws up her face. THUD. At your feet is a sack of gold coins stamped with the name of the Caliph Harun. 'The best money there is!' she says. 'Well. Was. In 803.' Nobody in Hoshimizu will take a gold dinar. Someone who buys OLD things might.", null], "tall", ["I wish I were taller.", ["tall", "taller", "height"], "'How much taller?' 'Just... taller!' WHUMP. The world drops away. You are about three metres tall. A pigeon on a lamp post looks you in the eye. You won't fit through any door in Hoshimizu until midnight.", "tall"], "smart", ["I wish I were smart.", ["smart", "clever", "genius", "intelligent"], "'Smart! Like the English say: smartly turned out!' Poof. You are wearing a white tuxedo with tails, white gloves, and a top hat. You are no cleverer than you were. You look incredible.", "tux"], "notice", ["I wish Haruka would notice me.", ["notice", "see me", "look at me"], "'Noticed! Easy!' A beam of golden light falls on you from nowhere, and stays, and hums. You GLOW. Everyone will notice you, everywhere you go, until midnight. Everyone.", "glow"], "rain", ["I wish it would rain.", ["rain", "storm", "weather"], "'Rain! Right away!' A small grey cloud appears a metre over your head and opens like a tap. It rains on you, and only on you. It follows you indoors. It follows you everywhere.", "cloud"], "brave", ["I wish I were brave enough to talk to her.", ["brave", "courage", "nerve", "confident", "bold"], "'The heart of a LION!' Pari says grandly. Warmth floods your chest, and there's an itch on top of your head, and another at the base of your spine. You have lion's ears. You have a tail. You feel you could talk to anyone. You feel like roaring.", "lion"], "girls", ["I wish I understood girls.", ["understand", "girls", "women", "read minds", "mind"], "'Girls! Of course!' The world tilts slightly. A cat on a wall looks at you and says, quite clearly, 'What are YOU looking at?' You understand girls now: specifically, girl cats. Until midnight, the cats of Hoshimizu will talk to you.", "cats"], "lunch", ["I wish I could make Haruka the perfect lunch.", ["lunch", "bento", "cook", "food", "meal"], "'A feast fit for a SULTAN!' Pari throws her arms wide. With a thunderclap, a whole roast camel appears on a silver platter, garnished with pomegranates, steaming gently. It is the perfect lunch for perhaps sixty people.", null], "with", ["I wish I were with Haruka right now.", ["with haruka", "see haruka", "meet haruka", "be with", "next to haruka"], "'With her! Right now!' There's a pop, a smell of roses and old cushions, and the world folds up like a fan...", null], "lost", ["I wish Ryuji would get lost.", ["ryuji", "lost", "go away", "disappear", "rival", "kurosawa"], "'Lost! As you wish!' Pari snaps her fingers. Somewhere in Hoshimizu, Ryuji Kurosawa turns a corner and finds himself, inexplicably, in the middle of the woods behind the shrine, with no idea which way is out. He'll be wandering there till midnight.", null], "ace", ["I wish I'd ace the maths test.", ["ace", "test", "exam", "pass"], "'ACE!' Pari lights up. 'Like in the cards! The very highest!' Across town, in the teachers' room at Hoshimizu High, every copy of Thursday's maths test turns into an ace of spades. Mr. Gondo stares at a pile of playing cards for a full minute, and then cancels the test.", null], "fly", ["I wish I could fly.", ["fly", "flying", "wings", "float"], "'Flying! The old way!' A carpet unrolls itself at your feet, red and gold, fringed, humming. When you step on it, it lifts a hand's width off the ground and takes you wherever you walk, twice as fast, over water and all. At midnight it'll be a rug again.", "carpet"], "date", ["I wish I had a date for the festival.", ["date"], "'A date!' Pari beams, and hands you a lacquered box. Inside are thirty-two dates (the fruit) from the oases of Arabia, glossy and sweet. 'For the festival!' she says. 'You're welcome!'", null], "normal", ["I wish everything were back to normal.", ["normal", "undo", "back", "stop", "fix", "reverse"], "'Normal. Normal, normal, normal.' Pari wrinkles her nose, snaps her fingers, and whatever she did is undone. Mostly.", null], "free", ["I wish you were free, Pari.", ["free", "freedom", "yourself"], "", null]]);
  $M.WISHES = WISHES;
  WISH_ORDER = ["popular", "money", "tall", "smart", "notice", "rain", "brave", "girls", "lunch", "with", "lost", "ace", "fly", "date", "normal", "free"];
  $M.WISH_ORDER = WISH_ORDER;
  REFUSED = $d(["love", "Pari folds her arms. 'Rule one, master. No djinn can make anyone fall in love. Love has to be real, or it's nothing.' She looks at you a little longer than she needs to.", "more", "'More wishes!' Pari laughs. 'Every master tries that one. No.'", "dead", "'No raising anybody, master. That one ends badly. Every time.'", "hurt", "'I don't do that sort of wish, master.' The bottle goes cold in your pocket for a moment."]);
  $M.REFUSED = REFUSED;
  REFUSE_WORDS = $d(["love", ["love", "girlfriend", "kiss", "marry", "date me", "like me", "fall for"], "more", ["more wishes", "infinite", "another wish", "unlimited"], "dead", ["alive", "dead", "resurrect"], "hurt", ["die", "kill", "hurt", "punch"]]);
  $M.REFUSE_WORDS = REFUSE_WORDS;
  EFFECT_NAMES = $d(["idol", "a pop idol", "tall", "three metres tall", "tux", "in a white tuxedo", "glow", "glowing", "cloud", "under your own raincloud", "lion", "half a lion", "cats", "understanding cats", "carpet", "on a flying carpet"]);
  $M.EFFECT_NAMES = EFFECT_NAMES;
  EFFECT_STATS = $d(["idol", $d(["Style", 4]), "tux", $d(["Style", 5]), "cloud", $d(["Style", -3]), "lion", $d(["Nerve", 6]), "glow", $d(["Nerve", -2]), "tall", $d(["Nerve", 1])]);
  $M.EFFECT_STATS = EFFECT_STATS;
  AFTER_WISH = [["Laugh it off", 4, "You laugh. After a moment, so does Pari, with relief, and her smoke goes the colour of strawberry milk."], ["Say 'That's not what I MEANT!'", -4, "Pari's face falls. 'Oh. Oh, I'm sorry, master. I'll do better next time. I always say that.' Her smoke goes grey for a while."]];
  $M.AFTER_WISH = AFTER_WISH;
  EFFECT_REACT = $d(["idol", $d(["haruka", ["{me}-kun? Why are you on every poster on the shopping street? Singing? ...It's a bit much.", -3], "dai", ["BRO. You're an IDOL. Sign my arm. Sign my FACE.", 0], "emi", ["Oh my god. Oh my GOD. I'm filming this.", 0], "mom", ["Love, why is there a song about you on the radio? It's catchy. I hate that it's catchy.", 0], "gondo", ["Idols do not sing in my classroom, {me}!", 0], "clerk", ["You're... you're the guy from the poster! Here, a melon bread, on the house!", 0], "ryuji", ["Huh. Welcome to my world. It's awful, isn't it?", 0], null, ["Aren't you the boy from the posters? Can I have a photo?", 0]]), "tall", $d(["haruka", ["{me}-kun? Is that you? Up there? Are you... on stilts?", 1], "dai", ["Bro, you can see my bald spot. I didn't know I had a bald spot.", 0], "mom", ["You've grown! You've grown SO much! I'm getting the measuring tape!", 0], "gondo", ["Sit DOWN, {me}! ...You ARE sitting down?", 0], "hayashi", ["Are you blocking traffic? I feel like you're blocking traffic.", 0], null, ["Goodness, you're tall. Can you reach my cat? She's on the roof.", 0]]), "tux", $d(["haruka", ["Is there a wedding? You look very... um. Dashing.", 3], "dai", ["Who died? Who's getting married? Is it you? Is it Shiomi?", 0], "rio", ["Who DRESSED you? Who? I'm jealous. I'm so jealous.", 0], "emi", ["Oh, look at Mr. Prince Charming. Haruka! Haruka, LOOK.", 0], "mom", ["Oh! Oh, you look like your father at our wedding! I'm going to cry.", 0], "ryuji", ["...Nice jacket.", 0], null, ["Oh, how smart you look!", 0]]), "glow", $d(["haruka", ["{me}-kun, you're... glowing. Like, actually glowing. I can't stop looking at you. That's not a compliment, it's very bright.", 1], "dai", ["Bro, you've got a spotlight. You've got your own SPOTLIGHT. That's main character energy.", 0], "gondo", ["Whatever that light is, turn it OFF in my classroom.", 0], "mom", ["Is that a new lamp? Oh. It's you.", 0], null, ["Why is that boy glowing?", 0]]), "cloud", $d(["haruka", ["", 0], "dai", ["Bro, you've got your own weather. That's so sad. That's so cool. That's so sad.", 0], "mom", ["You're dripping on my floor. Who's raining on you? Why is it only you?", 0], "master", ["Please don't sit near the cakes.", 0], "gondo", ["{me}! You are dripping on the school's floor!", 0], null, ["Oh, you poor thing. It's raining on you.", 0]]), "lion", $d(["haruka", ["Are those... ears? Cat ears? Lion ears? Can I touch them? I'm sorry. Can I?", 6], "dai", ["Kemonomimi! You've got KEMONOMIMI! I'm so jealous I could die.", 0], "emi", ["Haruka's going to lose her mind. Haruka loves cats. HARUKA!", 0], "mom", ["Is that a costume? For the festival? It's very good. The tail moves.", 0], "hdad", ["Is that fur? I'm allergic to fur. Get out.", 0], null, ["What a lovely costume! Is it for the festival?", 0]]), "cats", $d(["haruka", ["Why are the cats following you? There are three cats following you. I'm jealous.", 3], "dai", ["Why are you meowing at the cats? And why are they meowing back?", 0], null, ["That boy's talking to the cats.", 0]]), "carpet", $d(["haruka", ["{me}-kun. You're floating. On a rug.", 1], "dai", ["A FLYING CARPET. Take me with you. Take me anywhere.", 0], "hayashi", ["Is that thing licensed? I feel it should be licensed.", 0], "mom", ["Don't track sand in on that carpet.", 0], null, ["Is that boy floating?", 0]])]);
  $M.EFFECT_REACT = EFFECT_REACT;
  TROPES = [["cloud", "The UMBRELLA scene! If she shares her umbrella with you, bro, that's basically a confession. Go stand near her. Drip meaningfully."], ["lion", "Kemonomimi! Shiomi loves cats. Go let her touch your ears. I'm serious. I've never been more serious."], ["carpet", "Flying carpet! Ask her to HANG OUT, bro. Magic carpet ride. Every heroine's weak to a magic carpet ride."], ["pin", "The lost item quest! Find the heroine's precious thing and bring it back. Huge affection. HUGE. Ask around: Emi, the shrine girl, the cop. Somebody saw something."], ["ryuji", "The rival's asking her Thursday, bro. Ask her FIRST. Or... make him unavailable. I didn't say that."], ["ask", "You haven't asked her to the FESTIVAL yet? Bro. BRO. The festival's the final arc."], ["pari", "Have you asked your genie what SHE wishes for? Nobody ever asks the genie. It's the hidden route."], ["gift", "Gifts, bro. Figure out what she LIKES. Ask her friend. Emi knows everything."], ["none", "The fireworks, bro. Whatever you've got to say, the fireworks are when you say it."]];
  $M.TROPES = TROPES;
  ANIMAL_NOISE = $d(["daifuku", "An enormous white cat, sitting on a cardboard box behind SunnyMart like a queen on a throne. She looks at you with contempt.", "mikan", "An orange cat, watching the ducks with terrible intent.", "kuro", "A black cat on the shrine steps. She blinks at you, slowly.", "crow", "A big glossy crow, on a low branch of the sacred tree. 'CAW,' he says, with feeling."]);
  $M.ANIMAL_NOISE = ANIMAL_NOISE;
  TANZAKU = $d(["haruka", "I wish Haruka would notice me.", "pari", "I wish Pari could choose for herself.", "test", "I wish I'd pass maths.", "everyone", "I wish everyone here a happy summer.", "robot", "I wish for a giant robot. A small one is fine."]);
  $M.TANZAKU = TANZAKU;
  ROLE_EXTRA = $d(["gran", "My grandmother gave me that hairpin the summer before she died. She said: 'Wish on the stars, Haruka, but don't wait for them.' I think about that a lot.", "kuramoto_bott", "That bottle at your hip. Blue glass, gold stopper, the Board's script on the seal. I sold one like it in 1971 to a man who wished to be taller and spent the rest of his life on stilts. A djinn grants what is SAID, boy. Choose your words like stones.", "kuramoto_sand", "You again. The dinars you sold me turned to sand at midnight. Sand! In my good safe! ...I'm not even angry. It's the most interesting thing that's happened to me in years.", "ryuji_rescued", "Oh. It's you. My saviour. Don't tell anyone about the fox. I'm serious.", "ryuji_sunburnt", "Don't look at me. I fell asleep on the beach. I'm the colour of a crab. A model, the colour of a crab.", "ryuji_turned", "Shiomi turned me down. Politely. Very politely. I didn't know that could hurt more."]);
  $M.ROLE_EXTRA = ROLE_EXTRA;
  GIFT_TEXT = $d([["haruka", "melon bread"], "Haruka takes the melon bread in both hands. 'How did you know? It's my favourite.' She breaks it in half and gives you the bigger half.", ["haruka", "star chart"], "Haruka unrolls the star chart and goes completely still. 'The one from Hoshi Books. I've been looking at it for a MONTH.' She looks up at you as if she's never quite seen you before.", ["haruka", "cat plush"], "Haruka hugs the enormously fat plush cat to her chest. 'It looks like Daifuku!' She doesn't let go of it for the rest of the conversation.", ["haruka", "sunflower"], "Haruka takes the sunflower and goes pink to the ears. 'Nobody's ever given me flowers. Except my aunt, and she's a florist, so that doesn't count.'", ["haruka", "manga"], "Haruka turns the manga over. 'Magical Girl... Ultra-Delta?' She looks at the cover, at the girl in the very short skirt, and at you. 'Thank you,' she says, carefully.", ["haruka", "goldfish"], "Haruka holds the goldfish up to the light. 'I'll call him Altair.' She smiles at him, and then at you.", ["haruka", "takoyaki"], "Haruka eats a takoyaki, burns her mouth, and laughs about it with her hand over her face.", ["pari", "ramune"], "Pari pushes the marble into the ramune, and it fizzes all over her, and she screams with joy. 'The bottle has a JEWEL in it, and it's trapped, like me! I love it. I love it.'", ["pari", "dates"], "Pari eats a date and closes her eyes. 'Basra. These are from Basra. Twelve hundred years and they taste exactly the same.' She's quiet for a while after that.", ["pari", "cat plush"], "Pari hugs the plush cat. 'Is it alive? Can I make it alive?' 'No.' 'No,' she agrees, and hugs it harder.", ["pari", "manga"], "Pari reads the whole manga upside down in four minutes and then again the right way up. 'She wishes to be HUMAN! In volume nineteen! Master, is there a volume twenty?'", ["pari", "sunflower"], "Pari holds the sunflower next to her face. 'It follows the sun. It's like a genie. It goes where it's told.' Then she smiles. 'It's lovely. Thank you.'", ["pari", "takoyaki"], "Pari eats all eight takoyaki at once. Steam comes out of her ears, which is apparently normal for her.", ["pari", "melon bread"], "Pari eats the melon bread, looking for the melon. There is no melon. She's delighted all over again."]);
  $M.GIFT_TEXT = GIFT_TEXT;
  OUTINGS = $d(["cafe", "You and Haruka sit in the window of Café Stella, under the rattan fan. She talks about the stars; you talk about the stars; for a whole hour, neither of you runs out of things to say, which has never happened to you with anyone, ever.", "spoons", "The strawberry parfait comes with two spoons. Your spoons touch, once, in the cream. Neither of you says anything. Both of you go red.", "arcade", "Galaxy Arcade, all lights and noise. Haruka is terrible at Galactic Bento Defender and laughs every time she loses a bento.", "arcade_win", "Then you win her an enormously fat plush cat from the crane game, and she holds it like a baby all the way to the door.", "arcade_lose", "The crane game eats a thousand yen of yours, and she laughs, and says, 'It's the thought,' and means it.", "beach", "You walk along the beach together, carrying your shoes. Haruka picks up shells and gives you the broken ones, solemnly, one at a time.", "sunset", "The sun goes down into the sea, enormous and orange, and the whole bay goes gold, and Haruka says, 'Oh,' just that, and you look at her instead of the sunset.", "lookout", "Up at the lookout, the two of you lie on the warm concrete and watch the stars come out: first Vega, then Altair, then the Milky Way, faint, between them. 'They only get one night a year,' Haruka says. 'I'd go mad.'", "deneb", "You show her Deneb, the third star of the Summer Triangle, the one nobody remembers. 'The bridge-builder,' you tell her. 'The magpies make the bridge for them.' She's quiet for a long time. 'I like that you know things like that.'", "carpet", "You hold out your hand. Haruka looks at the carpet, humming a foot off the ground, and at you, and takes your hand. Up you go: over the shopping street, over the shrine, over the bay, the whole town lit up below you. She screams, then laughs, then holds on to your arm and doesn't let go. 'This isn't real,' she says. 'Tell me it isn't real. No. Don't tell me.'"]);
  $M.OUTINGS = OUTINGS;
  PARI_HELPS_WELL = ["Somewhere nearby, Pari makes the wind blow just right, so Haruka's hair blows across her face and she laughs and has to hold on to your sleeve.", "Pari, invisible, makes the street lamps come on one after another as you walk past. Haruka thinks it's a coincidence. It's lovely anyway.", "Pari quietly turns a stray dog round before it can jump at you. Then she floats off to look at something else, and lets you be."];
  $M.PARI_HELPS_WELL = PARI_HELPS_WELL;
  PARI_HELPS_BADLY = ["Pari, trying to help, makes rose petals fall from the sky. A LOT of rose petals. A drift of them. Haruka has to be dug out.", "Pari, trying to help, makes a violin play romantic music from nowhere. It follows you. It does not stop. Haruka keeps looking round for the violinist.", "Pari, trying to help, makes you say something poetic. It comes out in classical Arabic. Haruka nods politely."];
  $M.PARI_HELPS_BADLY = PARI_HELPS_BADLY;
  PARI_FREE_DATE = "Pari, who is free now and has a part-time job at SunnyMart, waves at you both from the doors, and then looks away.";
  $M.PARI_FREE_DATE = PARI_FREE_DATE;
  HARUKA_YES = "Haruka doesn't say anything. A firework goes off, gold, and then another, and she still doesn't say anything, and your heart stops entirely.\n\nThen she reaches out and takes your sleeve, the way she did once before, and holds on.\n\n'Me too,' she says. 'Since the note about Vega. Maybe before. You idiot. I've been waiting all WEEK.'\n\nAbove you the sky goes gold and red and blue, and the whole town goes 'Ohhh', and you don't see any of it.";
  $M.HARUKA_YES = HARUKA_YES;
  HARUKA_FRIENDS = "Haruka looks at you for a long time, her face going gold and red in the light.\n\n'{me}-kun,' she says, gently. 'Thank you. I mean it. You're... I like you a lot. I just don't know you well enough yet to say it back.' She smiles. 'Ask me again. Not at a festival. Just... on a Tuesday.'\n\nIt isn't a yes. It isn't a no. It's a Tuesday.";
  $M.HARUKA_FRIENDS = HARUKA_FRIENDS;
  HARUKA_NO = "Haruka's eyes go wide.\n\n'Oh,' she says. 'Oh, {me}-kun. I... I'm sorry. I didn't know. I don't really... know you.' She looks at the fireworks so she doesn't have to look at you. 'You're nice. I'm sorry.'\n\nThe fireworks go on. They're very loud.";
  $M.HARUKA_NO = HARUKA_NO;
  PARI_YES_FREE = "Pari, who has feet now, and has been standing on them all evening as if the ground might go away, looks up at you.\n\n'You wished me free,' she says. 'You could have wished for anything. Anything. And then you say THIS.'\n\nShe stands on her toes, which she's still very proud of, and kisses you. It tastes of ramune.\n\n'I choose you,' Pari says. 'I get to choose now. I choose you.'";
  $M.PARI_YES_FREE = PARI_YES_FREE;
  PARI_YES_BOUND = "Pari's smoke goes pink, then red, then gold with the fireworks.\n\n'Master,' she says. 'Master, you can't. At midnight they come for me. Either way. Pass or fail. I don't get to stay.' Her eyes are full. 'I never get to stay.'\n\nShe puts her hand on your face. It's smoke, and warm.\n\n'I love you too,' she says. 'That's the stupidest thing I've done in twelve hundred years.'";
  $M.PARI_YES_BOUND = PARI_YES_BOUND;
  PARI_FRIENDS = "Pari looks at you, startled, her smoke flickering.\n\n'Master,' she says. 'That's... nobody's ever said that to me. It's the nicest wish nobody ever made.' She smiles, but her eyes are sad. 'But you don't know me. Not really. I don't know if I know me.'\n\nShe leans her head on your shoulder anyway, and you watch the fireworks together.";
  $M.PARI_FRIENDS = PARI_FRIENDS;
  MIDNIGHT = $d(["free", "MIDNIGHT\n\nAt midnight, the bottle on your desk cracks, quietly, from top to bottom, and the gold stopper falls out of it, and nothing comes for anybody.\n\nSomewhere beyond the sky, the Lamp Board opens the file marked PARI, Apprentice, Second Class, and finds it empty, and closes it, and never opens it again.\n\nPari, a girl with sea-green hair who is staying with your mother 'for a while', sleeps through it.", "passed", "MIDNIGHT\n\nAt midnight, the bottle glows gold. Seven wishes: granted. The Lamp Board is satisfied. Apprentice Pari is promoted to Genie, First Class, and reassigned, effective at once.\n\nShe has time to hug you. She has time to say 'Thank you, master, thank you, it was the best week,' and something else, which the light swallows.\n\nThen the bottle is empty, and cold, and only a bottle.", "sealed", "MIDNIGHT\n\nAt midnight the bottle goes dark.\n\nSeven wishes, the Board said. Not all of them were made. Pari's voice, very small, from inside the glass: 'It's all right, master. It's all right. A thousand years isn't so long. I'll think about the vending machine.'\n\nThen the stopper turns, by itself, and seals, and she's gone.", "unfound", "MIDNIGHT\n\nAt midnight, far down the beach, something glints in the sand for the last time, and the tide comes in over it.\n\nYou never found the bottle. You never knew there was a bottle to find."]);
  $M.MIDNIGHT = MIDNIGHT;
  END_HARUKA = $d(["yes", "Haruka and {me} are, as Emi announces to the whole school on Monday morning, 'a THING'. They spend the summer at the lookout, naming stars. In September she still has the note about Vega. She'll have it for a long time.", "friends", "Haruka and {me} go to Café Stella on the Tuesday after the festival. Then the Tuesday after that. By the end of the summer, people have started to say 'a Tuesday' to mean something nobody quite explains.", "no", "Haruka is kind to {me} for the rest of the year, which is almost the worst part. Almost.", "ryuji", "Haruka went to the festival with Ryuji Kurosawa. She laughed politely at his jokes all night. In September she sits by the window, looking at the sky, as she always did.", "unsaid", "Haruka never found out how {me} felt. But on the first day of the new term she leans across the aisle and asks if he wants to study together, and that's something. That's a start.", "stranger", "Haruka still sits by the window. {me} still sits at the back. Some weeks are just weeks."]);
  $M.END_HARUKA = END_HARUKA;
  END_PARI_FREE = $d(["yes", "Pari stays. She gets a job at SunnyMart, for the doors, and a library card, and a pair of trainers she wears to bed. She chooses {me}, every day, on purpose, and says so, loudly, in public.", "friend", "Pari stays in Hoshimizu: free, mortal, and her own. She gets a job at SunnyMart, for the doors, and enrols at Hoshimizu High in September, as a transfer student from 'abroad'. She's terrible at maths and brilliant at history."]);
  $M.END_PARI_FREE = END_PARI_FREE;
  END_PARI_PASSED = $d(["love", "Pari, Genie First Class, is sent to a master in Lisbon, and then one in Lagos, and then one in Lima. Every Tanabata, wherever she is, a pink tanzaku appears on the bamboo at Hoshimizu shrine. Nobody ever sees who ties it.", "friend", "Pari, Genie First Class, is sent to a master in Lisbon, who wishes for a boat and gets a goat. Every so often a postcard arrives for {me} with no stamp, in lilac ink."]);
  $M.END_PARI_PASSED = END_PARI_PASSED;
  END_PARI_SEALED = "Pari sleeps in her bottle, on {me}'s desk, then in a drawer, then in a box. One day, perhaps in a thousand years, someone will find her on a beach.";
  $M.END_PARI_SEALED = END_PARI_SEALED;
  END_PARI_UNFOUND = "The bottle washes back out to sea. Somewhere, someday, somebody else will find it.";
  $M.END_PARI_UNFOUND = END_PARI_UNFOUND;
  END_DAI = "Dai, who called every single plot beat of the week in advance, takes full credit for all of it, and writes it up as a light novel. It's rejected by eleven publishers. The twelfth wants more genie.";
  $M.END_DAI = END_DAI;
  END_RYUJI = $d(["rescued", "Ryuji Kurosawa never mentions the woods. But he nods to {me} in the corridor now, and once, without being asked, lends him a comb.", "dated", "Ryuji Kurosawa gets his festival date, and finds out, in the course of it, that Haruka knows more about stars than he knows about anything. He takes up astronomy. He's bad at it.", "else", "Ryuji Kurosawa graduates next spring and goes off to model sweaters in Tokyo. Haruka barely notices."]);
  $M.END_RYUJI = END_RYUJI;
  ENDING_TITLES = $d([["haruka", "yes"], "Under the Same Umbrella", ["pari", "yes", "free"], "A Genie of Her Own", ["pari", "yes", "passed"], "The Weaver and the Wish", ["pari", "yes", "sealed"], "A Thousand Years", ["haruka", "friends"], "Ask Me on a Tuesday", ["pari", "friends"], "The Nicest Wish", ["haruka", "no"], "Better Luck Next Tanabata", "free", "The Wasted Wish", "passed", "Seven Wishes, Granted", "sealed", "Sealed With a Sigh", "unfound", "The Bottle on the Beach"]);
  $M.ENDING_TITLES = ENDING_TITLES;
  MUSIC = $d(["town", $d(["tempo", 132, "bar", 8, "chords", "Fmaj7 G7 Em7 Am  Dm7 G7 C C", "lead", ["square", 0.25, 0.04], "melody", "\n            A5 - G5 - E5 - C5 - | D5 - - - G5 - F5 - |\n            E5 - - - G5 - B5 - | C6 - - - A5 - - - |\n            F5 - A5 - C6 - A5 - | B5 - A5 - G5 - D5 - |\n            E5 - - - D5 - E5 - | C5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R3 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h . s . h h"]), "school", $d(["tempo", 112, "bar", 8, "chords", "C G Am Em  F C Dm G", "lead", ["triangle", 0.5, 0.08], "melody", "\n            E5 - C5 - D5 - G4 - | G4 - D5 - E5 - C5 - |\n            E5 - - - C5 - A4 - | B4 - - - G4 - - - |\n            A4 - C5 - F5 - E5 - | E5 - - - C5 - G4 - |\n            F4 - A4 - D5 - C5 - | B4 - - - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 . . . F2 . . ."]], "drums", "k . . . h . . ."]), "genie", $d(["tempo", 120, "bar", 8, "chords", "E F E Dm  E F Dm E", "lead", ["square", 0.25, 0.035], "melody", "\n            E5 F5 G#5 - A5 - G#5 F5 | E5 - - - F5 - E5 - |\n            B5 A5 G#5 - F5 - E5 - | D5 - F5 - A5 - - - |\n            E5 F5 G#5 - B5 - C6 - | B5 - A5 - G#5 - F5 - |\n            F5 - E5 - D5 - F5 - | E5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . . R2 . F2 . ."], ["square", 0.125, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h h s . h ."]), "night", $d(["tempo", 88, "bar", 8, "chords", "Am7 Fmaj7 C G  Am7 Fmaj7 Dm7 E7", "lead", ["triangle", 0.5, 0.07], "melody", "\n            E5 - - - C5 - - - | A4 - - - C5 - E5 - |\n            G5 - - - E5 - - - | D5 - - - - - . . |\n            E5 - - - G5 - A5 - | C6 - - - A5 - - - |\n            F5 - E5 - D5 - C5 - | B4 - - - G#4 - - -", "voices", [["triangle", 0.5, 0.16, "R2 - - - F2 - - -"]], "drums", "k . . . . . h ."]), "festival", $d(["tempo", 140, "bar", 8, "chords", "D D G D  Bm G A D", "lead", ["square", 0.5, 0.035], "melody", "\n            F#5 - A5 - B5 - A5 - | F#5 - E5 - D5 - - - |\n            B4 - D5 - E5 - G5 - | F#5 - - - - - . . |\n            B5 - A5 - F#5 - E5 - | D5 - E5 - G5 - B5 - |\n            A5 - - - E5 - F#5 - | D5 - - - . . . .", "voices", [["triangle", 0.5, 0.18, "R2 . R2 . F2 . R2 ."], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . k h s . k h"]), "happy", $d(["tempo", 120, "bar", 8, "chords", "Fmaj7 G7 Em7 Am7  Dm7 G7 Cmaj7 C", "lead", ["triangle", 0.5, 0.08], "melody", "\n            C6 - B5 - A5 - G5 - | F5 - G5 - A5 - B5 - |\n            G5 - - - E5 - G5 - | C6 - - - A5 - - - |\n            D6 - C6 - A5 - F5 - | G5 - - - B5 - D6 - |\n            E6 - - - D6 - B5 - | C6 - - - - - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"]), "sad", $d(["tempo", 76, "bar", 8, "chords", "Am F C E  Am F E Am", "lead", ["triangle", 0.5, 0.07], "melody", "\n            A4 - - - C5 - B4 - | A4 - - - F4 - - - |\n            G4 - - - E4 - G4 - | G#4 - - - - - . . |\n            A4 - - - C5 - E5 - | D5 - - - C5 - A4 - |\n            B4 - - - G#4 - E4 - | A4 - - - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 - - - F2 - - -"]], "drums", ". . . . . . . ."])]);
  $M.MUSIC = MUSIC;
  TITLE = "Wishful Thinking";
  $M.TITLE = TITLE;
  BANNER = "WISHFUL THINKING";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 6;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#4a2a4a";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet"];
  $M.BOXED = BOXED;
  PANEL = "#241a2e";
  $M.PANEL = PANEL;
  LOG_BG = "#1a1222";
  $M.LOG_BG = LOG_BG;
  INK = "#f6eef8";
  $M.INK = INK;
  INK_DIM = "#b0a4bc";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#ff8ac8";
  $M.ACCENT = ACCENT;
  GOOD = "#90e8b0";
  $M.GOOD = GOOD;
  BAD = "#ff7a7a";
  $M.BAD = BAD;
  TALK = "#a8d8ff";
  $M.TALK = TALK;
  GOLD = "#ffd870";
  $M.GOLD = GOLD;
  GENIE = "#c8a8ff";
  $M.GENIE = GENIE;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "genie", GENIE, "heart", "#ff9ad0", "roll", "#7a7088", "mad", GENIE]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "you", "journal", "story", "ending"];
  $M.PAGED = PAGED;
  HELP = "WISHFUL THINKING\n\nArrow keys / WASD   move; walk into people to\n                    talk (PAST, if they're in\n                    your way), into Pari to\n                    change places, into things\n                    to use them (a desk, a bed,\n                    the crane game, the\n                    bamboo...)\nSpace  wait         Z  wait for something to happen\n       (the Wait button: a moment, till something\n       happens, an hour, or till morning)\nF      make a wish (Pari grants it, her way)\nT      talk to someone beside you (Pari, say)\nR      rub the bottle: call Pari out, or let her\n       rest inside\nU      use or give something\nE      search\nI      you          J  your diary: what you know\nM      map          V / B  sound / music on and off\n+ / -  zoom         N  new game\n\nPari must grant seven wishes by midnight on Sunday,\nTanabata, or the Lamp Board seals her in her bottle\nfor a thousand years. Each goes wrong, her way, and\nwhatever she does to you wears off at midnight.\n\nSchool: half past eight till half past three (noon\non Saturday). Sit at your desk. The maths test is\non Thursday morning.\n\nHearts: how Haruka feels about you, and how Pari\ndoes. Talk, listen, give things, spend time.\nWords in CAPITALS are worth asking about.\n\nThe Star Festival: Sunday evening at the shrine.\nThe fireworks go up at nine. If you have anything\nto say to anyone, that's when.\n\nGamepad: d-pad moves, A waits or chooses, B backs\nout, X wishes, Y you, LB uses, RB rubs the bottle,\nView map, Start menu.\n\nEscape closes this; Space, Return or a tap turns\nthe page.\n";
  $M.HELP = HELP;
  CLUES = $d(["likes", "Haruka likes stars, cats and melon bread (Emi). She hates people who skip class, and people who show off.", "library", "Haruka studies in the school library after school on Mondays and Wednesdays.", "flowers", "Haruka helps at her aunt's flower shop on Tuesdays and Fridays.", "cafe", "Haruka and Emi go to Café Stella on Thursdays after school, and Saturday afternoons.", "books", "Haruka buys the astronomy magazine at Hoshi Books every Saturday at one. She's been eyeing the star chart for a month.", "test", "The maths test is on Thursday morning. Study in the library (walk up to a study table), or pay attention in class.", "pin", "Haruka has lost her grandmother's hairpin, a little silver star.", "pin_route", "On Monday after school Haruka went to the shrine, then the pond in the park, then SunnyMart (Emi).", "pin_nest", "The crow in the sacred tree at the shrine is showing off something silver in his nest. It's too high to reach.", "pin_pond", "Haruka dropped something in the park pond on Monday (Mikan, a cat). Search by the pond.", "pin_alley", "Daifuku, the fat white cat behind SunnyMart, has something shiny in her box, and wants tuna for it.", "crow", "The crow at the shrine would trade anything for a tuna onigiri.", "daifuku", "Daifuku, the fat white cat behind SunnyMart, steals shiny things.", "ryuji", "Ryuji Kurosawa, a third-year model, means to ask Haruka to the festival on Thursday after school, at the school gate.", "festival", "The Star Festival is on Sunday evening at the shrine. The fireworks go up at nine.", "board", "Pari must grant seven wishes by midnight on Sunday, or be sealed in her bottle for a thousand years. If she does, she's sent to a new master, far away.", "free", "A master can use a wish to set his genie free. Almost no one ever has.", "djinn", "A djinn grants what's said, not what's meant.", "work", "Mr. Mori pays a thousand yen an hour to wash dishes at the ramen shop, five till nine.", "yukata", "Rio at Snip & Style rents yukata for the festival.", "plain", "Mum says: say it plainly, at the right moment. Fireworks help.", "goen", "Five yen in the offering box at the shrine: go-en, good fortune in love.", "pari_wish", "Pari wishes she could choose, just once, where she goes and who she's with."]);
  $M.CLUES = CLUES;
  CLUE_WORDS = $d([["emi", "haru"], "likes", ["emi", "like"], "likes", ["haruka", "libr"], "library", ["haruka", "test"], "library", ["haruka", "flow"], "flowers", ["kaoru", "news"], "flowers", ["master", "news"], "cafe", ["fumi", "news"], "books", ["fumi", "star"], "books", ["gondo", "test"], "test", ["hanazawa", "test"], "test", ["hanazawa", "stud"], "test", ["emi", "hair"], "pin_route", ["emi", "ryuj"], "ryuji", ["ryuji", "fest"], "ryuji", ["sayo", "crow"], "crow", ["hayashi", "cat"], "daifuku", ["hayashi", "crow"], "crow", ["kuramoto", "free"], "free", ["hanazawa", "free"], "free", ["kuramoto", "djin"], "djinn", ["kuramoto", "geni"], "djinn", ["hanazawa", "geni"], "djinn", ["mori", "job"], "work", ["dai", "work"], "work", ["rio", "job"], "yukata", ["mom", "fest"], "yukata", ["mom", "love"], "plain", ["mom", "conf"], "plain", ["sayo", "pray"], "goen", ["pari", "lamp"], "board", ["pari", "boar"], "board", ["pari", "job"], "board", ["pari", "exam"], "board", ["kuramoto", "lamp"], "board", ["sayo", "fest"], "festival", ["sayo", "fire"], "festival", ["gondo", "fest"], "festival"]);
  $M.CLUE_WORDS = CLUE_WORDS;
  LOVED_TOPICS = $d([["haruka", "star"], 4, ["haruka", "astr"], 2, ["haruka", "cat"], 3, ["haruka", "melo"], 2, ["haruka", "tana"], 2, ["haruka", "yuka"], 1, ["pari", "home"], 3, ["pari", "mast"], 2, ["pari", "you"], 4, ["pari", "star"], 2, ["pari", "tana"], 2, ["pari", "ramu"], 1, ["pari", "love"], 1]);
  $M.LOVED_TOPICS = LOVED_TOPICS;
  PARI_FIRSTS = $d(["konbini", "'The doors OPEN BY THEMSELVES!' Pari floats in and out three times, and then up and down the aisles with her mouth open. 'Bread shaped like a melon! And it isn't even a melon! Master, your age is so FUNNY.'", "arcade", "Pari stops dead. 'A palace of tiny lights and screaming boxes!' She presses her face against the crane game. 'The little cats are TRAPPED. Like me!'", "cafe", "'It smells like the coffee-houses of Damascus!' Pari sniffs the air with her eyes closed. 'Except for the cream. So much cream. Is everything here made of cream?'", "karaoke", "'A room where you sing to a magic glass, and it sings back!' Pari spins on the spot. 'I sang for a sultan once. He threw a shoe at me.'", "books", "Pari runs her fingers along the spines, very gently. 'So many books, and nobody guards them. Nobody burns them. Master, do you know how lucky you are?'", "home", "Pari floats round your room, looking at everything. 'Your bed! Your little desk! Your... figures of girls with very large eyes.' She looks at you. You look at the floor.", "flowers", "Pari breathes in. 'Roses! Jasmine! The gardens in Baghdad smelled like this.' Her smoke goes very pale, and then she smiles.", "school", "Pari drifts down the corridor, delighted and appalled. 'A madrasa! With shoes in boxes! Why are the shoes in boxes?'", "beach", "Pari sits down on the sand, which she has never done in twelve hundred years, because her bottle was always in it. 'It's warm,' she says, surprised.", "shrine", "Pari bows, very low, to the shrine. 'Your gods are very polite,' she whispers. 'Ours yelled more.'"]);
  $M.PARI_FIRSTS = PARI_FIRSTS;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait_menu")], ["wish", "Wish", $attr(self, "wish_menu")], ["talk", "Talk", $attr(self, "talk_near")], ["bottle", "Bottle", $attr(self, "rub")], ["use", "Use", $attr(self, "use_menu")], ["you", "You", $attr(self, "show_sheet")], ["diary", "Diary", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.pending = [];
      self.interrupt = false;
      self.half = 0;
      self.prev_pos = null;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "wish_menu"), "y", $attr(self, "show_sheet"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "rub")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "wish_menu"), "z Z", $attr(self, "wait_until"), "t T", $attr(self, "talk_near"), "r R", $attr(self, "rub")])));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    make_you: $static((who) => {
      let rng, mods, stats, s, v;
      rng = random.Random($fmt("%s:%s:%s", [$get(who, "name"), $get(who, "club"), $get(who, "hair")]));
      mods = $get($get(CLUBS, $get(who, "club")), 0);
      stats = $d([]);
      for (const $239 of STATS) {
        s = $239;
        v = $add($add($get(BASE, s), mods.get(s, 0)), rng.choice([-1, 0, 0, 1]));
        if (((s === "Style") && ($get(who, "glasses") === "None"))) {
          v = (v + 1);
        }
        $set(stats, s, $max2(3, $min2(16, v)));
      }
      return $d(["name", $get(who, "name"), "hair", $get(who, "hair"), "glasses", $get(who, "glasses"), "skin", $get(who, "skin"), "club", $get(who, "club"), "stats", stats, "yen", 2000, "items", [], "held", 0, "out", 0]);
    }),
    random_who: $static((rng) => {
      return $d(["name", rng.choice(NAMES), "hair", rng.choice($b.sorted(HAIR, null, null)), "glasses", rng.choice(["Round", "Square", "Round", "None"]), "skin", rng.randrange(3), "club", rng.choice($b.sorted(CLUBS, null, null))]);
    }),
    ask_you: function (done) {
      const self = this;
      let rng, start, skins, read, preview, sheet, surprise, chosen;
      rng = random.Random();
      start = self.random_who(rng);
      skins = ["fair", "light", "golden", "olive", "brown"];
      read = (w) => {
        let name;
        name = $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 12), () => $get(start, "name"));
        return self.make_you($d(["name", name, "hair", $get(w, "hair"), "glasses", $get(w, "glasses"), "skin", $n.index(skins, $get(w, "skin")), "club", $get(w, "club")]));
      };
      preview = (w) => {
        let pal, rows;
        {
          const $240 = player_art(read(w));
          const $241 = $u($240);
          pal = $241[0];
          rows = $241[1];
        }
        return art_pixels(pal, rows);
      };
      sheet = (w) => {
        let p, club, out;
        p = read(w);
        club = $get(CLUBS, $get(p, "club"));
        out = [[$n.join("  ", (($242) => {
          const $r = [];
          let s;
          for (const $243 of $242) {
            s = $243;
            $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })(STATS)), INK, F(...MONO)]];
        $n.append(out, [$fmt("You're in %s: %s.", [$get(club, 1), $get(club, 2)]), INK_DIM, F("Helvetica", 11)]);
        $n.append(out, ["You've been in love with Haruka Shiomi, who sits by the window, since the first day of first year. She doesn't know. On Monday morning, on the beach, you find a bottle.", INK_DIM, F("Helvetica", 11, "italic")]);
        return out;
      };
      surprise = (w) => {
        let fresh;
        fresh = self.random_who(rng);
        return $d(["hair", $get(fresh, "hair"), "glasses", $get(fresh, "glasses"), "skin", $get(skins, $get(fresh, "skin")), "club", $get(fresh, "club")]);
      };
      chosen = (w) => {
        done(((w == null) ? null : read(w)));
        return null;
      };
      self.shell.ask_form("You", $d(["heading", ["WISHFUL THINKING", F("Helvetica", 15, "bold")], "subheading", "Hoshimizu, the week before the Star Festival. You're a second-year. You're a nerd. You're in love.", "name", $get(start, "name"), "name_label", "Name:", "size", 11, "fields", [$d(["kind", "choice", "key", "hair", "label", "Hair", "values", $b.sorted(HAIR, null, null), "default", $get(start, "hair"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "glasses", "label", "Glasses", "values", $b.list(GLASSES), "default", $get(start, "glasses"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "skin", "label", "Skin", "values", $b.list(skins), "default", $get(skins, $get(start, "skin")), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "club", "label", "Club", "values", $b.sorted(CLUBS, null, null), "default", $get(start, "club"), "menu", true, "label_width", 8])], "preview", preview, "preview_column", 1, "preview_zoom", 7, "sheet", sheet, "sheet_wrap", 360, "actions", [["Surprise me", surprise]], "begin", "Begin", "cancel", true]), chosen);
      return null;
    },
    new_game: function (you = null) {
      const self = this;
      let city, got;
      if ((you == null)) {
        if ($T($getattr(self, "headless", false))) {
          you = self.make_you(self.random_who(random.Random(1)));
        } else {
          got = (y) => {
            if ((y == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              y = self.make_you(self.random_who(random.Random()));
            }
            self.new_game(y);
            return null;
          };
          self.ask_you(got);
          return null;
        }
      }
      self.setup_world(random.randrange(2147483648));
      self.p = you;
      self.flags = new $S();
      self.clues = [];
      self.st = $d(["aff", $d(["haruka", 5, "pari", 10]), "wishes", [], "effect", null, "pari", "unfound", "pin", "fine", "asked", null, "ryuji", "around", "ryuji_spot", null, "test", null, "study", 0, "absent", 0, "absent_flag", false, "once", [], "today", [], "gifts", $d([]), "dinars", null, "hover", null, "with_haruka", false, "tanzaku", null, "confessed", null, "answer", null, "fireworks", false, "ended", null, "news", [], "karaoke", 0, "yukata", false, "free_known", false, "cousin", null, "camel", null, "plush", 0, "fans", 0, "met", []]);
      self.turn = 0;
      self.half = 0;
      self.city_pos = null;
      self.pending = [];
      self.prev_pos = null;
      self.dnames();
      self.paint_you();
      self.reset_view();
      self.shell.log_clear();
      city = self.get_area(["city"]);
      $set(city.items, $get(CITY_SPOTS, "bottle"), "bottle");
      { const $244 = city, $245 = $b.list($get(CITY_SPOTS, "beach"));
        self.area = $244;
        self.pos = $245;
      }
      self.say("Hoshimizu. Monday, 06:30.", "quest");
      self.say("You come down to the beach before school most mornings, to look at the sea and not think about Haruka Shiomi. It never works. The tide's out. Something is glinting in the sand at your feet: a blue glass bottle, stoppered with gold.", "info");
      self.say("Walk into people to talk to them (ask them to move PAST if they're in your way), and into things to use them. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    dnames: function () {
      const self = this;
      $set(self.world, "dnames", $d(["me", ($T($getattr(self, "p", null)) ? $get(self.p, "name") : "you")]));
      return $get(self.world, "dnames");
    },
    paint_you: function () {
      const self = this;
      let tiles, eff, name, frames, f, pal, rows, px;
      tiles = $d([]);
      for (const $246 of $add([null], $b.tuple(EFFECT_NAMES))) {
        eff = $246;
        name = ((eff == null) ? "you" : ("you_" + eff));
        frames = ($in(eff, EFFECT_ANIMATED) ? [0, 1] : [0]);
        for (const $247 of frames) {
          f = $247;
          {
            const $248 = player_art(self.p, eff, f);
            const $249 = $u($248);
            pal = $249[0];
            rows = $249[1];
          }
          px = art_pixels(pal, rows);
          if ((f === 0)) {
            $set(tiles, name, px);
            if (!$in(eff, EFFECT_ANIMATED)) {
              $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
            }
          } else {
            $set(tiles, (name + "@1"), px);
          }
        }
        SPRITES.add(name);
      }
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, (($250) => {
        const $r = new $S();
        let n;
        for (const $251 of $250) {
          n = $251;
          if (!($in((n + "@1"), tiles))) continue;
          $r.add(n);
        }
        return $r;
      })(tiles));
      self.tile_names = $bits("|=", self.tile_names, new $S(tiles));
      if ($T(self.shown)) {
        self.layout();
      }
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, city, k, v, area;
      self.setup_world($b.int($get(g, "seed")));
      p = $dict($get(g, "p"));
      if ((!$in(p.get("club"), CLUBS) || !$in(p.get("hair"), HAIR))) {
        throw $err("ValueError", "bad you");
      }
      self.p = p;
      {
        const $252 = 0;
        $set(self.p, "held", $252);
        $set(self.p, "out", $252);
      }
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.st = $dict($get(g, "st"));
      self.turn = $b.int(g.get("turn", 0));
      self.half = 0;
      self.pending = [];
      self.prev_pos = null;
      self.dnames();
      self.reset_view();
      self.paint_you();
      city = self.get_area(["city"]);
      city.seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      for (const $253 of g.get("items", [])) {
        const $254 = $u($253);
        k = $254[0];
        v = $254[1];
        area = self.get_area($b.tuple($get(k, 0)));
        $set(area.items, $b.tuple($get(k, 1)), v);
      }
      self.city_pos = g.get("city_pos");
      self.area = self.get_area($b.tuple($get(g, "key")));
      self.pos = (($255) => {
        const $r = [];
        let v;
        for (const $256 of $255) {
          v = $256;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      self.say($fmt1("Hoshimizu, %s.", self.date_text()), "quest");
      self.say("Back again. Press ? for help.", "info");
      self.layout();
      if ($T(self.st.get("ended"))) {
        self.show_ending();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      let items, key, a, pos, what;
      items = [];
      for (const $257 of self.cache.items()) {
        const $258 = $u($257);
        key = $258[0];
        a = $258[1];
        for (const $259 of a.items.items()) {
          const $260 = $u($259);
          pos = $260[0];
          what = $260[1];
          $n.append(items, [[$b.list(key), $b.list(pos)], what]);
        }
      }
      return $d(["seed", $get(self.world, "seed"), "p", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "items", items, "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    can_save: function () {
      const self = this;
      return $T($getattr(self, "st", null));
    },
    once: function (key) {
      const self = this;
      if ($in(key, $get(self.st, "once"))) {
        return false;
      }
      $n.append($get(self.st, "once"), key);
      return true;
    },
    today: function (key) {
      const self = this;
      if ($in(key, $get(self.st, "today"))) {
        return false;
      }
      $n.append($get(self.st, "today"), key);
      return true;
    },
    done_today: function (key) {
      const self = this;
      return $in(key, $get(self.st, "today"));
    },
    love: function (role, n, why = null) {
      const self = this;
      let aff, before, who, near;
      if (!$T(n)) {
        return null;
      }
      if (((role === "pari") && $in($get(self.st, "pari"), ["unfound", "sealed", "gone"]))) {
        return null;
      }
      aff = $get(self.st, "aff");
      before = $get(aff, role);
      $set(aff, role, $max2(0, $min2(100, $add(before, n))));
      who = ((role === "haruka") ? "Haruka" : "Pari");
      self.say($fmt("(%s %s %+d%s)", [((n > 0) ? "♥" : "♡"), who, n, ($T(why) ? (": " + why) : "")]), "heart");
      if ((n > 0)) {
        self.sound.play("gold");
        near = $or(self.ally_mob(role), () => (($261) => {
          let m;
          for (const $262 of $261) {
            m = $262;
            if (!$eq(m.role, role)) continue;
            return m;
          }
          return null;
        })(self.area.mobs));
        if (($T(near) && $in([near.x, near.y], self.visible))) {
          self.flash(near.x, near.y, "heart");
        }
      }
      return null;
    },
    stat: function (s) {
      const self = this;
      let v;
      v = $get($get(self.p, "stats"), s);
      v = $iadd(v, EFFECT_STATS.get(self.st.get("effect"), $d([])).get(s, 0));
      if (((s === "Style") && $T(self.st.get("yukata")) && (self.day_no() === SUNDAY) && (self.clock() >= 1020))) {
        v = (v + 3);
      }
      return v;
    },
    test: function (s, mod = 0, label = null, quiet = false) {
      const self = this;
      let r, v, ok;
      r = random.randint(1, 20);
      v = self.stat(s);
      ok = $le($add(r, mod), v);
      if (!$T(quiet)) {
        self.say($fmt("(%s: %d%s against %s %d: %s)", [($T(label) ? label : s), r, ($T(mod) ? $fmt1(" %+d", mod) : ""), s, v, ($T(ok) ? "yes" : "no")]), "roll");
      }
      return ok;
    },
    spend: function (yen) {
      const self = this;
      if ($lt($get(self.p, "yen"), yen)) {
        self.say($fmt("You haven't got ¥%d. You've got ¥%d.", [yen, $get(self.p, "yen")]), "bad");
        return false;
      }
      { const $263 = self.p, $264 = "yen"; $set($263, $264, $sub($get($263, $264), yen)); }
      return true;
    },
    gain: function (item) {
      const self = this;
      $n.append($get(self.p, "items"), item);
      self.sound.play("gold");
      return null;
    },
    has: function (item) {
      const self = this;
      return $in(item, $get(self.p, "items"));
    },
    lose: function (item) {
      const self = this;
      if ($in(item, $get(self.p, "items"))) {
        $n.remove($get(self.p, "items"), item);
      }
      return null;
    },
    effect: function () {
      const self = this;
      return self.st.get("effect");
    },
    wishes: function () {
      const self = this;
      return $b.len($get(self.st, "wishes"));
    },
    day_no: function () {
      const self = this;
      return $sub(self.now(), $K(START.replace, START, [], {hour: 0, minute: 0})).days;
    },
    pari_here: function () {
      const self = this;
      return $in($get(self.st, "pari"), ["out", "free"]);
    },
    school_day: function () {
      const self = this;
      return (self.day_no() < 6);
    },
    in_class: function () {
      const self = this;
      let m, blocks, a, b;
      if (!($T(self.school_day()))) {
        return null;
      }
      m = self.clock();
      blocks = ((self.day_no() === 5) ? SAT_CLASS : CLASS);
      for (const $266 of blocks) {
        const $267 = $u($266);
        a = $267[0];
        b = $267[1];
        if (($le(a, m) && $lt(m, b))) {
          return [a, b];
        }
      }
      return null;
    },
    festival: function () {
      const self = this;
      return ((self.day_no() === SUNDAY) && (($268) => $le($get(FESTIVAL, 0), $268) && $lt($268, $get(FESTIVAL, 1)))(self.clock()));
    },
    at_school: function () {
      const self = this;
      let a;
      a = self.area;
      if ($in(a.site, ["school", "roof"])) {
        return true;
      }
      return ((self.effect() === "tall") && (a.kind === "city") && ($get(self.pos, 1) <= 10) && ($get(self.pos, 0) <= 23));
    },
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("%s %02d:%02d", [$get(WEEKDAYS, $mod(self.day_no(), 7)), t.hour, t.minute]);
    },
    news: function (text) {
      const self = this;
      $n.append($get(self.st, "news"), text);
      $set(self.st, "news", $slice($get(self.st, "news"), -8));
      return null;
    },
    story: function (text) {
      const self = this;
      self.overlay = "story";
      self.overlay_text = fill(text, self.world);
      self.text_page = 0;
      self.paged_for = "story";
      self.render();
      return null;
    },
    get_area: function (key) {
      const self = this;
      let w, area;
      key = $b.tuple(key);
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        area = make_city(w);
      } else if (($get(key, 0) === "bld")) {
        if (!$in($get(key, 1), ROOMS)) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, $get(key, 1));
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      self.settle(area);
      return area;
    },
    night: function () {
      const self = this;
      let m;
      m = self.clock();
      return ((m >= (20 * 60)) || (m < (5 * 60)));
    },
    where: function (role) {
      const self = this;
      let st, day, m, days, a, b, place, hv, site, spot;
      st = $getattr(self, "st", null);
      if (!$T(st)) {
        return null;
      }
      if ((role === "pari")) {
        return null;
      }
      if ((role === "haruka")) {
        if ($T(st.get("with_haruka"))) {
          return null;
        }
        hv = st.get("hover");
        if (($T(hv) && $lt(self.turn, $get(hv, 1)))) {
          return $b.tuple($get(hv, 0));
        }
      }
      if ((role === "ryuji")) {
        if ((st.get("ryuji") === "lost")) {
          return ["city", "woods"];
        }
        if (((st.get("ryuji") === "rescued") && (self.day_no() === SUNDAY))) {
          return ($lt(self.clock(), $get(FESTIVAL, 0)) ? null : ["city", "ryuji_fest"]);
        }
      }
      if (((role === "crow") && (st.get("pin") === "returned") && false)) {
        return null;
      }
      day = $b.str($mod(self.day_no(), 7));
      m = self.clock();
      for (const $269 of SCHEDULE.get(role, [])) {
        const $270 = $u($269);
        days = $270[0];
        a = $270[1];
        b = $270[2];
        place = $270[3];
        if (($in(day, days) && ($le(a, m) && $lt(m, b)))) {
          {
            const $271 = $n.split(place, ":");
            const $272 = $u($271);
            site = $272[0];
            spot = $272[1];
          }
          if (((role === "haruka") && (site === "city") && (spot === "haruka_fest") && (st.get("asked") === "yes"))) {
            spot = ((m < 1140) ? "torii_in" : spot);
          }
          return [site, spot];
        }
      }
      return null;
    },
    spot_pos: function (area, spot) {
      const self = this;
      let s;
      if ((area.kind === "city")) {
        if ((spot === "woods")) {
          s = self.st.get("ryuji_spot");
          return ($T(s) ? $b.tuple(s) : null);
        }
        return CITY_SPOTS.get(spot);
      }
      return area.spots.get(spot);
    },
    settle: function (area) {
      const self = this;
      let site, allies, keep, m, here, role, w, pos, fest, x, y;
      site = ((area.kind === "city") ? "city" : area.site);
      allies = (($273) => {
        const $r = new $S();
        let m;
        for (const $274 of $273) {
          m = $274;
          if (!$T(m.ally)) continue;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      keep = [];
      for (const $275 of area.mobs) {
        m = $275;
        if (($T(m.ally) || (m.role === "fan"))) {
          $n.append(keep, m);
        } else if (($T(m.role) && $T(self.where(m.role)) && $eq($get(self.where(m.role), 0), site))) {
          $n.append(keep, m);
        }
      }
      area.mobs = keep;
      here = (($276) => {
        const $r = new $S();
        let m;
        for (const $277 of $276) {
          m = $277;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      for (const $278 of ROLES) {
        role = $278;
        if (($in(role, here) || $in(role, allies))) {
          continue;
        }
        w = self.where(role);
        if ((!$T(w) || !$eq($get(w, 0), site))) {
          continue;
        }
        pos = self.spot_pos(area, $get(w, 1));
        if ((pos == null)) {
          continue;
        }
        if (($T(area.mob_at(...pos)) || ((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos)))) {
          pos = self.near_free(area, ...pos);
          if ((pos == null)) {
            continue;
          }
        }
        $n.append(area.mobs, make_person(self.world, role, ...pos));
      }
      for (const $279 of area.mobs) {
        m = $279;
        if (($T(m.ally) || !$T(m.role) || $T(m.roam) || (m.role === "fan"))) {
          continue;
        }
        w = self.where(m.role);
        pos = ($T(w) ? self.spot_pos(area, $get(w, 1)) : null);
        if (($T(pos) && !$eq([m.x, m.y], pos) && !($T(area.mob_at(...pos))) && !(((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos))))) {
          {
            const $280 = pos;
            const $281 = $u($280);
            m.x = $281[0];
            m.y = $281[1];
          }
          m.home = pos;
        }
      }
      if ((area.kind === "city")) {
        fest = ((self.day_no() === SUNDAY) && (self.clock() >= 1020));
        for (const $282 of STALLS) {
          const $283 = $u($282);
          x = $283[0];
          y = $283[1];
          if ($T(fest)) {
            $set(area.skin, "stall", "stall_open");
          } else {
            $n.pop(area.skin, "stall", null);
          }
        }
      }
      return null;
    },
    near_free: $f(function (a, x, y, limit = 300, ok = null) {
      const self = this;
      let seen, q, cx, cy, dx, dy, n;
      ok = ($T(ok) ? ok : ((cx, cy) => $in($get($get(a.grid, cy), cx), WALKABLE)));
      seen = new $S([[x, y]]);
      q = deque([[x, y]]);
      while (($T(q) && ($b.len(seen) < limit))) {
        {
          const $284 = q.popleft();
          const $285 = $u($284);
          cx = $285[0];
          cy = $285[1];
        }
        if ((!$eq([cx, cy], [x, y]) && $T(ok(cx, cy)) && !($T(a.mob_at(cx, cy))) && !$in([cx, cy], a.links) && !$in($get($get(a.grid, cy), cx), ["exit", "stairs_up", "stairs_down"]) && !(((a === $getattr(self, "area", null)) && $eq([cx, cy], self.pos))))) {
          return [cx, cy];
        }
        for (const $286 of DIRS) {
          const $287 = $u($286);
          dx = $287[0];
          dy = $287[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && !$in($get($get(a.grid, $get(n, 1)), $get(n, 0)), $bits("|", a.opaque, new $S(["fence", "fence_roof"]))))) {
            seen.add(n);
            $n.append(q, n);
          }
        }
      }
      return null;
    }, ["a", "x", "y", "limit", "ok"]),
    refresh_people: function () {
      const self = this;
      let a, before, m;
      a = self.area;
      before = (($288) => {
        const $r = new $S();
        let m;
        for (const $289 of $288) {
          m = $289;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      self.settle(a);
      self.sync_allies();
      if ((a.kind === "inside")) {
        for (const $290 of a.mobs) {
          m = $290;
          if (($T(m.role) && !$in(m.role, before) && !$T(m.ally) && (m.role !== "fan") && $in([m.x, m.y], self.visible))) {
            self.say($fmt1("%s comes in.", self.speaker(m)), "info");
          }
        }
      }
      return null;
    },
    allies_wanted: function () {
      const self = this;
      let out;
      out = [];
      if ($in($get(self.st, "pari"), ["out", "free"])) {
        $n.append(out, "pari");
      }
      if ($T(self.st.get("with_haruka"))) {
        $n.append(out, "haruka");
      }
      return out;
    },
    ally_mob: function (role) {
      const self = this;
      let m;
      for (const $291 of ($T($getattr(self, "area", null)) ? $getattr(self, "area", null).mobs : [])) {
        m = $291;
        if (($T(m.ally) && $eq(m.role, role))) {
          return m;
        }
      }
      return null;
    },
    sync_allies: function () {
      const self = this;
      let want, a, role, pos, m;
      want = self.allies_wanted();
      for (const $292 of self.cache.values()) {
        a = $292;
        if ((a === self.area)) {
          continue;
        }
        a.mobs = (($293) => {
          const $r = [];
          let m;
          for (const $294 of $293) {
            m = $294;
            if (!(!(($T(m.ally) && $in(m.role, ["pari", "haruka"]))))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
      }
      a = self.area;
      a.mobs = (($295) => {
        const $r = [];
        let m;
        for (const $296 of $295) {
          m = $296;
          if (!((!$T(m.ally) || $in(m.role, want)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $297 of want) {
        role = $297;
        if ((role === "haruka")) {
          a.mobs = (($298) => {
            const $r = [];
            let m;
            for (const $299 of $298) {
              m = $299;
              if (!(((m.role !== "haruka") || $T(m.ally)))) continue;
              $r.push(m);
            }
            return $r;
          })(a.mobs);
        }
        if ($T(self.ally_mob(role))) {
          continue;
        }
        pos = $K(self.near_free, self, [a, ...self.pos], {ok: self.ally_ok(role, a)});
        if (!$T(pos)) {
          continue;
        }
        m = make_person(self.world, role, ...pos);
        m.ally = true;
        m.known = true;
        $n.append(a.mobs, m);
      }
      return null;
    },
    ally_ok: function (role, a) {
      const self = this;
      if ((role === "pari")) {
        return ((x, y) => (!$in($get($get(a.grid, y), x), a.opaque) && !$in($get($get(a.grid, y), x), ["door", "exit", "fence", "fence_roof", "stairs_up", "stairs_down", "torii", "hall"])));
      }
      return ((x, y) => $in($get($get(a.grid, y), x), WALKABLE));
    },
    place_companion: function () {
      const self = this;
      if (($T($getattr(self, "st", null)) && $T($getattr(self, "area", null)))) {
        self.sync_allies();
      }
      return null;
    },
    ally_follow: function (mob) {
      const self = this;
      let d, ok, prev, pos;
      d = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      if (((d <= 1) || ((d === 2) && (mob.role === "pari")))) {
        return null;
      }
      ok = self.ally_ok(mob.role, self.area);
      prev = self.prev_pos;
      if (($T(prev) && (($b.abs($sub($get(prev, 0), $get(self.pos, 0))) + $b.abs($sub($get(prev, 1), $get(self.pos, 1)))) === 1) && $T(ok(...prev)) && !($T(self.area.mob_at(...prev))) && !$eq($b.list(prev), self.pos) && (d <= 3))) {
        {
          const $301 = prev;
          const $302 = $u($301);
          mob.x = $302[0];
          mob.y = $302[1];
        }
        return null;
      }
      if (((d > 8) || !($T(self.path_step(mob, $b.tuple(self.pos), ok))))) {
        pos = $K(self.near_free, self, [self.area, ...self.pos], {ok: ok});
        if ($T(pos)) {
          {
            const $304 = pos;
            const $305 = $u($304);
            mob.x = $305[0];
            mob.y = $305[1];
          }
        }
      }
      return null;
    },
    path_step: function (mob, goal, ok, limit = 600) {
      const self = this;
      let a, start, prev, q, found, cur, dx, dy, n;
      a = self.area;
      start = [mob.x, mob.y];
      prev = $d([start, null]);
      q = deque([start]);
      found = null;
      while (($T(q) && ($b.len(prev) < limit))) {
        cur = q.popleft();
        if ((($b.abs($sub($get(cur, 0), $get(goal, 0))) + $b.abs($sub($get(cur, 1), $get(goal, 1)))) <= 1)) {
          found = cur;
          break;
        }
        for (const $306 of DIRS) {
          const $307 = $u($306);
          dx = $307[0];
          dy = $307[1];
          n = [$add($get(cur, 0), dx), $add($get(cur, 1), dy)];
          if (($in(n, prev) || !($T(a.inside(...n))) || !($T(ok(...n))) || $in(n, a.links) || $T(a.mob_at(...n)) || $eq($b.list(n), self.pos))) {
            continue;
          }
          $set(prev, n, cur);
          $n.append(q, n);
        }
      }
      if ((!$T(found) || $eq(found, start))) {
        return false;
      }
      while (!$eq($get(prev, found), start)) {
        found = $get(prev, found);
      }
      {
        const $308 = found;
        const $309 = $u($308);
        mob.x = $309[0];
        mob.y = $309[1];
      }
      return true;
    },
    rub: function () {
      const self = this;
      let st;
      if (!($T(self.ready()))) {
        return null;
      }
      st = self.st;
      if (($get(st, "pari") === "unfound")) {
        self.say("You haven't got a bottle to rub. (Yet.)", "info");
        return null;
      }
      if (($get(st, "pari") === "free")) {
        self.say("The bottle's just a bottle now. Pari's beside you, free, swinging her arms. 'I'm not going back in THERE,' she says.", "genie");
        return null;
      }
      if (($get(st, "pari") === "out")) {
        $set(st, "pari", "bottle");
        self.say("You rub the bottle. Pari waves, turns to lilac smoke, and pours herself back in. 'Call me if you need me!' says the bottle.", "genie");
      } else {
        $set(st, "pari", "out");
        self.say("You rub the bottle. FOOMP: lilac smoke, a smell of roses, and Pari, stretching. 'You called?'", "genie");
        self.flash(...self.pos, "puff");
        self.pari_first($or(self.area.site, () => "city"));
      }
      self.sound.play("spell");
      self.sync_allies();
      self.end_turn();
      return null;
    },
    pari_first: function (where) {
      const self = this;
      let key, a, x, y;
      if (!($T(self.pari_here()))) {
        return null;
      }
      key = where;
      if ((where === "city")) {
        a = self.area;
        {
          const $310 = self.pos;
          const $311 = $u($310);
          x = $311[0];
          y = $311[1];
        }
        if ($in($get($get(a.grid, y), x), ["sand", "pier"])) {
          key = "beach";
        } else if ((((32 <= x) && (x <= 54)) && (y <= 9))) {
          key = "shrine";
        } else {
          return null;
        }
      }
      if ((key === "roof")) {
        key = "school";
      }
      if (($in(key, PARI_FIRSTS) && $T(self.once(("pari_first:" + key))))) {
        self.say(fill($get(PARI_FIRSTS, key), self.world), "genie");
        self.love("pari", 3);
      }
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      let old;
      old = $getattr(self, "area", null);
      if (((old != null) && (old.kind === "city") && (area !== old))) {
        self.city_pos = $b.list(self.pos);
      }
      self.area = area;
      self.pos = $b.list(pos);
      self.prev_pos = null;
      self.settle(area);
      self.sound.play(sound);
      self.layout();
      self.save();
      self.on_arrival();
      return null;
    },
    go_outside: function () {
      const self = this;
      let sid;
      sid = self.area.site;
      if ((sid === "roof")) {
        sid = "school";
      }
      self.enter(self.get_area(["city"]), self.front_of(sid));
      return null;
    },
    front_of: function (sid) {
      const self = this;
      let _, x0, x1, side, dx;
      if ((sid === "school")) {
        return [$get(SCHOOL_DOOR, 0), ($get(SCHOOL_DOOR, 1) + 1)];
      }
      {
        const $312 = $get(SITES, sid);
        const $313 = $u($312);
        _ = $313[0];
        x0 = $313[1];
        x1 = $313[2];
        side = $313[3];
        _ = $313[4];
        _ = $313[5];
        dx = $313[6];
        _ = $313[7];
      }
      return [dx, ((side === "N") ? (NORTH_FRONT + 1) : (SOUTH_FRONT - 1))];
    },
    open_now: function (sid) {
      const self = this;
      let m, keeper;
      m = self.clock();
      if ((sid === "home")) {
        return [true, ""];
      }
      if ((sid === "school")) {
        if (((self.day_no() === SUNDAY) || !(((420 <= m) && (m < 1140))))) {
          return [false, "The school's locked. The gates are shut and there's a chain on the doors."];
        }
        return [true, ""];
      }
      if ((sid === "haruka")) {
        if (($T(self.where("hmom")) && ((480 <= m) && (m < 1260)))) {
          return [true, ""];
        }
        return [false, "The Shiomis' house is dark, and you are not going to ring that doorbell at this hour."];
      }
      if ((sid === "arcade")) {
        if (((600 <= m) && (m < 1320))) {
          return [true, ""];
        }
        return [false, "Galaxy Arcade's shutters are down. Inside, a crane game blinks to itself in the dark."];
      }
      keeper = KEEPER.get(sid);
      if (($T(keeper) && !($T(self.where(keeper))))) {
        return [false, $fmt1("%s is closed.", $get($get(SITES, sid), 0))];
      }
      return [true, ""];
    },
    enter_link: function (link, x, y) {
      const self = this;
      let sid, ok, why, area;
      sid = $get(link, 1);
      if ((self.effect() === "tall")) {
        if (((sid === "school") && $T(self.in_class()))) {
          self.say("You can't get through the door, so you crouch by the classroom window and attend from the yard. Mr. Gondo looks at you, decides he hasn't seen you, and carries on.", "info");
          $K(self.class_menu, self, [], {window: true});
          return null;
        }
        self.say("You bend double, and it's no good: you'd have to take the roof off. Until midnight, you're an outdoors person.", "info");
        self.sound.play("bump");
        return null;
      }
      {
        const $315 = self.open_now(sid);
        const $316 = $u($315);
        ok = $316[0];
        why = $316[1];
      }
      if (!$T(ok)) {
        self.say(why, "info");
        self.sound.play("bump");
        return null;
      }
      area = self.get_area(["bld", sid]);
      self.enter(area, area.start);
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, sid;
      a = self.area;
      sid = a.site;
      if ($T(sid)) {
        self.pari_first(sid);
      }
      if (((sid === "haruka") && $T(self.where("hdad")) && $T(self.once("met:hdad")))) {
        self.say("A man in reading glasses looks up from the newspaper, looks at you, and keeps looking.", "info");
      }
      if ((a.kind === "city")) {
        self.fireworks_check();
      }
      if (((sid === "school") && $T(self.in_class()) && $T(self.once("first_class_hint")))) {
        self.say("Class is on. Your desk is in the middle row of classroom 2-B: walk into it to sit down.", "info");
      }
      return null;
    },
    stairs: function (x, y) {
      const self = this;
      let dest, area;
      dest = STAIRS.get([self.area.site, [x, y]]);
      if (!$T(dest)) {
        return false;
      }
      area = self.get_area(["bld", $get(dest, 0)]);
      self.enter(area, $get(dest, 1), "stairs");
      return true;
    },
    pass_time: function (minutes, quiet = false) {
      const self = this;
      let _;
      self.interrupt = false;
      for (let $317 = 0, $317e = minutes; $317 < $317e; $317 += 1) {
        _ = $317;
        self.turn = (self.turn + 1);
        self.timers();
        if (($T(self.overlay) || $T(self.interrupt) || $T(self.st.get("ended")) || $T(self.menu))) {
          break;
        }
      }
      self.refresh_people();
      self.render();
      self.run_pending();
      return null;
    },
    end_turn: function (cost = 1) {
      const self = this;
      let a, mob;
      a = self.area;
      if ($T(self.st.get("ended"))) {
        return null;
      }
      self.half = $iadd(self.half, cost);
      while (($attr(self, "half") >= 1)) {
        self.half = (self.half - 1);
        self.turn = (self.turn + 1);
        self.timers();
        if ((($mod(self.turn, 10) === 0) && (self.area === a))) {
          self.refresh_people();
        }
      }
      if (($T(self.overlay) || (self.area !== a) || $T(self.st.get("ended")))) {
        self.render();
        self.run_pending();
        return null;
      }
      for (const $318 of $b.list(a.mobs)) {
        mob = $318;
        if (($T(self.overlay) || (self.area !== a) || $T(self.menu))) {
          break;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.ally)) {
          self.ally_follow(mob);
        } else if ((mob.role === "fan")) {
          self.fan_act(mob);
        } else if ($T(mob.roam)) {
          self.wander(mob);
        }
      }
      self.render();
      self.run_pending();
      return null;
    },
    wander: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if ((random.random() > 0.3)) {
        return null;
      }
      {
        const $319 = random.choice(DIRS);
        const $320 = $u($319);
        dx = $320[0];
        dy = $320[1];
      }
      { const $321 = $add(mob.x, dx), $322 = $add(mob.y, dy);
        x = $321;
        y = $322;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, y], a.links) && ((mob.home == null) || (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 8)))) {
        { const $323 = x, $324 = y;
          mob.x = $323;
          mob.y = $324;
        }
      }
      return null;
    },
    timers: function () {
      const self = this;
      let st, t, m, day;
      st = self.st;
      t = self.turn;
      m = self.clock();
      if ($T(st.get("ended"))) {
        return null;
      }
      if ($ge(t, THE_END)) {
        self.the_end();
        return null;
      }
      if ((m === 0)) {
        self.midnight();
      }
      day = self.day_no();
      if ((m === (7 * 60))) {
        self.morning();
      }
      if (((m === ROLL_CALL) && $T(self.school_day()))) {
        self.roll_call();
      }
      if (((day === 3) && $eq(m, $get($get(CLASS, 0), 1)) && ($get(st, "test") == null))) {
        $set(st, "test", "missed");
        self.news("You missed Thursday's maths test.");
        if (!($T(self.at_school()))) {
          self.say("Somewhere, in classroom 2-B, the maths test is being collected. Yours isn't in the pile.", "bad");
        }
      }
      if (((day === 3) && (m === 930))) {
        self.ryuji_asks();
      }
      if (((day === 5) && (m === 780) && $in($get(st, "test"), ["failed", "missed"]))) {
        self.remedial_check();
      }
      if (((day === SUNDAY) && $eq(m, $get(FESTIVAL, 0)))) {
        self.say("Up the hill, the lanterns at the shrine come on, one after another. Drums. The Star Festival has begun.", "quest");
        self.sound.play("quest");
        self.interrupt = true;
      }
      if (((day === SUNDAY) && (m === 1140) && (st.get("asked") === "yes"))) {
        self.say("It's seven. Haruka said she'd meet you at the torii.", "heart");
      }
      if (((day === SUNDAY) && ((FIREWORKS <= m) && (m < (FIREWORKS + 30))))) {
        $n.append(self.pending, ["fireworks", null]);
      }
      if (((self.effect() === "idol") && (self.area.kind === "city") && (((7 * 60) <= m) && (m < (21 * 60))) && ($mod(t, 15) === 0))) {
        self.spawn_fans();
      }
      return null;
    },
    run_pending: function () {
      const self = this;
      let kind, arg;
      while (($T(self.pending) && !$T(self.menu) && !($T(self.st.get("ended"))) && !$T(self.overlay) && !$T(self.talk))) {
        {
          const $325 = $n.pop(self.pending, 0);
          const $326 = $u($325);
          kind = $326[0];
          arg = $326[1];
        }
        if ((kind === "fireworks")) {
          self.pending = (($327) => {
            const $r = [];
            let p;
            for (const $328 of $327) {
              p = $328;
              if (!(($get(p, 0) !== "fireworks"))) continue;
              $r.push(p);
            }
            return $r;
          })(self.pending);
          self.fireworks_check();
        } else if ((kind === "after_wish")) {
          self.after_wish(arg);
        } else if ((kind === "fn")) {
          arg();
        }
      }
      return null;
    },
    next_moment: function () {
      const self = this;
      let m, marks, later;
      m = self.clock();
      marks = [0, (7 * 60), ROLL_CALL, 750, 800, 930, 1020, 1080, 1140, FIREWORKS, 1320];
      if ($T(self.school_day())) {
        marks = $iadd(marks, $add((($329) => {
          const $r = [];
          let a, b;
          for (const $330 of $329) {
            const $331 = $u($330);
            a = $331[0];
            b = $331[1];
            $r.push(a);
          }
          return $r;
        })(CLASS), (($332) => {
          const $r = [];
          let a, b;
          for (const $333 of $332) {
            const $334 = $u($333);
            a = $334[0];
            b = $334[1];
            $r.push(b);
          }
          return $r;
        })(CLASS)));
      }
      later = $b.sorted((($335) => {
        const $r = [];
        let x;
        for (const $336 of $335) {
          x = $336;
          if (!($T($mod($sub(x, m), DAY)))) continue;
          $r.push($mod($sub(x, m), DAY));
        }
        return $r;
      })(marks), null, null);
      return $max2(1, $min2(($T(later) ? $get(later, 0) : 60), (6 * 60)));
    },
    wait_menu: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.open_menu("Wait:", [["A moment", $attr(self, "wait")], ["Until something happens", $attr(self, "wait_until")], ["An hour", (() => self.wait_for_minutes(60))], ["Until morning (7 am)", $attr(self, "wait_morning")], ["Never mind", (() => null)]]);
      return null;
    },
    wait_for_minutes: function (n) {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.say("You wait.", "info");
      self.pass_time(n);
      if (!$T(self.overlay)) {
        self.say($fmt1("It's %s.", self.date_text()), "info");
      }
      return null;
    },
    wait_until: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.wait_for_minutes(self.next_moment());
      return null;
    },
    wait_morning: function () {
      const self = this;
      let n;
      if (!($T(self.ready()))) {
        return null;
      }
      n = ($modn(((7 * 60) - self.clock()), DAY) || DAY);
      self.say("You settle down to wait for morning.", "info");
      self.pass_time(n);
      if (!$T(self.overlay)) {
        self.say($fmt1("It's %s.", self.date_text()), "info");
      }
      return null;
    },
    wait: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.say("You wait.", "info");
      self.end_turn();
      return null;
    },
    midnight: function () {
      const self = this;
      let st, eff, a, k, pos;
      st = self.st;
      eff = st.get("effect");
      if ($T(eff)) {
        $set(st, "effect", null);
        self.say($fmt1("Midnight. Somewhere a clock strikes twelve, and with a small sad 'pop', you are no longer %s.", $get(EFFECT_NAMES, eff)), "genie");
        self.flash(...self.pos, "puff");
      }
      if ($T(self.has("dinars"))) {
        self.lose("dinars");
        self.say("At the stroke of midnight your sack of gold dinars sighs, and slumps, and is a sack of sand.", "genie");
      }
      if ((st.get("dinars") === "sold")) {
        $set(st, "dinars", "sand");
      }
      if ($T(st.get("camel"))) {
        {
          const $337 = $get(st, "camel");
          const $338 = $u($337);
          k = $338[0];
          pos = $338[1];
        }
        a = self.cache.get($b.tuple(k));
        if ($T(a)) {
          $n.pop(a.items, $b.tuple(pos), null);
        }
        $set(st, "camel", null);
      }
      if ((st.get("ryuji") === "lost")) {
        $set(st, "ryuji", "around");
        $set(st, "ryuji_spot", null);
        self.flags.add("ryuji_sunburnt");
        for (const $339 of self.cache.values()) {
          a = $339;
          a.mobs = (($340) => {
            const $r = [];
            let m;
            for (const $341 of $340) {
              m = $341;
              if (!((m.role !== "ryuji"))) continue;
              $r.push(m);
            }
            return $r;
          })(a.mobs);
        }
      }
      for (const $342 of self.cache.values()) {
        a = $342;
        a.mobs = (($343) => {
          const $r = [];
          let m;
          for (const $344 of $343) {
            m = $344;
            if (!((m.role !== "fan"))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
      }
      $set(st, "today", []);
      $set(st, "hover", null);
      if (((self.day_no() === 1) && ($get(st, "pin") === "fine"))) {
        $set(st, "pin", "lost");
        $K(self.learn, self, ["pin"], {quiet: true});
      }
      return null;
    },
    morning: function () {
      const self = this;
      let st, left, day;
      st = self.st;
      if ($in($get(st, "pari"), ["out", "bottle"])) {
        left = Math.max(0, (7 - self.wishes()));
        day = self.day_no();
        if (left) {
          self.say($fmt("Pari, %s: 'Good morning, master! %s to go, and %s till the Board grades me. No pressure! A little pressure.'", [(($get(st, "pari") === "out") ? "yawning" : "from inside the bottle"), ((left === 1) ? "One wish" : $fmt1("%d wishes", left)), ((day === SUNDAY) ? "today" : $fmt1("%d days", (SUNDAY - day)))]), "genie");
        } else {
          self.say("Pari: 'Good morning, master! Seven wishes granted. I'm going to pass!' She doesn't sound as happy about it as you'd think.", "genie");
        }
      }
      return null;
    },
    roll_call: function () {
      const self = this;
      if ($T(self.at_school())) {
        return null;
      }
      { const $346 = self.st, $347 = "absent"; $set($346, $347, ($get($346, $347) + 1)); }
      $set(self.st, "absent_flag", true);
      self.say("Half past eight has come and gone. In classroom 2-B, Mr. Gondo calls your name twice, and Haruka, who is class representative, marks you absent.", "bad");
      return null;
    },
    remedial_check: function () {
      const self = this;
      if (((self.area.site === "school") && (room_part(self.area, $get(self.pos, 0)) === "classroom"))) {
        return null;
      }
      self.say("One o'clock on Saturday: remedial maths, in classroom 2-B. Without you. Mr. Gondo telephones your mother.", "bad");
      $set(self.st, "test", "skipped");
      self.news("You skipped Saturday's remedial maths class.");
      return null;
    },
    ryuji_asks: function () {
      const self = this;
      let st, near;
      st = self.st;
      if ((!$in($get(st, "ryuji"), ["around"]) || $T(st.get("with_haruka")))) {
        return null;
      }
      near = ((self.area.kind === "city") && ((Math.abs(($get(self.pos, 0) - 12)) + Math.abs(($get(self.pos, 1) - 10))) <= 8));
      if ((st.get("asked") === "yes")) {
        $set(st, "ryuji", "turned_down");
        if ($T(near)) {
          self.say("At the school gate Ryuji Kurosawa steps in front of Haruka, runs a hand through his hair, and asks her to the festival. 'I'm sorry,' she says. 'I'm going with someone.' She looks over his shoulder, straight at you.", "heart");
        }
        self.news("Haruka turned Ryuji Kurosawa down for the festival. She's going with you.");
        return null;
      }
      $set(st, "ryuji", "asked");
      if ($T(near)) {
        self.say("At the school gate, Ryuji Kurosawa steps in front of Haruka, runs a hand through his hair, and asks her to the Star Festival. Half the school is watching. Haruka goes red. 'I... I'll think about it,' she says.", "bad");
      }
      self.news("Ryuji Kurosawa asked Haruka to the festival. She said she'd think about it.");
      $K(self.learn, self, ["ryuji"], {quiet: true});
      return null;
    },
    can_stand: function (x, y) {
      const self = this;
      let t;
      t = $get($get(self.area.grid, y), x);
      if ($in(t, WALKABLE)) {
        return true;
      }
      return ((self.effect() === "carpet") && $in(t, WATER));
    },
    move: function (dx, dy) {
      const self = this;
      let before, r, cost;
      if (!($T(self.ready()))) {
        return null;
      }
      before = $b.list(self.pos);
      r = self.step(dx, dy);
      if ((r === "moved")) {
        self.prev_pos = before;
        cost = 1;
        if ((self.area.kind === "city")) {
          cost = ((self.effect() === "carpet") ? 0.25 : 0.5);
        }
        self.end_turn(cost);
      } else if ((r === "turn")) {
        self.end_turn();
      }
      return null;
    },
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, keeper;
      a = self.area;
      { const $349 = $add($get(self.pos, 0), dx), $350 = $add($get(self.pos, 1), dy);
        x = $349;
        y = $350;
      }
      if (!($T(a.inside(x, y)))) {
        if ((a.kind === "inside")) {
          self.go_outside();
        } else {
          self.bump();
        }
        return "done";
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        return self.bump_mob(mob, x, y);
      }
      t = $get($get(a.grid, y), x);
      link = a.links.get([x, y]);
      if ($T(link)) {
        self.enter_link(link, x, y);
        return "done";
      }
      if ((t === "stairs_up" || t === "stairs_down")) {
        if ($T(self.stairs(x, y))) {
          return "done";
        }
      }
      if ((t === "counter")) {
        keeper = $or(a.mob_at($add(x, dx), $add(y, dy)), () => self.keeper_near());
        if (($T(keeper) && $T(keeper.role))) {
          self.start_talk(keeper);
          return "done";
        }
      }
      if (!($T(self.can_stand(x, y)))) {
        self.touch(t, x, y);
        return "done";
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return "done";
      }
      if ($in([x, y], a.items)) {
        self.pick_up(x, y);
        return "turn";
      }
      if ((a.kind === "city")) {
        if ((t === "sand" || t === "pier")) {
          self.pari_first("city");
        } else if ((t === "torii" || t === "stone")) {
          self.pari_first("city");
        }
      }
      return "moved";
    },
    keeper_near: function () {
      const self = this;
      let a, k, m;
      a = self.area;
      k = KEEPER.get(a.site);
      for (const $351 of a.mobs) {
        m = $351;
        if (($T(m.role) && ($eq(m.role, k) || $n.startswith(m.role, "yatai")) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3))) {
          return m;
        }
      }
      return null;
    },
    bump_mob: function (mob, x, y) {
      const self = this;
      if ($T(mob.ally)) {
        if ($T(self.can_swap(x, y))) {
          { const $352 = $get(self.pos, 0), $353 = $get(self.pos, 1), $354 = [x, y];
            mob.x = $352;
            mob.y = $353;
            self.pos = $354;
          }
          return "moved";
        }
        self.start_talk(mob);
        return "done";
      }
      if ((mob.role === "fan")) {
        self.mobbed(mob);
        return "turn";
      }
      self.start_talk(mob);
      return "done";
    },
    can_swap: function (x, y) {
      const self = this;
      let a, px, py, here;
      a = self.area;
      {
        const $355 = self.pos;
        const $356 = $u($355);
        px = $356[0];
        py = $356[1];
      }
      here = $get($get(a.grid, py), px);
      return $and(self.can_stand(x, y), () => ($in(here, WALKABLE) && (!(here === "exit" || here === "stairs_up" || here === "stairs_down") && !$in([x, y], a.links))));
    },
    can_pass: function (mob) {
      const self = this;
      let a, px, py, here;
      a = self.area;
      {
        const $357 = self.pos;
        const $358 = $u($357);
        px = $358[0];
        py = $358[1];
      }
      if (((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) !== 1) || (mob.role === "fan"))) {
        return false;
      }
      if ($eq(a.spots.get("@"), [mob.x, mob.y])) {
        return false;
      }
      here = $get($get(a.grid, py), px);
      return $and(self.can_stand(mob.x, mob.y), () => ($in(here, WALKABLE) && (!(here === "stairs_up" || here === "stairs_down") && !$in([px, py], a.links))));
    },
    pass_by: function (mob) {
      const self = this;
      let a, x, y;
      self.end_talk();
      a = self.area;
      { const $359 = mob.x, $360 = mob.y;
        x = $359;
        y = $360;
      }
      { const $361 = $get(self.pos, 0), $362 = $get(self.pos, 1), $363 = [x, y];
        mob.x = $361;
        mob.y = $362;
        self.pos = $363;
      }
      self.say($fmt1("%s steps aside, and you squeeze past.", self.speaker(mob)), "info");
      if (($get($get(a.grid, y), x) === "exit")) {
        self.go_outside();
        return null;
      }
      self.end_turn();
      return null;
    },
    bump: function () {
      const self = this;
      self.say("Blocked.", "info");
      self.sound.play("bump");
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, sid, m;
      a = self.area;
      sid = a.site;
      if ((t === "mydesk")) {
        self.class_menu();
      } else if ((t === "studytable")) {
        self.study();
      } else if (((t === "bed") && (sid === "home"))) {
        self.sleep();
      } else if ((t === "bed")) {
        self.say("That's not your bed.", "info");
      } else if ((t === "pcdesk")) {
        self.browse();
      } else if ((t === "tv")) {
        self.watch_tv();
      } else if ((t === "crane")) {
        self.crane();
      } else if ((t === "arcade_cab")) {
        self.say("You play a round of Galactic Bento Defender. You defend eleven bentos. It's a personal best.", "info");
        if (($T(self.pari_here()) && $T(self.once("pari:arcade_game")))) {
          self.say("Pari, watching over your shoulder, screams every time a bento is lost.", "genie");
          self.love("pari", 1);
        }
        self.pass_time(10);
      } else if ((t === "mic" || t === "screen")) {
        self.sing();
      } else if ((t === "mirror")) {
        self.say($fmt("In the mirror: you, %s. Style %d. %s", [EFFECT_NAMES.get(self.effect(), "as you are"), self.stat("Style"), ($in("haircut", $get(self.st, "once")) ? "Rio's work shows." : "Rio, behind you, winces professionally.")]), "info");
      } else if ((t === "barber" || t === "clothes")) {
        m = self.keeper_near();
        if ($T(m)) {
          self.start_talk(m);
        } else {
          self.bump();
        }
      } else if (((t === "sink") && (sid === "ramen"))) {
        self.say("Ask Mr. Mori for WORK first.", "info");
      } else if ((t === "offering")) {
        self.pray();
      } else if ((t === "bamboo")) {
        self.tanzaku();
      } else if ((t === "sacred_tree")) {
        self.reach_tree();
      } else if ((t === "vending")) {
        self.vending();
      } else if ((t === "binoculars")) {
        self.binoculars();
      } else if ((t === "stall" || t === "stall_open")) {
        m = a.mob_at(x, (y + 1));
        if (($T(m) && $T(m.role))) {
          self.start_talk(m);
        } else if ((t === "stall")) {
          self.say("A festival stall, shuttered and waiting for Sunday.", "info");
        } else {
          self.bump();
        }
      } else if (((t === "bookcase") && (sid === "school"))) {
        self.read_guide();
      } else if (((t === "bookcase") && (sid === "home"))) {
        self.say("Your manga shelf. 'Magical Girl Ultra-Delta', volumes one to thirty-one. Volume nineteen is the one where she wishes to be human. You don't think about why you kept that one at the front.", "info");
      } else if ((t === "bookcase")) {
        self.say("Books, floor to ceiling.", "info");
      } else if ((t === "lockers")) {
        self.say("Shoe lockers. You check yours. No love letter. There's never a love letter.", "info");
      } else if ((((t === "fridge") && (sid === "konbini")) || (t === "shelf" || t === "magazines"))) {
        m = self.keeper_near();
        if (($T(m) && (m.role === "clerk"))) {
          self.buy_menu(m);
        } else {
          self.say("Shelves of snacks, drinks and magazines.", "info");
        }
      } else if ((t === "fridge")) {
        self.say("Mum's fridge: barley tea, and something labelled DEADLINE FOOD, DO NOT TOUCH.", "info");
      } else if ((t === "glasscase")) {
        self.say(("Behind the glass, a brass oil lamp, very old, very polished." + ($T(self.pari_here()) ? " Pari, beside you, shudders. 'Lamp people. SNOBS.'" : "")), "info");
      } else if ((t === "flowerpots")) {
        m = self.keeper_near();
        if (($T(m) && (m.role === "kaoru"))) {
          self.buy_menu(m);
        } else {
          self.say("Buckets of flowers: sunflowers, lilies, roses.", "info");
        }
      } else if ((t === "blackboard")) {
        self.say("On the blackboard, in Mr. Gondo's huge handwriting: MATHS TEST THURSDAY. NO EXCUSES. NONE.", "info");
      } else if ((t === "pond" || t === "sea")) {
        self.say(((self.effect() !== "carpet") ? "Water. You'd need to fly." : "Water."), "info");
      } else if ((t === "hall")) {
        self.say("The shrine hall, dark and smelling of cedar. The offering box is in front of it.", "info");
      } else if ((t === "counter")) {
        self.say("A counter. Nobody's behind it.", "info");
      } else if ((t === "door")) {
        self.bump();
      } else {
        self.bump();
      }
      return null;
    },
    pick_up: function (x, y) {
      const self = this;
      let a, what;
      a = self.area;
      what = $get(a.items, [x, y]);
      if ((what === "bottle")) {
        $del(a.items, [x, y]);
        self.find_bottle();
      } else if ((what === "sack")) {
        $del(a.items, [x, y]);
        self.gain("dinars");
        self.say("You heave the sack of dinars onto your shoulder. It weighs as much as a small dog.", "info");
      } else if ((what === "camel")) {
        self.say("A whole roast camel, on a silver platter. You can't carry a camel. Nobody can carry a camel.", "info");
      } else {
        $del(a.items, [x, y]);
        self.gain(what);
        self.say($fmt1("You pick up %s.", ITEM_TEXT.get(what, what)), "info");
      }
      return null;
    },
    find_bottle: function () {
      const self = this;
      let st;
      st = self.st;
      $set(st, "pari", "out");
      self.sound.play("spell");
      self.flash(...self.pos, "puff");
      $K(self.learn, self, ["board"], {quiet: true});
      self.sync_allies();
      self.story("THE BOTTLE\n\nYou pick up the bottle. It's warm, which is strange, and humming, which is stranger. There's writing on the gold stopper, in a script you don't know. You rub the sand off it with your thumb.\n\nThe stopper pops out by itself.\n\nLilac smoke pours out of the bottle, far more than could ever have fitted in it, and smells of roses, and twists itself into a girl: a girl with sea-green hair and gold bangles and no legs to speak of, only smoke, who stretches, and yawns, and looks at you with enormous violet eyes.\n\n'OH,' she says. 'Oh, finally. Do you know how long I've been in there? Since 1793! Hello! I'm Pari! I'm your genie! Well, an apprentice genie. Second class. Nearly first.'\n\nYou open your mouth. Nothing comes out.\n\n'I have to grant seven wishes,' she goes on, 'by the seventh night of the seventh month, or the Lamp Board seals me up for another thousand years, so no pressure, but: what's the date?'\n\n'The... first of July.'\n\nPari goes pale lilac. 'SIX DAYS?'\n\nShe recovers. She smiles at you: the brightest, most hopeful smile you have ever been given by anyone.\n\n'Well, Master. What do you wish for?'\n\n(F makes a wish; Pari grants it, as she hears it. T talks to her. R rubs the bottle, to send her in or call her out. School starts at half past eight.)");
      self.say("Pari, your genie, floats at your shoulder. (F: wish. T: talk to her. R: the bottle.)", "genie");
      return null;
    },
    search: function () {
      const self = this;
      let a, x, y, near, st, p;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $365 = self.pos;
        const $366 = $u($365);
        x = $366[0];
        y = $366[1];
      }
      near = (($367) => {
        const $r = [];
        let dx, dy;
        for (const $368 of $367) {
          const $369 = $u($368);
          dx = $369[0];
          dy = $369[1];
          if (!($T(a.inside($add(x, dx), $add(y, dy))))) continue;
          $r.push([$add(x, dx), $add(y, dy)]);
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      st = self.st;
      for (const $370 of near) {
        p = $370;
        if ($in(p, a.items)) {
          self.pick_up(...p);
          self.end_turn();
          return null;
        }
      }
      if ((a.kind === "city")) {
        if ((($371) => {
          let q;
          for (const $372 of $371) {
            q = $372;
            if (($get($get(a.grid, $get(q, 1)), $get(q, 0)) === "pond")) return true;
          }
          return false;
        })(near)) {
          self.say("You roll up your sleeves and feel about in the pond. Ducks watch you with interest.", "info");
          self.pass_time(15);
          if ((($get(st, "pin") === "lost") && ($get(self.world, "pin") === "pond"))) {
            self.found_pin("Your fingers close on something small and cold in the mud: a little silver star.");
          } else {
            self.say("You find a bottle cap, a duck feather and a 1987 ten-yen coin.", "info");
          }
          return null;
        }
        if (($in($b.tuple($get(CITY_SPOTS, "daifuku")), near) || (($373) => {
          let m;
          for (const $374 of $373) {
            m = $374;
            if (!$in([m.x, m.y], near)) continue;
            if ((m.role === "daifuku")) return true;
          }
          return false;
        })(a.mobs))) {
          self.daifuku_box();
          return null;
        }
        if (($get($get(a.grid, y), x) === "sand")) {
          self.say("You dig in the sand. Shells, a ramune marble, and no more bottles.", "info");
          self.end_turn();
          return null;
        }
      }
      self.say("You look around carefully. Nothing you didn't see already.", "info");
      self.end_turn();
      return null;
    },
    daifuku_box: function () {
      const self = this;
      let st;
      st = self.st;
      if ((($get(st, "pin") === "lost") && ($get(self.world, "pin") === "alley"))) {
        if ($in("fed:daifuku", $get(st, "once"))) {
          self.found_pin("Daifuku watches you with a full belly and no objections as you reach into her box. Among the bottle caps and foil: a little silver star.");
          return null;
        }
        self.say("You reach for the cardboard box behind SunnyMart. Daifuku, who weighs as much as a bag of rice, puts one paw on your hand and her claws in your patience. Something in the box glints. She is not moving.", "bad");
        self.learn("pin_alley");
      } else if ($in("fed:daifuku", $get(st, "once"))) {
        self.daifuku_tip();
      } else {
        self.say("Daifuku's box: bottle caps, sweet wrappers, a policeman's whistle. Daifuku watches you without love.", "info");
      }
      self.end_turn();
      return null;
    },
    daifuku_tip: function () {
      const self = this;
      let st, where, talks;
      { const $375 = self.st, $376 = $get(self.world, "pin");
        st = $375;
        where = $376;
      }
      self.say("Her box is unguarded: bottle caps, foil, a policeman's whistle. No silver star.", "info");
      if (($get(st, "pin") !== "lost")) {
        return null;
      }
      talks = (self.effect() === "cats");
      if ((where === "nest")) {
        self.say(($T(talks) ? "'The crow's got your shiny,' Daifuku says, licking mayo off a paw. 'In his nest, in the big tree at the shrine. He'd sell his own mother for tuna.'" : "Then she gets up, stretches, and stares hard up the hill, towards the shrine, where a crow is screaming about something."), ($T(talks) ? "talk" : "info"));
        self.learn("pin_nest");
        self.learn("crow");
      } else {
        self.say(($T(talks) ? "'Your girl dropped her shiny in the park pond on Monday,' Daifuku says, licking mayo off a paw. 'The ducks saw. Ducks are idiots.'" : "Then she gets up, stretches, and stares hard across the road, towards the park and its pond."), ($T(talks) ? "talk" : "info"));
        self.learn("pin_pond");
      }
      return null;
    },
    found_pin: function (text) {
      const self = this;
      self.say(text, "good");
      self.gain("hairpin");
      $set(self.st, "pin", "have");
      self.say("(You have Haruka's hairpin. Give it back to her: U, beside her.)", "quest");
      self.end_turn();
      return null;
    },
    reach_tree: function () {
      const self = this;
      let st;
      st = self.st;
      if ((self.effect() === "tall")) {
        if ((($get(st, "pin") === "lost") && ($get(self.world, "pin") === "nest"))) {
          self.found_pin("Three metres tall, you're eye to eye with the crow's nest. The crow screams at you. In among the twigs and the foil: a little silver star.");
        } else {
          self.say("Eye to eye with the crow's nest: twigs, foil, a bottle cap and one very angry crow.", "info");
          self.end_turn();
        }
        return null;
      }
      self.say("The sacred camphor tree, eight hundred years old, with a straw rope round its trunk. There's a crow's nest high in the branches, far out of reach.", "info");
      return null;
    },
    buy_menu: function (mob) {
      const self = this;
      let stock, items, what, price;
      stock = SHOP.get(mob.role);
      if (!$T(stock)) {
        self.npc_say(mob, "We don't sell anything here.");
        return null;
      }
      items = [];
      for (const $377 of stock) {
        const $378 = $u($377);
        what = $378[0];
        price = $378[1];
        $n.append(items, [$fmt("%s (¥%d)", [what, price]), (($w, $pr) => ((w = $w, pr = $pr) => self.buy(mob, w, pr)))(what, price)]);
      }
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu($fmt1("Buy (you have ¥%d):", $get(self.p, "yen")), items);
      return null;
    },
    buy: function (mob, what, price) {
      const self = this;
      if (!($T(self.spend(price)))) {
        return null;
      }
      if ((what === "parfait")) {
        self.parfait();
        return null;
      }
      self.gain(what);
      self.say($fmt1("You buy %s.", ITEM_TEXT.get(what, what)), "info");
      if (((what === "melon bread") && (self.effect() === "idol") && (mob.role === "clerk"))) {
      }
      return null;
    },
    parfait: function () {
      const self = this;
      self.say("A strawberry parfait arrives: a tower of cream, wafers and strawberries, with two spoons.", "info");
      if (($T(self.ally_mob("pari")) || ($get(self.st, "pari") === "free"))) {
        self.say("Pari eats it. All of it. In four seconds. 'It's like eating a CLOUD,' she whispers.", "genie");
        if ($T(self.once("pari:parfait"))) {
          self.love("pari", 5);
        }
      } else {
        self.say("You eat it, with one spoon, alone. The Master looks at the other spoon, then at you, sadly.", "info");
      }
      self.pass_time(15);
      return null;
    },
    vending: function () {
      const self = this;
      if (!($T(self.spend(120)))) {
        return null;
      }
      self.gain("ramune");
      self.say("Clunk. A ramune.", "info");
      if (($T(self.pari_here()) && $T(self.once("pari:vending")))) {
        self.say("Pari stares at the vending machine. 'You give it a coin, and it gives you a bottle, and nobody wishes for anything? Master, this is the best machine in the world.'", "genie");
        self.love("pari", 2);
      }
      self.end_turn();
      return null;
    },
    crane: function () {
      const self = this;
      let good, target, r;
      if (($get(self.st, "plush") >= 3)) {
        self.say("The crane game is empty: you've won every cat in it. Dai would be proud. Dai IS proud, somewhere.", "info");
        return null;
      }
      if (!($T(self.spend(100)))) {
        return null;
      }
      good = ($get(self.p, "club") === "Games");
      target = ($T(good) ? 12 : (4 + Math.floor(self.stat("Smarts") / 4)));
      r = random.randint(1, 20);
      self.say($fmt("(Crane: %d against %d: %s)", [r, target, ((r <= target) ? "yes" : "no")]), "roll");
      if ((r <= target)) {
        { const $379 = self.st, $380 = "plush"; $set($379, $380, ($get($379, $380) + 1)); }
        self.gain("cat plush");
        self.say("The claw comes down, grips, lifts, wobbles, and drops an enormously fat plush cat into the chute. You've won!", "good");
      } else {
        self.say("The claw comes down, strokes the plush cat gently on the head, and goes home empty. ¥100 gone.", "info");
      }
      self.end_turn();
      return null;
    },
    sing: function () {
      const self = this;
      let m;
      if (!($T(self.done_today("karaoke_paid")))) {
        m = (($381) => {
          let m;
          for (const $382 of $381) {
            m = $382;
            if (!((m.role === "kclerk"))) continue;
            return m;
          }
          return null;
        })(self.area.mobs);
        if ($T(m)) {
          self.npc_say(m, "Room's five hundred yen. Ask to SING at the counter.");
        } else {
          self.say("The screen's off.", "info");
        }
        return null;
      }
      $n.remove($get(self.st, "today"), "karaoke_paid");
      self.say("You sing 'Starlight Confession (Ultra-Delta Opening Theme)'. Badly. Then again, less badly. By the third time you're shouting the chorus with your eyes shut.", "info");
      if (($get(self.st, "karaoke") < 3)) {
        { const $383 = self.st, $384 = "karaoke"; $set($383, $384, ($get($383, $384) + 1)); }
        { const $385 = $get(self.p, "stats"), $386 = "Nerve"; $set($385, $386, ($get($385, $386) + 1)); }
        self.say("(Nerve +1.)", "good");
      }
      if (($T(self.pari_here()) && $T(self.once("pari:sing")))) {
        self.say("Pari sings with you: a song in a language nobody has spoken for nine hundred years, to the tune of the Ultra-Delta theme. It's beautiful. The clerk weeps.", "genie");
        self.love("pari", 5);
      }
      self.pass_time(30);
      return null;
    },
    binoculars: function () {
      const self = this;
      if ($T(self.night())) {
        self.say("Through the coin binoculars: the summer sky. Vega, bright and blue. Altair, across the river of stars. And down in the bay, the lights of the fishing boats.", "info");
      } else {
        self.say("Through the coin binoculars: the bay, the fishing boats, a gull eating something it shouldn't.", "info");
      }
      self.end_turn();
      return null;
    },
    pray: function () {
      const self = this;
      if (!($T(self.spend(5)))) {
        return null;
      }
      self.say("You throw five yen in the offering box (go-en: good fortune in love), ring the bell, clap twice, and bow.", "info");
      if ($T(self.once("prayed"))) {
        { const $387 = $get(self.p, "stats"), $388 = "Nerve"; $set($387, $388, ($get($387, $388) + 1)); }
        self.say("You feel a little braver. Probably the walk up the hill. (Nerve +1.)", "good");
      }
      if (($T(self.pari_here()) && $T(self.once("pari:pray")))) {
        self.say("Pari bows beside you, and claps, a beat late. 'I asked them to look after you,' she whispers. 'Your gods. In case I can't.'", "genie");
        self.love("pari", 2);
      }
      self.end_turn();
      return null;
    },
    tanzaku: function () {
      const self = this;
      let items;
      if ($T(self.st.get("tanzaku"))) {
        self.say($fmt1("Your tanzaku is on the bamboo, among a hundred others, turning in the wind: \"%s\"", $get(TANZAKU, $get(self.st, "tanzaku"))), "info");
        return null;
      }
      items = (($389) => {
        const $r = [];
        let k;
        for (const $390 of $389) {
          k = $390;
          $r.push([$get(TANZAKU, k), (($k) => ((k = $k) => self.write_tanzaku(k)))(k)]);
        }
        return $r;
      })(TANZAKU);
      $n.append(items, ["Not yet", (() => null)]);
      self.open_menu("You take a strip of coloured paper and a pen. What do you write?", items);
      return null;
    },
    write_tanzaku: function (k) {
      const self = this;
      $set(self.st, "tanzaku", k);
      self.say($fmt1("You write \"%s\" on a pink tanzaku and tie it to the bamboo, as high as you can reach.", $get(TANZAKU, k)), "info");
      if (((k === "pari") && $T(self.pari_here()))) {
        self.say("Pari reads it over your shoulder. She goes very still. 'You wished for ME?' she says. 'Nobody's ever wished for me.' Her smoke is pink to the tip.", "genie");
        self.love("pari", 6);
      } else if (((k === "haruka") && $T(self.pari_here()))) {
        self.say("Pari reads it over your shoulder, and smiles, and says nothing at all, which isn't like her.", "genie");
      }
      self.end_turn();
      return null;
    },
    read_guide: function () {
      const self = this;
      let a;
      a = self.area;
      if ((room_part(a, $get(self.pos, 0)) !== "library")) {
        self.say("Books.", "info");
        return null;
      }
      self.say("'The Djinn: A Field Guide' (1911), third shelf. 'The djinn grants what is SAID, and never what is meant. ... The djinn may be bound to seven wishes and a reckoning, after the old Board. ... A master who spends a wish to set his djinn free makes her as one of us: mortal, and her own. It is not recorded that any master ever did so.'", "info");
      self.learn("djinn");
      self.learn("free");
      $set(self.st, "free_known", $or($get(self.st, "free_known"), () => $in("pari_wish", self.clues)));
      self.end_turn();
      return null;
    },
    study: function () {
      const self = this;
      let a, st, h;
      a = self.area;
      if ((a.site !== "school")) {
        self.say("A table.", "info");
        return null;
      }
      st = self.st;
      self.say("You open your maths book and study for half an hour. Quadratics swim in front of your eyes and, slowly, hold still.", "info");
      $set(st, "study", Math.min(6, ($get(st, "study") + 1)));
      h = (($391) => {
        let m;
        for (const $392 of $391) {
          m = $392;
          if (!((m.role === "haruka"))) continue;
          return m;
        }
        return null;
      })(a.mobs);
      if (($T(h) && (($b.abs($sub(h.x, $get(self.pos, 0))) + $b.abs($sub(h.y, $get(self.pos, 1)))) <= 4) && $T(self.today("study:haruka")))) {
        self.say("Haruka, across the table, slides her notes over to you without a word, and points at the bit you're stuck on. Her hair falls across the page. You understand nothing for a minute, and then, suddenly, everything.", "heart");
        $set(st, "study", Math.min(6, ($get(st, "study") + 1)));
        self.love("haruka", 3);
      }
      self.pass_time(30);
      return null;
    },
    sleep: function () {
      const self = this;
      let m, n;
      m = self.clock();
      if ((((5 * 60) <= m) && (m < (20 * 60)))) {
        self.say("It's too early to sleep. (After eight.)", "info");
        return null;
      }
      if (((self.day_no() === SUNDAY) && (m >= (20 * 60)))) {
        self.say("Sleep, tonight? On TANABATA? Not a chance.", "info");
        return null;
      }
      n = $modn((((6 * 60) + 30) - m), DAY);
      self.say($fmt1("You get into bed. %s", ($T(self.pari_here()) ? "Pari curls up at the end of it, like a cat made of smoke, and hums something very old." : "The bottle hums on your desk.")), "info");
      self.pass_time(n);
      if (!$T(self.overlay)) {
        self.say($fmt1("You wake. %s.", self.date_text()), "info");
      }
      return null;
    },
    browse: function () {
      const self = this;
      let hints;
      hints = ["You search 'my genie misunderstands everything help'. One result: a forum post from 1998 that just says 'say exactly what you mean, and even then'.", "You read a thread called 'Rival asked my crush to the festival first, what do'. Top answer: 'ask her before he does lol'.", "You read about Tanabata. The Weaver and the Cowherd were only parted because they loved each other too much to work. You find this very relatable.", "You look up 'how to talk to girls'. The first result is a video of a man talking to a cat. You watch all of it.", "You read about djinn. Every story ends the same way: the master wastes his last wish. In one story, he doesn't."];
      self.say(("You check the computer. " + $get(hints, $mod(self.day_no(), $b.len(hints)))), "info");
      self.pass_time(15);
      return null;
    },
    watch_tv: function () {
      const self = this;
      self.say($fmt1("On TV: the weather (hot), the news (a boy in Hoshimizu was seen %s), and a drama in which a man confesses to a woman at a fireworks display.", EFFECT_NAMES.get(self.effect(), "doing nothing unusual")), "info");
      if (($T(self.pari_here()) && $T(self.once("pari_first:tv")))) {
        self.say("Pari watches with her nose an inch from the screen. 'The MAGIC GLASS!' She doesn't move for the whole drama. When the woman says yes, Pari cries.", "genie");
        self.love("pari", 3);
      }
      self.pass_time(30);
      return null;
    },
    use_menu: function () {
      const self = this;
      let items, near, what, pm, m;
      if (!($T(self.ready()))) {
        return null;
      }
      items = [];
      near = (($393) => {
        const $r = [];
        let m;
        for (const $394 of $393) {
          m = $394;
          if (!(($T(m.role) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) === 1)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if (($T(self.pari_here()) && !((($395) => {
        let m;
        for (const $396 of $395) {
          m = $396;
          if ((m.role === "pari")) return true;
        }
        return false;
      })(near)))) {
        pm = self.ally_mob("pari");
        if (($T(pm) && (($b.abs($sub(pm.x, $get(self.pos, 0))) + $b.abs($sub(pm.y, $get(self.pos, 1)))) <= 2))) {
          $n.append(near, pm);
        }
      }
      for (const $397 of $b.sorted(new $S($get(self.p, "items")), null, null)) {
        what = $397;
        for (const $398 of near) {
          m = $398;
          if ($T(self.wants(m, what))) {
            $n.append(items, [$fmt("Give %s to %s", [what, self.speaker(m)]), (($w, $m) => ((w = $w, m = $m) => self.give(m, w)))(what, m)]);
          }
        }
      }
      for (const $399 of $b.sorted(new $S($get(self.p, "items")), null, null)) {
        what = $399;
        if ((what === "melon bread" || what === "takoyaki" || what === "tuna onigiri" || what === "ramune" || what === "dates")) {
          $n.append(items, [$fmt1("Eat the %s yourself", what), (($w) => ((w = $w) => self.eat(w)))(what)]);
        }
        if ((what === "star chart")) {
          $n.append(items, ["Look at the star chart", (() => self.say("The summer sky in silver ink: Vega, Altair, Deneb, the Summer Triangle across the Milky Way.", "info"))]);
        }
      }
      if ($in($get(self.st, "pari"), ["out", "bottle"])) {
        $n.append(items, ["Look at the bottle", (() => self.say($fmt1("Blue glass, a gold stopper, writing nobody can read. It hums when you hold it. %d of 7 wishes granted.", self.wishes()), "info"))]);
      }
      if (!$T(items)) {
        self.say($fmt1("You've nothing to use. (You have ¥%d.)", $get(self.p, "yen")), "info");
        return null;
      }
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    wants: function (m, what) {
      const self = this;
      let r;
      r = m.role;
      if ((what === "hairpin")) {
        return (r === "haruka");
      }
      if ($in(r, GIFT_LIKES)) {
        return ($in(what, $get(GIFT_LIKES, r)) || $in(what, ITEM_TEXT));
      }
      if ((what === "tuna onigiri")) {
        return (r === "crow" || r === "daifuku" || r === "dai" || r === "mikan" || r === "kuro");
      }
      if ((what === "manga")) {
        return (r === "dai");
      }
      if ((what === "dinars")) {
        return (r === "kuramoto");
      }
      return ((r === "dai" || r === "emi" || r === "mom") && (what === "melon bread" || what === "takoyaki" || what === "sunflower" || what === "dates"));
    },
    give: function (m, what) {
      const self = this;
      let r, key, n, like, text;
      r = m.role;
      self.lose(what);
      if ((what === "hairpin")) {
        self.return_pin(m);
        return null;
      }
      if ((what === "dinars")) {
        self.lose("dinars");
        self.gain("dinars");
        self.sell_dinars(m);
        return null;
      }
      if ((r === "crow")) {
        self.say("You hold out the onigiri. The crow looks at it, looks at you, and drops onto the path to take it.", "info");
        if ((($get(self.st, "pin") === "lost") && ($get(self.world, "pin") === "nest"))) {
          self.say("Then, with enormous dignity, he flaps up to his nest, and comes back with something in his beak, and drops it at your feet: a fair trade.", "info");
          self.found_pin("A little silver star.");
          return null;
        }
        self.end_turn();
        return null;
      }
      if ($in(r, CATS)) {
        if ((r === "daifuku")) {
          $n.append($get(self.st, "once"), "fed:daifuku");
          self.say("Daifuku eats the onigiri in three bites, and rolls over, and is a different cat entirely: soft, affectionate, and asleep.", "info");
          if ((($get(self.st, "pin") === "lost") && ($get(self.world, "pin") === "alley"))) {
            self.found_pin("Her box is unguarded. Among the bottle caps and foil: a little silver star.");
            return null;
          }
          self.daifuku_tip();
        } else {
          self.say("The cat eats it, and allows you to exist.", "info");
        }
        self.end_turn();
        return null;
      }
      if ($in(r, GIFT_LIKES)) {
        key = $fmt("%s:%s", [r, what]);
        n = $get(self.st, "gifts").get(key, 0);
        $set($get(self.st, "gifts"), key, (n + 1));
        like = $get(GIFT_LIKES, r).get(what, 0);
        if ((like > 0)) {
          like = ((n === 0) ? like : ((n === 1) ? Math.max(1, Math.floor(like / 2)) : ((n < 4) ? 1 : 0)));
        }
        text = $or(GIFT_TEXT.get([r, what]), () => $fmt1("%s takes it. 'For me? Thank you.'", self.speaker(m)));
        self.say(fill(text, self.world), ((like > 0) ? "heart" : "talk"));
        if (($T(n) && (like >= 0))) {
          self.say($fmt1("(Another one. %s smiles, but it isn't news any more.)", self.speaker(m)), "info");
        }
        self.love(r, like);
      } else if ((r === "dai")) {
        self.say("Dai takes it with both hands, like a diploma. 'Bro. BRO.' He bows. You're closer than brothers. You always were.", "talk");
      } else {
        self.say($fmt1("%s takes it. 'Oh! For me? How kind.'", self.speaker(m)), "talk");
      }
      self.end_turn();
      return null;
    },
    eat: function (what) {
      const self = this;
      self.lose(what);
      self.say($d(["melon bread", "Warm, crisp, sweet. You see why she likes it.", "takoyaki", "Too hot. You eat it anyway, crying.", "tuna onigiri", "Tuna-mayo. A classic.", "ramune", "You push the marble in, and it fizzes over your hand. Summer in a bottle.", "dates", "Sweet as honey. You eat four, and feel like a caliph."]).get(what, "You eat it."), "info");
      self.end_turn();
      return null;
    },
    sell_dinars: function (m) {
      const self = this;
      let st;
      st = self.st;
      self.lose("dinars");
      $set(st, "dinars", "sold");
      { const $400 = self.p, $401 = "yen"; $set($400, $401, ($get($400, $401) + 20000)); }
      self.npc_say(m, "Abbasid dinars. Real ones. Where did a boy get... No. Don't tell me. Twenty thousand yen, and I never saw you.");
      self.say($fmt1("(You have ¥%d.)", $get(self.p, "yen")), "good");
      self.end_turn();
      return null;
    },
    return_pin: function (m) {
      const self = this;
      let st;
      st = self.st;
      $set(st, "pin", "returned");
      self.say(fill("You hold out your hand. In it is a little silver star.\nHaruka stares at it. Then at you. Then her eyes fill up, all at once, and she takes it very carefully, as if it might fly away, and puts it in her hair.\n'Where did you... how did you...' She laughs, wetly. 'Thank you, {me}-kun. Thank you. You don't know what it... thank you.'", self.world), "heart");
      self.love("haruka", 15);
      $set(m.talk, "gran", $get(ROLE_EXTRA, "gran"));
      self.end_turn();
      return null;
    },
    hear: function (text) {
      const self = this;
      let words, skip, w;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      skip = new $S(["BYE", "THE", "AND", "YOU", "LOVE", "SHINY", "OUT", "WAS", "BRO", "TOO", "VERY", "SAY", "WITH", "CAW", "SIX", "MINE", "TALKS", "OPEN", "BY", "THEMSELVES", "FUNNY", "EVERYONE", "HELLO", "GO", "DAYS", "LOOK", "ME", "HER", "ONLY", "AWFUL", "LOVES", "SPOTLIGHT", "IDOL", "FACE", "HAVE", "NOT", "MEANT", "CLOUD", "THAT", "SALE", "LIKES", "HATES", "ARE", "FIRST", "SECRET", "GLOW", "SING"]);
      self.heard = [];
      for (const $402 of words) {
        w = $402;
        w = re.sub("'S?$", "", w);
        if ((!$in(w, skip) && !$in(w, self.heard))) {
          $n.append(self.heard, w);
        }
      }
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if (($in(mob.role, FIXED_NAMES) && ($T(mob.known) || $in(mob.role, ANIMALS)))) {
        return cap($get($get($get(self.world, "people"), mob.role), "name"));
      }
      return cap(mob.title);
    },
    npc_say: function (mob, text) {
      const self = this;
      text = fill(text, self.world);
      self.say($fmt("%s: %s", [self.speaker(mob), text]), ((mob.role === "pari") ? "genie" : "talk"));
      self.hear(text);
      return null;
    },
    talk_near: function () {
      const self = this;
      let near, items;
      if (!($T(self.ready()))) {
        return null;
      }
      near = (($403) => {
        const $r = [];
        let m;
        for (const $404 of $403) {
          m = $404;
          if (!(($T(m.role) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= ((m.role === "pari") ? 2 : 1))))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if (!$T(near)) {
        if (($get(self.st, "pari") === "bottle")) {
          self.say("You hold the bottle up to your ear. 'Yes, master?' says a small voice. (R lets her out.)", "genie");
        } else {
          self.say("There's nobody beside you to talk to.", "info");
        }
        return null;
      }
      if (($b.len(near) === 1)) {
        self.start_talk($get(near, 0));
        return null;
      }
      items = (($405) => {
        const $r = [];
        let m;
        for (const $406 of $405) {
          m = $406;
          $r.push([self.speaker(m), (($m) => ((m = $m) => self.start_talk(m)))(m)]);
        }
        return $r;
      })(near);
      self.open_menu("Talk to:", $add(items, [["Nobody", (() => null)]]));
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let role, st, eff, react, greet, table;
      role = mob.role;
      st = self.st;
      if ((role === "fan")) {
        self.mobbed(mob);
        return null;
      }
      if ($in(role, ANIMALS)) {
        if (((self.effect() === "cats") && $in(role, CATS))) {
          self.cat_talk(mob);
          return null;
        }
        if (((role === "crow") && (self.effect() === "cats"))) {
          self.say("The crow looks at you. You wait for words. 'CAW,' he says. You understand girls now. The crow is not a girl.", "info");
          return null;
        }
        self.say($get(ANIMAL_NOISE, role), "info");
        if (((role === "daifuku") && ($get(st, "pin") === "lost") && ($get(self.world, "pin") === "alley"))) {
          self.say("Something in her box glints.", "info");
        }
        return null;
      }
      if (((role === "ryuji") && ($get(st, "ryuji") === "lost"))) {
        self.lost_ryuji(mob);
        return null;
      }
      if (((role === "haruka") && $T(self.festival()) && (st.get("asked") === "yes") && !($T(st.get("with_haruka"))))) {
        self.festival_meet(mob);
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      if ((role === "pari")) {
        greet = $get(PARI_GREET, (($get($get(st, "aff"), "pari") < 25) ? 0 : (($get($get(st, "aff"), "pari") < 55) ? 1 : 2)));
        if (($get(st, "pari") === "free")) {
          greet = "{me}! Just {me}. Not master. Never again.";
        }
        mob.talk = self.pari_talk();
      } else {
        greet = mob.greet;
        mob.talk = $dict($get(ROLE_TALK.get(role, ["", $d([])]), 1));
        if ((role === "haruka")) {
          greet = self.haruka_greet();
          mob.talk.update(self.haruka_extra());
        } else if (((role === "kuramoto") && ($get(st, "pari") !== "unfound"))) {
          $set(mob.talk, "bott", $get(ROLE_EXTRA, "kuramoto_bott"));
        }
        if (((role === "kuramoto") && (st.get("dinars") === "sand") && $T(self.once("kuramoto_sand")))) {
          greet = $get(ROLE_EXTRA, "kuramoto_sand");
        }
        if ((role === "ryuji")) {
          if (($get(st, "ryuji") === "rescued")) {
            greet = $get(ROLE_EXTRA, "ryuji_rescued");
          } else if (($in("ryuji_sunburnt", self.flags) && $T(self.once("ryuji_sunburnt")))) {
            greet = $get(ROLE_EXTRA, "ryuji_sunburnt");
          } else if (($get(st, "ryuji") === "turned_down")) {
            greet = $get(ROLE_EXTRA, "ryuji_turned");
          }
        }
      }
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", ($T(mob.known) ? self.speaker(mob) : mob.title)), "info");
      eff = self.effect();
      react = null;
      if (($T(eff) && (role !== "pari") && $T(self.today($fmt("react:%s:%s", [eff, role]))))) {
        table = EFFECT_REACT.get(eff, $d([]));
        react = table.get(role, table.get(null));
      }
      self.npc_say(mob, greet);
      if (($T(react) && $T($get(react, 0)))) {
        self.npc_say(mob, $get(react, 0));
        if (((role === "haruka") && $T($get(react, 1)))) {
          self.love("haruka", $get(react, 1));
        }
      }
      if ((role === "haruka")) {
        self.haruka_moments(mob);
      }
      if (((role === "clerk") && (eff === "idol") && $T(self.today("idol_bread")))) {
        self.gain("melon bread");
      }
      if (!$in("talked", self.flags)) {
        self.flags.add("talked");
        self.say("(Choose what to ask about with the arrow keys and Return, or type a word such as NAME, JOB or NEWS and press Return. BYE, or Escape, ends the conversation.)", "info");
      }
      if ($T(self.talk)) {
        self.talk_menu();
      }
      return null;
    },
    pari_talk: function () {
      const self = this;
      let t, st, aff, h;
      t = $dict(PARI_TALK);
      st = self.st;
      aff = $get($get(st, "aff"), "pari");
      if (($get(st, "pari") === "free")) {
        $set(t, "job", "My job? I haven't got one! I'm FREE. I might get one. At SunnyMart. The doors!");
        $set(t, "free", "I'm free. I keep saying it. Free, free, free. Thank you, {me}.");
        $set(t, "wish", "My wish came true. You know which.");
      }
      if (((aff >= 30) && ($get(st, "pari") !== "free"))) {
        $set(t, "free", ($T($get(st, "free_known")) ? "A genie is FREE if her master spends a wish to free her. Then she's just a girl, with a lot of very old memories. Nobody's ever done it. Why would they? It wastes a wish." : ""));
      }
      h = $get($get(st, "aff"), "haruka");
      $set(t, "haru", (((aff < 40) || (h < 40)) ? "The girl by the window? She's lovely. She looks at the sky the way I used to look out of my bottle." : "Haruka, Haruka, Haruka. You say her name a lot, master. ...I'm glad you have her. I am. Mostly."));
      return t;
    },
    haruka_greet: function () {
      const self = this;
      let a;
      a = $get($get(self.st, "aff"), "haruka");
      if ((a < 15)) {
        return "Oh. Um. {me}-kun, right? From the back row.";
      }
      if ((a < 35)) {
        return "Hi, {me}-kun.";
      }
      if ((a < 60)) {
        return "{me}-kun! Hi!";
      }
      return "Oh. {me}-kun. I was just thinking about... nothing. Hi.";
    },
    haruka_extra: function () {
      const self = this;
      let st, t;
      st = self.st;
      t = $d([]);
      if (($get(st, "pin") === "lost")) {
        $set(t, "hair", "My grandmother's hairpin. A little silver star. I had it on Monday at school, and after school I went to the shrine, and the park, and SunnyMart, and then it was gone. I've looked everywhere.");
        $set(t, "pin", $get(t, "hair"));
      }
      if (($get(st, "pin") === "returned")) {
        $set(t, "gran", $get(ROLE_EXTRA, "gran"));
        $set(t, "hair", "I'm never taking it off again. Thank you, {me}-kun. Really.");
      }
      if (($get($get(st, "aff"), "haruka") >= 60)) {
        $set(t, "wish", "...Every year I wish the same thing. That someone will notice me. Not the class representative. Not the serious one. Me.");
      } else {
        $set(t, "wish", "My wish? That's a secret.");
      }
      if ($in($get(st, "ryuji"), ["asked"])) {
        $set(t, "ryuj", "Kurosawa-senpai asked me to the festival. I said I'd think about it. I'm... thinking about it.");
      } else if (($get(st, "ryuji") === "rescued")) {
        $set(t, "ryuj", "I heard you found Kurosawa-senpai in the woods. That was kind of you. He said so too.");
      } else {
        $set(t, "ryuj", "Kurosawa-senpai? He's very... shiny. I don't know what to say to him.");
      }
      if (($get(st, "pari") !== "unfound")) {
        $set(t, "pari", "Your friend with the green hair? She's very pretty. Is she... staying long?");
      }
      $set(t, "fest", "");
      $set(t, "hang", "");
      $set(t, "give", "");
      return t;
    },
    haruka_moments: function (mob) {
      const self = this;
      let st;
      st = self.st;
      if ($T(st.get("absent_flag"))) {
        $set(st, "absent_flag", false);
        self.npc_say(mob, "You weren't in class! I had to mark you absent. Are you sick? You don't look sick.");
        self.love("haruka", -2);
      }
      if ((($get(st, "ryuji") === "rescued") && $T(self.once("haruka_heard_rescue")))) {
        self.npc_say(mob, "Emi says you found Kurosawa-senpai lost in the woods, and walked him out. That was... really kind, {me}-kun.");
        self.love("haruka", 3);
      }
      if (((self.effect() === "cloud") && $T(self.today("haruka_cloud")))) {
        if ((($get($get(st, "aff"), "haruka") >= 25) && $T(self.once("umbrella")))) {
          self.say(fill("Haruka looks at the little cloud raining on your head. She looks at you. Then, without a word, she opens her umbrella, and steps in close, and holds it over both of you. The rain drums on it. Her shoulder is against your arm.\n'There,' she says, not looking at you. 'Now we're both under it.'", self.world), "heart");
          self.love("haruka", 10);
          self.pass_time(10);
        } else {
          self.npc_say(mob, "Oh, you poor thing. Here: a handkerchief.");
          self.love("haruka", 2);
        }
      }
      if (($T(self.pari_here()) && ($get($get(st, "aff"), "haruka") >= 20) && ($get(st, "cousin") == null) && $T(self.ally_mob("pari")))) {
        $set(st, "cousin", "asking");
        $n.append(self.pending, ["fn", $attr(self, "who_is_she")]);
      }
      if ($T(self.today("chat:haruka"))) {
        if ((self.effect() === "glow")) {
          self.say("She can't take her eyes off you. That makes it much easier, somehow. You talk.", "info");
          self.love("haruka", 2);
        } else if ($T(self.test("Nerve", 2, "Nerve, to talk to her"))) {
          self.say("You manage whole sentences. She laughs at one of them. On purpose.", "info");
          self.love("haruka", 2);
        } else {
          self.say("You open your mouth. What comes out is 'Hnngh.' Haruka tilts her head, and waits, kindly.", "info");
        }
      }
      return null;
    },
    who_is_she: function () {
      const self = this;
      $set(self.st, "cousin", null);
      self.open_menu("Haruka looks past you, at Pari, floating, and lowers her voice. 'Who's... she?'", [["'My cousin. From abroad.'", (() => self.cousin("cousin"))], ["'She's a genie. Honestly.'", (() => self.cousin("genie"))], ["'A friend. A good friend.'", (() => self.cousin("friend"))]]);
      return null;
    },
    cousin: function (what) {
      const self = this;
      $set(self.st, "cousin", what);
      if ((what === "cousin")) {
        self.say("'Oh! Your cousin.' Haruka smiles, relieved. Behind you, Pari says, very quietly, 'Cousin.'", "info");
        self.love("pari", -3);
      } else if ((what === "genie")) {
        self.say($n.replace("Haruka laughs: a real laugh, surprised out of her. 'You're funny, {me}-kun. I didn't know you were funny.' Pari, behind you, beams.", "{me}", $get(self.p, "name")), "info");
        self.love("haruka", 1);
        self.love("pari", 2);
      } else {
        self.say("'Oh.' Haruka looks at Pari a little longer. 'That's nice.' It isn't clear she thinks it's nice. Pari glows.", "info");
        self.love("haruka", -1);
        self.love("pari", 3);
      }
      return null;
    },
    talk_menu: function () {
      const self = this;
      let t, mob, words, role, w, who;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      words = ["NAME", "JOB", "NEWS"];
      role = mob.role;
      if ($T(self.can_pass(mob))) {
        $n.insert(words, 0, "PAST");
      }
      for (const $408 of $getattr(self, "heard", [])) {
        w = $408;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      if ((role === "haruka")) {
        for (const $409 of ["HANG OUT", "FESTIVAL"]) {
          w = $409;
          if (!$in(w, words)) {
            $n.append(words, w);
          }
        }
        if ((($get(self.st, "pin") === "lost") && !$in("HAIRPIN", words))) {
          $n.append(words, "HAIRPIN");
        }
      }
      if ((role === "pari")) {
        for (const $410 of ["WISH", "YOU"]) {
          w = $410;
          if (!$in(w, words)) {
            $n.append(words, w);
          }
        }
      }
      if (($in(role, SHOP) && !$in("BUY", words))) {
        $n.append(words, "BUY");
      }
      if (((role === "mori") && !$in("WORK", words))) {
        $n.append(words, "WORK");
      }
      if (((role === "kclerk") && !$in("SING", words))) {
        $n.append(words, "SING");
      }
      if (((role === "yatai_g") && !$in("SCOOP", words))) {
        $n.append(words, "SCOOP");
      }
      if ((role === "rio")) {
        for (const $411 of ["HAIR", "CLOTHES", "YUKATA"]) {
          w = $411;
          if (!$in(w, words)) {
            $n.append(words, w);
          }
        }
      }
      if (((role === "kuramoto") && $T(self.has("dinars")) && !$in("SELL", words))) {
        $n.append(words, "SELL");
      }
      if (((role === "dai") && !$in("TROPES", words))) {
        $n.append(words, "TROPES");
      }
      if ((!(role === "pari") && ($get(self.st, "pari") !== "unfound") && (role === "dai" || role === "kuramoto" || role === "hanazawa" || role === "mom" || role === "sayo") && !$in("GENIE", words))) {
        $n.append(words, "GENIE");
      }
      who = self.speaker(mob);
      self.open_menu($fmt1("Ask %s about:", ($n.startswith(who, "The ") ? ("t" + $slice(who, 1)) : who)), (($412) => {
        const $r = [];
        let w;
        for (const $413 of $412) {
          w = $413;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, role, word, w4, special, reply, r, cw4, cid, n;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      if ((t.get("mode") === "wish")) {
        self.end_talk();
        self.own_words(w);
        return null;
      }
      mob = $get(t, "mob");
      role = mob.role;
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        self.npc_say(mob, ((role !== "pari") ? random.choice(BYES) : "I'll be right here!"));
        self.end_talk();
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      w4 = $slice(word, null, 4);
      if ((w4 === "name")) {
        mob.known = true;
      }
      special = self.special_word(mob, w, w4);
      if ($T(special)) {
        return null;
      }
      reply = (($414) => {
        let k, v;
        for (const $415 of $414) {
          const $416 = $u($415);
          k = $416[0];
          v = $416[1];
          if (!(($T(v) && ($eq($slice(k, null, 4), w4) || (($b.len(k) < 4) && $n.startswith(word, k)))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (Array.isArray(reply)) {
        reply = $get(reply, $min2(self.day_no(), ($b.len(reply) - 1)));
      }
      if (((reply == null) && ($slice(word, null, 3) === "how"))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && (role !== "pari"))) {
        reply = (($417) => {
          let k, v;
          for (const $418 of $417) {
            const $419 = $u($418);
            k = $419[0];
            v = $419[1];
            if (!($n.startswith(w4, $slice(k, null, 4)))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if (((reply == null) && (w4 === "name"))) {
        reply = $fmt("%s. %s.", [self.speaker(mob), cap(mob.title)]);
      }
      if ((reply == null)) {
        reply = random.choice(((role !== "pari") ? ["Couldn't tell you.", "Hm? No idea.", "Never heard of it."] : ["I don't know that one, master!", "Is that a new thing? Everything's a new thing."]));
      }
      self.npc_say(mob, reply);
      for (const $420 of CLUE_WORDS.items()) {
        const $421 = $u($420);
        const $422 = $u($421[0]);
        r = $422[0];
        cw4 = $422[1];
        cid = $421[1];
        if (($eq(role, r) && $eq(w4, cw4))) {
          self.learn(cid);
        }
      }
      if (($in([role, w4], LOVED_TOPICS) && $T(self.once($fmt("topic:%s:%s", [role, w4]))))) {
        n = $get(LOVED_TOPICS, [role, w4]);
        if (((role === "haruka") && (w4 === "star" || w4 === "astr") && ($get(self.p, "club") === "Stars"))) {
          self.say("You tell her about Deneb, the third star of the Summer Triangle, the one nobody remembers. Her eyes go wide. 'You know DENEB?'", "heart");
          n = (n + 4);
        }
        self.love(role, n);
      }
      if (((role === "haruka") && (w4 === "wish") && ($get($get(self.st, "aff"), "haruka") >= 60) && $T(self.once("haruka_wish")))) {
        self.love("haruka", 5);
      }
      self.render_chrome();
      return null;
    },
    special_word: function (mob, w, w4) {
      const self = this;
      let role, st;
      role = mob.role;
      st = self.st;
      if ((w4 === "past" || w4 === "move" || w4 === "excu" || w4 === "sque" || w4 === "budg" || w4 === "let")) {
        if ($T(self.can_pass(mob))) {
          self.pass_by(mob);
        } else {
          self.npc_say(mob, "Sorry, there's no room to get by.");
        }
        return true;
      }
      if (((w4 === "buy") || ((w4 === "buy" || w4 === "shop") && $in(role, SHOP)))) {
        if ($in(role, SHOP)) {
          self.end_talk();
          self.buy_menu(mob);
        } else {
          self.npc_say(mob, "I haven't got anything to sell.");
        }
        return true;
      }
      if ((role === "haruka")) {
        if ((w4 === "fest" || w4 === "ask")) {
          self.ask_festival(mob);
          return true;
        }
        if ((w4 === "hang" || w4 === "date" || w4 === "out")) {
          self.hang_out(mob);
          return true;
        }
        if ((w4 === "give" || w4 === "gift")) {
          self.end_talk();
          self.use_menu();
          return true;
        }
        if (((w4 === "love" || w4 === "conf" || w4 === "like") && !($T(self.festival())))) {
          self.npc_say(mob, "...What? Sorry, {me}-kun, I didn't catch that.");
          self.say("(Not here. Not like this. There's a moment for this, and it has fireworks in it.)", "info");
          return true;
        }
      }
      if ((role === "pari")) {
        if ((w4 === "wish")) {
          self.ask_pari_wish(mob);
          return true;
        }
        if (((w4 === "free") && !($T($get(st, "free_known"))) && ($get(st, "pari") !== "free"))) {
          self.npc_say(mob, "Free? Genies aren't free, master. We're... kept.");
          return true;
        }
        if ((w4 === "hang" || w4 === "date")) {
          self.npc_say(mob, "Take me somewhere I've never been! Which is everywhere. Everything's new!");
          return true;
        }
        if ((w4 === "love" || w4 === "conf")) {
          self.npc_say(mob, "Rule one, master: nobody can MAKE anybody... Oh. You weren't wishing. Were you.");
          self.say("(Not now. There's a moment for this.)", "info");
          return true;
        }
      }
      if (((role === "dai") && (w4 === "trop"))) {
        self.npc_say(mob, self.trope());
        return true;
      }
      if (((role === "mori") && (w4 === "work"))) {
        self.work(mob);
        return true;
      }
      if (((role === "kclerk") && (w4 === "sing"))) {
        if ($T(self.done_today("karaoke_paid"))) {
          self.npc_say(mob, "You've got a room. Go and sing!");
        } else if ($T(self.spend(500))) {
          $n.append($get(self.st, "today"), "karaoke_paid");
          self.npc_say(mob, "Room one. Walk up to the microphone. Thirty minutes.");
        }
        return true;
      }
      if (((role === "yatai_g") && (w4 === "scoo"))) {
        self.scoop(mob);
        return true;
      }
      if (((role === "rio") && (w4 === "hair" || w4 === "clot" || w4 === "yuka"))) {
        self.rio(mob, w4);
        return true;
      }
      if (((role === "kuramoto") && (w4 === "dina" || w4 === "sell") && $T(self.has("dinars")))) {
        self.end_talk();
        self.sell_dinars(mob);
        return true;
      }
      if (((role === "kuramoto") && (w4 === "dina" || w4 === "sell"))) {
        self.npc_say(mob, "I buy old things. Have you got any? You haven't.");
        return true;
      }
      if (((role === "sayo") && (w4 === "hair" || w4 === "pin" || w4 === "shin"))) {
        if ((($get(st, "pin") === "lost") && ($get(self.world, "pin") === "nest"))) {
          self.npc_say(mob, "A hairpin? ...The crow in the SACRED TREE has been showing off something silver since Monday evening. Crows love silver. He loves onigiri more.");
          self.learn("pin_nest");
          self.learn("crow");
        } else {
          self.npc_say(mob, "Nothing shiny here but the bell. The crow's been sulking all week.");
        }
        return true;
      }
      if (((role === "kuramoto") && (w4 === "bott" || w4 === "geni" || w4 === "djin") && ($get(st, "pari") !== "unfound") && (w4 === "bott"))) {
        self.npc_say(mob, $get(ROLE_EXTRA, "kuramoto_bott"));
        self.learn("djinn");
        return true;
      }
      return false;
    },
    cat_talk: function (mob) {
      const self = this;
      let role, greet, talk, pin, where, lost;
      role = mob.role;
      {
        const $423 = $get(CAT_TALK, role);
        const $424 = $u($423);
        greet = $424[0];
        talk = $424[1];
      }
      talk = $dict(talk);
      { const $425 = $get(self.st, "pin"), $426 = $get(self.world, "pin");
        pin = $425;
        where = $426;
      }
      lost = (pin === "lost");
      if ((role === "daifuku")) {
        $set(talk, "shin", (($T(lost) && (where === "alley")) ? "The silver star? In my box. MINE. ...Unless there's TUNA." : "SHINY? I have NO shiny this week. Tragic."));
        if (!(($T(lost) && (where === "alley")))) {
          $set(talk, "tuna", "Tuna. Mayo. Onigiri. There's nothing in my box worth having this week, but give me one and I'll tell you a SECRET. Cats see everything.");
        }
      }
      if ((role === "mikan")) {
        {
          const $427 = (($T(lost) && (where === "pond")) ? "The girl with the long black hair sat by the POND on Monday, and something small and silver fell in the water. The ducks were VERY interested." : "The girl with the long black hair sat by the pond on Monday and named the ducks. Nothing fell in. The ducks were disappointed.");
          $set(talk, "news", $427);
          $set(talk, "pond", $427);
        }
        if (($T(lost) && (where === "pond"))) {
          $K(self.learn, self, ["pin_pond"], {quiet: true});
        }
      }
      if ((role === "kuro")) {
        {
          const $429 = (($T(lost) && (where === "nest")) ? "The crow's got a SILVER star in his nest. He won't shut up about it. He'd swap it for an onigiri, the glutton." : "The crow's boring this week. Nothing new in his nest.");
          $set(talk, "news", $429);
          $set(talk, "crow", $429);
        }
        if (($T(lost) && (where === "nest"))) {
          $K(self.learn, self, ["pin_nest"], {quiet: true});
          $K(self.learn, self, ["crow"], {quiet: true});
        }
      }
      if (((role === "daifuku") && $T(lost) && (where === "alley"))) {
        $K(self.learn, self, ["pin_alley"], {quiet: true});
      }
      mob.talk = talk;
      mob.known = true;
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say("You talk to the cat. The cat talks back.", "info");
      self.npc_say(mob, greet);
      self.talk_menu();
      return null;
    },
    trope: function () {
      const self = this;
      let st, eff, key, line;
      st = self.st;
      eff = self.effect();
      for (const $434 of TROPES) {
        const $435 = $u($434);
        key = $435[0];
        line = $435[1];
        if ($eq(key, eff)) {
          return line;
        }
        if (((key === "pin") && ($get(st, "pin") === "lost"))) {
          return line;
        }
        if (((key === "ryuji") && ($get(st, "ryuji") === "around") && (st.get("asked") !== "yes") && (self.day_no() <= 3))) {
          return line;
        }
        if (((key === "ask") && (st.get("asked") !== "yes") && (self.day_no() >= 2))) {
          return line;
        }
        if (((key === "pari") && $in($get(st, "pari"), ["out", "bottle"]) && !$in("pari_wish", self.clues))) {
          return line;
        }
        if (((key === "gift") && !($T($get(st, "gifts"))))) {
          return line;
        }
        if ((key === "none")) {
          return line;
        }
      }
      return $get($get(TROPES, -1), 1);
    },
    work: function (mob) {
      const self = this;
      let m;
      m = self.clock();
      if (!((((17 * 60) <= m) && (m < (21 * 60))))) {
        self.npc_say(mob, "Dishes are five till nine. Come back then.");
        return null;
      }
      if (!($T(self.today("work")))) {
        self.npc_say(mob, "You've done your hour today. Go home. Rest your hands.");
        return null;
      }
      self.end_talk();
      self.say("You wash dishes for an hour, in a cloud of steam, while Mr. Mori sings enka and Dai, when he's there, eats the leftovers.", "info");
      self.pass_time(60);
      { const $436 = self.p, $437 = "yen"; $set($436, $437, ($get($436, $437) + 1000)); }
      self.say($fmt1("Mr. Mori presses a thousand yen into your wet hand. (You have ¥%d.)", $get(self.p, "yen")), "good");
      return null;
    },
    rio: function (mob, w4) {
      const self = this;
      let st;
      st = self.st;
      if ((w4 === "hair")) {
        if ((!($T(self.once("haircut_offer"))) && $in("haircut", $get(st, "once")))) {
          self.npc_say(mob, "Darling, I've done all I can.");
          return null;
        }
        if (!($T(self.spend(2000)))) {
          return null;
        }
        $n.append($get(st, "once"), "haircut");
        self.end_talk();
        self.say("Rio cuts your hair for half an hour, talking the whole time, and turns you to the mirror. You look like someone who might, one day, be in a romantic comedy. (Style +2.)", "good");
        { const $438 = $get(self.p, "stats"), $439 = "Style"; $set($438, $439, ($get($438, $439) + 2)); }
        self.pass_time(30);
      } else if ((w4 === "clot")) {
        if ($in("shirt", $get(st, "once"))) {
          self.npc_say(mob, "You've got the shirt, darling. WEAR it.");
          return null;
        }
        if (!($T(self.spend(3000)))) {
          return null;
        }
        $n.append($get(st, "once"), "shirt");
        self.say("Rio sells you a linen shirt that makes you look like a person who owns linen. (Style +1.)", "good");
        { const $440 = $get(self.p, "stats"), $441 = "Style"; $set($440, $441, ($get($440, $441) + 1)); }
        self.end_turn();
      } else {
        if ($T($get(st, "yukata"))) {
          self.npc_say(mob, "It's yours till Monday, darling. Wear it on Sunday night.");
          return null;
        }
        if ((self.day_no() < 5)) {
          self.npc_say(mob, "Yukata rental starts Saturday, darling. Festival weekend.");
          return null;
        }
        if (!($T(self.spend(3000)))) {
          return null;
        }
        $set(st, "yukata", true);
        self.npc_say(mob, "Dark blue, with a grey obi. You'll wear it on Sunday evening and you'll look like a young man in a film. (Style +3 at the festival.)");
      }
      return null;
    },
    scoop: function (mob) {
      const self = this;
      if (!($T(self.spend(300)))) {
        return null;
      }
      self.end_talk();
      if ($T(self.test("Smarts", 4, "Scoop"))) {
        self.gain("goldfish");
        self.say("The paper scoop holds just long enough. A goldfish, in a bag of water, looking at you with complete disdain.", "good");
      } else {
        self.say("The paper tears. The goldfish swims away, smug.", "info");
      }
      self.end_turn();
      return null;
    },
    lost_ryuji: function (mob) {
      const self = this;
      self.say("Ryuji Kurosawa, sunburnt, scratched, his hair a disaster, is sitting on a root in the middle of the woods. He looks up at you like a drowning man at a lifeboat.", "info");
      self.npc_say(mob, "Oh thank god. Do you know the way out? I've been walking in circles for hours. I think a fox laughed at me.");
      self.open_menu("Ryuji, lost:", [["Lead him out", (() => self.rescue_ryuji(mob))], ["Leave him to it", (() => self.say("'Good luck,' you say. 'Wait,' he says. 'WAIT.'", "info"))]]);
      return null;
    },
    rescue_ryuji: function (mob) {
      const self = this;
      let st;
      st = self.st;
      $set(st, "ryuji", "rescued");
      $set(st, "ryuji_spot", null);
      self.area.mobs = (($442) => {
        const $r = [];
        let m;
        for (const $443 of $442) {
          m = $443;
          if (!((m !== mob))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      self.say("You lead Ryuji out of the woods, which takes ten minutes and which he couldn't do in six hours. At the shrine steps he stops.", "info");
      self.say(fill("'I owe you, {me}.' He looks at you properly for the first time. 'You like her, don't you. Shiomi.' You say nothing, loudly. He sighs. 'Fine. I'll step aside. Just don't make me regret it.'", self.world), "talk");
      self.love("pari", 2);
      self.news("You found Ryuji Kurosawa lost in the woods and led him out. He's stepped aside.");
      self.pass_time(10);
      self.enter(self.area, $or(self.near_free(self.area, ...$get(CITY_SPOTS, "torii_in")), () => $get(CITY_SPOTS, "torii_in")));
      return null;
    },
    mobbed: function (mob) {
      const self = this;
      { const $444 = self.st, $445 = "fans"; $set($444, $445, ($get($444, $445) + 1)); }
      self.area.mobs = (($446) => {
        const $r = [];
        let m;
        for (const $447 of $446) {
          m = $447;
          if (!((m !== mob))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      self.say(random.choice(["A fan from Seiran Girls' Academy grabs your sleeve and screams. You sign her arm, her bag and her friend's forehead.", "Three fans surround you and sing your own song at you, with the actions. It takes a while.", "A fan bursts into tears, asks for a selfie, takes forty, and faints happily into a hedge."]), "info");
      self.pass_time(10);
      return null;
    },
    spawn_fans: function () {
      const self = this;
      let a, fans, _, x, y, m;
      a = self.area;
      fans = (($448) => {
        const $r = [];
        let m;
        for (const $449 of $448) {
          m = $449;
          if (!((m.role === "fan"))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (let $450 = 0, $450e = (3 - $b.len(fans)); $450 < $450e; $450 += 1) {
        _ = $450;
        for (let $451 = 0, $451e = 20; $451 < $451e; $451 += 1) {
          _ = $451;
          { const $452 = random.randrange(1, (CITY_W - 1)), $453 = random.randrange(10, 33);
            x = $452;
            y = $453;
          }
          if (($in($get($get(a.grid, y), x), ["street", "sidewalk", "road", "path"]) && !($T(a.mob_at(x, y))) && (($b.abs($sub(x, $get(self.pos, 0))) + $b.abs($sub(y, $get(self.pos, 1)))) > 8))) {
            m = Mob("fan", "a fan", x, y);
            m.role = "fan";
            m.title = "a screaming fan";
            $n.append(a.mobs, m);
            break;
          }
        }
      }
      if ((!$T(fans) && $T(self.once("fans_first")))) {
        self.say("Somewhere nearby, someone screams your name. Then several people do.", "bad");
      }
      return null;
    },
    fan_act: function (mob) {
      const self = this;
      if ((self.effect() !== "idol")) {
        self.area.mobs = (($454) => {
          const $r = [];
          let m;
          for (const $455 of $454) {
            m = $455;
            if (!((m !== mob))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
        return null;
      }
      if ((random.random() < 0.35)) {
        return null;
      }
      if ((($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) === 1)) {
        if ((random.random() < 0.5)) {
          self.mobbed(mob);
        }
        return null;
      }
      self.path_step(mob, $b.tuple(self.pos), ((x, y) => $in($get($get(self.area.grid, y), x), CITY_GROUND)));
      return null;
    },
    ask_festival: function (mob) {
      const self = this;
      let st, a, need;
      st = self.st;
      a = $get($get(st, "aff"), "haruka");
      if ((st.get("asked") === "yes")) {
        self.npc_say(mob, ("Sunday. Seven o'clock, at the torii. I haven't forgotten." + ((a >= 50) ? " ...I couldn't." : "")));
        return null;
      }
      if (((self.day_no() === SUNDAY) && $ge(self.clock(), $get(FESTIVAL, 0)))) {
        self.npc_say(mob, "We're... already here, {me}-kun. At the festival. Everyone is.");
        return null;
      }
      if (!($T(self.today("ask_fest")))) {
        self.npc_say(mob, "You... asked me something earlier. Didn't you? I'm still thinking.");
        return null;
      }
      if (!($T(self.test("Nerve", 0, "Nerve, to ask her")))) {
        self.say("You start to ask her to the festival. Halfway through the word 'festival' your voice goes up an octave and you turn it into 'festive... vals... are nice'. She nods, puzzled. Maybe tomorrow.", "bad");
        return null;
      }
      need = (($get(st, "ryuji") === "asked") ? 50 : 35);
      if (($get(st, "ryuji") === "rescued")) {
        need = 30;
      }
      self.say(fill("'Haruka. Would you... go to the Star Festival with me? On Sunday?'", self.world), "you");
      if ((a >= need)) {
        $set(st, "asked", "yes");
        if (($get(st, "ryuji") === "asked")) {
          self.npc_say(mob, "Kurosawa-senpai asked me too. I said I'd think about it. I've thought about it. ...Yes, {me}-kun. With you.");
        } else {
          self.npc_say(mob, "...Oh. Oh! Yes. Yes, I'd like that. Seven o'clock, at the torii?");
        }
        self.love("haruka", 5);
        self.sound.play("quest");
        self.news("Haruka said yes. Sunday, seven o'clock, at the shrine's torii.");
      } else {
        self.npc_say(mob, "Oh. Um. That's really nice of you, {me}-kun. But I think I'm going with Emi... I'm sorry.");
        self.say("(Not yet. She doesn't know you well enough, yet.)", "info");
      }
      return null;
    },
    hang_out: function (mob) {
      const self = this;
      let st, m, day, after, items;
      st = self.st;
      m = self.clock();
      day = self.day_no();
      if ((day === SUNDAY)) {
        self.npc_say(mob, "Today's Tanabata! Mum's doing my hair for the festival. I'll see you there?");
        return null;
      }
      after = ((day < 5) ? (m >= 930) : (m >= 720));
      if ((!$T(after) || (m >= (20 * 60)))) {
        self.npc_say(mob, (!$T(after) ? (("Hang out? Now? We're in " + ($T(self.in_class()) ? "class!" : "the middle of the day!")) + " After school, maybe?") : "It's late, {me}-kun. My dad would kill me. Another day?"));
        return null;
      }
      if (($get($get(st, "aff"), "haruka") < 15)) {
        self.npc_say(mob, "Oh! Um. I have to... study. Sorry.");
        return null;
      }
      if (!($T(self.today("hang")))) {
        self.npc_say(mob, "We already did, today! It was fun. Tomorrow?");
        return null;
      }
      self.end_talk();
      items = [["Café Stella (a parfait, two spoons)", (() => self.outing("cafe"))], ["Galaxy Arcade (the crane game)", (() => self.outing("arcade"))], ["The beach", (() => self.outing("beach"))]];
      if ((m >= (18 * 60))) {
        $n.append(items, ["The lookout, to watch the stars come out", (() => self.outing("lookout"))]);
      }
      if ((self.effect() === "carpet")) {
        $n.insert(items, 0, ["A ride on your flying carpet", (() => self.outing("carpet"))]);
      }
      $n.append(items, ["Never mind", (() => self.say("'Never mind,' you say, and she looks a tiny bit disappointed, which is the best thing that has happened to you all week.", "info"))]);
      self.open_menu("'Sure!' Haruka says. 'Where?'", items);
      return null;
    },
    outing: function (where) {
      const self = this;
      let st, n, mins, text, dest, area, city, spot, good;
      st = self.st;
      n = 5;
      mins = 60;
      if ((where === "cafe")) {
        text = $get(OUTINGS, "cafe");
        if ($T(self.once("two_spoons"))) {
          n = (n + 2);
          text = $iadd(text, (" " + $get(OUTINGS, "spoons")));
        }
        dest = ["bld", "cafe"];
      } else if ((where === "arcade")) {
        text = $get(OUTINGS, "arcade");
        n = 3;
        good = ($get(self.p, "club") === "Games");
        if (((random.randint(1, 20) <= ($T(good) ? 14 : 7)) && ($get(self.st, "plush") < 3))) {
          { const $456 = self.st, $457 = "plush"; $set($456, $457, ($get($456, $457) + 1)); }
          text = $iadd(text, (" " + $get(OUTINGS, "arcade_win")));
          if ($T(self.once("gift:haruka:plush"))) {
            n = (n + 7);
          }
        } else {
          text = $iadd(text, (" " + $get(OUTINGS, "arcade_lose")));
        }
        dest = ["bld", "arcade"];
      } else if ((where === "beach")) {
        text = $get(OUTINGS, "beach");
        if ((($458) => ((18 * 60) <= $458) && ($458 < (20 * 60)))(self.clock())) {
          text = $iadd(text, (" " + $get(OUTINGS, "sunset")));
          n = (n + 3);
        }
        dest = ["city", "beach"];
      } else if ((where === "lookout")) {
        text = $get(OUTINGS, "lookout");
        n = 6;
        mins = 90;
        if (($get(self.p, "club") === "Stars")) {
          text = $iadd(text, (" " + $get(OUTINGS, "deneb")));
          n = (n + 4);
        }
        if ($T(self.once("lookout_first"))) {
          n = (n + 3);
        }
        dest = ["city", "lookout"];
      } else {
        text = $get(OUTINGS, "carpet");
        n = ($T(self.once("carpetride")) ? 12 : 4);
        mins = 45;
        dest = ["city", "lookout"];
      }
      if (($get(st, "pari") === "out")) {
        if ((random.random() < 0.5)) {
          text = $iadd(text, (" " + random.choice(PARI_HELPS_WELL)));
          n = (n + 3);
        } else {
          text = $iadd(text, (" " + random.choice(PARI_HELPS_BADLY)));
          n = (n - 3);
        }
        self.love("pari", -2, "she watched you two");
      } else if (($get(st, "pari") === "bottle")) {
        self.love("pari", -1, "it's dark in the bottle");
      } else if (($get(st, "pari") === "free")) {
        text = $iadd(text, (" " + PARI_FREE_DATE));
        self.love("pari", -2);
      }
      self.story(fill(text, self.world));
      self.pass_time(mins);
      if (($get(dest, 0) === "bld")) {
        area = self.get_area(dest);
        $set(st, "hover", [[$get(dest, 1), (($get(dest, 1) === "cafe") ? "1" : "2")], (self.turn + 20)]);
        if (($get(dest, 1) === "arcade")) {
          $set(st, "hover", [["arcade", "2"], (self.turn + 20)]);
        }
        self.enter(area, area.start);
      } else {
        city = self.get_area(["city"]);
        spot = $get(DATE_SPOTS, $get(dest, 1));
        $set(st, "hover", [["city", $get(dest, 1)], (self.turn + 20)]);
        CITY_SPOTS.setdefault($get(dest, 1), spot);
        self.enter(city, $or(self.near_free(city, ...spot), () => spot));
      }
      self.refresh_people();
      self.love("haruka", n);
      return null;
    },
    festival_meet: function (mob) {
      const self = this;
      let st, yuk;
      st = self.st;
      $set(st, "with_haruka", true);
      self.area.mobs = (($459) => {
        const $r = [];
        let m;
        for (const $460 of $459) {
          m = $460;
          if (!((m !== mob))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      yuk = ($T($get(st, "yukata")) ? " You're in your yukata, too. She looks at it, and at you, and then at her feet." : "");
      self.story($add(fill((($get(st, "pin") === "returned") ? "THE STAR FESTIVAL\n\nHaruka is waiting under the lanterns in her mother's navy yukata, the one with the white morning glories. Her hair is up. The silver star is in it." : "THE STAR FESTIVAL\n\nHaruka is waiting under the lanterns in her mother's navy yukata, the one with the white morning glories. Her hair is up."), self.world), fill((yuk + "\n\n'You came,' she says, as if she'd thought you mightn't. 'Shall we?'\n\n(Haruka's with you now. The fireworks are at nine.)"), self.world)));
      if ($T($get(st, "yukata"))) {
        self.love("haruka", 3);
      }
      self.love("haruka", 2);
      self.sync_allies();
      return null;
    },
    class_menu: $f(function (window = false) {
      const self = this;
      let st, block, day, m, a, b, items;
      st = self.st;
      block = self.in_class();
      day = self.day_no();
      m = self.clock();
      if (((day === 5) && ((780 <= m) && (m < 900)) && $in($get(st, "test"), ["failed", "missed"]))) {
        self.say("Remedial maths. Mr. Gondo, you, and two boys from class C who are asleep. Two hours of quadratics.", "info");
        $set(st, "test", "remedial");
        self.pass_time((900 - m));
        self.say("Mr. Gondo signs your sheet. 'Passed. Barely. Go and be young.'", "good");
        return null;
      }
      if (!$T(block)) {
        self.say("Your desk. Somebody's written GENIE? on it in pencil. It was you.", "info");
        return null;
      }
      {
        const $461 = block;
        const $462 = $u($461);
        a = $462[0];
        b = $462[1];
      }
      if (((day === 3) && $eq(a, $get($get(CLASS, 0), 0)) && ($get(st, "test") == null))) {
        self.take_test();
        return null;
      }
      items = [["Pay attention", (() => self.lesson("attend", b))], ["Doodle in the margins", (() => self.lesson("doodle", b))], ["Look out of the window", (() => self.lesson("window", b))], ["Sleep", (() => self.lesson("sleep", b))]];
      if (((($463) => {
        let m_;
        for (const $464 of $463) {
          m_ = $464;
          if ((m_.role === "haruka")) return true;
        }
        return false;
      })(self.area.mobs) && !($T(self.done_today("note"))))) {
        $n.insert(items, 1, ["Pass Haruka a note", (() => self.lesson("note", b))]);
      }
      self.open_menu($fmt("Class (%s, till %02d:%02d):", [($eq(a, $get($get(CLASS, 0), 0)) ? "maths" : "Japanese literature"), Math.floor(b / 60), $mod(b, 60)]), items);
      return null;
    }, ["window"]),
    lesson: function (how, end) {
      const self = this;
      let st;
      st = self.st;
      if ((how === "attend")) {
        self.say("You pay attention. Mr. Gondo, startled, calls on you twice. You get one right.", "info");
        $set(st, "study", Math.min(6, ($get(st, "study") + 1)));
      } else if ((how === "note")) {
        $n.append($get(st, "today"), "note");
        if ($T(self.test("Nerve", 0, "Nerve, to pass a note"))) {
          self.say(fill("You fold a note ('Do you know Vega is 25 light years away?') and pass it along the row. Haruka reads it, and goes pink, and writes back: a little drawing of a cat looking at a star.", self.world), "heart");
          self.love("haruka", (($get($get(st, "aff"), "haruka") < 30) ? 3 : 5));
        } else {
          self.say("Mr. Gondo intercepts your note, unfolds it, and reads it out to the whole class. It's about Vega. Everyone laughs. Haruka laughs too, but she looks at you while she does it.", "bad");
          self.love("haruka", 1);
        }
      } else if ((how === "doodle")) {
        if (($in($get(self.st, "pari"), ["out", "bottle"]) && $T(self.today("doodle_pari")))) {
          self.say($fmt1("You doodle Pari in the margin of your maths book: the smoke, the bangles, the enormous eyes. She sees it %s, and goes the colour of a sunset.", (($get(self.st, "pari") === "out") ? "over your shoulder" : "through the glass of the bottle")), "genie");
          self.love("pari", 2);
        } else {
          self.say("You draw a robot fighting a different robot.", "info");
        }
      } else if ((how === "window")) {
        self.say("You look out of the window at the sky, and the sea, and, in the reflection, at Haruka, looking out of the window at the sky.", "info");
      } else if ((self.effect() === "glow")) {
        self.say("You try to sleep. You are glowing. Mr. Gondo throws a piece of chalk at the light.", "bad");
      } else {
        self.say("You sleep, and dream about Haruka's hair, and a bottle the size of a house.", "info");
      }
      self.pass_time($max2(1, $sub(end, self.clock())));
      if (!$T(self.overlay)) {
        self.say($fmt1("The bell goes. %s.", self.date_text()), "info");
      }
      return null;
    },
    take_test: function () {
      const self = this;
      let st, mod;
      st = self.st;
      mod = ((-$get(st, "study") * 2) + 4);
      if (($get(self.p, "club") === "Science")) {
        mod = (mod - 3);
      }
      self.say("The maths test. Mr. Gondo hands out the papers face down, and says 'Begin', and the room goes silent but for pencils.", "info");
      if ($T(self.test("Smarts", mod, "The test"))) {
        $set(st, "test", "passed");
        self.say("You know this. You KNOW this. You finish with ten minutes to spare, and check it twice.", "good");
        self.news("You passed the maths test.");
        $n.append(self.pending, ["fn", (() => self.haruka_test(true))]);
      } else {
        $set(st, "test", "failed");
        self.say("Question four is about trains. It's always about trains. You stare at it until the bell goes. (Remedial class: Saturday at one.)", "bad");
        self.news("You failed the maths test. Remedial class, Saturday at one.");
      }
      self.pass_time($sub($get($get(CLASS, 0), 1), self.clock()));
      return null;
    },
    haruka_test: function (passed) {
      const self = this;
      if (((($465) => {
        let m;
        for (const $466 of $465) {
          m = $466;
          if ((m.role === "haruka")) return true;
        }
        return false;
      })(self.area.mobs) && $T(passed))) {
        self.say("When the papers come back, Haruka leans across the aisle to look at yours, and smiles. 'You did well!'", "heart");
        self.love("haruka", 3);
      }
      return null;
    },
    can_wish: function (wid) {
      const self = this;
      let st;
      st = self.st;
      if ((self.wishes() >= 7)) {
        return false;
      }
      if ((wid === "normal")) {
        return $T(st.get("effect"));
      }
      if ($in(wid, $get(st, "wishes"))) {
        return false;
      }
      if ((wid === "free")) {
        return $and($get(st, "free_known"), () => ($get(st, "pari") !== "free"));
      }
      if ((wid === "lost")) {
        return ($in("met:ryuji", $get(st, "once")) || $in("ryuji", self.clues) || ($get(st, "ryuji") === "asked"));
      }
      if ((wid === "ace")) {
        return (($get(st, "test") == null) && $lt(self.turn, turn_at(3, $get($get(CLASS, 0), 0))));
      }
      return true;
    },
    wish_menu: function () {
      const self = this;
      let st, items, wid;
      if (!($T(self.ready()))) {
        return null;
      }
      st = self.st;
      if (($get(st, "pari") === "unfound")) {
        self.say("You wish, very hard, that things were different. Nothing happens. It never does.", "info");
        return null;
      }
      if (($get(st, "pari") === "free")) {
        self.say("Pari's free. She tried a wish once, after: she meant to make toast and she made a toaster, a very angry one. She doesn't do wishes any more.", "genie");
        return null;
      }
      if ((self.wishes() >= 7)) {
        self.say("Pari shakes her head, smiling. 'Seven, master. That's all of them. I've passed! At midnight on Sunday the Board will send for me.' Her smile slips, just a little.", "genie");
        return null;
      }
      items = [];
      for (const $467 of WISH_ORDER) {
        wid = $467;
        if ($T(self.can_wish(wid))) {
          $n.append(items, [$fmt1("'%s'", $get($get(WISHES, wid), 0)), (($w) => ((w = $w) => self.make_wish(w)))(wid)]);
        }
      }
      $n.append(items, ["Say it in your own words...", $attr(self, "wish_words")]);
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt("You hold the bottle. %s (%d of 7 granted)", [(($get(st, "pari") === "out") ? "Pari leans in, eager." : "It hums."), self.wishes()]), items);
      return null;
    },
    wish_words: function () {
      const self = this;
      let pm;
      pm = self.ally_mob("pari");
      self.talk = $d(["mob", ($T(pm) ? pm : Mob("pari", "Pari", ...self.pos)), "mode", "wish"]);
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say("(Type your wish, and press Return: 'I wish...')", "info");
      return null;
    },
    own_words: function (text) {
      const self = this;
      let t, why, words, best, wid;
      t = $n.strip($n.lower(text));
      if (!$T(t)) {
        return null;
      }
      self.say($fmt1("> %s", text), "you");
      for (const $469 of REFUSE_WORDS.items()) {
        const $470 = $u($469);
        why = $470[0];
        words = $470[1];
        if ((($471) => {
          let w;
          for (const $472 of $471) {
            w = $472;
            if ($in(w, t)) return true;
          }
          return false;
        })(words)) {
          self.say($get(REFUSED, why), "genie");
          if (((why === "love") && $T(self.once("refused_love")))) {
            self.love("pari", 1);
          }
          return null;
        }
      }
      best = null;
      for (const $473 of WISH_ORDER) {
        wid = $473;
        if ((($474) => {
          let k;
          for (const $475 of $474) {
            k = $475;
            if ($in(k, t)) return true;
          }
          return false;
        })($get($get(WISHES, wid), 1))) {
          best = wid;
          break;
        }
      }
      if ((best == null)) {
        self.say("Pari frowns, and counts on her fingers, and frowns harder. 'I don't know how to do that one, master. Can you say it another way?'", "genie");
        return null;
      }
      if (!($T(self.can_wish(best)))) {
        self.say(($in(best, $get(self.st, "wishes")) ? "Pari shakes her head. 'You've wished that one already, master. The Board doesn't count the same wish twice.'" : "'I can't do that one now, master.'"), "genie");
        return null;
      }
      $K(self.make_wish, self, [best], {said: text});
      return null;
    },
    make_wish: $f(function (wid, said = null) {
      const self = this;
      let st, say, _, text, eff, old, n;
      st = self.st;
      {
        const $477 = $get(WISHES, wid);
        const $478 = $u($477);
        say = $478[0];
        _ = $478[1];
        text = $478[2];
        eff = $478[3];
      }
      if (($get(st, "pari") === "bottle")) {
        $set(st, "pari", "out");
        self.say("You rub the bottle. FOOMP: Pari pops out, already rolling up her sleeves. 'A WISH?'", "genie");
        self.sync_allies();
      }
      self.say(fill($fmt1("'%s'", ($T(said) ? said : say)), self.world), "you");
      $n.append($get(st, "wishes"), wid);
      self.sound.play("spell");
      self.flash(...self.pos, "puff");
      if ((wid === "free")) {
        self.free_pari();
        return null;
      }
      old = st.get("effect");
      if (($T(eff) && $T(old) && !$eq(old, eff))) {
        self.say("Whatever she did before fizzles out with a pop.", "genie");
      }
      if ($T(eff)) {
        $set(st, "effect", eff);
      }
      if ((wid === "normal")) {
        $set(st, "effect", null);
      }
      self.say(fill(text, self.world), "genie");
      self.wish_outcome(wid);
      n = self.wishes();
      self.say($fmt("(Wishes granted: %d of 7.%s)", [n, ((n === 7) ? " Pari's going to pass!" : "")]), "quest");
      self.render();
      if (!(wid === "normal")) {
        $n.append(self.pending, ["after_wish", wid]);
      }
      self.end_turn();
      return null;
    }, ["wid", "said"]),
    wish_outcome: function (wid) {
      const self = this;
      let st, a, pos, city, spots, ar;
      st = self.st;
      a = self.area;
      if ((wid === "money")) {
        self.gain("dinars");
      } else if ((wid === "date")) {
        self.gain("dates");
      } else if ((wid === "lunch")) {
        if (($in(a.site, ["school", "roof"]) && $T(self.school_day()) && (($479) => (470 <= $479) && ($479 < 930))(self.clock()))) {
          self.say("Classroom 2-B goes silent, then mad. Thirty-one teenagers fall on a roast camel. Mr. Gondo confiscates the platter and, later, the hump. Everyone agrees it's the best lunch they've ever had.", "info");
          if ((($480) => {
            let m;
            for (const $481 of $480) {
              m = $481;
              if ((m.role === "haruka")) return true;
            }
            return false;
          })(a.mobs)) {
            self.say("Haruka, a pomegranate seed on her chin, laughs until she cries. 'Did you... MAKE this?'", "heart");
            self.love("haruka", 4);
          }
          self.pass_time(20);
        } else {
          pos = self.near_free(a, ...self.pos);
          if ($T(pos)) {
            $set(a.items, pos, "camel");
            $set(st, "camel", [$b.list(a.key), $b.list(pos)]);
          }
          self.say("A small crowd gathers. Someone takes a photo. Someone else, eventually, takes a leg.", "info");
        }
        self.love("pari", 2, "she's proud of that camel");
      } else if ((wid === "with")) {
        self.teleport_to_haruka();
      } else if ((wid === "lost")) {
        if ($in($get(st, "ryuji"), ["rescued"])) {
          self.say("Pari frowns. 'He's already... found? Oh. Well. Somebody, somewhere, is lost now. Sorry, somebody.'", "genie");
        } else {
          $set(st, "ryuji", "lost");
          city = self.get_area(["city"]);
          spots = (($482) => {
            const $r = [];
            let p;
            for (const $483 of $482) {
              p = $483;
              if (!((($get(p, 1) <= 8) && !($T(city.mob_at(...p)))))) continue;
              $r.push(p);
            }
            return $r;
          })(city.woods);
          $set(st, "ryuji_spot", $b.list(random.choice(spots)));
          for (const $484 of self.cache.values()) {
            ar = $484;
            ar.mobs = (($485) => {
              const $r = [];
              let m;
              for (const $486 of $485) {
                m = $486;
                if (!((m.role !== "ryuji"))) continue;
                $r.push(m);
              }
              return $r;
            })(ar.mobs);
          }
          self.news("Ryuji Kurosawa is lost in the woods behind the shrine.");
        }
      } else if ((wid === "ace")) {
        if (($get(st, "test") == null)) {
          $set(st, "test", "cancelled");
          self.news("The maths test was cancelled. The papers turned into playing cards.");
          self.flags.add("ace");
        }
      } else if ((wid === "normal")) {
      }
      if (((st.get("effect") === "carpet") && (wid === "fly"))) {
      }
      self.paint_needed = true;
      return null;
    },
    teleport_to_haruka: function () {
      const self = this;
      let st, w, site, spot, pos, city, area;
      st = self.st;
      w = self.where("haruka");
      if ($T(self.ally_mob("haruka"))) {
        self.say("Pari looks at you, and at Haruka beside you. 'You ARE with her, master.'", "genie");
        return null;
      }
      if (!$T(w)) {
        city = self.get_area(["city"]);
        $set(st, "hover", [["city", "beach"], (self.turn + 30)]);
        pos = self.near_free(city, ...$get(DATE_SPOTS, "beach"));
        self.enter(city, ($T(pos) ? pos : $get(DATE_SPOTS, "beach")), "spell");
        self.refresh_people();
        self.say(fill("...and you and Haruka are standing on the beach, together, in the wind. She was on her way home. She looks at you, and at the sea, and at you. 'How did we get here?' 'I... walk fast?' She laughs, a little uncertainly.", self.world), "heart");
        self.love("haruka", 1);
        return null;
      }
      {
        const $487 = w;
        const $488 = $u($487);
        site = $488[0];
        spot = $488[1];
      }
      if ((site === "city")) {
        area = self.get_area(["city"]);
        pos = self.spot_pos(area, spot);
      } else {
        area = self.get_area(["bld", site]);
        pos = area.spots.get(spot);
      }
      pos = ($T(pos) ? self.near_free(area, ...pos) : area.start);
      self.enter(area, ($T(pos) ? pos : area.start), "spell");
      if ((site === "haruka")) {
        if ($T(self.where("hdad"))) {
          self.say("...and you are standing in the Shiomis' living room, at dinner. Mr. Shiomi looks at you over his glasses. Then he puts down his chopsticks, picks up a ladle, and chases you out of the house.", "bad");
          self.love("haruka", -4);
          self.go_outside();
        } else {
          self.say("...and you're in the Shiomis' house. Mrs. Shiomi drops a plate. 'Oh! A GUEST!' Haruka, upstairs, makes a sound like a kettle.", "info");
          self.love("haruka", -1);
        }
      } else if (((site === "school") && $T(self.in_class()))) {
        self.say($n.replace("...and you're sitting on Haruka's desk, cross-legged, in the middle of maths. Thirty-one people stare. Mr. Gondo says, very quietly, '{me}. Your own desk.'", "{me}", $get(self.p, "name")), "bad");
        self.love("haruka", -2);
      } else {
        self.say("...and you're beside Haruka. She jumps a foot in the air. 'WHERE did you come from?'", "info");
        self.love("haruka", -1);
      }
      return null;
    },
    after_wish: function (wid) {
      const self = this;
      self.paint_you();
      if (((wid === "free" || wid === "normal") || ($get(self.st, "pari") !== "out"))) {
        return null;
      }
      self.open_menu("Pari looks at you, hopeful and anxious. 'Was that what you meant?'", (($489) => {
        const $r = [];
        let label, n, text;
        for (const $490 of $489) {
          const $491 = $u($490);
          label = $491[0];
          n = $491[1];
          text = $491[2];
          $r.push([label, (($n, $t) => ((n = $n, t = $t) => self.react(n, t)))(n, text)]);
        }
        return $r;
      })(AFTER_WISH));
      return null;
    },
    react: function (n, text) {
      const self = this;
      self.say(text, ((n > 0) ? "genie" : "info"));
      self.love("pari", n);
      return null;
    },
    ask_pari_wish: function (mob) {
      const self = this;
      let st, aff;
      st = self.st;
      aff = $get($get(st, "aff"), "pari");
      if (($get(st, "pari") === "free")) {
        self.npc_say(mob, "My wish? It came true. You know which.");
        return null;
      }
      if ((aff < 30)) {
        self.npc_say(mob, "What do I wish for? ...Master, genies don't wish. We're the ones who grant. That's what we're for.");
        self.say("(She isn't ready to tell you. Not yet.)", "info");
        return null;
      }
      self.npc_say(mob, "...No one's ever asked me that. Not in twelve hundred years. Not the sultan, not the pirate, not the lady with the tea. I wish... I wish I could choose. Just once. Where I go, who I'm with. When the Board sends me off, I never get to choose. ...That's silly. Forget I said it.");
      if ($T(self.once("pari_wish"))) {
        self.love("pari", 8);
        self.learn("pari_wish");
        self.learn("free");
        $set(st, "free_known", true);
        self.say("(You could wish her FREE. It would cost you a wish: the last she'd ever grant.)", "quest");
      }
      return null;
    },
    free_pari: function () {
      const self = this;
      let st;
      st = self.st;
      $set(st, "pari", "free");
      $set(st, "effect", null);
      self.sound.play("quest");
      self.story(fill("FREE\n\n'I wish you were free, Pari.'\n\nPari doesn't move. Pari doesn't say anything. For a long moment the only sound is the sea.\n\nThen the bottle in your hand goes cold, and light pours out of her: out of her hair and her eyes and her hands, gold, then white, and the smoke where her legs should be thins, and is gone, and she drops, a foot, onto the ground, onto two bare feet, and staggers, and you catch her.\n\nShe looks at her feet. She wiggles her toes.\n\n'Oh,' she says. 'Oh. Oh, they're COLD.' She's laughing. She's crying. 'Why would you... you wasted a WISH. On ME. You absolute...' She grabs your hands. 'Thank you. {me}. Thank you.'\n\n(Pari is free: a girl, and her own. She'll grant no more wishes, and no Board can call her back.)", self.world));
      self.love("pari", 20);
      self.news("You wished Pari free.");
      self.sync_allies();
      self.paint_you();
      self.end_turn();
      return null;
    },
    fireworks_check: function () {
      const self = this;
      let st, m, dx, dy, near, h, text, items;
      st = self.st;
      if (($T(st.get("fireworks")) || (self.day_no() !== SUNDAY))) {
        return null;
      }
      m = self.clock();
      if (!(((FIREWORKS <= m) && (m < (FIREWORKS + 30))))) {
        return null;
      }
      if ((self.area.kind !== "city")) {
        if ($T(self.once("fireworks_inside"))) {
          self.say("Through the walls you hear it: the first firework, over the bay. BOOM. Then another.", "quest");
        }
        return null;
      }
      $set(st, "fireworks", true);
      for (const $492 of [[-2, -3], [3, -4], [0, -5]]) {
        const $493 = $u($492);
        dx = $493[0];
        dy = $493[1];
        self.flash($add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy), "firework");
      }
      self.sound.play("shot");
      near = [];
      h = $or(self.ally_mob("haruka"), () => (($494) => {
        let mob;
        for (const $495 of $494) {
          mob = $495;
          if (!(((mob.role === "haruka") && (($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) <= 4)))) continue;
          return mob;
        }
        return null;
      })(self.area.mobs));
      if ($T(h)) {
        $n.append(near, "haruka");
      }
      if ($T(self.pari_here())) {
        $n.append(near, "pari");
      }
      text = "TANABATA\n\nBOOM.\n\nThe first firework opens over the bay: a chrysanthemum of gold, and the whole town goes 'Ohhh' at once. Then red. Then blue, and green, and a willow of silver that hangs and hangs and falls into the sea.\n\n";
      if (($in("haruka", near) && $in("pari", near))) {
        text = $iadd(text, "Haruka is on one side of you, her face lit up gold, then red, then blue. Pari is on the other, for once not saying anything at all.\n\n");
      } else if ($in("haruka", near)) {
        text = $iadd(text, "Haruka is beside you, her face lit up gold, then red, then blue. She isn't watching the fireworks. She's watching you watch them.\n\n");
      } else if ($in("pari", near)) {
        text = $iadd(text, "Pari is beside you, her smoke turning gold, then red, then blue. 'In my day,' she whispers, 'only caliphs had these.'\n\n");
      } else {
        text = $iadd(text, "You watch them alone. It's still beautiful.\n\n");
      }
      text = $iadd(text, "If you're going to say it, it's now.");
      self.story(text);
      items = [];
      if ($in("haruka", near)) {
        $n.append(items, ["Tell Haruka how you feel", (() => self.confess("haruka"))]);
      }
      if ($in("pari", near)) {
        $n.append(items, ["Tell Pari how you feel", (() => self.confess("pari"))]);
      }
      $n.append(items, ["Say nothing, and watch the fireworks", (() => self.confess(null))]);
      $n.append(self.pending, ["fn", (() => self.open_menu("The fireworks:", items))]);
      return null;
    },
    confess: function (who) {
      const self = this;
      let st, plain, lead, a, need, text, items;
      st = self.st;
      $set(st, "confessed", who);
      if ((who == null)) {
        $set(st, "answer", null);
        self.say("You say nothing. The fireworks go on, and on, and end, and the town goes 'Ohhh' one last time.", "info");
        $n.append(self.pending, ["fn", $attr(self, "after_fireworks")]);
        return null;
      }
      plain = self.test("Nerve", -2, "Nerve");
      lead = $mod(($T(plain) ? "You say it plainly, the way Mum said: '%s, I like you. I've liked you for a long time.'" : "Your voice cracks on the first word, and on the third, and you say it anyway, all of it, in a rush: '%s, I like you, I have for ages, I'm sorry, I mean I'm not sorry, I like you.'"), ((who === "haruka") ? "Haruka" : "Pari"));
      if ((who === "haruka")) {
        a = $get($get(st, "aff"), "haruka");
        need = 65;
        if ((($get(st, "ryuji") === "asked") && (st.get("asked") !== "yes"))) {
          need = (need + 10);
        }
        if ((st.get("asked") === "yes")) {
          need = (need - 10);
        }
        if ((a >= need)) {
          $set(st, "answer", "yes");
          text = HARUKA_YES;
        } else if ((a >= (need - 20))) {
          $set(st, "answer", "friends");
          text = HARUKA_FRIENDS;
        } else {
          $set(st, "answer", "no");
          text = HARUKA_NO;
        }
        self.story(fill($add((("CONFESSION\n\n" + lead) + "\n\n"), text), self.world));
      } else {
        a = $get($get(st, "aff"), "pari");
        if ((a >= 65)) {
          $set(st, "answer", "yes");
          if (($get(st, "pari") === "free")) {
            self.story(fill($add((("CONFESSION\n\n" + lead) + "\n\n"), PARI_YES_FREE), self.world));
          } else {
            self.story(fill($add((("CONFESSION\n\n" + lead) + "\n\n"), PARI_YES_BOUND), self.world));
            items = ((self.wishes() < 7) ? [["'I wish you were free, Pari.'", (() => self.make_wish("free"))]] : []);
            items = $iadd(items, [["Say nothing. Hold her hand.", (() => self.say("You hold her hand. It's made of smoke, and warm, and it's there, for now.", "genie"))]]);
            $n.append(self.pending, ["fn", (() => self.open_menu("Pari, crying, in the light of the fireworks:", items))]);
          }
        } else {
          $set(st, "answer", "friends");
          self.story(fill($add((("CONFESSION\n\n" + lead) + "\n\n"), PARI_FRIENDS), self.world));
        }
      }
      $n.append(self.pending, ["fn", $attr(self, "after_fireworks")]);
      return null;
    },
    after_fireworks: function () {
      const self = this;
      self.open_menu("The festival goes on until eleven. The Board grades at midnight.", [["Stay until midnight", $attr(self, "to_midnight")], ["Walk about a while", (() => null)]]);
      return null;
    },
    to_midnight: function () {
      const self = this;
      self.say("You stay. The lanterns go out one by one. The town goes home.", "info");
      self.pass_time($max2(1, $sub(THE_END, self.turn)));
      return null;
    },
    the_end: function () {
      const self = this;
      let st, yes, fate;
      st = self.st;
      if (($get(st, "pari") === "free")) {
        fate = "free";
      } else if (($get(st, "pari") === "unfound")) {
        fate = "unfound";
      } else if ((self.wishes() >= 7)) {
        fate = "passed";
      } else {
        fate = "sealed";
      }
      $set(st, "fate", fate);
      yes = (st.get("answer") === "yes");
      $set(st, "ended", (((fate === "free") || ($T(yes) && ((st.get("confessed") === "haruka") || (fate === "passed")))) ? "won" : "done"));
      self.interrupt = true;
      self.sound.play((($get(st, "ended") === "won") ? "quest" : "death"));
      self.save();
      self.show_ending();
      return null;
    },
    ending_pages: function () {
      const self = this;
      let st, fate, who, ans, pages, d, h, title, lines, wid, won;
      st = self.st;
      fate = st.get("fate", "sealed");
      { const $496 = st.get("confessed"), $497 = st.get("answer");
        who = $496;
        ans = $497;
      }
      pages = [];
      $n.append(pages, fill($get(MIDNIGHT, fate), self.world));
      d = ["WHAT BECAME OF EVERYONE", ""];
      h = $get($get(st, "aff"), "haruka");
      if (((who === "haruka") && (ans === "yes"))) {
        $n.append(d, $get(END_HARUKA, "yes"));
      } else if (((who === "haruka") && (ans === "friends"))) {
        $n.append(d, $get(END_HARUKA, "friends"));
      } else if ((who === "haruka")) {
        $n.append(d, $get(END_HARUKA, "no"));
      } else if ((($get(st, "ryuji") === "asked") && (st.get("asked") !== "yes"))) {
        $n.append(d, $get(END_HARUKA, "ryuji"));
      } else if ((h >= 50)) {
        $n.append(d, $get(END_HARUKA, "unsaid"));
      } else {
        $n.append(d, $get(END_HARUKA, "stranger"));
      }
      $n.append(d, "");
      if ((fate === "free")) {
        $n.append(d, $get(END_PARI_FREE, (((who === "pari") && (ans === "yes")) ? "yes" : "friend")));
      } else if ((fate === "passed")) {
        $n.append(d, $get(END_PARI_PASSED, (((who === "pari") && (ans === "yes")) ? "love" : "friend")));
      } else if ((fate === "sealed")) {
        $n.append(d, END_PARI_SEALED);
      } else {
        $n.append(d, END_PARI_UNFOUND);
      }
      $n.append(d, "");
      $n.append(d, END_DAI);
      $n.append(d, "");
      if (($get(st, "ryuji") === "rescued")) {
        $n.append(d, $get(END_RYUJI, "rescued"));
      } else if ((($get(st, "ryuji") === "asked") && (st.get("asked") !== "yes"))) {
        $n.append(d, $get(END_RYUJI, "dated"));
      } else {
        $n.append(d, $get(END_RYUJI, "else"));
      }
      $n.append(pages, fill($n.join("\n", d), self.world));
      title = $or(ENDING_TITLES.get([who, ans, fate]), () => $or(ENDING_TITLES.get([who, ans]), () => $or(ENDING_TITLES.get(fate), () => "The Long Way Round")));
      lines = [$fmt1("THE END: %s", $n.upper(title)), ""];
      $n.append(lines, $fmt1("Wishes granted: %d", self.wishes()));
      for (const $498 of $get(st, "wishes")) {
        wid = $498;
        $n.append(lines, $fmt1("  - %s", fill($get($get(WISHES, wid), 0), self.world)));
      }
      lines = $iadd(lines, ["", $fmt("Haruka: %s %d", [self.hearts(h), h]), $fmt("Pari:   %s %d", [self.hearts($get($get(st, "aff"), "pari")), $get($get(st, "aff"), "pari")])]);
      if ($T(st.get("tanzaku"))) {
        lines = $iadd(lines, ["", $fmt1("On the bamboo, your tanzaku: \"%s\"", $get(TANZAKU, $get(st, "tanzaku")))]);
      }
      lines = $iadd(lines, ["", "(Space for the menu; N for a new week.)"]);
      $n.append(pages, fill($n.join("\n", lines), self.world));
      won = ($get(st, "ended") === "won");
      return [pages, won];
    },
    hearts: $static((n) => {
      let full;
      full = Math.floor(n / 20);
      return $add($mul("♥", full), $mul("♡", (5 - full)));
    }),
    show_ending: function () {
      const self = this;
      let pages, won;
      {
        const $499 = self.ending_pages();
        const $500 = $u($499);
        pages = $500[0];
        won = $500[1];
      }
      self.ending_won = won;
      self.overlay = "ending";
      self.overlay_text = $n.join("\n\n", pages);
      self.text_page = 0;
      self.paged_for = "ending";
      self.sound.tune = ($T(won) ? "happy" : "sad");
      self.render();
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let out, page;
      if ((self.overlay === "ending")) {
        out = [];
        for (const $501 of $get(self.ending_pages(), 0)) {
          page = $501;
          out = $iadd(out, $super(Game, "text_pages").call(self, self.fit_lines(page)));
        }
        return out;
      }
      return $super(Game, "text_pages").call(self, self.fit_lines(text));
    },
    fit_lines: function (text) {
      const self = this;
      let W, em, width, out, line, body, lead, hang, cur, word;
      W = $get(self.screen.size(), 0);
      em = $max2(1, self.screen.measure(F(...MONO), "M"));
      width = Math.max(28, Math.min(64, Math.trunc(((W - 80) / em))));
      out = [];
      for (const $502 of $n.split(text, "\n")) {
        line = $502;
        if (($b.len(line) <= width)) {
          $n.append(out, line);
          continue;
        }
        body = $n.lstrip(line, " ");
        lead = $slice(line, null, ($b.len(line) - $b.len(body)));
        hang = $add(lead, ($in($slice(body, null, 2), ["- ", "> "]) ? "  " : ""));
        cur = lead;
        for (const $503 of $n.split(body)) {
          word = $503;
          if (($T($n.strip(cur)) && ((($b.len(cur) + 1) + $b.len(word)) > width))) {
            $n.append(out, cur);
            cur = $add(hang, word);
          } else {
            cur = $add($add(cur, ($T($n.strip(cur)) ? " " : "")), word);
          }
        }
        $n.append(out, cur);
      }
      return $n.join("\n", out);
    },
    next_page: function () {
      const self = this;
      let st, title;
      if ((self.overlay === "ending")) {
        self.overlay = ($T($getattr(self, "ending_won", false)) ? "won" : "doom");
        st = self.st;
        title = "WISHFUL THINKING\n\n";
        if (((st.get("answer") === "yes") && (st.get("confessed") === "haruka"))) {
          title = $iadd(title, "Under the fireworks, she said yes.");
        } else if ((st.get("answer") === "yes")) {
          title = $iadd(title, "A genie, wished free, chose you.");
        } else if ((st.get("fate") === "free")) {
          title = $iadd(title, "You wished her free.");
        } else {
          title = $iadd(title, "The fireworks ended. The Board graded.");
        }
        self.overlay_text = (title + "\n\n(Space for the menu; N for a new week.)");
        self.render();
        return true;
      }
      return false;
    },
    close_overlay: function () {
      const self = this;
      let was;
      was = self.overlay;
      $super(Game, "close_overlay").call(self);
      if (((was === "story") && !$T(self.overlay))) {
        self.run_pending();
      }
      return null;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["You", $attr(self, "show_sheet")], ["Diary", $attr(self, "journal")], ["Wait for something to happen", $attr(self, "wait_until")], ["Wait until morning", $attr(self, "wait_morning")]];
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ($in(self.overlay, ["won", "doom", "ending"])) {
        self.new_game();
        return null;
      }
      self.open_menu("Start a new week in Hoshimizu? This one's gone for good.", [["Yes, a new week", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, st, lines, wid, seen, it, n;
      if (($T(self.busy) || $T(self.talk) || !($T($getattr(self, "p", null))))) {
        return null;
      }
      { const $504 = self.p, $505 = self.st;
        p = $504;
        st = $505;
      }
      lines = [$fmt("%s, second-year, %s", [$get(p, "name"), $get($get(CLUBS, $get(p, "club")), 1)]), ""];
      $n.append(lines, $n.join("  ", (($506) => {
        const $r = [];
        let s;
        for (const $507 of $506) {
          s = $507;
          $r.push($fmt("%s %d", [s, self.stat(s)]));
        }
        return $r;
      })(STATS)));
      $n.append(lines, $fmt1("¥%d", $get(p, "yen")));
      if ($T(self.effect())) {
        $n.append(lines, $fmt1("Right now you're %s (until midnight).", $get(EFFECT_NAMES, self.effect())));
      }
      lines = $iadd(lines, ["", $fmt("Haruka  %s %d", [self.hearts($get($get(st, "aff"), "haruka")), $get($get(st, "aff"), "haruka")])]);
      if (($get(st, "pari") !== "unfound")) {
        $n.append(lines, $fmt("Pari    %s %d", [self.hearts($get($get(st, "aff"), "pari")), $get($get(st, "aff"), "pari")]));
        $n.append(lines, "");
        $n.append(lines, $fmt("Wishes granted: %d of 7%s", [self.wishes(), (($get(st, "pari") === "free") ? " (Pari is free)" : "")]));
        for (const $508 of $get(st, "wishes")) {
          wid = $508;
          $n.append(lines, $fmt1("  - %s", fill($get($get(WISHES, wid), 0), self.world)));
        }
      }
      if ($T($get(p, "items"))) {
        lines = $iadd(lines, ["", "You're carrying:"]);
        seen = [];
        for (const $509 of $get(p, "items")) {
          it = $509;
          if ($in(it, seen)) {
            continue;
          }
          $n.append(seen, it);
          n = $n.count($get(p, "items"), it);
          $n.append(lines, $fmt("  - %s%s", [ITEM_TEXT.get(it, it), ((n > 1) ? $fmt1(" (x%d)", n) : "")]));
        }
      }
      self.overlay = "you";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let st, out, day, left;
      st = self.st;
      out = [];
      day = self.day_no();
      if (($get(st, "pari") === "unfound")) {
        $n.append(out, "- Something's glinting in the sand on the beach.");
      }
      if (($T(self.school_day()) && (self.clock() < 930))) {
        $n.append(out, $fmt1("- School: half past eight%s. Sit at your desk.", ((day === 5) ? ", till noon" : "")));
      }
      if ((($get(st, "test") == null) && (day <= 3))) {
        $n.append(out, $fmt1("- The maths test: Thursday morning (studied: %d).", $get(st, "study")));
      }
      if (($in($get(st, "test"), ["failed", "missed"]) && (day <= 5))) {
        $n.append(out, "- Remedial maths: Saturday at one, classroom 2-B.");
      }
      if (($get(st, "pin") === "lost")) {
        $n.append(out, "- Find Haruka's hairpin, a little silver star.");
      }
      if (($get(st, "pin") === "have")) {
        $n.append(out, "- Give Haruka back her hairpin.");
      }
      if (((st.get("asked") !== "yes") && (day < SUNDAY))) {
        $n.append(out, "- Ask Haruka to the Star FESTIVAL.");
      }
      if ((st.get("asked") === "yes")) {
        $n.append(out, "- Sunday, seven o'clock: meet Haruka at the shrine's torii.");
      }
      if (($get(st, "ryuji") === "lost")) {
        $n.append(out, "- Ryuji is lost in the woods behind the shrine.");
      }
      if ($in($get(st, "pari"), ["out", "bottle"])) {
        left = Math.max(0, (7 - self.wishes()));
        $n.append(out, $fmt1("- Pari needs %s by midnight on Sunday.", (left ? $fmt("%d more wish%s", [left, ((left === 1) ? "" : "es")]) : "no more wishes (she'll pass)")));
      }
      $n.append(out, "- The fireworks: Sunday at nine, at the shrine.");
      return out;
    },
    journal: function () {
      const self = this;
      let lines, cid, news;
      if (($T(self.busy) || $T(self.talk) || !($T($getattr(self, "st", null))))) {
        return null;
      }
      lines = $add(["YOUR DIARY", "", "To do:", ""], (($510) => {
        const $r = [];
        let x;
        for (const $511 of $510) {
          x = $511;
          $r.push(("  " + x));
        }
        return $r;
      })(self.todo()));
      lines = $iadd(lines, ["", "What you know:", ""]);
      for (const $512 of self.clues) {
        cid = $512;
        if ($in(cid, CLUES)) {
          $n.append(lines, ("  - " + $get(CLUES, cid)));
        }
      }
      news = self.st.get("news", []);
      if ($T(news)) {
        lines = $iadd(lines, $add(["", "This week:", ""], (($513) => {
          const $r = [];
          let n;
          for (const $514 of $513) {
            n = $514;
            $r.push(("  - " + n));
          }
          return $r;
        })(news)));
      }
      self.overlay = "journal";
      self.overlay_text = fill($n.join("\n", lines), self.world);
      self.render();
      return null;
    },
    ending_colour: function () {
      const self = this;
      return ((self.overlay === "won") ? ACCENT : GENIE);
    },
    map_area: function () {
      const self = this;
      return self.get_area(["city"]);
    },
    map_you: function (a) {
      const self = this;
      if ((self.area === a)) {
        return self.pos;
      }
      return $or(self.city_pos, () => a.start);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#f0d040" : $get(self.avg, t));
    },
    map_title: function (a) {
      const self = this;
      return $fmt1("%s   (yellow: doors; any key closes)", a.name);
    },
    toggle_map: function () {
      const self = this;
      let city;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      city = self.get_area(["city"]);
      if (!($b.any(city.seen))) {
        city.seen = $b.bytearray($mul($bytes([1]), $mul(city.w, city.h)));
      }
      $super(Game, "toggle_map").call(self);
      return null;
    },
    light_radius: function () {
      const self = this;
      let a;
      a = self.area;
      if (((a.kind !== "city") || !($T(self.night())))) {
        return null;
      }
      if ((self.effect() === "glow")) {
        return 10;
      }
      if ($T(self.festival())) {
        return 9;
      }
      return 6;
    },
    compute_visible: function () {
      const self = this;
      let vis, a, px, py, y, x;
      vis = $super(Game, "compute_visible").call(self);
      if (((self.effect() === "tall") && (self.area.kind === "city"))) {
        a = self.area;
        {
          const $515 = self.pos;
          const $516 = $u($515);
          px = $516[0];
          py = $516[1];
        }
        for (let $517 = Math.max(0, (py - 5)), $517e = $min2(a.h, (py + 6)); $517 < $517e; $517 += 1) {
          y = $517;
          for (let $518 = Math.max(0, (px - 7)), $518e = $min2(a.w, (px + 8)); $518 < $518e; $518 += 1) {
            x = $518;
            vis.add([x, y]);
            $set(a.seen, ($mul(y, a.w) + x), 1);
          }
        }
      }
      return vis;
    },
    you_tile: function () {
      const self = this;
      let eff;
      eff = self.effect();
      return ($T(eff) ? ("you_" + eff) : "you");
    },
    render_chrome: function () {
      const self = this;
      let p, st, a, here, clock, lines, cond, left, x, y;
      { const $519 = self.p, $520 = self.st;
        p = $519;
        st = $520;
      }
      a = self.area;
      here = a.name;
      if ((a.site === "school")) {
        here = $fmt1("Hoshimizu High: the %s", room_part(a, $get(self.pos, 0)));
      } else if ((a.kind === "city")) {
        {
          const $521 = self.pos;
          const $522 = $u($521);
          x = $522[0];
          y = $522[1];
        }
        here = ((((32 <= x) && (x <= 54)) && (y <= 9)) ? "the shrine" : (((x <= 22) && (y <= 9)) ? "the school yard" : (((14 <= y) && (y <= 24)) ? "the shopping street" : ((((25 <= y) && (y <= 31)) && (x < 39)) ? "the park" : (((25 <= y) && (y <= 31)) ? "the lookout" : ((y >= 32) ? "the beach" : "Hoshimizu"))))));
      }
      self.shell.set_status(cap(here));
      clock = self.date_text();
      if (!($T(st.get("ended")))) {
        left = $max2(0, $sub(THE_END, self.turn));
        clock = $iadd(clock, $fmt("   Tanabata midnight in %dd %dh", [Math.floor(left / DAY), Math.floor($mod(left, DAY) / 60)]));
      }
      self.shell.set_clock(clock);
      lines = [$fmt("%s (%s)", [$get(p, "name"), $get(p, "club")]), $fmt1("¥%d", $get(p, "yen")), $fmt("Nerve %d  Smarts %d", [self.stat("Nerve"), self.stat("Smarts")]), $fmt1("Style %d", self.stat("Style")), ""];
      $n.append(lines, $fmt1("Haruka %s", self.hearts($get($get(st, "aff"), "haruka"))));
      if (($get(st, "pari") !== "unfound")) {
        $n.append(lines, $fmt1("Pari   %s", self.hearts($get($get(st, "aff"), "pari"))));
        $n.append(lines, $fmt("Wishes %d/7%s", [self.wishes(), (($get(st, "pari") === "free") ? " free" : "")]));
      }
      if ($T($get(p, "items"))) {
        lines = $iadd(lines, $add([""], (($523) => {
          const $r = [];
          let it;
          for (const $524 of $523) {
            it = $524;
            $r.push(("+ " + it));
          }
          return $r;
        })($b.sorted(new $S($get(p, "items")), null, null))));
      }
      self.show_panel(lines);
      cond = [];
      if ($T(self.effect())) {
        $n.append(cond, $n.upper($get(EFFECT_NAMES, self.effect())));
      }
      if (($get(st, "pari") === "bottle")) {
        $n.append(cond, "PARI IN THE BOTTLE");
      }
      if (($T(self.in_class()) && !($T(self.at_school())))) {
        $n.append(cond, "CLASS IS ON");
      }
      if ($T(self.festival())) {
        $n.append(cond, "THE STAR FESTIVAL");
      }
      self.shell.set_condition($n.join("\n", cond));
      if ($T(st.get("ended"))) {
        self.sound.tune = (($get(st, "ended") === "won") ? "happy" : "sad");
      } else if (($T(self.festival()) && (a.kind === "city"))) {
        self.sound.tune = "festival";
      } else if ($T(self.night())) {
        self.sound.tune = "night";
      } else if ($in(a.site, ["school", "roof"])) {
        self.sound.tune = "school";
      } else if (((a.kind === "inside") && $T(self.pari_here()))) {
        self.sound.tune = "genie";
      } else {
        self.sound.tune = "town";
      }
      return null;
    },
  });
  $M.Game = Game;
}
