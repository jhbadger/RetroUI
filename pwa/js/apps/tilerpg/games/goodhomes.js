// Written by tools/port_tilerpg.py from the Python TileRPG game goodhomes: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, deque, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, art_pixels, bookshelf, disc, grid_of, planks, rect, roof, shade, speckle, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, WEEKDAYS, OPEN, CLOSE, DUSK, DAWN, BEDTIME, FULL_MOON, FORCED, SUNDAY_OUT, CITY_GROUND, INSIDE_FLOOR, HIGH, CAGES, OPEN_CAGES, WALKABLE, OPAQUE, SPRITES, roll, STATS, NATURES, ANIMALS, ANIMAL_MODS, ANIMAL_HP, ANIMAL_BITE, KNACKS, KNACK_HELP, SIGHT, HAIR, FEATHERS, SKINS, SKIN_NAMES, SHIRTS, BOY_NAMES, GIRL_NAMES, SKIN, PERSON_SHAPES, EYE, person, PEOPLE, ANIMAL_SHAPES, animal_pal, kid_art, pet_art, pet_name, ANIMAL_ART, ART, FX, grass, gravel, papered, straw, bars, critter, SIGNS, draw_sign, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, Area, Mob, Foe, FOES, make_foe, CITY_W, CITY_H, SITES, ALLEY_Y, NORTH_BACK, NORTH_FRONT, NORTH_WALK, ROAD, SOUTH_WALK, SOUTH_FRONT, SOUTH_BACK, LANE_Y, BACKDOOR, BANDSTAND, DEN, POND, BENCH, TOM_SPOT, make_city, ROOM_TILES, ROOMS, FLOOR_OF, KEEPER, ENTRY_TILES, ENTRY_USERS, OPENERS, UPSTAIRS_Y, STAIRS, make_interior, inside_of, ROLES, FIXED_NAMES, ANIMAL_ROLES, HOURS, CUSTOMERS, OWNER_NAMES, WANT_LINES, FEED_HOUR, SYLLABLES, incantation, generate_world, fill, make_person, BYES, HEALTH, TOPICS, ROLE_TALK, ANIMAL_NOISE, ANIMAL_TALK, LUCY_ON_TOMMY, TOMMY_ON_LUCY, PET_REACT, PARROT_REACT, PARROT_DEFAULT, FRIEND_LINES, MUSIC, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, CLUES, Game, an, KNACK_NOUN, ENTRY_NAMES, ENTER_LINE, EXIT_LINE, WITCH_MORNING, STORY_CAUGHT, STORY_FORCED, TURNS, STORY_CAGED, ADORABLE, NAUGHTY, EMPTY_CAGE, OPENED, RESCUE, BITE_VERB, FOE_VERB, FOE_HIT, CLUE_WORDS, END_WON, END_MOON, WON_OWNER, WON_AWAY, END_TOWN_WON, END_TOWN_LOST, WON_LINE, LIFE;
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
  SAVE_FILE = "goodhomes";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(1987, 7, 20, 9, 0);
  $M.START = START;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  { const $1 = (9 * 60), $2 = (17 * 60);
    OPEN = $1;
    CLOSE = $2;
  }
  $M.OPEN = OPEN;
  $M.CLOSE = CLOSE;
  { const $3 = (20 * 60), $4 = (7 * 60);
    DUSK = $3;
    DAWN = $4;
  }
  $M.DUSK = DUSK;
  $M.DAWN = DAWN;
  BEDTIME = (21 * 60);
  $M.BEDTIME = BEDTIME;
  FULL_MOON = ((7 * DAY) - (9 * 60));
  $M.FULL_MOON = FULL_MOON;
  FORCED = ((2 * DAY) - (9 * 60));
  $M.FORCED = FORCED;
  SUNDAY_OUT = [(10 * 60), (16 * 60)];
  $M.SUNDAY_OUT = SUNDAY_OUT;
  CITY_GROUND = new $S(["road", "pavement", "grass", "path", "flowers", "lamp", "cobbles"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["boards", "carpet", "lino", "flags", "rug", "staffdoor", "coal", "earth"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  HIGH = new $S(["counter", "shelf", "wardrobe"]);
  $M.HIGH = HIGH;
  CAGES = $d(["pen", "pen_open", "birdcage", "birdcage_open", "tank", "tank_open", "kennel", "kennel_open", "bricktank", "bricktank_open"]);
  $M.CAGES = CAGES;
  OPEN_CAGES = new $S(CAGES.values());
  $M.OPEN_CAGES = OPEN_CAGES;
  WALKABLE = $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["door", "exit", "istairs_up", "istairs_down", "studydoor_open"]));
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", $bits("|", new $S(["brick", "stucco", "timber", "stone", "glass", "roof_r", "roof_s", "roof_b", "roof_g", "tree", "hedge", "door", "bandstand", "backdoor_out"]), (($5) => {
    const $r = new $S();
    let s;
    for (const $6 of $5) {
      s = $6;
      $r.add(("sign_" + s));
    }
    return $r;
  })(["home", "sweets", "shop", "library", "police", "vet", "penny", "henders", "major", "coil"])), "inside", new $S(["wall", "window", "bookcase", "wardrobe", "studydoor", "backdoor", "flap", "chute", "letterbox", "winopen", "keyhook", "keyhook_key", "mousehole"])]);
  $M.OPAQUE = OPAQUE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  roll = (expr, rng = random) => {
    let total, sign, term, n, s, v;
    total = 0;
    for (const $7 of re.findall("([+-]?)(\\d+d\\d+|\\d+)", $n.replace($b.str(expr), " ", ""))) {
      const $8 = $u($7);
      sign = $8[0];
      term = $8[1];
      if ($in("d", term)) {
        {
          const $11 = (($9) => {
          const $r = [];
          let v;
          for (const $10 of $9) {
            v = $10;
            $r.push($b.int(v));
          }
          return $r;
        })($n.split(term, "d"));
          const $12 = $u($11);
          n = $12[0];
          s = $12[1];
        }
        v = $b.sum((() => {
          const $r = [];
          let _;
          for (let $14 = 0, $14e = n; $14 < $14e; $14 += 1) {
            _ = $14;
            $r.push(rng.randint(1, s));
          }
          return $r;
        })());
      } else {
        v = $b.int(term);
      }
      total = (total + ((sign === "-") ? -v : v));
    }
    return total;
  };
  $M.roll = roll;
  STATS = ["Pluck", "Quick", "Wits"];
  $M.STATS = STATS;
  NATURES = $d(["Loyal", ["dog", $d(["Pluck", 2]), "sticks by a friend whatever happens, and would go through a hedge backwards for them"], "Curious", ["cat", $d(["Wits", 2]), "has to know what's behind every door, and usually finds out"], "Chatty", ["bird", $d(["Wits", 1, "Pluck", 1]), "never stops talking, and remembers every word anyone ever said"], "Quiet", ["mouse", $d(["Quick", 2]), "small, still, and noticing everything; nobody ever sees them coming"]]);
  $M.NATURES = NATURES;
  ANIMALS = ["dog", "cat", "bird", "mouse"];
  $M.ANIMALS = ANIMALS;
  ANIMAL_MODS = $d(["dog", $d(["Pluck", 2]), "cat", $d(["Quick", 2]), "bird", $d(["Wits", 1]), "mouse", $d(["Quick", 3, "Pluck", -2])]);
  $M.ANIMAL_MODS = ANIMAL_MODS;
  ANIMAL_HP = $d(["dog", 12, "cat", 9, "bird", 6, "mouse", 5]);
  $M.ANIMAL_HP = ANIMAL_HP;
  ANIMAL_BITE = $d(["dog", "1d6", "cat", "1d4+1", "bird", "1d3", "mouse", "1d2"]);
  $M.ANIMAL_BITE = ANIMAL_BITE;
  KNACKS = $d(["dog", "Bark", "cat", "Pounce", "bird", "Speak", "mouse", "Hide"]);
  $M.KNACKS = KNACKS;
  KNACK_HELP = $d(["dog", "a nose for anything (E sniffs), strong enough to shove things, and a bark (F) that sends a cat up the curtains. Noisy.", "cat", "climbs counters and shelves, sees in the dark, paws open latches, carries things in its mouth, and never makes a sound.", "bird", "flies over counters and water and up to high places, carries small things, and can SPEAK (F): the only one of you who can say words a person understands.", "mouse", "squeezes through cage bars, mouseholes and letterboxes, opens any latch, and can HIDE (F). Small. Very small."]);
  $M.KNACK_HELP = KNACK_HELP;
  SIGHT = $d(["dog", 5, "cat", 8, "bird", 3, "mouse", 4, null, 6]);
  $M.SIGHT = SIGHT;
  HAIR = $d(["Black", "#1e1a18", "Brown", "#6a3e1e", "Ginger", "#c8601e", "Golden", "#e0b860", "Sandy", "#b89868", "White", "#ece4d0"]);
  $M.HAIR = HAIR;
  FEATHERS = $d(["Black", ["#6a6e78", "grey"], "Brown", ["#3a9a3a", "green"], "Ginger", ["#e06020", "orange"], "Golden", ["#f0c820", "yellow"], "Sandy", ["#3a70d0", "blue"], "White", ["#f4f4f0", "white"]]);
  $M.FEATHERS = FEATHERS;
  SKINS = ["#f4d8c0", "#f0c8a0", "#d8a878", "#b07850", "#8a5a3a", "#5a3a28"];
  $M.SKINS = SKINS;
  SKIN_NAMES = ["fair", "peach", "golden", "olive", "brown", "deep brown"];
  $M.SKIN_NAMES = SKIN_NAMES;
  SHIRTS = $d(["Red", "#c83a3a", "Blue", "#3a6ac8", "Green", "#3a9a5a", "Yellow", "#e8c030", "Purple", "#8a4ab0", "Orange", "#e07a2a", "Striped", "#e8e8f0"]);
  $M.SHIRTS = SHIRTS;
  BOY_NAMES = ["Alfie", "Charlie", "Danny", "Ed", "Freddie", "George", "Harry", "Jack", "Kit", "Leo", "Max", "Ollie", "Raj", "Sam", "Toby", "Wilf", "Joe", "Kofi", "Ned", "Ravi"];
  $M.BOY_NAMES = BOY_NAMES;
  GIRL_NAMES = ["Amy", "Bea", "Clara", "Daisy", "Ellie", "Fran", "Grace", "Hattie", "Isla", "Jess", "Kitty", "Lily", "Mo", "Nell", "Poppy", "Rosie", "Sunny", "Tess", "Viv", "Zara"];
  $M.GIRL_NAMES = GIRL_NAMES;
  SKIN = ["#f0c8a0", "#c08a60", "#8a5a3a", "#f4d8bc", "#5a3a28"];
  $M.SKIN = SKIN;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "O", ["................", "......hhh.......", ".....hhhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cwwwwc.....", "....kccccccck...", "....kcccccc.t...", ".....cccccc.t...", "....pppppppp....", "...pppppppppp...", "....pppppppp....", ".....ss..ss....."], "C", ["................", "................", "................", "................", "......hhhh......", ".....hhhhhh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....pppppp.....", ".....pp..pp.....", ".....kk..kk.....", "....sss..sss...."], "G", ["................", "................", "................", "......hhhh......", ".....hhhhhh.....", "....hykkkkyh....", "....h.ekke.h....", "....h.kkkk.h....", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", ".....kk..kk.....", ".....kk..kk.....", "....sss..sss...."], "P", ["......tttt......", ".....tttttt.....", ".....tttttt.....", "....tttttttt....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccwwccc....", "...cccccccccc...", "...cccccccccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "W", [".......t........", "......ttt.......", ".....tttt.......", "...tttttttttt...", ".....hkkkkh.....", ".....hekkeh.....", ".....hkkkkh.....", ".....cccccc.....", "....cccccccc....", "...kccccccccck..", "...kccccccccck..", "....cccccccc....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....ss....ss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a3a44", shoes = "#2a2a2a", skin = $get(SKIN, 0), tie = null, collar = null) => {
    return [shape, $d(["h", hair, "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes])];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar"]);
  $M.person = person;
  PEOPLE = $d(["witch", $K(person, null, ["W", "#1a1a1a", "#3a1a4a", "#2a1030"], {skin: "#e8e0d0", tie: "#1a1020"}), "mum", $K(person, null, ["F", "#6a3e1e", "#c86a8a", "#3a4a7a"], {skin: $get(SKIN, 0)}), "dobbs", $K(person, null, ["P", "#3a2a1a", "#1a2a5a", "#1a2a5a"], {skin: $get(SKIN, 3), tie: "#1a2050", collar: "#c0c0c8"}), "bramble", $K(person, null, ["M", "#c8c8c8", "#6a5a3a", "#4a4a3a"], {skin: $get(SKIN, 0), tie: "#2a5a3a", collar: "#e8e0d0"}), "mallow", $K(person, null, ["F", "#e8a0b8", "#f0f0f0", "#e06a9a"], {skin: $get(SKIN, 1)}), "ash", $K(person, null, ["M", "#2a1a10", "#e8f0f0", "#3a4a5a"], {skin: $get(SKIN, 2), tie: "#3a8a9a", collar: "#ffffff"}), "penny", $K(person, null, ["O", "#f0f0f4", "#a06ab0", "#5a3a6a"], {skin: $get(SKIN, 3), collar: "#f4f4f4", tie: "#c0a060"}), "henders", $K(person, null, ["F", "#c08040", "#3a8a6a", "#2a4a6a"], {skin: $get(SKIN, 0)}), "major", $K(person, null, ["M", "#e8e8e8", "#7a6a3a", "#4a3a2a"], {skin: $get(SKIN, 3), tie: "#8a1a1a", collar: "#e8e0c0"}), "coil", $K(person, null, ["M", "#1a1a1a", "#3a4a2a", "#2a2a2a"], {skin: "#d8d0b8", tie: "#6a8a2a", collar: "#2a2a2a"}), "fair", $K(person, null, ["F", "#e0c060", "#e07a9a", "#f0e0c0"], {skin: $get(SKIN, 3)})]);
  $M.PEOPLE = PEOPLE;
  ANIMAL_SHAPES = $d(["dog", ["................", "................", "................", "...........dd...", "..........dffd..", ".d........ffeff.", "..d.......ffffnn", "..dd......fff...", "...dffffffcff...", "...fffffffffff..", "...ffllllllfff..", "...fffffffffff..", "...ff.ff..ff.ff.", "...ff.ff..ff.ff.", "...dd.dd..dd.dd.", "................"], "cat", ["................", "................", "....f.....f.....", "....ff...ff.....", "....fffffff.....", "....fefffef.....", "....ffpnpff.....", ".....fffff......", ".....fflff......", "....fffllff.....", "....fffllff..f..", "...ffffllfff.f..", "...ffffffffff...", "...ffffffffff...", "....ff....ff....", "................"], "bird", ["................", "................", "........ff......", ".......fffff....", ".......ffwebb...", ".......fffbbb...", "......fffff.b...", ".....ffffff.....", ".....fflfff.....", ".....fllfff.....", ".....flldff.....", "......lddff.....", ".......kk.kk....", "......dd........", ".....dd.........", "................"], "mouse", ["................", "................", "................", "................", "................", "................", "................", ".........pp.....", "........pffp....", "........ffffff..", "......ffffffeff.", ".....fffffffffn.", "..p.fffffffffff.", ".p..ffffffffff..", "..pp.ll...ll....", "................"], "rabbit", ["................", "....ff..ff......", "....fp..fp......", "....fp..fp......", "....ffffff......", "...ffeffeff.....", "...ffffnfff.....", "....fffff.......", "...fffffffff....", "..ffffllfffff...", "..ffflllffffw...", "..fffllfffffww..", "..ffffffffff....", "...ff....ff.....", "..fff...fff.....", "................"], "snake", ["................", "................", "................", "................", "..........ddd...", ".........dffed..", ".........dfffft.", "..........dff...", "....ddddddff....", "...dffffffffd...", "..dffdddddffd...", "..dfd.....dfd...", "..dffdddddffd...", "...dffffffffd...", "....ddddddddd...", "................"], "goose", ["................", "................", "..........ww....", ".........wwew...", ".........wwwoo..", "..........ww....", "..........ww....", "..........ww....", "....wwwwwwww....", "..wwwwwwwwwww...", "...gwwwwwwwww...", "....ggwwwwww....", "......wwwww.....", ".......o..o.....", "......oo.oo.....", "................"]]);
  $M.ANIMAL_SHAPES = ANIMAL_SHAPES;
  animal_pal = $f((fur, eye = "#1a1a1a", more = new $D()) => {
    let pal;
    pal = $d(["f", fur, "d", shade(fur, 0.62), "l", shade(fur, 1.35), "e", eye, "n", "#2a1a1a", "p", "#f0a0a8", "c", "#c03030", "w", "#ffffff", "b", "#2a2a2a", "k", "#8a8a8a", "o", "#e08a20", "g", "#b8b8b8", "t", "#d02a2a"]);
    pal.update(more);
    if ((fur === "#ece4d0" || fur === "#f4f4f0" || fur === "#f0f0f0")) {
      $set(pal, "l", "#ffffff");
    }
    return pal;
  }, ["fur", "eye"], true);
  $M.animal_pal = animal_pal;
  kid_art = (k) => {
    let shape, pal;
    {
      const $15 = person((($get(k, "sex") === "M") ? "C" : "G"), $get(HAIR, $get(k, "hair")), $get(SHIRTS, $get(k, "shirt")), (($get(k, "sex") === "M") ? "#3a4a7a" : "#3a3a5a"), "#5a3a2a", $get(SKINS, $get(k, "skin")));
      const $16 = $u($15);
      shape = $16[0];
      pal = $16[1];
    }
    if (($get(k, "shirt") === "Striped")) {
      $set(pal, "c", "#e8e8f0");
      $set(pal, "w", "#c83a3a");
    }
    return [pal, $get(PERSON_SHAPES, shape)];
  };
  $M.kid_art = kid_art;
  pet_art = (k) => {
    let a, fur, pal;
    a = $get(k, "animal");
    if ((a === "bird")) {
      fur = $get($get(FEATHERS, $get(k, "hair")), 0);
      pal = $K(animal_pal, null, [fur], {l: shade(fur, 1.25), d: shade(fur, 0.6), b: (($get(k, "hair") !== "Black") ? "#2a2a2a" : "#1a1a1a")});
      if (($get(k, "hair") === "Black")) {
        $set(pal, "d", "#c02a2a");
      }
      return [pal, $get(ANIMAL_SHAPES, "bird")];
    }
    return [animal_pal($get(HAIR, $get(k, "hair"))), $get(ANIMAL_SHAPES, a)];
  };
  $M.pet_art = pet_art;
  pet_name = (k) => {
    let a, word;
    a = $get(k, "animal");
    if ((a === "bird")) {
      return an($fmt1("%s parrot", $get($get(FEATHERS, $get(k, "hair")), 1)));
    }
    word = $get($d(["Black", "black", "Brown", "brown", "Ginger", "ginger", "Golden", "golden", "Sandy", "sandy", "White", "white"]), $get(k, "hair"));
    return an($fmt("%s %s", [word, $get($d(["dog", "terrier", "cat", "cat", "mouse", "mouse"]), a)]));
  };
  $M.pet_name = pet_name;
  ANIMAL_ART = $d(["tommy", ["dog", animal_pal("#c8a070")], "lucy", ["rabbit", animal_pal("#a89888")], "biscuit", ["cat", animal_pal("#d8a050")], "oldtom", ["cat", animal_pal("#c06a2a", "#e0c020")], "malkin", ["cat", $K(animal_pal, null, ["#1e1a22", "#f0e030"], {l: "#2a2630", p: "#3a2a3a"})], "monty", ["snake", $K(animal_pal, null, ["#a08a3a", "#e0c020"], {d: "#4a3a1a"})], "goose", ["goose", animal_pal("#ffffff")]]);
  $M.ANIMAL_ART = ANIMAL_ART;
  ART = $d(["key", [$d(["y", "#e0b830", "d", "#9a7a20"]), ["................", "................", "................", "................", "................", "................", "....yyy.........", "...y...y........", "...y...yyyyyyyy.", "...y...y...d.d..", "....yyy.........", "................", "................", "................", "................", "................"]], "wand", [$d(["b", "#2a1a10", "w", "#f4f0ff", "s", "#c0a0ff"]), ["................", "................", "..............s.", ".............sws", "............b.s.", "...........b....", "..........b.....", ".........b......", "........b.......", ".......b........", "......b.........", ".....b..........", "....b...........", "................", "................", "................"]], "hit", [$d(["y", "#fff080", "o", "#f0a020"]), ["................", "................", "................", ".......y........", "...y...y...y....", "....y..o..y.....", ".....yoooy......", "..yyyoooooyyy...", ".....yoooy......", "....y..o..y.....", "...y...y...y....", ".......y........", "................", "................", "................", "................"]], "sparkle", [$d(["y", "#e0c0ff", "w", "#ffffff"]), ["................", ".......y........", ".......y........", "......yyy.......", "..yyyyywyyyyy...", "......yyy.......", ".......y........", ".......y....y...", "...........yyy..", "..y.........y...", ".yyy............", "..y.............", "................", "................", "................", "................"]], "zzz", [$d(["w", "#d8e0ff"]), ["................", "..........wwww..", "............w...", "...........w....", "..........wwww..", "......www.......", ".......w........", "......www.......", "...ww...........", "....w...........", "...ww...........", "................", "................", "................", "................", "................"]], "note", [$d(["w", "#f8f8f8"]), ["................", "........wwww....", "........w..w....", "........w..w....", "........w..w....", "........w..w....", "........w..w....", "......www.www...", ".....wwww.www...", "......ww...ww...", "................", "................", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FX = new $S(["hit", "sparkle", "zzz", "note"]);
  $M.FX = FX;
  grass = (rng, base = "#5a9a4a") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.85), shade(base, 1.12), "#6aaa52"], 0.4);
    return g;
  };
  $M.grass = grass;
  gravel = (rng, base = "#a8a49c") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.92), shade(base, 1.06)], 0.35);
    return g;
  };
  $M.gravel = gravel;
  papered = (rng, base, stripe, dado = "#5a3a2a") => {
    let g, x;
    g = grid_of(base);
    for (let $17 = 0, $17e = 16; $17 < $17e; $17 += 4) {
      x = $17;
      rect(g, x, 0, x, 11, stripe);
    }
    rect(g, 0, 12, 15, 12, shade(dado, 1.3));
    rect(g, 0, 13, 15, 15, dado);
    return g;
  };
  $M.papered = papered;
  straw = (rng) => {
    let g;
    g = grid_of("#d8b860");
    speckle(g, rng, ["#c0a048", "#e8cc78", "#b08a38"], 0.5);
    return g;
  };
  $M.straw = straw;
  bars = (g, colour = "#8a8a92") => {
    let x;
    rect(g, 0, 0, 15, 0, colour);
    rect(g, 0, 15, 15, 15, colour);
    for (let $18 = 0, $18e = 16; $18 < $18e; $18 += 3) {
      x = $18;
      rect(g, x, 0, x, 15, colour);
    }
    return g;
  };
  $M.bars = bars;
  critter = (g, x, y, fur, w = 3, h = 2, eye = "#1a1a1a") => {
    rect(g, x, y, ($add(x, w) - 1), ($add(y, h) - 1), fur);
    $set($get(g, y), ($add(x, w) - 1), eye);
    return null;
  };
  $M.critter = critter;
  SIGNS = $d(["home", ["#3a6a3a", "house"], "sweets", ["#e06a9a", "lolly"], "shop", ["#3a1a4a", "paw"], "library", ["#2a4a6a", "book"], "police", ["#1a2a5a", "lamp"], "vet", ["#e8f0f0", "cross"], "penny", ["#a06ab0", "rose"], "henders", ["#3a8a6a", "house"], "major", ["#6a5a2a", "star"], "coil", ["#3a4a2a", "coil"]]);
  $M.SIGNS = SIGNS;
  draw_sign = (sid) => {
    let bg, glyph, g, ink, cx, cy, i, x, y;
    {
      const $19 = $get(SIGNS, sid);
      const $20 = $u($19);
      bg = $20[0];
      glyph = $20[1];
    }
    g = draw_terrain("brick");
    rect(g, 1, 2, 14, 13, "#2a2a2a");
    rect(g, 2, 3, 13, 12, bg);
    ink = ((bg === "#e8f0f0") ? "#1a1a1a" : "#f4f0e0");
    if ((glyph === "paw")) {
      disc(g, 7.5, 9, 2.4, "#e0c0ff");
      for (const $21 of [[4.5, 5.5], [7, 4.5], [9, 4.5], [11, 5.5]]) {
        const $22 = $u($21);
        cx = $22[0];
        cy = $22[1];
        disc(g, cx, cy, 1, "#e0c0ff");
      }
    } else if ((glyph === "house")) {
      for (let $23 = 0, $23e = 4; $23 < $23e; $23 += 1) {
        i = $23;
        rect(g, (7 - i), (4 + i), (8 + i), (4 + i), ink);
      }
      rect(g, 5, 8, 10, 11, ink);
      rect(g, 7, 9, 8, 11, bg);
    } else if ((glyph === "lolly")) {
      disc(g, 7.5, 6.5, 3, "#f8f0a0");
      disc(g, 7.5, 6.5, 1.5, "#40a0e0");
      rect(g, 7, 9, 8, 12, ink);
    } else if ((glyph === "book")) {
      rect(g, 4, 5, 11, 10, "#f0ecd8");
      rect(g, 7, 5, 8, 10, "#8a6a3a");
    } else if ((glyph === "lamp")) {
      rect(g, 6, 4, 9, 9, "#4080e0");
      rect(g, 7, 10, 8, 11, ink);
    } else if ((glyph === "cross")) {
      rect(g, 6, 4, 9, 11, "#d02a2a");
      rect(g, 4, 6, 11, 9, "#d02a2a");
    } else if ((glyph === "rose")) {
      disc(g, 7.5, 7, 3, "#e03060");
      disc(g, 7.5, 7, 1.3, "#a01a3a");
      rect(g, 7, 10, 8, 12, "#3a8a3a");
    } else if ((glyph === "star")) {
      for (const $24 of [[7, 4], [8, 4], [6, 6], [7, 6], [8, 6], [9, 6], [4, 6], [11, 6], [7, 8], [8, 8], [5, 10], [10, 10], [6, 9], [9, 9], [5, 7], [10, 7]]) {
        const $25 = $u($24);
        x = $25[0];
        y = $25[1];
        $set($get(g, y), x, "#f0d040");
      }
    } else if ((glyph === "coil")) {
      for (const $26 of [[5, 5], [6, 4], [7, 4], [8, 4], [9, 5], [10, 6], [9, 7], [8, 8], [7, 8], [6, 9], [5, 10], [6, 11], [7, 11], [8, 11], [9, 11], [10, 10]]) {
        const $27 = $u($26);
        x = $27[0];
        y = $27[1];
        $set($get(g, y), x, "#c0c040");
      }
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  draw_terrain = (name, frame = 0) => {
    let rng, g, _, y, x, i, shelf, cx, fx, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ((name === "road")) {
      return gravel(rng, "#5a5a5e");
    }
    if ((name === "pavement")) {
      g = gravel(rng, "#c8c4bc");
      rect(g, 0, 7, 15, 7, "#a8a49c");
      rect(g, 7, 0, 7, 15, "#a8a49c");
      return g;
    }
    if ((name === "cobbles")) {
      return stone_blocks(rng, "#9a948a", "#6a6660", 4, 4);
    }
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "path")) {
      g = grid_of("#d8c098");
      speckle(g, rng, ["#c8b088", "#e4d0a8"], 0.4);
      return g;
    }
    if ((name === "earth")) {
      g = grid_of("#7a5a3a");
      speckle(g, rng, ["#6a4a2a", "#8a6a4a", "#5a9a4a"], 0.35);
      return g;
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $28 = 0, $28e = 7; $28 < $28e; $28 += 1) {
        _ = $28;
        { const $29 = rng.randrange(1, 15), $30 = rng.randrange(1, 15);
          x = $29;
          y = $30;
        }
        c = rng.choice(["#f0d040", "#f06a8a", "#f4f4f4", "#a080e0"]);
        $set($get(g, y), x, c);
        if (($T(frame) && (x < 15))) {
          $set($get(g, y), (x + 1), shade(c, 0.8));
        }
      }
      return g;
    }
    if ((name === "tree")) {
      g = grass(rng);
      rect(g, 6, 10, 9, 15, "#6a4a2a");
      disc(g, 7.5, 6, 6, "#3a7a3a");
      disc(g, 5.5, 5, 3, "#4a8a4a");
      return g;
    }
    if ((name === "hedge")) {
      g = grid_of("#3a6a32");
      speckle(g, rng, ["#4a7a3a", "#2a5a2a", "#5a8a42"], 0.6);
      return g;
    }
    if ((name === "water")) {
      g = grid_of("#3a6aa0");
      for (let $31 = (1 + frame), $31e = 16; $31 < $31e; $31 += 4) {
        y = $31;
        for (let $32 = $mod($mul(y, 3), 5), $32e = 16; $32 < $32e; $32 += 6) {
          x = $32;
          rect(g, x, y, (x + 2), y, "#6a9ad0");
        }
      }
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
    if ((name === "bandstand")) {
      g = grid_of("#3a6a4a");
      rect(g, 0, 0, 15, 3, "#c84a3a");
      for (let $33 = 0, $33e = 16; $33 < $33e; $33 += 4) {
        x = $33;
        rect(g, x, 0, (x + 1), 3, "#f0e8d8");
      }
      rect(g, 1, 4, 2, 15, "#f0e8d8");
      rect(g, 13, 4, 14, 15, "#f0e8d8");
      rect(g, 3, 13, 12, 15, "#8a6a4a");
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("pavement");
      rect(g, 7, 4, 8, 15, "#3a3a3a");
      disc(g, 7.5, 3, 2.5, ($T(frame) ? "#f8f0a0" : "#f0e080"));
      return g;
    }
    if ((name === "brick")) {
      return stone_blocks(rng, "#8a4a3a", "#5a3028", 5, 3);
    }
    if ((name === "stone")) {
      return stone_blocks(rng, "#a09a8a", "#6a665e", 6, 4);
    }
    if ((name === "stucco")) {
      g = grid_of("#e8dcc0");
      speckle(g, rng, ["#dcd0b4", "#f0e4c8"], 0.4);
      return g;
    }
    if ((name === "timber")) {
      g = grid_of("#ece0c4");
      for (const $34 of [0, 7, 15]) {
        x = $34;
        rect(g, x, 0, x, 15, "#4a3020");
      }
      rect(g, 0, 0, 15, 1, "#4a3020");
      for (let $35 = 0, $35e = 7; $35 < $35e; $35 += 1) {
        i = $35;
        $set($get(g, (((2 + (i * 2)) < 16) ? (2 + (i * 2)) : 15)), i, "#4a3020");
      }
      return g;
    }
    if ($n.startswith(name, "roof_")) {
      return roof(rng, $get($d(["roof_r", "#a04a3a", "roof_s", "#5a6070", "roof_b", "#7a5a3a", "roof_g", "#4a6a4a"]), name));
    }
    if ((name === "glass")) {
      g = grid_of("#4a3a2a");
      rect(g, 1, 1, 14, 14, (!$T(frame) ? "#7ab0d8" : "#8ac0e0"));
      rect(g, 7, 1, 8, 14, "#4a3a2a");
      for (let $36 = 0, $36e = 4; $36 < $36e; $36 += 1) {
        i = $36;
        $set($get(g, (3 + i)), (3 + i), "#d8f0ff");
      }
      return g;
    }
    if ((name === "door" || name === "backdoor_out")) {
      g = grid_of("#5a3a1a");
      rect(g, 2, 0, 13, 15, ((name === "door") ? "#7a4a2a" : "#4a3a4a"));
      if ((name === "door")) {
        rect(g, 4, 2, 11, 7, "#7ab0d8");
      } else {
        rect(g, 5, 10, 10, 14, "#2a1a2a");
      }
      $set($get(g, 9), 11, "#f0d040");
      return g;
    }
    if ((name === "boards")) {
      return planks(rng, "#b88a5a", "#8a6038");
    }
    if ((name === "carpet")) {
      g = grid_of("#7a3a4a");
      speckle(g, rng, ["#6a2a3a", "#8a4a5a"], 0.3);
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#a04a3a");
      rect(g, 1, 1, 14, 14, "#c0703a");
      rect(g, 3, 3, 12, 12, "#a04a3a");
      return g;
    }
    if ((name === "lino")) {
      g = grid_of("#c8ccc4");
      for (let $37 = 0, $37e = 16; $37 < $37e; $37 += 4) {
        y = $37;
        rect(g, 0, y, 15, y, "#b0b4ac");
      }
      return g;
    }
    if ((name === "flags")) {
      return stone_blocks(rng, "#6a665e", "#4a4640", 8, 8);
    }
    if ((name === "wall")) {
      return papered(rng, "#d8c8a8", "#c8b898", "#5a3a2a");
    }
    if ((name === "window")) {
      g = papered(rng, "#d8c8a8", "#c8b898", "#5a3a2a");
      rect(g, 2, 1, 13, 10, "#f4f4f4");
      rect(g, 3, 2, 12, 9, "#8ac0e8");
      rect(g, 7, 2, 8, 9, "#f4f4f4");
      return g;
    }
    if ((name === "exit")) {
      g = draw_terrain("boards");
      rect(g, 2, 0, 13, 15, "#7a4a2a");
      rect(g, 4, 2, 11, 8, "#8ac0e8");
      return g;
    }
    if ((name === "counter")) {
      g = grid_of("#6a3a2a");
      rect(g, 0, 0, 15, 4, "#c8b090");
      rect(g, 0, 5, 15, 5, "#4a2a1a");
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng, ["#e0c060", "#f4f4f4", "#a06a3a", "#c04030", "#5a8a3a", "#8a6ac0"]);
    }
    if ((name === "bookcase")) {
      return bookshelf(rng);
    }
    if ((name === "sweetjars")) {
      g = bookshelf(rng, ["#4a3020"]);
      for (const $38 of [1, 6, 11]) {
        shelf = $38;
        for (const $39 of [1, 6, 11]) {
          x = $39;
          c = rng.choice(["#f06a8a", "#f0d040", "#60c0f0", "#a0e060", "#f0a040"]);
          rect(g, x, shelf, (x + 3), (shelf + 3), "#e8f0f4");
          rect(g, (x + 1), (shelf + 1), (x + 2), (shelf + 3), c);
        }
      }
      return g;
    }
    if ((name === "bed")) {
      g = draw_terrain("carpet");
      rect(g, 1, 1, 14, 14, "#f4f4f4");
      rect(g, 1, 6, 14, 14, "#6a8ac0");
      rect(g, 2, 2, 7, 4, "#ffffff");
      return g;
    }
    if ((name === "bed_witch")) {
      g = draw_terrain("carpet");
      rect(g, 0, 1, 15, 14, "#2a1a30");
      rect(g, 0, 7, 15, 14, "#4a2a5a");
      rect(g, 1, 2, 6, 6, "#e8e0d0");
      rect(g, 2, 3, 5, 5, "#d8d0c0");
      rect(g, 1, 2, 2, 4, "#1a1a1a");
      if ($T(frame)) {
        {
          const $40 = "#d8e0ff";
          $set($get(g, 1), 9, $40);
          $set($get(g, 1), 10, $40);
          $set($get(g, 1), 11, $40);
        }
        $set($get(g, 0), 11, "#d8e0ff");
      }
      return g;
    }
    if ((name === "table")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 12, "#8a5a3a");
      rect(g, 2, 4, 13, 11, "#a06a40");
      return g;
    }
    if ((name === "chair")) {
      g = draw_terrain("boards");
      rect(g, 4, 3, 11, 5, "#6a3a1a");
      rect(g, 4, 6, 11, 11, "#8a5a2a");
      return g;
    }
    if ((name === "armchair")) {
      g = draw_terrain("carpet");
      rect(g, 2, 2, 13, 14, "#8a3a3a");
      rect(g, 4, 6, 11, 12, "#a04a4a");
      return g;
    }
    if ((name === "range")) {
      g = grid_of("#2a2a2e");
      rect(g, 1, 1, 14, 14, "#3a3a40");
      for (const $41 of [4.5, 11]) {
        cx = $41;
        disc(g, cx, 4.5, 2.5, "#1a1a1a");
      }
      rect(g, 2, 9, 13, 13, "#c8a040");
      return g;
    }
    if ((name === "sink")) {
      g = grid_of("#c8ccd4");
      rect(g, 2, 4, 13, 12, "#8a9aa8");
      rect(g, 7, 1, 8, 4, "#a0a4ac");
      return g;
    }
    if ((name === "plant")) {
      g = draw_terrain("boards");
      rect(g, 5, 10, 10, 15, "#a0603a");
      disc(g, 7.5, 6, 4.5, "#3a8a3a");
      disc(g, 6, 5, 2, "#5aaa4a");
      return g;
    }
    if ((name === "desk")) {
      g = draw_terrain("boards");
      rect(g, 0, 3, 15, 10, "#6a4a2a");
      rect(g, 3, 4, 7, 7, "#f0ecd8");
      rect(g, 10, 4, 12, 8, "#2a2a2a");
      return g;
    }
    if ((name === "fireplace")) {
      g = stone_blocks(rng, "#8a7a6a", "#5a4a3a", 5, 3);
      rect(g, 3, 6, 12, 15, "#1a1010");
      disc(g, 7.5, 13, 3, ($T(frame) ? "#f08020" : "#e06010"));
      disc(g, 7.5, 13.5, 1.5, "#f8d040");
      return g;
    }
    if ((name === "tv")) {
      g = draw_terrain("carpet");
      rect(g, 1, 2, 14, 12, "#3a2a1a");
      rect(g, 3, 4, 12, 10, ($T(frame) ? "#a0c0b0" : "#90b8a8"));
      return g;
    }
    if ((name === "noticeboard")) {
      g = draw_terrain("wall");
      rect(g, 1, 1, 14, 11, "#a07a4a");
      for (const $42 of [[2, 2], [8, 2], [5, 6]]) {
        const $43 = $u($42);
        x = $43[0];
        y = $43[1];
        rect(g, x, y, (x + 5), (y + 4), "#f4f0e0");
        rect(g, (x + 2), (y + 1), (x + 3), (y + 2), "#3a3a3a");
      }
      return g;
    }
    if ((name === "vettable")) {
      g = draw_terrain("lino");
      rect(g, 1, 3, 14, 12, "#c8ccd4");
      rect(g, 2, 4, 13, 11, "#e8ecf0");
      return g;
    }
    if ((name === "pen" || name === "pen_open" || name === "pen_kittens")) {
      g = straw(rng);
      if ((name === "pen_kittens")) {
        critter(g, 3, 9, "#d8a050");
        critter(g, 8, 11, "#4a4a4a");
        critter(g, 10, 6, "#f0f0f0");
      }
      if ((name !== "pen_open")) {
        bars(g);
      } else {
        rect(g, 0, 0, 15, 0, "#8a8a92");
        rect(g, 0, 0, 0, 15, "#8a8a92");
      }
      return g;
    }
    if ((name === "birdcage" || name === "birdcage_open" || name === "birdcage_budgie")) {
      g = draw_terrain("boards");
      rect(g, 2, 13, 13, 15, "#5a4a3a");
      for (let $44 = 2, $44e = 14; $44 < $44e; $44 += 2) {
        x = $44;
        rect(g, x, (2 + Math.floor(Math.abs((x - 7)) / 3)), x, 13, "#c0a040");
      }
      rect(g, 7, 0, 8, 2, "#c0a040");
      if ((name === "birdcage_budgie")) {
        rect(g, 6, 7, 9, 10, "#60c060");
        $set($get(g, 7), 9, "#f0e040");
      }
      if ((name === "birdcage_open")) {
        rect(g, 5, 7, 10, 12, $get($get(draw_terrain("boards"), 9), 8));
      }
      return g;
    }
    if ((name === "tank" || name === "tank_open" || name === "tank_hamsters")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 14, "#a8c8d0");
      rect(g, 2, 9, 13, 13, "#d8b860");
      if ((name === "tank_hamsters")) {
        critter(g, 3, 10, "#d8a060");
        critter(g, 9, 11, "#e8c890");
      }
      if ((name !== "tank_open")) {
        rect(g, 1, 3, 14, 3, "#6a6a72");
        for (let $45 = 1, $45e = 15; $45 < $45e; $45 += 2) {
          x = $45;
          $set($get(g, 2), x, "#6a6a72");
        }
      }
      return g;
    }
    if ((name === "feeder")) {
      g = draw_terrain("tank");
      for (const $46 of [[3, 10], [8, 11], [6, 9], [10, 10]]) {
        const $47 = $u($46);
        x = $47[0];
        y = $47[1];
        critter(g, x, y, "#f4f4f4", 2, 1, "#e04050");
      }
      return g;
    }
    if ((name === "fishtank")) {
      g = draw_terrain("boards");
      rect(g, 1, 2, 14, 14, "#3a7ab0");
      rect(g, 1, 12, 14, 14, "#c8b060");
      fx = (5 + $mul(frame, 4));
      rect(g, fx, 6, (fx + 3), 8, "#f08020");
      $set($get(g, 7), (((fx + 4) < 15) ? (fx + 4) : 14), "#f08020");
      {
        const $48 = "#c0e0f8";
        $set($get(g, (3 + frame)), 3, $48);
        $set($get(g, (5 - frame)), 4, $48);
      }
      return g;
    }
    if ((name === "keyhook" || name === "keyhook_key")) {
      g = draw_terrain("wall");
      rect(g, 6, 3, 9, 4, "#6a6a72");
      rect(g, 7, 5, 7, 6, "#6a6a72");
      if ((name === "keyhook_key")) {
        rect(g, 6, 7, 8, 9, "#e0b830");
        rect(g, 7, 10, 7, 13, "#e0b830");
        {
          const $49 = "#e0b830";
          $set($get(g, 12), 8, $49);
          $set($get(g, 13), 8, $49);
        }
      }
      return g;
    }
    if ((name === "coal")) {
      g = grid_of("#2a2a2e");
      speckle(g, rng, ["#1a1a1e", "#3a3a40", "#4a4a50"], 0.6);
      return g;
    }
    if ((name === "mousehole")) {
      g = draw_terrain("wall");
      disc(g, 7.5, 15, 3.5, "#1a1010");
      return g;
    }
    if ((name === "backdoor")) {
      g = draw_terrain("wall");
      rect(g, 2, 0, 13, 15, "#4a3a4a");
      rect(g, 5, 10, 10, 15, "#2a1a2a");
      $set($get(g, 7), 11, "#c0c0c8");
      return g;
    }
    if ((name === "staffdoor")) {
      g = draw_terrain("boards");
      rect(g, 0, 0, 1, 15, "#5a3a2a");
      rect(g, 14, 0, 15, 15, "#5a3a2a");
      return g;
    }
    if ((name === "studydoor" || name === "studydoor_open")) {
      g = draw_terrain("boards");
      if ((name === "studydoor")) {
        rect(g, 1, 0, 14, 15, "#3a2a3a");
        rect(g, 3, 2, 12, 13, "#4a3a4a");
        disc(g, 11, 8, 1.2, "#c0a040");
        rect(g, 10, 9, 11, 10, "#1a1a1a");
      } else {
        rect(g, 0, 0, 1, 15, "#3a2a3a");
        rect(g, 14, 0, 15, 15, "#3a2a3a");
      }
      return g;
    }
    if ((name === "lectern")) {
      g = draw_terrain("boards");
      rect(g, 6, 8, 9, 15, "#4a2a1a");
      rect(g, 2, 2, 13, 8, "#3a1a10");
      rect(g, 3, 3, 7, 7, "#e8dcc0");
      rect(g, 8, 3, 12, 7, "#e8dcc0");
      {
        const $50 = "#7a2a8a";
        $set($get(g, 4), 4, $50);
        $set($get(g, 5), 5, $50);
        $set($get(g, 4), 10, $50);
        $set($get(g, 6), 9, $50);
      }
      return g;
    }
    if ((name === "cauldron")) {
      g = draw_terrain("flags");
      disc(g, 7.5, 9, 6, "#1a1a1a");
      disc(g, 7.5, 7.5, 4.5, ($T(frame) ? "#4ac04a" : "#3aa03a"));
      {
        const $51 = "#a0f0a0";
        $set($get(g, (5 + frame)), 6, $51);
        $set($get(g, (6 - frame)), 9, $51);
      }
      return g;
    }
    if ((name === "istairs_up" || name === "istairs_down")) {
      g = draw_terrain("boards");
      for (let $52 = 0, $52e = 4; $52 < $52e; $52 += 1) {
        i = $52;
        c = ((name === "istairs_up") ? shade("#8a6038", (1 + (i * 0.12))) : shade("#8a6038", (1 - (i * 0.15))));
        rect(g, (1 + i), (1 + (i * 4)), (14 - i), (3 + (i * 4)), c);
      }
      return g;
    }
    if ((name === "nightstand" || name === "nightstand_wand")) {
      g = draw_terrain("carpet");
      rect(g, 2, 3, 13, 14, "#4a2a1a");
      rect(g, 3, 4, 12, 6, "#5a3a2a");
      disc(g, 10, 2, 1.5, "#f0e8a0");
      if ((name === "nightstand_wand")) {
        for (let $53 = 0, $53e = 8; $53 < $53e; $53 += 1) {
          i = $53;
          $set($get(g, (11 - Math.floor(i / 2))), (3 + i), "#2a1a10");
        }
        $set($get(g, 7), 11, "#f4f0ff");
      }
      return g;
    }
    if ((name === "wardrobe")) {
      g = grid_of("#3a2a1a");
      rect(g, 1, 0, 14, 15, "#5a3a2a");
      rect(g, 7, 0, 8, 15, "#3a2a1a");
      {
        const $54 = "#c0a040";
        $set($get(g, 8), 6, $54);
        $set($get(g, 8), 9, $54);
      }
      return g;
    }
    if ((name === "kennel" || name === "kennel_open")) {
      g = draw_terrain("earth");
      rect(g, 1, 4, 14, 15, "#8a5a2a");
      for (let $55 = 0, $55e = 4; $55 < $55e; $55 += 1) {
        i = $55;
        rect(g, (4 - i), i, (11 + i), i, "#a04a3a");
      }
      rect(g, 5, 8, 10, 15, "#1a1010");
      if ((name === "kennel")) {
        rect(g, 0, 13, 15, 13, "#8a8a92");
        for (let $56 = 1, $56e = 16; $56 < $56e; $56 += 3) {
          x = $56;
          rect(g, x, 9, x, 15, "#8a8a92");
        }
      }
      return g;
    }
    if ((name === "hutch")) {
      g = draw_terrain("earth");
      rect(g, 1, 3, 14, 13, "#a07a4a");
      rect(g, 3, 5, 12, 11, "#d8b860");
      for (let $57 = 3, $57e = 13; $57 < $57e; $57 += 2) {
        x = $57;
        rect(g, x, 5, x, 11, "#8a8a92");
      }
      return g;
    }
    if ((name === "bricktank" || name === "bricktank_open")) {
      g = draw_terrain("flags");
      rect(g, 1, 4, 14, 14, "#a8c0c4");
      rect(g, 2, 11, 13, 13, "#8a7a5a");
      rect(g, 1, 4, 14, 4, "#5a5a62");
      if ((name === "bricktank")) {
        rect(g, 4, 1, 11, 3, "#a04a3a");
        rect(g, 4, 2, 11, 2, "#7a3a2a");
      }
      return g;
    }
    if ((name === "vivarium")) {
      g = grid_of("#2a2a20");
      rect(g, 1, 2, 14, 14, ($T(frame) ? "#4a6a3a" : "#3a5a2a"));
      rect(g, 2, 10, 13, 13, "#7a5a3a");
      disc(g, 7.5, 3, 1.5, "#f0a040");
      return g;
    }
    if ((name === "flap")) {
      g = draw_terrain("wall");
      rect(g, 4, 9, 11, 15, "#3a3a40");
      rect(g, 5, 10, 10, 15, "#6a6a72");
      return g;
    }
    if ((name === "chute")) {
      g = draw_terrain("wall");
      rect(g, 3, 6, 12, 13, "#1a1a1a");
      rect(g, 3, 6, 12, 6, "#5a5a5e");
      return g;
    }
    if ((name === "letterbox")) {
      g = draw_terrain("wall");
      rect(g, 2, 0, 13, 15, "#7a4a2a");
      rect(g, 5, 7, 10, 8, "#c0a040");
      rect(g, 6, 7, 9, 7, "#1a1a1a");
      return g;
    }
    if ((name === "winopen")) {
      g = draw_terrain("wall");
      rect(g, 2, 1, 13, 10, "#f4f4f4");
      rect(g, 3, 2, 12, 9, "#1a2a4a");
      rect(g, 3, 2, 5, 9, "#f4f4f4");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add(["road", "pavement", "cobbles", "grass", "path", "earth", "flowers", "tree", "hedge", "water", "bench", "bandstand", "lamp", "brick", "stone", "stucco", "timber", "roof_r", "roof_s", "roof_b", "roof_g", "glass", "door", "backdoor_out", "boards", "carpet", "rug", "lino", "flags", "wall", "window", "exit", "counter", "shelf", "bookcase", "sweetjars", "bed", "bed_witch", "table", "chair", "armchair", "range", "sink", "plant", "desk", "fireplace", "tv", "noticeboard", "vettable", "pen", "pen_open", "pen_kittens", "birdcage", "birdcage_open", "birdcage_budgie", "tank", "tank_open", "tank_hamsters", "feeder", "fishtank", "keyhook", "keyhook_key", "coal", "mousehole", "backdoor", "staffdoor", "studydoor", "studydoor_open", "lectern", "cauldron", "istairs_up", "istairs_down", "nightstand", "nightstand_wand", "wardrobe", "kennel", "kennel_open", "hutch", "bricktank", "bricktank_open", "vivarium", "flap", "chute", "letterbox", "winopen"], (($58) => {
    const $r = [];
    let s;
    for (const $59 of $58) {
      s = $59;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SIGNS));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["flowers", "water", "lamp", "glass", "fishtank", "cauldron", "bed_witch", "fireplace", "tv", "vivarium"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, px;
    tiles = $d([]);
    for (const $60 of TERRAIN) {
      name = $60;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $61 of PEOPLE.items()) {
      const $62 = $u($61);
      name = $62[0];
      const $63 = $u($62[1]);
      shape = $63[0];
      pal = $63[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $64 of ANIMAL_ART.items()) {
      const $65 = $u($64);
      name = $65[0];
      const $66 = $u($65[1]);
      shape = $66[0];
      pal = $66[1];
      $set(sprites, name, art_pixels(pal, $get(ANIMAL_SHAPES, shape)));
    }
    for (const $67 of ART.items()) {
      const $68 = $u($67);
      name = $68[0];
      const $69 = $u($68[1]);
      pal = $69[0];
      rows = $69[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    for (const $70 of sprites.items()) {
      const $71 = $u($70);
      name = $71[0];
      px = $71[1];
      $set(tiles, name, px);
      SPRITES.add(name);
      if (($in(name, FX) || (name === "key" || name === "wand"))) {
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
      { const $72 = kind, $73 = key, $74 = grid, $75 = name;
        self.kind = $72;
        self.key = $73;
        self.grid = $74;
        self.name = $75;
      }
      { const $76 = $b.len(grid), $77 = $b.len($get(grid, 0));
        self.h = $76;
        self.w = $77;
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
      self.entries = $d([]);
      self.cages = [];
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
      for (const $78 of self.mobs) {
        m = $78;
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
      { const $79 = tile, $80 = name, $81 = x, $82 = y;
        self.tile = $79;
        self.name = $80;
        self.x = $81;
        self.y = $82;
      }
      self.kind = null;
      self.hostile = false;
      self.hp = 1;
      self.boss = false;
      self.aware = false;
      self.title = name;
      self.role = null;
      self.kid = null;
      { const $83 = $d([]), $84 = "";
        self.talk = $83;
        self.greet = $84;
      }
      self.known = false;
      self.roam = null;
      self.home = null;
      self.ally = false;
      self.night_owl = false;
      self.scared = 0;
      self.slow = false;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  Foe = $class("Foe", null, {
    __init__: $f(function (name, tile, hp, dmg, sight, slow = false) {
      const self = this;
      { const $85 = name, $86 = tile, $87 = hp, $88 = dmg;
        self.name = $85;
        self.tile = $86;
        self.hp = $87;
        self.dmg = $88;
      }
      { const $89 = sight, $90 = slow;
        self.sight = $89;
        self.slow = $90;
      }
      return null;
    }, ["name", "tile", "hp", "dmg", "sight", "slow"]),
  });
  $M.Foe = Foe;
  FOES = $d(["malkin", Foe("Malkin", "malkin", 10, "1d4", 6), "monty", $K(Foe, null, ["Monty", "monty", 14, "1d6", 5], {slow: true}), "goose", Foe("the goose", "goose", 6, "1d3", 3)]);
  $M.FOES = FOES;
  make_foe = (kind, x, y) => {
    let f, m;
    f = $get(FOES, kind);
    m = Mob(f.tile, f.name, x, y);
    m.kind = kind;
    m.hostile = true;
    m.hp = f.hp;
    m.boss = (kind !== "goose");
    m.slow = f.slow;
    return m;
  };
  $M.make_foe = make_foe;
  { const $91 = 44, $92 = 30;
    CITY_W = $91;
    CITY_H = $92;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  SITES = $d(["home", ["your house", 2, 7, "N", "stucco", "roof_r"], "sweets", ["Mallow's Sweet Shop", 9, 14, "N", "brick", "roof_s"], "shop", ["Thistlewick's Pet Emporium", 17, 26, "N", "timber", "roof_b"], "library", ["Little Hollow Library", 29, 34, "N", "stone", "roof_s"], "police", ["the police house", 36, 41, "N", "brick", "roof_s"], "vet", ["the vet's", 2, 7, "S", "stucco", "roof_g"], "penny", ["Rose Cottage, Mrs. Pennywhistle's", 9, 14, "S", "stucco", "roof_b"], "henders", ["the Hendersons' house", 16, 22, "S", "brick", "roof_r"], "major", ["Major Pike's house", 24, 30, "S", "stone", "roof_s"], "coil", ["Mr. Coil's house", 32, 38, "S", "timber", "roof_g"]]);
  $M.SITES = SITES;
  ALLEY_Y = 2;
  $M.ALLEY_Y = ALLEY_Y;
  { const $93 = 3, $94 = 10;
    NORTH_BACK = $93;
    NORTH_FRONT = $94;
  }
  $M.NORTH_BACK = NORTH_BACK;
  $M.NORTH_FRONT = NORTH_FRONT;
  { const $95 = 11, $96 = [12, 13], $97 = 14;
    NORTH_WALK = $95;
    ROAD = $96;
    SOUTH_WALK = $97;
  }
  $M.NORTH_WALK = NORTH_WALK;
  $M.ROAD = ROAD;
  $M.SOUTH_WALK = SOUTH_WALK;
  { const $98 = 15, $99 = 20;
    SOUTH_FRONT = $98;
    SOUTH_BACK = $99;
  }
  $M.SOUTH_FRONT = SOUTH_FRONT;
  $M.SOUTH_BACK = SOUTH_BACK;
  LANE_Y = 21;
  $M.LANE_Y = LANE_Y;
  BACKDOOR = [21, 3];
  $M.BACKDOOR = BACKDOOR;
  BANDSTAND = [[32, 23], [33, 23], [32, 24], [33, 24]];
  $M.BANDSTAND = BANDSTAND;
  DEN = [32, 25];
  $M.DEN = DEN;
  POND = [20, 25];
  $M.POND = POND;
  BENCH = [10, 23];
  $M.BENCH = BENCH;
  TOM_SPOT = [12, 2];
  $M.TOM_SPOT = TOM_SPOT;
  make_city = (world) => {
    let g, rng, x, y, area, sid, name, x0, x1, side, wall, rf, dx, ys, front, back, r;
    g = blank(CITY_W, CITY_H, "grass");
    rng = random.Random($get(world, "seed"));
    for (let $100 = 0, $100e = CITY_W; $100 < $100e; $100 += 1) {
      x = $100;
      $set($get(g, 0), x, ($T($mod(x, 3)) ? "tree" : "hedge"));
      $set($get(g, 1), x, "hedge");
      $set($get(g, ALLEY_Y), x, "path");
      for (const $101 of ROAD) {
        y = $101;
        $set($get(g, y), x, "road");
      }
      $set($get(g, NORTH_WALK), x, "pavement");
      $set($get(g, SOUTH_WALK), x, "pavement");
      $set($get(g, LANE_Y), x, "path");
      for (const $102 of [28, 29]) {
        y = $102;
        $set($get(g, y), x, ($T($mod($add(x, y), 3)) ? "tree" : "hedge"));
      }
    }
    for (let $103 = 0, $103e = CITY_H; $103 < $103e; $103 += 1) {
      y = $103;
      {
        const $104 = "hedge";
        $set($get(g, y), 0, $104);
        $set($get(g, y), (CITY_W - 1), $104);
      }
    }
    for (let $105 = 0, $105e = (CITY_W - 3); $105 < $105e; $105 += 6) {
      x = $105;
      $set($get(g, NORTH_WALK), (x + 3), "lamp");
      $set($get(g, SOUTH_WALK), x, ($T(x) ? "lamp" : "pavement"));
    }
    area = $K(Area, null, ["city", ["city"], g, "Little Hollow"], {edge: "hedge"});
    for (const $106 of SITES.items()) {
      const $107 = $u($106);
      sid = $107[0];
      const $108 = $u($107[1]);
      name = $108[0];
      x0 = $108[1];
      x1 = $108[2];
      side = $108[3];
      wall = $108[4];
      rf = $108[5];
      if ((side === "N")) {
        { const $109 = $b.range(NORTH_BACK, (NORTH_FRONT + 1)), $110 = NORTH_FRONT, $111 = NORTH_BACK;
          ys = $109;
          front = $110;
          back = $111;
        }
      } else {
        { const $112 = $b.range(SOUTH_FRONT, (SOUTH_BACK + 1)), $113 = SOUTH_FRONT, $114 = SOUTH_BACK;
          ys = $112;
          front = $113;
          back = $114;
        }
      }
      for (const $115 of ys) {
        y = $115;
        for (let $116 = x0, $116e = (x1 + 1); $116 < $116e; $116 += 1) {
          x = $116;
          $set($get(g, y), x, ($in(y, [front, back]) ? wall : rf));
        }
      }
      dx = Math.floor($add(x0, x1) / 2);
      for (let $117 = x0, $117e = (x1 + 1); $117 < $117e; $117 += 1) {
        x = $117;
        if ((!$in(x, [dx, (dx + 1)]) && $T($mod($sub(x, x0), 2)))) {
          $set($get(g, front), x, "glass");
        }
      }
      $set($get(g, front), dx, "door");
      $set($get(g, front), (dx + 1), ("sign_" + sid));
      $set(area.links, [dx, front], ["bld", sid]);
      $set(area.labels, [dx, front], name);
    }
    $set($get(g, $get(BACKDOOR, 1)), $get(BACKDOOR, 0), "backdoor_out");
    $set(area.links, BACKDOOR, ["back", "shop"]);
    $set(area.labels, BACKDOOR, "the pet shop's back door");
    for (const $118 of [1, 8, 15, 16, 27, 28, 35, 42]) {
      x = $118;
      for (let $119 = ALLEY_Y, $119e = NORTH_WALK; $119 < $119e; $119 += 1) {
        y = $119;
        $set($get(g, y), x, "path");
      }
    }
    for (const $120 of [1, 8, 15, 23, 31, 39, 40, 41, 42]) {
      x = $120;
      for (let $121 = (SOUTH_WALK + 1), $121e = LANE_Y; $121 < $121e; $121 += 1) {
        y = $121;
        $set($get(g, y), x, "path");
      }
    }
    for (let $122 = 22, $122e = 28; $122 < $122e; $122 += 1) {
      y = $122;
      for (let $123 = 1, $123e = (CITY_W - 1); $123 < $123e; $123 += 1) {
        x = $123;
        r = rng.random();
        $set($get(g, y), x, (((r < 0.07) && (y === 22 || y === 27)) ? "tree" : ((r < 0.2) ? "flowers" : "grass")));
      }
    }
    for (let $124 = 22, $124e = 28; $124 < $124e; $124 += 1) {
      y = $124;
      for (let $125 = 1, $125e = (CITY_W - 1); $125 < $125e; $125 += 1) {
        x = $125;
        if (((Math.pow(($sub(x, $get(POND, 0)) / 5.5), 2) + Math.pow(($sub(y, $get(POND, 1)) / 1.7), 2)) <= 1)) {
          $set($get(g, y), x, "water");
        }
      }
    }
    for (let $126 = 1, $126e = (CITY_W - 1); $126 < $126e; $126 += 1) {
      x = $126;
      if (($get($get(g, 27), x) !== "water")) {
        $set($get(g, 27), x, "path");
      }
    }
    for (const $127 of BANDSTAND) {
      const $128 = $u($127);
      x = $128[0];
      y = $128[1];
      $set($get(g, y), x, "bandstand");
    }
    {
      const $129 = "grass";
      $set($get(g, $get(DEN, 1)), $get(DEN, 0), $129);
      $set($get(g, $get(DEN, 1)), ($get(DEN, 0) + 1), $129);
    }
    $set($get(g, $get(BENCH, 1)), $get(BENCH, 0), "bench");
    $set(area.labels, BENCH, "the bench by the pond");
    $set(area.labels, $get(BANDSTAND, 0), "the bandstand");
    $set(area.labels, [$get(POND, 0), ($get(POND, 1) - 2)], "the duck pond");
    area.start = [Math.floor($add($get($get(SITES, "home"), 1), $get($get(SITES, "home"), 2)) / 2), NORTH_WALK];
    area.lit = (() => {
      const $r = new $S();
      let y, x, dx, dy;
      for (let $131 = 0, $131e = area.h; $131 < $131e; $131 += 1) {
        y = $131;
        for (let $132 = 0, $132e = area.w; $132 < $132e; $132 += 1) {
          x = $132;
          if (!(($get($get(g, y), x) === "lamp"))) continue;
          for (let $133 = -3, $133e = 4; $133 < $133e; $133 += 1) {
            dx = $133;
            for (let $134 = -3, $134e = 4; $134 < $134e; $134 += 1) {
              dy = $134;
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
  ROOM_TILES = $d(["W", "wall", "w", "window", "E", "exit", ",", "boards", "_", "carpet", ".", "lino", ":", "flags", "r", "rug", "e", "earth", "=", "counter", "s", "shelf", "b", "bookcase", "j", "sweetjars", "B", "bed", "T", "table", "h", "chair", "a", "armchair", "k", "range", "S", "sink", "p", "plant", "d", "desk", "F", "fireplace", "v", "tv", "M", "noticeboard", "x", "vettable", "P", "pen", "Y", "birdcage", "Q", "tank", "g", "fishtank", "K", "keyhook_key", "q", "feeder", "c", "coal", "o", "mousehole", "f", "flap", "D", "staffdoor", "L", "studydoor", "A", "lectern", "C", "cauldron", "U", "istairs_up", "V", "istairs_down", "Z", "bed", "N", "nightstand_wand", "R", "wardrobe", "J", "kennel", "H", "hutch", "X", "bricktank", "I", "vivarium", "^", "chute", "n", "winopen", "l", "letterbox", "@", null, "1", null, "2", null, "3", null]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["shop", ["WWWWWWWfWWWWWWWWWWWWWWWWWWWWWW", "Wqq,,,,,,,ccWbb,A,bbWR,,,,,,UW", "W,,,,,,,,,,,W,,,,,,,W,,,,,,,,W", "Ws,,,,,,,,,,W,,,C,,,W,,,,,,,,W", "Wss,,,,,,,,sW,,,,,,,Wp,,,,,,,W", "WWWWWDWWWoWWWWWWLWWWWWWKWWDWWW", "WPPP,,,,,,,,,,,,,,,,s,,,@,,,,W", "W,,,,,,,,,,,,,,,,,,,,=======,W", "WP,,,,Y,Y,,,,,,,,,,,,,,,,,,,,W", "WP,,,,,,,,,,g,,,,,,,,,,,,,,,,W", "W,,,,,Q,Q,,,,,,,,,,,,,,,s,s,sW", "WP,,,,,,,,,,,,,,,,,,,,,,,,,,,W", "Ws,,,,,,,,,,,,,,,,,,,,,,,,,,pW", "WwwwwwwwwwwwwEwwwwwwwwwwwwwwwW", "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW", "WWWWWWWWWWWWWWWWWWWNZZ,,,R,VWW", "WWWWWWWWWWWWWWWWWW,,,,rrr,,,WW", "WWWWWWWWWWWWWWWWWWp,,,rrr,,,WW", "WWWWWWWWWWWWWWWWWWwwwwwwwwwwWW"], "home", ["WWWWWWWWWWWWWW", "WB,,,,b,____vW", "W,,,,,,,__a__W", "Wk,,,,,,_____W", "WS,,T@,,,,,,pW", "WWWWWEWWWWWWWW"], "sweets", ["WWWWWWWWWWWW", "Wjjjjjjjjj.W", "W.....@....W", "Wj====.....W", "W.........jW", "WWWWWEWWWWWW"], "library", ["WWWWWWWWWWWWWW", "Wbbbb,,,,bbbbW", "W,,,,,,,,,,,,W", "Wbb,_d@__,,bbW", "Wbb,______,bbW", "WWWWWWEWWWWWWW"], "police", ["WWWWWWWWWWWW", "WM,,,,d,,,,W", "W,,,,,@,,,,W", "W..........W", "Wh,,h,,,,,pW", "WWWWWEWWWWWW"], "vet", ["WWWWWWWWWWWW", "Ws........sW", "W...x@.....W", "W..........W", "Wh.h.....p.W", "WWWWWEWWWWWW"], "penny", ["WWWWWWWWWWWW", "WF__a__,,kSW", "W__2___,,,,W", "W_rrr1_,,T,W", "W_rrr@_,,,,W", "Wp_____,,,,n", "WWWWfWEWWWWW"], "henders", ["WWWWWWWWWWWWWWWW", "WeeeeeeeeeJeeeeW", "WeHeeeeeeeeeeeef", "WWWWWWW,WWWWWWWW", "Wk,,S,,,,,_____W", "W,,T,,@,,,_va__W", "W,,h,,,,,,____pW", "WWWWWWWEWWWWWWWW"], "major", ["WWWWWWWWWWWWWW", "Wb_a___Y__F_bW", "W____________W", "W_d@____rrr__W", "W_______rrr_pW", "W____________n", "WWWWWlEWWWWWWW"], "coil", ["WWWWWWWWWWWWWW", "^:::kS:::II::W", "W:::::::::::_W", "W:X:::@::___vW", "W::::::::___aW", "W::T:h:::____n", "WWWWWWEWWWWWWW"]]);
  $M.ROOMS = ROOMS;
  FLOOR_OF = $d(["shop", "boards", "home", "boards", "sweets", "lino", "library", "boards", "police", "lino", "vet", "lino", "penny", "carpet", "henders", "boards", "major", "carpet", "coil", "flags"]);
  $M.FLOOR_OF = FLOOR_OF;
  KEEPER = $d(["home", "mum", "sweets", "mallow", "library", "bramble", "police", "dobbs", "vet", "ash", "penny", "penny", "henders", "henders", "major", "major", "coil", "coil", "shop", "witch"]);
  $M.KEEPER = KEEPER;
  ENTRY_TILES = new $S(["flap", "chute", "letterbox", "winopen", "backdoor"]);
  $M.ENTRY_TILES = ENTRY_TILES;
  ENTRY_USERS = $d([["penny", "flap"], new $S(["cat", "mouse"]), ["henders", "flap"], new $S(ANIMALS), ["shop", "backdoor"], new $S(ANIMALS), "chute", new $S(["cat", "mouse"]), "letterbox", new $S(["mouse"]), "winopen", new $S(["bird"])]);
  $M.ENTRY_USERS = ENTRY_USERS;
  OPENERS = $d(["pen", new $S(["mouse", "cat"]), "birdcage", new $S(["mouse", "cat"]), "tank", new $S(["mouse", "cat"]), "kennel", new $S(["mouse", "cat", "bird"]), "bricktank", new $S(["cat", "dog", "bird"])]);
  $M.OPENERS = OPENERS;
  UPSTAIRS_Y = 15;
  $M.UPSTAIRS_Y = UPSTAIRS_Y;
  STAIRS = $d([[28, 1], [26, 15], [27, 15], [27, 1]]);
  $M.STAIRS = STAIRS;
  make_interior = (world, sid) => {
    let rows, w, h, floor, g, area, marks, y, row, keeper, ch, x, t;
    rows = $get(ROOMS, sid);
    { const $135 = $b.len($get(rows, 0)), $136 = $b.len(rows);
      w = $135;
      h = $136;
    }
    floor = $get(FLOOR_OF, sid);
    g = blank(w, h, floor);
    area = Area("inside", ["bld", sid], g, $get($get(SITES, sid), 0));
    area.site = sid;
    marks = $d([]);
    { let $137n = 0; for (const $137 of rows) {
      y = $137n++;
      row = $137;
      if (($b.len(row) !== w)) {
        throw $err("ValueError", $fmt("%s row %d", [sid, y]));
      }
      { let $138n = 0; for (const $138 of row) {
        x = $138n++;
        ch = $138;
        t = $get(ROOM_TILES, ch);
        if ((t == null)) {
          $set(marks, ch, [x, y]);
          t = floor;
        }
        if (((t === "boards") && (floor !== "boards") && (ch === ","))) {
          t = "boards";
        }
        if (((ch === "f") && (sid === "shop"))) {
          t = "backdoor";
        }
        $set($get(g, y), x, t);
        if ((ch === "E")) {
          area.start = [x, (y - 1)];
        }
        if ($in(t, ENTRY_TILES)) {
          $set(area.entries, [x, y], t);
        }
        if (($in(t, CAGES) || (t === "hutch"))) {
          $n.append(area.cages, [x, y]);
        }
      } }
    } }
    keeper = $get(KEEPER, sid);
    if ($in("@", marks)) {
      $set(area.spots, keeper, $get(marks, "@"));
    }
    for (const $139 of "123") {
      ch = $139;
      if ($in(ch, marks)) {
        $set(area.spots, ch, $get(marks, ch));
      }
    }
    if ((sid === "shop")) {
      area.labels = $d([[13, 13], "the front door", [7, 0], "the back door", [16, 5], "her study", [28, 1], "the stairs", [20, 15], "her bed"]);
      area.pens = (($140) => {
        const $r = [];
        let p;
        for (const $141 of $140) {
          p = $141;
          if (!(($get($get(g, $get(p, 1)), $get(p, 0)) === "pen"))) continue;
          $r.push(p);
        }
        return $r;
      })(area.cages);
      area.birdcages = (($142) => {
        const $r = [];
        let p;
        for (const $143 of $142) {
          p = $143;
          if (!(($get($get(g, $get(p, 1)), $get(p, 0)) === "birdcage"))) continue;
          $r.push(p);
        }
        return $r;
      })(area.cages);
      area.tanks = (($144) => {
        const $r = [];
        let p;
        for (const $145 of $144) {
          p = $145;
          if (!(($get($get(g, $get(p, 1)), $get(p, 0)) === "tank"))) continue;
          $r.push(p);
        }
        return $r;
      })(area.cages);
      area.backdoor_in = [7, 1];
    }
    if ((sid === "home")) {
      area.bed = [1, 1];
    }
    return area;
  };
  $M.make_interior = make_interior;
  inside_of = (area, p) => {
    let x, y, dx, dy, n;
    {
      const $146 = p;
      const $147 = $u($146);
      x = $147[0];
      y = $147[1];
    }
    for (const $148 of DIRS) {
      const $149 = $u($148);
      dx = $149[0];
      dy = $149[1];
      n = [$add(x, dx), $add(y, dy)];
      if (($T(area.inside(...n)) && $in($get($get(area.grid, $get(n, 1)), $get(n, 0)), INSIDE_FLOOR))) {
        return n;
      }
    }
    return area.start;
  };
  $M.inside_of = inside_of;
  ROLES = $d(["mum", ["mum", "your mum", "F"], "witch", ["witch", "Miss Agatha Thistlewick, of the pet emporium", "F"], "dobbs", ["dobbs", "Constable Dobbs", "M"], "bramble", ["bramble", "Mr. Bramble, the librarian", "M"], "mallow", ["mallow", "Mrs. Mallow, of the sweet shop", "F"], "ash", ["ash", "Dr. Ash, the vet", "M"], "penny", ["penny", "old Mrs. Pennywhistle", "F"], "henders", ["henders", "Mrs. Henderson", "F"], "major", ["major", "Major Pike (retired)", "M"], "coil", ["coil", "Mr. Coil", "M"], "fair", ["fair", "Mrs. Fairweather, from out of town", "F"], "biscuit", ["biscuit", "Biscuit, Mrs. Pennywhistle's cat", "M"], "tommy", ["tommy", "a fluffy puppy", "M"], "lucy", ["lucy", "a grey rabbit", "F"], "oldtom", ["oldtom", "Old Tom, a ginger stray", "M"]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["mum", "Mum", "witch", "Miss Thistlewick", "dobbs", "Constable Dobbs", "bramble", "Mr. Bramble", "mallow", "Mrs. Mallow", "ash", "Dr. Ash", "penny", "Mrs. Pennywhistle", "henders", "Mrs. Henderson", "major", "Major Pike", "coil", "Mr. Coil", "fair", "Mrs. Fairweather", "biscuit", "Biscuit", "tommy", "the puppy", "lucy", "the rabbit", "oldtom", "Old Tom"]);
  $M.FIXED_NAMES = FIXED_NAMES;
  ANIMAL_ROLES = new $S(["biscuit", "tommy", "lucy", "oldtom"]);
  $M.ANIMAL_ROLES = ANIMAL_ROLES;
  HOURS = $d(["mum", [["home", 7, 23]], "dobbs", [["police", 8, 20]], "bramble", [["library", 9, 18]], "mallow", [["sweets", 9, 18]], "ash", [["vet", 9, 17]], "penny", [["penny", 7, 22]], "henders", [["henders", 7, 22]], "major", [["major", 6, 22]], "coil", [["coil", 8, 23]]]);
  $M.HOURS = HOURS;
  CUSTOMERS = $d(["henders_dog", ["henders", 1, 11, ["dog"], "henders"], "major", ["major", 2, 11, ["bird"], "major"], "coil", ["coil", 2, 15, ["mouse"], "coil"], "penny", ["penny", 3, 11, ["cat"], "penny"], "henders_rabbit", ["henders", 3, 14, ["rabbit"], "henders"], "fair", ["fair", 4, 11, ["dog", "cat"], "fair"], "coil2", ["coil", 5, 10, ["mouse"], "coil"]]);
  $M.CUSTOMERS = CUSTOMERS;
  OWNER_NAMES = $d(["henders", "the Hendersons", "major", "Major Pike", "coil", "Mr. Coil", "penny", "Mrs. Pennywhistle", "fair", "the Fairweathers"]);
  $M.OWNER_NAMES = OWNER_NAMES;
  WANT_LINES = $d(["henders_dog", "Mrs. Henderson comes in with her two children, who run straight to the pens. 'A PUPPY! Mum, a PUPPY!'", "major", "Major Pike marches in. 'A parrot. Something with a bit of conversation. My last one said nothing for thirty years.'", "coil", "Mr. Coil drifts in, smelling of damp. 'The usual. A mouse. For Monty. He dines on Thursday.'", "penny", "Mrs. Pennywhistle totters in. 'A little friend for Biscuit, dear. A cat. He's been so sad.'", "henders_rabbit", "The Hendersons are back. 'The children want a bunny now. A BUNNY, Mum!'", "fair", "A woman in a sunhat, with the car running outside. 'We're only passing through. A dog or a cat, whichever's friendliest. We're back to Cornwall tonight.'", "coil2", "Mr. Coil again. 'Monty's hungry. Another mouse. He dines on Sunday.'"]);
  $M.WANT_LINES = WANT_LINES;
  FEED_HOUR = 18;
  $M.FEED_HOUR = FEED_HOUR;
  SYLLABLES = ["mol", "grub", "thra", "nett", "wick", "lo", "brim", "skel", "aga", "thorn", "umb", "rax", "wort", "fen", "gal", "dree", "mur", "ock", "pell", "sca"];
  $M.SYLLABLES = SYLLABLES;
  incantation = (rng) => {
    let words, n, w;
    words = [];
    for (const $150 of [3, 1, 3]) {
      n = $150;
      w = $n.join("", (() => {
        const $r = [];
        let _;
        for (let $152 = 0, $152e = $max2(2, n); $152 < $152e; $152 += 1) {
          _ = $152;
          $r.push(rng.choice(SYLLABLES));
        }
        return $r;
      })());
      $n.append(words, $n.capitalize(w));
    }
    return $n.join(" ", words);
  };
  $M.incantation = incantation;
  generate_world = (seed) => {
    let rng, people, role, tile, job, sex, customers, cid, who, day, hour, wants, owner, order, birds, tanks, name, jitter;
    rng = random.Random(seed);
    people = $d([]);
    for (const $153 of ROLES.items()) {
      const $154 = $u($153);
      role = $154[0];
      const $155 = $u($154[1]);
      tile = $155[0];
      job = $155[1];
      sex = $155[2];
      name = $get(FIXED_NAMES, role);
      $set(people, role, $d(["name", name, "first", $get($n.split(name), -1), "job", job]));
    }
    customers = $d([]);
    for (const $156 of CUSTOMERS.items()) {
      const $157 = $u($156);
      cid = $157[0];
      const $158 = $u($157[1]);
      who = $158[0];
      day = $158[1];
      hour = $158[2];
      wants = $158[3];
      owner = $158[4];
      jitter = ((who === "coil") ? 0 : rng.choice([-60, -30, 0, 30, 60]));
      $set(customers, cid, ((((day - 0) * DAY) + ((hour - 9) * 60)) + jitter));
    }
    order = ["dog", "cat", "tommy", "lucy", "kittens", null];
    rng.shuffle(order);
    birds = ["bird", "budgie"];
    rng.shuffle(birds);
    tanks = ["mouse", "hamsters"];
    rng.shuffle(tanks);
    return $d(["seed", seed, "people", people, "customers", customers, "pens", order, "birdcages", birds, "tanks", tanks, "words", incantation(rng), "dnames", $d([])]);
  };
  $M.generate_world = generate_world;
  fill = (text, world, extra = null) => {
    let names, role, p;
    names = $dict(world.get("dnames", $d([])));
    for (const $159 of $get(world, "people").items()) {
      const $160 = $u($159);
      role = $160[0];
      p = $160[1];
      $set(names, role, $get(p, "name"));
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
      const $161 = $get(ROLES, role);
      const $162 = $u($161);
      tile = $162[0];
      job = $162[1];
      sex = $162[2];
    }
    p = $get($get(world, "people"), role);
    m = Mob(tile, $get(p, "name"), x, y);
    m.role = role;
    m.title = job;
    m.known = !(role === "tommy" || role === "lucy");
    {
      const $163 = ROLE_TALK.get(role, ["Hello.", $d([])]);
      const $164 = $u($163);
      greet = $164[0];
      talk = $164[1];
    }
    { const $165 = greet, $166 = talk;
      m.greet = $165;
      m.talk = $166;
    }
    m.home = [x, y];
    m.roam = ((role === "mum" || role === "penny" || role === "henders" || role === "major" || role === "coil" || role === "mallow" || role === "fair") ? INSIDE_FLOOR : null);
    return m;
  };
  $M.make_person = make_person;
  BYES = ["Run along, then.", "Mind how you go.", "Off you pop.", "Be home before dark, mind."];
  $M.BYES = BYES;
  HEALTH = ["Can't complain.", "Mustn't grumble.", "Hot, isn't it?", "Better for seeing you."];
  $M.HEALTH = HEALTH;
  TOPICS = $d(["tomm", "Tommy DALE? Went missing a week last Tuesday. His bike was found outside the pet shop. Well. Near it.", "lucy", "Lucy FENN. Ten years old. Went to buy a hamster and never came home. The police are doing all they can, they say.", "ben", "Ben ODUYA was the first. Three weeks ago now. His poor mother puts up posters every morning.", "miss", "Three children MISSING in three weeks. In Little Hollow! Nothing ever happens in Little Hollow.", "pet", "That new pet shop? Thistlewick's. Opened three weeks ago, the day after Ben went. The cleverest pets you ever saw.", "thi", "Miss THISTLEWICK runs the pet shop. Lovely manners. Gloves even in July. Never seen her eat.", "witc", "Witches? Don't be daft. Witches are for storybooks.", "shop", "Thistlewick's Pet Emporium, on the High Street. FREE TO GOOD HOMES, the sign says. They're not free. They're very dear.", "coil", "Mr. COIL keeps a python. Monty. Buys a mouse every Wednesday to feed it, and Monty eats on Thursdays. Brr.", "moon", "Full MOON on Sunday, the paper says. Big one.", "poli", "Constable DOBBS is at the police house. He's doing his best. His best isn't much.", "libr", "Mr. BRAMBLE at the library knows everything about everything. Ask him.", "vet", "Dr. ASH, the vet. Ever so kind with animals.", "majo", "Major PIKE. Thinks he's still in the army. Shouts at pigeons.", "penn", "Old Mrs. PENNYWHISTLE, at Rose Cottage. Just bought a cat from that shop. Says it's the cleverest cat in England.", "hend", "The HENDERSONS? Twins. Loud ones. Always wanting a pet."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["mum", ["Morning, love. Promise me you'll all stick together today.", $d(["job", "My job is worrying about you. I'm very good at it.", "news", "They've found Tommy Dale's bike. Near the PET shop. Be home before DARK, all of you. I mean it.", "dark", "Nine o'clock. Not a minute after. Three children, love. Three.", "pet", "No, you can't have a puppy. We've been over this.", "witc", "A witch! Honestly. You've been reading too many of your comics."])], "witch", ["Welcome, my dears, welcome to Thistlewick's! Every pet deserves a good HOME.", $d(["name", "Miss Agatha Thistlewick, my dears. You may call me Miss Thistlewick.", "job", "I find good HOMES for my little ones. Every one of them is special. Every one of them was... chosen.", "news", "Full moon on Sunday! Such a special night. I'm having a SALE.", "home", "Every pet deserves a good home. And every home deserves a good pet. Do your mothers and fathers like pets, dears?", "sale", "Everything must go before the full moon. Everything. Tell your friends.", "tomm", "Tommy? I don't believe I know a Tommy. I know a lovely PUPPY, though. Look at his little face.", "lucy", "Lucy? What a pretty name. It would suit a rabbit.", "ben", "Ben. Ben. No, dear. Biscuit, perhaps.", "miss", "Missing? Children are always going missing. They're so careless with themselves.", "pupp", "He's the cleverest puppy in the world. He can count. Don't you count, puppy? Show them.", "back", "The back of the shop is STAFF ONLY, poppets. Nothing back there but sacks and mice. And my study. Which is locked.", "witc", "A witch? Ha! What a funny little thing you are. Just the right size.", "buy", "Oh, not to children, dear. Bring your mother.", "glov", "My gloves? Bad skin. Very, very bad skin."])], "dobbs", ["Constable Dobbs. Hello, hello, hello. What's all this?", $d(["job", "Keeping the peace. And looking for three MISSING children, which I'd be doing now if you'd stop asking me questions.", "news", "Posters on the board, there. Tommy, Lucy and Ben. If you see anything, you tell me.", "pet", "The pet shop? Licence is all in order. I checked. She gave me a biscuit. Very nice biscuit.", "back", "The back door of the pet shop? Funny you should ask. It's never locked, nights. I told her. She said, 'Let them come.' Who? I said. She just smiled.", "witc", "If you can show me a witch, I'll arrest her. Till then, off home before dark."])], "bramble", ["Shh. Little Hollow Library. Whisper, please.", $d(["job", "Books. And whispering.", "news", "Somebody's borrowed every book we have on spells. Every one. In green gloves.", "witc", "Witches. Hm. There's an old book, 'A Field Guide to WITCHES', on the shelves. Nobody's borrowed that one. Read it here, if you like: walk up to a bookcase.", "spel", "A witch's magic lives in her WAND. Every old book agrees. Turn it back on her, with the right WORDS, and every spell she ever cast comes undone.", "wand", "A wand is only a stick, the book says, until someone says the words. Somebody has to SAY them. Out loud.", "word", "Every witch has her own words. She'd keep them written down somewhere she could find them. Somewhere locked.", "moon", "The full moon. In the old stories, whatever a witch changes, the full moon fixes. For good."])], "mallow", ["Hello, my lovelies! Penny chews? Sherbet lemons?", $d(["job", "Sweets! And knowing everybody's business. Mostly that.", "news", "The Hendersons are after a PUPPY, from that shop. And Mr. COIL was in for humbugs. He buys a mouse every Wednesday for that python of his, you know. Monty eats on Thursdays.", "pet", "That shop opened the very day after Ben Oduya vanished. The VERY day. I'm only saying.", "thi", "She's never once bought a sweet. Who doesn't like sweets? I'll tell you who.", "back", "I saw her once, putting the cat out the back, in the alley. A great black cat. MALKIN, she calls it. It looked at me like it knew my name.", "malk", "Malkin. Black as a coal-hole. Hates a barking dog, I should think, like every cat."])], "ash", ["Dr. Ash. Has somebody got a poorly hamster?", $d(["job", "I look after Little Hollow's animals. Including, lately, the pet shop's.", "news", "I gave the pet shop's animals a check-up last week. Strange lot. Very strange.", "pet", "That puppy at Thistlewick's. I gave it a dish of kibble and it pushed the bits about with its nose into letters. T-O-M. Then she took it away.", "pupp", "T-O-M, it spelled. I've been a vet twenty years. I've never seen a dog spell.", "rabb", "The rabbit cries when anyone says 'Lucy'. I tried it twice. I wish I hadn't.", "mous", "A mouse that's poorly looks grubby and sooty. Nobody buys a sick mouse. Nobody buys a sick anything.", "sick", "If you want a pet to look poorly, roll it in coal dust. Not that you should. Why do you ask?"])], "penny", ["Come in, dears, come in. Mind Biscuit.", $d(["job", "I'm retired, dear. I have a cat now. BISCUIT. Isn't he clever?", "news", "Biscuit watches the news with me. When Ben Oduya's mother was on, he cried. Cats don't cry, do they? He did.", "bisc", "I got him from that nice Miss Thistlewick, two weeks ago. He brought me a library card in his mouth the first night. B. ODUYA, it said.", "pet", "I'd like another cat, for company for Biscuit. I'll go to the shop on Thursday, I think.", "ben", "Ben Oduya? Lovely boy. Used to fetch my paper. BISCUIT sits on his chair, when I take him round to his mother's."])], "henders", ["Oh! Are you friends of the twins? They're out the back.", $d(["job", "Keeping two six-year-olds alive. Mostly succeeding.", "news", "We're getting a PUPPY from Thistlewick's. Tuesday. The twins have been on at me for a year.", "pupp", "A dog for the garden. He'll live in the kennel out the back, and like it.", "rabb", "And then a rabbit, I suppose. For the hutch. It never ends."])], "major", ["What? Who? Children? Stand up straight!", $d(["job", "Retired. Army. Thirty years. Never lost a man, never lost a parrot, until last spring.", "news", "Going to the pet shop Wednesday. Need a parrot. Something to TALK to.", "parr", "My last parrot never said a word in thirty years. Then it said 'Goodbye' and died. Most upsetting.", "cage", "Keep my parrot in a proper cage, in the parlour. Letterbox in the door, for the post. Window open, summer nights. Fresh air."])], "coil", ["Yesss? Oh. Children.", $d(["job", "I keep reptiles. Well, one reptile. MONTY.", "mont", "Monty is a Burmese python. Twelve feet. He dines on Thursdays at six o'clock precisely, on a MOUSE, which I buy fresh every Wednesday from Miss Thistlewick.", "mous", "Mice. Wriggly. Squeaky. Delicious, Monty says. I keep each one in a glass tank, with a brick on the lid, till dinnertime.", "news", "Monty got out of his vivarium last night. He does, nights. I always find him in the kitchen by morning.", "chut", "The coal chute? Into the kitchen. Never use it. Gas fire, now."])], "fair", ["Lovely little town! We're just passing through.", $d(["job", "Holidays! Cornwall, tonight.", "news", "We're getting a pet! The children will be thrilled."])], "biscuit", ["Miaow?", $d([])], "tommy", ["Wuff!", $d([])], "lucy", ["...", $d([])], "oldtom", ["Mrrp.", $d([])]]);
  $M.ROLE_TALK = ROLE_TALK;
  ANIMAL_NOISE = $d(["biscuit", "The cat stares at you with huge, wet eyes. It puts one paw on your hand and holds it there.", "tommy", "The puppy jumps up at the bars, whining, and scratches at the floor of his pen: a T, an O, an M.", "lucy", "The rabbit presses her nose to the bars. She's shaking.", "oldtom", "A big ginger tomcat, ear torn, sitting on the wall. He looks at you as if you were stupid."]);
  $M.ANIMAL_NOISE = ANIMAL_NOISE;
  ANIMAL_TALK = $d(["oldtom", ["Well, well. You're new. Fresh out of Thistlewick's, by the smell. Children, I'd say.", $d(["name", "Old Tom. I was somebody's once. Got better.", "job", "Alley cat. I know every flap, every bin and every open window in Little Hollow. Ask me about any HOUSE.", "news", "The witch's cat, MALKIN, prowls her shop at night. And she doesn't sleep as deep as she lets on.", "malk", "Malkin. Her familiar. Big as a dog and twice as nasty. Can't abide a BARK, mind. Every cat's the same.", "hous", "Rose Cottage has a cat flap. The Hendersons' back gate's got a dog flap. The Major leaves his WINDOW open and has a letterbox a mouse could get through. Coil's got a coal CHUTE.", "wind", "Open windows are for birds. The rest of us can't reach.", "chut", "Coil's coal chute: a cat'll fit. A mouse'll fit. A dog won't.", "coal", "Want to look too poorly to buy? Roll in the COAL in her storeroom. Nobody buys a sooty pet. She'll notice, mind.", "witc", "The witch? Her key hangs on a hook behind the counter, too high for anything without WINGS. Her study's behind the locked door. Her wand she keeps by her bed.", "wing", "The hook's too high for a cat. Even me.", "coil", "Coil feeds that snake on Thursdays at six. I'd not be a mouse in that house.", "moon", "Full moon on Sunday. After that, you're whatever she made you, for good. Like me.", "you", "Me? I was a boy called Tom, once. Long time ago. Different witch. Don't you end up like me.", "den", "If you're out at dawn and you've nowhere to go, there's a DEN under the bandstand in the park."])], "biscuit", ["Mrrow. Are you... are you from the shop? I'm Ben. I was Ben.", $d(["name", "Ben Oduya. I'm a cat now. Mrs. Pennywhistle calls me Biscuit.", "job", "I sit on her lap. I watch the news. Mum was on it again.", "news", "She feeds me salmon. She's ever so kind. I don't want to be her cat.", "witc", "The witch did it with her wand, and words. I heard them, but I can't say them. Cats can't say anything.", "word", "Only a parrot can talk like a person. Have you got a parrot?", "moon", "She said at the full moon we'll stop remembering. I keep saying my name over and over so I won't forget."])], "tommy", ["Wuff! Wuff! You're kids! I can SMELL it!", $d(["name", "Tommy! Tommy Dale! I've been a puppy for a WEEK.", "job", "I chase my tail. I can't help it. It's so embarrassing.", "news", "Lucy's in the next pen. She cries a lot.", "lucy", "Lucy's in the next pen. She cries a lot.", "witc", "She keeps her KEY on the hook behind the counter. Too high for me. I've tried.", "key", "The key opens her study. I saw her go in with a big BOOK.", "book", "The book's got words in it. Magic words. I bet.", "malk", "MALKIN scratched my nose. Grrr."])], "lucy", ["Oh! Oh, they've got you too. I'm Lucy.", $d(["name", "Lucy Fenn. I'm a rabbit. I hate being a rabbit.", "job", "I'm supposed to be adorable. I'm trying not to be.", "news", "The Hendersons want a bunny for their twins. I heard. On Thursday.", "witc", "She said every change she's made sets like stone when the MOON is full.", "moon", "Sunday. Midnight. Then I'll be a rabbit for always.", "coil", "Mr. Coil comes in for a mouse every Wednesday. He looks at the mice like they're sweets.", "coal", "Old Tom told Tommy: roll in the coal and nobody buys you. I'm going to try it."])], "lucy_sold", ["Oh! You found me! They bought me. The twins call me Mrs. Fluffington, and keep me in a HUTCH.", $d(["name", "Lucy Fenn. Not Mrs. Fluffington. Lucy. I say it to myself every night in the hutch.", "job", "Being carried about upside down. Being put in a doll's pram. I bit one of the twins. Only a bit. The WITCH would be pleased.", "news", "My mum walks past the end of the garden every morning, putting up POSTERS. I can see her through the fence. She doesn't know it's me.", "post", "She looked right at me yesterday. Right at me. And then she went on to the next lamppost.", "hutc", "There's a latch on the outside. It doesn't matter. Where would a rabbit go? Home? Mum would think I was a rabbit.", "witc", "She was ever so pleased when they paid. 'A good home,' she said, and she winked at me. 'Till the MOON, dear.'", "moon", "Sunday. Midnight. Then I'll be Mrs. Fluffington for always. Unless you stop her. You will, won't you? And get TOMMY out too?", "tomm", "Tommy? Is he all right? He used to sleep in the pen next to mine. I miss his snoring.", "coal", "Too late for the coal now. I should have tried harder."])], "gordon", ["Blub. Hello! Have we met?", $d(["name", "Gordon! I'm a goldfish. I think. Hello! Have we met?", "job", "Swimming. Round. And round. Oh, a castle! Hello, castle!", "news", "News! I had some. It's gone.", "witc", "Who? Oh, the lady. She talks to me while she reads her book. Long words. 'Thistle'-something. Gone now."])], "malkin", ["Hsss. Out of your cage, morsel? She'll want to know.", $d([])], "monty", ["Sssso. Ssssupper, delivered. How thoughtful.", $d([])], "goose", ["HONK.", $d([])]]);
  $M.ANIMAL_TALK = ANIMAL_TALK;
  LUCY_ON_TOMMY = $d(["shop", $d(["moon", "Sunday. Midnight. Then I'll be Mrs. Fluffington for always. Unless you stop her. You will, won't you? And get TOMMY out too?", "tomm", "Tommy's still in the shop, all by himself. He used to sleep in the pen next to mine. I miss his snoring."]), "henders", $d(["moon", "Sunday. Midnight. Then I'll be Mrs. Fluffington for always, and TOMMY will be Rex. Unless you stop her.", "tomm", "Tommy's in the kennel out the back. They call him Rex. We talk through the fence at night. He still snores."]), "gone", $d(["moon", "Sunday. Midnight. Then I'll be Mrs. Fluffington for always. Unless you stop her. And what about TOMMY?", "tomm", "The twins said a lady in a sunhat took the puppy, to Cornwall. Cornwall! How will Tommy ever get home from Cornwall?"])]);
  $M.LUCY_ON_TOMMY = LUCY_ON_TOMMY;
  $set(ANIMAL_TALK, "tommy_home", ["Wuff! Wuff! You found me! Don't call me REX.", $d(["name", "Tommy. Tommy Dale. They call me REX. The awful thing is, I've started coming when they shout it.", "rex", "The twins picked it. Rex! Like a dinosaur. I don't even mind any more, and that's what scares me.", "job", "Fetching. Sitting. Not on the sofa. Sleeping in the KENNEL. I get a biscuit when I sit. I really, really like the biscuits.", "news", "Mrs. Henderson walked me past my own house on the LEAD. My dad was in the front garden. He patted me. He said, 'Good boy.'", "lead", "You'd think you'd hate a lead. You don't. That's the worst part. You just want to go for the walk.", "kenn", "The kennel's all right. It's got a blanket. I keep turning round three times before I lie down. I can't stop.", "witc", "She waved us off at the door. 'A good home,' she said. She said it like a joke.", "moon", "Sunday midnight. Then I'm Rex for good. I don't think I'd even know. That's the bit I can't stop thinking about.", "key", "Her KEY's on the hook behind the counter. Too high for me. I tried, back in the shop.", "malk", "MALKIN? Glad I'm out of there. I'd rather have the twins."])]);
  TOMMY_ON_LUCY = $d(["shop", $d(["lucy", "Lucy's still in the shop. The twins want a bunny next. I tried to tell them. They thought I wanted a walk."]), "henders", $d(["lucy", "LUCY's in the hutch by the fence. Mrs. Fluffington, they call her. We talk at night, through the wire. She says I snore."])]);
  $M.TOMMY_ON_LUCY = TOMMY_ON_LUCY;
  $set(ANIMAL_TALK, "tommy_alone", [$get($get(ANIMAL_TALK, "tommy"), 0), $dict($get($get(ANIMAL_TALK, "tommy"), 1), $d(["news", "They took LUCY. The Hendersons. She didn't even cry. That was the worst bit.", "lucy", "Lucy's gone to the Hendersons' house. She's in a hutch in their garden. I heard the twins arguing about her name."]))]);
  PET_REACT = $d(["mum", ["Mum's eyes are red. She's sticking your photo to a poster. 'Shoo, little thing.' She doesn't know you."], "witch", ["'Out of your cage, are we, my pet? Back you go.'"], "dobbs", ["'Hello, hello. Whose are you?' He scratches your head."], "bramble", ["'No animals in the library, I'm afraid. Shoo.'"], "mallow", ["'Aren't you a sweetie! No, no sweets for you.'"], "ash", ["Dr. Ash looks at you, hard, for a long time."], "penny", ["'Hello, dear. Are you a friend of Biscuit's?'"], "henders", ["'Who let that in? TWINS!'"], "major", ["'Dismissed!' says the Major."], "coil", ["Mr. Coil looks at you the way Monty would."], "fair", ["'Oh, he's lovely! Is he for sale?'"]]);
  $M.PET_REACT = PET_REACT;
  PARROT_REACT = $d(["mum", "You land on the gate. 'MUM! It's ME!' you squawk. She jumps, laughs, and cries a bit. 'Clever bird. Who taught you that?'", "dobbs", "'WITCH!' you squawk. 'WITCH AT THE PET SHOP!' Constable Dobbs laughs till he has to sit down.", "witch", "'Not one word, my pretty,' she says, 'or I'll make you a goldfish.'", "major", "'Stand up straight!' you squawk. The Major salutes you."]);
  $M.PARROT_REACT = PARROT_REACT;
  PARROT_DEFAULT = "'HELP!' you squawk. 'I'M A CHILD!' They laugh. 'Pretty Polly!'";
  $M.PARROT_DEFAULT = PARROT_DEFAULT;
  FRIEND_LINES = $d(["Loyal", $d(["kid", ["I'm with you. Whatever it is.", "If anyone hurt Tommy, I'll bite them. I will.", "We stick together. That's the rule."], "pet", ["I can smell EVERYTHING. It's amazing. It's awful.", "I keep wagging. I can't stop wagging. I'm FURIOUS.", "Grrr. Sorry. It just comes out."]]), "Curious", $d(["kid", ["What do you think's in her back room?", "Nobody's that nice to children. Nobody.", "I want to see that study."], "pet", ["I can see in the dark! Everything's grey and silver.", "I could climb anything. Want me to climb anything?", "I keep wanting to knock things off shelves."]]), "Chatty", $d(["kid", ["Did you know my gran says witches can't cross running water? Is that true? Probably not.", "I bet she's a witch. I bet you a pound.", "My mum says I could talk the hind leg off a donkey."], "pet", ["I can FLY! Well. Hop, mostly. And flap.", "I can still TALK! People just think I'm a parrot.", "Pretty Polly. Sorry. It just comes out."]]), "Quiet", $d(["kid", ["...I don't like that shop.", "She looked at me. Like she was measuring me.", "...Can we go home?"], "pet", ["Everything's so big.", "I can get through any gap. Any at all.", "...Please don't let them sell me to Mr. Coil."]])]);
  $M.FRIEND_LINES = FRIEND_LINES;
  MUSIC = $d(["town", $d(["tempo", 120, "bar", 8, "chords", "G C G D  G C D G", "lead", ["square", 0.25, 0.04], "melody", "\n            B4 - D5 - G5 - D5 - | E5 - C5 - E5 - G5 - |\n            D5 - B4 - G4 - B4 - | A4 - - - D5 - - - |\n            B4 - D5 - G5 - A5 - | G5 - E5 - C5 - E5 - |\n            D5 - F#5 - A5 - F#5 - | G5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h . s . h ."]), "shop", $d(["tempo", 150, "bar", 6, "chords", "Am E Am Dm  Am F E Am", "lead", ["triangle", 0.5, 0.09], "melody", "\n            E5 - A5 - C6 - | B5 - G#5 - E5 - |\n            A5 - C6 - E6 - | F5 - - - D5 - |\n            C5 - E5 - A5 - | F5 - A5 - C6 - |\n            B5 - G#5 - E5 - | A5 - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 . T3 . F3 ."]], "drums", "k . . h . ."]), "night", $d(["tempo", 96, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A A", "lead", ["square", 0.25, 0.035], "melody", "\n            D5 . F5 . A5 . F5 . | E5 . . . D5 . . . |\n            D5 . F5 . Bb5 . A5 . | C#5 - - - . . . . |\n            F5 . E5 . D5 . A4 . | G4 . Bb4 . D5 . G4 . |\n            A4 . C#5 . E5 . C#5 . | D5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . . . R2 . . ."]], "drums", "k . . . . . h ."]), "home", $d(["tempo", 128, "bar", 8, "chords", "C G Am F  C G F C", "lead", ["triangle", 0.5, 0.08], "melody", "\n            E5 - G5 - C6 - B5 - | D6 - B5 - G5 - - - |\n            C6 - E6 - A5 - C6 - | F5 - A5 - C6 - - - |\n            E5 - G5 - C6 - E6 - | D6 - B5 - G5 - B5 - |\n            A5 - C6 - F5 - A5 - | C6 - - - C6 - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"]), "lost", $d(["tempo", 80, "bar", 8, "chords", "Am F C E  Am F E Am", "lead", ["triangle", 0.5, 0.07], "melody", "\n            A4 - - - C5 - B4 - | A4 - - - F4 - - - |\n            G4 - - - E4 - G4 - | G#4 - - - - - . . |\n            A4 - - - C5 - E5 - | D5 - - - C5 - A4 - |\n            B4 - - - G#4 - E4 - | A4 - - - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 - - - F2 - - -"]], "drums", ". . . . . . . ."])]);
  $M.MUSIC = MUSIC;
  TITLE = "Good Homes";
  $M.TITLE = TITLE;
  BANNER = "GOOD HOMES";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 6;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#3a2a4a";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet"];
  $M.BOXED = BOXED;
  PANEL = "#1e1a26";
  $M.PANEL = PANEL;
  LOG_BG = "#141018";
  $M.LOG_BG = LOG_BG;
  INK = "#f0ecf4";
  $M.INK = INK;
  INK_DIM = "#a8a0b4";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#c8a0f0";
  $M.ACCENT = ACCENT;
  GOOD = "#90e0a0";
  $M.GOOD = GOOD;
  BAD = "#f07070";
  $M.BAD = BAD;
  TALK = "#a8d0f0";
  $M.TALK = TALK;
  GOLD = "#f0d060";
  $M.GOLD = GOLD;
  MAD = "#e0a0f0";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "pal", "#f8d8a8", "roll", "#7a7282"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "gang", "journal", "story", "ending"];
  $M.PAGED = PAGED;
  HELP = "GOOD HOMES\n\nArrow keys / WASD   move; walk into people and\n                    animals to talk (ask them to\n                    move PAST), into a friend to\n                    change places, into a latch,\n                    a hook or a door to try it\nSpace  wait         Z  wait for something to happen\n       (the Wait button can also wait till dark,\n       or till morning)\nTab    swap to another of the gang\nF      your knack: Bark, Pounce, Speak or Hide\nT      talk to someone beside you: a friend's\n       orders (come, stay, give, take) are there too\nU      use something\nE      search (the dog sniffs)\nI      the gang          J  the journal\nM      map          V / B  sound / music on and off\n+ / -  zoom         N  new game\n\nAs children: find out about the pet shop. Talk to\npeople; the journal keeps what you learn.\n\nAs pets: by day you sit in your cage, and when a\ncustomer comes you choose how to behave. By night\n(8 till 7) the shop is yours. The mouse gets out\nthrough the bars and opens the others' latches;\neach of you has a knack the others haven't. At seven\nin the morning her spell pulls every pet she hasn't\nsold back to its cage, and everything she owns back\nwhere it belongs.\n\nThe moon is full at midnight on Sunday.\n\nFights: walk into it (a d20 under Pluck to hit).\nWhen it bites, you roll under Quick to dodge. Knocked\nout, you're back in your cage (or wherever you live\nnow) at once.\n\nGamepad: d-pad moves, A waits or chooses, B backs\nout, X your knack, Y the gang, LB uses, RB swaps,\nView map, Start menu.\n\nEscape closes this; Space, Return or a tap turns\nthe page.\n";
  $M.HELP = HELP;
  CLUES = $d(["posters", "Three children missing in three weeks: Ben Oduya, then Tommy Dale, then Lucy Fenn.", "opened", "The pet shop opened the day after Ben went missing.", "tommy", "The pet shop's puppy spells T-O-M.", "tommy_home", "The Hendersons' new puppy, Rex, scratches T-O-M in the dirt when you whisper 'Tommy'.", "biscuit", "Mrs. Pennywhistle's new cat, Biscuit, brought her Ben Oduya's library card.", "lucy", "The pet shop's rabbit cries when anyone says 'Lucy'.", "lucy_home", "The Hendersons' new rabbit thumps her foot three times when you whisper 'Lucy'.", "witches", "A Field Guide to Witches: a witch's magic lives in her wand. Turned on her, with her own words said out loud, it undoes every spell she ever cast. At the full moon, what a witch has changed stays changed.", "backdoor", "The pet shop's back door, in the alley, is never locked at night. 'Let them come,' she said.", "coil", "Mr. Coil buys a mouse every Wednesday for his python, Monty, who eats it on Thursday at six. He keeps it in a glass tank with a brick on the lid.", "malkin", "The witch has a great black cat called Malkin.", "sick", "Nobody buys a pet that looks poorly. Coal dust does it.", "changed", "The witch has made pets of us. At the full moon, midnight on Sunday, it's for good.", "hook", "Her key hangs on a hook behind the counter, too high for anything without wings.", "words", "Her book: the words of unchanging, said with her wand in hand, undo all she's done.", "wand", "She sleeps with her wand on the nightstand.", "houses", "Old Tom: Rose Cottage has a cat flap, the Hendersons a dog flap, the Major an open window and a letterbox, Coil a coal chute.", "den", "Strays wait out the day in the den under the bandstand."]);
  $M.CLUES = CLUES;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait_menu")], ["swap", "Swap", $attr(self, "swap")], ["knack", "Knack", $attr(self, "knack")], ["talk", "Talk", $attr(self, "talk_near")], ["use", "Use", $attr(self, "use_menu")], ["gang", "Gang", $attr(self, "show_gang")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.kids = [];
      self.cur = 0;
      self.interrupt = false;
      self.pending = [];
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "knack"), "y", $attr(self, "show_gang"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "swap")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["Tab x X", $attr(self, "swap"), "f F", $attr(self, "knack"), "z Z", $attr(self, "wait_until"), "t T", $attr(self, "talk_near")])));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    show_sheet: function () {
      const self = this;
      self.show_gang();
      return null;
    },
    make_kid: $static((i, who) => {
      let rng, mods, stats;
      rng = random.Random($fmt("%s:%s:%d", [$get(who, "name"), $get(who, "nature"), i]));
      mods = $get($get(NATURES, $get(who, "nature")), 1);
      stats = (($167) => {
        const $r = new $D();
        let s;
        for (const $168 of $167) {
          s = $168;
          $r.set(s, Math.max(6, Math.min(15, ((Math.floor(roll("3d6", rng) / 2) + 5) + mods.get(s, 0)))));
        }
        return $r;
      })(STATS);
      return $d(["i", i, "name", $get(who, "name"), "sex", $get(who, "sex"), "hair", $get(who, "hair"), "skin", $get(who, "skin"), "shirt", $get(who, "shirt"), "nature", $get(who, "nature"), "animal", $get($get(NATURES, $get(who, "nature")), 0), "stats", stats, "hp", 10, "maxhp", 10, "state", "kid", "owner", null, "area", ["city"], "pos", null, "with", true, "item", null, "sooty", false, "held", 0, "out", 0, "hide", 0, "rescued", false, "fed_at", null]);
    }),
    random_who: $static((rng, nature, used = []) => {
      let sex, names;
      sex = rng.choice("MF");
      names = (($169) => {
        const $r = [];
        let n;
        for (const $170 of $169) {
          n = $170;
          if (!(!$in(n, used))) continue;
          $r.push(n);
        }
        return $r;
      })(((sex === "M") ? BOY_NAMES : GIRL_NAMES));
      return $d(["name", rng.choice(names), "sex", sex, "hair", rng.choice($b.sorted(HAIR, null, null)), "skin", rng.randrange($b.len(SKINS)), "shirt", rng.choice($b.sorted(SHIRTS, null, null)), "nature", nature]);
    }),
    ask_gang: function (done, i = 0, made = null) {
      const self = this;
      let rng, left, start, state, read, preview, sheet, renamed, surprise, chosen, heading, sub;
      made = ($T(made) ? made : []);
      if ((i >= 4)) {
        done(made);
        return null;
      }
      rng = random.Random();
      left = (($174) => {
        const $r = [];
        let n;
        for (const $175 of $174) {
          n = $175;
          if (!(!$in(n, (($176) => {
            const $r = [];
            let k;
            for (const $177 of $176) {
              k = $177;
              $r.push($get(k, "nature"));
            }
            return $r;
          })(made)))) continue;
          $r.push(n);
        }
        return $r;
      })(NATURES);
      start = self.random_who(rng, rng.choice(left), (($178) => {
        const $r = [];
        let k;
        for (const $179 of $178) {
          k = $179;
          $r.push($get(k, "name"));
        }
        return $r;
      })(made));
      state = $d(["sex", $get(start, "sex")]);
      read = (w) => {
        let name;
        name = $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 12), () => $get(start, "name"));
        return self.make_kid(i, $d(["name", name, "sex", $or($get(w, "sex"), () => "M"), "hair", $get(w, "hair"), "skin", $n.index(SKIN_NAMES, $get(w, "skin")), "shirt", $get(w, "shirt"), "nature", $get(w, "nature")]));
      };
      preview = (w) => {
        let k, pal, rows;
        k = read(w);
        {
          const $180 = kid_art(k);
          const $181 = $u($180);
          pal = $181[0];
          rows = $181[1];
        }
        return art_pixels(pal, rows);
      };
      sheet = (w) => {
        let k, nat, lines, out;
        k = read(w);
        nat = $get(NATURES, $get(k, "nature"));
        lines = [$n.join("  ", (($182) => {
          const $r = [];
          let s;
          for (const $183 of $182) {
            s = $183;
            $r.push($fmt("%s %d", [s, $get($get(k, "stats"), s)]));
          }
          return $r;
        })(STATS)), "", $fmt("%s: %s.", [$get(k, "nature"), $get(nat, 2)])];
        out = [[$n.join("\n", lines), INK, F(...MONO)]];
        $n.append(out, [$fmt("If a witch got hold of %s, %s'd be %s: %s", [((i === 0) ? "you" : $get(k, "name")), ((i === 0) ? "you" : (($get(k, "sex") === "M") ? "he" : "she")), pet_name(k), $get(KNACK_HELP, $get(k, "animal"))]), INK_DIM, F("Helvetica", 11)]);
        return out;
      };
      renamed = (w) => {
        let pool;
        if (!$eq($get(w, "sex"), $get(state, "sex"))) {
          $set(state, "sex", $get(w, "sex"));
          pool = (($get(w, "sex") === "M") ? BOY_NAMES : GIRL_NAMES);
          return rng.choice((($184) => {
            const $r = [];
            let n;
            for (const $185 of $184) {
              n = $185;
              if (!(!$in(n, (($186) => {
                const $r = [];
                let k;
                for (const $187 of $186) {
                  k = $187;
                  $r.push($get(k, "name"));
                }
                return $r;
              })(made)))) continue;
              $r.push(n);
            }
            return $r;
          })(pool));
        }
        return null;
      };
      surprise = (w) => {
        let fresh;
        fresh = self.random_who(rng, rng.choice(left), (($188) => {
          const $r = [];
          let k;
          for (const $189 of $188) {
            k = $189;
            $r.push($get(k, "name"));
          }
          return $r;
        })(made));
        return $d(["hair", $get(fresh, "hair"), "skin", $get(SKIN_NAMES, $get(fresh, "skin")), "shirt", $get(fresh, "shirt"), "nature", $get(fresh, "nature")]);
      };
      chosen = (w) => {
        let fill_in, r, n;
        if ((w == null)) {
          if ((i === 0)) {
            done(null);
            return null;
          }
          fill_in = $b.list(made);
          r = random.Random();
          for (const $190 of NATURES) {
            n = $190;
            if (!$in(n, (($191) => {
              const $r = [];
              let k;
              for (const $192 of $191) {
                k = $192;
                $r.push($get(k, "nature"));
              }
              return $r;
            })(fill_in))) {
              $n.append(fill_in, self.make_kid($b.len(fill_in), self.random_who(r, n, (($193) => {
                const $r = [];
                let k;
                for (const $194 of $193) {
                  k = $194;
                  $r.push($get(k, "name"));
                }
                return $r;
              })(fill_in))));
            }
          }
          done(fill_in);
          return null;
        }
        self.ask_gang(done, (i + 1), $add(made, [read(w)]));
        return null;
      };
      heading = ((i === 0) ? "GOOD HOMES" : $fmt1("AND YOUR FRIEND, %d OF 3", i));
      sub = ((i === 0) ? "Little Hollow, the first week of the summer holidays, 1987. Three children are missing. First: you." : "Every one of you is a different sort of friend.");
      self.shell.ask_form(((i === 0) ? "You" : $fmt1("Friend %d of 3", i)), $d(["heading", [heading, F("Helvetica", 15, "bold")], "subheading", sub, "name", $get(start, "name"), "name_label", "Name:", "sexes", [["M", "A boy"], ["F", "A girl"]], "sex", $get(start, "sex"), "renamed", renamed, "size", 11, "fields", [$d(["kind", "choice", "key", "hair", "label", "Hair", "values", $b.sorted(HAIR, null, null), "default", $get(start, "hair"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "skin", "label", "Skin", "values", $b.list(SKIN_NAMES), "default", $get(SKIN_NAMES, $get(start, "skin")), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "shirt", "label", "Shirt", "values", $b.sorted(SHIRTS, null, null), "default", $get(start, "shirt"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "nature", "label", "A friend who's", "values", left, "default", $get(start, "nature"), "menu", true, "label_width", 8])], "preview", preview, "preview_column", 1, "preview_zoom", 7, "sheet", sheet, "sheet_wrap", 360, "actions", [["Surprise me", surprise]], "begin", ((i < 3) ? "Next" : "Begin"), "cancel", true]), chosen);
      return null;
    },
    new_game: function (gang = null) {
      const self = this;
      let home, k, got;
      if ((gang == null)) {
        if ($T($getattr(self, "headless", false))) {
          gang = Game.default_gang(random.Random(1));
        } else {
          got = (g) => {
            if ((g == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              g = Game.default_gang(random.Random());
            }
            self.new_game(g);
            return null;
          };
          self.ask_gang(got);
          return null;
        }
      }
      self.setup_world(random.randrange(2147483648));
      self.kids = gang;
      self.cur = 0;
      self.p = $get(self.kids, 0);
      self.flags = new $S();
      self.clues = [];
      self.st = $d(["phase", "kid", "susp", 0, "open", [], "key", "hook", "wand", "stand", "study", false, "words", false, "npc", $d(["tommy", "shop", "lucy", "shop", "budgie", "shop"]), "done", [], "visit", null, "freed", [], "beaten", [], "news", [], "ended", null]);
      self.turn = 0;
      self.half = 0;
      self.city_pos = null;
      self.pending = [];
      self.dnames();
      self.paint_people();
      self.reset_view();
      self.shell.log_clear();
      home = self.get_area(["bld", "home"]);
      for (const $195 of self.kids) {
        k = $195;
        $set(k, "area", $b.list(home.key));
        $set(k, "pos", null);
      }
      { const $196 = home, $197 = [3, 2];
        self.area = $196;
        self.pos = $197;
      }
      $set(self.p, "pos", $b.list(self.pos));
      self.say("Little Hollow. Monday, 09:00.", "quest");
      self.say($fmt1("The first morning of the summer holidays, and nobody's allowed out alone. There are posters on every lamp post: MISSING, three faces, three names. %s are round at your house.", self.names_list(1)), "info");
      self.say("Mum says to stick together. Everyone in Little Hollow says the same thing about the new pet shop on the High Street: the cleverest pets you ever saw.", "info");
      self.say("Walk into people to talk to them. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    names_list: function (first = 0) {
      const self = this;
      let ns;
      ns = (($198) => {
        const $r = [];
        let k;
        for (const $199 of $198) {
          k = $199;
          $r.push($get(k, "name"));
        }
        return $r;
      })($slice(self.kids, first));
      return $add(($n.join(", ", $slice(ns, null, -1)) + " and "), $get(ns, -1));
    },
    paint_people: function () {
      const self = this;
      let tiles, k, name, pal, rows, px;
      tiles = $d([]);
      for (const $200 of self.kids) {
        k = $200;
        for (const $201 of [[$fmt1("kid%d", $get(k, "i")), kid_art(k)], [$fmt1("pet%d", $get(k, "i")), pet_art(k)]]) {
          const $202 = $u($201);
          name = $202[0];
          const $203 = $u($202[1]);
          pal = $203[0];
          rows = $203[1];
          px = art_pixels(pal, rows);
          $set(tiles, name, px);
          $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
          SPRITES.add(name);
        }
      }
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, (($204) => {
        const $r = new $S();
        let n;
        for (const $205 of $204) {
          n = $205;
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
      let kids, city, k;
      self.setup_world($b.int($get(g, "seed")));
      kids = $b.list($get(g, "kids"));
      if ((($b.len(kids) !== 4) || (($206) => {
        let k;
        for (const $207 of $206) {
          k = $207;
          if (!$in(k.get("animal"), ANIMALS)) return true;
        }
        return false;
      })(kids))) {
        throw $err("ValueError", "bad gang");
      }
      self.kids = kids;
      self.cur = $modn($b.int(g.get("cur", 0)), 4);
      self.p = $get(self.kids, self.cur);
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.st = $dict($get(g, "st"));
      self.turn = $b.int(g.get("turn", 0));
      self.half = 0;
      self.pending = [];
      self.dnames();
      self.reset_view();
      self.paint_people();
      city = self.get_area(["city"]);
      city.seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      self.city_pos = g.get("city_pos");
      self.area = self.get_area($b.tuple($get(g, "key")));
      self.pos = (($208) => {
        const $r = [];
        let v;
        for (const $209 of $208) {
          v = $209;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      for (const $210 of self.kids) {
        k = $210;
        {
          const $211 = 0;
          $set(k, "out", $211);
          $set(k, "held", $211);
        }
      }
      self.say($fmt1("Little Hollow, %s.", self.date_text()), "quest");
      self.say("Back again. Press ? for help.", "info");
      self.layout();
      if ($T(self.st.get("ended"))) {
        self.show_ending();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      self.writeback();
      return $d(["seed", $get(self.world, "seed"), "kids", self.kids, "cur", self.cur, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    can_save: function () {
      const self = this;
      return $T(self.kids);
    },
    dnames: function () {
      const self = this;
      $set(self.world, "dnames", $d(["me", ($T(self.kids) ? $get($get(self.kids, 0), "name") : "you"), "words", $get(self.world, "words")]));
      return $get(self.world, "dnames");
    },
    pet: function () {
      const self = this;
      return ($get(self.st, "phase") !== "kid");
    },
    animal: function (k = null) {
      const self = this;
      k = ($T(k) ? k : self.p);
      return ($T(self.pet()) ? $get(k, "animal") : null);
    },
    kstat: function (k, s) {
      const self = this;
      let v;
      v = $get($get(k, "stats"), s);
      if ($T(self.pet())) {
        v = $iadd(v, $get(ANIMAL_MODS, $get(k, "animal")).get(s, 0));
      }
      return v;
    },
    he: $static((k) => {
      return (($get(k, "sex") === "M") ? "he" : "she");
    }),
    him: $static((k) => {
      return (($get(k, "sex") === "M") ? "him" : "her");
    }),
    his: $static((k) => {
      return (($get(k, "sex") === "M") ? "his" : "her");
    }),
    what: function (k) {
      const self = this;
      return ($T(self.pet()) ? $fmt("%s, %s", [$get(k, "name"), pet_name(k)]) : $get(k, "name"));
    },
    playable: function (k) {
      const self = this;
      return $in($get(k, "state"), ["kid", "caged", "free"]);
    },
    cage_of: function (k) {
      const self = this;
      let shop, w, a;
      shop = self.get_area(["bld", "shop"]);
      w = self.world;
      a = $get(k, "animal");
      if ((a === "dog" || a === "cat")) {
        return $get(shop.pens, $n.index($get(w, "pens"), a));
      }
      if ((a === "bird")) {
        return $get(shop.birdcages, $n.index($get(w, "birdcages"), "bird"));
      }
      return $get(shop.tanks, $n.index($get(w, "tanks"), "mouse"));
    },
    npc_pen: function (role) {
      const self = this;
      let shop;
      shop = self.get_area(["bld", "shop"]);
      return $get(shop.pens, $n.index($get(self.world, "pens"), role));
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
        if (!$in($get(key, 1), SITES)) {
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
      return ((m >= DUSK) || (m < DAWN));
    },
    where: function (role) {
      const self = this;
      let st, v, h, site, a, b, m;
      st = $or($getattr(self, "st", null), () => $d([]));
      if ((role === "witch")) {
        if ((self.st.get("ended") === "won")) {
          return null;
        }
        m = self.clock();
        if (((self.day_no() === 6) && ($le($get(SUNDAY_OUT, 0), m) && $lt(m, $get(SUNDAY_OUT, 1))))) {
          return null;
        }
        return (((DAWN <= m) && (m < DUSK)) ? "shop" : null);
      }
      v = st.get("visit");
      if (($T(v) && $eq($get(v, 0), role) && $lt(self.turn, $get(v, 1)))) {
        return "shop";
      }
      if ((role === "tommy" || role === "lucy")) {
        return st.get("npc", $d([])).get(role);
      }
      if ((role === "biscuit")) {
        return "penny";
      }
      if ((role === "fair")) {
        return null;
      }
      h = self.now().hour;
      for (const $212 of HOURS.get(role, [])) {
        const $213 = $u($212);
        site = $213[0];
        a = $213[1];
        b = $213[2];
        if (($le(a, h) && $lt(h, b))) {
          return site;
        }
      }
      return null;
    },
    settle: function (area) {
      const self = this;
      if ((area.kind === "city")) {
        self.populate_city(area);
      } else {
        self.settle_people(area);
        self.settle_foes(area);
        self.apply_state(area);
      }
      self.sync_kids(area);
      return null;
    },
    settle_people: function (area) {
      const self = this;
      let w, sid, here, free, rng, role, spot, m;
      w = self.world;
      sid = area.site;
      area.mobs = (($214) => {
        const $r = [];
        let m;
        for (const $215 of $214) {
          m = $215;
          if (!(((m.kid != null) || $T(m.hostile) || ($T(m.role) && $eq(self.where(m.role), sid))))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      here = (($216) => {
        const $r = new $S();
        let m;
        for (const $217 of $216) {
          m = $217;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      free = (() => {
        const $r = [];
        let y, x;
        for (let $219 = 0, $219e = area.h; $219 < $219e; $219 += 1) {
          y = $219;
          for (let $220 = 0, $220e = area.w; $220 < $220e; $220 += 1) {
            x = $220;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start) && !($T(area.mob_at(x, y))) && (y < UPSTAIRS_Y)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:%s:%d", [$get(w, "seed"), sid, Math.floor(self.turn / 60)]));
      rng.shuffle(free);
      for (const $221 of ROLES) {
        role = $221;
        if (($in(role, here) || (role === "oldtom") || !$eq(self.where(role), sid))) {
          continue;
        }
        spot = null;
        if ((role === "tommy" || role === "lucy")) {
          spot = self.npc_spot(role, sid);
        } else if ((role === "biscuit")) {
          spot = area.spots.get("1");
        } else if (((sid === "shop") && (role !== "witch"))) {
          spot = rng.choice((() => {
            const $r = [];
            let x, y;
            for (let $223 = 9, $223e = 20; $223 < $223e; $223 += 1) {
              x = $223;
              for (const $224 of [8, 9, 11]) {
                y = $224;
                $r.push([x, y]);
              }
            }
            return $r;
          })());
        } else {
          spot = area.spots.get(role);
        }
        if (($T(spot) && $T(area.mob_at(...spot)))) {
          spot = null;
        }
        if (!$T(spot)) {
          if (!$T(free)) {
            continue;
          }
          spot = $n.pop(free);
        }
        m = make_person(w, role, ...spot);
        if ((role === "tommy" || role === "lucy" || role === "biscuit" || role === "witch")) {
          m.roam = null;
        }
        $n.append(area.mobs, m);
      }
      return null;
    },
    npc_spot: function (role, sid) {
      const self = this;
      if ((sid === "shop")) {
        return self.npc_pen(role);
      }
      if ((sid === "henders")) {
        return ((role === "tommy") ? [10, 1] : [2, 2]);
      }
      return null;
    },
    settle_foes: function (area) {
      const self = this;
      let sid, rng, spots, x, y;
      sid = area.site;
      area.mobs = (($225) => {
        const $r = [];
        let m;
        for (const $226 of $225) {
          m = $226;
          if (!(!$T(m.hostile))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      if ((!($T(self.pet())) || !($T(self.night())))) {
        return null;
      }
      if (((sid === "shop") && !$in("malkin", $get(self.st, "beaten")))) {
        rng = random.Random($fmt("%s:malkin:%d", [$get(self.world, "seed"), self.day_no()]));
        spots = (() => {
          const $r = [];
          let x, y;
          for (let $228 = 2, $228e = 20; $228 < $228e; $228 += 1) {
            x = $228;
            for (let $229 = 6, $229e = 13; $229 < $229e; $229 += 1) {
              y = $229;
              if (!((($get($get(area.grid, y), x) === "boards") && !($T(area.mob_at(x, y)))))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        {
          const $230 = rng.choice(spots);
          const $231 = $u($230);
          x = $231[0];
          y = $231[1];
        }
        $n.append(area.mobs, make_foe("malkin", x, y));
      }
      if (((sid === "coil") && !$in("monty", $get(self.st, "beaten")))) {
        if (!($T(area.mob_at(8, 2)))) {
          $n.append(area.mobs, make_foe("monty", 8, 2));
        }
      }
      return null;
    },
    populate_city: function (area) {
      const self = this;
      let g, m;
      area.mobs = (($232) => {
        const $r = [];
        let m;
        for (const $233 of $232) {
          m = $233;
          if (!(((m.kid != null) || ($T(m.hostile) && $T(self.pet()))))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      if (($T(self.pet()) && !((($234) => {
        let m;
        for (const $235 of $234) {
          m = $235;
          if ((m.kind === "goose")) return true;
        }
        return false;
      })(area.mobs)) && !$in("goose", $get(self.st, "beaten")))) {
        g = make_foe("goose", ($get(POND, 0) - 7), $get(POND, 1));
        $n.append(area.mobs, g);
      }
      if (($T(self.night()) || !($T(self.pet())))) {
        if (!($T(area.mob_at(...TOM_SPOT)))) {
          m = make_person(self.world, "oldtom", ...TOM_SPOT);
          m.roam = null;
          $n.append(area.mobs, m);
        }
      }
      return null;
    },
    apply_state: function (area) {
      const self = this;
      let g, st, sid, what, cage, v, w, opened, i, p, asleep, x, y, t, _, s, who;
      g = area.grid;
      st = self.st;
      sid = area.site;
      area.dark = $and(self.night(), () => $or(self.pet(), () => (sid === "shop")));
      area.items = $d([]);
      for (const $236 of ["key", "wand"]) {
        what = $236;
        v = st.get(what, "");
        if ((typeof v === "string" && $n.startswith(v, "floor:"))) {
          {
            const $237 = $n.split(v, ":");
            const $238 = $u($237);
            _ = $238[0];
            s = $238[1];
            x = $238[2];
            y = $238[3];
          }
          if ($eq(s, sid)) {
            $set(area.items, [$b.int(x), $b.int(y)], what);
          }
        }
      }
      if ((sid === "shop")) {
        w = self.world;
        opened = (($239) => {
          const $r = new $S();
          let p;
          for (const $240 of $239) {
            p = $240;
            $r.add($b.tuple(p));
          }
          return $r;
        })($get(st, "open"));
        { let $241n = 0; for (const $241 of area.pens) {
          i = $241n++;
          p = $241;
          who = $get($get(w, "pens"), i);
          $set($get(g, $get(p, 1)), $get(p, 0), ($in(p, opened) ? "pen_open" : ((who === "kittens") ? "pen_kittens" : "pen")));
        } }
        { let $242n = 0; for (const $242 of area.birdcages) {
          i = $242n++;
          p = $242;
          who = $get($get(w, "birdcages"), i);
          $set($get(g, $get(p, 1)), $get(p, 0), ($in(p, opened) ? "birdcage_open" : (((who === "budgie") && ($get(st, "npc").get("budgie") === "shop")) ? "birdcage_budgie" : "birdcage")));
        } }
        { let $243n = 0; for (const $243 of area.tanks) {
          i = $243n++;
          p = $243;
          who = $get($get(w, "tanks"), i);
          $set($get(g, $get(p, 1)), $get(p, 0), ($in(p, opened) ? "tank_open" : ((who === "hamsters") ? "tank_hamsters" : "tank")));
        } }
        $set($get(g, 5), 23, (($get(st, "key") === "hook") ? "keyhook_key" : "keyhook"));
        $set($get(g, 15), 19, (($get(st, "wand") === "stand") ? "nightstand_wand" : "nightstand"));
        asleep = $and(self.night(), () => (st.get("ended") !== "won"));
        {
          const $244 = ($T(asleep) ? "bed_witch" : "bed");
          $set($get(g, 15), 20, $244);
          $set($get(g, 15), 21, $244);
        }
        $set($get(g, 5), 16, ($T($get(st, "study")) ? "studydoor_open" : "studydoor"));
      }
      cage = $d(["henders", [10, 1], "major", [7, 1], "coil", [2, 3]]);
      if ($in(sid, cage)) {
        {
          const $245 = $get(cage, sid);
          const $246 = $u($245);
          x = $246[0];
          y = $246[1];
        }
        t = $get($d(["henders", "kennel", "major", "birdcage", "coil", "bricktank"]), sid);
        if ($in(sid, $get(st, "freed"))) {
          $set($get(g, y), x, $get(CAGES, t));
        } else if (((sid === "major") && ($get(st, "npc").get("budgie") === "major"))) {
          $set($get(g, y), x, "birdcage_budgie");
        } else {
          $set($get(g, y), x, t);
        }
      }
      return null;
    },
    sync_kids: function (area) {
      const self = this;
      let k, pos, m, base;
      if (!$T(self.kids)) {
        return null;
      }
      area.mobs = (($247) => {
        const $r = [];
        let m;
        for (const $248 of $247) {
          m = $248;
          if (!((m.kid == null))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      for (const $249 of self.kids) {
        k = $249;
        if (($eq($get(k, "i"), self.cur) || !$eq($b.tuple($or($get(k, "area"), () => [])), area.key) || !$in($get(k, "state"), ["kid", "caged", "free", "confined"]))) {
          continue;
        }
        pos = $get(k, "pos");
        if (((pos == null) || $T(area.mob_at(...pos)) || ((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos)))) {
          base = ((area === $getattr(self, "area", null)) ? self.pos : area.start);
          pos = $or($K(self.near_free, self, [area, ...base], {who: k}), () => base);
        }
        $set(k, "pos", $b.list(pos));
        m = Mob($mod(($T(self.pet()) ? "pet%d" : "kid%d"), $get(k, "i")), $get(k, "name"), ...pos);
        m.kid = $get(k, "i");
        m.ally = true;
        m.title = self.what(k);
        $n.append(area.mobs, m);
      }
      return null;
    },
    place_companion: function () {
      const self = this;
      if (($T($getattr(self, "kids", null)) && $T($getattr(self, "area", null)))) {
        self.writeback();
        self.sync_kids(self.area);
      }
      return null;
    },
    writeback: function () {
      const self = this;
      let m;
      if ((!$T(self.kids) || !($T($getattr(self, "area", null))))) {
        return null;
      }
      for (const $251 of self.area.mobs) {
        m = $251;
        if (((m.kid != null) && $eq($b.tuple($or($get($get(self.kids, m.kid), "area"), () => [])), self.area.key))) {
          $set($get(self.kids, m.kid), "pos", [m.x, m.y]);
        }
      }
      if ($T(self.playable(self.p))) {
        $set(self.p, "area", $b.list(self.area.key));
        $set(self.p, "pos", $b.list(self.pos));
      }
      return null;
    },
    near_free: $f(function (a, x, y, limit = 400, who = null) {
      const self = this;
      let seen, q, cx, cy, dx, dy, n;
      { const $252 = new $S([[x, y]]), $253 = deque([[x, y]]);
        seen = $252;
        q = $253;
      }
      while (($T(q) && ($b.len(seen) < limit))) {
        {
          const $254 = q.popleft();
          const $255 = $u($254);
          cx = $255[0];
          cy = $255[1];
        }
        if ((!$eq([cx, cy], [x, y]) && $T(self.kid_can(who, a, cx, cy)) && !$in($get($get(a.grid, cy), cx), OPEN_CAGES) && !($T(a.mob_at(cx, cy))) && !$in([cx, cy], a.links) && !(((a === $getattr(self, "area", null)) && $eq([cx, cy], self.pos))))) {
          return [cx, cy];
        }
        for (const $256 of DIRS) {
          const $257 = $u($256);
          dx = $257[0];
          dy = $257[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && ($in($get($get(a.grid, $get(n, 1)), $get(n, 0)), WALKABLE) || $in($get($get(a.grid, $get(n, 1)), $get(n, 0)), $bits("|", HIGH, OPEN_CAGES))))) {
            seen.add(n);
            $n.append(q, n);
          }
        }
      }
      return null;
    }, ["a", "x", "y", "limit", "who"]),
    refresh_people: function () {
      const self = this;
      let a, before, m;
      a = self.area;
      before = (($258) => {
        const $r = new $S();
        let m;
        for (const $259 of $258) {
          m = $259;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      self.writeback();
      self.settle(a);
      if ((a.kind === "inside")) {
        for (const $260 of a.mobs) {
          m = $260;
          if (($T(m.role) && !$in(m.role, before) && !$in(m.role, ANIMAL_ROLES) && $in([m.x, m.y], self.visible))) {
            self.say($fmt1("%s comes in.", self.speaker(m)), "info");
          }
        }
      }
      return null;
    },
    enter: function (area, pos, sound = "door", can = null) {
      const self = this;
      let old, left, k;
      old = $getattr(self, "area", null);
      self.writeback();
      left = [];
      if (((old != null) && (old !== area))) {
        for (const $261 of self.kids) {
          k = $261;
          if (($eq($get(k, "i"), self.cur) || !($T($get(k, "with"))) || !$eq($b.tuple($or($get(k, "area"), () => [])), old.key) || !($T(self.can_follow(k))))) {
            continue;
          }
          if (($T(can) && !($T(can(k))))) {
            $n.append(left, k);
            continue;
          }
          $set(k, "area", $b.list(area.key));
          $set(k, "pos", null);
          if (($get(k, "state") === "caged")) {
            $set(k, "state", "free");
          }
        }
      }
      self.area = area;
      self.pos = $b.list(pos);
      $set(self.p, "area", $b.list(area.key));
      $set(self.p, "pos", $b.list(pos));
      self.settle(area);
      for (const $262 of left) {
        k = $262;
        self.say($fmt1("%s can't come that way, and waits for you.", $get(k, "name")), "info");
      }
      self.sound.play(sound);
      self.layout();
      self.save();
      self.on_arrival();
      return null;
    },
    can_follow: function (k) {
      const self = this;
      if ($in($get(k, "state"), ["kid", "free"])) {
        return true;
      }
      if (($get(k, "state") !== "caged")) {
        return false;
      }
      return (($get(k, "animal") === "mouse") || $in($b.tuple($or($get(k, "pos"), () => [])), (($263) => {
        const $r = new $S();
        let p;
        for (const $264 of $263) {
          p = $264;
          $r.add($b.tuple(p));
        }
        return $r;
      })($get(self.st, "open"))));
    },
    go_outside: function () {
      const self = this;
      let sid;
      sid = self.area.site;
      self.enter(self.get_area(["city"]), self.front_of(sid));
      return null;
    },
    front_of: function (sid) {
      const self = this;
      let city, pos, link;
      city = self.get_area(["city"]);
      for (const $265 of city.links.items()) {
        const $266 = $u($265);
        pos = $266[0];
        link = $266[1];
        if ($eq(link, ["bld", sid])) {
          return [$get(pos, 0), ($get(pos, 1) + (($get($get(SITES, sid), 3) === "N") ? 1 : -1))];
        }
      }
      return city.start;
    },
    on_arrival: function () {
      const self = this;
      let a;
      a = self.area;
      if (((a.site === "shop") && !($T(self.pet())) && $T(self.night()))) {
        self.caught();
        return null;
      }
      if (((a.site === "home") && $T(self.pet()))) {
        self.say("Home. Your own home, that smells of your own life. Mum's asleep upstairs, with the light on.", "info");
      }
      if (((a.site === "coil") && $T(self.pet()) && $T(self.night()) && (($267) => {
        let m;
        for (const $268 of $267) {
          m = $268;
          if ((m.kind === "monty")) return true;
        }
        return false;
      })(a.mobs))) {
        self.say("Mr. Coil's kitchen, dark and warm. The vivarium's lid is open. Something long moves on the floor.", "bad");
      }
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let sid, keeper, area, shop;
      if (($get(link, 0) === "bld")) {
        sid = $get(link, 1);
        if ($T(self.pet())) {
          self.animal_enters(sid, x, y);
          return null;
        }
        keeper = $get(KEEPER, sid);
        if (((sid !== "home") && !$eq(self.where(keeper), sid))) {
          self.say($fmt1("%s is shut. Nobody's in.", cap($get($get(SITES, sid), 0))), "info");
          return null;
        }
        if (((sid === "shop") && !((($269) => (OPEN <= $269) && ($269 < CLOSE))(self.clock())))) {
          self.say("The shop's shut. CLOSED, the sign says, in green curly writing. Something big and black watches you from behind the glass.", "info");
          return null;
        }
        area = self.get_area(["bld", sid]);
        self.city_pos = [x, y];
        self.enter(area, area.start);
        self.say($fmt1("You go into %s.", $get($get(SITES, sid), 0)), "info");
      } else if (($get(link, 0) === "back")) {
        shop = self.get_area(["bld", "shop"]);
        if (!($T(self.pet()))) {
          if (!(((self.clock() >= BEDTIME) || (self.clock() < (6 * 60))))) {
            self.say("The pet shop's back door. Bolted. DELIVERIES ONLY. A pet flap, low down, that smells of cat.", "info");
            return null;
          }
          self.say("The back door of Thistlewick's. It isn't locked. It isn't even shut. It swings open on its own, as if somebody were expecting you.", "bad");
        } else {
          self.say("You push through the pet flap.", "info");
        }
        self.city_pos = [x, y];
        self.enter(shop, shop.backdoor_in);
      }
      return null;
    },
    animal_enters: function (sid, x, y) {
      const self = this;
      let a, area, ways, p, t, known;
      a = self.animal();
      if ((sid === "shop")) {
        self.say("The shop's front door is shut. There's a pet flap in the back door, round in the alley.", "info");
        return null;
      }
      area = self.get_area(["bld", sid]);
      ways = (($270) => {
        const $r = [];
        let p, t;
        for (const $271 of $270) {
          const $272 = $u($271);
          p = $272[0];
          t = $272[1];
          if (!($in(a, self.entry_users(sid, t)))) continue;
          $r.push([p, t]);
        }
        return $r;
      })($b.sorted(area.entries.items(), null, null));
      if (!$T(ways)) {
        known = $b.sorted(new $S(area.entries.values()), null, null);
        self.say($fmt("The door's shut%s. No way in, for %s.", [($T(known) ? $fmt1(", and there's %s", $n.join(" and ", (($273) => {
          const $r = [];
          let t;
          for (const $274 of $273) {
            t = $274;
            $r.push(an($get(ENTRY_NAMES, t)));
          }
          return $r;
        })(known))) : ""), an($get(KNACK_NOUN, a))]), "info");
        return null;
      }
      {
        const $275 = $get(ways, 0);
        const $276 = $u($275);
        p = $276[0];
        t = $276[1];
      }
      self.city_pos = [x, y];
      self.say($get(ENTER_LINE, t), "info");
      self.enter(area, inside_of(area, p), "door", (($s, $t) => ((k, s = $s, t = $t) => $in($get(k, "animal"), self.entry_users(s, t))))(sid, t));
      return null;
    },
    entry_users: $static((sid, t) => {
      return ENTRY_USERS.get([sid, t], ENTRY_USERS.get(t, new $S()));
    }),
    leave_by: function (x, y) {
      const self = this;
      let a, t, an_, sid, city, spot;
      a = self.area;
      t = $get(a.entries, [x, y]);
      an_ = self.animal();
      sid = a.site;
      if (!($T(self.pet()))) {
        if ((sid === "shop")) {
          self.say("You'd better not.", "info");
        } else {
          self.say($fmt1("A %s.", $get(ENTRY_NAMES, t)), "info");
        }
        return null;
      }
      if (!$in(an_, self.entry_users(sid, t))) {
        self.say($fmt("You'd never get through %s, not as %s.", [("that " + $get(ENTRY_NAMES, t)), an($get(KNACK_NOUN, an_))]), "info");
        return null;
      }
      self.say($get(EXIT_LINE, t), "info");
      city = self.get_area(["city"]);
      spot = ((sid === "shop") ? [$get(BACKDOOR, 0), ($get(BACKDOOR, 1) - 1)] : self.front_of(sid));
      self.enter(city, spot, "door", ((k) => $in($get(k, "animal"), self.entry_users(sid, t))));
      return null;
    },
    pass_time: function (minutes, quiet = false) {
      const self = this;
      let _;
      self.interrupt = false;
      for (let $277 = 0, $277e = minutes; $277 < $277e; $277 += 1) {
        _ = $277;
        self.turn = (self.turn + 1);
        self.timers();
        if (($T(self.overlay) || $T(self.interrupt) || $T(self.st.get("ended")))) {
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
      if (($attr(self, "half") >= 1)) {
        self.half = (self.half - 1);
        self.turn = (self.turn + 1);
        if ($T(self.p.get("hide"))) {
          { const $278 = self.p, $279 = "hide"; $set($278, $279, ($get($278, $279) - 1)); }
        }
        self.timers();
        if ((($mod(self.turn, 10) === 0) && (self.area === a))) {
          self.refresh_people();
        }
        if ((self.area === a)) {
          self.noises();
        }
      }
      if (($T(self.overlay) || (self.area !== a) || $T(self.st.get("ended")))) {
        self.render();
        self.run_pending();
        return null;
      }
      for (const $280 of $b.list(a.mobs)) {
        mob = $280;
        if (($T(self.overlay) || (self.area !== a) || $T($get(self.p, "out")))) {
          break;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.foe_act(mob);
        } else if ((mob.kid != null)) {
          self.follow_act(mob);
        } else if ($T(mob.roam)) {
          self.wander(mob);
        }
      }
      if ((self.area === a)) {
        self.writeback();
        self.watched();
      }
      self.render();
      self.run_pending();
      return null;
    },
    timers: function () {
      const self = this;
      let t, st, mins, cid, ct, v, k;
      t = self.turn;
      st = self.st;
      mins = self.clock();
      if ($T(st.get("ended"))) {
        return null;
      }
      if ((!($T(self.pet())) && (t >= FORCED))) {
        self.come_for_you();
        return null;
      }
      if ((!($T(self.pet())) && (mins === BEDTIME))) {
        self.say("Nine o'clock. Somewhere, your mum's looking at the clock.", "info");
      }
      for (const $281 of $get(self.world, "customers").items()) {
        const $282 = $u($281);
        cid = $282[0];
        ct = $282[1];
        if (($eq(t, ct) && !$in(cid, $get(st, "done")))) {
          $n.append(self.pending, ["customer", cid]);
          self.interrupt = true;
        }
      }
      v = st.get("visit");
      if (($T(v) && $eq(t, $get(v, 1)))) {
        $set(st, "visit", null);
      }
      if (!($T(self.pet()))) {
        return null;
      }
      if ((mins === DAWN)) {
        self.dawn();
      }
      if ((mins === DUSK)) {
        self.dusk();
      }
      if (((self.day_no() === 6) && $eq(mins, $get(SUNDAY_OUT, 0)))) {
        self.say("Sunday. The witch puts on her hat, takes her wand, and goes out with a basket. 'Moonwort, my darlings. For tonight.' The door locks behind her.", "mad");
      }
      for (const $283 of self.kids) {
        k = $283;
        if ((($get(k, "state") === "confined") && ($get(k, "owner") === "coil") && ($get(k, "fed_at") != null) && $ge(t, $get(k, "fed_at")))) {
          self.eaten(k);
        }
      }
      if ((t >= FULL_MOON)) {
        self.the_end("moon");
      }
      return null;
    },
    next_moment: function () {
      const self = this;
      let now, m, marks, day0, d, later, at;
      now = self.turn;
      m = self.clock();
      marks = [];
      day0 = (($sub(now, m) + (9 * 60)) - (9 * 60));
      for (const $284 of [0, 1]) {
        d = $284;
        for (const $285 of ($T(self.pet()) ? [DAWN, OPEN, CLOSE, DUSK] : [(8 * 60), OPEN, CLOSE, BEDTIME])) {
          at = $285;
          $n.append(marks, ((day0 + $mul(d, DAY)) + at));
        }
      }
      marks = $iadd(marks, $b.list($get(self.world, "customers").values()));
      marks = $iadd(marks, (($286) => {
        const $r = [];
        let k;
        for (const $287 of $286) {
          k = $287;
          if (!($T($get(k, "fed_at")))) continue;
          $r.push($get(k, "fed_at"));
        }
        return $r;
      })(self.kids));
      $n.append(marks, FULL_MOON);
      if (!($T(self.pet()))) {
        $n.append(marks, FORCED);
      }
      later = (($288) => {
        const $r = [];
        let x;
        for (const $289 of $288) {
          x = $289;
          if (!$gt(x, now)) continue;
          $r.push(x);
        }
        return $r;
      })(marks);
      return ($T(later) ? $max2(1, $min2($sub($b.min(later), now), (12 * 60))) : 60);
    },
    wait_menu: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.open_menu("Wait:", [["A moment", $attr(self, "wait")], ["Until something happens", $attr(self, "wait_until")], ["Until dark (8 pm)", (() => self.wait_till(DUSK))], ["Until morning (7 am)", (() => self.wait_till(DAWN))], ["Never mind", (() => null)]]);
      return null;
    },
    too_risky_to_wait: function () {
      const self = this;
      if ((($290) => {
        let m;
        for (const $291 of $290) {
          m = $291;
          if (($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6))) return true;
        }
        return false;
      })(self.area.mobs)) {
        self.say("Not with that about.", "bad");
        return true;
      }
      return false;
    },
    wait_until: function () {
      const self = this;
      let n;
      if ((!($T(self.ready())) || $T(self.too_risky_to_wait()))) {
        return null;
      }
      n = self.next_moment();
      self.say("You wait.", "info");
      self.pass_time(n);
      if (!$T(self.overlay)) {
        self.say($fmt1("It's %s.", self.date_text()), "info");
      }
      return null;
    },
    wait_till: function (at) {
      const self = this;
      let n;
      if ((!($T(self.ready())) || $T(self.too_risky_to_wait()))) {
        return null;
      }
      n = $or($mod($sub(at, self.clock()), DAY), () => DAY);
      self.say($fmt1("You settle down to wait for %s.", ((at === DUSK) ? "dark" : "morning")), "info");
      self.pass_time(n);
      if (!$T(self.overlay)) {
        self.say($fmt1("It's %s.", self.date_text()), "info");
      }
      return null;
    },
    skip_to: function (target) {
      const self = this;
      while (((self.turn < (target - 1)) && !($T(self.st.get("ended"))))) {
        self.turn = (self.turn + 1);
        self.timers();
      }
      if (!($T(self.st.get("ended")))) {
        self.turn = (self.turn + 1);
        self.timers();
      }
      return null;
    },
    run_pending: function () {
      const self = this;
      let kind, arg;
      while (($T(self.pending) && !$T(self.menu) && !($T(self.st.get("ended"))))) {
        {
          const $292 = $n.pop(self.pending, 0);
          const $293 = $u($292);
          kind = $293[0];
          arg = $293[1];
        }
        if ((kind === "customer")) {
          self.customer(arg);
        }
      }
      return null;
    },
    dawn: function () {
      const self = this;
      let st, moved, k, sooty, left;
      st = self.st;
      $set(st, "open", []);
      $set(st, "key", "hook");
      $set(st, "wand", "stand");
      $set(st, "study", false);
      $set(st, "beaten", []);
      moved = [];
      for (const $294 of self.kids) {
        k = $294;
        if ($in($get(k, "state"), ["caged", "free", "confined"])) {
          $set(k, "hp", $get(k, "maxhp"));
        }
        $set(k, "item", null);
        $set(k, "hide", 0);
        if (($get(k, "state") === "free")) {
          $n.append(moved, k);
          self.send_home(k);
        } else if (($get(k, "state") === "caged")) {
          $set(k, "pos", $b.list(self.cage_of(k)));
          $set(k, "area", ["bld", "shop"]);
        }
      }
      sooty = (($295) => {
        const $r = [];
        let k;
        for (const $296 of $295) {
          k = $296;
          if (!((($get(k, "state") === "caged") && $T($get(k, "sooty"))))) continue;
          $r.push(k);
        }
        return $r;
      })(self.kids);
      left = self.nights_left();
      self.say($fmt1("Seven o'clock.%s", ((($297) => {
        let k;
        for (const $298 of $297) {
          k = $298;
          if (($get(k, "state") === "caged")) return true;
        }
        return false;
      })(moved) ? (" " + "A tug, like a fish-hook behind your ribs, and you're back in your cage, wherever you were.") : "")), "quest");
      if ($T(sooty)) {
        { const $299 = st, $300 = "susp"; $set($299, $300, ($get($299, $300) + 1)); }
        self.say($fmt1("The witch comes down in her dressing gown, sniffs, and looks at %s for a long time. 'Coal dust,' she says. 'Clever little things, aren't we.'", $n.join(" and ", (($301) => {
          const $r = [];
          let k;
          for (const $302 of $301) {
            k = $302;
            $r.push($get(k, "name"));
          }
          return $r;
        })(sooty))), "mad");
      } else if ((left <= 1)) {
        self.say("The witch comes down singing, and doesn't open the shop. 'Tonight, my darlings! Tonight's the night!'", "mad");
      } else {
        self.say($mod(random.choice(WITCH_MORNING), $d(["n", left, "s", ((left === 1) ? "" : "s")])), "mad");
      }
      self.jump_to_me();
      self.clean_cache();
      return null;
    },
    send_home: function (k) {
      const self = this;
      $set(k, "with", false);
      $set(k, "item", null);
      if (($get(k, "owner") == null)) {
        $set(k, "state", "caged");
        $set(k, "area", ["bld", "shop"]);
        $set(k, "pos", $b.list(self.cage_of(k)));
      } else if (($get(k, "owner") === "penny")) {
        $set(k, "state", "free");
        $set(k, "area", ["bld", "penny"]);
        $set(k, "pos", $b.list($get(self.get_area(["bld", "penny"]).spots, "2")));
      } else {
        $set(k, "state", "free");
        $set(k, "area", ["city"]);
        $set(k, "pos", [$add($get(DEN, 0), random.randint(0, 1)), $get(DEN, 1)]);
      }
      return null;
    },
    jump_to_me: function () {
      const self = this;
      let k, key;
      k = self.p;
      key = $b.tuple($get(k, "area"));
      if ((!$eq(key, self.area.key) || !$eq($b.list($get(k, "pos")), self.pos))) {
        self.area = self.get_area(key);
        self.pos = $b.list($get(k, "pos"));
      }
      self.settle(self.area);
      if ($T(self.shown)) {
        self.layout();
      }
      return null;
    },
    clean_cache: function () {
      const self = this;
      let key, a;
      for (const $303 of $b.list(self.cache.items())) {
        const $304 = $u($303);
        key = $304[0];
        a = $304[1];
        if ((a !== self.area)) {
          self.settle(a);
        }
      }
      return null;
    },
    dusk: function () {
      const self = this;
      let st, k, left;
      st = self.st;
      for (const $305 of self.kids) {
        k = $305;
        $set(k, "sooty", false);
      }
      left = self.nights_left();
      if ((self.area.site === "shop")) {
        self.say($fmt1("Eight o'clock. The witch turns the sign to CLOSED, puts out the lights and goes up the stairs. 'Sleep tight, my darlings. %s.' Something big and black drops off the counter without a sound: Malkin.", ((left > 1) ? $fmt1("Only %d more nights till the moon", left) : "The moon tonight")), "mad");
      } else {
        self.say("Eight o'clock. The lights go out in the pet shop.", "info");
      }
      for (const $306 of self.kids) {
        k = $306;
        if ((($get(k, "state") === "free") && ($get(k, "owner") != null) && !$eq($get(k, "i"), self.cur) && !(($T($get(k, "with")) && $eq($b.tuple($get(k, "area")), self.area.key))))) {
          $set(k, "area", ["bld", "shop"]);
          $set(k, "pos", null);
          $set(k, "with", false);
          if ((self.area.site === "shop")) {
            self.say($fmt1("Through the pet flap comes %s, to join you.", self.what(k)), "pal");
          }
        }
      }
      self.settle(self.area);
      self.clean_cache();
      if ($T(self.shown)) {
        self.layout();
      }
      return null;
    },
    nights_left: function () {
      const self = this;
      return Math.max(0, Math.floor((((FULL_MOON - self.turn) + DAY) - 1) / DAY));
    },
    noises: function () {
      const self = this;
      let a, st, light, risks, k, roll, r, animal, pos;
      a = self.area;
      if (((a.site !== "shop") || !($T(self.night())) || !($T(self.pet())))) {
        return null;
      }
      st = self.st;
      light = (1 + $mul(0.35, $get(st, "susp")));
      risks = [];
      for (const $307 of self.kids) {
        k = $307;
        if ((!$eq($b.tuple($or($get(k, "area"), () => [])), a.key) || !($T(self.playable(k))))) {
          continue;
        }
        pos = ($eq($get(k, "i"), self.cur) ? self.pos : $get(k, "pos"));
        r = $d(["dog", 0.09, "bird", 0.035]).get($get(k, "animal"), 0);
        if (($T(pos) && ($get(pos, 1) >= UPSTAIRS_Y) && $T(r))) {
          $n.append(risks, [r, $get(k, "animal")]);
        }
      }
      roll = random.random();
      for (const $308 of risks) {
        const $309 = $u($308);
        r = $309[0];
        animal = $309[1];
        if ($lt(roll, $mul(r, light))) {
          self.wake($get($d(["dog", "the floorboards creak under your paws", "bird", "a wing clips the lampshade, and it rattles"]), animal));
          return null;
        }
        roll = $sub(roll, $mul(r, light));
      }
      return null;
    },
    wake: function (why) {
      const self = this;
      let st, k, m, to;
      st = self.st;
      self.say($fmt1("%s. In the bed, the witch sits bolt upright. Her eyes glow green in the dark. 'WELL,' she says. 'WELL, WELL.'", cap(why)), "bad");
      self.sound.play("horror");
      { const $310 = st, $311 = "susp"; $set($310, $311, ($get($310, $311) + 1)); }
      self.say("She doesn't shout. She doesn't need to. With one flick of her wand you're all back in your cages, and she sits in the dark beside you with her wand across her knees, till morning.", "mad");
      for (const $312 of self.kids) {
        k = $312;
        if ((($get(k, "state") === "free") && ($get(k, "owner") == null))) {
          self.send_home(k);
        } else if (($get(k, "state") === "caged")) {
          $set(k, "pos", $b.list(self.cage_of(k)));
          $set(k, "area", ["bld", "shop"]);
        }
        $set(k, "item", null);
      }
      $set(st, "open", []);
      { const $313 = "hook", $314 = "stand";
        $set(st, "key", $313);
        $set(st, "wand", $314);
      }
      $set(st, "study", false);
      self.jump_to_me();
      m = self.clock();
      to = ($modn((DAWN - m), DAY) || DAY);
      self.skip_to($add(self.turn, to));
      self.interrupt = true;
      return null;
    },
    watched: function () {
      const self = this;
      let a, w, k, pos, st_open;
      a = self.area;
      if (((a.site !== "shop") || !($T(self.pet())) || (self.where("witch") !== "shop"))) {
        return null;
      }
      w = (($315) => {
        let m;
        for (const $316 of $315) {
          m = $316;
          if (!((m.role === "witch"))) continue;
          return m;
        }
        return null;
      })(a.mobs);
      if (!$T(w)) {
        return null;
      }
      for (const $317 of self.kids) {
        k = $317;
        if ((!$eq($b.tuple($or($get(k, "area"), () => [])), a.key) || ($get(k, "owner") != null))) {
          continue;
        }
        pos = ($eq($get(k, "i"), self.cur) ? self.pos : $get(k, "pos"));
        if ((!$T(pos) || $eq($b.tuple(pos), $b.tuple(self.cage_of(k))))) {
          continue;
        }
        if (($eq($get(k, "i"), self.cur) && $T(k.get("hide")))) {
          continue;
        }
        if (((($b.abs($sub($get(pos, 0), w.x)) + $b.abs($sub($get(pos, 1), w.y))) <= 8) && $T(self.line_clear(a, w.x, w.y, $get(pos, 0), $get(pos, 1))))) {
          { const $318 = self.st, $319 = "susp"; $set($318, $319, ($get($318, $319) + 1)); }
          self.say($fmt1("'Out, are we?' The witch has you by the scruff before you can move. 'Back you go, %s.' She latches the cage with a click, and looks at it, and at you, for a long time.", (($get(k, "animal") === "mouse") ? "my little mouse" : "my pet")), "mad");
          $set(k, "state", "caged");
          $set(k, "pos", $b.list(self.cage_of(k)));
          $set(k, "with", false);
          st_open = (($320) => {
            const $r = [];
            let p;
            for (const $321 of $320) {
              p = $321;
              if (!(!$eq($b.tuple(p), $b.tuple(self.cage_of(k))))) continue;
              $r.push(p);
            }
            return $r;
          })($get(self.st, "open"));
          $set(self.st, "open", st_open);
          if ($eq($get(k, "i"), self.cur)) {
            self.pos = $b.list($get(k, "pos"));
          }
          self.sync_kids(a);
          self.apply_state(a);
          return null;
        }
      }
      return null;
    },
    caught: function () {
      const self = this;
      self.transform("caught");
      return null;
    },
    come_for_you: function () {
      const self = this;
      self.transform("forced");
      return null;
    },
    transform: function (how) {
      const self = this;
      let st, shop, k, pages, lines, m, to;
      st = self.st;
      $set(st, "phase", "pet");
      shop = self.get_area(["bld", "shop"]);
      for (const $322 of self.kids) {
        k = $322;
        $set(k, "state", "caged");
        $set(k, "area", $b.list(shop.key));
        $set(k, "pos", $b.list(self.cage_of(k)));
        $set(k, "with", false);
        $set(k, "item", null);
        {
          const $323 = $get(ANIMAL_HP, $get(k, "animal"));
          $set(k, "maxhp", $323);
          $set(k, "hp", $323);
        }
      }
      $K(self.learn, self, ["changed"], {quiet: true});
      pages = [((how === "caught") ? STORY_CAUGHT : STORY_FORCED)];
      lines = [];
      for (const $325 of self.kids) {
        k = $325;
        $n.append(lines, $mod($get(TURNS, $get(k, "animal")), $d(["n", ($T($get(k, "i")) ? $get(k, "name") : "you"), "s", ($T($get(k, "i")) ? "" : ""), "p", pet_name(k), "he", (!($T($get(k, "i"))) ? "you" : self.he(k)), "his", (!($T($get(k, "i"))) ? "your" : self.his(k))])));
      }
      $n.append(pages, $n.join("\n\n", lines));
      $n.append(pages, $mod(STORY_CAGED, $d(["words", "full moon"])));
      self.sound.play("spell");
      self.cache = $d([]);
      shop = self.get_area(["bld", "shop"]);
      self.area = shop;
      self.pos = $b.list($get(self.p, "pos"));
      m = self.clock();
      to = ($modn((DAWN - m), DAY) || DAY);
      if ((to < (12 * 60))) {
        self.skip_to($add(self.turn, to));
      }
      self.jump_to_me();
      self.story($n.join("\n\n", pages));
      self.interrupt = true;
      self.save();
      return null;
    },
    story: function (text) {
      const self = this;
      self.overlay = "story";
      self.overlay_text = text;
      self.text_page = 0;
      self.paged_for = "story";
      self.render();
      return null;
    },
    customer: function (cid) {
      const self = this;
      let who, day, hour, wants, owner, st, here, cands;
      {
        const $326 = $get(CUSTOMERS, cid);
        const $327 = $u($326);
        who = $327[0];
        day = $327[1];
        hour = $327[2];
        wants = $327[3];
        owner = $327[4];
      }
      st = self.st;
      if (($in(cid, $get(st, "done")) || $T(st.get("ended")))) {
        return null;
      }
      $n.append($get(st, "done"), cid);
      $set(st, "visit", [who, (self.turn + 40)]);
      here = (self.area.site === "shop");
      if ($T(here)) {
        self.refresh_people();
        self.say($get(WANT_LINES, cid), "talk");
      }
      cands = (($328) => {
        const $r = [];
        let k;
        for (const $329 of $328) {
          k = $329;
          if (!((($get(k, "state") === "caged") && $in($get(k, "animal"), wants) && $T(self.pet())))) continue;
          $r.push(k);
        }
        return $r;
      })(self.kids);
      random.shuffle(cands);
      if (($T(cands) && !$T(here))) {
        self.say($add($fmt1("At the pet shop, %s", $n.lower($get($get(WANT_LINES, cid), 0))), $slice($get(WANT_LINES, cid), 1)), "talk");
      }
      self.choose_pet(cid, owner, cands);
      return null;
    },
    choose_pet: function (cid, owner, cands) {
      const self = this;
      let k, who, mine, name, title, items, noun;
      if (!$T(cands)) {
        self.npc_sold(cid, owner);
        self.run_pending();
        return null;
      }
      k = $n.pop(cands, 0);
      who = $get(OWNER_NAMES, owner);
      if ($T($get(k, "sooty"))) {
        self.say($fmt("%s peers at %s. 'Ugh. That one looks poorly. What's all that black stuff?' %s's passed over.", [cap(who), $get(k, "name"), $get(k, "name")]), "good");
        self.choose_pet(cid, owner, cands);
        return null;
      }
      mine = $eq($get(k, "i"), self.cur);
      name = ($T(mine) ? "you" : $get(k, "name"));
      if ((owner === "coil")) {
        title = $fmt("The witch reaches into the tank for %s. 'This one, I think, Mr. Coil. It's been TROUBLE.' What %s?", [name, ($T(mine) ? "do you do" : $fmt1("does %s do", self.he(k)))]);
        items = [["Burrow under the straw", (() => self.hide_from(cid, owner, cands, k))], ["Keep very, very still", (() => self.adopt(k, owner, $fmt1("Mr. Coil holds %s up by the tail. 'Plump.' Into a cardboard box, and the lid goes on.", $get(k, "name"))))], ["Bite his finger", (() => self.adopt(k, owner, "'Ow! Feisty. Monty LIKES feisty.' Into a cardboard box, and the lid goes on."))]];
      } else {
        title = $fmt("%s look%s at %s. 'Oh, this one!' What %s?", [cap(who), ($n.startswith(who, "the ") ? "" : "s"), name, ($T(mine) ? "do you do" : $fmt1("does %s do", self.he(k)))]);
        noun = $get($d(["dog", "Growl and snap", "cat", "Hiss and scratch", "bird", "Shriek and peck", "mouse", "Bite"]), $get(k, "animal"));
        items = [[$fmt1("Be adorable (go home with %s)", who), (() => self.adopt(k, owner, $fmt("You can't help it: %s %s. %s is sold.", [$get(k, "name"), $get(ADORABLE, $get(k, "animal")), $get(k, "name")])))], ["Sit still, and hope", (() => self.maybe_adopt(cid, owner, cands, k, 0.35))], [noun, (() => self.maybe_adopt(cid, owner, cands, k, 0.1, true))]];
      }
      self.open_menu(title, items);
      $set(self.menu, "locked", true);
      self.interrupt = true;
      return null;
    },
    hide_from: function (cid, owner, cands, k) {
      const self = this;
      if ($T($K(self.test, self, [k, "Quick"], {label: "burrowing"}))) {
        self.say($fmt1("Straw, straw, straw. The witch's fingers go right past %s. 'Oh, never mind it. Have a white one, from the back.'", $get(k, "name")), "good");
        self.choose_pet(cid, owner, cands);
        return null;
      }
      self.adopt(k, owner, $fmt1("The witch's fingers close round %s. Into a cardboard box, and the lid goes on.", $get(k, "name")));
      return null;
    },
    maybe_adopt: function (cid, owner, cands, k, p, naughty = false) {
      const self = this;
      let st;
      st = self.st;
      p = $iadd(p, $mul(0.1, $get(st, "susp")));
      if ($T(naughty)) {
        { const $331 = st, $332 = "susp"; $set($331, $332, ($get($331, $332) + 1)); }
        self.say($fmt("%s %s. The witch's smile goes thin.", [$get(k, "name"), $get(NAUGHTY, $get(k, "animal"))]), "info");
      }
      if ($lt(random.random(), p)) {
        self.adopt(k, owner, $fmt("'I'll have that one anyway,' says %s. 'Spirit!' %s is sold.", [$get(OWNER_NAMES, owner), $get(k, "name")]));
        return null;
      }
      self.say($fmt("%s move%s on to look at the others.", [cap($get(OWNER_NAMES, owner)), ($n.startswith($get(OWNER_NAMES, owner), "the ") ? "" : "s")]), "good");
      self.choose_pet(cid, owner, cands);
      return null;
    },
    adopt: function (k, owner, text) {
      const self = this;
      let st, day;
      st = self.st;
      self.say(text, "bad");
      self.sound.play(((owner === "coil") ? "death" : "door"));
      $set(k, "owner", owner);
      $set(k, "with", false);
      $set(k, "item", null);
      $set(k, "sooty", false);
      $set(st, "freed", (($333) => {
        const $r = [];
        let s;
        for (const $334 of $333) {
          s = $334;
          if (!(!$eq(s, owner))) continue;
          $r.push(s);
        }
        return $r;
      })($get(st, "freed")));
      if ((owner === "fair")) {
        $set(k, "state", "away");
        $set(k, "area", null);
        self.say($fmt1("The Fairweathers' car pulls away, with %s on the back seat, looking out of the window, all the way to Cornwall.", $get(k, "name")), "bad");
      } else if ((owner === "penny")) {
        $set(k, "state", "free");
        $set(k, "area", ["bld", "penny"]);
        $set(k, "pos", $b.list($get(self.get_area(["bld", "penny"]).spots, "2")));
        self.say($fmt1("Mrs. Pennywhistle carries %s home to Rose Cottage, to meet Biscuit.", $get(k, "name")), "info");
      } else {
        $set(k, "state", "confined");
        $set(k, "area", ["bld", owner]);
        $set(k, "pos", $b.list($get($d(["henders", [10, 1], "major", [7, 1], "coil", [2, 3]]), owner)));
        if ((owner === "coil")) {
          day = (self.day_no() + 1);
          $set(k, "fed_at", ((day * DAY) + ((FEED_HOUR - 9) * 60)));
          self.say($fmt1("Mr. Coil carries the box home. Monty dines on %s at six.", $get(WEEKDAYS, $modn(day, 7))), "bad");
          $K(self.learn, self, ["coil"], {quiet: true});
        } else {
          self.say($fmt("%s takes %s home: %s.", [cap($get(OWNER_NAMES, owner)), $get(k, "name"), $get($d(["henders", "to the kennel in their back garden", "major", "to a brass cage in his parlour"]), owner)]), "info");
        }
      }
      if ($eq($get(k, "i"), self.cur)) {
        self.next_kid("You're carried out of the shop.");
      } else {
        self.writeback();
        self.settle(self.area);
        self.render();
      }
      self.after_change();
      return null;
    },
    npc_sold: function (cid, owner) {
      const self = this;
      let st, who, day, hour, wants, here, text;
      st = self.st;
      {
        const $336 = $get(CUSTOMERS, cid);
        const $337 = $u($336);
        who = $337[0];
        day = $337[1];
        hour = $337[2];
        wants = $337[3];
        owner = $337[4];
      }
      here = (self.area.site === "shop");
      text = null;
      if (($in("dog", wants) && ($get(st, "npc").get("tommy") === "shop"))) {
        $set($get(st, "npc"), "tommy", ((owner !== "fair") ? owner : null));
        text = "They choose the fluffy puppy. He looks back at you all the way to the door.";
      } else if (($in("rabbit", wants) && ($get(st, "npc").get("lucy") === "shop"))) {
        $set($get(st, "npc"), "lucy", owner);
        text = "They choose the grey rabbit. She doesn't make a sound.";
      } else if (($in("bird", wants) && ($get(st, "npc").get("budgie") === "shop"))) {
        $set($get(st, "npc"), "budgie", owner);
        text = "The Major takes the budgie instead. 'You'll do.'";
      } else if ($in("mouse", wants)) {
        text = "Mr. Coil takes a white mouse from the back, in a cardboard box. The other white mice watch it go.";
      } else if (($in("cat", wants) || $in("dog", wants))) {
        text = "They take one of the kittens.";
      }
      if ($T(text)) {
        if (($T(here) || !($T(self.pet())))) {
          if ($T(here)) {
            self.say(text, "info");
          } else {
            $n.append($get(st, "news"), $fmt("%s, at the pet shop: %s", [$get(WEEKDAYS, $mod(self.day_no(), 7)), $get(WANT_LINES, cid)]));
          }
        }
        if (($T(self.pet()) && !$T(here))) {
          self.say($fmt1("At the pet shop: %s", text), "info");
        }
      }
      if ((self.area.kind === "inside")) {
        self.settle(self.area);
      }
      return null;
    },
    eaten: function (k) {
      const self = this;
      $set(k, "state", "eaten");
      $set(k, "area", null);
      $set(k, "fed_at", null);
      $set(self.st, "eaten_day", self.day_no());
      self.sound.play("horror");
      self.say($fmt1("%s, six o'clock. Across Little Hollow, in a dim kitchen that smells of damp, Mr. Coil lifts the brick off the lid of a glass tank. 'Dinner, Monty.'", $get(WEEKDAYS, $mod(self.day_no(), 7))), "bad");
      self.say($fmt1("You never see %s again.", $get(k, "name")), "bad");
      self.interrupt = true;
      self.after_change();
      return null;
    },
    next_kid: function (why = "") {
      const self = this;
      let d, k;
      for (let $338 = 1, $338e = 5; $338 < $338e; $338 += 1) {
        d = $338;
        k = $get(self.kids, $modn((self.cur + d), 4));
        if (($T(self.playable(k)) && !$eq($get(k, "i"), self.cur))) {
          if ($T(why)) {
            self.say(why, "info");
          }
          self.switch_to($get(k, "i"));
          return true;
        }
      }
      return false;
    },
    after_change: function () {
      const self = this;
      if ((!($T(self.pet())) || $T(self.st.get("ended")))) {
        return null;
      }
      if (!((($339) => {
        let k;
        for (const $340 of $339) {
          k = $340;
          if ($T(self.playable(k))) return true;
        }
        return false;
      })(self.kids))) {
        self.say("Nobody's left in a cage, or out of one, to lift a latch. The days go by.", "bad");
        self.skip_to(FULL_MOON);
      }
      return null;
    },
    switch_to: function (i) {
      const self = this;
      let k, area;
      self.writeback();
      self.cur = i;
      self.p = $get(self.kids, i);
      k = self.p;
      area = self.get_area($b.tuple($get(k, "area")));
      if ((($get(k, "pos") == null) || !($T(area.inside(...$get(k, "pos")))))) {
        $set(k, "pos", $b.list(area.start));
      }
      self.area = area;
      self.pos = $b.list($get(k, "pos"));
      self.settle(self.area);
      if (($get(k, "state") === "caged")) {
        self.say($fmt("You're %s now, in %s cage.", [self.what(k), self.his(k)]), "pal");
      } else {
        self.say($fmt1("You're %s now.", self.what(k)), "pal");
      }
      if ($T(self.shown)) {
        self.layout();
      }
      return null;
    },
    swap: function () {
      const self = this;
      let d, k;
      if (!($T(self.ready()))) {
        return null;
      }
      if (!($T(self.pet()))) {
        self.say("You're the one in charge. The others follow you.", "info");
        return null;
      }
      for (let $341 = 1, $341e = 4; $341 < $341e; $341 += 1) {
        d = $341;
        k = $get(self.kids, $modn((self.cur + d), 4));
        if ($T(self.playable(k))) {
          self.switch_to($get(k, "i"));
          return null;
        }
      }
      self.say("There's nobody else to be.", "info");
      return null;
    },
    can_stand: function (x, y) {
      const self = this;
      return self.kid_can(self.p, self.area, x, y);
    },
    kid_can: function (k, a, x, y) {
      const self = this;
      let t, an_;
      if (!($T(a.inside(x, y)))) {
        return false;
      }
      t = $get($get(a.grid, y), x);
      an_ = (($T(k) && $T(self.pet())) ? $get(k, "animal") : null);
      if ((t === "door" || t === "exit")) {
        return ((an_ == null) && (t === "exit"));
      }
      if ($in(t, WALKABLE)) {
        return true;
      }
      if ($in(t, HIGH)) {
        return (an_ === "cat" || an_ === "bird");
      }
      if ((t === "mousehole")) {
        return (an_ === "mouse");
      }
      if ((t === "water")) {
        return (an_ === "bird");
      }
      if ($in(t, OPEN_CAGES)) {
        return true;
      }
      return false;
    },
    move: function (dx, dy) {
      const self = this;
      let r, fast;
      if (!($T(self.ready()))) {
        return null;
      }
      r = self.step(dx, dy);
      if ((r === "moved" || r === "turn")) {
        fast = ((self.area.kind === "city") && (r === "moved") && (self.animal() !== "mouse"));
        self.end_turn(($T(fast) ? 0.5 : 1));
      }
      return null;
    },
    step: function (dx, dy) {
      const self = this;
      let a, x, y, here, mob, t, link, behind;
      a = self.area;
      { const $342 = $add($get(self.pos, 0), dx), $343 = $add($get(self.pos, 1), dy);
        x = $342;
        y = $343;
      }
      if (!($T(a.inside(x, y)))) {
        if (((a.kind === "inside") && !($T(self.pet())))) {
          self.go_outside();
        } else {
          self.bump();
        }
        return "done";
      }
      here = $get($get(a.grid, $get(self.pos, 1)), $get(self.pos, 0));
      if (($in(here, CAGES) && !(((self.animal() === "mouse") && (here !== "bricktank"))))) {
        mob = a.mob_at(x, y);
        if (($T(mob) && ((mob.kid != null) || $T(mob.role)))) {
          self.bump_mob(mob, x, y);
          return "done";
        }
        self.say("The latch holds. You can't open it from in here: somebody has to open it from outside.", "info");
        self.sound.play("bump");
        return "done";
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        return self.bump_mob(mob, x, y);
      }
      t = $get($get(a.grid, y), x);
      if (((t === "counter") && !($T(self.kid_can(self.p, a, x, y))))) {
        behind = a.mob_at($add(x, dx), $add(y, dy));
        if (($T(behind) && $T(behind.role))) {
          self.start_talk(behind);
          return "done";
        }
      }
      link = a.links.get([x, y]);
      if ($T(link)) {
        self.enter_link(link, x, y);
        return "done";
      }
      if ($in([x, y], a.entries)) {
        self.leave_by(x, y);
        return "done";
      }
      if (((t === "staffdoor") && !($T(self.pet())) && (self.where("witch") === "shop"))) {
        self.say("Miss Thistlewick is round the counter like a shot, between you and the door. 'Staff ONLY, poppets.' Her smile doesn't move.", "mad");
        return "done";
      }
      if (!($T(self.kid_can(self.p, a, x, y)))) {
        self.touch(t, x, y);
        return "done";
      }
      self.pos = [x, y];
      if (($get(self.p, "state") === "caged")) {
        $set(self.p, "state", "free");
      }
      if ((t === "exit")) {
        self.go_outside();
        return "done";
      }
      if ((t === "istairs_up" || t === "istairs_down")) {
        self.stairs(x, y);
        return "done";
      }
      if (((t === "coal") && $T(self.pet()) && !($T($get(self.p, "sooty"))))) {
        $set(self.p, "sooty", true);
        self.say("You roll in the coal dust until you look like something the cat dragged in. Nobody would buy you now.", "info");
      }
      if ($in([x, y], a.items)) {
        self.pick_up(x, y);
        return "turn";
      }
      return "moved";
    },
    bump_mob: function (mob, x, y) {
      const self = this;
      let k, here;
      if ($T(mob.hostile)) {
        self.attack(mob);
        self.end_turn();
      } else if ((mob.kid != null)) {
        k = $get(self.kids, mob.kid);
        here = $get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0));
        if (($T(self.pet()) && $in($get($get(self.area.grid, y), x), CAGES) && (!$in(here, CAGES) || (self.animal() === "mouse")))) {
          self.try_cage($get($get(self.area.grid, y), x), x, y);
          return "done";
        }
        if ((($T($get(k, "with")) || $T(self.hostiles_in_view())) && $T(self.can_follow(k)) && $T(self.can_swap(mob, x, y)))) {
          self.squeeze(mob, x, y);
          return "moved";
        }
        self.friend_menu(k, mob);
      } else if (($T(self.pet()) && $in(mob.role, PET_REACT) && $T(self.can_swap(mob, x, y)))) {
        if ((random.random() < 0.3)) {
          self.start_talk(mob);
        }
        self.squeeze(mob, x, y);
        return "moved";
      } else {
        self.start_talk(mob);
      }
      return "done";
    },
    can_swap: function (mob, x, y) {
      const self = this;
      let a, px, py, here, there;
      a = self.area;
      {
        const $344 = self.pos;
        const $345 = $u($344);
        px = $345[0];
        py = $345[1];
      }
      { const $346 = $get($get(a.grid, py), px), $347 = $get($get(a.grid, y), x);
        here = $346;
        there = $347;
      }
      if (((mob.role === "witch") || $in(here, CAGES) || $in(there, CAGES) || !($T(self.kid_can(self.p, a, x, y))) || (here === "istairs_up" || here === "istairs_down" || here === "exit" || here === "door"))) {
        return false;
      }
      if ((mob.kid != null)) {
        return self.kid_can($get(self.kids, mob.kid), a, px, py);
      }
      return ($in(here, WALKABLE) && !$in([px, py], a.entries));
    },
    squeeze: function (mob, x, y, text = null) {
      const self = this;
      { const $348 = $get(self.pos, 0), $349 = $get(self.pos, 1), $350 = [x, y];
        mob.x = $348;
        mob.y = $349;
        self.pos = $350;
      }
      if (($get(self.p, "state") === "caged")) {
        $set(self.p, "state", "free");
      }
      if ($T(text)) {
        self.say(text, "info");
      }
      return null;
    },
    stairs: function (x, y) {
      const self = this;
      let a, dest, spot, movers, m, s;
      a = self.area;
      dest = STAIRS.get([x, y]);
      if (!$T(dest)) {
        return null;
      }
      spot = (!($T(a.mob_at(...dest))) ? dest : $K(self.near_free, self, [a, ...dest], {who: self.p}));
      movers = (($352) => {
        const $r = [];
        let m;
        for (const $353 of $352) {
          m = $353;
          if (!(((m.kid != null) && $T($get($get(self.kids, m.kid), "with")) && $T(self.can_follow($get(self.kids, m.kid)))))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      self.pos = $b.list(spot);
      for (const $354 of movers) {
        m = $354;
        s = $K(self.near_free, self, [a, ...spot], {who: $get(self.kids, m.kid)});
        if ($T(s)) {
          {
            const $356 = s;
            const $357 = $u($356);
            m.x = $357[0];
            m.y = $357[1];
          }
          $set($get(self.kids, m.kid), "state", "free");
        }
      }
      self.sound.play("stairs");
      if (($get(spot, 1) >= UPSTAIRS_Y)) {
        self.say($fmt1("Up the stairs, one at a time%s. Her bedroom: dark, and full of the sound of her snoring.", ($in(self.animal(), ["cat", "mouse"]) ? ", silent as a shadow" : ((self.animal() === "bird") ? ", in one long flutter up the stairwell" : ", with every one creaking"))), "info");
      }
      self.end_turn();
      return null;
    },
    TOUCHABLE: null,
    touch: function (t, x, y) {
      const self = this;
      let a, an_, k, st, m;
      a = self.area;
      an_ = self.animal();
      k = self.p;
      st = self.st;
      if ($in(t, CAGES)) {
        self.try_cage(t, x, y);
        return null;
      }
      if ((t === "pen_kittens" || t === "birdcage_budgie" || t === "tank_hamsters")) {
        self.say($get($d(["pen_kittens", "A basket of kittens, tumbling over each other. Real ones. Lucky things.", "birdcage_budgie", "A green budgie, who says 'Who's a pretty boy?' and means it.", "tank_hamsters", "Two hamsters, asleep in a heap."]), t), "info");
        return null;
      }
      if ((t === "keyhook" || t === "keyhook_key")) {
        if ((t === "keyhook")) {
          self.say("Her key hook. Empty.", "info");
        } else if (!($T(self.pet()))) {
          self.say("A big iron key, on a hook behind the counter.", "info");
        } else if ((an_ !== "bird")) {
          self.say($fmt1("Her key, on a hook high on the wall%s.", ((an_ === "cat") ? ". Even you can't reach it, and you've tried" : ". Far too high")), "info");
          self.learn("hook");
        } else if ($T($get(k, "item"))) {
          self.say("Your beak's full.", "info");
        } else {
          $set(k, "item", "key");
          $set(st, "key", $fmt1("kid:%d", $get(k, "i")));
          self.say("You flutter up to the hook and lift the key off it in your beak. It's heavy. You don't drop it.", "good");
          self.sound.play("gold");
          self.apply_state(a);
        }
        return null;
      }
      if ((t === "studydoor")) {
        if (($get(k, "item") === "key")) {
          $set(st, "study", true);
          $set(k, "item", null);
          $set(st, "key", "floor:shop:16:6");
          self.say("You get the key in the lock and twist your whole body round. Click. The study door swings open. (The key stays in the lock.)", "good");
          self.sound.play("door");
          self.apply_state(a);
        } else {
          self.say("Her study door, and it's locked. PRIVATE, says a card in green ink.", "info");
        }
        return null;
      }
      if ((t === "lectern")) {
        self.read_book();
        return null;
      }
      if ((t === "nightstand" || t === "nightstand_wand")) {
        if ((t === "nightstand")) {
          self.say("The nightstand. A candle stub. No wand.", "info");
        } else if ((an_ === "cat" || an_ === "bird")) {
          if ($T($get(k, "item"))) {
            self.say("Your mouth's full already.", "info");
          } else {
            $set(k, "item", "wand");
            $set(st, "wand", $fmt1("kid:%d", $get(k, "i")));
            self.say("You take her wand off the nightstand, very, very gently. It's warm, and it hums against your teeth.", "good");
            self.sound.play("spell");
            $K(self.learn, self, ["wand"], {quiet: true});
            self.apply_state(a);
          }
        } else if ((an_ === "dog")) {
          self.say("It's on the nightstand by her head. You'd knock the candle over, and her with it.", "info");
        } else {
          self.say("Her wand. It's ten times as long as you are.", "info");
        }
        return null;
      }
      if ((t === "bed_witch")) {
        self.say("Miss Thistlewick, asleep, snoring like a kettle. Her gloves are off. Her hands are green, and her nails are long and yellow.", "mad");
        return null;
      }
      if ((t === "fishtank")) {
        m = Mob("pet0", "Gordon", x, y);
        m.role = "gordon";
        m.known = true;
        m.title = "Gordon, a goldfish";
        if ($T(self.pet())) {
          self.start_talk(m);
        } else {
          self.say("A goldfish, going round and round. It looks at you as if it's trying to remember something.", "info");
        }
        return null;
      }
      if ((t === "feeder")) {
        self.say($fmt1("White mice, a dozen of them, for selling%s", ($T(self.pet()) ? ". They squeak at you: 'Run! RUN!'" : ".")), "info");
        return null;
      }
      if ((t === "hutch")) {
        m = a.mob_at(x, y);
        self.say($fmt1("A rabbit hutch%s.", ($T(m) ? ", with a grey rabbit in it" : ", empty")), "info");
        return null;
      }
      if ((t === "vivarium")) {
        self.say($fmt1("Monty's vivarium: glass, a heat lamp, a log%s.", ($T(self.night()) ? ", and nobody in it" : ", and coiled round the log, twelve feet of python, watching you")), ($T(self.pet()) ? "bad" : "info"));
        return null;
      }
      if ((t === "bookcase")) {
        if (((a.site === "library") && !($T(self.pet())))) {
          self.read_guide();
        } else if ((a.site === "shop")) {
          self.say("Spellbooks, in languages that wriggle when you look at them.", "info");
        } else {
          self.say("Books.", "info");
        }
        return null;
      }
      if ((t === "noticeboard")) {
        if ($T(self.pet())) {
          self.say($fmt1("The posters: MISSING. Ben, Tommy, Lucy, and four new ones. %s. Your own faces.", self.names_list()), "bad");
        } else {
          self.say("MISSING: BEN ODUYA, 10. TOMMY DALE, 9. LUCY FENN, 10. Three school photographs, three smiles.", "info");
          self.learn("posters");
        }
        return null;
      }
      if (((t === "bed") && (a.site === "home") && !($T(self.pet())))) {
        if (((self.clock() >= (20 * 60)) || (self.clock() < (6 * 60)))) {
          self.sleep();
        } else {
          self.say("Your bed. It's the middle of the day.", "info");
        }
        return null;
      }
      if ((t === "cauldron")) {
        self.say("A cauldron, bubbling green, all by itself. It smells of nettles and wet dog.", "mad");
        return null;
      }
      if ((t === "counter" || t === "shelf" || t === "wardrobe")) {
        self.say(($T(self.pet()) ? $get($d(["counter", "The counter. Too high to climb.", "shelf", "Shelves. You can't climb them, not like this.", "wardrobe", "A tall wardrobe."]), t) : $fmt1("%s.", cap(an(t)))), "info");
        return null;
      }
      if ((t === "exit")) {
        self.say("The front door's shut, and you've no hands to open it.", "info");
        return null;
      }
      if ((t === "mousehole")) {
        self.say("A mousehole in the skirting board.", "info");
        return null;
      }
      if ((t === "water")) {
        self.say("The duck pond. You'd sink.", "info");
        return null;
      }
      if ((t === "tv")) {
        self.say($fmt1("The telly: the local news. A picture of %s.", ($T(self.pet()) ? "the four of you" : "Ben Oduya")), "info");
        return null;
      }
      if ((t === "sweetjars")) {
        self.say("Jars of sherbet lemons, pear drops, gobstoppers.", "info");
        return null;
      }
      self.bump();
      return null;
    },
    try_cage: function (t, x, y) {
      const self = this;
      let a, an_, m, occupant, sid, k;
      a = self.area;
      an_ = self.animal();
      if (!($T(self.pet()))) {
        m = a.mob_at(x, y);
        self.say(((!$T(m) && (a.site !== "shop")) ? EMPTY_CAGE.get(t, "A cage, with a latch.") : (!$T(m) ? "A little padlock, shaped like a cat." : ($in(m.role, ANIMAL_NOISE) ? self.animal_noise(m.role) : "An animal, in a cage."))), "info");
        if (($T(m) && (m.role === "tommy"))) {
          self.learn("tommy");
        }
        if (($T(m) && (m.role === "lucy"))) {
          self.say("You whisper, 'Lucy?' The rabbit goes very still, and then she cries.", "info");
          self.learn("lucy");
        }
        return null;
      }
      if (!$in(an_, $get(OPENERS, t))) {
        self.say($fmt1("You paw at the latch, and nudge it, and %s. It won't come. You need smaller paws, or cleverer ones.", ((an_ === "dog") ? "bark at it" : "peck it")), "info");
        return null;
      }
      if ((a.site === "shop")) {
        $n.append($get(self.st, "open"), [x, y]);
        occupant = a.mob_at(x, y);
        self.say($fmt1("You work the latch loose. Click.%s", (($T(occupant) && $T(occupant.role)) ? (" " + OPENED.get(occupant.role, "")) : "")), "good");
        if (($T(occupant) && (occupant.kid != null))) {
          $set($get(self.kids, occupant.kid), "with", true);
          self.say($fmt1("%s's out!", occupant.name), "pal");
        }
      } else {
        sid = a.site;
        $n.append($get(self.st, "freed"), sid);
        occupant = a.mob_at(x, y);
        if (($T(occupant) && (occupant.kid != null))) {
          k = $get(self.kids, occupant.kid);
          $set(k, "state", "free");
          $set(k, "with", true);
          $set(k, "rescued", true);
          $set(k, "fed_at", null);
          self.say($mod($get(RESCUE, t), $d(["n", $get(k, "name")])), "good");
          self.sound.play("quest");
        } else if ($T(occupant)) {
          self.say($fmt1("You open it. %s looks at you, and doesn't come out. 'Where would I go?'", cap(occupant.title)), "info");
        } else {
          self.say("You open it. It's empty.", "info");
        }
      }
      self.sound.play("door");
      self.apply_state(a);
      self.end_turn();
      return null;
    },
    read_book: function () {
      const self = this;
      let st;
      st = self.st;
      if (!($T(self.pet()))) {
        return null;
      }
      $set(st, "words", true);
      self.learn("words");
      self.say($fmt("Her book lies open on the lectern, as big as a paving stone. You turn the pages with %s. THE WORDS OF UNCHANGING, it says, in green ink. 'Spoke by a Voice, with my Wand in hand, they undo All I have Done, and Do it unto Me.' And then the words: %s.", [$get($d(["dog", "your nose", "cat", "a careful paw", "bird", "your beak", "mouse", "your whole body"]), self.animal()), $n.upper($get(self.world, "words"))]), "quest");
      self.say("(A Voice. Only one of you has a voice a person would understand.)", "info");
      self.sound.play("chant");
      self.end_turn();
      return null;
    },
    read_guide: function () {
      const self = this;
      self.say("You find it on a bottom shelf: A FIELD GUIDE TO WITCHES, 1884. It takes the four of you half an hour.", "info");
      self.pass_time(30);
      self.say("'The Witch is known by her Gloves, which she wears to hide her Hands, which are Green. She cannot abide a Child. She will make of it a Beast, and sell it. Her Power lives in her Wand; and if her own Words be spoke over it, by any Voice, every Change she hath made is unmade, and she is made a Beast herself. What she hath changed, the Full Moon fixes for ever.'", "quest");
      self.learn("witches");
      return null;
    },
    sleep: function () {
      const self = this;
      let m;
      self.say("You all fall asleep in a heap on your bedroom floor.", "info");
      m = self.clock();
      self.pass_time($modn(((8 * 60) - m), DAY));
      if ((!($T(self.pet())) && !$T(self.overlay))) {
        self.say("Morning. Mum's made toast.", "info");
      }
      return null;
    },
    pick_up: function (x, y) {
      const self = this;
      let a, what, k, an_;
      a = self.area;
      what = a.items.get([x, y]);
      k = self.p;
      an_ = self.animal();
      if (((what === "wand") && (an_ === "mouse"))) {
        self.say("Her wand, on the floor. Far too big for you.", "info");
        return null;
      }
      if ($T($get(k, "item"))) {
        self.say($fmt1("%s lies here; your mouth's full.", cap(("her " + what))), "info");
        return null;
      }
      $del(a.items, [x, y]);
      $set(k, "item", what);
      $set(self.st, what, $fmt1("kid:%d", $get(k, "i")));
      self.say($fmt1("You pick up her %s.", what), "good");
      self.sound.play("gold");
      return null;
    },
    search: function () {
      const self = this;
      let a, near, x, y;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      if ((self.animal() === "dog")) {
        self.sniff();
        self.end_turn();
        return null;
      }
      near = (($359) => {
        const $r = [];
        let x, y;
        for (const $360 of $359) {
          const $361 = $u($360);
          x = $361[0];
          y = $361[1];
          if (!((($b.abs($sub(x, $get(self.pos, 0))) + $b.abs($sub(y, $get(self.pos, 1)))) <= 1))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.items);
      if ($T(near)) {
        {
          const $362 = $get(near, 0);
          const $363 = $u($362);
          x = $363[0];
          y = $363[1];
        }
        self.say($fmt("There's her %s, %s.", [$get(a.items, [x, y]), ($eq([x, y], self.pos) ? "here" : "just there")]), "info");
      } else {
        self.say("You look around. Nothing.", "info");
      }
      self.end_turn();
      return null;
    },
    sniff: function () {
      const self = this;
      let here, out, k, key, pos, d, site;
      here = self.area.key;
      out = [];
      for (const $364 of self.kids) {
        k = $364;
        if (($eq($get(k, "i"), self.cur) || $in($get(k, "state"), ["eaten"]))) {
          continue;
        }
        if (($get(k, "state") === "away")) {
          $n.append(out, $fmt1("%s: gone. Just a car's exhaust.", $get(k, "name")));
          continue;
        }
        key = $b.tuple($or($get(k, "area"), () => []));
        if ($eq(key, here)) {
          pos = $or($get(k, "pos"), () => self.pos);
          d = ($b.abs($sub($get(pos, 0), $get(self.pos, 0))) + $b.abs($sub($get(pos, 1), $get(self.pos, 1))));
          $n.append(out, $fmt("%s, %s.", [$get(k, "name"), ((d <= 1) ? "right here" : $fmt1("%s, close", ((($get(pos, 1) >= UPSTAIRS_Y) && ($get(self.pos, 1) < UPSTAIRS_Y)) ? "upstairs" : Game.compass_to(self.pos, pos))))]));
        } else {
          site = (($get(key, 0) === "bld") ? $get(key, 1) : null);
          $n.append(out, $fmt("%s, %s.", [$get(k, "name"), (!$T(site) ? "out in the street" : ("at " + $get($get(SITES, site), 0)))]));
        }
      }
      self.say($fmt1("You put your nose down and SNIFF. %s", ($T(out) ? $n.join(" ", out) : "Nobody.")), "info");
      if ((($365) => {
        let m;
        for (const $366 of $365) {
          m = $366;
          if ((m.kind === "malkin")) return true;
        }
        return false;
      })(self.area.mobs)) {
        self.say("And cat. Big, bad-tempered cat.", "bad");
      }
      return null;
    },
    compass_to: $static((a, b) => {
      let dx, dy, ns, ew;
      { const $367 = $sub($get(b, 0), $get(a, 0)), $368 = $sub($get(b, 1), $get(a, 1));
        dx = $367;
        dy = $368;
      }
      ns = ((dy < 0) ? "north" : ((dy > 0) ? "south" : ""));
      ew = ((dx < 0) ? "west" : ((dx > 0) ? "east" : ""));
      if (($b.abs(dy) > (2 * $b.abs(dx)))) {
        ew = "";
      } else if (($b.abs(dx) > (2 * $b.abs(dy)))) {
        ns = "";
      }
      return ("to the " + $or($n.join("-", (($369) => {
        const $r = [];
        let s;
        for (const $370 of $369) {
          s = $370;
          if (!$T(s)) continue;
          $r.push(s);
        }
        return $r;
      })([ns, ew])), () => "side"));
    }),
    light_radius: function () {
      const self = this;
      let a;
      a = self.area;
      if (!($T(self.night()))) {
        return null;
      }
      if (((a.kind === "inside") && !$T(a.dark))) {
        return null;
      }
      return ($T(self.pet()) ? $get(SIGHT, self.animal()) : 6);
    },
    follow_act: function (mob) {
      const self = this;
      let k, a, foes, d, before;
      k = $get(self.kids, mob.kid);
      a = self.area;
      if ((!($T($get(k, "with"))) || !($T(self.can_follow(k))))) {
        return null;
      }
      foes = (($371) => {
        const $r = [];
        let m;
        for (const $372 of $371) {
          m = $372;
          if (!(($T(m.hostile) && (($b.abs($sub(m.x, mob.x)) + $b.abs($sub(m.y, mob.y))) === 1)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if (($T(foes) && $T(self.pet()))) {
        self.kid_bites(k, mob, $get(foes, 0));
        return null;
      }
      d = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      if ((d <= 2)) {
        return null;
      }
      before = [mob.x, mob.y];
      self.path_step(mob, $b.tuple(self.pos), ((x, y) => $and(self.kid_can(k, a, x, y), () => !$in($get($get(a.grid, y), x), ["istairs_up", "istairs_down"]))));
      if ((!$eq([mob.x, mob.y], before) && ($get(k, "state") === "caged"))) {
        $set(k, "state", "free");
      }
      return null;
    },
    path_step: function (mob, goal, ok, limit = 500) {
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
        for (const $373 of DIRS) {
          const $374 = $u($373);
          dx = $374[0];
          dy = $374[1];
          n = [$add($get(cur, 0), dx), $add($get(cur, 1), dy)];
          if (($in(n, prev) || !($T(a.inside(...n))) || !($T(ok(...n))) || $in(n, a.links) || $in(n, a.entries))) {
            continue;
          }
          if ((($T(a.mob_at(...n)) || $eq($b.list(n), self.pos)) && (($b.abs($sub($get(n, 0), $get(goal, 0))) + $b.abs($sub($get(n, 1), $get(goal, 1)))) > 1))) {
            continue;
          }
          if (($T(a.mob_at(...n)) || $eq($b.list(n), self.pos))) {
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
      if ((!($T(a.mob_at(...found))) && !$eq($b.list(found), self.pos))) {
        {
          const $375 = found;
          const $376 = $u($375);
          mob.x = $376[0];
          mob.y = $376[1];
        }
        return true;
      }
      return false;
    },
    test: $f(function (k, s, mod = 0, label = null, quiet = false) {
      const self = this;
      let r, v, ok;
      r = random.randint(1, 20);
      v = self.kstat(k, s);
      ok = $le($add(r, mod), v);
      if (!$T(quiet)) {
        self.say($fmt("(%s: %d%s against %s %d: %s)", [($T(label) ? label : s), r, ($T(mod) ? $fmt1(" %+d", mod) : ""), s, v, ($T(ok) ? "yes" : "no")]), "roll");
      }
      return ok;
    }, ["k", "s", "mod", "label", "quiet"]),
    attack: $f(function (mob, bonus = false) {
      const self = this;
      let k, dmg;
      k = self.p;
      if (!($T(self.pet()))) {
        self.say("You're not getting near that.", "info");
        return null;
      }
      if ($T(self.test(k, "Pluck", ($T(bonus) ? -2 : 0), $fmt1("biting %s", self.the(mob))))) {
        dmg = $mul(roll($get(ANIMAL_BITE, $get(k, "animal"))), ($T(bonus) ? 2 : 1));
        self.hurt(mob, dmg, $fmt("You %s %s for %d.", [$get(BITE_VERB, $get(k, "animal")), self.the(mob), dmg]));
      } else {
        self.say($fmt1("You miss %s.", self.the(mob)), "info");
        self.sound.play("miss");
      }
      return null;
    }, ["mob", "bonus"]),
    kid_bites: function (k, mob, foe) {
      const self = this;
      let dmg;
      if ($le(random.randint(1, 20), self.kstat(k, "Pluck"))) {
        dmg = roll($get(ANIMAL_BITE, $get(k, "animal")));
        self.hurt(foe, dmg, $fmt("%s %s %s for %d.", [$get(k, "name"), (!($n.endswith($get(BITE_VERB, $get(k, "animal")), "h")) ? ($get(BITE_VERB, $get(k, "animal")) + "s") : ($get(BITE_VERB, $get(k, "animal")) + "es")), self.the(foe), dmg]));
      } else {
        self.say($fmt("%s goes for %s and misses.", [$get(k, "name"), self.the(foe)]), "info");
      }
      return null;
    },
    hurt: function (mob, dmg, text) {
      const self = this;
      mob.hp = $sub(mob.hp, dmg);
      self.say(text, "good");
      self.flash(mob.x, mob.y);
      self.sound.play("hit");
      if ((mob.hp <= 0)) {
        self.beaten(mob);
      }
      return null;
    },
    beaten: function (mob) {
      const self = this;
      let a;
      a = self.area;
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      $n.append($get(self.st, "beaten"), mob.kind);
      self.sound.play("kill");
      self.say($get($d(["malkin", "Malkin yowls, spits, and streaks up the stairs like a black comet. He won't be back tonight.", "monty", "Monty hisses, and pours himself back into his vivarium, and coils up to sulk.", "goose", "The goose honks, outraged, and flaps off to the middle of the pond."]), mob.kind), "good");
      if (((mob.kind === "malkin") && (a.site === "shop") && $T(self.night()) && (random.random() < (0.3 * (1 + $mul(0.35, $get(self.st, "susp"))))))) {
        self.wake("Malkin thunders up the stairs and onto her bed");
      }
      return null;
    },
    foe_act: function (mob) {
      const self = this;
      let f, a, targets, m, who, tx, ty, d, high;
      f = $get(FOES, mob.kind);
      a = self.area;
      if (($T(mob.slow) && $T($mod(self.turn, 2)))) {
        return null;
      }
      if ((mob.scared > 0)) {
        mob.scared = (mob.scared - 1);
        self.flee(mob);
        return null;
      }
      targets = (!($T(self.p.get("hide"))) ? [[null, $b.tuple(self.pos)]] : []);
      for (const $377 of a.mobs) {
        m = $377;
        if (((m.kid != null) && $in($get($get(self.kids, m.kid), "state"), ["free"]) && !$in($get($get(a.grid, m.y), m.x), CAGES))) {
          $n.append(targets, [m, [m.x, m.y]]);
        }
      }
      if (!$T(targets)) {
        mob.aware = false;
        self.drift(mob);
        return null;
      }
      {
        const $378 = $b.min(targets, ((t) => ($b.abs($sub($get($get(t, 1), 0), mob.x)) + $b.abs($sub($get($get(t, 1), 1), mob.y)))), null);
        const $379 = $u($378);
        who = $379[0];
        const $380 = $u($379[1]);
        tx = $380[0];
        ty = $380[1];
      }
      d = ($b.abs($sub(tx, mob.x)) + $b.abs($sub(ty, mob.y)));
      if (!$T(mob.aware)) {
        if (((d <= f.sight) && $T(self.line_clear(a, mob.x, mob.y, tx, ty)))) {
          mob.aware = true;
          if ((mob.kind === "malkin")) {
            self.say("Two green eyes open in the dark. Malkin has seen you.", "bad");
          } else if ((mob.kind === "monty")) {
            self.say("Monty's tongue flickers. He's tasted you.", "bad");
          } else {
            self.say("The goose spreads its wings and HONKS.", "bad");
          }
        } else {
          self.drift(mob);
          return null;
        }
      }
      if ((d === 1)) {
        self.foe_bites(mob, who);
        return null;
      }
      high = (mob.kind === "malkin");
      self.path_step(mob, [tx, ty], ((x, y) => $and(($in($get($get(a.grid, y), x), $bits("|", WALKABLE, OPEN_CAGES)) || ($T(high) ? $in($get($get(a.grid, y), x), HIGH) : high)), () => !$in($get($get(a.grid, y), x), ["istairs_up", "istairs_down", "exit", "door"]))));
      return null;
    },
    flee: function (mob) {
      const self = this;
      let a, best, dx, dy, x, y, d;
      a = self.area;
      best = null;
      for (const $381 of DIRS) {
        const $382 = $u($381);
        dx = $382[0];
        dy = $382[1];
        { const $383 = $add(mob.x, dx), $384 = $add(mob.y, dy);
          x = $383;
          y = $384;
        }
        if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), $bits("|", WALKABLE, HIGH)) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, y], a.links) && !$in([x, y], a.entries))) {
          d = ($b.abs($sub(x, $get(self.pos, 0))) + $b.abs($sub(y, $get(self.pos, 1))));
          if (((best == null) || (d > $get(best, 0)))) {
            best = [d, x, y];
          }
        }
      }
      if ($T(best)) {
        { const $385 = $get(best, 1), $386 = $get(best, 2);
          mob.x = $385;
          mob.y = $386;
        }
      }
      return null;
    },
    drift: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if ((random.random() < 0.3)) {
        {
          const $387 = random.choice(DIRS);
          const $388 = $u($387);
          dx = $388[0];
          dy = $388[1];
        }
        { const $389 = $add(mob.x, dx), $390 = $add(mob.y, dy);
          x = $389;
          y = $390;
        }
        a = self.area;
        if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), WALKABLE) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, y], a.links) && !$in([x, y], a.entries) && !$in($get($get(a.grid, y), x), ["istairs_up", "istairs_down", "exit"]))) {
          { const $391 = x, $392 = y;
            mob.x = $391;
            mob.y = $392;
          }
        }
      }
      return null;
    },
    foe_bites: function (mob, who) {
      const self = this;
      let f, k, dmg;
      f = $get(FOES, mob.kind);
      k = ((who == null) ? self.p : $get(self.kids, who.kid));
      if ($T($K(self.test, self, [k, "Quick"], {label: $fmt1("dodging %s", self.the(mob)), quiet: (who != null)}))) {
        self.say($fmt("%s %s %s, and misses.", [cap(self.the(mob)), $get(FOE_VERB, mob.kind), ((who == null) ? "you" : $get(k, "name"))]), "info");
        self.sound.play("miss");
        return null;
      }
      dmg = roll(f.dmg);
      { const $394 = k, $395 = "hp"; $set($394, $395, $sub($get($394, $395), dmg)); }
      self.say($fmt("%s %s %s: %d.", [cap(self.the(mob)), $get(FOE_HIT, mob.kind), ((who == null) ? "you" : $get(k, "name")), dmg]), "bad");
      self.sound.play("hurt");
      self.flash(...((who == null) ? self.pos : [who.x, who.y]));
      if (($get(k, "hp") <= 0)) {
        self.knocked_out(k);
      }
      return null;
    },
    knocked_out: function (k) {
      const self = this;
      let where;
      $set(k, "hp", Math.max(1, Math.floor($get(k, "maxhp") / 2)));
      self.sound.play("death");
      self.say($fmt("%s go%s limp. The world goes grey and far away...", [($eq($get(k, "i"), self.cur) ? "You" : $get(k, "name")), ($eq($get(k, "i"), self.cur) ? "" : "es")]), "bad");
      if ($eq($get(self.st, "key"), $fmt1("kid:%d", $get(k, "i")))) {
        $set(self.st, "key", "hook");
      }
      if ($eq($get(self.st, "wand"), $fmt1("kid:%d", $get(k, "i")))) {
        $set(self.st, "wand", "stand");
      }
      self.send_home(k);
      where = (($get(k, "owner") == null) ? "in your cage" : (($get(k, "owner") === "penny") ? "at Rose Cottage" : "under the bandstand"));
      if ($eq($get(k, "i"), self.cur)) {
        self.say($fmt1("You come to %s, sore all over.", where), "info");
        self.jump_to_me();
      } else {
        self.say($fmt("%s comes to %s.", [$get(k, "name"), where]), "info");
        self.sync_kids(self.area);
      }
      if ((self.area.site === "shop")) {
        self.apply_state(self.area);
      }
      return null;
    },
    knack: function () {
      const self = this;
      let a, an_, scared, m, up, foes, foe;
      if (!($T(self.ready()))) {
        return null;
      }
      if (!($T(self.pet()))) {
        self.say("You're a child. Children don't have knacks. Not yet.", "info");
        return null;
      }
      a = self.area;
      an_ = self.animal();
      if ((an_ === "dog")) {
        self.say("WOOF! WOOF WOOF WOOF!", "you");
        self.sound.play("shot");
        scared = 0;
        for (const $396 of a.mobs) {
          m = $396;
          if (($T(m.hostile) && (m.kind !== "monty") && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 9))) {
            m.scared = 15;
            m.aware = false;
            scared = (scared + 1);
          }
        }
        if ((($397) => {
          let m;
          for (const $398 of $397) {
            m = $398;
            if ((m.kind === "monty")) return true;
          }
          return false;
        })(a.mobs)) {
          self.say("Monty doesn't so much as flinch. Snakes are deaf.", "info");
        }
        if (scared) {
          self.say("Everything with fur or feathers bolts.", "good");
        }
        if (((a.site === "shop") && $T(self.night()))) {
          up = ($get(self.pos, 1) >= UPSTAIRS_Y);
          if ((random.random() < (($T(up) ? 0.6 : 0.15) * (1 + $mul(0.35, $get(self.st, "susp")))))) {
            self.wake("WOOF, goes the dog");
            return null;
          }
        }
        self.end_turn();
      } else if ((an_ === "cat")) {
        foes = (($399) => {
          const $r = [];
          let m;
          for (const $400 of $399) {
            m = $400;
            if (!(($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 2)))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
        if (!$T(foes)) {
          self.say("You pounce on a shadow. Got it.", "info");
          self.end_turn();
          return null;
        }
        foe = $b.min(foes, ((m) => ($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1))))), null);
        self.say("You crouch, wiggle, and POUNCE.", "you");
        $K(self.attack, self, [foe], {bonus: true});
        self.end_turn();
      } else if ((an_ === "mouse")) {
        $set(self.p, "hide", 20);
        for (const $402 of a.mobs) {
          m = $402;
          if ($T(m.hostile)) {
            m.aware = false;
          }
        }
        self.say("You squeeze into a crack and keep very, very still. (Nothing will see you for a while, unless you move.)", "info");
        self.end_turn();
      } else {
        self.speak();
      }
      return null;
    },
    speak: function () {
      const self = this;
      let k, st, a, people;
      k = self.p;
      st = self.st;
      a = self.area;
      if ((($get(k, "item") === "wand") && $T($get(st, "words")) && $T(self.witch_near()))) {
        self.the_end("won");
        return null;
      }
      if ((($get(k, "item") === "wand") && !($T($get(st, "words"))))) {
        self.say("You've her wand in your claw, and a voice, and no idea what to say. The words are somewhere. In her study, perhaps.", "info");
        self.end_turn();
        return null;
      }
      if (($get(k, "item") === "wand")) {
        self.say($fmt1("You say the words: %s. The wand twitches, and points itself, all on its own, at nothing. She has to be here: close.", $n.upper($get(self.world, "words"))), "info");
        self.end_turn();
        return null;
      }
      if ($T($get(st, "words"))) {
        self.say($fmt1("%s, you say, softly. Nothing happens. Words without her wand are only words.", $n.upper($get(self.world, "words"))), "info");
        self.end_turn();
        return null;
      }
      people = (($403) => {
        const $r = [];
        let m;
        for (const $404 of $403) {
          m = $404;
          if (!(($in(m.role, PET_REACT) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if ($T(people)) {
        self.say(PARROT_REACT.get($get(people, 0).role, PARROT_DEFAULT), "talk");
      } else {
        self.say("'Pretty Polly,' you say, before you can stop yourself.", "info");
      }
      self.end_turn();
      return null;
    },
    witch_near: function () {
      const self = this;
      let a, px, py, w;
      a = self.area;
      if ((a.site !== "shop")) {
        return false;
      }
      {
        const $405 = self.pos;
        const $406 = $u($405);
        px = $406[0];
        py = $406[1];
      }
      if ($T(self.night())) {
        return ((py >= UPSTAIRS_Y) && ($b.min((($407) => {
          const $r = [];
          let bx;
          for (const $408 of $407) {
            bx = $408;
            $r.push(($b.abs($sub(px, bx)) + Math.abs((py - 15))));
          }
          return $r;
        })([20, 21])) <= 4));
      }
      w = (($409) => {
        let m;
        for (const $410 of $409) {
          m = $410;
          if (!((m.role === "witch"))) continue;
          return m;
        }
        return null;
      })(a.mobs);
      return $T(($T(w) ? (($b.abs($sub(w.x, px)) + $b.abs($sub(w.y, py))) <= 5) : w));
    },
    hear: function (text) {
      const self = this;
      let words, skip;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      skip = new $S(["BYE", "THE", "AND", "YOU", "FREE", "HOMES", "WELL", "MISSING", "CLOSED", "PRIVATE", "STAFF", "ONLY", "HONK", "WITCHES", "TOO", "RUN", "VERY", "DELIVERIES", "LOVES", "LIKES", "TALK", "SAY", "WOOF", "MUM", "LUCY'S", "PUPPY'S"]);
      self.heard = (($411) => {
        const $r = [];
        let w;
        for (const $412 of $411) {
          w = $412;
          if (!((!$in(w, skip) && !($T(re.fullmatch("[IVX]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if ((mob.kid != null)) {
        return $get($get(self.kids, mob.kid), "name");
      }
      return (($T(mob.known) || $T(mob.kind)) ? cap(mob.name) : cap(mob.title));
    },
    lucy_sold: function () {
      const self = this;
      return !$in(self.st.get("npc", $d([])).get("lucy"), ["shop", null]);
    },
    talk_role: function (role) {
      const self = this;
      if (((role === "lucy") && $T(self.lucy_sold()))) {
        return "lucy_sold";
      }
      if (((role === "tommy") && ($get(self.st, "npc").get("tommy") === "henders"))) {
        return "tommy_home";
      }
      if (((role === "tommy") && $T(self.lucy_sold()) && ($get(self.st, "npc").get("tommy") === "shop"))) {
        return "tommy_alone";
      }
      return role;
    },
    animal_noise: function (role) {
      const self = this;
      if (((role === "tommy") && ($get(self.st, "npc").get("tommy") === "henders"))) {
        return "The Hendersons' new puppy bounds to the end of his chain. There's a shiny tag on his collar: REX. When you whisper 'Tommy?', he stops, and whines, and scratches in the dirt: a T, an O, an M.";
      }
      if (((role === "lucy") && $T(self.lucy_sold()))) {
        return "The Hendersons' new rabbit sits very straight in her hutch. There's a pink ribbon round her neck. When you whisper 'Lucy?', she thumps her back foot, hard, three times.";
      }
      return $get(ANIMAL_NOISE, role);
    },
    start_talk: function (mob) {
      const self = this;
      let role, greet, talk;
      role = mob.role;
      if (($T(self.pet()) && $in(role, PET_REACT))) {
        if ((self.animal() === "bird")) {
          self.say(PARROT_REACT.get(role, PARROT_DEFAULT), "talk");
        } else {
          self.say($get($get(PET_REACT, role), 0), "talk");
        }
        return null;
      }
      if ((!($T(self.pet())) && $in(role, ANIMAL_NOISE))) {
        self.say(self.animal_noise(role), "info");
        if ((role === "tommy")) {
          self.learn((($get(self.st, "npc").get("tommy") === "henders") ? "tommy_home" : "tommy"));
        }
        if (((role === "lucy") && $T(self.lucy_sold()))) {
          self.learn("lucy_home");
        }
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      if ($T(self.pet())) {
        {
          const $413 = ANIMAL_TALK.get(self.talk_role(role), ["...", $d([])]);
          const $414 = $u($413);
          greet = $414[0];
          talk = $414[1];
        }
        if (((role === "tommy") && (self.talk_role(role) === "tommy_home"))) {
          talk = $dict(talk, TOMMY_ON_LUCY.get($get(self.st, "npc").get("lucy"), $d([])));
        }
        if (((role === "lucy") && $T(self.lucy_sold()))) {
          talk = $dict(talk, $get(LUCY_ON_TOMMY, $or($get(self.st, "npc").get("tommy"), () => "gone")));
        }
        mob.talk = talk;
        mob.known = true;
      } else {
        greet = mob.greet;
        if (((role === "witch") && ($b.len(self.clues) >= 4))) {
          greet = "Back again, my little detectives? What sharp eyes you all have. What sharp little noses.";
        }
      }
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", mob.title), "info");
      self.npc_say(mob, greet);
      if (!$in("talked", self.flags)) {
        self.flags.add("talked");
        self.say("(Choose what to ask about with the arrow keys and Return, or type a word such as NAME, JOB or NEWS and press Return. BYE, or Escape, ends the conversation.)", "info");
      }
      self.talk_menu();
      return null;
    },
    talk_menu: function () {
      const self = this;
      let t, mob, words, k, w, who, full;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      words = ["NAME", "JOB", "NEWS"];
      for (const $416 of mob.talk) {
        k = $416;
        w = $n.upper(k);
        if ((($b.len(w) === 4) && (k === "witc" || k === "moon" || k === "coal" || k === "hous" || k === "malk" || k === "back" || k === "pupp" || k === "rabb" || k === "mont" || k === "mous" || k === "spel" || k === "wand" || k === "word" || k === "bisc" || k === "sick" || k === "cage" || k === "parr" || k === "chut" || k === "home" || k === "sale" || k === "glov" || k === "dark" || k === "key" || k === "book" || k === "den" || k === "you" || k === "wing" || k === "wind"))) {
          full = $d(["WITC", "WITCH", "MOON", "MOON", "COAL", "COAL", "HOUS", "HOUSES", "MALK", "MALKIN", "BACK", "BACK", "PUPP", "PUPPY", "RABB", "RABBIT", "MONT", "MONTY", "MOUS", "MICE", "SPEL", "SPELLS", "WAND", "WAND", "WORD", "WORDS", "BISC", "BISCUIT", "SICK", "SICK", "CAGE", "CAGE", "PARR", "PARROT", "CHUT", "CHUTE", "HOME", "HOME", "SALE", "SALE", "GLOV", "GLOVES", "DARK", "DARK", "BOOK", "BOOK"]).get(w, w);
          if ((!$in(full, words) && !$in(full, self.heard))) {
          }
        }
      }
      for (const $417 of $getattr(self, "heard", [])) {
        w = $417;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      if ((!($T(self.pet())) && $T(mob.role) && !$in(mob.role, ANIMAL_ROLES))) {
        for (const $418 of ["WITCH", "PET SHOP"]) {
          w = $418;
          if (!$in(w, words)) {
            $n.append(words, w);
          }
        }
      }
      if (($T(self.can_swap(mob, mob.x, mob.y)) && (($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) === 1))) {
        $n.append(words, "PAST");
      }
      who = self.speaker(mob);
      self.open_menu($fmt1("Ask %s about:", ($n.startswith(who, "The ") ? ("t" + $slice(who, 1)) : who)), (($419) => {
        const $r = [];
        let w;
        for (const $420 of $419) {
          w = $420;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, word, reply, role, w4, cid, near;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        self.npc_say(mob, (!($T(self.pet())) ? random.choice(BYES) : "Mind how you go."));
        self.end_talk();
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if ($in($slice(word, null, 4), ["past", "move", "excu", "scoo", "sque", "budg"])) {
        near = (($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) === 1);
        if (($T(near) && $T(self.can_swap(mob, mob.x, mob.y)))) {
          self.end_talk();
          self.squeeze(mob, mob.x, mob.y, $fmt1("%s steps aside, and you squeeze past.", self.speaker(mob)));
          self.end_turn();
        } else if ((mob.role === "witch")) {
          self.npc_say(mob, "Manners, poppet. I'm not moving.");
        } else {
          self.npc_say(mob, (!($T(self.pet())) ? "There's no room to get by, love." : "Nowhere to go."));
        }
        return null;
      }
      if ($n.startswith(word, "name")) {
        mob.known = true;
        self.npc_say(mob, $or(mob.talk.get("name"), () => $fmt("%s. %s.", [mob.name, cap(mob.title)])));
        return null;
      }
      reply = (($421) => {
        let k, v;
        for (const $422 of $421) {
          const $423 = $u($422);
          k = $423[0];
          v = $423[1];
          if (!(($T(v) && ($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k)))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && ($slice(word, null, 3) === "how"))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && !($T(self.pet())))) {
        reply = (($424) => {
          let k, v;
          for (const $425 of $424) {
            const $426 = $u($425);
            k = $426[0];
            v = $426[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if ((reply == null)) {
        reply = random.choice((!($T(self.pet())) ? ["Couldn't tell you.", "Eh?", "Never heard of it."] : ["Mrrp?", "Dunno.", "Never sniffed it."]));
      }
      self.npc_say(mob, reply);
      for (const $427 of CLUE_WORDS.items()) {
        const $428 = $u($427);
        const $429 = $u($428[0]);
        role = $429[0];
        w4 = $429[1];
        cid = $428[1];
        if (($eq(mob.role, role) && $eq($slice(word, null, 4), w4))) {
          self.learn(cid);
        }
      }
      if (($in($slice(word, null, 3), ["tom", "pet", "shop"]) && !($T(self.pet())) && (mob.role !== "witch"))) {
      }
      self.render_chrome();
      return null;
    },
    friend_menu: function (k, mob) {
      const self = this;
      let me, items;
      me = self.p;
      items = [];
      if (((($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) === 1) && $T(self.can_follow(k)) && $T(self.can_swap(mob, mob.x, mob.y)))) {
        $n.append(items, ["Squeeze past", (() => [self.squeeze(mob, mob.x, mob.y, $fmt1("%s steps aside, and you squeeze past.", $get(k, "name"))), self.end_turn()])]);
      }
      if ($T(self.pet())) {
        if ($T(self.can_follow(k))) {
          if ($T($get(k, "with"))) {
            $n.append(items, ["Stay here", (() => self.order(k, false))]);
          } else {
            $n.append(items, ["Come with me", (() => self.order(k, true))]);
          }
        }
        if ($T(self.playable(k))) {
          $n.append(items, [$fmt1("Swap: be %s", $get(k, "name")), (() => self.switch_to($get(k, "i")))]);
        }
        if (($T($get(me, "item")) && !($T($get(k, "item"))) && $T(self.can_carry(k, $get(me, "item"))))) {
          $n.append(items, [$fmt("Give %s the %s", [self.him(k), $get(me, "item")]), (() => self.hand_over(me, k))]);
        }
        if (($T($get(k, "item")) && !($T($get(me, "item"))) && $T(self.can_carry(me, $get(k, "item"))))) {
          $n.append(items, [$fmt1("Take the %s", $get(k, "item")), (() => self.hand_over(k, me))]);
        }
      }
      $n.append(items, ["Talk", (() => self.friend_says(k))]);
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu($fmt("%s%s", [self.what(k), $d(["caged", $fmt1(", in %s cage", self.his(k)), "confined", ", shut in"]).get($get(k, "state"), "")]), items);
      return null;
    },
    talk_near: function () {
      const self = this;
      let near, talk;
      if (!($T(self.ready()))) {
        return null;
      }
      near = (($430) => {
        const $r = [];
        let m;
        for (const $431 of $430) {
          m = $431;
          if (!((!$T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) === 1)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if (!$T(near)) {
        self.say("There's nobody beside you to talk to.", "info");
        return null;
      }
      talk = (m) => {
        if ((m.kid != null)) {
          self.friend_menu($get(self.kids, m.kid), m);
        } else {
          self.start_talk(m);
        }
        return null;
      };
      if (($b.len(near) === 1)) {
        talk($get(near, 0));
        return null;
      }
      self.open_menu("Talk to whom?", $add((($432) => {
        const $r = [];
        let m;
        for (const $433 of $432) {
          m = $433;
          $r.push([((m.kid != null) ? self.what($get(self.kids, m.kid)) : cap(m.title)), (($m) => ((m = $m) => talk(m)))(m)]);
        }
        return $r;
      })(near), [["Nobody", (() => null)]]));
      return null;
    },
    can_carry: function (k, what) {
      const self = this;
      return !(((what === "wand") && ($get(k, "animal") === "mouse")));
    },
    order: function (k, come) {
      const self = this;
      $set(k, "with", come);
      self.say($fmt("%s: '%s'", [$get(k, "name"), ($T(come) ? "Right behind you." : "I'll wait here.")]), "pal");
      return null;
    },
    hand_over: function (frm, to) {
      const self = this;
      let what;
      what = $get(frm, "item");
      $set(frm, "item", null);
      $set(to, "item", what);
      $set(self.st, what, $fmt1("kid:%d", $get(to, "i")));
      self.say($fmt("%s takes the %s.", [((to === self.p) ? "You" : $get(to, "name")), what]), "info");
      self.end_turn();
      return null;
    },
    friend_says: function (k) {
      const self = this;
      let line;
      if (($get(k, "state") === "confined")) {
        line = $d(["henders", "Get me OUT of here! They put a collar on me with a BELL on it!", "major", "He makes me listen to his war stories. All night. Let me out!", "coil", "Monty's looking at me. He's been looking at me all day. Please. Please."]).get($get(k, "owner"), "Help!");
      } else {
        line = random.choice($get($get(FRIEND_LINES, $get(k, "nature")), ($T(self.pet()) ? "pet" : "kid")));
      }
      self.say($fmt("%s: %s", [$get(k, "name"), line]), "pal");
      return null;
    },
    wander: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if (((mob.roam == null) || (random.random() > 0.3))) {
        return null;
      }
      {
        const $434 = random.choice(DIRS);
        const $435 = $u($434);
        dx = $435[0];
        dy = $435[1];
      }
      { const $436 = $add(mob.x, dx), $437 = $add(mob.y, dy);
        x = $436;
        y = $437;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, y], a.links) && !((($438) => {
        let ex, ey;
        for (const $439 of $438) {
          const $440 = $u($439);
          ex = $440[0];
          ey = $440[1];
          if ($in([$add(x, ex), $add(y, ey)], a.entries)) return true;
        }
        return false;
      })(DIRS)) && (y < UPSTAIRS_Y) && ((mob.home == null) || (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 4)))) {
        { const $441 = x, $442 = y;
          mob.x = $441;
          mob.y = $442;
        }
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      let k, items, m, o;
      if (!($T(self.ready()))) {
        return null;
      }
      k = self.p;
      items = [];
      if ($T($get(k, "item"))) {
        $n.append(items, [$fmt1("Put down the %s", $get(k, "item")), $attr(self, "put_down")]);
        for (const $443 of self.area.mobs) {
          m = $443;
          if (((m.kid != null) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) === 1))) {
            o = $get(self.kids, m.kid);
            if ((!($T($get(o, "item"))) && $T(self.can_carry(o, $get(k, "item"))))) {
              $n.append(items, [$fmt("Give the %s to %s", [$get(k, "item"), $get(o, "name")]), (($o) => ((o = $o) => self.hand_over(k, o)))(o)]);
            }
          }
        }
      }
      if ($T($get(self.st, "words"))) {
        $n.append(items, ["Remember the words", (() => self.say($fmt1("The words of unchanging: %s.", $n.upper($get(self.world, "words"))), "quest"))]);
      }
      if (!$T(items)) {
        self.say("You've nothing to use.", "info");
        return null;
      }
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    put_down: function () {
      const self = this;
      let k, what, x, y, a;
      k = self.p;
      what = $get(k, "item");
      {
        const $444 = self.pos;
        const $445 = $u($444);
        x = $445[0];
        y = $445[1];
      }
      a = self.area;
      if ($in([x, y], a.items)) {
        self.say("There's something there already.", "info");
        return null;
      }
      $set(k, "item", null);
      $set(self.st, what, $fmt("floor:%s:%d:%d", [$or(a.site, () => "city"), x, y]));
      $set(a.items, [x, y], what);
      self.say($fmt1("You put down her %s.", what), "info");
      self.end_turn();
      return null;
    },
    kid_lines: function (k) {
      const self = this;
      let st, where, head, out, bits, left;
      st = $get(k, "state");
      where = $get($d(["kid", "", "caged", $fmt1("in %s cage at the shop", self.his(k)), "confined", $fmt1("shut in at %s's", OWNER_NAMES.get($get(k, "owner"), "someone")), "away", "gone to Cornwall with the Fairweathers", "eaten", "gone", "free", "out and about"]), st);
      if (((st === "free") && $T($get(k, "owner")))) {
        where = $iadd(where, $fmt1(" (sold to %s)", $get(OWNER_NAMES, $get(k, "owner"))));
      }
      if (((st === "confined") && ($get(k, "owner") === "coil") && $T($get(k, "fed_at")))) {
        left = $sub($get(k, "fed_at"), self.turn);
        where = $iadd(where, $fmt(": Monty dines in %dh %02dm", [Math.floor(left / 60), $mod(left, 60)]));
      }
      head = $fmt("%s%s  (%s%s)", [($eq($get(k, "i"), self.cur) ? "> " : "  "), $get(k, "name"), $get(k, "nature"), ($T(self.pet()) ? (", " + pet_name(k)) : "")]);
      out = [head, $add(("    " + $n.join("  ", (($446) => {
        const $r = [];
        let s;
        for (const $447 of $446) {
          s = $447;
          $r.push($fmt("%s %d", [s, self.kstat(k, s)]));
        }
        return $r;
      })(STATS))), $fmt("   HP %d/%d", [$max2(0, $get(k, "hp")), $get(k, "maxhp")]))];
      bits = ($T(where) ? [where] : []);
      if ($T($get(k, "item"))) {
        $n.append(bits, $fmt1("carrying her %s", $get(k, "item")));
      }
      if ($T($get(k, "sooty"))) {
        $n.append(bits, "sooty");
      }
      if (($T(self.pet()) && $T($get(k, "with")) && !$eq($get(k, "i"), self.cur) && $T(self.playable(k)))) {
        $n.append(bits, "with you");
      }
      if ($T(bits)) {
        $n.append(out, ("    " + $n.join("; ", bits)));
      }
      if (($T(self.pet()) && !(st === "eaten" || st === "away"))) {
        $n.append(out, $add((("    " + $get(KNACKS, $get(k, "animal"))) + ": "), $get(KNACK_HELP, $get(k, "animal"))));
      }
      return out;
    },
    show_gang: function () {
      const self = this;
      let lines, k, mood;
      if (($T(self.busy) || $T(self.talk) || !$T(self.kids))) {
        return null;
      }
      lines = ["THE GANG", ""];
      for (const $448 of self.kids) {
        k = $448;
        lines = $iadd(lines, $add(self.kid_lines(k), [""]));
      }
      if ($T(self.pet())) {
        mood = $get(["smiling", "watchful", "suspicious", "very suspicious", "sleeping with one eye open"], $min2(4, $get(self.st, "susp")));
        $n.append(lines, $fmt1("The witch is %s.", mood));
      }
      $n.append(lines, "(Tab swaps; T, beside a friend, talks and gives orders.)");
      self.overlay = "gang";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let st, out, left, k, nxt, t, cid;
      st = self.st;
      out = [];
      if (!($T(self.pet()))) {
        $n.append(out, "- Find out about the missing children, and the pet shop. Ask around: everyone in Little Hollow knows something.");
        if ($in("backdoor", self.clues)) {
          $n.append(out, "- The pet shop's back door, in the alley, is open at night (after nine).");
        }
        return out;
      }
      left = (FULL_MOON - self.turn);
      $n.append(out, $fmt("- The full moon: Sunday at midnight (%dd %dh). After that, you're pets for good.", [Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]));
      if (!($T($get(st, "words")))) {
        $n.append(out, "- Her words are in her study. Her key's on the hook behind the counter.");
      } else {
        $n.append(out, $fmt1("- The words: %s. Her wand is on her nightstand, upstairs. Only the parrot can say the words, with the wand, close to her.", $get(self.world, "words")));
      }
      for (const $449 of self.kids) {
        k = $449;
        if (($get(k, "state") === "confined")) {
          $n.append(out, $fmt("- %s is shut in at %s's%s.", [$get(k, "name"), $get(OWNER_NAMES, $get(k, "owner")), ((($get(k, "owner") === "coil") && $T($get(k, "fed_at"))) ? $fmt1(": Monty dines at six on %s!", $get(WEEKDAYS, $modn((Math.floor($get(k, "fed_at") / DAY) + (($mod($get(k, "fed_at"), DAY) >= (15 * 60)) ? 1 : 0)), 7))) : "")]));
        }
      }
      nxt = $b.sorted((($450) => {
        const $r = [];
        let cid, t;
        for (const $451 of $450) {
          const $452 = $u($451);
          cid = $452[0];
          t = $452[1];
          if (!((!$in(cid, $get(st, "done")) && $gt(t, self.turn)))) continue;
          $r.push([t, cid]);
        }
        return $r;
      })($get(self.world, "customers").items()), null, null);
      if ($T(nxt)) {
        {
          const $453 = $get(nxt, 0);
          const $454 = $u($453);
          t = $454[0];
          cid = $454[1];
        }
        if (($in("coil", cid) && $in("coil", self.clues))) {
          $n.append(out, $fmt1("- Mr. Coil comes for a mouse on %s.", $get(WEEKDAYS, $modn(Math.floor((t + (9 * 60)) / DAY), 7))));
        }
      }
      return out;
    },
    journal: function () {
      const self = this;
      let lines, cid, news;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      lines = $add(["THE JOURNAL", "", "To do:", ""], (($455) => {
        const $r = [];
        let x;
        for (const $456 of $455) {
          x = $456;
          $r.push(("  " + x));
        }
        return $r;
      })(self.todo()));
      lines = $iadd(lines, ["", "What you know:", ""]);
      for (const $457 of self.clues) {
        cid = $457;
        if ($in(cid, CLUES)) {
          $n.append(lines, ("  - " + $get(CLUES, cid)));
        }
      }
      news = self.st.get("news", []);
      if ($T(news)) {
        lines = $iadd(lines, $add(["", "Heard about town:", ""], (($458) => {
          const $r = [];
          let n;
          for (const $459 of $458) {
            n = $459;
            $r.push(("  - " + n));
          }
          return $r;
        })($slice(news, -5))));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    the_end: function (how) {
      const self = this;
      self.writeback();
      $set(self.st, "ended", how);
      self.interrupt = true;
      if ((how === "won")) {
        self.sound.play("quest");
      }
      self.save();
      self.show_ending();
      return null;
    },
    ending_pages: function () {
      const self = this;
      let st, how, pages, won, d, k, town, npcs;
      st = self.st;
      how = $get(st, "ended");
      pages = [];
      won = (how === "won");
      if ($T(won)) {
        $n.append(pages, $mod(END_WON, $d(["words", $n.upper($get(self.world, "words")), "n", $get(self.p, "name")])));
      } else {
        $n.append(pages, END_MOON);
      }
      d = ["THE GANG", ""];
      for (const $460 of self.kids) {
        k = $460;
        $n.append(d, self.fate(k, won));
        $n.append(d, "");
      }
      $n.append(pages, $n.join("\n", d));
      town = ["LITTLE HOLLOW", ""];
      if ($T(won)) {
        $n.append(town, END_TOWN_WON);
        npcs = [];
        if (($get(st, "npc").get("tommy") == null)) {
          $n.append(npcs, "Tommy Dale turns up in Cornwall, in the back of a holiday caravan, very confused");
        } else {
          $n.append(npcs, $fmt1("Tommy Dale sits up in %s, a boy again", (($get($get(st, "npc"), "tommy") === "shop") ? "the pet shop's pen" : "the Hendersons' kennel")));
        }
        $n.append(npcs, $fmt1("Lucy Fenn wakes in %s, and goes home to her mum", (($get(st, "npc").get("lucy") === "henders") ? "the Hendersons' hutch" : "her pen")));
        $n.append(npcs, "and Ben Oduya falls off Mrs. Pennywhistle's lap with a bump, in his own pyjamas");
        $n.append(town, ($n.join("; ", npcs) + "."));
      } else {
        $n.append(town, END_TOWN_LOST);
      }
      town = $iadd(town, ["", "(Space for the menu; N for a new week.)"]);
      $n.append(pages, $n.join("\n", town));
      return [pages, won];
    },
    fate: function (k, won) {
      const self = this;
      let n, he, his, owner, where, sub, line, extra;
      n = $get(k, "name");
      { const $461 = self.he(k), $462 = self.his(k);
        he = $461;
        his = $462;
      }
      if (($get(k, "state") === "eaten")) {
        return (!$T(won) ? $fmt("%s never came home. On %s, at six o'clock, in Mr. Coil's kitchen, the brick came off the lid. Nobody ever knew. %s's mum still leaves the porch light on, every night, in case.", [n, $get(WEEKDAYS, $mod(self.st.get("eaten_day", 3), 7)), n]) : $fmt("Not everyone came back. %s was in Mr. Coil's kitchen on %s at six, and no spell in the world undoes that. The rest of you leave a gap on the wall where you sit, every summer, for the rest of your lives.", [n, $get(WEEKDAYS, $mod(self.st.get("eaten_day", 3), 7))]));
      }
      if ($T(won)) {
        where = $d(["caged", "in a pen in the pet shop", "confined", $fmt("in %s's %s", [OWNER_NAMES.get($get(k, "owner"), ""), $d(["henders", "kennel", "major", "birdcage", "coil", "glass tank"]).get($get(k, "owner"), "house")]), "away", "in the Fairweathers' spare room in Cornwall, two hundred miles from home", "free", $fmt1("wherever %s was standing", he)]).get($get(k, "state"), "");
        sub = $d(["he", he, "his", his, "He", cap(he), "n", n, "him", self.him(k)]);
        line = $mod($get(WON_LINE, $get(k, "animal")), sub);
        extra = WON_OWNER.get([$get(k, "animal"), $get(k, "owner")]);
        if (($get(k, "state") === "away")) {
          extra = WON_AWAY;
        }
        if (($T(extra) && $in($get(k, "state"), ["away", "confined", "free"]))) {
          line = $iadd(line, (" " + $mod(extra, sub)));
        }
        return $fmt("%s is %s again, %s. %s", [n, (($get(k, "sex") === "M") ? "a boy" : "a girl"), where, line]);
      }
      owner = $get(k, "owner");
      if (($get(k, "state") === "away")) {
        return $mod($get($get(LIFE, "fair"), "any"), $d(["n", n, "he", he, "his", his]));
      }
      if ((($get(k, "state") === "free") && !$in(owner, [null, "penny"]))) {
        return $mod($get(LIFE, "stray"), $d(["n", n, "he", he, "his", his, "p", pet_name(k)]));
      }
      if (($in(owner, LIFE) && $in($get(k, "state"), ["confined", "free"]))) {
        return $mod($get(LIFE, owner).get($get(k, "animal"), $get($get(LIFE, owner), "any")), $d(["n", n, "he", he, "his", his]));
      }
      if (($get(k, "state") === "free")) {
        return $mod($get(LIFE, "stray"), $d(["n", n, "he", he, "his", his, "p", pet_name(k)]));
      }
      return $mod($get(LIFE, "shop"), $d(["n", n, "he", he, "his", his, "him", self.him(k), "p", pet_name(k)]));
    },
    show_ending: function () {
      const self = this;
      let pages, won;
      {
        const $463 = self.ending_pages();
        const $464 = $u($463);
        pages = $464[0];
        won = $464[1];
      }
      self.ending_won = won;
      self.overlay = "ending";
      self.overlay_text = $n.join("\n\n", pages);
      self.text_page = 0;
      self.paged_for = "ending";
      self.sound.tune = ($T(won) ? "home" : "lost");
      self.render();
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let out, page;
      if ((self.overlay === "ending")) {
        out = [];
        for (const $465 of $get(self.ending_pages(), 0)) {
          page = $465;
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
      for (const $466 of $n.split(text, "\n")) {
        line = $466;
        if (($b.len(line) <= width)) {
          $n.append(out, line);
          continue;
        }
        body = $n.lstrip(line, " ");
        lead = $slice(line, null, ($b.len(line) - $b.len(body)));
        hang = $add(lead, ($in($slice(body, null, 2), ["- ", "> "]) ? "  " : ""));
        cur = lead;
        for (const $467 of $n.split(body)) {
          word = $467;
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
      let lost;
      if ((self.overlay === "ending")) {
        self.overlay = ($T($getattr(self, "ending_won", false)) ? "won" : "doom");
        lost = (($468) => {
          let k;
          for (const $469 of $468) {
            k = $469;
            if (($get(k, "state") === "eaten")) return true;
          }
          return false;
        })(self.kids);
        self.overlay_text = (((self.overlay === "won") ? $fmt1("GOOD HOMES\n\n%s", ($T(lost) ? "All but one of you, home." : "Every one of you, home.")) : "GOOD HOMES\n\nThe moon rose.") + "\n\n(Space for the menu; N for a new week.)");
        self.render();
        return true;
      }
      return false;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["The gang", $attr(self, "show_gang")], ["Journal", $attr(self, "journal")], ["Wait for something to happen", $attr(self, "wait_until")], ["Wait until dark", (() => self.wait_till(DUSK))], ["Wait until morning", (() => self.wait_till(DAWN))]];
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
      self.open_menu("Start a new week in Little Hollow? This one's gone for good.", [["Yes, a new week", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    ending_colour: function () {
      const self = this;
      return ((self.overlay === "won") ? ACCENT : BAD);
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
    you_tile: function () {
      const self = this;
      return $mod(($T(self.pet()) ? "pet%d" : "kid%d"), self.cur);
    },
    mob_tile: function (m) {
      const self = this;
      if ((m.kid != null)) {
        return $mod(($T(self.pet()) ? "pet%d" : "kid%d"), m.kid);
      }
      if (((m.role === "witch") && !($T(self.pet())))) {
        return "witch";
      }
      return m.tile;
    },
    render_chrome: function () {
      const self = this;
      let p, a, here, clock, lines, k, cond, left, state;
      p = self.p;
      a = self.area;
      here = a.name;
      if (((a.site === "shop") && ($get(self.pos, 1) >= UPSTAIRS_Y))) {
        here = "the witch's bedroom";
      }
      self.shell.set_status(cap(here));
      clock = self.date_text();
      if (($T(self.pet()) && !($T(self.st.get("ended"))))) {
        left = Math.max(0, (FULL_MOON - self.turn));
        clock = $iadd(clock, $fmt("   Full moon in %dd %dh", [Math.floor(left / DAY), Math.floor($mod(left, DAY) / 60)]));
      }
      self.shell.set_clock(clock);
      lines = [];
      for (const $470 of self.kids) {
        k = $470;
        state = $get($d(["kid", "", "caged", "caged", "free", "loose", "confined", "SHUT IN", "away", "gone", "eaten", "gone"]), $get(k, "state"));
        if ((($get(k, "state") === "free") && $T($get(k, "owner")))) {
          state = "sold, loose";
        }
        $n.append(lines, $fmt("%s%-8s %s", [($eq($get(k, "i"), self.cur) ? ">" : " "), $slice($get(k, "name"), null, 8), ($T(self.pet()) ? $get(KNACK_NOUN, $get(k, "animal")) : $n.lower($get(k, "nature")))]));
        $n.append(lines, $fmt("   HP %d/%d %s%s", [$max2(0, $get(k, "hp")), $get(k, "maxhp"), state, ($T($get(k, "item")) ? (" +" + $get(k, "item")) : "")]));
      }
      if ($T(self.pet())) {
        lines = $iadd(lines, ["", $fmt1("Words: %s", ($T($get(self.st, "words")) ? "known" : "?"))]);
      }
      self.show_panel(lines);
      cond = [];
      if (($get(p, "hp") <= Math.floor($get(p, "maxhp") / 3))) {
        $n.append(cond, "HURT");
      }
      if ($T($get(p, "sooty"))) {
        $n.append(cond, "SOOTY");
      }
      if ($T(p.get("hide"))) {
        $n.append(cond, "HIDDEN");
      }
      for (const $471 of self.kids) {
        k = $471;
        if ((($get(k, "state") === "confined") && ($get(k, "owner") === "coil") && $T($get(k, "fed_at")))) {
          left = $sub($get(k, "fed_at"), self.turn);
          $n.append(cond, $fmt("%s: MONTY DINES IN %dh %02dm", [$n.upper($get(k, "name")), Math.floor(left / 60), $mod(left, 60)]));
        }
      }
      self.shell.set_condition($n.join("\n", cond));
      if ($T(self.st.get("ended"))) {
        self.sound.tune = (($get(self.st, "ended") === "won") ? "home" : "lost");
      } else if (($T(self.night()) || ($T(self.pet()) && (a.kind === "city")))) {
        self.sound.tune = (($T(self.pet()) || (a.kind === "city")) ? "night" : ((a.site === "shop") ? "shop" : "town"));
      } else {
        self.sound.tune = ((a.site === "shop") ? "shop" : "town");
      }
      return null;
    },
  });
  Game.default_gang = function (rng = null) {
      const cls = this;
      let natures, gang, i, n;
      rng = ($T(rng) ? rng : random.Random(1));
      natures = $b.list(NATURES);
      rng.shuffle(natures);
      gang = [];
      { let $171n = 0; for (const $171 of natures) {
        i = $171n++;
        n = $171;
        $n.append(gang, cls.make_kid(i, cls.random_who(rng, n, (($172) => {
          const $r = [];
          let k;
          for (const $173 of $172) {
            k = $173;
            $r.push($get(k, "name"));
          }
          return $r;
        })(gang))));
      } }
      return gang;
    };
  $M.Game = Game;
  an = (s) => {
    let vowel;
    vowel = ($in($slice(s, null, 1), "aeiou") && !($n.startswith(s, ["uni", "use", "eu"])));
    return ($n.startswith(s, ["a ", "an "]) ? s : $add(($T(vowel) ? "an " : "a "), s));
  };
  $M.an = an;
  KNACK_NOUN = $d(["dog", "dog", "cat", "cat", "bird", "parrot", "mouse", "mouse", null, "child"]);
  $M.KNACK_NOUN = KNACK_NOUN;
  ENTRY_NAMES = $d(["flap", "pet flap", "chute", "coal chute", "letterbox", "letterbox", "winopen", "open window", "backdoor", "pet flap"]);
  $M.ENTRY_NAMES = ENTRY_NAMES;
  ENTER_LINE = $d(["flap", "You push through the pet flap. It swings shut behind you, clack.", "chute", "Down the coal chute, in a black slither, into the dark.", "letterbox", "You squeeze through the letterbox, whiskers first, and drop onto the doormat.", "winopen", "In through the window, left open a crack for the night air.", "backdoor", "You push through the pet flap."]);
  $M.ENTER_LINE = ENTER_LINE;
  EXIT_LINE = $d(["flap", "Out through the pet flap, into the night.", "chute", "Up the coal chute, scrabbling, and out into the air.", "letterbox", "Out through the letterbox, and plop onto the step.", "winopen", "Out of the window, and up into the dark.", "backdoor", "Out through the pet flap, into the alley."]);
  $M.EXIT_LINE = EXIT_LINE;
  WITCH_MORNING = ["The witch comes down in her dressing gown, counts you all with one green finger, and smiles. 'All present. %(n)d more night%(s)s, my darlings, and then you'll stay as you are for ever.'", "The witch comes down humming, feeds the fish, and taps your cages one by one. 'Good morning, good morning. Only %(n)d night%(s)s to go.'", "The witch comes down, pulls on her gloves finger by finger, and turns the sign to OPEN. 'Busy day! Lots of lovely homes.'"];
  $M.WITCH_MORNING = WITCH_MORNING;
  STORY_CAUGHT = "The back room of the pet shop is dark, and smells of straw and something worse, like nettles boiling. Then the lights come on, all of them, all at once.\n\nMiss Thistlewick is standing on the stairs in a long green dressing gown. She has her gloves off. Her hands are green. In one of them there's a stick, thin and black and crooked, and it's pointing at you.\n\n'Four,' she says, delighted. 'Four at once! And all of them so CURIOUS.'";
  $M.STORY_CAUGHT = STORY_CAUGHT;
  STORY_FORCED = "Tuesday night. You're asleep, the four of you, in a heap on your bedroom floor, when the window opens all by itself.\n\nMiss Thistlewick is sitting on the sill, in a long green dressing gown, as if she'd always been there. She has her gloves off. Her hands are green.\n\n'All those questions,' she says. 'All that poking about. Children who ask questions make the most wonderful pets. Shall we go?'";
  $M.STORY_FORCED = STORY_FORCED;
  TURNS = $d(["dog", "And %(n)s? A sneeze, a shiver, and suddenly fur, everywhere, and ears that flop, and a tail that won't stop wagging however frightened %(he)s is: %(p)s.", "cat", "And %(n)s? A prickle all over, whiskers springing out like pins, and the whole room jumping up enormous: %(p)s.", "bird", "And %(n)s? Arms that crackle into feathers, a nose that hardens into a hooked beak, and a scream that comes out as a squawk: %(p)s.", "mouse", "And %(n)s? Smaller, and smaller, and smaller, till the floorboards are a field and the witch is a mountain: %(p)s."]);
  $M.TURNS = TURNS;
  STORY_CAGED = "She puts you each in a cage, with a price tag on it. FREE TO A GOOD HOME.\n\n'By the full moon,' she says, 'Sunday at midnight, you'll stay as you are for ever, and you won't even remember you were ever anything else. Until then: be good. Be adorable. Somebody will love you.'\n\nThe lights go out. In the dark, somebody whimpers. It might be you.\n\n(You're all animals now, each with a knack: F uses it. Tab swaps between you. She's asleep upstairs from eight at night till seven in the morning: that's when to get out. At seven, her spell pulls you back to your cages. Sold pets don't come back.)";
  $M.STORY_CAGED = STORY_CAGED;
  ADORABLE = $d(["dog", "rolls over and shows off a pink tummy", "cat", "purrs like a motorbike", "bird", "bobs up and down and whistles", "mouse", "washes its whiskers"]);
  $M.ADORABLE = ADORABLE;
  NAUGHTY = $d(["dog", "growls and snaps", "cat", "hisses and spits", "bird", "shrieks like a fire alarm", "mouse", "bites the witch's glove"]);
  $M.NAUGHTY = NAUGHTY;
  EMPTY_CAGE = $d(["kennel", "An empty kennel, with a bolt on the outside of the door. A new red bowl says REX.", "birdcage", "A tall brass birdcage, with a hooked latch.", "tank", "A glass tank with a wire lid, clipped shut.", "bricktank", "A brick-sided tank with a heavy lid, latched."]);
  $M.EMPTY_CAGE = EMPTY_CAGE;
  OPENED = $d(["tommy", "The puppy tumbles out, and then, shaking, backs into his pen again. He's too frightened to go anywhere.", "lucy", "The rabbit looks at the open door, and at you, and stays where she is.", "kittens", "The kittens tumble out and in and out again."]);
  $M.OPENED = OPENED;
  RESCUE = $d(["kennel", "You work the bolt loose. %(n)s bursts out of the kennel and licks your whole head. 'You CAME!'", "birdcage", "You lift the latch. %(n)s hops out onto your back. 'Took you long enough. He's been singing me regimental songs.'", "bricktank", "You shove the brick off the lid, and it falls with a thump. %(n)s comes up the side of the tank like a rocket. 'Go! GO! Before HE comes back!'"]);
  $M.RESCUE = RESCUE;
  BITE_VERB = $d(["dog", "bite", "cat", "scratch", "bird", "peck", "mouse", "nip"]);
  $M.BITE_VERB = BITE_VERB;
  FOE_VERB = $d(["malkin", "swipes at", "monty", "strikes at", "goose", "lunges at"]);
  $M.FOE_VERB = FOE_VERB;
  FOE_HIT = $d(["malkin", "rakes", "monty", "bites", "goose", "pecks"]);
  $M.FOE_HIT = FOE_HIT;
  CLUE_WORDS = $d([["dobbs", "back"], "backdoor", ["mallow", "back"], "backdoor", ["bramble", "witc"], "witches", ["bramble", "spel"], "witches", ["bramble", "wand"], "witches", ["ash", "pupp"], "tommy", ["ash", "rabb"], "lucy", ["ash", "sick"], "sick", ["ash", "mous"], "sick", ["penny", "bisc"], "biscuit", ["mallow", "pet"], "opened", ["mallow", "malk"], "malkin", ["coil", "mont"], "coil", ["coil", "mous"], "coil", ["major", "cage"], "houses", ["coil", "chut"], "houses", ["henders", "pupp"], "houses", ["oldtom", "coal"], "sick", ["oldtom", "sick"], "sick", ["oldtom", "hous"], "houses", ["oldtom", "key"], "hook", ["oldtom", "hook"], "hook", ["oldtom", "den"], "den", ["oldtom", "malk"], "malkin"]);
  $M.CLUE_WORDS = CLUE_WORDS;
  END_WON = "Her wand in your claw, and her bed in front of you, and the words in your mouth, where they've been waiting all week. %(n)s takes a breath, and says them, in a voice that's nearly a person's:\n\n%(words)s\n\nThe wand goes white hot. The witch sits up in bed, and opens her mouth to scream, and what comes out is a croak.\n\nWhere Miss Agatha Thistlewick was, there is a toad: a fat, green, furious toad, in a long green dressing gown.\n\nAnd all across Little Hollow, at once, in kennels and cages and pens, there are children again.";
  $M.END_WON = END_WON;
  END_MOON = "Sunday, midnight. The full moon comes up over Little Hollow, round and white and enormous, and shines in at every window.\n\nSomewhere, a witch is laughing. And then, very gently, like a tide going out, you forget.\n\nYou forget your name, and your mum's face, and the taste of sherbet lemons. You forget you were ever anything else. You're a good pet. Everyone says so.";
  $M.END_MOON = END_MOON;
  WON_OWNER = $d([["dog", "henders"], "The Hendersons' twins cry for a week.", ["cat", "penny"], "Mrs. Pennywhistle sends round a tin of salmon, every Christmas, and never says why.", ["bird", "major"], "Major Pike tells everyone at the Legion that his parrot turned into a child. Nobody believes him, but he salutes %(him)s in the street for the rest of his life."]);
  $M.WON_OWNER = WON_OWNER;
  WON_AWAY = "Mrs. Fairweather, who screams for a full minute, puts %(n)s on the train home the next morning with a packed lunch and a label round %(his)s neck. The Fairweathers stick to goldfish after that.";
  $M.WON_AWAY = WON_AWAY;
  END_TOWN_WON = "Constable Dobbs finds the pet shop open on Monday morning, empty but for a toad in a fish tank with a price tag round its neck: FREE TO A GOOD HOME. Nobody wants it. In the end Mr. Coil takes it, 'for Monty, for a change,' and Monty, who has never liked the taste of anything green, ignores it entirely; it lives in the corner of his vivarium for thirty years, glaring.\n\nMrs. Pennywhistle never quite understands where Biscuit went. Nobody tells her.";
  $M.END_TOWN_WON = END_TOWN_WON;
  END_TOWN_LOST = "The posters stay up all summer, and then, one rainy day in October, they come down. Seven children missing from one little town: the papers call it the Little Hollow Mystery, and it's never solved.\n\nMiss Thistlewick's Pet Emporium shuts the next week, and opens again, a month later, in another little town, a long way away, where nobody has heard of Little Hollow. Her pets are the cleverest anyone ever saw.";
  $M.END_TOWN_LOST = END_TOWN_LOST;
  WON_LINE = $d(["dog", "%(He)s never quite stops sniffing lamp posts.", "cat", "%(He)s still sleeps curled up in sunny windows, and can see in the dark for the rest of %(his)s life.", "bird", "%(He)s goes on to win every school debate for seven years. %(He)s was the Voice.", "mouse", "%(He)s never, ever goes near Mr. Coil's house again."]);
  $M.WON_LINE = WON_LINE;
  LIFE = $d(["henders", $d(["any", "%(n)s lives in the kennel in the Hendersons' back garden, and is walked twice a day, and loved, loudly, by the twins. When %(he)s is very old, %(he)s sleeps by the fire, and dreams of being a child, and wakes up and doesn't know what the dream was about."]), "major", $d(["any", "%(n)s lives in a brass cage in Major Pike's parlour for forty years, and learns every regimental song there is. The Major tells everyone his parrot is the cleverest in England. When he dies, %(n)s goes to his nephew, and says, once, out of nowhere, 'I want my mum,' and never says it again."]), "penny", $d(["any", "%(n)s lives at Rose Cottage, on Mrs. Pennywhistle's lap, beside Biscuit. The two of them sit in the window every evening and watch the children going home from school, and neither of them knows why."]), "coil", $d(["any", "%(n)s lives in a tank in Mr. Coil's kitchen, beside Monty's."]), "fair", $d(["any", "%(n)s goes to Cornwall, to a house by the sea, and runs on the beach every day, and is very happy, and has no idea %(he)s was ever anything else. Somewhere in Little Hollow, %(his)s mum is still looking."]), "stray", "%(n)s stays loose in Little Hollow, %(p)s nobody owns: under the bandstand by day, in the alleys at night. Sometimes %(he)s sits outside a house on the High Street and watches a woman through the window, and doesn't know why.", "shop", "Nobody buys %(n)s. When the shop moves on, the witch takes %(him)s with her, in a cage, in the back of a van, to a new town, with a new price tag: FREE TO A GOOD HOME."]);
  $M.LIFE = LIFE;
}
