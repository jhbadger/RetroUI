// Written by tools/port_tilerpg.py from the Python TileRPG game handmedowns: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $class, $d, $del, $dels, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, time, deque, wrap, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, stone_blocks, F, MONO, S, DW, OUTLINE, composite, _ellipse, Figure, _flare, _legs, on_background, keys, SAVE_FILE, DAY, START, WEEKDAYS, T0, CLASS, LUNCH, SHIFT, FEST, LANTERNS, DAYS, LAST, ROLL_CALL, turn_at, THE_END, CITY_GROUND, INSIDE_FLOOR, WALKABLE, OPAQUE, SPRITES, STATS, BASE, HOBBIES, HAIR, HAIRDO, EYES, SKIN, SKINS, BOY_NAMES, GIRL_FOR, girl_name_for, PERSON_SHAPES, EYE, person, PEOPLE, ART, FX, ITEMS_ON_MAP, SLOTS, UNDER, SLOT_NAMES, OPTIONAL, LATER, TAGS, CLOTHES, DRESSES, NO_SKIRT, YUKATA, POCKETED, HOOKED, STRAPS_SHOW, STRAPLESS, CLINGY, DONE_UP, SEAMLESS, SOCKS, OPAQUE_TIGHTS, TROUSERS, LIGHT, NEEDS_BRA, FIRST_WARDROBE, OLD_YOU, SKIRTS, CROPPED, SETS, HEART_SET, BOW_SET, PEARL_SET, RED_SET, TEAM_SET, DENIM_SET, WEDDING_SET, COW_SET, BUNNY_SET, AIRLINE_SET, KNIGHTS_SET, ROSALIND_SET, SNOW_SET, MATCHING, CORSET_SHOWS, SOFT, HEELS, SHOE_KIND, outfit_tags, outfit_theme, outfit_style, hidden, straps_show, lines_show, TOP, DH, FIGURE, _torso, _arm, body_layers, plaid, TOOTH, houndstooth, garment, behind, shoes_for, FEET, shoe_pixels, PAJAMAS, makeup_pixels, tights_pixels, doll, MAP_HEAD, player_rows, player_pal, grass, gravel, plaster, window_in, papered, town_terrain, SIGNS, draw_sign, petals_on, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, Area, Mob, CITY_W, CITY_H, NORTH_ROOF, NORTH_FRONT, STREET, SOUTH_FRONT, SOUTH_ROOF, SITES, CAMPUS_DOOR, HOME_DOOR, GACHA, WC_DOORS, POND, CITY_SPOTS, DATE_SPOTS, make_city, SPOT_CHARS, ROOM_TILES, ROOMS, ROOM_NAMES, FLOOR_OF, KEEPER, CAMPUS_PARTS, HOME_PARTS, make_interior, room_part, WEEK, SCHEDULE, FEST_ROLES, ROLES, FIXED_NAMES, ROAMERS, HEARTS, FRIENDS, CLOSE, ROMANCE, KISS_AT, NIGHT_AT, STYLE_DISCOUNT, KNOWN_AT_START, SHOP, WEAR_SHOP, ITEM_TEXT, PACKS, SUPPLIES, GIFT_LIKES, STYLE_LIKES, generate_world, fill, make_person, BYES, HEALTH, TOPICS, ROLE_TALK, TOLD_TALK, YUI_AT_MAID, YUI_KNOWN, YUI_COWORKER, FIGURES, FIGURE_TEXT, FIRST_MEET_BUSTY, NOBRA_REACT, REGULAR_FIRST, REGULAR_YUI, REGULAR_AGAIN, REGULAR_FOLLOWS, REGULAR_CONFRONT, REGULAR_NO, REGULAR_NO_FAIL, REGULAR_HELP, REGULAR_HELP_ANYONE, REGULAR_PHONE, REGULAR_HOME_MIKA, REGULAR_HOME_ALONE, REGULAR_BANNED, STALK_TALK, THINGS, POCKETS_ALONE, POCKETS_MIKA, POCKETS_TALK, LOST_AT, LOST_ANY, WRAP_FIX, WRAP_ANY, YUKATA_MIKA, WALK_HOME, WALK_HOME_FIRST, WALK_BLOCKS, KISS_FIRST, KISS_AGAIN, NIGHT_ASK, NIGHT_GO, NIGHT_FIRST, NIGHT_GOOD, NIGHT_MEH, NIGHT_SAFE, SNEAK_HOME, MIKA_CURIOUS, MIKA_BOY_SAFE, MIKA_BOY_UNSAFE, MIKA_GIRL, NIGHT_KNICKERS, NIGHT_BRA, NIGHT_HOOKS, NIGHT_MATCH, NIGHT_SETS, NIGHT_NOBRA, OUTING_LOOKS, FIRST_LOOK, WIND_RISK, GUST_SAVED, GUST_LOST, GUST_KNICKERS, GUST_TIGHTS, SOAK_STEPS, SOAK_TIME, SHEER, SOAKED, SEE_THROUGH, SEE_THROUGH_BARE, UMBRELLA_UP, DRIED, JACKET_LEND, JACKET_LOVE, JACKET_BACK, GUST_SEEN, _once, ACCOMPLISHMENTS, EVENTS, EVENT_NAMES, MUM_WARNING, MUM_ARRIVES, MUM_DINNER, MUM_CHOPSTICKS, MUM_HOODIE, MUM_SUSPECTS, MUM_DOOR, MUM_TRUTH, MUM_KEPT, MUM_HALF, MUM_MISSED, END_MUM, SHOW_ASK, SHOW_BACKSTAGE, SHOW_WALK, SHOW_WALK_OK, SHOW_WALK_BAD, SHOW_TURN, SHOW_TURN_OK, SHOW_TURN_BAD, SHOW_FINALE, SHOW_RESULT, SHOW_MISSED, CONTEST_ASK, CONTEST_START, CONTEST_KENJI, CONTEST_NO_COSTUME, CONTEST_OTHER, CONTEST_WRONG_GAME, CONTEST_POSE, CONTEST_POSE_OK, CONTEST_POSE_BAD, CONTEST_LINE, CONTEST_LINE_OK, CONTEST_LINE_BAD, CONTEST_RESULT, CONTEST_KENJI_AFTER, CONTEST_KNOWS_LINE, CONTEST_SOLO, CONTEST_MISSED, JEALOUS, JEALOUS_CHOSEN, JEALOUS_LEFT, JEALOUS_BOTH, JEALOUS_LIE, JEALOUS_HEARD, KURODA_GRANT, KURODA_BLUE, BOW_REACT, HEART_REACT, PEARL_REACT, RED_REACT, TEAM_REACT, DENIM_REACT, WEDDING_REACT, COW_REACT, BUNNY_REACT, AIRLINE_REACT, KNIGHTS_REACT, ROSALIND_REACT, SNOW_REACT, SET_TALK, SET_FAVE, SET_LOVE, SET_FAVE_LOVE, ITEM_LOVE, REACT, ODD, odd_look, ODD_REACT, ODD_STREET, ODD_CLASS, ODD_MUM, ODD_BUY, MAKEUP_NEXT, MAKEUP_NOT_YET, MAKEUP_TEACH, ITEM_REACT, TRUTH, TRUTH_NEED, TRUTH_NOT_YET, OPENING, DRESS_HELP, FIRST_BRA, FIRST_BRA_MIKA, FIRST_BRA_ALONE, FIRST_LADIES, WRONG_LOO, WRONG_LOO_AGAIN, FIRST_PERIOD, FIRST_PERIOD_MIKA, FIRST_PERIOD_ALONE, STAINED, STAIN_HELP, WET, WET_WHERE, WET_HELP, GOSSIP, WORK_EVENTS, COWORKER, JOB_NAMES, JOB_PAY, JOB_BOSS, BOSS_JOB, JOB_DAYS, OUTINGS, OUTING_WHO, DATE_IMPRESS, DATE_WANTS, DATE_HINTS, DATE_GAIN, DATE_LOSS, TEXTS, MIKA_LATE, RAIN_TEXT, PLACES, INVITE, INVITE_YES, INVITE_NO, INVITE_MISSED, INVITE_LAPSED, INVITE_MET, MISSED_LOVE, KEPT_LOVE, NIGHT_PLACE, NIGHT_GAP, NIGHT_ODDS, NIGHT_TEXT, NIGHT_YES, NIGHT_NO, NIGHT_LAPSED, NIGHT_MEET, NIGHT_NOT_NOW, TEXTS_A_DAY, ASKED_YES, ASKED_NO, THEY_ASK, CONFESS, THE_CHOICE, END_MIKA, END_PARTNER, END_FRIENDS, ENDING_TITLES, MUSIC, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, SISTER, LOG_TAGS, PAGED, HELP, CLUES, CLUE_WORDS, LOVED_TOPICS, LESSONS, Game;
  datetime = $req("datetime");
  $M.datetime = datetime;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  time = $req("time");
  $M.time = time;
  deque = $req("collections").deque;
  $M.deque = deque;
  wrap = $req("textwrap").wrap;
  $M.wrap = wrap;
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
  mix = $req("art").mix;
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
  $M.mix = mix;
  $M.planks = planks;
  $M.rect = rect;
  $M.roof = roof;
  $M.shade = shade;
  $M.speckle = speckle;
  $M.stone_blocks = stone_blocks;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  S = $req("ui").S;
  $M.F = F;
  $M.MONO = MONO;
  $M.S = S;
  DW = $req("doll").DW;
  OUTLINE = $req("doll").OUTLINE;
  composite = $req("doll").composite;
  _ellipse = $req("doll").ellipse;
  Figure = $req("doll").Figure;
  _flare = $req("doll").flare;
  _legs = $req("doll").legs;
  on_background = $req("doll").on_background;
  $M.DW = DW;
  $M.OUTLINE = OUTLINE;
  $M.composite = composite;
  $M._ellipse = _ellipse;
  $M.Figure = Figure;
  $M._flare = _flare;
  $M._legs = _legs;
  $M.on_background = on_background;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "handmedowns";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2026, 4, 6, 7, 0);
  $M.START = START;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  T0 = (7 * 60);
  $M.T0 = T0;
  CLASS = [[540, 720], [780, 960]];
  $M.CLASS = CLASS;
  LUNCH = [720, 780];
  $M.LUNCH = LUNCH;
  SHIFT = [1020, 1260];
  $M.SHIFT = SHIFT;
  FEST = [1080, 1380];
  $M.FEST = FEST;
  LANTERNS = (21 * 60);
  $M.LANTERNS = LANTERNS;
  DAYS = 21;
  $M.DAYS = DAYS;
  LAST = (DAYS - 1);
  $M.LAST = LAST;
  ROLL_CALL = 555;
  $M.ROLL_CALL = ROLL_CALL;
  turn_at = (day, minute) => {
    return ($add($mul(day, DAY), minute) - T0);
  };
  $M.turn_at = turn_at;
  THE_END = turn_at(DAYS, 0);
  $M.THE_END = THE_END;
  CITY_GROUND = new $S(["road", "sidewalk", "street", "grass", "path", "dirt", "flowers", "crossing", "petals", "court", "track", "bridge", "alley"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["boards", "lino", "tiles", "carpet", "rug", "concrete", "chair", "spacefloor", "pinkfloor", "checker", "mat"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  WALKABLE = $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["exit", "stairs_up", "stairs_down"]));
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", $bits("|", new $S(["wall_plaster", "wall_shop", "wall_konbini", "wall_neon", "wall_concrete", "wall_brick", "window_ext", "roof_flat", "roof_kawara", "roof_red", "roof_green", "roof_pink", "door", "tree", "sakura", "hedge", "flats", "awning"]), (($1) => {
    const $r = new $S();
    let s;
    for (const $2 of $1) {
      s = $2;
      $r.add(("sign_" + s));
    }
    return $r;
  })(["konbini", "cafe", "arcade", "diner", "maid", "boutique", "thrift", "twinkle", "drug", "home", "ladies", "gents", "campus"])), "inside", new $S(["wall", "window", "bookcase", "blackboard", "lockers", "fridge", "clothes", "arcade_cab", "crane", "stall", "booth", "rack", "jewelcase", "dresser", "pharmacy", "isign_ladies", "isign_gents"])]);
  $M.OPAQUE = OPAQUE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  STATS = ["Nerve", "Smarts", "Style"];
  $M.STATS = STATS;
  BASE = $d(["Nerve", 7, "Smarts", 11, "Style", 4]);
  $M.BASE = BASE;
  HOBBIES = $d(["Games", [$d(["Nerve", 1, "Smarts", 1]), "games, mostly online, mostly with Kenji", "the crane game, and the arcade dates; Kenji has been your raid partner for six years"], "Anime", [$d(["Nerve", 2, "Style", -1]), "anime, and cosplay at conventions", "you have worn a wig in public before, so a skirt is just a costume (Nerve), and the maid café makes sense to you"], "Science", [$d(["Smarts", 3, "Nerve", -1]), "chemistry, the kind with fire", "lectures are easy, and Professor Kuroda takes you seriously, which helps with the cure"], "Sport", [$d(["Nerve", 1, "Style", 1, "Smarts", -1]), "running, badly, every morning", "Natsuki notices, and track pants are always in style"]]);
  $M.HOBBIES = HOBBIES;
  HAIR = $d(["Black", "#22202a", "Chestnut", "#6a3a22", "Honey", "#d8a050", "Pink", "#f098c0", "Silver", "#d0d4e0", "Dark blue", "#2a3466"]);
  $M.HAIR = HAIR;
  HAIRDO = ["Long", "Bob", "Ponytail", "Twin tails"];
  $M.HAIRDO = HAIRDO;
  EYES = $d(["Brown", "#6a3a22", "Blue", "#3a7ad8", "Green", "#3a9a5a", "Violet", "#8a4ad0", "Amber", "#d08a20"]);
  $M.EYES = EYES;
  SKIN = ["#f8e0cc", "#f0cca8", "#e0b48c", "#c89870", "#a87850"];
  $M.SKIN = SKIN;
  SKINS = ["fair", "light", "golden", "olive", "brown"];
  $M.SKINS = SKINS;
  BOY_NAMES = ["Kenta", "Shota", "Yuto", "Haruto", "Ren", "Sota", "Daiki", "Kaito", "Riku", "Takumi", "Minato", "Itsuki", "Akira", "Hiro"];
  $M.BOY_NAMES = BOY_NAMES;
  GIRL_FOR = $d(["Kenta", "Kana", "Shota", "Shoko", "Yuto", "Yuki", "Haruto", "Haruka", "Ren", "Rena", "Sota", "Sora", "Daiki", "Daisy", "Kaito", "Kaori", "Riku", "Riko", "Takumi", "Tamaki", "Minato", "Minami", "Itsuki", "Itsumi", "Akira", "Akari", "Hiro", "Hiromi"]);
  $M.GIRL_FOR = GIRL_FOR;
  girl_name_for = (boy) => {
    if ($in(boy, GIRL_FOR)) {
      return $get(GIRL_FOR, boy);
    }
    return ($slice(($in($slice(boy, -1), "aeiou") ? $slice(boy, null, -1) : boy), null, 9) + "ko");
  };
  $M.girl_name_for = girl_name_for;
  PERSON_SHAPES = $d(["B", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....kgeggegk....", "....kkkkkkkk....", ".....kkkkkk.....", "....wcccccccw...", "...ccccbcccccc..", "...ccccbcccccc..", "...kcccbcccck...", "....pppppppp....", "....ppp..ppp....", "....ppp..ppp....", "...sss....sss..."], "G", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "...hhhkkkkhhh...", "...hhgeggeghh...", "...hhkkkkkkhh...", "...hh.kkkk.hh...", "...hhwwwwwwhh...", "...hcccttccch...", "...kcccccccck...", "...kcccccccck...", "...pppppppppp...", "..pppppppppppp..", ".....kk..kk.....", ".....ss..ss....."], "T", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hgeggegh....", "....hkkkkkkh....", "......kkkk......", "....wcccccccw...", "...cccctccccc...", "...cccctccccc...", "...kcccccccck...", "....pppppppp....", "....ppp..ppp....", "....ppp..ppp....", "...sss....sss..."], "W", ["................", "....wwwwwwww....", ".....hhhhhh.....", "....hhhhhhhh....", "...hhhkkkkhhh...", "...hhgeggeghh...", "...hhkkkkkkhh...", "...hh.kkkk.hh...", "...hhwwwwwwhh...", "...hcccttccch...", "...kccwwwwcck...", "...kccwwwwcck...", "...ppwwwwwwpp...", "..pppwwwwwwppp..", ".....kk..kk.....", ".....ss..ss....."], "M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cwwwwc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "O", ["................", "................", "......kkkk......", ".....kkkkkk.....", "....hkkkkkkh....", "....hgeggegh....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....cccttccc....", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "A", ["................", "......hhhh......", ".....hhhhhh.....", ".....hhhhhh.....", "....hhkkkkhh....", "....hgeggegh....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....kcccccck....", "...kcccbbccck...", "....cccccccc....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "N", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hgeggegh....", "....hkkkkkkh....", "......kkkk......", "....wcccccccw...", "...ccccbcccccc..", "...ccccbcccccc..", "...kccccccccck..", "....cccccccc....", "....ppp..ppp....", "....ppp..ppp....", "....ss....ss...."], "K", ["................", "......hhhh......", "....hhhhhhhh....", "......kkkk......", ".....kkkkkk.....", "....kwwkkwwk....", "....wewwwwew....", ".....kwbbwk.....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", ".....pp..pp.....", ".....pp..ppkkk..", "....sss..sss.kk."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a2a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#2a2a36", shoes = "#2a2220", skin = $get(SKIN, 0), tie = null, collar = null, buttons = null, glasses = null, eye = EYE) => {
    return [shape, $d(["h", hair, "y", hair, "k", skin, "e", eye, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes, "b", ($T(buttons) ? buttons : shirt), "g", ($T(glasses) ? glasses : skin)])];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "buttons", "glasses", "eye"]);
  $M.person = person;
  PEOPLE = $d(["mika", $K(person, null, ["G", "#6a3a22", "#f07aa0", "#3a3a5a", "#f4f4f4", $get(SKIN, 0)], {tie: "#ffffff", collar: "#ffd0e0"}), "kenji", $K(person, null, ["B", "#1e1a20", "#4a6a3a", "#3a3a4a", "#e8e8e8", $get(SKIN, 1)], {collar: "#f4f4f4", buttons: "#4a6a3a", glasses: "#1a1a1a"}), "yui", $K(person, null, ["G", "#1a1620", "#f4f0e0", "#7a5aa0", "#5a3a2a", $get(SKIN, 0)], {tie: "#7a5aa0", collar: "#f4f0e0"}), "ren", $K(person, null, ["B", "#3a2418", "#f4f4f4", "#2a2a3a", "#1a1a1a", $get(SKIN, 2)], {collar: "#2a5aa0", buttons: "#2a5aa0"}), "natsuki", $K(person, null, ["T", "#c84a2a", "#2a6ad0", "#2a2a3a", "#f4f4f4", $get(SKIN, 2)], {tie: "#f4f4f4", collar: "#2a6ad0"}), "aya", $K(person, null, ["G", "#e8c860", "#1a1a1a", "#c83a5a", "#1a1a1a", $get(SKIN, 0)], {tie: "#f4d040", collar: "#1a1a1a"}), "kuroda", $K(person, null, ["O", "#c8c8c8", "#f4f4f4", "#3a3a3a"], {skin: $get(SKIN, 1), tie: "#3a5a3a", collar: "#f4f4f4", glasses: "#2a2a2a"}), "nurse", $K(person, null, ["N", "#3a2418", "#f8f8f8", "#a8c8e0", "#f4f4f4", $get(SKIN, 1)], {collar: "#a8c8e0", buttons: "#a8c8e0"}), "tanaka", $K(person, null, ["M", "#2a2a2a", "#3aa0e0", "#2a2a3a"], {skin: $get(SKIN, 1), tie: "#f0f0f0", collar: "#30c070"}), "hino", $K(person, null, ["F", "#5a5a5a", "#e8e0d0", "#a83a2a"], {skin: $get(SKIN, 2), collar: "#f4f4f4"}), "chouchou", $K(person, null, ["M", "#f0a0d0", "#2a1a2a", "#2a1a2a", "#1a1a1a", $get(SKIN, 0)], {tie: "#f070b0", collar: "#f4f4f4"}), "kanzaki", $K(person, null, ["F", "#1a1a1a", "#1a1a1a", "#1a1a1a", "#c83a3a", $get(SKIN, 0)], {collar: "#f4f4f4"}), "goro", $K(person, null, ["M", "#6a6a6a", "#8a6a3a", "#3a4a6a"], {skin: $get(SKIN, 3), tie: "#c8a040", collar: "#8a6a3a"}), "kiki", $K(person, null, ["G", "#a070e0", "#f4c0e0", "#5a3a8a", "#f4f4f4", $get(SKIN, 0)], {tie: "#f4f070", collar: "#f4f4f4"}), "sato", $K(person, null, ["A", "#e0e0e0", "#f8f8f8", "#5a7a9a"], {skin: $get(SKIN, 2), collar: "#f8f8f8", buttons: "#3a8a5a", glasses: "#8a6a3a"}), "momo", $K(person, null, ["F", "#3a2418", "#f8c8a0", "#7a4a3a"], {skin: $get(SKIN, 1), collar: "#f4f4f4"}), "pon", $K(person, null, ["K", "#3a2a1a", "#6a4a8a", "#3a2a4a", "#2a1a10", "#8a6a4a"], {collar: "#f0e8d8", buttons: "#1a1a1a"}), "student", $K(person, null, ["B", "#5a3a24", "#d8603a", "#3a4a6a"], {skin: $get(SKIN, 1), collar: "#f4f4f4"}), "student2", $K(person, null, ["G", "#3a2418", "#9ad0a0", "#3a4a6a"], {skin: $get(SKIN, 2), tie: "#f4f4f4", collar: "#f4f4f4"}), "salaryman", $K(person, null, ["M", "#1a1a1a", "#3a3a4a", "#2a2a3a"], {skin: $get(SKIN, 1), tie: "#3a6ac8", collar: "#f4f4f4"}), "granny", $K(person, null, ["A", "#e0e0e0", "#9a6aa0", "#5a4a5a"], {skin: $get(SKIN, 2), collar: "#f0f0f0"}), "lantern", $K(person, null, ["M", "#2a2a2a", "#2a4a8a", "#2a2a3a"], {skin: $get(SKIN, 3), tie: "#f4f4f4", collar: "#f4f4f4"}), "regular", $K(person, null, ["M", "#4a4038", "#c8b088", "#5a5040"], {skin: $get(SKIN, 0), collar: "#a89068", glasses: "#1a1a1a"})]);
  $M.PEOPLE = PEOPLE;
  ART = $d(["hit", [$d(["y", "#fff080", "o", "#f0a020"]), ["................", "................", "................", ".......y........", "...y...y...y....", "....y..o..y.....", ".....yoooy......", "..yyyoooooyyy...", ".....yoooy......", "....y..o..y.....", "...y...y...y....", ".......y........", "................", "................", "................", "................"]], "puff", [$d(["y", "#ffd0e8", "w", "#ffffff", "p", "#f0a0e0"]), ["................", "......yyy.......", "....yyywyyy.....", "...yywwwwwyy....", "..yywwppwwwyy...", "..ywwpppppwwy...", ".yywwppwppwwyy..", ".ywwwpwwwpwwwy..", ".yywwppwppwwyy..", "..ywwpppppwwy...", "..yywwppwwwyy...", "...yywwwwwyy....", "....yyywyyy.....", "......yyy.......", "................", "................"]], "heart", [$d(["r", "#ff5a9a", "w", "#ffd0e8"]), ["................", "................", "...rrr....rrr...", "..rwwrr..rrrrr..", ".rwwrrrrrrrrrrr.", ".rwrrrrrrrrrrrr.", ".rrrrrrrrrrrrrr.", "..rrrrrrrrrrrr..", "...rrrrrrrrrr...", "....rrrrrrrr....", ".....rrrrrr.....", "......rrrr......", ".......rr.......", "................", "................", "................"]], "sweat", [$d(["b", "#8ad0ff", "w", "#ffffff"]), ["................", "................", "............b...", "...........bb...", "..........bwbb..", "..........bbbb..", "...........bb...", "................", "................", "................", "................", "................", "................", "................", "................", "................"]], "lantern_fx", [$d(["o", "#ffb050", "y", "#fff0a0", "r", "#e05a3a"]), ["................", ".......r........", "......ooo.......", ".....ooyoo......", ".....oyyyo......", ".....ooyoo......", "......ooo.......", ".......r........", "................", "..........r.....", ".........ooo....", "........ooyoo...", "........oyyyo...", "........ooyoo...", ".........ooo....", "................"]]]);
  $M.ART = ART;
  FX = new $S(["hit", "puff", "heart", "sweat", "lantern_fx"]);
  $M.FX = FX;
  ITEMS_ON_MAP = new $S();
  $M.ITEMS_ON_MAP = ITEMS_ON_MAP;
  SLOTS = ["panties", "bra", "cami", "top", "bottom", "legs", "shoes", "hair", "jewel", "ears", "face", "scent", "bag"];
  $M.SLOTS = SLOTS;
  UNDER = ["panties", "bra", "cami"];
  $M.UNDER = UNDER;
  SLOT_NAMES = $d(["panties", "Knickers", "bra", "Bra", "top", "Top", "bottom", "Bottom", "shoes", "Shoes", "hair", "Hair", "jewel", "Jewellery", "ears", "Earrings", "face", "Make-up", "cami", "Camisole", "legs", "Legs", "scent", "Perfume", "bag", "Bag"]);
  $M.SLOT_NAMES = SLOT_NAMES;
  OPTIONAL = new $S(["bra", "cami", "legs", "hair", "jewel", "ears", "face", "scent", "bag"]);
  $M.OPTIONAL = OPTIONAL;
  LATER = ["cami", "legs", "hair", "jewel", "ears", "face", "scent", "bag"];
  $M.LATER = LATER;
  TAGS = ["cute", "cool", "elegant", "sporty", "casual", "bold", "boyish", "cosplay"];
  $M.TAGS = TAGS;
  CLOTHES = $d(["p_white", ["panties", "white cotton briefs", [], ["#f8f8f8", "#e0e0e8"], "briefs", 0, 0], "p_bow", ["panties", "pink briefs with a tiny bow", ["cute"], ["#f8b0c8", "#e04a7a"], "bow", 0, 0], "p_stripes", ["panties", "blue-and-white striped knickers", ["cute"], ["#f8f8f8", "#6aa0e8"], "stripes", 0, 0], "p_boyshorts", ["panties", "grey boyshorts", ["sporty"], ["#9a9aa8", "#7a7a88"], "shorts", 0, 0], "p_period", ["panties", "period knickers (black, very sensible)", [], ["#2a2a32", "#4a4a56"], "briefs", 0, 1500], "p_lace_black", ["panties", "black lace knickers", ["bold"], ["#1e1a22", "#4a3a52"], "lace", 0, 3000], "p_lace_lav", ["panties", "lavender lace knickers", ["elegant"], ["#c8a8f0", "#f4ecff"], "lace", 0, 2800], "p_velvet", ["panties", "red velvet knickers (they match the corset)", ["bold"], ["#b01028", "#e8506a"], "velvet", 0, 3200], "p_kitty", ["panties", "pink knickers with a Mochi-Neko kitten on the front", ["cute"], ["#f498bc", "#ffffff"], "kitty", 0, 1600], "p_seamless", ["panties", "seamless nude knickers (no lines, ever)", [], ["#e8c8b0", "#d8b8a0"], "briefs", 0, 1800], "p_leopard", ["panties", "leopard-print knickers", ["bold"], ["#d8a050", "#3a2414"], "leopard", 0, 3200], "p_lace_white", ["panties", "white lace knickers", ["elegant"], ["#fbf8f4", "#e4d8cc"], "lace", 0, 3000], "b_strapless", ["bra", "nude strapless bra (it stays up: it's a miracle)", [], ["#e8c8b0", "#c8a890"], "strapless", 0, 2800], "b_leopard", ["bra", "leopard-print bra", ["bold"], ["#d8a050", "#3a2414"], "leopardbra", 0, 3800], "b_stripes", ["bra", "blue-and-white striped bra (it matches the knickers)", ["cute"], ["#f8f8f8", "#6aa0e8"], "stripebra", 0, 1400], "b_lace_white", ["bra", "white lace bra", ["elegant"], ["#fbf8f4", "#e4d8cc"], "cups", 0, 3600], "c_cami", ["cami", "white cotton camisole", [], ["#f8f8f4", "#e8e8e0"], "cami", 0, 1200], "c_silk", ["cami", "champagne silk camisole", [], ["#f0dcc0", "#fff4e4"], "cami", 0, 3800], "l_black", ["legs", "opaque black tights", ["elegant", "cool"], ["#26222c", "#3a3440"], "tights", 1, 900], "l_white", ["legs", "white tights", ["cute"], ["#f4f2f0", "#ffffff"], "tights", 1, 900], "l_sheer", ["legs", "sheer black tights", ["elegant", "bold"], ["#2a2228", "#000000"], "sheer", 1, 1400], "l_fishnet", ["legs", "fishnet tights", ["bold", "cool"], ["#1e1a22", "#000000"], "fishnet", 1, 1500], "l_striped", ["legs", "black-and-grey striped footless tights", ["cool", "bold", "cosplay"], ["#26222c", "#8c8898"], "stripedtights", 1, 1200], "l_overknee", ["legs", "white over-the-knee socks", ["cute", "sporty", "cosplay"], ["#f8f6f4", "#dcd8e0"], "overknee", 1, 800], "l_slouch", ["legs", "slouchy red leg warmers over long white socks", ["sporty", "cosplay"], ["#d0243a", "#f8f6f4"], "slouch", 1, 1200], "l_warmer", ["legs", "long purple leg warmers over striped tights", ["cool", "cute", "cosplay"], ["#7a52c8", "#2a2036"], "longwarmer", 1, 1600], "l_orange", ["legs", "orange over-the-knee socks", ["bold", "cute"], ["#f47a20", "#d85c10"], "overknee", 1, 800], "b_sports", ["bra", "grey sports bra", ["sporty"], ["#9a9aa8", "#6a6a78"], "sports", 0, 0], "b_white", ["bra", "plain white bra", [], ["#f8f8f8", "#e0e0e8"], "cups", 0, 0], "b_pink", ["bra", "pink bra with lace trim", ["cute"], ["#f8b0c8", "#fff0f6"], "cups", 0, 0], "b_black", ["bra", "black lace bra", ["bold"], ["#1e1a22", "#4a3a52"], "cups", 0, 3500], "b_bralette", ["bra", "lavender bralette", ["elegant"], ["#c8a8f0", "#f4ecff"], "bralette", 0, 2500], "b_corset", ["bra", "red satin corset, laced up the back", ["bold", "elegant"], ["#c01830", "#3a0812"], "corset", 0, 6800], "b_kitty", ["bra", "pink bra, a little Mochi-Neko kitten on each cup", ["cute"], ["#f498bc", "#ffffff"], "kittybra", 0, 2400], "t_tee", ["top", "your old grey T-shirt (it says FRAG MASTER)", ["casual", "boyish"], ["#8a8a96", "#f0f0f0"], "tee", 0, 0], "t_hoodie", ["top", "your old Raid Night hoodie", ["casual", "boyish"], ["#3a3a5a", "#e0c040"], "hoodie", 0, 0], "t_blouse", ["top", "white blouse with puffed sleeves", ["cute", "elegant"], ["#fafafa", "#f0c0d0"], "blouse", 2, 0], "t_crop", ["top", "pink crop top", ["cute", "bold"], ["#f070a0", "#ffffff"], "crop", 2, 0], "t_stripe", ["top", "navy-and-white striped top", ["casual", "elegant"], ["#f4f4f4", "#2a3a6a"], "stripe", 1, 0], "t_cardigan", ["top", "cream cardigan over a camisole", ["cute"], ["#f0e4c8", "#f8b0c8"], "cardigan", 2, 1500], "t_tank", ["top", "red track tank top", ["sporty"], ["#d83a3a", "#f4f4f4"], "tank", 1, 1200], "t_silk", ["top", "emerald silk blouse", ["elegant", "cool"], ["#2a9a6a", "#8af0c0"], "silk", 3, 6000], "t_offshoulder", ["top", "black off-shoulder top", ["bold", "cool"], ["#22202a", "#4a4a5a"], "offshoulder", 3, 4500], "t_plaid_blazer", ["top", "yellow plaid blazer, white top under", ["elegant", "bold"], ["#f0c830", "#f8f8f8"], "blazer", 3, 6800], "t_crop_white", ["top", "white ribbed crop top", ["casual", "cool"], ["#f4f4f0", "#d8d8d0"], "croptank", 1, 1500], "t_crop_hoodie", ["top", "lilac cropped hoodie", ["casual", "cute"], ["#c8a8f0", "#ffffff"], "crophoodie", 2, 2800], "t_crop_stripe", ["top", "navy-and-white striped crop top", ["cute", "casual"], ["#f8f8f8", "#2a3a6a"], "cropstripe", 1, 1600], "t_bandeau_black", ["top", "black bandeau top", ["bold", "cool"], ["#1e1c24", "#4a4852"], "bandeau", 2, 2400], "t_bandeau_pink", ["top", "pink bandeau with a little bow", ["cute", "bold"], ["#f890b8", "#e03a6a"], "bandeau", 2, 1800], "t_bandeau_floral", ["top", "floral bandeau", ["cute", "casual"], ["#a0d8f0", "#f8e060"], "bandeau", 1, 1200], "t_tee_bunny", ["top", "white T-shirt with a little pink bunny", ["cute", "casual"], ["#f8f8f8", "#f890b8"], "printtee", 1, 1400], "t_tee_berry", ["top", "pink T-shirt with a big strawberry on it", ["cute", "casual"], ["#f8c0d4", "#e0303a"], "printtee", 1, 1400], "t_tee_cat", ["top", "lilac T-shirt, a sleepy cat on the pocket", ["cute", "casual"], ["#c8b0f0", "#3a3048"], "printtee", 1, 1600], "t_tee_sakura", ["top", "mint baby tee, cherry blossoms on the sleeves", ["cute"], ["#bcecd8", "#ff9cc0"], "printtee", 2, 2200], "t_croptee", ["top", "cropped white T-shirt with a red heart", ["cute", "casual"], ["#f8f8f8", "#e0304a"], "croptee", 2, 1800], "t_keyhole", ["top", "dusty-rose blouse with a keyhole neckline", ["elegant", "bold"], ["#d8909c", "#f4d0d4"], "keyhole", 3, 5200], "t_jacket", ["top", "denim jacket over a white tee", ["cool", "casual"], ["#4a6aa0", "#f4f4f4"], "jacket", 2, 3500], "t_tee_poop", ["top", "yellow T-shirt with the poop emoji, beaming", ["cute", "casual"], ["#f8e27a", "#8a5430"], "printtee", 1, 1200], "t_tee_white", ["top", "plain white T-shirt", ["casual", "cool"], ["#f8f8f8", "#e0e0e6"], "plaintee", 1, 900], "t_cami", ["top", "pink camisole top", ["cute", "casual"], ["#f8b0c8", "#fde8f0"], "camitop", 1, 1400], "t_blouse_white", ["top", "plain white blouse, crisply ironed", ["elegant", "casual"], ["#fbfbf9", "#f1f1ee"], "blouse", 1, 3200], "t_hound", ["top", "houndstooth crop top, chiffon sleeves and crossed straps", ["elegant", "bold", "cute"], ["#20243c", "#f6f5f8"], "houndtop", 3, 6800], "t_bandeau_cow", ["top", "black-and-white Holstein bandeau", ["cute", "bold", "cosplay"], ["#f8f6f2", "#24222a"], "bandeau", 2, 2800], "t_knights", ["top", "San Romero Knights cheer top, tied at the shoulders", ["cosplay", "sporty"], ["#2c40c0", "#f8dc30"], "cheertop", 2, 4200], "t_lacy", ["top", "magenta tee with a black lace collar, off one shoulder", ["cosplay", "bold"], ["#c8309c", "#2a2030"], "lacytee", 2, 3600], "t_biker", ["top", "black leather biker jacket over a white tee", ["bold", "cool"], ["#2c2a34", "#d0d0d8"], "biker", 3, 7200], "t_varsity", ["top", "navy varsity jacket over a white tee, a star on the back", ["sporty", "casual"], ["#2a3a6a", "#f4ecd8"], "varsity", 2, 4800], "t_bolero", ["top", "white knitted bolero over a rose-pink camisole", ["elegant", "cute"], ["#faf6f0", "#e88aa4"], "bolero", 2, 5400], "t_beach", ["top", "big striped shirt, worn open over a white vest", ["casual", "cool"], ["#fbfbf8", "#a0c8ec"], "bigshirt", 1, 2200], "t_trench", ["top", "trench coat, belted and buttoned up", ["elegant", "cool"], ["#d8bc8c", "#6a4a2c"], "trench", 3, 9200], "t_wool", ["top", "red wool winter coat with a fluffy white collar", ["cute", "elegant"], ["#c0283a", "#fbf7f0"], "woolcoat", 3, 9800], "t_airline", ["top", "sky-blue 1960s stewardess jacket, with gold wings", ["elegant", "cosplay"], ["#7ca6d4", "#f0c850"], "airjacket", 2, 6800], "t_heartknit", ["top", "cropped pink knitted shirt: gingham, hearts and a big white collar", ["cute", "casual"], ["#ee7486", "#fbf3ea"], "heartknit", 2, 4600], "t_orange", ["top", "tight orange ribbed crop top, with a teardrop neckline", ["bold", "cute"], ["#f47a20", "#d85c10"], "teardrop", 2, 3200], "t_serape", ["top", "off-shoulder crop top, striped pink and purple, frilled", ["bold", "cute"], ["#f0609c", "#8a4ab0"], "gypsy", 2, 3400], "t_snow", ["top", "Snow White bodice: blue, laced in red, with a puff on each arm", ["bold", "cosplay"], ["#2048b8", "#d81c30"], "snowtop", 2, 5200], "d_sundress", ["top", "yellow sundress", ["cute"], ["#f8d850", "#ffffff"], "sundress", 2, 0], "d_shirt", ["top", "navy shirt dress", ["elegant", "casual"], ["#2a3a6a", "#f4f4f4"], "shirtdress", 2, 0], "d_runway", ["top", "Petal Boutique's spring runway dress, white with cherry blossoms", ["elegant", "cute"], ["#faf6f2", "#ffa8c4"], "floral", 4, -1], "d_floral", ["top", "floral wrap dress", ["cute", "elegant"], ["#f4a0b0", "#fff4a0"], "floral", 2, 2500], "d_black", ["top", "little black dress", ["elegant", "bold"], ["#1e1a22", "#5a4a62"], "lbd", 3, 9000], "d_red", ["top", "red satin slip dress", ["bold", "elegant"], ["#c8102e", "#f04a5a"], "lbd", 3, 8800], "d_lolita", ["top", "frilly lavender dress", ["cute"], ["#c8a8f0", "#ffffff"], "frilly", 3, 7500], "d_maid", ["top", "maid uniform (Ribbon Café's)", ["cute"], ["#2a2230", "#ffffff"], "maid", 2, -1], "d_princess", ["top", "Princess Seren's Moonveil gown (Starfall Online)", ["cosplay", "elegant"], ["#a8c8f8", "#f0c840"], "gown", 3, 9800], "d_healer", ["top", "Starfall healer's robes", ["cosplay", "casual"], ["#f4f4f0", "#3ab070"], "robe", 2, 5500], "d_magical", ["top", "Pastel Comet magical-girl dress", ["cosplay", "cute"], ["#f878b0", "#ffffff"], "magical", 2, 6500], "d_yukata_navy", ["top", "Mika's old yukata: navy, with white morning glories and a red obi", ["elegant", "cute"], ["#24305a", "#d83a4a"], "yukata", 3, -1], "d_yukata_pink", ["top", "pink yukata with goldfish, yellow obi", ["cute"], ["#f8b0c4", "#f0c838"], "yukata", 3, 6800], "d_wedding", ["top", "ivory satin wedding dress, with lace sleeves and a train", ["elegant"], ["#fbf6ec", "#e6d8c4"], "wedding", 3, 14800], "d_bunny", ["top", "black satin bunny suit, with a fluffy tail", ["bold", "cosplay"], ["#2a2632", "#fbf8f6"], "bunnysuit", 2, 7800], "d_alice", ["top", "pink-and-blue Alice dress, with a frilled apron and a paw on the bow", ["cute", "cosplay"], ["#f8b4ca", "#6cb4ec"], "alice", 3, 8400], "s_jeans", ["bottom", "your old jeans, belted tight", ["casual", "boyish"], ["#3a5a8a", "#8a5a2a"], "jeans", 0, 0], "s_pleated", ["bottom", "red plaid pleated skirt", ["cute"], ["#c83a3a", "#2a2a3a"], "pleated", 2, 0], "s_shorts", ["bottom", "denim shorts", ["casual", "sporty"], ["#5a7ab0", "#f4f4f4"], "shorts", 1, 0], "s_white", ["bottom", "white slacks", ["elegant"], ["#f4f4f0", "#d0d0c8"], "slacks", 2, 0], "s_black", ["bottom", "black slacks", ["elegant", "cool"], ["#26242c", "#4a4a52"], "slacks", 2, 1800], "s_track", ["bottom", "track pants with a white stripe", ["sporty"], ["#2a3a8a", "#f4f4f4"], "track", 1, 1200], "s_mini", ["bottom", "pink mini skirt", ["cute", "bold"], ["#f070a0", "#ffd0e0"], "mini", 2, 3200], "s_long", ["bottom", "long flowing skirt, sea green", ["elegant"], ["#4aa0a0", "#a0e0d8"], "long", 3, 5000], "s_leather", ["bottom", "black faux-leather skirt", ["cool", "bold"], ["#1a1a1e", "#5a5a66"], "mini", 3, 5500], "s_micro_black", ["bottom", "black microskirt", ["bold", "cool"], ["#1e1c24", "#4a4852"], "micro", 2, 3500], "s_micro_denim", ["bottom", "denim microskirt, frayed hem", ["casual", "bold"], ["#5a7ab0", "#c8d8f0"], "micro", 1, 1800], "s_micro_pleat", ["bottom", "white pleated tennis microskirt", ["sporty", "cute"], ["#f8f8f8", "#c8c8d8"], "micropleat", 2, 2200], "s_skater_heart", ["bottom", "red skater skirt with a white heart", ["cute", "casual"], ["#e0304a", "#f8f8f8"], "skater", 2, 2600], "s_bow", ["bottom", "pink flared skirt with a big bow at the waist", ["cute"], ["#f8a0c0", "#e03a6a"], "bowskirt", 2, 2800], "s_plaid_mini", ["bottom", "yellow plaid pleated mini (matches the blazer)", ["cute", "bold"], ["#f0c830", "#2a2a2a"], "plaidmini", 2, 4200], "s_hound", ["bottom", "houndstooth flared mini, chiffon let into the hem", ["elegant", "bold", "cute"], ["#20243c", "#f6f5f8"], "houndskirt", 3, 6200], "s_micro_cow", ["bottom", "black-and-white Holstein microskirt", ["cute", "bold", "cosplay"], ["#f8f6f2", "#24222a"], "micro", 2, 3000], "s_knights", ["bottom", "blue cheer skirt with red pleats and a red belt", ["cosplay", "sporty"], ["#2c40c0", "#d8283c"], "cheerskirt", 2, 3800], "s_tiers", ["bottom", "ruffled grey skirt in three tiers, wide teal belt", ["cosplay", "cool"], ["#b4a8c0", "#1f5a66"], "tierskirt", 3, 4800], "s_airline", ["bottom", "sky-blue pencil skirt", ["elegant", "cosplay"], ["#7ca6d4", "#6288b6"], "pencil", 2, 3800], "s_ruffle", ["bottom", "white cotton skirt in two ruffled tiers", ["cute", "casual"], ["#fbfafc", "#dcd8e6"], "ruffleskirt", 2, 3600], "s_berry", ["bottom", "berry-red pleated mini with an orange ribbed waistband", ["bold", "cute"], ["#b02c3c", "#f47a20"], "ribskirt", 2, 3000], "s_posy", ["bottom", "bright blue pleated microskirt with little flowers", ["bold", "cute"], ["#2474dc", "#e83040"], "posyskirt", 2, 3000], "s_snow", ["bottom", "yellow satin skirt with red lace at the hem", ["bold", "cosplay"], ["#f8dc28", "#d81c30"], "snowskirt", 2, 4400], "x_sneakers", ["shoes", "your old sneakers, two sizes too big", ["casual", "boyish"], ["#e8e8ec", "#3a6ad0"], "sneakers", 0, 0], "x_canvas", ["shoes", "white canvas sneakers, pink laces", ["casual", "sporty"], ["#f8f8f8", "#f070a0"], "sneakers", 1, 0], "x_maryjane", ["shoes", "black Mary Janes, with white socks", ["cute", "elegant"], ["#1e1a22", "#f8f8f8"], "maryjane", 2, 0], "x_maryjane_red", ["shoes", "red patent Mary Janes, frilly socks", ["cute"], ["#d02a3a", "#fff0f4"], "maryjane", 2, 2800], "x_pumps", ["shoes", "black court heels", ["elegant"], ["#1e1a22", "#5a4a52"], "pumps", 2, 4500], "x_stiletto", ["shoes", "red stilettos (you can barely walk)", ["bold", "elegant"], ["#c81a2a", "#2a0a10"], "stiletto", 3, 7000], "x_strappy", ["shoes", "gold strappy sandals, with heels", ["elegant", "cute"], ["#e8c040", "#b08a20"], "strappy", 2, 5200], "x_platform", ["shoes", "pink platform heels", ["bold", "cute"], ["#f070a0", "#f8f8f8"], "platform", 2, 3800], "x_fluffy", ["shoes", "fluffy white boots", ["cute"], ["#f4f0ec", "#ffffff"], "fluffy", 2, 4200], "x_ankleboot", ["shoes", "pink ankle boots with a bow", ["cute", "bold"], ["#e87aa8", "#ffffff"], "ankleboot", 2, 3600], "x_kneeboot", ["shoes", "brown knee-high boots", ["cool", "elegant"], ["#6a3a22", "#8a5a3a"], "kneeboot", 3, 6500], "x_runners", ["shoes", "proper running shoes, red and white", ["sporty"], ["#e8303a", "#f8f8f8"], "sneakers", 2, 4200], "x_hightops", ["shoes", "black canvas high-tops", ["cool", "casual"], ["#1e1c24", "#f4f4f4"], "hightops", 2, 4800], "x_trainers", ["shoes", "white trainers with a red stripe", ["sporty", "cosplay"], ["#f8f8f8", "#c8203a"], "sneakers", 1, 2600], "x_sandal", ["shoes", "flat tan leather sandals", ["casual", "cool"], ["#b4753e", "#f0c84c"], "sandal", 1, 2200], "x_flipflop", ["shoes", "coral flip-flops", ["casual", "sporty"], ["#f8705c", "#2fa8a8"], "flipflop", 0, 500], "x_wedge", ["shoes", "rope-soled wedges, tied round the ankle", ["cute", "elegant"], ["#e05a78", "#dcb878"], "wedge", 2, 4400], "x_satin", ["shoes", "ivory satin court shoes", ["elegant"], ["#f8f0e2", "#dccdb8"], "pumps", 2, 5200], "h_ribbon", ["hair", "big red ribbon", ["cute"], ["#e03a4a", "#ff8a9a"], "ribbon", 1, 0], "h_bow", ["hair", "pink satin hair bow", ["cute"], ["#f890b8", "#e03a6a"], "ribbon", 1, 700], "h_star", ["hair", "silver star hairclip", ["cool"], ["#e0e8f8", "#ffffff"], "star", 1, 800], "h_scrunchie", ["hair", "lilac scrunchie", ["casual", "cute"], ["#c8a0f0", "#f4e8ff"], "scrunchie", 1, 500], "h_headband", ["hair", "black velvet headband", ["elegant"], ["#26222c", "#5a5a66"], "headband", 1, 900], "h_sweatband", ["hair", "white terry sweatband with a red stripe", ["sporty"], ["#f4f4f0", "#e8303a"], "sweatband", 1, 500], "h_flower", ["hair", "cherry-blossom hairpin", ["cute", "elegant"], ["#ffc0d8", "#ffffff"], "flower", 2, 1200], "h_cap", ["hair", "baseball cap, backwards", ["sporty", "boyish"], ["#2a6ad0", "#f4f4f4"], "cap", 1, 1500], "h_tiara", ["hair", "Princess Seren's star tiara", ["cosplay", "elegant"], ["#f0c840", "#8ad0f8"], "tiara", 1, 1500], "h_catears", ["hair", "cat-ear headband", ["cosplay", "cute"], ["#2a2230", "#f8a8c8"], "catears", 1, 900], "h_scrunchie_pink", ["hair", "pink satin scrunchie", ["cute", "sporty", "cosplay"], ["#f880b0", "#fcc0d8"], "scrunchie", 1, 600], "h_rosebow", ["hair", "grey bow with a green rose on it", ["cool", "cosplay"], ["#a094ac", "#38a860"], "rosebow", 1, 1000], "h_straw", ["hair", "wide straw sun hat with a red ribbon", ["cute", "casual"], ["#eccf8a", "#d8344c"], "strawhat", 1, 1900], "h_floppy", ["hair", "big floppy white sun hat", ["elegant", "cool"], ["#fbf7ee", "#26356e"], "floppyhat", 2, 4200], "h_bucket", ["hair", "pink gingham bucket hat", ["cute", "casual"], ["#f8b4cc", "#fdeef4"], "buckethat", 1, 1600], "h_cowears", ["hair", "cow-ear headband, with little horns", ["cosplay", "cute"], ["#24222a", "#f4a8bc"], "cowears", 1, 1100], "h_bunnyears", ["hair", "bunny-ear headband", ["cute", "bold", "cosplay"], ["#2a2632", "#f4a8bc"], "bunnyears", 1, 1100], "h_airline", ["hair", "sky-blue pillbox hat, with gold wings", ["elegant", "cosplay"], ["#7ca6d4", "#f0c850"], "pillbox", 2, 2400], "h_veil", ["hair", "tulle veil on a pearl comb", ["elegant"], ["#f4f2fa", "#e0d4c8"], "veil", 2, 3200], "j_heart", ["jewel", "silver heart necklace", ["cute"], ["#e0e4f0", "#ff7aa0"], "necklace", 1, 2000], "j_pearls", ["ears", "pearl earrings (clip-on: you are not ready)", ["elegant"], ["#fff8f0", "#e0d8d0"], "earrings", 2, 3000], "j_choker", ["jewel", "black velvet choker", ["cool", "bold"], ["#1a1a1e", "#c8c8d0"], "choker", 1, 1500], "j_bow", ["jewel", "pink satin bow, tied round your neck", ["cute"], ["#f890b8", "#e03a6a"], "neckbow", 1, 900], "j_beads", ["jewel", "rainbow bead bracelet", ["casual", "cute"], ["#f04a4a", "#4ab0f0"], "bracelet", 1, 600], "j_pearlstrand", ["jewel", "a single strand of pearls (real-ish)", ["elegant"], ["#fff8f0", "#d8ccc0"], "pearlstrand", 2, 6800], "j_ropes", ["jewel", "long strings of beads, lots of them", ["bold", "cool", "cosplay"], ["#4a5a34", "#e8b83c"], "beadropes", 1, 1400], "j_bangles", ["jewel", "stack of bangles", ["bold", "cool", "cosplay"], ["#7a2450", "#e0902c"], "bangles", 1, 1200], "j_band", ["jewel", "black-and-white striped wristband", ["sporty", "cosplay"], ["#24222a", "#f8f8f8"], "wristband", 1, 500], "j_bunnycollar", ["jewel", "white collar and cuffs, with a black bow tie", ["elegant", "bold", "cosplay"], ["#fbf9f6", "#2a2632"], "bunnycollar", 1, 1600], "j_gloves", ["jewel", "short white gloves", ["elegant", "cute"], ["#fbfbf9", "#dcdce2"], "gloves", 2, 2400], "j_pearlbow", ["jewel", "pearls with a little pink bow", ["cute", "elegant"], ["#f6eee4", "#f488ac"], "pearlbow", 2, 2600], "e_sakura", ["ears", "tiny cherry-blossom studs", ["cute"], ["#ffb8d0", "#f8e070"], "studs", 1, 1200], "e_hoops", ["ears", "big gold hoops", ["bold", "cool"], ["#f0c840", "#b88a20"], "hoops", 2, 2500], "e_stars", ["ears", "dangly star earrings", ["cute", "bold"], ["#f8e040", "#c8c8d0"], "stars", 1, 1600], "e_drops", ["ears", "crystal drop earrings", ["elegant"], ["#c8ecff", "#e0e4f0"], "drops", 2, 3800], "e_ruby", ["ears", "ruby-red drop earrings (glass; nobody needs to know)", ["bold"], ["#d0102a", "#f0c840"], "drops", 2, 3200], "e_cherries", ["ears", "cherry earrings, slightly silly", ["cute", "casual"], ["#e0303a", "#4aa040"], "cherries", 1, 700], "e_black", ["ears", "little black studs", ["cool"], ["#1e1c22", "#6a6a78"], "studs", 1, 900], "e_hearts", ["ears", "little red heart earrings", ["cute"], ["#e0304a", "#e0e4f0"], "hearts", 1, 1000], "k_natural", ["face", "natural make-up (a bit of tint, a bit of mascara: you, on purpose)", ["cute", "casual"], ["#e88a98", "#f4a0b0"], "natural", 1, -1], "k_boldlip", ["face", "a bold red lip (and nothing else: that's the point)", ["bold", "elegant"], ["#c8102e", "#8a0a20"], "boldlip", 2, -1], "k_glam", ["face", "full glam (winged liner, shimmer, gloss)", ["bold", "cool", "elegant"], ["#d04870", "#8a5ac8"], "glam", 2, -1], "f_citrus", ["scent", "Citrus Splash body mist", ["sporty", "casual"], ["#f8d040", "#a0e060"], "mist", 1, 800], "f_sakura", ["scent", "Sakura Petal perfume", ["cute"], ["#ffb0d0", "#ffffff"], "mist", 1, 2200], "f_vanilla", ["scent", "Vanilla Noir perfume", ["elegant", "bold"], ["#d8b890", "#6a4a3a"], "mist", 2, 4800], "f_haze", ["scent", "Hanagasumi eau de parfum (cherry haze in a cut-glass bottle, and priced like it)", ["elegant", "cute"], ["#f4c8e0", "#c8a0e0"], "mist", 3, 9800], "g_tote", ["bag", "Mika's old canvas tote (it says I ♥ NY; she has never been)", ["casual"], ["#e8dcc0", "#d03a5a"], "tote", 0, -1], "g_cross", ["bag", "little pink quilted crossbody bag", ["cute"], ["#f8a8c8", "#f0c840"], "cross", 1, 3500], "g_backpack", ["bag", "lilac mini backpack", ["cute", "casual"], ["#c8a8f0", "#f4f4f4"], "backpack", 1, 2800], "g_clutch", ["bag", "black clutch with a gold clasp", ["elegant"], ["#1e1c22", "#e0c050"], "clutch", 2, 4500], "g_airline", ["bag", "airline flight bag, with wings on the side", ["elegant", "cool", "cosplay"], ["#3068b0", "#f8f8f8"], "flightbag", 1, 3200]]);
  $M.CLOTHES = CLOTHES;
  DRESSES = (($3) => {
    const $r = new $S();
    let k, v;
    for (const $4 of $3) {
      const $5 = $u($4);
      k = $5[0];
      v = $5[1];
      if (!($in($get(v, 4), ["sundress", "shirtdress", "floral", "lbd", "frilly", "maid", "gown", "robe", "magical", "yukata", "wedding", "bunnysuit", "alice"]))) continue;
      $r.add(k);
    }
    return $r;
  })(CLOTHES.items());
  $M.DRESSES = DRESSES;
  NO_SKIRT = new $S(["d_bunny"]);
  $M.NO_SKIRT = NO_SKIRT;
  YUKATA = (($6) => {
    const $r = new $S();
    let k, v;
    for (const $7 of $6) {
      const $8 = $u($7);
      k = $8[0];
      v = $8[1];
      if (!(($get(v, 4) === "yukata"))) continue;
      $r.add(k);
    }
    return $r;
  })(CLOTHES.items());
  $M.YUKATA = YUKATA;
  POCKETED = new $S(["jeans", "track", "hoodie", "crophoodie", "jacket", "blazer", "biker", "varsity", "trench", "woolcoat"]);
  $M.POCKETED = POCKETED;
  HOOKED = new $S(["b_white", "b_pink", "b_black", "b_bralette", "b_kitty", "b_strapless", "b_leopard", "b_lace_white", "b_stripes"]);
  $M.HOOKED = HOOKED;
  STRAPS_SHOW = new $S(["offshoulder", "bandeau", "lacytee", "houndtop", "bunnysuit", "gypsy", "snowtop"]);
  $M.STRAPS_SHOW = STRAPS_SHOW;
  STRAPLESS = new $S(["b_strapless", "b_corset"]);
  $M.STRAPLESS = STRAPLESS;
  CLINGY = new $S(["slacks", "lbd", "bunnysuit"]);
  $M.CLINGY = CLINGY;
  DONE_UP = new $S(["trench", "woolcoat"]);
  $M.DONE_UP = DONE_UP;
  SEAMLESS = new $S(["p_seamless"]);
  $M.SEAMLESS = SEAMLESS;
  SOCKS = new $S(["l_overknee", "l_slouch", "l_orange"]);
  $M.SOCKS = SOCKS;
  OPAQUE_TIGHTS = new $S(["l_black", "l_white", "l_striped", "l_warmer"]);
  $M.OPAQUE_TIGHTS = OPAQUE_TIGHTS;
  TROUSERS = new $S(["jeans", "slacks", "track", "long"]);
  $M.TROUSERS = TROUSERS;
  LIGHT = new $S(["s_white", "d_sundress", "p_white", "s_micro_pleat", "d_healer", "d_wedding", "s_micro_cow", "s_ruffle"]);
  $M.LIGHT = LIGHT;
  NEEDS_BRA = new $S(["t_crop", "t_silk", "t_offshoulder", "d_black", "d_red", "t_tank", "d_sundress", "t_blouse", "t_keyhole", "t_croptee", "t_blouse_white", "t_cami", "t_hound", "t_lacy", "t_orange", "t_serape"]);
  $M.NEEDS_BRA = NEEDS_BRA;
  FIRST_WARDROBE = ["p_white", "p_bow", "p_stripes", "p_boyshorts", "b_sports", "b_white", "b_pink", "t_tee", "t_hoodie", "t_blouse", "t_crop", "t_stripe", "d_sundress", "d_shirt", "s_jeans", "s_pleated", "s_shorts", "s_white", "x_sneakers", "x_canvas", "x_maryjane"];
  $M.FIRST_WARDROBE = FIRST_WARDROBE;
  OLD_YOU = new $S(["t_tee", "t_hoodie", "s_jeans", "x_sneakers"]);
  $M.OLD_YOU = OLD_YOU;
  SKIRTS = (($9) => {
    const $r = new $S();
    let k, v;
    for (const $10 of $9) {
      const $11 = $u($10);
      k = $11[0];
      v = $11[1];
      if (!($in($get(v, 4), ["pleated", "mini", "long", "micro", "micropleat", "plaidmini", "skater", "bowskirt", "houndskirt", "cheerskirt", "tierskirt", "pencil", "ruffleskirt", "ribskirt", "posyskirt", "snowskirt"]))) continue;
      $r.add(k);
    }
    return $r;
  })(CLOTHES.items());
  $M.SKIRTS = SKIRTS;
  CROPPED = new $S(["crop", "croptank", "crophoodie", "cropstripe", "bandeau", "croptee", "houndtop", "cheertop", "heartknit", "teardrop", "gypsy", "snowtop"]);
  $M.CROPPED = CROPPED;
  SETS = [[new $S(["t_plaid_blazer", "s_plaid_mini"]), 1], [new $S(["t_croptee", "s_skater_heart", "e_hearts"]), 2], [new $S(["t_bandeau_pink", "s_bow", "h_bow", "j_bow"]), 3], [new $S(["d_black", "j_pearlstrand", "j_pearls", "x_pumps"]), 3], [new $S(["d_red", "x_stiletto", "e_ruby", "k_boldlip"]), 3], [new $S(["t_tank", "s_track", "x_runners", "h_sweatband"]), 3], [new $S(["t_jacket", "s_micro_denim", "x_hightops", "e_black"]), 3], [new $S(["d_wedding", "h_veil", "x_satin"]), 3], [new $S(["t_bandeau_cow", "s_micro_cow", "h_cowears"]), 2], [new $S(["d_bunny", "h_bunnyears", "j_bunnycollar"]), 3], [new $S(["t_airline", "s_airline", "h_airline", "g_airline"]), 3], [new $S(["t_knights", "s_knights", "l_slouch", "h_scrunchie_pink"]), 3], [new $S(["t_lacy", "s_tiers", "l_warmer", "h_rosebow"]), 3], [new $S(["t_hound", "s_hound"]), 1], [new $S(["t_orange", "s_berry", "l_orange"]), 2], [new $S(["t_serape", "s_posy"]), 1], [new $S(["t_snow", "s_snow", "h_ribbon"]), 3]];
  $M.SETS = SETS;
  HEART_SET = $get($get(SETS, 1), 0);
  $M.HEART_SET = HEART_SET;
  BOW_SET = $get($get(SETS, 2), 0);
  $M.BOW_SET = BOW_SET;
  PEARL_SET = $get($get(SETS, 3), 0);
  $M.PEARL_SET = PEARL_SET;
  RED_SET = $get($get(SETS, 4), 0);
  $M.RED_SET = RED_SET;
  TEAM_SET = $get($get(SETS, 5), 0);
  $M.TEAM_SET = TEAM_SET;
  DENIM_SET = $get($get(SETS, 6), 0);
  $M.DENIM_SET = DENIM_SET;
  WEDDING_SET = $get($get(SETS, 7), 0);
  $M.WEDDING_SET = WEDDING_SET;
  COW_SET = $get($get(SETS, 8), 0);
  $M.COW_SET = COW_SET;
  BUNNY_SET = $get($get(SETS, 9), 0);
  $M.BUNNY_SET = BUNNY_SET;
  AIRLINE_SET = $get($get(SETS, 10), 0);
  $M.AIRLINE_SET = AIRLINE_SET;
  KNIGHTS_SET = $get($get(SETS, 11), 0);
  $M.KNIGHTS_SET = KNIGHTS_SET;
  ROSALIND_SET = $get($get(SETS, 12), 0);
  $M.ROSALIND_SET = ROSALIND_SET;
  SNOW_SET = $get($get(SETS, 16), 0);
  $M.SNOW_SET = SNOW_SET;
  MATCHING = new $S([["b_white", "p_white"], ["b_pink", "p_bow"], ["b_black", "p_lace_black"], ["b_bralette", "p_lace_lav"], ["b_sports", "p_boyshorts"], ["b_corset", "p_velvet"], ["b_kitty", "p_kitty"], ["b_leopard", "p_leopard"], ["b_lace_white", "p_lace_white"], ["b_stripes", "p_stripes"]]);
  $M.MATCHING = MATCHING;
  CORSET_SHOWS = new $S(["crop", "croptank", "crophoodie", "cropstripe", "bandeau", "croptee", "offshoulder", "tank", "houndtop", "cheertop", "lacytee", "camitop", "heartknit", "teardrop", "gypsy", "snowtop"]);
  $M.CORSET_SHOWS = CORSET_SHOWS;
  SOFT = new $S(["b_bralette"]);
  $M.SOFT = SOFT;
  HEELS = new $S(["pumps", "stiletto", "strappy", "platform", "wedge"]);
  $M.HEELS = HEELS;
  SHOE_KIND = (($12) => {
    const $r = new $D();
    let k, v;
    for (const $13 of $12) {
      const $14 = $u($13);
      k = $14[0];
      v = $14[1];
      if (!(($get(v, 0) === "shoes"))) continue;
      $r.set(k, $get(v, 4));
    }
    return $r;
  })(CLOTHES.items());
  $M.SHOE_KIND = SHOE_KIND;
  outfit_tags = (wear) => {
    let tags, slot, it, t;
    tags = $d([]);
    for (const $15 of wear.items()) {
      const $16 = $u($15);
      slot = $16[0];
      it = $16[1];
      if (($T(it) && !$in(slot, UNDER) && !($T(hidden(slot, wear))))) {
        for (const $17 of $get($get(CLOTHES, it), 2)) {
          t = $17;
          $set(tags, t, (tags.get(t, 0) + 1));
        }
      }
    }
    return tags;
  };
  $M.outfit_tags = outfit_tags;
  outfit_theme = (wear) => {
    let shown, tags, most, best, t, odd;
    shown = (($18) => {
      const $r = [];
      let s, it;
      for (const $19 of $18) {
        const $20 = $u($19);
        s = $20[0];
        it = $20[1];
        if (!(($T(it) && !$in(s, UNDER) && !($T(hidden(s, wear)))))) continue;
        $r.push(it);
      }
      return $r;
    })(wear.items());
    tags = outfit_tags(wear);
    most = $b.max((($21) => {
      const $r = [];
      let t, v;
      for (const $22 of $21) {
        const $23 = $u($22);
        t = $23[0];
        v = $23[1];
        if (!((t !== "boyish"))) continue;
        $r.push(v);
      }
      return $r;
    })(tags.items()), null, 0);
    if (!$T(most)) {
      return [null, 0, []];
    }
    best = null;
    for (const $24 of TAGS) {
      t = $24;
      if (($eq(tags.get(t), most) && (t !== "boyish"))) {
        odd = (($25) => {
          const $r = [];
          let it;
          for (const $26 of $25) {
            it = $26;
            if (!(!$in(t, $get($get(CLOTHES, it), 2)))) continue;
            $r.push(it);
          }
          return $r;
        })(shown);
        if (((best == null) || ($b.len(odd) < $b.len($get(best, 2))))) {
          best = [t, most, odd];
        }
      }
    }
    return best;
  };
  $M.outfit_theme = outfit_theme;
  outfit_style = (wear) => {
    let n, tags, theme, k, odd, worn;
    n = $b.sum((($27) => {
      const $r = [];
      let s, it;
      for (const $28 of $27) {
        const $29 = $u($28);
        s = $29[0];
        it = $29[1];
        if (!(($T(it) && !$in(s, UNDER) && !($T(hidden(s, wear)))))) continue;
        $r.push($get($get(CLOTHES, it), 5));
      }
      return $r;
    })(wear.items()));
    tags = outfit_tags(wear);
    {
      const $30 = outfit_theme(wear);
      const $31 = $u($30);
      theme = $31[0];
      k = $31[1];
      odd = $31[2];
    }
    if ($T(theme)) {
      n = (n + (Math.floor(k / 2) - $b.len(odd)));
    }
    if ((tags.get("boyish", 0) >= 2)) {
      n = (n - 1);
    }
    if (($in("cute", tags) && $in("boyish", tags))) {
      n = (n - 1);
    }
    worn = new $S(wear.values());
    n = $iadd(n, $b.sum((($32) => {
      const $r = [];
      let st, bonus;
      for (const $33 of $32) {
        const $34 = $u($33);
        st = $34[0];
        bonus = $34[1];
        if (!$le(st, worn)) continue;
        $r.push(bonus);
      }
      return $r;
    })(SETS)));
    return $sub($sub(n, straps_show(wear)), lines_show(wear));
  };
  $M.outfit_style = outfit_style;
  hidden = (slot, wear) => {
    let b, t;
    if ((slot !== "legs")) {
      return false;
    }
    { const $35 = wear.get("bottom"), $36 = wear.get("top");
      b = $35;
      t = $36;
    }
    return $T($or(($T(b) ? $in($get($get(CLOTHES, b), 4), TROUSERS) : b), () => ($T(t) ? $in($get($get(CLOTHES, t), 4), ["gown", "robe", "yukata", "wedding"]) : t)));
  };
  $M.hidden = hidden;
  straps_show = (wear) => {
    let t, b;
    { const $37 = wear.get("top"), $38 = wear.get("bra");
      t = $37;
      b = $38;
    }
    return $b.int($T(($T(t) ? ($T(b) ? ($in($get($get(CLOTHES, t), 4), STRAPS_SHOW) && !$in(b, STRAPLESS)) : b) : t)));
  };
  $M.straps_show = straps_show;
  lines_show = (wear) => {
    let k, clingy;
    k = wear.get("panties");
    clingy = (($39) => {
      const $r = [];
      let it;
      for (const $40 of $39) {
        it = $40;
        if (!(($T(it) && ($in($get($get(CLOTHES, it), 4), CLINGY) || (it === "s_leather"))))) continue;
        $r.push(it);
      }
      return $r;
    })([wear.get("bottom"), wear.get("top")]);
    if (($T(wear.get("top")) && $in($get($get(CLOTHES, $get(wear, "top")), 4), DONE_UP))) {
      return 0;
    }
    return $b.int($T(($T(k) ? ($T(clingy) ? !$in(k, SEAMLESS) : clingy) : k)));
  };
  $M.lines_show = lines_show;
  TOP = 6;
  $M.TOP = TOP;
  DH = (64 + TOP);
  $M.DH = DH;
  FIGURE = Figure();
  $M.FIGURE = FIGURE;
  { const $41 = $attr(FIGURE, "torso"), $42 = $attr(FIGURE, "arm");
    _torso = $41;
    _arm = $42;
  }
  $M._torso = _torso;
  $M._arm = _arm;
  body_layers = (p) => {
    let skin, hair, do$, back, front, face, hb, q, body, y, sk, eye, ex, x, dx;
    skin = $get(SKIN, p.get("skin", 0));
    hair = HAIR.get(p.get("hair"), "#22202a");
    do$ = p.get("hairdo", "Long");
    { const $43 = $d([]), $44 = $d([]), $45 = $d([]);
      back = $43;
      front = $44;
      face = $45;
    }
    hb = new $S();
    if ((do$ === "Long")) {
      hb = $bits("|", _ellipse(20, 11, 9, 9), (() => {
        const $r = new $S();
        let y, x;
        for (let $47 = 10, $47e = 38; $47 < $47e; $47 += 1) {
          y = $47;
          for (let $48 = 11, $48e = 29; $48 < $48e; $48 += 1) {
            x = $48;
            if (!(((y < 34) || ((13 <= x) && (x < 27))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((do$ === "Bob")) {
      hb = $bits("|", _ellipse(20, 11, 9, 9), (() => {
        const $r = new $S();
        let y, x;
        for (let $50 = 10, $50e = 22; $50 < $50e; $50 += 1) {
          y = $50;
          for (let $51 = 11, $51e = 29; $51 < $51e; $51 += 1) {
            x = $51;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((do$ === "Ponytail")) {
      hb = $bits("|", _ellipse(20, 11, 8, 8.5), (() => {
        const $r = new $S();
        let y, x;
        for (let $53 = 5, $53e = 30; $53 < $53e; $53 += 1) {
          y = $53;
          for (let $54 = 27, $54e = 31; $54 < $54e; $54 += 1) {
            x = $54;
            if (!(((y < 26) || (x < 30)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else {
      hb = $bits("|", _ellipse(20, 11, 8, 8.5), (() => {
        const $r = new $S();
        let y, x;
        for (let $56 = 7, $56e = 34; $56 < $56e; $56 += 1) {
          y = $56;
          for (const $57 of $add($b.list($b.range(7, 11)), $b.list($b.range(29, 33)))) {
            x = $57;
            if (!(!(((y > 30) && (x === 7 || x === 32))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    }
    for (const $58 of hb) {
      q = $58;
      $set(back, q, hair);
    }
    body = $bits("|", _ellipse(20, 13, 6.5, 7.5), (() => {
      const $r = new $S();
      let y, x;
      for (let $60 = 19, $60e = 24; $60 < $60e; $60 += 1) {
        y = $60;
        for (let $61 = 18, $61e = 22; $61 < $61e; $61 += 1) {
          x = $61;
          $r.add([x, y]);
        }
      }
      return $r;
    })());
    body = $bits("|=", body, $bits("|", $bits("|", _torso(23, 44), _arm(-1, 24, 45)), _arm(1, 24, 45)));
    body = $bits("|=", body, _legs(45, 59));
    for (const $62 of [60, 61]) {
      y = $62;
      for (const $63 of $add($b.list($b.range(15, 19)), $b.list($b.range(21, 25)))) {
        x = $63;
        body.add([x, y]);
      }
    }
    sk = (($64) => {
      const $r = new $D();
      let q;
      for (const $65 of $64) {
        q = $65;
        $r.set(q, skin);
      }
      return $r;
    })(body);
    eye = EYES.get(p.get("eyes"), "#6a3a22");
    for (const $66 of [16, 22]) {
      ex = $66;
      for (const $67 of [0, 1]) {
        dx = $67;
        for (const $68 of [12, 13, 14]) {
          y = $68;
          $set(face, [$add(ex, dx), y], eye);
        }
      }
      $set(face, [ex, 12], "#ffffff");
      $set(face, [(ex + 1), 14], shade(eye, 0.6));
      for (const $69 of [-1, 0, 1, 2]) {
        dx = $69;
        $set(face, [$add(ex, dx), 11], OUTLINE);
      }
    }
    for (const $70 of [[15, 16], [24, 16]]) {
      q = $70;
      $set(face, q, mix(skin, "#ff7a9a", 0.45));
    }
    {
      const $71 = "#d0607a";
      $set(face, [19, 17], $71);
      $set(face, [20, 17], $71);
    }
    for (let $72 = 4, $72e = 10; $72 < $72e; $72 += 1) {
      y = $72;
      for (let $73 = 13, $73e = 27; $73 < $73e; $73 += 1) {
        x = $73;
        if (((y < 8) || $T($mod($add(x, y), 3)))) {
          $set(front, [x, y], hair);
        }
      }
    }
    for (let $74 = 9, $74e = 18; $74 < $74e; $74 += 1) {
      y = $74;
      for (const $75 of [13, 26]) {
        x = $75;
        $set(front, [x, y], hair);
      }
      if ((do$ === "Long" || do$ === "Bob")) {
        for (const $76 of [12, 27]) {
          x = $76;
          $set(front, [x, y], hair);
        }
      }
    }
    return [["hairback", back], ["skin", sk], ["face", face], ["hairfront", front]];
  };
  $M.body_layers = body_layers;
  plaid = (px, c) => {
    let dark, lite, x, y;
    { const $77 = mix(c, "#2a2a2a", 0.55), $78 = mix(c, "#ffffff", 0.5);
      dark = $77;
      lite = $78;
    }
    for (const $79 of px) {
      const $80 = $u($79);
      x = $80[0];
      y = $80[1];
      if ((($mod(x, 5) === 0) || ($mod(y, 5) === 0))) {
        $set(px, [x, y], dark);
      } else if ((($mod(x, 5) === 2) || ($mod(y, 5) === 2))) {
        $set(px, [x, y], lite);
      }
    }
    return null;
  };
  $M.plaid = plaid;
  TOOTH = ["##..", "####", "..##", ".#.#"];
  $M.TOOTH = TOOTH;
  houndstooth = (px, c1, c2) => {
    let x, y;
    for (const $81 of px) {
      const $82 = $u($81);
      x = $82[0];
      y = $82[1];
      $set(px, [x, y], (($get($get(TOOTH, $mod(y, 4)), $mod(x, 4)) === "#") ? c1 : c2));
    }
    return null;
  };
  $M.houndstooth = houndstooth;
  garment = $f((it, peek = null, wrong = false) => {
    let slot, name, tags, c1, c2, kind, q, price, px, fill, pts, body, cups, cx, g, puffs, lace, arms, gap, long, wide, top, skirt, knit, net, baby, sleeves, cloth, x, y, i, a, j, b, white, crease, apron, flower, edge, under, gold, sk, n, rx, cy, ry, brim, crown, ear, pink, horn, c, one, loop, w, low, rope, cuffs;
    {
      const $83 = $get(CLOTHES, it);
      const $84 = $u($83);
      slot = $84[0];
      name = $84[1];
      tags = $84[2];
      const $85 = $u($84[3]);
      c1 = $85[0];
      c2 = $85[1];
      kind = $84[4];
      q = $84[5];
      price = $84[6];
    }
    px = $d([]);
    fill = (pts, c = c1) => {
      let pt;
      for (const $86 of pts) {
        pt = $86;
        $set(px, pt, c);
      }
      return null;
    };
    if ((kind === "briefs" || kind === "bow" || kind === "stripes" || kind === "lace" || kind === "velvet" || kind === "kitty" || kind === "leopard")) {
      pts = (() => {
        const $r = new $S();
        let y, x;
        for (let $88 = 40, $88e = 45; $88 < $88e; $88 += 1) {
          y = $88;
          for (let $89 = 13, $89e = 27; $89 < $89e; $89 += 1) {
            x = $89;
            if (!(((y <= 42) || ((y === 43) && ((15 <= x) && (x < 25))) || ((y === 44) && ((17 <= x) && (x < 23)))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      if ((kind === "lace")) {
        pts = (($90) => {
          const $r = new $S();
          let x, y;
          for (const $91 of $90) {
            const $92 = $u($91);
            x = $92[0];
            y = $92[1];
            if (!((y >= 41))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(pts);
      }
      fill(pts);
      if ((kind === "stripes")) {
        fill((($93) => {
          const $r = new $S();
          let x, y;
          for (const $94 of $93) {
            const $95 = $u($94);
            x = $95[0];
            y = $95[1];
            if (!(($mod(y, 2) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(pts), c2);
      }
      if ((kind === "bow")) {
        fill(new $S([[19, 41], [20, 41], [18, 40], [21, 40]]), c2);
      }
      if ((kind === "lace")) {
        fill((($96) => {
          const $r = new $S();
          let x, y;
          for (const $97 of $96) {
            const $98 = $u($97);
            x = $98[0];
            y = $98[1];
            if (!(((y === 41) && $T($mod(x, 2))))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(pts), c2);
      }
      if ((kind === "velvet")) {
        fill($bits("|", (() => {
          const $r = new $S();
          let x;
          for (let $100 = 15, $100e = 20; $100 < $100e; $100 += 1) {
            x = $100;
            $r.add([x, 41]);
          }
          return $r;
        })(), new $S([[16, 42], [17, 42]])), c2);
      }
      if ((kind === "leopard")) {
        fill((($101) => {
          const $r = new $S();
          let x, y;
          for (const $102 of $101) {
            const $103 = $u($102);
            x = $103[0];
            y = $103[1];
            if (!(($mod($add(x, $mul(2, y)), 4) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(pts), c2);
      }
      if ((kind === "kitty")) {
        fill($bits("|", new $S([[17, 41], [22, 41]]), (($104) => {
          const $r = new $S();
          let y, x;
          for (const $105 of $104) {
            y = $105;
            for (let $106 = 17, $106e = 23; $106 < $106e; $106 += 1) {
              x = $106;
              $r.add([x, y]);
            }
          }
          return $r;
        })([42, 43])), c2);
        fill(new $S([[18, 42], [21, 42]]), "#3a2a3a");
        fill(new $S([[23, 41]]), "#e0304a");
      }
    } else if (((kind === "shorts") && (slot === "panties"))) {
      fill($bits("|", _torso(40, 44), _legs(45, 46)));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $108 = 13, $108e = 27; $108 < $108e; $108 += 1) {
          x = $108;
          $r.add([x, 40]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "corset")) {
      body = _torso(27, 38);
      fill(body);
      fill($bits("|", (() => {
        const $r = new $S();
        let x;
        for (let $110 = 12, $110e = 28; $110 < $110e; $110 += 1) {
          x = $110;
          if (!(($in([x, 27], body) && !(x === 19 || x === 20)))) continue;
          $r.add([x, 27]);
        }
        return $r;
      })(), new $S([[19, 28], [20, 28]])), c2);
      fill((($111) => {
        const $r = new $S();
        let x, y;
        for (const $112 of $111) {
          const $113 = $u($112);
          x = $113[0];
          y = $113[1];
          if (!((((28 < y) && (y < 38)) && (x === 15 || x === 24)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(body), shade(c1, 0.82));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $115 = 12, $115e = 28; $115 < $115e; $115 += 1) {
          x = $115;
          if (!$in([x, 38], body)) continue;
          $r.add([x, 38]);
        }
        return $r;
      })(), c2);
      fill(new $S([[18, 29], [21, 29], [19, 30], [20, 30]]), "#f0c050");
    } else if ((kind === "cups" || kind === "bralette" || kind === "kittybra" || kind === "strapless" || kind === "leopardbra" || kind === "stripebra")) {
      cups = (() => {
        const $r = new $S();
        let y, x;
        for (let $117 = 28, $117e = 32; $117 < $117e; $117 += 1) {
          y = $117;
          for (let $118 = 14, $118e = 26; $118 < $118e; $118 += 1) {
            x = $118;
            if (!(!(((y === 28) && (x === 14 || x === 19 || x === 20 || x === 25))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      fill(cups);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $120 = 13, $120e = 27; $120 < $120e; $120 += 1) {
          x = $120;
          $r.add([x, 31]);
        }
        return $r;
      })());
      if ((kind !== "strapless")) {
        fill($bits("|", (() => {
          const $r = new $S();
          let y;
          for (let $122 = 24, $122e = 28; $122 < $122e; $122 += 1) {
            y = $122;
            $r.add([15, y]);
          }
          return $r;
        })(), (() => {
          const $r = new $S();
          let y;
          for (let $124 = 24, $124e = 28; $124 < $124e; $124 += 1) {
            y = $124;
            $r.add([24, y]);
          }
          return $r;
        })()), ((kind === "cups") ? c2 : c1));
      }
      fill(new $S([[19, 29], [20, 29]]), c2);
      if ((kind === "stripebra")) {
        fill((($125) => {
          const $r = new $S();
          let x, y;
          for (const $126 of $125) {
            const $127 = $u($126);
            x = $127[0];
            y = $127[1];
            if (!(($mod(y, 2) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(cups), c2);
      }
      if ((kind === "leopardbra")) {
        fill((($128) => {
          const $r = new $S();
          let x, y;
          for (const $129 of $128) {
            const $130 = $u($129);
            x = $130[0];
            y = $130[1];
            if (!(($mod($add(x, $mul(2, y)), 4) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(cups), c2);
      }
      if ((kind === "kittybra")) {
        for (const $131 of [16, 22]) {
          cx = $131;
          fill(new $S([[cx, 29], [(cx + 1), 29], [cx, 30], [(cx + 1), 30], [(cx - 1), 28], [(cx + 2), 28]]), c2);
          {
            const $132 = "#3a2a3a";
            $set(px, [cx, 29], $132);
            $set(px, [(cx + 1), 29], $132);
          }
        }
        fill(new $S([[19, 29], [20, 29]]), "#e0304a");
      }
      if ((kind === "bralette")) {
        fill((() => {
          const $r = new $S();
          let x;
          for (let $134 = 15, $134e = 25; $134 < $134e; $134 += 1) {
            x = $134;
            if (!$modn(x, 2)) continue;
            $r.add([x, 28]);
          }
          return $r;
        })(), c2);
      }
    } else if ((kind === "cami")) {
      fill(_torso(27, 41));
      fill($bits("|", (($135) => {
        const $r = new $S();
        let y;
        for (const $136 of $135) {
          y = $136;
          $r.add([16, y]);
        }
        return $r;
      })([24, 25, 26]), (($137) => {
        const $r = new $S();
        let y;
        for (const $138 of $137) {
          y = $138;
          $r.add([23, y]);
        }
        return $r;
      })([24, 25, 26])));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $140 = 14, $140e = 26; $140 < $140e; $140 += 1) {
          x = $140;
          if (!$modn(x, 2)) continue;
          $r.add([x, 27]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "sports")) {
      fill(_torso(26, 32));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $142 = 13, $142e = 27; $142 < $142e; $142 += 1) {
          x = $142;
          $r.add([x, 32]);
        }
        return $r;
      })(), c2);
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $144 = 24, $144e = 26; $144 < $144e; $144 += 1) {
          y = $144;
          for (const $145 of [15, 16, 23, 24]) {
            x = $145;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((kind === "tee" || kind === "stripe" || kind === "jacket")) {
      g = ((kind === "tee") ? 1 : 0);
      fill($bits("|", $bits("|", _torso(24, 40, g), _arm(-1, 24, 30, g)), _arm(1, 24, 30, g)));
      if ((kind === "tee")) {
        fill((($146) => {
          const $r = new $S();
          let y, x;
          for (const $147 of $146) {
            y = $147;
            for (let $148 = 17, $148e = 23; $148 < $148e; $148 += 1) {
              x = $148;
              $r.add([x, y]);
            }
          }
          return $r;
        })([29, 30]), c2);
        fill(new $S([[18, 31], [21, 31], [19, 32], [20, 32]]), c2);
      }
      if ((kind === "stripe")) {
        fill((($149) => {
          const $r = new $S();
          let x, y;
          for (const $150 of $149) {
            const $151 = $u($150);
            x = $151[0];
            y = $151[1];
            if (!(($mod(y, 3) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
      }
      if ((kind === "jacket")) {
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $153 = 24, $153e = 41; $153 < $153e; $153 += 1) {
            y = $153;
            for (let $154 = 17, $154e = 23; $154 < $154e; $154 += 1) {
              x = $154;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), c2);
        fill($bits("|", _arm(-1, 24, 42), _arm(1, 24, 42)));
        fill($bits("|", (() => {
          const $r = new $S();
          let y;
          for (let $156 = 25, $156e = 40; $156 < $156e; $156 += 1) {
            y = $156;
            $r.add([16, y]);
          }
          return $r;
        })(), (() => {
          const $r = new $S();
          let y;
          for (let $158 = 25, $158e = 40; $158 < $158e; $158 += 1) {
            y = $158;
            $r.add([23, y]);
          }
          return $r;
        })()), shade(c1, 0.8));
      }
    } else if ((kind === "hoodie")) {
      fill($bits("|", $bits("|", _torso(23, 42, 1), _arm(-1, 24, 43, 1)), _arm(1, 24, 43, 1)));
      fill((($159) => {
        const $r = new $S();
        let y, x;
        for (const $160 of $159) {
          y = $160;
          for (let $161 = 15, $161e = 25; $161 < $161e; $161 += 1) {
            x = $161;
            $r.add([x, y]);
          }
        }
        return $r;
      })([22, 23]), shade(c1, 0.85));
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $163 = 36, $163e = 40; $163 < $163e; $163 += 1) {
          y = $163;
          for (let $164 = 16, $164e = 24; $164 < $164e; $164 += 1) {
            x = $164;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), shade(c1, 0.8));
      fill($bits("|", (() => {
        const $r = new $S();
        let y;
        for (let $166 = 24, $166e = 28; $166 < $166e; $166 += 1) {
          y = $166;
          $r.add([18, y]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let y;
        for (let $168 = 24, $168e = 28; $168 < $168e; $168 += 1) {
          y = $168;
          $r.add([21, y]);
        }
        return $r;
      })()), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $170 = 16, $170e = 24; $170 < $170e; $170 += 1) {
          x = $170;
          if (!$modn(x, 2)) continue;
          $r.add([x, 30]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "blouse" || kind === "silk")) {
      fill($bits("|", $bits("|", _torso(24, 38), _arm(-1, 24, 29, 1)), _arm(1, 24, 29, 1)));
      if ((kind === "blouse")) {
        fill((($171) => {
          const $r = new $S();
          let y, x;
          for (const $172 of $171) {
            y = $172;
            for (let $173 = 16, $173e = 24; $173 < $173e; $173 += 1) {
              x = $173;
              $r.add([x, y]);
            }
          }
          return $r;
        })([23, 24]), c2);
        fill((() => {
          const $r = new $S();
          let y;
          for (let $175 = 26, $175e = 38; $175 < $175e; $175 += 3) {
            y = $175;
            $r.add([19, y]);
          }
          return $r;
        })(), "#c8a0b0");
      } else {
        fill($bits("|", _arm(-1, 24, 41), _arm(1, 24, 41)));
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $177 = 26, $177e = 36; $177 < $177e; $177 += 1) {
            y = $177;
            for (const $178 of [15, 16]) {
              x = $178;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), c2);
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $180 = 24, $180e = 27; $180 < $180e; $180 += 1) {
            y = $180;
            for (let $181 = 18, $181e = 22; $181 < $181e; $181 += 1) {
              x = $181;
              if (!(((y - 24) >= (Math.abs((x - 19.5)) - 0.5)))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), "_skin");
      }
    } else if ((kind === "plaintee" || kind === "camitop")) {
      if ((kind === "plaintee")) {
        fill($bits("|", $bits("|", _torso(24, 40, 1), _arm(-1, 24, 30, 1)), _arm(1, 24, 30, 1)));
        fill((() => {
          const $r = new $S();
          let x;
          for (let $183 = 16, $183e = 24; $183 < $183e; $183 += 1) {
            x = $183;
            $r.add([x, 24]);
          }
          return $r;
        })(), c2);
      } else {
        fill($bits("|", _torso(27, 38), (($184) => {
          const $r = new $S();
          let y, x;
          for (const $185 of $184) {
            y = $185;
            for (const $186 of [15, 24]) {
              x = $186;
              $r.add([x, y]);
            }
          }
          return $r;
        })([24, 25, 26])));
        fill((() => {
          const $r = new $S();
          let x;
          for (let $188 = 13, $188e = 27; $188 < $188e; $188 += 1) {
            x = $188;
            $r.add([x, 27]);
          }
          return $r;
        })(), c2);
        fill(new $S([[19, 28], [20, 28]]), "#e04a7a");
      }
    } else if ((kind === "houndtop")) {
      body = _torso(25, 32);
      fill(body, c2);
      houndstooth(px, c1, c2);
      fill(new $S([[18, 25], [19, 25], [20, 25], [21, 25], [19, 26], [20, 26]]), "_skin");
      fill(new $S([[17, 33], [22, 33], [18, 34], [19, 34], [20, 34], [21, 34], [17, 35], [22, 35]]), c1);
      puffs = $bits("|", _arm(-1, 24, 30, 1), _arm(1, 24, 30, 1));
      fill(puffs, c2);
      fill((($189) => {
        const $r = new $S();
        let x, y;
        for (const $190 of $189) {
          const $191 = $u($190);
          x = $191[0];
          y = $191[1];
          if (!(($mod($add(x, y), 4) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(puffs), shade(c2, 0.88));
    } else if ((kind === "cheertop")) {
      fill($bits("|", _torso(26, 33), (($192) => {
        const $r = new $S();
        let y, x;
        for (const $193 of $192) {
          y = $193;
          for (const $194 of [15, 16, 23, 24]) {
            x = $194;
            $r.add([x, y]);
          }
        }
        return $r;
      })([23, 24, 25])));
      fill(new $S([[14, 23], [17, 23], [22, 23], [25, 23]]));
      fill((($195) => {
        const $r = new $S();
        let x, y;
        for (const $196 of $195) {
          const $197 = $u($196);
          x = $197[0];
          y = $197[1];
          if (!(((y - 29) >= ((Math.abs((x - 19.5)) / -2.5) + 3)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(_torso(29, 33)), "#d8283c");
      fill((() => {
        const $r = new $S();
        let x;
        for (let $199 = 13, $199e = 27; $199 < $199e; $199 += 1) {
          x = $199;
          $r.add([x, (31 - $b.round((Math.abs((x - 19.5)) / 3)))]);
        }
        return $r;
      })(), "#f8f8f8");
      fill($bits("|", (() => {
        const $r = new $S();
        let x;
        for (let $201 = 14, $201e = 26; $201 < $201e; $201 += 1) {
          x = $201;
          if (!$modn(x, 3)) continue;
          $r.add([x, 27]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let x;
        for (let $203 = 14, $203e = 26; $203 < $203e; $203 += 1) {
          x = $203;
          if (!(($modn(x, 3) === 1))) continue;
          $r.add([x, 28]);
        }
        return $r;
      })()), c2);
    } else if ((kind === "lacytee")) {
      fill($bits("|", $bits("|", (($204) => {
        const $r = new $S();
        let x, y;
        for (const $205 of $204) {
          const $206 = $u($205);
          x = $206[0];
          y = $206[1];
          if (!(((x < 22) || (y > 27)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(_torso(24, 38)), _arm(-1, 24, 30, 1)), _arm(1, 28, 31, 1)));
      lace = (($207) => {
        const $r = new $S();
        let x, y;
        for (const $208 of $207) {
          const $209 = $u($208);
          x = $209[0];
          y = $209[1];
          if (!(((x > 13) && (($210) => (0 <= $210) && ($210 < 4))(((y - 23) - Math.floor((Math.max(0, (x - 17)) * 5) / 8))) && (y < 31)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px);
      fill(lace, c2);
      fill((($211) => {
        const $r = new $S();
        let x, y;
        for (const $212 of $211) {
          const $213 = $u($212);
          x = $213[0];
          y = $213[1];
          if (!(($mod($add(x, y), 3) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(lace), c1);
    } else if ((kind === "biker" || kind === "varsity" || kind === "bolero" || kind === "bigshirt" || kind === "airjacket")) {
      arms = $bits("|", _arm(-1, 24, 42), _arm(1, 24, 42));
      g = ((kind === "bigshirt") ? 1 : 0);
      body = _torso(24, (g ? 43 : 40), g);
      gap = (($214) => {
        const $r = new $S();
        let x, y;
        for (const $215 of $214) {
          const $216 = $u($215);
          x = $216[0];
          y = $216[1];
          if (!(((17 <= x) && (x < 23)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(body);
      if ((kind === "biker")) {
        fill($bits("|", body, arms));
        fill((($217) => {
          const $r = new $S();
          let x, y;
          for (const $218 of $217) {
            const $219 = $u($218);
            x = $219[0];
            y = $219[1];
            if (!(((18 <= x) && (x < 22)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(gap), "#f4f4f4");
        fill((() => {
          const $r = new $S();
          let y;
          for (let $221 = 24, $221e = 40; $221 < $221e; $221 += 1) {
            y = $221;
            $r.add([17, y]);
          }
          return $r;
        })(), c2);
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $223 = 24, $223e = 29; $223 < $223e; $223 += 1) {
            y = $223;
            for (const $224 of [15, 16, 23, 24]) {
              x = $224;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), mix(c1, "#ffffff", 0.25));
        fill(new $S([[14, 34], [15, 33], [24, 33], [25, 34]]), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $226 = 13, $226e = 27; $226 < $226e; $226 += 1) {
            x = $226;
            if (!(!(((18 <= x) && (x < 22))))) continue;
            $r.add([x, 39]);
          }
          return $r;
        })(), mix(c1, "#ffffff", 0.25));
        fill(new $S([[23, 39]]), c2);
      } else if ((kind === "varsity")) {
        fill(body);
        fill(arms, c2);
        fill(new $S([[18, 24], [19, 24], [20, 24], [21, 24], [19, 25], [20, 25]]), "#f8f8f8");
        fill((() => {
          const $r = new $S();
          let y;
          for (let $228 = 27, $228e = 39; $228 < $228e; $228 += 3) {
            y = $228;
            $r.add([19, y]);
          }
          return $r;
        })(), c2);
        fill($bits("|", (($229) => {
          const $r = new $S();
          let x, y;
          for (const $230 of $229) {
            const $231 = $u($230);
            x = $231[0];
            y = $231[1];
            if (!(((y === 40) && $T($mod(x, 2))))) continue;
            $r.add([x, 40]);
          }
          return $r;
        })(body), (($232) => {
          const $r = new $S();
          let x, y;
          for (const $233 of $232) {
            const $234 = $u($233);
            x = $234[0];
            y = $234[1];
            if (!((y === 42))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(arms)), "#d0283a");
        fill(new $S([[23, 28], [22, 29], [23, 29], [24, 29], [23, 30]]), c2);
      } else if ((kind === "bolero")) {
        fill(_torso(27, 38), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $236 = 17, $236e = 23; $236 < $236e; $236 += 1) {
            x = $236;
            $r.add([x, 27]);
          }
          return $r;
        })(), shade(c2, 0.85));
        knit = $bits("|", $bits("|", _arm(-1, 24, 38), _arm(1, 24, 38)), (($237) => {
          const $r = new $S();
          let x, y;
          for (const $238 of $237) {
            const $239 = $u($238);
            x = $239[0];
            y = $239[1];
            if (!(((x < (17 - (y > 29))) || (x > (22 + (y > 29)))))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(_torso(24, 31)));
        fill(knit, c1);
        fill((($240) => {
          const $r = new $S();
          let x, y;
          for (const $241 of $240) {
            const $242 = $u($241);
            x = $242[0];
            y = $242[1];
            if (!(($mod($add(x, y), 3) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(knit), shade(c1, 0.88));
      } else if ((kind === "bigshirt")) {
        fill($bits("|", $bits("|", body, _arm(-1, 24, 39, 1)), _arm(1, 24, 39, 1)));
        fill((($243) => {
          const $r = new $S();
          let x, y;
          for (const $244 of $243) {
            const $245 = $u($244);
            x = $245[0];
            y = $245[1];
            if (!(($mod(x, 3) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
        fill((($246) => {
          const $r = new $S();
          let x, y;
          for (const $247 of $246) {
            const $248 = $u($247);
            x = $248[0];
            y = $248[1];
            if (!((y < 41))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(gap), "#ffffff");
        fill((($249) => {
          const $r = new $S();
          let y, x;
          for (const $250 of $249) {
            y = $250;
            for (let $251 = 18, $251e = 22; $251 < $251e; $251 += 1) {
              x = $251;
              $r.add([x, y]);
            }
          }
          return $r;
        })([24, 25]), "_skin");
        fill((($252) => {
          const $r = new $S();
          let x, y;
          for (const $253 of $252) {
            x = $253;
            for (let $254 = 24, $254e = 44; $254 < $254e; $254 += 1) {
              y = $254;
              $r.add([x, y]);
            }
          }
          return $r;
        })([16, 23]), shade(c1, 0.8));
      } else {
        fill($bits("|", $bits("|", body, arms), _torso(38, 40, 1)));
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $256 = 24, $256e = 29; $256 < $256e; $256 += 1) {
            y = $256;
            for (let $257 = 16, $257e = 24; $257 < $257e; $257 += 1) {
              x = $257;
              if (!((Math.abs((x - 19.5)) < (4.5 - (y - 24))))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), "#fbfbf9");
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $259 = 24, $259e = 29; $259 < $259e; $259 += 1) {
            y = $259;
            for (const $260 of [(15 + (y - 24)), (24 - (y - 24))]) {
              x = $260;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), shade(c1, 0.8));
        fill((() => {
          const $r = new $S();
          let y;
          for (let $262 = 30, $262e = 40; $262 < $262e; $262 += 3) {
            y = $262;
            $r.add([19, y]);
          }
          return $r;
        })(), c2);
        fill(new $S([[22, 30], [23, 30], [24, 30], [23, 31]]), c2);
        fill(new $S([[15, 37], [16, 37], [23, 37], [24, 37]]), shade(c1, 0.8));
      }
    } else if ((kind === "trench" || kind === "woolcoat")) {
      {
        const $263 = ((kind === "trench") ? [54, 9] : [51, 11]);
        const $264 = $u($263);
        long = $264[0];
        wide = $264[1];
      }
      top = $bits("|", $bits("|", _torso(24, 37), _arm(-1, 24, 43)), _arm(1, 24, 43));
      skirt = ((peek === "panties") ? new $S() : _flare(37, long, 8, wide));
      fill($bits("|", top, skirt));
      fill((($265) => {
        const $r = new $S();
        let x, y;
        for (const $266 of $265) {
          const $267 = $u($266);
          x = $267[0];
          y = $267[1];
          if (!((x === 19))) continue;
          $r.add([19, y]);
        }
        return $r;
      })(skirt), shade(c1, 0.8));
      if ((kind === "trench")) {
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $269 = 23, $269e = 28; $269 < $269e; $269 += 1) {
            y = $269;
            for (let $270 = 15, $270e = 25; $270 < $270e; $270 += 1) {
              x = $270;
              if (!((Math.abs((x - 19.5)) > (y - 23)))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), shade(c1, 0.86));
        fill((($271) => {
          const $r = new $S();
          let x, y;
          for (const $272 of $271) {
            x = $272;
            for (const $273 of [29, 32, 41, 45]) {
              y = $273;
              $r.add([x, y]);
            }
          }
          return $r;
        })([17, 22]), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $275 = 12, $275e = 28; $275 < $275e; $275 += 1) {
            x = $275;
            if (!$in([x, 36], px)) continue;
            $r.add([x, 36]);
          }
          return $r;
        })(), c2);
        fill(new $S([[19, 36], [20, 36]]), "#f0c850");
      } else {
        fill((($276) => {
          const $r = new $S();
          let y, x;
          for (const $277 of $276) {
            y = $277;
            for (let $278 = 14, $278e = 26; $278 < $278e; $278 += 1) {
              x = $278;
              $r.add([x, y]);
            }
          }
          return $r;
        })([23, 24, 25]), c2);
        fill((($279) => {
          const $r = new $S();
          let x, y;
          for (const $280 of $279) {
            const $281 = $u($280);
            x = $281[0];
            y = $281[1];
            if (!(((y === 42 || y === 43) && ((x < 12) || (x > 27))))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
        fill((($282) => {
          const $r = new $S();
          let x, y;
          for (const $283 of $282) {
            const $284 = $u($283);
            x = $284[0];
            y = $284[1];
            if (!((y >= (long - 1)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
        fill((($285) => {
          const $r = new $S();
          let y;
          for (const $286 of $285) {
            y = $286;
            $r.add([20, y]);
          }
          return $r;
        })([28, 32, 36]), c2);
      }
    } else if ((kind === "bunnysuit")) {
      body = (($287) => {
        const $r = new $S();
        let x, y;
        for (const $288 of $287) {
          const $289 = $u($288);
          x = $289[0];
          y = $289[1];
          if (!(((y < 42) || (Math.abs((x - 19.5)) < (48 - y))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(_torso(27, ((peek === "panties") ? 37 : 44)));
      body = $sub(body, new $S([[19, 27], [20, 27]]));
      fill(body);
      fill((($290) => {
        const $r = new $S();
        let x, y;
        for (const $291 of $290) {
          const $292 = $u($291);
          x = $292[0];
          y = $292[1];
          if (!(((y > 29) && (x === 16 || x === 23)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(body), mix(c1, "#ffffff", 0.22));
      fill(new $S([[17, 29], [17, 30], [18, 31]]), mix(c1, "#ffffff", 0.4));
    } else if ((kind === "wedding")) {
      top = $bits("|", $bits("|", _torso(24, 37), _arm(-1, 24, 42)), _arm(1, 24, 42));
      skirt = ((peek === "panties") ? new $S() : _flare(37, 61, 6, 16));
      fill($bits("|", $bits("|", top, skirt), (() => {
        const $r = new $S();
        let x;
        for (let $294 = 16, $294e = 24; $294 < $294e; $294 += 1) {
          x = $294;
          $r.add([x, 23]);
        }
        return $r;
      })()));
      net = (($295) => {
        const $r = new $S();
        let x, y;
        for (const $296 of $295) {
          const $297 = $u($296);
          x = $297[0];
          y = $297[1];
          if (!(((y < 27) || (x < 12) || (x > 27)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(top);
      fill((($298) => {
        const $r = new $S();
        let x, y;
        for (const $299 of $298) {
          const $300 = $u($299);
          x = $300[0];
          y = $300[1];
          if (!((($mod($add(x, $mul(2, y)), 4) === 0) && (y < 41)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(net), "_skin");
      fill((() => {
        const $r = new $S();
        let x;
        for (let $302 = 13, $302e = 27; $302 < $302e; $302 += 1) {
          x = $302;
          $r.add([x, (27 + (x === 19 || x === 20))]);
        }
        return $r;
      })(), c2);
      fill((($303) => {
        const $r = new $S();
        let y, x;
        for (const $304 of $303) {
          y = $304;
          for (let $305 = 13, $305e = 27; $305 < $305e; $305 += 1) {
            x = $305;
            if (!$in([x, y], px)) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })([36, 37]), c2);
      fill((($306) => {
        const $r = new $S();
        let x, y;
        for (const $307 of $306) {
          const $308 = $u($307);
          x = $308[0];
          y = $308[1];
          if (!(((y > 40) && ($modn((((x - 19.5) / (6 + (((y - 37) * 10) / 24))) * 4), 1) < 0.16)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(skirt), c2);
      fill((($309) => {
        const $r = new $S();
        let x, y;
        for (const $310 of $309) {
          const $311 = $u($310);
          x = $311[0];
          y = $311[1];
          if (!(((y > 57) && ($mod($add(x, y), 3) === 0)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(skirt), c2);
    } else if ((kind === "printtee")) {
      baby = $in("baby", name);
      g = ($T(baby) ? 0 : 1);
      sleeves = $bits("|", _arm(-1, 24, 30, g), _arm(1, 24, 30, g));
      fill($bits("|", _torso(24, 40, g), sleeves));
      if ($T(baby)) {
        fill((($312) => {
          const $r = new $S();
          let x, y;
          for (const $313 of $312) {
            const $314 = $u($313);
            x = $314[0];
            y = $314[1];
            if (!(($mod($add(x, y), 3) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(sleeves), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $316 = 16, $316e = 24; $316 < $316e; $316 += 1) {
            x = $316;
            $r.add([x, 24]);
          }
          return $r;
        })(), shade(c1, 0.85));
      } else if ($in("poop", name)) {
        fill($bits("|", $bits("|", $bits("|", new $S([[19, 26], [19, 27], [20, 27]]), (() => {
          const $r = new $S();
          let x;
          for (let $318 = 18, $318e = 22; $318 < $318e; $318 += 1) {
            x = $318;
            $r.add([x, 28]);
          }
          return $r;
        })()), (($319) => {
          const $r = new $S();
          let y, x;
          for (const $320 of $319) {
            y = $320;
            for (let $321 = 17, $321e = 23; $321 < $321e; $321 += 1) {
              x = $321;
              $r.add([x, y]);
            }
          }
          return $r;
        })([29, 30])), (($322) => {
          const $r = new $S();
          let y, x;
          for (const $323 of $322) {
            y = $323;
            for (let $324 = 16, $324e = 24; $324 < $324e; $324 += 1) {
              x = $324;
              $r.add([x, y]);
            }
          }
          return $r;
        })([31, 32])), c2);
        fill(new $S([[18, 29], [21, 29], [18, 31], [19, 32], [20, 32], [21, 31]]), "#ffffff");
      } else if ($in("bunny", name)) {
        fill($bits("|", new $S([[18, 27], [18, 28], [21, 27], [21, 28]]), (($325) => {
          const $r = new $S();
          let y, x;
          for (const $326 of $325) {
            y = $326;
            for (let $327 = 17, $327e = 23; $327 < $327e; $327 += 1) {
              x = $327;
              if (!(!(((y === 31) && (x === 17 || x === 22))))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })([29, 30, 31])), c2);
        fill(new $S([[18, 30], [21, 30]]), "#3a2a3a");
      } else if ($in("strawberry", name)) {
        fill($bits("|", $bits("|", (($328) => {
          const $r = new $S();
          let y, x;
          for (const $329 of $328) {
            y = $329;
            for (let $330 = 17, $330e = 23; $330 < $330e; $330 += 1) {
              x = $330;
              $r.add([x, y]);
            }
          }
          return $r;
        })([29, 30]), (() => {
          const $r = new $S();
          let x;
          for (let $332 = 18, $332e = 22; $332 < $332e; $332 += 1) {
            x = $332;
            $r.add([x, 31]);
          }
          return $r;
        })()), new $S([[19, 32], [20, 32]])), c2);
        fill(new $S([[18, 30], [21, 30], [20, 31]]), "#f8e070");
        fill(new $S([[18, 28], [19, 28], [20, 28], [21, 28], [19, 27]]), "#4aa040");
      } else if ($in("cat", name)) {
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $334 = 29, $334e = 33; $334 < $334e; $334 += 1) {
            y = $334;
            for (let $335 = 14, $335e = 18; $335 < $335e; $335 += 1) {
              x = $335;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), shade(c1, 0.85));
        fill(new $S([[14, 28], [17, 28], [15, 30], [16, 30]]), c2);
      }
    } else if ((kind === "croptee")) {
      fill($bits("|", $bits("|", _torso(24, 33, 1), _arm(-1, 24, 30, 1)), _arm(1, 24, 30, 1)));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $337 = 12, $337e = 28; $337 < $337e; $337 += 1) {
          x = $337;
          if (!$in([x, 33], px)) continue;
          $r.add([x, 33]);
        }
        return $r;
      })(), shade(c1, 0.85));
      fill($bits("|", $bits("|", $bits("|", new $S([[17, 28], [18, 28], [21, 28], [22, 28]]), (() => {
        const $r = new $S();
        let x;
        for (let $339 = 17, $339e = 23; $339 < $339e; $339 += 1) {
          x = $339;
          $r.add([x, 29]);
        }
        return $r;
      })()), (() => {
        const $r = new $S();
        let x;
        for (let $341 = 18, $341e = 22; $341 < $341e; $341 += 1) {
          x = $341;
          $r.add([x, 30]);
        }
        return $r;
      })()), new $S([[19, 31], [20, 31]])), c2);
    } else if ((kind === "keyhole")) {
      fill($bits("|", $bits("|", _torso(23, 38), _arm(-1, 24, 29, 1)), _arm(1, 24, 29, 1)));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $343 = 16, $343e = 24; $343 < $343e; $343 += 1) {
          x = $343;
          $r.add([x, 23]);
        }
        return $r;
      })(), shade(c1, 0.8));
      fill(new $S([[19, 23], [20, 23]]), c2);
      fill(new $S([[19, 25], [20, 25], [19, 26], [20, 26], [18, 27], [19, 27], [20, 27], [21, 27], [18, 28], [19, 28], [20, 28], [21, 28], [19, 29], [20, 29]]), "_skin");
      fill(new $S([[18, 25], [21, 25], [18, 26], [21, 26], [17, 27], [22, 27], [17, 28], [22, 28], [18, 29], [21, 29], [19, 30], [20, 30]]), shade(c1, 0.75));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $345 = 12, $345e = 28; $345 < $345e; $345 += 1) {
          x = $345;
          if (!$in([x, 35], px)) continue;
          $r.add([x, 35]);
        }
        return $r;
      })(), shade(c1, 0.85));
    } else if ((kind === "crop")) {
      fill($bits("|", $bits("|", _torso(25, 32), _arm(-1, 24, 27)), _arm(1, 24, 27)));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $347 = 14, $347e = 26; $347 < $347e; $347 += 1) {
          x = $347;
          $r.add([x, 25]);
        }
        return $r;
      })(), c2);
      fill(new $S([[19, 28], [20, 28], [18, 29], [21, 29]]), c2);
    } else if ((kind === "blazer")) {
      fill($bits("|", $bits("|", _torso(24, 40), _arm(-1, 24, 42)), _arm(1, 24, 42)));
      plaid(px, c1);
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $349 = 24, $349e = 37; $349 < $349e; $349 += 1) {
          y = $349;
          for (let $350 = 18, $350e = 22; $350 < $350e; $350 += 1) {
            x = $350;
            if (!((((x - 18) >= (Math.floor((y - 24) / 4) - 1)) || ((21 - x) >= (Math.floor((y - 24) / 4) - 1))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), c2);
      fill($bits("|", (() => {
        const $r = new $S();
        let y;
        for (let $352 = 24, $352e = 40; $352 < $352e; $352 += 1) {
          y = $352;
          $r.add([17, y]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let y;
        for (let $354 = 24, $354e = 40; $354 < $354e; $354 += 1) {
          y = $354;
          $r.add([22, y]);
        }
        return $r;
      })()), shade(c1, 0.75));
      fill(new $S([[16, 36], [23, 36]]), "#2a2a2a");
    } else if ((kind === "croptank")) {
      fill($bits("|", _torso(26, 33), (($355) => {
        const $r = new $S();
        let y, x;
        for (const $356 of $355) {
          y = $356;
          for (const $357 of [15, 16, 23, 24]) {
            x = $357;
            $r.add([x, y]);
          }
        }
        return $r;
      })([24, 25])));
      fill((($358) => {
        const $r = new $S();
        let x, y;
        for (const $359 of $358) {
          const $360 = $u($359);
          x = $360[0];
          y = $360[1];
          if (!((($mod(x, 2) === 0) && (y > 25)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), c2);
    } else if ((kind === "crophoodie")) {
      fill($bits("|", $bits("|", _torso(23, 34, 1), _arm(-1, 24, 43, 1)), _arm(1, 24, 43, 1)));
      fill((($361) => {
        const $r = new $S();
        let y, x;
        for (const $362 of $361) {
          y = $362;
          for (let $363 = 15, $363e = 25; $363 < $363e; $363 += 1) {
            x = $363;
            $r.add([x, y]);
          }
        }
        return $r;
      })([22, 23]), shade(c1, 0.85));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $365 = 12, $365e = 28; $365 < $365e; $365 += 1) {
          x = $365;
          if (!$in([x, 34], px)) continue;
          $r.add([x, 34]);
        }
        return $r;
      })(), shade(c1, 0.8));
      fill($bits("|", (() => {
        const $r = new $S();
        let y;
        for (let $367 = 24, $367e = 28; $367 < $367e; $367 += 1) {
          y = $367;
          $r.add([18, y]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let y;
        for (let $369 = 24, $369e = 28; $369 < $369e; $369 += 1) {
          y = $369;
          $r.add([21, y]);
        }
        return $r;
      })()), c2);
    } else if ((kind === "cropstripe")) {
      fill($bits("|", $bits("|", _torso(24, 32), _arm(-1, 24, 28)), _arm(1, 24, 28)));
      fill((($370) => {
        const $r = new $S();
        let x, y;
        for (const $371 of $370) {
          const $372 = $u($371);
          x = $372[0];
          y = $372[1];
          if (!(($mod(y, 2) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), c2);
    } else if ((kind === "bandeau")) {
      fill(_torso(27, 33));
      fill((($373) => {
        const $r = new $S();
        let x, y;
        for (const $374 of $373) {
          const $375 = $u($374);
          x = $375[0];
          y = $375[1];
          if (!((y === 27 || y === 33))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), shade(c1, 0.8));
      if ($in("Holstein", name)) {
        fill($bits("&", $bits("|", _ellipse(16, 29, 3.4, 2.4), _ellipse(25, 32, 3, 2)), new $S(px)), c2);
      } else if ((($get($get($get(CLOTHES, it), 2), 0) === "cute") && $in("bow", name))) {
        fill(new $S([[19, 29], [20, 29], [18, 28], [21, 28], [18, 30], [21, 30]]), c2);
      } else if ($in("floral", name)) {
        fill((($376) => {
          const $r = new $S();
          let x, y;
          for (const $377 of $376) {
            const $378 = $u($377);
            x = $378[0];
            y = $378[1];
            if (!(($mod($add($mul(x, 5), $mul(y, 3)), 7) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
      }
    } else if ((kind === "tank")) {
      fill($bits("|", _torso(26, 38), (($379) => {
        const $r = new $S();
        let y, x;
        for (const $380 of $379) {
          y = $380;
          for (const $381 of [15, 16, 23, 24]) {
            x = $381;
            $r.add([x, y]);
          }
        }
        return $r;
      })([24, 25])));
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $383 = 26, $383e = 39; $383 < $383e; $383 += 1) {
          y = $383;
          for (const $384 of [13, 26]) {
            x = $384;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), c2);
    } else if ((kind === "cardigan")) {
      fill($bits("|", $bits("|", _torso(24, 39), _arm(-1, 24, 42)), _arm(1, 24, 42)));
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $386 = 25, $386e = 37; $386 < $386e; $386 += 1) {
          y = $386;
          for (let $387 = 17, $387e = 23; $387 < $387e; $387 += 1) {
            x = $387;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), c2);
      fill((() => {
        const $r = new $S();
        let y;
        for (let $389 = 27, $389e = 39; $389 < $389e; $389 += 3) {
          y = $389;
          $r.add([16, y]);
        }
        return $r;
      })(), shade(c1, 0.75));
    } else if ((kind === "offshoulder")) {
      fill($bits("|", $bits("|", _torso(28, 37, 1), _arm(-1, 27, 30, 1)), _arm(1, 27, 30, 1)));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $391 = 9, $391e = 31; $391 < $391e; $391 += 1) {
          x = $391;
          if (!$modn(x, 2)) continue;
          $r.add([x, 28]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "gypsy")) {
      fill($bits("|", $bits("|", _torso(27, 33, 1), _arm(-1, 27, 31, 1)), _arm(1, 27, 31, 1)));
      cloth = [c2, c1, c1, "#3c3a78", "#58c8a8", "#3c3a78", c1];
      for (const $392 of px) {
        const $393 = $u($392);
        x = $393[0];
        y = $393[1];
        $set(px, [x, y], $get(cloth, $modn((y - 27), 7)));
      }
      fill((($394) => {
        const $r = new $S();
        let x, y;
        for (const $395 of $394) {
          const $396 = $u($395);
          x = $396[0];
          y = $396[1];
          if (!(($T($mod(x, 2)) && ((y === 27) || (y === (((12 <= x) && (x < 28)) ? 33 : 31)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), "#d83048");
      fill(new $S([[19, 28], [20, 28]]), "#e02840");
    } else if ((kind === "heartknit")) {
      fill($bits("|", $bits("|", _torso(24, 34), _arm(-1, 24, 30, 1)), _arm(1, 24, 30, 1)));
      for (const $397 of px) {
        const $398 = $u($397);
        x = $398[0];
        y = $398[1];
        {
          const $399 = $b.divmod((x - 2), 5);
          const $400 = $u($399);
          i = $400[0];
          a = $400[1];
        }
        {
          const $401 = $b.divmod((y - 23), 5);
          const $402 = $u($401);
          j = $402[0];
          b = $402[1];
        }
        if ($T($mod($add(i, j), 2))) {
          $set(px, [x, y], (($T($mod(a, 2)) && $T($mod(b, 2))) ? c2 : (($T($mod(a, 2)) || $T($mod(b, 2))) ? mix(c1, c2, 0.4) : c1)));
        } else {
          $set(px, [x, y], ($in([a, b], [[1, 1], [3, 1], [1, 2], [2, 2], [3, 2], [2, 3]]) ? c1 : c2));
        }
      }
      fill((($403) => {
        const $r = new $S();
        let x, y;
        for (const $404 of $403) {
          const $405 = $u($404);
          x = $405[0];
          y = $405[1];
          if (!(((y > 32) || ((y > 28) && ((x < 12) || (x > 27)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $407 = 13, $407e = 27; $407 < $407e; $407 += 1) {
          x = $407;
          if (!$modn(x, 2)) continue;
          $r.add([x, 34]);
        }
        return $r;
      })(), shade(c2, 0.85));
      fill((($408) => {
        const $r = new $S();
        let y, x;
        for (const $409 of $408) {
          y = $409;
          for (let $410 = 14, $410e = 26; $410 < $410e; $410 += 1) {
            x = $410;
            if (!(((Math.abs((x - 19.5)) > ((y - 23) * 0.9)) && ((y < 26) || (($411) => (2 < $411) && ($411 < 5))(Math.abs((x - 19.5))))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })([23, 24, 25, 26]), c2);
      fill(new $S([[19, 24], [20, 24]]), "_skin");
    } else if ((kind === "teardrop")) {
      fill($bits("|", $bits("|", _torso(24, 34), _arm(-1, 24, 42)), _arm(1, 24, 42)));
      fill((($412) => {
        const $r = new $S();
        let x, y;
        for (const $413 of $412) {
          const $414 = $u($413);
          x = $414[0];
          y = $414[1];
          if (!(($mod(x, 3) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), shade(c1, 0.88));
      fill($bits("|", (($415) => {
        const $r = new $S();
        let x, y;
        for (const $416 of $415) {
          const $417 = $u($416);
          x = $417[0];
          y = $417[1];
          if (!((y === 34 || y === 42))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), (() => {
        const $r = new $S();
        let x;
        for (let $419 = 16, $419e = 24; $419 < $419e; $419 += 1) {
          x = $419;
          $r.add([x, 24]);
        }
        return $r;
      })()), c2);
      fill($bits("|", $bits("|", new $S([[19, 26], [20, 26]]), (($420) => {
        const $r = new $S();
        let y, x;
        for (const $421 of $420) {
          y = $421;
          for (let $422 = 18, $422e = 22; $422 < $422e; $422 += 1) {
            x = $422;
            $r.add([x, y]);
          }
        }
        return $r;
      })([27, 28, 29])), new $S([[19, 30], [20, 30]])), "_skin");
    } else if ((kind === "snowtop")) {
      body = $sub(_torso(27, 35), new $S([[19, 27], [20, 27]]));
      fill(body);
      fill($bits("|", $bits("|", $bits("|", (($423) => {
        const $r = new $S();
        let y, x;
        for (const $424 of $423) {
          y = $424;
          for (const $425 of [15, 24]) {
            x = $425;
            $r.add([x, y]);
          }
        }
        return $r;
      })([24, 25, 26]), (() => {
        const $r = new $S();
        let x;
        for (let $427 = 13, $427e = 27; $427 < $427e; $427 += 1) {
          x = $427;
          if (!(!(x === 19 || x === 20))) continue;
          $r.add([x, 27]);
        }
        return $r;
      })()), new $S([[19, 28], [20, 28]])), (() => {
        const $r = new $S();
        let x;
        for (let $429 = 13, $429e = 27; $429 < $429e; $429 += 1) {
          x = $429;
          $r.add([x, 35]);
        }
        return $r;
      })()), c2);
      fill($bits("|", $bits("|", $bits("|", (() => {
        const $r = new $S();
        let y, x;
        for (let $431 = 30, $431e = 35; $431 < $431e; $431 += 1) {
          y = $431;
          for (const $432 of [17, 22]) {
            x = $432;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let y;
        for (let $434 = 30, $434e = 35; $434 < $434e; $434 += 1) {
          y = $434;
          $r.add([(18 + ($modn(y, 2) * 3)), y]);
        }
        return $r;
      })()), (($435) => {
        const $r = new $S();
        let y;
        for (const $436 of $435) {
          y = $436;
          $r.add([19, y]);
        }
        return $r;
      })([30, 32, 34])), (($437) => {
        const $r = new $S();
        let y;
        for (const $438 of $437) {
          y = $438;
          $r.add([20, y]);
        }
        return $r;
      })([31, 33])), c2);
      puffs = $bits("|", _arm(-1, 27, 31, 1), _arm(1, 27, 31, 1));
      fill(puffs);
      fill((($439) => {
        const $r = new $S();
        let x, y;
        for (const $440 of $439) {
          const $441 = $u($440);
          x = $441[0];
          y = $441[1];
          if (!(($T($mod(x, 2)) && (y === 28 || y === 29 || y === 30)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(puffs), mix(c1, "#ffffff", 0.2));
    } else if ((kind === "alice")) {
      { const $442 = "#fcfafc", $443 = "#dedbe8";
        white = $442;
        crease = $443;
      }
      sleeves = $bits("|", _arm(-1, 24, 30, 1), _arm(1, 24, 30, 1));
      skirt = ((peek === "panties") ? new $S() : _flare(37, 51, 6, 12));
      fill($bits("|", $bits("|", _torso(24, 37), sleeves), skirt));
      fill((($444) => {
        const $r = new $S();
        let x, y;
        for (const $445 of $444) {
          const $446 = $u($445);
          x = $446[0];
          y = $446[1];
          if (!(((y === 48 || y === 49) || ((y === 50) && $T($mod(x, 3)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(skirt), c2);
      fill((($447) => {
        const $r = new $S();
        let x, y;
        for (const $448 of $447) {
          const $449 = $u($448);
          x = $449[0];
          y = $449[1];
          if (!(((y === 24 || y === 25 || y === 30) || ((y === 26) && $T($mod(x, 2)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sleeves), white);
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $451 = 26, $451e = 35; $451 < $451e; $451 += 1) {
          y = $451;
          for (const $452 of [15, 24]) {
            x = $452;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), white);
      apron = (($453) => {
        const $r = new $S();
        let x, y;
        for (const $454 of $453) {
          const $455 = $u($454);
          x = $455[0];
          y = $455[1];
          if (!(((y < 47) && (Math.abs((x - 19.5)) < ((8 * Math.pow((1 - Math.pow(((y - 37) / 10), 2)), 0.5)) + 1))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(skirt);
      fill($bits("|", apron, (($456) => {
        const $r = new $S();
        let y, x;
        for (const $457 of $456) {
          y = $457;
          for (let $458 = 13, $458e = 27; $458 < $458e; $458 += 1) {
            x = $458;
            $r.add([x, y]);
          }
        }
        return $r;
      })([34, 35, 36, 37])), white);
      fill($bits("|", (($459) => {
        const $r = new $S();
        let x, y;
        for (const $460 of $459) {
          const $461 = $u($460);
          x = $461[0];
          y = $461[1];
          if (!(((y > 38) && (!$in([(x - 1), y], apron) || !$in([(x + 1), y], apron) || ((y === 46) && $T($mod(x, 2))))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(apron), (() => {
        const $r = new $S();
        let x;
        for (let $463 = 13, $463e = 27; $463 < $463e; $463 += 1) {
          x = $463;
          $r.add([x, 37]);
        }
        return $r;
      })()), crease);
      fill((($464) => {
        const $r = new $S();
        let x, y;
        for (const $465 of $464) {
          x = $465;
          for (const $466 of [34, 36]) {
            y = $466;
            $r.add([x, y]);
          }
        }
        return $r;
      })([17, 22]), shade(c2, 0.8));
      fill((($467) => {
        const $r = new $S();
        let y, x;
        for (const $468 of $467) {
          y = $468;
          for (let $469 = 14, $469e = 26; $469 < $469e; $469 += 1) {
            x = $469;
            if (!((Math.abs((x - 19.5)) > ((y - 23) * 1.4)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })([23, 24, 25]), white);
      fill($bits("|", (() => {
        const $r = new $S();
        let y, x;
        for (let $471 = 26, $471e = 31; $471 < $471e; $471 += 1) {
          y = $471;
          for (let $472 = 15, $472e = 25; $472 < $472e; $472 += 1) {
            x = $472;
            if (!((Math.abs((y - 28)) <= ((Math.abs((x - 19.5)) * 0.4) + 0.4)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), new $S([[18, 30], [18, 31], [17, 31], [17, 32], [16, 32], [21, 30], [21, 31], [22, 31], [22, 32], [23, 32]])), c2);
      fill((($473) => {
        const $r = new $S();
        let y, x;
        for (const $474 of $473) {
          y = $474;
          for (const $475 of [18, 19, 20, 21]) {
            x = $475;
            if (!(((y < 29) || ((18 < x) && (x < 21))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })([27, 28, 29]), "#fbe6ee");
      fill(new $S([[19, 28], [20, 28]]), "#ee7a9c");
    } else if ((kind === "sundress" || kind === "shirtdress" || kind === "floral" || kind === "lbd" || kind === "frilly" || kind === "maid" || kind === "gown" || kind === "robe" || kind === "magical")) {
      long = $get($d(["sundress", 52, "shirtdress", 54, "floral", 53, "lbd", 48, "frilly", 51, "maid", 52, "gown", 61, "robe", 57, "magical", 46]), kind);
      top = _torso(((kind === "sundress" || kind === "lbd") ? 27 : ((kind === "magical") ? 26 : 24)), 37);
      if ((kind === "shirtdress" || kind === "floral" || kind === "frilly" || kind === "maid" || kind === "gown" || kind === "magical")) {
        top = $bits("|=", top, _arm(-1, 24, 28, ((kind !== "shirtdress") ? 1 : 0)));
        top = $bits("|=", top, _arm(1, 24, 28, ((kind !== "shirtdress") ? 1 : 0)));
      }
      if ((kind === "robe")) {
        top = $bits("|=", top, $bits("|", _arm(-1, 24, 43, 1), _arm(1, 24, 43, 1)));
      }
      skirt = _flare(37, long, 6, $d(["lbd", 8, "gown", 13, "robe", 10, "magical", 11]).get(kind, 11));
      if ((peek === "panties")) {
        skirt = new $S();
      }
      fill($bits("|", top, skirt));
      if ((kind === "sundress")) {
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $477 = 23, $477e = 27; $477 < $477e; $477 += 1) {
            y = $477;
            for (const $478 of [15, 24]) {
              x = $478;
              $r.add([x, y]);
            }
          }
          return $r;
        })());
        fill((() => {
          const $r = new $S();
          let x;
          for (let $480 = 14, $480e = 26; $480 < $480e; $480 += 1) {
            x = $480;
            $r.add([x, 37]);
          }
          return $r;
        })(), c2);
        fill((($481) => {
          const $r = new $S();
          let x, y;
          for (const $482 of $481) {
            const $483 = $u($482);
            x = $483[0];
            y = $483[1];
            if (!(($mod($add($mul(x, 3), $mul(y, 5)), 11) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
      } else if ((kind === "shirtdress")) {
        fill((($484) => {
          const $r = new $S();
          let y, x;
          for (const $485 of $484) {
            y = $485;
            for (let $486 = 16, $486e = 24; $486 < $486e; $486 += 1) {
              x = $486;
              $r.add([x, y]);
            }
          }
          return $r;
        })([23, 24]), c2);
        fill((() => {
          const $r = new $S();
          let y;
          for (let $488 = 26, $488e = long; $488 < $488e; $488 += 4) {
            y = $488;
            $r.add([19, y]);
          }
          return $r;
        })(), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $490 = 14, $490e = 26; $490 < $490e; $490 += 1) {
            x = $490;
            $r.add([x, 36]);
          }
          return $r;
        })(), "#8a5a2a");
      } else if ((kind === "floral")) {
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $492 = 24, $492e = 30; $492 < $492e; $492 += 1) {
            y = $492;
            for (let $493 = 17, $493e = 23; $493 < $493e; $493 += 1) {
              x = $493;
              if (!(((y - 24) < ((3 - Math.abs((x - 19.5))) + 3)))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), "_skin");
        fill((($494) => {
          const $r = new $S();
          let x, y;
          for (const $495 of $494) {
            const $496 = $u($495);
            x = $496[0];
            y = $496[1];
            if (!(($mod($add($mul(x, 7), $mul(y, 3)), 9) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
      } else if ((kind === "lbd")) {
        fill((($497) => {
          const $r = new $S();
          let y, x;
          for (const $498 of $497) {
            y = $498;
            for (const $499 of [15, 24]) {
              x = $499;
              $r.add([x, y]);
            }
          }
          return $r;
        })([25, 26]));
        fill((($500) => {
          const $r = new $S();
          let x, y;
          for (const $501 of $500) {
            const $502 = $u($501);
            x = $502[0];
            y = $502[1];
            if (!$eq(y, long)) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
      } else if ((kind === "frilly")) {
        fill((($503) => {
          const $r = new $S();
          let x, y;
          for (const $504 of $503) {
            const $505 = $u($504);
            x = $505[0];
            y = $505[1];
            if (!($in(y, [long, (long - 3)]))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
        fill((($506) => {
          const $r = new $S();
          let y, x;
          for (const $507 of $506) {
            y = $507;
            for (let $508 = 15, $508e = 25; $508 < $508e; $508 += 1) {
              x = $508;
              $r.add([x, y]);
            }
          }
          return $r;
        })([23, 24]), c2);
        fill(new $S([[18, 33], [19, 33], [20, 33], [21, 33]]), c2);
      } else if ((kind === "gown")) {
        gold = c2;
        fill((($509) => {
          const $r = new $S();
          let y, x;
          for (const $510 of $509) {
            y = $510;
            for (let $511 = 15, $511e = 25; $511 < $511e; $511 += 1) {
              x = $511;
              $r.add([x, y]);
            }
          }
          return $r;
        })([24, 25]), gold);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $513 = 13, $513e = 27; $513 < $513e; $513 += 1) {
            x = $513;
            $r.add([x, 37]);
          }
          return $r;
        })(), gold);
        fill((($514) => {
          const $r = new $S();
          let x, y;
          for (const $515 of $514) {
            const $516 = $u($515);
            x = $516[0];
            y = $516[1];
            if (!((y >= (long - 1)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), gold);
        fill((($517) => {
          const $r = new $S();
          let x, y;
          for (const $518 of $517) {
            const $519 = $u($518);
            x = $519[0];
            y = $519[1];
            if (!((($modn((x - 20), 6) === 0) && (y > 40)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), mix(c1, "#ffffff", 0.45));
        fill(new $S([[19, 29], [20, 29], [18, 30], [19, 30], [20, 30], [21, 30], [19, 31], [20, 31]]), gold);
        fill((($520) => {
          const $r = new $S();
          let x, y;
          for (const $521 of $520) {
            const $522 = $u($521);
            x = $522[0];
            y = $522[1];
            if (!((($mod($add($mul(x, 5), $mul(y, 7)), 13) === 0) && (y < (long - 2))))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), "#ffffff");
      } else if ((kind === "robe")) {
        fill((($523) => {
          const $r = new $S();
          let x, y;
          for (const $524 of $523) {
            const $525 = $u($524);
            x = $525[0];
            y = $525[1];
            if (!((x === 19 || x === 20))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
        fill((($526) => {
          const $r = new $S();
          let x, y;
          for (const $527 of $526) {
            const $528 = $u($527);
            x = $528[0];
            y = $528[1];
            if (!((y >= (long - 1)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
        fill((($529) => {
          const $r = new $S();
          let x, y;
          for (const $530 of $529) {
            const $531 = $u($530);
            x = $531[0];
            y = $531[1];
            if (!(((y === 42 || y === 43) && ((x < 13) || (x > 26))))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
        fill(new $S([[16, 29], [15, 30], [16, 30], [17, 30], [16, 31]]), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $533 = 13, $533e = 27; $533 < $533e; $533 += 1) {
            x = $533;
            $r.add([x, 37]);
          }
          return $r;
        })(), shade(c1, 0.8));
      } else if ((kind === "magical")) {
        fill((($534) => {
          const $r = new $S();
          let x, y;
          for (const $535 of $534) {
            const $536 = $u($535);
            x = $536[0];
            y = $536[1];
            if (!($in(y, [long, (long - 3)]))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
        fill((($537) => {
          const $r = new $S();
          let x, y;
          for (const $538 of $537) {
            const $539 = $u($538);
            x = $539[0];
            y = $539[1];
            if (!((y === 26))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
        fill(new $S([[17, 28], [18, 29], [21, 29], [22, 28], [17, 30], [22, 30], [19, 29], [20, 29]]), c2);
        fill(new $S([[19, 30], [20, 30]]), "#f8e040");
        fill($bits("|", _arm(-1, 38, 43), _arm(1, 38, 43)), c2);
      } else if ((kind === "maid")) {
        apron = (() => {
          const $r = new $S();
          let y, x;
          for (let $541 = 33, $541e = (long - 1); $541 < $541e; $541 += 1) {
            y = $541;
            for (let $542 = 15, $542e = 25; $542 < $542e; $542 += 1) {
              x = $542;
              $r.add([x, y]);
            }
          }
          return $r;
        })();
        if ((peek === "panties")) {
          apron = (($543) => {
            const $r = new $S();
            let x, y;
            for (const $544 of $543) {
              const $545 = $u($544);
              x = $545[0];
              y = $545[1];
              if (!((y <= 37))) continue;
              $r.add([x, y]);
            }
            return $r;
          })(apron);
        }
        fill(apron, c2);
        fill((() => {
          const $r = new $S();
          let y, x;
          for (let $547 = 27, $547e = 33; $547 < $547e; $547 += 1) {
            y = $547;
            for (let $548 = 17, $548e = 23; $548 < $548e; $548 += 1) {
              x = $548;
              $r.add([x, y]);
            }
          }
          return $r;
        })(), c2);
        fill((($549) => {
          const $r = new $S();
          let y, x;
          for (const $550 of $549) {
            y = $550;
            for (let $551 = 15, $551e = 25; $551 < $551e; $551 += 1) {
              x = $551;
              $r.add([x, y]);
            }
          }
          return $r;
        })([23, 24]), c2);
        fill((($552) => {
          const $r = new $S();
          let x, y;
          for (const $553 of $552) {
            const $554 = $u($553);
            x = $554[0];
            y = $554[1];
            if (!$eq(y, long)) continue;
            $r.add([x, y]);
          }
          return $r;
        })(skirt), c2);
      }
    } else if ((kind === "yukata")) {
      top = $bits("|", $bits("|", _torso(24, 37, 1), _arm(-1, 24, 37, 2)), _arm(1, 24, 37, 2));
      skirt = _flare(37, 58, 7, 7);
      if ((peek === "panties")) {
        skirt = new $S();
      }
      fill($bits("|", top, skirt));
      flower = mix(c1, "#ffffff", 0.75);
      fill((($555) => {
        const $r = new $S();
        let x, y;
        for (const $556 of $555) {
          const $557 = $u($556);
          x = $557[0];
          y = $557[1];
          if (!((($mod($add($mul(x, 5), $mul(y, 3)), 11) === 0) && !(((32 <= y) && (y <= 37)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), flower);
      fill((($558) => {
        const $r = new $S();
        let x, y;
        for (const $559 of $558) {
          const $560 = $u($559);
          x = $560[0];
          y = $560[1];
          if (!((((33 <= y) && (y <= 37)) && ((12 <= x) && (x < 28))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $562 = 13, $562e = 27; $562 < $562e; $562 += 1) {
          x = $562;
          $r.add([x, 35]);
        }
        return $r;
      })(), shade(c2, 0.75));
      edge = (() => {
        const $r = new $S();
        let y;
        for (let $564 = 24, $564e = 33; $564 < $564e; $564 += 1) {
          y = $564;
          $r.add([(23 - Math.floor(((y - 24) * 6) / 8)), y]);
        }
        return $r;
      })();
      edge = $bits("|=", edge, (() => {
        const $r = new $S();
        let y;
        for (let $566 = 38, $566e = 59; $566 < $566e; $566 += 1) {
          y = $566;
          if (!$in([17, y], px)) continue;
          $r.add([17, y]);
        }
        return $r;
      })());
      under = (($567) => {
        const $r = new $S();
        let x, y;
        for (const $568 of $567) {
          const $569 = $u($568);
          x = $569[0];
          y = $569[1];
          if (!((y < 33))) continue;
          $r.add([(x + 1), y]);
        }
        return $r;
      })(edge);
      if ($T(wrong)) {
        edge = (($570) => {
          const $r = new $S();
          let x, y;
          for (const $571 of $570) {
            const $572 = $u($571);
            x = $572[0];
            y = $572[1];
            $r.add([(39 - x), y]);
          }
          return $r;
        })(edge);
        under = (($573) => {
          const $r = new $S();
          let x, y;
          for (const $574 of $573) {
            const $575 = $u($574);
            x = $575[0];
            y = $575[1];
            $r.add([(39 - x), y]);
          }
          return $r;
        })(under);
      }
      fill(under, "#f4f2ea");
      fill(edge, shade(c1, 0.6));
    } else if ((kind === "tote")) {
      fill($bits("|", (() => {
        const $r = new $S();
        let y;
        for (let $577 = 23, $577e = 37; $577 < $577e; $577 += 1) {
          y = $577;
          $r.add([24, y]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let y;
        for (let $579 = 23, $579e = 37; $579 < $579e; $579 += 1) {
          y = $579;
          $r.add([25, y]);
        }
        return $r;
      })()), c1);
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $581 = 37, $581e = 47; $581 < $581e; $581 += 1) {
          y = $581;
          for (let $582 = 23, $582e = 31; $582 < $582e; $582 += 1) {
            x = $582;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill(new $S([[26, 40], [28, 40], [25, 41], [26, 41], [27, 41], [28, 41], [29, 41], [26, 42], [27, 42], [28, 42], [27, 43]]), c2);
    } else if ((kind === "cross")) {
      fill((() => {
        const $r = new $S();
        let y;
        for (let $584 = 23, $584e = 39; $584 < $584e; $584 += 1) {
          y = $584;
          $r.add([(24 - Math.floor(((y - 23) * 12) / 16)), y]);
        }
        return $r;
      })(), c2);
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $586 = 38, $586e = 44; $586 < $586e; $586 += 1) {
          y = $586;
          for (let $587 = 7, $587e = 14; $587 < $587e; $587 += 1) {
            x = $587;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $589 = 38, $589e = 44; $589 < $589e; $589 += 1) {
          y = $589;
          for (let $590 = 7, $590e = 14; $590 < $590e; $590 += 1) {
            x = $590;
            if (!(($modn((x + y), 3) === 0))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), shade(c1, 0.85));
      fill(new $S([[10, 39], [11, 39]]), c2);
    } else if ((kind === "backpack")) {
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $592 = 23, $592e = 35; $592 < $592e; $592 += 1) {
          y = $592;
          for (const $593 of [15, 24]) {
            x = $593;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $595 = 26, $595e = 36; $595 < $595e; $595 += 1) {
          y = $595;
          for (const $596 of [11, 12, 27, 28]) {
            x = $596;
            if (!(!$in([x, y], $bits("|", _arm(-1, 24, 45), _arm(1, 24, 45))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((($597) => {
        const $r = new $S();
        let x;
        for (const $598 of $597) {
          x = $598;
          $r.add([x, 34]);
        }
        return $r;
      })([14, 15, 16, 23, 24, 25]), c2);
    } else if ((kind === "flightbag")) {
      fill((() => {
        const $r = new $S();
        let y;
        for (let $600 = 23, $600e = 40; $600 < $600e; $600 += 1) {
          y = $600;
          $r.add([(25 + Math.floor((y - 23) / 5)), y]);
        }
        return $r;
      })(), c2);
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $602 = 39, $602e = 48; $602 < $602e; $602 += 1) {
          y = $602;
          for (let $603 = 26, $603e = 35; $603 < $603e; $603 += 1) {
            x = $603;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((() => {
        const $r = new $S();
        let x;
        for (let $605 = 26, $605e = 35; $605 < $605e; $605 += 1) {
          x = $605;
          $r.add([x, 46]);
        }
        return $r;
      })(), c2);
      fill(new $S([[28, 41], [29, 42], [30, 42], [31, 42], [32, 41], [30, 43]]), "#f0c850");
    } else if ((kind === "clutch")) {
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $607 = 42, $607e = 46; $607 < $607e; $607 += 1) {
          y = $607;
          for (let $608 = 5, $608e = 12; $608 < $608e; $608 += 1) {
            x = $608;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill(new $S([[8, 42], [9, 42], [8, 43], [9, 43]]), c2);
    } else if ((kind === "jeans" || kind === "slacks" || kind === "track")) {
      g = ((kind === "jeans") ? 1 : 0);
      fill($bits("|", _torso(38, 44, g), _legs(45, 59, g)));
      if ((kind === "jeans")) {
        fill((() => {
          const $r = new $S();
          let x;
          for (let $610 = 13, $610e = 27; $610 < $610e; $610 += 1) {
            x = $610;
            $r.add([x, 38]);
          }
          return $r;
        })(), c2);
        fill(new $S([[20, 38], [19, 38]]), "#e0c040");
        fill((() => {
          const $r = new $S();
          let x;
          for (let $612 = 13, $612e = 27; $612 < $612e; $612 += 1) {
            x = $612;
            if (!$in([x, 59], px)) continue;
            $r.add([x, 59]);
          }
          return $r;
        })(), shade(c1, 1.3));
      }
      if ((kind === "track")) {
        fill((($613) => {
          const $r = new $S();
          let x, y;
          for (const $614 of $613) {
            const $615 = $u($614);
            x = $615[0];
            y = $615[1];
            if (!(((x === 14 || x === 25) || ((y > 44) && (x === 15 || x === 24))))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), c2);
      }
      if ((kind === "slacks")) {
        fill($bits("|", (() => {
          const $r = new $S();
          let y;
          for (let $617 = 46, $617e = 59; $617 < $617e; $617 += 1) {
            y = $617;
            $r.add([17, y]);
          }
          return $r;
        })(), (() => {
          const $r = new $S();
          let y;
          for (let $619 = 46, $619e = 59; $619 < $619e; $619 += 1) {
            y = $619;
            $r.add([22, y]);
          }
          return $r;
        })()), shade(c1, 0.88));
      }
    } else if ((kind === "shorts")) {
      fill($bits("|", _torso(38, 44), _legs(45, 47, 1)));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $621 = 12, $621e = 28; $621 < $621e; $621 += 1) {
          x = $621;
          if (!$in([x, 47], px)) continue;
          $r.add([x, 47]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "pleated")) {
      sk = _flare(38, 50, 7, 10);
      fill(sk);
      fill((($622) => {
        const $r = new $S();
        let x, y;
        for (const $623 of $622) {
          const $624 = $u($623);
          x = $624[0];
          y = $624[1];
          if (!(($mod(x, 3) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
      fill((($625) => {
        const $r = new $S();
        let x, y;
        for (const $626 of $625) {
          const $627 = $u($626);
          x = $627[0];
          y = $627[1];
          if (!(($mod(y, 4) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c1, 0.7));
    } else if ((kind === "mini")) {
      sk = _flare(38, 47, 7, 9);
      fill(sk);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $629 = 13, $629e = 27; $629 < $629e; $629 += 1) {
          x = $629;
          $r.add([x, 38]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "micro" || kind === "micropleat")) {
      sk = _flare(38, 44, 7, 9);
      fill(sk);
      if ((kind === "micropleat")) {
        fill((($630) => {
          const $r = new $S();
          let x, y;
          for (const $631 of $630) {
            const $632 = $u($631);
            x = $632[0];
            y = $632[1];
            if (!((($mod(x, 2) === 0) && (y > 39)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(sk), c2);
      } else if ($in("Holstein", name)) {
        fill($bits("&", $bits("|", $bits("|", _ellipse(15, 40, 3.4, 2), _ellipse(24, 42.5, 3.6, 2)), _ellipse(13, 45, 3, 1.6)), sk), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $634 = 13, $634e = 27; $634 < $634e; $634 += 1) {
            x = $634;
            $r.add([x, 38]);
          }
          return $r;
        })(), c2);
      } else {
        fill((() => {
          const $r = new $S();
          let x;
          for (let $636 = 13, $636e = 27; $636 < $636e; $636 += 1) {
            x = $636;
            $r.add([x, 38]);
          }
          return $r;
        })(), c2);
        fill((() => {
          const $r = new $S();
          let x;
          for (let $638 = 10, $638e = 30; $638 < $638e; $638 += 1) {
            x = $638;
            if (!(($in([x, 44], sk) && $modn(x, 2)))) continue;
            $r.add([x, 44]);
          }
          return $r;
        })(), c2);
      }
    } else if ((kind === "bowskirt")) {
      sk = _flare(38, 46, 7, 10);
      fill(sk);
      fill((($639) => {
        const $r = new $S();
        let x, y;
        for (const $640 of $639) {
          const $641 = $u($640);
          x = $641[0];
          y = $641[1];
          if (!((($mod(x, 3) === 0) && (y > 40)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c1, 0.85));
      fill(new $S([[16, 37], [17, 37], [16, 38], [17, 38], [18, 38], [21, 38], [22, 38], [23, 38], [22, 37], [23, 37], [16, 39], [17, 39], [22, 39], [23, 39]]), c2);
      fill(new $S([[19, 38], [20, 38], [19, 39], [20, 39]]), shade(c2, 0.75));
      fill(new $S([[19, 40], [18, 41], [20, 40], [21, 41]]), c2);
    } else if ((kind === "skater")) {
      sk = _flare(38, 46, 7, 11);
      fill(sk);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $643 = 6, $643e = 34; $643 < $643e; $643 += 1) {
          x = $643;
          if (!(($in([x, 46], sk) && $modn(x, 3)))) continue;
          $r.add([x, 46]);
        }
        return $r;
      })(), shade(c1, 0.8));
      fill($bits("|", $bits("|", $bits("|", new $S([[18, 41], [19, 41], [21, 41], [22, 41]]), (() => {
        const $r = new $S();
        let x;
        for (let $645 = 18, $645e = 23; $645 < $645e; $645 += 1) {
          x = $645;
          $r.add([x, 42]);
        }
        return $r;
      })()), (() => {
        const $r = new $S();
        let x;
        for (let $647 = 19, $647e = 22; $647 < $647e; $647 += 1) {
          x = $647;
          $r.add([x, 43]);
        }
        return $r;
      })()), new $S([[20, 44]])), c2);
    } else if ((kind === "houndskirt")) {
      sk = _flare(38, 47, 7, 11);
      fill(sk, c2);
      houndstooth(px, c1, c2);
      fill((($648) => {
        const $r = new $S();
        let x, y;
        for (const $649 of $648) {
          const $650 = $u($649);
          x = $650[0];
          y = $650[1];
          if (!(((y > 42) && (Math.abs(($modn((x - 19.5), 7) - 3.5)) < ((y - 42) / 2))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $652 = 13, $652e = 27; $652 < $652e; $652 += 1) {
          x = $652;
          $r.add([x, 38]);
        }
        return $r;
      })(), c1);
    } else if ((kind === "cheerskirt")) {
      sk = _flare(38, 46, 7, 10);
      fill(sk);
      fill((($653) => {
        const $r = new $S();
        let x, y;
        for (const $654 of $653) {
          const $655 = $u($654);
          x = $655[0];
          y = $655[1];
          if (!(((y > 40) && $in($mod(x, 4), [0, 3])))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $657 = 12, $657e = 28; $657 < $657e; $657 += 1) {
          x = $657;
          if (!$in([x, 40], sk)) continue;
          $r.add([x, 40]);
        }
        return $r;
      })(), "#f8f8f8");
      fill((($658) => {
        const $r = new $S();
        let y, x;
        for (const $659 of $658) {
          y = $659;
          for (let $660 = 13, $660e = 27; $660 < $660e; $660 += 1) {
            x = $660;
            $r.add([x, y]);
          }
        }
        return $r;
      })([38, 39]), c2);
      fill(new $S([[19, 38], [20, 38], [19, 39], [20, 39]]), "#f0c840");
    } else if ((kind === "tierskirt")) {
      sk = _flare(38, 49, 7, 13);
      fill(sk);
      fill((($661) => {
        const $r = new $S();
        let x, y;
        for (const $662 of $661) {
          const $663 = $u($662);
          x = $663[0];
          y = $663[1];
          if (!((((y === 41 || y === 45 || y === 49) && $T($mod(x, 3))) || (y === 42 || y === 46)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c1, 0.72));
      fill((($664) => {
        const $r = new $S();
        let x, y;
        for (const $665 of $664) {
          const $666 = $u($665);
          x = $666[0];
          y = $666[1];
          if (!((y === 40 || y === 44 || y === 48))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), mix(c1, "#ffffff", 0.45));
      fill(_torso(36, 39), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $668 = 15, $668e = 19; $668 < $668e; $668 += 1) {
          x = $668;
          $r.add([x, 37]);
        }
        return $r;
      })(), mix(c2, "#ffffff", 0.3));
    } else if ((kind === "pencil")) {
      sk = _flare(38, 53, 7, 7);
      fill(sk);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $670 = 13, $670e = 27; $670 < $670e; $670 += 1) {
          x = $670;
          $r.add([x, 38]);
        }
        return $r;
      })(), c2);
      fill((() => {
        const $r = new $S();
        let y;
        for (let $672 = 47, $672e = 54; $672 < $672e; $672 += 1) {
          y = $672;
          $r.add([19, y]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "ruffleskirt")) {
      sk = _flare(38, 48, 7, 12);
      fill(sk);
      fill((($673) => {
        const $r = new $S();
        let x, y;
        for (const $674 of $673) {
          const $675 = $u($674);
          x = $675[0];
          y = $675[1];
          if (!((((y === 42) && $T($mod(x, 3))) || (y === 43) || ((y === 48) && $T($mod(x, 3)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
      fill((() => {
        const $r = new $S();
        let x;
        for (let $677 = 13, $677e = 27; $677 < $677e; $677 += 1) {
          x = $677;
          if (!$modn(x, 2)) continue;
          $r.add([x, 38]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "ribskirt")) {
      sk = _flare(38, 47, 7, 10);
      fill(sk);
      fill((($678) => {
        const $r = new $S();
        let x, y;
        for (const $679 of $678) {
          const $680 = $u($679);
          x = $680[0];
          y = $680[1];
          if (!(((y > 41) && ($mod(x, 3) === 0)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c1, 0.8));
      fill((($681) => {
        const $r = new $S();
        let x, y;
        for (const $682 of $681) {
          const $683 = $u($682);
          x = $683[0];
          y = $683[1];
          if (!((y < 41))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
      fill((($684) => {
        const $r = new $S();
        let x, y;
        for (const $685 of $684) {
          const $686 = $u($685);
          x = $686[0];
          y = $686[1];
          if (!(((y < 41) && ($mod(x, 3) === 0)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c2, 0.88));
    } else if ((kind === "posyskirt")) {
      sk = _flare(38, 45, 7, 10);
      fill(sk);
      for (const $687 of sk) {
        const $688 = $u($687);
        x = $688[0];
        y = $688[1];
        n = $mod($add($mul(x, 5), $mul(y, 8)), 17);
        if ((n === 0 || n === 6)) {
          $set(px, [x, y], $get([c2, "#f8d840", "#fbf6f4", "#f890b0"], $modn((x + Math.floor(y / 2)), 4)));
        } else if ((n === 5)) {
          $set(px, [x, y], "#58b0a0");
        }
      }
    } else if ((kind === "snowskirt")) {
      sk = _flare(38, 48, 7, 11);
      fill(sk);
      fill((($689) => {
        const $r = new $S();
        let x, y;
        for (const $690 of $689) {
          const $691 = $u($690);
          x = $691[0];
          y = $691[1];
          if (!(((y > 40) && (x === 15 || x === 24)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c1, 0.88));
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $693 = 40, $693e = 46; $693 < $693e; $693 += 1) {
          y = $693;
          for (const $694 of [18, 19]) {
            x = $694;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), mix(c1, "#ffffff", 0.45));
      fill((($695) => {
        const $r = new $S();
        let x, y;
        for (const $696 of $695) {
          const $697 = $u($696);
          x = $697[0];
          y = $697[1];
          if (!(((y === 47) || ((y === 48) && $T($mod(x, 2)))))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
    } else if ((kind === "plaidmini")) {
      sk = _flare(38, 47, 7, 10);
      fill(sk);
      plaid(px, c1);
      fill((($698) => {
        const $r = new $S();
        let x, y;
        for (const $699 of $698) {
          const $700 = $u($699);
          x = $700[0];
          y = $700[1];
          if (!((($mod(x, 3) === 0) && (y > 40)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), shade(c1, 0.82));
    } else if ((kind === "long")) {
      sk = _flare(38, 60, 7, 12);
      fill(sk);
      fill((($701) => {
        const $r = new $S();
        let x, y;
        for (const $702 of $701) {
          const $703 = $u($702);
          x = $703[0];
          y = $703[1];
          if (!(($mod($add(x, y), 6) === 0))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(sk), c2);
    } else if ((kind === "ribbon")) {
      fill(new $S([[24, 4], [25, 4], [25, 5], [26, 5], [27, 5], [28, 4], [29, 4], [24, 3], [23, 4], [28, 3], [29, 3], [30, 4], [29, 5], [24, 5]]));
      fill(new $S([[26, 4], [27, 4]]), c2);
      fill(new $S([[25, 6], [28, 6], [25, 7], [29, 7]]));
    } else if ((kind === "strawhat" || kind === "floppyhat")) {
      {
        const $704 = ((kind === "strawhat") ? [15, 6, 2.6] : [17, 6.5, 3]);
        const $705 = $u($704);
        rx = $705[0];
        cy = $705[1];
        ry = $705[2];
      }
      brim = _ellipse(20, cy, rx, ry);
      if ((kind === "floppyhat")) {
        brim = $bits("|=", brim, (($706) => {
          const $r = new $S();
          let y, x;
          for (const $707 of $706) {
            y = $707;
            for (const $708 of [3, 4, 5, 34, 35, 36]) {
              x = $708;
              if (!(((y < 10) || (x === 4 || x === 35)))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })([8, 9, 10]));
      }
      crown = (() => {
        const $r = new $S();
        let y, x;
        for (let $710 = -2, $710e = 6; $710 < $710e; $710 += 1) {
          y = $710;
          for (let $711 = 13, $711e = 27; $711 < $711e; $711 += 1) {
            x = $711;
            if (!(((y > -1) || ((15 <= x) && (x < 25))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      fill($bits("|", brim, crown));
      if ((kind === "strawhat")) {
        fill((($712) => {
          const $r = new $S();
          let x, y;
          for (const $713 of $712) {
            const $714 = $u($713);
            x = $714[0];
            y = $714[1];
            if (!(($mod($add(x, y), 3) === 0))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(px), shade(c1, 0.88));
      }
      fill((() => {
        const $r = new $S();
        let x;
        for (let $716 = 10, $716e = 30; $716 < $716e; $716 += 1) {
          x = $716;
          $r.add([x, 8]);
        }
        return $r;
      })(), shade(c1, 0.75));
      fill((($717) => {
        const $r = new $S();
        let y, x;
        for (const $718 of $717) {
          y = $718;
          for (let $719 = 13, $719e = 27; $719 < $719e; $719 += 1) {
            x = $719;
            $r.add([x, y]);
          }
        }
        return $r;
      })([3, 4]), c2);
    } else if ((kind === "buckethat")) {
      fill($bits("|", (() => {
        const $r = new $S();
        let y, x;
        for (let $721 = -1, $721e = 5; $721 < $721e; $721 += 1) {
          y = $721;
          for (let $722 = 13, $722e = 27; $722 < $722e; $722 += 1) {
            x = $722;
            if (!(((y > -1) || ((14 <= x) && (x < 26))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), (($723) => {
        const $r = new $S();
        let y, x;
        for (const $724 of $723) {
          y = $724;
          for (let $725 = (16 - y), $725e = (24 + y); $725 < $725e; $725 += 1) {
            x = $725;
            $r.add([x, y]);
          }
        }
        return $r;
      })([5, 6, 7])));
      fill((($726) => {
        const $r = new $S();
        let x, y;
        for (const $727 of $726) {
          const $728 = $u($727);
          x = $728[0];
          y = $728[1];
          if (!((($modn(Math.floor(x / 2), 2) === 0) && ($modn(Math.floor(y / 2), 2) === 0)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), c2);
      fill((($729) => {
        const $r = new $S();
        let x, y;
        for (const $730 of $729) {
          const $731 = $u($730);
          x = $731[0];
          y = $731[1];
          if (!(($modn(Math.floor(x / 2), 2) && $modn(Math.floor(y / 2), 2)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(px), shade(c1, 0.85));
    } else if ((kind === "rosebow")) {
      fill((() => {
        const $r = new $S();
        let x, y;
        for (let $733 = 22, $733e = 31; $733 < $733e; $733 += 1) {
          x = $733;
          for (let $734 = 1, $734e = 7; $734 < $734e; $734 += 1) {
            y = $734;
            if (!((Math.abs((y - 3.5)) <= ((Math.abs((x - 26)) * 0.7) + 0.5)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((($735) => {
        const $r = new $S();
        let x, y;
        for (const $736 of $735) {
          x = $736;
          for (const $737 of [2, 3, 4]) {
            y = $737;
            $r.add([x, y]);
          }
        }
        return $r;
      })([25, 26, 27]), c2);
      fill(new $S([[26, 3], [25, 4]]), mix(c2, "#ffffff", 0.45));
    } else if ((kind === "cowears")) {
      fill((() => {
        const $r = new $S();
        let x;
        for (let $739 = 13, $739e = 27; $739 < $739e; $739 += 1) {
          x = $739;
          $r.add([x, 4]);
        }
        return $r;
      })());
      ear = $bits("|", new $S([[11, 4], [12, 4], [11, 5]]), (() => {
        const $r = new $S();
        let y, x;
        for (let $741 = 4, $741e = 8; $741 < $741e; $741 += 1) {
          y = $741;
          for (let $742 = 5, $742e = 11; $742 < $742e; $742 += 1) {
            x = $742;
            if (!(!((((y === 4) && (x < 7)) || ((y === 7) && (x > 8)))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      pink = new $S([[7, 6], [8, 6], [9, 5], [8, 5]]);
      horn = $bits("|", (() => {
        const $r = new $S();
        let y;
        for (let $744 = -1, $744e = 4; $744 < $744e; $744 += 1) {
          y = $744;
          $r.add([15, y]);
        }
        return $r;
      })(), new $S([[16, 2], [16, 3], [16, 1]]));
      for (const $745 of [[ear, c1], [pink, c2], [horn, "#f4e8c8"]]) {
        const $746 = $u($745);
        pts = $746[0];
        c = $746[1];
        fill($bits("|", pts, (($747) => {
          const $r = new $S();
          let x, y;
          for (const $748 of $747) {
            const $749 = $u($748);
            x = $749[0];
            y = $749[1];
            $r.add([(39 - x), y]);
          }
          return $r;
        })(pts)), c);
      }
    } else if ((kind === "bunnyears")) {
      ear = (() => {
        const $r = new $S();
        let y, x;
        for (let $751 = -5, $751e = 5; $751 < $751e; $751 += 1) {
          y = $751;
          for (let $752 = 13, $752e = 17; $752 < $752e; $752 += 1) {
            x = $752;
            if (!((((14 <= x) && (x < 16)) || ((-4 < y) && (y < 3))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      pink = (() => {
        const $r = new $S();
        let y, x;
        for (let $754 = -3, $754e = 3; $754 < $754e; $754 += 1) {
          y = $754;
          for (const $755 of [14, 15]) {
            x = $755;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      for (const $756 of [[ear, c1], [pink, c2]]) {
        const $757 = $u($756);
        pts = $757[0];
        c = $757[1];
        fill($bits("|", pts, (($758) => {
          const $r = new $S();
          let x, y;
          for (const $759 of $758) {
            const $760 = $u($759);
            x = $760[0];
            y = $760[1];
            $r.add([(39 - x), y]);
          }
          return $r;
        })(pts)), c);
      }
      fill((() => {
        const $r = new $S();
        let x;
        for (let $762 = 12, $762e = 28; $762 < $762e; $762 += 1) {
          x = $762;
          $r.add([x, 5]);
        }
        return $r;
      })());
    } else if ((kind === "pillbox")) {
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $764 = -2, $764e = 5; $764 < $764e; $764 += 1) {
          y = $764;
          for (let $765 = 13, $765e = 27; $765 < $765e; $765 += 1) {
            x = $765;
            if (!(((y > -2) || ((14 <= x) && (x < 26))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((() => {
        const $r = new $S();
        let x;
        for (let $767 = 13, $767e = 27; $767 < $767e; $767 += 1) {
          x = $767;
          $r.add([x, 4]);
        }
        return $r;
      })(), shade(c1, 0.8));
      fill(new $S([[17, 0], [18, 1], [19, 1], [20, 1], [21, 1], [22, 0], [19, 2], [20, 2]]), c2);
    } else if ((kind === "veil")) {
      fill((($768) => {
        const $r = new $S();
        let y, x;
        for (const $769 of $768) {
          y = $769;
          for (let $770 = 12, $770e = 28; $770 < $770e; $770 += 1) {
            x = $770;
            if (!(((y > 1) || ((14 <= x) && (x < 26))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })([1, 2, 3]));
      fill((() => {
        const $r = new $S();
        let x;
        for (let $772 = 13, $772e = 27; $772 < $772e; $772 += 1) {
          x = $772;
          if (!$modn(x, 2)) continue;
          $r.add([x, 4]);
        }
        return $r;
      })(), "#ffffff");
      fill((() => {
        const $r = new $S();
        let x;
        for (let $774 = 13, $774e = 27; $774 < $774e; $774 += 1) {
          x = $774;
          if (!(($modn(x, 2) === 0))) continue;
          $r.add([x, 4]);
        }
        return $r;
      })(), c2);
      fill((($775) => {
        const $r = new $S();
        let x, y;
        for (const $776 of $775) {
          x = $776;
          for (let $777 = 5, $777e = 22; $777 < $777e; $777 += 1) {
            y = $777;
            $r.add([x, y]);
          }
        }
        return $r;
      })([10, 11, 28, 29]));
    } else if ((kind === "star")) {
      fill(new $S([[25, 6], [24, 7], [25, 7], [26, 7], [25, 8], [23, 7], [27, 7]]));
      fill(new $S([[25, 7]]), c2);
    } else if ((kind === "scrunchie")) {
      fill((($778) => {
        const $r = new $S();
        let y, x;
        for (const $779 of $778) {
          y = $779;
          for (const $780 of [27, 28, 29, 30]) {
            x = $780;
            $r.add([x, y]);
          }
        }
        return $r;
      })([7, 8, 9]));
      fill(new $S([[28, 8]]), c2);
    } else if ((kind === "headband")) {
      fill((() => {
        const $r = new $S();
        let x, y;
        for (let $782 = 12, $782e = 28; $782 < $782e; $782 += 1) {
          x = $782;
          for (const $783 of [4, 5]) {
            y = $783;
            if (!(((y === 5) || ((14 <= x) && (x < 26))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((kind === "sweatband")) {
      fill((() => {
        const $r = new $S();
        let x, y;
        for (let $785 = 12, $785e = 28; $785 < $785e; $785 += 1) {
          x = $785;
          for (const $786 of [7, 8, 9]) {
            y = $786;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((() => {
        const $r = new $S();
        let x;
        for (let $788 = 12, $788e = 28; $788 < $788e; $788 += 1) {
          x = $788;
          $r.add([x, 8]);
        }
        return $r;
      })(), c2);
    } else if ((kind === "flower")) {
      for (const $789 of [[14, 6], [12, 6], [13, 5], [13, 7]]) {
        const $790 = $u($789);
        cx = $790[0];
        cy = $790[1];
        $set(px, [cx, cy], c1);
      }
      $set(px, [13, 6], "#f8e060");
      $set(px, [14, 5], c2);
    } else if ((kind === "cap")) {
      fill((() => {
        const $r = new $S();
        let y, x;
        for (let $792 = 2, $792e = 7; $792 < $792e; $792 += 1) {
          y = $792;
          for (let $793 = 12, $793e = 28; $793 < $793e; $793 += 1) {
            x = $793;
            if (!(((y > 2) || ((15 <= x) && (x < 25))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      fill((($794) => {
        const $r = new $S();
        let y, x;
        for (const $795 of $794) {
          y = $795;
          for (let $796 = 10, $796e = 14; $796 < $796e; $796 += 1) {
            x = $796;
            $r.add([x, y]);
          }
        }
        return $r;
      })([5, 6]), c2);
    } else if ((kind === "necklace")) {
      fill($bits("|", (() => {
        const $r = new $S();
        let x;
        for (let $798 = 17, $798e = 23; $798 < $798e; $798 += 1) {
          x = $798;
          $r.add([x, 23]);
        }
        return $r;
      })(), new $S([[16, 22], [23, 22]])));
      fill(new $S([[19, 24], [20, 24], [19, 25], [20, 25], [18, 24], [21, 24]]), c2);
    } else if ((kind === "pearlstrand")) {
      { let $799n = 0; for (const $799 of [[16, 22], [17, 23], [18, 24], [19, 24], [20, 24], [21, 24], [22, 23], [23, 22]]) {
        i = $799n++;
        q = $799;
        $set(px, q, (($mod(i, 2) === 0) ? c1 : c2));
      } }
    } else if ((kind === "pearlbow")) {
      { let $800n = 0; for (const $800 of [[16, 22], [17, 23], [18, 24], [21, 24], [22, 23], [23, 22]]) {
        i = $800n++;
        q = $800;
        $set(px, q, (($mod(i, 2) === 0) ? c1 : shade(c1, 0.8)));
      } }
      fill(new $S([[19, 24], [20, 24], [18, 25], [21, 25]]), c2);
    } else if ((kind === "tiara")) {
      fill($bits("|", (() => {
        const $r = new $S();
        let x;
        for (let $802 = 15, $802e = 25; $802 < $802e; $802 += 1) {
          x = $802;
          $r.add([x, 4]);
        }
        return $r;
      })(), new $S([[16, 3], [18, 3], [21, 3], [23, 3], [19, 2], [20, 2], [19, 1], [20, 1]])));
      fill(new $S([[19, 3], [20, 3]]), c2);
    } else if ((kind === "catears")) {
      for (const $803 of [14, 25]) {
        cx = $803;
        ear = (() => {
          const $r = new $S();
          let y, x;
          for (let $805 = 0, $805e = 5; $805 < $805e; $805 += 1) {
            y = $805;
            for (let $806 = (cx - 2), $806e = (cx + 3); $806 < $806e; $806 += 1) {
              x = $806;
              if (!((Math.abs((x - cx)) <= (Math.floor(y / 2) + ((y > 2) ? 1 : 0))))) continue;
              $r.add([x, y]);
            }
          }
          return $r;
        })();
        fill(ear);
        fill(new $S([[cx, 3], [cx, 4]]), c2);
      }
      fill((() => {
        const $r = new $S();
        let x;
        for (let $808 = 12, $808e = 28; $808 < $808e; $808 += 1) {
          x = $808;
          $r.add([x, 5]);
        }
        return $r;
      })());
    } else if ((kind === "earrings" || kind === "studs" || kind === "hoops" || kind === "stars" || kind === "drops" || kind === "cherries" || kind === "hearts")) {
      one = $get($d(["earrings", [new $S([[12, 15], [12, 16]]), new $S()], "studs", [new $S([[12, 16]]), new $S([[12, 15]])], "hoops", [new $S([[12, 16], [11, 17], [11, 18], [11, 19], [12, 20], [13, 19], [13, 18]]), new $S()], "stars", [new $S([[12, 18], [11, 19], [12, 19], [13, 19], [12, 20]]), new $S([[12, 16], [12, 17]])], "drops", [new $S([[12, 18], [11, 19], [12, 19], [13, 19], [12, 20]]), new $S([[12, 16], [12, 17]])], "cherries", [new $S([[11, 18], [11, 19], [13, 18], [13, 19]]), new $S([[12, 16], [11, 17], [13, 17]])], "hearts", [new $S([[11, 18], [13, 18], [11, 19], [12, 19], [13, 19], [12, 20]]), new $S([[12, 16], [12, 17]])]]), kind);
      for (const $809 of $b.zip(one, [c1, c2])) {
        const $810 = $u($809);
        pts = $810[0];
        c = $810[1];
        fill($bits("|", pts, (($811) => {
          const $r = new $S();
          let x, y;
          for (const $812 of $811) {
            const $813 = $u($812);
            x = $813[0];
            y = $813[1];
            $r.add([(39 - x), y]);
          }
          return $r;
        })(pts)), c);
      }
    } else if ((kind === "neckbow")) {
      fill((() => {
        const $r = new $S();
        let x;
        for (let $815 = 18, $815e = 22; $815 < $815e; $815 += 1) {
          x = $815;
          $r.add([x, 21]);
        }
        return $r;
      })());
      loop = new $S([[16, 21], [17, 21], [15, 22], [16, 22], [17, 22], [18, 22], [16, 23], [17, 23]]);
      fill($bits("|", loop, (($816) => {
        const $r = new $S();
        let x, y;
        for (const $817 of $816) {
          const $818 = $u($817);
          x = $818[0];
          y = $818[1];
          $r.add([(39 - x), y]);
        }
        return $r;
      })(loop)));
      fill(new $S([[16, 22], [23, 22]]), shade(c1, 0.8));
      fill(new $S([[19, 22], [20, 22]]), c2);
      fill(new $S([[19, 23], [18, 24], [20, 23], [21, 24]]), c2);
    } else if ((kind === "choker")) {
      fill($bits("|", (() => {
        const $r = new $S();
        let x;
        for (let $820 = 18, $820e = 22; $820 < $820e; $820 += 1) {
          x = $820;
          $r.add([x, 21]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let x;
        for (let $822 = 18, $822e = 22; $822 < $822e; $822 += 1) {
          x = $822;
          $r.add([x, 22]);
        }
        return $r;
      })()));
      fill(new $S([[19, 22], [20, 22]]), c2);
    } else if ((kind === "beadropes")) {
      for (const $823 of [[3, 28], [4, 31], [5, 34]]) {
        const $824 = $u($823);
        w = $824[0];
        low = $824[1];
        rope = $bits("|", (() => {
          const $r = new $S();
          let y;
          for (let $826 = 24, $826e = low; $826 < $826e; $826 += 1) {
            y = $826;
            $r.add([(20 - w), y]);
          }
          return $r;
        })(), (() => {
          const $r = new $S();
          let x;
          for (let $828 = (21 - w), $828e = 20; $828 < $828e; $828 += 1) {
            x = $828;
            $r.add([x, low]);
          }
          return $r;
        })());
        rope = $bits("|=", rope, (($829) => {
          const $r = new $S();
          let x, y;
          for (const $830 of $829) {
            const $831 = $u($830);
            x = $831[0];
            y = $831[1];
            $r.add([(39 - x), y]);
          }
          return $r;
        })(rope));
        fill(rope);
        fill((($832) => {
          const $r = new $S();
          let x, y;
          for (const $833 of $832) {
            const $834 = $u($833);
            x = $834[0];
            y = $834[1];
            if (!($T($mod($add(x, y), 2)))) continue;
            $r.add([x, y]);
          }
          return $r;
        })(rope), c2);
      }
    } else if ((kind === "bangles")) {
      for (const $835 of $b.zip($b.range(40, 45), [c1, c2, "#d0283a", c2, c1])) {
        const $836 = $u($835);
        y = $836[0];
        c = $836[1];
        fill((() => {
          const $r = new $S();
          let x;
          for (let $838 = 27, $838e = 31; $838 < $838e; $838 += 1) {
            x = $838;
            $r.add([x, y]);
          }
          return $r;
        })(), c);
      }
    } else if ((kind === "wristband")) {
      for (let $839 = 27, $839e = 31; $839 < $839e; $839 += 1) {
        x = $839;
        {
          const $840 = ($T($mod(x, 2)) ? c1 : c2);
          $set(px, [x, 42], $840);
          $set(px, [x, 43], $840);
        }
      }
    } else if ((kind === "bunnycollar")) {
      fill((($841) => {
        const $r = new $S();
        let y, x;
        for (const $842 of $841) {
          y = $842;
          for (let $843 = 17, $843e = 23; $843 < $843e; $843 += 1) {
            x = $843;
            $r.add([x, y]);
          }
        }
        return $r;
      })([21, 22]));
      fill($bits("|", (($844) => {
        const $r = new $S();
        let x, y;
        for (const $845 of $844) {
          x = $845;
          for (const $846 of [22, 23, 24]) {
            y = $846;
            $r.add([x, y]);
          }
        }
        return $r;
      })([16, 17, 22, 23]), (() => {
        const $r = new $S();
        let x;
        for (let $848 = 18, $848e = 22; $848 < $848e; $848 += 1) {
          x = $848;
          $r.add([x, 23]);
        }
        return $r;
      })()), c2);
      cuffs = $bits("|", _arm(-1, 41, 43), _arm(1, 41, 43));
      fill(cuffs);
      fill(new $S([[10, 42], [29, 42]]), "#e8b830");
    } else if ((kind === "gloves")) {
      fill($bits("|", _arm(-1, 42, 45), _arm(1, 42, 45)));
      fill((($849) => {
        const $r = new $S();
        let x;
        for (const $850 of $849) {
          x = $850;
          $r.add([x, 42]);
        }
        return $r;
      })([9, 10, 11, 28, 29, 30]), c2);
    } else if ((kind === "bracelet")) {
      for (let $851 = 9, $851e = 13; $851 < $851e; $851 += 1) {
        x = $851;
        $set(px, [x, 43], ($T($mod(x, 2)) ? c1 : c2));
      }
      for (let $852 = 27, $852e = 31; $852 < $852e; $852 += 1) {
        x = $852;
        $set(px, [x, 43], ($T($mod(x, 2)) ? c2 : c1));
      }
    }
    return px;
  }, ["it", "peek", "wrong"]);
  $M.garment = garment;
  behind = (wear) => {
    let px, it, c1, c2, kind, x, y, q;
    px = $d([]);
    for (const $853 of [wear.get("hair"), wear.get("top")]) {
      it = $853;
      {
        const $854 = ($T(it) ? $get($get(CLOTHES, it), 3) : ["", ""]);
        const $855 = $u($854);
        c1 = $855[0];
        c2 = $855[1];
      }
      kind = ($T(it) ? $get($get(CLOTHES, it), 4) : null);
      if ((kind === "veil")) {
        for (const $856 of _flare(3, 48, 10, 16)) {
          const $857 = $u($856);
          x = $857[0];
          y = $857[1];
          $set(px, [x, y], ($modn((x + Math.floor(y / 8)), 4) ? c1 : shade(c1, 0.9)));
        }
      } else if ((kind === "bunnysuit")) {
        for (const $858 of _ellipse(29, 46.5, 3, 2.6)) {
          q = $858;
          $set(px, q, c2);
        }
      }
    }
    return px;
  };
  $M.behind = behind;
  shoes_for = (wear, dressed) => {
    let it;
    if (!$T(dressed)) {
      return ["slippers", "#f8c8d8", "#ffffff"];
    }
    it = wear.get("shoes");
    if ($T(it)) {
      return [$get($get(CLOTHES, it), 4), $get($get($get(CLOTHES, it), 3), 0), $get($get($get(CLOTHES, it), 3), 1)];
    }
    return ["sneakers", "#e8e8ec", "#3a6ad0"];
  };
  $M.shoes_for = shoes_for;
  FEET = [$b.range(14, 19), $b.range(21, 26)];
  $M.FEET = FEET;
  shoe_pixels = (kind, c1, c2) => {
    let px, foot, leg, lite, y, q, x, top, dx, dy;
    px = $d([]);
    foot = (y, c, inner = 5) => {
      let side, xs, x;
      { let $859n = 0; for (const $859 of FEET) {
        side = $859n++;
        xs = $859;
        xs = $b.list(xs);
        if ((side === 0)) {
          xs = $slice(xs, -inner);
        } else {
          xs = $slice(xs, null, inner);
        }
        for (const $860 of xs) {
          x = $860;
          $set(px, [x, y], c);
        }
      } }
      return null;
    };
    leg = (y0, y1, c, grow = 0) => {
      let q;
      for (const $861 of _legs(y0, y1, grow)) {
        q = $861;
        if (!$in($get(q, 0), [19, 20])) {
          $set(px, q, c);
        }
      }
      return null;
    };
    lite = mix(c1, "#ffffff", 0.45);
    if ((kind === "sneakers" || kind === "slippers")) {
      for (const $862 of [59, 60, 61]) {
        y = $862;
        foot(y, c1);
      }
      foot(61, ((kind === "sneakers") ? "#c8c8d0" : c1));
      if ((kind === "sneakers")) {
        {
          const $863 = c2;
          $set(px, [16, 60], $863);
          $set(px, [17, 60], $863);
        }
        {
          const $864 = c2;
          $set(px, [22, 60], $864);
          $set(px, [23, 60], $864);
        }
        {
          const $865 = "#ffffff";
          $set(px, [17, 59], $865);
          $set(px, [22, 59], $865);
        }
      } else {
        {
          const $866 = c2;
          $set(px, [15, 59], $866);
          $set(px, [24, 59], $866);
        }
      }
    } else if ((kind === "hightops")) {
      leg(56, 58, c1, 1);
      for (const $867 of [59, 60, 61]) {
        y = $867;
        foot(y, c1);
      }
      foot(62, "#e8e8ec");
      for (const $868 of [[14, 61], [15, 61], [24, 61], [25, 61]]) {
        q = $868;
        $set(px, q, "#e8e8ec");
      }
      for (const $869 of [56, 58]) {
        y = $869;
        {
          const $870 = c2;
          $set(px, [17, y], $870);
          $set(px, [22, y], $870);
        }
      }
      {
        const $871 = "#e8e8ec";
        $set(px, [16, 57], $871);
        $set(px, [23, 57], $871);
      }
    } else if ((kind === "maryjane")) {
      leg(55, 58, c2, 0);
      foot(59, c2, 3);
      for (const $872 of [60, 61]) {
        y = $872;
        foot(y, c1);
      }
      for (const $873 of [16, 17, 18, 21, 22, 23]) {
        x = $873;
        $set(px, [x, 59], c1);
      }
      {
        const $874 = lite;
        $set(px, [15, 60], $874);
        $set(px, [24, 60], $874);
      }
      {
        const $875 = "#e8d070";
        $set(px, [18, 59], $875);
        $set(px, [21, 59], $875);
      }
    } else if ((kind === "pumps")) {
      foot(60, c1);
      foot(61, c1);
      {
        const $876 = c2;
        $set(px, [18, 62], $876);
        $set(px, [21, 62], $876);
      }
      {
        const $877 = lite;
        $set(px, [14, 60], $877);
        $set(px, [25, 60], $877);
      }
    } else if ((kind === "stiletto")) {
      foot(59, c1, 2);
      foot(60, c1);
      {
        const $878 = c1;
        $set(px, [14, 61], $878);
        $set(px, [15, 61], $878);
      }
      {
        const $879 = c1;
        $set(px, [24, 61], $879);
        $set(px, [25, 61], $879);
      }
      for (const $880 of [61, 62, 63]) {
        y = $880;
        {
          const $881 = c2;
          $set(px, [18, y], $881);
          $set(px, [21, y], $881);
        }
      }
      {
        const $882 = lite;
        $set(px, [15, 60], $882);
        $set(px, [24, 60], $882);
      }
    } else if ((kind === "strappy")) {
      for (const $883 of [16, 17, 18, 21, 22, 23]) {
        x = $883;
        $set(px, [x, 57], c1);
      }
      for (const $884 of [15, 17, 22, 24]) {
        x = $884;
        $set(px, [x, 59], c1);
      }
      foot(60, "_skin");
      foot(61, c1);
      {
        const $885 = c1;
        $set(px, [16, 60], $885);
        $set(px, [23, 60], $885);
      }
      {
        const $886 = c2;
        $set(px, [18, 62], $886);
        $set(px, [21, 62], $886);
      }
    } else if ((kind === "sandal")) {
      foot(61, shade(c1, 0.75));
      for (const $887 of [15, 16, 17, 22, 23, 24]) {
        x = $887;
        $set(px, [x, 60], c1);
      }
      for (const $888 of [16, 17, 18, 21, 22, 23]) {
        x = $888;
        $set(px, [x, 58], c1);
      }
      {
        const $889 = c2;
        $set(px, [16, 58], $889);
        $set(px, [23, 58], $889);
      }
    } else if ((kind === "flipflop")) {
      foot(61, c2);
      for (const $890 of [14, 16, 23, 25]) {
        x = $890;
        $set(px, [x, 60], c1);
      }
      {
        const $891 = c1;
        $set(px, [15, 59], $891);
        $set(px, [24, 59], $891);
        $set(px, [17, 59], $891);
        $set(px, [22, 59], $891);
      }
    } else if ((kind === "wedge")) {
      for (const $892 of [16, 17, 18, 21, 22, 23]) {
        x = $892;
        {
          const $893 = c1;
          $set(px, [x, 55], $893);
          $set(px, [x, 57], $893);
        }
      }
      foot(59, c1, 4);
      foot(60, c1);
      foot(61, c2);
      foot(62, shade(c2, 0.8), 4);
    } else if ((kind === "platform")) {
      foot(58, c1, 3);
      foot(59, c1);
      for (const $894 of [60, 61, 62, 63]) {
        y = $894;
        foot(y, ((y < 63) ? c2 : shade(c2, 0.7)));
      }
      {
        const $895 = lite;
        $set(px, [15, 59], $895);
        $set(px, [24, 59], $895);
      }
    } else if ((kind === "ankleboot" || kind === "kneeboot" || kind === "fluffy")) {
      top = $get($d(["ankleboot", 55, "kneeboot", 50, "fluffy", 53]), kind);
      leg(top, 58, c1, 1);
      for (const $896 of [59, 60, 61]) {
        y = $896;
        foot(y, c1);
      }
      foot(62, shade(c1, 0.6));
      if ((kind === "ankleboot")) {
        for (const $897 of [[0, 0], [-1, -1], [-1, 1], [1, -1], [1, 1]]) {
          const $898 = $u($897);
          dx = $898[0];
          dy = $898[1];
          {
            const $899 = c2;
            $set(px, [(17 + dx), (55 + dy)], $899);
            $set(px, [(22 + dx), (55 + dy)], $899);
          }
        }
      } else if ((kind === "fluffy")) {
        for (const $900 of $b.list(px)) {
          q = $900;
          if (($mod($add($mul($get(q, 0), 3), $mul($get(q, 1), 2)), 5) === 0)) {
            $set(px, q, "#d8d0c8");
          }
        }
        for (const $901 of _legs(top, (top + 1), 1)) {
          q = $901;
          if (!$in($get(q, 0), [19, 20])) {
            $set(px, q, ($T($mod($add($get(q, 0), $get(q, 1)), 2)) ? c2 : "#e8e0d8"));
          }
        }
        for (const $902 of [14, 25]) {
          x = $902;
          {
            const $903 = "#e8e0d8";
            $set(px, [x, top], $903);
            $set(px, [x, (top + 1)], $903);
          }
        }
        {
          const $904 = "#f070a0";
          $set(px, [16, (top + 2)], $904);
          $set(px, [23, (top + 2)], $904);
        }
      } else {
        for (let $905 = top, $905e = 59; $905 < $905e; $905 += 1) {
          y = $905;
          {
            const $906 = shade(c1, 0.85);
            $set(px, [17, y], $906);
            $set(px, [22, y], $906);
          }
        }
        {
          const $907 = shade(c1, 0.5);
          $set(px, [18, 62], $907);
          $set(px, [21, 62], $907);
        }
      }
    }
    return px;
  };
  $M.shoe_pixels = shoe_pixels;
  PAJAMAS = ["#bfd8ff", "#ffffff"];
  $M.PAJAMAS = PAJAMAS;
  makeup_pixels = (it, skin) => {
    let kind, c1, c2, px, q, x, ex;
    kind = $get($get(CLOTHES, it), 4);
    {
      const $908 = $get($get(CLOTHES, it), 3);
      const $909 = $u($908);
      c1 = $909[0];
      c2 = $909[1];
    }
    px = $d([]);
    if ((kind === "natural")) {
      for (const $910 of [[15, 16], [24, 16], [16, 16], [23, 16]]) {
        q = $910;
        $set(px, q, mix(skin, "#ff7a9a", 0.4));
      }
      {
        const $911 = c1;
        $set(px, [19, 17], $911);
        $set(px, [20, 17], $911);
      }
    } else if ((kind === "boldlip")) {
      for (const $912 of [18, 19, 20, 21]) {
        x = $912;
        $set(px, [x, 17], c1);
      }
      {
        const $913 = c2;
        $set(px, [19, 18], $913);
        $set(px, [20, 18], $913);
      }
      $set(px, [19, 17], mix(c1, "#ffffff", 0.25));
    } else if ((kind === "glam")) {
      for (const $914 of [16, 22]) {
        ex = $914;
        {
          const $915 = mix(skin, c2, 0.6);
          $set(px, [(ex - 1), 12], $915);
          $set(px, [(ex + 2), 12], $915);
        }
        {
          const $916 = mix(skin, c2, 0.3);
          $set(px, [(ex - 1), 13], $916);
          $set(px, [(ex + 2), 13], $916);
        }
      }
      for (const $917 of [[14, 11], [14, 10], [25, 11], [25, 10]]) {
        q = $917;
        $set(px, q, OUTLINE);
      }
      for (const $918 of [[15, 16], [24, 16]]) {
        q = $918;
        $set(px, q, mix(skin, "#e07a8a", 0.5));
      }
      for (const $919 of [18, 19, 20, 21]) {
        x = $919;
        $set(px, [x, 17], c1);
      }
      {
        const $920 = shade(c1, 0.8);
        $set(px, [19, 18], $920);
        $set(px, [20, 18], $920);
      }
      $set(px, [20, 17], mix(c1, "#ffffff", 0.45));
    }
    return px;
  };
  $M.makeup_pixels = makeup_pixels;
  tights_pixels = (it, skin) => {
    let kind, c1, c2, px, x, y, top, lo, hi;
    kind = $get($get(CLOTHES, it), 4);
    {
      const $921 = $get($get(CLOTHES, it), 3);
      const $922 = $u($921);
      c1 = $922[0];
      c2 = $922[1];
    }
    px = $d([]);
    for (const $923 of $bits("|", _legs(44, 59), (($924) => {
      const $r = new $S();
      let y, x;
      for (const $925 of $924) {
        y = $925;
        for (const $926 of $add($b.list($b.range(15, 19)), $b.list($b.range(21, 25)))) {
          x = $926;
          $r.add([x, y]);
        }
      }
      return $r;
    })([60, 61]))) {
      const $927 = $u($923);
      x = $927[0];
      y = $927[1];
      if ((kind === "tights")) {
        $set(px, [x, y], c1);
      } else if ((kind === "sheer")) {
        $set(px, [x, y], mix(skin, c1, 0.5));
      } else if ((kind === "fishnet")) {
        $set(px, [x, y], ($T($mod($add(x, y), 2)) ? c1 : skin));
      } else if (((kind === "stripedtights" || kind === "longwarmer") && (y < 59))) {
        {
          const $928 = ((kind === "stripedtights") ? [c1, c2] : ["#26222c", "#8c8898"]);
          const $929 = $u($928);
          lo = $929[0];
          hi = $929[1];
        }
        $set(px, [x, y], ($modn(Math.floor(y / 2), 2) ? hi : lo));
      } else if (((kind === "overknee" || kind === "slouch") && (y > 48))) {
        $set(px, [x, y], ((y > 49) ? ((kind === "overknee") ? c1 : c2) : ((kind === "overknee") ? c2 : "#dcd8e0")));
      }
    }
    if ((kind === "slouch" || kind === "longwarmer")) {
      top = ((kind === "slouch") ? 54 : 50);
      for (const $930 of _legs(top, 58, 1)) {
        const $931 = $u($930);
        x = $931[0];
        y = $931[1];
        if (!(x === 19 || x === 20)) {
          $set(px, [x, y], (($modn((y - top), 3) === 2) ? shade(c1, 0.8) : c1));
        }
      }
      if ((kind === "longwarmer")) {
        for (let $932 = (top + 1), $932e = 58; $932 < $932e; $932 += 2) {
          y = $932;
          {
            const $933 = "#e8d070";
            $set(px, [15, y], $933);
            $set(px, [24, y], $933);
          }
        }
      }
    }
    return px;
  };
  $M.tights_pixels = tights_pixels;
  doll = $f((p, wear, dressed = true, peek = null, bg = null) => {
    let layers, skin, clothes, legs, feet, order, acc, out, face, scent, pj, q, top, hide_top, hide_bottom, slot, x, y, c, sx, sy, it, over, dx, dy;
    layers = body_layers(p);
    skin = $get(SKIN, p.get("skin", 0));
    clothes = [];
    if (!$T(dressed)) {
      pj = $d([]);
      for (const $934 of $bits("|", $bits("|", $bits("|", _torso(24, 44, 1), _arm(-1, 24, 43, 1)), _arm(1, 24, 43, 1)), _legs(45, 58, 1))) {
        q = $934;
        {
          const $935 = q;
          const $936 = $u($935);
          x = $936[0];
          y = $936[1];
        }
        $set(pj, q, (($modn((Math.floor(x / 3) + Math.floor(y / 3)), 4) === 0) ? $get(PAJAMAS, 1) : $get(PAJAMAS, 0)));
      }
      $n.append(clothes, ["pajamas", pj]);
    } else {
      top = wear.get("top");
      hide_top = $or(((peek === "bra") && wear.get("bra")), () => ((peek === "cami") && wear.get("cami")));
      hide_bottom = (peek === "panties");
      for (const $937 of ["panties", "bra", "cami", "bottom", "top", "jewel", "ears", "bag", "hair"]) {
        slot = $937;
        it = wear.get(slot);
        if (!$T(it)) {
          continue;
        }
        if (((slot === "cami") && (peek === "bra"))) {
          continue;
        }
        if (((slot === "top") && $T(hide_top))) {
          continue;
        }
        if (((slot === "bra") && !$T(hide_top) && $T(top) && ($get($get(CLOTHES, top), 4) === "bandeau"))) {
          continue;
        }
        if (((slot === "bottom") && $T(hide_bottom))) {
          continue;
        }
        if (((slot === "panties") && $in(top, NO_SKIRT) && !$T(hide_bottom))) {
          continue;
        }
        if (((slot === "top") && $T(hide_bottom) && ($in(it, DRESSES) || $in($get($get(CLOTHES, it), 4), DONE_UP)))) {
          $n.append(clothes, [slot, garment(it, "panties")]);
          continue;
        }
        $n.append(clothes, [slot, $K(garment, null, [it], {wrong: ($in(it, YUKATA) && (p.get("wrap") === "wrong"))})]);
      }
      if ((!($T(wear.get("bra"))) && !($T(wear.get("cami"))) && (!$T(top) || $T(hide_top)))) {
        $n.insert(clothes, 1, ["bra", (($938) => {
          const $r = new $D();
          let q;
          for (const $939 of $938) {
            q = $939;
            $r.set(q, "#f2f0ea");
          }
          return $r;
        })(garment("t_tank"))]);
      }
      if (($T(straps_show(wear)) && !$T(hide_top))) {
        c = $get($get(CLOTHES, $get(wear, "bra")), 3);
        c = (($get($get(CLOTHES, $get(wear, "bra")), 4) === "cups") ? $get(c, 1) : $get(c, 0));
        over = garment(top);
        $n.append(clothes, ["straps", (($940) => {
          const $r = new $D();
          let x, y;
          for (const $941 of $940) {
            x = $941;
            for (let $942 = 24, $942e = 28; $942 < $942e; $942 += 1) {
              y = $942;
              if (!(!$in([x, y], over))) continue;
              $r.set([x, y], c);
            }
          }
          return $r;
        })([15, 24])]);
      }
    }
    legs = (($T(dressed) && $T(wear.get("legs")) && (peek !== "panties")) ? tights_pixels(wear.get("legs"), skin) : $d([]));
    feet = shoe_pixels(...shoes_for(wear, dressed));
    order = $add($add([$get(layers, 0), $get(layers, 1), ["legs", legs], ["feet", feet]], clothes), [$get(layers, 2), $get(layers, 3)]);
    if ($T(dressed)) {
      $n.insert(order, 0, ["behind", behind(wear)]);
    }
    acc = (($943) => {
      const $r = [];
      let c;
      for (const $944 of $943) {
        c = $944;
        if (!($in($get(c, 0), ["hair", "ears"]))) continue;
        $r.push(c);
      }
      return $r;
    })(clothes);
    if ($T(acc)) {
      order = $add((($945) => {
        const $r = [];
        let o;
        for (const $946 of $945) {
          o = $946;
          if (!(!$in($get(o, 0), ["hair", "ears"]))) continue;
          $r.push(o);
        }
        return $r;
      })(order), acc);
    }
    out = $K(composite, null, [order, DH, ["face", "skin", "hairfront", "hairback", "ears", "legs", "straps"]], {top: TOP, skin: skin});
    face = ($T(dressed) ? wear.get("face") : null);
    if ($T(face)) {
      for (const $947 of makeup_pixels(face, skin).items()) {
        const $948 = $u($947);
        const $949 = $u($948[0]);
        x = $949[0];
        y = $949[1];
        c = $948[1];
        $set($get(out, (y + TOP)), x, c);
      }
    }
    scent = ($T(dressed) ? wear.get("scent") : null);
    if ($T(scent)) {
      c = $get($get($get(CLOTHES, scent), 3), 0);
      for (const $950 of [[5, 16], [33, 24], [6, 46], [34, 56], [30, 12]]) {
        const $951 = $u($950);
        sx = $951[0];
        sy = $951[1];
        for (const $952 of $add([[0, 0]], DIRS)) {
          const $953 = $u($952);
          dx = $953[0];
          dy = $953[1];
          if (($get($get(out, $add(sy, dy)), $add(sx, dx)) == null)) {
            $set($get(out, $add(sy, dy)), $add(sx, dx), (!$eq([dx, dy], [0, 0]) ? c : "#ffffff"));
          }
        }
      }
    }
    return ($T(bg) ? on_background(out, bg) : out);
  }, ["p", "wear", "dressed", "peek", "bg"]);
  $M.doll = doll;
  MAP_HEAD = ["................", ".....hhhhhh.....", "....hhhhhhhh....", "...hhhhhhhhhh...", "...hhkkkkkkhh...", "...hkekkkkekh...", "...hkkkkkkkkh...", "....h.kkkk.h...."];
  $M.MAP_HEAD = MAP_HEAD;
  player_rows = (p, wear, dressed) => {
    let rows, top, bottom, tk_, bk, do$, hair_acc, long, body, crop, y, y0, k, x;
    rows = (($954) => {
      const $r = [];
      let r;
      for (const $955 of $954) {
        r = $955;
        $r.push($b.list(r));
      }
      return $r;
    })(MAP_HEAD);
    top = ($T(dressed) ? wear.get("top") : null);
    bottom = ($T(dressed) ? wear.get("bottom") : null);
    tk_ = ($T(top) ? $get($get(CLOTHES, top), 4) : "pj");
    bk = ($T(bottom) ? $get($get(CLOTHES, bottom), 4) : ($in(top, DRESSES) ? "dress" : "pj"));
    if ($in(top, DRESSES)) {
      long = $in($get($get(CLOTHES, top), 4), ["shirtdress", "floral", "maid", "sundress", "gown", "robe", "yukata", "wedding"]);
      body = ["....cccccccc....", "...kcccccccck...", "...kccddddcck...", "....cccccccc....", "...cccccccccc...", "..cccccccccccc..", (!$T(long) ? ".....kk..kk....." : "..cccccccccccc.."), ".....ss..ss....."];
      if (($get($get(CLOTHES, top), 4) === "maid")) {
        $set(body, 2, "...kcdddddcck...");
        $set(body, 3, "....cddddddc....");
        $set(body, 4, "...ccddddddcc...");
      }
      if (($get($get(CLOTHES, top), 4) === "bunnysuit")) {
        body = ["....kkkkkkkk....", "...kkcccccckk...", "...kkcccccckk...", "....cccccccc....", "....cccccccc....", ".....kk..kk.....", ".....kk..kk.....", ".....ss..ss....."];
      }
      if (($get($get(CLOTHES, top), 4) === "yukata")) {
        $set(body, 1, "..cccccccccccc..");
        $set(body, 3, "....dddddddd....");
      }
    } else {
      crop = $in(tk_, CROPPED);
      body = [((tk_ !== "bandeau") ? "....cccccccc...." : "....kkkkkkkk...."), (!(tk_ === "tank" || tk_ === "sports" || tk_ === "croptank" || tk_ === "bandeau" || tk_ === "camitop" || tk_ === "cheertop") ? "...kcccccccck..." : "...kkcccccckk..."), ((tk_ === "tee" || tk_ === "hoodie" || tk_ === "jacket" || tk_ === "cardigan" || tk_ === "blazer" || tk_ === "crophoodie" || tk_ === "printtee" || tk_ === "croptee" || tk_ === "keyhole" || tk_ === "biker" || tk_ === "bolero" || tk_ === "bigshirt") ? "...kcccddccck..." : "...kcccccccck..."), ($T(crop) ? "....kkkkkkkk...." : "....cccccccc....")];
      if ((bk === "pleated" || bk === "mini" || bk === "micro" || bk === "micropleat" || bk === "plaidmini" || bk === "skater" || bk === "bowskirt" || bk === "houndskirt" || bk === "cheerskirt" || bk === "tierskirt" || bk === "pencil" || bk === "ruffleskirt" || bk === "ribskirt" || bk === "posyskirt" || bk === "snowskirt")) {
        body = $iadd(body, ["...pppppppppp...", "..pppppppppppp..", ".....kk..kk.....", ".....ss..ss....."]);
        if ((bk === "mini" || bk === "plaidmini" || bk === "skater" || bk === "bowskirt" || bk === "houndskirt" || bk === "cheerskirt" || bk === "pencil" || bk === "ruffleskirt" || bk === "ribskirt" || bk === "snowskirt")) {
          $set(body, 5, "...pppppppppp...");
        }
        if ((bk === "micro" || bk === "micropleat" || bk === "posyskirt")) {
          $set(body, 5, "....kkkkkkkk....");
        }
      } else if ((bk === "long")) {
        body = $iadd(body, ["...pppppppppp...", "..pppppppppppp..", "..pppppppppppp..", ".....ss..ss....."]);
      } else if ((bk === "shorts")) {
        body = $iadd(body, ["....pppppppp....", "....ppp..ppp....", ".....kk..kk.....", "....sss..sss...."]);
      } else {
        body = $iadd(body, ["....pppppppp....", "....ppp..ppp....", "....ppp..ppp....", "...sss....sss..."]);
      }
    }
    rows = $iadd(rows, (($956) => {
      const $r = [];
      let r;
      for (const $957 of $956) {
        r = $957;
        $r.push($b.list(r));
      }
      return $r;
    })(body));
    if (($T(dressed) && $in(SHOE_KIND.get(wear.get("shoes")), ["kneeboot", "fluffy"]))) {
      $set(rows, 14, (($958) => {
        const $r = [];
        let c;
        for (const $959 of $958) {
          c = $959;
          $r.push(((c === "k") ? "s" : c));
        }
        return $r;
      })($get(rows, 14)));
    }
    do$ = p.get("hairdo", "Long");
    if ((do$ === "Long")) {
      for (let $960 = 4, $960e = 12; $960 < $960e; $960 += 1) {
        y = $960;
        {
          const $961 = "h";
          $set($get(rows, y), 2, $961);
          $set($get(rows, y), 13, $961);
        }
      }
    } else if ((do$ === "Ponytail")) {
      for (let $962 = 2, $962e = 9; $962 < $962e; $962 += 1) {
        y = $962;
        $set($get(rows, y), 14, "h");
      }
      $set($get(rows, 3), 13, "h");
    } else if ((do$ === "Twin tails")) {
      for (let $963 = 3, $963e = 11; $963 < $963e; $963 += 1) {
        y = $963;
        {
          const $964 = "h";
          $set($get(rows, y), 1, $964);
          $set($get(rows, y), 14, $964);
        }
      }
      {
        const $965 = "h";
        $set($get(rows, 3), 2, $965);
        $set($get(rows, 3), 13, $965);
      }
    }
    if (($T(dressed) && $T(wear.get("bag")))) {
      y0 = $b.len(MAP_HEAD);
      {
        const $966 = "g";
        $set($get(rows, (y0 + 3)), 13, $966);
        $set($get(rows, (y0 + 4)), 13, $966);
      }
      {
        const $967 = "g";
        $set($get(rows, (y0 + 1)), 12, $967);
        $set($get(rows, (y0 + 2)), 12, $967);
      }
    }
    hair_acc = ($T(dressed) ? wear.get("hair") : null);
    if ($T(hair_acc)) {
      k = $get($get(CLOTHES, hair_acc), 4);
      if ((k === "cap")) {
        for (let $968 = 4, $968e = 13; $968 < $968e; $968 += 1) {
          x = $968;
          {
            const $969 = "r";
            $set($get(rows, 1), x, $969);
            $set($get(rows, 2), x, $969);
          }
        }
      } else if ((k === "headband")) {
        for (let $970 = 4, $970e = 12; $970 < $970e; $970 += 1) {
          x = $970;
          $set($get(rows, 2), x, "r");
        }
      } else if ((k === "tiara")) {
        for (let $971 = 6, $971e = 10; $971 < $971e; $971 += 1) {
          x = $971;
          $set($get(rows, 1), x, "r");
        }
        {
          const $972 = "r";
          $set($get(rows, 0), 7, $972);
          $set($get(rows, 0), 8, $972);
        }
      } else if ((k === "strawhat" || k === "floppyhat" || k === "buckethat" || k === "pillbox")) {
        for (let $973 = 5, $973e = 11; $973 < $973e; $973 += 1) {
          x = $973;
          {
            const $974 = "r";
            $set($get(rows, 0), x, $974);
            $set($get(rows, 1), x, $974);
          }
        }
        if ((k !== "pillbox")) {
          for (const $975 of ((k !== "buckethat") ? $b.range(2, 14) : $b.range(3, 13))) {
            x = $975;
            $set($get(rows, 2), x, "r");
          }
        }
      } else if ((k === "veil")) {
        for (let $976 = 5, $976e = 11; $976 < $976e; $976 += 1) {
          x = $976;
          $set($get(rows, 1), x, "r");
        }
        for (let $977 = 2, $977e = 12; $977 < $977e; $977 += 1) {
          y = $977;
          {
            const $978 = "r";
            $set($get(rows, y), 1, $978);
            $set($get(rows, y), 14, $978);
          }
        }
      } else if ((k === "bunnyears")) {
        {
          const $979 = "r";
          $set($get(rows, 0), 5, $979);
          $set($get(rows, 0), 10, $979);
          $set($get(rows, 1), 5, $979);
          $set($get(rows, 1), 10, $979);
        }
      } else if ((k === "cowears")) {
        for (const $980 of [1, 2, 13, 14]) {
          x = $980;
          $set($get(rows, 3), x, "r");
        }
      } else if ((k === "catears")) {
        {
          const $981 = "r";
          $set($get(rows, 0), 4, $981);
          $set($get(rows, 0), 11, $981);
          $set($get(rows, 1), 4, $981);
          $set($get(rows, 1), 11, $981);
        }
      } else {
        {
          const $982 = "r";
          $set($get(rows, 1), 11, $982);
          $set($get(rows, 1), 12, $982);
          $set($get(rows, 2), 12, $982);
        }
      }
    }
    return (($983) => {
      const $r = [];
      let r;
      for (const $984 of $983) {
        r = $984;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows);
  };
  $M.player_rows = player_rows;
  player_pal = (p, wear, dressed) => {
    let top, bottom, pal, acc, bag;
    top = ($T(dressed) ? wear.get("top") : null);
    bottom = ($T(dressed) ? wear.get("bottom") : null);
    pal = $d(["h", HAIR.get(p.get("hair"), "#22202a"), "k", $get(SKIN, p.get("skin", 0)), "e", EYES.get(p.get("eyes"), "#6a3a22")]);
    if ($T(top)) {
      {
        const $985 = $get($get(CLOTHES, top), 3);
        const $986 = $u($985);
        $set(pal, "c", $986[0]);
        $set(pal, "d", $986[1]);
      }
    } else {
      {
        const $987 = PAJAMAS;
        const $988 = $u($987);
        $set(pal, "c", $988[0]);
        $set(pal, "d", $988[1]);
      }
    }
    if ($T(bottom)) {
      $set(pal, "p", $get($get($get(CLOTHES, bottom), 3), 0));
    } else {
      $set(pal, "p", ($T(top) ? $get(pal, "c") : $get(PAJAMAS, 0)));
    }
    $set(pal, "s", $get(shoes_for(wear, dressed), 1));
    acc = ($T(dressed) ? wear.get("hair") : null);
    $set(pal, "r", ($T(acc) ? $get($get($get(CLOTHES, acc), 3), 0) : $get(pal, "h")));
    bag = ($T(dressed) ? wear.get("bag") : null);
    $set(pal, "g", ($T(bag) ? $get($get($get(CLOTHES, bag), 3), 0) : $get(pal, "c")));
    return pal;
  };
  $M.player_pal = player_pal;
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
      const $989 = "#e0f4ff";
      $set($get(g, (y0 + 1)), (x0 + 1), $989);
      $set($get(g, (y0 + 2)), (x0 + 2), $989);
    }
    return g;
  };
  $M.window_in = window_in;
  papered = (rng, base = "#ece0c8", stripe = "#e0d4bc", dado = "#7a5a3a") => {
    let g, x;
    g = grid_of(base);
    for (let $990 = 0, $990e = 16; $990 < $990e; $990 += 4) {
      x = $990;
      rect(g, x, 0, x, 11, stripe);
    }
    rect(g, 0, 12, 15, 12, shade(dado, 1.3));
    rect(g, 0, 13, 15, 15, dado);
    return g;
  };
  $M.papered = papered;
  town_terrain = (name, frame = 0) => {
    let rng, g, x, _, base, y, c1, c2, cols, i, cx, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ($n.startswith(name, "isign_")) {
      return draw_sign($slice(name, 6), "wall");
    }
    if ((name === "road")) {
      g = gravel(rng, "#5a5a62");
      return g;
    }
    if ((name === "crossing")) {
      g = gravel(rng, "#5a5a62");
      for (let $991 = 0, $991e = 16; $991 < $991e; $991 += 4) {
        x = $991;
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
      for (let $992 = 0, $992e = 7; $992 < $992e; $992 += 1) {
        _ = $992;
        { const $993 = rng.randrange(1, 15), $994 = rng.randrange(1, 15);
          x = $993;
          y = $994;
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
      for (let $995 = (1 + frame), $995e = 16; $995 < $995e; $995 += 4) {
        y = $995;
        for (let $996 = $mod($mul(y, 3), 5), $996e = 16; $996 < $996e; $996 += 6) {
          x = $996;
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
      for (let $997 = 0, $997e = 3; $997 < $997e; $997 += 1) {
        _ = $997;
        x = rng.randrange(1, 15);
        rect(g, x, rng.randrange(8, 13), x, 15, "#4a3a22");
      }
      return g;
    }
    if ((name === "fence")) {
      g = draw_terrain("grass");
      rect(g, 0, 5, 15, 6, "#8a8a92");
      rect(g, 0, 11, 15, 12, "#8a8a92");
      for (let $998 = 1, $998e = 16; $998 < $998e; $998 += 4) {
        x = $998;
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
      for (let $999 = 3, $999e = 13; $999 < $999e; $999 += 3) {
        x = $999;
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
      for (let $1000 = 0, $1000e = 16; $1000 < $1000e; $1000 += 4) {
        x = $1000;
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
        const $1001 = ($T(frame) ? ["#f060c0", "#60e0f0"] : ["#60e0f0", "#f060c0"]);
        const $1002 = $u($1001);
        c1 = $1002[0];
        c2 = $1002[1];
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
      for (let $1003 = 1, $1003e = 16; $1003 < $1003e; $1003 += 5) {
        x = $1003;
        rect(g, x, 5, (x + 1), 15, "#a02a20");
      }
      return g;
    }
    if ((name === "offering")) {
      g = draw_terrain("stone");
      rect(g, 2, 5, 13, 13, "#6a4020");
      for (let $1004 = 3, $1004e = 13; $1004 < $1004e; $1004 += 2) {
        x = $1004;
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
      for (const $1005 of [5, 8, 11]) {
        x = $1005;
        rect(g, x, 12, x, 13, "#f4f4f4");
      }
      {
        const $1006 = "#1a1a22";
        $set($get(g, 2), 10, $1006);
        $set($get(g, 2), 11, $1006);
      }
      return g;
    }
    if ((name === "bamboo")) {
      g = draw_terrain("stone");
      for (const $1007 of [3, 8, 12]) {
        x = $1007;
        rect(g, x, 0, (x + 1), 15, "#6ab04a");
        for (let $1008 = 2, $1008e = 16; $1008 < $1008e; $1008 += 5) {
          y = $1008;
          rect(g, x, y, (x + 1), y, "#3a7a2a");
        }
      }
      cols = ["#f05a7a", "#f0d040", "#5ac0f0", "#a070e0", "#70d070", "#f8f8f8"];
      for (let $1009 = 0, $1009e = 9; $1009 < $1009e; $1009 += 1) {
        i = $1009;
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
      for (let $1010 = 0, $1010e = 16; $1010 < $1010e; $1010 += 4) {
        x = $1010;
        rect(g, x, 0, (x + 1), 4, ((name === "stall_open") ? "#f4f4f4" : "#9a8a7a"));
      }
      rect(g, 1, 5, 1, 15, "#6a4a2a");
      rect(g, 14, 5, 14, 15, "#6a4a2a");
      if ((name === "stall_open")) {
        rect(g, 2, 9, 13, 11, "#8a5a2a");
        for (const $1011 of [4, 8, 11]) {
          x = $1011;
          disc(g, x, 8, 1.3, "#f0a040");
        }
        disc(g, 7.5, 2.5, 1.6, ($T(frame) ? "#f8f0a0" : "#f0d060"));
      } else {
        rect(g, 2, 5, 13, 14, "#8a7a6a");
        for (let $1012 = 6, $1012e = 15; $1012 < $1012e; $1012 += 2) {
          y = $1012;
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
      for (let $1013 = 0, $1013e = 16; $1013 < $1013e; $1013 += 4) {
        y = $1013;
        rect(g, 0, y, 15, y, "#b4b8b0");
      }
      return g;
    }
    if ((name === "tiles")) {
      g = grid_of("#eceae4");
      for (let $1014 = 0, $1014e = 16; $1014 < $1014e; $1014 += 8) {
        i = $1014;
        rect(g, i, 0, i, 15, "#d0cec8");
        rect(g, 0, i, 15, i, "#d0cec8");
      }
      return g;
    }
    if ((name === "tatami")) {
      g = grid_of("#c8c088");
      for (let $1015 = 0, $1015e = 16; $1015 < $1015e; $1015 += 1) {
        y = $1015;
        for (let $1016 = 0, $1016e = 16; $1016 < $1016e; $1016 += 1) {
          x = $1016;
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
      for (let $1017 = 0, $1017e = 6; $1017 < $1017e; $1017 += 1) {
        _ = $1017;
        { const $1018 = rng.choice(["#f060c0", "#60e0f0", "#f0e060"]);
          $set($get(g, rng.randrange(16)), rng.randrange(16), $1018);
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
      for (let $1019 = 0, $1019e = 16; $1019 < $1019e; $1019 += 3) {
        x = $1019;
        rect(g, x, 3, x, 15, "#4a8a5a");
      }
      return g;
    }
    if ((name === "stairs_up" || name === "stairs_down")) {
      g = draw_terrain("lino");
      for (let $1020 = 0, $1020e = 4; $1020 < $1020e; $1020 += 1) {
        i = $1020;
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
      for (const $1021 of [[5, 3], [7, 4], [9, 3]]) {
        const $1022 = $u($1021);
        x = $1022[0];
        y = $1022[1];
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
        const $1023 = "#3a3a3a";
        $set($get(g, 5), 5, $1023);
        $set($get(g, 6), 7, $1023);
      }
      return g;
    }
    if ((name === "blackboard")) {
      g = papered(rng, "#e0d8c4", "#d8d0bc");
      rect(g, 0, 1, 15, 11, "#2a4a3a");
      rect(g, 0, 12, 15, 12, "#8a6a4a");
      for (const $1024 of [[2, 3], [3, 3], [5, 4], [8, 3], [9, 3], [10, 5], [3, 7], [4, 8], [12, 7]]) {
        const $1025 = $u($1024);
        x = $1025[0];
        y = $1025[1];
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
      for (let $1026 = 0, $1026e = 16; $1026 < $1026e; $1026 += 4) {
        y = $1026;
        for (let $1027 = 0, $1027e = 15; $1027 < $1027e; $1027 += 5) {
          x = $1027;
          rect(g, x, y, (x + 3), (y + 2), "#b8bec6");
          $set($get(g, (y + 1)), (x + 3), "#4a4a52");
        }
      }
      return g;
    }
    if ((name === "range")) {
      g = grid_of("#2a2a2e");
      rect(g, 1, 1, 14, 14, "#3a3a40");
      for (const $1028 of [4.5, 11]) {
        cx = $1028;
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
      for (const $1029 of [2, 6, 10]) {
        y = $1029;
        for (let $1030 = 2, $1030e = 14; $1030 < $1030e; $1030 += 3) {
          x = $1030;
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
      for (let $1031 = 2, $1031e = 14; $1031 < $1031e; $1031 += 4) {
        x = $1031;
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
      for (const $1032 of [[3, "#e8902a"], [6, "#f4f4f4"], [9, "#e8902a"], [11, "#60a0f0"]]) {
        const $1033 = $u($1032);
        x = $1033[0];
        c = $1033[1];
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
      for (let $1034 = 0, $1034e = 5; $1034 < $1034e; $1034 += 1) {
        _ = $1034;
        { const $1035 = ($T(frame) ? rng.choice(["#f0f040", "#40f0f0", "#f040a0"]) : "#60f060");
          $set($get(g, rng.randrange(3, 9)), rng.randrange(3, 13), $1035);
        }
      }
      rect(g, 3, 10, 12, 12, "#2a2a3a");
      disc(g, 5, 11, 1, "#f04040");
      {
        const $1036 = "#40a0f0";
        $set($get(g, 11), 9, $1036);
        $set($get(g, 11), 11, $1036);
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
        const $1037 = "#f4f4f4";
        $set($get(g, (2 + frame)), 6, $1037);
        $set($get(g, (3 - frame)), 9, $1037);
        $set($get(g, 1), (7 + frame), $1037);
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
      for (let $1038 = 0, $1038e = 4; $1038 < $1038e; $1038 += 1) {
        i = $1038;
        $set($get(g, (3 + i)), (4 + i), "#ffffff");
      }
      return g;
    }
    if ((name === "clothes")) {
      g = grid_of("#f0e0ec");
      rect(g, 0, 1, 15, 1, "#8a8a92");
      { let $1039n = 0; for (const $1039 of $b.range(1, 15, 3)) {
        i = $1039n++;
        x = $1039;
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
      for (const $1040 of [1, 6, 11]) {
        x = $1040;
        rect(g, x, 9, (x + 3), 15, "#4a6a9a");
        c = rng.choice(["#f070a0", "#f0d040", "#f4f4f4", "#e04040", "#a070e0"]);
        for (let $1041 = 3, $1041e = 9; $1041 < $1041e; $1041 += 1) {
          y = $1041;
          rect(g, $add(x, $mod(y, 2)), y, ((x + 2) + $mod(y, 2)), y, "#4a9a3a");
        }
        disc(g, (x + 1.5), 3, 1.6, c);
        disc(g, (x + 2.5), 5, 1.3, c);
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.town_terrain = town_terrain;
  SIGNS = $d(["konbini", ["#30a060", "mart"], "cafe", ["#8a4a3a", "cup"], "arcade", ["#2a1a4a", "star"], "diner", ["#e0a030", "bowl"], "maid", ["#f8c0d8", "ribbon"], "boutique", ["#1a1a1a", "dress"], "thrift", ["#8a6a3a", "hanger"], "twinkle", ["#a070e0", "gem"], "drug", ["#f4f4f4", "cross"], "home", ["#4a6a9a", "house"], "ladies", ["#e04a7a", "lady"], "gents", ["#3a6ac8", "gent"], "campus", ["#6a2a3a", "book"]]);
  $M.SIGNS = SIGNS;
  draw_sign = (sid, base = null) => {
    let bg, glyph, g, ink, x, y, i;
    {
      const $1042 = $get(SIGNS, sid);
      const $1043 = $u($1042);
      bg = $1043[0];
      glyph = $1043[1];
    }
    g = draw_terrain(($T(base) ? base : ((sid === "campus") ? "wall_brick" : "wall_shop")));
    rect(g, 1, 2, 14, 12, "#2a2a2a");
    rect(g, 2, 3, 13, 11, bg);
    ink = ((bg === "#f4f4f4" || bg === "#f8c0d8" || bg === "#e0a030") ? "#1a1a1a" : "#f8f4e8");
    if ((glyph === "mart")) {
      rect(g, 2, 3, 13, 4, "#f0f0f0");
      rect(g, 2, 10, 13, 11, "#3a7ad8");
      rect(g, 4, 6, 11, 8, ink);
      rect(g, 5, 7, 10, 7, bg);
    } else if ((glyph === "cup")) {
      rect(g, 4, 6, 10, 10, "#f4f0e8");
      rect(g, 11, 7, 12, 9, "#f4f0e8");
      {
        const $1044 = "#d8d0c8";
        $set($get(g, 4), 6, $1044);
        $set($get(g, 3), 7, $1044);
        $set($get(g, 4), 8, $1044);
      }
    } else if ((glyph === "star")) {
      for (const $1045 of [[7, 3], [8, 3], [6, 5], [7, 5], [8, 5], [9, 5], [3, 5], [4, 5], [5, 5], [10, 5], [11, 5], [12, 5], [6, 7], [7, 7], [8, 7], [9, 7], [5, 9], [6, 8], [9, 8], [10, 9], [7, 4], [8, 4], [7, 6], [8, 6]]) {
        const $1046 = $u($1045);
        x = $1046[0];
        y = $1046[1];
        $set($get(g, y), x, "#f8e040");
      }
    } else if ((glyph === "bowl")) {
      rect(g, 4, 7, 11, 8, "#c83a2a");
      rect(g, 5, 9, 10, 10, "#c83a2a");
      for (const $1047 of [6, 8, 10]) {
        x = $1047;
        {
          const $1048 = "#f4f0e8";
          $set($get(g, 4), x, $1048);
          $set($get(g, 5), (x - 1), $1048);
        }
      }
    } else if ((glyph === "ribbon")) {
      for (const $1049 of [[4, 5], [5, 6], [6, 7], [4, 8], [5, 7], [4, 6], [4, 7], [11, 5], [10, 6], [9, 7], [11, 8], [10, 7], [11, 6], [11, 7], [7, 7], [8, 7], [6, 9], [9, 9], [5, 10], [10, 10]]) {
        const $1050 = $u($1049);
        x = $1050[0];
        y = $1050[1];
        $set($get(g, y), x, "#e03a6a");
      }
    } else if ((glyph === "dress")) {
      rect(g, 6, 4, 9, 7, "#f4f4f4");
      for (let $1051 = 8, $1051e = 11; $1051 < $1051e; $1051 += 1) {
        y = $1051;
        rect(g, (7 - (y - 7)), y, (8 + (y - 7)), y, "#f4f4f4");
      }
      {
        const $1052 = "#f4f4f4";
        $set($get(g, 3), 6, $1052);
        $set($get(g, 3), 9, $1052);
      }
    } else if ((glyph === "hanger")) {
      {
        const $1053 = "#f4f0e8";
        $set($get(g, 4), 7, $1053);
        $set($get(g, 3), 8, $1053);
      }
      for (let $1054 = 0, $1054e = 5; $1054 < $1054e; $1054 += 1) {
        i = $1054;
        {
          const $1055 = "#f4f0e8";
          $set($get(g, (5 + Math.floor(i / 2))), (7 - i), $1055);
          $set($get(g, (5 + Math.floor(i / 2))), (8 + i), $1055);
        }
      }
      rect(g, 3, 8, 12, 8, "#f4f0e8");
    } else if ((glyph === "gem")) {
      rect(g, 5, 5, 10, 6, "#e0f0ff");
      for (let $1056 = 7, $1056e = 11; $1056 < $1056e; $1056 += 1) {
        y = $1056;
        rect(g, (5 + (y - 7)), y, (10 - (y - 7)), y, "#c0e0ff");
      }
      $set($get(g, 5), 6, "#ffffff");
    } else if ((glyph === "cross")) {
      rect(g, 6, 4, 9, 10, "#30a060");
      rect(g, 4, 6, 11, 8, "#30a060");
    } else if ((glyph === "house")) {
      for (let $1057 = 4, $1057e = 7; $1057 < $1057e; $1057 += 1) {
        y = $1057;
        rect(g, (7 - ((y - 4) * 2)), y, (8 + ((y - 4) * 2)), y, "#f0d0a0");
      }
      rect(g, 4, 7, 11, 10, "#f0d0a0");
      rect(g, 7, 8, 8, 10, bg);
    } else if ((glyph === "lady" || glyph === "gent")) {
      disc(g, 7.5, 4.5, 1.5, "#ffffff");
      if ((glyph === "lady")) {
        for (let $1058 = 6, $1058e = 10; $1058 < $1058e; $1058 += 1) {
          y = $1058;
          rect(g, (7 - (y - 6)), y, (8 + (y - 6)), y, "#ffffff");
        }
        rect(g, 6, 10, 6, 11, "#ffffff");
        rect(g, 9, 10, 9, 11, "#ffffff");
      } else {
        rect(g, 6, 6, 9, 9, "#ffffff");
        rect(g, 6, 10, 6, 11, "#ffffff");
        rect(g, 9, 10, 9, 11, "#ffffff");
      }
    } else if ((glyph === "book")) {
      rect(g, 4, 5, 11, 10, "#f0ecd8");
      rect(g, 7, 5, 8, 10, "#8a6a3a");
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  petals_on = (g, rng, n = 7, colours = ["#ffc0d8", "#ffe0ec", "#f890b8"]) => {
    let _;
    for (let $1059 = 0, $1059e = n; $1059 < $1059e; $1059 += 1) {
      _ = $1059;
      { const $1060 = rng.choice(colours);
        $set($get(g, rng.randrange(16)), rng.randrange(16), $1060);
      }
    }
    return g;
  };
  $M.petals_on = petals_on;
  draw_terrain = (name, frame = 0) => {
    let rng, g, base, y, x0, y0, x, i, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "petals")) {
      return petals_on(gravel(rng, "#c8bca8", 0.3), rng, 9);
    }
    if ((name === "sakura")) {
      g = grass(rng);
      rect(g, 6, 10, 9, 15, "#5a3a2a");
      disc(g, 7.5, 6, 6.2, "#f8b8d0");
      disc(g, 5, 4.5, 3, "#ffd0e0");
      disc(g, 10.5, 7.5, 2.6, "#f0a0c0");
      speckle(g, rng, ["#ffffff", "#ffe0ec"], 0.05);
      if ($T(frame)) {
        for (const $1061 of [[2, 13], [13, 12], [11, 15], [1, 9]]) {
          const $1062 = $u($1061);
          x = $1062[0];
          y = $1062[1];
          $set($get(g, y), x, "#ffd0e0");
        }
      }
      return g;
    }
    if ((name === "river")) {
      base = "#3a7ab0";
      g = grid_of(base);
      for (let $1063 = (1 + frame), $1063e = 16; $1063 < $1063e; $1063 += 4) {
        y = $1063;
        for (let $1064 = $mod($mul(y, 5), 7), $1064e = 16; $1064 < $1064e; $1064 += 7) {
          x = $1064;
          rect(g, x, y, (x + 3), y, shade(base, 1.3));
        }
      }
      if ((rng.random() < 2)) {
        $set($get(g, $modn((6 + $mul(frame, 5)), 16)), $modn((3 + $mul(frame, 7)), 16), "#ffc0d8");
      }
      return g;
    }
    if ((name === "bridge")) {
      g = planks(rng, "#b08a5a", "#7a5a38");
      rect(g, 0, 0, 15, 1, "#c83a2a");
      rect(g, 0, 14, 15, 15, "#c83a2a");
      return g;
    }
    if ((name === "court")) {
      g = grid_of("#3a8a5a");
      speckle(g, rng, ["#358050", "#40905e"], 0.3);
      rect(g, 0, 7, 15, 7, "#f4f4f4");
      rect(g, 7, 0, 7, 15, "#f4f4f4");
      return g;
    }
    if ((name === "track")) {
      g = grid_of("#c0583a");
      speckle(g, rng, ["#b04e32", "#cc6040"], 0.35);
      rect(g, 0, 5, 15, 5, "#f0e8e0");
      rect(g, 0, 11, 15, 11, "#f0e8e0");
      return g;
    }
    if ((name === "alley")) {
      g = stone_blocks(rng, "#5a5560", "#3a3640", 5, 4);
      speckle(g, rng, ["#4a4550"], 0.1);
      return g;
    }
    if ((name === "gacha")) {
      g = draw_terrain("alley");
      rect(g, 3, 1, 12, 14, "#e04a7a");
      rect(g, 4, 2, 11, 8, "#bfe8ff");
      disc(g, 6, 5, 1.3, "#ffd040");
      disc(g, 9, 6, 1.3, "#60c0ff");
      disc(g, 7, 7, 1.2, "#f070a0");
      rect(g, 5, 10, 10, 11, "#2a2a2a");
      disc(g, 8, 12.5, 1.4, (!$T(frame) ? "#f4f4f4" : "#fff080"));
      rect(g, 3, 14, 12, 15, "#8a2a4a");
      return g;
    }
    if ((name === "tanuki")) {
      g = grass(rng);
      disc(g, 7.5, 10, 4.5, "#8a8a80");
      disc(g, 7.5, 5, 3.5, "#9a9a90");
      rect(g, 4, 3, 5, 4, "#7a7a70");
      rect(g, 10, 3, 11, 4, "#7a7a70");
      rect(g, 5, 5, 10, 5, "#4a4a44");
      {
        const $1065 = "#2a2a24";
        $set($get(g, 5), 6, $1065);
        $set($get(g, 5), 9, $1065);
      }
      rect(g, 4, 1, 11, 2, "#c83a2a");
      return g;
    }
    if ((name === "lanternpost")) {
      g = draw_terrain("petals");
      rect(g, 7, 6, 8, 15, "#3a2a1a");
      disc(g, 7.5, 4, 3.2, ($T(frame) ? "#ff9a50" : "#ffb060"));
      disc(g, 7.5, 4, 1.6, "#fff0a0");
      rect(g, 5, 0, 10, 0, "#3a2a1a");
      return g;
    }
    if ((name === "flats")) {
      g = plaster(rng, "#e8dcc8");
      for (const $1066 of [1, 9]) {
        x0 = $1066;
        window_in(g, frame, (x0 + 1), 3, (x0 + 5), 9, "#a0c8e8");
      }
      rect(g, 0, 0, 15, 1, "#a89c88");
      return g;
    }
    if ((name === "wall_brick")) {
      return stone_blocks(rng, "#a84a3a", "#e0d0c0", 4, 3);
    }
    if ((name === "roof_pink")) {
      return roof(rng, "#e080a8");
    }
    if ((name === "pinkfloor")) {
      g = grid_of("#f8d8e4");
      for (let $1067 = 0, $1067e = 16; $1067 < $1067e; $1067 += 4) {
        y = $1067;
        rect(g, 0, y, 15, y, "#f0c8d8");
      }
      return g;
    }
    if ((name === "checker")) {
      g = grid_of("#f4f0e8");
      for (let $1068 = 0, $1068e = 16; $1068 < $1068e; $1068 += 1) {
        y = $1068;
        for (let $1069 = 0, $1069e = 16; $1069 < $1069e; $1069 += 1) {
          x = $1069;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#c83a3a");
          }
        }
      }
      return g;
    }
    if ((name === "mat")) {
      g = grid_of("#c8d8c0");
      speckle(g, rng, ["#b8c8b0", "#d0e0c8"], 0.3);
      return g;
    }
    if ((name === "dresser")) {
      g = draw_terrain("boards");
      rect(g, 1, 1, 14, 15, "#c89a6a");
      rect(g, 1, 1, 14, 1, "#a87a4a");
      for (const $1070 of [3, 7, 11]) {
        y0 = $1070;
        rect(g, 2, y0, 13, (y0 + 2), "#e0b888");
        rect(g, 7, (y0 + 1), 8, (y0 + 1), "#7a5a3a");
      }
      if ($T(frame)) {
        $set($get(g, 0), 12, "#f070a0");
      }
      return g;
    }
    if ((name === "toilet")) {
      g = draw_terrain("tiles");
      rect(g, 4, 1, 11, 5, "#f4f4f8");
      disc(g, 7.5, 10, 4, "#f4f4f8");
      disc(g, 7.5, 10, 2.5, "#c8e0f0");
      rect(g, 4, 1, 11, 1, "#c8c8d0");
      return g;
    }
    if ((name === "urinal")) {
      g = draw_terrain("tiles");
      rect(g, 5, 2, 10, 11, "#f4f4f8");
      rect(g, 6, 5, 9, 10, "#d8e8f0");
      rect(g, 7, 0, 8, 1, "#a8a8b0");
      return g;
    }
    if ((name === "stall")) {
      g = grid_of("#8aa0c0");
      rect(g, 0, 0, 0, 15, "#6a80a0");
      rect(g, 12, 7, 13, 8, "#c8c8d0");
      return g;
    }
    if ((name === "booth")) {
      g = grid_of("#c83a5a");
      for (let $1071 = 1, $1071e = 16; $1071 < $1071e; $1071 += 3) {
        x = $1071;
        rect(g, x, 0, x, 15, "#a82a4a");
      }
      rect(g, 0, 0, 15, 1, "#d8b040");
      return g;
    }
    if ((name === "rack")) {
      g = draw_terrain("tiles");
      rect(g, 1, 2, 14, 2, "#8a8a90");
      { let $1072n = 0; for (const $1072 of $b.range(1, 15, 3)) {
        i = $1072n++;
        x = $1072;
        c = $get(["#f070a0", "#4a6ad0", "#f8d850", "#2a2a2a", "#4aa0a0"], $modn(i, 5));
        rect(g, x, 3, (x + 2), (12 + ($modn(i, 2) * 2)), c);
      } }
      return g;
    }
    if ((name === "jewelcase")) {
      g = draw_terrain("pinkfloor");
      rect(g, 1, 4, 14, 14, "#6a4a7a");
      rect(g, 2, 5, 13, 9, "#d0e8ff");
      for (const $1073 of [[3, "#ffd040"], [6, "#f0f0f8"], [9, "#f070a0"], [12, "#60c0ff"]]) {
        const $1074 = $u($1073);
        x = $1074[0];
        c = $1074[1];
        $set($get(g, 7), x, c);
        $set($get(g, 6), x, "#ffffff");
      }
      return g;
    }
    if ((name === "pharmacy")) {
      g = grid_of("#e8e8ec");
      for (const $1075 of [1, 6, 11]) {
        y0 = $1075;
        rect(g, 0, (y0 + 3), 15, (y0 + 3), "#a8a8b0");
        for (let $1076 = 1, $1076e = 15; $1076 < $1076e; $1076 += 2) {
          x = $1076;
          {
            const $1077 = rng.choice(["#f4f4f4", "#f8b0c8", "#a0d0f0", "#f8e080", "#a0e0a0"]);
            $set($get(g, (y0 + 1)), x, $1077);
            $set($get(g, (y0 + 2)), x, $1077);
          }
        }
      }
      return g;
    }
    if ((name === "labbench")) {
      g = grid_of("#2a2a2e");
      rect(g, 0, 0, 15, 2, "#4a4a52");
      rect(g, 3, 4, 5, 9, "#bfe8ff");
      rect(g, 4, 2, 4, 3, "#bfe8ff");
      disc(g, 11, 8, 2.5, "#bfe8ff");
      disc(g, 11, 8.5, 1.5, ($T(frame) ? "#70e090" : "#60d0f0"));
      rect(g, 11, 3, 11, 5, "#bfe8ff");
      return g;
    }
    if ((name === "bath")) {
      g = draw_terrain("tiles");
      rect(g, 1, 2, 14, 14, "#f4f4f8");
      rect(g, 2, 3, 13, 13, (!$T(frame) ? "#a0d8f0" : "#b0e0f4"));
      return g;
    }
    if ((name === "stage")) {
      g = planks(rng, "#e8a0c0", "#c87a9a");
      return g;
    }
    return town_terrain(name, frame);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add($add(["road", "crossing", "sidewalk", "street", "grass", "flowers", "path", "dirt", "pond", "tree", "hedge", "fence", "gatepost", "lamp", "bench", "vending", "wall_plaster", "wall_shop", "window_ext", "wall_konbini", "wall_neon", "wall_concrete", "roof_flat", "roof_kawara", "roof_red", "roof_green", "door", "boards", "lino", "tiles", "carpet", "spacefloor", "rug", "concrete", "wall", "window", "exit", "stairs_up", "stairs_down", "counter", "table", "chair", "sofa", "bed", "pcdesk", "desk", "mydesk", "blackboard", "bookcase", "studytable", "lockers", "range", "sink", "fridge", "shelf", "magazines", "tv", "plant", "crane", "arcade_cab", "mirror", "clothes", "flowerpots", "petals", "sakura", "river", "bridge", "court", "track", "alley", "gacha", "tanuki", "lanternpost", "flats", "wall_brick", "roof_pink", "pinkfloor", "checker", "mat", "dresser", "toilet", "urinal", "stall", "booth", "rack", "jewelcase", "pharmacy", "labbench", "bath", "stage"], (($1078) => {
    const $r = [];
    let s;
    for (const $1079 of $1078) {
      s = $1079;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SIGNS)), ["isign_ladies", "isign_gents"]);
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["flowers", "pond", "lamp", "vending", "window_ext", "wall_neon", "pcdesk", "range", "fridge", "tv", "crane", "arcade_cab", "window", "sakura", "river", "gacha", "lanternpost", "flats", "labbench", "dresser", "bath"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, px;
    tiles = $d([]);
    for (const $1080 of TERRAIN) {
      name = $1080;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $1081 of PEOPLE.items()) {
      const $1082 = $u($1081);
      name = $1082[0];
      const $1083 = $u($1082[1]);
      shape = $1083[0];
      pal = $1083[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $1084 of ART.items()) {
      const $1085 = $u($1084);
      name = $1085[0];
      const $1086 = $u($1085[1]);
      pal = $1086[0];
      rows = $1086[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    for (const $1087 of sprites.items()) {
      const $1088 = $u($1087);
      name = $1088[0];
      px = $1088[1];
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
      { const $1089 = kind, $1090 = key, $1091 = grid, $1092 = name;
        self.kind = $1089;
        self.key = $1090;
        self.grid = $1091;
        self.name = $1092;
      }
      { const $1093 = $b.len(grid), $1094 = $b.len($get(grid, 0));
        self.h = $1093;
        self.w = $1094;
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
      for (const $1095 of self.mobs) {
        m = $1095;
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
      { const $1096 = tile, $1097 = name, $1098 = x, $1099 = y;
        self.tile = $1096;
        self.name = $1097;
        self.x = $1098;
        self.y = $1099;
      }
      self.kind = null;
      self.hostile = false;
      self.boss = false;
      self.title = name;
      self.role = null;
      { const $1100 = $d([]), $1101 = "";
        self.talk = $1100;
        self.greet = $1101;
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
  { const $1102 = 56, $1103 = 40;
    CITY_W = $1102;
    CITY_H = $1103;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  { const $1104 = [15, 16], $1105 = 17;
    NORTH_ROOF = $1104;
    NORTH_FRONT = $1105;
  }
  $M.NORTH_ROOF = NORTH_ROOF;
  $M.NORTH_FRONT = NORTH_FRONT;
  STREET = [18, 19, 20];
  $M.STREET = STREET;
  { const $1106 = 21, $1107 = [22, 23];
    SOUTH_FRONT = $1106;
    SOUTH_ROOF = $1107;
  }
  $M.SOUTH_FRONT = SOUTH_FRONT;
  $M.SOUTH_ROOF = SOUTH_ROOF;
  SITES = $d(["konbini", ["SunnyMart", 2, 7, "N", "wall_konbini", "roof_flat", 4, true], "cafe", ["Café Momo", 9, 14, "N", "wall_shop", "roof_green", 11, true], "arcade", ["Galaxy Arcade", 16, 21, "N", "wall_neon", "roof_flat", 18, true], "diner", ["Hinode Diner", 27, 32, "N", "wall_shop", "roof_red", 29, true], "maid", ["Ribbon Maid Café", 34, 39, "N", "wall_shop", "roof_pink", 36, true], "boutique", ["Petal Boutique", 2, 7, "S", "wall_shop", "roof_kawara", 4, true], "thrift", ["Second Chance", 9, 14, "S", "wall_shop", "roof_red", 11, true], "twinkle", ["Twinkle", 16, 21, "S", "wall_shop", "roof_pink", 18, true], "drug", ["Kusuri-ya Pharmacy", 27, 32, "S", "wall_konbini", "roof_flat", 29, true]]);
  $M.SITES = SITES;
  CAMPUS_DOOR = [11, 4];
  $M.CAMPUS_DOOR = CAMPUS_DOOR;
  HOME_DOOR = [37, 4];
  $M.HOME_DOOR = HOME_DOOR;
  GACHA = [50, 2];
  $M.GACHA = GACHA;
  WC_DOORS = $d(["wc_m", [43, 28], "wc_f", [46, 28]]);
  $M.WC_DOORS = WC_DOORS;
  POND = [12, 30];
  $M.POND = POND;
  CITY_SPOTS = $d(["court", [18, 7], "track", [8, 25], "bench_yui", [17, 27], "gacha_man", [50, 3], "quad", [6, 6], "walk1", [31, 13], "walk2", [20, 19], "walk3", [40, 27], "lantern", [27, 29], "park_gate", [24, 25], "mika_fest", [20, 29], "kenji_fest", [19, 31], "yui_fest", [22, 32], "ren_fest", [31, 30], "natsuki_fest", [9, 28], "aya_fest", [25, 31], "tanuki", [45, 7]]);
  $M.CITY_SPOTS = CITY_SPOTS;
  DATE_SPOTS = $d(["park", [18, 27], "river", [26, 34], "lanterns", [21, 30]]);
  $M.DATE_SPOTS = DATE_SPOTS;
  make_city = (world) => {
    let g, rng, W, x, y, area, sid, name, x0, x1, side, wall, rf, dx, sign, front, roofs, r;
    g = blank(CITY_W, CITY_H, "grass");
    rng = random.Random($get(world, "seed"));
    W = CITY_W;
    for (let $1108 = 0, $1108e = W; $1108 < $1108e; $1108 += 1) {
      x = $1108;
      $set($get(g, 0), x, "tree");
    }
    for (let $1109 = 0, $1109e = CITY_H; $1109 < $1109e; $1109 += 1) {
      y = $1109;
      {
        const $1110 = ((y < 36) ? "tree" : "river");
        $set($get(g, y), 0, $1110);
        $set($get(g, y), (W - 1), $1110);
      }
    }
    for (let $1111 = 1, $1111e = 10; $1111 < $1111e; $1111 += 1) {
      y = $1111;
      {
        const $1112 = "fence";
        $set($get(g, y), 1, $1112);
        $set($get(g, y), 22, $1112);
      }
    }
    for (let $1113 = 1, $1113e = 23; $1113 < $1113e; $1113 += 1) {
      x = $1113;
      $set($get(g, 9), x, "fence");
    }
    for (let $1114 = 1, $1114e = 4; $1114 < $1114e; $1114 += 1) {
      y = $1114;
      for (let $1115 = 2, $1115e = 22; $1115 < $1115e; $1115 += 1) {
        x = $1115;
        $set($get(g, y), x, ((y < 3) ? "roof_green" : "roof_flat"));
      }
    }
    for (let $1116 = 2, $1116e = 22; $1116 < $1116e; $1116 += 1) {
      x = $1116;
      $set($get(g, 4), x, "wall_brick");
      for (let $1117 = 5, $1117e = 9; $1117 < $1117e; $1117 += 1) {
        y = $1117;
        $set($get(g, y), x, ((x === 10 || x === 11) ? "path" : "grass"));
      }
    }
    $set($get(g, $get(CAMPUS_DOOR, 1)), $get(CAMPUS_DOOR, 0), "door");
    $set($get(g, 4), 12, "sign_campus");
    for (const $1118 of [[3, 5], [8, 7], [3, 8], [13, 5]]) {
      const $1119 = $u($1118);
      x = $1119[0];
      y = $1119[1];
      $set($get(g, y), x, "sakura");
    }
    for (let $1120 = 6, $1120e = 9; $1120 < $1120e; $1120 += 1) {
      y = $1120;
      for (let $1121 = 15, $1121e = 22; $1121 < $1121e; $1121 += 1) {
        x = $1121;
        $set($get(g, y), x, "court");
      }
    }
    {
      const $1122 = "gatepost";
      $set($get(g, 9), 9, $1122);
      $set($get(g, 9), 12, $1122);
    }
    {
      const $1123 = "path";
      $set($get(g, 9), 10, $1123);
      $set($get(g, 9), 11, $1123);
    }
    for (let $1124 = 1, $1124e = 9; $1124 < $1124e; $1124 += 1) {
      y = $1124;
      for (let $1125 = 23, $1125e = 33; $1125 < $1125e; $1125 += 1) {
        x = $1125;
        $set($get(g, y), x, (($mod($add($mul(x, 3), $mul(y, 5)), 4) === 0) ? "sakura" : "petals"));
      }
    }
    for (let $1126 = 1, $1126e = 9; $1126 < $1126e; $1126 += 1) {
      y = $1126;
      for (let $1127 = 33, $1127e = 48; $1127 < $1127e; $1127 += 1) {
        x = $1127;
        $set($get(g, y), x, "grass");
      }
    }
    for (let $1128 = 1, $1128e = 4; $1128 < $1128e; $1128 += 1) {
      y = $1128;
      for (let $1129 = 34, $1129e = 42; $1129 < $1129e; $1129 += 1) {
        x = $1129;
        $set($get(g, y), x, "roof_flat");
      }
    }
    for (let $1130 = 34, $1130e = 42; $1130 < $1130e; $1130 += 1) {
      x = $1130;
      $set($get(g, 4), x, "flats");
    }
    $set($get(g, $get(HOME_DOOR, 1)), $get(HOME_DOOR, 0), "door");
    $set($get(g, 4), 38, "sign_home");
    for (let $1131 = 5, $1131e = 9; $1131 < $1131e; $1131 += 1) {
      y = $1131;
      $set($get(g, y), 37, "path");
    }
    {
      const $1132 = "flowers";
      $set($get(g, 6), 35, $1132);
      $set($get(g, 6), 40, $1132);
    }
    $set($get(g, 7), 43, "tree");
    $set($get(g, ($get($get(CITY_SPOTS, "tanuki"), 1) - 1)), $get($get(CITY_SPOTS, "tanuki"), 0), "tanuki");
    for (let $1133 = 1, $1133e = 9; $1133 < $1133e; $1133 += 1) {
      y = $1133;
      {
        const $1134 = "wall_brick";
        $set($get(g, y), 48, $1134);
        $set($get(g, y), 52, $1134);
      }
      for (const $1135 of [49, 50, 51]) {
        x = $1135;
        $set($get(g, y), x, "alley");
      }
      for (const $1136 of [53, 54]) {
        x = $1136;
        $set($get(g, y), x, "tree");
      }
    }
    for (let $1137 = 44, $1137e = 48; $1137 < $1137e; $1137 += 1) {
      x = $1137;
      $set($get(g, 1), x, "tree");
    }
    for (let $1138 = 1, $1138e = (W - 1); $1138 < $1138e; $1138 += 1) {
      x = $1138;
      $set($get(g, 9), x, ((x < 23) ? $get($get(g, 9), x) : "hedge"));
      {
        const $1139 = "sidewalk";
        $set($get(g, 10), x, $1139);
        $set($get(g, 13), x, $1139);
      }
      {
        const $1140 = "road";
        $set($get(g, 11), x, $1140);
        $set($get(g, 12), x, $1140);
      }
      $set($get(g, 14), x, "path");
    }
    $set($get(g, 9), 37, "path");
    $set($get(g, 9), 50, "alley");
    for (const $1141 of [10, 11, 37, 50]) {
      x = $1141;
      {
        const $1142 = "crossing";
        $set($get(g, 11), x, $1142);
        $set($get(g, 12), x, $1142);
      }
    }
    for (const $1143 of [6, 20, 34, 52]) {
      x = $1143;
      $set($get(g, 10), x, "lamp");
    }
    for (const $1144 of [16, 30, 46]) {
      x = $1144;
      $set($get(g, 13), x, "lamp");
    }
    for (const $1145 of STREET) {
      y = $1145;
      for (let $1146 = 1, $1146e = (W - 1); $1146 < $1146e; $1146 += 1) {
        x = $1146;
        $set($get(g, y), x, "street");
      }
    }
    for (const $1147 of $add($add($b.list(NORTH_ROOF), [NORTH_FRONT, SOUTH_FRONT]), $b.list(SOUTH_ROOF))) {
      y = $1147;
      for (let $1148 = 1, $1148e = (W - 1); $1148 < $1148e; $1148 += 1) {
        x = $1148;
        $set($get(g, y), x, "path");
      }
    }
    for (let $1149 = 13, $1149e = 25; $1149 < $1149e; $1149 += 1) {
      y = $1149;
      {
        const $1150 = "road";
        $set($get(g, y), 24, $1150);
        $set($get(g, y), 25, $1150);
      }
    }
    for (const $1151 of STREET) {
      y = $1151;
      {
        const $1152 = "crossing";
        $set($get(g, y), 24, $1152);
        $set($get(g, y), 25, $1152);
      }
    }
    area = $K(Area, null, ["city", ["city"], g, "Sakuragaoka"], {edge: "tree"});
    for (const $1153 of SITES.items()) {
      const $1154 = $u($1153);
      sid = $1154[0];
      const $1155 = $u($1154[1]);
      name = $1155[0];
      x0 = $1155[1];
      x1 = $1155[2];
      side = $1155[3];
      wall = $1155[4];
      rf = $1155[5];
      dx = $1155[6];
      sign = $1155[7];
      front = ((side === "N") ? NORTH_FRONT : SOUTH_FRONT);
      roofs = ((side === "N") ? NORTH_ROOF : SOUTH_ROOF);
      for (const $1156 of roofs) {
        y = $1156;
        for (let $1157 = x0, $1157e = (x1 + 1); $1157 < $1157e; $1157 += 1) {
          x = $1157;
          $set($get(g, y), x, rf);
        }
      }
      for (let $1158 = x0, $1158e = (x1 + 1); $1158 < $1158e; $1158 += 1) {
        x = $1158;
        $set($get(g, front), x, (((wall === "wall_shop") && ($mod($sub(x, x0), 2) === 0)) ? "window_ext" : wall));
      }
      $set($get(g, front), dx, "door");
      if ($T(sign)) {
        $set($get(g, front), (dx + 1), ("sign_" + sid));
      }
      $set(area.links, [dx, front], ["bld", sid]);
      $set(area.labels, [dx, front], name);
    }
    $set(area.links, CAMPUS_DOOR, ["bld", "campus"]);
    $set(area.labels, CAMPUS_DOOR, "Sakuragaoka University");
    $set(area.links, HOME_DOOR, ["bld", "home"]);
    $set(area.labels, HOME_DOOR, "Sakura Heights (home)");
    for (const $1159 of $add([NORTH_FRONT], NORTH_ROOF)) {
      y = $1159;
      for (let $1160 = 41, $1160e = (W - 1); $1160 < $1160e; $1160 += 1) {
        x = $1160;
        $set($get(g, y), x, ((($mod(x, 4) === 1) && (y !== NORTH_FRONT)) ? "sakura" : "grass"));
      }
    }
    for (const $1161 of $add([SOUTH_FRONT], SOUTH_ROOF)) {
      y = $1161;
      for (let $1162 = 34, $1162e = (W - 1); $1162 < $1162e; $1162 += 1) {
        x = $1162;
        $set($get(g, y), x, "grass");
      }
    }
    {
      const $1163 = "vending";
      $set($get(g, 21), 42, $1163);
      $set($get(g, 21), 43, $1163);
    }
    $set($get(g, 22), 47, "bench");
    {
      const $1164 = "tree";
      $set($get(g, 22), 52, $1164);
      $set($get(g, 23), 35, $1164);
    }
    for (let $1165 = 25, $1165e = 34; $1165 < $1165e; $1165 += 1) {
      y = $1165;
      for (let $1166 = 1, $1166e = (W - 1); $1166 < $1166e; $1166 += 1) {
        x = $1166;
        r = rng.random();
        $set($get(g, y), x, (((r < 0.1) && (y === 26 || y === 33)) ? "sakura" : ((r < 0.16) ? "flowers" : ((r < 0.4) ? "petals" : "grass"))));
      }
    }
    for (let $1167 = 1, $1167e = 39; $1167 < $1167e; $1167 += 1) {
      x = $1167;
      $set($get(g, 25), x, "track");
    }
    for (let $1168 = 25, $1168e = 34; $1168 < $1168e; $1168 += 1) {
      y = $1168;
      for (let $1169 = 1, $1169e = 39; $1169 < $1169e; $1169 += 1) {
        x = $1169;
        if (((Math.pow(($sub(x, $get(POND, 0)) / 5.2), 2) + Math.pow(($sub(y, $get(POND, 1)) / 2.1), 2)) <= 1)) {
          $set($get(g, y), x, "pond");
        }
      }
    }
    for (let $1170 = 25, $1170e = 34; $1170 < $1170e; $1170 += 1) {
      y = $1170;
      {
        const $1171 = "path";
        $set($get(g, y), 24, $1171);
        $set($get(g, y), 25, $1171);
      }
    }
    for (let $1172 = 17, $1172e = 33; $1172 < $1172e; $1172 += 1) {
      x = $1172;
      if ((!$in($get($get(g, 29), x), ["pond"]) && ($mod(x, 3) === 0) && !(x === 24 || x === 25))) {
        $set($get(g, 28), x, "lanternpost");
      }
    }
    {
      const $1173 = "bench";
      $set($get(g, 27), 16, $1173);
      $set($get(g, 27), 9, $1173);
      $set($get(g, 31), 30, $1173);
    }
    for (const $1174 of $add($b.list(CITY_SPOTS.values()), $b.list(DATE_SPOTS.values()))) {
      const $1175 = $u($1174);
      x = $1175[0];
      y = $1175[1];
      if ((((25 <= y) && (y <= 35)) && !$in($get($get(g, y), x), CITY_GROUND))) {
        $set($get(g, y), x, "petals");
      }
    }
    for (const $1176 of [26, 27]) {
      y = $1176;
      for (let $1177 = 42, $1177e = 48; $1177 < $1177e; $1177 += 1) {
        x = $1177;
        $set($get(g, y), x, "roof_flat");
      }
    }
    for (let $1178 = 42, $1178e = 48; $1178 < $1178e; $1178 += 1) {
      x = $1178;
      $set($get(g, 28), x, "wall_concrete");
    }
    $set($get(g, 28), 44, "sign_gents");
    $set($get(g, 28), 45, "sign_ladies");
    for (const $1179 of WC_DOORS.items()) {
      const $1180 = $u($1179);
      sid = $1180[0];
      const $1181 = $u($1180[1]);
      x = $1181[0];
      y = $1181[1];
      $set($get(g, y), x, "door");
      $set(area.links, [x, y], ["bld", sid]);
    }
    $set(area.labels, [45, 28], "public toilets");
    for (let $1182 = 29, $1182e = 34; $1182 < $1182e; $1182 += 1) {
      y = $1182;
      for (let $1183 = 41, $1183e = 49; $1183 < $1183e; $1183 += 1) {
        x = $1183;
        if ($in($get($get(g, y), x), ["sakura", "flowers", "pond"])) {
          $set($get(g, y), x, "grass");
        }
      }
    }
    for (const $1184 of [34, 35]) {
      y = $1184;
      for (let $1185 = 1, $1185e = (W - 1); $1185 < $1185e; $1185 += 1) {
        x = $1185;
        $set($get(g, y), x, ((y === 34) ? "path" : "grass"));
      }
    }
    for (let $1186 = 36, $1186e = CITY_H; $1186 < $1186e; $1186 += 1) {
      y = $1186;
      for (let $1187 = 0, $1187e = W; $1187 < $1187e; $1187 += 1) {
        x = $1187;
        $set($get(g, y), x, "river");
      }
    }
    for (let $1188 = 36, $1188e = CITY_H; $1188 < $1188e; $1188 += 1) {
      y = $1188;
      {
        const $1189 = "bridge";
        $set($get(g, y), 26, $1189);
        $set($get(g, y), 27, $1189);
      }
    }
    area.labels.update($d([[10, 7], "the quad", [18, 6], "the tennis court", [27, 3], "the cherry grove", [50, 1], "Tanuki Alley", [45, 6], "the tanuki", [12, 29], "the pond", [20, 28], "the lanterns", [8, 25], "the running track", [26, 35], "the river", [42, 21], "vending machines"]));
    area.start = [$get(HOME_DOOR, 0), ($get(HOME_DOOR, 1) + 1)];
    area.lit = (() => {
      const $r = new $S();
      let y, x, dx, dy;
      for (let $1191 = 0, $1191e = area.h; $1191 < $1191e; $1191 += 1) {
        y = $1191;
        for (let $1192 = 0, $1192e = area.w; $1192 < $1192e; $1192 += 1) {
          x = $1192;
          if (!($in($get($get(g, y), x), ["lamp", "lanternpost", "vending"]))) continue;
          for (let $1193 = -3, $1193e = 4; $1193 < $1193e; $1193 += 1) {
            dx = $1193;
            for (let $1194 = -3, $1194e = 4; $1194 < $1194e; $1194 += 1) {
              dy = $1194;
              if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
              $r.add([(x + dx), (y + dy)]);
            }
          }
        }
      }
      return $r;
    })();
    return area;
  };
  $M.make_city = make_city;
  SPOT_CHARS = "@0123456789!$%&*";
  $M.SPOT_CHARS = SPOT_CHARS;
  ROOM_TILES = $d(["W", "wall", "w", "window", "E", "exit", ":", "tiles", "r", "rug", "B", "bed", "D", "pcdesk", "b", "bookcase", "T", "table", "h", "chair", "k", "range", "S", "sink", "R", "fridge", "v", "tv", "a", "sofa", "p", "plant", "=", "counter", "s", "shelf", "M", "magazines", "K", "blackboard", "x", "desk", "m", "mydesk", "L", "lockers", "C", "crane", "A", "arcade_cab", "I", "mirror", "H", "clothes", "X", "dresser", "o", "toilet", "Y", "urinal", "l", "labbench", "q", "rack", "J", "jewelcase", "P", "pharmacy", "Z", "booth", "]", "bath", "~", "stage", "V", "vending", "F", "isign_ladies", "G", "isign_gents"]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["home", ["WWWWWWWWWWWWWWWWWW", "WBD,,XWB,,,bWo,,]W", "W,,,,,W,,1,,WS,,,W", "W,,,,,W,,,,,W,,,,W", "WWW,WWWWW,WWWW,WWW", "WkR,,,,,,,,,,,,,,W", "W,2,,,,aaa,,v,,,pW", "W,,,T,,,3,,,,,,,,W", "WWWWWWWWEWWWWWWWWW"], "campus", ["WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW", "WKKKKKKKKKKKKWl,l,lW========WB,,,W", "W,,,,,1,,,,,,W,,!,,W,,9,,,,,W,,$,W", "Wx,x,x,x,x,x,W,,,,,WhT,,hT,,W,,,,W", "Wh,h,h,h,h,h,W,,,,,W,5,,,8,,W,,,pW", "Wx,x,m,x,x,x,W,,,,,WhT,,hT,,W,,,,W", "Wh3h,h4h6h7h,W,,,,,W,&,,*,,,W,,,,W", "WWWWWW,WWWWWWWWW,WWWWWW,WWWWWW,WWW", "W,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,W", "WWWWF,WWWWWWG,WWWWW,,,WWWWWWWWWWWW", "Wo,o,,SIWY,Y,,o,SIW,,,LLLLLVVLLLLW", "W,,,,,,,W,,,,,,,,,W,,,,,,,,,,,,,,W", "WWWWWWWWWWWWWWWWWWWWEWWWWWWWWWWWWW"], "konbini", ["WWWWWWWWWWWW", "WRRRR::::=@W", "W::::::::=,W", "Wss:ss:ss=1W", "WM:o:::::::W", "WWWWWEWWWWWW"], "cafe", ["WWWWWWWWWWWW", "W,,,,,,,,=@W", "WhTh,hTh,=,W", "W,,,,,,,,=,W", "W2Th,hT1,,pW", "WWWWWEWWWWWW"], "arcade", ["WWWWWWWWWWWWWW", "WAAAA,,CC,,CCW", "W,,,,,,,,,2,,W", "WAA,,,1,,,,,,W", "WAA,,,,,,,,,pW", "WWWWWWEWWWWWWW"], "diner", ["WWWWWWWWWWWW", "Wkk,S,@,R2,W", "W=========,W", "Wh,h,h,h,h,W", "WhT,,,hT1,pW", "WWWWWEWWWWWW"], "maid", ["WWWWWWWWWWWW", "W~~~,,,,=@,W", "WhTh,hTh=1,W", "W,,,,,,,=,,W", "W2Th,hTh,,pW", "WWWWWEWWWWWW"], "boutique", ["WWWWWWWWWWWW", "WHHHH,I,,ZZW", "W,,,,1,,,,,W", "WHH,,,,=@,,W", "W,,2,,,,,,pW", "WWWWWEWWWWWW"], "thrift", ["WWWWWWWWWWWW", "Wqqqq,qqq,ZW", "W,,,,,,,,,,W", "Wqq,1,,=@,,W", "W,,,,,,,,,pW", "WWWWWEWWWWWW"], "twinkle", ["WWWWWWWWWWWW", "WJJJJ,JJJ,IW", "W,,,,,,,,,,W", "WJJ,,1,=@,,W", "W,,,,,,,,,pW", "WWWWWEWWWWWW"], "drug", ["WWWWWWWWWWWW", "WPPPP,PPPP,W", "W,,,,,,,,,,W", "WPP,,1,=@,,W", "W,,,,,,,,,pW", "WWWWWEWWWWWW"], "wc_f", ["WWWWWW", "Wo,o,W", "W,,,SW", "WWEWWW"], "wc_m", ["WWWWWW", "WY,YoW", "W,,,SW", "WWEWWW"]]);
  $M.ROOMS = ROOMS;
  ROOM_NAMES = $d(["home", "Mika's flat", "campus", "Sakuragaoka University", "wc_f", "the ladies' (in the park)", "wc_m", "the gents' (in the park)"]);
  $M.ROOM_NAMES = ROOM_NAMES;
  FLOOR_OF = $d(["home", "boards", "campus", "lino", "konbini", "tiles", "cafe", "boards", "arcade", "spacefloor", "diner", "checker", "maid", "pinkfloor", "boutique", "carpet", "thrift", "boards", "twinkle", "pinkfloor", "drug", "tiles", "wc_f", "tiles", "wc_m", "tiles"]);
  $M.FLOOR_OF = FLOOR_OF;
  KEEPER = $d(["home", null, "campus", null, "konbini", "tanaka", "cafe", "momo", "arcade", null, "diner", "hino", "maid", "chouchou", "boutique", "kanzaki", "thrift", "goro", "twinkle", "kiki", "drug", "sato", "wc_f", null, "wc_m", null]);
  $M.KEEPER = KEEPER;
  CAMPUS_PARTS = [["lecture hall", 1, 12, 1, 6], ["chemistry lab", 14, 18, 1, 6], ["cafeteria", 20, 27, 1, 6], ["nurse's office", 29, 32, 1, 6], ["ladies' room", 1, 7, 10, 11], ["men's room", 9, 17, 10, 11]];
  $M.CAMPUS_PARTS = CAMPUS_PARTS;
  HOME_PARTS = [["your room", 1, 5, 1, 3], ["Mika's room", 7, 11, 1, 3], ["bathroom", 13, 16, 1, 3]];
  $M.HOME_PARTS = HOME_PARTS;
  make_interior = (world, sid) => {
    let rows, w, h, floor, g, name, area, y, row, x, ch, t;
    rows = $get(ROOMS, sid);
    { const $1195 = $b.len($get(rows, 0)), $1196 = $b.len(rows);
      w = $1195;
      h = $1196;
    }
    floor = $get(FLOOR_OF, sid);
    g = blank(w, h, floor);
    name = $or(ROOM_NAMES.get(sid), () => $get($get(SITES, sid), 0));
    area = Area("inside", ["bld", sid], g, name);
    area.site = sid;
    { let $1197n = 0; for (const $1197 of rows) {
      y = $1197n++;
      row = $1197;
      if (($b.len(row) !== w)) {
        throw $err("ValueError", $fmt("%s row %d", [sid, y]));
      }
      { let $1198n = 0; for (const $1198 of row) {
        x = $1198n++;
        ch = $1198;
        if (((ch === ",") || $in(ch, SPOT_CHARS))) {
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
    return area;
  };
  $M.make_interior = make_interior;
  room_part = (area, x, y) => {
    let parts, name, x0, x1, y0, y1;
    parts = ((area.site === "campus") ? CAMPUS_PARTS : ((area.site === "home") ? HOME_PARTS : []));
    for (const $1199 of parts) {
      const $1200 = $u($1199);
      name = $1200[0];
      x0 = $1200[1];
      x1 = $1200[2];
      y0 = $1200[3];
      y1 = $1200[4];
      if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
        return name;
      }
    }
    return ((area.site === "campus") ? "corridor" : ((area.site === "home") ? "the living room" : area.name));
  };
  $M.room_part = room_part;
  WEEK = "0123456";
  $M.WEEK = WEEK;
  SCHEDULE = $d(["mika", [[WEEK, 0, 420, "home:1"], ["012345", 420, 570, "home:2"], ["012345", 600, 1080, "boutique:2"], ["6", 420, 1380, "home:3"], [WEEK, 1110, 1380, "home:3"], [WEEK, 1380, 1440, "home:1"]], "kenji", [["01234", 540, 720, "campus:3"], ["01234", 720, 780, "campus:5"], ["01234", 780, 960, "campus:3"], ["01234", 1020, 1320, "arcade:1"], ["5", 600, 1320, "arcade:1"], ["6", 780, 1080, "arcade:1"]], "yui", [["01234", 540, 720, "campus:4"], ["01234", 720, 780, "campus:9"], ["01234", 780, 960, "campus:4"], ["245", 1020, 1260, "maid:1"], ["03", 990, 1110, "cafe:1"], ["6", 600, 900, "city:bench_yui"]], "ren", [["01234", 720, 780, "campus:8"], ["01234", 960, 1020, "city:court"], ["135", 1020, 1260, "diner:2"], ["6", 840, 1080, "cafe:2"]], "natsuki", [["01234", 540, 720, "campus:6"], ["01234", 720, 780, "campus:&"], ["01234", 780, 960, "campus:6"], ["024", 1020, 1260, "konbini:1"], ["13", 990, 1080, "city:track"], ["56", 420, 480, "city:track"]], "aya", [["01234", 540, 720, "campus:7"], ["01234", 720, 780, "campus:*"], ["01234", 780, 960, "campus:7"], ["5", 600, 900, "boutique:1"], ["024", 990, 1080, "twinkle:1"]], "kuroda", [["024", 540, 720, "campus:1"], ["01234", 480, 1140, "campus:!"], ["5", 600, 900, "campus:!"]], "ishida", [["13", 540, 720, "campus:1"], ["01234", 780, 960, "campus:1"]], "nurse", [["01234", 540, 1020, "campus:$"]], "tanaka", [[WEEK, 0, 1440, "konbini:@"]], "hino", [[WEEK, 660, 1320, "diner:@"]], "chouchou", [[WEEK, 660, 1320, "maid:@"]], "kanzaki", [["012345", 600, 1200, "boutique:@"]], "goro", [[WEEK, 660, 1200, "thrift:@"]], "kiki", [[WEEK, 660, 1260, "twinkle:@"]], "sato", [[WEEK, 540, 1320, "drug:@"]], "momo", [[WEEK, 600, 1260, "cafe:@"]], "student", [["01234", 480, 1080, "city:quad"]], "student2", [[WEEK, 600, 1200, "city:walk2"]], "salaryman", [["01234", 420, 540, "city:walk1"], ["01234", 1080, 1260, "city:walk1"]], "granny", [[WEEK, 540, 1020, "city:walk3"]]]);
  $M.SCHEDULE = SCHEDULE;
  FEST_ROLES = ["mika", "kenji", "yui", "ren", "natsuki", "aya"];
  $M.FEST_ROLES = FEST_ROLES;
  ROLES = $d(["mika", ["mika", "Mika, your big sister", "F"], "kenji", ["kenji", "Kenji Ota, your best friend since middle school", "M"], "yui", ["yui", "Yui Hoshino, from literature (you've liked her for a year)", "F"], "ren", ["ren", "Ren Saeki, a third-year, captain of tennis", "M"], "natsuki", ["natsuki", "Natsuki Arai, track team, sits behind you", "F"], "aya", ["aya", "Aya Kimura, who knows everything about clothes", "F"], "kuroda", ["kuroda", "Professor Kuroda, chemistry", "M"], "ishida", ["student", "Dr. Ishida, who lectures in everything else", "M"], "nurse", ["nurse", "Nurse Fujita, of the health room", "F"], "tanaka", ["tanaka", "Mr. Tanaka, the manager of SunnyMart", "M"], "hino", ["hino", "Mrs. Hino, of Hinode Diner", "F"], "chouchou", ["chouchou", "Chouchou, the manager of Ribbon Maid Café", "M"], "kanzaki", ["kanzaki", "Ms. Kanzaki, who owns Petal Boutique", "F"], "goro", ["goro", "Goro, of Second Chance", "M"], "kiki", ["kiki", "Kiki, at Twinkle", "F"], "sato", ["sato", "old Mrs. Sato, the pharmacist", "F"], "momo", ["momo", "Momo, of Café Momo", "F"], "pon", ["pon", "a very small old man in a very large hat", "M"], "student", ["student", "a student, reading as he walks", "M"], "student2", ["student2", "a student with a tote bag", "F"], "salaryman", ["salaryman", "a salaryman, late for something", "M"], "granny", ["granny", "an old lady walking a very old dog", "F"], "lantern", ["lantern", "the lantern seller", "M"], "regular", ["regular", "the man in the beige coat, from the café", "M"]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["mika", "Mika", "kenji", "Kenji", "yui", "Yui", "ren", "Ren", "natsuki", "Natsuki", "aya", "Aya", "kuroda", "Professor Kuroda", "ishida", "Dr. Ishida", "nurse", "Nurse Fujita", "tanaka", "Mr. Tanaka", "hino", "Mrs. Hino", "chouchou", "Chouchou", "kanzaki", "Ms. Kanzaki", "goro", "Goro", "kiki", "Kiki", "sato", "Mrs. Sato", "momo", "Momo", "pon", "Old Pon", "student", "the student", "student2", "the student", "salaryman", "the salaryman", "granny", "the old lady", "lantern", "the lantern seller", "regular", "the man in the beige coat"]);
  $M.FIXED_NAMES = FIXED_NAMES;
  ROAMERS = $d(["salaryman", new $S(["sidewalk", "street", "crossing"]), "student", new $S(["grass", "path"]), "student2", new $S(["street", "sidewalk"]), "granny", new $S(["grass", "petals", "flowers", "path"])]);
  $M.ROAMERS = ROAMERS;
  HEARTS = ["kenji", "yui", "ren", "natsuki"];
  $M.HEARTS = HEARTS;
  FRIENDS = ["mika", "aya"];
  $M.FRIENDS = FRIENDS;
  CLOSE = $add(HEARTS, FRIENDS);
  $M.CLOSE = CLOSE;
  ROMANCE = $add(HEARTS, ["aya"]);
  $M.ROMANCE = ROMANCE;
  { const $1201 = 71, $1202 = 95;
    KISS_AT = $1201;
    NIGHT_AT = $1202;
  }
  $M.KISS_AT = KISS_AT;
  $M.NIGHT_AT = NIGHT_AT;
  STYLE_DISCOUNT = 12;
  $M.STYLE_DISCOUNT = STYLE_DISCOUNT;
  KNOWN_AT_START = ["mika", "kenji", "yui", "natsuki", "kuroda", "ishida"];
  $M.KNOWN_AT_START = KNOWN_AT_START;
  SHOP = $d(["tanaka", [["melon bread", 150], ["tuna onigiri", 150], ["pudding", 200], ["energy drink", 220], ["chocolate", 180], ["pads", 450], ["condoms", 600], ["umbrella", 600]], "momo", [["strawberry cake", 600], ["cookies", 400]], "sato", [["pads", 400], ["tampons", 500], ["painkillers", 600], ["hot-water bottle", 900], ["condoms", 700]], "lantern", [["paper lantern", 300]]]);
  $M.SHOP = SHOP;
  WEAR_SHOP = $d(["kanzaki", ["b_corset", "p_velvet", "e_drops", "d_yukata_pink", "p_lace_lav", "p_lace_black", "b_bralette", "b_black", "t_silk", "t_offshoulder", "d_black", "d_lolita", "s_mini", "s_long", "s_leather", "f_vanilla", "x_pumps", "x_stiletto", "x_fluffy", "x_kneeboot", "t_plaid_blazer", "s_plaid_mini", "s_micro_black", "t_bandeau_black", "t_crop_stripe", "t_keyhole", "f_haze", "j_pearlstrand", "d_red", "p_seamless", "b_leopard", "p_leopard", "b_lace_white", "p_lace_white", "c_silk", "l_sheer", "t_blouse_white", "t_hound", "s_hound", "t_bolero", "t_trench", "t_wool", "x_wedge", "x_satin", "h_floppy", "j_gloves", "t_heartknit", "s_ruffle"], "goro", ["s_bow", "s_skater_heart", "e_cherries", "e_black", "g_backpack", "d_princess", "d_healer", "d_magical", "t_cardigan", "t_tank", "t_jacket", "d_floral", "s_black", "s_track", "h_cap", "x_maryjane_red", "x_platform", "x_ankleboot", "s_micro_denim", "s_micro_pleat", "t_crop_white", "t_crop_hoodie", "t_bandeau_pink", "t_bandeau_floral", "t_tee_bunny", "t_tee_berry", "t_tee_cat", "t_tee_sakura", "t_croptee", "x_runners", "h_sweatband", "x_hightops", "b_strapless", "c_cami", "l_fishnet", "b_stripes", "t_tee_white", "t_tee_poop", "t_cami", "t_beach", "t_varsity", "t_biker", "x_trainers", "x_sandal", "x_flipflop", "t_knights", "s_knights", "l_slouch", "t_lacy", "s_tiers", "l_warmer", "t_airline", "s_airline", "h_airline", "g_airline", "t_bandeau_cow", "s_micro_cow", "d_bunny", "d_wedding", "d_alice", "t_snow", "s_snow", "t_orange", "s_berry", "t_serape", "s_posy"], "kiki", ["e_ruby", "h_bow", "j_bow", "b_kitty", "p_kitty", "e_hearts", "e_sakura", "e_hoops", "e_stars", "g_cross", "g_clutch", "x_strappy", "h_tiara", "h_catears", "h_star", "h_scrunchie", "h_headband", "h_flower", "j_heart", "j_pearls", "j_choker", "j_beads", "f_sakura", "h_scrunchie_pink", "h_rosebow", "h_straw", "h_bucket", "h_cowears", "h_bunnyears", "j_bunnycollar", "h_veil", "j_ropes", "j_bangles", "j_band", "l_striped", "l_orange", "j_pearlbow"], "sato", ["p_period", "f_citrus", "l_black", "l_white", "l_overknee"]]);
  $M.WEAR_SHOP = WEAR_SHOP;
  ITEM_TEXT = $d(["condoms", "a box of condoms", "melon bread", "a melon bread, still warm", "tuna onigiri", "a tuna-mayo onigiri", "pudding", "a custard pudding in a little cup", "energy drink", "a can of DRAGON VOLT energy drink", "chocolate", "a bar of milk chocolate", "strawberry cake", "a slice of strawberry shortcake", "cookies", "a bag of Momo's butter cookies, tied with a ribbon", "pads", "a pad (you've a packet)", "tampons", "a tampon (you've a box)", "painkillers", "a painkiller", "hot-water bottle", "a hot-water bottle with a knitted cover (a bear)", "cat plush", "a plush cat from the crane game, enormously fat", "paper lantern", "a paper lantern on a stick", "pink capsule", "the empty pink capsule (MIRACLE GACHA, and a tanuki)", "blue capsule", "a blue capsule, from the machine: inside, a blue sweet, and the word RETURN", "lunch", "the cafeteria's curry", "umbrella", "a clear plastic umbrella (you'll only need one)"]);
  $M.ITEM_TEXT = ITEM_TEXT;
  PACKS = $d(["pads", 8, "tampons", 10, "painkillers", 6, "condoms", 3]);
  $M.PACKS = PACKS;
  SUPPLIES = ["pads", "tampons"];
  $M.SUPPLIES = SUPPLIES;
  GIFT_LIKES = $d(["kenji", $d(["energy drink", 5, "melon bread", 2, "chocolate", 2, "cat plush", 6, "pudding", 1, "cookies", 2, "tuna onigiri", 2, "paper lantern", 2]), "ren", $d(["cookies", 5, "chocolate", 3, "pudding", 2, "energy drink", 1, "cat plush", 2, "melon bread", 1, "paper lantern", 3]), "yui", $d(["pudding", 5, "cookies", 3, "chocolate", 3, "cat plush", 5, "melon bread", 2, "strawberry cake", 3, "paper lantern", 4]), "natsuki", $d(["tuna onigiri", 5, "energy drink", 3, "chocolate", 1, "cat plush", 4, "melon bread", 3, "pudding", 1, "paper lantern", 2]), "mika", $d(["pudding", 4, "chocolate", 3, "cookies", 3, "cat plush", 3, "melon bread", 1, "strawberry cake", 2]), "aya", $d(["chocolate", 3, "cookies", 2, "pudding", 1, "cat plush", 1])]);
  $M.GIFT_LIKES = GIFT_LIKES;
  STYLE_LIKES = $d(["kenji", $d(["casual", 2, "sporty", 1, "boyish", 1, "cute", 1, "cool", 1, "bold", -1, "cosplay", 3]), "ren", $d(["elegant", 2, "cool", 2, "sporty", 1, "bold", 1, "boyish", -1]), "yui", $d(["cute", 2, "elegant", 1, "casual", 1, "bold", -1, "cosplay", 1]), "natsuki", $d(["sporty", 2, "casual", 1, "cool", 1, "boyish", 1, "cute", -1, "elegant", -1]), "aya", $d(["elegant", 1, "cute", 1, "bold", 2, "cool", 1, "boyish", -2, "casual", -1, "sporty", -1, "cosplay", -1]), "mika", $d(["cute", 2, "elegant", 1, "bold", 1, "cool", 1, "boyish", -1, "cosplay", 1]), "chouchou", $d(["cute", 2, "elegant", 1, "boyish", -2, "cosplay", 2]), "kanzaki", $d(["elegant", 2, "cool", 1, "bold", 1, "boyish", -2, "cosplay", -1])]);
  $M.STYLE_LIKES = STYLE_LIKES;
  generate_world = (seed) => {
    let rng, people, role, tile, job, sex, wet, d, weather, name;
    rng = random.Random(seed);
    people = $d([]);
    for (const $1203 of ROLES.items()) {
      const $1204 = $u($1203);
      role = $1204[0];
      const $1205 = $u($1204[1]);
      tile = $1205[0];
      job = $1205[1];
      sex = $1205[2];
      name = $get(FIXED_NAMES, role);
      $set(people, role, $d(["name", name, "job", job]));
    }
    wet = new $S($add($add(rng.sample($b.range(1, 7), 1), rng.sample($b.range(8, 13), 1)), rng.sample($b.range(13, 20), 2)));
    for (let $1206 = 0, $1206e = DAYS; $1206 < $1206e; $1206 += 1) {
      d = $1206;
      if ((rng.random() < 0.12)) {
        wet.add(d);
      }
    }
    weather = [];
    for (let $1207 = 0, $1207e = DAYS; $1207 < $1207e; $1207 += 1) {
      d = $1207;
      $n.append(weather, ($in(d, wet) ? "rain" : rng.choice(["sunny", "sunny", "cloudy", "windy"])));
    }
    $set(weather, 0, "sunny");
    $set(weather, LAST, "clear");
    return $d(["seed", seed, "people", people, "weather", weather, "period", rng.randint(8, 12), "crane", rng.randrange(3), "dnames", $d([])]);
  };
  $M.generate_world = generate_world;
  fill = (text, world, extra = null) => {
    let names, role, p;
    names = $dict(world.get("dnames", $d([])));
    for (const $1208 of $get(world, "people").items()) {
      const $1209 = $u($1208);
      role = $1209[0];
      p = $1209[1];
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
      const $1210 = $get(ROLES, role);
      const $1211 = $u($1210);
      tile = $1211[0];
      job = $1211[1];
      sex = $1211[2];
    }
    p = $get($get(world, "people"), role);
    m = Mob(tile, $get(p, "name"), x, y);
    m.role = role;
    m.title = job;
    m.known = $in(role, KNOWN_AT_START);
    {
      const $1212 = ROLE_TALK.get(role, ["Hello.", $d([])]);
      const $1213 = $u($1212);
      greet = $1213[0];
      talk = $1213[1];
    }
    { const $1214 = greet, $1215 = $dict(talk);
      m.greet = $1214;
      m.talk = $1215;
    }
    m.home = [x, y];
    m.roam = ROAMERS.get(role);
    return m;
  };
  $M.make_person = make_person;
  BYES = ["See you.", "Bye-bye.", "Take care.", "See you around."];
  $M.BYES = BYES;
  HEALTH = ["Can't complain.", "Spring! Everything's pink.", "Tired. It's the first month. Everyone's tired.", "Better for seeing you."];
  $M.HEALTH = HEALTH;
  TOPICS = $d(["saku", "SAKURA NIGHT's on the last Sunday of the month, in the park: lanterns in the trees, stalls, and at nine everyone lets a paper lantern float down the river. People go with someone.", "lant", "At nine on Sakura Night everyone floats a paper LANTERN down the river. You make a wish. Or you say something. People say things.", "rain", "Rain again? The cherry blossom won't last.", "tanu", "Tanuki? The statue by Sakura Heights. People leave it sake and sweets. My gran said the tanuki of Sakuragaoka plays tricks on people who're out too late in the rain.", "gach", "Capsule toys? There's a machine in the arcade. Cat keyrings, mostly.", "job", "Everyone at uni needs a JOB. SunnyMart's always hiring. The diner pays more. The maid café pays most, if you can say 'moe moe kyun' with a straight face.", "work", "SunnyMart's always hiring. Hinode Diner pays more. The maid café pays most, if you've the nerve.", "uni", "Sakuragaoka University. Chemistry is Professor Kuroda; everything else is Dr. Ishida, somehow.", "lect", "Lectures are nine till twelve and one till four. Professor Kuroda takes chemistry Monday, Wednesday and Friday mornings.", "clot", "Petal Boutique for nice things, Second Chance for cheap things, Twinkle for little things.", "shop", "Petal Boutique for nice clothes, Second Chance for cheap ones, Twinkle for hair things and jewellery, Kusuri-ya for everything else.", "kenj", "Kenji? Glasses, hoodie, lives at the arcade.", "mika", "Mika at Petal Boutique? She's lovely. She talks a lot.", "yui", "Yui Hoshino? Quiet. Reads. Works somewhere she won't tell anyone about.", "ren", "Ren Saeki, captain of tennis. Every girl in the faculty has his schedule memorised. He cooks at Hinode Diner, apparently.", "nats", "Natsuki Arai? Runs. Fast. Works at SunnyMart. Don't steal anything.", "aya", "Aya Kimura is the best-dressed person at this university and she knows it."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["mika", ["{girl}! My little sister! Say it with me: little sister!", $d(["name", "Mika. Your big sister. Your ONLY sister. Until Monday. Now there are two of us! Do you see my point?", "job", "I'm a clerk at Petal Boutique, ten till six, Monday to Saturday. Employee discount! For family! You see where I'm going.", "news", ["You turned into a girl! That's the news! That's all the news there is!", "I've been reading about it. On the internet. There's nothing on the internet. There's a lot of manga.", "Have you used the ladies' yet? You have to tell me everything.", "Kenji messaged ME to ask if you're dead. I said you're 'away'. I'm a terrible liar, {girl}.", "Rain tonight, they say. Take an umbrella. And stay out of alleys!"], "clot", "My old CLOTHES are in your dresser. All of them. I kept them for my daughter, but a little sister's even better. Wear the sundress. Please wear the sundress.", "bra", "Hook it at the front, round the waist, then spin it round and pull it up. Don't look at me like that. Every woman in the world does it that way.", "peri", "When it comes, you'll know. Pads are in the bathroom cabinet, Kusuri-ya sells more, and painkillers are your friend. And chocolate. Mostly chocolate.", "loo", "The ladies'. Sit down every time, take your bag in with you, and if there's a queue, that's just life now.", "skir", "Sit with your knees together. Walk normally. Stairs: hold the back of it. Wind: hold the front of it. Bicycles: never.", "hair", "Come here, sit, I'll do your hair. ...It's lovely hair. It's better than mine. I hate it.", "kenj", "Kenji keeps coming round to ask where you are. That boy worries. It's cute.", "trut", "", "sakura", "", "pare", "Mum and Dad are in Singapore till Christmas. I'm not telling them on the phone. Are YOU telling them on the phone?", "caps", "The capsule? The thing you ATE? From a MACHINE? In the RAIN? ...Keep it. Someone clever might know what it was.", "cure", "Do you want one? A cure? ...I'd understand. I'd miss her. That's all."])], "kenji", ["Oh. Uh. Hi. Hello. I'm Kenji.", $d(["name", "Kenji Ota. Chemistry, first year. Same as... you're in my lectures. Hi.", "job", "Job? I've got a guild. That's like a job. It's more of a job than a job.", "news", ["My best friend's vanished. {me}. He's not answering messages. His sister says he's 'away'. Away WHERE?", "Still no word from {me}. If he's raiding without me I'll kill him.", "There's a new event in Starfall Online. {me} would've been all over it. I'm doing it alone. It's sad.", "Are you sure you're not... you play like someone I know. Never mind.", "Sakura Night's coming up. Not that I... I usually just go with {me}. To watch the lanterns. As bros."], "me", "{me}? My best friend since middle school. Total nerd. Great guy. Terrible at dating sims. If you see him, tell him to answer his phone.", "game", "Starfall Online. Raid Night is Thursday. I'm a healer. ...You PLAY? What class? No WAY.", "star", "Starfall Online. Raid Night is Thursday. I'm a healer. ...You PLAY? What class? No WAY.", "raid", "Raid Night's Thursday. I'm a healer. {me}'s our tank. Was. Is. He'll come back.", "arca", "I'm at Galaxy Arcade most evenings. The crane game owes me eleven thousand yen.", "girl", "Girls? I... we don't... I'm going to stop talking.", "sakura", "", "trut", ""])], "yui", ["Oh! Hello. You're new? I'm Yui.", $d(["name", "Yui Hoshino. Literature. I'm... not very interesting. I read a lot.", "job", "I work... somewhere. Part-time. It's embarrassing. Please don't ask.", "news", ["There's a new translation of 'The Tale of Genji' in the library. Five hundred pages! I'm so happy.", "The boy who sat at the back of literature last year hasn't come back. {me}, I think. He used to lend me pens. I hope he's all right.", "I finished the Genji. I cried at the end. I always cry at the end.", "Have you been to Café Momo? The PUDDING. I go Mondays and Thursdays.", "Sakura Night! I've never gone with anyone. Every year I say this year. Every year."], "book", "I like old books and new books and books about tea. My favourite is 'Kokoro'. Everyone's favourite is 'Kokoro'. I don't care.", "read", "I like old books and new books and books about tea. My favourite is 'Kokoro'. Everyone's favourite is 'Kokoro'.", "me", "{me}? From literature? He was nice. Quiet. He looked at me a lot and then looked away very fast. I thought it was sweet.", "maid", "...Who told you. WHO TOLD YOU.", "pudd", "Café Momo's custard pudding is the best thing in Sakuragaoka. I'll fight anyone.", "sakura", "", "trut", ""])], "ren", ["Hey. You're new, right? Ren.", $d(["name", "Ren Saeki. Third year, economics, tennis. Don't believe anything anyone says about me. Half of it's true.", "job", "I cook at Hinode Diner, Tuesday, Thursday, Saturday nights. Don't tell the tennis club. They think I'm mysterious.", "news", ["Tennis season starts in May. We need a doubles partner. Ours went to Osaka.", "Mrs. Hino let me make the specials board. Omurice with a heart. Very professional.", "Someone left a love letter in my locker. Unsigned. Happens a lot. I always write back, if I can find out who.", "Did you see the river last night? The petals on it. Like someone spilled the sky.", "Sakura Night. Everybody asks me. Nobody asks me properly."], "tenn", "I'm on the court after lectures most days. Come and watch. Or play. Can you play? You've got the shoulders.", "cook", "I like cooking more than tennis. Don't tell anyone. My omurice is famous on the second floor of the economics building.", "omur", "Omelette on rice, ketchup heart. I make it on Tuesday, Thursday and Saturday at the diner. Come in.", "sakura", "", "trut", ""])], "natsuki", ["Yo. You're in Kuroda's lecture, right? Sit behind you.", $d(["name", "Natsuki Arai. Track. Sports science. I'm not good at names, so if I call you 'hey' that's why.", "job", "SunnyMart, Monday, Wednesday, Friday nights. Mr. Tanaka lets me do the fryer. I'm very good at the fryer.", "news", ["Ran ten k this morning. PB. Nobody cares. You should care.", "Some creep at SunnyMart last night tried to take a photo of the new girl. I told him where he could put his phone.", "Track meet next month. I'm going to win. That's not news. That's a fact.", "If you ever need anything, uh, girl stuff, ask me. I'm not good at it but I've got a lot of practice.", "Sakura Night. I'm not into it. I'd go. If someone asked. Who'd ask, though."], "run", "Morning laps in the park, Saturdays and Sundays, seven. Tuesdays and Thursdays after lectures. Come. You'll die. It's fun.", "trac", "Morning laps in the park, Saturdays and Sundays, seven. Tuesdays and Thursdays after lectures.", "onig", "Tuna-mayo onigiri is the perfect food. Fight me.", "sakura", "", "trut", ""])], "aya", ["Oh, you're the new girl! Turn around. Mm. Mm-hm.", $d(["name", "Aya Kimura. Design. I'm going to be famous. You'll say you knew me.", "job", "I help at Petal Boutique on Saturdays, for the discount, and for the gossip.", "news", ["Petal's spring stock is IN. The silk blouses. Ms. Kanzaki says don't touch. I touched.", "Someone wore white slacks on a rainy day. Brave. Wrong, but brave.", "Ren Saeki said good morning to me. I'm not over it.", "Twinkle has cherry-blossom hairpins in. They'll be gone by the weekend. GO.", "Sakura Night outfits, everyone. I've planned mine since February."], "make", "", "clot", "Rule one: two things that go together. Rule two: one thing that shouldn't. Rule three: confidence. Rule three is the important one.", "styl", "Rule one: two things that go together. Rule two: one thing that shouldn't. Rule three: confidence.", "gyar", "", "sakura", "", "trut", ""])], "kuroda", ["Mm? A student. Good. Ask me something interesting.", $d(["name", "Kuroda. Chemistry. I have been here thirty-one years and nobody has ever asked me anything interesting.", "job", "I teach first-years that the world is made of very small balls, and that the balls are lying.", "news", "My spectrometer has opinions. That is the news.", "chem", "Chemistry is the study of what things become. People forget the 'become'.", "caps", "", "cure", "", "tanu", "Folklore isn't my field. Mrs. Sato at the pharmacy is older than the university. Ask her.", "quiz", "Quiz on the second Friday. Bonding. Study.", "trut", ""])], "ishida", ["Ah. Yes. Hello. Lecture's at... whenever it is.", $d(["name", "Ishida. I lecture in literature, calculus and, this term, for reasons, 'Introduction to Marine Biology'.", "job", "Everything Kuroda won't.", "news", "Somebody signed the register as '{me}' this morning, in a very girlish hand. I let it go. I let everything go."])], "nurse", ["Health room. What hurts?", $d(["name", "Fujita. I'm the nurse. Health room's open nine till five.", "job", "Plasters, painkillers, and a bed if you need a lie-down. And no questions, if you'd rather.", "news", "First-years! It's always the first month. Everyone forgets to eat.", "peri", "Bad cramps? Lie down here, I've a hot pack. And there are pads in the basket by the door: take what you need. Everybody does.", "cram", "Lie down here, I've a hot pack. I'll give you a painkiller too, if you've eaten.", "pain", "One painkiller, with water. Not on an empty stomach."])], "tanaka", ["Welcome to SunnyMart!", $d(["name", "Tanaka. Manager. Twenty years. Day and night. Mostly night.", "job", "Need WORK? We're always hiring. Eleven hundred an hour, five till nine, any night. Can you smile and count?", "news", "Somebody keeps buying every DRAGON VOLT we've got. Glasses. Hoodie. You know the type."])], "hino", ["Sit anywhere, love. Ooh, or are you after a JOB?", $d(["name", "Mrs. Hino. Hinode Diner's been mine for thirty years and my mother's before that.", "job", "Waitress, five till nine. Twelve hundred an hour and your dinner. You'll have to remember orders. Can you remember orders?", "news", "That Saeki boy's omurice is drawing a crowd. Half of them girls. All of them girls.", "omur", "Omurice is Tuesday, Thursday and Saturday, when Ren's cooking."])], "chouchou", ["Welcome home, mistress! ...Oh, honey, you're not a customer, you're a CANDIDATE. I can tell.", $d(["name", "Chouchou. It means butterfly. It means me.", "job", "A maid! Thirteen hundred an hour, five till nine, and TIPS, if you sparkle. Cute is the uniform, honey; sparkle is the job. Ask me for an AUDITION.", "news", "Yui's our best maid and she'd die if her friends knew. Isn't that the sweetest thing?", "moe", "Moe moe KYUN. Hands like a heart. From the diaphragm."])], "kanzaki", ["Welcome to Petal. Touch with your eyes.", $d(["name", "Kanzaki. I own this shop. Your sister works for me. She talks about you constantly. CONSTANTLY.", "job", "No vacancies. Your sister talks enough for two.", "news", "The spring line is silk and black and a little bit dangerous. Like me."])], "goro", ["Second Chance! Everything's got a story. Some of 'em are even true.", $d(["name", "Goro. I find clothes. They find people.", "job", "Job? This is a calling, kid.", "news", "Got a whole box of track gear from the university. Somebody graduated, I guess."])], "kiki", ["Hiii! Welcome to Twinkle!", $d(["name", "Kiki! Like the witch! I can't fly. Yet.", "job", "I sell sparkles! It's the best job.", "news", "Cherry-blossom hairpins! They're new! They're gone by Friday every year!"])], "sato", ["Kusuri-ya. What do you need, dear?", $d(["name", "Sato. I've been the pharmacist here since before that university had a roof.", "job", "Pills, plasters, and listening. Mostly listening.", "news", "Rain this week. Bad for the blossom. Good for the tanuki.", "peri", "First one? Pads to start: easy, and you can see how it's going. Tampons when you're ready, and read the leaflet. Painkillers before it gets bad, not after. And a hot-water bottle. Tea. Rest. No one should be brave about it, dear.", "tanu", "", "gach", ""])], "momo", ["Welcome to Café Momo!", $d(["name", "Momo. Like the peach. Like the café. Very efficient.", "job", "No vacancies, sorry! It's just me and the oven.", "news", "Strawberry season! Everything's strawberry!"])], "pon", ["Hm hm hm. A customer. In the rain. Hm hm.", $d(["name", "Pon. Old Pon. I've been old for a long time.", "job", "I sell new yous. Hm hm. And old ones. The old ones cost more.", "news", "Rain's good for business.", "tanu", "", "cure", "", "gach", "", "moon", "This moon's full on the twenty-sixth. That's when the blue one works, and only then. At midnight, mind. Hm hm."])], "student", ["Mm? Sorry, I was reading.", $d(["name", "Just a student.", "news", "Did you hear? Someone walked into the men's room on the first day and screamed louder than the men. Legend."])], "student2", ["Hi!", $d(["name", "Just a student. Like you!", "news", "Ren Saeki's at the tennis court every afternoon. I'm just saying."])], "salaryman", ["Not now, not now...", $d(["name", "I'm late. That's my name now.", "news", "The trains are late. I'm late. Everything's late."])], "granny", ["Lovely day, dear. Say hello to Taro.", $d(["name", "Kiyo. This is Taro. He's nineteen. In dog years he's dead.", "news", "The cherry blossom's early this year. It always is.", "tanu", "When I was a girl, Mother said if you met an old man in a big hat in the rain, you should never buy anything from him. But oh, I always wanted to."])], "lantern", ["Lanterns! Paper lanterns! Write your wish on the side!", $d(["name", "I sell lanterns once a year and sleep the rest.", "news", "At nine, everyone lets 'em go on the river. Bring someone."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  TOLD_TALK = $d(["kenji", $d(["news", ["My best friend turned into a girl and I'm the only one who knows. Well, me and your sister. It's a very exclusive club.", "I keep texting your old number and then remembering you're standing right next to me.", "New event in Starfall Online, Thursday. Tank or no tank, you're coming.", "I told the guild you'd 'changed a lot'. They think you got a haircut.", "Sakura Night's coming up. We always watch the lanterns. Are we... still doing that? As bros? Or as...? Never mind. Forget I said anything."], "me", "{me}? He's right here. In a skirt. Still owes me eleven thousand yen for the crane game.", "raid", "Raid Night's Thursday. You're still our tank. I don't care what you look like. A tank's a tank.", "game", "Starfall Online. Same guild, same Thursday, same you. Mostly the same you.", "star", "Starfall Online. Same guild, same Thursday, same you. Mostly the same you.", "girl", "Girls? You're... I'm... this is a lot. Ask me again in a week."]), "yui", $d(["news", ["There's a new translation of 'The Tale of Genji' in the library. Five hundred pages! We could read it together. If you want.", "I keep looking at the back row in literature, where you used to sit. Then I look at you. It's a lot of looking.", "I finished the Genji. I cried at the end. I always cry at the end.", "Have you been to Café Momo? The PUDDING. I go Mondays and Thursdays.", "Sakura Night! I've never gone with anyone. Every year I say this year. Every year."], "me", "{me}... is you. You lent me pens. You looked at me and looked away very fast. You're still doing it."])]);
  $M.TOLD_TALK = TOLD_TALK;
  YUI_AT_MAID = $d(["job", "...You're IN it. You're standing in it. Fine. I'm a maid. Wednesdays, Fridays, Saturdays. Please, PLEASE don't tell anyone at uni.", "work", "...You're IN it. You're standing in it. Fine. I'm a maid. Wednesdays, Fridays, Saturdays. Please, PLEASE don't tell anyone at uni.", "maid", "Yes. I'm a maid. In a maid café. In a maid uniform. You can stop looking at me like that. ...Do you like the headband?"]);
  $M.YUI_AT_MAID = YUI_AT_MAID;
  YUI_KNOWN = $d(["job", "You KNOW where. Ribbon Maid Café. Please don't say it out loud. Not here.", "work", "You KNOW where. Ribbon Maid Café. Please don't say it out loud. Not here.", "maid", "Shh! Shh. Yes. Wednesdays, Fridays, Saturdays. It's our secret. Ours."]);
  $M.YUI_KNOWN = YUI_KNOWN;
  YUI_COWORKER = $d(["job", "We work at the same place! You and me, in matching aprons. I still can't believe it. Don't tell anyone.", "work", "We work at the same place! You and me, in matching aprons. I still can't believe it. Don't tell anyone.", "maid", "Two maids! A matching pair! ...That sounded better in my head."]);
  $M.YUI_COWORKER = YUI_COWORKER;
  FIGURES = ["Flat", "Busty"];
  $M.FIGURES = FIGURES;
  FIGURE_TEXT = $d(["Flat", "Flat as a board: a bra's up to you, and nobody can tell.", "Busty", "Busty: without a bra you'll feel it all day (Nerve -1, -2 in a thin top), and people will notice."]);
  $M.FIGURE_TEXT = FIGURE_TEXT;
  FIRST_MEET_BUSTY = $d(["mika", "Mika looks at you, then looks again. 'Oh, sweetie. You got Grandma's figure. We are going to need BRAS. Lots of bras. The good kind.'", "aya", "Okay, first: who does your bras? Because we need to talk about support. Second: I'm obsessed with you.", "natsuki", "You run? ...Get a proper sports bra before you do. Trust me. Learn from my mistakes.", "kenji", "Hi. Hello. I'm looking at your face. I'm looking at your face really, really hard.", "chouchou", "Honey, with that figure the uniform will sit like a DREAM. Ask me for an AUDITION.", "kanzaki", "Ah, you'll want our fuller-cup range, dear. Second rail. Your sister knows.", "sato", "Mm. Back trouble at your age? It'll come. Proper fitting, dear, and a good posture."]);
  $M.FIRST_MEET_BUSTY = FIRST_MEET_BUSTY;
  NOBRA_REACT = $d(["mika", ["Sweetie. Bra. BRA. I didn't buy you all those for decoration.", 0], "aya", ["Going without? Bold. I respect it. Your back won't, but I do.", 1], "natsuki", ["No bra? Brave. Do NOT come running with me like that.", 0], "kenji", ["I'm... looking at the ceiling. The ceiling's really nice today. Great ceiling.", 0], "yui", ["Um, {girl}... would you like to borrow my cardigan? Only if you want to.", 1], "ren", ["Your call. Free country. ...I'm going to keep looking you in the eye, I think that's the rule.", 0], "chouchou", ["Honey, not at WORK. The apron does a lot. It does not do THAT.", -1], "kanzaki", ["We do bralettes, dear. Very soft. Just saying.", 0], "nurse", ["Comfort first. But if your back aches, come and see me.", 0], "granny", ["In my day we called that liberation, dear. Good for you.", 0], "momo", ["Oh! Free and easy today! Lovely weather for it.", 0], "kiki", ["Love the confidence. Want a necklace to go with it?", 0]]);
  $M.NOBRA_REACT = NOBRA_REACT;
  REGULAR_FIRST = "There's a new regular at table four: a man in a beige coat, cap pulled low, glasses. He orders the omurice and asks for you by name. Then he asks your real name. Then he asks what time you finish. You don't tell him. He smiles as if you had. Chouchou, passing, frowns.";
  $M.REGULAR_FIRST = REGULAR_FIRST;
  REGULAR_YUI = "Yui, sliding past with a tray, murmurs without moving her lips: 'That one. Be careful. Ask me about him later.'";
  $M.REGULAR_YUI = REGULAR_YUI;
  REGULAR_AGAIN = "The man in the beige coat is back at table four. He orders the omurice. He doesn't eat it. He watches you all evening, and when he leaves there's a very large tip under the plate, and a note in careful capitals: SEE YOU AFTER.";
  $M.REGULAR_AGAIN = REGULAR_AGAIN;
  REGULAR_FOLLOWS = "As you step out into the night, someone steps out of a doorway across the street. Beige coat. Cap. He falls in behind you, three steps back, and stays there. When you stop, he stops.\n\n(Lose him, go home, or turn round and face him: walk into him.)";
  $M.REGULAR_FOLLOWS = REGULAR_FOLLOWS;
  REGULAR_CONFRONT = "You turn round. He stops, close enough to touch. Up close he's ordinary: forty, tired, a stain on his coat. That's almost worse.\n\n'Miss {girl},' he says. 'I only wanted to walk you home. You never smile at me like you do inside.'";
  $M.REGULAR_CONFRONT = REGULAR_CONFRONT;
  REGULAR_NO = "You plant your feet. You take a breath right down to your stomach, the way Kenji's guild leader yells at raids, and you say it so loud it comes back off the shutters:\n\n'STOP. FOLLOWING. ME.'\n\nAcross the street, a salaryman turns. A window goes up. The man in the beige coat looks round at all of it, and shrinks, the way a balloon does, and mutters something, and walks away very fast, and doesn't look back.\n\nYour hands are shaking. You find you're grinning anyway.";
  $M.REGULAR_NO = REGULAR_NO;
  REGULAR_NO_FAIL = "'Stop f-following me,' you say, and it comes out small, and he hears how small it is. 'Don't be like that,' he says, gently, which is awful. 'See you Saturday, Miss {girl}.' He tips his cap and goes. You walk home with your keys between your fingers.";
  $M.REGULAR_NO_FAIL = REGULAR_NO_FAIL;
  REGULAR_HELP = $d(["kenji", "Kenji is suddenly there, all elbows, standing between you. 'She said BYE,' he says, in his raid-leader voice, which you have never once heard him use on a person. The man goes.", "ren", "Ren strolls over, very calm, very tall, and puts himself between you. 'Evening,' he says. 'We're leaving. You're leaving the other way.' The man does.", "natsuki", "Natsuki is across the street at a sprint. She doesn't say anything. She just stands next to you, arms folded, and stares, and the man discovers he's late for something.", "aya", "Aya strides up, phone already out, filming. 'Smile, babe,' she tells him. 'You're going on the internet.' He runs.", "yui", "Yui runs to you and takes your hand, white as paper, and says in a voice like a fire alarm, 'GO AWAY OR I'LL SCREAM AGAIN,' and he goes, and she bursts into tears.", "mika", "Mika comes at him with her handbag. He doesn't wait to find out what's in it.", "tanaka", "Mr. Tanaka comes out of SunnyMart with a mop, and holds it the way a samurai holds a sword, and the man goes."]);
  $M.REGULAR_HELP = REGULAR_HELP;
  REGULAR_HELP_ANYONE = "'Hey!' {who} looks over, and keeps looking, and starts walking towards you. The man in the beige coat looks at the two of you, and goes.";
  $M.REGULAR_HELP_ANYONE = REGULAR_HELP_ANYONE;
  REGULAR_PHONE = $d(["mika", "Mika arrives in four minutes flat, in her slippers, with the hairbrush from the first morning, ready to fight a burglar. The man takes one look at her face and leaves. Mika walks you home with her arm round you and doesn't let go till the door.", "kenji", "Kenji answers on the first ring and arrives eight minutes later, out of breath, in odd socks. The man's gone by then. Kenji walks you home anyway, talking about Starfall the whole way so you don't have to talk, which is the kindest thing he's ever done.", "police", "A young officer from the police box by the station comes on a bicycle. The man's gone by then. She takes notes, very seriously, takes your number, and walks you home. 'Tell your café,' she says. 'They'll know him.'"]);
  $M.REGULAR_PHONE = REGULAR_PHONE;
  REGULAR_HOME_MIKA = "Through the window, across the street, a man in a beige coat is looking up at your building.\n\nMika sees your face, and then sees him. She goes very quiet. Then she picks up the hairbrush from the first morning and goes downstairs in her slippers.\n\nYou don't hear what she says. You see him back away, and keep backing, and turn the corner. Mika comes back up and locks the door and makes cocoa and says, 'Tell Chouchou tomorrow. Tell him EVERYTHING,' and hugs you for a long time.";
  $M.REGULAR_HOME_MIKA = REGULAR_HOME_MIKA;
  REGULAR_HOME_ALONE = "Through the window, across the street, a man in a beige coat is looking up at your building. After a while he walks away. You check the lock three times.";
  $M.REGULAR_HOME_ALONE = REGULAR_HOME_ALONE;
  REGULAR_BANNED = "Behind the counter, between the menu and the cat calendar, Chouchou has pinned up a photo of the man in the beige coat with BANNED across it in pink marker. 'Nobody,' he says, tapping it, 'follows my maids home. Nobody.' Yui squeezes your hand.";
  $M.REGULAR_BANNED = REGULAR_BANNED;
  STALK_TALK = $d(["yui", ["A customer FOLLOWING you? ...Oh, {girl}. It happens. It happens to all of us. Never walk home alone after a late shift. Never tell them your real name. And if he does it again, turn round and say NO, as loud as you can. They hate loud. ...And walk home with me, after our shifts. Promise?", "You stood up to him? Good. GOOD. ...It's so common, you know. Every maid I know has had one. Last year a man waited for me outside every Saturday for two months. I used to cry in the back room. Chouchou banned him in the end. ...Keep walking home with me after shifts? Please?"], "chouchou", ["Beige coat? Table four? I KNEW it. Tell me the second he does anything. ANYTHING. We ban them, honey. We put their picture up.", "He's banned. Photo's up. If he so much as walks past the window I'm calling the police box, and then I'm calling my mother, and she's worse."], "mika", ["WHAT? Somebody's following you? Where is he? Where's my hairbrush? ...Don't walk home alone. Call me. ANY time.", "My little sister. Standing up to creeps. I'm so proud I could scream. I might scream. Hold my cocoa."], "kenji", ["Some guy's following you home? Call me. I'm serious. I'll come. I'm extremely intimidating. I can be. Sometimes.", "You told him off? To his FACE? ...You were always the tank. Some things don't change."], "natsuki", ["Someone's following you? Run my route with me. Nobody follows me. Nobody can keep up.", "Heard you yelled a creep off the street. Nice. Respect."]]);
  $M.STALK_TALK = STALK_TALK;
  THINGS = $d(["phone", "phone", "keys", "keys", "purse", "purse"]);
  $M.THINGS = THINGS;
  POCKETS_ALONE = "POCKETS\n\nPhone, keys, purse. You go to put them in your pockets, the way you've done every day of your life, and your hands slide down flat fabric. There are pocket SHAPES. There are stitched little lines where pockets would be. There are no pockets.\n\nYou go out holding your phone, keys and purse like a waiter with three plates.\n\n(Hands full: Style -1. And things you put down get left behind. Ask Mika about POCKETS.)";
  $M.POCKETS_ALONE = POCKETS_ALONE;
  POCKETS_MIKA = "POCKETS\n\nAt the door you stop, phone in one hand, keys in the other, purse under your chin, patting yourself down for pockets that aren't there.\n\nMika watches this for a while, enjoying it. Then she goes to the cupboard and comes back with a canvas tote bag that says I ♥ NY. ('I've never been,' she says. 'It was a present. From me.') She drops your things into it and hangs it on your shoulder.\n\n'Girls' clothes don't have pockets,' she says. 'Nobody knows why. It's the great mystery. You carry a bag. The bag goes everywhere. EVERYTHING goes in the bag.' She pauses. 'You'll lose it at least once. Everyone does.'\n\n(The tote is yours. There's a Bag slot at your dresser now.)";
  $M.POCKETS_MIKA = POCKETS_MIKA;
  POCKETS_TALK = "Pockets? Oh, honey. Girls' clothes don't HAVE pockets. It's the great mystery. You carry a bag.' She digs in the cupboard and comes out with a canvas tote that says I ♥ NY. 'Never been. Take it. Everything goes in the bag. The bag goes everywhere.";
  $M.POCKETS_TALK = POCKETS_TALK;
  LOST_AT = $d(["konbini", "Mr. Tanaka holds up your {thing} from behind the counter without a word, and the look he gives you says he has seen this a thousand times.", "cafe", "The barista has your {thing} in the tip jar, 'for safe keeping'. You tip, to get it out.", "diner", "Mrs. Hino slaps your {thing} on the counter. 'Next to the soy sauce,' she says. 'You'd lose your head.'", "maid", "Chouchou hands you your {thing} on a doily, on a tray. 'Mistress forgot something,' he sings.", "campus", "Your {thing} is in the lost property box at the office, between an umbrella and somebody's retainer.", "arcade", "Your {thing} is on top of the crane machine, exactly where you put it down to have both hands free."]);
  $M.LOST_AT = LOST_AT;
  LOST_ANY = "Your {thing} is behind the counter, where somebody put it for you. 'Left it on the side, love,' they say.";
  $M.LOST_ANY = LOST_ANY;
  WRAP_FIX = $d(["granny", "The old lady stops dead, and so does her very old dog. 'Child! RIGHT over LEFT? That's how we dress the DEAD!' She has you behind a cherry tree and rewrapped in thirty seconds flat. 'LEFT over right. Like a little y, if you look at yourself. Never forget.'", "yui", "Yui goes pale, takes your hand and walks you, briskly, behind a tree. 'Right over left is for... funerals,' she whispers, and rewraps you, left over right, so gently you barely feel it. 'There. Now you're alive again.'", "aya", "'Babe. BABE. You're wrapped like a corpse.' Aya fixes it on the spot, left over right, tugging the obi straight. 'Like a little y. Lowercase. Now you're gorgeous AND alive.'", "kenji", "Kenji squints. 'Isn't that the... in Starfall the undead skins wrap it that way round.' He goes pink. 'Sorry. Maybe check?' You check. He's right.", "natsuki", "Natsuki frowns. 'Other way round. My gran'd have a heart attack.' She flips it for you, quick as a pit-stop.", "ren", "Ren tilts his head. 'Isn't it left over right? My mum always said right over left is for funerals.' You go behind a tree and fix it, scarlet to the ears.", "chouchou", "'HONEY.' Chouchou, appalled. 'Left over RIGHT. You look like you're going to your own wake.' He rewraps you like a professional."]);
  $M.WRAP_FIX = WRAP_FIX;
  WRAP_ANY = "{who} looks at you, and looks again, and says, very kindly, 'Dear, you've wrapped it right over left. That's for the dead.' You go somewhere quiet and fix it, scarlet to the ears.";
  $M.WRAP_ANY = WRAP_ANY;
  YUKATA_MIKA = "Mika, at breakfast, puts a flat paper parcel next to your toast. In it is a yukata, navy, with white morning glories, and a red obi folded on top. 'Mine, from when I was your age,' she says. 'For tomorrow. For Sakura Night. Everybody wears one.' (It's in your dresser.)";
  $M.YUKATA_MIKA = YUKATA_MIKA;
  WALK_HOME = ["Yui walks with you to the corner by the station, arm through yours. She talks the whole way, about the book she's reading and what Chouchou said to the man who ordered his omurice 'without the love'. At the corner she makes you promise to text when you're in.", "You walk home with Yui. She shows you the way the street lights run, which roads are bright all night and which go dark after ten. 'Bright ones,' she says. 'Always the bright ones. Even if it's longer.'", "Yui walks you as far as the river. 'Keys,' she says, before you split, and holds hers up, ready. You get yours out too. She nods, as if you've passed something.", "You walk home with Yui in comfortable silence, sharing a melon bread from SunnyMart. At the corner she hugs you. 'Text me.' You do. She sends back eleven hearts.", "Yui walks with you to your corner, telling you about the poem she's writing. She won't say what it's about. She goes a bit pink not saying it."];
  $M.WALK_HOME = WALK_HOME;
  WALK_HOME_FIRST = "Outside, Yui is waiting under the café's pink awning, scarf up, keys already in her hand. 'Together,' she says, taking your arm. 'Always together, after a late one. Keys out before you get to the door. Bright streets, not short ones. And text me when you're in.' She squeezes your arm. 'That's the whole lesson. Everyone should know it. Nobody tells you.'";
  $M.WALK_HOME_FIRST = WALK_HOME_FIRST;
  WALK_BLOCKS = "Across the street, in his doorway, the man in the beige coat. He sees the two of you, arm in arm, and Chouchou standing in the café door with his arms folded. He doesn't follow. Not tonight.";
  $M.WALK_BLOCKS = WALK_BLOCKS;
  KISS_FIRST = $d(["kenji", "You kiss Kenji. He makes a small noise like a dial-up modem, and then he kisses you back, carefully, as if you might break, or he might. Afterwards he says, 'Whoa,' and then, 'Sorry. Whoa,' and can't stop grinning.", "yui", "You kiss Yui. She's very still for a second, and then she puts her hand on your cheek and kisses you back, soft as turning a page. 'I've wanted to do that,' she whispers, 'for SO long,' and hides her face in your shoulder.", "ren", "You kiss Ren. He's surprised for exactly half a second; then he smiles against your mouth and kisses you back like he's been waiting for you to get round to it. 'Took you long enough,' he says.", "natsuki", "You kiss Natsuki. She kisses you back hard and fast, like a sprint finish, and then steps back, red to the ears, and says, 'Yeah. Okay. Yeah,' and punches your arm, gently.", "aya", "You kiss Aya. She kisses you back like she's been planning it, which she has. 'Babe,' she says afterwards, dabbing your lip gloss straight with her thumb. 'Finally.'"]);
  $M.KISS_FIRST = KISS_FIRST;
  KISS_AGAIN = ["You kiss {who}. It's getting less terrifying and more wonderful.", "You kiss {who}, quickly, when nobody's looking. Somebody probably was. You don't care.", "{who} kisses you first, this time. Your knees do something unscientific.", "You kiss {who} hello. It goes on a bit longer than hello."];
  $M.KISS_AGAIN = KISS_AGAIN;
  NIGHT_ASK = "It's late. Neither of you wants to say goodnight. '{who}...' you start, and {who} says, 'Yes,' before you've finished. Afterwards, neither of you can remember who asked.";
  $M.NIGHT_ASK = NIGHT_ASK;
  NIGHT_GO = ["You go back to {who}'s place. The door's barely shut behind you before you're kissing, and then you're both fumbling with buttons.", "You go back to {who}'s place again. This time you know the way to the bedroom."];
  $M.NIGHT_GO = NIGHT_GO;
  NIGHT_FIRST = "And then, it turns out, you have absolutely no idea what you're doing. None. You knew, once, in theory, from the other side. The theory is no help at all.\n\nYou fumble. You bump noses. You get your hair caught in something. {who} says sorry four times, and so do you, and at one point you're both laughing so hard you have to stop.\n\nBut you go slowly, and you talk, and eventually, together, you and {who} figure it out.";
  $M.NIGHT_FIRST = NIGHT_FIRST;
  NIGHT_GOOD = "It's easier this time: less fumbling, more laughing, and a lot less hair caught in things.\n\nLying there afterwards, staring at the ceiling, you think: you might actually be getting quite good at this bed stuff.";
  $M.NIGHT_GOOD = NIGHT_GOOD;
  NIGHT_MEH = "This time it doesn't quite work: you're tired, and your head's full of tomorrow, and neither of you can find the rhythm.\n\n{who} holds you for a long time afterwards, which is sweet, at least. You fall asleep like that.";
  $M.NIGHT_MEH = NIGHT_MEH;
  NIGHT_SAFE = "(You'd been carrying the condoms around for days, feeling ridiculous. You don't feel ridiculous now. You feel organised.)";
  $M.NIGHT_SAFE = NIGHT_SAFE;
  SNEAK_HOME = ["Before dawn you get dressed in the dark, kiss {who} goodbye, and sneak home with your shoes in your hand. Mika's front door has never creaked so loudly in its life. You get into your own bed as the sky goes grey, and lie there grinning at the ceiling.", "At five you slip out of {who}'s place, past a milk float and a very judgemental crow, and let yourself into the flat on tiptoe. You're in your own bed, in your pyjamas, eyes shut, by the time Mika's alarm goes off. Nobody will ever know. (Somebody will know.)", "You sneak home in the blue before sunrise, holding last night's shoes. The cherry petals on the pavement are wet. You make it into bed with about four minutes to spare."];
  $M.SNEAK_HOME = SNEAK_HOME;
  MIKA_CURIOUS = "Mika is waiting at the kitchen table with two coffees, and the face of a woman who heard the front door at five in the morning.\n\n'So,' she says. 'Good night?' You go the colour of a postbox. '{who}?' she says. 'It's {who}, isn't it? I KNEW it. Tell me everything. No. Don't tell me everything. Tell me some things.'";
  $M.MIKA_CURIOUS = MIKA_CURIOUS;
  MIKA_BOY_SAFE = "Then she goes serious, and puts her coffee down. 'Did he use protection?'\n\nYou nod, scarlet. Mika lets out a breath she's been holding since five o'clock. 'Good. GOOD. That's my girl.' She pushes the coffee across. 'I'm proud of you. That's a weird thing to be proud of. I'm proud of you anyway.'";
  $M.MIKA_BOY_SAFE = MIKA_BOY_SAFE;
  MIKA_BOY_UNSAFE = "Then she goes serious, and puts her coffee down. 'Did he use protection?'\n\nYou open your mouth. Nothing comes out. Mika's face changes.\n\n'{girl}.' She is very, very quiet, which is so much worse than shouting. Then she's shouting anyway. 'You have been a GIRL for a matter of WEEKS. Do you understand what that means now? You can get PREGNANT. Pregnant! In your second year! With {who}'s baby! Do you want to explain THAT to Mum?'\n\nShe takes a deep breath. 'Condoms. SunnyMart sells them. Kusuri-ya sells them. You buy them, you carry them, you USE them. And if he won't, he can go home.' She jabs a finger at you. 'If you're going to do this sort of thing, you do it properly. Promise me.'\n\nYou promise. She hugs you, hard, and then flicks your forehead, harder.";
  $M.MIKA_BOY_UNSAFE = MIKA_BOY_UNSAFE;
  MIKA_GIRL = "'{who},' she says, and then, 'oh,' and then, 'OH.' You can see her working it out, and then working out that she doesn't know anything about it at all.\n\n'Okay. Okay! That's... that's wonderful. I don't really know anything about, um. Girls and girls. Is there anything you need? Is there anything I should... I'll read up. I'll read up on it. There'll be a book.' She grabs both your hands. 'I just want you to be happy. You are, aren't you? You look happy.'\n\nYou are. She can tell. She hugs you for so long the coffee goes cold.";
  $M.MIKA_GIRL = MIKA_GIRL;
  NIGHT_KNICKERS = $d(["p_lace_black", [2, "{who} sees the black lace and forgets, briefly, how words work."], "p_lace_lav", [2, "The lavender lace makes {who} go very quiet, and then say, 'Oh,' very softly."], "p_bow", [1, "{who} finds the tiny bow on your knickers, and laughs, delighted, and calls you cute, and means it."], "p_stripes", [1, "Blue-and-white stripes. {who} grins. 'Very nautical.'"], "p_velvet", [2, "{who} runs a hand over the red velvet and says, 'Oh, that's SOFT,' in a voice you'll remember for a long time."], "p_kitty", [1, "There's a kitten on your knickers. {who} meets its eyes, and you both get the giggles."], "p_white", [0, null], "p_boyshorts", [-1, "Grey boyshorts. {who} raises an eyebrow. 'Comfy?' 'Extremely,' you say, with what dignity you can."], "p_period", [-2, "Period knickers. The big black sensible ones. You'd forgotten you had them on. You wish {who} had too."], "p_leopard", [2, "Leopard print. {who} takes one look and laughs, delighted, and says, 'Oh, you're TROUBLE.'"], "p_lace_white", [2, "White lace. {who} goes very still, as if you'd done something unbearably sweet."], "p_seamless", [0, null]]);
  $M.NIGHT_KNICKERS = NIGHT_KNICKERS;
  NIGHT_BRA = $d(["b_black", [2, "The black lace bra was, you realise as {who} stares, money very well spent."], "b_pink", [1, "{who} likes the pink bra with the lace trim. A lot. Visibly."], "b_bralette", [1, "The bralette is pretty, and comes off with no hooks at all, which {who} seems to think is a miracle of engineering."], "b_corset", [2, "The red corset laces up the back, all the way. It takes {who} a long, long time to undo. Neither of you minds."], "b_kitty", [1, "{who} finds a kitten on each cup of your bra and can't stop smiling."], "b_white", [0, null], "b_stripes", [1, "Blue-and-white stripes on top too. {who} laughs. 'Is there a boat? Are we on a boat?'"], "b_strapless", [1, "The strapless bra has done heroic work all day. {who} undoes it with something like respect."], "b_leopard", [2, "The leopard-print bra gets a low whistle from {who}. 'Rawr,' you say. You'll never live it down."], "b_lace_white", [2, "{who} sees the white lace bra and says your name, just your name, very quietly."], "b_sports", [-1, "Getting a sports bra off over your head in front of somebody is not, it turns out, elegant. You get stuck halfway, arms in the air. {who} has to help. You both laugh till you cry."], null, [0, null]]);
  $M.NIGHT_BRA = NIGHT_BRA;
  NIGHT_HOOKS = "{who} fights the hooks of your bra for a full minute, with growing desperation. In the end you reach back and do it yourself, one-handed. You've had a lot of practice.";
  $M.NIGHT_HOOKS = NIGHT_HOOKS;
  NIGHT_MATCH = [2, "And they match. {who} notices: of course {who} notices. That's what matching is FOR."];
  $M.NIGHT_MATCH = NIGHT_MATCH;
  NIGHT_SETS = [[new $S(["b_corset", "p_velvet"]), $d(["ren", [2, "Ren takes one look at the red corset and has to sit down on the edge of the bed. 'You,' he says, 'are going to be the death of me.' He does every lace himself, slowly, like a puzzle he's waited all year for."], "aya", [2, "Aya walks round you once. 'Red satin. Velvet. Laced up the back.' She puts a hand on her heart. 'Babe. I have never been prouder of anyone in my life.'"], "kenji", [1, "Kenji makes a noise like a console crashing. 'That's the Crimson Duchess,' he manages. 'From the expansion. You KNOW that, right?' You did not. He's very, very happy about it."], "natsuki", [1, "Natsuki whistles. 'Can you even breathe in that?' 'Barely.' 'Then let's fix that,' she says, and finds the laces."], "yui", [-1, "Yui goes redder than the corset. 'I... wow. I'm so sorry, I don't know how laces WORK.' It takes the two of you ages, and you laugh a lot, but you can tell she'd have been happier with something softer."]])], [new $S(["b_kitty", "p_kitty"]), $d(["yui", [3, "Yui sees the Mochi-Neko set and squeaks. 'Mochi-Neko! I've got the pencil case! And the mug! And the...' She stops. 'This is the best night of my life and it's only just started.'"], "kenji", [2, "'Is that Mochi-Neko?' Kenji says, reverently. 'The spring pink? It sold out in an hour.' He's either the most romantic person alive or the least. You decide most."], "natsuki", [1, "Natsuki snorts, then laughs till she has to lie down. 'Kittens. You're wearing KITTENS.' 'They're cute.' 'They are cute. That's the problem. Come here.'"], "ren", [0, "Ren grins at the kittens. 'Cute,' he says, and means it, though it's clear he'd been expecting something else."], "aya", [-1, "Aya looks at the kittens for a long moment. 'Babe. We need to talk about your lingerie drawer.' A pause. 'Tomorrow. They're actually adorable. Tell nobody I said that.'"]])], [new $S(["b_leopard", "p_leopard"]), $d(["aya", [3, "Aya sees the leopard print and puts both hands over her mouth. 'You did a WILD SIDE. Without me. Babe. I'm so proud I could scream.' She does, a little."], "natsuki", [2, "Natsuki looks at the leopard print, looks at you. 'Okay,' she says, 'okay, I didn't know you had THAT in you,' and she's grinning like she's won a race."], "kenji", [1, "Kenji stares at the leopard print, swallows, and says, 'I'm a level one character and you are a raid boss.' It's the nicest thing he can think of."], "ren", [1, "Ren laughs, low. 'Leopard. Of course it's leopard.' He doesn't sound like he's complaining."], "yui", [-1, "Yui looks at the leopard print with enormous eyes. 'It's very... brave,' she whispers, and then, braver: 'I like brave.'"]])], [new $S(["b_lace_white", "p_lace_white"]), $d(["yui", [3, "Yui sees the white lace and her eyes fill. 'You look like the last chapter,' she says. 'The good one. The one where everything works out.'"], "ren", [3, "Ren just looks at you for a long time in the white lace, like he's trying to remember it. 'I'm keeping this,' he says. 'This one. Forever.'"], "kenji", [2, "Kenji goes pink to the tips of his ears. 'You look like a bride in a game cutscene,' he says, and then, horrified, 'Not that... I'm not... I'll stop talking.'"], "natsuki", [1, "Natsuki rubs the back of her neck. 'White lace. That's... really pretty. You're really pretty. Don't make it weird.'"], "aya", [1, "Aya tilts her head. 'White lace. Classic. Sweet. Not my style.' A beat. 'On you? Devastating.'"]])]];
  $M.NIGHT_SETS = NIGHT_SETS;
  NIGHT_NOBRA = "No bra to fumble with: one less thing to go wrong.";
  $M.NIGHT_NOBRA = NIGHT_NOBRA;
  OUTING_LOOKS = ["{who} keeps looking at you when they think you're not looking.", "A passer-by tells {who} they're a lucky one. {who} goes pink and doesn't argue.", "{who} takes a photo of you 'for the light'. The light is not the point."];
  $M.OUTING_LOOKS = OUTING_LOOKS;
  FIRST_LOOK = $d(["kenji", "Kenji does a double take, then a triple take, and walks into the edge of a table.", "yui", "Yui looks up from her book and forgets, visibly, which page she was on.", "ren", "Ren looks you up and down, and smiles slowly. 'Well. Hello.'", "natsuki", "Natsuki looks you over, the way she sizes up the opposition. 'Huh,' she says. 'Okay. Nice.'", "aya", "Aya circles you once, like a shark, and nods. 'Okay. Okay. I see you, babe.'"]);
  $M.FIRST_LOOK = FIRST_LOOK;
  WIND_RISK = $d(["micro", 4, "micropleat", 4, "skater", 3, "magical", 3, "bowskirt", 3, "houndskirt", 3, "cheerskirt", 3, "tierskirt", 2, "posyskirt", 4, "ruffleskirt", 3, "ribskirt", 3, "snowskirt", 2, "alice", 2, "mini", 2, "plaidmini", 2, "sundress", 2, "lbd", 2, "frilly", 2, "pleated", 1, "floral", 1, "maid", 1, "shirtdress", 1]);
  $M.WIND_RISK = WIND_RISK;
  GUST_SAVED = ["A gust comes down the street and grabs at your skirt. You clamp it down with both hands, just in time, like you've been doing it all your life.", "The wind whips round the corner. Your hand's on your skirt before you've even thought about it. Nobody sees a thing."];
  $M.GUST_SAVED = GUST_SAVED;
  GUST_LOST = ["A gust comes down the street, gets under your skirt, and sends it straight up round your waist like a parachute.", "The wind whips round the corner and your skirt goes UP. All of it. You stand there for one long, very public second before you get it down."];
  $M.GUST_LOST = GUST_LOST;
  GUST_KNICKERS = $d(["p_kitty", "The whole street gets a good look at your Mochi-Neko kitten. It looks back.", "p_lace_black", "Black lace, in broad daylight. A delivery man drops a parcel.", "p_lace_lav", "Lavender lace, in broad daylight. An old lady tuts, and then, unexpectedly, gives you a thumbs-up.", "p_velvet", "Red velvet, for the whole street. A schoolboy walks into a bin.", "p_period", "The big black period knickers. Of all the days. Of ALL the days.", "p_boyshorts", "Grey boyshorts. Honestly, it could have been a lot worse.", "p_bow", "Pink, with a tiny bow. Someone behind you says 'aww'. That's somehow worse.", "p_stripes", "Blue-and-white stripes, like a flag. A very small flag. Flown in public.", "p_leopard", "Leopard print, for the whole street. A man on a bicycle rides straight into a hedge.", "p_lace_white", "White lace, in broad daylight. Somebody's grandma says 'Oh, how lovely,' which is the worst possible thing she could have said.", "p_seamless", "Seamless nude knickers. For one awful second the whole street thinks you're wearing nothing at all."]);
  $M.GUST_KNICKERS = GUST_KNICKERS;
  GUST_TIGHTS = "Up it goes, and the whole street sees... your tights. Opaque, from waist to toe. Basically leggings. You smooth your skirt down and decide, with great dignity, to be fine about it.";
  $M.GUST_TIGHTS = GUST_TIGHTS;
  SOAK_STEPS = 6;
  $M.SOAK_STEPS = SOAK_STEPS;
  SOAK_TIME = 90;
  $M.SOAK_TIME = SOAK_TIME;
  SHEER = new $S(["t_blouse", "t_stripe", "t_crop_white", "t_tee_bunny", "t_tee_berry", "t_tee_sakura", "t_croptee", "t_silk", "d_sundress", "d_runway", "t_tee_white", "t_cami", "t_blouse_white"]);
  $M.SHEER = SHEER;
  SOAKED = "The rain finds you: down your collar, into your shoes, through everything. You're soaked. (Style -2 till you dry off, which takes an hour or so out of the rain. SunnyMart sells umbrellas.)";
  $M.SOAKED = SOAKED;
  SEE_THROUGH = "And your {top} has gone see-through. Completely. You can see your bra through it, and so, you realise, can everybody else. (Nerve -2.)";
  $M.SEE_THROUGH = SEE_THROUGH;
  SEE_THROUGH_BARE = "And your {top} has gone see-through, and you're not wearing a bra. You fold your arms and keep them folded. (Nerve -3.)";
  $M.SEE_THROUGH_BARE = SEE_THROUGH_BARE;
  UMBRELLA_UP = "You put up your umbrella. The rain drums on it, not on you.";
  $M.UMBRELLA_UP = UMBRELLA_UP;
  DRIED = "You've dried off, more or less. Your hair has opinions about it.";
  $M.DRIED = DRIED;
  JACKET_LEND = $d(["kenji", ["Kenji's hoodie", "Kenji takes one look at you, goes red to the ears, and pulls his hoodie off so fast he gets stuck in it. 'Here. Put it on. I'm not looking. I'm looking at that wall.' It's warm, and smells of laundry and the arcade.", "You give Kenji his hoodie back, washed and folded. He holds it as if it might break. 'You... washed it.' He's going to sleep in it. You can tell."], "yui", ["Yui's cardigan", "Yui gasps and unbuttons her cardigan with trembling fingers. 'You'll catch cold! Here. Here.' It's too small for you, and you don't care at all.", "You give Yui her cardigan back, with a cookie in the pocket. She finds the cookie and makes a noise like a kettle."], "ren", ["Ren's jacket", "Ren shrugs off his jacket and puts it round your shoulders without asking, the way people do in films. 'Keep it till tomorrow,' he says. 'Then I've got an excuse to see you.'", "You give Ren his jacket back. 'Shame,' he says. 'It suited you.'"], "natsuki", ["Natsuki's track jacket", "Natsuki unzips her track jacket and throws it at your head. 'Put that on before you get pneumonia, idiot.' Then, quieter, zipping it up to your chin herself: 'There.'", "You give Natsuki her jacket back. She sniffs it, suspiciously. 'Why does it smell nice now?' She wears it all day."], "aya", ["Aya's denim jacket", "Aya sees you, says 'Oh, BABE,' and wraps you in her denim jacket. 'Never let anyone see you like a drowned cat. Except me.'", "You give Aya her jacket back. 'Keep it,' she says. Then: 'No, give it here, it's vintage.'"]]);
  $M.JACKET_LEND = JACKET_LEND;
  { const $1216 = 4, $1217 = 2;
    JACKET_LOVE = $1216;
    JACKET_BACK = $1217;
  }
  $M.JACKET_LOVE = JACKET_LOVE;
  $M.JACKET_BACK = JACKET_BACK;
  GUST_SEEN = $d(["kenji", "Kenji turns the colour of a tomato and becomes extremely interested in a lamppost.", "ren", "Ren looks away a second too late. 'I didn't see anything,' he says. He saw.", "yui", "Yui squeaks and holds the back of your skirt down for you, which is sweet, and also too late.", "natsuki", "Natsuki laughs so hard she has to lean on a wall. 'Shorts under it, {girl}! SHORTS!'", "aya", "Aya sighs. 'Babe. Windy day. Short skirt. What have we learned?'", "mika", "Mika steps in front of you like a bodyguard. 'Nothing to see! Move along!'"]);
  $M.GUST_SEEN = GUST_SEEN;
  _once = (k) => {
    return ((g) => $in(k, $get(g.st, "once")));
  };
  $M._once = _once;
  ACCOMPLISHMENTS = [["wrong_door", "Wrong Door", "Walk into the men's room out of habit.", _once("wrong_loo")], ["unhooked", "Unhooked", "Learn to do up a bra.", ((g) => $in("bra", $get(g.st, "lessons")))], ["heels", "Seven Centimetres Taller", "Learn to walk in heels.", ((g) => $in("heels", $get(g.st, "lessons")))], ["period", "Shark Week", "Get through your first period.", _once("period_over")], ["leak", "Weak Bladder", "Hold it too long. Much too long.", _once("wet")], ["wind", "Gone With the Wind", "Hold your skirt down in a gust, on a windy day.", _once("gust_saved")], ["graduate", "Girl, Graduated", "Learn every one of the girl lessons.", ((g) => (($1218) => {
    let k;
    for (const $1219 of $1218) {
      k = $1219;
      if (!($in(k, $get(g.st, "lessons")))) return false;
    }
    return true;
  })(LESSONS))], ["hearts", "Heart Eyes", "Wear the heart set: the tee, the skirt and the earrings.", ((g) => $and($get(g.p, "dressed"), () => $le(HEART_SET, new $S($get(g.p, "wear").values()))))], ["pearls", "Opera Night", "Wear the pearl set: the little black dress, a strand of pearls, pearl earrings and black pumps.", ((g) => $and($get(g.p, "dressed"), () => $le(PEARL_SET, new $S($get(g.p, "wear").values()))))], ["red", "Red Alert", "Wear the red set: the red satin slip dress, red stilettos, ruby drops and Aya's bold red lip.", ((g) => $and($get(g.p, "dressed"), () => $le(RED_SET, new $S($get(g.p, "wear").values()))))], ["team", "Personal Best", "Wear the team set: the red track tank, track pants, running shoes and a sweatband.", ((g) => $and($get(g.p, "dressed"), () => $le(TEAM_SET, new $S($get(g.p, "wear").values()))))], ["denim", "Double Denim", "Wear the denim set: the denim jacket, the denim microskirt, black high-tops and black studs.", ((g) => $and($get(g.p, "dressed"), () => $le(DENIM_SET, new $S($get(g.p, "wear").values()))))], ["bows", "Gift-Wrapped", "Wear the bow set: the pink bow bandeau, the bow skirt, a bow in your hair and one round your neck.", ((g) => $and($get(g.p, "dressed"), () => $le(BOW_SET, new $S($get(g.p, "wear").values()))))], ["wedding", "Here Comes the Bride", "Wear the wedding set: the ivory satin dress, the veil and the satin shoes.", ((g) => $and($get(g.p, "dressed"), () => $le(WEDDING_SET, new $S($get(g.p, "wear").values()))))], ["cow", "Till the Cows Come Home", "Wear the Holstein set: the bandeau, the microskirt, and the ears with the little horns.", ((g) => $and($get(g.p, "dressed"), () => $le(COW_SET, new $S($get(g.p, "wear").values()))))], ["bunny", "Down the Rabbit Hole", "Wear the bunny set: the satin suit, the ears, and the collar and cuffs.", ((g) => $and($get(g.p, "dressed"), () => $le(BUNNY_SET, new $S($get(g.p, "wear").values()))))], ["airline", "Cabin Crew", "Wear the stewardess set: the sky-blue jacket and skirt, the pillbox hat and the flight bag.", ((g) => $and($get(g.p, "dressed"), () => $le(AIRLINE_SET, new $S($get(g.p, "wear").values()))))], ["knights", "Zombie Hunter", "Wear the San Romero Knights set: the cheer top and skirt, the red leg warmers and a pink scrunchie.", ((g) => $and($get(g.p, "dressed"), () => $le(KNIGHTS_SET, new $S($get(g.p, "wear").values()))))], ["rosalind", "Little Sister", "Wear the Rosalind set: the lacy tee, the tiered skirt, the purple leg warmers and the rose bow.", ((g) => $and($get(g.p, "dressed"), () => $le(ROSALIND_SET, new $S($get(g.p, "wear").values()))))], ["alice", "Curiouser and Curiouser", "Wear the Alice dress.", ((g) => $and($get(g.p, "dressed"), () => ($get(g.p, "wear").get("top") === "d_alice")))], ["snow", "Fairest of Them All", "Wear the Snow White set: the laced bodice, the yellow skirt, and Mika's big red ribbon.", ((g) => $and($get(g.p, "dressed"), () => $le(SNOW_SET, new $S($get(g.p, "wear").values()))))], ["soaked", "Drowned Rat", "Get caught in the rain without an umbrella.", _once("soaked")], ["jacket", "Borrowed Warmth", "Wear somebody's jacket home in the rain, and give it back.", ((g) => (($1220) => {
    let k;
    for (const $1221 of $1220) {
      k = $1221;
      if ($n.startswith(k, "jacket_back:")) return true;
    }
    return false;
  })($get(g.st, "once")))], ["dressed_for", "Dressed to Kill", "Dress exactly the way three different people want, on a date with each of them.", ((g) => ($b.len(g.st.get("dressed_for", [])) >= 3))], ["style", "Fashion Victim", "Get your Style up to 14.", ((g) => (g.stat("Style") >= 14))], ["closet", "Clotheshorse", "Own forty things to wear.", ((g) => ($b.len($get(g.p, "wardrobe")) >= 40))], ["maid", "Moe Moe Kyun", "Work a shift at Ribbon Maid Café.", _once("maid_first")], ["earner", "Gainfully Employed", "Earn ¥20,000 at your jobs.", ((g) => ($get(g.st, "earned") >= 20000))], ["bounced", "Not Today", "Get the creepy regular banned.", _once("regular_banned")], ["quiz", "Bonding Experience", "Pass Professor Kuroda's quiz.", ((g) => ($get(g.st, "quiz") === "passed"))], ["grant", "Peer Reviewed", "Tell Kuroda everything, and get paid for it.", _once("kuroda_grant")], ["truth", "Full Disclosure", "Tell everyone who matters the truth.", ((g) => (($1222) => {
    let r;
    for (const $1223 of $1222) {
      r = $1223;
      if (!($in(r, $get(g.st, "told")))) return false;
    }
    return true;
  })(TRUTH))], ["mum", "Hello, Mum", "Tell Mum who you really are.", ((g) => (g.st.get("mum") === "told"))], ["runway", "Strut", "Walk in Petal Boutique's spring show.", ((g) => $in("runway", $get(g.st, "lessons")))], ["contest", "Seren Supreme", "Win first prize at the cosplay contest.", ((g) => (g.st.get("contest_place") === "first"))], ["kiss", "Pucker Up", "Kiss someone.", ((g) => $T(g.st.get("kissed")))], ["bottle", "Spin the Bottle", "Kiss three different people.", ((g) => ($b.len(g.st.get("kissed", [])) >= 3))], ["caught", "Heartbreaker", "Kiss two people, and lose one of them over it.", ((g) => $T(g.st.get("parted")))], ["night", "Fade to Black", "Spend the night with someone.", ((g) => $T(g.st.get("nights")))], ["organised", "Organised", "Bring protection. Mika would be proud. (She is.)", _once("safe_night")], ["not_you", "It's Not You, It's Me", "Have a night that doesn't quite work.", _once("night_meh")], ["laced", "Laced", "Wear the red corset to bed.", _once("corset_night")], ["wild", "Wild Side", "Spend the night in the leopard-print set.", _once("leopard_night")], ["white", "Something White", "Spend the night in the white lace set.", _once("white_night")], ["tights", "Leg Day", "Lose a fight with the wind and win anyway: opaque tights.", _once("gust_tights")], ["cami", "Layered", "Get soaked in a light top with a camisole under it, and keep your dignity.", _once("cami_saved")], ["purr", "Purrfect", "Spend the night with Yui in the Mochi-Neko set.", _once("kitty_yui")], ["omni", "Omnisexual", "Spend the night with every one of your classmates.", ((g) => (($1224) => {
    let r;
    for (const $1225 of $1224) {
      r = $1225;
      if (!($in(r, g.st.get("nights", $d([]))))) return false;
    }
    return true;
  })(ROMANCE))], ["lanterns", "Under the Lanterns", "Say how you feel on Sakura Night, and hear yes.", ((g) => (g.st.get("answer") === "yes"))], ["boy", "Back to Normal", "Swallow the blue capsule.", ((g) => (g.st.get("choice") === "boy"))], ["girl", "Hand-Me-Downs", "Put the blue capsule away, and stay a girl.", ((g) => (g.st.get("choice") === "girl"))]];
  $M.ACCOMPLISHMENTS = ACCOMPLISHMENTS;
  EVENTS = $d(["mum", [16, (19 * 60), (21 * 60), "home"], "show", [17, (18 * 60), (19 * 60), "boutique"], "contest", [19, (14 * 60), (16 * 60), "arcade"]]);
  $M.EVENTS = EVENTS;
  EVENT_NAMES = $d(["mum", "dinner with Mum, at the flat", "show", "Petal Boutique's fashion show", "contest", "the cosplay contest at Galaxy Arcade"]);
  $M.EVENT_NAMES = EVENT_NAMES;
  MUM_WARNING = "Mika, at breakfast, hasn't touched her toast. 'Mum's coming,' she says. 'Wednesday. Dinner. Seven o'clock. She's cooking.' She looks at you. 'She doesn't know. About you. She thinks {me} is just terrible at answering the phone, which, to be fair, he was.'\n\n'So you're {girl}, my friend from work. You're staying with me for a bit. That's ALL. Don't be weird. Don't do anything {me} would do. Please.'\n\n(Wednesday, seven till nine, at the flat.)";
  $M.MUM_WARNING = MUM_WARNING;
  MUM_ARRIVES = "Mum arrives at seven exactly with four bags of shopping and a casserole dish wrapped in a towel. She hugs Mika. Then she turns to you, and you're looking at your mother, and your mother is looking at a stranger.\n\n'And you must be {girl}! Mika's told me NOTHING about you. Sit, sit.' Over the first cup of tea she says: 'So! How do you know my Mika?'";
  $M.MUM_ARRIVES = MUM_ARRIVES;
  MUM_DINNER = "Dinner is hamburg steak with a fried egg on top, and rice. You haven't had it in a year. It smells like being nine.\n\n'It's my {me}'s favourite,' Mum says. 'My son. He's at the university here, you know. He never calls.' She looks at the phone on the counter as if it might.";
  $M.MUM_DINNER = MUM_DINNER;
  MUM_CHOPSTICKS = "Mum watches you eat for a while. 'You know,' she says, 'you hold your chopsticks just like my {me}. Too far up. I could never get him to stop.'";
  $M.MUM_CHOPSTICKS = MUM_CHOPSTICKS;
  MUM_HOODIE = "Mum's eyes go to your top. 'That's funny. {me} has one just like that.' Mika chokes on her tea.";
  $M.MUM_HOODIE = MUM_HOODIE;
  MUM_SUSPECTS = "Mum puts her chopsticks down. She looks at you for a long time: at your hands, your face, the way you're sitting.\n\n'Mika,' she says, very quietly. 'Who is this girl?'";
  $M.MUM_SUSPECTS = MUM_SUSPECTS;
  MUM_DOOR = "At nine Mum packs up the casserole dish and does her coat up wrong and has to start again. At the door she hugs Mika, and then, to your surprise, you.\n\n'Look after my Mika,' she says. 'And if you ever meet my {me}, tell him to call his mother.'";
  $M.MUM_DOOR = MUM_DOOR;
  MUM_TRUTH = "'Mum,' you say. 'It's me.'\n\nShe laughs, and then she doesn't. You tell her: the café, the capsule, waking up. She doesn't believe a word. So you tell her about the summer you were seven and broke her favourite vase and hid the pieces in the rice cooker, which nobody knows but her and you.\n\nMum sits down very suddenly. Then she reaches across the table and takes your face in both hands and looks at it, all of it, for a long time.\n\n'You're still my baby,' she says at last. 'Whatever shape you come in.' And then, because she's Mum: 'You're eating properly? You look thin. Are you warm enough in that?'\n\nMika, across the table, is crying into her rice.";
  $M.MUM_TRUTH = MUM_TRUTH;
  MUM_KEPT = "You smile, and say you will, and close the door, and lean on it. Mika hugs you from behind.\n\n'You were amazing,' she says. 'She had NO idea.' She's quiet for a moment. 'Call her, though. Some day. As whoever you are by then.'";
  $M.MUM_KEPT = MUM_KEPT;
  MUM_HALF = "Mika launches into a story so outrageous (a flatmate from Osaka, a chopsticks teacher, a hoodie sale) that Mum laughs until she has to wipe her eyes, and lets it go.\n\nBut at the door she holds onto you a second too long, and says into your hair, so only you can hear: 'Call your mother, {girl}.'\n\nShe knows. Or she knows something. She goes down the stairs without looking back.";
  $M.MUM_HALF = MUM_HALF;
  MUM_MISSED = "Mika, at breakfast, doesn't look up. 'You missed it. Mum asked where my friend was. I said you had a shift.' She pushes a box across the table: hamburg steak, an egg on top, gone cold. 'She left you this. She made too much. She always makes too much for {me}.'";
  $M.MUM_MISSED = MUM_MISSED;
  END_MUM = $d(["told", "Mum rings every Sunday now. She calls you by your new name, most of the time, and by your old one when she's cross, and you find you don't mind either.", "knows", "Mum never asks. But a parcel comes in May, addressed to {girl}, care of Mika: a cardigan she knitted, exactly your size, and a note that says only: CALL.", "kept", "Mum still thinks {me} is terrible at answering the phone. Some day you'll ring her. You've got the number. You've had it all along."]);
  $M.END_MUM = END_MUM;
  SHOW_ASK = "Mika bursts into your room before your alarm goes off. 'Emergency. Our spring show is on Thursday, and one of the models has the flu, and you're the same size, and Ms. Kanzaki says you have \"a presence\", and please, PLEASE, {girl}. Thursday. Six o'clock. You just have to walk up and down. In heels. In front of people.'";
  $M.SHOW_ASK = SHOW_ASK;
  SHOW_BACKSTAGE = "Backstage at Petal Boutique is a stockroom with a mirror and six women in their underwear shouting about hairspray. Ms. Kanzaki zips you into a white spring dress scattered with cherry blossoms, sits you down, does something brutal to your eyebrows and puts you in heels.\n\nThrough the curtain, the shop is full: folding chairs, a strip of white carpet down the middle, phones up. Mika squeezes your hand. 'Shoulders back. Eyes on the far wall. Never look down.' The music starts. Somebody pushes you.";
  $M.SHOW_BACKSTAGE = SHOW_BACKSTAGE;
  SHOW_WALK = "You walk. Heel first, small steps, all the way down the white carpet, with the whole room watching your feet.";
  $M.SHOW_WALK = SHOW_WALK;
  SHOW_WALK_OK = "And you glide. Actually glide. Someone at the front says 'ooh'.";
  $M.SHOW_WALK_OK = SHOW_WALK_OK;
  SHOW_WALK_BAD = "Halfway down, your ankle goes sideways. You don't fall. You do a thing that is not quite walking for three steps, and recover, and keep going, scarlet.";
  $M.SHOW_WALK_BAD = SHOW_WALK_BAD;
  SHOW_TURN = "At the end of the carpet: the turn. Stop, hip, look, turn. Every phone in the room is pointing at you.";
  $M.SHOW_TURN = SHOW_TURN;
  SHOW_TURN_OK = "You stop, and hold it, and look right down the lens of the nearest phone, and turn like you've done it all your life.";
  $M.SHOW_TURN_OK = SHOW_TURN_OK;
  SHOW_TURN_BAD = "You stop. You freeze. For one endless second you forget what you are for. At the back, Mika mouths BREATHE, and you do, and turn, late.";
  $M.SHOW_TURN_BAD = SHOW_TURN_BAD;
  SHOW_FINALE = "The finale: everyone out together, one last time. You've got a moment at the front, alone. What do you do with it?";
  $M.SHOW_FINALE = SHOW_FINALE;
  SHOW_RESULT = ["Afterwards Ms. Kanzaki says, 'Well. You were very brave,' which is the worst thing anyone has ever said to you. Mika hugs you anyway.", "Afterwards Ms. Kanzaki says, 'Not bad, for a first time.' Mika says, 'NOT BAD? She was GREAT,' loud enough for the whole shop.", "Afterwards there's applause that goes on a bit longer than it needs to. Ms. Kanzaki says, 'You have a presence. I said so.' Mika is telling strangers you're her sister.", "Afterwards the shop goes properly wild. Ms. Kanzaki presses an envelope into your hand and says, 'Again. Autumn. I insist.' Mika cries all down her face, and doesn't care, and neither do you."];
  $M.SHOW_RESULT = SHOW_RESULT;
  SHOW_MISSED = "Mika comes home late, in a dress two sizes too small for her, with her feet in her hands. 'I had to walk it MYSELF,' she says, and goes to bed without saying goodnight.";
  $M.SHOW_MISSED = SHOW_MISSED;
  CONTEST_ASK = "Kenji is vibrating. 'Starfall cosplay contest. Galaxy Arcade. Saturday, two o'clock. I'm going as Sir Aldric, Seren's knight. I've made the armour. Out of yoga mats.' He takes a breath. 'Every Aldric needs a Seren. Would you... I mean, you'd be... would you be my Seren?'";
  $M.CONTEST_ASK = CONTEST_ASK;
  CONTEST_START = "Galaxy Arcade has cleared the floor in front of the crane machines and put up a stage made of drinks crates. There are eleven Serens, six Aldrics, a Pastel Comet, and a man dressed as the final boss who won't stop doing the laugh. The judge is Goro from Second Chance, in a wizard hat, with a clipboard.";
  $M.CONTEST_START = CONTEST_START;
  CONTEST_KENJI = "Kenji is in yoga-mat armour painted silver, holding a sword made from a curtain pole. When he sees you he forgets to breathe, and then remembers, very loudly.";
  $M.CONTEST_KENJI = CONTEST_KENJI;
  CONTEST_NO_COSTUME = "Kenji looks at what you're wearing. 'Oh,' he says. 'You... came as a civilian. That's. Okay! Civilians are canon.' It is not okay. He rallies, though, and holds out his arm.";
  $M.CONTEST_NO_COSTUME = CONTEST_NO_COSTUME;
  CONTEST_OTHER = new $S(["d_bunny", "t_bandeau_cow", "t_airline", "t_knights", "t_lacy", "d_alice", "t_snow"]);
  $M.CONTEST_OTHER = CONTEST_OTHER;
  CONTEST_WRONG_GAME = "He takes in the costume. 'That's... not Seren,' he says. 'That's not even Starfall.' He thinks about it. 'Crossover event,' he decides, and cheers up at once. 'Those are canon. Mostly.'";
  $M.CONTEST_WRONG_GAME = CONTEST_WRONG_GAME;
  CONTEST_POSE = "Your turn on the crates. The music is the Starfall title theme. Strike Seren's pose: the staff raised, the chin up, the cape doing something heroic.";
  $M.CONTEST_POSE = CONTEST_POSE;
  CONTEST_POSE_OK = "You nail it. Somebody at the back actually gasps. Goro writes something and underlines it twice.";
  $M.CONTEST_POSE_OK = CONTEST_POSE_OK;
  CONTEST_POSE_BAD = "You raise the staff and the tiara slides over one eye. You hold the pose anyway, half blind, with dignity. Mostly.";
  $M.CONTEST_POSE_BAD = CONTEST_POSE_BAD;
  CONTEST_LINE = "Now the line. Seren's line, the one from the end of the Moonveil raid. Everybody in the room knows it.";
  $M.CONTEST_LINE = CONTEST_LINE;
  CONTEST_LINE_OK = "'By moonlight I mend, by starlight I stand: none fall while I am here!' You say it to the back of the room, and the back of the room says it with you.";
  $M.CONTEST_LINE_OK = CONTEST_LINE_OK;
  CONTEST_LINE_BAD = "'By moonlight I... mend, by... star... none fall?' Eleven other Serens mouth the rest at you, kindly.";
  $M.CONTEST_LINE_BAD = CONTEST_LINE_BAD;
  CONTEST_RESULT = $d(["first", "Goro takes his hat off, which is apparently a big deal. 'FIRST PRIZE,' he says. 'Seren. Obviously.' You win ¥10,000 in arcade vouchers that turn out to be spendable as money, and the room cheers, and the final boss does the laugh, respectfully.", "second", "Second prize: ¥3,000, a certificate and a handshake from the wizard. The Seren who wins first prize is nine years old, and you can't even be cross.", "none", "No prize. Goro gives you a sticker that says ENTHUSIASM and means it."]);
  $M.CONTEST_RESULT = CONTEST_RESULT;
  CONTEST_KENJI_AFTER = $d(["first", "Kenji picks you up off the floor and spins you round, armour and all, and puts you down, and goes bright red, and says, 'Sorry. Sorry. That was in character. Aldric would do that.' Aldric would not do that.", "second", "Kenji is beside himself anyway. 'SECOND! Out of ELEVEN Serens!' He's already planning next year's armour.", "none", "Kenji doesn't care at all. 'That,' he says, 'was the best afternoon of my life, and I've done the Moonveil raid forty times.'"]);
  $M.CONTEST_KENJI_AFTER = CONTEST_KENJI_AFTER;
  CONTEST_KNOWS_LINE = "Kenji looks at you oddly afterwards. 'You knew the line. EXACTLY. Nobody knows it exactly. Except me, and...' He doesn't finish.";
  $M.CONTEST_KNOWS_LINE = CONTEST_KNOWS_LINE;
  CONTEST_SOLO = "Kenji is here, as Sir Aldric, with a Seren who isn't you: a girl from his guild who keeps checking her phone. When he sees you in the line-up he waves both arms.";
  $M.CONTEST_SOLO = CONTEST_SOLO;
  CONTEST_MISSED = "Kenji messages at four: a photo of himself in yoga-mat armour, alone on a stage made of drinks crates. 'Came fourth,' it says. 'Out of four. It's fine.' It isn't fine.";
  $M.CONTEST_MISSED = CONTEST_MISSED;
  JEALOUS = $d(["kenji", "Kenji's been waiting for you, and he's trying very hard to look like he hasn't. 'I saw you,' he says. 'With {other}.' He studies his shoes. 'Which is fine! Free country. I just. I thought... Are you two...?'", "yui", "Yui won't quite look at you. 'Someone said you kissed {other},' she says, very small. 'Is it true?' She's holding her book against her chest like a shield. 'I thought... never mind what I thought.'", "ren", "'So. You and {other}.' Ren's smile is there, but it doesn't get as far as his eyes. 'I'm not the jealous type. I'm just asking. Where do I stand?'", "natsuki", "Natsuki is waiting with her arms folded. 'You and {other}. Everyone's talking.' Her jaw's tight. 'Just tell me straight. I hate guessing.'", "aya", "'Babe.' Aya's voice is dangerously sweet. 'A little bird says you've been kissing {other}. Which is FINE. Totally fine. I'd just like to know if I'm a hobby.'"]);
  $M.JEALOUS = JEALOUS;
  JEALOUS_CHOSEN = $d(["kenji", "Kenji's whole face changes. 'Really? Me? Over...' He laughs, a bit wildly. 'Okay. Okay! Yes. Good. Me.'", "yui", "Yui lowers the book. Her eyes are wet and she's smiling. 'You mean it?' You do. She takes your hand and doesn't let go.", "ren", "Ren lets out a breath. 'Good,' he says, and then, quieter, 'Good. Because I'd hate to be wrong about you.'", "natsuki", "Natsuki nods once, hard. 'Good. Okay. Good.' Then she kisses you, fast, like she's claiming something.", "aya", "Aya's sweet voice drops away. 'Oh,' she says, real for once. 'Okay. I'm keeping you, then.'"]);
  $M.JEALOUS_CHOSEN = JEALOUS_CHOSEN;
  JEALOUS_LEFT = $d(["kenji", "Kenji nods too many times. 'Right. Yeah. No, that makes sense. {other}'s great.' He smiles, and it's the bravest thing you've ever seen him do. 'Still friends? Raid Thursday?'", "yui", "Yui nods, and nods, and says, 'Thank you for telling me,' very politely, and walks away very fast, and you hear her start crying round the corner.", "ren", "Ren nods slowly. 'Fair enough. Thanks for being straight with me.' He means it. It still stings, you can tell.", "natsuki", "Natsuki's mouth goes thin. 'Fine.' She turns and runs. Literally runs: three laps of the park, flat out.", "aya", "'Well,' says Aya, brightly, 'their loss is... no, wait, it's my loss.' She laughs. It doesn't quite work."]);
  $M.JEALOUS_LEFT = JEALOUS_LEFT;
  JEALOUS_BOTH = "'I like you both,' you say. 'I don't know yet. I'm sorry. This is all... new.' {who} looks at you for a long moment. 'At least you're honest,' {who} says, eventually. 'Don't take too long.'";
  $M.JEALOUS_BOTH = JEALOUS_BOTH;
  JEALOUS_LIE = "'It didn't mean anything,' you say. {who} looks relieved. You feel sick. And news, you know, travels.";
  $M.JEALOUS_LIE = JEALOUS_LIE;
  JEALOUS_HEARD = $d(["kenji", "Kenji doesn't say hello. 'You told {rival} I didn't mean anything. I heard.' He takes his headphones off, which he never does. 'That sucked, {girl}.'", "yui", "Yui looks at you with red eyes. 'I heard what you told {rival}. About me.' She doesn't say anything else. She doesn't have to.", "ren", "'Heard you told {rival} I was nothing,' Ren says, lightly. Too lightly. 'Noted.'", "natsuki", "Natsuki won't look at you. 'Didn't mean anything, huh. {rival} told me. Cool. Cool cool cool.'", "aya", "'A hobby, then,' says Aya, not sweetly at all. '{rival} told me. Good to know where I stand, babe.'", "chosen", "{who} doesn't say hello. 'You told {rival} it was them,' {who} says. 'I heard. It's fine. It's FINE.' It is not fine."]);
  $M.JEALOUS_HEARD = JEALOUS_HEARD;
  KURODA_GRANT = "THE PROFESSOR\n\nKuroda listens to the whole legend with his eyes shut. When you get to the machine in the alley, he opens them.\n\n'A vending machine,' he says. 'Of course. Even folklore has gone cashless.' He takes out his wallet and counts five thousand yen onto the lab bench, note by note. 'A research grant. For the data. You will tell me EVERYTHING: the colour of the light, the noise of the handle, whether it takes coins.'\n\nHe taps his phone. 'And I have checked the forecast, since nobody else in this story seems to have thought of it. {when}'";
  $M.KURODA_GRANT = KURODA_GRANT;
  KURODA_BLUE = "THE BLUE CAPSULE\n\nKuroda holds the blue capsule up to the window with tweezers for a full minute. Then, very carefully, he gives it back.\n\n'I could analyse it,' he says. 'And it would be gone, and I'd have a printout with a leaf on it, and you'd have nothing. No.' He sits down on a lab stool, which creaks.\n\n'Chemistry can tell you what's in a thing. It cannot tell you what to do with it. That part is yours.' He polishes his glasses, which don't need it. 'For what it's worth: the student who sat in my lectures last year never once looked me in the eye. You do. Whichever way you go on the twenty-sixth, take that with you.'";
  $M.KURODA_BLUE = KURODA_BLUE;
  BOW_REACT = $d(["mika", "Bows! Bow in your hair, bow round your neck, bow on your skirt, bow on your... {girl}, you're a PRESENT. Who are you for? Tell me. TELL me.", "yui", "You look like a ribbon shop exploded, in the best way. Can I retie the one at your neck? It's a tiny bit wonky. ...There.", "kenji", "Four bows. I counted. That's... that's a costume. That's a whole character. You've got a whole build going.", "ren", "Pink bows, head to toe? You look like something I'm not allowed to unwrap till my birthday.", "natsuki", "How many bows is that? Four? You'd never make it round the track. You'd lift off. ...It's cute, though. Fine.", "aya", "Coordinated. Thematic. A BOW ON THE NECK. Babe, I'm going to need a minute. I'm going to need a photo and then a minute."]);
  $M.BOW_REACT = BOW_REACT;
  HEART_REACT = $d(["mika", "Hearts! Hearts on your shirt, hearts on your skirt, hearts in your EARS. You're a valentine. I'm taking a photo. Hold still.", "yui", "You're all hearts today! It's so cute I can't look straight at it. ...Can I borrow the earrings sometime?", "kenji", "That's... a lot of hearts. It's a theme. It's a good theme. I'm going to stop talking now.", "ren", "Heart, heart, heart. Did you plan that? You planned that. It's working.", "natsuki", "Matching hearts, top to bottom to earrings? That's commitment. Respect.", "aya", "Babe. A theme. Head to toe. THIS is what I've been trying to teach you. I could cry."]);
  $M.HEART_REACT = HEART_REACT;
  PEARL_REACT = $d(["ren", "Ren stops halfway through a sentence. 'Black dress. Pearls.' He swallows. 'That's not fair. You know that's not fair.'", "aya", "Pearls with the little black dress. Babe. That's not an outfit, that's a STATEMENT. A quiet one. The best kind.", "yui", "You look like the heroine on the cover of a book I'd buy twice. One to read and one to keep nice.", "kenji", "You look like... like a spy. In a good way. A classy spy. Who could definitely beat me up.", "natsuki", "Pearls? PEARLS? Who are you, someone's rich aunt? ...It looks really good. Shut up.", "mika", "Mum's going to see a photo of this and faint. Classy! My sister is CLASSY!"]);
  $M.PEARL_REACT = PEARL_REACT;
  RED_REACT = $d(["aya", "Red dress, red heels, red lip, rubies. Babe. Babe. You listened. You actually LISTENED. Nobody listens.", "ren", "Ren looks at you for a long moment. 'Somebody,' he says, 'is going to have a very good evening.' He doesn't say who.", "kenji", "Kenji opens his mouth. Nothing comes out. He closes it. He gives you a thumbs up, very slowly, and walks into a door.", "yui", "Oh. Oh my. You look like a movie star. A dangerous one. I need to sit down.", "natsuki", "Okay. Okay. Red. Everywhere. You're like a fire alarm. ...Nobody's going to miss you, that's for sure.", "mika", "RED! All the red! Where are you GOING? Can I come? No. Don't tell me. Just have fun!"]);
  $M.RED_REACT = RED_REACT;
  TEAM_REACT = $d(["natsuki", "Natsuki looks you up and down. Tank, track pants, proper running shoes, sweatband. 'Okay,' she says, and her voice does something odd. 'Okay. You're on my team now.'", "kenji", "You look like you're about to win a race. Or a fight. Are you going to fight someone? Please don't fight me.", "ren", "Matching kit. Nice. Want a game sometime? I'll go easy on you. I won't.", "yui", "You look so healthy! I'm going to eat a pudding about it.", "aya", "Sporty. Head to toe. It's not MY thing, but babe, you're doing it properly, and properly is always hot.", "mika", "Are you going running? You? On purpose? Who even ARE you? ...You look great, though!"]);
  $M.TEAM_REACT = TEAM_REACT;
  DENIM_REACT = $d(["kenji", "Denim jacket, denim skirt, high-tops. That's... that's so cool. You look like the main character in a band anime. I'd watch it. I'd watch all of it.", "ren", "Double denim. Brave. Usually a crime. On you, it's a style.", "aya", "Double denim with black studs and high-tops. Okay, I see you. That's a look and you KNOW it's a look.", "yui", "You look like you'd know all the good cafés. And all the good bands. I don't know any bands.", "natsuki", "Okay, that's actually cool. Like, actually. Don't let it go to your head.", "mika", "Double denim! Very brave! Very cool! Very 'big sister wants to borrow that jacket'!"]);
  $M.DENIM_REACT = DENIM_REACT;
  WEDDING_REACT = $d(["mika", "Mika opens her mouth. Shuts it. Opens it. 'Who is it. WHO IS IT. When did this happen? Why am I not holding a bouquet? {girl}, you've been a girl for FIVE MINUTES!'", "yui", "Yui's hands go to her mouth. The dress, the veil, the little satin shoes. 'It's the last chapter,' she whispers. 'You're wearing the last chapter.' She has to borrow your lace cuff to dry her eyes.", "kenji", "'Is this a quest?' Kenji says faintly. 'Did I accept something? I click through dialogue, {girl}. I always click through dialogue.'", "ren", "Ren straightens his collar without seeming to notice he's doing it. 'I'd have worn a tie,' he says. Then, quieter: 'I'd have worn anything you asked.'", "natsuki", "'Nope,' says Natsuki, and turns round, and walks ten steps, and comes back. 'You can't just WEAR that. People have to sit down first.' She's bright red. 'You look... okay, you look amazing. Who are we beating up?'", "aya", "Babe. There's a veil. There's a train. There is no groom, no cake, no reason. It's the most powerful thing I've ever seen anyone do.", "chouchou", "Honey! The whole cake AND the little figure on top! If there's no party, I'm throwing one. Sit. SIT.", "kanzaki", "Ivory. Not white. The veil the right length, the shoes the right satin. Hm. Whoever it is doesn't deserve you. If it's nobody, better still."]);
  $M.WEDDING_REACT = WEDDING_REACT;
  COW_REACT = $d(["natsuki", "Natsuki gets as far as 'Are those H-' and then she's on the floor. She's actually on the floor. 'HORNS,' she wheezes. 'You've got little HORNS.' It's a full minute before she can stand. 'Best day of my life. Wear it to the track. Please.'", "kenji", "Kenji looks at the ears. The horns. The spots. He looks at the ceiling for some time. 'I'm lactose intolerant,' he says at last, to nobody.", "yui", "Oh! You're a cow! You're such a pretty cow! ...Was that a nice thing to say? I meant it as a very nice thing to say.", "ren", "'I've thought of nine jokes,' says Ren, 'and I respect you too much to make any of them.' A pause. 'Moo-ving on.' He looks ashamed at once.", "aya", "Cow print is in. Cow print is very in. Babe, I meant a BAG. I meant a cow print BAG.", "mika", "My little sister is a COW. Say moo. Say it once, and I'll never ask again. ...SHE SAID IT! I'm going to ask again tomorrow.", "chouchou", "Holstein day! Why have we never had a Holstein day? Honey, you're a genius. The milkshakes alone!", "kanzaki", "I have dressed this town for thirty years, and today a cow walked into it. Well. The spots are evenly placed."]);
  $M.COW_REACT = COW_REACT;
  BUNNY_REACT = $d(["ren", "Ren, who always has a line, hasn't got a line. He looks at the ears, and the bow tie, and then very firmly at your eyes. 'Good evening,' he says. It's broad daylight.", "kenji", "Kenji's glasses fog up. 'I need to update my drivers,' he says, and goes and stands facing a wall.", "yui", "Yui makes a very small sound. 'There's a TAIL,' she says. 'It's so fluffy. I'm looking at the tail. I'm only looking at the tail.'", "natsuki", "Where do you even keep your KEYS in that? ...Aren't you cold? You've got to be cold. I'm cold just looking. I mean I'm NOT looking.", "aya", "Satin, cuffs, collar, ears. You didn't do it halfway. Nobody has ever been able to pull that off in daylight, and here you are, pulling. Shoulders BACK, babe.", "mika", "Okay. Okay! You're a grown-up! I'm a cool sister! I'm FINE! ...There's a cardigan in my bag. There's a coat. There's a blanket. Choose one.", "chouchou", "Honey, this is a MAID café, and I have never been so tempted to change the sign.", "kanzaki", "The boning's good. The satin's good. You're wearing it as if you'd a right to, and that's the part I can't sell. Mind the draught."]);
  $M.BUNNY_REACT = BUNNY_REACT;
  AIRLINE_REACT = $d(["mika", "Oh! I wanted to be one! When I was six! I used to make you sit in the laundry basket and bring you juice! ...Do the arms. Do the exits. Oh, you're PERFECT.", "kenji", "You look like you know where all the exits are. I've never felt this safe. Is there a... do I get peanuts?", "ren", "'Excuse me, miss,' says Ren. 'Is this the flight to somewhere with you on it?' He winces. 'It sounded better in my head.'", "yui", "You look like an old film! One where they meet at the airport, in the rain, and nobody says what they mean until the propellers start!", "natsuki", "Are we going somewhere? You look like you're about to tell me to put my seat up. ...My seat's up. Okay? It's up.", "aya", "1963, head to toe, and the BAG. Vintage, matching, and the hat's at the right angle. Babe. First class."]);
  $M.AIRLINE_REACT = AIRLINE_REACT;
  KNIGHTS_REACT = $d(["kenji", "That's JULIET STARLING. San Romero Knights! Leg warmers and everything! I've finished that game six times! Where's the... no. No chainsaw. That's fine. That's probably safest. Can I be the head? On your belt? He's her boyfriend, he's just a... I'll stop.", "natsuki", "Cheer squad, huh? You any good? Do a cartwheel. ...Okay, do NOT do a cartwheel in that skirt. But come and yell at my race.", "aya", "Primary colours, babe. ALL of them. You look like a flag for a country where everyone's happy. I'd move there.", "mika", "Give me a G! Give me an I! Give me a... how do you spell 'sister'? GOOOO {girl}!", "yui", "You look so cheerful! I feel as if I could pass anything. Could you stand outside my exam?", "ren", "The tennis club has never had a cheerleader. We've been losing. I'm just putting two facts next to each other."]);
  $M.KNIGHTS_REACT = KNIGHTS_REACT;
  ROSALIND_REACT = $d(["aya", "Nothing matches, so everything does. Off the shoulder, tiers, stripes, warmers, and a ROSE. That's chaos with a plan, babe. I couldn't have done it. I'm a little bit in love.", "kenji", "You're ROSALIND! Nobody does Rosalind! Everyone does Juliet! She drives the bus! She can't drive! She drives the BUS!", "yui", "You look like the heroine's little sister who turns out to be the most interesting one. They should write her a book.", "ren", "I don't know where to look first. I mean that as praise. It's like a good party.", "natsuki", "Did you get dressed in a moving car? ...It's cool. I don't know why it's cool. It shouldn't be cool.", "mika", "You got that out of MY wardrobe? No? I don't own that? Then who raised you? ...I did. Oh, I did SO well."]);
  $M.ROSALIND_REACT = ROSALIND_REACT;
  SNOW_REACT = $d(["mika", "Is that my RIBBON? That's my ribbon! I wore it to be Snow White in the school play! I was six! You were a mushroom! Oh, {girl}, you've been PROMOTED!", "yui", "Oh! Are you... you are! I always thought she ought to have had more lines. And a better plan than sleeping. What would you like to say? I'll write it down.", "ren", "'I'm told there's a part for me in this one,' says Ren, 'but she has to be asleep for it, and I'd sooner you were awake and said yes.' He goes pink. 'That came out better than I meant it to.'", "kenji", "Seven people in your party and not ONE healer. That's why it goes wrong. I'd have rolled a cleric. I'd have checked the apple.", "natsuki", "You let a stranger in, ate what she gave you, and passed out? Three times? ...I'm walking you home. Every day. Starting now.", "aya", "Red, blue and yellow, and it doesn't look like a box of crayons. Do you know how HARD that is? The mirror can shut up, babe. I'm telling you. It's you.", "chouchou", "Honey, the cats want to know if they're the dwarfs now. I've told them yes. That one's already Grumpy.", "kanzaki", "Primary colours are for flags and children. And now, it seems, for you. Hm. I asked my own mirror this morning. I shan't be asking it again today."]);
  $M.SNOW_REACT = SNOW_REACT;
  SET_TALK = [["hearts", HEART_SET, HEART_REACT, "All those hearts! Somebody's in a good mood."], ["bows", BOW_SET, BOW_REACT, "So many bows! Is it your birthday?"], ["pearls", PEARL_SET, PEARL_REACT, "Pearls and a black dress. Very elegant!"], ["red", RED_SET, RED_REACT, "Wow. That's a lot of red. In the best way."], ["team", TEAM_SET, TEAM_REACT, "All matching! Off for a run?"], ["denim", DENIM_SET, DENIM_REACT, "Double denim! That's a brave look. It works."], ["wedding", WEDDING_SET, WEDDING_REACT, "A wedding! Congratulations! Who's the lucky one?"], ["cow", COW_SET, COW_REACT, "Well, moo to you too!"], ["bunny", BUNNY_SET, BUNNY_REACT, "Ears and all! Is there a party?"], ["airline", AIRLINE_SET, AIRLINE_REACT, "Very smart! Where are we flying?"], ["knights", KNIGHTS_SET, KNIGHTS_REACT, "Go, team! Which team?"], ["rosalind", ROSALIND_SET, ROSALIND_REACT, "What a lot of outfit! I like it."], ["snow", SNOW_SET, SNOW_REACT, "Snow White! Mind the apples."]];
  $M.SET_TALK = SET_TALK;
  SET_FAVE = $d(["hearts", "yui", "bows", "mika", "pearls", "ren", "red", "aya", "team", "natsuki", "denim", "kenji", "wedding", "yui", "cow", "natsuki", "bunny", "ren", "airline", "mika", "knights", "kenji", "rosalind", "aya", "snow", "ren"]);
  $M.SET_FAVE = SET_FAVE;
  { const $1226 = 2, $1227 = 5;
    SET_LOVE = $1226;
    SET_FAVE_LOVE = $1227;
  }
  $M.SET_LOVE = SET_LOVE;
  $M.SET_FAVE_LOVE = SET_FAVE_LOVE;
  ITEM_LOVE = $d([["kenji", "d_princess"], 6, ["kenji", "d_healer"], 5, ["kenji", "h_tiara"], 2, ["yui", "d_magical"], 6, ["ren", "k_boldlip"], 2, ["ren", "k_glam"], 2, ["yui", "k_glam"], 2, ["aya", "k_glam"], 3, ["aya", "k_boldlip"], 2, ["kenji", "k_boldlip"], 2, ["yui", "d_wedding"], 3, ["ren", "d_wedding"], 3, ["ren", "d_bunny"], 2, ["natsuki", "t_tee_poop"], 2, ["kenji", "t_knights"], 3, ["kenji", "t_lacy"], 3, ["kenji", "h_bunnyears"], 2, ["yui", "d_alice"], 5, ["mika", "d_alice"], 2, ["ren", "t_snow"], 2]);
  $M.ITEM_LOVE = ITEM_LOVE;
  REACT = $d(["kenji", ["You look... wow. I mean. Comfortable. You look comfortable. I like... comfortable.", "That's a cool outfit. I mean, I don't know outfits. It's cool.", "Hi.", "Uh. That's... a lot of... I'm going to look at the floor now."], "ren", ["Now that's a look. You've got taste.", "Nice. That suits you.", "Hey.", "Interesting choice. Bold. Not sure it's you."], "yui", ["Oh, that's so pretty! Where did you get it?", "You look nice today.", "Hello!", "Oh! That's... very... confident. You're braver than me."], "natsuki", ["Now THAT you can move in. Respect.", "Not bad. You look like you could run in that.", "Yo.", "How do you even walk in all that frill?"], "aya", ["OH. Turn around. YES. Who are you? I'm obsessed.", "Cute. Good. I approve.", "Mm. Safe.", "Babe. Babe, no."], "mika", ["Look at you! LOOK at you! My sister is so PRETTY!", "Ooh, cute! You're getting good at this!", "That's nice, {girl}.", "...Is that what you're wearing? Out? To other people?"], "chouchou", ["Honey, you're a VISION. A cupcake. A tiny cake!", "Sweet! Very sweet!", "Mm, a little plain, honey.", "Honey. Honey, no."], "kanzaki", ["Hm. You'll do. You'll more than do.", "Acceptable.", "Mm.", "Please stand further from the window."]]);
  $M.REACT = REACT;
  ODD = [["wedding", new $S(["d_wedding"])], ["cow", new $S(["t_bandeau_cow", "s_micro_cow"])], ["bunny", new $S(["d_bunny"])], ["alice", new $S(["d_alice"])], ["snow", new $S(["t_snow"])]];
  $M.ODD = ODD;
  odd_look = (wear) => {
    let worn;
    worn = new $S(wear.values());
    return (($1228) => {
      let key, pieces;
      for (const $1229 of $1228) {
        const $1230 = $u($1229);
        key = $1230[0];
        pieces = $1230[1];
        if (!($T($bits("&", pieces, worn)))) continue;
        return key;
      }
      return null;
    })(ODD);
  };
  $M.odd_look = odd_look;
  ODD_REACT = $d(["wedding", $d(["kuroda", "Professor Kuroda looks at you over his glasses. 'Lace sleeves in a laboratory,' he says. 'There are Bunsen burners, young lady. Congratulations. Roll them up.'", "ishida", "I can't excuse you from the reading for a honeymoon. I've checked. It's come up before.", "nurse", "Sit down, dear. Cold feet? It's always cold feet. I've a hot-water bottle, and I've heard everything.", "tanaka", "Mr. Tanaka bows, very low. 'On behalf of SunnyMart,' he says, and gives you a hot towel, two pairs of chopsticks, and a look of great emotion.", "hino", "Off you go and sit by the window, love, and I'll bring something that doesn't drip. Omurice is OUT. Who is he? Is he late? They're always late.", "chouchou", "A BRIDE! Honey, you can't serve parfait in that. You could be CARRIED in that. Who's carrying you?", "kanzaki", "That is a real one. Hand-finished, and somebody let it go. Stand up straight in it. It's been waiting.", "goro", "There she goes! Fourth time that dress has been out of my shop, and the first time anyone's worn it to go back INTO my shop.", "kiki", "OH MY GOSH are you getting MARRIED? Do you need a garter? A tiara? Something blue? I've got SO much blue!", "sato", "I married in one like that. Forty-six years. Here's my advice, and it's free: separate blankets.", "momo", "Nobody told me about a cake! I could have done three tiers! I can do one by four o'clock. Say yes. Don't move.", "student", "The student looks up from his book, looks at the dress, checks the spine of the book as if it might be responsible, and goes on reading.", "student2", "Is this for the film club? It's for the film club, isn't it? Where's the camera? Am I in it?", "salaryman", "The salaryman looks at his watch. He looks at you. 'Run,' he says, with real feeling. 'I mean: best wishes.'", "granny", "Oh, a bride! It's good luck to see a bride. The dog's going to sneeze on your train, dear. There. That's good luck too.", "lantern", "For the bride, half price. Write both your names on it. ...Just the one name? Then write it twice."]), "cow", $d(["kuroda", "The professor studies your spots. 'Every Holstein's pattern is unique,' he says. 'Like a fingerprint. I mention it only because you'd be very easy to identify.'", "ishida", "Dr. Ishida takes his glasses off, cleans them, and puts them back on. You're still a cow. 'Page forty,' he says.", "nurse", "Plenty of calcium, dear? ...Yes. Well. I can see that's in hand. Aren't your knees cold?", "tanaka", "Dairy is in the back, on the left. ...I beg your pardon. That was a REFLEX.", "hino", "The special's beef curry. ...Oh, love. Oh, no. Have the fish.", "chouchou", "Moo-moe kyun! No? We'll workshop it. Never take off the horns.", "kanzaki", "I sell silk. I sell cashmere. I've nothing at all to say to a cow. ...The headband is straight, at least.", "goro", "You're WEARING it! That came in a box marked 'farm, misc.' I've had it two years. I'd started to think it was for an actual cow.", "kiki", "MOOOO! The ears are from HERE! I've got the ears on too! I haven't. I'm going to put them on RIGHT NOW!", "sato", "My father kept six. You've a kinder face than Hanako, and she was the best of them.", "momo", "Every latte this morning has been about you, I think. Oat or... no. I won't ask. It feels rude.", "student", "The student looks at you, writes 'cow' in the margin of his book, and underlines it.", "student2", "Is it a protest? I'll sign. Is it FOR cows or against them? I'll sign either way.", "salaryman", "The salaryman stops. 'Is it,' he says slowly, 'a promotion for cheese?' He seems to need it to be a promotion for cheese.", "granny", "The very old dog looks at you for a long time, and lies down. 'He used to work with cattle,' the old lady explains. 'He thinks he's on duty.'", "lantern", "The year of the ox isn't for a while yet, miss. But you're ahead of the queue."]), "bunny", $d(["kuroda", "Professor Kuroda holds out a lab coat without turning round. 'Safety,' he says, 'covers the legs. Buttons to the bottom, please.'", "ishida", "Dr. Ishida finds something of enormous interest on the ceiling, and lectures to it.", "nurse", "You'll catch your death. Blanket. I don't care what it does to the look. Blanket, and then you can tell me who dared you.", "tanaka", "Mr. Tanaka goes the colour of a pickled plum. 'WELCOME TO SUNNYMART,' he says, at twice the usual volume, to the bread.", "hino", "You'll not carry hot soup dressed like that in MY diner. Get an apron on. Get two.", "chouchou", "The ears, the cuffs, the TAIL! Honey, you're the wrong animal for this café and I don't care. Cats, look! Look and LEARN!", "kanzaki", "Posture. Everything depends on posture. ...Yes. Like that. I wore one in Roppongi in 1984, and if you repeat it I'll deny it.", "goro", "I said no refunds on that one because I was sure it'd come straight back. And look. Look at you. I'm an idiot.", "kiki", "EARS! TAIL! EARS AND A TAIL! You're my favourite customer! You're my favourite ANYTHING!", "sato", "Support tights are on the second shelf, dear. And a nice thermal vest. I'm not judging. I'm a pharmacist.", "momo", "Are you... do you want the carrot cake? I'm so sorry. I panicked. It's a good carrot cake.", "student", "The student turns a page. Then he turns it back. He's holding the book upside down.", "student2", "Okay, you're the bravest person I've seen this term, and Takeda from drama came as a tree.", "salaryman", "The salaryman walks past, stops, walks backwards three steps, and bows. 'Long day,' he says, to himself, and goes on.", "granny", "What lovely ears! My husband had a magic act. The rabbit never looked half so nice, and it bit.", "lantern", "There's a rabbit in the moon, miss. I'd always wondered what it did on its days off."]), "alice", $d(["kuroda", "Professor Kuroda moves an unlabelled bottle out of your reach. 'You of all people,' he says, 'know better than to drink that.'", "ishida", "You're late. No, you're not. You're on time. I beg your pardon: I seem to have taken the rabbit's part.", "nurse", "Have you eaten anything with a label on it, dear? Drunk anything? Any taller than yesterday? Stand against the chart.", "tanaka", "Mr. Tanaka looks at you, and then, with growing alarm, at the little cakes by the till. 'They are ordinary size,' he says. 'They will KEEP you ordinary size. SunnyMart guarantees it.'", "hino", "That's a proper apron, that is. Frills, but a proper apron. You can come and wear it in my kitchen. Mushroom soup's on. Oh. ...Both sides are the same, love, I promise.", "chouchou", "An apron! A bow! And a PAW on the bow! Honey, you've come as Wonderland and my café at once. The cats are grinning. They've never done that before.", "kanzaki", "Pink, and a blue ruffle, and a white apron over the lot. It ought to be a disaster. The straps cross at the right place. I'm quite cross about it.", "goro", "You found it! It was at the back, down behind the wardrobe. I had to go in after it head first. I was gone an hour. It felt like a week.", "kiki", "ALICE! It's ALICE! Do you need a headband? A watch? A FLAMINGO? I haven't got a flamingo. I'm going to ORDER a flamingo!", "sato", "'This one makes you larger,' says old Mrs. Sato, touching a box, 'and this one makes you smaller. I'm joking, dear. They're both for hay fever.'", "momo", "Oh, it's a tea party! I do coffee. It's a coffee shop. Wait. Wait, I've got one teapot. Sit anywhere. Then we'll all move round one.", "student", "The student turns his book round to show you. There are no pictures in it, and no conversations. 'I know,' he says sadly.", "student2", "Was there a hole? Did you fall down it? Is it quicker than the bus?", "salaryman", "The salaryman has a waistcoat and a watch, and he's running. He sees you. He slows down. 'Please,' he says, 'don't follow me. It's only accounts.'", "granny", "I had that book when I was small, and the dog ate the Cheshire Cat. All but the last bit. He's been smiling ever since.", "lantern", "Write your wish small and it goes up big, miss. Or is it the other way round? You'd know."]), "snow", $d(["kuroda", "'Apple pips,' says Professor Kuroda, 'contain a compound that becomes cyanide. You'd need about two hundred, chewed. I only mention it. Nobody ever asks a chemist until afterwards.'", "ishida", "Dr. Ishida counts the people who've come in behind you. 'Only four,' he says. 'The rest of them are late, I take it.'", "nurse", "You're very pale, dear. Oh, it's the costume? Sit down anyway. Who did your bodice up? You've got to be able to BREATHE in it. That's how she got you the first time.", "tanaka", "Mr. Tanaka takes the apples off the counter, one by one, and puts out bananas. 'For your peace of mind,' he says, and bows.", "hino", "Cooking and cleaning for seven, and not one of them paid her a wage. You sit down. You're not washing up a thing today.", "chouchou", "Skin like snow, lips like roses, honey, and a skirt like custard! Stay for a song. Everyone helps with the washing-up when there's a song.", "kanzaki", "The lacing is real, at least. Pull it in and stand up. No one ever told her to stand up straight, and look what happened.", "goro", "It came with seven little hats. I sold the hats. I sold them to ONE MAN. I didn't ask.", "kiki", "You're a PRINCESS! Do birds land on you? Have you TRIED? Hold out your finger! Hold it out! ...Give it a minute!", "sato", "Somebody came in asking for a sleeping draught you could paint on fruit. I sold her cough sweets. You're welcome, dear.", "momo", "It's apple cake today. I baked it at six this morning and now I can't possibly... I'll have the first slice. Watch. See? It's fine! It's only cake!", "student", "The student yawns, looks at you, and stops yawning. 'A hundred years?' he says, with longing. You tell him that's the other one.", "student2", "Which dwarf would I be? Be honest. ...It's Dopey, isn't it. Everyone says Dopey.", "salaryman", "'Heigh,' says the salaryman, under his breath, shouldering his briefcase. He looks at his watch. He doesn't manage the 'ho'.", "granny", "The old lady takes an apple out of her bag, and sees your face, and laughs till the dog barks. 'It's a Fuji,' she says. 'From my sister's. Go on. I'm not that sort of old lady.'", "lantern", "I'd a customer ask for a lantern that tells you who's the fairest. I said, miss, that's a mirror. Mine only float."])]);
  $M.ODD_REACT = ODD_REACT;
  ODD_STREET = $d(["wedding", ["A taxi slows down beside you. 'Which church?' says the driver. You say there isn't one. He turns the meter off and sits there, thinking about his life.", "Two schoolgirls see you and scream. One throws the only thing she has, which is rice crackers.", "An old man takes off his hat to you, and holds it to his chest till you've gone by.", "Somebody starts clapping. Then the whole bus stop is clapping. You do a small bow. What else can you do?"], "cow", ["A small boy points. 'Mummy, COW.' 'Don't point, Taro,' says his mother, and then sees you, and points.", "A man on a milk float rings his bell at you, twice, as one professional to another.", "Somebody, somewhere behind you, says 'moo', very quietly. When you turn round, everyone's looking at their phones."], "bunny", ["A cyclist looks at you, and goes on looking, and cycles gently into a flower bed.", "A little girl hands you a carrot out of her mother's shopping. 'For later,' she says.", "Three office workers stop talking all at once. 'Is it a new café?' says one, at last, with hope.", "A pigeon lands by your foot, looks at your tail, and leaves. It's a long way to the next street."], "alice", ["A large white cat on a wall watches you go by. You look back, and there's only the wall. You're nearly sure it was smiling.", "'You're late!' calls a man at the bus stop, delighted, and then his bus goes without him.", "A small girl looks at you, and at the drain cover you're standing on. 'You're meant to go DOWN it,' she says, kindly."], "snow", ["An old woman with a basket says, 'Apple, dear?' The whole queue at the crossing says, 'NO!'", "A sparrow lands on your sleeve, thinks about it, and stays for half the street. You walk very carefully.", "A nursery class goes by on a rope. 'One, two, three, four, five, six, seven,' counts the last one, and looks up at you, amazed."]]);
  $M.ODD_STREET = ODD_STREET;
  ODD_CLASS = $d(["wedding", "Dr. Ishida stops mid-sentence. Forty people turn round. Your train takes up the aisle and most of row six. 'If anyone here knows of any just cause,' he says at last, 'it can wait till after the lecture.'", "cow", "Dr. Ishida looks at the spots. He looks at his notes, which are about supply and demand in the dairy industry. He puts the notes away. 'We'll do tea,' he says.", "bunny", "The room goes so quiet you can hear your ears. Dr. Ishida gives the whole lecture to the fire exit. Someone asks if this will be in the exam.", "alice", "Dr. Ishida looks at the apron, the bow, the paw. 'Begin at the beginning,' he tells himself, 'and when you come to the end, stop.' It's the clearest lecture he's given all week.", "snow", "Somebody has left an apple on Dr. Ishida's desk. He looks at you. He looks at the apple. He moves it, with a ruler, to the very edge, and begins."]);
  $M.ODD_CLASS = ODD_CLASS;
  ODD_MUM = $d(["wedding", "Mum can't stop looking at the dress. 'It's beautiful, dear. Is it... did I interrupt something?' She looks at Mika. Mika looks at the rice. 'Nobody tells me anything,' says Mum.", "cow", "Mum looks at your spots for some time. 'Is it for work?' she says, kindly. You say yes. It seems simplest. She gives you extra milk.", "bunny", "Mum looks at the bunny suit, and gets up, and fetches a blanket, and tucks it round you, and sits down again. 'There,' she says. 'Now. Where did you two meet?'", "alice", "'Oh, it's Alice!' says Mum. 'I read that to my two till it fell to bits. {me} used to get under the table for the tea party.' You remember the table. You say it sounds lovely.", "snow", "Mum cuts an apple into rabbits, the way she always has, and gets as far as your plate. She looks at the red laces. She eats the first one herself, quite solemnly. 'Perfectly safe,' she says, and gives you the rest."]);
  $M.ODD_MUM = ODD_MUM;
  ODD_BUY = $d(["d_wedding", "Goro folds it as if it were asleep. 'Worn once,' he says. 'Or nearly once. She changed her mind at the door, and came straight here, and bought a surfboard.'", "d_alice", "Goro looks in the apron pocket first. 'You never know,' he says, and finds a biscuit, and reads it carefully, and throws it away.", "t_snow", "Pull the laces evenly, mind, or you go round in circles. That's what the last one told me. She went round in circles.", "d_bunny", "Goro puts it in a bag, and puts the bag in another bag. 'Fancy dress,' he says loudly, to the empty shop.", "t_bandeau_cow", "You know that's... you know it's cow? All right. All right! I just like people to be sure.", "t_tee_poop", "Excellent choice. He's been smiling at me for a month. I'll miss him."]);
  $M.ODD_BUY = ODD_BUY;
  MAKEUP_NEXT = [["k_boldlip", 25], ["k_glam", 40]];
  $M.MAKEUP_NEXT = MAKEUP_NEXT;
  MAKEUP_NOT_YET = $d(["k_boldlip", "A red lip? Babe. That's a level-two face. We're not there yet.", "k_glam", "Full glam is for people I'd cry in front of. Give it time."]);
  $M.MAKEUP_NOT_YET = MAKEUP_NOT_YET;
  MAKEUP_TEACH = $d(["k_boldlip", "Aya sits you down, wipes everything off, and does just your mouth, very carefully, in a red the colour of a fire engine. 'Nothing else,' she says. 'Everything else is a whisper, so this can shout.' In the mirror you look like someone with opinions.", "k_glam", "It takes forty minutes. Aya does wings with the tip of her tongue between her teeth, and shimmer, and gloss, and stands back. 'Oh,' she says, quite quietly. 'Oh, I'm GOOD.' In the mirror you look like a magazine cover that has somewhere better to be."]);
  $M.MAKEUP_TEACH = MAKEUP_TEACH;
  ITEM_REACT = $d([["mika", "k_natural"], "Mika peers at you. 'Is that... mascara? Did Aya do it? It's so you. It's like you but turned UP.'", ["kenji", "k_boldlip"], "Kenji opens his mouth, looks at yours, and forgets what he was saying. Permanently.", ["ren", "k_boldlip"], "Ren's eyes drop to your mouth, and come back up, slowly. 'Red,' he says. 'Bold choice.' He doesn't sound like he minds.", ["natsuki", "k_boldlip"], "Natsuki stares. 'Is that LIPSTICK? Since when do you...' She stops. 'It's fine. It's good. Whatever. Stop looking at me.'", ["yui", "k_natural"], "Yui leans in. 'You're wearing a tiny bit of make-up. It's perfect. You look like a watercolour.'", ["yui", "k_glam"], "Yui's eyes go very round. 'You look like an idol. Like an actual idol. Can I... can I just look for a minute?'", ["ren", "k_glam"], "Ren looks at you for a long moment. 'Somebody's going to get their heart broken tonight,' he says. 'Please don't let it be me.'", ["aya", "k_glam"], "Aya sees her own work walking towards her and presses a hand to her chest. 'Look at my BABY.'", ["aya", "k_boldlip"], "'The lip!' Aya says. 'You did the lip yourself! And you didn't go over the line! I'm so proud.'", ["chouchou", "k_glam"], "Chouchou looks you over. 'Glam is not moe-moe, nya.' A pause. 'But it is very good. Table six, please.'", ["kenji", "d_princess"], "That's... that's Princess Seren. The Moonveil gown. Patch 3.2. Do you know how many times I've died keeping her alive? FOUR HUNDRED. ...Can I take a photo? For the guild. For science.", ["kenji", "d_healer"], "Healer robes. HEALER robes. Starfall. You play HEALER? Raid with me. Thursday. I'm not even asking. I'm begging.", ["kenji", "h_tiara"], "And the star tiara. You did the TIARA. Nobody does the tiara.", ["kenji", "h_catears"], "Cat ears. Okay. Okay. I'm fine. I'm totally fine. Why is it hot in here?", ["kenji", "d_magical"], "Is that Pastel Comet? Yui watches that. Everyone pretends they don't.", ["yui", "d_magical"], "PASTEL COMET! 'By the light of the falling star...' Oh no, I said that out loud. ...You look exactly like her.", ["yui", "h_catears"], "Ears! Can I... no. I won't. ...Can I?", ["mika", "d_princess"], "A PRINCESS. My little sister is an actual PRINCESS. Twirl. TWIRL.", ["aya", "d_princess"], "Babe. It's not a convention. ...Okay, fine, the gown's well made.", ["natsuki", "d_healer"], "Are you... a priest? A ghost? Is it a club thing?", ["ren", "d_princess"], "Did I miss a ball? Nobody invites me to balls.", ["aya", "t_plaid_blazer"], "Yellow plaid, head to toe? Babe. That's not an outfit, that's a whole personality. I'm obsessed.", ["aya", "t_bandeau_black"], "Bandeau. Bold. Approved. Don't lift your arms too fast.", ["kenji", "t_bandeau_black"], "Is that... the whole top? That's the whole top. Cool. I'm going to look at the ceiling now.", ["kenji", "t_bandeau_pink"], "Uh. Nice... bow. On the. Yeah. Nice weather, huh?", ["mika", "t_bandeau_pink"], "A bandeau! In APRIL! Take a cardigan. Take two cardigans.", ["mika", "t_plaid_blazer"], "The plaid! You look like the girl who runs the whole school. I'd vote for you.", ["natsuki", "s_micro_pleat"], "Tennis skirt? Ren's going to want you on his team. ...Can you actually play?", ["ren", "s_micro_pleat"], "Nice skirt. Do you play? We need a doubles partner. I'm serious.", ["ren", "t_plaid_blazer"], "That's a lot of yellow. It works. How does it work?", ["yui", "t_crop_hoodie"], "Your hoodie's so cute! Isn't your tummy cold, though?", ["yui", "t_tee_bunny"], "A bunny! We match! ...Well. Mine's on my socks. Nobody knows. Now YOU know.", ["natsuki", "t_tee_berry"], "Strawberry shirt. Cute. You know you'll get actual strawberry on it by lunch, right?", ["kenji", "t_tee_cat"], "There's a cat asleep on your pocket. Same, cat. Same.", ["aya", "t_keyhole"], "A keyhole. Enough that they look, not so much that they stare. Who taught you that? ...I did. Obviously.", ["mika", "t_keyhole"], "Ooh, the keyhole! Very grown-up. Mum would have Opinions. Wear it anyway.", ["aya", "f_haze"], "Wait. Is that Hanagasumi? Babe. You're walking round in a ten-thousand-yen cloud.", ["ren", "f_haze"], "You smell like... the park, at night, in April. Sorry. That was weird. It's nice.", ["kenji", "x_sneakers"], "Those sneakers. The left one's got a melted bit from when {me} stood too near the barbecue. Exactly there. ...Huh.", ["mika", "x_stiletto"], "STILETTOS. My baby sister. Walking in stilettos. ...Hold the wall, sweetie. Hold the wall.", ["mika", "x_maryjane"], "My old Mary Janes! I wore those to my graduation! You look like a doll!", ["natsuki", "x_stiletto"], "How do you even RUN in those? ...Do you ever need to run? Asking for science.", ["natsuki", "x_canvas"], "Nice. Shoes you could actually run in.", ["aya", "x_kneeboot"], "THE BOOTS, babe. The boots. I'm not even going to say anything else.", ["aya", "x_sneakers"], "Babe. Those are men's sneakers. They're falling off you.", ["yui", "x_fluffy"], "Your boots are so fluffy! Can I... is it weird if I touch one?", ["ren", "x_pumps"], "Heels to a lecture? Respect.", ["kenji", "t_hoodie"], "Wait. That's a Raid Night 2024 hoodie. There were only forty made. {me} has one. Is that {me}'s hoodie?", ["kenji", "t_tee"], "FRAG MASTER. {me} has that exact shirt. With that exact stain. Huh.", ["kenji", "s_jeans"], "Those jeans have a hole in the exact same place as {me}'s. Weird coincidence. Weird.", ["aya", "t_tee"], "Babe. Is that a man's T-shirt? With a STAIN?", ["mika", "d_sundress"], "THE SUNDRESS! You wore the sundress! I'm going to cry. I'm crying.", ["ren", "d_black"], "...Sorry. I forgot what I was saying. Hi.", ["yui", "d_lolita"], "Oh my goodness, you look like a doll. A real one! Can I... can I touch the frills?", ["natsuki", "s_track"], "Uni track pants! Where'd you get those? Second Chance? Nice. You running with me then?", ["natsuki", "h_cap"], "Backwards cap. Respect.", ["kenji", "d_maid"], "...I need to sit down. I'm sitting down. I'm on the floor.", ["mika", "d_maid"], "You WORK there? In THAT? I'm telling everyone. I'm not telling anyone. I'm telling everyone.", ["mika", "d_wedding"], "Mika drops what she's holding. 'That's a wedding dress. You're in a WEDDING DRESS. Is there something you want to tell me? Is there someone I need to INTERVIEW?'", ["kenji", "d_wedding"], "That's a... is it today? Did I miss an invitation? I don't own a suit. I own ARMOUR. Would armour be okay?", ["yui", "d_wedding"], "Oh. Oh, {girl}. You look like the part where everyone cries. I'm the everyone. I'm crying.", ["ren", "d_wedding"], "Ren loses his place in the sentence entirely. 'I was going to ask what you're doing on Saturday,' he says. 'I see you've got plans.'", ["natsuki", "d_wedding"], "Is that a WEDDING dress? To THIS? You've got a train. It's picking up leaves. ...Give it here, I'll carry it. Don't say anything.", ["aya", "d_wedding"], "You can't wear white to somebody else's... wait. There's no wedding? You just PUT IT ON? Babe. That's either a cry for help or genius, and the lace says genius.", ["mika", "t_bandeau_cow"], "Is that... cow? Are you dressed as a COW? Are those the only spots you've got on? Take a cardigan!", ["kenji", "t_bandeau_cow"], "That's. Cow print. That's a whole... I had a joke about milk and I'm not going to make it. I'm growing as a person.", ["yui", "t_bandeau_cow"], "You're all spotty! Like the one on the milk carton! She's always looked so kind.", ["ren", "t_bandeau_cow"], "Holstein. I grew up near a dairy. I've never once been nervous around a cow till now.", ["natsuki", "t_bandeau_cow"], "Cow. You came as cow. I run past a field every morning, and not one of them's ever had the nerve to wear a bandeau.", ["aya", "t_bandeau_cow"], "Animal print: yes. THAT animal: brave. Leopards hunt, babe. Cows stand in a field.", ["aya", "s_micro_cow"], "That's the smallest amount of cow I've ever seen.", ["kenji", "h_cowears"], "The ears have HORNS. Tiny horns. I've fought minotaurs that were less of a threat to me.", ["yui", "h_cowears"], "Your ears wiggle when you nod! Nod again. ...Again?", ["mika", "d_bunny"], "NO. I mean yes! You look great! I mean NO! Where's your skirt? There was never a skirt? Who SELLS these? ...Do they have it in my size?", ["kenji", "d_bunny"], "Kenji walks into a vending machine, and apologises to it, and buys a drink from it to make up.", ["yui", "d_bunny"], "You're very... there's a lot of... you've got such nice shoulders. Is it all right to say shoulders?", ["ren", "d_bunny"], "'I had a whole thing I was going to say,' says Ren. 'It's gone. It was probably about tennis.'", ["natsuki", "d_bunny"], "Did you lose a bet? Tell me you lost a bet. ...You did this on PURPOSE? Okay. Respect. Terror, and respect.", ["aya", "d_bunny"], "A bunny suit. In the middle of the day. In HEELS, I hope. Babe, I've never been so worried or so proud.", ["kenji", "h_bunnyears"], "Bunny ears. It's a +5 to something. I can feel it. I don't know what it's a +5 to.", ["yui", "h_bunnyears"], "A bunny! One ear's a bit bent. No, leave it! It looks as if you're listening to something.", ["mika", "t_airline"], "Look at you in your little wings! Ladies and gentlemen, this is your sister speaking!", ["kenji", "t_airline"], "Are you... do you work for an airline now? How many jobs HAVE you got?", ["ren", "h_airline"], "Nice hat. It makes me want to fasten something.", ["natsuki", "t_knights"], "San Romero? Is that a real school? Are they any good? Could I take them?", ["kenji", "t_knights"], "San Romero High. That's a deep cut. That's a ZOMBIE deep cut. If anyone groans at you, stand behind me. Or, no. In front. You'd be better at it.", ["kenji", "t_lacy"], "Hang on, is that off ROSALIND? The one who flies the... crashes the... she's the best one. Don't tell the forum I said that.", ["aya", "t_lacy"], "One shoulder out, lace on the other. It's got a good side AND a bad side. I know people like that.", ["natsuki", "t_tee_poop"], "Is that a POOP? Are you wearing a POOP? It's SMILING! Where did you get it? I need one for race days.", ["aya", "t_tee_poop"], "No. No. Babe, I taught you about LIPSTICK. And you went out and bought a poo.", ["mika", "t_tee_poop"], "It's smiling. I hate how much I like it. Don't let Mum see. Mum will want one.", ["yui", "t_tee_poop"], "Oh, what a cheerful little ice cream! ...Is it not an ice cream? ...Oh.", ["kenji", "t_tee_poop"], "Best emoji. I won't hear a word against it. He's always smiling, and look what he's been through.", ["ren", "t_tee_poop"], "I've met your shirt's family. At the tennis club. Lovely people.", ["aya", "t_hound"], "Houndstooth! With the chiffon, and the straps crossing under! That's a top that went to a good school and got thrown out.", ["ren", "s_hound"], "That pattern moves when you do. I was counting the checks. I've lost count. I'll start again.", ["yui", "t_hound"], "It's like a chessboard that fell in love. Sorry. I'm reading poetry this week.", ["kenji", "t_biker"], "Whoa. You've got a motorbike? You don't have a motorbike. You look as if it's parked outside, though.", ["aya", "t_biker"], "Leather jacket. FINALLY. Collar up. No, down. No... UP. There. You're dangerous now.", ["mika", "t_biker"], "My baby sister's in a GANG. Is it a nice gang? Do they have snacks?", ["natsuki", "t_varsity"], "There's a star on your back. What did you win? ...Doesn't matter. Wear it as if you won it.", ["yui", "t_bolero"], "Is it hand-knitted? It looks like a cloud that's been taught manners.", ["ren", "t_trench"], "Belted trench coat. Are you following someone? Can it be me?", ["kenji", "t_trench"], "You look like a detective. If you ask me where I was last night I'll just tell you. I was raiding.", ["mika", "t_wool"], "The big red coat! You look like a Christmas card! It's April, sweetie, you'll boil. But what a card!", ["natsuki", "t_beach"], "You know the sea's an hour off, right? ...You want to go? We could go.", ["natsuki", "x_flipflop"], "Flip-flops. You can't run in those, you can't climb in those, and I can hear you coming from the gym.", ["aya", "h_floppy"], "The hat says you've a villa, and you're not telling anyone where. Good hat.", ["yui", "h_straw"], "You look as if you ought to be in a field of sunflowers. Shall I find you one?", ["ren", "h_veil"], "Is that a veil? ...Nobody told me there'd be a veil. I'd have combed my hair.", ["mika", "d_alice"], "ALICE! With the apron and everything! There's a PAW! I'm the Queen of Hearts. I've decided. Off with your... no. No, keep it on. It's a lovely head.", ["kenji", "d_alice"], "You followed an NPC down a hole with no save point, and you drank the first potion you found. That's how I play, too. You look... it's a really good dress.", ["yui", "d_alice"], "Yui drops her book. It's that book. It's actually that book. 'I've read it every spring since I was seven,' she says. 'I never thought she'd come and say hello.'", ["ren", "d_alice"], "'Am I the Hatter or the Hare?' says Ren. 'I'd hoped for the Knight. He falls off his horse all the time, but he does see you to the end of the wood.'", ["natsuki", "d_alice"], "Isn't there a race in that one where everyone runs in a circle and everyone wins? Worst race I've ever heard of. ...Cute apron. Want to run in a circle?", ["aya", "d_alice"], "Two flounces, an apron, a sailor collar, crossed straps AND a bow with a paw on it. I should hate it. I've looked for the bit I hate. Turn round. No. It's perfect, babe. I'm furious.", ["mika", "t_snow"], "It's Snow White! Half of her, anyway! Where's the bow? She always has a big red bow. You'd look so good in a big red bow.", ["kenji", "t_snow"], "Is that... laced? By hand? With LACES? I'm, um. I'm going to count the dwarfs. One. Two. I'll just keep going.", ["yui", "t_snow"], "In the old version they dance in red-hot shoes at the end. You look much too nice for the old version. Let's have the one with the birds.", ["ren", "t_snow"], "I had an apple in my bag for lunch. I'd like you to know I've given it away.", ["natsuki", "t_snow"], "Can you breathe in that? Do a big breath. ...Okay. Okay! That's enough breathing. I believe you.", ["aya", "t_snow"], "Lacing down the front and a puff on each arm. Fairy tale, but she pays her own rent. Yes.", ["aya", "t_orange"], "Orange! Nobody's brave enough for orange! And the little teardrop! You look like the best sweet in the bag.", ["natsuki", "l_orange"], "Orange socks. I could see you from the far side of the track. That's not a complaint.", ["yui", "t_heartknit"], "Every other square's a heart. I keep finding more. Is it rude to count? I've got to eleven.", ["mika", "t_serape"], "Pink AND purple AND blue AND frills! It's like a party that got dressed! ...Is it meant to be off BOTH shoulders?", ["aya", "h_flower"], "The cherry-blossom pin! You got one! I'm so jealous I could scream.", ["yui", "h_flower"], "Oh, a sakura hairpin. It's perfect for this month."]);
  $M.ITEM_REACT = ITEM_REACT;
  TRUTH = $d(["kenji", "You tell Kenji everything: the machine, the rain, the pink sweet, waking up. He stares at you for a long time.\n'Prove it,' he says.\n'Raid Night, February 2023,' you say. 'You pulled the boss into the lava and blamed the lag. Then you cried. A bit. You made me swear.'\nKenji sits down on the floor. 'Oh no,' he says. 'Oh no. {me}. Dude. DUDE.' Then he starts laughing, and can't stop, and then he hugs you, and then he lets go very fast and goes red to the ears. 'Sorry. You're... sorry. This is so weird. I missed you, man. Woman. Man. I missed you.'", "yui", "You tell Yui. She listens to all of it with her hands over her mouth.\n'The boy at the back of literature,' she says at last. 'Who lent me pens. That was you?' You nod. She's quiet. Then she smiles, a small one. 'You always looked away so fast. I thought you didn't like me.'", "ren", "You tell Ren. He laughs, then sees you aren't laughing, and stops.\n'Seriously?' He thinks about it with his whole face. 'Okay. That's... honestly, that's the coolest thing anyone's ever told me. Does it hurt? Do you miss... no, don't answer that. Thanks for telling me. I mean it.'", "natsuki", "You tell Natsuki. She stares at you over her onigiri.\n'Weirdest thing I ever heard,' she says, and takes a bite, and chews. 'Doesn't change anything. You still run like a duck. Want the other half?'", "aya", "You tell Aya. She puts both hands on your shoulders.\n'This explains SO much,' she says. 'The T-shirt. The way you sit. Oh, babe. Oh, you poor thing. Right. Lessons. Every day. I'm making a schedule.'", "kuroda", "You tell Professor Kuroda. He doesn't laugh. He takes his glasses off, cleans them, puts them back on, and looks at you as though you were the first interesting thing to walk into his lab in thirty-one years.\n'Do you still have it?' he says. 'Whatever you ate. The wrapper. Anything.'"]);
  $M.TRUTH = TRUTH;
  TRUTH_NEED = $d(["kenji", 20, "yui", 30, "ren", 30, "natsuki", 20, "aya", 20, "kuroda", 0]);
  $M.TRUTH_NEED = TRUTH_NEED;
  TRUTH_NOT_YET = $d(["kenji", "Kenji edges away. 'That's... a really detailed bit. Is this a prank? Did {me} put you up to this?' (He doesn't know you well enough yet, as you are.)", "yui", "Yui laughs, uncertainly. 'You're funny,' she says. She doesn't believe you. Not yet.", "ren", "Ren grins. 'Sure. And I'm a prince.' He doesn't believe you. Not yet.", "natsuki", "Natsuki snorts. 'Good one.' Not yet, then.", "aya", "Aya pats your arm. 'Babe, everyone wishes they'd been a boy once. Usually around exams.' Not yet."]);
  $M.TRUTH_NOT_YET = TRUTH_NOT_YET;
  OPENING = "HAND-ME-DOWNS\n\nSunday night, the last of the spring holidays. Two in the morning, raining. You are walking home from Kenji's, where you have been losing at a game for nine hours, and you cut through the alley behind Sakura Heights, the one with the old brick walls.\n\nThere's a capsule-toy machine in the alley. There has never been a capsule-toy machine in the alley. It's pink. It's glowing. The sign on it says MIRACLE GACHA: A NEW YOU! ¥100, with a drawing of a raccoon-dog winking.\n\nYou are a scientist, more or less, so you put in a coin. The capsule is pink, too. Inside it is a pink sweet, and a slip of paper that says TRY ME!\n\nYou are also hungry.\n\n...\n\nMonday morning, seven o'clock. Your alarm. Your room. Your bed. Your voice, when you groan, which is not your voice. Your hair, which is in your mouth, and which is down to your shoulder blades. Your pyjamas, which are enormous.\n\nYou get up, and look in the mirror on the back of the door, and the girl in it looks back.\n\nYou scream. The girl screams. Down the hall, a door bangs open, and your big sister Mika arrives at a run, with a hairbrush, ready to fight a burglar.\n\nShe looks at you. She screams too.\n\nThen she stops screaming, and looks at you again: properly, from your bare feet to your hair, very slowly. Something happens to her face. Her eyes go huge and shiny.\n\n'{me},' she says, in a very small voice. 'Is that you?'\n\nYou nod.\n\n'Oh,' says Mika. 'Oh. Oh, I ALWAYS WANTED A LITTLE SISTER.'\n\nTwenty minutes later your dresser is full of her old clothes. Everything. Knickers, bras, skirts, the yellow sundress she wore at eighteen. She has decided you're called {girl}. She has told you how a bra works, twice, with diagrams. She has not stopped smiling.\n\n'Lectures start at nine,' she says, at the door. 'Get dressed! And {girl}? Whatever happened... we'll figure it out. Together. After I do your hair.'\n\n(Walk into the dresser in your room to get dressed. Walk into people to talk to them; into things to use them. ? is help.)";
  $M.OPENING = OPENING;
  DRESS_HELP = "Up and down choose what to change; left and right (or a tap on either side) try the next thing on; Return on Done to finish, Escape to stop.";
  $M.DRESS_HELP = DRESS_HELP;
  FIRST_BRA = "THE BRA\n\nYou have watched a lot of anime. Nothing in any of it prepared you for the hooks. They're at the BACK. Your arms do not GO there.\n\n{help}";
  $M.FIRST_BRA = FIRST_BRA;
  FIRST_BRA_MIKA = "Mika, from the corridor, hearing the noises: 'Front! Hook it at the FRONT, round your waist, then spin it round!' You do. It works. You feel, for a moment, that you have been let in on the secret of the universe. (You've learned the bra.)";
  $M.FIRST_BRA_MIKA = FIRST_BRA_MIKA;
  FIRST_BRA_ALONE = "Twenty minutes later, after it has been on backwards, upside down, and, briefly, round your neck, it's on. It's probably on. (You've learned the bra, the hard way.)";
  $M.FIRST_BRA_ALONE = FIRST_BRA_ALONE;
  FIRST_LADIES = "THE LADIES'\n\nThere's a queue. There is ALWAYS a queue, you will learn. Nobody looks at you twice, which is the most wonderful thing that has ever happened. In the stall you sit down, which you will be doing every time from now on, and you learn where the little bin is, and why.\n\nAt the mirror, the girls who were silent in the queue are suddenly all talking at once: about lectures, and boys, and Ren Saeki, and a lipstick called Cherry Bomb. One of them lends you a hair tie without being asked. Nobody here is a stranger, apparently. It's like a club. (You've learned the ladies'. You'll hear things at the mirror.)";
  $M.FIRST_LADIES = FIRST_LADIES;
  WRONG_LOO = "Out of habit, without thinking, you walk into the men's room.\n\nThere are three boys at the urinals. All three look round. One drops his phone. There is a long, long, awful silence, in which every single one of you screams, and then you are outside again, with your back against the wall and your face on fire.\n\nBy lunch, half the university has heard about the new girl who walked into the gents'. By dinner it's a legend. (Nerve +1. Nothing can hurt you now.)";
  $M.WRONG_LOO = WRONG_LOO;
  WRONG_LOO_AGAIN = "Your feet take you towards the men's room again. You stop. You turn round. A boy coming out sees your face, and nods, and you nod, and you both walk away from this moment as fast as you can.";
  $M.WRONG_LOO_AGAIN = WRONG_LOO_AGAIN;
  FIRST_PERIOD = "{day}\n\nYou wake up with a dull ache low in your stomach, as though someone is wringing it out like a dishcloth, and a sticky, sinking feeling, and you look, and.\n\nOh.\n\nOH.\n\n{help}";
  $M.FIRST_PERIOD = FIRST_PERIOD;
  FIRST_PERIOD_MIKA = "Mika is at your door before you've finished shouting. She takes one look and goes into Big Sister Mode, which you have never seen before: calm, quick and enormously kind.\n\nPads from the bathroom cabinet, and how they go. A painkiller, with toast first. The old hot-water bottle with the bear cover. Period knickers would've been smart, she says, but it's early, she should have thought; she's sorry. Change it every few hours. Dark bottoms for a few days, unless you like living dangerously. 'And if it goes wrong,' she says, 'it goes wrong, and you tie a jacket round your waist, and it happens to everyone. Everyone.'\n\nThen she makes you hot chocolate, at seven in the morning, and sits on the end of your bed, and says, 'Welcome to the club,' and you don't know whether to laugh or cry, so you do both.\n\n(Mika has given you pads and painkillers. Use the toilet to change; you'll need to every four hours or so, for five days. The worst of the cramps are the first two days.)";
  $M.FIRST_PERIOD_MIKA = FIRST_PERIOD_MIKA;
  FIRST_PERIOD_ALONE = "Mika is out. You are alone with the internet, which is no help at all, and a bathroom cabinet, which, thank everything, has a packet of pads in it. You work it out. It takes a while.\n\n(You have a few pads. Use a toilet to change, every four hours or so, for five days. Kusuri-ya sells more, and painkillers; the nurse at the university will help too. The worst of the cramps are the first two days.)";
  $M.FIRST_PERIOD_ALONE = FIRST_PERIOD_ALONE;
  STAINED = "You feel it before you see it: warm, and then cold, and then the sinking feeling. You check. It's there, on your {what}, where everyone can see it.";
  $M.STAINED = STAINED;
  STAIN_HELP = $d(["natsuki", "Natsuki steps in behind you, already unzipping her track jacket, and ties it round your waist in one movement, like a magician. 'Happens,' she says. 'Go home and change. I'll tell Kuroda you're sick.' She doesn't make a thing of it. That's the thing.", "yui", "Yui is suddenly at your side with her cardigan, which she ties round your waist, talking all the while about the weather, loudly, so nobody notices. 'It happened to me in middle school,' she whispers. 'In WHITE. On SPORTS DAY.'", "aya", "Aya appears, takes one look, whips off her scarf and knots it round your hips so it looks DELIBERATE. 'It's a look now,' she says. 'Go home and change before it isn't.'", "mika", "Mika takes off her coat and wraps you in it without a word, and walks you home with her arm round you."]);
  $M.STAIN_HELP = STAIN_HELP;
  WET = ["It happens all at once. One moment you're thinking, I can hold it, I've always been able to hold it; the next, your body, which is apparently built to different specifications now, disagrees. Warm, then cold, then a terrible stillness. Your {what} is soaked.{where}", "Again. Your new body has the bladder of a sparrow and none of your old stubbornness. Your {what} is soaked.{where}"];
  $M.WET = WET;
  WET_WHERE = $d(["city", " A passing pigeon looks away, politely.", "inside", " Nobody has noticed. Yet. You have about a minute.", "home", " At least you're home. Small mercies."]);
  $M.WET_WHERE = WET_WHERE;
  WET_HELP = $d(["natsuki", "Natsuki is there before you can move, tying her track jacket round your waist. 'Long run on Sunday, I didn't stop for the loo, I regret NOTHING,' she says, loudly, to nobody. Then, quietly: 'Go home. Change. Nobody saw.'", "yui", "Yui takes your hand, says 'Oh no, you spilled your tea!' in a very carrying voice, and dabs at you with tissues and her cardigan until it's believable. She's gone pink to the ears. She doesn't let go of your hand.", "aya", "Aya looks at you, looks at the problem, and whips off her scarf. Thirty seconds later it's a sarong, and you look like you meant it. 'Babe,' she says. 'The loo. Is. Free.'", "mika", "Mika takes one look, and says nothing at all, and wraps you in her coat, and walks you home with her arm round you. Later she makes pudding, and still says nothing, which is the kindest thing she's ever done.", "kenji", "Kenji goes red, then white, then pulls off his hoodie and hands it to you without looking. 'Tie it round your waist,' he mutters. 'I, uh. I never saw anything. I'm famously unobservant. Ask anyone.'", "ren", "Ren steps between you and everyone else, shrugs off his jacket, and holds it out. 'Here,' he says, easily, as if people need jackets round their waists all the time. 'I'll walk you to the gate.'"]);
  $M.WET_HELP = WET_HELP;
  GOSSIP = ["At the mirror: 'Ren Saeki's on the tennis court every day after lectures. Every. Day.'", "At the mirror: 'Did you know Yui Hoshino works at the MAID CAFÉ? Wednesdays, Fridays, Saturdays. She'd die if she knew we knew.'", "At the mirror: 'Natsuki Arai ate four tuna onigiri at lunch. FOUR. She runs it off, apparently.'", "At the mirror: 'That Kenji with the glasses keeps asking everyone where his friend went. It's actually so sweet.'", "At the mirror: 'Twinkle's cherry-blossom pins are back. I'm going after lectures. Don't you DARE.'", "At the mirror: 'Ren wants someone to ask him to Sakura Night properly. Like, in words. Not a note in his locker.'", "At the mirror: 'Old Mrs. Sato at the pharmacy says the tanuki in the alley only comes out when it rains. My gran said the same.'", "At the mirror: 'Yui's never been to Sakura Night with anyone. She goes alone and floats a lantern for nobody. It's so sad. It's so romantic.'", "At the mirror: 'Kenji Ota likes girls who are, like, comfortable. Hoodies. He said that out LOUD. In a lecture.'", "At the mirror: 'Natsuki says she hates frills. She has a frilly pencil case. I've seen it.'"];
  $M.GOSSIP = GOSSIP;
  WORK_EVENTS = $d(["konbini", ["A man buys forty onigiri and nothing else, and won't say why.", "Kenji comes in at eight and buys six DRAGON VOLTs. He doesn't recognise you. He does look at you for a long time, though, and walks into the door on the way out.", "A small girl buys a single sweet with a hundred one-yen coins. You count them all, and she watches you do it, very seriously.", "You learn the fryer, the till and the coffee machine, and how to say 'irasshaimase' so it sounds like a song.", "A drunk salaryman tries to get your number. You give him a bag of crisps instead. He's satisfied."], "diner", ["Table four orders seven different things and changes all of them. You remember every one.", "The omurice rush. Ren draws a ketchup heart on each one and doesn't look up.", "A family with three small boys. You lose a fork. You find it later in the youngest boy's hair.", "Mrs. Hino teaches you to carry four plates at once. You carry four plates at once. You feel like a god.", "A couple on a first date. He's nervous; she's more nervous. You bring them a free pudding, on Mrs. Hino's orders, and they both relax at once."], "maid", ["'Welcome home, Master!' You've said it sixty times. It's starting to feel natural, which is alarming.", "A regular called Mr. Bunbun asks you to draw a cat on his omurice in ketchup. Your cat looks like a potato. He loves it.", "Moe moe KYUN. Hands like a heart. Your voice cracks only once.", "A table of girls from the university come in. You hide behind a tray. They take a selfie with you anyway.", "Chouchou makes you sing on the little stage. You sing an anime opening you've known since you were nine, every word, and the whole café claps along."]]);
  $M.WORK_EVENTS = WORK_EVENTS;
  COWORKER = $d(["konbini", ["natsuki", "Natsuki works the fryer next to you, and shows you how to bag eggs so they don't break, and steals one of your onigiri, and laughs at your 'irasshaimase'."], "diner", ["ren", "Ren, in an apron and a bandana, passes your plates out of the hatch with a wink, and when it's quiet he makes you a tiny omurice with your name on it in ketchup."], "maid", ["yui", "Yui, in a maid's uniform, goes white, then pink, when she sees you, and then, when she sees you're in one too, starts to giggle and can't stop. All evening, you cover for each other."]]);
  $M.COWORKER = COWORKER;
  JOB_NAMES = $d(["konbini", "SunnyMart", "diner", "Hinode Diner", "maid", "Ribbon Maid Café"]);
  $M.JOB_NAMES = JOB_NAMES;
  JOB_PAY = $d(["konbini", 1100, "diner", 1200, "maid", 1300]);
  $M.JOB_PAY = JOB_PAY;
  JOB_BOSS = $d(["konbini", "tanaka", "diner", "hino", "maid", "chouchou"]);
  $M.JOB_BOSS = JOB_BOSS;
  BOSS_JOB = (($1231) => {
    const $r = new $D();
    let k, v;
    for (const $1232 of $1231) {
      const $1233 = $u($1232);
      k = $1233[0];
      v = $1233[1];
      $r.set(v, k);
    }
    return $r;
  })(JOB_BOSS.items());
  $M.BOSS_JOB = BOSS_JOB;
  JOB_DAYS = $d(["konbini", "024", "diner", "135", "maid", "245"]);
  $M.JOB_DAYS = JOB_DAYS;
  OUTINGS = $d(["cafe", "You go to Café Momo, and share a strawberry shortcake with two forks, and talk about nothing for an hour, and when you look up it's dark outside.", "arcade", "You go to Galaxy Arcade. The crane game is lit like a spaceship.", "arcade_win", "On the third go the claw grips a fat plush cat, and lifts it, and doesn't drop it. You hand it over. There is a lot of shrieking, some of it yours.", "arcade_lose", "The claw strokes the plush cats gently on the head, every time. You laugh about it till your stomachs hurt.", "park", "You walk through the park under the cherry trees. The petals come down like slow snow and get in your hair, and in theirs, and you pick them out for each other.", "river", "You sit on the riverbank as the sun goes down. Petals float past on the water, pink, then gold, then grey. Neither of you says much. Neither of you needs to.", "track", "You run laps of the park together. You are terrible. Natsuki is magnificent. Afterwards you lie on the grass and can't breathe, and she laughs and laughs."]);
  $M.OUTINGS = OUTINGS;
  OUTING_WHO = $d(["kenji", $d(["cafe", 3, "arcade", 7, "park", 4, "river", 5, "track", 1]), "yui", $d(["cafe", 7, "arcade", 3, "park", 6, "river", 6, "track", 1]), "ren", $d(["cafe", 4, "arcade", 4, "park", 5, "river", 7, "track", 5]), "natsuki", $d(["cafe", 3, "arcade", 5, "park", 4, "river", 4, "track", 8]), "aya", $d(["cafe", 5, "arcade", 2, "park", 5, "river", 3, "track", 0]), "mika", $d(["cafe", 6, "arcade", 4, "park", 6, "river", 5, "track", 2])]);
  $M.OUTING_WHO = OUTING_WHO;
  DATE_IMPRESS = 12;
  $M.DATE_IMPRESS = DATE_IMPRESS;
  DATE_WANTS = $d(["natsuki", ["track", "sporty", 3, ["elegant", "bold"], "Natsuki sees your kit and nods, once, like a coach. 'Okay. You came to RUN.' She doesn't go easy on you. It's the nicest thing she's ever done for anyone.", "'Next time,' Natsuki says, eyeing your outfit, 'wear actual running stuff. Sporty. All of it.'", "Natsuki looks at what you've worn for a run and puts her face in her hands."], "kenji", ["arcade", "cosplay", 2, [], "Kenji sees you in costume and makes a noise only dogs can hear. He takes forty photos by the crane game. Some middle schoolers ask for one with you, and he has never been prouder of anything.", "Kenji, at the crane game: 'You know what would be legendary? If you came here in cosplay. Not that you have to! But. Legendary.'", ""], "yui", ["cafe", "cute", 3, ["bold", "boyish"], "Yui puts down her fork. 'You're so cute I can't eat,' she says, and then eats your strawberry, to prove she can.", "Yui, over the pudding: 'You'd look so sweet in something really cute. Bows! Hearts! For next time?'", "Yui's eyes flick to your outfit and away again, very politely."], "ren", ["river", "elegant", 3, ["boyish", "sporty"], "Ren looks at you in the last of the light. 'You dressed for this,' he says. 'For the river.' A pause. 'For me.' It isn't a question.", "Ren, as the light goes: 'Somewhere like this, I'd want to see you in something elegant.'", "Ren is very kind about your outfit, which is how you know."], "mika", ["park", "cute", 3, ["boyish"], "Mika squeals and links arms with you. 'Cute sisters! Everybody LOOK!' Everybody does.", "Mika, under the trees: 'Next time we both dress cute! Sister outfits! Promise!'", "'Is that the HOODIE?' Mika wails, to the whole park."], "aya", [null, null, 0, [], "Aya looks you over from your shoes up, slowly. 'Fine,' she says. 'You can walk next to me.' From Aya, that's a sonnet.", "Aya straightens your collar. 'Next time, impress me. I know you can.'", "Aya looks at your outfit and says nothing at all, which is worse."]]);
  $M.DATE_WANTS = DATE_WANTS;
  DATE_HINTS = $d(["natsuki", "she wants you sporty", "kenji", "come in cosplay!", "yui", "dress cute for her", "ren", "wear something elegant", "mika", "sister outfits: cute", "aya", "impress her"]);
  $M.DATE_HINTS = DATE_HINTS;
  { const $1234 = 4, $1235 = 2;
    DATE_GAIN = $1234;
    DATE_LOSS = $1235;
  }
  $M.DATE_GAIN = DATE_GAIN;
  $M.DATE_LOSS = DATE_LOSS;
  TEXTS = $d(["kenji", ["STARFALL PATCH NOTES ARE OUT. they nerfed healers AGAIN. i am writing a strongly worded forum post", "the crane game at galaxy has a new plush. it's a frog. it's wearing a tiny crown. i need it more than i need air", "i hit gold rank. i'm not crying. there's something in my eye. it's pride", "guild raid went 4 hours. we wiped 31 times. best night of my life", "do you think professor kuroda plays games. he has the energy of a man who mains a support", "found a 100 yen coin in the arcade change machine. this is the luckiest day of my life. i'm going to waste it on the claw", "new starfall event: cherry blossom armour. it's pink. i'm getting it. say nothing"], "yui", ["I just finished The Lighthouse Keeper's Daughter and I need to lie on the floor for a while.", "Do you ever read the last page first? I don't. I just want to know if you're that kind of person. (It's okay if you are.)", "The library has a cat now. Nobody knows whose it is. I've named it Professor.", "I'm on chapter 12 and the two leads still haven't held hands. I'm going to scream into my pillow.", "Café Momo has a new pudding. Matcha. I had two. Don't tell anyone.", "Rainy days are for books and hot tea. Sunny days are also for books and hot tea.", "I made a bookmark with a pressed cherry blossom in it. I made one for you too. 🌸"], "ren", ["Made okonomiyaki for the whole diner staff. Mrs. Hino cried a little. I'm counting that as a review.", "Beat the captain 6-4 today. He says he let me win. He did not let me win.", "What's your favourite thing to eat? Asking for research. Cooking research.", "The river's beautiful tonight. Thought of you. That's all.", "Tried a new cookie recipe. Too much butter. There's no such thing as too much butter.", "My racquet string snapped mid-serve. The ball went into the car park. Don't ask."], "natsuki", ["ran 10k this morning. new record. you could've come. if you can keep up. which you can't", "who eats the last tuna onigiri at sunnymart at 6am?? WHO?? i will find them", "stretched for 20 min and still pulled something. getting old. i'm 19", "track meet next month. i'm going to destroy everyone. respectfully", "it's raining. running anyway. don't tell me i'm crazy, i know", "saw a cat on the bridge. it looked at me like it knew something. weird day"], "aya", ["Petal Boutique's new window is UP and babe. BABE. The skirt. Go look.", "Somebody wore socks with sandals in the lecture today. I had to leave.", "Rate my lip today out of 10. Wrong answer is anything under 9.", "Twinkle's got new earrings in. Cherry ones. You'd look so cute.", "Hot tip: a scarf fixes everything. Bad hair? Scarf. Bad mood? Scarf. Bad boyfriend? Scarf. Then leave him.", "Saw Ren at the diner. He waved with a spatula. Iconic."], "mika", ["SHOP NEWS: the spring stock is in and I've hidden the cutest thing under the counter for you. Don't tell Ms. Kanzaki!!", "There's pudding in the fridge. One is mine. One is yours. One is ALSO mine.", "Mum called. I said you're doing great. You ARE doing great. 💕", "Drama tonight? Episode 9. He's going to confess. I can FEEL it.", "I bought face masks. The sheet kind. We look like ghosts in them. Tonight!!", "Did you eat lunch? Eat lunch. Big sister orders."]]);
  $M.TEXTS = TEXTS;
  MIKA_LATE = "where ARE you. it's late. i'm not worried. i'm a LITTLE worried. text back";
  $M.MIKA_LATE = MIKA_LATE;
  RAIN_TEXT = $d(["mika", "It's raining!! Did you take an umbrella?? You didn't, did you.", "natsuki", "it's pouring. bring an umbrella or don't come crying to me. (come crying to me)"]);
  $M.RAIN_TEXT = RAIN_TEXT;
  PLACES = $d(["cafe", "Café Momo", "arcade", "Galaxy Arcade", "park", "the park, under the cherry trees", "river", "the riverbank", "track", "the park (for laps)"]);
  $M.PLACES = PLACES;
  INVITE = $d(["kenji", "galaxy arcade {time}?? the crane is FULL of new plushies. i can feel a win coming. (you in?)", "yui", "Would you like to go to {place} at {time}? Only if you want to! No pressure! (A little pressure.)", "ren", "Free at {time}? Meet me at {place}. I'll be the one pretending he isn't early.", "natsuki", "{place} at {time}. don't be late. or do, and i'll lap you twice", "aya", "Babe. {place}. {time}. Wear something cute.", "mika", "Sister date!! {place} at {time}!! Say yes say yes say yes"]);
  $M.INVITE = INVITE;
  INVITE_YES = $d(["kenji", "YES. ok. ok cool. see you there. (cool cool cool)", "yui", "Yay!! 🌸 See you there!", "ren", "Good. Don't keep me waiting.", "natsuki", "ok. good. whatever. see you", "aya", "Obviously. Kisses.", "mika", "YAAAAY!!!"]);
  $M.INVITE_YES = INVITE_YES;
  INVITE_NO = $d(["kenji", "np!! next time. (i will be crying into the claw machine)", "yui", "That's okay! Another time! 😊", "ren", "Shame. Another time, then.", "natsuki", "fine. your loss", "aya", "Your loss, babe.", "mika", "Boo!! Okay. Pudding later though."]);
  $M.INVITE_NO = INVITE_NO;
  INVITE_MISSED = $d(["kenji", "i waited at the arcade. it's fine. i won the frog anyway. (it's not fine)", "yui", "I waited for a while. Maybe I got the time wrong? It's okay.", "ren", "I waited. I don't usually wait.", "natsuki", "you didn't show. noted.", "aya", "Babe. I was STOOD UP. In THIS outfit.", "mika", "I waited and waited 😢 Pudding is cancelled."]);
  $M.INVITE_MISSED = INVITE_MISSED;
  INVITE_LAPSED = $d(["kenji", "guess you're busy!! np. the claw and i will be fine", "yui", "You must be busy! Another time? 😊", "ren", "No answer. Another time, then.", "natsuki", "no reply?? fine. i'll run alone. like always", "aya", "Left on read, babe. Bold.", "mika", "Hellooo?? Fine. More pudding for me."]);
  $M.INVITE_LAPSED = INVITE_LAPSED;
  INVITE_MET = "{who}'s already there, and waves when they see you. 'You came!'";
  $M.INVITE_MET = INVITE_MET;
  { const $1236 = 4, $1237 = 2;
    MISSED_LOVE = $1236;
    KEPT_LOVE = $1237;
  }
  $M.MISSED_LOVE = MISSED_LOVE;
  $M.KEPT_LOVE = KEPT_LOVE;
  NIGHT_PLACE = $d(["kenji", "arcade", "yui", "park", "ren", "river", "natsuki", "park", "aya", "river"]);
  $M.NIGHT_PLACE = NIGHT_PLACE;
  { const $1238 = 2, $1239 = (1 / 6);
    NIGHT_GAP = $1238;
    NIGHT_ODDS = $1239;
  }
  $M.NIGHT_GAP = NIGHT_GAP;
  $M.NIGHT_ODDS = NIGHT_ODDS;
  NIGHT_TEXT = $d(["kenji", ["hey. {place}, {time}? and then maybe. my place? i tidied. i hoovered. i've never hoovered before", "so my flatmate's away tonight. just a fact. a fun fact. {place} at {time}??"], "yui", ["Are you still up? I can't concentrate on my book. I've read the same page nine times. {place}, {time}? And then... you could stay? 🌸", "Professor (the cat, not Kuroda) says it's too quiet here tonight. {place} at {time}? Bring a toothbrush. If you want! Only if you want!"], "ren", ["Can't sleep. I haven't tried. {place}, {time}. Walk home with me after. The long way, or the short way.", "I made too much dinner. I do that when I'm thinking about you. {place}, {time}? It'll keep till breakfast."], "natsuki", ["you awake? {place}. {time}. not for running", "got no practice tomorrow. so i don't have to be up. so. {place}, {time}. if you want. shut up"], "aya", ["Babe. I'm bored, I'm gorgeous, and my flat is empty. {place}, {time}. Wear something worth taking off.", "U up? Obviously you're up. {place}, {time}. You're not going home after."]]);
  $M.NIGHT_TEXT = NIGHT_TEXT;
  NIGHT_YES = $d(["kenji", "ok!! ok. wow. ok. i'm going to hoover again", "yui", "I'm already putting my shoes on. They're on the wrong feet. See you soon!", "ren", "Good. I'll leave the light on.", "natsuki", "cool. cool. whatever. (hurry up)", "aya", "Knew it. Don't rush the lipstick."]);
  $M.NIGHT_YES = NIGHT_YES;
  NIGHT_NO = $d(["kenji", "np!! sleep well! the hoovering wasn't wasted. it's good for the carpet", "yui", "That's all right! Sleep well. I'll dream about you. Oh no, I pressed send.", "ren", "Then sleep well. Offer stands.", "natsuki", "fine. go to sleep. ...night", "aya", "Beauty sleep. I'll allow it."]);
  $M.NIGHT_NO = NIGHT_NO;
  NIGHT_LAPSED = $d(["kenji", "asleep? asleep. good night!! ignore the hoover thing", "yui", "You must be asleep. Good night! 🌙", "ren", "Asleep already? Sweet dreams.", "natsuki", "guess you're asleep. loser. night", "aya", "Asleep? At THIS hour? Tragic, babe."]);
  $M.NIGHT_LAPSED = NIGHT_LAPSED;
  NIGHT_MEET = "{who} is waiting for you at {place}, and has plainly been trying to look as if it's by accident. 'You came,' says {who}. Neither of you says anything for a second. 'So,' says {who}. 'My place?'";
  $M.NIGHT_MEET = NIGHT_MEET;
  NIGHT_NOT_NOW = "'Not tonight,' you say. 'I just wanted to see you.' {who} smiles, and walks with you a little way, and that's nice too.";
  $M.NIGHT_NOT_NOW = NIGHT_NOT_NOW;
  TEXTS_A_DAY = 4;
  $M.TEXTS_A_DAY = TEXTS_A_DAY;
  ASKED_YES = $d(["kenji", "Kenji goes the colour of a tomato. 'Me? With... you? To... yes. YES. I mean. Yes. Okay. Cool. Cool cool cool.'", "yui", "Yui's hands fly to her mouth. 'Me? Really? I've never... yes. Yes, please. I'll make us lanterns.'", "ren", "Ren blinks. Then he smiles, the real one, not the one for the tennis club. 'Finally. Someone asked properly. Yes.'", "natsuki", "Natsuki stares at you. 'You're asking ME?' She looks away, scowling, and you realise she's trying not to smile. '...Fine. Yeah. Don't be late.'"]);
  $M.ASKED_YES = ASKED_YES;
  ASKED_NO = $d(["kenji", "Kenji panics. 'I... I usually go with {me}. As bros. I can't... sorry!' He runs away. Literally runs.", "yui", "'Oh, I... I'm sorry. I don't know you well enough yet. Is that awful?'", "ren", "Ren smiles kindly. 'I'm flattered. Really. Let's get to know each other first, yeah?'", "natsuki", "'Ha! Nice try, new girl.' She punches your arm. Not yet."]);
  $M.ASKED_NO = ASKED_NO;
  THEY_ASK = $d(["kenji", "Kenji takes a deep breath, like a man about to dive into a very cold lake. 'Would you... Sakura Night. With me. As... as not bros?'", "yui", "Yui is holding a paper lantern she's made herself, with a little drawing of two girls on it. 'Would you go to Sakura Night with me? I've never asked anyone before. I'm shaking.'", "ren", "Ren leans on the wall beside you. 'So. Sakura Night. I'm asking properly, since I'm always complaining nobody does. Will you go with me?'", "natsuki", "Natsuki is looking at her shoes. 'So. Sakura Night. You going with anyone? 'Cause. If you weren't. I'd. Yeah.'"]);
  $M.THEY_ASK = THEY_ASK;
  CONFESS = $d(["yes", $d(["kenji", "Kenji looks at you in the lantern light for a long moment. 'I think I've liked you since the first day,' he says. 'Since before I knew it was you. And then I knew it was you, and it was worse. Better. I don't know.' He takes your hand, carefully, like it might break. 'Yes. Whatever this is. Yes.'", "yui", "Yui is crying a little, the way she does at the end of books. 'I always wanted someone to say that to me,' she says. 'Under the lanterns, like in a story.' She takes your hand. 'Yes. Me too. Yes.'", "ren", "Ren laughs, softly, and pushes his hair back, and doesn't say anything clever for once. 'You know what? Yeah. Me too. I've been waiting for someone to say it first.'", "natsuki", "Natsuki goes very red and very still. Then she grabs the front of your top and kisses you, quickly, hard, and lets go. 'There,' she says. 'Now you know.'"]), "friends", $d(["kenji", "'You're my best friend,' Kenji says, gently. 'In any body. I don't want to mess that up. Is that... is that okay?' It is. It's almost more.", "yui", "'I'm so happy you told me,' Yui says, holding your hand. 'Can we... can we be best friends first? I've never had one.'", "ren", "'You're one of the good ones,' Ren says. 'I don't want to be your mistake. Friends? Real ones?'", "natsuki", "'You're my running partner,' Natsuki says. 'That's more serious than dating. Ask anyone.'"]), "no", $d(["kenji", "Kenji looks miserable. 'I'm sorry. I don't... I can't see you like that. I'm sorry.'", "yui", "'I'm sorry,' Yui whispers. 'I don't feel that way. I wish I did.'", "ren", "'Hey,' Ren says, kindly. 'I'm sorry. It's not you. I don't feel it.'", "natsuki", "'Sorry,' says Natsuki, and means it. 'Not like that.'"])]);
  $M.CONFESS = CONFESS;
  THE_CHOICE = $d(["boy", "MIDNIGHT\n\nThe moon is full over Sakuragaoka. In your room, in your pyjamas, you hold the blue capsule up to the window, and it glows.\n\nYou think about the dresser, and the ladies' room, and the lanterns. You think about who you were, and who you've been for three weeks, and who you'd like to be on Monday.\n\nYou swallow it. It tastes of blue, somehow, and of rain.\n\nYou wake up at seven with your old voice and your old hands and your old, terrible hair. You lie there for a while, being {me}. It's fine. It's good. It's strange. You find a petal in your hair, and keep it.", "girl", "MIDNIGHT\n\nThe moon is full over Sakuragaoka. In your room, in your pyjamas, you hold the blue capsule up to the window, and it glows.\n\nYou think about who you were. You think about the dresser, and the ladies' room, and the lanterns, and the girl in the mirror, who has started, at some point, to look like you.\n\nYou put the capsule in the back of the dresser drawer. At midnight it stops glowing. In the morning, it's just a sweet, and you're still {girl}, and you find that you're smiling.", "none", "MIDNIGHT\n\nThe moon is full over Sakuragaoka. Somewhere, in an alley, in the rain that isn't falling, a machine you never found again switches off its light.\n\nBy morning it's too late, and you're {girl}, for good. You knew it would be, more or less. You lie in bed, listening to Mika singing in the kitchen, and wait to feel sad about it."]);
  $M.THE_CHOICE = THE_CHOICE;
  END_MIKA = $d(["boy", "Mika cries for a whole morning, and then gets over it, and then gives every one of her old clothes to Second Chance except the sundress, which she keeps 'in case'. She still calls you 'little sister' when she wants something.", "girl", "Mika is unbearable for a month. She buys you a dresser of your own. She tells your parents, on a video call, with a slideshow. They take it better than anyone expected, which Mika takes credit for.", "none", "Mika is unbearable for a month. She buys you a dresser of your own. She tells your parents, on a video call, with a slideshow. They take it better than anyone expected."]);
  $M.END_MIKA = END_MIKA;
  END_PARTNER = $d([["kenji", "yes", "boy"], "Kenji is waiting outside the flat on Monday morning. He looks at {me}, and {me} looks at him. 'So,' he says. 'Still yes,' he says, before you can ask. 'Obviously. It was always you, idiot.' Raid Night is Thursdays. So, now, are dates.", ["kenji", "yes", "girl"], "Kenji and {girl} are the worst-kept secret in the chemistry department. They hold hands under the lab bench. Raid Night is Thursdays. So are dates. Kuroda pretends not to see.", ["yui", "yes", "boy"], "Yui meets {me} at Café Momo on Monday. She looks at him for a long time across the pudding, and then says, 'You look like the boy who lent me pens,' and takes his hand. She doesn't let go.", ["yui", "yes", "girl"], "Yui and {girl} read on the riverbank on Sundays, under one umbrella when it rains. Yui tells her friends about her girlfriend at last, and then, blushing, about the maid café.", ["ren", "yes", "boy"], "Ren takes it in his stride, like everything. 'Different face. Same person,' he says, and makes {me} omurice with a ketchup heart. The tennis club has no idea what's going on, and never will.", ["ren", "yes", "girl"], "Ren and {girl} play mixed doubles in May, and lose in the first round, and don't care. He cooks. She eats. Everyone in the faculty is furious.", ["natsuki", "yes", "boy"], "Natsuki is waiting at the track on Monday at seven. 'Still slow?' she says. 'Still slow,' says {me}. 'Good. Run.' They do, every morning, and she wins every time, and holds his hand all the way home.", ["natsuki", "yes", "girl"], "Natsuki and {girl} run every morning, and work the fryer every Monday, and fight about onigiri, and are very, very happy about it."]);
  $M.END_PARTNER = END_PARTNER;
  END_FRIENDS = $d(["kenji", "Kenji is still your best friend: the healer to your tank, every Thursday, whoever you are.", "yui", "Yui is your best friend now: books, pudding, and long talks about nothing.", "ren", "Ren waves to you across the quad every morning, and means it.", "natsuki", "Natsuki makes you run with her every Saturday. You never get faster. She never stops asking.", "aya", "Aya dresses you for every occasion for the rest of your life, whether you like it or not. You like it."]);
  $M.END_FRIENDS = END_FRIENDS;
  ENDING_TITLES = $d([["yes", "boy"], "Love, Returned", ["yes", "girl"], "Love, As You Are", ["yes", "none"], "Love, Under the Lanterns", ["friends", "boy"], "Friends in Any Body", ["friends", "girl"], "Friends in Any Body", "boy", "Back to Square One (but Rounder)", "girl", "Hand-Me-Downs, All Mine Now", "none", "The Machine in the Rain"]);
  $M.ENDING_TITLES = ENDING_TITLES;
  MUSIC = $d(["town", $d(["tempo", 136, "bar", 8, "chords", "C G Am F  C G F G", "lead", ["square", 0.25, 0.04], "melody", "\n            E5 - G5 - C6 - B5 - | A5 - G5 - E5 - D5 - |\n            C5 - E5 - A5 - G5 - | F5 - - - A5 - - - |\n            G5 - E5 - C5 - E5 - | D5 - G5 - B5 - D6 - |\n            C6 - A5 - F5 - A5 - | G5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R3 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h . s . h h"]), "campus", $d(["tempo", 108, "bar", 8, "chords", "F C Dm Am  Bb F Gm C", "lead", ["triangle", 0.5, 0.08], "melody", "\n            A4 - C5 - F5 - E5 - | E5 - - - C5 - G4 - |\n            F4 - A4 - D5 - C5 - | C5 - - - A4 - - - |\n            Bb4 - D5 - F5 - D5 - | C5 - A4 - F4 - A4 - |\n            G4 - Bb4 - D5 - C5 - | C5 - - - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 . . . F2 . . ."]], "drums", "k . . . h . . ."]), "home", $d(["tempo", 120, "bar", 8, "chords", "G Em C D  G Em Am D", "lead", ["square", 0.25, 0.035], "melody", "\n            B5 - D6 - B5 - G5 - | E5 - G5 - B5 - - - |\n            C6 - B5 - A5 - G5 - | F#5 - A5 - D6 - - - |\n            B5 - G5 - D5 - G5 - | E5 - G5 - B5 - E6 - |\n            C6 - A5 - E5 - A5 - | D6 - - - F#5 - - -", "voices", [["triangle", 0.5, 0.2, "R2 . . R2 . F2 . ."], ["square", 0.125, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h h s . h ."]), "night", $d(["tempo", 84, "bar", 8, "chords", "Am7 Fmaj7 C G  Am7 Fmaj7 Dm7 E7", "lead", ["triangle", 0.5, 0.07], "melody", "\n            C5 - - - E5 - - - | A5 - - - G5 - E5 - |\n            G5 - - - C6 - - - | B5 - - - - - . . |\n            C6 - - - B5 - A5 - | A5 - - - E5 - - - |\n            F5 - A5 - D6 - C6 - | B5 - - - G#5 - - -", "voices", [["triangle", 0.5, 0.16, "R2 - - - F2 - - -"]], "drums", "k . . . . . h ."]), "work", $d(["tempo", 150, "bar", 8, "chords", "D A Bm G  D A G A", "lead", ["square", 0.25, 0.035], "melody", "\n            F#5 - A5 F#5 D5 - A4 - | C#5 - E5 - A5 - - - |\n            B5 - F#5 - D5 - F#5 - | G5 - - - B5 - - - |\n            A5 - F#5 - D6 - A5 - | E5 - C#5 - A4 - C#5 - |\n            B4 - D5 - G5 - B5 - | A5 - - - . . . .", "voices", [["triangle", 0.5, 0.18, "R2 . R2 . F2 . R2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k h s h k h s h"]), "festival", $d(["tempo", 96, "bar", 8, "chords", "Fmaj7 Em7 Dm7 Cmaj7  Fmaj7 Em7 Dm7 G", "lead", ["triangle", 0.5, 0.08], "melody", "\n            A5 - - - G5 - E5 - | G5 - - - - - E5 D5 |\n            F5 - - - E5 - C5 - | E5 - - - - - . . |\n            A5 - C6 - B5 - A5 - | G5 - E5 - B5 - - - |\n            A5 - F5 - D5 - F5 - | G5 - - - - - . .", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . . . s . . h"]), "happy", $d(["tempo", 120, "bar", 8, "chords", "Fmaj7 G7 Em7 Am7  Dm7 G7 Cmaj7 C", "lead", ["triangle", 0.5, 0.08], "melody", "\n            C6 - B5 - A5 - G5 - | F5 - G5 - A5 - B5 - |\n            G5 - - - E5 - G5 - | C6 - - - A5 - - - |\n            D6 - C6 - A5 - F5 - | G5 - - - B5 - D6 - |\n            E6 - - - D6 - B5 - | C6 - - - - - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"]), "sad", $d(["tempo", 76, "bar", 8, "chords", "Am F C E  Am F E Am", "lead", ["triangle", 0.5, 0.07], "melody", "\n            A4 - - - C5 - B4 - | A4 - - - F4 - - - |\n            G4 - - - E4 - G4 - | G#4 - - - - - . . |\n            A4 - - - C5 - E5 - | D5 - - - C5 - A4 - |\n            B4 - - - G#4 - E4 - | A4 - - - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 - - - F2 - - -"]], "drums", ". . . . . . . ."])]);
  $M.MUSIC = MUSIC;
  TITLE = "Hand-Me-Downs";
  $M.TITLE = TITLE;
  BANNER = "HAND-ME-DOWNS";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 7;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#5a2a48";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = [];
  $M.BOXED = BOXED;
  PANEL = "#2a1a2a";
  $M.PANEL = PANEL;
  LOG_BG = "#1e1220";
  $M.LOG_BG = LOG_BG;
  INK = "#fbeef4";
  $M.INK = INK;
  INK_DIM = "#b8a4b4";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#ff8ab8";
  $M.ACCENT = ACCENT;
  GOOD = "#90e8b0";
  $M.GOOD = GOOD;
  BAD = "#ff7a7a";
  $M.BAD = BAD;
  TALK = "#a8d8ff";
  $M.TALK = TALK;
  GOLD = "#ffd870";
  $M.GOLD = GOLD;
  SISTER = "#ffb0d0";
  $M.SISTER = SISTER;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "sister", SISTER, "heart", "#ff9ad0", "roll", "#7a7088", "mad", SISTER, "body", "#e8b0ff", "phone", "#8ad8ff"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "you", "journal", "story", "ending", "feats", "phone"];
  $M.PAGED = PAGED;
  HELP = "HAND-ME-DOWNS\n\nArrow keys / WASD   move; walk into people to\n                    talk (PAST, if they're in\n                    your way), into things to\n                    use them: the dresser in\n                    your room, your desk in the\n                    lecture hall, a toilet, a\n                    fitting room, the bed...\nSpace  wait         Z  wait for something to happen\n       (the Wait button: a moment, till something\n       happens, an hour, or till morning)\nT      talk to someone beside you\nU      use or give something\nE      search\nI      you          J  your diary: what you know\nP      your phone: texts, and invitations to answer\nM      map          V / B  sound / music on and off\n+ / -  zoom         N  new game\n\nEvery morning: the dresser. Knickers, a bra if you\nlike, a top, a bottom (not with a dress), shoes, and,\nonce you've got some, hair things, jewellery, perfume.\nIf you're busty, going without a bra costs Nerve.\nUnderneath counts: lace, or a matching set, gives\nyou Nerve; boyshorts are comfy.\nPeople notice what you wear; some like one style,\nsome another. Same top two days running? People\nnotice that too.\n\nLectures: nine till twelve, one till four, Monday to\nFriday. Sit at your desk (the middle row).\n\nWork: SunnyMart, Hinode Diner or Ribbon Maid Café,\nfive till nine. Ask the manager for a JOB.\n\nYour body: you'll need the loo (the right one); hold\nit too long and you'll have an accident. Your period\nwill come. Kusuri-ya sells what you need. Change at a\ntoilet every few hours while it lasts.\n\nHearts: Kenji, Yui, Ren and Natsuki. Talk, listen,\ngive things, HANG OUT. Words in CAPITALS are worth\nasking about. Ask someone to SAKURA NIGHT, the last\nSunday, in the park; the lanterns go on the river at\nnine.\n\nThe capsule that did this came from a machine. There\nmay be another. By midnight on the 26th, the full\nmoon, you'll have decided who to be.\n\nGamepad: d-pad moves, A waits or chooses, B backs\nout, X talks, Y you, LB uses, RB your diary, View\nmap, Start menu.\n\nEscape closes this; Space, Return or a tap turns\nthe page.\n";
  $M.HELP = HELP;
  CLUES = $d(["capsule", "The pink capsule that did this says MIRACLE GACHA, with a drawing of a winking tanuki. Someone clever might know what was in it.", "kuroda", "Professor Kuroda is analysing the capsule. Come back to the chemistry lab in two days.", "folklore", "Kuroda: 'It isn't chemistry. It's folklore.' Ask someone old about the TANUKI.", "legend", "Mrs. Sato: on rainy nights, the old tanuki of Sakuragaoka sets up his machine in Tanuki Alley, after nine. A new you is a hundred yen. Your old self costs more. And it has to be by the full moon, the 26th.", "price", "The machine in Tanuki Alley: RETURN, ¥10,000. Only on rainy nights, after nine.", "moon", "Old Pon: the blue capsule only works at midnight under the full moon, on the 26th: the night of Sakura Night.", "maid", "Yui works at Ribbon Maid Café, Wednesdays, Fridays and Saturdays.", "court", "Ren is on the tennis court after lectures every weekday, and cooks at Hinode Diner on Tuesdays, Thursdays and Saturdays.", "track", "Natsuki runs in the park on Tuesday and Thursday afternoons, and at seven on weekend mornings; she works at SunnyMart on Mondays, Wednesdays and Fridays.", "arcade", "Kenji is at Galaxy Arcade most evenings.", "cafe", "Yui goes to Café Momo on Mondays and Thursdays after lectures, for the pudding.", "proper", "Ren wants to be asked to Sakura Night properly, in words.", "want_natsuki", "Natsuki, for laps of the park: proper kit. Sporty, three pieces or more. Not elegant, not bold.", "want_kenji", "Kenji, at Galaxy Arcade: come in cosplay (a costume and something for your hair) and he will simply die.", "want_yui", "Yui, at Café Momo: dress cute for her, three pieces or more. Nothing bold.", "want_ren", "Ren, at the river at dusk: elegant, three pieces or more. He notices.", "want_mika", "Mika, in the park: sister outfits. Cute, three pieces or more. NOT the hoodie.", "want_aya", "Aya, wherever you go: wants to be impressed. Your outfit's Style +12 or better.", "comfy", "Kenji likes girls in comfortable things: hoodies, jeans. Bold things make him short-circuit.", "frills", "Natsuki hates frills (she says). She likes sporty things, and tuna onigiri.", "yui_likes", "Yui likes cute things, books, and Café Momo's pudding.", "ren_likes", "Ren likes elegant, cool clothes; cookies; the river at dusk.", "jobs", "Jobs: SunnyMart (¥1100 an hour, Mr. Tanaka), Hinode Diner (¥1200 and dinner, Mrs. Hino), Ribbon Maid Café (¥1300 and tips, Chouchou, if you pass the audition). Five till nine.", "sakura", "Sakura Night: the last Sunday, the 26th, in the park, six till eleven. Lanterns on the river at nine. People go with someone.", "period", "Periods: pads or tampons, changed at a toilet every few hours; painkillers or a hot-water bottle for the cramps; period knickers if you want to stop worrying. Dark bottoms help."]);
  $M.CLUES = CLUES;
  CLUE_WORDS = $d([["mika", "peri"], "period", ["sato", "peri"], "period", ["nurse", "peri"], "period", ["tanaka", "job"], "jobs", ["hino", "job"], "jobs", ["chouchou", "job"], "jobs", ["ren", "job"], "court", ["ren", "tenn"], "court", ["natsuki", "run"], "track", ["natsuki", "trac"], "track", ["natsuki", "job"], "track", ["kenji", "arca"], "arcade", ["yui", "pudd"], "cafe", ["chouchou", "news"], "maid", ["pon", "moon"], "moon", ["aya", "news"], "sakura", ["lantern", "news"], "sakura"]);
  $M.CLUE_WORDS = CLUE_WORDS;
  LOVED_TOPICS = $d([["kenji", "game"], 4, ["kenji", "star"], 4, ["kenji", "raid"], 3, ["yui", "book"], 4, ["yui", "read"], 3, ["yui", "pudd"], 2, ["ren", "cook"], 4, ["ren", "omur"], 3, ["ren", "tenn"], 2, ["natsuki", "run"], 4, ["natsuki", "trac"], 3, ["natsuki", "onig"], 2, ["aya", "clot"], 3, ["aya", "styl"], 3, ["mika", "clot"], 3, ["mika", "hair"], 2]);
  $M.LOVED_TOPICS = LOVED_TOPICS;
  LESSONS = $d(["bra", "the bra (hook it at the front, then spin it round)", "loo", "the ladies' (sit down; there's always a queue; the mirror is where everyone talks)", "skirt", "skirts (knees together; hold the back on stairs)", "period", "periods (pads, painkillers, a hot-water bottle, and no being brave about it)", "tampon", "tampons (read the leaflet; relax; it's fine)", "makeup", "make-up (Aya's way: less than you think, and then a bit more)", "hair", "your hair (Mika's way: brush it from the ends up)", "heels", "heels (small steps, heel first, and always hold the rail)", "no", "saying no (turn round, plant your feet, and be LOUD: they hate loud)", "bag", "the bag (never trust a pocket: everything goes in the bag, and the bag goes everywhere)", "yukata", "the yukata (left over right; right over left is for the dead)", "home", "getting home (walk together, keys ready, and text when you're in)", "runway", "the runway (shoulders back, eyes on the far wall, and never, ever look down)"]);
  $M.LESSONS = LESSONS;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait_menu")], ["talk", "Talk", $attr(self, "talk_near")], ["use", "Use", $attr(self, "use_menu")], ["you", "You", $attr(self, "show_sheet")], ["diary", "Diary", $attr(self, "journal")], ["phone", "Phone", $attr(self, "show_phone")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.feats = (($1240) => {
        const $r = [];
        let k;
        for (const $1241 of $1240) {
          k = $1241;
          if (!($in(k, (($1242) => {
            const $r = new $S();
            let a;
            for (const $1243 of $1242) {
              a = $1243;
              $r.add($get(a, 0));
            }
            return $r;
          })(ACCOMPLISHMENTS)))) continue;
          $r.push(k);
        }
        return $r;
      })(saved.get("feats", []));
      self.heard = [];
      self.pending = [];
      self.interrupt = false;
      self.half = 0;
      self.prev_pos = null;
      self.dress = null;
      self.dress_rows = [];
      self.tryon = null;
      self.sleeping = false;
      return null;
    },
    saved_options: function () {
      const self = this;
      return $d(["feats", self.feats]);
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "talk_near"), "y", $attr(self, "show_sheet"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "journal")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["z Z", $attr(self, "wait_until"), "t T", $attr(self, "talk_near"), "p P", $attr(self, "show_phone")])));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    make_you: $static((who) => {
      let rng, mods, stats, s, v;
      rng = random.Random($fmt("%s:%s:%s", [$get(who, "name"), $get(who, "hobby"), $get(who, "hair")]));
      mods = $get($get(HOBBIES, $get(who, "hobby")), 0);
      stats = $d([]);
      for (const $1244 of STATS) {
        s = $1244;
        v = $add($add($get(BASE, s), mods.get(s, 0)), rng.choice([-1, 0, 0, 1]));
        $set(stats, s, $max2(3, $min2(16, v)));
      }
      return $d(["name", $get(who, "name"), "girl", $get(who, "girl"), "hair", $get(who, "hair"), "hairdo", $get(who, "hairdo"), "eyes", $get(who, "eyes"), "skin", $get(who, "skin"), "hobby", $get(who, "hobby"), "figure", who.get("figure", "Flat"), "stats", stats, "yen", 5000, "items", ["pink capsule"], "wardrobe", $b.list(FIRST_WARDROBE), "wear", $d([]), "dressed", false, "held", 0, "out", 0]);
    }),
    random_who: $static((rng) => {
      let name;
      name = rng.choice(BOY_NAMES);
      return $d(["name", name, "girl", girl_name_for(name), "hair", rng.choice($b.sorted(HAIR, null, null)), "hairdo", rng.choice(HAIRDO), "eyes", rng.choice($b.sorted(EYES, null, null)), "skin", rng.randrange(3), "hobby", rng.choice($b.sorted(HOBBIES, null, null)), "figure", rng.choice(FIGURES)]);
    }),
    ask_you: function (done) {
      const self = this;
      let rng, start, others, girl_names, read, preview, sheet, surprise, chosen;
      rng = random.Random();
      start = self.random_who(rng);
      others = ["Hana", "Sakura", "Mei", "Rin", "Aoi", "Momoka", "Yuna"];
      girl_names = (w) => {
        let boy, first;
        boy = $or($slice($n.join(" ", $n.split(w.get("name", ""))), null, 12), () => $get(start, "name"));
        first = girl_name_for(boy);
        return $add([first], (($1245) => {
          const $r = [];
          let n;
          for (const $1246 of $1245) {
            n = $1246;
            if (!(!$eq(n, first))) continue;
            $r.push(n);
          }
          return $r;
        })(others));
      };
      read = (w) => {
        let name, girl;
        name = $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 12), () => $get(start, "name"));
        girl = w.get("girl");
        if (!$in(girl, girl_names(w))) {
          girl = girl_name_for(name);
        }
        return self.make_you($d(["name", name, "girl", girl, "hair", $get(w, "hair"), "hairdo", $get(w, "hairdo"), "eyes", $get(w, "eyes"), "skin", $n.index(SKINS, $get(w, "skin")), "hobby", $get(w, "hobby"), "figure", w.get("figure", "Flat")]));
      };
      preview = (w) => {
        let p;
        p = read(w);
        return art_pixels(player_pal(p, $d([]), false), player_rows(p, $d([]), false));
      };
      sheet = (w) => {
        let p, hob, out;
        p = read(w);
        hob = $get(HOBBIES, $get(p, "hobby"));
        out = [[$n.join("  ", (($1247) => {
          const $r = [];
          let s;
          for (const $1248 of $1247) {
            s = $1248;
            $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })(STATS)), INK, F(...MONO)]];
        $n.append(out, [$fmt("You're into %s: %s.", [$get(hob, 1), $get(hob, 2)]), INK_DIM, F("Helvetica", 11)]);
        $n.append(out, [$get(FIGURE_TEXT, $get(p, "figure")), INK_DIM, F("Helvetica", 11)]);
        $n.append(out, [$fmt("You're %s, a first-year at Sakuragaoka University, living in your big sister Mika's flat. On the last night of the holidays you ate a sweet from a capsule-toy machine in the rain. Tomorrow morning you'll wake up as %s.", [$get(p, "name"), $get(p, "girl")]), INK_DIM, F("Helvetica", 11, "italic")]);
        return out;
      };
      surprise = (w) => {
        let fresh;
        fresh = self.random_who(rng);
        return $d(["hair", $get(fresh, "hair"), "hairdo", $get(fresh, "hairdo"), "eyes", $get(fresh, "eyes"), "skin", $get(SKINS, $get(fresh, "skin")), "hobby", $get(fresh, "hobby"), "figure", $get(fresh, "figure")]);
      };
      chosen = (w) => {
        done(((w == null) ? null : read(w)));
        return null;
      };
      self.shell.ask_form("You", $d(["heading", ["HAND-ME-DOWNS", F("Helvetica", 15, "bold")], "subheading", "Sakuragaoka, April. You're a first-year, a nerd, and, as of tomorrow morning, a girl.", "name", $get(start, "name"), "name_label", "Your name:", "size", 11, "fields", [$d(["kind", "choice", "key", "girl", "label", "Mika calls you", "values", girl_names, "default", $get(start, "girl"), "menu", true, "label_width", 12]), $d(["kind", "choice", "key", "hair", "label", "Hair", "values", $b.sorted(HAIR, null, null), "default", $get(start, "hair"), "menu", true, "label_width", 12]), $d(["kind", "choice", "key", "hairdo", "label", "Worn", "values", $b.list(HAIRDO), "default", $get(start, "hairdo"), "menu", true, "label_width", 12]), $d(["kind", "choice", "key", "eyes", "label", "Eyes", "values", $b.sorted(EYES, null, null), "default", $get(start, "eyes"), "menu", true, "label_width", 12]), $d(["kind", "choice", "key", "skin", "label", "Skin", "values", $b.list(SKINS), "default", $get(SKINS, $get(start, "skin")), "menu", true, "label_width", 12]), $d(["kind", "choice", "key", "figure", "label", "Figure", "values", $b.list(FIGURES), "default", $get(start, "figure"), "menu", true, "label_width", 12]), $d(["kind", "choice", "key", "hobby", "label", "Into", "values", $b.sorted(HOBBIES, null, null), "default", $get(start, "hobby"), "menu", true, "label_width", 12])], "preview", preview, "preview_column", 1, "preview_zoom", 7, "sheet", sheet, "sheet_wrap", 360, "actions", [["Surprise me", surprise]], "begin", "Begin", "cancel", true]), chosen);
      return null;
    },
    new_game: function (you = null) {
      const self = this;
      let home, got;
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
      self.clues = ["capsule"];
      self.st = $d(["aff", $d(["mika", 30, "kenji", 10, "yui", 5, "ren", 0, "natsuki", 5, "aya", 0]), "told", ["mika"], "once", [], "today", [], "gifts", $d([]), "jobs", [], "earned", 0, "shifts", 0, "need", 30.0, "need_warn", 0, "period", null, "pday", 0, "prot", 0, "relief", 0, "stain", false, "aware", false, "lessons", [], "cure", 0, "cure_at", null, "invited", null, "asked_by", [], "with", null, "confessed", null, "answer", null, "choice", null, "lanterns", false, "ended", null, "news", [], "yesterday", null, "same", false, "worn", [], "absent", 0, "study", 0, "quiz", null, "sus", 0, "met", ["mika"], "hover", null, "plush", 0, "outfits", 0]);
      self.turn = 0;
      self.half = 0;
      self.city_pos = null;
      self.pending = [];
      self.prev_pos = null;
      self.dress = null;
      self.dnames();
      self.paint_you();
      self.reset_view();
      self.shell.log_clear();
      home = self.get_area(["bld", "home"]);
      { const $1249 = home, $1250 = $b.list(self.bed_spot(home));
        self.area = $1249;
        self.pos = $1250;
      }
      self.say($fmt1("Sakuragaoka. %s.", self.date_text()), "quest");
      self.story(OPENING);
      self.layout();
      self.save();
      return null;
    },
    dnames: function () {
      const self = this;
      let p;
      p = $getattr(self, "p", null);
      $set(self.world, "dnames", $d(["me", ($T(p) ? $get(p, "name") : "you"), "girl", ($T(p) ? $get(p, "girl") : "you")]));
      return $get(self.world, "dnames");
    },
    paint_you: function () {
      const self = this;
      let p, px, tiles;
      p = self.p;
      px = art_pixels(player_pal(p, $get(p, "wear"), $get(p, "dressed")), player_rows(p, $get(p, "wear"), $get(p, "dressed")));
      tiles = $d(["you", px, "you@1", $add($slice(px, 1), [$mul([null], 16)])]);
      SPRITES.add("you");
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, new $S(["you"]));
      self.tile_names = $bits("|=", self.tile_names, new $S(tiles));
      if ($T(self.shown)) {
        self.layout();
      }
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, slot, it, city;
      self.setup_world($b.int($get(g, "seed")));
      p = $dict($get(g, "p"));
      if ((!$in(p.get("hobby"), HOBBIES) || !$in(p.get("hair"), HAIR))) {
        throw $err("ValueError", "bad you");
      }
      if ((($1251) => {
        let it;
        for (const $1252 of $1251) {
          it = $1252;
          if (!$in(it, CLOTHES)) return true;
        }
        return false;
      })($get(p, "wardrobe"))) {
        throw $err("ValueError", "bad wardrobe");
      }
      if (!$in(p.get("figure"), FIGURES)) {
        $set(p, "figure", "Flat");
      }
      if (!((($1253) => {
        let it;
        for (const $1254 of $1253) {
          it = $1254;
          if (($get($get(CLOTHES, it), 0) === "shoes")) return true;
        }
        return false;
      })($get(p, "wardrobe")))) {
        $set(p, "wardrobe", $add($get(p, "wardrobe"), (($1255) => {
          const $r = [];
          let it;
          for (const $1256 of $1255) {
            it = $1256;
            if (!(($get($get(CLOTHES, it), 0) === "shoes"))) continue;
            $r.push(it);
          }
          return $r;
        })(FIRST_WARDROBE)));
      }
      for (const $1257 of $b.list(p.get("wear", $d([])).items())) {
        const $1258 = $u($1257);
        slot = $1258[0];
        it = $1258[1];
        if (($T(it) && !$eq($get($get(CLOTHES, it), 0), slot))) {
          $del($get(p, "wear"), slot);
          $get(p, "wear").setdefault($get($get(CLOTHES, it), 0), it);
        }
      }
      self.p = p;
      {
        const $1259 = 0;
        $set(self.p, "held", $1259);
        $set(self.p, "out", $1259);
      }
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.st = $dict($get(g, "st"));
      if (($in("makeup", self.st.get("lessons", [])) && !$in("k_natural", $get(p, "wardrobe")))) {
        $set(p, "wardrobe", $add($get(p, "wardrobe"), ["k_natural"]));
      }
      if ((self.st.get("stalker") === 2)) {
        $set(self.st, "stalker", 1);
      }
      self.turn = $b.int(g.get("turn", 0));
      self.half = 0;
      self.pending = [];
      self.prev_pos = null;
      self.dress = null;
      self.dnames();
      self.reset_view();
      self.paint_you();
      city = self.get_area(["city"]);
      city.seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      self.city_pos = g.get("city_pos");
      self.area = self.get_area($b.tuple($get(g, "key")));
      self.pos = (($1260) => {
        const $r = [];
        let v;
        for (const $1261 of $1260) {
          v = $1261;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      self.say($fmt1("Sakuragaoka, %s.", self.date_text()), "quest");
      self.say("Back again. Press ? for help.", "info");
      self.layout();
      if ($T(self.st.get("ended"))) {
        self.show_ending();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "p", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "seen", pack_bits(self.get_area(["city"]).seen)]);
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
      if ((!$T(n) || !$in(role, $get(self.st, "aff")))) {
        return null;
      }
      aff = $get(self.st, "aff");
      before = $get(aff, role);
      $set(aff, role, $max2(0, $min2(100, $add(before, n))));
      who = $get(FIXED_NAMES, role);
      self.say($fmt("(%s %s %+d%s)", [((n > 0) ? "♥" : "♡"), who, n, ($T(why) ? (": " + why) : "")]), "heart");
      if ((n > 0)) {
        self.sound.play("gold");
        near = (($1262) => {
          let m;
          for (const $1263 of $1262) {
            m = $1263;
            if (!$eq(m.role, role)) continue;
            return m;
          }
          return null;
        })(self.area.mobs);
        if (($T(near) && $in([near.x, near.y], self.visible))) {
          self.flash(near.x, near.y, "heart");
        }
      }
      return null;
    },
    learn_lesson: function (what, stat = null) {
      const self = this;
      if ($in(what, $get(self.st, "lessons"))) {
        return false;
      }
      $n.append($get(self.st, "lessons"), what);
      if ($T(stat)) {
        { const $1264 = $get(self.p, "stats"), $1265 = stat; $set($1264, $1265, ($get($1264, $1265) + 1)); }
        self.say($fmt("(You've learned %s. %s +1.)", [$get($n.split($get(LESSONS, what), " ("), 0), stat]), "good");
      }
      return true;
    },
    cramps: function () {
      const self = this;
      let st;
      st = self.st;
      return ((st.get("period") === "on") && (st.get("pday", 0) < 2) && $ge(self.turn, st.get("relief", 0)));
    },
    stat: function (s) {
      const self = this;
      let p, st, v, need, comfy;
      { const $1266 = self.p, $1267 = self.st;
        p = $1266;
        st = $1267;
      }
      v = $get($get(p, "stats"), s);
      need = st.get("need", 0);
      if ((s === "Style")) {
        v = $iadd(v, ($T($get(p, "dressed")) ? outfit_style($get(p, "wear")) : -2));
        if ($T(st.get("stain"))) {
          v = (v - 3);
        }
        if ($T(st.get("same"))) {
          v = (v - 1);
        }
        if (($T(self.juggling()) && $T($getattr(self, "area", null)) && (self.area.site !== "home"))) {
          v = (v - 1);
        }
        if ($T(self.soaked())) {
          v = (v - 2);
        }
      }
      comfy = $and($get(p, "dressed"), () => ($get(p, "wear").get("panties") === "p_boyshorts"));
      if ((s === "Nerve")) {
        if ($gt(st.get("flashed", 0), self.turn)) {
          v = (v - 1);
        }
        v = $sub(v, self.see_through());
        if ($T(st.get("aware"))) {
          v = (v - ($in($get(p, "wear").get("top"), NEEDS_BRA) ? 2 : 1));
        }
        if (($T($get(p, "dressed")) && $in($get(p, "wear").get("panties"), ["p_lace_black", "p_lace_lav"]))) {
          v = (v + 1);
        }
        if ($T(self.matching())) {
          v = (v + 1);
        }
        if (((need >= 120) && !$T(comfy))) {
          v = (v - 1);
        }
      }
      if ((s === "Smarts")) {
        if ((need >= 120)) {
          v = (v - ($T(comfy) ? 2 : 3));
        } else if (((need >= 90) && !$T(comfy))) {
          v = (v - 1);
        }
      }
      if (((s === "Nerve" || s === "Smarts") && $T(self.cramps()))) {
        v = (v - 2);
      }
      return $max2(1, v);
    },
    test: $f(function (s, mod = 0, label = null, quiet = false) {
      const self = this;
      let r, v, ok;
      r = random.randint(1, 20);
      v = self.stat(s);
      ok = $le($add(r, mod), v);
      if (!$T(quiet)) {
        self.say($fmt("(%s: %d%s against %s %d: %s)", [($T(label) ? label : s), r, ($T(mod) ? $fmt1(" %+d", mod) : ""), s, v, ($T(ok) ? "yes" : "no")]), "roll");
      }
      return ok;
    }, ["s", "mod", "label", "quiet"]),
    spend: function (yen) {
      const self = this;
      if ($T(self.missing("purse"))) {
        return false;
      }
      if ($lt($get(self.p, "yen"), yen)) {
        self.say($fmt("You haven't got ¥%d. You've got ¥%d.", [yen, $get(self.p, "yen")]), "bad");
        return false;
      }
      { const $1268 = self.p, $1269 = "yen"; $set($1268, $1269, $sub($get($1268, $1269), yen)); }
      return true;
    },
    gain: function (item, n = 1) {
      const self = this;
      $n.extend($get(self.p, "items"), $mul([item], n));
      self.sound.play("gold");
      return null;
    },
    has: function (item) {
      const self = this;
      return $in(item, $get(self.p, "items"));
    },
    count: function (item) {
      const self = this;
      return $n.count($get(self.p, "items"), item);
    },
    lose: function (item) {
      const self = this;
      if ($in(item, $get(self.p, "items"))) {
        $n.remove($get(self.p, "items"), item);
      }
      return null;
    },
    day_no: function () {
      const self = this;
      return $sub(self.now(), $K(START.replace, START, [], {hour: 0, minute: 0})).days;
    },
    weather: function (day = null) {
      const self = this;
      let w;
      day = ((day == null) ? self.day_no() : day);
      w = $get(self.world, "weather");
      return (((0 <= day) && (day < $b.len(w))) ? $get(w, day) : "clear");
    },
    weekday: function () {
      const self = this;
      return $mod(self.day_no(), 7);
    },
    school_day: function () {
      const self = this;
      return ((self.weekday() < 5) && (self.day_no() < DAYS));
    },
    in_class: function () {
      const self = this;
      let m, a, b;
      if (!($T(self.school_day()))) {
        return null;
      }
      m = self.clock();
      for (const $1271 of CLASS) {
        const $1272 = $u($1271);
        a = $1272[0];
        b = $1272[1];
        if (($le(a, m) && $lt(m, b))) {
          return [a, b];
        }
      }
      return null;
    },
    festival: function () {
      const self = this;
      return ((self.day_no() === LAST) && (($1273) => $le($get(FEST, 0), $1273) && $lt($1273, $get(FEST, 1)))(self.clock()));
    },
    in_park: function () {
      const self = this;
      return ((self.area.kind === "city") && (($1274) => (25 <= $1274) && ($1274 <= 35))($get(self.pos, 1)));
    },
    at_campus: function () {
      const self = this;
      return ((self.area.site === "campus") || ((self.area.kind === "city") && ($get(self.pos, 0) <= 22) && ($get(self.pos, 1) <= 9)));
    },
    gacha_here: function () {
      const self = this;
      let day, m;
      { const $1275 = self.day_no(), $1276 = self.clock();
        day = $1275;
        m = $1276;
      }
      if ((m >= (21 * 60))) {
        return ((day >= 1) && (self.weather(day) === "rain"));
      }
      if ((m < 120)) {
        return ((day >= 2) && (self.weather((day - 1)) === "rain"));
      }
      return false;
    },
    next_rain: function () {
      const self = this;
      let d;
      for (let $1277 = self.day_no(), $1277e = LAST; $1277 < $1277e; $1277 += 1) {
        d = $1277;
        if (((d >= 1) && (self.weather(d) === "rain"))) {
          return d;
        }
      }
      return null;
    },
    day_name: $static((d) => {
      let t;
      t = $add(START, $K(datetime.timedelta, datetime, [], {days: d}));
      return $fmt("%s the %d%s", [$get(WEEKDAYS, t.weekday()), t.day, $d([1, "st", 2, "nd", 3, "rd", 21, "st", 22, "nd", 23, "rd"]).get(t.day, "th")]);
    }),
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("%s %d April, %02d:%02d", [$slice($get(WEEKDAYS, t.weekday()), null, 3), t.day, t.hour, t.minute]);
    },
    news: function (text) {
      const self = this;
      $n.append($get(self.st, "news"), text);
      $set(self.st, "news", $slice($get(self.st, "news"), -10));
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
    wearing: function (it) {
      const self = this;
      return $and($get(self.p, "dressed"), () => $in(it, $get(self.p, "wear").values()));
    },
    wear_names: function () {
      const self = this;
      let p, w, out, s;
      p = self.p;
      if (!($T($get(p, "dressed")))) {
        return "your pyjamas (blue, with clouds)";
      }
      w = $get(p, "wear");
      out = [$get($get(CLOTHES, $get(w, "top")), 1)];
      if ($T(w.get("bottom"))) {
        $n.append(out, $get($get(CLOTHES, $get(w, "bottom")), 1));
      }
      for (const $1279 of ["shoes", "hair", "jewel", "ears"]) {
        s = $1279;
        if ($T(w.get(s))) {
          $n.append(out, $get($get(CLOTHES, $get(w, s)), 1));
        }
      }
      return $n.join(", ", out);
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
      return ((m >= ((19 * 60) + 30)) || (m < (5 * 60)));
    },
    where: function (role) {
      const self = this;
      let st, hv, day, m, wd, days, a, b, place, site, spot;
      st = $getattr(self, "st", null);
      if (!$T(st)) {
        return null;
      }
      if ($eq(st.get("with"), role)) {
        return null;
      }
      hv = st.get("hover");
      if (($T(hv) && $eq($get(hv, 0), role) && $lt(self.turn, $get(hv, 2)))) {
        return $b.tuple($get(hv, 1));
      }
      { const $1280 = self.day_no(), $1281 = self.clock();
        day = $1280;
        m = $1281;
      }
      if ((role === "pon")) {
        return ($T(self.gacha_here()) ? ["city", "gacha_man"] : null);
      }
      if (((day === LAST) && ($le($get(FEST, 0), m) && $lt(m, $get(FEST, 1))))) {
        if (($eq(role, st.get("invited")) && (m < LANTERNS))) {
          return ["city", "park_gate"];
        }
        if ($in(role, FEST_ROLES)) {
          return ["city", (role + "_fest")];
        }
        if ((role === "lantern")) {
          return ["city", "lantern"];
        }
      }
      if ((role === "lantern")) {
        return null;
      }
      wd = $b.str($mod(day, 7));
      for (const $1282 of SCHEDULE.get(role, [])) {
        const $1283 = $u($1282);
        days = $1283[0];
        a = $1283[1];
        b = $1283[2];
        place = $1283[3];
        if (($in(wd, days) && ($le(a, m) && $lt(m, b)))) {
          {
            const $1284 = $n.split(place, ":");
            const $1285 = $u($1284);
            site = $1285[0];
            spot = $1285[1];
          }
          return [site, spot];
        }
      }
      return null;
    },
    spot_pos: function (area, spot) {
      const self = this;
      if ((area.kind === "city")) {
        return $or(CITY_SPOTS.get(spot), () => DATE_SPOTS.get(spot));
      }
      return area.spots.get(spot);
    },
    settle: function (area) {
      const self = this;
      let site, allies, keep, m, here, role, w, pos, gx, gy;
      site = ((area.kind === "city") ? "city" : area.site);
      allies = (($1286) => {
        const $r = new $S();
        let m;
        for (const $1287 of $1286) {
          m = $1287;
          if (!$T(m.ally)) continue;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      keep = [];
      for (const $1288 of area.mobs) {
        m = $1288;
        if (($T(m.ally) || $T($getattr(m, "stalker", false)))) {
          $n.append(keep, m);
        } else if (($T(m.role) && $T(self.where(m.role)) && $eq($get(self.where(m.role), 0), site))) {
          $n.append(keep, m);
        }
      }
      area.mobs = keep;
      here = (($1289) => {
        const $r = new $S();
        let m;
        for (const $1290 of $1289) {
          m = $1290;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      for (const $1291 of ROLES) {
        role = $1291;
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
      for (const $1292 of area.mobs) {
        m = $1292;
        if (($T(m.ally) || !$T(m.role) || $T(m.roam))) {
          continue;
        }
        w = self.where(m.role);
        pos = ($T(w) ? self.spot_pos(area, $get(w, 1)) : null);
        if (($T(pos) && !$eq([m.x, m.y], pos) && !($T(area.mob_at(...pos))) && !(((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos))))) {
          {
            const $1293 = pos;
            const $1294 = $u($1293);
            m.x = $1294[0];
            m.y = $1294[1];
          }
          m.home = pos;
        }
      }
      if ((area.kind === "city")) {
        {
          const $1295 = GACHA;
          const $1296 = $u($1295);
          gx = $1296[0];
          gy = $1296[1];
        }
        $set($get(area.grid, gy), gx, ($T(self.gacha_here()) ? "gacha" : "alley"));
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
          const $1297 = q.popleft();
          const $1298 = $u($1297);
          cx = $1298[0];
          cy = $1298[1];
        }
        if ((!$eq([cx, cy], [x, y]) && $T(ok(cx, cy)) && !($T(a.mob_at(cx, cy))) && !$in([cx, cy], a.links) && !$in($get($get(a.grid, cy), cx), ["exit", "stairs_up", "stairs_down"]) && !(((a === $getattr(self, "area", null)) && $eq([cx, cy], self.pos))))) {
          return [cx, cy];
        }
        for (const $1299 of DIRS) {
          const $1300 = $u($1299);
          dx = $1300[0];
          dy = $1300[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && !$in($get($get(a.grid, $get(n, 1)), $get(n, 0)), $bits("|", a.opaque, new $S(["fence"]))))) {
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
      before = (($1301) => {
        const $r = new $S();
        let m;
        for (const $1302 of $1301) {
          m = $1302;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      self.settle(a);
      self.sync_allies();
      if ((a.kind === "inside")) {
        for (const $1303 of a.mobs) {
          m = $1303;
          if (($T(m.role) && !$in(m.role, before) && !$T(m.ally) && $in([m.x, m.y], self.visible))) {
            self.say($fmt1("%s comes in.", self.speaker(m)), "info");
          }
        }
      }
      return null;
    },
    sync_allies: function () {
      const self = this;
      let want, a, pos, m;
      want = self.st.get("with");
      for (const $1304 of self.cache.values()) {
        a = $1304;
        if ((a === self.area)) {
          continue;
        }
        a.mobs = (($1305) => {
          const $r = [];
          let m;
          for (const $1306 of $1305) {
            m = $1306;
            if (!(!$T(m.ally))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
      }
      a = self.area;
      a.mobs = (($1307) => {
        const $r = [];
        let m;
        for (const $1308 of $1307) {
          m = $1308;
          if (!((!$T(m.ally) || $eq(m.role, want)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if ((!$T(want) || $T(self.ally_mob(want)))) {
        return null;
      }
      a.mobs = (($1309) => {
        const $r = [];
        let m;
        for (const $1310 of $1309) {
          m = $1310;
          if (!(!$eq(m.role, want))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      pos = self.near_free(a, ...self.pos);
      if (!$T(pos)) {
        return null;
      }
      m = make_person(self.world, want, ...pos);
      m.ally = true;
      m.known = true;
      $n.append(a.mobs, m);
      return null;
    },
    ally_mob: function (role) {
      const self = this;
      let a, m;
      a = $getattr(self, "area", null);
      for (const $1311 of ($T(a) ? a.mobs : [])) {
        m = $1311;
        if (($T(m.ally) && $eq(m.role, role))) {
          return m;
        }
      }
      return null;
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
      if ((d <= 1)) {
        return null;
      }
      ok = ((x, y) => $in($get($get(self.area.grid, y), x), WALKABLE));
      prev = self.prev_pos;
      if (($T(prev) && (($b.abs($sub($get(prev, 0), $get(self.pos, 0))) + $b.abs($sub($get(prev, 1), $get(self.pos, 1)))) === 1) && $T(ok(...prev)) && !($T(self.area.mob_at(...prev))) && (d <= 3))) {
        {
          const $1312 = prev;
          const $1313 = $u($1312);
          mob.x = $1313[0];
          mob.y = $1313[1];
        }
        return null;
      }
      if (((d > 8) || !($T(self.path_step(mob, $b.tuple(self.pos), ok))))) {
        pos = $K(self.near_free, self, [self.area, ...self.pos], {ok: ok});
        if ($T(pos)) {
          {
            const $1315 = pos;
            const $1316 = $u($1315);
            mob.x = $1316[0];
            mob.y = $1316[1];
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
        for (const $1317 of DIRS) {
          const $1318 = $u($1317);
          dx = $1318[0];
          dy = $1318[1];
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
        const $1319 = found;
        const $1320 = $u($1319);
        mob.x = $1320[0];
        mob.y = $1320[1];
      }
      return true;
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
      let sid, mika;
      sid = self.area.site;
      if (((sid === "home") && !($T($get(self.p, "dressed"))))) {
        self.not_dressed();
        return null;
      }
      mika = ((sid === "home") && $and(self.where("mika"), () => ($get(self.where("mika"), 0) === "home")));
      if (($T(self.juggling()) && !$in("g_tote", $get(self.p, "wardrobe")) && (sid === "home") && ($T(mika) || $T(self.once("pockets"))))) {
        if ($T(mika)) {
          $n.append($get(self.st, "once"), "pockets");
          $K(self.give_tote, self, [], {wear: true});
          self.story(POCKETS_MIKA);
          self.love("mika", 2);
          return null;
        }
        self.story(POCKETS_ALONE);
      }
      self.enter(self.get_area(["city"]), self.front_of(sid));
      return null;
    },
    not_dressed: function () {
      const self = this;
      if (($T(self.where("mika")) && ($get(self.where("mika"), 0) === "home"))) {
        self.say($n.replace("Mika, from somewhere in the flat: 'You are NOT going out in your pyjamas! The DRESSER, {girl}!'", "{girl}", $get(self.p, "girl")), "sister");
      } else {
        self.say("You're in your pyjamas. The cloud ones. You are not going outside in the cloud ones. (The dresser in your room.)", "info");
      }
      self.sound.play("bump");
      return null;
    },
    front_of: function (sid) {
      const self = this;
      let _, x0, x1, side, dx, x, y;
      if ((sid === "campus")) {
        return [$get(CAMPUS_DOOR, 0), ($get(CAMPUS_DOOR, 1) + 1)];
      }
      if ((sid === "home")) {
        return [$get(HOME_DOOR, 0), ($get(HOME_DOOR, 1) + 1)];
      }
      if ($in(sid, WC_DOORS)) {
        {
          const $1322 = $get(WC_DOORS, sid);
          const $1323 = $u($1322);
          x = $1323[0];
          y = $1323[1];
        }
        return [x, (y + 1)];
      }
      {
        const $1324 = $get(SITES, sid);
        const $1325 = $u($1324);
        _ = $1325[0];
        x0 = $1325[1];
        x1 = $1325[2];
        side = $1325[3];
        _ = $1325[4];
        _ = $1325[5];
        dx = $1325[6];
        _ = $1325[7];
      }
      return [dx, ((side === "N") ? (NORTH_FRONT + 1) : (SOUTH_FRONT - 1))];
    },
    open_now: function (sid) {
      const self = this;
      let m, keeper;
      m = self.clock();
      if ((sid === "home" || sid === "wc_f" || sid === "wc_m")) {
        return [true, ""];
      }
      if ((sid === "campus")) {
        if (((self.weekday() >= 5) && !(((self.weekday() === 5) && ((480 <= m) && (m < 1080)))))) {
          return [false, "The university's locked for the weekend. (It's open on Saturday daytimes, for the keen.)"];
        }
        if (!(((450 <= m) && (m < 1200)))) {
          return [false, "The university's locked at night."];
        }
        return [true, ""];
      }
      if ((sid === "arcade")) {
        if (((600 <= m) && (m < 1380))) {
          return [true, ""];
        }
        return [false, "Galaxy Arcade's shutters are down."];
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
      {
        const $1326 = self.open_now(sid);
        const $1327 = $u($1326);
        ok = $1327[0];
        why = $1327[1];
      }
      if (!$T(ok)) {
        self.say(why, "info");
        self.sound.play("bump");
        return null;
      }
      if ((sid === "wc_m")) {
        self.wrong_loo();
        return null;
      }
      if (((sid === "home") && $T(self.st.get("lost", $d([])).get("keys")))) {
        if ((!($T(self.where("mika"))) || ($get(self.where("mika"), 0) !== "home"))) {
          self.missing("keys");
          self.sound.play("bump");
          return null;
        }
        self.say(fill($fmt1("You ring the bell. Mika opens the door, looks at your empty hands, and says, 'Keys at %s?' in a voice of infinite patience.", self.site_name($get($get(self.st, "lost"), "keys"))), self.world), "sister");
      } else if ((!(sid === "home" || sid === "wc_f") && $T(self.juggling()) && (random.random() < 0.25))) {
        self.put_down(sid);
      }
      area = self.get_area(["bld", sid]);
      self.enter(area, area.start);
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, sid, key, at_cafe;
      a = self.area;
      sid = a.site;
      self.found_things(sid);
      for (const $1328 of EVENTS) {
        key = $1328;
        self.event_here(key);
      }
      if (((sid === "campus") && $T(self.in_class()) && $T(self.once("first_class_hint")))) {
        self.say("A lecture's on. Your desk is in the middle row of the lecture hall, on the left: walk into it to sit down.", "info");
      }
      if (((sid === "boutique" || sid === "thrift") && $T(self.once(("hint_booth:" + sid))))) {
        self.say("There's a fitting room at the back: walk into the curtain to change into anything you've got.", "info");
      }
      if (((sid === "maid") && !$in("maid", $get(self.st, "jobs")) && $T(self.once("maid_first")))) {
        self.say("'WELCOME HOME, MISTRESS!' say three maids at once. One of them, half hidden behind a tray, is Yui Hoshino from literature. She sees you and goes white.", "info");
        self.learn("maid");
      }
      if ((a.kind === "city")) {
        self.lanterns_check();
        at_cafe = $eq($b.list(self.pos), $b.list(self.front_of("maid")));
        if (($T(at_cafe) && $T(self.done_today("yui_walk")) && $T(self.today("yui_walked")))) {
          self.walk_with_yui();
        } else if (($T(self.st.get("stalk_tonight")) && (self.st.get("stalker") === 1) && $T(at_cafe))) {
          self.stalker_appears();
        }
      }
      if (((sid === "home") && (self.st.get("stalker") === 2))) {
        self.stalker_at_home();
      }
      return null;
    },
    pass_time: $f(function (minutes, quiet = false, waiting = false) {
      const self = this;
      let before, _;
      self.interrupt = false;
      before = self.on_screen();
      self.doing = !$T(waiting);
      try {
        for (let $1329 = 0, $1329e = minutes; $1329 < $1329e; $1329 += 1) {
          _ = $1329;
          self.turn = (self.turn + 1);
          self.timers();
          if (($T(self.st.get("ended")) || ($T(waiting) && $T(self.interrupt)))) {
            break;
          }
          if ((($T(self.overlay) || $T(self.menu)) && !$eq(self.on_screen(), before))) {
            break;
          }
        }
      } finally {
        self.doing = false;
      }
      self.refresh_people();
      self.render();
      self.run_pending();
      return null;
    }, ["minutes", "quiet", "waiting"]),
    on_screen: function () {
      const self = this;
      return [self.overlay, ($T(self.overlay) ? self.overlay_text : null), ($T(self.menu) ? $b.id(self.menu) : null)];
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
      for (const $1330 of $b.list(a.mobs)) {
        mob = $1330;
        if (($T(self.overlay) || (self.area !== a) || $T(self.menu))) {
          break;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.ally)) {
          self.ally_follow(mob);
        } else if ($T($getattr(mob, "stalker", false))) {
          self.stalk(mob);
        } else if ($T(mob.roam)) {
          self.wander(mob);
        }
      }
      if (!(($T(self.overlay) || $T(self.menu) || $T(self.talk)))) {
        self.rain_step();
        self.gust();
        self.street_odd();
      }
      self.render();
      self.run_pending();
      return null;
    },
    skirt_risk: function () {
      const self = this;
      let p, top, bottom, it;
      p = self.p;
      if (!($T($get(p, "dressed")))) {
        return 0;
      }
      { const $1331 = $get(p, "wear").get("top"), $1332 = $get(p, "wear").get("bottom");
        top = $1331;
        bottom = $1332;
      }
      if (($T(top) && $in($get($get(CLOTHES, top), 4), DONE_UP))) {
        return 0;
      }
      it = ($in(top, DRESSES) ? top : bottom);
      return ($T(it) ? WIND_RISK.get($get($get(CLOTHES, it), 4), 0) : 0);
    },
    street_odd: function () {
      const self = this;
      let odd;
      odd = ($T($get(self.p, "dressed")) ? odd_look($get(self.p, "wear")) : null);
      if (($T(odd) && (self.area.kind === "city") && (random.random() < (1 / 15)) && $T(self.today("street_odd")))) {
        self.say(random.choice($get(ODD_STREET, odd)), "info");
      }
      return null;
    },
    soaked: function () {
      const self = this;
      return $gt(self.st.get("soaked_until", 0), self.turn);
    },
    see_through: function () {
      const self = this;
      let p, st;
      { const $1333 = self.p, $1334 = self.st;
        p = $1333;
        st = $1334;
      }
      if ((!($T(self.soaked())) || !($T($get(p, "dressed"))) || $T(st.get("jacket")) || !$in($get(p, "wear").get("top"), SHEER) || $T($get(p, "wear").get("cami")))) {
        return 0;
      }
      return ($T($get(p, "wear").get("bra")) ? 2 : 3);
    },
    rain_step: function () {
      const self = this;
      let st, p, out, text, top;
      { const $1335 = self.st, $1336 = self.p;
        st = $1335;
        p = $1336;
      }
      out = ((self.area.kind === "city") && (self.weather() === "rain"));
      if (($T(out) && $T(self.has("umbrella")))) {
        if ($T(self.today("umbrella_up"))) {
          self.say(UMBRELLA_UP, "info");
        }
        out = false;
      }
      if (!$T(out)) {
        $set(st, "rain_steps", 0);
        if (($T(st.get("soaked_until")) && !($T(self.soaked())))) {
          $set(st, "soaked_until", 0);
          self.say(DRIED, "info");
        }
        return null;
      }
      $set(st, "rain_steps", (st.get("rain_steps", 0) + 1));
      if ($T(self.soaked())) {
        $set(st, "soaked_until", (self.turn + SOAK_TIME));
      } else if (($get(st, "rain_steps") >= SOAK_STEPS)) {
        $set(st, "soaked_until", (self.turn + SOAK_TIME));
        self.once("soaked");
        text = SOAKED;
        top = ($T($get(p, "dressed")) ? $get(p, "wear").get("top") : null);
        if (($in(top, SHEER) && !($T(st.get("jacket"))) && $T($get(p, "wear").get("cami")))) {
          text = $iadd(text, $fmt1(" Your %s goes clingy, but the camisole under it does its job: nothing shows.", $get($n.split($get($get(CLOTHES, top), 1), " ("), 0)));
          self.once("cami_saved");
        } else if (($in(top, SHEER) && !($T(st.get("jacket"))))) {
          text = $iadd(text, (" " + $n.replace(($T($get(p, "wear").get("bra")) ? SEE_THROUGH : SEE_THROUGH_BARE), "{top}", $get($n.split($get($get(CLOTHES, top), 1), " ("), 0))));
        }
        self.say(text, "body");
      }
      if ($T(self.soaked())) {
        self.jacket_offer();
      }
      return null;
    },
    jacket_offer: function () {
      const self = this;
      let st, x, y, m, r, what, lend, back;
      st = self.st;
      if ($T(st.get("jacket"))) {
        return null;
      }
      {
        const $1337 = self.pos;
        const $1338 = $u($1337);
        x = $1338[0];
        y = $1338[1];
      }
      for (const $1339 of self.area.mobs) {
        m = $1339;
        r = m.role;
        if (($in(r, JACKET_LEND) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 4) && !$in(r, st.get("parted", [])) && ($in(r, st.get("kissed", [])) || ($get(st, "aff").get(r, 0) >= 25)) && !$in(("jacket:" + r), $get(st, "once")))) {
          self.once(("jacket:" + r));
          $set(st, "jacket", [r, self.day_no()]);
          {
            const $1340 = $get(JACKET_LEND, r);
            const $1341 = $u($1340);
            what = $1341[0];
            lend = $1341[1];
            back = $1341[2];
          }
          self.story($fmt("%s\n\n%s\n\n(You're wearing %s. Nobody can see through anything now. Give it back next time you see them.)", [$n.upper(what), fill(lend, self.world), what]));
          self.love(r, JACKET_LOVE);
          return null;
        }
      }
      return null;
    },
    jacket_return: function (mob) {
      const self = this;
      let st, j;
      st = self.st;
      j = st.get("jacket");
      if ((!$T(j) || !$eq($get(j, 0), mob.role) || $eq($get(j, 1), self.day_no()))) {
        return null;
      }
      $n.pop(st, "jacket");
      self.once(("jacket_back:" + mob.role));
      self.say(fill($get($get(JACKET_LEND, mob.role), 2), self.world), "heart");
      self.love(mob.role, JACKET_BACK);
      return null;
    },
    gust: function (force = false) {
      const self = this;
      let st, risk, legs, mod, knick, x, y, seen;
      st = self.st;
      risk = self.skirt_risk();
      if ((!$T(risk) || (self.area.kind !== "city") || (self.weather() !== "windy") || (!$T(force) && ($lt(self.turn, st.get("gust_at", 0)) || (random.random() > (1 / 30)))))) {
        return null;
      }
      $set(st, "gust_at", (self.turn + 45));
      legs = $get(self.p, "wear").get("legs");
      mod = (((risk - ($in("skirt", $get(st, "lessons")) ? 3 : 0)) - ($T($get(self.p, "wear").get("bag")) ? 2 : 0)) - (($T(legs) && !$in(legs, SOCKS)) ? 2 : 0));
      if ($T(self.test("Nerve", mod, "Nerve, a gust of wind"))) {
        self.say(random.choice(GUST_SAVED), "body");
        self.once("gust_saved");
        return null;
      }
      if ($in(legs, OPAQUE_TIGHTS)) {
        self.say(GUST_TIGHTS, "body");
        self.once("gust_tights");
        return null;
      }
      knick = $get(self.p, "wear").get("panties");
      self.say($add((random.choice(GUST_LOST) + " "), GUST_KNICKERS.get(knick, "White cotton, for everyone. It could have been worse. You can't think how, just now.")), "body");
      {
        const $1342 = self.pos;
        const $1343 = $u($1342);
        x = $1343[0];
        y = $1343[1];
      }
      seen = (($1344) => {
        const $r = [];
        let m;
        for (const $1345 of $1344) {
          m = $1345;
          if (!(($in(m.role, GUST_SEEN) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 5)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if ($T(seen)) {
        self.say(fill($get(GUST_SEEN, $get(seen, 0).role), self.world), "talk");
      }
      $set(st, "flashed", (self.turn + 120));
      self.say($fmt1("(Nerve -1 for a couple of hours. %s)", (!$in("skirt", $get(st, "lessons")) ? "Next time: knees together, a hand on the back." : (!($T($get(self.p, "wear").get("bag"))) ? "A bag to hold it down would help." : "The wind always wins in the end."))), "info");
      return null;
    },
    wander: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if ((random.random() > 0.3)) {
        return null;
      }
      {
        const $1346 = random.choice(DIRS);
        const $1347 = $u($1346);
        dx = $1347[0];
        dy = $1347[1];
      }
      { const $1348 = $add(mob.x, dx), $1349 = $add(mob.y, dy);
        x = $1348;
        y = $1349;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, y], a.links) && ((mob.home == null) || (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 8)))) {
        { const $1350 = x, $1351 = y;
          mob.x = $1350;
          mob.y = $1351;
        }
      }
      return null;
    },
    check_feats: function () {
      const self = this;
      let key, title, what, done;
      for (const $1352 of ACCOMPLISHMENTS) {
        const $1353 = $u($1352);
        key = $1353[0];
        title = $1353[1];
        what = $1353[2];
        done = $1353[3];
        if ((!$in(key, self.feats) && $T(done(self)))) {
          $n.append(self.feats, key);
          $n.append(self.st.setdefault("feats_now", []), key);
          self.sound.play("quest");
          self.say($fmt("★ ACCOMPLISHMENT: %s. %s", [title, what]), "good");
        }
      }
      return null;
    },
    text: $f(function (role, msg, kind = "text") {
      const self = this;
      let st, phone;
      st = self.st;
      phone = st.setdefault("phone", []);
      $n.append(phone, [self.turn, role, msg, kind]);
      $dels(phone, null, -40);
      $set(st, "unread", (st.get("unread", 0) + 1));
      self.phone_badge();
      self.say($fmt("Your phone buzzes. %s: %s  (P: phone)", [$get(FIXED_NAMES, role), msg]), "phone");
      self.sound.play("gold");
      self.interrupt = true;
      return null;
    }, ["role", "msg", "kind"]),
    phone_tick: function () {
      const self = this;
      let st, m, t, inv, home, today, sent, who, r, left, i;
      { const $1354 = self.st, $1355 = self.clock(), $1356 = self.turn;
        st = $1354;
        m = $1355;
        t = $1356;
      }
      inv = st.get("invite");
      if ($T(inv)) {
        self.invite_check(inv);
      }
      if (($T($mod(m, 30)) || $T(self.in_class()) || $T(self.talk) || $T(st.get("ended")))) {
        return null;
      }
      home = $and($getattr(self, "area", null), () => (self.area.site === "home"));
      if (((m >= (22 * 60)) && !$T(home) && $T(self.once($fmt1("mika_late:%d", self.day_no()))))) {
        self.text("mika", MIKA_LATE);
        return null;
      }
      if (!((((9 * 60) <= m) && (m < (22 * 60))))) {
        return null;
      }
      today = self.day_no();
      if (((m >= (18 * 60)) && !$T(inv) && !($T($getattr(self, "doing", false))))) {
        who = (($1357) => {
          const $r = [];
          let r;
          for (const $1358 of $1357) {
            r = $1358;
            if (!($T(self.wants_night(r)))) continue;
            $r.push(r);
          }
          return $r;
        })(NIGHT_TEXT);
        if (($T(who) && (random.random() < NIGHT_ODDS))) {
          self.invite_night(random.choice(who));
          return null;
        }
      }
      sent = (($1359) => {
        const $r = [];
        let x;
        for (const $1360 of $1359) {
          x = $1360;
          if (!((Math.floor($add($get(x, 0), $mul(START.hour, 60)) / DAY) === today))) continue;
          $r.push(x);
        }
        return $r;
      })(st.get("phone", []));
      if (($b.len(sent) >= TEXTS_A_DAY)) {
        return null;
      }
      if (((self.weather() === "rain") && !($T(self.has("umbrella"))) && !$T(home) && (m >= (10 * 60)))) {
        who = (($1361) => {
          const $r = [];
          let r;
          for (const $1362 of $1361) {
            r = $1362;
            if (!($T(self.can_text(r)))) continue;
            $r.push(r);
          }
          return $r;
        })(RAIN_TEXT);
        if (($T(who) && $T(self.today("rain_text")))) {
          self.text(random.choice(who), (($b.len(who) === 1) ? $get(RAIN_TEXT, $get(who, 0)) : $get(RAIN_TEXT, random.choice(who))));
          return null;
        }
      }
      if ((random.random() > (1 / 7))) {
        return null;
      }
      who = (($1363) => {
        const $r = [];
        let r;
        for (const $1364 of $1363) {
          r = $1364;
          if (!($T(self.can_text(r)))) continue;
          $r.push(r);
        }
        return $r;
      })(TEXTS);
      if (!$T(who)) {
        return null;
      }
      r = random.choice(who);
      if ((!$T(inv) && !($T($getattr(self, "doing", false))) && (((10 * 60) <= m) && (m <= ((18 * 60) + 30))) && ($get(st, "aff").get(r, 0) >= 20) && !($T(self.done_today(("hang:" + r)))) && (random.random() < 0.4))) {
        self.invite(r);
        return null;
      }
      left = (() => {
        const $r = [];
        let i;
        for (let $1366 = 0, $1366e = $b.len($get(TEXTS, r)); $1366 < $1366e; $1366 += 1) {
          i = $1366;
          if (!(!$in($fmt("text:%s:%d", [r, i]), $get(st, "once")))) continue;
          $r.push(i);
        }
        return $r;
      })();
      if ($T(left)) {
        i = random.choice(left);
        self.once($fmt("text:%s:%d", [r, i]));
        self.text(r, $get($get(TEXTS, r), i));
      }
      return null;
    },
    can_text: function (role) {
      const self = this;
      let st;
      st = self.st;
      return ($in(role, st.get("met", [])) && $in(role, $get(st, "aff")) && !$in(role, st.get("parted", [])) && ((role === "mika") || ($get($get(st, "aff"), role) >= 10)));
    },
    invite: function (role) {
      const self = this;
      let m, at, likes, where, turn;
      m = self.clock();
      at = Math.min(((20 * 60) + 30), ((Math.floor(m / 30) + random.randint(2, 5)) * 30));
      likes = $get(OUTING_WHO, role);
      where = $b.max((($1367) => {
        const $r = [];
        let w;
        for (const $1368 of $1367) {
          w = $1368;
          if (!((((w !== "river") || (at >= ((17 * 60) + 30))) && ((w !== "track") || (role === "natsuki"))))) continue;
          $r.push(w);
        }
        return $r;
      })(likes), ((w) => $get(likes, w)), null);
      turn = (self.turn + (at - m));
      $set(self.st, "invite", $d(["role", role, "where", where, "at", turn, "yes", null]));
      self.text(role, $n.replace($n.replace($get(INVITE, role), "{place}", $get(PLACES, where)), "{time}", $fmt1("%d:%02d", $b.divmod(at, 60))), "invite");
      self.say("(An invitation. P to answer it.)", "info");
      self.interrupt = true;
      return null;
    },
    wants_night: function (role) {
      const self = this;
      let st, day;
      { const $1369 = self.st, $1370 = self.day_no();
        st = $1369;
        day = $1370;
      }
      return $and(self.can_text(role), () => $and(self.can_stay(role), () => (($sub(day, st.get("night_text", -9)) >= NIGHT_GAP) && !((($1371) => {
        let key, d, a, b, site;
        for (const $1372 of $1371) {
          const $1373 = $u($1372);
          key = $1373[0];
          const $1374 = $u($1373[1]);
          d = $1374[0];
          a = $1374[1];
          b = $1374[2];
          site = $1374[3];
          if (($eq(d, day) && (b > (18 * 60)) && $in(self.ev(key), ["yes", "on"]))) return true;
        }
        return false;
      })(EVENTS.items())))));
    },
    invite_night: function (role) {
      const self = this;
      let m, at, where;
      m = self.clock();
      at = Math.max((21 * 60), ((Math.floor(m / 30) + random.randint(2, 3)) * 30));
      where = ((self.weather() === "rain") ? "arcade" : $get(NIGHT_PLACE, role));
      $set(self.st, "night_text", self.day_no());
      $set(self.st, "invite", $d(["role", role, "where", where, "at", ((self.turn + at) - m), "yes", null, "night", true]));
      self.text(role, $n.replace($n.replace(random.choice($get(NIGHT_TEXT, role)), "{place}", $get(PLACES, where)), "{time}", $fmt1("%d:%02d", $b.divmod(at, 60))), "invite");
      self.say("(An invitation, for the night. P to answer it.)", "info");
      return null;
    },
    meet_night: function (role, where) {
      const self = this;
      let who, mob, not_now;
      if (($T(self.st.get("ended")) || !($T(self.can_stay(role))))) {
        return null;
      }
      who = $get(FIXED_NAMES, role);
      $set(self.st, "hover", [role, ((where === "arcade") ? [where, "1"] : ["city", where]), (self.turn + 20)]);
      self.refresh_people();
      mob = { role: role };
      not_now = () => {
        self.say($n.replace(NIGHT_NOT_NOW, "{who}", who), "heart");
        return null;
      };
      $K(self.open_menu, self, [$n.replace($n.replace(NIGHT_MEET, "{who}", who), "{place}", $get(PLACES, where)), [["Spend the night", (() => self.night_together(mob))], ["Not tonight", not_now]]], {cancel: not_now});
      return null;
    },
    invite_check: function (inv) {
      const self = this;
      let st, t, role, night;
      { const $1376 = self.st, $1377 = self.turn, $1378 = $get(inv, "role");
        st = $1376;
        t = $1377;
        role = $1378;
      }
      night = inv.get("night");
      if (($T(night) && ($in(role, st.get("parted", [])) || $T(self.done_today("night"))))) {
        $n.pop(st, "invite");
        return null;
      }
      if (($get(inv, "yes") == null)) {
        if ($gt(t, $get(inv, "at"))) {
          $n.pop(st, "invite");
          self.text(role, $get(($T(night) ? NIGHT_LAPSED : INVITE_LAPSED), role));
        }
        return null;
      }
      if ((((($get(inv, "at") - 30) <= t) && $le(t, $get(inv, "at"))) && !($T(inv.get("nudged"))) && !($T(self.at_place($get(inv, "where")))))) {
        $set(inv, "nudged", true);
        self.say($fmt1("(It's nearly time: %s. Better go!)", self.invite_text(inv)), "phone");
        self.interrupt = true;
      }
      if ((t > ($get(inv, "at") + 60))) {
        $n.pop(st, "invite");
        self.text(role, $get(INVITE_MISSED, role));
        self.love(role, -MISSED_LOVE);
        return null;
      }
      if (((t >= ($get(inv, "at") - 30)) && $T(self.at_place($get(inv, "where"))) && !(($T(self.overlay) || $T(self.menu) || $T(self.talk))))) {
        $n.pop(st, "invite");
        self.once(("kept:" + role));
        if ($T(night)) {
          self.love(role, KEPT_LOVE);
          $n.append(self.pending, ["fn", (() => self.meet_night(role, $get(inv, "where")))]);
          self.interrupt = true;
          return null;
        }
        self.say(fill($n.replace(INVITE_MET, "{who}", $get(FIXED_NAMES, role)), self.world), "heart");
        self.love(role, KEPT_LOVE);
        self.outing({ role: role }, $get(inv, "where"));
      }
      return null;
    },
    at_place: function (where) {
      const self = this;
      let a, x, y;
      a = self.area;
      if ((where === "cafe" || where === "arcade")) {
        return $eq(a.key, ["bld", where]);
      }
      if ((a.kind !== "city")) {
        return false;
      }
      if ((where === "river")) {
        {
          const $1379 = $get(DATE_SPOTS, "river");
          const $1380 = $u($1379);
          x = $1380[0];
          y = $1380[1];
        }
        return (($b.abs($sub($get(self.pos, 0), x)) + $b.abs($sub($get(self.pos, 1), y))) <= 6);
      }
      return self.in_park();
    },
    invite_text: function (inv) {
      const self = this;
      let at;
      at = $add(START, $K(datetime.timedelta, datetime, [], {minutes: $get(inv, "at")}));
      return $fmt("%s: %s at %d:%02d", [$get(FIXED_NAMES, $get(inv, "role")), $get(PLACES, $get(inv, "where")), at.hour, at.minute]);
    },
    show_phone: function () {
      const self = this;
      let st, inv, role;
      if (($T(self.busy) || $T(self.talk) || $in(self.overlay, ["dresser", "tryon"]) || !($T($getattr(self, "st", null))))) {
        return null;
      }
      st = self.st;
      inv = st.get("invite");
      if (($T(inv) && ($get(inv, "yes") == null))) {
        role = $get(inv, "role");
        self.open_menu($fmt("YOUR PHONE\n\n%s %s:\n%s", [$get(FIXED_NAMES, role), ($T(inv.get("night")) ? "wants to spend the night with you" : "asks you out"), self.invite_text(inv)]), [["'Yes!'", (() => self.reply(true))], ["'Sorry, I can't.'", (() => self.reply(false))], ["Read your texts", $attr(self, "phone_page")]]);
        return null;
      }
      self.phone_page();
      return null;
    },
    reply: function (yes) {
      const self = this;
      let inv, role;
      inv = $get(self.st, "invite");
      role = $get(inv, "role");
      self.say($fmt1("You text back: %s", ($T(yes) ? "yes!" : "sorry, I can't")), "you");
      if ($T(yes)) {
        $set(inv, "yes", true);
        self.text(role, $get(($T(inv.get("night")) ? NIGHT_YES : INVITE_YES), role));
        self.say($fmt1("(%s. It's in your diary.)", self.invite_text(inv)), "info");
      } else {
        $n.pop(self.st, "invite");
        self.text(role, $get(($T(inv.get("night")) ? NIGHT_NO : INVITE_NO), role));
      }
      return null;
    },
    phone_page: function () {
      const self = this;
      let st, lines, inv, texts, t, role, msg, kind, at;
      st = self.st;
      $set(st, "unread", 0);
      lines = ["YOUR PHONE", ""];
      inv = st.get("invite");
      if (($T(inv) && $T($get(inv, "yes")))) {
        lines = $iadd(lines, [("Coming up: " + self.invite_text(inv)), ""]);
      }
      texts = st.get("phone", []);
      if (!$T(texts)) {
        $n.append(lines, "No texts yet. It's very quiet. Suspiciously quiet.");
      }
      for (const $1382 of $b.reversed(texts)) {
        const $1383 = $u($1382);
        t = $1383[0];
        role = $1383[1];
        msg = $1383[2];
        kind = $1383[3];
        at = $add(START, $K(datetime.timedelta, datetime, [], {minutes: t}));
        lines = $iadd(lines, wrap($fmt("%s %d:%02d  %s%s", [$slice($get(WEEKDAYS, at.weekday()), null, 3), at.hour, at.minute, $get(FIXED_NAMES, role), ((kind === "invite") ? " (invitation)" : "")]), 48));
        lines = $iadd(lines, $add($K(wrap, null, [msg, 48], {initial_indent: "    ", subsequent_indent: "    "}), [""]));
      }
      self.overlay = "phone";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    show_feats: function () {
      const self = this;
      let now, lines, key, title, what, done, got;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "dresser"))) {
        return null;
      }
      now = ($T($getattr(self, "st", null)) ? self.st.get("feats_now", []) : []);
      lines = [$fmt("ACCOMPLISHMENTS: %d of %d", [$b.len(self.feats), $b.len(ACCOMPLISHMENTS)]), "(kept from one month to the next)", ""];
      for (const $1385 of ACCOMPLISHMENTS) {
        const $1386 = $u($1385);
        key = $1386[0];
        title = $1386[1];
        what = $1386[2];
        done = $1386[3];
        got = $in(key, self.feats);
        lines = $iadd(lines, wrap($fmt("%s %s%s", [($T(got) ? "★" : "☆"), title, ($in(key, now) ? " (this month!)" : "")]), 48));
        lines = $iadd(lines, $K(wrap, null, [what, 48], {initial_indent: "    ", subsequent_indent: "    "}));
      }
      self.overlay = "feats";
      self.overlay_text = $n.join("\n", lines);
      self.render();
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
      self.check_feats();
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
      if (!$T(self.sleeping)) {
        self.body_tick();
        self.phone_tick();
      }
      if (((st.get("period") === "on") && ($get(st, "prot") > 0))) {
        { const $1387 = st, $1388 = "prot"; $set($1387, $1388, ($get($1387, $1388) - 1)); }
        if ((($get(st, "prot") === 0) && !$T(self.sleeping))) {
          self.say("(It's been a while. You need to change: find a toilet.)", "body");
          self.interrupt = true;
        }
      }
      if (((st.get("period") === "on") && ($get(st, "prot") === 0) && !$T(self.sleeping) && ($mod(t, 30) === 0) && !($T($get(st, "stain"))))) {
        self.leak_check();
      }
      if (($T(self.cramps()) && ($mod(t, 120) === 0) && !$T(self.sleeping))) {
        self.say("A cramp, like a fist closing inside you. (Nerve and Smarts -2 till it passes: a painkiller, or the hot-water bottle.)", "body");
      }
      if (((m === ROLL_CALL) && $T(self.school_day()))) {
        self.roll_call();
      }
      self.event_tick(day, m);
      if (((self.weekday() < 5) && (m === 960) && $T(self.at_campus()))) {
        self.interrupt = true;
      }
      if (((day === LAST) && $eq(m, $get(FEST, 0)))) {
        self.say("In the park, the lanterns in the cherry trees come on, all at once, and somebody cheers. Sakura Night has begun.", "quest");
        self.sound.play("quest");
        self.interrupt = true;
      }
      if (((day === LAST) && (m === ($get(FEST, 0) + 30)) && $T(st.get("invited")))) {
        self.say($fmt1("Half past six. %s will be at the park gate.", $get(FIXED_NAMES, $get(st, "invited"))), "heart");
      }
      if (((day === LAST) && ((LANTERNS <= m) && (m < (LANTERNS + 30))) && !($T($get(st, "lanterns"))))) {
        $n.append(self.pending, ["lanterns", null]);
      }
      if (((m === (21 * 60)) && $T(self.gacha_here()) && ($get(st, "cure") >= 3) && ($get(st, "cure") < 4))) {
        self.say("It's raining, and it's nine. If the stories are true, there's a machine in Tanuki Alley tonight.", "quest");
        self.interrupt = true;
      }
      return null;
    },
    run_pending: function () {
      const self = this;
      let kind, arg;
      while (($T(self.pending) && !$T(self.menu) && !($T(self.st.get("ended"))) && !$T(self.overlay) && !$T(self.talk))) {
        {
          const $1389 = $n.pop(self.pending, 0);
          const $1390 = $u($1389);
          kind = $1390[0];
          arg = $1390[1];
        }
        if ((kind === "lanterns")) {
          self.pending = (($1391) => {
            const $r = [];
            let p;
            for (const $1392 of $1391) {
              p = $1392;
              if (!(($get(p, 0) !== "lanterns"))) continue;
              $r.push(p);
            }
            return $r;
          })(self.pending);
          self.lanterns_check();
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
      marks = [0, (7 * 60), (21 * 60), $get(FEST, 0), LANTERNS, 1380];
      if ($T(self.school_day())) {
        marks = $iadd(marks, $add((($1393) => {
          const $r = [];
          let a, b;
          for (const $1394 of $1393) {
            const $1395 = $u($1394);
            a = $1395[0];
            b = $1395[1];
            $r.push(a);
          }
          return $r;
        })(CLASS), (($1396) => {
          const $r = [];
          let a, b;
          for (const $1397 of $1396) {
            const $1398 = $u($1397);
            a = $1398[0];
            b = $1398[1];
            $r.push(b);
          }
          return $r;
        })(CLASS)));
      }
      marks = $iadd(marks, $b.list(SHIFT));
      later = $b.sorted((($1399) => {
        const $r = [];
        let x;
        for (const $1400 of $1399) {
          x = $1400;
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
      $K(self.pass_time, self, [n], {waiting: true});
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
      if (((self.area.site === "home") && (room_part(self.area, ...self.pos) === "your room"))) {
        self.sleep();
        return null;
      }
      n = ($modn(((7 * 60) - self.clock()), DAY) || DAY);
      self.say("You settle down to wait for morning.", "info");
      $K(self.pass_time, self, [n], {waiting: true});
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
      let st;
      st = self.st;
      $set(st, "yesterday", ($T($get(self.p, "dressed")) ? $get(self.p, "wear").get("top") : st.get("yesterday")));
      $set(st, "today", []);
      $set(st, "stalk_tonight", false);
      if ((st.get("stalker") === 2)) {
        self.stalker_gone(1);
      }
      $set(st, "hover", null);
      $set(st, "same", false);
      return null;
    },
    morning: function () {
      const self = this;
      let st, day, w;
      st = self.st;
      day = self.day_no();
      if (((st.get("period") == null) && $eq(day, $get(self.world, "period")))) {
        self.period_starts();
      } else if ((st.get("period") === "on")) {
        { const $1403 = st, $1404 = "pday"; $set($1403, $1404, ($get($1403, $1404) + 1)); }
        if (($get(st, "pday") >= 5)) {
          $set(st, "period", "done");
          $set(st, "prot", 0);
          self.say("It's over, for this month. You feel about twenty kilos lighter, and absurdly proud of yourself.", "body");
          self.news("Your first period came and went. You survived.");
          self.once("period_over");
        } else if (($get(st, "pday") === 2)) {
          self.say("Day three. The cramps have let go. You could almost forget, if you didn't have to keep remembering.", "body");
        }
      }
      w = self.weather();
      if ((w === "rain")) {
        self.say($fmt1("Rain against the window: it's a wet day. %s", ($T(self.has("umbrella")) ? "Your umbrella's by the door." : "You haven't got an umbrella. (SunnyMart has them; light tops and rain don't mix.)")), "info");
      } else if ((w === "windy")) {
        self.say("The wind's up, shaking the cherry trees. A skirt day would be... brave. (Outdoors, in a short skirt, watch for gusts.)", "info");
      }
      if (((day === 7) && $T(self.once("mika_ribbon")))) {
        $n.append(self.pending, ["fn", $attr(self, "mika_ribbon")]);
      }
      if (((day === (LAST - 1)) && $T(self.once("mika_yukata")))) {
        $n.append(self.pending, ["fn", $attr(self, "mika_yukata")]);
      }
      if (((day === ($get($get(EVENTS, "mum"), 0) - 2)) && $T(self.once("mum_warning")))) {
        self.set_ev("mum", "yes");
        $n.append(self.pending, ["fn", (() => self.story(fill(MUM_WARNING, self.world)))]);
      }
      if (((day === ($get($get(EVENTS, "show"), 0) - 2)) && $T(self.once("show_ask")))) {
        $n.append(self.pending, ["fn", $attr(self, "show_ask")]);
      }
      if (((self.ev("mum") === "missed") && $T(self.once("mum_missed")))) {
        $n.append(self.pending, ["fn", (() => self.story(fill(MUM_MISSED, self.world)))]);
      }
      if (((self.ev("show") === "missed") && $T(self.once("show_missed")))) {
        $n.append(self.pending, ["fn", (() => self.story(SHOW_MISSED))]);
      }
      if ((day === LAST)) {
        self.say("Sunday the 26th. Sakura Night. The full moon. Today is the day.", "quest");
      }
      return null;
    },
    roll_call: function () {
      const self = this;
      if ($T(self.at_campus())) {
        return null;
      }
      { const $1405 = self.st, $1406 = "absent"; $set($1405, $1406, ($get($1405, $1406) + 1)); }
      self.say($n.replace("Quarter past nine. At the university, Dr. Ishida reads the register, gets to '{me}', and looks up hopefully. Silence.", "{me}", $get(self.p, "name")), "bad");
      return null;
    },
    can_stand: function (x, y) {
      const self = this;
      return $in($get($get(self.area.grid, y), x), WALKABLE);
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
        cost = ((self.area.kind === "city") ? 0.5 : 1);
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
      { const $1407 = $add($get(self.pos, 0), dx), $1408 = $add($get(self.pos, 1), dy);
        x = $1407;
        y = $1408;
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
      if (((t === "exit") && (a.site === "home") && !($T($get(self.p, "dressed"))))) {
        self.not_dressed();
        return "done";
      }
      if (((a.site === "campus") && (room_part(a, x, y) === "men's room"))) {
        self.wrong_loo();
        return "done";
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return "done";
      }
      if (((a.site === "campus") && (room_part(a, x, y) === "ladies' room") && $T(self.once("ladies_door")))) {
        self.say("You push the door with the little red figure on it. Your heart is going like a drum. Nobody so much as looks up.", "info");
      }
      return "moved";
    },
    keeper_near: function () {
      const self = this;
      let a, k, m;
      a = self.area;
      k = KEEPER.get(a.site);
      for (const $1409 of a.mobs) {
        m = $1409;
        if (($T(m.role) && $eq(m.role, k) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3))) {
          return m;
        }
      }
      return null;
    },
    bump_mob: function (mob, x, y) {
      const self = this;
      if ($T(mob.ally)) {
        if ($T(self.can_swap(x, y))) {
          { const $1410 = $get(self.pos, 0), $1411 = $get(self.pos, 1), $1412 = [x, y];
            mob.x = $1410;
            mob.y = $1411;
            self.pos = $1412;
          }
          return "moved";
        }
      }
      self.start_talk(mob);
      return "done";
    },
    can_swap: function (x, y) {
      const self = this;
      let a, px, py, here;
      a = self.area;
      {
        const $1413 = self.pos;
        const $1414 = $u($1413);
        px = $1414[0];
        py = $1414[1];
      }
      here = $get($get(a.grid, py), px);
      return $and(self.can_stand(x, y), () => ($in(here, WALKABLE) && ((here !== "exit") && !$in([x, y], a.links))));
    },
    can_pass: function (mob) {
      const self = this;
      let a, px, py, here;
      a = self.area;
      {
        const $1415 = self.pos;
        const $1416 = $u($1415);
        px = $1416[0];
        py = $1416[1];
      }
      if ((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) !== 1)) {
        return false;
      }
      if ($eq(a.spots.get("@"), [mob.x, mob.y])) {
        return false;
      }
      here = $get($get(a.grid, py), px);
      return $and(self.can_stand(mob.x, mob.y), () => ($in(here, WALKABLE) && !$in([px, py], a.links)));
    },
    pass_by: function (mob) {
      const self = this;
      let a, x, y;
      self.end_talk();
      a = self.area;
      { const $1417 = mob.x, $1418 = mob.y;
        x = $1417;
        y = $1418;
      }
      { const $1419 = $get(self.pos, 0), $1420 = $get(self.pos, 1), $1421 = [x, y];
        mob.x = $1419;
        mob.y = $1420;
        self.pos = $1421;
      }
      self.say($fmt1("%s steps aside, and you squeeze past.", self.speaker(mob)), "info");
      if (($get($get(a.grid, y), x) === "exit")) {
        if (((a.site === "home") && !($T($get(self.p, "dressed"))))) {
          self.not_dressed();
          return null;
        }
        self.go_outside();
        return null;
      }
      self.end_turn();
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, sid, m;
      a = self.area;
      sid = a.site;
      if ((t === "dresser")) {
        self.open_dresser("home");
      } else if ((t === "booth")) {
        self.open_dresser("booth");
      } else if ((t === "toilet")) {
        self.use_toilet();
      } else if ((t === "isign_ladies" || t === "isign_gents")) {
        self.say($fmt1("The sign says %s, with a little figure in %s.", ((t === "isign_ladies") ? ["LADIES", "a skirt, in pink"] : ["GENTS", "trousers, in blue"])), "info");
      } else if ((t === "urinal")) {
        self.say("A urinal. You look at it for a long moment, with something like grief.", "info");
      } else if (((t === "bath") && (sid === "home"))) {
        self.say(($T(self.once("bath")) ? "You run a bath, and lie in it for half an hour, and look at the ceiling, and think about absolutely everything. (Nerve +1, till you dress.)" : "A long bath. It helps."), "info");
        if (!$in("bath", self.flags)) {
          self.flags.add("bath");
          { const $1422 = $get(self.p, "stats"), $1423 = "Nerve"; $set($1422, $1423, ($get($1422, $1423) + 1)); }
        }
        self.pass_time(30);
      } else if (((t === "bed") && (sid === "home") && (room_part(a, x, y) === "your room"))) {
        self.sleep();
      } else if (((t === "bed") && (sid === "campus"))) {
        self.nurse_rest();
      } else if ((t === "bed")) {
        self.say("That's Mika's bed. It's covered in fashion magazines and a sleeping cat that isn't yours.", "info");
      } else if ((t === "pcdesk")) {
        self.browse();
      } else if ((t === "tv")) {
        self.watch_tv();
      } else if ((t === "crane")) {
        self.crane();
      } else if ((t === "arcade_cab")) {
        self.say("You play a round of Starfall Arcade Edition, as a healer, because that's who you are. High score.", "info");
        self.pass_time(10);
      } else if ((t === "mirror")) {
        self.mirror();
      } else if (((t === "clothes" || t === "rack" || t === "jewelcase" || t === "pharmacy" || t === "shelf" || t === "magazines") || ((t === "fridge") && (sid === "konbini")))) {
        m = self.keeper_near();
        if ($T(m)) {
          self.buy_menu(m);
        } else {
          self.say("Nobody's minding the shop.", "info");
        }
      } else if ((t === "fridge")) {
        self.say($n.replace("Mika's fridge: yoghurt, kimchi, a cake with 'MIKA ONLY' on it, and, new this morning, a cake with '{girl} ONLY' on it.", "{girl}", $get(self.p, "girl")), "info");
      } else if ((t === "mydesk")) {
        self.class_menu();
      } else if ((t === "desk")) {
        self.say("Somebody else's desk. Somebody else's doodles.", "info");
      } else if ((t === "labbench")) {
        self.say("Lab benches: flasks, burners, and one beaker with something in it labelled DO NOT.", "info");
      } else if (((t === "counter") && (sid === "campus"))) {
        self.cafeteria();
      } else if ((t === "counter")) {
        self.say("A counter. Nobody's behind it.", "info");
      } else if ((t === "vending")) {
        self.vending();
      } else if ((t === "gacha")) {
        self.gacha();
      } else if ((t === "tanuki")) {
        self.tanuki_statue();
      } else if ((t === "sink")) {
        self.say("You wash your hands, and look up, and the girl in the mirror is still there.", "info");
        self.end_turn();
      } else if (((t === "range") && (sid === "home"))) {
        self.say("You make instant ramen. It's the one thing that hasn't changed.", "info");
        self.pass_time(10);
      } else if ((t === "sofa")) {
        self.say("Mika's sofa. It's pink. It's always been pink.", "info");
      } else if ((t === "bookcase")) {
        self.say("Mika's books: fashion, romance, and 'So You Have A Little Sister Now' (it's a joke book; you hope it's a joke book).", "info");
      } else if ((t === "blackboard")) {
        self.say("On the blackboard: 'QUIZ: SECOND FRIDAY. BONDING. -K.'", "info");
      } else if ((t === "stage")) {
        self.say("The little stage where the maids sing. Not now.", "info");
      } else if ((t === "pond" || t === "river")) {
        self.say("Water, and petals on it.", "info");
      } else if ((t === "bench")) {
        self.say("You sit on the bench for a while and watch the petals come down.", "info");
        self.pass_time(10);
      } else if ((t === "sakura" || t === "tree")) {
        self.say(((t === "sakura") ? "A cherry tree in full bloom, humming with bees." : "A tree."), "info");
      } else {
        self.bump();
      }
      return null;
    },
    search: function () {
      const self = this;
      let a, x, y, near;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $1424 = self.pos;
        const $1425 = $u($1424);
        x = $1425[0];
        y = $1425[1];
      }
      near = (($1426) => {
        const $r = new $S();
        let dx, dy;
        for (const $1427 of $1426) {
          const $1428 = $u($1427);
          dx = $1428[0];
          dy = $1428[1];
          if (!($T(a.inside($add(x, dx), $add(y, dy))))) continue;
          $r.add($get($get(a.grid, $add(y, dy)), $add(x, dx)));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($in("vending", near) && $T(self.today("search_vending")))) {
        { const $1429 = self.p, $1430 = "yen"; $set($1429, $1430, ($get($1429, $1430) + 100)); }
        self.say("You crouch and look under the vending machine, as every student in history has done. A hundred-yen coin! (Also, a lot of dust.)", "good");
      } else if ($T($bits("&", near, new $S(["pond", "river"])))) {
        self.say("You look into the water: petals, carp, and your own reflection, which still takes you by surprise.", "info");
      } else if ($in("dresser", near)) {
        self.say("You go through the drawers. Mika has folded everything into tiny perfect squares. You will never be able to fold them back.", "info");
      } else if (($in("gacha", near) || ((a.kind === "city") && ((48 <= x) && (x <= 52)) && (y <= 9)))) {
        self.say((($get(self.st, "cure") < 2) ? "You search the alley: wet bricks, a cat, and a single small leaf that doesn't belong to any tree here." : "You search the alley. Somewhere, very faintly, someone chuckles: 'Hm hm hm.'"), "info");
      } else if ($T($bits("&", near, new $S(["sakura", "petals"])))) {
        self.say("You find a perfect five-petalled cherry blossom, and put it behind your ear before you can stop yourself.", "info");
      } else if ($T($bits("&", near, new $S(["desk", "mydesk"])))) {
        self.say("Under the desk: a pencil, a hair tie, and a note that says 'Kuroda's quiz is HARD' in Natsuki's writing.", "info");
      } else {
        self.say("You look about you. Nothing out of the ordinary, except, still, you.", "info");
      }
      self.end_turn();
      return null;
    },
    mirror: function () {
      const self = this;
      let p;
      p = self.p;
      self.say($fmt("In the mirror: %s, in %s. Style %d.%s", [$get(p, "girl"), self.wear_names(), self.stat("Style"), (($get($get(self.st, "aff"), "mika") > 50) ? " You've gone a bit pink at the cheeks, for no reason." : "")]), "info");
      if (((self.area.site === "campus") && (room_part(self.area, ...self.pos) === "ladies' room"))) {
        self.gossip();
      }
      return null;
    },
    slot_choices: function (slot, wear) {
      const self = this;
      let own;
      own = (($1431) => {
        const $r = [];
        let it;
        for (const $1432 of $1431) {
          it = $1432;
          if (!($eq($get($get(CLOTHES, it), 0), slot))) continue;
          $r.push(it);
        }
        return $r;
      })($b.dict_fromkeys($get(self.p, "wardrobe")));
      $n.sort(own, ((it) => $n.index($b.list(CLOTHES), it)), null);
      if (((slot === "bottom") && $in(wear.get("top"), DRESSES))) {
        return [null];
      }
      if (($in(slot, OPTIONAL) || ((slot === "bottom") && !$T(own)))) {
        return $add([null], own);
      }
      return own;
    },
    dresser_slots: function () {
      const self = this;
      let out, s;
      out = ["panties", "bra", "top", "bottom", "shoes"];
      for (const $1433 of LATER) {
        s = $1433;
        if ((($1434) => {
          let it;
          for (const $1435 of $1434) {
            it = $1435;
            if ($eq($get($get(CLOTHES, it), 0), s)) return true;
          }
          return false;
        })($get(self.p, "wardrobe"))) {
          $n.append(out, s);
        }
      }
      return out;
    },
    open_dresser: function (where) {
      const self = this;
      let p, wear, slot, ch, last;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      wear = ($T($get(p, "dressed")) ? $dict($get(p, "wear")) : $d([]));
      for (const $1436 of ["panties", "top", "bottom", "shoes"]) {
        slot = $1436;
        if (!($T(wear.get(slot)))) {
          ch = (($1437) => {
            const $r = [];
            let c;
            for (const $1438 of $1437) {
              c = $1438;
              if (!$T(c)) continue;
              $r.push(c);
            }
            return $r;
          })(self.slot_choices(slot, wear));
          if (((slot === "bottom") && $in(wear.get("top"), DRESSES))) {
            continue;
          }
          last = $get(p, "wear").get(slot);
          if (((slot === "shoes") && $in(last, ch))) {
            $set(wear, slot, last);
          } else if ($T(ch)) {
            $set(wear, slot, $get(ch, 0));
          }
        }
      }
      if ((!($T(wear.get("bag"))) && $in($get(p, "wear").get("bag"), $get(p, "wardrobe")))) {
        $set(wear, "bag", $get($get(p, "wear"), "bag"));
      }
      if (((where === "home") && !($T($get(p, "dressed"))) && !($T(wear.get("bra"))))) {
        $set(wear, "bra", null);
      }
      self.dress = $d(["where", where, "wear", wear, "sel", 0, "msg", "", "note", "", "look", null, "was", ($T($get(p, "dressed")) ? $dict($get(p, "wear")) : null)]);
      if ($b.any(self.looks())) {
        $set(self.dress, "sel", $n.index(self.dresser_rows(), "look"));
      }
      self.overlay = "dresser";
      self.overlay_text = "";
      if ($T(self.once("dress_help"))) {
        self.say(DRESS_HELP, "info");
      }
      self.render();
      return null;
    },
    LOOKS: 4,
    looks: function () {
      const self = this;
      let out;
      out = self.p.setdefault("looks", []);
      out = $iadd(out, $mul([null], (self.LOOKS - $b.len(out))));
      return out;
    },
    look_name: function (look) {
      const self = this;
      let top, bits;
      top = look.get("top");
      bits = ($T(top) ? [$get($n.split($get($get(CLOTHES, top), 1), " ("), 0)] : []);
      if ($T(look.get("bottom"))) {
        $n.append(bits, $get($n.split($get($get(CLOTHES, $get(look, "bottom")), 1), " ("), 0));
      }
      return $or($n.join(", ", bits), () => "something");
    },
    dresser_rows: function () {
      const self = this;
      return $add($add(self.dresser_slots(), ($b.any(self.looks()) ? ["look"] : [])), ["save", "done"]);
    },
    wear_look: function (d) {
      const self = this;
      let dr, have, cur, i, n, look, wear, gone, slot, it;
      dr = self.dress;
      have = (($1439) => {
        const $r = [];
        let i, lk;
        for (const $1440 of $1439) {
          const $1441 = $u($1440);
          i = $1441[0];
          lk = $1441[1];
          if (!$T(lk)) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.looks()));
      if (!$T(have)) {
        return null;
      }
      cur = dr.get("look");
      i = ($in(cur, have) ? $n.index(have, cur) : ((d > 0) ? -1 : 0));
      {
        const $1442 = $get(have, $mod($add(i, d), $b.len(have)));
        $set(dr, "look", $1442);
        n = $1442;
      }
      look = $get(self.looks(), n);
      wear = $dict($get(dr, "wear"));
      gone = [];
      for (const $1443 of SLOTS) {
        slot = $1443;
        it = look.get(slot);
        if ((it == null)) {
          if ($in(slot, OPTIONAL)) {
            $set(wear, slot, null);
          }
        } else if ($in(it, $get(self.p, "wardrobe"))) {
          $set(wear, slot, it);
        } else {
          $n.append(gone, $get($n.split($get($get(CLOTHES, it), 1), " ("), 0));
        }
      }
      if ($in(wear.get("top"), DRESSES)) {
        $set(wear, "bottom", null);
      }
      $set(dr, "wear", wear);
      $set(dr, "msg", ($T(gone) ? $fmt1("You can't find the %s.", $n.join(" or the ", gone)) : ""));
      $set(dr, "note", ($T(gone) ? "" : $fmt("Look %d: %s.", [(n + 1), self.look_name(look)])));
      self.sound.play("throw");
      self.render();
      return null;
    },
    save_look_menu: function () {
      const self = this;
      let keep, items, n, look;
      keep = (n) => {
        let wear;
        if (!$T(self.dress)) {
          return null;
        }
        wear = (($1444) => {
          const $r = new $D();
          let k, v;
          for (const $1445 of $1444) {
            const $1446 = $u($1445);
            k = $1446[0];
            v = $1446[1];
            if (!$T(v)) continue;
            $r.set(k, v);
          }
          return $r;
        })($get(self.dress, "wear").items());
        $set(self.looks(), n, wear);
        $set(self.dress, "look", n);
        $set(self.dress, "msg", "");
        $set(self.dress, "note", $fmt1("Saved as look %d. Choose it from Saved looks, any morning.", (n + 1)));
        $set(self.dress, "sel", $n.index(self.dresser_rows(), "look"));
        self.sound.play("gold");
        self.render();
        return null;
      };
      items = [];
      { let $1447n = 0; for (const $1447 of self.looks()) {
        n = $1447n++;
        look = $1447;
        $n.append(items, [$fmt("Look %d: %s", [(n + 1), (!$T(look) ? "(empty)" : ("replace " + self.look_name(look)))]), (($n) => ((n = $n) => keep(n)))(n)]);
      } }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Save this look as...", items);
      return null;
    },
    dresser_cycle: function (d) {
      const self = this;
      let dr, rows, slot, wear, ch, cur, i, new$, bots;
      dr = self.dress;
      rows = self.dresser_rows();
      slot = $get(rows, $get(dr, "sel"));
      if ((slot === "done" || slot === "save")) {
        return null;
      }
      if ((slot === "look")) {
        self.wear_look(d);
        return null;
      }
      $set(dr, "look", null);
      $set(dr, "note", "");
      wear = $get(dr, "wear");
      ch = self.slot_choices(slot, wear);
      cur = wear.get(slot);
      i = ($in(cur, ch) ? $n.index(ch, cur) : -1);
      new$ = ($T(ch) ? $get(ch, $mod($add(i, d), $b.len(ch))) : null);
      $set(wear, slot, new$);
      if ((slot === "top")) {
        if ($in(new$, DRESSES)) {
          $set(wear, "bottom", null);
        } else if (!($T(wear.get("bottom")))) {
          bots = (($1448) => {
            const $r = [];
            let c;
            for (const $1449 of $1448) {
              c = $1449;
              if (!$T(c)) continue;
              $r.push(c);
            }
            return $r;
          })(self.slot_choices("bottom", wear));
          $set(wear, "bottom", ($T(bots) ? $get(bots, 0) : null));
        }
      }
      $set(dr, "msg", "");
      self.sound.play("throw");
      self.render();
      return null;
    },
    dresser_key: function (k) {
      const self = this;
      let dr, rows;
      dr = self.dress;
      rows = self.dresser_rows();
      k = ($n.startswith(k, "KP_") ? $slice(k, 3) : k);
      if ((k === "Up" || k === "w" || k === "W")) {
        $set(dr, "sel", $modn(($get(dr, "sel") - 1), $b.len(rows)));
      } else if ((k === "Down" || k === "s" || k === "S" || k === "Tab")) {
        $set(dr, "sel", $modn(($get(dr, "sel") + 1), $b.len(rows)));
      } else if ((k === "Left" || k === "a" || k === "A")) {
        self.dresser_cycle(-1);
        return null;
      } else if ((k === "Right" || k === "d" || k === "D")) {
        self.dresser_cycle(1);
        return null;
      } else if ((k === "Return" || k === "space" || k === "Enter")) {
        if (($get(rows, $get(dr, "sel")) === "done")) {
          self.dresser_done();
        } else if (($get(rows, $get(dr, "sel")) === "save")) {
          self.save_look_menu();
        } else {
          self.dresser_cycle(1);
        }
        return null;
      } else if ((k === "Escape")) {
        self.dresser_cancel();
        return null;
      }
      self.render();
      return null;
    },
    dresser_tap: function (x, y) {
      const self = this;
      let x0, y0, x1, y1, i;
      if ($T(self.on_close(x, y))) {
        self.dresser_cancel();
        return null;
      }
      for (const $1450 of self.dress_rows) {
        const $1451 = $u($1450);
        x0 = $1451[0];
        y0 = $1451[1];
        x1 = $1451[2];
        y1 = $1451[3];
        i = $1451[4];
        if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
          $set(self.dress, "sel", i);
          if (($get(self.dresser_rows(), i) === "done")) {
            self.dresser_done();
          } else if (($get(self.dresser_rows(), i) === "save")) {
            self.save_look_menu();
          } else {
            self.dresser_cycle(((x < (($add(x0, x1) / 2) - ($sub(x1, x0) / 6))) ? -1 : 1));
          }
          return null;
        }
      }
      return null;
    },
    dresser_cancel: function () {
      const self = this;
      self.overlay = null;
      self.dress = null;
      self.menu = null;
      self.say(($T($get(self.p, "dressed")) ? "You close the drawer." : "You close the drawer, and stand there in your pyjamas."), "info");
      self.render();
      return null;
    },
    dresser_problem: function (wear) {
      const self = this;
      if (!($T(wear.get("panties")))) {
        return "Knickers first. Even Mika has standards.";
      }
      if (!($T(wear.get("top")))) {
        return "You need a top.";
      }
      if ((!($T(wear.get("bottom"))) && !$in(wear.get("top"), DRESSES))) {
        return "You need something on the bottom! (Or a dress.)";
      }
      if ((!($T(wear.get("shoes"))) && $T(self.slot_choices("shoes", wear)))) {
        return "Shoes! You can't go out barefoot.";
      }
      if (((wear.get("bra") === "b_corset") && $in($get($get(CLOTHES, $get(wear, "top")), 4), CORSET_SHOWS))) {
        return "The corset would show. It goes under something that covers it: a blouse, a dress, a proper top.";
      }
      if (((wear.get("top") === "d_maid") && (self.area.site !== "maid"))) {
        return null;
      }
      return null;
    },
    dresser_done: function () {
      const self = this;
      let dr, wear, why, p, st, first, mins, bra, texts, mika_home;
      dr = self.dress;
      wear = (($1452) => {
        const $r = new $D();
        let k, v;
        for (const $1453 of $1452) {
          const $1454 = $u($1453);
          k = $1454[0];
          v = $1454[1];
          if (!$T(v)) continue;
          $r.set(k, v);
        }
        return $r;
      })($get(dr, "wear").items());
      why = self.dresser_problem(wear);
      if ($T(why)) {
        $set(dr, "msg", why);
        self.sound.play("bump");
        self.render();
        return null;
      }
      { const $1455 = self.p, $1456 = self.st;
        p = $1455;
        st = $1456;
      }
      first = !($T($get(p, "dressed")));
      self.overlay = null;
      self.dress = null;
      mins = (10 + $mul(3, $b.sum((($1457) => {
        const $r = [];
        let s;
        for (const $1458 of $1457) {
          s = $1458;
          if (!($T(wear.get(s)))) continue;
          $r.push(1);
        }
        return $r;
      })(LATER))));
      bra = wear.get("bra");
      texts = [];
      if (($in(bra, HOOKED) && !$in("bra", $get(st, "lessons")))) {
        mika_home = $and(self.where("mika"), () => (($get(self.where("mika"), 0) === "home") && (self.area.site === "home")));
        $n.append(texts, fill(FIRST_BRA, self.world, $d(["help", ($T(mika_home) ? FIRST_BRA_MIKA : FIRST_BRA_ALONE)])));
        if ($T(mika_home)) {
          self.love("mika", 2);
        } else {
          mins = (mins + 20);
        }
        self.learn_lesson("bra", "Style");
      }
      if (($in(SHOE_KIND.get(wear.get("shoes")), HEELS) && !$in("heels", $get(st, "lessons")))) {
        mika_home = $and(self.where("mika"), () => (($get(self.where("mika"), 0) === "home") && (self.area.site === "home")));
        $n.append(texts, ("HEELS\n\nYou stand up in them. You are suddenly seven centimetres taller and have no idea where your knees are. You take a step, and the floor takes a step back.\n\n" + ($T(mika_home) ? "Mika, in the doorway, is beside you in a flash. 'Small steps,' she says, holding your elbow. 'Heel first. Shoulders back. Don't look at your feet: they know where they are.' Three laps of the living room later, you can walk. Almost glide. 'A natural,' Mika says, and dabs her eyes." : "You practise up and down the hall, one hand on the wall, for twenty minutes. Heel first. Small steps. By the end you can walk in a straight line, and you have enormous new respect for half of humanity.")));
        if ($T(mika_home)) {
          self.love("mika", 2);
        } else {
          mins = (mins + 20);
        }
        self.learn_lesson("heels", "Style");
      }
      $set(p, "wear", wear);
      $set(p, "dressed", true);
      $set(p, "wrap", null);
      if (($in($get(wear, "top"), YUKATA) && !$in("yukata", $get(st, "lessons")))) {
        $n.append(self.pending, ["fn", $attr(self, "wrap_menu")]);
      }
      $set(st, "stain", false);
      $set(st, "wet", false);
      $set(st, "aware", $and(self.busty(), () => (!$T(bra) || $in(bra, SOFT))));
      $set(st, "braless", $and(self.busty(), () => !$T(bra)));
      $set(st, "same", ($eq($get(wear, "top"), st.get("yesterday")) && (self.day_no() > 0)));
      if (!$in($get(wear, "top"), $get(st, "worn"))) {
        $n.append($get(st, "worn"), $get(wear, "top"));
      }
      { const $1459 = st, $1460 = "outfits"; $set($1459, $1460, ($get($1459, $1460) + 1)); }
      self.paint_you();
      self.say($fmt1("You get dressed: %s.", self.wear_names()), "info");
      if ($T($get(st, "aware"))) {
        self.say($add((!$T(bra) ? "No bra. You feel... very aware of it, with every step." : "The bralette is soft and pretty and holds up approximately nothing. You'll feel it all day, but nobody else will notice."), $fmt1(" (Nerve -%d till you change.)", ($in($get(wear, "top"), NEEDS_BRA) ? 2 : 1))), "body");
      }
      if ((bra === "b_corset")) {
        self.say("The corset holds you up and in. You stand very straight all of a sudden. Lunch will be a negotiation.", "body");
      }
      if ($T(self.matching(wear))) {
        self.say("(A matching set underneath. Nobody knows but you. You know. Nerve +1.)", "good");
      }
      if ($T($get(st, "same"))) {
        self.say("(That's what you wore yesterday. Somebody will notice. Somebody always notices.)", "info");
      }
      if (($get(dr, "where") === "booth")) {
        self.say("You fold the curtain back. The shop assistant nods, approving.", "info");
      }
      if (($T(first) && (self.area.site === "home") && $T(self.where("mika")) && ($get(self.where("mika"), 0) === "home") && $T(self.today("mika_sees")))) {
        $n.append(self.pending, ["fn", $attr(self, "mika_sees")]);
      }
      if ($T(texts)) {
        self.story($n.join("\n\n", texts));
      }
      self.pass_time(mins);
      return null;
    },
    mika_sees: function () {
      const self = this;
      let m, tier, line, it;
      m = (($1461) => {
        let m;
        for (const $1462 of $1461) {
          m = $1462;
          if (!((m.role === "mika"))) continue;
          return m;
        }
        return null;
      })(self.area.mobs);
      if (($T(self.busty()) && $T(self.once("busty:mika")))) {
        self.say($get(FIRST_MEET_BUSTY, "mika"), "sister");
      }
      tier = self.outfit_tier("mika");
      line = fill($get($get(REACT, "mika"), tier), self.world);
      self.say($fmt1("Mika, as you come out: '%s'", line), "sister");
      $n.append($get(self.st, "today"), "react:mika");
      self.love("mika", $get([3, 1, 0, -1], tier));
      if (($T(m) && $T(self.wearing("d_sundress")) && $T(self.once("seen:mika:sun")))) {
        self.say(fill($fmt1("Mika: '%s'", $get(ITEM_REACT, ["mika", "d_sundress"])), self.world), "sister");
        self.love("mika", 5);
      }
      for (const $1463 of ["d_wedding", "t_bandeau_cow", "d_bunny", "d_alice", "t_snow"]) {
        it = $1463;
        if (($T(m) && $T(self.wearing(it)) && $T(self.once(("seen:mika:" + it))))) {
          self.npc_say(m, $get(ITEM_REACT, ["mika", it]));
        }
      }
      return null;
    },
    draw_close: function (label) {
      const self = this;
      let scr, W, H, f, w, h, x1, y0;
      scr = self.screen;
      {
        const $1464 = scr.size();
        const $1465 = $u($1464);
        W = $1465[0];
        H = $1465[1];
      }
      f = F("Helvetica", ($T(ANDROID) ? 13 : 12), "bold");
      { const $1466 = (scr.measure(f, label) + 28), $1467 = (scr.linespace(f) + 14);
        w = $1466;
        h = $1467;
      }
      { const $1468 = (W - 10), $1469 = 10;
        x1 = $1468;
        y0 = $1469;
      }
      self.close_rect = [(x1 - w), y0, x1, (y0 + h)];
      $K(scr.rect, scr, [(x1 - w), y0, x1, (y0 + h)], {fill: MENU_SELECT, outline: ACCENT, width: 2});
      scr.text((x1 - (w / 2)), (y0 + (h / 2)), label, f, INK);
      return null;
    },
    on_close: function (x, y) {
      const self = this;
      let x0, y0, x1, y1;
      {
        const $1471 = $getattr(self, "close_rect", [0, 0, -1, -1]);
        const $1472 = $u($1471);
        x0 = $1472[0];
        y0 = $1472[1];
        x1 = $1472[2];
        y1 = $1472[3];
      }
      return (($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)));
    },
    draw_dresser: function () {
      const self = this;
      let scr, dr, p, W, H, rows, sel, peek, z, img, dx, dy, x0, x1, size, f, bold, small, rh, title, y, lw, i, slot, info, wear, width, text, col, it, theme, k, odd, line, name, tags, cols, kind, q, price, bits, room, n, label;
      { const $1473 = self.screen, $1474 = self.dress;
        scr = $1473;
        dr = $1474;
      }
      p = self.p;
      {
        const $1475 = scr.size();
        const $1476 = $u($1475);
        W = $1476[0];
        H = $1476[1];
      }
      $K(scr.rect, scr, [0, 0, W, H], {fill: PANEL});
      self.draw_close((($get(dr, "where") === "home") ? "✕ Close the drawer" : "✕ Leave the fitting room"));
      rows = self.dresser_rows();
      sel = $get(rows, $get(dr, "sel"));
      peek = ($in(sel, UNDER) ? sel : null);
      z = Math.max(1, Math.min(Math.floor((H - 40) / DH), Math.floor($b.int($mul(W, 0.42)) / DW)));
      img = $K(doll, null, [p, $get(dr, "wear"), true, peek], {bg: "#3a2440"});
      { const $1478 = 20, $1479 = Math.max(10, Math.floor((H - (DH * z)) / 2));
        dx = $1478;
        dy = $1479;
      }
      $K(scr.rect, scr, [(dx - 4), (dy - 4), ((dx + $mul(DW, z)) + 4), ((dy + (DH * z)) + 4)], {outline: ACCENT, width: 2});
      scr.map_image(img, z, dx, dy);
      x0 = ((dx + $mul(DW, z)) + 24);
      x1 = (W - 16);
      size = ($T(ANDROID) ? 13 : 12);
      { const $1481 = F("Helvetica", size), $1482 = F("Helvetica", size, "bold");
        f = $1481;
        bold = $1482;
      }
      small = F("Helvetica", (size - 1), "italic");
      rh = $add(scr.linespace(f), S(($T(ANDROID) ? 12 : 8)));
      title = (($get(dr, "where") === "home") ? "YOUR DRESSER" : "THE FITTING ROOM");
      y = dy;
      $K(scr.text, scr, [x0, (y + Math.floor(rh / 2)), title, F("Helvetica", (size + 3), "bold"), ACCENT], {anchor: "w"});
      y = (y + (rh + 4));
      self.dress_rows = [];
      lw = ($b.max((($1484) => {
        const $r = [];
        let n;
        for (const $1485 of $1484) {
          n = $1485;
          $r.push(scr.measure(bold, n));
        }
        return $r;
      })($add($b.list(SLOT_NAMES.values()), ["Saved looks", "Save this look"]))) + 14);
      { let $1486n = 0; for (const $1486 of rows) {
        i = $1486n++;
        slot = $1486;
        if ((i === $get(dr, "sel"))) {
          $K(scr.rect, scr, [(x0 - 6), y, x1, (y + rh)], {fill: MENU_SELECT});
        }
        if ((slot === "done")) {
          $K(scr.text, scr, [x0, (y + Math.floor(rh / 2)), "Done: get dressed", bold, GOOD], {anchor: "w"});
        } else if ((slot === "look" || slot === "save")) {
          if ((slot === "look")) {
            n = dr.get("look");
            name = ((n == null) ? "choose one" : $fmt("%d: %s", [(n + 1), self.look_name($get(self.looks(), n))]));
            { const $1489 = "Saved looks", $1490 = ("◀ " + name);
              label = $1489;
              name = $1490;
            }
          } else {
            { const $1491 = "Save this look", $1492 = "(Return)";
              label = $1491;
              name = $1492;
            }
          }
          room = (((x1 - x0) - lw) - 40);
          while (($T(name) && (scr.measure(f, (name + " ▶")) > room))) {
            name = (($b.len(name) > 2) ? ($slice(name, null, -2) + "…") : "");
          }
          $K(scr.text, scr, [x0, (y + Math.floor(rh / 2)), label, bold, GOLD], {anchor: "w"});
          $K(scr.text, scr, [(x0 + lw), (y + Math.floor(rh / 2)), $add(name, ((slot === "look") ? " ▶" : "")), f, INK], {anchor: "w"});
        } else {
          it = $get(dr, "wear").get(slot);
          if (((slot === "bottom") && $in($get(dr, "wear").get("top"), DRESSES))) {
            { const $1495 = "(the dress does this)", $1496 = INK_DIM;
              name = $1495;
              col = $1496;
            }
          } else {
            name = ($T(it) ? $get($get(CLOTHES, it), 1) : "nothing");
            col = ($T(it) ? INK : INK_DIM);
          }
          room = (((x1 - x0) - lw) - 40);
          while (($T(name) && (scr.measure(f, name) > room))) {
            name = (($b.len(name) > 2) ? ($slice(name, null, -2) + "…") : "");
          }
          $K(scr.text, scr, [x0, (y + Math.floor(rh / 2)), $get(SLOT_NAMES, slot), bold, ACCENT], {anchor: "w"});
          $K(scr.text, scr, [(x0 + lw), (y + Math.floor(rh / 2)), (("◀ " + name) + " ▶"), f, col], {anchor: "w"});
        }
        $n.append(self.dress_rows, [(x0 - 6), y, x1, (y + rh), i]);
        y = (y + rh);
      } }
      y = (y + 6);
      info = [];
      if (!(sel === "done" || sel === "save" || sel === "look")) {
        it = $get(dr, "wear").get(sel);
        if ($T(it)) {
          {
            const $1499 = $get(CLOTHES, it);
            const $1500 = $u($1499);
            slot = $1500[0];
            name = $1500[1];
            tags = $1500[2];
            cols = $1500[3];
            kind = $1500[4];
            q = $1500[5];
            price = $1500[6];
          }
          bits = [$or($n.join(", ", tags), () => "plain")];
          if ($T(q)) {
            $n.append(bits, $mul("★", q));
          }
          if ($in(it, OLD_YOU)) {
            $n.append(bits, "yours, from before");
          } else if ((price === 0)) {
            $n.append(bits, "Mika's old one");
          }
          $n.append(info, [$n.join(" · ", bits), INK_DIM]);
        }
      }
      wear = (($1501) => {
        const $r = new $D();
        let k, v;
        for (const $1502 of $1501) {
          const $1503 = $u($1502);
          k = $1503[0];
          v = $1503[1];
          if (!$T(v)) continue;
          $r.set(k, v);
        }
        return $r;
      })($get(dr, "wear").items());
      if ($T(wear.get("top"))) {
        {
          const $1504 = outfit_theme(wear);
          const $1505 = $u($1504);
          theme = $1505[0];
          k = $1505[1];
          odd = $1505[2];
        }
        $n.append(info, [$fmt("Style %+d from this outfit%s", [outfit_style(wear), ($T(theme) ? $fmt(" (%s: %d piece%s, %+d%s)", [theme, k, ((k === 1) ? "" : "s"), Math.floor(k / 2), ($T(odd) ? $fmt("; %d that don't go, -%d", [$b.len(odd), $b.len(odd)]) : "")]) : "")]), GOLD]);
      }
      if ($T(straps_show(wear))) {
        $n.append(info, ["Your bra straps show on your bare shoulders (Style -1). A strapless one would fix it.", INK_DIM]);
      }
      if ($T(lines_show(wear))) {
        $n.append(info, ["Your knickers' outline shows through that (Style -1). Seamless ones wouldn't.", INK_DIM]);
      }
      if (($T(wear.get("legs")) && $T(hidden("legs", wear)))) {
        $n.append(info, ["Nobody can see your tights under that (they don't count).", INK_DIM]);
      }
      if (($T(self.busty()) && $T(wear.get("top")) && !($T(wear.get("bra"))))) {
        $n.append(info, [$fmt1("No bra? You'll feel it all day (Nerve -%d), and people will notice.", ($in($get(wear, "top"), NEEDS_BRA) ? 2 : 1)), INK_DIM]);
      } else if (($T(self.busty()) && $in(wear.get("bra"), SOFT))) {
        $n.append(info, [$fmt1("A bralette: pretty, but no support. You'll feel it (Nerve -%d); nobody else will.", ($in(wear.get("top"), NEEDS_BRA) ? 2 : 1)), INK_DIM]);
      }
      if ($T(self.matching(wear))) {
        $n.append(info, ["A matching set underneath (Nerve +1).", GOOD]);
      }
      if ((wear.get("panties") === "p_boyshorts")) {
        $n.append(info, ["Boyshorts: comfy. Needing the loo bothers you less.", INK_DIM]);
      }
      if (((self.st.get("period") === "on") && ($in(wear.get("bottom"), LIGHT) || $in(wear.get("top"), LIGHT)))) {
        $n.append(info, ["White, this week? Brave.", INK_DIM]);
      }
      if (($eq(wear.get("top"), self.st.get("yesterday")) && (self.day_no() > 0))) {
        $n.append(info, ["You wore that top yesterday.", INK_DIM]);
      }
      if ((($get(dr, "where") === "home") && $T(self.where("mika")) && ($get(self.where("mika"), 0) === "home"))) {
        $n.append(info, [$fmt1("Mika, from the door: '%s'", fill($get($get(REACT, "mika"), self.outfit_tier("mika", wear)), self.world)), SISTER]);
      }
      if ($T(dr.get("note"))) {
        $n.append(info, [$get(dr, "note"), GOOD]);
      }
      if ($T($get(dr, "msg"))) {
        $n.append(info, [$get(dr, "msg"), BAD]);
      }
      width = Math.max(20, Math.trunc(((x1 - x0) / $max2(1, scr.measure(small, "m")))));
      for (const $1506 of info) {
        const $1507 = $u($1506);
        text = $1507[0];
        col = $1507[1];
        for (const $1508 of wrap(text, width)) {
          line = $1508;
          if (((y + rh) > (H - 4))) {
            break;
          }
          $K(scr.text, scr, [x0, (y + Math.floor(rh / 2)), line, small, col], {anchor: "w"});
          y = (y + (scr.linespace(small) + 3));
        }
      }
      return null;
    },
    body_tick: function () {
      const self = this;
      let st, n, lvl;
      st = self.st;
      $set(st, "need", Math.min(160.0, ($get(st, "need") + 0.2)));
      n = $get(st, "need");
      lvl = ((n >= 120) ? 3 : ((n >= 90) ? 2 : ((n >= 60) ? 1 : 0)));
      if ((lvl > $get(st, "need_warn"))) {
        $set(st, "need_warn", lvl);
        self.say($get(["", "You could use the loo.", "You really need the loo. (Smarts -1.)", "You NEED the loo. Now. You can't think about anything else. (Smarts -3, Nerve -1.)"], lvl), "body");
        if ((lvl >= 2)) {
          self.interrupt = true;
        }
      }
      if (((n >= 140) && ($mod(self.turn, 30) === 0) && (random.random() < ((n - 130) / 60)))) {
        self.accident();
      }
      return null;
    },
    accident: function () {
      const self = this;
      let st, p, w, what, where, first, helper, m;
      { const $1510 = self.st, $1511 = self.p;
        st = $1510;
        p = $1511;
      }
      $set(st, "need", 0.0);
      $set(st, "need_warn", 0);
      w = $get(p, "wear");
      what = ($T($get(p, "dressed")) ? $get($n.split($get($get(CLOTHES, $or(w.get("bottom"), () => w.get("top"))), 1), " ("), 0) : "pyjamas");
      where = $get(WET_WHERE, ((self.area.site === "home") ? "home" : ((self.area.kind === "city") ? "city" : "inside")));
      first = self.once("wet");
      self.say(fill($get(WET, ($T(first) ? 0 : 1)), self.world, $d(["what", what, "where", where])), "bad");
      self.sound.play("hurt");
      $set(st, "stain", true);
      $set(st, "wet", true);
      helper = null;
      if ((self.area.site !== "home")) {
        for (const $1512 of self.area.mobs) {
          m = $1512;
          if (($in(m.role, WET_HELP) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6))) {
            helper = m;
            break;
          }
        }
      }
      if ($T(helper)) {
        self.say($get(WET_HELP, helper.role), "heart");
        self.love(helper.role, 5, $fmt1("%s helped", (($get($get(ROLES, helper.role), 2) === "M") ? "he" : "she")));
        $set(st, "stain", "covered");
      } else {
        self.say("(Style -3 till you change: home, to the dresser, or a fitting room. And next time, the loo.)", "info");
      }
      if ($T(first)) {
        self.news("You held it too long, and had an accident. Your old body could hold it for a whole raid. This one can't.");
      }
      self.interrupt = true;
      return null;
    },
    use_toilet: function () {
      const self = this;
      let a, st, ladies, texts;
      a = self.area;
      st = self.st;
      ladies = (((a.site === "campus") && (room_part(a, ...self.pos) === "ladies' room")) || (a.site === "wc_f"));
      texts = [];
      if (($T(ladies) && !$in("loo", $get(st, "lessons")))) {
        $n.append(texts, FIRST_LADIES);
        self.learn_lesson("loo", "Nerve");
      }
      $set(st, "need", 0.0);
      $set(st, "need_warn", 0);
      self.say($fmt1("You use the loo%s.", ($in("loo", $get(st, "lessons")) ? " (sitting down; you're getting used to it)" : " (sitting down; that's new)")), "info");
      if ((st.get("period") === "on")) {
        self.change_protection();
      }
      if ($T(texts)) {
        self.story($n.join("\n\n", texts));
      }
      if (($T(ladies) && $eq(texts, []) && (random.random() < 0.5))) {
        self.gossip();
      }
      self.pass_time(4);
      return null;
    },
    change_protection: function () {
      const self = this;
      let st, pads, tampons;
      st = self.st;
      { const $1513 = $n.count(self, "pads"), $1514 = $n.count(self, "tampons");
        pads = $1513;
        tampons = $1514;
      }
      if (($T(tampons) && (!$T(pads) || $in("tampon", $get(st, "lessons"))))) {
        self.lose("tampons");
        $set(st, "prot", 360);
        if ($T(self.learn_lesson("tampon", "Nerve"))) {
          self.say("Your first tampon. You read the leaflet twice. You breathe. It's... fine. It's weirdly fine. You can't feel it at all.", "body");
        } else {
          self.say($fmt1("You change your tampon. (%d left.)", $n.count(self, "tampons")), "body");
        }
      } else if ($T(pads)) {
        self.lose("pads");
        $set(st, "prot", 240);
        self.say($fmt1("You change your pad. (%d left.)", $n.count(self, "pads")), "body");
      } else {
        $set(st, "prot", 60);
        self.say("You've nothing to change into. You fold up a thick wad of toilet paper, as every girl in history has done at least once, and make a note to buy pads. (Kusuri-ya, or SunnyMart.)", "bad");
      }
      return null;
    },
    leak_check: function () {
      const self = this;
      let st, w, light, what, helper, m;
      st = self.st;
      if ($T(self.wearing("p_period"))) {
        if ($T(self.once("period_knickers_save"))) {
          self.say("You realise you're overdue a change, and that the period knickers have been quietly doing their job. You love them. You'd marry them.", "body");
        }
        return null;
      }
      if ((random.random() > 0.35)) {
        return null;
      }
      w = $get(self.p, "wear");
      light = ($in(w.get("bottom"), LIGHT) || ($in(w.get("top"), LIGHT) && $in(w.get("top"), DRESSES)));
      what = ($T($get(self.p, "dressed")) ? $get($get(CLOTHES, $or(w.get("bottom"), () => w.get("top"))), 1) : "pyjamas");
      if (!$T(light)) {
        self.say($fmt1("You feel a warm, sinking moment, and check, and... it's on your knickers, but your %s is dark enough. Phew. Find a toilet.", what), "body");
        $set(st, "prot", 30);
        return null;
      }
      $set(st, "stain", true);
      self.say($n.replace(STAINED, "{what}", what), "bad");
      helper = null;
      for (const $1515 of self.area.mobs) {
        m = $1515;
        if (($in(m.role, STAIN_HELP) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6))) {
          helper = m.role;
          break;
        }
      }
      if ($T(helper)) {
        self.say($get(STAIN_HELP, helper), "heart");
        self.love(helper, 5, "she helped");
        $set(st, "stain", "covered");
      } else {
        self.say("(Style -3 till you change. Home, to the dresser, or a fitting room.)", "info");
      }
      self.news("You had an accident with your period. It happens to everyone. Everyone.");
      self.interrupt = true;
      return null;
    },
    period_starts: function () {
      const self = this;
      let st, mika_home, help_;
      st = self.st;
      $set(st, "period", "on");
      $set(st, "pday", 0);
      mika_home = ((self.area.site === "home") && $and(self.where("mika"), () => ($get(self.where("mika"), 0) === "home")));
      if ($T(mika_home)) {
        help_ = FIRST_PERIOD_MIKA;
        self.gain("pads", 8);
        self.gain("painkillers", 2);
        self.gain("hot-water bottle");
        self.love("mika", 5);
      } else {
        help_ = FIRST_PERIOD_ALONE;
        self.gain("pads", 3);
      }
      self.learn("period");
      self.learn_lesson("period", "Nerve");
      $set(st, "prot", 0);
      $n.append(self.pending, ["fn", (() => self.story($n.replace($n.replace(FIRST_PERIOD, "{day}", $n.upper(self.date_text())), "{help}", help_)))]);
      self.news("Your period started. Nobody warned you. Everybody warned you, actually: you just weren't listening.");
      return null;
    },
    painkiller: function () {
      const self = this;
      self.lose("painkillers");
      $set(self.st, "relief", (self.turn + 360));
      self.say("You take a painkiller, with water. Twenty minutes later the fist inside you lets go, finger by finger.", "body");
      self.end_turn();
      return null;
    },
    hot_water: function () {
      const self = this;
      if ((self.area.site !== "home")) {
        self.say("The hot-water bottle needs a kettle and a sofa. Home.", "info");
        return null;
      }
      $set(self.st, "relief", (self.turn + 240));
      self.say("You fill the hot-water bottle, curl up on Mika's pink sofa with it on your stomach, and watch half a drama. Bliss. Actual bliss.", "body");
      self.pass_time(30);
      return null;
    },
    nurse_rest: function () {
      const self = this;
      let n;
      n = (($1516) => {
        let m;
        for (const $1517 of $1516) {
          m = $1517;
          if (!((m.role === "nurse"))) continue;
          return m;
        }
        return null;
      })(self.area.mobs);
      if (!$T(n)) {
        self.say("The health-room bed. The nurse is out.", "info");
        return null;
      }
      self.say("Nurse Fujita lets you lie down with a hot pack for half an hour, and asks no questions.", "info");
      if ((self.st.get("period") === "on")) {
        $set(self.st, "relief", (self.turn + 240));
        if ((!($T($n.count(self, "pads"))) && $T(self.once("nurse_pads")))) {
          self.gain("pads", 4);
          self.say("On the way out she presses four pads into your hand. 'From the basket,' she says. 'Everybody does.'", "good");
        }
      }
      self.pass_time(30);
      return null;
    },
    wrong_loo: function () {
      const self = this;
      if ($T(self.once("wrong_loo"))) {
        { const $1518 = $get(self.p, "stats"), $1519 = "Nerve"; $set($1518, $1519, ($get($1518, $1519) + 1)); }
        self.news("You walked into the men's room on the first day. It's a legend now.");
        self.story(WRONG_LOO);
      } else {
        self.say(WRONG_LOO_AGAIN, "info");
      }
      self.sound.play("bump");
      return null;
    },
    gossip: function () {
      const self = this;
      let i, clue;
      i = random.randrange($b.len(GOSSIP));
      self.say($get(GOSSIP, i), "talk");
      clue = $d([0, "court", 1, "maid", 2, "frills", 5, "proper", 8, "comfy", 9, "frills"]).get(i);
      if ($T(clue)) {
        self.learn(clue);
      }
      if (((i === 6) && ($get(self.st, "cure") < 3))) {
        self.flags.add("rumour");
      }
      return null;
    },
    sleep: function () {
      const self = this;
      let m, st;
      m = self.clock();
      if ((((6 * 60) <= m) && (m < (20 * 60)))) {
        self.say("It's too early to sleep. (After eight.)", "info");
        return null;
      }
      st = self.st;
      if (((self.day_no() === LAST) && (m >= (20 * 60)))) {
        self.say("Sleep? Tonight? Not a chance.", "info");
        return null;
      }
      self.say($fmt1("You change into your pyjamas and get into bed. %s", ($T(self.where("mika")) ? "Down the hall, Mika is singing in the shower, badly." : "The flat is quiet.")), "info");
      self.till_morning();
      return null;
    },
    till_morning: function () {
      const self = this;
      let st, m, n;
      st = self.st;
      m = self.clock();
      if ((st.get("period") === "on")) {
        if ($T($n.count(self, "pads"))) {
          self.lose("pads");
          $set(st, "prot", 600);
          self.say("(A fresh pad for the night.)", "body");
        } else {
          $set(st, "prot", 300);
        }
      }
      $set(self.p, "dressed", false);
      $set(st, "stain", false);
      $set(st, "wet", false);
      {
        const $1520 = 0;
        $set(st, "soaked_until", $1520);
        $set(st, "rain_steps", $1520);
      }
      {
        const $1521 = false;
        $set(st, "aware", $1521);
        $set(st, "braless", $1521);
      }
      self.paint_you();
      n = $modn(((7 * 60) - m), DAY);
      self.sleeping = true;
      try {
        $K(self.pass_time, self, [n], {waiting: true});
      } finally {
        self.sleeping = false;
      }
      $set(st, "need", 45.0);
      $set(st, "need_warn", 0);
      if ((!$T(self.overlay) && !($T(st.get("ended"))))) {
        self.say($fmt("You wake. %s. It's %s.", [self.date_text(), $get($d(["rain", "raining", "windy", "windy", "cloudy", "grey", "sunny", "sunny", "clear", "clear"]), self.weather())]), "info");
      }
      return null;
    },
    mika_yukata: function () {
      const self = this;
      if ($in("d_yukata_navy", $get(self.p, "wardrobe"))) {
        return null;
      }
      $n.append($get(self.p, "wardrobe"), "d_yukata_navy");
      self.say(YUKATA_MIKA, "sister");
      self.love("mika", 3);
      return null;
    },
    mika_ribbon: function () {
      const self = this;
      if ((!($T(self.where("mika"))) || ($get(self.where("mika"), 0) !== "home"))) {
        return null;
      }
      if ($in("h_ribbon", $get(self.p, "wardrobe"))) {
        return null;
      }
      $n.append($get(self.p, "wardrobe"), "h_ribbon");
      self.say("Mika, at breakfast, slides a box across the table. In it is a big red ribbon. 'It was mine at school,' she says. 'It's yours. I'm a week late with presents.' (There's a Hair slot at your dresser now. Twinkle sells more: jewellery too, and perfume.)", "sister");
      self.love("mika", 3);
      return null;
    },
    browse: function () {
      const self = this;
      let hints;
      hints = ["You search 'woke up as a girl what do'. Every result is a manga. Several are very long.", "You read a thread called 'how do bras work (asking for a friend)'. It has nine thousand replies. Most of them say 'front, then spin it'.", "You read about tanuki: shape-shifters, tricksters, fond of sake and rain and jokes that go on too long.", "Your inbox: forty messages from Kenji. The last one just says 'dude'.", "You read about periods for an hour. You come away with enormous respect for half the world.", "You look up 'Sakura Night Sakuragaoka'. Lanterns on the river at nine. The photos are unbearably romantic."];
      self.say(("You check the computer. " + $get(hints, $mod(self.day_no(), $b.len(hints)))), "info");
      self.pass_time(15);
      return null;
    },
    watch_tv: function () {
      const self = this;
      self.say($fmt1("On TV: the weather (%s tomorrow), the cherry-blossom forecast (peak this week, then gone), and a drama in which two people swap bodies and fall in love. You watch with professional interest.", self.weather((self.day_no() + 1))), "info");
      if (((self.st.get("period") === "on") && $T(self.has("hot-water bottle")))) {
        $set(self.st, "relief", $max2($get(self.st, "relief"), (self.turn + 120)));
      }
      self.pass_time(30);
      return null;
    },
    price: function (mob, price) {
      const self = this;
      if (((mob.role === "kanzaki") && (($1523) => {
        let m;
        for (const $1524 of $1523) {
          m = $1524;
          if ((m.role === "mika")) return true;
        }
        return false;
      })(self.area.mobs))) {
        return Math.floor($mul(price, 4) / 5);
      }
      if (($in(mob.role, WEAR_SHOP) && (mob.role !== "sato") && (self.stat("Style") >= STYLE_DISCOUNT))) {
        return Math.floor($mul(price, 9) / 10);
      }
      return price;
    },
    buy_menu: function (mob) {
      const self = this;
      let items, it, what, price, disc, pr;
      items = [];
      for (const $1525 of WEAR_SHOP.get(mob.role, [])) {
        it = $1525;
        if ($in(it, $get(self.p, "wardrobe"))) {
          continue;
        }
        pr = self.price(mob, $get($get(CLOTHES, it), 6));
        $n.append(items, [$fmt("%s (¥%d)", [$get($get(CLOTHES, it), 1), pr]), (($i) => ((i = $i) => self.try_on(mob, i)))(it)]);
      }
      for (const $1526 of SHOP.get(mob.role, [])) {
        const $1527 = $u($1526);
        what = $1527[0];
        price = $1527[1];
        $n.append(items, [$fmt("%s (¥%d)", [what, price]), (($w, $pr) => ((w = $w, pr = $pr) => self.buy(mob, w, pr)))(what, price)]);
      }
      if (!$T(items)) {
        self.npc_say(mob, ($in(mob.role, WEAR_SHOP) ? "You've bought everything I'd sell you, dear!" : "We don't sell anything here."));
        return null;
      }
      $n.append(items, ["Nothing", (() => null)]);
      disc = (((mob.role === "kanzaki") && (self.price(mob, 100) === 80)) ? " (Mika's discount!)" : ((self.price(mob, 100) === 90) ? " (10% off: you wear things well)" : ""));
      self.open_menu($fmt("Buy (you have ¥%d)%s:%s", [$get(self.p, "yen"), disc, (($in(mob.role, WEAR_SHOP) && (mob.role !== "sato")) ? "\n(Clothes: you try them on first.)" : "")]), items);
      return null;
    },
    shop_stock: function (mob) {
      const self = this;
      return (($1528) => {
        const $r = [];
        let it;
        for (const $1529 of $1528) {
          it = $1529;
          if (!(!$in(it, $get(self.p, "wardrobe")))) continue;
          $r.push(it);
        }
        return $r;
      })(WEAR_SHOP.get(mob.role, []));
    },
    tried: function (it) {
      const self = this;
      let p, wear, slot, tops;
      p = self.p;
      wear = ($T($get(p, "dressed")) ? $dict($get(p, "wear")) : $d([]));
      slot = $get($get(CLOTHES, it), 0);
      $set(wear, slot, it);
      if (((slot === "top") && $in(it, DRESSES))) {
        $set(wear, "bottom", null);
      } else if (((slot === "bottom") && $in(wear.get("top"), DRESSES))) {
        tops = (($1530) => {
          const $r = [];
          let t;
          for (const $1531 of $1530) {
            t = $1531;
            if (!((($get($get(CLOTHES, t), 0) === "top") && !$in(t, DRESSES)))) continue;
            $r.push(t);
          }
          return $r;
        })($get(p, "wardrobe"));
        $set(wear, "top", ($T(tops) ? $get(tops, 0) : null));
      }
      if (!($T(wear.get("panties")))) {
        $set(wear, "panties", "p_white");
      }
      return [(($1532) => {
        const $r = new $D();
        let k, v;
        for (const $1533 of $1532) {
          const $1534 = $u($1533);
          k = $1534[0];
          v = $1534[1];
          if (!$T(v)) continue;
          $r.set(k, v);
        }
        return $r;
      })(wear.items()), ($in(slot, UNDER) ? slot : null)];
    },
    try_on: function (mob, it) {
      const self = this;
      self.tryon = $d(["mob", mob, "it", it, "msg", ""]);
      self.overlay = "tryon";
      self.overlay_text = "";
      if ($T(self.once("tryon_help"))) {
        self.say("You hold it up in front of the mirror. (Left and right: the next thing. Return: buy it. Escape: back to the shop.)", "info");
      }
      self.render();
      return null;
    },
    tryon_key: function (k) {
      const self = this;
      let t, stock, i, d;
      t = self.tryon;
      k = ($n.startswith(k, "KP_") ? $slice(k, 3) : k);
      stock = self.shop_stock($get(t, "mob"));
      if ((k === "Left" || k === "a" || k === "A" || k === "Up" || k === "w" || k === "W" || k === "Right" || k === "d" || k === "D" || k === "Down" || k === "s" || k === "S" || k === "Tab")) {
        if ($T(stock)) {
          i = ($in($get(t, "it"), stock) ? $n.index(stock, $get(t, "it")) : 0);
          d = ((k === "Left" || k === "a" || k === "A" || k === "Up" || k === "w" || k === "W") ? -1 : 1);
          $set(t, "it", $get(stock, $modn((i + d), $b.len(stock))));
          $set(t, "msg", "");
          self.sound.play("throw");
        }
        self.render();
      } else if ((k === "Return" || k === "space" || k === "Enter")) {
        self.tryon_buy();
      } else if ((k === "Escape")) {
        self.tryon_close(true);
      }
      return null;
    },
    tryon_tap: function (x, y) {
      const self = this;
      let W, H, x0, y0, x1, y1;
      if ($T(self.on_close(x, y))) {
        self.tryon_close(true);
        return null;
      }
      {
        const $1535 = self.screen.size();
        const $1536 = $u($1535);
        W = $1536[0];
        H = $1536[1];
      }
      {
        const $1537 = $getattr(self, "tryon_button", [0, 0, 0, 0]);
        const $1538 = $u($1537);
        x0 = $1538[0];
        y0 = $1538[1];
        x1 = $1538[2];
        y1 = $1538[3];
      }
      if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
        self.tryon_buy();
      } else if ((x < (W / 3))) {
        self.tryon_key("Left");
      } else if ((x > ($mul(W, 2) / 3))) {
        self.tryon_key("Right");
      } else {
        self.tryon_close(true);
      }
      return null;
    },
    tryon_buy: function () {
      const self = this;
      let t, it, mob, price;
      t = self.tryon;
      { const $1539 = $get(t, "it"), $1540 = $get(t, "mob");
        it = $1539;
        mob = $1540;
      }
      price = self.price(mob, $get($get(CLOTHES, it), 6));
      if ($lt($get(self.p, "yen"), price)) {
        $set(t, "msg", $fmt1("You haven't got ¥%d. You put it back, sadly.", price));
        self.sound.play("bump");
        self.render();
        return null;
      }
      self.tryon_close(false);
      self.buy_wear(mob, it, price);
      return null;
    },
    tryon_close: function (back) {
      const self = this;
      let mob;
      mob = ($T(self.tryon) ? $get(self.tryon, "mob") : null);
      self.overlay = null;
      self.tryon = null;
      self.render();
      if (($T(back) && $T(mob))) {
        self.buy_menu(mob);
      }
      return null;
    },
    draw_tryon: function () {
      const self = this;
      let scr, t, p, W, H, it, mob, wear, peek, z, dx, dy, x0, x1, size, f, bold, small, width, y, stock, n, slot, name, tags, cols, kind, q, price, lines, text, font, col, label, bw, bh, now, then, theme, k, odd, done, pieces, ln, mate, have;
      { const $1541 = self.screen, $1542 = self.tryon, $1543 = self.p;
        scr = $1541;
        t = $1542;
        p = $1543;
      }
      {
        const $1544 = scr.size();
        const $1545 = $u($1544);
        W = $1545[0];
        H = $1545[1];
      }
      $K(scr.rect, scr, [0, 0, W, H], {fill: PANEL});
      self.draw_close("✕ Back to the shop");
      { const $1547 = $get(t, "it"), $1548 = $get(t, "mob");
        it = $1547;
        mob = $1548;
      }
      {
        const $1549 = self.tried(it);
        const $1550 = $u($1549);
        wear = $1550[0];
        peek = $1550[1];
      }
      z = Math.max(1, Math.min(Math.floor((H - 40) / DH), Math.floor($b.int($mul(W, 0.42)) / DW)));
      { const $1551 = 20, $1552 = Math.max(10, Math.floor((H - (DH * z)) / 2));
        dx = $1551;
        dy = $1552;
      }
      $K(scr.rect, scr, [(dx - 4), (dy - 4), ((dx + $mul(DW, z)) + 4), ((dy + (DH * z)) + 4)], {outline: GOLD, width: 2});
      scr.map_image($K(doll, null, [p, wear, true, peek], {bg: "#3a2440"}), z, dx, dy);
      { const $1554 = ((dx + $mul(DW, z)) + 24), $1555 = (W - 16);
        x0 = $1554;
        x1 = $1555;
      }
      size = ($T(ANDROID) ? 13 : 12);
      { const $1556 = F("Helvetica", size), $1557 = F("Helvetica", size, "bold");
        f = $1556;
        bold = $1557;
      }
      small = F("Helvetica", (size - 1), "italic");
      width = Math.max(20, Math.trunc((((x1 - x0) * 26) / $max2(1, scr.measure(f, "abcdefghijklmnopqrstuvwxyz")))));
      y = dy;
      stock = self.shop_stock(mob);
      n = ($in(it, stock) ? ($n.index(stock, it) + 1) : 1);
      $K(scr.text, scr, [x0, y, "TRYING IT ON", F("Helvetica", (size + 3), "bold"), GOLD], {anchor: "nw"});
      y = (y + (scr.linespace(bold) + 12));
      {
        const $1559 = $get(CLOTHES, it);
        const $1560 = $u($1559);
        slot = $1560[0];
        name = $1560[1];
        tags = $1560[2];
        cols = $1560[3];
        kind = $1560[4];
        q = $1560[5];
        price = $1560[6];
      }
      price = self.price(mob, price);
      lines = [[$add($n.upper($get(name, 0)), $slice(name, 1)), bold, INK]];
      $n.append(lines, [$fmt("%s · %s%s", [$get(SLOT_NAMES, slot), $or($n.join(", ", tags), () => "plain"), ($T(q) ? (" · " + $mul("★", q)) : "")]), small, INK_DIM]);
      $n.append(lines, [$fmt("¥%d (you have ¥%d)", [price, $get(p, "yen")]), f, ($ge($get(p, "yen"), price) ? GOOD : BAD)]);
      $n.append(lines, ["", f, INK]);
      if ($in(slot, UNDER)) {
        $n.append(lines, ["Underneath: nobody sees it but you. Mostly.", small, INK_DIM]);
        if ((($1561) => {
          let pair;
          for (const $1562 of $1561) {
            pair = $1562;
            if ($in(it, pair)) return true;
          }
          return false;
        })(MATCHING)) {
          mate = (($1563) => {
            let a, b;
            for (const $1564 of $1563) {
              const $1565 = $u($1564);
              a = $1565[0];
              b = $1565[1];
              if (!$in(it, [a, b])) continue;
              return ($eq(b, it) ? a : b);
            }
            return $stop();
          })(MATCHING);
          $n.append(lines, [$fmt("Goes with the %s%s.", [$get($n.split($get($get(CLOTHES, mate), 1), " ("), 0), ($in(mate, $get(p, "wardrobe")) ? " (yours already)" : "")]), small, INK_DIM]);
        }
      } else {
        now = ($T($get(p, "dressed")) ? outfit_style($get(p, "wear")) : 0);
        then = outfit_style(wear);
        $n.append(lines, [$fmt("Your outfit's Style: %+d now, %+d with this", [now, then]), f, ($gt(then, now) ? GOLD : INK)]);
        {
          const $1566 = outfit_theme(wear);
          const $1567 = $u($1566);
          theme = $1567[0];
          k = $1567[1];
          odd = $1567[2];
        }
        if (($T(theme) && $in(it, odd))) {
          $n.append(lines, [$fmt1("It doesn't go with the rest: your look's %s.", theme), small, INK_DIM]);
        } else if ($T(theme)) {
          $n.append(lines, [(!$T(odd) ? $fmt("It goes: %d pieces, all %s.", [k, theme]) : $fmt1("It goes with your %s look.", theme)), small, INK_DIM]);
        }
        done = (($1568) => {
          const $r = [];
          let pieces, bonus;
          for (const $1569 of $1568) {
            const $1570 = $u($1569);
            pieces = $1570[0];
            bonus = $1570[1];
            if (!$in(it, pieces)) continue;
            $r.push(pieces);
          }
          return $r;
        })(SETS);
        for (const $1571 of done) {
          pieces = $1571;
          have = (($1572) => {
            const $r = [];
            let x;
            for (const $1573 of $1572) {
              x = $1573;
              if (!(($in(x, $get(p, "wardrobe")) || $eq(x, it)))) continue;
              $r.push(x);
            }
            return $r;
          })(pieces);
          $n.append(lines, [$fmt("Part of a set: %d of %d%s.", [$b.len(have), $b.len(pieces), (($b.len(have) === $b.len(pieces)) ? " (all of it, now!)" : "")]), small, INK_DIM]);
        }
      }
      if (((wear.get("bra") === "b_corset") && $in($get($get(CLOTHES, $get(wear, "top")), 4), CORSET_SHOWS))) {
        $n.append(lines, ["The corset would show under this.", small, INK_DIM]);
      }
      if (($T(self.busty()) && $in(it, NEEDS_BRA) && !($T(wear.get("bra"))))) {
        $n.append(lines, ["It wants a bra under it.", small, INK_DIM]);
      }
      for (const $1574 of lines) {
        const $1575 = $u($1574);
        text = $1575[0];
        font = $1575[1];
        col = $1575[2];
        for (const $1576 of $or(wrap(text, width), () => [""])) {
          ln = $1576;
          $K(scr.text, scr, [x0, y, ln, font, col], {anchor: "nw"});
          y = (y + (scr.linespace(font) + 4));
        }
      }
      y = (y + 10);
      label = $fmt1("Buy it: ¥%d", price);
      { const $1578 = (scr.measure(bold, label) + 32), $1579 = (scr.linespace(bold) + 16);
        bw = $1578;
        bh = $1579;
      }
      self.tryon_button = [x0, y, (x0 + bw), (y + bh)];
      $K(scr.rect, scr, [x0, y, (x0 + bw), (y + bh)], {fill: MENU_SELECT, outline: GOLD, width: 2});
      scr.text((x0 + (bw / 2)), (y + (bh / 2)), label, bold, GOLD);
      y = (y + (bh + 12));
      for (const $1581 of [[$get(t, "msg"), BAD], [$fmt("◀ ▶ %d of %d in the shop · Return: buy · Escape: back", [n, $b.len(stock)]), INK_DIM]]) {
        const $1582 = $u($1581);
        text = $1582[0];
        col = $1582[1];
        for (const $1583 of wrap(text, width)) {
          ln = $1583;
          $K(scr.text, scr, [x0, y, ln, small, col], {anchor: "nw"});
          y = (y + (scr.linespace(small) + 3));
        }
      }
      return null;
    },
    buy_wear: function (mob, it, price) {
      const self = this;
      let slot, new_slot;
      if (!($T(self.spend(price)))) {
        return null;
      }
      slot = $get($get(CLOTHES, it), 0);
      new_slot = ($in(slot, LATER) && !((($1585) => {
        let w;
        for (const $1586 of $1585) {
          w = $1586;
          if ($eq($get($get(CLOTHES, w), 0), slot)) return true;
        }
        return false;
      })($get(self.p, "wardrobe"))));
      $n.append($get(self.p, "wardrobe"), it);
      self.sound.play("gold");
      self.say($fmt1("You buy the %s. It's yours: it'll be in your dresser, or try it on now in a fitting room.", $get($get(CLOTHES, it), 1)), "good");
      if (($in(it, ODD_BUY) && (mob.role === "goro"))) {
        self.npc_say(mob, $get(ODD_BUY, it));
      }
      if ($T(new_slot)) {
        self.say($fmt1("(Your dresser has a %s slot now.)", $get(SLOT_NAMES, slot)), "info");
      }
      if (((mob.role === "kanzaki") && (($1587) => {
        let m;
        for (const $1588 of $1587) {
          m = $1588;
          if ((m.role === "mika")) return true;
        }
        return false;
      })(self.area.mobs) && $T(self.today("mika_shop")))) {
        self.say("Mika, behind the counter, does a little dance.", "sister");
        self.love("mika", 2);
      }
      self.end_turn();
      return null;
    },
    buy: function (mob, what, price) {
      const self = this;
      let n;
      if (!($T(self.spend(price)))) {
        return null;
      }
      if ((what === "strawberry cake")) {
        self.say("A slice of strawberry shortcake. You eat it at the window, slowly. It's the best thing that's happened all day.", "info");
        self.pass_time(15);
        return null;
      }
      n = PACKS.get(what, 1);
      self.gain(what, n);
      if ((what === "condoms")) {
        self.bought_condoms(mob);
        self.end_turn();
        return null;
      }
      self.say($fmt("You buy %s%s.", [((n === 1) ? ITEM_TEXT.get(what, what) : $fmt("a pack of %s (%d)", [what, n])), ((!$in(what, SUPPLIES) || $T(self.once("bought_supplies"))) ? "" : "")]), "info");
      if (($in(what, SUPPLIES) && $T(self.once("buy_supplies_first")))) {
        self.say("Nobody at the till so much as blinks. You realise that you'd thought they would, and that it's completely normal, and you feel quite grown up.", "info");
      }
      self.end_turn();
      return null;
    },
    vending: function () {
      const self = this;
      if (!($T(self.spend(130)))) {
        return null;
      }
      self.say("Clunk. A bottle of milk tea. You drink it on the spot.", "info");
      { const $1589 = self.st, $1590 = "need"; $set($1589, $1590, ($get($1589, $1590) + 15)); }
      self.end_turn();
      return null;
    },
    cafeteria: function () {
      const self = this;
      let m, here, who;
      m = self.clock();
      if ((!(((($get(LUNCH, 0) - 30) <= m) && (m < ($get(LUNCH, 1) + 30)))) || !($T(self.school_day())))) {
        self.say("The cafeteria's shut. A sign says CURRY TOMORROW.", "info");
        return null;
      }
      if (!($T(self.spend(450)))) {
        return null;
      }
      self.say("Cafeteria curry, with a cutlet. You eat the whole thing, and then, to your own surprise, a little pudding.", "info");
      { const $1591 = self.st, $1592 = "need"; $set($1591, $1592, ($get($1591, $1592) + 10)); }
      here = (($1593) => {
        const $r = [];
        let m_;
        for (const $1594 of $1593) {
          m_ = $1594;
          if (!(($in(m_.role, CLOSE) && (($b.abs($sub(m_.x, $get(self.pos, 0))) + $b.abs($sub(m_.y, $get(self.pos, 1)))) <= 5)))) continue;
          $r.push(m_);
        }
        return $r;
      })(self.area.mobs);
      if (($T(here) && $T(self.today("lunch_with")))) {
        who = random.choice(here);
        self.say($fmt1("%s waves you over, and you eat together.", self.speaker(who)), "heart");
        self.love(who.role, 2);
      }
      self.pass_time(20);
      return null;
    },
    crane: function () {
      const self = this;
      let good, target, r;
      if (($get(self.st, "plush") >= 3)) {
        self.say("You've won every cat in the crane game. It's empty. Kenji would be proud.", "info");
        return null;
      }
      if (!($T(self.spend(100)))) {
        return null;
      }
      good = ($get(self.p, "hobby") === "Games");
      target = ($T(good) ? 12 : (4 + Math.floor(self.stat("Smarts") / 4)));
      r = random.randint(1, 20);
      self.say($fmt("(Crane: %d against %d: %s)", [r, target, ((r <= target) ? "yes" : "no")]), "roll");
      if ((r <= target)) {
        { const $1595 = self.st, $1596 = "plush"; $set($1595, $1596, ($get($1595, $1596) + 1)); }
        self.gain("cat plush");
        self.say("The claw comes down, grips, lifts, wobbles, and drops an enormously fat plush cat into the chute.", "good");
      } else {
        self.say("The claw strokes a plush cat gently on the head and goes home empty.", "info");
      }
      self.end_turn();
      return null;
    },
    use_menu: function () {
      const self = this;
      let items, near, what, m;
      if (!($T(self.ready()))) {
        return null;
      }
      items = [];
      near = (($1597) => {
        const $r = [];
        let m;
        for (const $1598 of $1597) {
          m = $1598;
          if (!(($T(m.role) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) === 1)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      for (const $1599 of $b.sorted(new $S($get(self.p, "items")), null, null)) {
        what = $1599;
        for (const $1600 of near) {
          m = $1600;
          if ($T(self.wants(m, what))) {
            $n.append(items, [$fmt("Give %s to %s", [what, self.speaker(m)]), (($w, $m) => ((w = $w, m = $m) => self.give(m, w)))(what, m)]);
          }
        }
      }
      for (const $1601 of $b.sorted(new $S($get(self.p, "items")), null, null)) {
        what = $1601;
        if ((what === "melon bread" || what === "tuna onigiri" || what === "pudding" || what === "chocolate" || what === "cookies" || what === "energy drink")) {
          $n.append(items, [((what !== "energy drink") ? $fmt1("Eat the %s yourself", what) : "Drink the energy drink"), (($w) => ((w = $w) => self.eat(w)))(what)]);
        }
        if ((what === "painkillers")) {
          $n.append(items, ["Take a painkiller", $attr(self, "painkiller")]);
        }
        if (((what === "hot-water bottle") && (self.st.get("period") === "on"))) {
          $n.append(items, ["Curl up with the hot-water bottle", $attr(self, "hot_water")]);
        }
        if ((what === "pink capsule" || what === "blue capsule")) {
          $n.append(items, [$fmt1("Look at the %s", what), (($w) => ((w = $w) => self.say((("It's " + $get(ITEM_TEXT, w)) + "."), "info")))(what)]);
        }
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
      if ((what === "pink capsule")) {
        return ((r === "kuroda") && ($get(self.st, "cure") === 0));
      }
      if ((what === "blue capsule")) {
        return false;
      }
      if ((what === "pads" || what === "tampons" || what === "painkillers" || what === "hot-water bottle")) {
        return false;
      }
      return $in(r, GIFT_LIKES);
    },
    give: function (m, what) {
      const self = this;
      let r, key, n, like;
      r = m.role;
      if ((what === "pink capsule")) {
        self.capsule_to_kuroda(m);
        return null;
      }
      self.lose(what);
      key = $fmt("%s:%s", [r, what]);
      n = $get(self.st, "gifts").get(key, 0);
      $set($get(self.st, "gifts"), key, (n + 1));
      like = $get(GIFT_LIKES, r).get(what, 0);
      if ((like > 0)) {
        like = ((n === 0) ? like : ((n === 1) ? Math.max(1, Math.floor(like / 2)) : ((n < 4) ? 1 : 0)));
      }
      self.say($fmt("%s takes it. %s", [self.speaker(m), $get($d([true, "'For me? Really? Thank you!' They mean it.", false, "'Oh. Thanks.'"]), (like > 1))]), ((like > 1) ? "heart" : "talk"));
      if (($T(n) && (like >= 0))) {
        self.say("(Another one. It isn't news any more.)", "info");
      }
      self.love(r, like);
      self.end_turn();
      return null;
    },
    eat: function (what) {
      const self = this;
      self.lose(what);
      self.say($d(["melon bread", "Warm, crisp, sweet.", "tuna onigiri", "Tuna-mayo. A classic.", "pudding", "Custard and caramel. Life is good.", "chocolate", "You eat the whole bar. You don't remember deciding to.", "cookies", "Butter and sugar. Momo is a genius.", "energy drink", "DRAGON VOLT tastes of batteries and regret. You feel EXTREMELY awake."]).get(what, "You eat it."), "info");
      if ((what === "energy drink")) {
        { const $1602 = self.st, $1603 = "need"; $set($1602, $1603, ($get($1602, $1603) + 25)); }
      }
      if (((what === "chocolate") && (self.st.get("period") === "on"))) {
        self.say("It helps. It shouldn't, scientifically. It does.", "body");
        $set(self.st, "relief", $max2($get(self.st, "relief"), (self.turn + 60)));
      }
      self.end_turn();
      return null;
    },
    ask_job: function (mob) {
      const self = this;
      let job, st, tier;
      job = $get(BOSS_JOB, mob.role);
      st = self.st;
      if ($in(job, $get(st, "jobs"))) {
        self.npc_say(mob, ((job === "diner") ? "You've got the job, love! Ask me for WORK, five till nine." : "You're hired already! Ask me for WORK, five till nine."));
        return null;
      }
      if (!($T(self.today(("interview:" + job))))) {
        self.npc_say(mob, "Come back tomorrow and we'll try again.");
        return null;
      }
      if ((job === "konbini")) {
        self.npc_say(mob, "Can you smile? Can you count? Can you say 'irasshaimase'? ...That'll do. You're hired. Five till nine, any night you like.");
      } else if ((job === "diner")) {
        self.say("Mrs. Hino rattles off an order: two omurice, one with no peas, a curry, extra rice, a melon soda and a coffee with three sugars, and asks you to say it back.", "info");
        if (!($T(self.test("Smarts", -2, "Remembering the order")))) {
          self.npc_say(mob, "Close, love. Not close enough. Come back tomorrow.");
          return null;
        }
        self.npc_say(mob, "Every word! You're hired. Five till nine. Your dinner's on me.");
      } else {
        tier = self.outfit_tier("chouchou");
        self.say("Chouchou looks you up and down, slowly.", "info");
        if (((tier >= 2) && (self.stat("Style") < 10))) {
          self.npc_say(mob, "Honey, I love your face, I don't love the outfit. Come back CUTE.");
          return null;
        }
        self.npc_say(mob, "Mm! Now: hands like a heart, and say it like you mean it. 'Moe moe...'");
        if (!($T(self.test("Nerve", (($get(self.p, "hobby") !== "Anime") ? -1 : -6), "Moe moe kyun")))) {
          self.say("'Moe moe...' Your voice gives out. You make a small noise like a kettle.", "bad");
          self.npc_say(mob, "Aww. Not yet, honey. Come back tomorrow.");
          return null;
        }
        self.say("'MOE MOE KYUN!' The whole café applauds.", "good");
        self.npc_say(mob, "A STAR. You're hired. Five till nine, and sparkle.");
      }
      $n.append($get(st, "jobs"), job);
      self.sound.play("quest");
      self.news($fmt1("You got a job at %s.", $get(JOB_NAMES, job)));
      $K(self.learn, self, ["jobs"], {quiet: true});
      return null;
    },
    work: function (mob) {
      const self = this;
      let job, st, m, hours, items;
      job = $get(BOSS_JOB, mob.role);
      st = self.st;
      if (!$in(job, $get(st, "jobs"))) {
        self.npc_say(mob, "You'll need the JOB first!");
        return null;
      }
      m = self.clock();
      if (!(($le($get(SHIFT, 0), m) && $lt(m, $get(SHIFT, 1))))) {
        self.npc_say(mob, "Shifts are five till nine. Come back then!");
        return null;
      }
      if ($T(self.done_today("worked"))) {
        self.npc_say(mob, "You've done a shift today! Go home and rest.");
        return null;
      }
      self.end_talk();
      hours = Math.floor($sub($get(SHIFT, 1), m) / 60);
      items = [[$fmt("Work till nine (%d hour%s)", [hours, ((hours === 1) ? "" : "s")]), (() => self.shift(mob, job, $sub($get(SHIFT, 1), m)))]];
      if ((hours > 1)) {
        $n.insert(items, 0, ["Work an hour", (() => self.shift(mob, job, 60))]);
      }
      $n.append(items, ["Not now", (() => null)]);
      self.open_menu($fmt1("A shift at %s:", $get(JOB_NAMES, job)), items);
      return null;
    },
    shift: function (mob, job, mins) {
      const self = this;
      let st, hours, texts, co, line, pay, tips;
      st = self.st;
      $n.append($get(st, "today"), "worked");
      hours = Math.max(1, Math.floor(mins / 60));
      texts = [];
      if ((job === "maid")) {
        if ($T(self.once("maid_uniform"))) {
          $n.append(texts, "In the back room Chouchou hands you a maid uniform: black dress, white apron, a frilly headband. You look in the mirror. A maid looks back, astonished.");
        } else {
          $n.append(texts, "You change into your maid uniform in the back room. It's starting to feel like yours.");
        }
      }
      $n.append(texts, random.choice($get(WORK_EVENTS, job)));
      {
        const $1605 = $get(COWORKER, job);
        const $1606 = $u($1605);
        co = $1606[0];
        line = $1606[1];
      }
      if (($in($b.str(self.weekday()), $get(JOB_DAYS, job)) && $T(self.where(co)) && $eq($get(self.where(co), 0), job))) {
        $n.append(texts, line);
        if (((co === "yui") && $T(self.once("yui_maid_secret")))) {
          $n.append(texts, "At the end of the night Yui catches your sleeve. 'Please don't tell anyone at uni,' she whispers. 'I'd die. I'd actually die.' You promise. She looks at you as if you'd handed her something precious.");
        }
      }
      if ((job === "maid")) {
        texts = $iadd(texts, self.regular_shift());
        if (($T(self.st.get("walk_yui")) && $in($b.str(self.weekday()), $get(JOB_DAYS, "maid")) && $T(self.where("yui")) && ($get(self.where("yui"), 0) === "maid"))) {
          $n.append($get(self.st, "today"), "yui_walk");
        }
      }
      pay = $mul($get(JOB_PAY, job), hours);
      tips = 0;
      if ((job === "maid")) {
        tips = ((100 * hours) * Math.max(0, (self.stat("Style") - 5)));
      }
      if ((job === "diner")) {
        $n.append(texts, "Afterwards Mrs. Hino feeds you omurice at the counter.");
      }
      self.story($fmt("%s\n\n%s\n\n(You earn ¥%d%s.)", [$n.upper($get(JOB_NAMES, job)), $n.join("\n\n", texts), (pay + tips), (tips ? $fmt1(", ¥%d of it in tips", tips) : "")]));
      if (($in($b.str(self.weekday()), $get(JOB_DAYS, job)) && $T(self.where(co)) && $eq($get(self.where(co), 0), job))) {
        self.love(co, (2 + hours));
      }
      { const $1607 = self.p, $1608 = "yen"; $set($1607, $1608, ($get($1607, $1608) + (pay + tips))); }
      { const $1609 = st, $1610 = "earned"; $set($1609, $1610, ($get($1609, $1610) + (pay + tips))); }
      { const $1611 = st, $1612 = "shifts"; $set($1611, $1612, ($get($1611, $1612) + 1)); }
      if (((job === "maid") && !$in("d_maid", $get(self.p, "wardrobe")) && ($get(st, "shifts") >= 1) && $T(self.once("maid_keep")))) {
        $n.append($get(self.p, "wardrobe"), "d_maid");
        $n.append(self.pending, ["fn", (() => self.say("Chouchou, as you leave: 'Take the uniform home, honey. Everybody does. Nobody says why.' (It's in your dresser now.)", "info"))]);
      }
      self.pass_time(mins);
      return null;
    },
    ev: function (key) {
      const self = this;
      return self.st.get("ev", $d([])).get(key);
    },
    set_ev: function (key, v) {
      const self = this;
      $set(self.st.setdefault("ev", $d([])), key, v);
      return null;
    },
    event_tick: function (day, m) {
      const self = this;
      let key, d, a, b, site;
      for (const $1613 of EVENTS.items()) {
        const $1614 = $u($1613);
        key = $1614[0];
        const $1615 = $u($1614[1]);
        d = $1615[0];
        a = $1615[1];
        b = $1615[2];
        site = $1615[3];
        if (!$eq(day, d)) {
          continue;
        }
        if (($eq(m, a) && (self.ev(key) === "yes") && $T($getattr(self, "area", null)) && !$eq(self.area.site, site))) {
          self.say($fmt1("(It's time: %s.)", $get(EVENT_NAMES, key)), "quest");
          self.interrupt = true;
        }
        if (($le(a, m) && $lt(m, b))) {
          self.event_here(key);
        }
        if (($eq(m, b) && (self.ev(key) === "yes"))) {
          self.event_missed(key);
        }
      }
      return null;
    },
    event_here: function (key) {
      const self = this;
      let d, a, b, site, state;
      {
        const $1616 = $get(EVENTS, key);
        const $1617 = $u($1616);
        d = $1617[0];
        a = $1617[1];
        b = $1617[2];
        site = $1617[3];
      }
      if ((!$eq(self.day_no(), d) || !((($1618) => $le(a, $1618) && $lt($1618, b))(self.clock())) || $T($getattr(self, "sleeping", false)) || ($getattr(self, "area", null) == null) || !$eq(self.area.site, site) || ((key === "contest") && !($T($get(self.p, "dressed")))))) {
        return null;
      }
      state = self.ev(key);
      if (((state === "yes") || ((key === "contest") && $in(state, [null, "no"])))) {
        self.set_ev(key, "on");
        $n.append(self.pending, ["fn", (() => self.run_event(key))]);
        self.interrupt = true;
      }
      return null;
    },
    run_event: function (key) {
      const self = this;
      $get($d(["mum", $attr(self, "mum_dinner"), "show", $attr(self, "show_start"), "contest", $attr(self, "contest_start")]), key)();
      return null;
    },
    event_missed: function (key) {
      const self = this;
      self.set_ev(key, "missed");
      if ((key === "mum")) {
        self.love("mika", -3, "you missed Mum");
      } else if ((key === "show")) {
        self.love("mika", -5, "you missed the show");
      } else if ((key === "contest")) {
        self.say(CONTEST_MISSED, "talk");
        self.love("kenji", -6, "no Seren");
      }
      return null;
    },
    event_done: function (key, mins) {
      const self = this;
      self.set_ev(key, "done");
      self.pass_time(mins);
      return null;
    },
    mum_dinner: function () {
      const self = this;
      $set(self.st, "mum_sus", 0);
      self.open_menu(fill(MUM_ARRIVES, self.world), [["'We work together. At the boutique.'", (() => self.mum_dinner2(0, "Mika nods along, a little too hard. Mum seems satisfied."))], ["'From university.'", $attr(self, "mum_uni")], ["'Oh, it's a long story.'", (() => self.mum_dinner2(1, "'Oh, I LOVE a long story,' says Mum. Under the table, Mika kicks you."))]]);
      return null;
    },
    mum_uni: function () {
      const self = this;
      if ($T(self.test("Nerve", 0, "Nerve, to lie to your mother"))) {
        self.mum_dinner2(0, "'Which course?' 'Literature,' you say, smoothly. Mum approves of literature.");
      } else {
        self.mum_dinner2(1, "'Which course?' 'Chemistry,' you say, which was yours. Mum's eyebrows go up, slowly.");
      }
      return null;
    },
    mum_dinner2: function (sus, said) {
      const self = this;
      let st, text, odd;
      st = self.st;
      { const $1619 = st, $1620 = "mum_sus"; $set($1619, $1620, $iadd($get($1619, $1620), sus)); }
      text = [said];
      if ($in($get(self.p, "wear").get("top"), OLD_YOU)) {
        $n.append(text, MUM_HOODIE);
        { const $1621 = st, $1622 = "mum_sus"; $set($1621, $1622, ($get($1621, $1622) + 1)); }
      }
      odd = ($T($get(self.p, "dressed")) ? odd_look($get(self.p, "wear")) : null);
      if ($T(odd)) {
        $n.append(text, $get(ODD_MUM, odd));
      }
      $n.append(text, MUM_DINNER);
      self.open_menu(fill($n.join("\n\n", text), self.world), [["Fold the egg into your rice, the way you always have", (() => self.mum_dinner3(1, "You've done it before you think. Mum stops chewing. 'That's how {me} eats it,' she says slowly."))], ["Eat it politely, egg on top", (() => self.mum_dinner3(0, "You eat it the way a stranger would, and it's the hardest thing you've done all month."))], ["'Your son's lucky to have you.'", $attr(self, "mum_lucky")]]);
      return null;
    },
    mum_lucky: function () {
      const self = this;
      if ($T(self.test("Nerve", 0, "Nerve, to keep your voice steady"))) {
        self.mum_dinner3(0, "Mum goes pink and pleased, and says he doesn't know it. Under the table Mika squeezes your knee.");
      } else {
        self.mum_dinner3(1, "Your voice cracks on 'son'. Mum looks at you strangely.");
      }
      return null;
    },
    mum_dinner3: function (sus, said) {
      const self = this;
      { const $1623 = self.st, $1624 = "mum_sus"; $set($1623, $1624, $iadd($get($1623, $1624), sus)); }
      self.open_menu(fill($add((said + "\n\n"), MUM_CHOPSTICKS), self.world), [["Laugh it off", $attr(self, "mum_laugh")], ["'Has Mika told you about her new boyfriend?'", (() => $K(self.mum_last, self, [0, "Mika's face goes through five colours. Mum forgets everything else entirely, for twenty minutes."], {mika: -2}))], ["Say nothing", (() => self.mum_last(1, "You say nothing. Mum keeps looking."))]]);
      return null;
    },
    mum_laugh: function () {
      const self = this;
      if ($T(self.test("Nerve", 0, "Nerve, to laugh it off"))) {
        self.mum_last(0, "'Everybody's mum says that!' you say. Mum laughs.");
      } else {
        self.mum_last(1, "Your laugh comes out as {me}'s laugh. You hear it. So does she.");
      }
      return null;
    },
    mum_last: $f(function (sus, said, mika = 0) {
      const self = this;
      let st;
      st = self.st;
      { const $1626 = st, $1627 = "mum_sus"; $set($1626, $1627, $iadd($get($1626, $1627), sus)); }
      if ($T(mika)) {
        self.love("mika", mika);
      }
      if (($get(st, "mum_sus") >= 2)) {
        self.open_menu(fill($add((said + "\n\n"), MUM_SUSPECTS), self.world), [["Tell her the truth", $attr(self, "mum_told")], ["Let Mika cover for you", (() => self.mum_end("knows", MUM_HALF))]]);
      } else {
        self.open_menu(fill($add((said + "\n\n"), MUM_DOOR), self.world), [["Tell her the truth", $attr(self, "mum_told")], ["Smile, and say you will", (() => self.mum_end("kept", MUM_KEPT))]]);
      }
      return null;
    }, ["sus", "said", "mika"]),
    mum_told: function () {
      const self = this;
      { const $1628 = $get(self.p, "stats"), $1629 = "Nerve"; $set($1628, $1629, ($get($1628, $1629) + 1)); }
      self.mum_end("told", MUM_TRUTH);
      self.say("(You told Mum. Nerve +1, for ever.)", "good");
      self.news("You told Mum the truth.");
      return null;
    },
    mum_end: function (how, text) {
      const self = this;
      $set(self.st, "mum", how);
      self.story(fill(text, self.world));
      self.love("mika", ((how === "told") ? 3 : 2));
      self.event_done("mum", 90);
      return null;
    },
    show_ask: function () {
      const self = this;
      if ((self.ev("show") != null)) {
        return null;
      }
      self.open_menu(fill(SHOW_ASK, self.world), [["'Yes. Fine. YES.'", $attr(self, "show_yes")], ["'Absolutely not.'", $attr(self, "show_no")]]);
      return null;
    },
    show_yes: function () {
      const self = this;
      self.set_ev("show", "yes");
      self.say("Mika screams, and hugs you, and screams again. (Thursday, six o'clock, Petal Boutique. Heels: practise.)", "sister");
      self.love("mika", 3);
      return null;
    },
    show_no: function () {
      const self = this;
      self.set_ev("show", "no");
      self.say("Mika's face falls a very long way. 'Fine. FINE. I'll ask Ms. Kanzaki's niece. She's eleven.'", "sister");
      self.love("mika", -2);
      return null;
    },
    show_start: function () {
      const self = this;
      $set(self.st, "show_score", 0);
      self.open_menu(fill(SHOW_BACKSTAGE, self.world), [["Walk out", $attr(self, "show_walk")]]);
      return null;
    },
    show_walk: function () {
      const self = this;
      let heels, ok;
      heels = $in("heels", $get(self.st, "lessons"));
      ok = self.test("Style", ($T(heels) ? -2 : 3), "Style, on the runway");
      { const $1630 = self.st, $1631 = "show_score"; $set($1630, $1631, $iadd($get($1630, $1631), ok)); }
      self.open_menu($add(($add((SHOW_WALK + " "), ($T(ok) ? SHOW_WALK_OK : SHOW_WALK_BAD)) + "\n\n"), SHOW_TURN), [["Turn", $attr(self, "show_turn")]]);
      return null;
    },
    show_turn: function () {
      const self = this;
      let ok;
      ok = self.test("Nerve", 0, "Nerve, at the turn");
      { const $1632 = self.st, $1633 = "show_score"; $set($1632, $1633, $iadd($get($1632, $1633), ok)); }
      self.open_menu($add((($T(ok) ? SHOW_TURN_OK : SHOW_TURN_BAD) + "\n\n"), SHOW_FINALE), [["Twirl", (() => self.show_end("twirl"))], ["Wink at the audience", (() => self.show_end("wink"))], ["Blow Mika a kiss", (() => self.show_end("mika"))]]);
      return null;
    },
    show_end: function (how) {
      const self = this;
      let st, score, texts, came, pay, r, ok, line, names;
      st = self.st;
      if ((how === "twirl")) {
        ok = self.test("Style", 0, "Style, to twirl");
        line = ($T(ok) ? "You twirl, and the skirt flares, and the whole room goes 'ahh'." : "You twirl one turn too many and finish facing the wrong way. You bow to the wall. It gets a laugh, at least.");
      } else if ((how === "wink")) {
        ok = self.test("Nerve", 0, "Nerve, to wink");
        line = ($T(ok) ? "You wink. Somebody in the front row actually fans herself." : "You wink with both eyes. It's a blink. It's just a blink.");
      } else {
        ok = true;
        line = "You blow Mika a kiss. She catches it, and holds it to her heart, and the room melts.";
        self.love("mika", 3);
      }
      score = $add($get(st, "show_score"), ok);
      texts = [line, $get(SHOW_RESULT, score)];
      came = (($1634) => {
        const $r = [];
        let r;
        for (const $1635 of $1634) {
          r = $1635;
          if (!(($get($get(st, "aff"), r) >= 30))) continue;
          $r.push(r);
        }
        return $r;
      })(["kenji", "yui", "ren", "natsuki", "aya"]);
      if ($T(came)) {
        names = (($1636) => {
          const $r = [];
          let r;
          for (const $1637 of $1636) {
            r = $1637;
            $r.push($get(FIXED_NAMES, r));
          }
          return $r;
        })(came);
        $n.append(texts, $fmt1("In the audience: %s, who came to see you.", (($b.len(names) < 3) ? $n.join(" and ", names) : $add(($n.join(", ", $slice(names, null, -1)) + " and "), $get(names, -1)))));
      }
      pay = (2000 + $mul(1000, score));
      $n.append(texts, $fmt1("(You keep the dress. Ms. Kanzaki pays you ¥%d.)", pay));
      self.story(("THE SPRING SHOW\n\n" + $n.join("\n\n", texts)));
      if (!$in("d_runway", $get(self.p, "wardrobe"))) {
        $n.append($get(self.p, "wardrobe"), "d_runway");
      }
      { const $1638 = self.p, $1639 = "yen"; $set($1638, $1639, ($get($1638, $1639) + pay)); }
      { const $1640 = st, $1641 = "earned"; $set($1640, $1641, ($get($1640, $1641) + pay)); }
      self.love("mika", (2 + score));
      for (const $1642 of came) {
        r = $1642;
        self.love(r, Math.max(-1, (score - 1)));
      }
      if ((score >= 2)) {
        self.learn_lesson("runway", "Style");
      }
      self.news("You walked in Petal Boutique's spring show.");
      self.event_done("show", 60);
      return null;
    },
    contest_ask: function () {
      const self = this;
      self.end_talk();
      self.open_menu(CONTEST_ASK, [["'Yes! I'll be your Seren.'", $attr(self, "contest_yes")], ["'I can't. Sorry.'", $attr(self, "contest_no")]]);
      return null;
    },
    contest_yes: function () {
      const self = this;
      self.set_ev("contest", "yes");
      $set(self.st, "contest_kenji", true);
      self.say("Kenji punches the air, and then apologises to the air. (Saturday, two till four, at Galaxy Arcade. Seren's gown and tiara are at Second Chance and Twinkle.)", "heart");
      self.love("kenji", 3);
      return null;
    },
    contest_no: function () {
      const self = this;
      self.set_ev("contest", "no");
      self.say("'No, that's... totally fine,' says Kenji, who is devastated.", "talk");
      self.love("kenji", -2);
      return null;
    },
    contest_costume: function () {
      const self = this;
      let w, n;
      w = $get(self.p, "wear");
      n = $d(["d_princess", 3, "d_healer", 2, "d_magical", 1]).get(w.get("top"), 0);
      if ((!$T(n) && $in(w.get("top"), CONTEST_OTHER))) {
        n = 1;
      }
      if (((w.get("top") === "d_princess") && (w.get("hair") === "h_tiara"))) {
        n = (n + 1);
      }
      return n;
    },
    contest_start: function () {
      const self = this;
      let st;
      st = self.st;
      if (!($T(st.get("contest_kenji")))) {
        self.open_menu(($add((CONTEST_START + "\n\n"), CONTEST_SOLO) + "\n\nThere's still room in the line-up."), [["Enter", (() => self.contest_go(false))], ["Just watch", (() => [self.say("You watch. A nine-year-old Seren wins. Kenji's knight comes third.", "info"), self.event_done("contest", 60)])]]);
        return null;
      }
      self.contest_go(true);
      return null;
    },
    contest_go: function (kenji) {
      const self = this;
      let st, text;
      st = self.st;
      $set(st, "contest_score", self.contest_costume());
      text = [CONTEST_START, ($T(kenji) ? CONTEST_KENJI : "")];
      if (($T(kenji) && !($T($get(st, "contest_score"))))) {
        $n.append(text, CONTEST_NO_COSTUME);
        self.love("kenji", -2);
      } else if (($T(kenji) && $in($get(self.p, "wear").get("top"), CONTEST_OTHER))) {
        $n.append(text, CONTEST_WRONG_GAME);
      }
      $n.append(text, CONTEST_POSE);
      self.open_menu($n.join("\n\n", (($1643) => {
        const $r = [];
        let t;
        for (const $1644 of $1643) {
          t = $1644;
          if (!$T(t)) continue;
          $r.push(t);
        }
        return $r;
      })(text)), [["Strike the pose", (() => self.contest_pose(kenji))]]);
      return null;
    },
    contest_pose: function (kenji) {
      const self = this;
      let cos, ok;
      cos = ($get(self.st, "contest_score") > 0);
      ok = self.test("Style", ($T(cos) ? -1 : 3), "Style, Seren's pose");
      { const $1645 = self.st, $1646 = "contest_score"; $set($1645, $1646, $iadd($get($1645, $1646), $mul(2, ok))); }
      self.open_menu($add((($T(ok) ? CONTEST_POSE_OK : CONTEST_POSE_BAD) + "\n\n"), CONTEST_LINE), [["Say the line", (() => self.contest_line(kenji))]]);
      return null;
    },
    contest_line: function (kenji) {
      const self = this;
      let st, mod, ok, n, place, texts, prize;
      st = self.st;
      mod = $d(["Anime", -4, "Games", -2]).get($get(self.p, "hobby"), 0);
      ok = self.test("Nerve", mod, "Nerve, Seren's line");
      { const $1647 = st, $1648 = "contest_score"; $set($1647, $1648, $iadd($get($1647, $1648), $mul(2, ok))); }
      n = $get(st, "contest_score");
      place = ((n >= 6) ? "first" : ((n >= 3) ? "second" : "none"));
      texts = [($T(ok) ? CONTEST_LINE_OK : CONTEST_LINE_BAD), $get(CONTEST_RESULT, place)];
      if ($T(kenji)) {
        $n.append(texts, $get(CONTEST_KENJI_AFTER, place));
        if (($T(ok) && ($get(self.p, "hobby") === "Games") && !$in("kenji", $get(st, "told")))) {
          $n.append(texts, CONTEST_KNOWS_LINE);
          { const $1649 = st, $1650 = "sus"; $set($1649, $1650, ($get($1649, $1650) + 1)); }
        }
      } else if ((place === "first")) {
        $n.append(texts, "Afterwards Kenji finds you, still in his armour. 'That,' he says, 'was the best Seren I've ever seen.'");
      }
      self.story(("THE STARFALL COSPLAY CONTEST\n\n" + $n.join("\n\n", texts)));
      prize = $get($d(["first", 10000, "second", 3000, "none", 0]), place);
      { const $1651 = self.p, $1652 = "yen"; $set($1651, $1652, $iadd($get($1651, $1652), prize)); }
      if ($T(kenji)) {
        self.love("kenji", $get($d(["first", 6, "second", 4, "none", 3]), place));
      } else if ((place === "first")) {
        self.love("kenji", 3);
      }
      $set(st, "contest_place", place);
      if ((place !== "none")) {
        self.news($fmt1("You won %s prize at the Starfall cosplay contest.", place));
      }
      self.event_done("contest", 60);
      return null;
    },
    rival_of: function (role) {
      const self = this;
      let st, parted, other;
      st = self.st;
      parted = st.get("parted", []);
      if ((!$in(role, ROMANCE) || $in(role, parted) || !$in(role, st.get("kissed", [])))) {
        return null;
      }
      for (const $1653 of st.get("kissed", [])) {
        other = $1653;
        if ((!$eq(other, role) && !$in(other, parted) && !$in(("jealous:" + $n.join("+", $b.sorted([role, other], null, null))), $get(st, "once")))) {
          return other;
        }
      }
      return null;
    },
    jealousy: function (mob) {
      const self = this;
      let role, st, heard, other, who, them, rival, key;
      { const $1654 = mob.role, $1655 = self.st;
        role = $1654;
        st = $1655;
      }
      heard = $n.pop(st.get("heard_about", $d([])), role, null);
      if ($T(heard)) {
        {
          const $1656 = heard;
          const $1657 = $u($1656);
          who = $1657[0];
          rival = $1657[1];
        }
        key = ((who === "lie") ? role : "chosen");
        self.end_talk();
        self.say(fill($n.replace($n.replace($get(JEALOUS_HEARD, key), "{rival}", $get(FIXED_NAMES, rival)), "{who}", $get(FIXED_NAMES, role)), self.world), "talk");
        self.love(role, ((who === "lie") ? -8 : -5));
        return true;
      }
      other = self.rival_of(role);
      if (!$T(other)) {
        return false;
      }
      self.once(("jealous:" + $n.join("+", $b.sorted([role, other], null, null))));
      self.end_talk();
      { const $1658 = $get(FIXED_NAMES, role), $1659 = $get(FIXED_NAMES, other);
        who = $1658;
        them = $1659;
      }
      self.open_menu($n.replace($get(JEALOUS, role), "{other}", them), [["'It's you. It was always you.'", (() => self.jealous_pick(role, other, role))], [$fmt1("'It's %s. I'm sorry.'", them), (() => self.jealous_pick(other, role, role))], ["'I like you both. I don't know yet.'", (() => self.jealous_both(role))], ["'It didn't mean anything.'", (() => self.jealous_lie(role, other))]]);
      return true;
    },
    jealous_pick: function (keep, leave, asked) {
      const self = this;
      let st;
      st = self.st;
      $n.append(st.setdefault("parted", []), leave);
      if ($eq(asked, keep)) {
        self.say($get(JEALOUS_CHOSEN, keep), "heart");
        self.love(keep, 5);
        $set(st.setdefault("heard_about", $d([])), leave, ["chosen", keep]);
      } else {
        self.say($n.replace($get(JEALOUS_LEFT, leave), "{other}", $get(FIXED_NAMES, keep)), "talk");
        self.love(leave, -8);
        self.love(keep, 3);
      }
      self.news($fmt1("You chose %s.", $get(FIXED_NAMES, keep)));
      return null;
    },
    jealous_both: function (role) {
      const self = this;
      let who;
      who = $get(FIXED_NAMES, role);
      self.say($n.replace(JEALOUS_BOTH, "{who}", who), "talk");
      self.love(role, -2);
      return null;
    },
    jealous_lie: function (role, other) {
      const self = this;
      self.say($n.replace(JEALOUS_LIE, "{who}", $get(FIXED_NAMES, role)), "talk");
      self.love(role, 1);
      $set(self.st.setdefault("heard_about", $d([])), other, ["lie", role]);
      return null;
    },
    can_kiss: function (role) {
      const self = this;
      let st;
      st = self.st;
      return ($in(role, ROMANCE) && ($get(st, "aff").get(role, 0) >= KISS_AT) && !($T(self.done_today(("kiss:" + role)))) && !$in(role, st.get("parted", [])));
    },
    can_stay: function (role) {
      const self = this;
      let st;
      st = self.st;
      return ($in(role, ROMANCE) && $in(role, st.get("kissed", [])) && !$in(role, st.get("parted", [])) && ($get(st, "aff").get(role, 0) >= NIGHT_AT) && (self.clock() >= (18 * 60)) && (self.day_no() < LAST) && !($T(self.done_today("night"))));
    },
    kiss: function (mob) {
      const self = this;
      let role, st, kissed, who;
      { const $1660 = mob.role, $1661 = self.st;
        role = $1660;
        st = $1661;
      }
      $n.append($get(st, "today"), ("kiss:" + role));
      kissed = st.setdefault("kissed", []);
      who = $get(FIXED_NAMES, role);
      if (!$in(role, kissed)) {
        $n.append(kissed, role);
        self.say($get(KISS_FIRST, role), "heart");
        self.news($fmt1("You kissed %s.", who));
      } else {
        self.say($n.replace(random.choice(KISS_AGAIN), "{who}", who), "heart");
      }
      self.love(role, 3);
      self.sound.play("gold");
      return null;
    },
    night_together: function (mob) {
      const self = this;
      let role, st, who, nights, n, boy, safe, bonus, under, good, texts, under_set, flag, yes, home;
      { const $1662 = mob.role, $1663 = self.st;
        role = $1662;
        st = $1663;
      }
      self.end_talk();
      $n.append($get(st, "today"), "night");
      who = $get(FIXED_NAMES, role);
      nights = st.setdefault("nights", $d([]));
      n = nights.get(role, 0);
      $set(nights, role, (n + 1));
      boy = ($get($get(ROLES, role), 2) === "M");
      safe = null;
      if ($T(boy)) {
        safe = self.has("condoms");
        if ($T(safe)) {
          self.lose("condoms");
        }
      }
      {
        const $1664 = self.underneath(boy, role);
        const $1665 = $u($1664);
        bonus = $1665[0];
        under = $1665[1];
      }
      good = (random.random() < ((0.65 + $mul(0.08, bonus)) + (0.02 * (self.stat("Style") - 8))));
      texts = $add($add([$add((NIGHT_ASK + "\n\n"), $get(NIGHT_GO, $min2(n, 1)))], under), [((n === 0) ? NIGHT_FIRST : ($T(good) ? NIGHT_GOOD : NIGHT_MEH))]);
      if ($T(safe)) {
        $n.append(texts, NIGHT_SAFE);
      }
      $n.append(texts, random.choice(SNEAK_HOME));
      if ((n === 0)) {
        self.news($fmt1("You spent the night with %s.", who));
      }
      self.love(role, 3);
      if ($T(bonus)) {
        self.love(role, bonus, "what you had on underneath");
      }
      under_set = ($T($get(self.p, "dressed")) ? new $S([$get(self.p, "wear").get("bra"), $get(self.p, "wear").get("panties")]) : new $S());
      for (const $1666 of [["safe_night", safe], ["night_meh", ($T(n) ? !$T(good) : n)], ["corset_night", $in("b_corset", under_set)], ["kitty_yui", ((role === "yui") && $le(new $S(["b_kitty", "p_kitty"]), under_set))], ["leopard_night", $le(new $S(["b_leopard", "p_leopard"]), under_set)], ["white_night", $le(new $S(["b_lace_white", "p_lace_white"]), under_set)]]) {
        const $1667 = $u($1666);
        flag = $1667[0];
        yes = $1667[1];
        if ($T(yes)) {
          self.once(flag);
        }
      }
      if ((($T(boy) && $T(self.once("night_boy"))) || (!$T(boy) && $T(self.once("night_girl"))))) {
        $set(st, "mika_ask", [role, safe]);
      }
      if ((st.get("stalker") === 2)) {
        self.stalker_gone(1);
      }
      home = self.get_area(["bld", "home"]);
      self.enter(home, self.bed_spot(home));
      self.story(fill($n.replace($n.join("\n\n", texts), "{who}", who), self.world));
      self.till_morning();
      if (($T(self.where("mika")) && ($get(self.where("mika"), 0) === "home"))) {
        $n.append(self.pending, ["fn", $attr(self, "mika_asks")]);
      }
      return null;
    },
    underneath: function (boy, role = null) {
      const self = this;
      let wear, knick, bra, n, lines, table, it, worn, pieces, by, v, line;
      wear = ($T($get(self.p, "dressed")) ? $get(self.p, "wear") : $d([]));
      { const $1668 = wear.get("panties"), $1669 = wear.get("bra");
        knick = $1668;
        bra = $1669;
      }
      { const $1670 = 0, $1671 = [];
        n = $1670;
        lines = $1671;
      }
      for (const $1672 of [[NIGHT_BRA, bra], [NIGHT_KNICKERS, knick]]) {
        const $1673 = $u($1672);
        table = $1673[0];
        it = $1673[1];
        {
          const $1674 = table.get(it, [0, null]);
          const $1675 = $u($1674);
          v = $1675[0];
          line = $1675[1];
        }
        n = (n + v);
        if ($T(line)) {
          $n.append(lines, line);
        }
      }
      if (($in(bra, HOOKED) && $T(boy) && (random.random() < 0.5))) {
        $n.insert(lines, 0, NIGHT_HOOKS);
      }
      if (!$T(bra)) {
        $n.insert(lines, 0, NIGHT_NOBRA);
      }
      if ($T(self.matching(wear))) {
        n = (n + $get(NIGHT_MATCH, 0));
        $n.append(lines, $get(NIGHT_MATCH, 1));
      }
      n = Math.max(-3, Math.min(4, n));
      worn = new $S([bra, knick]);
      for (const $1676 of NIGHT_SETS) {
        const $1677 = $u($1676);
        pieces = $1677[0];
        by = $1677[1];
        if (($le(pieces, worn) && $in(role, by))) {
          {
            const $1678 = $get(by, role);
            const $1679 = $u($1678);
            v = $1679[0];
            line = $1679[1];
          }
          n = (n + v);
          $n.append(lines, line);
        }
      }
      return [n, ($T(lines) ? [$n.join(" ", lines)] : [])];
    },
    mika_asks: function () {
      const self = this;
      let st, ask, role, safe, who, texts;
      st = self.st;
      ask = st.get("mika_ask");
      if (!$T(ask)) {
        return null;
      }
      $set(st, "mika_ask", null);
      {
        const $1680 = ask;
        const $1681 = $u($1680);
        role = $1681[0];
        safe = $1681[1];
      }
      who = $get(FIXED_NAMES, role);
      texts = [MIKA_CURIOUS];
      if (($get($get(ROLES, role), 2) === "M")) {
        $n.append(texts, ($T(safe) ? MIKA_BOY_SAFE : MIKA_BOY_UNSAFE));
      } else {
        $n.append(texts, MIKA_GIRL);
      }
      self.story(fill($n.replace($n.join("\n\n", texts), "{who}", who), self.world));
      self.love("mika", (($T(safe) || ($get($get(ROLES, role), 2) === "F")) ? 2 : -2));
      return null;
    },
    bought_condoms: function (mob) {
      const self = this;
      if ((mob.role === "sato")) {
        self.npc_say(mob, "When I was young, girls your age didn't buy these. But I suppose better safe than sorry.");
        self.say("She puts the box in a paper bag, and folds the top over twice. (A pack of three.)", "info");
        return null;
      }
      self.say("Mr. Tanaka rings up the box without a word, without a flicker, without looking up, and puts it in a paper bag. (A pack of three.)", "info");
      if ((($1682) => {
        let m;
        for (const $1683 of $1682) {
          m = $1683;
          if ((m.role === "natsuki")) return true;
        }
        return false;
      })(self.area.mobs)) {
        self.say("Natsuki, restocking the drinks fridge, suddenly finds the drinks fridge extremely interesting, and does not look at you once, the whole time, and goes pink to the back of her neck.", "info");
      }
      return null;
    },
    has_pockets: function (wear = null) {
      const self = this;
      wear = ((wear == null) ? $get(self.p, "wear") : wear);
      return (($1684) => {
        let s, it;
        for (const $1685 of $1684) {
          const $1686 = $u($1685);
          s = $1686[0];
          it = $1686[1];
          if (($T(it) && $in($get($get(CLOTHES, it), 4), POCKETED) && (s === "top" || s === "bottom"))) return true;
        }
        return false;
      })(wear.items());
    },
    juggling: function () {
      const self = this;
      let p;
      p = self.p;
      return ($T(p.get("dressed")) && !($T($get(p, "wear").get("bag"))) && !($T(self.has_pockets())));
    },
    give_tote: $f(function (wear = false) {
      const self = this;
      let p;
      p = self.p;
      if (!$in("g_tote", $get(p, "wardrobe"))) {
        $n.append($get(p, "wardrobe"), "g_tote");
      }
      if ($T(wear)) {
        $set($get(p, "wear"), "bag", "g_tote");
        self.paint_you();
      }
      self.learn_lesson("bag", "Smarts");
      return null;
    }, ["wear"]),
    site_name: function (sid) {
      const self = this;
      if ((sid === "campus")) {
        return "the university";
      }
      return $or(ROOM_NAMES.get(sid), () => $get($get(SITES, sid), 0));
    },
    put_down: function (sid) {
      const self = this;
      let lost, free;
      lost = self.st.setdefault("lost", $d([]));
      free = (($1687) => {
        const $r = [];
        let t;
        for (const $1688 of $1687) {
          t = $1688;
          if (!(!$in(t, lost))) continue;
          $r.push(t);
        }
        return $r;
      })(THINGS);
      if ($T(free)) {
        $set(lost, random.choice(free), sid);
      }
      return null;
    },
    missing: function (thing) {
      const self = this;
      let sid;
      sid = self.st.get("lost", $d([])).get(thing);
      if (!$T(sid)) {
        return false;
      }
      self.say($fmt("You reach for your %s. Your hand finds nothing. You left it at %s, when you put it down to have a hand free.%s", [$get(THINGS, thing), self.site_name(sid), ($in("bag", $get(self.st, "lessons")) ? "" : " (Ask Mika about POCKETS.)")]), "bad");
      return true;
    },
    found_things: function (sid) {
      const self = this;
      let lost, here, t;
      lost = self.st.get("lost", $d([]));
      here = (($1689) => {
        const $r = [];
        let t, w;
        for (const $1690 of $1689) {
          const $1691 = $u($1690);
          t = $1691[0];
          w = $1691[1];
          if (!$eq(w, sid)) continue;
          $r.push(t);
        }
        return $r;
      })(lost.items());
      for (const $1692 of here) {
        t = $1692;
        $del(lost, t);
        self.say($n.replace(LOST_AT.get(sid, LOST_ANY), "{thing}", $get(THINGS, t)), "good");
      }
      return null;
    },
    wrap_menu: function () {
      const self = this;
      self.open_menu("The yukata. You hold the two front panels, one in each hand. Which goes over the other?", [["Left over right", (() => self.wrap(true))], ["Right over left", (() => self.wrap(false))]]);
      return null;
    },
    wrap: $f(function (right) {
      const self = this;
      $set(self.p, "wrap", ($T(right) ? null : "wrong"));
      self.paint_you();
      if ($T(right)) {
        self.say("Left over right. It feels right. (It is.)", "info");
        self.learn_lesson("yukata", "Style");
        return null;
      }
      self.say("Right over left. Looks fine in the mirror. Probably.", "info");
      if (((self.area.site === "home") && $T(self.where("mika")) && ($get(self.where("mika"), 0) === "home"))) {
        self.wrap_fixed("Mika, passing your door, stops, gasps and drops a hairbrush. 'Right over LEFT? {girl}, that's how they dress the DEAD!' She has you rewrapped, left over right, before you can blink. 'Like a little y, if you look at yourself. Never, ever forget.'");
      }
      return null;
    }, ["right"]),
    wrap_fixed: function (text) {
      const self = this;
      $set(self.p, "wrap", null);
      self.paint_you();
      self.story(fill(text, self.world));
      self.learn_lesson("yukata", "Style");
      return null;
    },
    regular_shift: function () {
      const self = this;
      let st, n, yui, first;
      st = self.st;
      {
        const $1693 = (st.get("maid_shifts", 0) + 1);
        n = $1693;
        $set(st, "maid_shifts", $1693);
      }
      yui = $and(self.where("yui"), () => ($get(self.where("yui"), 0) === "maid"));
      if (!$in("regular_at", st)) {
        first = random.choice([1, 2]);
        $set(st, "regular_at", [first, ((first === 1) ? random.choice([2, 3]) : 3)]);
      }
      if ((st.get("stalker") == null)) {
        if ((n < $get($get(st, "regular_at"), 0))) {
          return [];
        }
        $set(st, "stalker", 1);
        return $add([REGULAR_FIRST], ($T(yui) ? [REGULAR_YUI] : []));
      }
      if (($get(st, "stalker") === 1)) {
        if ((n < $get($get(st, "regular_at"), 1))) {
          return ["The man in the beige coat is at table four again. He orders the omurice and watches you over it, all evening, and smiles whenever you look. Chouchou keeps walking past him, slowly, like a shark."];
        }
        $set(st, "stalk_tonight", true);
        if ($T(self.once("regular_note"))) {
          return [REGULAR_AGAIN];
        }
        return ["The man in the beige coat is at table four again, watching. Chouchou keeps walking past him, slowly, like a shark."];
      }
      if ((($get(st, "stalker") === "done") && $T(self.once("regular_banned")))) {
        return [REGULAR_BANNED];
      }
      return [];
    },
    regular_mob: function () {
      const self = this;
      let m;
      for (const $1694 of self.get_area(["city"]).mobs) {
        m = $1694;
        if ($T($getattr(m, "stalker", false))) {
          return m;
        }
      }
      return null;
    },
    walk_with_yui: function () {
      const self = this;
      let st, n, texts;
      st = self.st;
      n = st.get("walks", 0);
      $set(st, "walks", (n + 1));
      texts = [((n === 0) ? WALK_HOME_FIRST : $get(WALK_HOME, $modn((n - 1), $b.len(WALK_HOME))))];
      if (($T(st.get("stalk_tonight")) && (st.get("stalker") === 1))) {
        $set(st, "stalk_tonight", false);
        $n.append(texts, WALK_BLOCKS);
      }
      self.story($n.join("\n\n", texts));
      self.learn_lesson("home", "Nerve");
      self.love("yui", 2);
      return null;
    },
    stalker_appears: function () {
      const self = this;
      let st, a, x, y, pos, dx, m;
      st = self.st;
      $set(st, "stalk_tonight", false);
      a = self.area;
      {
        const $1695 = self.pos;
        const $1696 = $u($1695);
        x = $1696[0];
        y = $1696[1];
      }
      pos = null;
      for (const $1697 of [-4, 4, -3, 3, -5, 5]) {
        dx = $1697;
        if (($T(a.inside($add(x, dx), y)) && $in($get($get(a.grid, y), $add(x, dx)), WALKABLE) && !($T(a.mob_at($add(x, dx), y))) && !$in([$add(x, dx), y], a.links))) {
          pos = [$add(x, dx), y];
          break;
        }
      }
      if ((pos == null)) {
        pos = self.near_free(a, x, (y + 2));
      }
      if ((pos == null)) {
        return null;
      }
      m = make_person(self.world, "regular", ...pos);
      m.stalker = true;
      m.roam = null;
      $n.append(a.mobs, m);
      $set(st, "stalker", 2);
      self.story(REGULAR_FOLLOWS);
      return null;
    },
    stalk: function (mob) {
      const self = this;
      let d, ok;
      d = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      if ((d > 15)) {
        self.stalker_gone(1);
        self.say("You cut through a crowd, round a corner, into another street. When you look back, the beige coat is gone. (You've lost him. For tonight.)", "info");
        return null;
      }
      if ((d > 3)) {
        ok = ((x, y) => $in($get($get(self.area.grid, y), x), WALKABLE));
        self.path_step(mob, $b.tuple(self.pos), ok);
      }
      return null;
    },
    stalker_gone: function (state) {
      const self = this;
      let m;
      m = self.regular_mob();
      if ($T(m)) {
        $n.remove(self.get_area(["city"]).mobs, m);
      }
      $set(self.st, "stalker", state);
      if ((state === "done")) {
        $set(self.st, "stalk_tonight", false);
        self.news("You saw off the man who followed you home from the café.");
      }
      return null;
    },
    stalker_at_home: function () {
      const self = this;
      if (($T(self.where("mika")) && ($get(self.where("mika"), 0) === "home"))) {
        self.stalker_gone("done");
        self.story(fill(REGULAR_HOME_MIKA, self.world));
        self.love("mika", 5);
      } else {
        self.stalker_gone(1);
        self.story(REGULAR_HOME_ALONE);
      }
      return null;
    },
    confront: function (mob) {
      const self = this;
      self.open_menu(fill(REGULAR_CONFRONT, self.world), [["'Stop following me. Now.'", (() => self.say_no(mob))], ["Shout for help", (() => self.shout_help(mob))], ["Phone someone", (() => self.phone_help(mob))], ["Walk away, fast", (() => self.say("You turn and walk away, fast. Behind you, footsteps: unhurried, the same distance back.", "info"))]]);
      return null;
    },
    say_no: function (mob) {
      const self = this;
      let st, tries, mod;
      st = self.st;
      tries = st.get("stalk_tries", 0);
      mod = ($mul(-3, tries) - ($in("no", $get(st, "lessons")) ? 2 : 0));
      if ($T(self.test("Nerve", mod, "Nerve, to say it loud"))) {
        self.stalker_gone("done");
        self.story(fill(REGULAR_NO, self.world));
        self.learn_lesson("no", "Nerve");
        self.sound.play("gold");
      } else {
        $set(st, "stalk_tries", (tries + 1));
        self.stalker_gone(1);
        self.story(fill(REGULAR_NO_FAIL, self.world));
      }
      return null;
    },
    shout_help: function (mob) {
      const self = this;
      let near, friends, m;
      near = (($1698) => {
        const $r = [];
        let m;
        for (const $1699 of $1698) {
          m = $1699;
          if (!(($T(m.role) && (m !== mob) && !($T($getattr(m, "stalker", false))) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if (!$T(near)) {
        self.say("'HELP!' The street's empty. Your voice goes nowhere. He smiles, as if you'd made a joke.", "bad");
        return null;
      }
      friends = (($1700) => {
        const $r = [];
        let m;
        for (const $1701 of $1700) {
          m = $1701;
          if (!$in(m.role, REGULAR_HELP)) continue;
          $r.push(m);
        }
        return $r;
      })(near);
      m = $get(($T(friends) ? friends : near), 0);
      self.stalker_gone("done");
      if ($in(m.role, REGULAR_HELP)) {
        self.story($get(REGULAR_HELP, m.role));
        self.love(m.role, 3);
      } else {
        self.story($n.replace(REGULAR_HELP_ANYONE, "{who}", cap(m.title)));
      }
      return null;
    },
    phone_help: function (mob) {
      const self = this;
      let st, items;
      st = self.st;
      if ($T(self.missing("phone"))) {
        return null;
      }
      items = [["Mika", (() => self.phoned(mob, "mika"))]];
      if ($in("kenji", $get(st, "met"))) {
        $n.append(items, ["Kenji", (() => self.phoned(mob, "kenji"))]);
      }
      items = $iadd(items, [["The police box", (() => self.phoned(mob, "police"))], ["Nobody", (() => null)]]);
      self.open_menu("Who do you call?", items);
      return null;
    },
    phoned: function (mob, who) {
      const self = this;
      $K(self.pass_time, self, [((who === "mika") ? 8 : 10)], {quiet: true});
      self.stalker_gone("done");
      self.story($get(REGULAR_PHONE, who));
      if ($in(who, $get(self.st, "aff"))) {
        self.love(who, ((who === "mika") ? 5 : 4));
      }
      return null;
    },
    hear: function (text) {
      const self = this;
      let words, skip, w;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      skip = new $S(["BYE", "THE", "AND", "YOU", "LOVE", "WAS", "TOO", "VERY", "SAY", "WITH", "ONLY", "ARE", "FIRST", "HAVE", "NOT", "THAT", "ONE", "TOLD", "WHO", "HER", "HIM", "DRAGON", "VOLT", "ALWAYS", "WANTED", "LITTLE", "SISTER", "QUIZ", "BONDING", "GIRL", "NOW", "ANY", "EVERYONE", "WHERE", "YES", "FRONT", "PERIOD", "STAIN", "MIKA", "LOOK", "LOT", "DUDE", "WHITE", "SPORTS", "DAY", "PUDDING", "OPEN", "MIRACLE", "NEW", "RETURN", "TRY", "ONLY", "DID", "SHE", "OUT", "KYUN", "STAR", "CANDIDATE", "DIE", "ALL", "FIGHT", "PRETTY", "FOUR", "GOOD", "DARE", "RAID", "CHOCOLATE", "FOLLOWING", "KNEW", "ANYTHING", "WHAT", "FACE", "EVERYTHING", "GOOD"]);
      self.heard = [];
      for (const $1703 of words) {
        w = $1703;
        w = re.sub("'S?$", "", w);
        if ((!$in(w, skip) && !$in(w, self.heard))) {
          $n.append(self.heard, w);
        }
      }
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if (($in(mob.role, FIXED_NAMES) && $T(mob.known))) {
        return cap($get($get($get(self.world, "people"), mob.role), "name"));
      }
      return cap(mob.title);
    },
    npc_say: function (mob, text) {
      const self = this;
      text = fill(text, self.world);
      self.say($fmt("%s: %s", [self.speaker(mob), text]), ((mob.role === "mika") ? "sister" : "talk"));
      self.hear(text);
      return null;
    },
    talk_near: function () {
      const self = this;
      let near, items;
      if (!($T(self.ready()))) {
        return null;
      }
      near = (($1704) => {
        const $r = [];
        let m;
        for (const $1705 of $1704) {
          m = $1705;
          if (!(($T(m.role) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 1)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if (!$T(near)) {
        self.say("There's nobody beside you to talk to.", "info");
        return null;
      }
      if (($b.len(near) === 1)) {
        self.start_talk($get(near, 0));
        return null;
      }
      items = (($1706) => {
        const $r = [];
        let m;
        for (const $1707 of $1706) {
          m = $1707;
          $r.push([self.speaker(m), (($m) => ((m = $m) => self.start_talk(m)))(m)]);
        }
        return $r;
      })(near);
      self.open_menu("Talk to:", $add(items, [["Nobody", (() => null)]]));
      return null;
    },
    busty: function () {
      const self = this;
      return (self.p.get("figure") === "Busty");
    },
    matching: function (wear = null) {
      const self = this;
      if ((wear == null)) {
        if (!($T($get(self.p, "dressed")))) {
          return false;
        }
        wear = $get(self.p, "wear");
      }
      return $in([wear.get("bra"), wear.get("panties")], MATCHING);
    },
    first_impression: function (mob) {
      const self = this;
      let role, who;
      role = mob.role;
      who = $get(FIXED_NAMES, role);
      if ($T(self.test("Style", 0, "Style, a first impression"))) {
        self.say(FIRST_LOOK.get(role, $fmt1("%s looks at you a beat longer than they meant to.", who)), "heart");
        self.love(role, 3, "a good first impression");
      } else {
        self.say($fmt1("%s doesn't seem to notice what you're wearing. You notice them not noticing.", who), "info");
      }
      return null;
    },
    figure_react: function (mob) {
      const self = this;
      let role, line, n;
      role = mob.role;
      if ((!($T(self.busty())) || !($T($get(self.p, "dressed"))))) {
        return null;
      }
      if (($in(role, FIRST_MEET_BUSTY) && (role !== "mika") && $T(self.once(("busty:" + role))))) {
        self.npc_say(mob, $get(FIRST_MEET_BUSTY, role));
      }
      if (($T(self.st.get("braless")) && $in(role, NOBRA_REACT) && $T(self.today(("nobra:" + role))))) {
        {
          const $1708 = $get(NOBRA_REACT, role);
          const $1709 = $u($1708);
          line = $1709[0];
          n = $1709[1];
        }
        self.npc_say(mob, line);
        if (($T(n) && $in(role, $get(self.st, "aff")))) {
          self.love(role, n);
        }
      }
      return null;
    },
    talk_for: function (mob) {
      const self = this;
      let role, st, talk;
      { const $1710 = mob.role, $1711 = self.st;
        role = $1710;
        st = $1711;
      }
      talk = $dict($get(ROLE_TALK.get(role, ["", $d([])]), 1));
      if ($in(role, $get(st, "told"))) {
        talk.update(TOLD_TALK.get(role, $d([])));
      }
      if ((role === "yui")) {
        if (($in("maid", $get(st, "jobs")) && $in("yui_maid_secret", $get(st, "once")))) {
          talk.update(YUI_COWORKER);
        } else if ((self.area.site === "maid")) {
          talk.update(YUI_AT_MAID);
          $K(self.learn, self, ["maid"], {quiet: true});
        } else if ($in("maid", self.clues)) {
          talk.update(YUI_KNOWN);
        }
      }
      if (((role === "mika") && $in("kenji", $get(st, "told")))) {
        $set(talk, "news", $b.tuple((($1713) => {
          const $r = [];
          let line;
          for (const $1714 of $1713) {
            line = $1714;
            $r.push(($in("Kenji", line) ? "Kenji messaged me to say he KNOWS, and to ask if you're eating properly. He's sweet. Is he sweet? I'm asking." : line));
          }
          return $r;
        })($get(talk, "news"))));
      }
      return talk;
    },
    outfit_tier: function (role, wear = null) {
      const self = this;
      let likes, tags, n;
      if ((wear == null)) {
        if (!($T($get(self.p, "dressed")))) {
          return 3;
        }
        wear = $get(self.p, "wear");
      }
      likes = STYLE_LIKES.get(role, $d([]));
      tags = outfit_tags(wear);
      n = $b.sum((($1715) => {
        const $r = [];
        let t;
        for (const $1716 of $1715) {
          t = $1716;
          $r.push(likes.get(t, 0));
        }
        return $r;
      })(tags));
      n = (n + Math.floor(outfit_style(wear) / 3));
      if ((self.st.get("stain") === true)) {
        n = (n - 2);
      }
      return ((n >= 4) ? 0 : ((n >= 2) ? 1 : ((n >= 0) ? 2 : 3)));
    },
    outfit_react: function (mob) {
      const self = this;
      let role, worn, odd, said, key, pieces, lines, other, tier, it;
      role = mob.role;
      worn = ($T($get(self.p, "dressed")) ? new $S($get(self.p, "wear").values()) : new $S());
      odd = ($T($get(self.p, "dressed")) ? odd_look($get(self.p, "wear")) : null);
      said = new $S();
      for (const $1717 of SET_TALK) {
        const $1718 = $u($1717);
        key = $1718[0];
        pieces = $1718[1];
        lines = $1718[2];
        other = $1718[3];
        if (($in(role, REACT) && $le(pieces, worn) && $T(self.once($add((key + ":"), role))))) {
          self.npc_say(mob, fill(lines.get(role, other), self.world));
          if ($eq(key, odd)) {
            said = pieces;
          }
          if ($in(role, $get(self.st, "aff"))) {
            self.love(role, ($eq(SET_FAVE.get(key), role) ? SET_FAVE_LOVE : SET_LOVE));
          }
        }
      }
      if (($T(odd) && $in(role, $get(ODD_REACT, odd)) && $T(self.once($fmt("odd:%s:%s", [odd, role]))) && !$T(said))) {
        self.npc_say(mob, $get($get(ODD_REACT, odd), role));
      }
      if ((!$in(role, REACT) || !($T($get(self.p, "dressed"))) || !($T(self.today(("react:" + role)))))) {
        return null;
      }
      tier = self.outfit_tier(role);
      if ((tier !== 2)) {
        self.npc_say(mob, $get($get(REACT, role), tier));
      }
      if ($in(role, $get(self.st, "aff"))) {
        self.love(role, $get([3, 1, 0, -1], tier));
      }
      for (const $1719 of $get(self.p, "wear").values()) {
        it = $1719;
        if (($in([role, it], ITEM_REACT) && $T(self.once($fmt("seen:%s:%s", [role, it]))))) {
          if (!$in(it, said)) {
            self.npc_say(mob, $get(ITEM_REACT, [role, it]));
          }
          if ($in([role, it], ITEM_LOVE)) {
            self.love(role, $get(ITEM_LOVE, [role, it]));
          }
          if (((role === "kenji") && $in(it, OLD_YOU))) {
            { const $1720 = self.st, $1721 = "sus"; $set($1720, $1721, ($get($1720, $1721) + 1)); }
          }
        }
      }
      if (((role === "aya") && $T(self.st.get("same")) && $T(self.today("aya_same")))) {
        self.npc_say(mob, "Babe. Didn't you wear that yesterday?");
      }
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let role, st, greet, first;
      role = mob.role;
      st = self.st;
      if (($eq(role, st.get("invited")) && $T(self.festival()) && !$eq(st.get("with"), role))) {
        self.fest_meet(mob);
        return null;
      }
      if ((role === "pon")) {
        self.pon_talk(mob);
        return null;
      }
      if ((role === "regular")) {
        self.confront(mob);
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      greet = mob.greet;
      mob.talk = self.talk_for(mob);
      if (($in(role, $get(st, "told")) && (role === "kenji" || role === "yui" || role === "ren" || role === "natsuki" || role === "aya"))) {
        greet = $get($d(["kenji", "{me}! I mean {girl}. I mean... hey.", "yui", "Oh, {girl}! Hello!", "ren", "Hey, {girl}. How's the world's strangest semester?", "natsuki", "Yo, {girl}.", "aya", "Babe! Lesson time?"]), role);
      } else if (($in(role, $get(st, "met")) && (role === "kenji" || role === "yui" || role === "ren" || role === "natsuki" || role === "aya"))) {
        greet = $get($d(["kenji", "Oh! Hi, {girl}.", "yui", "Hello, {girl}!", "ren", "Hey, {girl}.", "natsuki", "Yo.", "aya", "{girl}! Turn around."]), role);
      }
      first = (!$in(role, $get(st, "met")) && $in(role, $get(st, "aff")));
      if (!$in(role, $get(st, "met"))) {
        $n.append($get(st, "met"), role);
      }
      if (((role === "mika") && !($T($get(self.p, "dressed"))))) {
        greet = "Still in your pyjamas? The DRESSER, {girl}!";
      }
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", ($T(mob.known) ? self.speaker(mob) : mob.title)), "info");
      self.npc_say(mob, greet);
      if (((self.p.get("wrap") === "wrong") && $T($get(self.p, "dressed")) && $in($get(self.p, "wear").get("top"), YUKATA))) {
        self.end_talk();
        self.wrap_fixed($n.replace(WRAP_FIX.get(role, WRAP_ANY), "{who}", cap(self.speaker(mob))));
        if ($in(role, $get(st, "aff"))) {
          self.love(role, 2);
        }
        return null;
      }
      self.figure_react(mob);
      if (($T(first) && $T($get(self.p, "dressed")))) {
        self.first_impression(mob);
      }
      self.outfit_react(mob);
      self.jacket_return(mob);
      if ($T(self.jealousy(mob))) {
        return null;
      }
      self.moments(mob);
      if (!$in("talked", self.flags)) {
        self.flags.add("talked");
        self.say("(Choose what to ask about with the arrow keys and Return, or type a word such as NAME, JOB or NEWS and press Return. BYE, or Escape, ends the conversation.)", "info");
      }
      if ($T(self.talk)) {
        self.talk_menu();
      }
      return null;
    },
    moments: function (mob) {
      const self = this;
      let role, st;
      role = mob.role;
      st = self.st;
      if (((role === "kenji") && ($get(st, "sus") >= 2) && !$in("kenji", $get(st, "told")) && ($get($get(st, "aff"), "kenji") >= 15) && $T(self.once("kenji_guess")))) {
        $n.append(self.pending, ["fn", (() => self.kenji_guess(mob))]);
      }
      if (($in(role, HEARTS) && (st.get("invited") == null) && !$in(role, $get(st, "asked_by")) && ($get($get(st, "aff"), role) >= 55) && (self.day_no() >= 14) && (self.day_no() < LAST) && $T(self.today("they_ask")))) {
        $n.append($get(st, "asked_by"), role);
        $n.append(self.pending, ["fn", (() => self.they_ask(mob))]);
      }
      if (((role === "kuroda") && ($get(st, "cure") === 1) && $ge(self.turn, $get(st, "cure_at")))) {
        $n.append(self.pending, ["fn", (() => self.kuroda_result(mob))]);
      }
      if (((role === "aya") && $T(st.get("stain")) && $T(self.today("aya_stain")))) {
      }
      if (((role === "kenji") && (self.ev("contest") == null) && (($get($get(EVENTS, "contest"), 0) - 5) <= self.day_no()) && $lt($add($mul(self.day_no(), DAY), self.clock()), $add($mul($get($get(EVENTS, "contest"), 0), DAY), $get($get(EVENTS, "contest"), 1))) && $T(self.once("contest_ask")))) {
        $n.append(self.pending, ["fn", $attr(self, "contest_ask")]);
      }
      if (((role === "mika") && $T(st.get("mika_ask")))) {
        $n.append(self.pending, ["fn", (() => [self.end_talk(), self.mika_asks()])]);
      }
      return null;
    },
    kenji_guess: function (mob) {
      const self = this;
      self.end_talk();
      self.open_menu(fill("Kenji is staring at you. 'The hoodie. The jeans. You hold your chopsticks like him. You say \"frag\" like him.' He swallows. 'Are you... is this... {me}?'", self.world), [["'Yes. It's me.'", (() => self.tell_truth(mob, true))], ["'Who? Never heard of him.'", (() => self.say("Kenji looks at you for a long time. 'Right,' he says. 'Course. Sorry.' He doesn't believe you.", "info"))]]);
      return null;
    },
    talk_menu: function () {
      const self = this;
      let t, mob, words, role, st, w, extra, who;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      words = ["NAME", "JOB", "NEWS"];
      role = mob.role;
      st = self.st;
      if ($T(self.can_pass(mob))) {
        $n.insert(words, 0, "PAST");
      }
      for (const $1723 of $getattr(self, "heard", [])) {
        w = $1723;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      extra = [];
      if ($in(role, CLOSE)) {
        $n.append(extra, "HANG OUT");
      }
      if (($in(role, HEARTS) && (self.day_no() < LAST))) {
        $n.append(extra, "SAKURA NIGHT");
      }
      if ($T(self.can_kiss(role))) {
        $n.append(extra, "KISS");
      }
      if ($T(self.can_stay(role))) {
        $n.append(extra, "SPEND THE NIGHT");
      }
      if (($in(role, TRUTH) && !$in(role, $get(st, "told")))) {
        $n.append(extra, "THE TRUTH");
      }
      if (($in(role, SHOP) || $in(role, WEAR_SHOP))) {
        $n.append(extra, "BUY");
      }
      if ($in(role, BOSS_JOB)) {
        $n.append(extra, ($in($get(BOSS_JOB, role), $get(st, "jobs")) ? "WORK" : "JOB"));
      }
      if (((role === "chouchou") && !$in("maid", $get(st, "jobs")))) {
        $n.append(extra, "AUDITION");
      }
      if (((role === "kuroda") && ($in($get(st, "cure"), [0, 1]) || (($get(st, "cure") === 3) && !$in("kuroda_grant", $get(st, "once"))) || (($get(st, "cure") === 4) && $T(self.has("blue capsule")) && !$in("kuroda_blue", $get(st, "once")))))) {
        $n.append(extra, (($get(st, "cure") < 3) ? "CAPSULE" : "TANUKI"));
      }
      if ((((role === "sato" || role === "granny" || role === "pon") && ($get(st, "cure") >= 2)) || ((role === "sato") && $in("rumour", self.flags)))) {
        $n.append(extra, "TANUKI");
      }
      if (((role === "aya") && (!$in("makeup", $get(st, "lessons")) || (($1724) => {
        let it, n;
        for (const $1725 of $1724) {
          const $1726 = $u($1725);
          it = $1726[0];
          n = $1726[1];
          if (!$in(it, $get(self.p, "wardrobe"))) return true;
        }
        return false;
      })(MAKEUP_NEXT)))) {
        $n.append(extra, "MAKEUP");
      }
      if (((role === "mika") && !$in("hair", $get(st, "lessons")))) {
        $n.append(extra, "HAIR");
      }
      if ((role === "mika")) {
        extra = $iadd(extra, ["BRA", "PERIOD"]);
        if ((!$in("g_tote", $get(self.p, "wardrobe")) && ($in("pockets", $get(st, "once")) || $T(st.get("lost"))))) {
          $n.append(extra, "POCKETS");
        }
      }
      if (((role === "nurse" || role === "sato") && (st.get("period") === "on"))) {
        $n.append(extra, "PERIOD");
      }
      if (($in(role, STALK_TALK) && $T(st.get("stalker")))) {
        $n.append(extra, "STALKER");
      }
      for (const $1727 of extra) {
        w = $1727;
        if (!$in(w, words)) {
          $n.append(words, w);
        }
      }
      who = self.speaker(mob);
      self.open_menu($fmt1("Ask %s about:", ($n.startswith(who, "The ") ? ("t" + $slice(who, 1)) : who)), (($1728) => {
        const $r = [];
        let w;
        for (const $1729 of $1728) {
          w = $1729;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, role, word, w4, reply, r, cw4, cid, n;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      role = mob.role;
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        self.npc_say(mob, random.choice(BYES));
        self.end_talk();
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if (((word === "the") && ($b.len($n.split(w)) > 1))) {
        word = $get($n.split(w), 1);
      }
      w4 = $slice(word, null, 4);
      if ((w4 === "name")) {
        mob.known = true;
      }
      if ($T(self.special_word(mob, w, w4))) {
        return null;
      }
      reply = (($1730) => {
        let k, v;
        for (const $1731 of $1730) {
          const $1732 = $u($1731);
          k = $1732[0];
          v = $1732[1];
          if (!(($T(v) && ($eq($slice(k, null, 4), w4) || (($b.len(k) < 4) && $n.startswith(word, k)))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (Array.isArray(reply)) {
        reply = $get(reply, Math.min(Math.floor(self.day_no() / 3), ($b.len(reply) - 1)));
      }
      if (((reply == null) && ($slice(word, null, 3) === "how"))) {
        reply = random.choice(HEALTH);
      }
      if ((reply == null)) {
        reply = (($1733) => {
          let k, v;
          for (const $1734 of $1733) {
            const $1735 = $u($1734);
            k = $1735[0];
            v = $1735[1];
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
        reply = random.choice(["Couldn't tell you.", "Hm? No idea.", "Never heard of it."]);
      }
      self.npc_say(mob, reply);
      for (const $1736 of CLUE_WORDS.items()) {
        const $1737 = $u($1736);
        const $1738 = $u($1737[0]);
        r = $1738[0];
        cw4 = $1738[1];
        cid = $1737[1];
        if (($eq(role, r) && $eq(w4, cw4))) {
          self.learn(cid);
        }
      }
      if (($in([role, w4], LOVED_TOPICS) && $T(self.once($fmt("topic:%s:%s", [role, w4]))))) {
        n = $get(LOVED_TOPICS, [role, w4]);
        if (((role === "kenji") && ($get(self.p, "hobby") === "Games"))) {
          self.say("You talk shop for twenty minutes: builds, cooldowns, the healer meta. Kenji's mouth falls open. 'Where have you BEEN all my life?'", "heart");
          n = (n + 3);
        }
        self.love(role, n);
      }
      self.render_chrome();
      return null;
    },
    special_word: function (mob, w, w4) {
      const self = this;
      let role, st, done;
      role = mob.role;
      st = self.st;
      if (((w4 === "stal" || w4 === "foll" || w4 === "cree") && $in(role, STALK_TALK) && $T(st.get("stalker")))) {
        done = ($get(st, "stalker") === "done");
        self.npc_say(mob, $get($get(STALK_TALK, role), done));
        if ((role === "yui")) {
          $set(st, "walk_yui", true);
        }
        if (($T(done) && (role === "yui") && $T(self.once("yui_stalker")))) {
          self.love("yui", 4, "walking home together");
        }
        return true;
      }
      if (((w4 === "kiss") && $in(role, ROMANCE))) {
        if ($T(self.can_kiss(role))) {
          self.kiss(mob);
        } else {
          self.npc_say(mob, "...What? No! I mean. What?");
        }
        return true;
      }
      if (((w4 === "spen" || w4 === "stay" || w4 === "nigh") && $in(role, ROMANCE))) {
        if ($T(self.can_stay(role))) {
          self.night_together(mob);
        } else {
          self.npc_say(mob, "...Maybe one day.");
        }
        return true;
      }
      if (((w4 === "pock" || w4 === "bag") && (role === "mika") && !$in("g_tote", $get(self.p, "wardrobe")))) {
        self.npc_say(mob, POCKETS_TALK);
        self.give_tote();
        return true;
      }
      if ((w4 === "past" || w4 === "move" || w4 === "excu" || w4 === "sque" || w4 === "budg" || w4 === "let")) {
        if ($T(self.can_pass(mob))) {
          self.pass_by(mob);
        } else {
          self.npc_say(mob, "Sorry, there's no room to get by.");
        }
        return true;
      }
      if ((w4 === "buy" || w4 === "shop")) {
        if (($in(role, SHOP) || $in(role, WEAR_SHOP))) {
          self.end_talk();
          self.buy_menu(mob);
        } else {
          self.npc_say(mob, "I haven't got anything to sell.");
        }
        return true;
      }
      if (($in(role, BOSS_JOB) && (w4 === "job" || w4 === "work" || w4 === "shif" || w4 === "audi" || w4 === "hire"))) {
        if ($in($get(BOSS_JOB, role), $get(st, "jobs"))) {
          self.work(mob);
        } else {
          self.ask_job(mob);
        }
        return true;
      }
      if (((w4 === "trut" || w4 === "secr") && $in(role, TRUTH))) {
        if ($in(role, $get(st, "told"))) {
          self.npc_say(mob, "I know, {girl}. I know.");
        } else {
          self.tell_truth(mob);
        }
        return true;
      }
      if (((w4 === "hang" || w4 === "date" || w4 === "out") && $in(role, CLOSE))) {
        self.hang_out(mob);
        return true;
      }
      if (((w4 === "saku" || w4 === "lant" || w4 === "fest") && $in(role, HEARTS))) {
        self.ask_sakura(mob);
        return true;
      }
      if (((role === "kuroda") && (w4 === "caps" || w4 === "cure" || w4 === "swee" || w4 === "tanu"))) {
        self.kuroda_capsule(mob);
        return true;
      }
      if (((w4 === "tanu" || w4 === "gach" || w4 === "mach") && (role === "sato" || role === "granny" || role === "pon") && (($get(st, "cure") >= 2) || $in("rumour", self.flags) || (role === "pon")))) {
        self.legend(mob);
        return true;
      }
      if (((role === "aya") && (w4 === "make" || w4 === "lips"))) {
        self.makeup(mob);
        return true;
      }
      if (((role === "mika") && (w4 === "hair") && !$in("hair", $get(st, "lessons")))) {
        self.end_talk();
        self.say("Mika sits you down at the kitchen table and does your hair, humming, for half an hour: brushes it from the ends up, which you didn't know was a thing, and shows you three ways to put it up and one way to make it look like you didn't try.", "sister");
        self.learn_lesson("hair", "Style");
        self.love("mika", 3);
        self.pass_time(30);
        return true;
      }
      if (((role === "mika" || role === "nurse" || role === "sato") && (w4 === "peri" || w4 === "cram"))) {
        if (((role === "nurse") && (st.get("period") === "on"))) {
          self.npc_say(mob, $get($get($get(ROLE_TALK, "nurse"), 1), "peri"));
          self.end_talk();
          self.nurse_rest();
          return true;
        }
        if (((role === "sato") && $T(self.once("sato_peri_gift")))) {
          self.npc_say(mob, $get($get($get(ROLE_TALK, "sato"), 1), "peri"));
          self.say("She puts a sample pack of pads in your bag, and won't take money for it.", "good");
          self.gain("pads", 4);
          self.learn("period");
          return true;
        }
        return false;
      }
      if (((role === "mika") && (w4 === "love" || w4 === "conf"))) {
        self.npc_say(mob, "Ooh! Who? WHO? Tell me EVERYTHING. ...Say it plainly, on the right night. Lanterns help. Lanterns always help.");
        return true;
      }
      return false;
    },
    tell_truth: function (mob, guessed = false) {
      const self = this;
      let role, st;
      role = mob.role;
      st = self.st;
      self.end_talk();
      if ((!$T(guessed) && $lt($get(st, "aff").get(role, 100), $get(TRUTH_NEED, role)))) {
        self.say(fill($get(TRUTH_NOT_YET, role), self.world), "info");
        return null;
      }
      $n.append($get(st, "told"), role);
      self.story(fill($get(TRUTH, role), self.world));
      if ($in(role, $get(st, "aff"))) {
        self.love(role, ((role !== "kenji") ? 8 : 12));
      }
      self.news($fmt1("You told %s the truth.", $get(FIXED_NAMES, role)));
      if ((role === "kuroda")) {
        $n.append(self.pending, ["fn", (() => self.kuroda_capsule(mob))]);
      }
      return null;
    },
    hang_out: function (mob) {
      const self = this;
      let role, st, m, known, want, label, items;
      role = mob.role;
      st = self.st;
      m = self.clock();
      if ($T(self.in_class())) {
        self.npc_say(mob, "Now? We're in a lecture! After, maybe?");
        return null;
      }
      if (((role === "mika") && $T(self.where("mika")) && ($get(self.where("mika"), 0) === "boutique"))) {
        self.npc_say(mob, "I'm WORKING, {girl}! Tonight! Pudding and a drama!");
        return null;
      }
      if (!((((11 * 60) <= m) && (m < (21 * 60))))) {
        self.npc_say(mob, ((m >= (21 * 60)) ? "It's late! Another day?" : "It's so early! Later?"));
        return null;
      }
      if ((($get($get(st, "aff"), role) < 12) && !$in(role, $get(st, "told")))) {
        self.npc_say(mob, "Oh! Um. I've got... a thing. Sorry.");
        return null;
      }
      if ($T(self.done_today(("hang:" + role)))) {
        self.npc_say(mob, "We already did, today! Tomorrow?");
        return null;
      }
      self.end_talk();
      known = $in(("want_" + role), self.clues);
      want = ($T(known) ? $get(DATE_WANTS.get(role, [false]), 0) : false);
      label = (text, where) => {
        return $add(text, ($eq(want, where) ? ("  ★ " + $get(DATE_HINTS, role)) : ""));
      };
      items = [[label("Café Momo (cake, two forks)", "cafe"), (() => self.outing(mob, "cafe"))], [label("Galaxy Arcade (the crane game)", "arcade"), (() => self.outing(mob, "arcade"))], [label("A walk under the cherry trees", "park"), (() => self.outing(mob, "park"))]];
      if ((m >= ((17 * 60) + 30))) {
        $n.append(items, [label("The riverbank, at dusk", "river"), (() => self.outing(mob, "river"))]);
      }
      if ((role === "natsuki")) {
        $n.append(items, [label("Laps of the park", "track"), (() => self.outing(mob, "track"))]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt("'Sure!' %s says. 'Where?'%s", [self.speaker(mob), (($T(known) && (want == null)) ? $fmt("\n(%s: %s.)", [$get(FIXED_NAMES, role), $get(DATE_HINTS, role)]) : "")]), items);
      return null;
    },
    date_want: function (role, where) {
      const self = this;
      let want, _, look, k, minds, good, hint, bad, p, wear, line, v, got, theme, n, odd, tags;
      want = DATE_WANTS.get(role);
      if ((!$T(want) || !$in($get(want, 0), [null, where]))) {
        return [null, ""];
      }
      {
        const $1739 = want;
        const $1740 = $u($1739);
        _ = $1740[0];
        look = $1740[1];
        k = $1740[2];
        minds = $1740[3];
        good = $1740[4];
        hint = $1740[5];
        bad = $1740[6];
      }
      p = self.p;
      wear = ($T($get(p, "dressed")) ? $get(p, "wear") : $d([]));
      if ((look == null)) {
        v = ($T($get(p, "dressed")) ? outfit_style(wear) : -2);
        got = ((v >= DATE_IMPRESS) ? "good" : ((v < Math.floor(DATE_IMPRESS / 2)) ? "bad" : "hint"));
      } else {
        {
          const $1741 = outfit_theme(wear);
          const $1742 = $u($1741);
          theme = $1742[0];
          n = $1742[1];
          odd = $1742[2];
        }
        tags = outfit_tags(wear);
        if ((($eq(theme, look) && $ge(n, k)) || ($ge(tags.get(look, 0), k) && (look === "cosplay")))) {
          got = "good";
        } else if ($in(theme, minds)) {
          got = "bad";
        } else {
          got = "hint";
        }
      }
      self.learn(("want_" + role));
      line = $get($d(["good", good, "hint", hint, "bad", ($T(bad) ? bad : hint)]), got);
      return [got, fill(line, self.world)];
    },
    outing: function (mob, where) {
      const self = this;
      let role, st, n, mins, text, tier, got, line, dest, good, bra, area, city, spot;
      role = mob.role;
      st = self.st;
      if (((where === "cafe") && ($get(self.p, "yen") < 600))) {
        self.spend(600);
        return null;
      }
      $n.append($get(st, "today"), ("hang:" + role));
      n = $get($get(OUTING_WHO, role), where);
      mins = 60;
      text = $get(OUTINGS, where);
      if ((where === "cafe")) {
        if (!($T(self.spend(600)))) {
          return null;
        }
      }
      if ((where === "arcade")) {
        good = ($get(self.p, "hobby") === "Games");
        if (((random.randint(1, 20) <= ($T(good) ? 14 : 7)) && ($get(st, "plush") < 3))) {
          { const $1743 = st, $1744 = "plush"; $set($1743, $1744, ($get($1743, $1744) + 1)); }
          text = $iadd(text, (" " + $get(OUTINGS, "arcade_win")));
          n = (n + 4);
        } else {
          text = $iadd(text, (" " + $get(OUTINGS, "arcade_lose")));
        }
      }
      if ((where === "river")) {
        mins = 75;
        if ($T(self.once(("river:" + role)))) {
          n = (n + 3);
        }
      }
      tier = self.outfit_tier(role);
      n = $iadd(n, $get([2, 1, 0, -1], tier));
      if ($T($K(self.test, self, ["Style", 0, "Style"], {quiet: true}))) {
        text = $iadd(text, (" " + $n.replace(random.choice(OUTING_LOOKS), "{who}", $get(FIXED_NAMES, role))));
        n = (n + 2);
      }
      {
        const $1746 = self.date_want(role, where);
        const $1747 = $u($1746);
        got = $1747[0];
        line = $1747[1];
      }
      if ($T(line)) {
        text = $iadd(text, (" " + line));
        n = $iadd(n, $d(["good", DATE_GAIN, "bad", -DATE_LOSS]).get(got, 0));
        if ((got === "good")) {
          st.setdefault("dressed_for", []);
          if (!$in(role, $get(st, "dressed_for"))) {
            $n.append($get(st, "dressed_for"), role);
          }
        }
      }
      if (((self.weather() === "rain") && (where === "park" || where === "river" || where === "track"))) {
        text = $iadd(text, " It's raining, so you share an umbrella, which is somehow better.");
        n = (n + 1);
      }
      if (((where === "track") && $T(self.wearing("s_track")))) {
        n = (n + 2);
      }
      if ((where === "track")) {
        bra = ($T($get(self.p, "dressed")) ? $get(self.p, "wear").get("bra") : null);
        if ((bra === "b_sports")) {
          text = $iadd(text, ((role === "natsuki") ? " Your sports bra does exactly what it says. You keep up for a whole extra lap, and Natsuki notices." : " Your sports bra does exactly what it says."));
          n = (n + ((role === "natsuki") ? 3 : 1));
        } else if (($T(self.busty()) && (!$T(bra) || $in(bra, SOFT)))) {
          text = $iadd(text, (" Running without a proper bra turns out to be a terrible idea. You do half a lap with your arms folded and give up." + ((role === "natsuki") ? " Natsuki, jogging backwards, says 'Told you,' very kindly." : "")));
          n = (n - 3);
        }
      }
      self.story($fmt("%s AND YOU\n\n%s", [$n.upper($get(FIXED_NAMES, role)), text]));
      self.pass_time(mins);
      dest = $get($d(["cafe", ["bld", "cafe"], "arcade", ["bld", "arcade"], "park", ["city", "park"], "river", ["city", "river"], "track", ["city", "park"]]), where);
      if (($get(dest, 0) === "bld")) {
        area = self.get_area(dest);
        $set(st, "hover", [role, [$get(dest, 1), "1"], (self.turn + 20)]);
        self.enter(area, area.start);
      } else {
        city = self.get_area(["city"]);
        $set(st, "hover", [role, ["city", $get(dest, 1)], (self.turn + 20)]);
        spot = $get(DATE_SPOTS, $get(dest, 1));
        self.enter(city, $or(self.near_free(city, ...spot), () => spot));
      }
      self.refresh_people();
      self.love(role, n);
      return null;
    },
    ask_sakura: function (mob) {
      const self = this;
      let role, st, need;
      role = mob.role;
      st = self.st;
      if ($eq(st.get("invited"), role)) {
        self.npc_say(mob, "Sakura Night! The park gate, half past six. I haven't forgotten.");
        return null;
      }
      if ($T(st.get("invited"))) {
        self.npc_say(mob, $fmt1("Aren't you going with %s?", $get(FIXED_NAMES, $get(st, "invited"))));
        return null;
      }
      if ((self.day_no() >= LAST)) {
        self.npc_say(mob, "It's tonight! Everyone's going.");
        return null;
      }
      if (!($T(self.today("ask_sakura")))) {
        self.npc_say(mob, "You asked me something earlier... I'm still thinking.");
        return null;
      }
      if (!($T(self.test("Nerve", 0, "Nerve, to ask")))) {
        self.say("You start to ask about Sakura Night, and your voice goes up an octave, and you turn it into a question about the weather. Tomorrow.", "bad");
        return null;
      }
      self.say("'Would you... go to Sakura Night with me? On the twenty-sixth?'", "you");
      need = 40;
      if ($in(role, $get(st, "told"))) {
        need = (need - 5);
      }
      if (($get($get(st, "aff"), role) >= need)) {
        $set(st, "invited", role);
        self.say(fill($get(ASKED_YES, role), self.world), "heart");
        self.love(role, 5);
        self.sound.play("quest");
        self.news($fmt1("%s said yes to Sakura Night: the park gate, half past six on the 26th.", $get(FIXED_NAMES, role)));
      } else {
        self.say(fill($get(ASKED_NO, role), self.world), "talk");
        self.say("(Not yet. You're not close enough, yet.)", "info");
      }
      self.end_talk();
      return null;
    },
    they_ask: function (mob) {
      const self = this;
      let role, yes, no;
      role = mob.role;
      self.end_talk();
      yes = () => {
        $set(self.st, "invited", role);
        self.say($fmt1("'Yes,' you say. %s lights up.", $get(FIXED_NAMES, role)), "heart");
        self.love(role, 5);
        self.sound.play("quest");
        self.news($fmt1("%s asked you to Sakura Night, and you said yes.", $get(FIXED_NAMES, role)));
        return null;
      };
      no = () => {
        self.say($fmt1("'I... I'm sorry,' you say. %s nods, and smiles, and looks at the ground.", $get(FIXED_NAMES, role)), "info");
        self.love(role, -3);
        return null;
      };
      self.open_menu(fill($get(THEY_ASK, role), self.world), [["'Yes!'", yes], ["'Sorry. Not with you.'", no]]);
      return null;
    },
    fest_meet: function (mob) {
      const self = this;
      let st, tier;
      st = self.st;
      $set(st, "with", mob.role);
      self.area.mobs = (($1748) => {
        const $r = [];
        let m;
        for (const $1749 of $1748) {
          m = $1749;
          if (!((m !== mob))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      tier = self.outfit_tier(mob.role);
      self.story(fill($fmt("SAKURA NIGHT\n\n%s is waiting at the park gate under the first lantern, looking at the path, then the other path, then you.\n\n'You came,' they say, as if they'd thought you mightn't. Then they look at what you're wearing. %s\n\n(%s is with you now. The lanterns go on the river at nine.)", [$get(FIXED_NAMES, mob.role), $get(["They forget, visibly, what they were going to say.", "'You look... really nice.'", "'Shall we?'", "'...Interesting.' They laugh. So do you."], tier), $get(FIXED_NAMES, mob.role)]), self.world));
      self.love(mob.role, $get([5, 3, 1, 0], tier));
      if ($T(self.test("Style", 0, "Style, under the lanterns"))) {
        self.say($fmt1("Under the first lantern, in the pink light, %s looks at you as if they're trying to remember it for later.", $get(FIXED_NAMES, mob.role)), "heart");
        self.love(mob.role, 3);
      }
      if ($in($get(self.p, "wear").get("top"), YUKATA)) {
        self.say($fmt1("(%s keeps looking at the yukata. Sakura Night is a yukata night.)", $get(FIXED_NAMES, mob.role)), "heart");
        self.love(mob.role, 2);
      }
      self.sync_allies();
      return null;
    },
    makeup: function (mob) {
      const self = this;
      if ($in("makeup", $get(self.st, "lessons"))) {
        self.makeup_more(mob);
        return null;
      }
      if ((($get($get(self.st, "aff"), "aya") < 10) && !$in("aya", $get(self.st, "told")))) {
        self.npc_say(mob, "Make-up lessons are for FRIENDS, babe. Get to know me first.");
        return null;
      }
      self.end_talk();
      self.say("Aya sits you down and does your face, talking the whole time: a bit of tint, a bit of mascara, 'less than you think, babe, then a bit more,' and turns you to the mirror. You look like yourself, but on purpose.", "info");
      self.learn_lesson("makeup", "Style");
      self.got_look("k_natural");
      self.love("aya", 3);
      self.pass_time(30);
      return null;
    },
    got_look: function (it) {
      const self = this;
      let p;
      p = self.p;
      if (!$in(it, $get(p, "wardrobe"))) {
        $n.append($get(p, "wardrobe"), it);
      }
      if ($T($get(p, "dressed"))) {
        $set($get(p, "wear"), "face", it);
      }
      self.say($fmt1("(A new look at the dresser, under Make-up: %s.)", $get($n.split($get($get(CLOTHES, it), 1), " ("), 0)), "good");
      return null;
    },
    makeup_more: function (mob) {
      const self = this;
      let st, have, nxt, need;
      { const $1750 = self.st, $1751 = $get(self.p, "wardrobe");
        st = $1750;
        have = $1751;
      }
      nxt = (($1752) => {
        let it, need;
        for (const $1753 of $1752) {
          const $1754 = $u($1753);
          it = $1754[0];
          need = $1754[1];
          if (!(!$in(it, have))) continue;
          return it;
        }
        return null;
      })(MAKEUP_NEXT);
      if (!$T(nxt)) {
        self.npc_say(mob, "You're doing great, babe. Less is more. Then a bit more.");
        return null;
      }
      need = $get($dict(MAKEUP_NEXT), nxt);
      if ($lt($get($get(st, "aff"), "aya"), need)) {
        self.npc_say(mob, $get(MAKEUP_NOT_YET, nxt));
        return null;
      }
      if (!($T(self.today("makeup_more")))) {
        self.npc_say(mob, "One look a day, babe. Your face needs to rest. So does mine.");
        return null;
      }
      self.end_talk();
      self.say($get(MAKEUP_TEACH, nxt), "info");
      self.got_look(nxt);
      self.love("aya", 2);
      self.pass_time(30);
      return null;
    },
    class_menu: function () {
      const self = this;
      let st, block, a, b, odd, skirt, chem, items, role, helper;
      st = self.st;
      block = self.in_class();
      if (!$T(block)) {
        self.say("Your desk. Someone's written FRAG MASTER WAS HERE on it. It was you, last year.", "info");
        return null;
      }
      {
        const $1755 = block;
        const $1756 = $u($1755);
        a = $1756[0];
        b = $1756[1];
      }
      odd = ($T($get(self.p, "dressed")) ? odd_look($get(self.p, "wear")) : null);
      if (($T(odd) && $T(self.once(("odd_class:" + odd))))) {
        self.say($get(ODD_CLASS, odd), "talk");
      } else if ((!$T(odd) && (($1757) => {
        let it;
        for (const $1758 of $1757) {
          it = $1758;
          if ($in("cosplay", $get($get(CLOTHES, it), 2))) return true;
        }
        return false;
      })($get(self.p, "wear").values()) && $T(self.once("cosplay_class")))) {
        self.say("Dr. Ishida looks at your outfit for a long moment, and decides it is not his problem.", "info");
      }
      if (((self.day_no() === 11) && $eq(a, $get($get(CLASS, 0), 0)) && ($get(st, "quiz") == null))) {
        self.take_quiz();
        return null;
      }
      skirt = $and($get(self.p, "dressed"), () => ($in($get(self.p, "wear").get("bottom"), SKIRTS) || $in($get(self.p, "wear").get("top"), $sub(DRESSES, NO_SKIRT))));
      if (($T(skirt) && !$in("skirt", $get(st, "lessons")))) {
        helper = (($1759) => {
          let m;
          for (const $1760 of $1759) {
            m = $1760;
            if (!$in(m.role, ["aya", "natsuki"])) continue;
            return m;
          }
          return null;
        })(self.area.mobs);
        if ($T(helper)) {
          self.say($fmt1("You sit down the way you always have: slumped, knees wide. %s", ((helper.role === "aya") ? "Aya, behind you, leans forward and taps your knee with her pen. 'Knees, babe,' she whispers. 'Together. Trust me.'" : "Natsuki, behind you, kicks your chair. 'Hey. Knees,' she mutters. 'You're giving the whole front row a show.'")), "info");
          self.learn_lesson("skirt", "Style");
          self.love(helper.role, 1);
        }
      }
      chem = ($in(self.weekday(), [0, 2, 4]) && $eq(a, $get($get(CLASS, 0), 0)));
      items = [["Pay attention", (() => self.lesson("attend", b))], ["Doodle in the margins", (() => self.lesson("doodle", b))], ["Look out of the window", (() => self.lesson("window", b))], ["Sleep", (() => self.lesson("sleep", b))]];
      for (const $1761 of ["kenji", "yui", "natsuki"]) {
        role = $1761;
        if (((($1762) => {
          let m_;
          for (const $1763 of $1762) {
            m_ = $1763;
            if ($eq(m_.role, role)) return true;
          }
          return false;
        })(self.area.mobs) && !($T(self.done_today("note"))))) {
          $n.insert(items, 1, [$fmt1("Pass %s a note", $get(FIXED_NAMES, role)), (($r) => ((r = $r) => self.lesson(("note:" + r), b)))(role)]);
        }
      }
      self.open_menu($fmt("%s (till %02d:%02d):", [($T(chem) ? "Chemistry, with Professor Kuroda" : ((($in(self.weekday(), [1, 3]) && $eq(a, $get($get(CLASS, 0), 0))) ? "Literature" : "Calculus") + ", with Dr. Ishida")), Math.floor(b / 60), $mod(b, 60)]), items);
      return null;
    },
    lesson: function (how, end) {
      const self = this;
      let st, role;
      st = self.st;
      if ((how === "attend")) {
        self.say("You pay attention. You understand all of it. Some things haven't changed.", "info");
        $set(st, "study", Math.min(6, ($get(st, "study") + 1)));
      } else if ($n.startswith(how, "note:")) {
        role = $slice(how, 5);
        $n.append($get(st, "today"), "note");
        if ($T(self.test("Nerve", 0, "Nerve, to pass a note"))) {
          self.say($get($d(["kenji", "You pass Kenji a note: a drawing of his healer, with a speech bubble saying 'NERF ME'. He stares at it. He looks at you. He writes back: 'WHO ARE YOU'.", "yui", "You pass Yui a note: 'Do you like Kokoro too?' She reads it and turns round, eyes shining, and nods so hard her hair bounces.", "natsuki", "You pass Natsuki a note: a drawing of Kuroda as a tortoise. She snorts so loudly the whole row turns round."]), role), "heart");
          self.love(role, 3);
        } else {
          self.say($fmt1("The professor intercepts your note and reads it aloud. Everyone laughs. %s laughs too, but kindly.", $get(FIXED_NAMES, role)), "bad");
          self.love(role, 1);
        }
      } else if ((how === "doodle")) {
        self.say("You doodle outfits in the margin. You realise, halfway through, that you're planning tomorrow's.", "info");
      } else if ((how === "window")) {
        self.say("Cherry blossom outside the window. In the glass, a girl's reflection, chin on her hand, looking dreamy. It takes you a second.", "info");
      } else {
        self.say("You sleep, and dream about a raccoon-dog in a hat selling you your own face.", "info");
      }
      self.pass_time($max2(1, $sub(end, self.clock())));
      if (!$T(self.overlay)) {
        self.say($fmt1("The lecture ends. %s.", self.date_text()), "info");
      }
      return null;
    },
    take_quiz: function () {
      const self = this;
      let st, mod;
      st = self.st;
      mod = ((4 - $mul($get(st, "study"), 2)) - (($get(self.p, "hobby") === "Science") ? 3 : 0));
      self.say("Kuroda's quiz. Twenty questions on bonding. The hall goes silent but for pencils.", "info");
      if ($T(self.test("Smarts", mod, "The quiz"))) {
        $set(st, "quiz", "passed");
        self.say("Full marks. Kuroda reads your paper twice and looks at you over his glasses with something like respect.", "good");
        self.news("You got full marks in Kuroda's quiz.");
      } else {
        $set(st, "quiz", "failed");
        self.say("Question nine is about electron shells and you can't stop thinking about the dresser.", "bad");
        self.news("You failed Kuroda's quiz. It was the dresser's fault.");
      }
      self.pass_time($sub($get($get(CLASS, 0), 1), self.clock()));
      return null;
    },
    kuroda_capsule: function (mob) {
      const self = this;
      let st, d;
      st = self.st;
      self.end_talk();
      if ((($get(st, "cure") === 3) && $T(self.once("kuroda_grant")))) {
        self.kuroda_grant(mob);
        return null;
      }
      if ((($get(st, "cure") === 4) && $T(self.has("blue capsule")) && $T(self.once("kuroda_blue")))) {
        self.kuroda_blue(mob);
        return null;
      }
      if (($get(st, "cure") >= 4)) {
        self.npc_say(mob, "Midnight on the twenty-sixth. Whatever you choose, come and tell me. For the paper I'll never publish.");
        return null;
      }
      if (($get(st, "cure") === 3)) {
        d = self.next_rain();
        self.npc_say(mob, $fmt1("The alley. After nine. %s Bring back data.", ((d != null) ? $fmt1("The next one's %s.", self.day_name(d)) : "")));
        return null;
      }
      if (($get(st, "cure") >= 2)) {
        self.npc_say(mob, "Folklore, I told you. Ask someone old about the TANUKI. And then come back and tell me everything, for the paper I'll never publish.");
        return null;
      }
      if (($get(st, "cure") === 1)) {
        if ($ge(self.turn, $get(st, "cure_at"))) {
          self.kuroda_result(mob);
        } else {
          self.npc_say(mob, "The spectrometer is thinking. Come back in a day or two.");
        }
        return null;
      }
      if (!$in("kuroda", $get(st, "told"))) {
        self.npc_say(mob, "A capsule? What capsule? You look like a student with a very strange story. Tell me the TRUTH, and I might listen.");
        return null;
      }
      if (!($T(self.has("pink capsule")))) {
        self.npc_say(mob, "Nothing left of it? Pity.");
        return null;
      }
      self.capsule_to_kuroda(mob);
      return null;
    },
    kuroda_grant: function (mob) {
      const self = this;
      let d;
      d = self.next_rain();
      self.end_talk();
      self.story(fill($n.replace(KURODA_GRANT, "{when}", ((d != null) ? $fmt1("Rain on %s. After nine, then.", self.day_name(d)) : "No more rain forecast before the moon, I'm afraid. Pray.")), self.world));
      { const $1764 = self.p, $1765 = "yen"; $set($1764, $1765, ($get($1764, $1765) + 5000)); }
      self.sound.play("gold");
      self.say($fmt1("(Professor Kuroda gives you ¥5,000, a research grant 'for the data'. %s)", ((d != null) ? $fmt1("Rain, and the machine, on %s.", self.day_name(d)) : "No more rain forecast.")), "good");
      self.news("Professor Kuroda gave you ¥5,000 'for the data'.");
      return null;
    },
    kuroda_blue: function (mob) {
      const self = this;
      self.end_talk();
      self.story(fill(KURODA_BLUE, self.world));
      { const $1766 = $get(self.p, "stats"), $1767 = "Nerve"; $set($1766, $1767, ($get($1766, $1767) + 1)); }
      self.say("(Kuroda won't analyse the blue capsule: what to do with it is yours. Nerve +1.)", "good");
      return null;
    },
    capsule_to_kuroda: function (mob) {
      const self = this;
      let st;
      st = self.st;
      if (!$in("kuroda", $get(st, "told"))) {
        self.npc_say(mob, "A sweet wrapper. Very nice. Why are you giving me a sweet wrapper? Tell me the TRUTH.");
        return null;
      }
      self.end_talk();
      self.lose("pink capsule");
      $set(st, "cure", 1);
      $set(st, "cure_at", (self.turn + (2 * DAY)));
      self.say("You hand over the pink capsule. Kuroda holds it up to the light with tweezers, sniffs it, and puts it in a little glass box as if it might bite. 'Two days,' he says. 'Come back to the lab.'", "info");
      self.learn("kuroda");
      self.news("You gave Professor Kuroda the capsule to analyse.");
      return null;
    },
    kuroda_result: function (mob) {
      const self = this;
      let st;
      st = self.st;
      if (($get(st, "cure") !== 1)) {
        return null;
      }
      $set(st, "cure", 2);
      self.end_talk();
      self.story("THE ANALYSIS\n\nKuroda hands you a printout. Most of it is sugar, citric acid, and cherry flavouring E-something. At the bottom, where the strangest peak should be, his spectrometer has printed, very neatly, a little drawing of a leaf.\n\n'I have run it nine times,' he says. 'Nine. It is a leaf every time.' He takes his glasses off. 'In my professional opinion, this is not chemistry. It is folklore. A leaf on the head is how a tanuki changes shape, in the old stories. Ask someone old about the TANUKI. And then,' he adds, 'come back and tell me EVERYTHING.'");
      self.learn("folklore");
      self.news("Kuroda's analysis: it's not chemistry. It's folklore. Tanuki.");
      return null;
    },
    legend: function (mob) {
      const self = this;
      let st, role;
      st = self.st;
      role = mob.role;
      self.end_talk();
      if ((role === "pon")) {
        self.pon_talk(mob);
        return null;
      }
      self.npc_say(mob, "The tanuki of Sakuragaoka? Oh, dear. My mother used to say: on rainy nights he sets up his machine in the alley behind Sakura Heights, after nine. A new you is a hundred yen. Your old self costs more: ten thousand, she said, though prices go up. And it has to be by the full moon, or it sticks. Ask him yourself, if you find him. He likes a chat. He likes a sweet.");
      if ((role === "granny")) {
        self.say("(Kiyo pats your hand. 'Don't buy anything, dear,' she says. 'Or do. I always wanted to.')", "info");
      }
      $set(st, "cure", $max2($get(st, "cure"), 3));
      self.learn("legend");
      $K(self.learn, self, ["price"], {quiet: true});
      return null;
    },
    tanuki_statue: function () {
      const self = this;
      self.say("The little stone tanuki by Sakura Heights, with his big hat and his bigger belly, and a sake bottle, and someone's offering of a rice cracker. You'd swear he winked.", "info");
      if ((($get(self.st, "cure") >= 2) && $T(self.once("statue_hint")))) {
        self.say("On the base, half worn away: 'ON RAINY NIGHTS, IN THE ALLEY, I DO BUSINESS.'", "quest");
        $set(self.st, "cure", $max2($get(self.st, "cure"), 3));
        self.learn("legend");
      }
      self.end_turn();
      return null;
    },
    gacha: function () {
      const self = this;
      let st, items;
      st = self.st;
      items = [["A NEW YOU (¥100)", $attr(self, "gacha_new")]];
      if ((($get(st, "cure") < 4) && !($T(self.has("blue capsule"))))) {
        $n.append(items, ["RETURN (¥10,000)", $attr(self, "gacha_return")]);
      }
      $n.append(items, ["Leave it", (() => null)]);
      self.open_menu("The machine: pink, glowing, humming in the rain. MIRACLE GACHA, and a winking tanuki.", items);
      return null;
    },
    gacha_new: function () {
      const self = this;
      let p, old;
      if (!($T(self.spend(100)))) {
        return null;
      }
      p = self.p;
      old = $get(p, "hair");
      $set(p, "hair", random.choice((($1769) => {
        const $r = [];
        let h;
        for (const $1770 of $1769) {
          h = $1770;
          if (!(!$eq(h, old))) continue;
          $r.push(h);
        }
        return $r;
      })(HAIR)));
      $set(p, "eyes", random.choice($b.sorted(EYES, null, null)));
      self.flash(...self.pos, "puff");
      self.sound.play("spell");
      self.say($fmt("You turn the handle. A pink capsule; a pink sweet; you eat it, because apparently you never learn. Your scalp tingles. In the puddle at your feet, your hair is %s now, and your eyes are %s. From somewhere, a chuckle: 'Hm hm hm.'", [$n.lower($get(p, "hair")), $n.lower($get(p, "eyes"))]), "info");
      self.paint_you();
      self.end_turn();
      return null;
    },
    gacha_return: function () {
      const self = this;
      let st;
      st = self.st;
      if (!($T(self.spend(10000)))) {
        self.say("RETURN costs ¥10,000. You'll need to WORK for it.", "info");
        return null;
      }
      self.gain("blue capsule");
      $set(st, "cure", 4);
      self.sound.play("spell");
      self.flash(...self.pos, "puff");
      self.story("RETURN\n\nYou feed ten thousand yen into a slot that shouldn't take notes, and turn the handle. CLUNK. A blue capsule, cold as a marble.\n\n'Hm hm hm.' A very small old man in a very large hat is sitting on a crate beside the machine, where nobody was sitting a moment ago. He has a striped tail. He doesn't seem to know, or care.\n\n'That one only works under the full moon,' he says. 'Midnight on the twenty-sixth. Not before. Not after. Swallow it then and you're who you were. Don't, and you're who you are.' He smiles with a great many teeth. 'Either's a good you. I don't sell bad ones.'\n\n(You have the blue capsule. At midnight on the 26th, after Sakura Night, you'll choose.)");
      self.learn("moon");
      self.news("You bought the blue capsule from the machine in Tanuki Alley. Midnight on the 26th.");
      return null;
    },
    pon_talk: function (mob) {
      const self = this;
      let st;
      st = self.st;
      self.end_talk();
      if (($get(st, "cure") >= 4)) {
        self.say("Old Pon tips his enormous hat. 'Midnight on the twenty-sixth,' he says. 'Under the full moon. Hm hm. You'll know.'", "talk");
        return null;
      }
      self.say("Old Pon, under his hat, beside his machine: 'Hm hm hm. The girl from the rain. Come for your old self? It's in the machine. Ten thousand yen. Prices go up.' He grins. 'Mind, nobody ever comes back for it. They always come and LOOK, though.'", "talk");
      mob.known = true;
      $set(st, "cure", $max2($get(st, "cure"), 3));
      self.learn("price");
      if (($T(self.has("melon bread")) || $T(self.has("pudding")))) {
        self.say("(He's eyeing what's in your bag.)", "info");
      }
      return null;
    },
    lanterns_check: function () {
      const self = this;
      let st, m, who, near, items, role;
      st = self.st;
      if (($T($get(st, "lanterns")) || (self.day_no() !== LAST))) {
        return null;
      }
      m = self.clock();
      if (!(((LANTERNS <= m) && (m < (LANTERNS + 30))))) {
        return null;
      }
      if (!($T(self.in_park()))) {
        if (((self.area.kind === "city") || (m >= (LANTERNS + 25)))) {
          $set(st, "lanterns", "missed");
          self.say("From the park, a long soft 'ohhh': the lanterns are going down the river, and you're not there.", "info");
        }
        return null;
      }
      $set(st, "lanterns", true);
      self.sound.play("quest");
      self.flash(...self.pos, "lantern_fx");
      who = st.get("with");
      near = (($1771) => {
        const $r = [];
        let m_;
        for (const $1772 of $1771) {
          m_ = $1772;
          if (!(($in(m_.role, HEARTS) && (($b.abs($sub(m_.x, $get(self.pos, 0))) + $b.abs($sub(m_.y, $get(self.pos, 1)))) <= 6)))) continue;
          $r.push(m_.role);
        }
        return $r;
      })(self.area.mobs);
      self.story(fill($fmt1("THE LANTERNS\n\nAt nine, the music stops. All along the riverbank, people light their paper lanterns and kneel and set them on the water, and the river fills up with little lights, hundreds, turning slowly, going away under the bridge, under the cherry trees, under the full moon.\n\n%s\n\nIf you were ever going to say something, it's now.", ($T(who) ? $fmt1("%s kneels beside you, shoulder to shoulder, and you set your lanterns down together. Theirs bumps into yours on the current, and they stay together, all the way to the bridge.", $get(FIXED_NAMES, who)) : "You kneel on the bank, among strangers and friends, and watch the lights go.")), self.world));
      items = [];
      for (const $1773 of $add(($T(who) ? [who] : []), (($1774) => {
        const $r = [];
        let r;
        for (const $1775 of $1774) {
          r = $1775;
          if (!(!$eq(r, who))) continue;
          $r.push(r);
        }
        return $r;
      })(near))) {
        role = $1773;
        $n.append(items, [$fmt1("Tell %s how you feel", $get(FIXED_NAMES, role)), (($r) => ((r = $r) => self.confess(r)))(role)]);
      }
      $n.append(items, ["Say nothing; watch the lights", (() => self.confess(null))]);
      $n.append(self.pending, ["fn", (() => self.open_menu("The lanterns:", items))]);
      return null;
    },
    confess: function (role) {
      const self = this;
      let st, aff, ans, pre;
      st = self.st;
      $set(st, "confessed", role);
      if ((role == null)) {
        self.say("You say nothing. The lights go under the bridge, one by one. It's a good silence.", "info");
        $n.append(self.pending, ["fn", $attr(self, "after_lanterns")]);
        return null;
      }
      aff = $get($get(st, "aff"), role);
      if ($eq(role, st.get("with"))) {
        aff = (aff + 10);
      }
      if (!$in(role, $get(st, "told"))) {
        aff = (aff - 5);
      }
      ans = ((aff >= 65) ? "yes" : ((aff >= 35) ? "friends" : "no"));
      $set(st, "answer", ans);
      pre = "";
      if (!$in(role, $get(st, "told"))) {
        pre = "You tell them everything, first: the rain, the machine, the pink sweet, who you were. It all comes out in a rush. They listen to every word.\n\n";
        $n.append($get(st, "told"), role);
      }
      self.story(fill($fmt("UNDER THE LANTERNS\n\n%s'I like you,' you say. 'I really, really like you.'\n\n%s", [pre, $get($get(CONFESS, ans), role)]), self.world));
      if ((ans === "yes")) {
        self.love(role, 10);
        self.sound.play("quest");
        self.news($fmt1("Under the lanterns, %s said yes.", $get(FIXED_NAMES, role)));
      }
      $n.append(self.pending, ["fn", $attr(self, "after_lanterns")]);
      return null;
    },
    after_lanterns: function () {
      const self = this;
      self.open_menu("The lanterns are gone. The moon is up. At midnight it's full.", [["Walk home, and wait for midnight", $attr(self, "to_midnight")], ["Stay a while", (() => null)]]);
      return null;
    },
    to_midnight: function () {
      const self = this;
      let home;
      self.say("You walk home through the petals. Mika's light is on.", "info");
      home = self.get_area(["bld", "home"]);
      $set(self.st, "with", null);
      self.enter(home, self.bed_spot(home));
      self.pass_time($max2(1, $sub(THE_END, self.turn)));
      return null;
    },
    the_end: function () {
      const self = this;
      let st;
      st = self.st;
      if (($T(st.get("ended")) || ($T(self.menu) && $T(self.menu.get("final"))))) {
        return null;
      }
      self.interrupt = true;
      if ($T(self.has("blue capsule"))) {
        self.open_menu(fill("Midnight. The full moon. The blue capsule glows in your hand. Who will you be in the morning?", self.world), [[$n.replace("Swallow it: be {me} again", "{me}", $get(self.p, "name")), (() => self.finish("boy"))], [$n.replace("Put it away: stay {girl}", "{girl}", $get(self.p, "girl")), (() => self.finish("girl"))]]);
        $set(self.menu, "locked", true);
        $set(self.menu, "final", true);
        $set(st, "ended", "choosing");
        return null;
      }
      self.finish("none");
      return null;
    },
    finish: function (choice) {
      const self = this;
      let st, best;
      st = self.st;
      $set(st, "choice", choice);
      if ((choice === "boy")) {
        self.lose("blue capsule");
      }
      best = $b.max((($1776) => {
        const $r = [];
        let r;
        for (const $1777 of $1776) {
          r = $1777;
          $r.push($get($get(st, "aff"), r));
        }
        return $r;
      })(CLOSE));
      $set(st, "ended", (((st.get("answer") === "yes") || ((choice !== "none") && (best >= 50))) ? "won" : "done"));
      self.interrupt = true;
      self.check_feats();
      self.sound.play((($get(st, "ended") === "won") ? "quest" : "death"));
      self.save();
      self.show_ending();
      return null;
    },
    ending_pages: function () {
      const self = this;
      let st, choice, who, ans, pages, d, role, lines, now, key, title, what, done;
      st = self.st;
      choice = $or(st.get("choice"), () => "none");
      { const $1778 = st.get("confessed"), $1779 = st.get("answer");
        who = $1778;
        ans = $1779;
      }
      pages = [fill($get(THE_CHOICE, choice), self.world)];
      d = ["WHAT BECAME OF EVERYONE", ""];
      if (($T(who) && (ans === "yes"))) {
        key = [who, "yes", ((choice === "boy") ? "boy" : "girl")];
        $n.append(d, $get(END_PARTNER, key));
        $n.append(d, "");
      }
      $n.append(d, $get(END_MIKA, choice));
      if ($in(st.get("mum"), END_MUM)) {
        d = $iadd(d, ["", $get(END_MUM, $get(st, "mum"))]);
      }
      for (const $1780 of ["kenji", "yui", "ren", "natsuki", "aya"]) {
        role = $1780;
        if (($eq(role, who) && (ans === "yes"))) {
          continue;
        }
        if ((($get($get(st, "aff"), role) >= 40) || $in(role, $get(st, "told")))) {
          d = $iadd(d, ["", $get(END_FRIENDS, role)]);
        }
      }
      if ($T($get(st, "jobs"))) {
        d = $iadd(d, ["", $fmt("You keep the job at %s. %s", [$get(JOB_NAMES, $get($get(st, "jobs"), -1)), $get($d(["konbini", "Mr. Tanaka makes you shift leader by summer.", "diner", "Mrs. Hino says you're the best waitress she's had since her mother.", "maid", "Chouchou says you're his best maid ever. He says it to everyone. He means it, with you."]), $get($get(st, "jobs"), -1))])]);
      }
      if ($in("kuroda_grant", $get(st, "once"))) {
        d = $iadd(d, ["", "Professor Kuroda never publishes the paper. But there's a thick folder in his bottom drawer labelled TANUKI, full of everything you told him, and the printout with the leaf on it is framed over his desk. He still checks the forecast every time it rains."]);
      } else if (($get(st, "cure") >= 2)) {
        d = $iadd(d, ["", "Professor Kuroda never publishes the paper. He does keep the printout with the leaf on it, framed, over his desk."]);
      }
      $n.append(pages, fill($n.join("\n", d), self.world));
      if ((ans === "yes" || ans === "friends")) {
        title = $or(ENDING_TITLES.get([ans, choice]), () => $get(ENDING_TITLES, choice));
      } else {
        title = $get(ENDING_TITLES, choice);
      }
      lines = [$fmt1("THE END: %s", $n.upper(title)), ""];
      $n.append(lines, $fmt("Outfits put together: %d (%d different tops)", [$get(st, "outfits"), $b.len($get(st, "worn"))]));
      $n.append(lines, $fmt("Money earned: ¥%d in %d shift%s", [$get(st, "earned"), $get(st, "shifts"), (($get(st, "shifts") === 1) ? "" : "s")]));
      $n.append(lines, $fmt("Lessons learned: %d of %d", [$b.len($get(st, "lessons")), $b.len(LESSONS)]));
      now = st.get("feats_now", []);
      $n.append(lines, $fmt("Accomplishments: %d this month, %d of %d in all", [$b.len(now), $b.len(self.feats), $b.len(ACCOMPLISHMENTS)]));
      for (const $1781 of ACCOMPLISHMENTS) {
        const $1782 = $u($1781);
        key = $1782[0];
        title = $1782[1];
        what = $1782[2];
        done = $1782[3];
        if ($in(key, now)) {
          $n.append(lines, ("  ★ " + title));
        }
      }
      $n.append(lines, "");
      for (const $1783 of CLOSE) {
        role = $1783;
        $n.append(lines, $fmt("%-8s %s %d", [$get(FIXED_NAMES, role), self.hearts($get($get(st, "aff"), role)), $get($get(st, "aff"), role)]));
      }
      lines = $iadd(lines, ["", "(Space for the menu; N for a new month.)"]);
      $n.append(pages, fill($n.join("\n", lines), self.world));
      return [pages, ($get(st, "ended") === "won")];
    },
    hearts: $static((n) => {
      let full;
      full = Math.floor(n / 20);
      return $add($mul("♥", full), $mul("♡", (5 - full)));
    }),
    show_ending: function () {
      const self = this;
      let pages, won;
      if ((self.st.get("ended") === "choosing")) {
        $set(self.st, "ended", null);
        self.the_end();
        return null;
      }
      {
        const $1784 = self.ending_pages();
        const $1785 = $u($1784);
        pages = $1785[0];
        won = $1785[1];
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
        for (const $1786 of $get(self.ending_pages(), 0)) {
          page = $1786;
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
      for (const $1787 of $n.split(text, "\n")) {
        line = $1787;
        if (($b.len(line) <= width)) {
          $n.append(out, line);
          continue;
        }
        body = $n.lstrip(line, " ");
        lead = $slice(line, null, ($b.len(line) - $b.len(body)));
        hang = $add(lead, ($in($slice(body, null, 2), ["- ", "> "]) ? "  " : ""));
        cur = lead;
        for (const $1788 of $n.split(body)) {
          word = $1788;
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
        title = "HAND-ME-DOWNS\n\n";
        if ((st.get("answer") === "yes")) {
          title = $iadd(title, $fmt1("Under the lanterns, %s said yes.", $get(FIXED_NAMES, $get(st, "confessed"))));
        } else if ((st.get("choice") === "boy")) {
          title = $iadd(title, $fmt1("You went back to being %s.", $get(self.p, "name")));
        } else if ((st.get("choice") === "girl")) {
          title = $iadd(title, $fmt1("You chose to stay %s.", $get(self.p, "girl")));
        } else {
          title = $iadd(title, $fmt1("The moon was full, and you were %s.", $get(self.p, "girl")));
        }
        self.overlay_text = (title + "\n\n(Space for the menu; N for a new month.)");
        self.render();
        return true;
      }
      return false;
    },
    close_overlay: function () {
      const self = this;
      let was;
      if ((self.overlay === "dresser")) {
        self.dresser_cancel();
        return null;
      }
      if ((self.overlay === "tryon")) {
        self.tryon_close(false);
        return null;
      }
      was = self.overlay;
      $super(Game, "close_overlay").call(self);
      if (((was === "story") && !$T(self.overlay))) {
        self.run_pending();
      }
      return null;
    },
    PAGE_GUARD: 0.5,
    page_fresh: function () {
      const self = this;
      return ($in(self.overlay, PAGED) && $lt($sub(time.monotonic(), $getattr(self, "page_at", 0)), self.PAGE_GUARD));
    },
    overlay_key: function (k) {
      const self = this;
      if ((self.overlay === "dresser")) {
        self.dresser_key(k);
        return null;
      }
      if ((self.overlay === "tryon")) {
        self.tryon_key(k);
        return null;
      }
      if ($T(self.page_fresh())) {
        return null;
      }
      $super(Game, "overlay_key").call(self, k);
      return null;
    },
    on_tap: function (ev) {
      const self = this;
      if (($T(self.menu) && $T(self.menu.get("locked")))) {
        self.walking = null;
        self.on_tap_locked(ev);
        return null;
      }
      if (((self.overlay === "dresser") && !$T(self.menu))) {
        self.walking = null;
        self.dresser_tap(ev.x, ev.y);
        return null;
      }
      if (((self.overlay === "tryon") && !$T(self.menu))) {
        self.walking = null;
        self.tryon_tap(ev.x, ev.y);
        return null;
      }
      if (($T(self.overlay) && !$T(self.menu) && $T(self.page_fresh()))) {
        self.walking = null;
        return null;
      }
      $super(Game, "on_tap").call(self, ev);
      return null;
    },
    pad_direction: function (d) {
      const self = this;
      if (((self.overlay === "tryon") && !$T(self.menu))) {
        self.tryon_key($get($d([[0, -1], "Up", [0, 1], "Down", [-1, 0], "Left", [1, 0], "Right"]), d));
        return null;
      }
      if (((self.overlay === "dresser") && !$T(self.menu))) {
        self.dresser_key($get($d([[0, -1], "Up", [0, 1], "Down", [-1, 0], "Left", [1, 0], "Right"]), d));
        return null;
      }
      $super(Game, "pad_direction").call(self, d);
      return null;
    },
    pad_button: function (name) {
      const self = this;
      if (((self.overlay === "tryon") && !$T(self.menu))) {
        if ((name === "a" || name === "b")) {
          self.tryon_key(((name === "a") ? "Return" : "Escape"));
        }
        return null;
      }
      if (((self.overlay === "dresser") && !$T(self.menu))) {
        if ((name === "a")) {
          self.dresser_key("Return");
        } else if ((name === "b")) {
          self.dresser_key("Escape");
        }
        return null;
      }
      if (($T(self.overlay) && !$T(self.menu) && $T(self.page_fresh()))) {
        return null;
      }
      $super(Game, "pad_button").call(self, name);
      return null;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["You", $attr(self, "show_sheet")], ["Diary", $attr(self, "journal")], ["Phone", $attr(self, "show_phone")], ["Accomplishments", $attr(self, "show_feats")], ["Wait for something to happen", $attr(self, "wait_until")], ["Wait until morning", $attr(self, "wait_morning")]];
    },
    can_open_menu: function () {
      const self = this;
      return (!$in(self.overlay, ["dresser", "tryon"]) && !(($T(self.menu) && $T(self.menu.get("locked")))));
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
      if (((self.overlay === "dresser") || ($T(self.menu) && $T(self.menu.get("locked"))))) {
        return null;
      }
      self.open_menu("Start a new month in Sakuragaoka? This one's gone for good.", [["Yes, a new month", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, st, lines, role, out, ln, seen, it, ind, n;
      if (($T(self.busy) || $T(self.talk) || !($T($getattr(self, "p", null))) || (self.overlay === "dresser"))) {
        return null;
      }
      { const $1789 = self.p, $1790 = self.st;
        p = $1789;
        st = $1790;
      }
      lines = [$fmt("%s (once %s), first-year, into %s", [$get(p, "girl"), $get(p, "name"), $get($get(HOBBIES, $get(p, "hobby")), 1)]), ""];
      $n.append(lines, $n.join("  ", (($1791) => {
        const $r = [];
        let s;
        for (const $1792 of $1791) {
          s = $1792;
          $r.push($fmt("%s %d", [s, self.stat(s)]));
        }
        return $r;
      })(STATS)));
      $n.append(lines, $fmt("¥%d%s", [$get(p, "yen"), ($T($get(st, "jobs")) ? ("   Jobs: " + $n.join(", ", (($1793) => {
        const $r = [];
        let j;
        for (const $1794 of $1793) {
          j = $1794;
          $r.push($get(JOB_NAMES, j));
        }
        return $r;
      })($get(st, "jobs")))) : "")]));
      lines = $iadd(lines, $add(["", "Wearing:"], (($1797) => {
        const $r = [];
        let n;
        for (const $1798 of $1797) {
          n = $1798;
          $r.push(("  - " + n));
        }
        return $r;
      })((!($T($get(p, "dressed"))) ? $n.split(self.wear_names(), ", ") : (($1795) => {
        const $r = [];
        let s;
        for (const $1796 of $1795) {
          s = $1796;
          if (!($T($get(p, "wear").get(s)))) continue;
          $r.push($get($get(CLOTHES, $get($get(p, "wear"), s)), 1));
        }
        return $r;
      })(["top", "bottom", "shoes", "hair", "jewel", "ears", "bag"])))));
      if ($T($get(p, "dressed"))) {
        $n.append(lines, $fmt1("  (outfit Style %+d)", outfit_style($get(p, "wear"))));
      }
      lines = $iadd(lines, ["", "Hearts:"]);
      for (const $1799 of CLOSE) {
        role = $1799;
        if ($in(role, $get(st, "met"))) {
          $n.append(lines, $fmt("  %-8s %s %d%s", [$get(FIXED_NAMES, role), self.hearts($get($get(st, "aff"), role)), $get($get(st, "aff"), role), ($in(role, $get(st, "told")) ? "  (knows)" : "")]));
        }
      }
      if ($T(st.get("invited"))) {
        $n.append(lines, $fmt1("Sakura Night with: %s", $get(FIXED_NAMES, $get(st, "invited"))));
      }
      lines = $iadd(lines, ["", $fmt1("Your wardrobe: %d things", $b.len($get(p, "wardrobe")))]);
      if ($T($get(p, "items"))) {
        lines = $iadd(lines, ["", "You're carrying:"]);
        seen = [];
        for (const $1800 of $get(p, "items")) {
          it = $1800;
          if ($in(it, seen)) {
            continue;
          }
          $n.append(seen, it);
          n = $n.count($get(p, "items"), it);
          $n.append(lines, $fmt("  - %s%s", [($in(it, PACKS) ? it : ITEM_TEXT.get(it, it)), ((n > 1) ? $fmt1(" (x%d)", n) : "")]));
        }
      }
      out = [];
      for (const $1801 of lines) {
        ln = $1801;
        ind = $mul(" ", ($b.len(ln) - $b.len($n.lstrip(ln, " -"))));
        out = $iadd(out, $or($K(wrap, null, [ln, 44], {subsequent_indent: ind}), () => [""]));
      }
      self.overlay = "you";
      self.overlay_text = $n.join("\n", out);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let st, out, day, inv, cure;
      st = self.st;
      out = [];
      day = self.day_no();
      if (!($T($get(self.p, "dressed")))) {
        $n.append(out, "- Get dressed: the dresser in your room.");
      }
      inv = st.get("invite");
      if (($T(inv) && $T($get(inv, "yes")))) {
        $n.append(out, (("- Meet " + self.invite_text(inv)) + "."));
      } else if ($T(inv)) {
        $n.append(out, $fmt1("- Answer %s's invitation (P: phone).", $get(FIXED_NAMES, $get(inv, "role"))));
      }
      if (($T(self.school_day()) && (self.clock() < 960))) {
        $n.append(out, "- Lectures: nine till twelve, one till four. Sit at your desk.");
      }
      if (((day <= 11) && ($get(st, "quiz") == null))) {
        $n.append(out, $fmt1("- Kuroda's chemistry quiz: Friday the 17th, morning (studied: %d).", $get(st, "study")));
      }
      if (!($T($get(st, "jobs")))) {
        $n.append(out, "- Find a JOB: SunnyMart, Hinode Diner or Ribbon Maid Café.");
      }
      if ((st.get("period") === "on")) {
        $n.append(out, $fmt("- Your period: change at a toilet every few hours (pads %d, tampons %d).", [$n.count(self, "pads"), $n.count(self, "tampons")]));
      }
      if ((st.get("stain") === true)) {
        $n.append(out, "- Change your clothes: home, or a fitting room.");
      }
      if (($get(st, "need") >= 60)) {
        $n.append(out, "- The loo. The right one.");
      }
      cure = $get(st, "cure");
      if ((cure === 0)) {
        $n.append(out, "- Someone clever might know what was in the pink capsule.");
      } else if ((cure === 1)) {
        $n.append(out, "- Professor Kuroda is analysing the capsule (the chemistry lab).");
      } else if ((cure === 2)) {
        $n.append(out, "- Ask someone old about the TANUKI.");
      } else if ((cure === 3)) {
        $n.append(out, "- On a rainy night, after nine: Tanuki Alley. RETURN costs ¥10,000.");
        if (!$in("kuroda_grant", $get(st, "once"))) {
          $n.append(out, "- Tell Professor Kuroda what the old stories say.");
        }
      } else if ($T(self.has("blue capsule"))) {
        $n.append(out, "- The blue capsule: midnight on the 26th.");
      }
      if ($T(st.get("invited"))) {
        $n.append(out, $fmt1("- Sakura Night with %s: the park gate, half past six on the 26th.", $get(FIXED_NAMES, $get(st, "invited"))));
      } else if ((day < LAST)) {
        $n.append(out, "- Ask someone to SAKURA NIGHT (the 26th).");
      }
      $n.append(out, "- The lanterns: nine o'clock on the 26th, in the park.");
      return out;
    },
    journal: function () {
      const self = this;
      let lines, cid, news, k;
      if (($T(self.busy) || $T(self.talk) || !($T($getattr(self, "st", null))) || (self.overlay === "dresser"))) {
        return null;
      }
      lines = $add(["YOUR DIARY", "", "To do:", ""], (($1802) => {
        const $r = [];
        let x;
        for (const $1803 of $1802) {
          x = $1803;
          $r.push(("  " + x));
        }
        return $r;
      })(self.todo()));
      lines = $iadd(lines, ["", "What you know:", ""]);
      for (const $1804 of self.clues) {
        cid = $1804;
        if ($in(cid, CLUES)) {
          $n.append(lines, ("  - " + $get(CLUES, cid)));
        }
      }
      if ($T($get(self.st, "lessons"))) {
        lines = $iadd(lines, ["", "What you've learned:", ""]);
        for (const $1805 of $get(self.st, "lessons")) {
          k = $1805;
          $n.append(lines, ("  - " + $get(LESSONS, k)));
        }
      }
      news = self.st.get("news", []);
      if ($T(news)) {
        lines = $iadd(lines, $add(["", "This month:", ""], (($1806) => {
          const $r = [];
          let n;
          for (const $1807 of $1806) {
            n = $1807;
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
      return ((self.overlay === "won") ? ACCENT : SISTER);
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
      return ($in([x, y], a.links) ? "#f0d040" : self.avg.get(t, "#808080"));
    },
    map_title: function (a) {
      const self = this;
      return $fmt1("%s   (yellow: doors; any key closes)", a.name);
    },
    toggle_map: function () {
      const self = this;
      let city;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "dresser"))) {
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
      if ($T(self.festival())) {
        return 10;
      }
      return 6;
    },
    you_tile: function () {
      const self = this;
      return "you";
    },
    phone_badge: function () {
      const self = this;
      let st, inv, n, label, btns, b;
      st = $or($getattr(self, "st", null), () => $d([]));
      inv = st.get("invite");
      n = st.get("unread", 0);
      label = (($T(inv) && ($get(inv, "yes") == null)) ? "Phone !" : ($T(n) ? $fmt1("Phone %d", $min2(n, 9)) : "Phone"));
      btns = $getattr(self.shell, "btn", null);
      b = ((btns instanceof $D) ? btns.get("phone") : null);
      if (((b == null) || $eq(label, $getattr(self, "badge", null)))) {
        return null;
      }
      self.badge = label;
      if ($b.hasattr(b, "configure")) {
        $K(b.configure, b, [], {text: label});
      } else {
        b.text = label;
      }
      return null;
    },
    render: function () {
      const self = this;
      let page;
      self.phone_badge();
      page = ($in(self.overlay, PAGED) ? [self.overlay, self.overlay_text, $getattr(self, "text_page", 0)] : null);
      if (($T(page) && !$eq(page, $getattr(self, "page_seen", null)))) {
        self.page_at = time.monotonic();
      }
      self.page_seen = page;
      $super(Game, "render").call(self);
      if (((self.overlay === "tryon") && $T($getattr(self, "tryon", null)) && $T(self.shown))) {
        self.draw_tryon();
        if ($T(self.menu)) {
          self.draw_menu();
        }
      }
      if (((self.overlay === "dresser") && $T(self.dress) && $T(self.shown))) {
        self.draw_dresser();
        if ($T(self.menu)) {
          self.draw_menu();
        }
      }
      return null;
    },
    draw_text_box: function (text, color = null) {
      const self = this;
      if (((self.overlay !== "you") || !($T($getattr(self, "p", null))))) {
        return $super(Game, "draw_text_box").call(self, text, color);
      }
      self.draw_text_box_beside(text, $K(doll, null, [self.p, $get(self.p, "wear"), $get(self.p, "dressed")], {bg: "#3a2440"}), color);
      return null;
    },
    render_chrome: function () {
      const self = this;
      let p, st, a, here, clock, lines, role, cond, m, part, left, w, s, x, y;
      { const $1809 = self.p, $1810 = self.st;
        p = $1809;
        st = $1810;
      }
      a = self.area;
      here = a.name;
      if ($in(a.site, ["campus", "home"])) {
        part = room_part(a, ...self.pos);
        here = $fmt("%s: %s", [((a.site === "campus") ? "Sakuragaoka University" : "Mika's flat"), part]);
      } else if ((a.kind === "city")) {
        {
          const $1811 = self.pos;
          const $1812 = $u($1811);
          x = $1812[0];
          y = $1812[1];
        }
        here = (((x <= 22) && (y <= 9)) ? "the university" : ((((48 <= x) && (x <= 52)) && (y <= 9)) ? "Tanuki Alley" : ((((33 <= x) && (x <= 47)) && (y <= 9)) ? "Sakura Heights" : ((y <= 9) ? "the cherry grove" : (((14 <= y) && (y <= 24)) ? "the shopping street" : (((25 <= y) && (y <= 33)) ? "the park" : ((y >= 34) ? "the river" : "Sakuragaoka")))))));
      }
      self.shell.set_status(cap(here));
      clock = $fmt("%s, %s", [self.date_text(), self.weather()]);
      if (!($T(st.get("ended")))) {
        left = $max2(0, $sub(THE_END, self.turn));
        clock = $iadd(clock, $fmt("   Full moon in %dd %dh", [Math.floor(left / DAY), Math.floor($mod(left, DAY) / 60)]));
      }
      self.shell.set_clock(clock);
      lines = [$fmt("%s (%s)", [$get(p, "girl"), $get(p, "hobby")]), $fmt1("¥%d", $get(p, "yen")), $fmt("Nerve %d  Smarts %d", [self.stat("Nerve"), self.stat("Smarts")]), $fmt1("Style %d", self.stat("Style")), ""];
      if ($T($get(p, "dressed"))) {
        w = $get(p, "wear");
        $n.append(lines, "Wearing:");
        for (const $1813 of ["top", "bottom", "shoes", "hair", "jewel", "ears", "scent"]) {
          s = $1813;
          if ($T(w.get(s))) {
            $n.append(lines, ("  " + $get($n.split($get($get(CLOTHES, $get(w, s)), 1), " ("), 0)));
          }
        }
      } else {
        $n.append(lines, "In pyjamas");
      }
      $n.append(lines, "");
      for (const $1814 of CLOSE) {
        role = $1814;
        if (($in(role, $get(st, "met")) && (role !== "mika"))) {
          $n.append(lines, $fmt("%-7s %s", [$get(FIXED_NAMES, role), self.hearts($get($get(st, "aff"), role))]));
        }
      }
      if ((($get(st, "cure") >= 4) || $T(self.has("blue capsule")))) {
        lines = $iadd(lines, ["", "+ the blue capsule"]);
      }
      self.show_panel(lines);
      cond = [];
      if (!($T($get(p, "dressed")))) {
        $n.append(cond, "IN PYJAMAS");
      }
      if (($get(st, "need") >= 90)) {
        $n.append(cond, "NEED THE LOO");
      }
      if ((st.get("period") === "on")) {
        $n.append(cond, $fmt1("PERIOD (DAY %d)", ($get(st, "pday") + 1)));
        if (($get(st, "prot") === 0)) {
          $n.append(cond, "NEED TO CHANGE");
        }
      }
      if ($T(self.cramps())) {
        $n.append(cond, "CRAMPS");
      }
      if ((st.get("stain") === true)) {
        $n.append(cond, ($T(st.get("wet")) ? "WET" : "STAINED"));
      }
      if (($T(self.in_class()) && !($T(self.at_campus())))) {
        $n.append(cond, "LECTURE ON");
      }
      if ($T(self.festival())) {
        $n.append(cond, "SAKURA NIGHT");
      }
      self.shell.set_condition($n.join("\n", cond));
      m = self.clock();
      if ($in(st.get("ended"), ["won", "done"])) {
        self.sound.tune = (($get(st, "ended") === "won") ? "happy" : "sad");
      } else if (($T(self.festival()) && (a.kind === "city"))) {
        self.sound.tune = "festival";
      } else if (($in(a.site, JOB_BOSS) && ($le($get(SHIFT, 0), m) && $lt(m, $get(SHIFT, 1))))) {
        self.sound.tune = "work";
      } else if ($T(self.night())) {
        self.sound.tune = "night";
      } else if ((a.site === "campus")) {
        self.sound.tune = "campus";
      } else if ((a.site === "home")) {
        self.sound.tune = "home";
      } else {
        self.sound.tune = "town";
      }
      return null;
    },
    bed_spot: function (home) {
      const self = this;
      let y, x, dx, dy;
      for (let $1815 = 0, $1815e = home.h; $1815 < $1815e; $1815 += 1) {
        y = $1815;
        for (let $1816 = 0, $1816e = home.w; $1816 < $1816e; $1816 += 1) {
          x = $1816;
          if ((($get($get(home.grid, y), x) === "bed") && (room_part(home, x, y) === "your room"))) {
            for (const $1817 of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
              const $1818 = $u($1817);
              dx = $1818[0];
              dy = $1818[1];
              if ($in($get($get(home.grid, (y + dy)), (x + dx)), INSIDE_FLOOR)) {
                return [(x + dx), (y + dy)];
              }
            }
          }
        }
      }
      return $b.list(home.start);
    },
    on_tap_locked: function (ev) {
      const self = this;
      let x0, y0, x1, y1, i;
      for (const $1819 of self.menu_rows) {
        const $1820 = $u($1819);
        x0 = $1820[0];
        y0 = $1820[1];
        x1 = $1820[2];
        y1 = $1820[3];
        i = $1820[4];
        if ((($le(x0, ev.x) && $le(ev.x, x1)) && ($le(y0, ev.y) && $le(ev.y, y1)))) {
          self.menu_pick(i);
          return null;
        }
      }
      return null;
    },
  });
  $M.Game = Game;
}
