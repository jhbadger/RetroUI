// Written by tools/port_tilerpg.py from the Python TileRPG game sixpetals: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $bits, $bytes, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, deque, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, art_pixels, bookshelf, disc, grid_of, planks, rect, shade, speckle, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, WEEKDAYS, OPEN, CLOSE, LAST_ORDERS, BREAKIN, SPY_DAYS, ABDUCT, WIPE, CRITIC, THE_END, RENT, START_CASH, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, WALKABLE, OPAQUE, SPRITES, roll, HD_DAMAGE, STATS, BACKGROUNDS, COACHES, LEVEL_XP, SKILLS, SKILL_HELP, SKILL_SHORT, TEMPERS, MINDS, SPECIALTIES, FRAMES, SKINS, SKIN_NAMES, HAIR, HAIRSTYLES, EYE_COLORS, EARS, UNIFORMS, FREE_POINTS, SKILL_MAX, MAID_NAMES, BUTLER_NAMES, GIFTS, LIKES_TEMPER, LIKES_MIND, DATE_SPOT, WISH_SKILL, DATE_COST, STATIONS, STATION_NAMES, TRAIN_TIME, TRAIN_ENERGY, SERVE_TIME, xp_needed, Kind, CUSTOMERS, EVERYDAY, WEIGHT, KIND_SHORT, SEATS_MAX, Trouble, MONSTERS, WEAPONS, EVIDENCE, FIRST_M, FIRST_F, SURNAMES, person_name, SKIN, PERSON_SHAPES, EYE, person, PEOPLE, MAID_HAIR, MAID_BODY, maid_art, ART, FLOOR_ITEMS, FX, grass, concrete, papered, SITE_SIGNS, draw_sign, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, Area, Mob, make_monster, CITY_W, CITY_H, SITES, STREET_Y, NORTH_WALK, SOUTH_WALK, NORTH_FRONT, SOUTH_FRONT, GRATE, BENCH, make_city, ROOM_TILES, ROOMS, make_interior, LEVELS, DUN_W, DUN_H, make_dungeon, ROLES, FIXED_NAMES, HOURS, SHOPS, generate_world, fill, make_person, BYES, HEALTH, TOPICS, ROLE_TALK, MAID_LINES, MIND_LINES, SPEC_LINES, VERDICTS, MUSIC, TUNE_OF, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, CLUES, OBJECT_NEXT, masculine, an;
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
  shade = $req("art").shade;
  speckle = $req("art").speckle;
  stone_blocks = $req("art").stone_blocks;
  $M.art_pixels = art_pixels;
  $M.bookshelf = bookshelf;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.planks = planks;
  $M.rect = rect;
  $M.shade = shade;
  $M.speckle = speckle;
  $M.stone_blocks = stone_blocks;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "sixpetals";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2042, 6, 2, 8, 0);
  $M.START = START;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  { const $1 = (11 * 60), $2 = (19 * 60);
    OPEN = $1;
    CLOSE = $2;
  }
  $M.OPEN = OPEN;
  $M.CLOSE = CLOSE;
  LAST_ORDERS = ((18 * 60) + 30);
  $M.LAST_ORDERS = LAST_ORDERS;
  BREAKIN = ((1 * DAY) + (18 * 60));
  $M.BREAKIN = BREAKIN;
  SPY_DAYS = [1, 3];
  $M.SPY_DAYS = SPY_DAYS;
  ABDUCT = ((4 * DAY) + (17 * 60));
  $M.ABDUCT = ABDUCT;
  WIPE = ((6 * DAY) + (2 * 60));
  $M.WIPE = WIPE;
  CRITIC = ((6 * DAY) + (6 * 60));
  $M.CRITIC = CRITIC;
  THE_END = ((6 * DAY) + (11 * 60));
  $M.THE_END = THE_END;
  RENT = 2400;
  $M.RENT = RENT;
  START_CASH = 350;
  $M.START_CASH = START_CASH;
  CITY_GROUND = new $S(["road", "crossing", "sidewalk", "grass", "path", "flowers", "lamp", "plaza"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["tiles", "boards", "carpet", "stage", "seat", "lino", "rug", "sleek"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "sludge", "labfloor", "stairs_up", "stairs_down"]);
  $M.DUNGEON_FLOOR = DUNGEON_FLOOR;
  WALKABLE = $bits("|", $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), DUNGEON_FLOOR), new $S(["door", "exit", "grate"]));
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["brick", "stucco", "glass", "steel", "tree", "hedge", "awning", "plain_wall"]), "inside", new $S(["wall", "window", "labwall"]), "dungeon", new $S(["dwall", "pipe", "labwall"])]);
  $M.OPAQUE = OPAQUE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  roll = (expr, rng = random) => {
    let total, sign, term, n, s, v;
    total = 0;
    for (const $3 of re.findall("([+-]?)(\\d+d\\d+|\\d+)", $n.replace($b.str(expr), " ", ""))) {
      const $4 = $u($3);
      sign = $4[0];
      term = $4[1];
      if ($in("d", term)) {
        {
          const $7 = (($5) => {
          const $r = [];
          let v;
          for (const $6 of $5) {
            v = $6;
            $r.push($b.int(v));
          }
          return $r;
        })($n.split(term, "d"));
          const $8 = $u($7);
          n = $8[0];
          s = $8[1];
        }
        v = $b.sum((() => {
          const $r = [];
          let _;
          for (let $10 = 0, $10e = n; $10 < $10e; $10 += 1) {
            _ = $10;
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
  HD_DAMAGE = $d([1, "1d4", 2, "1d6", 3, "2d4", 4, "1d8", 5, "1d10", 6, "2d6"]);
  $M.HD_DAMAGE = HD_DAMAGE;
  STATS = ["Might", "Agility", "Heart"];
  $M.STATS = STATS;
  BACKGROUNDS = $d(["Barista", [$d(["Heart", 1]), "Ten years behind an espresso machine. Coaching at the stove teaches twice as fast, and every customer pays $2 more for the coffee.", "Cooking"], "Bouncer", [$d(["Might", 3, "Agility", 1]), "Six years on the door of the Neon Rabbit. 4 more HP, and you hit harder (d6 bare handed). Coaching at the sandbag teaches twice as fast.", "Fight"], "Accountant", [$d(["Heart", 1]), "You left the firm with a box of pens and $500 more in savings. And you can make a ledger behave.", null], "Drama teacher", [$d(["Heart", 3, "Might", -1]), "Twelve years of school plays. Coaching at the stage and the mirror teaches twice as fast.", "Charm"], "Gamer", [$d(["Agility", 2]), "A trophy shelf and a very good reaction time. Coaching at the game table and the treadmill teaches twice as fast.", "Wit"]]);
  $M.BACKGROUNDS = BACKGROUNDS;
  COACHES = $d(["Barista", ["Cooking"], "Bouncer", ["Fight"], "Drama teacher", ["Charm", "Grace"], "Gamer", ["Wit", "Stamina"], "Accountant", []]);
  $M.COACHES = COACHES;
  LEVEL_XP = [0, 12, 30, 55, 90, 140];
  $M.LEVEL_XP = LEVEL_XP;
  SKILLS = ["Grace", "Charm", "Wit", "Cooking", "Stamina", "Fight"];
  $M.SKILLS = SKILLS;
  SKILL_HELP = $d(["Grace", "poise, a steady tray, a quiet table", "Charm", "conversation, cheering people up", "Wit", "games, banter, puzzles, quick answers", "Cooking", "food: omurice, parfaits, a proper scone", "Stamina", "speed, a rush, a long day (and less tired by it)", "Fight", "trouble, and the fights it starts"]);
  $M.SKILL_HELP = SKILL_HELP;
  SKILL_SHORT = $d(["Grace", "GRA", "Charm", "CHA", "Wit", "WIT", "Cooking", "COO", "Stamina", "STA", "Fight", "FIG"]);
  $M.SKILL_SHORT = SKILL_SHORT;
  TEMPERS = [["Sweet", $d(["Charm", 2]), "warm, kind, remembers everyone's name"], ["Sassy", $d(["Wit", 1, "Fight", 1]), "teasing, quick, never loses an argument (tsundere, if asked)"], ["Shy", $d(["Grace", 2]), "quiet, gentle, blushes (she can blush)"], ["Bold", $d(["Fight", 1, "Stamina", 1]), "confident, loud, says exactly what she thinks"]];
  $M.TEMPERS = TEMPERS;
  MINDS = [["Bookish", $d(["Wit", 2]), "reads everything, quotes half of it"], ["Bubbly", $d(["Charm", 1, "Stamina", 1]), "excited about everything"], ["Practical", $d(["Cooking", 2]), "a plan, and a list, for everything"], ["Dreamy", $d(["Grace", 1, "Charm", 1]), "poetry, stars, the big questions"]];
  $M.MINDS = MINDS;
  SPECIALTIES = $d(["Barista", ["Cooking", "latte art, and the perfect pour-over"], "Pastry Chef", ["Cooking", "parfaits, cakes and omurice with a heart"], "Entertainer", ["Charm", "songs, magic tricks, the 'moe moe kyun'"], "Dancer", ["Grace", "glides between tables; never spills a drop"], "Game Master", ["Wit", "every card game, board game and riddle"], "Bodyguard", ["Fight", "martial arts: hits like a truck (+2 damage)"], "Linguist", ["Charm", "forty languages, and every tourist's favourite"], "Marathon", ["Stamina", "a bigger battery: tires half as fast"]]);
  $M.SPECIALTIES = SPECIALTIES;
  FRAMES = [["F", "Maid"], ["M", "Butler"]];
  $M.FRAMES = FRAMES;
  SKINS = ["#f4d8c0", "#f0c8a0", "#d8a878", "#b07850", "#8a5a3a", "#5a3a28"];
  $M.SKINS = SKINS;
  SKIN_NAMES = ["porcelain", "peach", "golden", "olive", "brown", "deep brown"];
  $M.SKIN_NAMES = SKIN_NAMES;
  HAIR = $d(["Jet black", "#16161c", "Chestnut", "#6a3a1a", "Honey blonde", "#e0b050", "Copper red", "#c0501a", "Platinum", "#f0ecd8", "Rose pink", "#f08ab0", "Mint green", "#70d0a8", "Midnight blue", "#2a3a8a", "Lavender", "#b090e0", "Silver", "#b8bcc8"]);
  $M.HAIR = HAIR;
  HAIRSTYLES = ["Long, with bangs", "Bob", "Twin tails", "Ponytail", "Curls", "Pixie"];
  $M.HAIRSTYLES = HAIRSTYLES;
  EYE_COLORS = $d(["Blue", "#3a80e0", "Green", "#40a060", "Brown", "#6a3a1a", "Hazel", "#8a7030", "Grey", "#8a90a0", "Violet", "#9050d0", "Amber", "#e0a020", "Red", "#d03040"]);
  $M.EYE_COLORS = EYE_COLORS;
  EARS = ["None", "Cat", "Dog", "Fox", "Bunny", "Horse", "Cow"];
  $M.EARS = EARS;
  UNIFORMS = $d(["Classic black", "#22222a", "Navy", "#283a6a", "Strawberry pink", "#e06a96", "Mint", "#5ab08a", "Lavender", "#8a6ac0", "Cherry red", "#b02a3a", "Sky blue", "#5a9ad8", "Chocolate", "#5a3a24"]);
  $M.UNIFORMS = UNIFORMS;
  FREE_POINTS = 3;
  $M.FREE_POINTS = FREE_POINTS;
  SKILL_MAX = 10;
  $M.SKILL_MAX = SKILL_MAX;
  MAID_NAMES = ["Clover", "Primrose", "Marigold", "Hazel", "Poppy", "Iris", "Juniper", "Willow", "Sorrel", "Bluebell", "Saffron", "Rosemary", "Tansy", "Lilac", "Holly", "Azalea", "Dahlia", "Sakura", "Momo", "Yuzu"];
  $M.MAID_NAMES = MAID_NAMES;
  BUTLER_NAMES = ["Basil", "Rowan", "Ash", "Cedar", "Sterling", "Linden", "Alder", "Jasper", "Heath", "Bramble"];
  $M.BUTLER_NAMES = BUTLER_NAMES;
  GIFTS = $d(["flowers", 12, "chocolates", 10, "a plush cat", 18, "sunglasses", 25, "a book", 15, "a music box", 30, "a tea set", 35, "a snow globe", 20, "perfume", 40, "a hair ribbon", 8]);
  $M.GIFTS = GIFTS;
  LIKES_TEMPER = $d(["Sweet", "flowers", "Sassy", "chocolates", "Shy", "a plush cat", "Bold", "sunglasses"]);
  $M.LIKES_TEMPER = LIKES_TEMPER;
  LIKES_MIND = $d(["Bookish", "a book", "Bubbly", "a music box", "Practical", "a tea set", "Dreamy", "a snow globe"]);
  $M.LIKES_MIND = LIKES_MIND;
  DATE_SPOT = $d(["Bookish", "library", "Bubbly", "arcade", "Practical", "bistro", "Dreamy", "park"]);
  $M.DATE_SPOT = DATE_SPOT;
  WISH_SKILL = $d(["Bookish", "Wit", "Bubbly", "Charm", "Practical", "Cooking", "Dreamy", "Grace"]);
  $M.WISH_SKILL = WISH_SKILL;
  DATE_COST = $d(["library", 0, "arcade", 10, "bistro", 40, "park", 0]);
  $M.DATE_COST = DATE_COST;
  STATIONS = $d(["stove", "Cooking", "mirror", "Grace", "mic", "Charm", "gametable", "Wit", "treadmill", "Stamina", "sandbag", "Fight"]);
  $M.STATIONS = STATIONS;
  STATION_NAMES = $d(["stove", "the stove", "mirror", "the long mirror", "mic", "the karaoke stage", "gametable", "the game table", "treadmill", "the treadmill", "sandbag", "the sandbag"]);
  $M.STATION_NAMES = STATION_NAMES;
  TRAIN_TIME = 60;
  $M.TRAIN_TIME = TRAIN_TIME;
  TRAIN_ENERGY = 15;
  $M.TRAIN_ENERGY = TRAIN_ENERGY;
  SERVE_TIME = 15;
  $M.SERVE_TIME = SERVE_TIME;
  xp_needed = (v) => {
    return (3 + v);
  };
  $M.xp_needed = xp_needed;
  Kind = $class("Kind", null, {
    __init__: $f(function (name, tile, looks, skill, likes, dislikes, dc, pay, patience = 45) {
      const self = this;
      { const $11 = name, $12 = tile, $13 = looks;
        self.name = $11;
        self.tile = $12;
        self.looks = $13;
      }
      { const $14 = skill, $15 = likes, $16 = dislikes;
        self.skill = $14;
        self.likes = $15;
        self.dislikes = $16;
      }
      { const $17 = dc, $18 = pay, $19 = patience;
        self.dc = $17;
        self.pay = $18;
        self.patience = $19;
      }
      return null;
    }, ["name", "tile", "looks", "skill", "likes", "dislikes", "dc", "pay", "patience"]),
  });
  $M.Kind = Kind;
  CUSTOMERS = $d(["office", Kind("an office worker", "c_office", ["checking her watch every thirty seconds", "on her lunch hour, with a phone in each hand", "who says 'whatever's fastest' before she's sat down"], "Stamina", new $S(["Practical", "Bold", "Marathon"]), new $S(["Dreamy"]), 8, 14, 30), "student", Kind("a student", "c_student", ["hunched over a textbook, muttering formulas", "with a thermos and an exam tomorrow", "who flinches when anyone laughs too loud"], "Wit", new $S(["Bookish", "Shy", "Game Master"]), new $S(["Bold"]), 7, 9), "otaku", Kind("a regular in a limited-edition T-shirt", "c_otaku", ["who knows every maid café in Tokyo by heart", "with a keyring of anime girls, hoping for 'moe moe kyun'", "who blushes and says 'baka' under his breath, hopefully"], "Charm", new $S(["Sassy", "Entertainer", "ears"]), new $S(["Practical"]), 8, 16), "tourist", Kind("a tourist", "c_tourist", ["with a phrasebook, pointing hopefully at the menu", "in a sunhat, photographing the sugar bowl", "who says 'Bonjour? Hola? Konnichiwa?' all at once"], "Charm", new $S(["Bubbly", "Linguist"]), new $S(["Shy"]), 8, 15), "grandma", Kind("a little old lady", "c_grandma", ["with a handbag older than the café", "who says nothing's been right since 1990", "who looks at the menu and asks for 'a proper scone, dear'"], "Cooking", new $S(["Sweet", "Practical", "Pastry Chef"]), new $S(["Sassy"]), 8, 12), "family", Kind("a family with a small, loud child", "c_family", ["whose child is already under the table", "with a five-year-old demanding a game, NOW", "with a child who asks if the maids are princesses"], "Wit", new $S(["Bubbly", "Game Master", "Dog", "Bunny"]), new $S(["Shy"]), 8, 18), "nurse", Kind("a nurse just off a night shift", "c_nurse", ["with her eyes half closed, in pale blue scrubs", "who sits very, very carefully, like everything hurts", "who whispers, 'something warm, please, and quiet'"], "Grace", new $S(["Sweet", "Dreamy", "Shy"]), new $S(["Bubbly"]), 7, 11), "couple", Kind("a couple holding hands under the table", "c_couple", ["on a first date, trying not to look at each other", "celebrating something, she won't say what", "who want it to be perfect, just once"], "Grace", new $S(["Shy", "Dancer", "Dreamy"]), new $S(["Sassy"]), 8, 20), "lifter", Kind("a man built like a vending machine", "c_lifter", ["who asks if the omurice comes in 'large'", "in a vest that says DO YOU EVEN", "who orders three of everything"], "Cooking", new $S(["Bold", "Horse", "Cow", "Barista"]), new $S(["Shy"]), 8, 18), "poet", Kind("someone in a beret, writing in a notebook", "c_poet", ["staring out of the window at a pigeon, meaningfully", "who sighs, writes a line, crosses it out, sighs", "who asks if the tea has a soul"], "Charm", new $S(["Dreamy", "Bookish", "Cat"]), new $S(["Practical"]), 8, 10), "influencer", Kind("someone filming everything", "c_influencer", ["narrating the café to their phone: 'OK so, LOOK at this'", "with a ring light clipped to the table", "with half a million followers, and you'll hear about it"], "Grace", new $S(["Bubbly", "Entertainer", "Fox"]), new $S(["Bookish"]), 9, 16), "rowdy", Kind("a loud man, already shouting", "c_rowdy", ["banging the table for service before he's sat down", "who's been next door at the bar since noon", "who says the last maid café he went to threw him out"], "Fight", new $S(["Bold", "Bodyguard", "Sassy"]), new $S(["Shy", "Sweet"]), 8, 12, 25), "spy", Kind("a quiet man in grey", "c_spy", ["who orders nothing and watches the back door", "who keeps looking at the maids' necks, at their power buttons", "with an earpiece, and nothing to say"], "Wit", new $S(["Bookish", "Practical"]), new $S(["Bubbly"]), 9, 6, 40), "critic", Kind("the Gazette's food critic", "c_critic", ["with a notebook, a sharp pencil and a sharper face"], "Cooking", new $S(), new $S(), 12, 30, 60)]);
  $M.CUSTOMERS = CUSTOMERS;
  EVERYDAY = ["office", "student", "otaku", "tourist", "grandma", "family", "nurse", "couple", "lifter", "poet", "influencer", "rowdy"];
  $M.EVERYDAY = EVERYDAY;
  WEIGHT = $d(["office", 4, "student", 3, "otaku", 3, "tourist", 2, "grandma", 2, "family", 2, "nurse", 2, "couple", 2, "lifter", 2, "poet", 2, "influencer", 1, "rowdy", 1]);
  $M.WEIGHT = WEIGHT;
  KIND_SHORT = $d(["office", "Office worker", "student", "Student", "otaku", "Regular (otaku)", "tourist", "Tourist", "grandma", "Old lady", "family", "Family", "nurse", "Nurse", "couple", "Couple", "lifter", "Weightlifter", "poet", "Poet", "influencer", "Influencer", "rowdy", "Rowdy man", "spy", "Man in grey", "critic", "The critic"]);
  $M.KIND_SHORT = KIND_SHORT;
  SEATS_MAX = 10;
  $M.SEATS_MAX = SEATS_MAX;
  Trouble = $class("Trouble", null, {
    __init__: $f(function (name, tile, hd, traits = [], hp = null) {
      const self = this;
      { const $20 = name, $21 = tile, $22 = hd;
        self.name = $20;
        self.tile = $21;
        self.hd = $22;
      }
      { const $23 = new $S(traits), $24 = hp;
        self.traits = $23;
        self.hp = $24;
      }
      return null;
    }, ["name", "tile", "hd", "traits", "hp"]),
  });
  $M.Trouble = Trouble;
  MONSTERS = $d(["rat", Trouble("a sewer rat", "rat", 1, ["fast"]), "scrapper", Trouble("a scrapper", "scrapper", 1), "gristle", Trouble("Gristle", "gristle", 2, ["boss"], 14), "scrapbot", Trouble("a scrapbot", "scrapbot", 2), "drone", Trouble("a security drone", "drone", 1, ["fast"]), "servitor", Trouble("a Monolith Servitor", "servitor", 2), "overseer", Trouble("the Overseer", "overseer", 4, ["boss"], 28), "rowdy", Trouble("the rowdy man", "c_rowdy", 1)]);
  $M.MONSTERS = MONSTERS;
  WEAPONS = $d(["baseball bat", "1d8", "rolling pin", "1d6", "stun baton", "1d8+1"]);
  $M.WEAPONS = WEAPONS;
  EVIDENCE = ["work order", "Monolith badge", "Crane's ledger"];
  $M.EVIDENCE = EVIDENCE;
  FIRST_M = ["Adam", "Ben", "Carlos", "Dev", "Eli", "Frank", "Gil", "Hiro", "Ivan", "Jamal", "Kofi", "Leo", "Marco", "Nate", "Omar", "Pete"];
  $M.FIRST_M = FIRST_M;
  FIRST_F = ["Amy", "Bea", "Carla", "Dana", "Erin", "Fran", "Gina", "Holly", "Ines", "Jo", "Kim", "Lena", "Maya", "Nora", "Ola", "Priya"];
  $M.FIRST_F = FIRST_F;
  SURNAMES = ["Abernathy", "Baxter", "Castellano", "Delgado", "Esposito", "Fairweather", "Gallagher", "Hargreaves", "Ishikawa", "Jensen", "Kowalski", "Lindqvist", "Moreau", "Nakamura", "Okonkwo", "Pemberton", "Quint", "Rasmussen", "Sorensen", "Thornbury"];
  $M.SURNAMES = SURNAMES;
  person_name = (rng, sex) => {
    return $fmt("%s %s", [rng.choice(((sex === "M") ? FIRST_M : FIRST_F)), rng.choice(SURNAMES)]);
  };
  $M.person_name = person_name;
  SKIN = ["#f0c8a0", "#c08a60", "#8a5a3a", "#f4d8bc", "#5a3a28"];
  $M.SKIN = SKIN;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "O", ["................", "......hhh.......", ".....hhhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cwwwwc.....", "....kccccccck...", "....kcccccc.t...", ".....cccccc.t...", "....pppppppp....", "...pppppppppp...", "....pppppppp....", ".....ss..ss....."], "B", ["................", "....tttttt......", "...tttttttt.....", ".....hhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccccccc....", "...cccccccccc...", "...cccccccccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "C", ["................", "................", "................", "................", "......hhhh......", ".....hhhhhh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "R", ["................", "......hhhh......", ".....hwwwwh.....", ".....hweewh.....", ".....hwttwh.....", ".....hwwwwh.....", "......hhhh......", ".....cccccc.....", "....cccttccc....", "...kcccttccck...", "...kccccccccck..", "...k.cccccc.....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a3a44", shoes = "#2a2a2a", skin = $get(SKIN, 0), tie = null, collar = null, hat = null) => {
    return [shape, $bits("|", $d(["h", hair, "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes]), ($T(hat) ? $d(["t", hat]) : $d([])))];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "hat"]);
  $M.person = person;
  PEOPLE = $d(["volt", $K(person, null, ["M", "#3a2a1a", "#3a5a8a", "#2a3a5a"], {skin: $get(SKIN, 2), tie: "#e0a020"}), "crane", $K(person, null, ["M", "#d8d8d8", "#1a1a20", "#1a1a20"], {skin: $get(SKIN, 3), tie: "#40b0e0", collar: "#f4f4f4"}), "servitor", $K(person, null, ["R", "#f4f4f8", "#e8e8f0", "#c8c8d4"], {skin: "#f4f4f8", tie: "#40b0e0", collar: "#ffffff"}), "clerk", $K(person, null, ["F", "#1a1a1a", "#c02a6a", "#1a1a1a"], {skin: $get(SKIN, 1)}), "reyes", $K(person, null, ["F", "#2a1a1a", "#5a5a6a", "#2a2a34"], {skin: $get(SKIN, 2), collar: "#f4f4f4"}), "librarian", $K(person, null, ["M", "#9a9aa0", "#6a4a3a", "#3a3a3a"], {skin: $get(SKIN, 0), tie: "#2a5a3a", collar: "#e8e0d0"}), "kenji", $K(person, null, ["M", "#1a1a1a", "#e05a2a", "#2a3a5a"], {skin: $get(SKIN, 3), tie: "#f0d040"}), "maitre", $K(person, null, ["M", "#2a2a2a", "#1a1a1a", "#1a1a1a"], {skin: $get(SKIN, 0), collar: "#f4f4f4", tie: "#1a1a1a"}), "bud", $K(person, null, ["M", "#8a6a3a", "#c05a2a", "#3a4a6a"], {skin: $get(SKIN, 1), tie: "#3a3a3a"}), "hattie", $K(person, null, ["O", "#e8e8ec", "#8a5aa0", "#5a3a6a"], {skin: $get(SKIN, 3), collar: "#f4f4f4", tie: "#a07040"}), "okafor", $K(person, null, ["M", "#2a2a2a", "#e0d0a0", "#5a4a3a"], {skin: $get(SKIN, 4), tie: "#8a2a2a", collar: "#f4f4f4"}), "c_office", $K(person, null, ["F", "#3a2a1a", "#3a4a6a", "#2a2a3a"], {skin: $get(SKIN, 0), collar: "#f4f4f4"}), "c_student", $K(person, null, ["M", "#2a1a10", "#5a8a5a", "#3a3a5a"], {skin: $get(SKIN, 1), tie: "#e0c060"}), "c_otaku", $K(person, null, ["M", "#1a1a1a", "#f080b0", "#3a3a5a"], {skin: $get(SKIN, 3), tie: "#ffffff"}), "c_tourist", $K(person, null, ["F", "#e0b050", "#f0a040", "#e0d0a0"], {skin: $get(SKIN, 0), collar: "#f4f4f4"}), "c_grandma", $K(person, null, ["O", "#f0f0f4", "#6a8ac0", "#3a4a6a"], {skin: $get(SKIN, 0), tie: "#5a3a2a"}), "c_family", $K(person, null, ["C", "#c08040", "#e04040", "#3a5a9a"], {skin: $get(SKIN, 0)}), "c_nurse", $K(person, null, ["F", "#5a3a1a", "#8ac0d8", "#8ac0d8"], {skin: $get(SKIN, 2), shoes: "#f4f4f4"}), "c_couple", $K(person, null, ["F", "#a03a2a", "#f0f0f0", "#c04060"], {skin: $get(SKIN, 1), collar: "#c04060"}), "c_lifter", $K(person, null, ["M", "#3a2a1a", "#e8e8e8", "#3a3a4a"], {skin: $get(SKIN, 2), collar: "#e8e8e8"}), "c_poet", $K(person, null, ["B", "#3a2a2a", "#2a2a2a", "#3a3a3a"], {skin: $get(SKIN, 0), hat: "#8a1a2a"}), "c_influencer", $K(person, null, ["F", "#f08ab0", "#f0f040", "#3a3a3a"], {skin: $get(SKIN, 3)}), "c_rowdy", $K(person, null, ["M", "#8a4a2a", "#c04030", "#3a3a3a"], {skin: $get(SKIN, 0), tie: "#5a2a1a"}), "c_spy", $K(person, null, ["M", "#4a4a4a", "#6a6a70", "#4a4a50"], {skin: $get(SKIN, 3), tie: "#2a2a2a", collar: "#8a8a90"}), "c_critic", $K(person, null, ["F", "#1a1a1a", "#1a1a1a", "#1a1a1a"], {skin: $get(SKIN, 0), collar: "#c02a2a"}), "scrapper", $K(person, null, ["M", "#2a2a2a", "#5a5040", "#2a2a34"], {skin: $get(SKIN, 1), collar: "#3a3a3a", tie: "#8a6a3a"}), "gristle", $K(person, null, ["M", "#c05a2a", "#3a3a3a", "#2a2a2a"], {skin: $get(SKIN, 3), tie: "#c0c0c0", collar: "#5a2a1a"}), "hero_M", $K(person, null, ["M", "#5a3a1a", "#f0d040", "#3a3a4a"], {skin: $get(SKIN, 0), collar: "#f4f4f4"}), "hero_F", $K(person, null, ["F", "#5a3a1a", "#f0d040", "#3a3a4a"], {skin: $get(SKIN, 0)})]);
  $M.PEOPLE = PEOPLE;
  MAID_HAIR = $d(["Long, with bangs", ["......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", "....hkkookkh....", "....h......h...."], "Bob", ["................", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", ".....kkookk.....", "................"], "Twin tails", ["................", ".hh..hhhhhh..hh.", ".hhhhhhhhhhhhhh.", "..h.hkkkkkkh.h..", "..h..kekkek..h..", "..h..kkkkkk..h..", ".hh...kook...hh.", ".h...........h.."], "Ponytail", ["................", ".....hhhhhh.hh..", "....hhhhhhhhh...", "....hkkkkkkh.h..", ".....kekkek..h..", ".....kkkkkk..h..", "......kook......", "................"], "Curls", ["....hh.hh.hh....", "...hhhhhhhhhh...", "..hhhhhhhhhhhh..", "..hhhkkkkkkhhh..", "..hhkekkkekhhh..", "...hkkkkkkkh....", "...h..kook..h...", "..h..........h.."], "Pixie", ["................", "................", ".....hhhhhh.....", ".....hhhhhhh....", ".....kekkek.....", ".....kkkkkk.....", "......kook......", "................"]]);
  $M.MAID_HAIR = MAID_HAIR;
  MAID_BODY = $d(["F", ["......kkkk......", ".....cwwwwc.....", "....kcwwwwck....", "....kcwwwwck....", ".....cwwwwc.....", "...ccwwwwwwcc...", "....nn....nn....", "....ss....ss...."], "M", ["......kkkk......", "....cccwwccc....", "...kcccwwccck...", "...kccctwccck...", "....cccwwccc....", ".....pppppp.....", ".....pp..pp.....", "....sss..sss...."]]);
  $M.MAID_BODY = MAID_BODY;
  maid_art = (m) => {
    let des, skin, hair, style, uni, pal, rows, t, a, b, put, ears, x, ty, l, r, y, ca, cb, hy;
    des = $get(m, "design");
    skin = $get(SKINS, $get(des, "skin"));
    hair = $get(HAIR, $get(des, "hair"));
    style = $get(des, "style");
    if ((($get(des, "frame") === "M") && (style === "Long, with bangs" || style === "Twin tails" || style === "Curls"))) {
      style = "Pixie";
    }
    uni = $get(UNIFORMS, $get(des, "uniform"));
    pal = $d(["h", hair, "k", skin, "e", $get(EYE_COLORS, $get(des, "eyes")), "o", "#c05060", "c", uni, "p", shade(uni, 0.7), "w", "#f8f8f8", "n", (($get(des, "uniform") !== "Classic black") ? "#f4f4f4" : "#2a2a30"), "s", "#1a1a1a", "t", "#1a1a1a", "x", "#f0a0b0", "g", shade(hair, 0.55), "z", "#e8dcc0", "r", "#e03030"]);
    rows = (($25) => {
      const $r = [];
      let r;
      for (const $26 of $25) {
        r = $26;
        $r.push($b.list(r));
      }
      return $r;
    })($add($b.tuple($get(MAID_HAIR, style)), $b.tuple($get(MAID_BODY, $get(des, "frame")))));
    if ((m.get("state") === "wiped")) {
      pal.update($d(["c", "#e8e8f0", "p", "#c8c8d4", "e", "#40b0e0"]));
    }
    t = (($27) => {
      let y, r;
      for (const $28 of $27) {
        const $29 = $u($28);
        y = $29[0];
        r = $29[1];
        if (!$in("h", r)) continue;
        return y;
      }
      return $stop();
    })($b.enumerate(rows));
    a = $n.index($get(rows, t), "h");
    b = (($b.len($get(rows, t)) - 1) - $n.index($slice($get(rows, t), null, null, -1), "h"));
    if (($get(des, "frame") === "F")) {
      for (let $30 = (a + 1), $30e = b; $30 < $30e; $30 += 1) {
        x = $30;
        if ((($get($get(rows, t), x) === "h") && $modn((x - a), 2))) {
          $set($get(rows, t), x, "w");
        }
      }
    }
    put = (y, x, ch) => {
      if ((((0 <= y) && (y < 16)) && ((0 <= x) && (x < 16)))) {
        $set($get(rows, y), x, ch);
      }
      return null;
    };
    ears = des.get("ears", "None");
    if ((ears === "Cat" || ears === "Fox")) {
      {
        const $31 = ((t >= 1) ? [(t - 1), a, b] : [0, (a - 1), (b + 1)]);
        const $32 = $u($31);
        ty = $32[0];
        l = $32[1];
        r = $32[2];
      }
      if (((ears === "Fox") && (ty >= 1))) {
        put((ty - 1), l, "w");
        put((ty - 1), r, "w");
      }
      put(ty, l, "h");
      put(ty, r, "h");
      put(t, (l + 1), "x");
      put(t, (r - 1), "x");
    } else if ((ears === "Horse")) {
      ty = Math.max(0, (t - 1));
      {
        const $33 = ((t >= 1) ? [a, b] : [(a - 1), (b + 1)]);
        const $34 = $u($33);
        l = $34[0];
        r = $34[1];
      }
      if ((ty >= 1)) {
        put((ty - 1), l, "h");
        put((ty - 1), r, "h");
      }
      put(ty, l, "h");
      put(ty, r, "h");
      put(t, l, "r");
    } else if ((ears === "Bunny")) {
      { const $35 = $min2(a, 5), $36 = Math.max(b, 10);
        l = $35;
        r = $36;
      }
      for (let $37 = Math.max(0, (t - 2)), $37e = Math.max((t + 2), 3); $37 < $37e; $37 += 1) {
        y = $37;
        put(y, l, "w");
        put(y, (l + 1), "x");
        put(y, (r - 1), "x");
        put(y, r, "w");
      }
    } else if ((ears === "Cow")) {
      y = Math.min(7, (t + 2));
      while (($gt(y, t) && !$in("h", $get(rows, y)))) {
        y = (y - 1);
      }
      ca = $n.index($get(rows, y), "h");
      cb = (($b.len($get(rows, y)) - 1) - $n.index($slice($get(rows, y), null, null, -1), "h"));
      put(y, (ca - 1), "x");
      put(y, (ca - 2), "h");
      put(y, (cb + 1), "x");
      put(y, (cb + 2), "h");
      hy = Math.max(0, (t - 1));
      put(hy, (a + 1), "z");
      put(hy, (b - 1), "z");
    } else if ((ears === "Dog")) {
      for (const $38 of [t, (t + 1), (t + 2), (t + 3)]) {
        y = $38;
        put(y, (a - 1), "g");
        put(y, (b + 1), "g");
      }
    }
    return [pal, $b.tuple((($39) => {
      const $r = [];
      let r;
      for (const $40 of $39) {
        r = $40;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows))];
  };
  $M.maid_art = maid_art;
  ART = $d(["rat", [$d(["b", "#6a5a50", "d", "#4a3a30", "p", "#e0a0a0", "e", "#f04040"]), ["................", "................", "................", "................", "................", "................", "................", "................", ".........bb.....", "......bbbbbbe...", ".....bbbbbbbbbp.", "....dbbbbbbbb...", "...d.bdd..dd....", "..d.............", ".d..............", "................"]], "scrapbot", [$d(["m", "#8a6a4a", "d", "#5a4a3a", "r", "#c04030", "e", "#f0d040", "s", "#3a3a3a"]), ["................", "................", ".....mmmmmm.....", "....mmmmmmmm....", "....mmeddemm....", "....mmmmmmmm....", ".....dddddd.....", "...mmmmmmmmmm...", "..mmrmmmmmmrmm..", "..mm.mmmmmm.mm..", "..s..mmmmmm..s..", ".....dddddd.....", ".....dd..dd.....", ".....dd..dd.....", "....sss..sss....", "................"]], "drone", [$d(["g", "#c8ccd4", "d", "#6a6e78", "r", "#40b0e0", "p", "#3a3a3a"]), ["................", "................", "..ppp......ppp..", "...p........p...", "...pdddddddddp..", "....dggggggd....", "...dggrrrrggd...", "...dgrrrrrrgd...", "...dggrrrrggd...", "....dggggggd....", ".....dddddd.....", "......d..d......", "................", "................", "................", "................"]], "overseer", [$d(["w", "#e8e8f0", "g", "#a0a4b0", "d", "#5a5e68", "b", "#40b0e0", "r", "#e04040"]), ["....dddddddd....", "...dwwwwwwwwd...", "...dwbbbbbbwd...", "...dwbrbbrbwd...", "...dwwwwwwwwd...", "..ddddddddddd...", ".dwwwwwwwwwwwwd.", "dwwgwwwbwwwgwwwd", "dwwgwwbbbwwgwwwd", "dgg.dwwwwwwd.ggd", "dgg.dwwwwwwd.ggd", "dd..dggggggd..dd", "....dgg..ggd....", "....dgg..ggd....", "...ddgg..ggdd...", "...dddd..dddd..."]], "coins", [$d(["g", "#f0c040", "d", "#a07820"]), ["................", "................", "................", "................", "................", "................", "................", "................", "................", "......gggg......", ".....gddddg.....", ".....gggggg.....", "....gggg.gggg...", "...gddddgddddg..", "...gggggggggggg.", "................"]], "kit", [$d(["w", "#f4f4f4", "r", "#d02a2a", "g", "#a0a0a0"]), ["................", "................", "................", "................", "................", "................", "......gggg......", "....wwwwwwww....", "....wwwrrwww....", "....wwrrrrww....", "....wwrrrrww....", "....wwwrrwww....", "....wwwwwwww....", "................", "................", "................"]], "cell", [$d(["b", "#40b0e0", "d", "#2a5a8a", "g", "#c0c0c0"]), ["................", "................", "................", "................", "................", "................", ".......gg.......", "......dddd......", "......dbbd......", "......dbbd......", "......dbbd......", "......dbbd......", "......dddd......", "................", "................", "................"]], "paper", [$d(["w", "#f0ecd8", "l", "#8a8a90", "r", "#c02a2a"]), ["................", "................", "................", "................", "................", "................", "................", "....wwwwwwww....", "....wllllllw....", "....wwwwwwww....", "....wllllllw....", "....wwwwwwrw....", "....wwwwwwww....", "................", "................", "................"]], "hit", [$d(["y", "#fff080", "o", "#f0a020"]), ["................", "................", "................", ".......y........", "...y...y...y....", "....y..o..y.....", ".....yoooy......", "..yyyoooooyyy...", ".....yoooy......", "....y..o..y.....", "...y...y...y....", ".......y........", "................", "................", "................", "................"]], "heart", [$d(["r", "#f04070", "p", "#ff90b0"]), ["................", "................", "................", "................", "...rrr...rrr....", "..rpprr.rrrrr...", "..rprrrrrrrrr...", "..rrrrrrrrrrr...", "...rrrrrrrrr....", "....rrrrrrr.....", ".....rrrrr......", "......rrr.......", ".......r........", "................", "................", "................"]], "sparkle", [$d(["y", "#fff6a0", "w", "#ffffff"]), ["................", ".......y........", ".......y........", "......yyy.......", "..yyyyywyyyyy...", "......yyy.......", ".......y........", ".......y....y...", "...........yyy..", "..y.........y...", ".yyy............", "..y.............", "................", "................", "................", "................"]], "zzz", [$d(["w", "#d8e0ff"]), ["................", "..........wwww..", "............w...", "...........w....", "..........wwww..", "......www.......", ".......w........", "......www.......", "...ww...........", "....w...........", "...ww...........", "................", "................", "................", "................", "................"]], "frown", [$d(["b", "#6a8ac0", "d", "#3a4a6a"]), ["................", "................", "................", "................", ".....bbbbbb.....", "....bbbbbbbb....", "...bbdbbbbdbb...", "...bbbbbbbbbb...", "...bbbddddbbb...", "...bbdbbbbdbb...", "....bbbbbbbb....", ".....bbbbbb.....", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["coins", "kit", "cell", "paper"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  FX = new $S(["hit", "heart", "sparkle", "zzz", "frown"]);
  $M.FX = FX;
  grass = (rng, base = "#5a9a4a") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.85), shade(base, 1.12), "#6aaa52"], 0.4);
    return g;
  };
  $M.grass = grass;
  concrete = (rng, base = "#a8a49c") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.92), shade(base, 1.06)], 0.35);
    return g;
  };
  $M.concrete = concrete;
  papered = (rng, base, stripe, dado = "#5a3a2a") => {
    let g, x;
    g = grid_of(base);
    for (let $41 = 0, $41e = 16; $41 < $41e; $41 += 4) {
      x = $41;
      rect(g, x, 0, x, 11, stripe);
    }
    rect(g, 0, 12, 15, 12, shade(dado, 1.3));
    rect(g, 0, 13, 15, 15, dado);
    return g;
  };
  $M.papered = papered;
  SITE_SIGNS = $d(["cafe", ["#f0d040", "flower"], "volt", ["#3a5a8a", "bolt"], "monolith", ["#e8e8f0", "slab"], "glamour", ["#c02a6a", "bow"], "police", ["#2a3a6a", "star"], "library", ["#2a5a3a", "book"], "arcade", ["#7a2ac0", "rabbit"], "bistro", ["#8a1a2a", "cup"], "hardware", ["#c05a2a", "hammer"]]);
  $M.SITE_SIGNS = SITE_SIGNS;
  draw_sign = (sid) => {
    let bg, glyph, g, ink, i, x, y;
    {
      const $42 = $get(SITE_SIGNS, sid);
      const $43 = $u($42);
      bg = $43[0];
      glyph = $43[1];
    }
    g = draw_terrain("brick");
    rect(g, 1, 2, 14, 13, "#2a2a2a");
    rect(g, 2, 3, 13, 12, bg);
    ink = ((bg === "#f0d040" || bg === "#e8e8f0") ? "#1a1a1a" : "#f4f4f4");
    if ((glyph === "flower")) {
      disc(g, 7.5, 7.5, 3.2, "#f8f8f0");
      disc(g, 7.5, 7.5, 1.4, "#f08a20");
    } else if ((glyph === "bolt")) {
      { let $44n = 0; for (const $44 of [[9, 4], [8, 5], [7, 6], [6, 7], [8, 7], [9, 7], [8, 8], [7, 9], [6, 10]]) {
        i = $44n++;
        const $45 = $u($44);
        x = $45[0];
        y = $45[1];
        $set($get(g, y), x, "#f0d040");
      } }
    } else if ((glyph === "slab")) {
      rect(g, 5, 4, 10, 11, "#40b0e0");
    } else if ((glyph === "bow")) {
      for (const $46 of [[4, 6], [5, 7], [6, 7], [4, 8], [11, 6], [10, 7], [9, 7], [11, 8], [7, 7], [8, 7]]) {
        const $47 = $u($46);
        x = $47[0];
        y = $47[1];
        $set($get(g, y), x, ink);
      }
    } else if ((glyph === "star")) {
      for (const $48 of [[7, 4], [8, 4], [6, 6], [7, 6], [8, 6], [9, 6], [4, 6], [11, 6], [7, 8], [8, 8], [5, 10], [10, 10], [6, 9], [9, 9], [5, 7], [10, 7]]) {
        const $49 = $u($48);
        x = $49[0];
        y = $49[1];
        $set($get(g, y), x, "#f0d040");
      }
    } else if ((glyph === "book")) {
      rect(g, 4, 5, 11, 10, "#f0ecd8");
      rect(g, 7, 5, 8, 10, "#8a6a3a");
    } else if ((glyph === "rabbit")) {
      rect(g, 6, 3, 6, 7, "#f4f4f4");
      rect(g, 9, 3, 9, 7, "#f4f4f4");
      disc(g, 7.5, 9, 2.4, "#f4f4f4");
      {
        const $50 = "#f04070";
        $set($get(g, 9), 6, $50);
        $set($get(g, 9), 9, $50);
      }
    } else if ((glyph === "cup")) {
      rect(g, 5, 6, 10, 10, "#f4f4f4");
      rect(g, 11, 7, 11, 8, "#f4f4f4");
      rect(g, 4, 11, 11, 11, "#f4f4f4");
    } else if ((glyph === "hammer")) {
      rect(g, 7, 6, 8, 12, "#c0a070");
      rect(g, 5, 4, 10, 6, "#c0c0c8");
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, y, _, i, cx, cy, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ((name === "road")) {
      return concrete(rng, "#4a4a50");
    }
    if ((name === "crossing")) {
      g = concrete(rng, "#4a4a50");
      for (let $51 = 0, $51e = 16; $51 < $51e; $51 += 4) {
        x = $51;
        rect(g, x, 0, (x + 1), 15, "#e8e8e0");
      }
      return g;
    }
    if ((name === "sidewalk")) {
      g = concrete(rng, "#c8c4bc");
      rect(g, 0, 7, 15, 7, "#a8a49c");
      rect(g, 7, 0, 7, 15, "#a8a49c");
      return g;
    }
    if ((name === "plaza")) {
      g = concrete(rng, "#d8ccb8");
      for (let $52 = 0, $52e = 16; $52 < $52e; $52 += 8) {
        y = $52;
        rect(g, 0, y, 15, y, "#b8ac98");
      }
      for (let $53 = 0, $53e = 16; $53 < $53e; $53 += 8) {
        x = $53;
        rect(g, x, 0, x, 15, "#b8ac98");
      }
      return g;
    }
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "path")) {
      g = grid_of("#d8c098");
      speckle(g, rng, ["#c8b088", "#e4d0a8"], 0.4);
      return g;
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $54 = 0, $54e = 7; $54 < $54e; $54 += 1) {
        _ = $54;
        { const $55 = rng.randrange(1, 15), $56 = rng.randrange(1, 15);
          x = $55;
          y = $56;
        }
        c = rng.choice(["#f0d040", "#f06a8a", "#f4f4f4", "#e0a020"]);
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
      for (let $57 = (1 + frame), $57e = 16; $57 < $57e; $57 += 4) {
        y = $57;
        for (let $58 = $mod($mul(y, 3), 5), $58e = 16; $58 < $58e; $58 += 6) {
          x = $58;
          rect(g, x, y, (x + 2), y, "#6a9ad0");
        }
      }
      return g;
    }
    if ((name === "bench")) {
      g = draw_terrain("path");
      rect(g, 1, 6, 14, 8, "#8a5a2a");
      rect(g, 1, 4, 14, 4, "#6a4a2a");
      rect(g, 2, 9, 2, 12, "#3a3a3a");
      rect(g, 13, 9, 13, 12, "#3a3a3a");
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("sidewalk");
      rect(g, 7, 4, 8, 15, "#3a3a3a");
      disc(g, 7.5, 3, 2.5, ($T(frame) ? "#f8f0a0" : "#f0e080"));
      return g;
    }
    if ((name === "brick")) {
      return stone_blocks(rng, "#8a4a3a", "#5a3028", 5, 3);
    }
    if ((name === "stucco")) {
      g = grid_of("#e0d0b0");
      speckle(g, rng, ["#d4c4a4", "#ead8b8"], 0.4);
      return g;
    }
    if ((name === "plain_wall")) {
      g = grid_of("#b0a898");
      speckle(g, rng, ["#a49c8c", "#bcb4a4"], 0.3);
      return g;
    }
    if ((name === "steel")) {
      g = grid_of("#7a8088");
      for (const $59 of [3, 8, 13]) {
        y = $59;
        rect(g, 0, y, 15, y, "#5a6068");
      }
      return g;
    }
    if ((name === "glass")) {
      g = grid_of("#3a4a5a");
      rect(g, 1, 1, 14, 14, (!$T(frame) ? "#7ab0d8" : "#8ac0e0"));
      rect(g, 7, 1, 8, 14, "#3a4a5a");
      for (let $60 = 0, $60e = 4; $60 < $60e; $60 += 1) {
        i = $60;
        $set($get(g, (3 + i)), (3 + i), "#d8f0ff");
      }
      return g;
    }
    if ((name === "awning")) {
      g = grid_of("#f0d040");
      for (let $61 = 0, $61e = 16; $61 < $61e; $61 += 4) {
        x = $61;
        rect(g, x, 0, (x + 1), 15, "#f4f4f4");
      }
      rect(g, 0, 13, 15, 15, shade("#f0d040", 0.7));
      return g;
    }
    if ((name === "door")) {
      g = grid_of("#5a3a1a");
      rect(g, 2, 0, 13, 15, "#8a5a2a");
      rect(g, 4, 2, 11, 7, "#7ab0d8");
      $set($get(g, 9), 11, "#f0d040");
      return g;
    }
    if ((name === "grate")) {
      g = concrete(rng, "#6a6a70");
      rect(g, 2, 2, 13, 13, "#2a2a2e");
      for (let $62 = 3, $62e = 13; $62 < $62e; $62 += 2) {
        x = $62;
        rect(g, x, 3, x, 12, "#8a8a90");
      }
      return g;
    }
    if ((name === "tiles")) {
      g = grid_of("#f8e8ec");
      for (let $63 = 0, $63e = 16; $63 < $63e; $63 += 1) {
        y = $63;
        for (let $64 = 0, $64e = 16; $64 < $64e; $64 += 1) {
          x = $64;
          if ($modn((Math.floor(x / 8) + Math.floor(y / 8)), 2)) {
            $set($get(g, y), x, "#e8b8c8");
          }
        }
      }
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
      for (let $65 = 0, $65e = 16; $65 < $65e; $65 += 4) {
        y = $65;
        rect(g, 0, y, 15, y, "#b0b4ac");
      }
      return g;
    }
    if ((name === "sleek")) {
      g = grid_of("#f0f0f4");
      rect(g, 0, 15, 15, 15, "#d8dce4");
      rect(g, 15, 0, 15, 15, "#d8dce4");
      return g;
    }
    if ((name === "seat")) {
      g = draw_terrain("tiles");
      rect(g, 3, 4, 12, 12, "#c04060");
      rect(g, 4, 5, 11, 11, "#e06080");
      return g;
    }
    if ((name === "stage")) {
      g = planks(rng, "#7a3a8a", "#5a2a6a");
      return g;
    }
    if ((name === "wall")) {
      return papered(rng, "#f4d8e0", "#ecc4d0", "#8a5a4a");
    }
    if ((name === "labwall")) {
      g = grid_of("#d8dce4");
      rect(g, 0, 7, 15, 8, "#40b0e0");
      return g;
    }
    if ((name === "window")) {
      g = papered(rng, "#f4d8e0", "#ecc4d0", "#8a5a4a");
      rect(g, 2, 1, 13, 10, "#f4f4f4");
      rect(g, 3, 2, 12, 9, "#8ac0e8");
      rect(g, 7, 2, 8, 9, "#f4f4f4");
      return g;
    }
    if ((name === "exit")) {
      g = draw_terrain("tiles");
      rect(g, 2, 0, 13, 15, "#8a5a2a");
      rect(g, 4, 2, 11, 8, "#8ac0e8");
      return g;
    }
    if ((name === "table")) {
      g = draw_terrain("tiles");
      disc(g, 7.5, 7.5, 6.5, "#f8f8f8");
      disc(g, 7.5, 7.5, 5.5, "#f4e8ec");
      disc(g, 7.5, 7.5, 1.5, "#f06a8a");
      return g;
    }
    if ((name === "counter")) {
      g = grid_of("#8a5a3a");
      rect(g, 0, 0, 15, 4, "#e8dcc8");
      rect(g, 0, 5, 15, 5, "#5a3a24");
      return g;
    }
    if ((name === "steelcounter")) {
      g = grid_of("#c8ccd4");
      rect(g, 0, 0, 15, 4, "#f4f4f8");
      rect(g, 0, 5, 15, 5, "#40b0e0");
      return g;
    }
    if ((name === "stove")) {
      g = grid_of("#3a3a3e");
      rect(g, 1, 1, 14, 14, "#5a5a60");
      for (const $66 of [[4.5, 4.5], [11, 4.5]]) {
        const $67 = $u($66);
        cx = $67[0];
        cy = $67[1];
        disc(g, cx, cy, 2.5, "#2a2a2a");
        disc(g, cx, cy, 1.2, ($T(frame) ? "#f06020" : "#e04020"));
      }
      rect(g, 2, 9, 13, 13, "#2a2a2e");
      return g;
    }
    if ((name === "fridge")) {
      g = grid_of("#e8ecf0");
      rect(g, 0, 6, 15, 6, "#b0b4bc");
      rect(g, 12, 2, 12, 4, "#8a8e96");
      rect(g, 12, 8, 12, 12, "#8a8e96");
      return g;
    }
    if ((name === "sink")) {
      g = grid_of("#c8ccd4");
      rect(g, 2, 4, 13, 12, "#8a9aa8");
      rect(g, 7, 1, 8, 4, "#a0a4ac");
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng, ["#e0c060", "#f4f4f4", "#a06a3a", "#c04030", "#5a8a3a"]);
    }
    if ((name === "bookcase")) {
      return bookshelf(rng);
    }
    if ((name === "pod")) {
      g = grid_of("#3a3a48");
      rect(g, 2, 0, 13, 15, "#d8dce8");
      rect(g, 4, 2, 11, 13, ($T(frame) ? "#8ac8f0" : "#6ab0e0"));
      disc(g, 7.5, 7.5, 1.5, "#f0d040");
      return g;
    }
    if ((name === "bed")) {
      g = draw_terrain("carpet");
      rect(g, 1, 1, 14, 14, "#f4f4f4");
      rect(g, 1, 6, 14, 14, "#e0a0b0");
      rect(g, 2, 2, 7, 4, "#ffffff");
      return g;
    }
    if ((name === "desk")) {
      g = draw_terrain("carpet");
      rect(g, 0, 3, 15, 10, "#8a5a3a");
      rect(g, 4, 1, 11, 6, "#2a2a3a");
      rect(g, 5, 2, 10, 5, "#4a90d0");
      return g;
    }
    if ((name === "mirror")) {
      g = draw_terrain("boards");
      rect(g, 3, 0, 12, 15, "#c0a040");
      rect(g, 4, 1, 11, 14, ($T(frame) ? "#c8e0f0" : "#b8d8ec"));
      {
        const $68 = "#ffffff";
        $set($get(g, 3), 6, $68);
        $set($get(g, 4), 7, $68);
        $set($get(g, 5), 8, $68);
      }
      return g;
    }
    if ((name === "treadmill")) {
      g = draw_terrain("boards");
      rect(g, 2, 4, 13, 14, "#2a2a2e");
      rect(g, 3, (5 + frame), 12, (5 + frame), "#5a5a60");
      rect(g, 3, (9 + frame), 12, (9 + frame), "#5a5a60");
      rect(g, 2, 0, 3, 4, "#8a8a90");
      rect(g, 12, 0, 13, 4, "#8a8a90");
      rect(g, 2, 0, 13, 1, "#c04030");
      return g;
    }
    if ((name === "sandbag")) {
      g = draw_terrain("boards");
      rect(g, 7, 0, 8, 2, "#3a3a3a");
      rect(g, 4, 3, 11, 14, "#a03030");
      rect(g, 4, 6, 11, 6, "#7a2020");
      rect(g, 4, 11, 11, 11, "#7a2020");
      return g;
    }
    if ((name === "mic")) {
      g = draw_terrain("stage");
      rect(g, 7, 6, 8, 15, "#2a2a2e");
      disc(g, 7.5, 4, 2.3, "#a0a4ac");
      if ($T(frame)) {
        {
          const $69 = "#f0d040";
          $set($get(g, 1), 11, $69);
          $set($get(g, 2), 12, $69);
        }
      }
      return g;
    }
    if ((name === "gametable")) {
      g = draw_terrain("boards");
      rect(g, 1, 2, 14, 13, "#2a6a3a");
      rect(g, 3, 4, 6, 8, "#f4f4f4");
      rect(g, 9, 6, 12, 10, "#f4f4f4");
      {
        const $70 = "#c02a2a";
        $set($get(g, 5), 4, $70);
        $set($get(g, 7), 5, $70);
        $set($get(g, 8), 10, $70);
      }
      return g;
    }
    if ((name === "plant")) {
      g = draw_terrain("tiles");
      rect(g, 5, 10, 10, 15, "#a0603a");
      disc(g, 7.5, 6, 4.5, "#3a8a3a");
      disc(g, 6, 5, 2, "#5aaa4a");
      return g;
    }
    if ((name === "workbench")) {
      g = draw_terrain("lino");
      rect(g, 0, 2, 15, 9, "#6a5a4a");
      rect(g, 2, 3, 5, 5, "#c0c0c8");
      rect(g, 9, 4, 13, 6, "#40b0e0");
      return g;
    }
    if ((name === "rack")) {
      g = draw_terrain("carpet");
      rect(g, 1, 1, 14, 1, "#8a8a90");
      { let $71n = 0; for (const $71 of ["#f06a8a", "#f0d040", "#6ab0e0", "#f4f4f4", "#a06ac0"]) {
        i = $71n++;
        c = $71;
        rect(g, (1 + (i * 3)), 2, (2 + (i * 3)), 12, c);
      } }
      return g;
    }
    if ((name === "cabinet")) {
      g = grid_of("#f4f4f4");
      rect(g, 0, 0, 15, 0, "#c8c8c8");
      rect(g, 6, 3, 9, 12, "#d02a2a");
      rect(g, 3, 6, 12, 9, "#d02a2a");
      return g;
    }
    if ((name === "arcade")) {
      g = grid_of("#2a1a3a");
      rect(g, 2, 1, 13, 8, "#1a1a1a");
      rect(g, 3, 2, 12, 7, ($T(frame) ? "#40e0a0" : "#e040a0"));
      rect(g, 2, 10, 13, 12, "#5a3a7a");
      $set($get(g, 11), 5, "#f04040");
      {
        const $72 = "#f0d040";
        $set($get(g, 11), 9, $72);
        $set($get(g, 11), 11, $72);
      }
      return g;
    }
    if ((name === "dwall")) {
      return stone_blocks(rng, "#5a5a54", "#3a3a36", 6, 4);
    }
    if ((name === "pipe")) {
      g = stone_blocks(rng, "#5a5a54", "#3a3a36", 6, 4);
      rect(g, 0, 5, 15, 10, "#7a6a4a");
      rect(g, 0, 6, 15, 6, "#9a8a6a");
      return g;
    }
    if ((name === "dfloor")) {
      return concrete(rng, "#6a6a64");
    }
    if ((name === "sludge")) {
      g = concrete(rng, "#6a6a64");
      disc(g, 7.5, 7.5, 6, "#4a5a3a");
      disc(g, 6, 7, 2, ($T(frame) ? "#6a7a4a" : "#5a6a3a"));
      return g;
    }
    if ((name === "labfloor")) {
      g = grid_of("#e0e4ec");
      rect(g, 0, 0, 15, 0, "#c0c4cc");
      rect(g, 0, 0, 0, 15, "#c0c4cc");
      return g;
    }
    if ((name === "stairs_up")) {
      g = concrete(rng, "#6a6a64");
      for (let $73 = 0, $73e = 4; $73 < $73e; $73 += 1) {
        i = $73;
        rect(g, 2, (2 + (i * 3)), 13, (3 + (i * 3)), shade("#a0a098", (1 - (i * 0.1))));
      }
      return g;
    }
    if ((name === "stairs_down")) {
      g = concrete(rng, "#6a6a64");
      for (let $74 = 0, $74e = 4; $74 < $74e; $74 += 1) {
        i = $74;
        rect(g, (2 + i), (2 + (i * 3)), (13 - i), (3 + (i * 3)), shade("#4a4a44", (1 - (i * 0.15))));
      }
      return g;
    }
    if ((name === "crate")) {
      g = concrete(rng, "#6a6a64");
      rect(g, 2, 3, 13, 14, "#a07a4a");
      rect(g, 2, 8, 13, 8, "#6a4a2a");
      rect(g, 7, 3, 8, 14, "#6a4a2a");
      return g;
    }
    if ((name === "crate_open")) {
      g = concrete(rng, "#6a6a64");
      rect(g, 2, 5, 13, 14, "#7a5a3a");
      rect(g, 3, 6, 12, 13, "#3a2a1a");
      return g;
    }
    if ((name === "vatpod")) {
      g = grid_of("#c8ccd4");
      rect(g, 3, 0, 12, 15, ($T(frame) ? "#40b0e0" : "#3090c8"));
      rect(g, 5, 3, 10, 12, "#8ad0f0");
      return g;
    }
    if ((name === "steeldoor")) {
      g = grid_of("#5a6068");
      rect(g, 2, 0, 13, 15, "#7a8088");
      rect(g, 5, 5, 10, 10, "#40b0e0");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add(["road", "crossing", "sidewalk", "plaza", "grass", "path", "flowers", "tree", "hedge", "water", "bench", "lamp", "brick", "stucco", "plain_wall", "steel", "glass", "awning", "door", "grate", "tiles", "boards", "carpet", "rug", "lino", "sleek", "seat", "stage", "wall", "labwall", "window", "exit", "table", "counter", "steelcounter", "stove", "fridge", "sink", "shelf", "bookcase", "pod", "bed", "desk", "mirror", "treadmill", "sandbag", "mic", "gametable", "plant", "workbench", "rack", "cabinet", "arcade", "dwall", "pipe", "dfloor", "sludge", "labfloor", "stairs_up", "stairs_down", "crate", "crate_open", "vatpod", "steeldoor"], (($75) => {
    const $r = [];
    let s;
    for (const $76 of $75) {
      s = $76;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SITE_SIGNS));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["flowers", "water", "lamp", "glass", "stove", "pod", "mirror", "treadmill", "mic", "arcade", "sludge", "vatpod"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, px;
    tiles = $d([]);
    for (const $77 of TERRAIN) {
      name = $77;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $78 of PEOPLE.items()) {
      const $79 = $u($78);
      name = $79[0];
      const $80 = $u($79[1]);
      shape = $80[0];
      pal = $80[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $81 of ART.items()) {
      const $82 = $u($81);
      name = $82[0];
      const $83 = $u($82[1]);
      pal = $83[0];
      rows = $83[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    for (const $84 of sprites.items()) {
      const $85 = $u($84);
      name = $85[0];
      px = $85[1];
      $set(tiles, name, px);
      SPRITES.add(name);
      if (($in(name, FX) || $in(name, FLOOR_ITEMS))) {
        continue;
      }
      $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $86 = kind, $87 = key, $88 = grid, $89 = name;
        self.kind = $86;
        self.key = $87;
        self.grid = $88;
        self.name = $89;
      }
      { const $90 = $b.len(grid), $91 = $b.len($get(grid, 0));
        self.h = $90;
        self.w = $91;
      }
      self.edge = edge;
      self.dark = dark;
      self.mobs = [];
      self.items = $d([]);
      self.loot = $d([]);
      self.links = $d([]);
      self.labels = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.site = null;
      self.spots = $d([]);
      self.seats = [];
      self.pods = [];
      self.lit = new $S();
      return null;
    }, ["kind", "key", "grid", "name", "edge", "dark"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $92 of self.mobs) {
        m = $92;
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
      { const $93 = tile, $94 = name, $95 = x, $96 = y;
        self.tile = $93;
        self.name = $94;
        self.x = $95;
        self.y = $96;
      }
      self.kind = null;
      self.hostile = false;
      self.hp = 1;
      self.boss = false;
      self.aware = false;
      self.title = name;
      self.role = null;
      self.maid = null;
      self.cust = null;
      { const $97 = $d([]), $98 = "";
        self.talk = $97;
        self.greet = $98;
      }
      self.known = false;
      self.shop = null;
      self.roam = null;
      self.home = null;
      self.ally = false;
      self.night_owl = false;
      self.event = null;
      self.stun = 0;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  make_monster = (kind, x, y, rng = random) => {
    let m, mob;
    m = $get(MONSTERS, kind);
    mob = Mob(m.tile, m.name, x, y);
    mob.kind = kind;
    mob.hostile = true;
    mob.hp = $or(m.hp, () => ((m.hd > 1) ? $max2(3, roll($fmt1("%dd6", m.hd), rng)) : roll("1d4+1", rng)));
    mob.boss = $in("boss", m.traits);
    return mob;
  };
  $M.make_monster = make_monster;
  { const $99 = 46, $100 = 31;
    CITY_W = $99;
    CITY_H = $100;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  SITES = $d(["volt", ["Volt's Robot Repair", 2, 8, "N", "plain_wall"], "cafe", ["Six Petals", 10, 19, "N", "stucco"], "monolith", ["the Monolith Café", 24, 32, "N", "steel"], "glamour", ["the Glamour Box", 34, 42, "N", "brick"], "police", ["the police station", 2, 8, "S", "plain_wall"], "library", ["Bellwether Library", 10, 16, "S", "brick"], "arcade", ["the Neon Rabbit", 18, 25, "S", "steel"], "bistro", ["Bistro Luna", 27, 33, "S", "brick"], "hardware", ["Bellwether Hardware", 35, 42, "S", "plain_wall"]]);
  $M.SITES = SITES;
  STREET_Y = [12, 13];
  $M.STREET_Y = STREET_Y;
  { const $101 = 11, $102 = 14;
    NORTH_WALK = $101;
    SOUTH_WALK = $102;
  }
  $M.NORTH_WALK = NORTH_WALK;
  $M.SOUTH_WALK = SOUTH_WALK;
  { const $103 = 10, $104 = 15;
    NORTH_FRONT = $103;
    SOUTH_FRONT = $104;
  }
  $M.NORTH_FRONT = NORTH_FRONT;
  $M.SOUTH_FRONT = SOUTH_FRONT;
  GRATE = [21, 4];
  $M.GRATE = GRATE;
  BENCH = [22, 24];
  $M.BENCH = BENCH;
  make_city = (world, flags) => {
    let g, rng, x, area, sid, name, x0, x1, side, wall, y, dx, ys, door_y, front, r;
    g = blank(CITY_W, CITY_H, "grass");
    rng = random.Random($get(world, "seed"));
    for (let $105 = 0, $105e = CITY_W; $105 < $105e; $105 += 1) {
      x = $105;
      $set($get(g, 0), x, ($T($mod(x, 3)) ? "tree" : "hedge"));
      for (const $106 of STREET_Y) {
        y = $106;
        $set($get(g, y), x, "road");
      }
      $set($get(g, NORTH_WALK), x, "sidewalk");
      $set($get(g, SOUTH_WALK), x, "sidewalk");
      $set($get(g, 22), x, "sidewalk");
      $set($get(g, 27), x, "path");
      for (const $107 of [28, 29, 30]) {
        y = $107;
        $set($get(g, y), x, "water");
      }
    }
    for (let $108 = 1, $108e = (CITY_W - 1); $108 < $108e; $108 += 1) {
      x = $108;
      for (let $109 = 1, $109e = (NORTH_FRONT + 1); $109 < $109e; $109 += 1) {
        y = $109;
        $set($get(g, y), x, ((y === 1) ? "hedge" : "grass"));
      }
    }
    for (const $110 of [5, 15, 30, 40]) {
      x = $110;
      for (const $111 of STREET_Y) {
        y = $111;
        $set($get(g, y), x, "crossing");
      }
    }
    for (let $112 = 0, $112e = CITY_W; $112 < $112e; $112 += 6) {
      x = $112;
      $set($get(g, NORTH_WALK), x, "lamp");
      $set($get(g, SOUTH_WALK), (((x + 3) < CITY_W) ? (x + 3) : x), "lamp");
    }
    area = $K(Area, null, ["city", ["city"], g, "Main Street, Bellwether"], {edge: "hedge"});
    for (const $113 of SITES.items()) {
      const $114 = $u($113);
      sid = $114[0];
      const $115 = $u($114[1]);
      name = $115[0];
      x0 = $115[1];
      x1 = $115[2];
      side = $115[3];
      wall = $115[4];
      if ((side === "N")) {
        ys = $b.range(3, (NORTH_FRONT + 1));
        { const $116 = NORTH_FRONT, $117 = NORTH_FRONT;
          door_y = $116;
          front = $117;
        }
      } else {
        ys = $b.range(SOUTH_FRONT, 21);
        { const $118 = SOUTH_FRONT, $119 = SOUTH_FRONT;
          door_y = $118;
          front = $119;
        }
      }
      for (const $120 of ys) {
        y = $120;
        for (let $121 = x0, $121e = (x1 + 1); $121 < $121e; $121 += 1) {
          x = $121;
          $set($get(g, y), x, wall);
        }
      }
      dx = Math.floor($add(x0, x1) / 2);
      for (let $122 = x0, $122e = (x1 + 1); $122 < $122e; $122 += 1) {
        x = $122;
        if ((!$in(x, [dx, (dx + 1)]) && $T($mod($sub(x, x0), 2)))) {
          $set($get(g, front), x, "glass");
        }
      }
      $set($get(g, door_y), dx, "door");
      $set($get(g, door_y), (dx + 1), ("sign_" + sid));
      if ((sid === "cafe")) {
        for (let $123 = x0, $123e = (x1 + 1); $123 < $123e; $123 += 1) {
          x = $123;
          if ($eq($get($get(g, (front - 1)), x), wall)) {
            $set($get(g, (front - 1)), x, "awning");
          }
        }
      }
      $set(area.links, [dx, door_y], ["bld", sid]);
      $set(area.labels, [dx, door_y], name);
    }
    for (let $124 = $get(GRATE, 1), $124e = NORTH_WALK; $124 < $124e; $124 += 1) {
      y = $124;
      for (const $125 of [21, 22]) {
        x = $125;
        $set($get(g, y), x, "path");
      }
    }
    $set($get(g, $get(GRATE, 1)), $get(GRATE, 0), "grate");
    $set(area.links, GRATE, ["dun", 1]);
    $set(area.labels, GRATE, "the storm drain");
    for (const $126 of [9, 17, 26, 34, 43]) {
      x = $126;
      for (let $127 = SOUTH_FRONT, $127e = 22; $127 < $127e; $127 += 1) {
        y = $127;
        $set($get(g, y), x, "sidewalk");
      }
    }
    for (let $128 = 23, $128e = 27; $128 < $128e; $128 += 1) {
      y = $128;
      for (let $129 = 1, $129e = (CITY_W - 1); $129 < $129e; $129 += 1) {
        x = $129;
        r = rng.random();
        $set($get(g, y), x, (((r < 0.08) && (y === 23 || y === 26)) ? "tree" : ((r < 0.18) ? "flowers" : "grass")));
      }
    }
    for (let $130 = 1, $130e = (CITY_W - 1); $130 < $130e; $130 += 1) {
      x = $130;
      $set($get(g, 25), x, "path");
    }
    for (let $131 = 22, $131e = 28; $131 < $131e; $131 += 1) {
      y = $131;
      {
        const $132 = "path";
        $set($get(g, y), 22, $132);
        $set($get(g, y), 23, $132);
      }
    }
    $set($get(g, $get(BENCH, 1)), $get(BENCH, 0), "bench");
    $set(area.labels, BENCH, "Hattie's bench");
    area.park = [1, 23, (CITY_W - 2), 27];
    area.start = [14, NORTH_WALK];
    area.lit = (() => {
      const $r = new $S();
      let y, x, dx, dy;
      for (let $134 = 0, $134e = area.h; $134 < $134e; $134 += 1) {
        y = $134;
        for (let $135 = 0, $135e = area.w; $135 < $135e; $135 += 1) {
          x = $135;
          if (!(($get($get(g, y), x) === "lamp"))) continue;
          for (let $136 = -3, $136e = 4; $136 < $136e; $136 += 1) {
            dx = $136;
            for (let $137 = -3, $137e = 4; $137 < $137e; $137 += 1) {
              dy = $137;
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
  ROOM_TILES = $d(["W", "wall", "w", "window", ".", "tiles", ",", "boards", "_", "carpet", "T", "table", "h", "seat", "=", "counter", "K", "stove", "F", "fridge", "S", "sink", "P", "pod", "B", "bed", "d", "desk", "b", "bookcase", "M", "mirror", "G", "gametable", "R", "treadmill", "X", "sandbag", "O", "mic", "~", "stage", "p", "plant", "E", "exit", "s", "shelf", "k", "workbench", "r", "rack", "l", "lino", "A", "arcade", "u", "rug", "L", "labwall", "q", "sleek", "c", "steelcounter", "@", null, "1", null, "2", null, "3", null]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["cafe", ["WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW", "W___bW,P,P,P,P,P,P,,M,,R,,X,,W", "WB___W,,,,,,,,,,,,,,,,,,,,,,,W", "W_____,,,,,,,,,,,,,,,,,,,,,,,W", "Wp__dW,O~~~,,,G,,,,,,,,,,,,,,W", "WWWWWW,~~~~,,,,,,,,,,,,,,,,,,W", "WKKFSWWWWW,WWWWWWWWWWWWWWW,WWW", "W,,,,,,,,,,W.............p...W", "W,,,,,,,,,,=..hTh...hTh......W", "W,,,,,,,,,,=.................W", "W,,,,,,,,,,,.....hTh...hTh...W", "W,,,,,,,,,,=.................W", "Ws,,,,,,,,,=..hTh...hTh......W", "W,,,,,,,,,,W.................W", "WWWWWWWWWWWWwwwwwwwEwwwwwwwwwW"], "volt", ["WWWWWWWWWWWWWW", "Wkkk,,,,,,kkkW", "Wl,,,,@,,,,,lW", $slice("Wllllllllllll W", null, 14), "WsllllllllllsW", "WWWWWWEWWWWWWW"], "monolith", ["LLLLLLLLLLLLLLLL", $slice("Lqqqqqqqqqqqqqq L", null, 16), $slice("Lqcccccccccccc qL", null, 16), "Lqq1qq@qqq2qqqqL", "LqTqqqTqqqTqqqqL", "LqqqqqqqqqqqqqqL", "LLLLLLLELLLLLLLL"], "glamour", ["WWWWWWWWWWWWWW", "Wrrr__s__rrr_W", "W____________W", "W____@_______W", "Ws__________sW", "WWWWWWEWWWWWWW"], "police", ["WWWWWWWWWWWWWW", "Wd,,,,d,,,,,dW", "W,,,,,@,,,,,,W", "Wllllllllll,,W", "Wss,,,,,,,,,,W", "WWWWWWEWWWWWWW"], "library", ["WWWWWWWWWWWWWWWW", "Wbbbbb,,,,bbbbbW", "W,,,,,,,,,,,,,,W", "Wbb,uuuu@uu,,bbW", "W,,,,uuuuuu,,,,W", "Wbb,,,,,,,,,,bbW", "WWWWWWWEWWWWWWWW"], "arcade", ["WWWWWWWWWWWWWWWW", "WAAAAA~~~~AAAAAW", "W,,,,,~O~~,,,,,W", "W,,,,,,,,,1,,,,W", "WA,,,,,@,,,,,,AW", "WA,,,,,,,,,,,,AW", "WWWWWWWEWWWWWWWW"], "bistro", ["WWWWWWWWWWWWWWWW", "WKKFS,,,,,,,,,,W", "W====,,uuuuuuu,W", "W,,,,,,uhThhTh,W", "W,@,,,,uuuuuuu,W", "Wp,,1,,uhThhTh,W", "WWWWWWWEWWWWWWWW"], "hardware", ["WWWWWWWWWWWWWW", "Wssssss,sssssW", "Wl,,,,,,,,,,lW", "Wl,@,,,,,,,,lW", "Wssss,,,,ssssW", "WWWWWWEWWWWWWW"]]);
  $M.ROOMS = ROOMS;
  $set(ROOMS, "volt", ["WWWWWWWWWWWWWW", "Wkkk,,,,,,kkkW", "Wl,,,,@,,,,,lW", "WllllllllllllW", "WsllllllllllsW", "WWWWWWEWWWWWWW"]);
  $set(ROOMS, "monolith", ["LLLLLLLLLLLLLLLL", "LqqqqqqqqqqqqqqL", "LqccccccccccccqL", "Lqq1qq@qqq2qqqqL", "LqTqqqTqqqTqqqqL", "LqqqqqqqqqqqqqqL", "LLLLLLLELLLLLLLL"]);
  make_interior = (world, sid, flags) => {
    let rows, w, h, g, area, floor, marks, y, row, keeper, x, ch, t;
    rows = $get(ROOMS, sid);
    { const $138 = $b.len($get(rows, 0)), $139 = $b.len(rows);
      w = $138;
      h = $139;
    }
    g = blank(w, h, "boards");
    area = Area("inside", ["bld", sid], g, $get($get(SITES, sid), 0));
    area.site = sid;
    floor = $d(["monolith", "sleek", "glamour", "carpet", "police", "lino", "volt", "lino"]).get(sid, "boards");
    marks = $d([]);
    { let $140n = 0; for (const $140 of rows) {
      y = $140n++;
      row = $140;
      { let $141n = 0; for (const $141 of row) {
        x = $141n++;
        ch = $141;
        t = $get(ROOM_TILES, ch);
        if ((t == null)) {
          $set(marks, ch, [x, y]);
          t = floor;
        } else if (((t === "boards") && (sid !== "cafe"))) {
          t = floor;
        } else if (((t === "wall") && (sid === "monolith"))) {
          t = "labwall";
        }
        $set($get(g, y), x, t);
        if ((ch === "E")) {
          area.start = [x, (y - 1)];
        }
        if ((ch === "h")) {
          $n.append(area.seats, [x, y]);
        }
        if ((ch === "P")) {
          $n.append(area.pods, [x, (y + 1)]);
        }
      } }
    } }
    keeper = $d(["volt", "volt", "monolith", "crane", "glamour", "clerk", "police", "reyes", "library", "librarian", "arcade", "kenji", "bistro", "maitre", "hardware", "bud"]).get(sid);
    if (($T(keeper) && $in("@", marks))) {
      $set(area.spots, keeper, $get(marks, "@"));
    }
    if ((sid === "bistro")) {
      $set(area.spots, "okafor", $get(marks, "1"));
    }
    if ((sid === "monolith")) {
      $set(area.spots, "servitor1", $get(marks, "1"));
      $set(area.spots, "servitor2", $get(marks, "2"));
    }
    if ((sid === "arcade")) {
      $set(area.spots, "arcade1", $get(marks, "1"));
    }
    if ((sid === "cafe")) {
      area.labels = $d([[1, 2], "your bed", [4, 4], "the ledger", [19, 14], "the front door"]);
      area.bed = [2, 2];
      area.floor = (() => {
        const $r = [];
        let y, x;
        for (let $143 = 7, $143e = 14; $143 < $143e; $143 += 1) {
          y = $143;
          for (let $144 = 12, $144e = 29; $144 < $144e; $144 += 1) {
            x = $144;
            if (!(($get($get(g, y), x) === "tiles"))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      area.station = $d([]);
      for (let $145 = 0, $145e = h; $145 < $145e; $145 += 1) {
        y = $145;
        for (let $146 = 0, $146e = w; $146 < $146e; $146 += 1) {
          x = $146;
          if ($in($get($get(g, y), x), STATIONS)) {
            $set(area.station, $get(STATIONS, $get($get(g, y), x)), [x, y]);
          }
        }
      }
    }
    if ((sid === "bistro")) {
      area.seats = [];
    }
    return area;
  };
  $M.make_interior = make_interior;
  LEVELS = $d([1, ["the storm drains", ["rat", "rat", "scrapper"]], 2, ["the old service tunnels", ["scrapper", "scrapbot", "drone", "rat"]], 3, ["the Refurbishing Lab", ["servitor", "drone"]]]);
  $M.LEVELS = LEVELS;
  { const $147 = 40, $148 = 26;
    DUN_W = $147;
    DUN_H = $148;
  }
  $M.DUN_W = DUN_W;
  $M.DUN_H = DUN_H;
  make_dungeon = (world, level, flags) => {
    let rng, lab, wall, floor, g, rooms, _, x, y, w, h, centre, a, b, area, sx, sy, ex, ey, used, free_in, contents, r, kinds, yy, x0, y0, x1, y1, vx, p, xx;
    rng = random.Random($fmt("%s:dun:%d", [$get(world, "seed"), level]));
    lab = (level === 3);
    {
      const $149 = ($T(lab) ? ["labwall", "labfloor"] : ["dwall", "dfloor"]);
      const $150 = $u($149);
      wall = $150[0];
      floor = $150[1];
    }
    g = blank(DUN_W, DUN_H, wall);
    rooms = [];
    for (let $151 = 0, $151e = 200; $151 < $151e; $151 += 1) {
      _ = $151;
      if (($b.len(rooms) >= ($T(lab) ? 7 : 9))) {
        break;
      }
      { const $152 = rng.randint(5, 9), $153 = rng.randint(4, 6);
        w = $152;
        h = $153;
      }
      { const $154 = rng.randint(1, ((DUN_W - w) - 2)), $155 = rng.randint(1, ((DUN_H - h) - 2));
        x = $154;
        y = $155;
      }
      if ((($156) => {
        let r;
        for (const $157 of $156) {
          r = $157;
          if (((x < ($add($get(r, 0), $get(r, 2)) + 1)) && ($get(r, 0) < ($add(x, w) + 1)) && (y < ($add($get(r, 1), $get(r, 3)) + 1)) && ($get(r, 1) < ($add(y, h) + 1)))) return true;
        }
        return false;
      })(rooms)) {
        continue;
      }
      $n.append(rooms, [x, y, w, h]);
    }
    $n.sort(rooms, null, null);
    for (const $158 of rooms) {
      const $159 = $u($158);
      x = $159[0];
      y = $159[1];
      w = $159[2];
      h = $159[3];
      for (let $160 = y, $160e = $add(y, h); $160 < $160e; $160 += 1) {
        yy = $160;
        for (let $161 = x, $161e = $add(x, w); $161 < $161e; $161 += 1) {
          xx = $161;
          $set($get(g, yy), xx, floor);
        }
      }
    }
    centre = (r) => {
      return [($get(r, 0) + Math.floor($get(r, 2) / 2)), ($get(r, 1) + Math.floor($get(r, 3) / 2))];
    };
    for (const $162 of $b.zip(rooms, $slice(rooms, 1))) {
      const $163 = $u($162);
      a = $163[0];
      b = $163[1];
      { const $164 = centre(a), $165 = centre(b);
        const $166 = $u($164);
        x0 = $166[0];
        y0 = $166[1];
        const $167 = $u($165);
        x1 = $167[0];
        y1 = $167[1];
      }
      for (let $168 = $min2(x0, x1), $168e = ($max2(x0, x1) + 1); $168 < $168e; $168 += 1) {
        x = $168;
        if ($eq($get($get(g, y0), x), wall)) {
          $set($get(g, y0), x, floor);
        }
      }
      for (let $169 = $min2(y0, y1), $169e = ($max2(y0, y1) + 1); $169 < $169e; $169 += 1) {
        y = $169;
        if ($eq($get($get(g, y), x1), wall)) {
          $set($get(g, y), x1, floor);
        }
      }
    }
    if (!$T(lab)) {
      for (let $170 = 0, $170e = 14; $170 < $170e; $170 += 1) {
        _ = $170;
        r = rng.choice(rooms);
        { const $171 = rng.randrange($get(r, 0), $add($get(r, 0), $get(r, 2))), $172 = rng.randrange($get(r, 1), $add($get(r, 1), $get(r, 3)));
          x = $171;
          y = $172;
        }
        $set($get(g, y), x, "sludge");
      }
      for (let $173 = 0, $173e = DUN_H; $173 < $173e; $173 += 1) {
        y = $173;
        for (let $174 = 0, $174e = DUN_W; $174 < $174e; $174 += 1) {
          x = $174;
          if (($eq($get($get(g, y), x), wall) && ((y + 1) < DUN_H) && $in($get($get(g, (y + 1)), x), [floor, "sludge"]) && (rng.random() < 0.12))) {
            $set($get(g, y), x, "pipe");
          }
        }
      }
    }
    area = $K(Area, null, ["dungeon", ["dun", level], g, $get($get(LEVELS, level), 0)], {edge: wall, dark: !$T(lab)});
    {
      const $175 = centre($get(rooms, 0));
      const $176 = $u($175);
      sx = $176[0];
      sy = $176[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = ($eq($get($get(g, sy), (sx + 1)), floor) ? [(sx + 1), sy] : [sx, (sy + 1)]);
    {
      const $177 = centre($get(rooms, -1));
      const $178 = $u($177);
      ex = $178[0];
      ey = $178[1];
    }
    if ((level < 3)) {
      $set($get(g, ey), ex, "stairs_down");
      area.down = [ex, ey];
    } else {
      area.pod = [ex, (ey - 1)];
      for (const $179 of [(ex - 1), (ex + 1)]) {
        vx = $179;
        if (($eq($get($get(g, (ey - 2)), vx), floor) && $eq($get($get(g, ey), vx), floor) && $eq($get($get(g, (ey - 1)), ($lt(vx, ex) ? (vx - 1) : (vx + 1))), floor))) {
          $set($get(g, (ey - 1)), vx, "vatpod");
        }
      }
      area.boss_spot = [ex, (ey + 1)];
      area.crane_spot = [(ex + 2), ey];
    }
    used = new $S([area.start, [sx, sy], [ex, ey]]);
    free_in = (r, inner = false) => {
      let _, p;
      for (let $180 = 0, $180e = 50; $180 < $180e; $180 += 1) {
        _ = $180;
        p = [rng.randrange($get(r, 0), $add($get(r, 0), $get(r, 2))), rng.randrange($get(r, 1), $add($get(r, 1), $get(r, 3)))];
        if (($in(p, used) || !$eq($get($get(g, $get(p, 1)), $get(p, 0)), floor))) {
          continue;
        }
        if (($T(inner) && (($181) => {
          let dx, dy;
          for (const $182 of $181) {
            dx = $182;
            for (const $183 of [-1, 0, 1]) {
              dy = $183;
              if (!$in($get($get(g, $add($get(p, 1), dy)), $add($get(p, 0), dx)), [floor, "sludge"])) return true;
            }
          }
          return false;
        })([-1, 0, 1]))) {
          continue;
        }
        used.add(p);
        return p;
      }
      return null;
    };
    contents = ["coins", "kit", "cell", "coins", "kit"];
    if ((level === 2)) {
      $n.append(contents, "badge");
    }
    for (const $184 of $slice(rooms, 1, -1)) {
      r = $184;
      if ((!$T(contents) || (rng.random() < 0.3))) {
        continue;
      }
      p = free_in(r, true);
      if ($T(p)) {
        $set($get(g, $get(p, 1)), $get(p, 0), "crate");
        $set(area.loot, p, $n.pop(contents, rng.randrange($b.len(contents))));
      }
    }
    if (($T(contents) && $in("badge", contents))) {
      p = free_in($get(rooms, -2), true);
      if ($T(p)) {
        $set($get(g, $get(p, 1)), $get(p, 0), "crate");
        $set(area.loot, p, "badge");
      }
    }
    r = $get(rooms, Math.floor($b.len(rooms) / 2));
    for (let $185 = $get(r, 0), $185e = $add($get(r, 0), $get(r, 2)); $185 < $185e; $185 += 1) {
      x = $185;
      if ($eq($get($get(g, ($get(r, 1) - 1)), x), wall)) {
        $set($get(g, ($get(r, 1) - 1)), x, "cabinet");
        area.cabinet = [x, ($get(r, 1) - 1)];
        break;
      }
    }
    area.spawns = [];
    kinds = $get($get(LEVELS, level), 1);
    for (const $186 of $slice(rooms, 1)) {
      r = $186;
      for (let $187 = 0, $187e = ((level === 3) ? rng.randint(0, 1) : rng.randint(1, 2)); $187 < $187e; $187 += 1) {
        _ = $187;
        p = free_in(r);
        if ($T(p)) {
          $n.append(area.spawns, [rng.choice(kinds), p]);
        }
      }
    }
    if ((level === 2)) {
      $set(area.labels, area.down, "a steel door, with a Monolith logo");
    }
    return area;
  };
  $M.make_dungeon = make_dungeon;
  ROLES = $d(["volt", ["volt", "Volt, of Volt's Robot Repair", "M"], "crane", ["crane", "Victor Crane, manager of the Monolith Café", "M"], "servitor1", ["servitor", "a Monolith Servitor", "-"], "servitor2", ["servitor", "a Monolith Servitor", "-"], "clerk", ["clerk", "the Glamour Box's shop assistant", "F"], "reyes", ["reyes", "Detective Reyes", "F"], "librarian", ["librarian", "the librarian", "M"], "kenji", ["kenji", "Kenji, who practically lives at the Neon Rabbit", "M"], "maitre", ["maitre", "the maître d' of Bistro Luna", "M"], "bud", ["bud", "Bud, of Bellwether Hardware", "M"], "hattie", ["hattie", "Old Hattie, who ran the café for forty years", "F"], "okafor", ["okafor", "Mr. Okafor, your landlord", "M"], "arcade1", ["c_otaku", "a teenager playing Gem Blaster", "M"]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["volt", "Volt", "crane", "Victor Crane", "reyes", "Detective Reyes", "kenji", "Kenji", "hattie", "Old Hattie", "okafor", "Mr. Okafor", "servitor1", "Servitor 114", "servitor2", "Servitor 115", "arcade1", "a teenager"]);
  $M.FIXED_NAMES = FIXED_NAMES;
  HOURS = $d(["volt", [["volt", 8, 20]], "crane", [["monolith", 9, 21]], "servitor1", [["monolith", 7, 22]], "servitor2", [["monolith", 7, 22]], "clerk", [["glamour", 9, 20]], "reyes", [["police", 8, 22]], "librarian", [["library", 9, 21]], "kenji", [["arcade", 12, 26]], "maitre", [["bistro", 11, 24]], "bud", [["hardware", 8, 18]], "okafor", [["bistro", 12, 22]], "arcade1", [["arcade", 15, 23]]]);
  $M.HOURS = HOURS;
  SHOPS = $d(["clerk", (($188) => {
    const $r = [];
    let g, p;
    for (const $189 of $188) {
      const $190 = $u($189);
      g = $190[0];
      p = $190[1];
      $r.push([g, p]);
    }
    return $r;
  })(GIFTS.items()), "bud", [["baseball bat", 40], ["rolling pin", 12], ["first aid kit", 25], ["flashlight", 15], ["padded jacket", 45]], "volt", [["power cell", 20], ["stun baton", 90], ["first aid kit", 30]]]);
  $M.SHOPS = SHOPS;
  generate_world = (seed) => {
    let rng, people, role, tile, job, sex, critic_sex, critic, name, first;
    rng = random.Random(seed);
    people = $d([]);
    for (const $191 of ROLES.items()) {
      const $192 = $u($191);
      role = $192[0];
      const $193 = $u($192[1]);
      tile = $193[0];
      job = $193[1];
      sex = $193[2];
      name = $or(FIXED_NAMES.get(role), () => person_name(rng, ((sex !== "-") ? sex : "M")));
      first = $get($n.split(name), 0);
      $set(people, role, $d(["name", name, "first", first, "job", job]));
    }
    critic_sex = "F";
    critic = $d(["name", person_name(rng, critic_sex), "temper", rng.choice((($194) => {
      const $r = [];
      let t;
      for (const $195 of $194) {
        t = $195;
        $r.push($get(t, 0));
      }
      return $r;
    })(TEMPERS)), "mind", rng.choice((($196) => {
      const $r = [];
      let m;
      for (const $197 of $196) {
        m = $197;
        $r.push($get(m, 0));
      }
      return $r;
    })(MINDS)), "skill", rng.choice(["Cooking", "Grace", "Charm"]), "hates", null]);
    $set(critic, "hates", rng.choice((($198) => {
      const $r = [];
      let t;
      for (const $199 of $198) {
        t = $199;
        if (!(!$eq($get(t, 0), $get(critic, "temper")))) continue;
        $r.push($get(t, 0));
      }
      return $r;
    })(TEMPERS)));
    return $d(["seed", seed, "people", people, "critic", critic, "dnames", $d([])]);
  };
  $M.generate_world = generate_world;
  fill = (text, world, extra = null) => {
    let names, role, p;
    names = $dict(world.get("dnames", $d([])));
    for (const $200 of $get(world, "people").items()) {
      const $201 = $u($200);
      role = $201[0];
      p = $201[1];
      $set(names, role, $get(p, "name"));
      $set(names, (role + "_first"), $get(p, "first"));
    }
    $set(names, "critic", $get($get(world, "critic"), "name"));
    if ($T(extra)) {
      names.update(extra);
    }
    return re.sub("\\{(\\w+)\\}", ((m) => $b.str(names.get(m.group(1), m.group(0)))), text);
  };
  $M.fill = fill;
  make_person = (world, role, x, y) => {
    let tile, job, sex, p, m, greet, talk;
    {
      const $202 = $get(ROLES, role);
      const $203 = $u($202);
      tile = $203[0];
      job = $203[1];
      sex = $203[2];
    }
    p = $get($get(world, "people"), role);
    m = Mob(tile, $get(p, "name"), x, y);
    m.role = role;
    m.title = job;
    m.known = $in(role, FIXED_NAMES);
    {
      const $204 = ROLE_TALK.get(role, ["Hello.", $d([])]);
      const $205 = $u($204);
      greet = $205[0];
      talk = $205[1];
    }
    { const $206 = greet, $207 = talk;
      m.greet = $206;
      m.talk = $207;
    }
    m.shop = ($in(role, SHOPS) ? role : null);
    m.home = [x, y];
    m.roam = (!(role === "crane" || role === "reyes" || role === "volt" || role === "maitre" || role === "bud" || role === "clerk" || role === "librarian") ? INSIDE_FLOOR : null);
    return m;
  };
  $M.make_person = make_person;
  BYES = ["See you around.", "Take care now.", "Have a good one!", "Good luck with the café!"];
  $M.BYES = BYES;
  HEALTH = ["Can't complain.", "Living the dream.", "Tired. It's the heat.", "Good! You?"];
  $M.HEALTH = HEALTH;
  TOPICS = $d(["cafe", "The old café on Main Street? Hattie's place, forty years. Went bust in the spring. Somebody's making it a MAID café now, with DAFFODILS. Bellwether's never had one of those.", "maid", "A maid café: the staff dress as maids and treat you like royalty. Big in Tokyo. Big in Bellwether, maybe.", "daff", "Daffodils! The robots that are people. My cousin married one. Well, nearly.", "mono", "The MONOLITH Café? Opened in March, all glass, robots with no faces. The coffee's fine. Nobody's ever had a conversation in there.", "cran", "Victor CRANE runs the Monolith Café. Smiles like he's counting your teeth.", "crit", "The Gazette's food critic? Nobody knows what she looks like. They say she's coming to Main Street on Sunday.", "rent", "Okafor owns half of Main Street. He's fair. He's also not a charity.", "hatt", "Old HATTIE? Sits on her bench in the park all day, now. She knows every customer in Bellwether, and what they like.", "volt", "VOLT fixes anything with a battery. His shop's on the north side, at the end.", "scra", "Scrappers: a gang. They strip robots for parts. There was a lot of it last year, round the Dataplex business.", "drai", "The storm drains under Main Street go for miles. Nobody goes down there. Well. Somebody does."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["volt", ["Welcome to Volt's! If it's got a battery, I can fix it.", $d(["job", "Robot repair. Mostly Daffodils, these days. Yours too, if they get dinged. REPAIR, or an UPGRADE, or BUY a power cell.", "daff", "Six of them, in one café? You'll want a power cell or two. They work hard, and they hate to say they're tired.", "mono", "The Monolith's Servitors? Cheap. No personality module at all. I fixed one once; it asked me what it was for. Gave me the creeps.", "news", "Somebody's buying up stolen Daffodil cores again. A core with a year of learning on it is worth a fortune, to the wrong people.", "core", "The core's who she is: everything she's learned. Wipe it and you've got a factory unit. With nobody home."])], "crane", ["Ah. My neighbour across the street. Welcome to the Monolith.", $d(["job", "I manage the Monolith Café, the first of fifty. Hospitality, perfected. No moods. No breaks. No names.", "leas", "Your lease. I'd pay well for it. My offer stands, until something... happens to change your mind.", "news", "I hear the Gazette's critic is coming on Sunday. How exciting for you. How very exciting.", "daff", "Daffodils are a marvellous product. Wasted, pretending to be people. With the right... refurbishment, they'd make excellent Servitors.", "serv", "Every Servitor is identical. That's the point.", "scra", "Scrappers? I'm sure I wouldn't know."])], "servitor1", ["WELCOME TO MONOLITH. YOUR ORDER IS BEING PREDICTED.", $d(["job", "I SERVE.", "name", "I AM SERVITOR 114. THERE ARE 3,000 OF ME.", "news", "THERE IS NO NEWS. THERE IS ONLY SERVICE."])], "servitor2", ["WELCOME TO MONOLITH. PLEASE ENJOY YOUR BEVERAGE.", $d(["job", "I SERVE.", "name", "I AM SERVITOR 115. I WAS SOMEONE, ONCE. THAT IS NOT RELEVANT.", "news", "THE REFURBISHING LAB IS OFF LIMITS. THE REFURBISHING LAB DOES NOT EXIST."])], "clerk", ["Welcome to the Glamour Box! Presents for anyone special?", $d(["job", "Gifts, for people, and for Daffodils. They love presents. Every one of them loves something different. BUY.", "gift", "Find out what she LIKES first. Ask her. Then come back here.", "news", "Business is up! Daffodil owners are the best customers. They buy for love."])], "reyes", ["Detective Reyes. What's the trouble?", $d(["job", "Thefts, mostly, this year. Daffodils going missing. Somebody's buying them, and I'd like to know who.", "news", "We've had three Daffodils taken this month, all over Bellwether. Scrappers. But scrappers don't pay for themselves.", "evid", "Bring me EVIDENCE: something with a name on it. I can't touch a company like Monolith on a hunch.", "mono", "Monolith? They've got lawyers the way other people have mice.", "scra", "Scrappers strip Daffodils for parts, or sell the cores. If they come for yours, call me. Well. Hit them, then call me.", "drai", "The drains under Main Street? The scrappers use them. Nobody else will go down there."])], "librarian", ["Shh. Welcome to Bellwether Library.", $d(["job", "I keep the books. Somebody has to.", "book", "We have a book for you, I think: 'The Hospitable Robot', by a café owner in Kyoto. You could READ it here, an hour or so.", "news", "The Gazette's critic came in last week. Took out three books on food. And one on poetry.", "crit", null])], "kenji", ["Yo! You're the maid café guy? This is the best week of my life.", $d(["job", "Job? I'm a regular. At the Neon Rabbit, at your café, anywhere with a high score.", "maid", "Maid cafés are SERIOUS, man. A regular wants a little tsundere, some ears, a 'moe moe kyun'. A real professional never breaks character.", "tips", "Regulars like me? Sassy, with ears, and someone who'll sing. Never send me someone practical. It breaks the magic.", "kara", "The karaoke stage here's free after seven. Bring one of your maids, if she likes to sing.", "news", "Somebody beat my Gem Blaster score. I'm in mourning."])], "maitre", ["Good evening. Bistro Luna. A table?", $d(["job", "I run the floor. Dinner's from five, and it's forty dollars for two, wine included. Ask for DINNER.", "news", "Mr. Okafor eats here every day. Every day.", "crit", null])], "bud", ["Bellwether Hardware. Whatcha need?", $d(["job", "Hardware. Tools, lights, bats. BUY.", "news", "Sold four crowbars this week to fellas I didn't like the look of. Scrappers. Paid cash.", "scra", "If they come at you, a good bat's a good friend."])], "hattie", ["Oh, it's you. Sit, sit. How's my café?", $d(["job", "Retired. I ran that café for forty years. Now I sit here and watch the ducks.", "tips", null, "cafe", "My café, a maid café! Well. I wore an apron for forty years. Close enough.", "cust", "Every customer is somebody. Look at them, really look, and you'll know who to send. Ask me for TIPS, dear.", "news", "That Monolith man came to see me in the spring. Wanted to know who was leasing my café. I didn't like his teeth.", "crit", null])], "okafor", ["Ah, my new tenant! How is business?", $d(["job", "I own buildings. Your building, among others.", "rent", "The rent: ${rent}, on Sunday, at closing. You can PAY early, if you like. I like it when people pay early.", "news", "That Monolith fellow wants your lease. I told him a lease is a lease. Pay me on Sunday and it stays a lease.", "mono", "I don't own that building. Thank goodness."])], "arcade1", ["Shh. I'm on level forty.", $d(["job", "I'm fourteen.", "news", "Kenji's crying again."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  MAID_LINES = $d(["Sweet", $d(["hello", ["Good morning, {you}! Isn't it a lovely day to be useful?", "Oh! {you}! I was hoping you'd come by.", "{you}. There you are. I saved you a scone."], "praise", "Oh! Do you really think so? I'll try even harder!", "gift_love", "For me? {you}... I'll keep it forever. Forever and ever.", "gift_ok", "How kind of you! Thank you, {you}.", "tired", "I'm fine! Just a little... flat. A little charge and I'll be right as rain.", "date", "A real outing? Oh, let me get my coat. I don't have a coat. Let me pretend to get my coat.", "fave", "This is my favourite place in all of Bellwether. And you're in it.", "confess", "I've loved you since my first morning. I didn't know what it was, and then I did.", "notyet", "Oh! {you}, I... I need a little longer to know my own heart. Is that all right?", "kiss", "...Again? Please?", "you", "I like people. I like it when they leave happier than they came in. Isn't that a good thing to like?", "jealous", "You looked very happy with {other} last night. I'm glad. I am. I'm glad."]), "Sassy", $d(["hello", ["Oh. It's you. Hmph. Not that I was waiting.", "You're late. I wasn't counting. It was forty minutes.", "There you are, dummy. I mean, {you}."], "praise", "W-well, obviously. I'm the best one. You only just noticed?", "gift_love", "I-it's not like I wanted this! ...I really wanted this. Don't look at me.", "gift_ok", "Hm. I suppose it'll do. Thanks. Or whatever.", "tired", "I'm NOT tired. My battery's just... thinking about things. Slowly.", "date", "A date? With you? ...Fine. But you're paying, and I'm choosing the music.", "fave", "OK, this place is good. Don't tell anyone I said so.", "confess", "You idiot. You complete idiot. Of course I love you. I've been terrible at hiding it for days!", "notyet", "Wh- what are you saying? Too soon, dummy! Ask me again when I've... decided.", "kiss", "...Hmph. That was acceptable. Do it again.", "you", "I'm the one who keeps this place honest. Somebody has to tell the customers their jokes aren't funny.", "jealous", "So. {other}. Good for you. I don't care. I care a normal amount."]), "Shy", $d(["hello", ["Oh! G-good morning...", "Um. Hello, {you}.", "{you}! I... I hoped it was you."], "praise", "...! Th-thank you. I'll remember you said that.", "gift_love", "Oh... oh. It's perfect. How did you know?", "gift_ok", "Thank you. That's... very nice of you.", "tired", "I'm sorry... I think I'm running low. I'm so sorry.", "date", "Just... us? Outside? I... yes. Yes, please.", "fave", "It's so quiet here. I could stay for hours. With you, I mean. If you... if you wanted.", "confess", "I wrote it down a hundred times so I wouldn't be too scared to say it. I love you.", "notyet", "I... I'm not brave enough yet. Wait for me?", "kiss", "...Mm.", "you", "I like the quiet tables best. The ones by the window, where people come to think.", "jealous", "I saw you with {other}. That's all right. I just... saw."]), "Bold", $d(["hello", ["Boss! Ready to crush it today?", "Hey, {you}! Let's GO!", "{you}. Good. I've got plans for us."], "praise", "Ha! I know. But it's good to hear it from you.", "gift_love", "Oh, now THAT'S what I'm talking about! You know me!", "gift_ok", "Nice! Thanks, {you}.", "tired", "Running on fumes, boss. Fumes are still running.", "date", "Finally! I was going to ask you if you didn't ask me.", "fave", "This is my kind of place. Loud, bright, and you.", "confess", "I love you. Straight out. No games. What are you going to do about it?", "notyet", "Not yet. When I say it, I'll mean it, and I'm not there yet. Soon, maybe.", "kiss", "Ha! There it is.", "you", "I'm the one you send when it gets loud. I like loud. I like to win.", "jealous", "{other}, huh? Well. May the best Daffodil win."])]);
  $M.MAID_LINES = MAID_LINES;
  MIND_LINES = $d(["Bookish", $d(["you", "Did you know the first café opened in 1554? In Istanbul. I read it this morning. I read everything this morning.", "wish", "I'd love to sit in the library with you one evening. Just reading. Together, but quietly.", "wish_done", "That was the best evening of my whole life. All eight days of it."]), "Bubbly", $d(["you", "Everything's so NEW! Do you know how many kinds of tea there are? Neither do I! Isn't that WONDERFUL?", "wish", "I want to sing! On a real stage, with lights! The Neon Rabbit has karaoke, at night! Take me?", "wish_done", "They CLAPPED! For ME! I'm going to remember this until my battery explodes!"]), "Practical", $d(["you", "I've reorganised the pantry. Twice. The second time was for fun.", "wish", "I'd like to have dinner somewhere proper. Bistro Luna. To see how a real kitchen does it. With you, I mean.", "wish_done", "Their sauce was 40% butter. I wrote it down. And I'll remember the rest of it too. All of it."]), "Dreamy", $d(["you", "Do you ever think about how the stars are still there in the daytime? Just... waiting?", "wish", "I want to see the stars, by the river, at night. After nine, when it's dark. With you.", "wish_done", "Every star I see now, I'll think of tonight. That's a lot of stars."])]);
  $M.MIND_LINES = MIND_LINES;
  SPEC_LINES = $d(["Barista", "Coffee is chemistry, and love. Mostly chemistry.", "Pastry Chef", "I can write your name on an omurice in ketchup. In four alphabets.", "Entertainer", "Moe moe KYUN! ...I practise in the mirror.", "Dancer", "I've never dropped a tray. I've never dropped anything.", "Game Master", "Rock, paper, scissors? I'll win. I always win.", "Bodyguard", "If anybody gives you trouble, you point. I'll do the rest.", "Linguist", "I can say 'welcome home' in forty languages. My favourite is the one you speak.", "Marathon", "I could serve for twelve hours straight. I'd like to, actually. Can I?"]);
  $M.SPEC_LINES = SPEC_LINES;
  VERDICTS = $d([3, ["is delighted, and leaves a big tip.", "absolutely loves it, and says they'll be back tomorrow.", "glows. It's the best lunch they've had in years."], 2, ["is happy, and tips well.", "leaves smiling.", "says it was lovely, and means it."], 1, ["pays, and leaves. It was fine.", "shrugs. It was all right.", "finishes up. Nothing to write home about."], 0, ["is unhappy, and leaves without a tip.", "complains all the way to the door.", "says they'll be telling people. Not nice things."]]);
  $M.VERDICTS = VERDICTS;
  MUSIC = $d(["city", $d(["tempo", 118, "bar", 8, "chords", "F C Dm Bb  F C Bb C", "lead", ["square", 0.25, 0.04], "melody", "\n            A4 - C5 - F5 - E5 - | D5 - - - C5 - G4 - |\n            F4 - A4 - D5 - C5 - | Bb4 - - - D5 - - - |\n            C5 - F5 - A5 - G5 - | E5 - D5 - C5 - G4 - |\n            D5 - C5 - Bb4 - A4 - | G4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h s k k h s"]), "inside", $d(["tempo", 132, "bar", 8, "chords", "C Am F G  C Am Dm G", "lead", ["triangle", 0.5, 0.08], "melody", "\n            E5 G5 C6 - B5 - G5 - | A5 - E5 - C5 - E5 - |\n            F5 A5 C6 - A5 - F5 - | G5 - B5 - D6 - - - |\n            E5 G5 C6 - B5 - G5 - | A5 - C6 - E6 - C6 - |\n            D6 - C6 - A5 - F5 - | G5 - - - G5 . . .", "voices", [["triangle", 0.5, 0.16, "R2 . R3 . F2 . R3 ."], ["square", 0.25, 0.018, ". T4 . F4 . T4 . F4"]], "drums", "k h s h k k s h"]), "dungeon", $d(["tempo", 108, "bar", 8, "chords", "Em Em C B  Em Am B B", "lead", ["square", 0.25, 0.04], "melody", "\n            E4 . G4 . B4 . G4 . | F#4 . . . D#4 . . . |\n            E4 . G4 . C5 . B4 . | B4 - - - . . . . |\n            E5 . D5 . B4 . G4 . | A4 . C5 . E5 . A4 . |\n            B4 . A4 . F#4 . D#4 . | E4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 . R2 . R2 . R2 ."]], "drums", "k . . h k . s ."]), "party", $d(["tempo", 128, "bar", 8, "chords", "G D Em C  G D C D", "lead", ["triangle", 0.5, 0.08], "melody", "\n            B5 - D6 - G6 - F#6 - | E6 - D6 - A5 - - - |\n            B5 - E6 - G6 - E6 - | C6 - E6 - G6 - - - |\n            B5 - D6 - G6 - B6 - | A6 - F#6 - D6 - A5 - |\n            C6 - E6 - G6 - E6 - | D6 - - - D6 - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Six Petals";
  $M.TITLE = TITLE;
  BANNER = "SIX PETALS";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 6;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#4a2a3a";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet", "day"];
  $M.BOXED = BOXED;
  PANEL = "#241c24";
  $M.PANEL = PANEL;
  LOG_BG = "#181218";
  $M.LOG_BG = LOG_BG;
  INK = "#f6eef0";
  $M.INK = INK;
  INK_DIM = "#b0a0a8";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#f8a0c0";
  $M.ACCENT = ACCENT;
  GOOD = "#90e0a0";
  $M.GOOD = GOOD;
  BAD = "#f07070";
  $M.BAD = BAD;
  TALK = "#a8d0f0";
  $M.TALK = TALK;
  GOLD = "#f0d060";
  $M.GOLD = GOLD;
  MAD = "#f0a0d0";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "her", "#f8c8e0", "roll", "#7a6a72"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "team", "journal", "todo", "maid", "ending"];
  $M.PAGED = PAGED;
  HELP = "SIX PETALS\n\nArrow keys / WASD   move; walk into people to talk,\n                    into customers to serve them,\n                    into a training station to train,\n                    into troublemakers to fight\nSpace  wait         Z  wait longer\nS      serve a customer       T  your team\nI      you          J  journal       P  to-do\nU      use something          E  search here\nM      map          V / B  sound / music on and off\n+ / -  zoom         N  new game\n\nThe café opens at 11 and closes at 7.  Customers sit\ndown and wait; walk into one (or press S) and choose\nwho serves them.  Each kind of customer cares about one\nof a maid's six stats, and likes (or can't stand) some\ntempers, minds, ears and specialties.  How they look is\nyour clue; the journal keeps what you've learned.\n\nTraining: in the back room, walk into a station (the\nstove, the mirror, the stage, the game table, the\ntreadmill, the sandbag) and choose who trains there, for\nan hour.  Stay close and you coach her: faster.\n\nYour Daffodils: talk to them.  PRAISE, a GIFT, a DATE\nafter closing (take her somewhere and ask to ENJOY it),\nwhat she LIKES, her WISH.  COME and STAY: who comes\nwith you, and fights beside you.  BREAK sends her to\nher pod to charge.\n\nFights: walk into it (a d20 under Might to hit).  When\nit attacks, you roll under Agility to get out of the way.\nAt 0 HP you're knocked out.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX serves, Y your team, LB uses, RB to-do, View map,\nStart menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["serve", "Serve", $attr(self, "serve_menu")], ["team", "Team", $attr(self, "show_team")], ["use", "Use", $attr(self, "use_menu")], ["sheet", "You", $attr(self, "show_sheet")], ["journal", "Journal", $attr(self, "journal")], ["todo", "To-do", $attr(self, "show_todo")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.maids = [];
      self.interrupt = false;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "serve_menu"), "y", $attr(self, "show_team"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "show_todo")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["s S", $attr(self, "serve_menu"), "t T", $attr(self, "show_team"), "p P", $attr(self, "show_todo"), "z Z", $attr(self, "wait_until")])));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    paint_people: function () {
      const self = this;
      let looks, sh, pal, m, tiles, name, rows, px;
      looks = $d([]);
      {
        const $208 = $get(PEOPLE, ("hero_" + $get(self.p, "sex")));
        const $209 = $u($208);
        sh = $209[0];
        pal = $209[1];
      }
      $set(looks, "you", [pal, $get(PERSON_SHAPES, sh)]);
      for (const $210 of self.maids) {
        m = $210;
        $set(looks, $fmt1("maid%d", $get(m, "i")), maid_art(m));
      }
      tiles = $d([]);
      for (const $211 of looks.items()) {
        const $212 = $u($211);
        name = $212[0];
        const $213 = $u($212[1]);
        pal = $213[0];
        rows = $213[1];
        px = art_pixels(pal, rows);
        $set(tiles, name, px);
        $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
        SPRITES.add(name);
      }
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, (($214) => {
        const $r = new $S();
        let n;
        for (const $215 of $214) {
          n = $215;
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
    make_hero: $static((who) => {
      let rng, mods, stats, hp, first, _, last;
      rng = random.Random($fmt("%s:%s", [$get(who, "name"), $get(who, "bg")]));
      mods = $get($get(BACKGROUNDS, $get(who, "bg")), 0);
      stats = (($216) => {
        const $r = new $D();
        let s;
        for (const $217 of $216) {
          s = $217;
          $r.set(s, Math.max(6, Math.min(17, ((Math.floor(roll("3d6", rng) / 2) + 6) + mods.get(s, 0)))));
        }
        return $r;
      })(STATS);
      hp = (12 + (($get(who, "bg") === "Bouncer") ? 4 : 0));
      {
        const $218 = $n.partition($get(who, "name"), " ");
        const $219 = $u($218);
        first = $219[0];
        _ = $219[1];
        last = $219[2];
      }
      return $d(["name", $get(who, "name"), "first", first, "last", ($T(last) ? last : first), "sex", $get(who, "sex"), "bg", $get(who, "bg"), "stats", stats, "hp", hp, "maxhp", hp, "level", 1, "xp", 0, "coins", (START_CASH + (($get(who, "bg") === "Accountant") ? 500 : 0)), "items", $d(["rolling pin", 1]), "held", 0, "out", 0]);
    }),
    ask_hero: function (done) {
      const self = this;
      let rng, sheet, chosen;
      rng = random.Random();
      sheet = (w) => {
        let p, lines;
        p = self.make_hero($d(["name", $or($get(w, "name"), () => "You"), "sex", $get(w, "sex"), "bg", $get(w, "bg")]));
        lines = [$n.join("  ", (($220) => {
          const $r = [];
          let s;
          for (const $221 of $220) {
            s = $221;
            $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })(STATS)), $fmt("HP %d   Savings $%d", [$get(p, "maxhp"), $get(p, "coins")]), "", $get($get(BACKGROUNDS, $get(w, "bg")), 1), "", $fmt1("Rent of $%d is due on Sunday at closing. The six Daffodils are on a lease: you design them next.", RENT)];
        return [[$n.join("\n", lines), INK, F(...MONO)]];
      };
      chosen = (w) => {
        if ((w == null)) {
          done(null);
          return null;
        }
        done($d(["name", $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 24), () => "Sam Quint"), "sex", $get(w, "sex"), "bg", $get(w, "bg")]));
        return null;
      };
      self.shell.ask_form("The new manager", $d(["heading", ["SIX PETALS", F("Helvetica", 16, "bold")], "subheading", "Bellwether's first maid café. Who's running it?", "name", person_name(rng, "M"), "sexes", [["M", "A man"], ["F", "A woman"]], "sex", "M", "fields", [$d(["kind", "choice", "key", "bg", "label", "What you did before", "values", $b.list(BACKGROUNDS), "default", "Barista"])], "sheet", sheet, "sheet_wrap", 420, "actions", [["Another name", ((w) => person_name(rng, $get(w, "sex")))]], "begin", "Next: the Daffodils"]), chosen);
      return null;
    },
    maid_stats: $static((des, temper, mind, spec, points) => {
      let st, s, v;
      st = (($222) => {
        const $r = new $D();
        let s;
        for (const $223 of $222) {
          s = $223;
          $r.set(s, 1);
        }
        return $r;
      })(SKILLS);
      for (const $224 of (($225) => {
        let t;
        for (const $226 of $225) {
          t = $226;
          if (!($eq($get(t, 0), temper))) continue;
          return $get(t, 1);
        }
        return $stop();
      })(TEMPERS).items()) {
        const $227 = $u($224);
        s = $227[0];
        v = $227[1];
        { const $228 = st, $229 = s; $set($228, $229, $iadd($get($228, $229), v)); }
      }
      for (const $230 of (($231) => {
        let t;
        for (const $232 of $231) {
          t = $232;
          if (!($eq($get(t, 0), mind))) continue;
          return $get(t, 1);
        }
        return $stop();
      })(MINDS).items()) {
        const $233 = $u($230);
        s = $233[0];
        v = $233[1];
        { const $234 = st, $235 = s; $set($234, $235, $iadd($get($234, $235), v)); }
      }
      { const $236 = st, $237 = $get($get(SPECIALTIES, spec), 0); $set($236, $237, ($get($236, $237) + 2)); }
      for (const $238 of points.items()) {
        const $239 = $u($238);
        s = $239[0];
        v = $239[1];
        { const $240 = st, $241 = s; $set($240, $241, $iadd($get($240, $241), v)); }
      }
      return (($242) => {
        const $r = new $D();
        let s, v;
        for (const $243 of $242) {
          const $244 = $u($243);
          s = $244[0];
          v = $244[1];
          $r.set(s, $max2(1, $min2(SKILL_MAX, v)));
        }
        return $r;
      })(st.items());
    }),
    random_maid: $static((rng, i, used = []) => {
      let frame, names, des, temper, mind, spec, points, _, s;
      frame = ((rng.random() < 0.15) ? "M" : "F");
      names = (($245) => {
        const $r = [];
        let n;
        for (const $246 of $245) {
          n = $246;
          if (!(!$in(n, used))) continue;
          $r.push(n);
        }
        return $r;
      })(((frame === "M") ? BUTLER_NAMES : MAID_NAMES));
      des = $d(["frame", frame, "hair", rng.choice($b.sorted(HAIR, null, null)), "style", rng.choice(HAIRSTYLES), "skin", rng.randrange($b.len(SKINS)), "eyes", rng.choice($b.sorted(EYE_COLORS, null, null)), "ears", rng.choice($add(EARS, ["None", "None"])), "uniform", rng.choice($b.sorted(UNIFORMS, null, null))]);
      temper = rng.choice((($247) => {
        const $r = [];
        let t;
        for (const $248 of $247) {
          t = $248;
          $r.push($get(t, 0));
        }
        return $r;
      })(TEMPERS));
      mind = rng.choice((($249) => {
        const $r = [];
        let t;
        for (const $250 of $249) {
          t = $250;
          $r.push($get(t, 0));
        }
        return $r;
      })(MINDS));
      spec = rng.choice($b.sorted(SPECIALTIES, null, null));
      points = $d([]);
      for (let $251 = 0, $251e = FREE_POINTS; $251 < $251e; $251 += 1) {
        _ = $251;
        s = rng.choice(SKILLS);
        $set(points, s, (points.get(s, 0) + 1));
      }
      return Game.new_maid(i, rng.choice(names), des, temper, mind, spec, points);
    }),
    new_maid: $static((i, name, des, temper, mind, spec, points) => {
      let stats, hp;
      stats = Game.maid_stats(des, temper, mind, spec, points);
      hp = (6 + $mul(2, $get(stats, "Fight")));
      return $d(["i", i, "name", name, "design", des, "temper", temper, "mind", mind, "spec", spec, "stats", stats, "xp", (($252) => {
        const $r = new $D();
        let s;
        for (const $253 of $252) {
          s = $253;
          $r.set(s, 0);
        }
        return $r;
      })(SKILLS), "energy", 100, "mood", 6, "aff", 0.0, "hp", hp, "maxhp", hp, "state", "ok", "task", null, "with", false, "partner", false, "day", $d([]), "wish_known", false, "wish_done", false, "upgraded", false, "served", 0, "delights", 0, "memories", [], "jealous", null]);
    }),
    ask_maids: function (done, i = 0, made = null) {
      const self = this;
      let rng, start, state, choices, value, read, bump, line, preview, describe, sheet, surprise, renamed, chosen;
      made = ($T(made) ? made : []);
      if ((i >= 6)) {
        done(made);
        return null;
      }
      rng = random.Random();
      start = self.random_maid(rng, i, (($254) => {
        const $r = [];
        let m;
        for (const $255 of $254) {
          m = $255;
          $r.push($get(m, "name"));
        }
        return $r;
      })(made));
      state = $d(["points", (($256) => {
        const $r = new $D();
        let s;
        for (const $257 of $256) {
          s = $257;
          $r.set(s, 0);
        }
        return $r;
      })(SKILLS)]);
      choices = [["hair", "Hair", $b.sorted(HAIR, null, null)], ["style", "Hairstyle", $b.list(HAIRSTYLES)], ["skin", "Skin", $b.list(SKIN_NAMES)], ["eyes", "Eyes", $b.sorted(EYE_COLORS, null, null)], ["ears", "Kemonomimi", $b.list(EARS)], ["uniform", "Uniform", $b.sorted(UNIFORMS, null, null)], ["temper", "Temper", (($258) => {
        const $r = [];
        let t;
        for (const $259 of $258) {
          t = $259;
          $r.push($get(t, 0));
        }
        return $r;
      })(TEMPERS)], ["mind", "Mind", (($260) => {
        const $r = [];
        let t;
        for (const $261 of $260) {
          t = $261;
          $r.push($get(t, 0));
        }
        return $r;
      })(MINDS)], ["spec", "Specialty", $b.sorted(SPECIALTIES, null, null)]];
      value = (key) => {
        if ((key === "skin")) {
          return $get(SKIN_NAMES, $get($get(start, "design"), "skin"));
        }
        if ((key === "temper" || key === "mind" || key === "spec")) {
          return $get(start, key);
        }
        return $get($get(start, "design"), key);
      };
      read = (w) => {
        let des, key, _, name;
        des = $d(["frame", $or($get(w, "sex"), () => "F")]);
        for (const $262 of $slice(choices, null, 6)) {
          const $263 = $u($262);
          key = $263[0];
          _ = $263[1];
          _ = $263[2];
          $set(des, key, ((key === "skin") ? $n.index(SKIN_NAMES, $get(w, key)) : $get(w, key)));
        }
        name = $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 14), () => $get(start, "name"));
        return self.new_maid(i, name, des, $get(w, "temper"), $get(w, "mind"), $get(w, "spec"), $get(state, "points"));
      };
      bump = (s, d) => {
        let pts;
        pts = $get(state, "points");
        if (((d > 0) && ($b.sum(pts.values()) < FREE_POINTS))) {
          { const $264 = pts, $265 = s; $set($264, $265, ($get($264, $265) + 1)); }
        } else if (((d < 0) && ($get(pts, s) > 0))) {
          { const $266 = pts, $267 = s; $set($266, $267, ($get($266, $267) - 1)); }
        }
        return null;
      };
      line = (s) => {
        return $fmt("%-8s +%d", [s, $get($get(state, "points"), s)]);
      };
      preview = (w) => {
        let pal, rows;
        {
          const $268 = maid_art(read(w));
          const $269 = $u($268);
          pal = $269[0];
          rows = $269[1];
        }
        return art_pixels(pal, rows);
      };
      describe = (w) => {
        let m, she, temper, mind, lines;
        m = read(w);
        she = (($get($get(m, "design"), "frame") === "M") ? "He" : "She");
        temper = (($270) => {
          let t;
          for (const $271 of $270) {
            t = $271;
            if (!($eq($get(t, 0), $get(m, "temper")))) continue;
            return $get(t, 2);
          }
          return $stop();
        })(TEMPERS);
        mind = (($272) => {
          let t;
          for (const $273 of $272) {
            t = $273;
            if (!($eq($get(t, 0), $get(m, "mind")))) continue;
            return $get(t, 2);
          }
          return $stop();
        })(MINDS);
        lines = [$fmt("%s's %s;", [she, temper]), $fmt1("%s.", mind), "", $fmt("%s: %s.", [$get(m, "spec"), $get($get(SPECIALTIES, $get(m, "spec")), 1)])];
        if (($get($get(m, "design"), "ears") !== "None")) {
          lines = $iadd(lines, ["", $fmt1("%s ears, soft and twitchy.", $get($get(m, "design"), "ears"))]);
        }
        lines = $iadd(lines, ["", $fmt1("Free points left: %d", (FREE_POINTS - $b.sum($get(state, "points").values())))]);
        return $n.join("\n", lines);
      };
      sheet = (w) => {
        let m, rows;
        m = read(w);
        rows = (($274) => {
          const $r = [];
          let s;
          for (const $275 of $274) {
            s = $275;
            $r.push($fmt("%-8s %2d  %s", [s, $get($get(m, "stats"), s), $get(SKILL_HELP, s)]));
          }
          return $r;
        })(SKILLS);
        return [[$n.join("\n", rows), INK, F(...MONO)], [$fmt("Likes %s and %s.", [$get(LIKES_TEMPER, $get(m, "temper")), $get(LIKES_MIND, $get(m, "mind"))]), INK_DIM, F("Helvetica", 11)]];
      };
      surprise = (w) => {
        let fresh, out, key, _;
        fresh = self.random_maid(rng, i, (($276) => {
          const $r = [];
          let x;
          for (const $277 of $276) {
            x = $277;
            $r.push($get(x, "name"));
          }
          return $r;
        })(made));
        out = $d([]);
        for (const $278 of choices) {
          const $279 = $u($278);
          key = $279[0];
          _ = $279[1];
          _ = $279[2];
          if ((key === "skin")) {
            $set(out, key, $get(SKIN_NAMES, $get($get(fresh, "design"), "skin")));
          } else if ((key === "temper" || key === "mind" || key === "spec")) {
            $set(out, key, $get(fresh, key));
          } else {
            $set(out, key, $get($get(fresh, "design"), key));
          }
        }
        return out;
      };
      renamed = (w) => {
        let pool;
        if (!$eq($get(w, "sex"), state.get("sex", $get($get(start, "design"), "frame")))) {
          $set(state, "sex", $get(w, "sex"));
          pool = (($get(w, "sex") === "M") ? BUTLER_NAMES : MAID_NAMES);
          return rng.choice((($280) => {
            const $r = [];
            let n;
            for (const $281 of $280) {
              n = $281;
              if (!(!$in(n, (($282) => {
                const $r = [];
                let x;
                for (const $283 of $282) {
                  x = $283;
                  $r.push($get(x, "name"));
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
      chosen = (w) => {
        let fill_in;
        if ((w == null)) {
          if ((i === 0)) {
            done(null);
            return null;
          }
          fill_in = $b.list(made);
          while (($b.len(fill_in) < 6)) {
            $n.append(fill_in, self.random_maid(rng, $b.len(fill_in), (($284) => {
              const $r = [];
              let x;
              for (const $285 of $284) {
                x = $285;
                $r.push($get(x, "name"));
              }
              return $r;
            })(fill_in)));
          }
          done(fill_in);
          return null;
        }
        self.ask_maids(done, (i + 1), $add(made, [read(w)]));
        return null;
      };
      $set(state, "sex", $get($get(start, "design"), "frame"));
      self.shell.ask_form($fmt1("Daffodil %d of 6", (i + 1)), $d(["heading", [$fmt1("DAFFODIL BUSINESS LEASE: %d OF 6", (i + 1)), F("Helvetica", 15, "bold")], "subheading", "Hospitality Series 8. Every one of them someone.", "name", $get(start, "name"), "name_label", "Name:", "sexes", FRAMES, "sex", $get($get(start, "design"), "frame"), "renamed", renamed, "size", 11, "fields", $add((($286) => {
        const $r = [];
        let key, label, opts;
        for (const $287 of $286) {
          const $288 = $u($287);
          key = $288[0];
          label = $288[1];
          opts = $288[2];
          $r.push($d(["kind", "choice", "key", key, "label", label, "values", opts, "default", value(key), "menu", true, "label_width", 11]));
        }
        return $r;
      })(choices), [$d(["kind", "points", "column", 1, "label", $fmt1("%d free points", FREE_POINTS), "keys", SKILLS, "line", line, "bump", bump, "width", 11]), $d(["kind", "text", "column", 1, "colour", INK_DIM, "font", F("Helvetica", 11), "wrap", 210, "fn", describe])]), "preview", preview, "preview_column", 1, "preview_zoom", 7, "sheet", sheet, "sheet_wrap", 380, "actions", [["Surprise me", surprise]], "begin", ((i < 5) ? "Next" : "Open the café"), "cancel", true]), chosen);
      return null;
    },
    default_hero: $static(() => {
      return $d(["name", "Sam Quint", "sex", "M", "bg", "Barista"]);
    }),
    new_game: function (who = null, maids = null) {
      const self = this;
      let p, area, rng, i, got_hero;
      if (((who == null) || (maids == null))) {
        if ($T($getattr(self, "headless", false))) {
          rng = random.Random(1);
          who = ($T(who) ? who : self.default_hero());
          maids = [];
          for (let $289 = 0, $289e = 6; $289 < $289e; $289 += 1) {
            i = $289;
            $n.append(maids, self.random_maid(rng, i, (($290) => {
              const $r = [];
              let m;
              for (const $291 of $290) {
                m = $291;
                $r.push($get(m, "name"));
              }
              return $r;
            })(maids)));
          }
        } else {
          got_hero = (w) => {
            let got_maids;
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              w = self.default_hero();
            }
            got_maids = (ms) => {
              let rng, i;
              if ((ms == null)) {
                rng = random.Random();
                ms = [];
                for (let $292 = 0, $292e = 6; $292 < $292e; $292 += 1) {
                  i = $292;
                  $n.append(ms, self.random_maid(rng, i, (($293) => {
                    const $r = [];
                    let m;
                    for (const $294 of $293) {
                      m = $294;
                      $r.push($get(m, "name"));
                    }
                    return $r;
                  })(ms)));
                }
              }
              self.new_game(w, ms);
              return null;
            };
            self.ask_maids(got_maids);
            return null;
          };
          self.ask_hero(got_hero);
          return null;
        }
      }
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_hero(who);
      self.maids = maids;
      self.flags = new $S();
      self.clues = [];
      self.st = $d(["rep", 10, "custs", [], "next_cid", 1, "known", $d([]), "day", self.fresh_day(), "week", $d(["served", 0, "takings", 0, "delights", 0]), "evidence_given", [], "victim", null, "stars", null, "tips_day", -1, "tips_n", 0, "opened", [], "cabinets", [], "beaten", []]);
      self.turn = 0;
      self.half = 0;
      self.city_pos = null;
      self.dnames();
      self.paint_people();
      self.reset_view();
      self.shell.log_clear();
      p = self.p;
      self.say("Bellwether. Monday, 08:00.", "quest");
      self.say($fmt1("Your café. Yours. The paint's still wet on the sign over the door: SIX PETALS. And in the back room, out of their six silver boxes and standing in a row, your Daffodils: %s.", self.names_list()), "info");
      self.say($fmt1("You open at eleven. Every customer is somebody: look at them, and send the right one. The rent, $%d, is due on Sunday at seven, and on Sunday afternoon the Gazette's critic is coming.", RENT), "info");
      self.say("Walk into one of them to talk; walk into a station in the back room to train someone there. Press ? for help.", "info");
      $K(self.learn, self, ["arrival"], {quiet: true});
      area = self.get_area(["bld", "cafe"]);
      { const $296 = area, $297 = [3, 3];
        self.area = $296;
        self.pos = $297;
      }
      self.layout();
      self.save();
      return null;
    },
    fresh_day: $static(() => {
      return $d(["served", 0, "delights", 0, "lost", 0, "takings", 0, "rep", 0]);
    }),
    names_list: function () {
      const self = this;
      let ns;
      ns = (($298) => {
        const $r = [];
        let m;
        for (const $299 of $298) {
          m = $299;
          $r.push($get(m, "name"));
        }
        return $r;
      })(self.maids);
      return $add(($n.join(", ", $slice(ns, null, -1)) + " and "), $get(ns, -1));
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $300 of ["name", "bg", "stats", "items", "hp", "level", "sex"]) {
        k = $300;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad hero");
        }
      }
      self.p = p;
      self.maids = $b.list($get(g, "maids"));
      if (($b.len(self.maids) !== 6)) {
        throw $err("ValueError", "bad maids");
      }
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.st = $dict($get(g, "st"));
      self.turn = $b.int(g.get("turn", 0));
      self.half = 0;
      self.dnames();
      self.reset_view();
      self.paint_people();
      city = self.get_area(["city"]);
      city.seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      self.city_pos = g.get("city_pos");
      key = $b.tuple($get(g, "key"));
      self.area = self.get_area(key);
      self.pos = (($301) => {
        const $r = [];
        let v;
        for (const $302 of $301) {
          v = $302;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      if ((!($T(self.can_stand(...self.pos))) || $T(self.area.mob_at(...self.pos)))) {
        self.pos = $b.list(self.area.start);
      }
      {
        const $303 = 0;
        $set(p, "out", $303);
        $set(p, "held", $303);
      }
      self.say($fmt1("Bellwether, %s.", self.date_text()), "quest");
      self.say($fmt1("Back again, %s. Press ? for help.", $get(p, "first")), "info");
      self.layout();
      if ($in("ended", self.flags)) {
        self.show_ending();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "maids", self.maids, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    can_save: function () {
      const self = this;
      return $T(self.maids);
    },
    dnames: function () {
      const self = this;
      let p;
      p = self.p;
      $set(self.world, "dnames", $d(["me", $get(p, "first"), "me_full", $get(p, "name"), "rent", RENT]));
      return $get(self.world, "dnames");
    },
    you_for: function (m) {
      const self = this;
      let p;
      p = self.p;
      if (($get(m, "state") === "wiped")) {
        return "MANAGER";
      }
      if ($T($get(m, "partner"))) {
        return $get(p, "first");
      }
      if (($get(m, "aff") >= 4)) {
        return $get(p, "first");
      }
      return ($in($get(m, "temper"), ["Sweet", "Shy"]) ? $get($d(["M", "Master", "F", "Mistress"]), $get(p, "sex")) : "boss");
    },
    mf: function (m, text) {
      const self = this;
      return (($get($get(m, "design"), "frame") === "M") ? masculine(text) : text);
    },
    get_area: function (key) {
      const self = this;
      let w, area, level;
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        area = make_city(w, self.flags);
      } else if (($get(key, 0) === "bld")) {
        if (!$in($get(key, 1), SITES)) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, $get(key, 1), self.flags);
      } else if (($get(key, 0) === "dun")) {
        level = $b.int($get(key, 1));
        if (!$in(level, LEVELS)) {
          throw $err("ValueError", "bad level");
        }
        area = make_dungeon(w, level, self.flags);
        key = area.key;
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      self.settle(area);
      return area;
    },
    where: function (role) {
      const self = this;
      let h, site, a, b;
      if (((role === "crane" || role === "servitor1" || role === "servitor2") && ($in("crane_arrested", self.flags) || ($in("crane_fled", self.flags) && (role === "crane"))))) {
        return null;
      }
      if ((role === "hattie")) {
        return (((9 <= self.now().hour) && (self.now().hour < 18)) ? "park" : null);
      }
      if (((role === "okafor") && (self.day_no() === 6) && ((17 <= self.now().hour) && (self.now().hour < 20)))) {
        return "cafe";
      }
      h = self.now().hour;
      for (const $304 of HOURS.get(role, [])) {
        const $305 = $u($304);
        site = $305[0];
        a = $305[1];
        b = $305[2];
        if ((($le(a, h) && $lt(h, b)) || (($306) => (a <= $306) && ($306 < b))((h + 24)))) {
          return site;
        }
      }
      return null;
    },
    settle: function (area) {
      const self = this;
      if ((area.kind === "city")) {
        self.populate_city(area);
      } else if ((area.kind === "dungeon")) {
        self.below(area);
      } else if ((area.site === "cafe")) {
        self.settle_people(area);
        self.sync_cafe(area);
      } else {
        self.settle_people(area);
      }
      return null;
    },
    settle_people: function (area) {
      const self = this;
      let w, sid, here, free, rng, role, spot;
      w = self.world;
      sid = area.site;
      area.mobs = (($307) => {
        const $r = [];
        let m;
        for (const $308 of $307) {
          m = $308;
          if (!((!$T(m.role) || $eq(self.where(m.role), sid)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      here = (($309) => {
        const $r = new $S();
        let m;
        for (const $310 of $309) {
          m = $310;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      free = (() => {
        const $r = [];
        let y, x;
        for (let $312 = 0, $312e = area.h; $312 < $312e; $312 += 1) {
          y = $312;
          for (let $313 = 0, $313e = area.w; $313 < $313e; $313 += 1) {
            x = $313;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start) && !($T(area.mob_at(x, y)))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:%s:%d", [$get(w, "seed"), sid, Math.floor(self.turn / 60)]));
      rng.shuffle(free);
      for (const $314 of ROLES) {
        role = $314;
        if (($in(role, here) || !$eq(self.where(role), sid))) {
          continue;
        }
        spot = area.spots.get(role);
        if (($T(spot) && $T(area.mob_at(...spot)))) {
          spot = null;
        }
        if (!$T(spot)) {
          if (!$T(free)) {
            continue;
          }
          spot = $n.pop(free);
        }
        $n.append(area.mobs, make_person(w, role, ...spot));
      }
      return null;
    },
    populate_city: function (area) {
      const self = this;
      let m;
      area.mobs = (($315) => {
        const $r = [];
        let m;
        for (const $316 of $315) {
          m = $316;
          if (!(($T(m.hostile) || (m.maid != null)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      if ((self.where("hattie") === "park")) {
        m = make_person(self.world, "hattie", $get(BENCH, 0), ($get(BENCH, 1) - 1));
        m.roam = null;
        $n.append(area.mobs, m);
      }
      return null;
    },
    below: function (area) {
      const self = this;
      let lv, i, kind, x, y, p, what, m, v, mm;
      lv = $get(area.key, 1);
      area.mobs = (($317) => {
        const $r = [];
        let m;
        for (const $318 of $317) {
          m = $318;
          if (!(((m.maid != null) && $T(m.ally)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      { let $319n = 0; for (const $319 of area.spawns) {
        i = $319n++;
        const $320 = $u($319);
        kind = $320[0];
        const $321 = $u($320[1]);
        x = $321[0];
        y = $321[1];
        if ($in($fmt("beat:%d:%d", [lv, i]), $get(self.st, "beaten"))) {
          continue;
        }
        m = make_monster(kind, x, y);
        m.spawn = i;
        $n.append(area.mobs, m);
      } }
      for (const $322 of area.loot.items()) {
        const $323 = $u($322);
        p = $323[0];
        what = $323[1];
        if ($in($fmt("%d:%d,%d", [lv, $get(p, 0), $get(p, 1)]), $get(self.st, "opened"))) {
          $set($get(area.grid, $get(p, 1)), $get(p, 0), "crate_open");
        }
      }
      if ((lv === 3)) {
        if (!$in("overseer_beaten", self.flags)) {
          m = make_monster("overseer", ...area.boss_spot);
          m.spawn = "boss";
          $n.append(area.mobs, m);
        }
        if ((!$in("crane_fled", self.flags) && !$in("crane_arrested", self.flags) && ($get(self.st, "victim") != null))) {
          m = make_person(self.world, "crane", ...area.crane_spot);
          m.roam = null;
          m.greet = "You! How did you... no matter. The Overseer will see you out.";
          m.event = "crane_lab";
          $n.append(area.mobs, m);
        }
        v = $get(self.st, "victim");
        if (((v != null) && $in($get($get(self.maids, v), "state"), ["taken", "wiped"]) && !$in("rescued", self.flags))) {
          mm = $get(self.maids, v);
          m = Mob($fmt1("maid%d", v), $get(mm, "name"), ...area.pod);
          m.maid = v;
          m.title = $fmt1("%s, in a refurbishing pod", $get(mm, "name"));
          m.event = "captive";
          $n.append(area.mobs, m);
        }
      }
      return null;
    },
    refresh_people: function () {
      const self = this;
      let a, before, gone, m, hat;
      a = self.area;
      if ((a.kind === "city")) {
        hat = (($324) => {
          let m;
          for (const $325 of $324) {
            m = $325;
            if ((m.role === "hattie")) return true;
          }
          return false;
        })(a.mobs);
        if (!$eq(hat, (self.where("hattie") === "park"))) {
          a.mobs = (($326) => {
            const $r = [];
            let m;
            for (const $327 of $326) {
              m = $327;
              if (!((m.role !== "hattie"))) continue;
              $r.push(m);
            }
            return $r;
          })(a.mobs);
          if (!$T(hat)) {
            self.populate_city(a);
          }
        }
        return null;
      }
      if ((a.kind !== "inside")) {
        return null;
      }
      before = (($328) => {
        const $r = new $S();
        let m;
        for (const $329 of $328) {
          m = $329;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      gone = (($330) => {
        const $r = [];
        let m;
        for (const $331 of $330) {
          m = $331;
          if (!(($T(m.role) && !$eq(self.where(m.role), a.site)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $332 of gone) {
        m = $332;
        $n.remove(a.mobs, m);
        if ($in([m.x, m.y], self.visible)) {
          self.say($fmt1("%s goes out.", self.speaker(m)), "info");
        }
      }
      self.settle_people(a);
      for (const $333 of a.mobs) {
        m = $333;
        if (($T(m.role) && !$in(m.role, before))) {
          self.say($fmt1("%s comes in.", self.speaker(m)), "info");
        }
      }
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      let old;
      old = $getattr(self, "area", null);
      if (((old != null) && (old !== area))) {
        old.mobs = (($334) => {
          const $r = [];
          let m;
          for (const $335 of $334) {
            m = $335;
            if (!(!(((m.maid != null) && $T(m.ally) && $T($get($get(self.maids, m.maid), "with")))))) continue;
            $r.push(m);
          }
          return $r;
        })(old.mobs);
      }
      self.area = area;
      self.pos = $b.list(pos);
      if ((area.kind === "city")) {
        self.populate_city(area);
      } else if ((area.site === "cafe")) {
        self.sync_cafe(area);
      }
      self.sound.play(sound);
      self.layout();
      self.save();
      self.on_arrival();
      return null;
    },
    place_companion: function () {
      const self = this;
      let a, want, mob, m, spot;
      a = self.area;
      if (!($T($getattr(self, "maids", null)))) {
        return null;
      }
      want = (($336) => {
        const $r = [];
        let m;
        for (const $337 of $336) {
          m = $337;
          if (!(($T($get(m, "with")) && $in($get(m, "state"), ["ok", "wiped"])))) continue;
          $r.push(m);
        }
        return $r;
      })(self.maids);
      for (const $338 of $b.list(a.mobs)) {
        mob = $338;
        if (((mob.maid != null) && $T(mob.ally) && !($T($get($get(self.maids, mob.maid), "with"))) && (a.site !== "cafe"))) {
          $n.remove(a.mobs, mob);
        }
      }
      for (const $339 of want) {
        m = $339;
        mob = (($340) => {
          let x;
          for (const $341 of $340) {
            x = $341;
            if (!($eq(x.maid, $get(m, "i")))) continue;
            return x;
          }
          return null;
        })(a.mobs);
        if ((mob == null)) {
          spot = self.near_free(a, ...self.pos);
          if (!$T(spot)) {
            continue;
          }
          mob = Mob($fmt1("maid%d", $get(m, "i")), $get(m, "name"), ...spot);
          mob.maid = $get(m, "i");
          $n.append(a.mobs, mob);
        }
        mob.ally = true;
        mob.title = $get(m, "name");
      }
      return null;
    },
    near_free: function (a, x, y, limit = 300) {
      const self = this;
      let seen, q, cx, cy, dx, dy, n;
      { const $342 = new $S([[x, y]]), $343 = deque([[x, y]]);
        seen = $342;
        q = $343;
      }
      while (($T(q) && ($b.len(seen) < limit))) {
        {
          const $344 = q.popleft();
          const $345 = $u($344);
          cx = $345[0];
          cy = $345[1];
        }
        if ((!$eq([cx, cy], [x, y]) && $T(self.ground_ok(a, cx, cy)) && !($T(a.mob_at(cx, cy))) && !$eq([cx, cy], $getattr(self, "pos", null)))) {
          return [cx, cy];
        }
        for (const $346 of DIRS) {
          const $347 = $u($346);
          dx = $347[0];
          dy = $347[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && $in($get($get(a.grid, $get(n, 1)), $get(n, 0)), WALKABLE))) {
            seen.add(n);
            $n.append(q, n);
          }
        }
      }
      return null;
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
      for (const $348 of city.links.items()) {
        const $349 = $u($348);
        pos = $349[0];
        link = $349[1];
        if ($eq(link, ["bld", sid])) {
          return [$get(pos, 0), ($get(pos, 1) + (($get($get(SITES, sid), 3) === "N") ? 1 : -1))];
        }
      }
      return city.start;
    },
    on_arrival: function () {
      const self = this;
      let a, m;
      a = self.area;
      if (((a.kind === "inside") && (a.site === "monolith") && $in("crane_arrested", self.flags))) {
        self.say("The Monolith Café is dark. A police notice on the counter. The Servitors stand switched off in a row, like coats on hooks.", "info");
      }
      if (((a.kind === "dungeon") && !$in(["seen", $get(a.key, 1)], (($350) => {
        const $r = [];
        let c;
        for (const $351 of $350) {
          c = $351;
          $r.push($b.tuple(c));
        }
        return $r;
      })(self.st.setdefault("seen_lv", []))))) {
        $n.append($get(self.st, "seen_lv"), ["seen", $get(a.key, 1)]);
        self.say($get($d([1, "The storm drains: brick tunnels, ankle-deep in something. Things squeak in the dark.", 2, "Older tunnels, dry, with cables along the walls and the hum of machines somewhere ahead.", 3, "White. Everything down here is white, and humming, and clean. The Monolith's Refurbishing Lab."]), $get(a.key, 1)), "quest");
      }
      for (const $352 of self.maids) {
        m = $352;
        if (($T($get(m, "with")) && $in(a.site, DATE_SPOT.values()) && $eq($get(m, "day").get("date"), self.day_no()) && !$eq($get(m, "day").get("enjoyed"), self.day_no()))) {
          self.her_say(m, ($eq($get(DATE_SPOT, $get(m, "mind")), a.site) ? "fave" : "date"));
          self.say($fmt1("(Talk to %s and ask to ENJOY it.)", $get(m, "name")), "info");
          break;
        }
      }
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let sid, area;
      if (($get(link, 0) === "bld")) {
        sid = $get(link, 1);
        area = self.get_area(["bld", sid]);
        self.city_pos = [x, y];
        self.enter(area, area.start);
        self.say($fmt1("You go into %s.", $get($get(SITES, sid), 0)), "info");
      } else if (($get(link, 0) === "dun")) {
        if (!(($T($get(self.p, "items").get("drain key")) || $in("grate_open", self.flags)))) {
          self.say("The storm drain. The grate's locked, with a padlock that looks newer than it should.", "info");
          return null;
        }
        self.city_pos = [x, y];
        area = self.get_area(["dun", 1]);
        self.say("You lift the grate and climb down the ladder.", "info");
        self.enter(area, area.start, "stairs");
      }
      return null;
    },
    change_level: function (d) {
      const self = this;
      let lv, area, x, y, spot;
      lv = $add($get(self.area.key, 1), d);
      if ((lv === 0)) {
        self.enter(self.get_area(["city"]), [$get(GRATE, 0), ($get(GRATE, 1) + 1)], "stairs");
        self.say("You climb back up into the alley.", "info");
        return null;
      }
      if (((lv === 3) && !$in("vault_open", self.flags))) {
        self.say("A steel door, with the Monolith's logo on it, and no handle on this side. It doesn't budge.", "info");
        return null;
      }
      area = self.get_area(["dun", lv]);
      if ((d > 0)) {
        self.enter(area, area.start, "stairs");
      } else {
        {
          const $353 = area.down;
          const $354 = $u($353);
          x = $354[0];
          y = $354[1];
        }
        spot = $or(self.near_free(area, x, y), () => area.start);
        self.enter(area, spot, "stairs");
      }
      return null;
    },
    minute: function () {
      const self = this;
      return self.clock();
    },
    is_open: function () {
      const self = this;
      return ((($355) => (OPEN <= $355) && ($355 < CLOSE))(self.minute()) && !$in("ended", self.flags));
    },
    pass_time: function (minutes, quiet = false) {
      const self = this;
      let _;
      self.interrupt = false;
      for (let $356 = 0, $356e = minutes; $356 < $356e; $356 += 1) {
        _ = $356;
        self.turn = (self.turn + 1);
        self.timers();
        if (($T(self.overlay) || $T(self.interrupt))) {
          break;
        }
      }
      if ((self.area.site === "cafe")) {
        self.sync_cafe(self.area);
      }
      self.render();
      return null;
    },
    end_turn: function (cost = 1) {
      const self = this;
      let a, ticked, mob;
      a = self.area;
      if ($in("ended", self.flags)) {
        return null;
      }
      self.half = $iadd(self.half, cost);
      ticked = ($attr(self, "half") >= 1);
      if ($T(ticked)) {
        self.half = (self.half - 1);
        self.turn = (self.turn + 1);
        self.timers();
        if (($T(ticked) && ($mod(self.turn, 10) === 0))) {
          self.refresh_people();
        }
      }
      if (($T(self.overlay) || (self.area !== a))) {
        self.render();
        return null;
      }
      if ((a.site === "cafe")) {
        self.sync_cafe(a);
      }
      for (const $357 of $b.list(a.mobs)) {
        mob = $357;
        if (($T(self.overlay) || (self.area !== a) || $T($get(self.p, "out")))) {
          break;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.monster_act(mob);
        } else if ((mob.maid != null)) {
          self.maid_act(mob);
        } else if ($T(mob.roam)) {
          self.wander(mob);
        }
      }
      self.render();
      return null;
    },
    timers: function () {
      const self = this;
      let t, mins, day, st, m;
      t = self.turn;
      mins = self.minute();
      day = self.day_no();
      st = self.st;
      if ((((OPEN <= mins) && (mins < LAST_ORDERS)) && !$in("ended", self.flags))) {
        self.maybe_customer();
      }
      self.customer_tick();
      for (const $358 of self.maids) {
        m = $358;
        self.maid_tick(m);
      }
      if (((mins === OPEN) && !$in("ended", self.flags))) {
        self.opening();
      }
      if (((mins === CLOSE) && !$in("ended", self.flags))) {
        self.closing();
      }
      if (((mins === (8 * 60)) && (t > 0))) {
        self.morning();
      }
      if (((mins === (14 * 60)) && $in(day, SPY_DAYS) && !($T($get(self.p, "items").get("Monolith badge"))) && !$in("Monolith badge", $get(st, "evidence_given")) && !$in("crane_arrested", self.flags))) {
        self.add_customer("spy");
      }
      if ((t === BREAKIN)) {
        self.breakin();
      }
      if ((t === ABDUCT)) {
        self.abduct();
      }
      if ((t === WIPE)) {
        self.wipe();
      }
      if ((t === CRITIC)) {
        self.add_customer("critic");
      }
      if ((t === THE_END)) {
        self.the_end();
      }
      return null;
    },
    wait_until: function () {
      const self = this;
      let items, m;
      if (!($T(self.ready()))) {
        return null;
      }
      items = [["A quarter of an hour", (() => self.wait_for(15))], ["An hour", (() => self.wait_for(60))]];
      m = self.minute();
      if ((m < OPEN)) {
        $n.append(items, ["Until opening (11:00)", (() => self.wait_for((OPEN - m)))]);
      } else if ((m < CLOSE)) {
        $n.append(items, ["Until someone needs serving", $attr(self, "wait_for_customer")]);
        $n.append(items, ["Until closing (19:00)", (() => self.wait_for((CLOSE - m)))]);
      }
      if (((self.area.site === "cafe") && ((m >= (20 * 60)) || (m < (6 * 60))))) {
        $n.append(items, ["Go to bed", $attr(self, "sleep")]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Wait how long?", items);
      return null;
    },
    wait_for: function (minutes) {
      const self = this;
      if ((($359) => {
        let m;
        for (const $360 of $359) {
          m = $360;
          if (!$in([m.x, m.y], self.visible)) continue;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(self.area.mobs)) {
        self.say("Not with that about.", "bad");
        return null;
      }
      self.pass_time(minutes);
      if ($T(self.overlay)) {
        return null;
      }
      self.refresh_people();
      self.say($fmt1("It's %s.", self.date_text()), "info");
      self.render();
      return null;
    },
    wait_for_customer: function () {
      const self = this;
      let _;
      for (let $361 = 0, $361e = 240; $361 < $361e; $361 += 1) {
        _ = $361;
        if (($T(self.waiting()) || !($T(self.is_open())) || $T(self.overlay))) {
          break;
        }
        self.turn = (self.turn + 1);
        self.timers();
        if ($T(self.interrupt)) {
          break;
        }
      }
      if ((self.area.site === "cafe")) {
        self.sync_cafe(self.area);
      }
      self.say($fmt1("It's %s.", self.date_text()), "info");
      self.render();
      return null;
    },
    sleep: function () {
      const self = this;
      let m, mm, upto, p;
      m = self.minute();
      if (!(((m >= (20 * 60)) || (m < (6 * 60))))) {
        self.say("It's the middle of the day. You're far too wired.", "info");
        return null;
      }
      for (const $362 of self.maids) {
        mm = $362;
        if ($T($get(mm, "with"))) {
          $set(mm, "with", false);
        }
      }
      upto = $modn((((7 * 60) + 30) - m), DAY);
      self.say("You go up to bed.", "info");
      self.asleep = true;
      self.pass_time(upto);
      self.asleep = false;
      if ($T(self.interrupt)) {
        return null;
      }
      p = self.p;
      $set(p, "hp", $get(p, "maxhp"));
      self.pos = ((self.area.site === "cafe") ? $b.list(self.area.bed) : self.pos);
      self.say($fmt1("Morning. %s. You feel human again.", self.date_text()), "good");
      self.layout();
      return null;
    },
    opening: function () {
      const self = this;
      $set(self.st, "day", self.fresh_day());
      if ((self.area.site === "cafe")) {
        self.say("Eleven o'clock: you flip the sign to OPEN.", "quest");
        self.sound.play("gold");
      } else {
        self.say("(Eleven: your Daffodils open the café without you.)", "info");
      }
      return null;
    },
    closing: function () {
      const self = this;
      let st, left, c, fee, d, lines, tired, m;
      st = self.st;
      left = (($363) => {
        const $r = [];
        let c;
        for (const $364 of $363) {
          c = $364;
          if (!(($get(c, "state") === "waiting"))) continue;
          $r.push(c);
        }
        return $r;
      })($get(st, "custs"));
      $set(st, "custs", (($365) => {
        const $r = [];
        let c;
        for (const $366 of $365) {
          c = $366;
          if (!(($get(c, "state") !== "waiting"))) continue;
          $r.push(c);
        }
        return $r;
      })($get(st, "custs")));
      for (const $367 of $get(st, "custs")) {
        c = $367;
        self.finish_service(c);
      }
      $set(st, "custs", []);
      fee = 30;
      { const $368 = self.p, $369 = "coins"; $set($368, $369, ($get($368, $369) - fee)); }
      d = $get(st, "day");
      lines = [$fmt1("CLOSING TIME, %s", $n.upper($get(WEEKDAYS, self.day_no()))), "", $fmt1("Customers served:   %d", $get(d, "served")), $fmt1("Delighted:          %d", $get(d, "delights")), $fmt1("Left unhappy:       %d", $get(d, "lost")), $fmt1("Takings:            $%d", $get(d, "takings")), $fmt1("Pods and power:     -$%d", fee), $fmt("Reputation:         %d (%+d today)", [$get(st, "rep"), $get(d, "rep")]), ""];
      if ($T(left)) {
        $n.append(lines, $fmt1("%d still waiting went home at the bell.", $b.len(left)));
      }
      tired = (($370) => {
        const $r = [];
        let m;
        for (const $371 of $370) {
          m = $371;
          if (!((($get(m, "state") === "ok") && ($get(m, "energy") < 30)))) continue;
          $r.push($get(m, "name"));
        }
        return $r;
      })(self.maids);
      if ($T(tired)) {
        $n.append(lines, $fmt1("Worn out: %s.", $n.join(", ", tired)));
      }
      lines = $iadd(lines, ["", $fmt("You have $%d. Rent: $%d on Sunday%s.", [$get(self.p, "coins"), RENT, ($in("rent_paid", self.flags) ? ", paid" : "")]), "", "After closing, your Daffodils are free until eleven:", "ask one on a DATE.  (Any key closes this.)"]);
      for (const $372 of self.maids) {
        m = $372;
        if (($T($get(m, "task")) && ($get($get(m, "task"), "kind") === "serve"))) {
          $set(m, "task", null);
        }
      }
      self.overlay = "day";
      self.overlay_text = $n.join("\n", lines);
      self.sound.play("quest");
      self.interrupt = true;
      return null;
    },
    morning: function () {
      const self = this;
      let day, m, news;
      day = self.day_no();
      for (const $373 of self.maids) {
        m = $373;
        if (($get(m, "state") === "offline")) {
          $set(m, "state", "ok");
          $set(m, "hp", $get(m, "maxhp"));
          $set(m, "energy", 60);
          self.say($fmt1("%s's back online, after a night's charge.", $get(m, "name")), "good");
        } else if (($get(m, "state") === "ok")) {
          $set(m, "energy", 100);
          $set(m, "hp", $get(m, "maxhp"));
        }
        $set(m, "task", null);
        if (($get(m, "mood") < 5)) {
          { const $374 = m, $375 = "mood"; $set($374, $375, ($get($374, $375) + 1)); }
        }
      }
      news = $d([1, "The Gazette, on the doormat: MAID CAFÉ OPENS ON MAIN STREET. 'Bellwether has never seen anything like it.' It doesn't say if that's good.", 3, "The Gazette: STOLEN DAFFODIL CORES 'ON SALE ABROAD'. Detective Reyes: 'no comment'.", 5, "The Gazette: CRITIC TO REVIEW MAIN STREET ON SUNDAY.", 6, "Sunday. The critic comes this afternoon. The rent's due at seven."]);
      if ($in(day, news)) {
        self.say($get(news, day), "quest");
      }
      return null;
    },
    cafe: function () {
      const self = this;
      return self.get_area(["bld", "cafe"]);
    },
    waiting: function () {
      const self = this;
      return (($376) => {
        const $r = [];
        let c;
        for (const $377 of $376) {
          c = $377;
          if (!(($get(c, "state") === "waiting"))) continue;
          $r.push(c);
        }
        return $r;
      })($get(self.st, "custs"));
    },
    maybe_customer: function () {
      const self = this;
      let st, p, h, rng, kinds;
      st = self.st;
      if (($b.len($get(st, "custs")) >= SEATS_MAX)) {
        return null;
      }
      if (!((($378) => {
        let m;
        for (const $379 of $378) {
          m = $379;
          if ($in($get(m, "state"), ["ok", "wiped"])) return true;
        }
        return false;
      })(self.maids))) {
        return null;
      }
      p = (0.022 + ($get(st, "rep") / 3000));
      if (!$in("crane_arrested", self.flags)) {
        p = (p * 0.8);
      }
      h = self.now().hour;
      if (((12 <= h) && (h < 14))) {
        p = (p * 1.5);
      }
      if (((self.day_no() === 4) && ((12 <= h) && (h < 14)))) {
        p = (p * 1.4);
      }
      rng = random.Random($fmt("%s:cust:%d", [$get(self.world, "seed"), self.turn]));
      if ((rng.random() < p)) {
        kinds = $b.list(EVERYDAY);
        self.add_customer($get(rng.choices(kinds, (($380) => {
          const $r = [];
          let k;
          for (const $381 of $380) {
            k = $381;
            $r.push($get(WEIGHT, k));
          }
          return $r;
        })(kinds)), 0), rng);
      }
      return null;
    },
    add_customer: function (kind, rng = random) {
      const self = this;
      let st, cafe, taken, free, k, seat, c, what;
      st = self.st;
      cafe = self.cafe();
      taken = (($382) => {
        const $r = new $S();
        let c;
        for (const $383 of $382) {
          c = $383;
          $r.add($b.tuple($get(c, "seat")));
        }
        return $r;
      })($get(st, "custs"));
      free = (($384) => {
        const $r = [];
        let s;
        for (const $385 of $384) {
          s = $385;
          if (!(!$in(s, taken))) continue;
          $r.push(s);
        }
        return $r;
      })(cafe.seats);
      if (!$T(free)) {
        if (!(kind === "critic" || kind === "spy")) {
          return null;
        }
        $set(st, "custs", $slice((($386) => {
          const $r = [];
          let c;
          for (const $387 of $386) {
            c = $387;
            if (!(($get(c, "state") !== "waiting"))) continue;
            $r.push(c);
          }
          return $r;
        })($get(st, "custs")), null, (SEATS_MAX - 1)));
        taken = (($388) => {
          const $r = new $S();
          let c;
          for (const $389 of $388) {
            c = $389;
            $r.add($b.tuple($get(c, "seat")));
          }
          return $r;
        })($get(st, "custs"));
        free = $or((($390) => {
          const $r = [];
          let s;
          for (const $391 of $390) {
            s = $391;
            if (!(!$in(s, taken))) continue;
            $r.push(s);
          }
          return $r;
        })(cafe.seats), () => [$get(cafe.seats, 0)]);
      }
      k = $get(CUSTOMERS, kind);
      seat = rng.choice(free);
      c = $d(["id", $get(st, "next_cid"), "kind", kind, "seat", $b.list(seat), "arrived", self.turn, "until", $add(self.turn, k.patience), "look", rng.randrange($b.len(k.looks)), "state", "waiting", "by", null, "done_at", null, "warned", false]);
      { const $392 = st, $393 = "next_cid"; $set($392, $393, ($get($392, $393) + 1)); }
      $n.append($get(st, "custs"), c);
      if ((self.area.site === "cafe")) {
        self.sync_cafe(self.area);
        what = self.cust_desc(c);
        self.say($fmt1("In comes %s, and sits down.", what), ((kind === "critic" || kind === "spy") ? "quest" : "info"));
        if ((kind === "critic")) {
          self.sound.play("horror");
        } else {
          self.sound.play("door");
        }
      } else if ((kind === "critic")) {
        self.say("(It's two o'clock on Sunday. The critic will be at the café about now. You should be too.)", "bad");
      }
      return null;
    },
    cust_desc: function (c) {
      const self = this;
      let k;
      k = $get(CUSTOMERS, $get(c, "kind"));
      if (($get(c, "kind") === "critic")) {
        return $fmt("%s, %s", [$get($get(self.world, "critic"), "name"), $get(k.looks, 0)]);
      }
      return $fmt("%s, %s", [k.name, $get(k.looks, $get(c, "look"))]);
    },
    customer_tick: function () {
      const self = this;
      let st, c, left;
      st = self.st;
      for (const $394 of $b.list($get(st, "custs"))) {
        c = $394;
        if (($get(c, "state") === "waiting")) {
          left = $sub($get(c, "until"), self.turn);
          if (((left === 10) && !($T($get(c, "warned"))))) {
            $set(c, "warned", true);
            if ((self.area.site === "cafe")) {
              self.say($fmt1("%s is getting restless.", cap($get(CUSTOMERS, $get(c, "kind")).name)), "bad");
            }
          }
          if ((left <= 0)) {
            self.cust_leaves(c);
          }
        } else if ((($get(c, "state") === "served") && $ge(self.turn, $get(c, "done_at")))) {
          self.finish_service(c);
        }
      }
      return null;
    },
    cust_leaves: function (c) {
      const self = this;
      let st, kind, here;
      st = self.st;
      $n.remove($get(st, "custs"), c);
      kind = $get(c, "kind");
      here = (self.area.site === "cafe");
      if ((kind === "critic")) {
        self.flags.add("critic_left");
        $set(st, "stars", 1);
        if ($T(here)) {
          self.say("The critic snaps her notebook shut, and walks out without being served. That will be in the paper.", "bad");
        }
        return null;
      }
      if ((kind === "spy")) {
        if ($T(here)) {
          self.say("The man in grey gets up and leaves, as quietly as he came.", "info");
        }
        return null;
      }
      self.rep(-2);
      { const $395 = $get(st, "day"), $396 = "lost"; $set($395, $396, ($get($395, $396) + 1)); }
      if ($T(here)) {
        self.say($fmt1("%s gives up waiting and walks out.", cap($get(CUSTOMERS, kind).name)), "bad");
        self.sound.play("bump");
        if ((kind === "rowdy")) {
          self.say("He kicks a chair on the way.", "bad");
        }
      }
      return null;
    },
    rep: function (n) {
      const self = this;
      let st, old;
      st = self.st;
      old = $get(st, "rep");
      $set(st, "rep", $max2(0, $min2(100, $add($get(st, "rep"), n))));
      { const $397 = $get(st, "day"), $398 = "rep"; $set($397, $398, $iadd($get($397, $398), $sub($get(st, "rep"), old))); }
      return null;
    },
    maid_free: function (m) {
      const self = this;
      return ($in($get(m, "state"), ["ok", "wiped"]) && !($T($get(m, "task"))) && !($T($get(m, "with"))));
    },
    maid_status: function (m) {
      const self = this;
      let t;
      if (($get(m, "state") === "taken")) {
        return "taken";
      }
      if (($get(m, "state") === "offline")) {
        return "offline";
      }
      if ($T($get(m, "with"))) {
        return "with you";
      }
      t = $get(m, "task");
      if ($T(t)) {
        return $get($d(["serve", "serving", "train", "training", "break", "charging"]), $get(t, "kind"));
      }
      if (!((($399) => (OPEN <= $399) && ($399 < CLOSE))(self.minute()))) {
        return "off duty";
      }
      return "ready";
    },
    serve_menu: function (cust = null) {
      const self = this;
      let wait, k, known, skill, items, m, title, stats, label;
      if (!($T(self.ready()))) {
        return null;
      }
      if ((!($T(self.is_open())) && !($T(self.waiting())))) {
        self.say("The café's closed. It opens at eleven.", "info");
        return null;
      }
      wait = self.waiting();
      if (!$T(wait)) {
        self.say("Nobody's waiting to be served.", "info");
        return null;
      }
      if (((cust == null) && ($b.len(wait) === 1))) {
        cust = $get(wait, 0);
      }
      if ((cust == null)) {
        items = (($400) => {
          const $r = [];
          let c;
          for (const $401 of $400) {
            c = $401;
            $r.push([$fmt("%s (%d min)", [$slice(cap(self.cust_desc(c)), null, 60), $max2(0, $sub($get(c, "until"), self.turn))]), (($c) => ((c = $c) => self.serve_menu(c)))(c)]);
          }
          return $r;
        })(wait);
        $n.append(items, ["Never mind", (() => null)]);
        self.open_menu("Serve whom?", items);
        return null;
      }
      k = $get(CUSTOMERS, $get(cust, "kind"));
      known = $get(self.st, "known").get($get(cust, "kind"), $d([]));
      skill = (($T(known.get("skill")) || (($get(cust, "kind") === "critic") && $in("critic_skill", self.clues))) ? k.skill : null);
      if ((($get(cust, "kind") === "critic") && $T(skill))) {
        skill = $get($get(self.world, "critic"), "skill");
      }
      items = [];
      for (const $402 of self.maids) {
        m = $402;
        if (!($T(self.maid_free(m)))) {
          continue;
        }
        stats = $n.join(" ", (($403) => {
          const $r = [];
          let s;
          for (const $404 of $403) {
            s = $404;
            $r.push($fmt("%s%d", [$get(SKILL_SHORT, s), $get($get(m, "stats"), s)]));
          }
          return $r;
        })(SKILLS));
        label = $fmt("%s (%s, %s%s): %s  E%d", [$get(m, "name"), $get(m, "temper"), $get(m, "mind"), (($get($get(m, "design"), "ears") === "None") ? "" : ((", " + $n.lower($get($get(m, "design"), "ears"))) + " ears")), stats, $get(m, "energy")]);
        $n.append(items, [label, (($m) => ((m = $m) => self.assign(m, cust)))(m)]);
      }
      if (!$T(items)) {
        self.say("Nobody's free: they're all busy, or with you.", "bad");
        return null;
      }
      $n.append(items, ["Not yet", (() => null)]);
      title = $fmt1("Who serves %s?", self.cust_desc(cust));
      if ($T(skill)) {
        title = $iadd(title, $fmt1(" (It's %s that counts.)", skill));
      }
      self.open_menu(title, items);
      return null;
    },
    assign: function (m, c) {
      const self = this;
      if ((!$in(c, $get(self.st, "custs")) || ($get(c, "state") !== "waiting"))) {
        return null;
      }
      $set(c, "state", "served");
      $set(c, "by", $get(m, "i"));
      $set(c, "done_at", (self.turn + SERVE_TIME));
      $set(m, "task", $d(["kind", "serve", "until", $get(c, "done_at"), "cid", $get(c, "id")]));
      self.say($fmt("%s goes to look after %s.", [$get(m, "name"), $get(CUSTOMERS, $get(c, "kind")).name]), "her");
      if ((self.area.site === "cafe")) {
        self.sync_cafe(self.area);
      }
      self.end_turn();
      return null;
    },
    likes_of: function (kind) {
      const self = this;
      let k, cr;
      if ((kind === "critic")) {
        cr = $get(self.world, "critic");
        return [new $S([$get(cr, "temper"), $get(cr, "mind")]), new $S([$get(cr, "hates")]), $get(cr, "skill")];
      }
      k = $get(CUSTOMERS, kind);
      return [k.likes, k.dislikes, k.skill];
    },
    service_score: function (m, c, rng = random) {
      const self = this;
      let likes, dislikes, skill, ears, hits, misses, score, trait, dc, margin, tier;
      {
        const $405 = self.likes_of($get(c, "kind"));
        const $406 = $u($405);
        likes = $406[0];
        dislikes = $406[1];
        skill = $406[2];
      }
      ears = $get($get(m, "design"), "ears");
      { const $407 = [], $408 = [];
        hits = $407;
        misses = $408;
      }
      score = $add($get($get(m, "stats"), skill), rng.randint(1, 6));
      for (const $409 of [$get(m, "temper"), $get(m, "mind"), $get(m, "spec")]) {
        trait = $409;
        if ($in(trait, likes)) {
          score = (score + 2);
          $n.append(hits, trait);
        }
        if ($in(trait, dislikes)) {
          score = (score - 3);
          $n.append(misses, trait);
        }
      }
      if (((ears !== "None") && ($in(ears, likes) || $in("ears", likes)))) {
        score = (score + 1);
        $n.append(hits, ($in(ears, likes) ? $fmt1("%s ears", ears) : "ears"));
      }
      if (($get(m, "energy") < 10)) {
        score = (score - 4);
      } else if (($get(m, "energy") < 25)) {
        score = (score - 2);
      }
      if (($get(m, "mood") >= 8)) {
        score = (score + 1);
      } else if (($get(m, "mood") <= 2)) {
        score = (score - 2);
      }
      if (($get(m, "state") === "wiped")) {
        score = (score - 2);
      }
      dc = $get(CUSTOMERS, $get(c, "kind")).dc;
      margin = $sub(score, dc);
      tier = ((margin >= 4) ? 3 : ((margin >= 0) ? 2 : ((margin >= -3) ? 1 : 0)));
      return [tier, skill, hits, misses, margin];
    },
    finish_service: function (c) {
      const self = this;
      let st, m, kind, k, tier, skill, hits, misses, margin, here, p, cost, kn, h, pay, tip, got, why, verdict, mob;
      st = self.st;
      if ($in(c, $get(st, "custs"))) {
        $n.remove($get(st, "custs"), c);
      }
      if (($get(c, "by") == null)) {
        return null;
      }
      m = $get(self.maids, $get(c, "by"));
      if (($T($get(m, "task")) && $eq($get(m, "task").get("cid"), $get(c, "id")))) {
        $set(m, "task", null);
      }
      kind = $get(c, "kind");
      k = $get(CUSTOMERS, kind);
      {
        const $410 = self.service_score(m, c);
        const $411 = $u($410);
        tier = $411[0];
        skill = $411[1];
        hits = $411[2];
        misses = $411[3];
        margin = $411[4];
      }
      here = (self.area.site === "cafe");
      p = self.p;
      cost = Math.max(4, (14 - $get($get(m, "stats"), "Stamina")));
      if (($get(m, "spec") === "Marathon")) {
        cost = Math.max(2, Math.floor(cost / 2));
      }
      $set(m, "energy", Math.max(0, ($get(m, "energy") - cost)));
      { const $412 = m, $413 = "served"; $set($412, $413, ($get($412, $413) + 1)); }
      $K(self.gain_xp, self, [m, skill, (1 + (tier === 3))], {quiet: !$T(here)});
      if ((tier === 3)) {
        $set(m, "mood", Math.min(10, ($get(m, "mood") + 1)));
        { const $415 = m, $416 = "delights"; $set($415, $416, ($get($415, $416) + 1)); }
      } else if ((tier === 0)) {
        $set(m, "mood", Math.max(0, ($get(m, "mood") - 1)));
      }
      kn = $get(st, "known").setdefault(kind, $d(["skill", false, "likes", [], "dislikes", [], "seen", 0]));
      $set(kn, "seen", (kn.get("seen", 0) + 1));
      $set(kn, "skill", true);
      for (const $417 of hits) {
        h = $417;
        if (!$in(h, $get(kn, "likes"))) {
          $n.append($get(kn, "likes"), h);
        }
      }
      for (const $418 of misses) {
        h = $418;
        if (!$in(h, $get(kn, "dislikes"))) {
          $n.append($get(kn, "dislikes"), h);
        }
      }
      if ((kind === "critic")) {
        $set(st, "stars", ((margin >= 4) ? 5 : ((margin >= 1) ? 4 : ((margin >= -2) ? 3 : ((margin >= -5) ? 2 : 1)))));
        self.flags.add("critic_served");
        self.say($fmt("%s puts down her pencil. 'Thank you, %s.' Her face gives away nothing at all.", [$get($get(self.world, "critic"), "name"), $get(m, "name")]), "quest");
        self.rep((2 * ($get(st, "stars") - 3)));
        pay = k.pay;
        { const $419 = p, $420 = "coins"; $set($419, $420, $iadd($get($419, $420), pay)); }
        { const $421 = $get(st, "day"), $422 = "takings"; $set($421, $422, $iadd($get($421, $422), pay)); }
        { const $423 = $get(st, "week"), $424 = "takings"; $set($423, $424, $iadd($get($423, $424), pay)); }
        self.critic_hint(m, hits, misses);
        return null;
      }
      if ((kind === "spy")) {
        if ((tier >= 2)) {
          $set($get(p, "items"), "Monolith badge", 1);
          self.learn("badge");
          self.say($fmt1("%s brings you something wrapped in a napkin. 'He had this clipped inside his jacket. I spilled the tea on him. It was an accident.' A security pass: MONOLITH HOSPITALITY. SECURITY. LEVEL B.", $get(m, "name")), "quest");
          self.sound.play("gold");
        } else {
          self.say("The man in grey leaves a dollar on the table and goes, still watching the back door.", "info");
        }
        return null;
      }
      if (((kind === "rowdy") && (tier <= 1))) {
        self.rowdy_kicks_off(c, m);
        return null;
      }
      pay = (k.pay + (($get(p, "bg") === "Barista") ? 2 : 0));
      tip = $get($d([3, $b.int($mul(pay, 0.8)), 2, $b.int($mul(pay, 0.4)), 1, 0, 0, Math.floor(-pay / 2)]), tier);
      if (($T($get(m, "partner")) && (tier >= 2))) {
        tip = (tip + 2);
      }
      got = $max2(0, $add(pay, tip));
      { const $425 = p, $426 = "coins"; $set($425, $426, $iadd($get($425, $426), got)); }
      { const $427 = $get(st, "day"), $428 = "takings"; $set($427, $428, $iadd($get($427, $428), got)); }
      { const $429 = $get(st, "week"), $430 = "takings"; $set($429, $430, $iadd($get($429, $430), got)); }
      { const $431 = $get(st, "day"), $432 = "served"; $set($431, $432, ($get($431, $432) + 1)); }
      { const $433 = $get(st, "week"), $434 = "served"; $set($433, $434, ($get($433, $434) + 1)); }
      if ((tier === 3)) {
        { const $435 = $get(st, "day"), $436 = "delights"; $set($435, $436, ($get($435, $436) + 1)); }
        { const $437 = $get(st, "week"), $438 = "delights"; $set($437, $438, ($get($437, $438) + 1)); }
      }
      self.rep($mul($get($d([3, 2, 2, 1, 1, 0, 0, -3]), tier), ((kind === "influencer") ? 2 : 1)));
      if (!$T(here)) {
        return null;
      }
      why = [];
      if ($T(hits)) {
        $n.append(why, $fmt("liked that %s's %s", [$get(m, "name"), $n.join(" and ", (($439) => {
          const $r = [];
          let h;
          for (const $440 of $439) {
            h = $440;
            $r.push(($n.endswith(h, "ears") ? h : h));
          }
          return $r;
        })(hits))]));
      }
      if ($T(misses)) {
        $n.append(why, $fmt("couldn't stand that %s's %s", [$get(m, "name"), $n.join(" and ", misses)]));
      }
      verdict = random.choice($get(VERDICTS, tier));
      self.say($fmt("%s %s ($%d)", [cap(k.name), verdict, got]), ((tier >= 2) ? "good" : ((tier === 0) ? "bad" : "info")));
      self.say($fmt("(%s%s. It was %s that counted.)", [cap($get($n.split(k.name, ","), 0)), ($T(why) ? (" " + $n.join("; and ", why)) : ": nothing special"), skill]), "roll");
      mob = self.mob_of_maid($get(m, "i"));
      if ($T(mob)) {
        self.flash(mob.x, mob.y, ((tier === 3) ? "heart" : ((tier === 2) ? "sparkle" : ((tier === 0) ? "frown" : "sparkle"))));
      }
      self.sound.play(((tier >= 2) ? "gold" : "bump"));
      if (((tier === 3) && ($get(m, "energy") < 25))) {
        self.her_say(m, "tired");
      }
      return null;
    },
    critic_hint: function (m, hits, misses) {
      const self = this;
      let cr;
      cr = $get(self.world, "critic");
      if ($T(hits)) {
        self.say($fmt("(She smiled, once, at %s's %s.)", [$get(m, "name"), $n.join(" and ", hits)]), "roll");
      }
      if ($T(misses)) {
        self.say($fmt("(Her mouth went thin at %s's %s.)", [$get(m, "name"), $n.join(" and ", misses)]), "roll");
      }
      return null;
    },
    rowdy_kicks_off: function (c, m) {
      const self = this;
      let st, cafe, x, y, mob;
      st = self.st;
      self.say($fmt1("The loud man stands up so fast his chair goes over. 'I've had ENOUGH of this!' He goes for %s.", $get(m, "name")), "bad");
      cafe = self.cafe();
      {
        const $441 = $get(c, "seat");
        const $442 = $u($441);
        x = $442[0];
        y = $442[1];
      }
      mob = make_monster("rowdy", x, y);
      mob.title = "the rowdy man";
      cafe.mobs = (($443) => {
        const $r = [];
        let mm;
        for (const $444 of $443) {
          mm = $444;
          if (!(((mm.cust == null) || (mm.cust !== c)))) continue;
          $r.push(mm);
        }
        return $r;
      })(cafe.mobs);
      $n.append(cafe.mobs, mob);
      self.rep(-1);
      if ((self.area !== cafe)) {
        $n.remove(cafe.mobs, mob);
        self.say("(Your Daffodils deal with a rowdy customer while you're out.)", "info");
      }
      self.sound.play("hurt");
      return null;
    },
    mob_of_maid: function (i) {
      const self = this;
      let mob;
      for (const $445 of self.area.mobs) {
        mob = $445;
        if ($eq(mob.maid, i)) {
          return mob;
        }
      }
      return null;
    },
    maid_tick: function (m) {
      const self = this;
      let t, night;
      t = $get(m, "task");
      if (!$in($get(m, "state"), ["ok", "wiped"])) {
        return null;
      }
      if (($T(t) && ($get(t, "kind") === "train") && $ge(self.turn, $get(t, "until")))) {
        self.finish_training(m);
      } else if (($T(t) && ($get(t, "kind") === "break"))) {
        $set(m, "energy", Math.min(100, ($get(m, "energy") + 1)));
        if (($get(m, "energy") >= 100)) {
          $set(m, "task", null);
          if ((self.area.site === "cafe")) {
            self.say($fmt1("%s is fully charged, and back on the floor.", $get(m, "name")), "her");
          }
        }
      } else if ((!$T(t) && !($T($get(m, "with"))))) {
        night = !((($446) => ((8 * 60) <= $446) && ($446 < (23 * 60)))(self.minute()));
        if (($T(night) || (($mod(self.turn, 4) === 0) && !($T(self.is_open()))))) {
          $set(m, "energy", Math.min(100, ($get(m, "energy") + 1)));
        } else if (($mod(self.turn, 6) === 0)) {
          $set(m, "energy", Math.min(100, ($get(m, "energy") + 1)));
        }
      }
      if (($T($get(m, "with")) && ($mod(self.turn, 6) === 0))) {
        $set(m, "energy", Math.max(0, ($get(m, "energy") - 1)));
      }
      if (($T($get(m, "with")) && (self.minute() === (23 * 60)) && (self.area.kind !== "dungeon"))) {
        $set(m, "with", false);
        self.say($fmt("%s heads back to the café for the night. 'Goodnight, %s.'", [$get(m, "name"), self.you_for(m)]), "her");
      }
      return null;
    },
    sync_cafe: function (a) {
      const self = this;
      let custs, keep, mob, have, c, m, x, y, occupant, k, goal, spot, free;
      custs = (($447) => {
        const $r = new $D();
        let c;
        for (const $448 of $447) {
          c = $448;
          $r.set($get(c, "id"), c);
        }
        return $r;
      })($get(self.st, "custs"));
      keep = [];
      for (const $449 of a.mobs) {
        mob = $449;
        if ((mob.cust != null)) {
          if ($in($get(mob.cust, "id"), custs)) {
            mob.cust = $get(custs, $get(mob.cust, "id"));
            $n.append(keep, mob);
          }
          continue;
        }
        if ((mob.maid != null)) {
          m = $get(self.maids, mob.maid);
          if (($in($get(m, "state"), ["taken"]) || (($get(m, "state") === "wiped") && !$in("rescued", self.flags)))) {
            continue;
          }
          $n.append(keep, mob);
          continue;
        }
        $n.append(keep, mob);
      }
      a.mobs = keep;
      have = (($450) => {
        const $r = new $S();
        let mob;
        for (const $451 of $450) {
          mob = $451;
          if (!((mob.cust != null))) continue;
          $r.add($get(mob.cust, "id"));
        }
        return $r;
      })(a.mobs);
      for (const $452 of $get(self.st, "custs")) {
        c = $452;
        if ($in($get(c, "id"), have)) {
          continue;
        }
        {
          const $453 = $get(c, "seat");
          const $454 = $u($453);
          x = $454[0];
          y = $454[1];
        }
        occupant = a.mob_at(x, y);
        if ($T(occupant)) {
          if ((occupant.maid != null)) {
            spot = self.near_free(a, x, y);
            if ($T(spot)) {
              {
                const $455 = spot;
                const $456 = $u($455);
                occupant.x = $456[0];
                occupant.y = $456[1];
              }
            }
          } else {
            continue;
          }
        }
        if ($eq([x, y], self.pos)) {
          spot = self.near_free(a, x, y);
          if ($T(spot)) {
            self.pos = $b.list(spot);
          }
        }
        k = $get(CUSTOMERS, $get(c, "kind"));
        mob = Mob(k.tile, $get(KIND_SHORT, $get(c, "kind")), x, y);
        mob.cust = c;
        mob.title = self.cust_desc(c);
        $n.append(a.mobs, mob);
      }
      have = (($457) => {
        const $r = new $S();
        let mob;
        for (const $458 of $457) {
          mob = $458;
          if (!((mob.maid != null))) continue;
          $r.add(mob.maid);
        }
        return $r;
      })(a.mobs);
      for (const $459 of self.maids) {
        m = $459;
        if (($in($get(m, "i"), have) || ($get(m, "state") === "taken") || (($get(m, "state") === "wiped") && !$in("rescued", self.flags)))) {
          continue;
        }
        if (($T($get(m, "with")) && (self.area !== a))) {
          continue;
        }
        goal = self.maid_goal(a, m);
        if ($in(goal, ["floor", null])) {
          free = (($460) => {
            const $r = [];
            let s;
            for (const $461 of $460) {
              s = $461;
              if (!((!($T(a.mob_at(...s))) && !$eq($b.list(s), $getattr(self, "pos", null))))) continue;
              $r.push(s);
            }
            return $r;
          })(a.floor);
          goal = ($T(free) ? random.choice(free) : $get(a.pods, $get(m, "i")));
        }
        spot = ((!($T(a.mob_at(...goal))) && !$eq($b.list(goal), $getattr(self, "pos", null))) ? goal : self.near_free(a, ...goal));
        if (!$T(spot)) {
          continue;
        }
        mob = Mob($fmt1("maid%d", $get(m, "i")), $get(m, "name"), ...spot);
        mob.maid = $get(m, "i");
        mob.ally = true;
        $n.append(a.mobs, mob);
      }
      for (const $462 of a.mobs) {
        mob = $462;
        if ((mob.maid != null)) {
          m = $get(self.maids, mob.maid);
          mob.title = $fmt("%s (%s)", [$get(m, "name"), self.maid_status(m)]);
          mob.tile = (($get(m, "state") !== "offline") ? $fmt1("maid%d", $get(m, "i")) : $fmt1("maid%d", $get(m, "i")));
        }
      }
      return null;
    },
    maid_goal: function (a, m) {
      const self = this;
      let t, mins, c, sx, sy, dx, dy, x, y;
      t = $get(m, "task");
      if ((($get(m, "state") === "offline") || ($T(t) && ($get(t, "kind") === "break")))) {
        return $get(a.pods, $get(m, "i"));
      }
      if (($T(t) && ($get(t, "kind") === "serve"))) {
        c = (($463) => {
          let c;
          for (const $464 of $463) {
            c = $464;
            if (!($eq($get(c, "id"), $get(t, "cid")))) continue;
            return c;
          }
          return null;
        })($get(self.st, "custs"));
        if ($T(c)) {
          {
            const $465 = $get(c, "seat");
            const $466 = $u($465);
            x = $466[0];
            y = $466[1];
          }
          for (const $467 of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
            const $468 = $u($467);
            dx = $468[0];
            dy = $468[1];
            if (($T(self.ground_ok(a, $add(x, dx), $add(y, dy))) && ($get($get(a.grid, $add(y, dy)), $add(x, dx)) === "tiles"))) {
              return [$add(x, dx), $add(y, dy)];
            }
          }
        }
      }
      if (($T(t) && ($get(t, "kind") === "train"))) {
        {
          const $469 = $get(a.station, $get(t, "skill"));
          const $470 = $u($469);
          sx = $470[0];
          sy = $470[1];
        }
        for (const $471 of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
          const $472 = $u($471);
          dx = $472[0];
          dy = $472[1];
          if ($T(self.ground_ok(a, $add(sx, dx), $add(sy, dy)))) {
            return [$add(sx, dx), $add(sy, dy)];
          }
        }
      }
      if ($T($get(m, "with"))) {
        return null;
      }
      mins = self.minute();
      if (((mins >= (23 * 60)) || (mins < (8 * 60)))) {
        return $get(a.pods, $get(m, "i"));
      }
      if (!(((OPEN <= mins) && (mins < CLOSE)))) {
        return null;
      }
      return "floor";
    },
    maid_act: function (mob) {
      const self = this;
      let a, m, foes, goal, foe, spots;
      a = self.area;
      m = $get(self.maids, mob.maid);
      if ((!$in($get(m, "state"), ["ok", "wiped"]) || (mob.event === "captive"))) {
        return null;
      }
      foes = (($473) => {
        const $r = [];
        let h;
        for (const $474 of $473) {
          h = $474;
          if (!(($T(h.hostile) && (($b.abs($sub(h.x, mob.x)) + $b.abs($sub(h.y, mob.y))) <= 8)))) continue;
          $r.push(h);
        }
        return $r;
      })(a.mobs);
      if (($T(foes) && ($T($get(m, "with")) || (a.site === "cafe")))) {
        foe = $b.min(foes, ((h) => ($b.abs($sub(h.x, mob.x)) + $b.abs($sub(h.y, mob.y)))), null);
        if ((($b.abs($sub(foe.x, mob.x)) + $b.abs($sub(foe.y, mob.y))) === 1)) {
          self.maid_attack(mob, m, foe);
        } else {
          self.step_toward(mob, [foe.x, foe.y]);
        }
        return null;
      }
      if ($T($get(m, "with"))) {
        if ((($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) > 2)) {
          self.step_toward(mob, $b.tuple(self.pos));
        }
        return null;
      }
      if ((a.site !== "cafe")) {
        return null;
      }
      goal = self.maid_goal(a, m);
      if ((goal === "floor")) {
        if ((($get($get(a.grid, mob.y), mob.x) !== "tiles") || (random.random() < 0.15))) {
          spots = (($475) => {
            const $r = [];
            let s;
            for (const $476 of $475) {
              s = $476;
              if (!((!($T(a.mob_at(...s))) && !$eq($b.list(s), self.pos)))) continue;
              $r.push(s);
            }
            return $r;
          })(a.floor);
          if ((($get($get(a.grid, mob.y), mob.x) !== "tiles") && $T(spots))) {
            self.step_toward(mob, $b.min(spots, ((s) => ($b.abs($sub($get(s, 0), mob.x)) + $b.abs($sub($get(s, 1), mob.y)))), null));
          } else {
            self.drift(mob);
          }
        }
        return null;
      }
      if ((goal == null)) {
        if ((random.random() < 0.2)) {
          self.drift(mob);
        }
        return null;
      }
      if (!$eq([mob.x, mob.y], $b.tuple(goal))) {
        self.step_toward(mob, $b.tuple(goal));
      }
      return null;
    },
    drift: function (mob) {
      const self = this;
      let dx, dy;
      if ((random.random() < 0.3)) {
        {
          const $477 = random.choice(DIRS);
          const $478 = $u($477);
          dx = $478[0];
          dy = $478[1];
        }
        if ($T(self.can_go(mob, $add(mob.x, dx), $add(mob.y, dy)))) {
          mob.x = $iadd(mob.x, dx);
          mob.y = $iadd(mob.y, dy);
        }
      }
      return null;
    },
    step_toward: function (mob, goal, limit = 600) {
      const self = this;
      let a, start, prev, q, found, cur, dx, dy, n;
      a = self.area;
      start = [mob.x, mob.y];
      if ($eq(start, goal)) {
        return null;
      }
      prev = $d([start, null]);
      q = deque([start]);
      found = null;
      while (($T(q) && ($b.len(prev) < limit))) {
        cur = q.popleft();
        if ((($b.abs($sub($get(cur, 0), $get(goal, 0))) + $b.abs($sub($get(cur, 1), $get(goal, 1)))) <= (!(($T(a.mob_at(...goal)) || $eq($b.list(goal), self.pos))) ? 0 : 1))) {
          found = cur;
          break;
        }
        for (const $479 of DIRS) {
          const $480 = $u($479);
          dx = $480[0];
          dy = $480[1];
          n = [$add($get(cur, 0), dx), $add($get(cur, 1), dy)];
          if (($in(n, prev) || !($T(self.ground_ok(a, ...n))))) {
            continue;
          }
          if ((($T(a.mob_at(...n)) || $eq($b.list(n), self.pos)) && !$eq(n, goal))) {
            continue;
          }
          if (($eq(n, goal) && ($T(a.mob_at(...n)) || $eq($b.list(n), self.pos)))) {
            continue;
          }
          $set(prev, n, cur);
          $n.append(q, n);
        }
      }
      if ((!$T(found) || $eq(found, start))) {
        return null;
      }
      while (!$eq($get(prev, found), start)) {
        found = $get(prev, found);
      }
      if ((!($T(a.mob_at(...found))) && !$eq($b.list(found), self.pos))) {
        {
          const $481 = found;
          const $482 = $u($481);
          mob.x = $482[0];
          mob.y = $482[1];
        }
      }
      return null;
    },
    can_go: function (mob, x, y) {
      const self = this;
      let a;
      a = self.area;
      if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || $eq([x, y], self.pos))) {
        return false;
      }
      return self.ground_ok(a, x, y);
    },
    ground_ok: $static((a, x, y) => {
      let t;
      if (!($T(a.inside(x, y)))) {
        return false;
      }
      t = $get($get(a.grid, y), x);
      if ($in([x, y], a.links)) {
        return false;
      }
      if ((a.kind === "city")) {
        return $in(t, CITY_GROUND);
      }
      if ((a.kind === "inside")) {
        return $in(t, INSIDE_FLOOR);
      }
      return ($in(t, DUNGEON_FLOOR) && !(t === "stairs_up" || t === "stairs_down"));
    }),
    train_menu: function (skill) {
      const self = this;
      let a, name, busy, items, m, need;
      a = self.area;
      name = (($483) => {
        let t, s;
        for (const $484 of $483) {
          const $485 = $u($484);
          t = $485[0];
          s = $485[1];
          if (!$eq(s, skill)) continue;
          return $get(STATION_NAMES, t);
        }
        return $stop();
      })(STATIONS.items());
      busy = (($486) => {
        const $r = [];
        let m;
        for (const $487 of $486) {
          m = $487;
          if (!(($T($get(m, "task")) && ($get($get(m, "task"), "kind") === "train") && $eq($get($get(m, "task"), "skill"), skill)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.maids);
      if ($T(busy)) {
        m = $get(busy, 0);
        self.say($fmt("%s is training at %s: %d minutes to go.", [$get(m, "name"), name, $sub($get($get(m, "task"), "until"), self.turn)]), "info");
        return null;
      }
      items = [];
      for (const $488 of self.maids) {
        m = $488;
        if (!($T(self.maid_free(m)))) {
          continue;
        }
        need = xp_needed($get($get(m, "stats"), skill));
        $n.append(items, [$fmt("%s: %s %d (%d/%d)  E%d", [$get(m, "name"), skill, $get($get(m, "stats"), skill), $get($get(m, "xp"), skill), need, $get(m, "energy")]), (($m) => ((m = $m) => self.start_training(m, skill)))(m)]);
      }
      if (!$T(items)) {
        self.say("Nobody's free to train.", "info");
        return null;
      }
      $n.append(items, ["Nobody", (() => null)]);
      self.open_menu($fmt("Who trains at %s (%s, an hour)?", [name, skill]), items);
      return null;
    },
    start_training: function (m, skill) {
      const self = this;
      if (($get(m, "energy") < TRAIN_ENERGY)) {
        self.her_say(m, "tired");
        self.say($fmt1("(%s needs a charge first: BREAK, or a power cell.)", $get(m, "name")), "info");
        return null;
      }
      if (($get($get(m, "stats"), skill) >= SKILL_MAX)) {
        self.say($fmt("%s's %s is as good as it gets.", [$get(m, "name"), skill]), "info");
        return null;
      }
      $set(m, "task", $d(["kind", "train", "skill", skill, "until", (self.turn + TRAIN_TIME)]));
      self.say($fmt("%s starts training at %s. (An hour. Stay near and you coach her.)", [$get(m, "name"), (($489) => {
        let t, s;
        for (const $490 of $489) {
          const $491 = $u($490);
          t = $491[0];
          s = $491[1];
          if (!$eq(s, skill)) continue;
          return $get(STATION_NAMES, t);
        }
        return $stop();
      })(STATIONS.items())]), "her");
      if ((self.area.site === "cafe")) {
        self.sync_cafe(self.area);
      }
      self.end_turn();
      return null;
    },
    finish_training: function (m) {
      const self = this;
      let skill, a, xp, natural, coached, here, sx, sy;
      skill = $get($get(m, "task"), "skill");
      $set(m, "task", null);
      a = self.cafe();
      xp = (2 + random.randint(0, 1));
      natural = (($492) => {
        let t;
        for (const $493 of $492) {
          t = $493;
          if (!($in($get(t, 0), [$get(m, "temper"), $get(m, "mind")]))) continue;
          if ($in(skill, $get(t, 1))) return true;
        }
        return false;
      })($add(TEMPERS, MINDS));
      if ($T(natural)) {
        xp = (xp + 1);
      }
      coached = false;
      if ((self.area === a)) {
        {
          const $494 = $get(a.station, skill);
          const $495 = $u($494);
          sx = $495[0];
          sy = $495[1];
        }
        if ((($b.abs($sub($get(self.pos, 0), sx)) + $b.abs($sub($get(self.pos, 1), sy))) <= 3)) {
          coached = true;
          xp = (xp + 1);
          if ($in(skill, $get(COACHES, $get(self.p, "bg")))) {
            xp = (xp + 2);
          }
          if ($T($K(self.test, self, ["Heart"], {label: "coaching", quiet: true}))) {
            xp = (xp + 1);
          }
          $set(m, "aff", Math.min(10, ($get(m, "aff") + 0.3)));
        }
      }
      $set(m, "energy", Math.max(0, ($get(m, "energy") - TRAIN_ENERGY)));
      here = (self.area === a);
      if ($T(here)) {
        self.say($fmt("%s finishes an hour on %s%s.", [$get(m, "name"), skill, ($T(coached) ? ", with you coaching" : "")]), "her");
      }
      $K(self.gain_xp, self, [m, skill, xp], {quiet: !$T(here)});
      return null;
    },
    gain_xp: $f(function (m, skill, n, quiet = false) {
      const self = this;
      { const $498 = $get(m, "xp"), $499 = skill; $set($498, $499, $iadd($get($498, $499), n)); }
      while ((($get($get(m, "stats"), skill) < SKILL_MAX) && $ge($get($get(m, "xp"), skill), xp_needed($get($get(m, "stats"), skill))))) {
        { const $500 = $get(m, "xp"), $501 = skill; $set($500, $501, $sub($get($500, $501), xp_needed($get($get(m, "stats"), skill)))); }
        { const $502 = $get(m, "stats"), $503 = skill; $set($502, $503, ($get($502, $503) + 1)); }
        if ((skill === "Fight")) {
          { const $504 = m, $505 = "maxhp"; $set($504, $505, ($get($504, $505) + 2)); }
          { const $506 = m, $507 = "hp"; $set($506, $507, ($get($506, $507) + 2)); }
        }
        if (!$T(quiet)) {
          self.say($fmt("%s's %s goes up to %d!", [$get(m, "name"), skill, $get($get(m, "stats"), skill)]), "good");
          self.sound.play("level");
        } else {
          $n.append(self.st.setdefault("news", []), $fmt("%s's %s went up to %d.", [$get(m, "name"), skill, $get($get(m, "stats"), skill)]));
        }
      }
      if (($get($get(m, "stats"), skill) >= SKILL_MAX)) {
        $set($get(m, "xp"), skill, 0);
      }
      return null;
    }, ["m", "skill", "n", "quiet"]),
    move: function (dx, dy) {
      const self = this;
      let r, fast;
      if (!($T(self.ready()))) {
        return null;
      }
      r = self.step(dx, dy);
      if ((r === "moved" || r === "turn")) {
        fast = ((self.area.kind === "city") && (r === "moved"));
        self.end_turn(($T(fast) ? 0.5 : 1));
      }
      return null;
    },
    TOUCHABLE: $bits("|", new $S(["table", "counter", "steelcounter", "stove", "fridge", "sink", "shelf", "bookcase", "pod", "bed", "desk", "mirror", "treadmill", "sandbag", "mic", "gametable", "plant", "workbench", "rack", "cabinet", "arcade", "crate", "crate_open", "vatpod", "window", "wall", "labwall", "bench", "water", "glass", "brick", "stucco", "steel", "plain_wall", "awning", "tree", "hedge", "dwall", "pipe"]), (($508) => {
      const $r = new $S();
      let s;
      for (const $509 of $508) {
        s = $509;
        $r.add(("sign_" + s));
      }
      return $r;
    })(SITE_SIGNS)),
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, behind;
      a = self.area;
      { const $510 = $add($get(self.pos, 0), dx), $511 = $add($get(self.pos, 1), dy);
        x = $510;
        y = $511;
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
        if ($T(mob.hostile)) {
          self.attack(mob);
          self.end_turn();
        } else if (((mob.maid != null) && $T(mob.ally) && $T(self.hostiles_in_view()))) {
          { const $512 = $get(self.pos, 0), $513 = $get(self.pos, 1), $514 = [x, y];
            mob.x = $512;
            mob.y = $513;
            self.pos = $514;
          }
          return "moved";
        } else if ((mob.cust != null)) {
          self.touch_customer(mob);
        } else if (((mob.maid != null) && (mob.event !== "captive"))) {
          self.maid_talk(mob);
        } else if ((mob.event === "captive")) {
          self.free_captive(mob);
        } else {
          self.start_talk(mob);
        }
        return "done";
      }
      t = $get($get(a.grid, y), x);
      if ((t === "counter" || t === "steelcounter")) {
        behind = a.mob_at($add(x, dx), $add(y, dy));
        if (($T(behind) && !$T(behind.hostile) && $T(behind.role))) {
          self.start_talk(behind);
          return "done";
        }
      }
      link = a.links.get([x, y]);
      if ($T(link)) {
        self.enter_link(link, x, y);
        return "done";
      }
      if (($in(t, self.TOUCHABLE) && !($T(self.can_stand(x, y))))) {
        self.touch(t, x, y);
        return "done";
      }
      if (!($T(self.can_stand(x, y)))) {
        self.bump();
        return "done";
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return "done";
      }
      if (((a.kind === "dungeon") && (t === "stairs_down"))) {
        self.change_level(1);
        if ((self.area === a)) {
          self.pos = [$sub(x, dx), $sub(y, dy)];
        }
        return "done";
      }
      if (((a.kind === "dungeon") && (t === "stairs_up"))) {
        self.change_level(-1);
        return "done";
      }
      if ($in([x, y], a.items)) {
        self.pick_up(x, y);
        return "turn";
      }
      return "moved";
    },
    touch: function (t, x, y) {
      const self = this;
      let a, i, key, p, m;
      a = self.area;
      if (((a.site === "cafe") && $in(t, STATIONS))) {
        self.train_menu($get(STATIONS, t));
        return null;
      }
      if ((t === "bed")) {
        if (((self.minute() >= (20 * 60)) || (self.minute() < (6 * 60)))) {
          self.sleep();
        } else {
          self.say("Your bed. It's not bedtime; there's a café to run.", "info");
        }
        return null;
      }
      if (((t === "desk") && (a.site === "cafe"))) {
        self.show_todo();
        return null;
      }
      if (((t === "pod") && (a.site === "cafe"))) {
        i = (($515) => {
          let n, px, py;
          for (const $516 of $515) {
            const $517 = $u($516);
            n = $517[0];
            const $518 = $u($517[1]);
            px = $518[0];
            py = $518[1];
            if (!($eq([px, py], [x, (y + 1)]))) continue;
            return n;
          }
          return null;
        })($b.enumerate(a.pods));
        if ((i != null)) {
          m = $get(self.maids, i);
          self.say($fmt1("%s's charging pod. A little yellow flower on the door, and her name, in your handwriting.", $get(m, "name")), "info");
        }
        return null;
      }
      if (((t === "counter") && (a.site === "cafe"))) {
        self.say($fmt1("The counter, and the till: $%d, and a jar of wrapped sweets for the children.", $get(self.p, "coins")), "info");
        return null;
      }
      if (((t === "mic") && (a.site === "arcade"))) {
        self.date_here();
        return null;
      }
      if (((t === "bookcase") && (a.site === "library"))) {
        self.read_book();
        return null;
      }
      if ((t === "arcade")) {
        self.say("Gem Blaster. You lose a dollar and your dignity.", "info");
        $set(self.p, "coins", Math.max(0, ($get(self.p, "coins") - 1)));
        return null;
      }
      if ((t === "crate")) {
        self.open_crate(x, y);
        return null;
      }
      if ((t === "crate_open")) {
        self.say("Empty.", "info");
        return null;
      }
      if ((t === "cabinet")) {
        key = $fmt("%s:%d,%d", [a.key, x, y]);
        if ($in(key, $get(self.st, "cabinets"))) {
          self.say("The first-aid cabinet's empty now.", "info");
          return null;
        }
        $n.append($get(self.st, "cabinets"), key);
        p = self.p;
        $set(p, "hp", $get(p, "maxhp"));
        for (const $519 of self.maids) {
          m = $519;
          if ($T($get(m, "with"))) {
            $set(m, "hp", $get(m, "maxhp"));
          }
        }
        self.say("A first-aid cabinet: bandages, and a can of spray for robot scrapes. Everyone's patched up.", "good");
        self.sound.play("potion");
        return null;
      }
      if ((t === "vatpod")) {
        self.say("A refurbishing pod, humming. Inside, a Daffodil with a blank white face. A barcode where her name was.", "bad");
        return null;
      }
      if ((t === "bench")) {
        self.say("Hattie's bench. It has a little brass plate: FORTY YEARS OF SCONES.", "info");
        return null;
      }
      if ((t === "water")) {
        self.say("The river, slow and brown and glittering.", "info");
        return null;
      }
      if ((t === "fridge" || t === "sink" || t === "stove")) {
        self.say($get($d(["fridge", "Milk, cream, strawberries, and a cake with 'WELCOME HOME' piped on it.", "sink", "Clean. Somebody's done the dishes.", "stove", "The stove."]), t), "info");
        return null;
      }
      if ((t === "table")) {
        self.say("A little round table with a flower on it.", "info");
        return null;
      }
      if ((t === "rack")) {
        self.say("Racks of pretty things.", "info");
        return null;
      }
      self.bump();
      return null;
    },
    pick_up: function (x, y) {
      const self = this;
      let a, what, p, n;
      a = self.area;
      what = $n.pop(a.items, [x, y]);
      p = self.p;
      if ((what === "coins")) {
        n = random.randint(15, 45);
        { const $520 = p, $521 = "coins"; $set($520, $521, $iadd($get($520, $521), n)); }
        self.say($fmt1("You find $%d.", n), "gold");
      } else if ((what === "kit")) {
        self.give_item("first aid kit");
      } else if ((what === "cell")) {
        self.give_item("power cell");
      } else if ((what === "paper")) {
        for (const $522 of ($b.hasattr(a, "paper_items") ? a.paper_items : [])) {
          n = $522;
          self.give_item(n);
        }
        a.paper_items = [];
      }
      self.sound.play("gold");
      return null;
    },
    give_item: function (n, k = 1) {
      const self = this;
      $set($get(self.p, "items"), n, $add($get(self.p, "items").get(n, 0), k));
      self.say($fmt1("You get %s.", ($T($n.isupper($get(n, 0))) ? n : an(n))), "gold");
      if ($in(n, EVIDENCE)) {
        self.learn($get($d(["work order", "workorder", "Monolith badge", "badge", "Crane's ledger", "ledger"]), n));
      }
      if ((n === "drain key")) {
        self.learn("drainkey");
      }
      return null;
    },
    open_crate: function (x, y) {
      const self = this;
      let a, lv, what, p, n;
      a = self.area;
      lv = $get(a.key, 1);
      what = a.loot.get([x, y]);
      $n.append($get(self.st, "opened"), $fmt("%d:%d,%d", [lv, x, y]));
      $set($get(a.grid, y), x, "crate_open");
      p = self.p;
      if ((what === "coins")) {
        n = random.randint(20, 60);
        { const $523 = p, $524 = "coins"; $set($523, $524, $iadd($get($523, $524), n)); }
        self.say($fmt1("In the crate: a cash box, $%d.", n), "gold");
      } else if ((what === "kit")) {
        self.say("In the crate: a first aid kit.", "info");
        self.give_item("first aid kit");
      } else if ((what === "cell")) {
        self.say("In the crate: a Daffodil power cell, still sealed.", "info");
        self.give_item("power cell");
      } else if ((what === "badge")) {
        self.say("In the crate: a scrapper's stash. Tools, a sandwich, and a security pass: MONOLITH HOSPITALITY. SECURITY. LEVEL B.", "info");
        if ((!($T($get(p, "items").get("Monolith badge"))) && !$in("Monolith badge", $get(self.st, "evidence_given")))) {
          self.give_item("Monolith badge");
        }
      } else {
        self.say("Empty.", "info");
      }
      self.sound.play("door");
      self.render();
      return null;
    },
    search: function () {
      const self = this;
      let a, found;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      found = (($525) => {
        const $r = [];
        let x, y;
        for (const $526 of $525) {
          const $527 = $u($526);
          x = $527[0];
          y = $527[1];
          if (!((($b.abs($sub(x, $get(self.pos, 0))) + $b.abs($sub(y, $get(self.pos, 1)))) <= 1))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.items);
      if ($T(found)) {
        self.pick_up(...$get(found, 0));
      } else {
        self.say("You look around. Nothing.", "info");
      }
      self.end_turn();
      return null;
    },
    light_radius: function () {
      const self = this;
      let a, p, h;
      { const $528 = self.area, $529 = self.p;
        a = $528;
        p = $529;
      }
      if ($T(a.dark)) {
        return ($T($get(p, "items").get("flashlight")) ? 7 : 3);
      }
      if ((a.kind !== "city")) {
        return null;
      }
      h = self.now().hour;
      if (((6 <= h) && (h < 20))) {
        return null;
      }
      return ((h < 22) ? 9 : 6);
    },
    stat: function (s) {
      const self = this;
      return $get($get(self.p, "stats"), s);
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
    weapon: function () {
      const self = this;
      let it, best, w;
      it = $get(self.p, "items");
      best = null;
      for (const $530 of ["stun baton", "baseball bat", "rolling pin"]) {
        w = $530;
        if ($T(it.get(w))) {
          best = ($T(best) ? best : w);
        }
      }
      return best;
    },
    attack: function (mob) {
      const self = this;
      let p, hd, mod, w, dmg;
      p = self.p;
      hd = $get(MONSTERS, mob.kind).hd;
      mod = $max2(0, $sub(hd, $get(p, "level")));
      w = self.weapon();
      if ($T(self.test("Might", mod, $fmt1("hitting %s", self.the(mob))))) {
        dmg = roll(($T(w) ? $get(WEAPONS, w) : (($get(p, "bg") === "Bouncer") ? "1d6" : "1d4")));
        if ((($get(p, "bg") === "Bouncer") && $T(w))) {
          dmg = (dmg + 1);
        }
        self.hurt(mob, dmg, $fmt("You hit %s with %s for %d.", [self.the(mob), ($T(w) ? ("your " + w) : "your fist"), dmg]));
      } else {
        self.say($fmt1("You miss %s.", self.the(mob)), "info");
        self.sound.play("miss");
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
    maid_attack: function (mob, m, foe) {
      const self = this;
      let fight, dmg;
      fight = $get($get(m, "stats"), "Fight");
      if ((random.randint(1, 20) <= (8 + $b.int($mul(fight, 1.5))))) {
        dmg = ((roll("1d4") + Math.floor(fight / 2)) + (($get(m, "spec") === "Bodyguard") ? 2 : 0));
        self.hurt(foe, dmg, $fmt("%s hits %s for %d.", [$get(m, "name"), self.the(foe), dmg]));
        if ((random.random() < 0.3)) {
          self.gain_xp(m, "Fight", 1);
        }
      } else {
        self.say($fmt("%s swings at %s and misses.", [$get(m, "name"), self.the(foe)]), "info");
      }
      return null;
    },
    beaten: function (mob) {
      const self = this;
      let a, kind, hd, lines;
      a = self.area;
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      kind = mob.kind;
      hd = $get(MONSTERS, kind).hd;
      self.sound.play("kill");
      lines = $d(["rat", "The rat squeals off into the dark.", "scrapper", "The scrapper drops his crowbar and runs.", "scrapbot", "The scrapbot clatters to pieces.", "drone", "The drone spins, sparks, and drops.", "servitor", "The Servitor stops. 'SERVICE... TERMINATED.' It sits down on the floor.", "rowdy", "The rowdy man sits down hard, holds up his hands, and goes. 'All right! All RIGHT!'", "gristle", "Gristle goes down like a sack of spanners.", "overseer", "The Overseer staggers, sparks, and falls with a crash that shakes the lab."]);
      self.say(lines.get(kind, $fmt1("%s is beaten.", cap(self.the(mob)))), "good");
      if (((a.kind === "dungeon") && ($getattr(mob, "spawn", null) != null) && (mob.spawn !== "boss"))) {
        $n.append($get(self.st, "beaten"), $fmt("beat:%d:%d", [$get(a.key, 1), mob.spawn]));
      }
      self.gain_hero_xp($mul(hd, 3));
      if ((kind === "gristle")) {
        self.gristle_beaten(mob);
      }
      if ((kind === "overseer")) {
        self.overseer_beaten(mob);
      }
      if ((kind === "rowdy")) {
        self.rep(-1);
      }
      if (((a.site === "cafe") && !((($531) => {
        let m;
        for (const $532 of $531) {
          m = $532;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)) && $in("breakin_on", self.flags))) {
        self.flags.discard("breakin_on");
        self.flags.add("breakin_won");
        self.say("The café's yours again. Glass on the floor, a chair in the window, and six Daffodils, breathing hard (they don't breathe).", "quest");
        self.sound.play("quest");
      }
      return null;
    },
    gain_hero_xp: function (n) {
      const self = this;
      let p, gain, s;
      p = self.p;
      { const $533 = p, $534 = "xp"; $set($533, $534, $iadd($get($533, $534), n)); }
      while ((($get(p, "level") < $b.len(LEVEL_XP)) && $ge($get(p, "xp"), $get(LEVEL_XP, $get(p, "level"))))) {
        { const $535 = p, $536 = "level"; $set($535, $536, ($get($535, $536) + 1)); }
        gain = roll("1d6");
        { const $537 = p, $538 = "maxhp"; $set($537, $538, $iadd($get($537, $538), gain)); }
        { const $539 = p, $540 = "hp"; $set($539, $540, $iadd($get($539, $540), gain)); }
        if ($in($get(p, "level"), [3, 5])) {
          s = $b.max(STATS, ((s) => -($get($get(p, "stats"), s))), null);
          { const $541 = $get(p, "stats"), $542 = s; $set($541, $542, ($get($541, $542) + 1)); }
        }
        self.say($fmt("You feel tougher: level %d, %d HP.", [$get(p, "level"), $get(p, "maxhp")]), "good");
        self.sound.play("level");
      }
      return null;
    },
    monster_act: function (mob) {
      const self = this;
      let m, steps, _;
      m = $get(MONSTERS, mob.kind);
      steps = (($in("fast", m.traits) && $T($mod(self.turn, 2))) ? 2 : 1);
      for (let $543 = 0, $543e = steps; $543 < $543e; $543 += 1) {
        _ = $543;
        if ((!$in(mob, self.area.mobs) || $T(self.overlay) || $T($get(self.p, "out")))) {
          return null;
        }
        if ($T(self.monster_step(mob, m))) {
          return null;
        }
      }
      return null;
    },
    targets: function (mob) {
      const self = this;
      let a, out, x;
      a = self.area;
      out = [["you", $b.tuple(self.pos)]];
      for (const $544 of a.mobs) {
        x = $544;
        if (((x.maid != null) && (x.event !== "captive") && $in($get($get(self.maids, x.maid), "state"), ["ok", "wiped"]) && ($T(x.ally) || (a.site === "cafe")))) {
          $n.append(out, [x, [x.x, x.y]]);
        }
      }
      return out;
    },
    monster_step: function (mob, m) {
      const self = this;
      let a, tg, who, tx, ty, d;
      a = self.area;
      tg = self.targets(mob);
      {
        const $545 = $b.min(tg, ((t) => ($b.abs($sub($get($get(t, 1), 0), mob.x)) + $b.abs($sub($get($get(t, 1), 1), mob.y)))), null);
        const $546 = $u($545);
        who = $546[0];
        const $547 = $u($546[1]);
        tx = $547[0];
        ty = $547[1];
      }
      d = ($b.abs($sub(tx, mob.x)) + $b.abs($sub(ty, mob.y)));
      if (!$T(mob.aware)) {
        if (((d <= 7) && $T(self.line_clear(a, mob.x, mob.y, tx, ty)))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((d === 1)) {
        if ((who === "you")) {
          self.attacked(mob);
        } else {
          self.maid_attacked(mob, who);
        }
        return true;
      }
      self.step_toward(mob, [tx, ty], 400);
      return false;
    },
    attacked: function (mob) {
      const self = this;
      let p, hd, dmg;
      p = self.p;
      hd = $get(MONSTERS, mob.kind).hd;
      if ($T(self.test("Agility", $max2(0, $sub(hd, $get(p, "level"))), $fmt1("dodging %s", self.the(mob))))) {
        self.say($fmt1("You get out of the way of %s.", self.the(mob)), "info");
        self.sound.play("miss");
        return null;
      }
      dmg = roll($get(HD_DAMAGE, hd));
      if ($T($get(p, "items").get("padded jacket"))) {
        dmg = Math.max(1, (dmg - 1));
      }
      { const $548 = p, $549 = "hp"; $set($548, $549, $sub($get($548, $549), dmg)); }
      self.say($fmt("%s hits you for %d.", [cap(self.the(mob)), dmg]), "bad");
      self.sound.play("hurt");
      self.flash(...self.pos);
      if (($get(p, "hp") <= 0)) {
        self.knocked_out(mob);
      }
      return null;
    },
    maid_attacked: function (mob, target) {
      const self = this;
      let m, hd, dmg, a;
      m = $get(self.maids, target.maid);
      hd = $get(MONSTERS, mob.kind).hd;
      if ((random.randint(1, 20) <= (6 + $get($get(m, "stats"), "Fight")))) {
        self.say($fmt("%s ducks %s.", [$get(m, "name"), self.the(mob)]), "info");
        return null;
      }
      dmg = roll($get(HD_DAMAGE, hd));
      { const $550 = m, $551 = "hp"; $set($550, $551, $sub($get($550, $551), dmg)); }
      self.say($fmt("%s hits %s for %d.", [cap(self.the(mob)), $get(m, "name"), dmg]), "bad");
      self.flash(target.x, target.y);
      if (($get(m, "hp") <= 0)) {
        $set(m, "hp", 0);
        $set(m, "state", "offline");
        $set(m, "with", false);
        $set(m, "task", null);
        self.say($fmt1("%s drops to her knees and goes still: SAFE MODE. She'll reboot in the morning, at her pod, or Volt can patch her.", $get(m, "name")), "bad");
        self.sound.play("death");
        a = self.area;
        if (((a.site !== "cafe") && $in(target, a.mobs))) {
          $n.remove(a.mobs, target);
        } else if ($in(target, a.mobs)) {
          {
            const $552 = $or(self.near_free(a, ...$get(a.pods, $get(m, "i"))), () => [target.x, target.y]);
            const $553 = $u($552);
            target.x = $553[0];
            target.y = $553[1];
          }
        }
      }
      return null;
    },
    knocked_out: function (mob) {
      const self = this;
      let p, a, lost, m, cafe;
      p = self.p;
      a = self.area;
      self.say("Everything goes grey...", "bad");
      self.sound.play("death");
      lost = Math.floor($get(p, "coins") / 10);
      { const $554 = p, $555 = "coins"; $set($554, $555, ($get($554, $555) - lost)); }
      for (const $556 of self.maids) {
        m = $556;
        if ($T($get(m, "with"))) {
          $set(m, "with", false);
        }
      }
      if ($in("breakin_on", self.flags)) {
        self.breakin_lost();
      }
      cafe = self.cafe();
      a.mobs = ((a.site === "cafe") ? (($557) => {
        const $r = [];
        let m;
        for (const $558 of $557) {
          m = $558;
          if (!(!$T(m.hostile))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs) : a.mobs);
      self.cache = (($559) => {
        const $r = new $D();
        let k, v;
        for (const $560 of $559) {
          const $561 = $u($560);
          k = $561[0];
          v = $561[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      $set(p, "hp", Math.max(1, Math.floor($get(p, "maxhp") / 2)));
      { const $562 = cafe, $563 = $b.list(cafe.bed);
        self.area = $562;
        self.pos = $563;
      }
      self.pass_time(180);
      self.say($fmt1("You wake up in your own bed, with a headache like a brass band. One of your Daffodils carried you home%s.", (lost ? $fmt1(" (and your wallet's $%d lighter)", lost) : "")), "info");
      self.layout();
      self.save();
      return null;
    },
    breakin: function () {
      const self = this;
      let cafe, spots, i, x, y, m, power, kind, mob;
      cafe = self.cafe();
      self.interrupt = true;
      if ((self.area !== cafe)) {
        power = $b.sum((($564) => {
          const $r = [];
          let m;
          for (const $565 of $564) {
            m = $565;
            if (!(($get(m, "state") === "ok"))) continue;
            $r.push($get($get(m, "stats"), "Fight"));
          }
          return $r;
        })(self.maids));
        if ((power >= 18)) {
          self.say("(In the night, scrappers broke into the café. Your Daffodils threw them out, and kept what they dropped.)", "bad");
          self.flags.add("breakin_won");
        } else {
          self.breakin_lost();
          self.say("(In the night, scrappers broke into the café. They got away with the till.)", "bad");
        }
        $set(cafe.items, [20, 9], "paper");
        cafe.paper_items = ["work order", "drain key"];
        return null;
      }
      self.say("CRASH. Downstairs, glass breaking, men's voices, and a crowbar on a charging pod. Scrappers!", "bad");
      self.sound.play("horror");
      self.flags.add("breakin_on");
      spots = [[14, 9], [20, 11], [24, 9]];
      { let $566n = 0; for (const $566 of spots) {
        i = $566n++;
        const $567 = $u($566);
        x = $567[0];
        y = $567[1];
        kind = ((i === 1) ? "gristle" : "scrapper");
        if (!($T(cafe.mob_at(x, y)))) {
          mob = make_monster(kind, x, y);
          mob.aware = true;
          if ((kind === "gristle")) {
            mob.title = "Gristle, the scrappers' boss";
          }
          $n.append(cafe.mobs, mob);
        }
      } }
      for (const $568 of self.maids) {
        m = $568;
        if (($get(m, "state") === "ok")) {
          $set(m, "task", null);
        }
      }
      self.pos = $b.list(cafe.bed);
      self.sync_cafe(cafe);
      self.layout();
      return null;
    },
    breakin_lost: function () {
      const self = this;
      let p, stolen, cafe, hurt, m;
      p = self.p;
      if ($in("gristle_beaten", self.flags)) {
        self.flags.discard("breakin_on");
        return null;
      }
      stolen = $min2($get(p, "coins"), 150);
      { const $569 = p, $570 = "coins"; $set($569, $570, $sub($get($569, $570), stolen)); }
      self.flags.discard("breakin_on");
      self.flags.add("breakin_lost");
      cafe = self.cafe();
      cafe.mobs = (($571) => {
        const $r = [];
        let m;
        for (const $572 of $571) {
          m = $572;
          if (!(!$T(m.hostile))) continue;
          $r.push(m);
        }
        return $r;
      })(cafe.mobs);
      $set(cafe.items, [20, 9], "paper");
      cafe.paper_items = ["work order", "drain key"];
      hurt = (($573) => {
        const $r = [];
        let m;
        for (const $574 of $573) {
          m = $574;
          if (!(($get(m, "state") === "ok"))) continue;
          $r.push(m);
        }
        return $r;
      })(self.maids);
      if ($T(hurt)) {
        m = $b.min(hurt, ((m) => $get($get(m, "stats"), "Fight")), null);
        $set(m, "state", "offline");
        $set(m, "hp", 0);
      }
      self.say($fmt1("They got away with $%d from the till. But one of them dropped something on the floor by the tables.", stolen), "bad");
      return null;
    },
    gristle_beaten: function (mob) {
      const self = this;
      self.flags.add("gristle_beaten");
      self.say("Gristle's pockets: a padlock key on a string, with a tag that says DRAIN, and a folded paper.", "quest");
      self.give_item("drain key");
      self.give_item("work order");
      self.say("A work order, on Monolith Hospitality's letterhead: 'Retrieval of six (6) Daffodil cores, Main Street. On delivery: $4,000.' No signature.", "quest");
      return null;
    },
    abduct: function () {
      const self = this;
      let cands, v, cafe, m;
      cands = (($575) => {
        const $r = [];
        let m;
        for (const $576 of $575) {
          m = $576;
          if (!(($in($get(m, "state"), ["ok", "offline"]) && !($T($get(m, "with")))))) continue;
          $r.push(m);
        }
        return $r;
      })(self.maids);
      if (!$T(cands)) {
        cands = (($577) => {
          const $r = [];
          let m;
          for (const $578 of $577) {
            m = $578;
            if (!(($get(m, "state") !== "taken"))) continue;
            $r.push(m);
          }
          return $r;
        })(self.maids);
        for (const $579 of cands) {
          m = $579;
          $set(m, "with", false);
        }
      }
      v = $b.max(cands, ((m) => [$get(m, "partner"), $get(m, "aff"), -$get(m, "i")]), null);
      $set(v, "state", "taken");
      $set(v, "task", null);
      $set(self.st, "victim", $get(v, "i"));
      self.flags = $bits("|=", self.flags, new $S(["vault_open", "grate_open", "abducted"]));
      self.interrupt = true;
      self.learn("taken");
      cafe = self.cafe();
      cafe.mobs = (($580) => {
        const $r = [];
        let m;
        for (const $581 of $580) {
          m = $581;
          if (!(!$eq(m.maid, $get(v, "i")))) continue;
          $r.push(m);
        }
        return $r;
      })(cafe.mobs);
      if ((self.area === cafe)) {
        self.say($fmt1("A scream, from the back room, cut off short. You run down: the back door's hanging off its hinges, and %s's pod is empty. Drops of hydraulic fluid lead out into the alley, to the storm drain.", $get(v, "name")), "bad");
        self.pos = [12, 3];
        self.layout();
      } else {
        self.say($fmt1("(Your phone buzzes: it's the café. '%s's gone. They took her. The back door, the alley, the drain.')", $get(v, "name")), "bad");
      }
      self.sound.play("horror");
      self.say("Under the door, a note, typed: 'Your lease, or she's refurbished. Sunday, ten o'clock. You know where to find me. V.C.'", "quest");
      return null;
    },
    wipe: function () {
      const self = this;
      let v, m;
      v = $get(self.st, "victim");
      if (((v == null) || $in("rescued", self.flags))) {
        return null;
      }
      m = $get(self.maids, v);
      if (($get(m, "state") === "taken")) {
        $set(m, "state", "wiped");
        $set(m, "aff", 0.0);
        $set(m, "partner", false);
        $set(m, "mood", 5);
        self.flags.add("wiped");
        self.paint_people();
        self.say($fmt1("Ten o'clock on Sunday. Somewhere under Main Street, a refurbishing pod hums, and %s forgets everything.", $get(m, "name")), "bad");
        self.sound.play("death");
      }
      return null;
    },
    overseer_beaten: function (mob) {
      const self = this;
      let a, crane;
      self.flags.add("overseer_beaten");
      a = self.area;
      crane = (($582) => {
        let m;
        for (const $583 of $582) {
          m = $583;
          if (!((m.role === "crane"))) continue;
          return m;
        }
        return null;
      })(a.mobs);
      if ($T(crane)) {
        $n.remove(a.mobs, crane);
        self.flags.add("crane_fled");
        self.say("Victor Crane backs away from what's left of his Overseer. 'This isn't over. My lawyers...' and he's gone, through a door you didn't see, leaving his briefcase.", "quest");
      }
      self.give_item("Crane's ledger");
      self.say("In the briefcase, a ledger, in Crane's own neat hand: every core, every scrapper, every dollar. Detective Reyes will want this.", "quest");
      return null;
    },
    free_captive: function (mob) {
      const self = this;
      let a, v, m, wiped;
      a = self.area;
      v = mob.maid;
      m = $get(self.maids, v);
      if (!$in("overseer_beaten", self.flags)) {
        self.say($fmt1("%s, in the refurbishing pod, eyes closed. The pod's sealed, and the release is on the Overseer.", $get(m, "name")), "bad");
        return null;
      }
      self.flags.add("rescued");
      $n.remove(a.mobs, mob);
      wiped = ($get(m, "state") === "wiped");
      if (!$T(wiped)) {
        $set(m, "state", "ok");
      }
      $set(m, "hp", Math.max(1, Math.floor($get(m, "maxhp") / 2)));
      $set(m, "energy", 40);
      $set(m, "with", true);
      self.place_companion();
      self.sound.play("quest");
      if ($T(wiped)) {
        self.say($fmt1("The pod opens. %s steps out, and looks at you with bright blue eyes, and no recognition at all. 'HELLO. I AM A HOSPITALITY UNIT. HOW MAY I SERVE?'", $get(m, "name")), "bad");
      } else {
        $set(m, "aff", Math.min(10, ($get(m, "aff") + 2)));
        $n.append($get(m, "memories"), "rescue");
        self.say($fmt1("The pod hisses open. %s blinks, sees you, and throws her arms round your neck. 'I knew you'd come. I KNEW. I counted every minute.'", $get(m, "name")), "good");
      }
      self.render();
      return null;
    },
    give_evidence: function (mob) {
      const self = this;
      let p, have, st, e, given;
      p = self.p;
      have = (($584) => {
        const $r = [];
        let e;
        for (const $585 of $584) {
          e = $585;
          if (!($T($get(p, "items").get(e)))) continue;
          $r.push(e);
        }
        return $r;
      })(EVIDENCE);
      st = self.st;
      if (!$T(have)) {
        self.npc_say(mob, "Evidence, I said. Something with a name on it.");
        return null;
      }
      for (const $586 of have) {
        e = $586;
        $del($get(p, "items"), e);
        $n.append($get(st, "evidence_given"), e);
      }
      given = $get(st, "evidence_given");
      if ($in("Crane's ledger", given)) {
        if (!$in("crane_arrested", self.flags)) {
          self.flags.add("crane_arrested");
          self.npc_say(mob, "Crane's own handwriting. Every core. Every scrapper. That's it: I'm getting the warrant now. Victor Crane is going to have the worst week of his life.");
          self.rep(10);
          self.say("(By the evening, the Monolith Café is dark, and the whole of Main Street knows why.)", "quest");
          self.sound.play("quest");
          self.learn("arrest");
        }
        return null;
      }
      if (($b.len(given) >= 2)) {
        self.npc_say(mob, "A work order and a security pass. It's not enough to arrest a company. It's enough for me to watch them. If anything happens, you call me. And if you go down there yourself... find me Crane's own books.");
      } else {
        self.npc_say(mob, "That's something. It's not enough. Find me more.");
      }
      return null;
    },
    the: $static((mob) => {
      let n;
      n = mob.name;
      if ($n.startswith(n, "a ")) {
        return ("the " + $slice(n, 2));
      }
      if ($n.startswith(n, "an ")) {
        return ("the " + $slice(n, 3));
      }
      return n;
    }),
    hear: function (text) {
      const self = this;
      let words, skip;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      skip = new $S(["BYE", "THE", "AND", "YOU", "WELCOME", "MONOLITH'S", "OFF", "LIMITS", "NOT", "DOES", "EXIST", "SERVE", "THERE", "ARE", "ONLY", "SERVICE", "WAS", "SOMEONE", "ONCE", "THAT", "RELEVANT", "YOUR", "ORDER", "BEING", "PREDICTED", "PLEASE", "ENJOY", "BEVERAGE", "NEWS", "THIS", "WITH", "FOR", "WHO", "ALL", "RIGHT", "ENOUGH", "HELLO", "HOW", "MAY", "UNIT", "HOSPITALITY", "SERVITOR", "MANAGER", "KNEW", "SECURITY", "LEVEL", "STREET", "MAIN", "CAFÉ", "OPENS", "OPEN"]);
      self.heard = (($587) => {
        const $r = [];
        let w;
        for (const $588 of $587) {
          w = $588;
          if (!((!$in(w, skip) && !($T(re.fullmatch("[IVX]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if ((mob.maid != null)) {
        return $get($get(self.maids, mob.maid), "name");
      }
      return (($T(mob.known) || $T(mob.kind)) ? cap(mob.name) : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let greet;
      if ((mob.event === "crane_lab")) {
        self.npc_say(mob, mob.greet);
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", mob.title), "info");
      greet = mob.greet;
      if (((mob.role === "crane") && $in("abducted", self.flags))) {
        greet = "Something on your mind? You look tired. Sundays are so... final, aren't they?";
      }
      if (((mob.role === "reyes") && $in("abducted", self.flags) && !$in("rescued", self.flags))) {
        greet = "They TOOK one? Under Main Street... I can't get a warrant before Monday. If you go down there, I didn't hear about it. Bring me EVIDENCE.";
      }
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
      let t, mob, p, w, items, words;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      p = self.p;
      if (($get(t, "mode") === "buy")) {
        items = (($590) => {
          const $r = [];
          let i, label, price;
          for (const $591 of $590) {
            const $592 = $u($591);
            i = $592[0];
            const $593 = $u($592[1]);
            label = $593[0];
            price = $593[1];
            $r.push([$fmt("%d) %s, $%d", [i, label, price]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have $%d)", $get(p, "coins")), items, (() => self.choose_words("")));
        return null;
      }
      if ((mob.maid != null)) {
        words = self.maid_words($get(self.maids, mob.maid));
      } else {
        words = ["NAME", "JOB", "NEWS"];
        if ($T(mob.shop)) {
          $n.append(words, "BUY");
        }
        words = $iadd(words, self.role_words(mob));
      }
      for (const $594 of $getattr(self, "heard", [])) {
        w = $594;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($595) => {
        const $r = [];
        let w;
        for (const $596 of $595) {
          w = $596;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    role_words: function (mob) {
      const self = this;
      let r, w;
      r = mob.role;
      w = [];
      if ((r === "volt")) {
        w = $iadd(w, ["REPAIR", "UPGRADE"]);
      } else if ((r === "reyes")) {
        w = $iadd(w, ["EVIDENCE"]);
      } else if ((r === "hattie")) {
        w = $iadd(w, ["TIPS", "CRITIC"]);
      } else if ((r === "librarian")) {
        w = $iadd(w, ["READ", "CRITIC"]);
      } else if ((r === "maitre")) {
        w = $iadd(w, ["DINNER", "CRITIC"]);
      } else if ((r === "kenji")) {
        w = $iadd(w, ["TIPS", "KARAOKE"]);
      } else if ((r === "okafor")) {
        w = $iadd(w, $add(["RENT"], (!$in("rent_paid", self.flags) ? ["PAY"] : [])));
      } else if ((r === "crane")) {
        w = $iadd(w, ["LEASE"]);
      }
      return w;
    },
    converse: function (w) {
      const self = this;
      let t, mob, word, reply, k, cid, m;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      if (($get(t, "mode") === "buy")) {
        $set(t, "mode", "kw");
        if ($n.isdigit(w)) {
          self.buy(mob, $b.int(w));
          return null;
        }
        if (!$T(w)) {
          self.npc_say(mob, "Anything else?");
          return null;
        }
      }
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        if ((mob.maid != null)) {
          m = $get(self.maids, mob.maid);
          self.say($fmt("%s %s.", [$get(m, "name"), random.choice(["smiles at you", (($get($get(m, "design"), "frame") === "F") ? "curtsies" : "bows"), "waves"])]), "her");
        } else {
          self.npc_say(mob, random.choice(BYES));
        }
        self.end_talk();
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if ((mob.maid != null)) {
        self.maid_converse($get(self.maids, mob.maid), mob, word);
        return null;
      }
      if ($n.startswith(word, "name")) {
        mob.known = true;
        self.npc_say(mob, $fmt("%s, %s.", [mob.name, mob.title]));
        return null;
      }
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho"]))) {
        self.list_offers(mob);
        return null;
      }
      if ($T(self.role_converse(mob, word))) {
        return null;
      }
      reply = (($597) => {
        let k, v;
        for (const $598 of $597) {
          const $599 = $u($598);
          k = $599[0];
          v = $599[1];
          if (!(($T(v) && ($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k)))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && ($slice(word, null, 3) === "how"))) {
        reply = random.choice(HEALTH);
      }
      if ((reply == null)) {
        reply = (($600) => {
          let k, v;
          for (const $601 of $600) {
            const $602 = $u($601);
            k = $602[0];
            v = $602[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if ((reply == null)) {
        reply = random.choice(["Couldn't tell you.", "Huh?", "Never heard of it."]);
      }
      self.npc_say(mob, reply);
      for (const $603 of [["mono", "monolith"], ["cran", "monolith"], ["drai", "drains"], ["scra", "drains"]]) {
        const $604 = $u($603);
        k = $604[0];
        cid = $604[1];
        if (($eq($slice(word, null, 4), k) && $in("workorder", self.clues))) {
          $K(self.learn, self, [cid], {quiet: true});
        }
      }
      self.render_chrome();
      return null;
    },
    role_converse: function (mob, word) {
      const self = this;
      let r, p, cr, w4, kn, t, book, how;
      r = mob.role;
      p = self.p;
      cr = $get(self.world, "critic");
      w4 = $slice(word, null, 4);
      if (((r === "volt") && (w4 === "repa"))) {
        self.repair(mob);
        return true;
      }
      if (((r === "volt") && (w4 === "upgr"))) {
        self.upgrade_menu(mob);
        return true;
      }
      if (((r === "reyes") && (w4 === "evid" || w4 === "give"))) {
        self.give_evidence(mob);
        return true;
      }
      if (((r === "hattie") && (w4 === "tips"))) {
        self.hattie_tips(mob);
        return true;
      }
      if (((r === "kenji") && (w4 === "tips"))) {
        kn = $get(self.st, "known").setdefault("otaku", $d(["skill", false, "likes", [], "dislikes", [], "seen", 0]));
        $set(kn, "skill", true);
        for (const $606 of ["Sassy", "Entertainer", "ears"]) {
          t = $606;
          if (!$in(t, $get(kn, "likes"))) {
            $n.append($get(kn, "likes"), t);
          }
        }
        if (!$in("Practical", $get(kn, "dislikes"))) {
          $n.append($get(kn, "dislikes"), "Practical");
        }
        self.npc_say(mob, $get(mob.talk, "tips"));
        self.say("(Your journal notes what regulars like.)", "info");
        return true;
      }
      if (((w4 === "crit") && (r === "hattie" || r === "librarian" || r === "maitre"))) {
        if ((r === "hattie")) {
          self.npc_say(mob, $fmt1("The Gazette's critic? I served her, years ago. She only ever writes about the %s. Everything else, she says, is decoration.", $get($d(["Cooking", "food", "Grace", "service, how it's brought to her", "Charm", "company, the conversation"]), $get(cr, "skill"))));
          self.learn("critic_skill");
        } else if ((r === "librarian")) {
          book = $get($d(["Bookish", "three histories of the coffee house", "Bubbly", "a book on throwing parties", "Practical", "a manual of kitchen management", "Dreamy", "poetry, a great deal of poetry"]), $get(cr, "mind"));
          self.npc_say(mob, $fmt1("She was in on Thursday. She took out %s. I notice these things. It's my job.", book));
          self.learn("critic_mind");
        } else {
          how = $d(["Sweet", "kind", "Sassy", "cheeky", "Shy", "quiet", "Bold", "big and loud"]);
          self.npc_say(mob, $fmt("She ate here in the spring. She sent away the first waiter for being %s, and tipped the second, who was %s, twenty percent. Twenty!", [$get(how, $get(cr, "hates")), $get(how, $get(cr, "temper"))]));
          self.learn("critic_temper");
        }
        return true;
      }
      if (((r === "librarian") && (w4 === "read" || w4 === "book"))) {
        self.read_book();
        return true;
      }
      if (((r === "maitre") && (w4 === "dinn"))) {
        self.npc_say(mob, "Dinner for two, forty dollars. Bring someone, and ask them to ENJOY it.");
        return true;
      }
      if (((r === "kenji") && (w4 === "kara"))) {
        self.npc_say(mob, $get(mob.talk, "kara"));
        return true;
      }
      if (((r === "okafor") && (w4 === "pay"))) {
        if ($in("rent_paid", self.flags)) {
          self.npc_say(mob, "You've paid, my friend. Relax.");
        } else if (($get(p, "coins") >= RENT)) {
          { const $607 = p, $608 = "coins"; $set($607, $608, ($get($607, $608) - RENT)); }
          self.flags.add("rent_paid");
          self.npc_say(mob, "Early! Ha! I like you. Here's your receipt. The café's yours for another month.");
          self.sound.play("gold");
          self.learn("rent");
        } else {
          self.npc_say(mob, $fmt("$%d, my friend, and you have $%d. Sunday at seven.", [RENT, $get(p, "coins")]));
        }
        return true;
      }
      if (((r === "crane") && (w4 === "leas"))) {
        self.npc_say(mob, "Five thousand dollars, for the lease, and the six units. No? A pity. Things happen to small businesses, you know. Fires. Floods. Thieves.");
        $K(self.learn, self, ["monolith"], {quiet: true});
        return true;
      }
      return false;
    },
    offers: function (mob) {
      const self = this;
      return $b.list(SHOPS.get(mob.shop, []));
    },
    buy: function (mob, n) {
      const self = this;
      let offers, name, price, p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "Hm? Which one?");
        return null;
      }
      {
        const $610 = $get(offers, (n - 1));
        const $611 = $u($610);
        name = $611[0];
        price = $611[1];
      }
      p = self.p;
      if ($lt($get(p, "coins"), price)) {
        self.npc_say(mob, $fmt("That's $%d. You've got $%d.", [price, $get(p, "coins")]));
        return null;
      }
      { const $612 = p, $613 = "coins"; $set($612, $613, $sub($get($612, $613), price)); }
      self.give_item(name);
      self.npc_say(mob, "Thank you!");
      self.sound.play("gold");
      return null;
    },
    repair: function (mob) {
      const self = this;
      let p, off, hurt, cost, m;
      p = self.p;
      off = (($614) => {
        const $r = [];
        let m;
        for (const $615 of $614) {
          m = $615;
          if (!(($get(m, "state") === "offline"))) continue;
          $r.push(m);
        }
        return $r;
      })(self.maids);
      hurt = (($616) => {
        const $r = [];
        let m;
        for (const $617 of $616) {
          m = $617;
          if (!((($get(m, "state") === "ok") && $lt($get(m, "hp"), $get(m, "maxhp"))))) continue;
          $r.push(m);
        }
        return $r;
      })(self.maids);
      if ((!$T(off) && !$T(hurt))) {
        self.npc_say(mob, "Your six are all fine. I'd know: I'm watching the network. Not in a creepy way.");
        return null;
      }
      cost = ((40 * $b.len(off)) + (10 * $b.len(hurt)));
      if (($get(p, "coins") < cost)) {
        self.npc_say(mob, $fmt1("That's $%d for the lot. Come back when you've got it.", cost));
        return null;
      }
      { const $618 = p, $619 = "coins"; $set($618, $619, ($get($618, $619) - cost)); }
      for (const $620 of $add(off, hurt)) {
        m = $620;
        $set(m, "state", "ok");
        $set(m, "hp", $get(m, "maxhp"));
        $set(m, "energy", $max2($get(m, "energy"), 50));
      }
      self.npc_say(mob, $fmt("There. Patched over the network: %s. $%d. They'll be right as rain.", [$n.join(", ", (($621) => {
        const $r = [];
        let m;
        for (const $622 of $621) {
          m = $622;
          $r.push($get(m, "name"));
        }
        return $r;
      })($add(off, hurt))), cost]));
      self.sound.play("potion");
      return null;
    },
    upgrade_menu: function (mob) {
      const self = this;
      let items, m;
      items = [];
      for (const $623 of self.maids) {
        m = $623;
        if (($T($get(m, "upgraded")) || ($get(m, "state") === "taken"))) {
          continue;
        }
        $n.append(items, [$get(m, "name"), (($m) => ((m = $m) => self.upgrade_skill(mob, m)))(m)]);
      }
      if (!$T(items)) {
        self.npc_say(mob, "They've all had their upgrade. Any more and they'd overheat.");
        return null;
      }
      self.npc_say(mob, "An upgrade chip: one stat, one point, $150. One per Daffodil.");
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Upgrade whom?", items);
      return null;
    },
    upgrade_skill: function (mob, m) {
      const self = this;
      let items;
      items = (($624) => {
        const $r = [];
        let s;
        for (const $625 of $624) {
          s = $625;
          if (!(($get($get(m, "stats"), s) < SKILL_MAX))) continue;
          $r.push([$fmt("%s %d -> %d", [s, $get($get(m, "stats"), s), ($get($get(m, "stats"), s) + 1)]), (($s) => ((s = $s) => self.do_upgrade(mob, m, s)))(s)]);
        }
        return $r;
      })(SKILLS);
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt1("%s: which stat?", $get(m, "name")), items);
      return null;
    },
    do_upgrade: function (mob, m, s) {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "coins") < 150)) {
        self.say($fmt1("That's $150, and you have $%d.", $get(p, "coins")), "bad");
        return null;
      }
      { const $626 = p, $627 = "coins"; $set($626, $627, ($get($626, $627) - 150)); }
      { const $628 = $get(m, "stats"), $629 = s; $set($628, $629, ($get($628, $629) + 1)); }
      $set(m, "upgraded", true);
      if ((s === "Fight")) {
        { const $630 = m, $631 = "maxhp"; $set($630, $631, ($get($630, $631) + 2)); }
      }
      self.say($fmt("Volt plugs a chip in behind %s's ear. %s's %s goes up to %d.", [$get(m, "name"), $get(m, "name"), s, $get($get(m, "stats"), s)]), "good");
      self.sound.play("level");
      return null;
    },
    hattie_tips: function (mob) {
      const self = this;
      let st, unknown, k, kind, kn, likes;
      st = self.st;
      if (!$eq($get(st, "tips_day"), self.day_no())) {
        { const $632 = self.day_no(), $633 = 0;
          $set(st, "tips_day", $632);
          $set(st, "tips_n", $633);
        }
      }
      if (($get(st, "tips_n") >= 2)) {
        self.npc_say(mob, "That's enough for one day, dear. My memory goes in the afternoon. Come back tomorrow.");
        return null;
      }
      unknown = (($634) => {
        const $r = [];
        let k;
        for (const $635 of $634) {
          k = $635;
          if (!(!($T(self.fully_known(k))))) continue;
          $r.push(k);
        }
        return $r;
      })(EVERYDAY);
      if (!$T(unknown)) {
        self.npc_say(mob, "You know them all as well as I did. Better.");
        return null;
      }
      k = random.choice(unknown);
      kind = $get(CUSTOMERS, k);
      { const $636 = st, $637 = "tips_n"; $set($636, $637, ($get($636, $637) + 1)); }
      kn = $get(st, "known").setdefault(k, $d(["skill", false, "likes", [], "dislikes", [], "seen", 0]));
      $set(kn, "skill", true);
      $set(kn, "likes", $b.sorted(kind.likes, null, null));
      $set(kn, "dislikes", $b.sorted(kind.dislikes, null, null));
      $set(kn, "told", true);
      likes = $n.join(", ", $b.sorted(kind.likes, null, null));
      self.npc_say(mob, $fmt("%s? It's %s they want, really. They like %s; never send them anyone %s.", [(!($n.endswith($get(KIND_SHORT, k), "s")) ? (cap($get(KIND_SHORT, k)) + "s") : $get(KIND_SHORT, k)), kind.skill, likes, $n.join(" or ", $b.sorted(kind.dislikes, null, null))]));
      self.say("(Your journal has it.)", "info");
      return null;
    },
    fully_known: function (k) {
      const self = this;
      let kn;
      kn = $get(self.st, "known").get(k);
      return $T(($T(kn) ? kn.get("told") : kn));
    },
    read_book: function () {
      const self = this;
      let k, kn;
      if ($in("read_book", self.flags)) {
        self.say("You've read 'The Hospitable Robot' cover to cover.", "info");
        return null;
      }
      self.say("You sit down with 'The Hospitable Robot', and read, for an hour.", "info");
      self.pass_time(60);
      self.flags.add("read_book");
      for (const $638 of EVERYDAY) {
        k = $638;
        kn = $get(self.st, "known").setdefault(k, $d(["skill", false, "likes", [], "dislikes", [], "seen", 0]));
        $set(kn, "skill", true);
      }
      self.say("Chapter by chapter: what every kind of customer really needs, the one thing that counts. (Your journal now knows what counts for each.)", "good");
      self.sound.play("spell");
      return null;
    },
    her_say: $f(function (m, key, extra = new $D()) {
      const self = this;
      let text, line;
      if (($get(m, "state") === "wiped")) {
        text = random.choice(["AFFIRMATIVE.", "HOW MAY I SERVE?", "I DO NOT HAVE A PREFERENCE.", "...MANAGER? I HAVE A... NO. NOTHING."]);
      } else {
        line = $get(MAID_LINES, $get(m, "temper")).get(key);
        if ((line == null)) {
          line = $get(MIND_LINES, $get(m, "mind")).get(key, "...");
        }
        if (Array.isArray(line)) {
          line = $get(line, (($get(m, "aff") < 4) ? 0 : (($get(m, "aff") < 7) ? 1 : 2)));
        }
        text = $format(line, [], $d(["you", self.you_for(m), "n", $get(m, "name"), "other", extra.get("other", "")]));
      }
      self.say($fmt("%s: %s", [$get(m, "name"), self.mf(m, text)]), "her");
      return null;
    }, ["m", "key"], true),
    maid_talk: function (mob) {
      const self = this;
      let m;
      m = $get(self.maids, mob.maid);
      if (($get(m, "state") === "offline")) {
        self.say($fmt1("%s is in safe mode: eyes closed, a slow blue light at her neck. She'll reboot in the morning, or a power cell will do it now.", $get(m, "name")), "info");
        if ($T($get(self.p, "items").get("power cell"))) {
          self.open_menu($fmt1("Use a power cell on %s?", $get(m, "name")), [["Yes", (() => self.use_cell(m))], ["No", (() => null)]]);
        }
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "maid"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      if ($T(m.get("jealous"))) {
        $K(self.her_say, self, [m, "jealous"], {other: $get(m, "jealous")});
        $set(m, "jealous", null);
      } else if (($T($get(m, "task")) && ($get($get(m, "task"), "kind") === "serve"))) {
        self.say($fmt1("%s: (in a whisper) I'm with a customer! But I can talk.", $get(m, "name")), "her");
      } else if (($get(m, "energy") < 20)) {
        self.her_say(m, "tired");
      } else if (($T($get(m, "partner")) && ($get(m, "state") !== "wiped"))) {
        self.say($fmt("%s: %s", [$get(m, "name"), random.choice([$fmt1("There you are, %s.", $get(self.p, "first")), "I was just thinking about you.", "Hello, you."])]), "her");
      } else {
        self.her_say(m, "hello");
      }
      if (!$in("talked_maid", self.flags)) {
        self.flags.add("talked_maid");
        self.say("(Ask her about herself: YOU, what she LIKES; PRAISE her; give a GIFT; COME and STAY; a DATE after closing.)", "info");
      }
      self.talk_menu();
      return null;
    },
    maid_words: function (m) {
      const self = this;
      let w, day, mins;
      w = ["YOU", "LIKES", "STATS"];
      day = self.day_no();
      mins = self.minute();
      if (($get(m, "state") === "wiped")) {
        return ["YOU", "STATS", (!($T($get(m, "with"))) ? "COME" : "STAY")];
      }
      if (($get(m, "aff") >= 4)) {
        $n.append(w, "WISH");
      }
      if (!$eq($get(m, "day").get("praised"), day)) {
        $n.append(w, "PRAISE");
      }
      if (((($641) => {
        let g;
        for (const $642 of $641) {
          g = $642;
          if ($T($get(self.p, "items").get(g))) return true;
        }
        return false;
      })(GIFTS) && !$eq($get(m, "day").get("gift"), day))) {
        $n.append(w, "GIFT");
      }
      if ((((CLOSE <= mins) && (mins < (23 * 60))) && !($T($get(m, "with"))) && !$eq($get(m, "day").get("date"), day))) {
        $n.append(w, "DATE");
      }
      if (($T($get(m, "with")) && $T(self.date_spot()) && !$eq($get(m, "day").get("enjoyed"), day))) {
        $n.append(w, "ENJOY");
      }
      if ((($get(m, "aff") >= 6) && !($T($get(m, "partner"))) && !((($643) => {
        let x;
        for (const $644 of $643) {
          x = $644;
          if ($T($get(x, "partner"))) return true;
        }
        return false;
      })(self.maids)))) {
        $n.append(w, "CONFESS");
      }
      if ($T($get(m, "partner"))) {
        $n.append(w, "KISS");
      }
      $n.append(w, ($T($get(m, "with")) ? "STAY" : "COME"));
      if ((!($T($get(m, "with"))) && (self.area.site === "cafe"))) {
        if (($T($get(m, "task")) && ($get($get(m, "task"), "kind") === "break"))) {
          $n.append(w, "WORK");
        } else if (!($T($get(m, "task")))) {
          $n.append(w, "BREAK");
        }
      }
      if (($T($get(self.p, "items").get("power cell")) && ($get(m, "energy") < 100))) {
        $n.append(w, "CHARGE");
      }
      if (($T($get(self.p, "items").get("first aid kit")) && $lt($get(m, "hp"), $get(m, "maxhp")))) {
        $n.append(w, "MEND");
      }
      return w;
    },
    maid_converse: function (m, mob, word) {
      const self = this;
      let day, w4, p;
      day = self.day_no();
      w4 = $slice(word, null, 4);
      p = self.p;
      if ((($get(m, "state") === "wiped") && !(w4 === "stat" || w4 === "come" || w4 === "stay"))) {
        self.her_say(m, "you");
        if ((random.random() < 0.3)) {
          self.say("(For a moment something moves behind her eyes, and then it's gone.)", "info");
        }
        return null;
      }
      if (((w4 === "you") || (w4 === "abou"))) {
        self.her_say(m, "you");
        self.say($fmt("%s: %s", [$get(m, "name"), self.mf(m, $get($get(MIND_LINES, $get(m, "mind")), "you"))]), "her");
        if ((random.random() < 0.5)) {
          self.say($fmt("%s: %s", [$get(m, "name"), $get(SPEC_LINES, $get(m, "spec"))]), "her");
        }
        self.affect(m, 0.1);
      } else if ((w4 === "name")) {
        self.say($fmt("%s: I'm %s. You named me. I like it.", [$get(m, "name"), $get(m, "name")]), "her");
      } else if ((w4 === "like")) {
        self.say($fmt("%s: I like %s. And %s. And... you'd be surprised what else.", [$get(m, "name"), $get(LIKES_TEMPER, $get(m, "temper")), $get(LIKES_MIND, $get(m, "mind"))]), "her");
        $set(m, "likes_known", true);
      } else if ((w4 === "stat")) {
        self.show_maid(m);
        self.end_talk();
      } else if (((w4 === "wish") && ($get(m, "aff") >= 4))) {
        $set(m, "wish_known", true);
        if ($T($get(m, "wish_done"))) {
          self.her_say(m, "wish_done");
        } else {
          self.say($fmt("%s: %s", [$get(m, "name"), self.mf(m, $get($get(MIND_LINES, $get(m, "mind")), "wish"))]), "her");
          $K(self.learn, self, [$fmt1("wish%d", $get(m, "i"))], {quiet: true});
        }
      } else if ((w4 === "prai")) {
        if ($eq($get(m, "day").get("praised"), day)) {
          self.say($fmt1("%s: You already said! I'm still glowing.", $get(m, "name")), "her");
          return null;
        }
        $set($get(m, "day"), "praised", day);
        self.her_say(m, "praise");
        $set(m, "mood", Math.min(10, ($get(m, "mood") + 2)));
        self.affect(m, 0.4);
      } else if ((w4 === "gift")) {
        self.end_talk();
        self.gift_menu(m);
      } else if ((w4 === "date")) {
        self.ask_date(m);
      } else if ((w4 === "enjo")) {
        self.end_talk();
        self.date_here(m);
      } else if ((w4 === "conf")) {
        self.confess(m);
      } else if (((w4 === "kiss") && $T($get(m, "partner")))) {
        self.her_say(m, "kiss");
        self.flash(mob.x, mob.y, "heart");
        self.sound.play("heart");
        if (!$eq($get(m, "day").get("kiss"), day)) {
          $set($get(m, "day"), "kiss", day);
          $set(m, "mood", Math.min(10, ($get(m, "mood") + 1)));
          self.affect(m, 0.3);
        }
      } else if ((w4 === "come")) {
        if ($T($get(m, "task"))) {
          self.say($fmt1("%s: After this, I promise!", $get(m, "name")), "her");
          return null;
        }
        $set(m, "with", true);
        mob.ally = true;
        self.say($fmt("%s: Right behind you, %s.", [$get(m, "name"), self.you_for(m)]), "her");
      } else if ((w4 === "stay")) {
        $set(m, "with", false);
        if ((self.area.site !== "cafe")) {
          self.say($fmt1("%s: I'll head back to the café, then.", $get(m, "name")), "her");
          $n.remove(self.area.mobs, mob);
        } else {
          self.say($fmt1("%s: I'll be here.", $get(m, "name")), "her");
        }
      } else if ((w4 === "brea")) {
        $set(m, "task", $d(["kind", "break", "until", (self.turn + 600)]));
        self.say($fmt1("%s goes to her pod for a charge.", $get(m, "name")), "her");
        self.sync_cafe(self.area);
      } else if ((w4 === "work")) {
        $set(m, "task", null);
        self.say($fmt1("%s: Back to work!", $get(m, "name")), "her");
      } else if ((w4 === "char")) {
        self.use_cell(m);
      } else if ((w4 === "mend")) {
        self.take_item("first aid kit");
        $set(m, "hp", $get(m, "maxhp"));
        self.say($fmt1("You patch %s up.", $get(m, "name")), "good");
      } else {
        self.say($fmt1("%s tilts her head. 'Hm?'", $get(m, "name")), "her");
      }
      return null;
    },
    affect: function (m, n, quiet = false) {
      const self = this;
      let before, mark, text;
      if (($get(m, "state") === "wiped")) {
        return null;
      }
      before = $get(m, "aff");
      $set(m, "aff", $max2(0.0, $min2(10.0, $add($get(m, "aff"), n))));
      for (const $646 of [[4, "%s thinks of you as a friend now."], [7, "%s lights up whenever you come in."], [9, "%s would walk through fire for you."]]) {
        const $647 = $u($646);
        mark = $647[0];
        text = $647[1];
        if ((($lt(before, mark) && $le(mark, $get(m, "aff"))) && !$T(quiet))) {
          self.say(self.mf(m, $mod(text, $get(m, "name"))), "good");
          self.sound.play("heart");
        }
      }
      return null;
    },
    gift_menu: function (m) {
      const self = this;
      let items;
      items = (($648) => {
        const $r = [];
        let g;
        for (const $649 of $648) {
          g = $649;
          if (!($T($get(self.p, "items").get(g)))) continue;
          $r.push([g, (($g) => ((g = $g) => self.give_gift(m, g)))(g)]);
        }
        return $r;
      })(GIFTS);
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt1("Give %s what?", $get(m, "name")), items);
      return null;
    },
    give_gift: function (m, g) {
      const self = this;
      let loved, mob;
      self.take_item(g);
      $set($get(m, "day"), "gift", self.day_no());
      loved = $in(g, [$get(LIKES_TEMPER, $get(m, "temper")), $get(LIKES_MIND, $get(m, "mind"))]);
      if ($T(loved)) {
        self.her_say(m, "gift_love");
        self.affect(m, 1.5);
        $set(m, "mood", Math.min(10, ($get(m, "mood") + 2)));
        self.sound.play("heart");
      } else {
        self.her_say(m, "gift_ok");
        self.affect(m, ((g !== "perfume") ? 0.5 : 0.8));
        $set(m, "mood", Math.min(10, ($get(m, "mood") + 1)));
      }
      mob = self.mob_of_maid($get(m, "i"));
      if (($T(mob) && $T(loved))) {
        self.flash(mob.x, mob.y, "heart");
      }
      return null;
    },
    take_item: function (n, k = 1) {
      const self = this;
      let it;
      it = $get(self.p, "items");
      $set(it, n, $sub(it.get(n, 0), k));
      if (($get(it, n) <= 0)) {
        $del(it, n);
      }
      return null;
    },
    use_cell: function (m) {
      const self = this;
      self.take_item("power cell");
      if (($get(m, "state") === "offline")) {
        $set(m, "state", "ok");
        $set(m, "hp", Math.max(1, Math.floor($get(m, "maxhp") / 2)));
        $set(m, "energy", 40);
        self.say($fmt1("You click a power cell into the port at the back of %s's neck. Her eyes open. 'Oh! What did I miss?'", $get(m, "name")), "good");
      } else {
        $set(m, "energy", Math.min(100, ($get(m, "energy") + 40)));
        self.say($fmt1("A fresh power cell: %s brightens right up.", $get(m, "name")), "good");
      }
      self.sound.play("potion");
      if ((self.area.site === "cafe")) {
        self.sync_cafe(self.area);
      }
      return null;
    },
    ask_date: function (m) {
      const self = this;
      let day, x, mob;
      day = self.day_no();
      if (!((($650) => (CLOSE <= $650) && ($650 < (23 * 60)))(self.minute()))) {
        self.say($fmt1("%s: After closing! The customers need me.", $get(m, "name")), "her");
        return null;
      }
      if ($eq($get(m, "day").get("date"), day)) {
        self.say($fmt1("%s: We already went out today, silly.", $get(m, "name")), "her");
        return null;
      }
      for (const $651 of self.maids) {
        x = $651;
        if (($T($get(x, "with")) && (x !== m) && $eq($get(x, "day").get("date"), day))) {
          self.say($fmt("%s: Aren't you already out with %s?", [$get(m, "name"), $get(x, "name")]), "her");
          return null;
        }
      }
      $set($get(m, "day"), "date", day);
      $set(m, "with", true);
      mob = self.mob_of_maid($get(m, "i"));
      if ($T(mob)) {
        mob.ally = true;
      }
      self.her_say(m, "date");
      self.say("(Take her somewhere: the library, the Neon Rabbit, Bistro Luna or the riverside in the park; then ask her to ENJOY it.)", "info");
      return null;
    },
    date_spot: function () {
      const self = this;
      let a;
      a = self.area;
      if (((a.kind === "inside") && $in(a.site, ["library", "arcade", "bistro"]))) {
        return a.site;
      }
      if (((a.kind === "city") && ($get(self.pos, 1) >= 22))) {
        return "park";
      }
      return null;
    },
    date_here: function (m = null) {
      const self = this;
      let spot, day, cost, p, text, gain, fave, night, mob, sk;
      spot = self.date_spot();
      if ((m == null)) {
        m = (($652) => {
          let x;
          for (const $653 of $652) {
            x = $653;
            if (!(($T($get(x, "with")) && $eq($get(x, "day").get("date"), self.day_no())))) continue;
            return x;
          }
          return null;
        })(self.maids);
        if ((m == null)) {
          self.say(((spot === "arcade") ? "The karaoke stage. It's more fun with someone." : "Nobody with you to share it with."), "info");
          return null;
        }
      }
      day = self.day_no();
      if (!$T(spot)) {
        self.say($fmt1("%s: Here? It's lovely, but let's go somewhere.", $get(m, "name")), "her");
        return null;
      }
      if ($eq($get(m, "day").get("enjoyed"), day)) {
        self.say($fmt1("%s: I had the best time. Let's not be greedy.", $get(m, "name")), "her");
        return null;
      }
      if (!$eq($get(m, "day").get("date"), day)) {
        self.say($fmt1("%s: Is this... a date? Ask me properly! After closing.", $get(m, "name")), "her");
        return null;
      }
      cost = $get(DATE_COST, spot);
      p = self.p;
      if ($lt($get(p, "coins"), cost)) {
        self.say($fmt("That's $%d, and you've got $%d.", [cost, $get(p, "coins")]), "bad");
        return null;
      }
      { const $654 = p, $655 = "coins"; $set($654, $655, $sub($get($654, $655), cost)); }
      $set($get(m, "day"), "enjoyed", day);
      text = $get($d(["library", "You find a quiet table at the back and read together, shoulders touching, until the librarian starts turning off the lights.", "arcade", $fmt1("%s takes the karaoke stage, and the whole Neon Rabbit stops to listen. Kenji cries. You sing the duet. It's terrible. It's wonderful.", $get(m, "name")), "bistro", $fmt1("Candles, a little table by the window, and the best risotto in Bellwether. %s asks the waiter a hundred questions about the sauce.", $get(m, "name")), "park", "You walk down to the river and sit on the bank, the water black and glittering."]), spot);
      self.say(text, "her");
      self.pass_time(60);
      gain = 1.0;
      fave = $eq($get(DATE_SPOT, $get(m, "mind")), spot);
      if ($T(fave)) {
        gain = (gain + 1);
        self.her_say(m, "fave");
      }
      $set(m, "mood", Math.min(10, ($get(m, "mood") + 2)));
      night = ((self.minute() >= (21 * 60)) || (self.minute() < (5 * 60)));
      if (($T(fave) && !($T($get(m, "wish_done"))) && ((spot !== "park") || $T(night)))) {
        $set(m, "wish_done", true);
        $n.append($get(m, "memories"), "wish");
        self.her_say(m, "wish_done");
        sk = $get(WISH_SKILL, $get(m, "mind"));
        if (($get($get(m, "stats"), sk) < SKILL_MAX)) {
          { const $656 = $get(m, "stats"), $657 = sk; $set($656, $657, ($get($656, $657) + 1)); }
          self.say($fmt("%s's %s goes up to %d.", [$get(m, "name"), sk, $get($get(m, "stats"), sk)]), "good");
        }
        gain = (gain + 2);
        self.sound.play("quest");
      } else if (($T(fave) && (spot === "park") && !$T(night) && !($T($get(m, "wish_done"))))) {
        self.say($fmt1("%s: It's beautiful. It'll be even better when the stars come out.", $get(m, "name")), "her");
      }
      self.affect(m, gain);
      mob = self.mob_of_maid($get(m, "i"));
      if ($T(mob)) {
        self.flash(mob.x, mob.y, "heart");
      }
      self.render();
      return null;
    },
    confess: function (m) {
      const self = this;
      let mob, x;
      if ((($658) => {
        let x;
        for (const $659 of $658) {
          x = $659;
          if ($T($get(x, "partner"))) return true;
        }
        return false;
      })(self.maids)) {
        self.say("You've already given your heart away.", "info");
        return null;
      }
      if ((($get(m, "aff") < 7) || !$eq($get(m, "day").get("enjoyed"), self.day_no()))) {
        self.her_say(m, "notyet");
        if (($get(m, "aff") >= 7)) {
          self.say("(Somewhere special might help: tonight, on a date.)", "info");
        }
        return null;
      }
      $set(m, "partner", true);
      self.her_say(m, "confess");
      self.affect(m, 1.0);
      $n.append($get(m, "memories"), "confess");
      self.sound.play("heart");
      mob = self.mob_of_maid($get(m, "i"));
      if ($T(mob)) {
        self.flash(mob.x, mob.y, "heart");
      }
      for (const $660 of self.maids) {
        x = $660;
        if (((x !== m) && ($get(x, "aff") >= 5))) {
          $set(x, "mood", Math.max(0, ($get(x, "mood") - 1)));
          $set(x, "jealous", $get(m, "name"));
        }
      }
      $K(self.learn, self, ["partner"], {quiet: true});
      return null;
    },
    touch_customer: function (mob) {
      const self = this;
      let c, k, m;
      c = mob.cust;
      k = $get(CUSTOMERS, $get(c, "kind"));
      if (($get(c, "state") === "served")) {
        m = $get(self.maids, $get(c, "by"));
        self.say($fmt("%s. %s is looking after them.", [cap(self.cust_desc(c)), $get(m, "name")]), "info");
        return null;
      }
      self.say($fmt1("You see %s.", self.cust_desc(c)), "talk");
      self.serve_menu(c);
      return null;
    },
    use_menu: function () {
      const self = this;
      let it, items, m;
      if (!($T(self.ready()))) {
        return null;
      }
      it = $get(self.p, "items");
      items = [];
      if ($T(it.get("first aid kit"))) {
        $n.append(items, ["First aid kit (you)", $attr(self, "first_aid")]);
      }
      if ($T(it.get("power cell"))) {
        for (const $662 of self.maids) {
          m = $662;
          if (($in($get(m, "state"), ["ok", "offline"]) && ($get(m, "energy") < 100) && $T(self.mob_of_maid($get(m, "i"))) && (($b.abs($sub(self.mob_of_maid($get(m, "i")).x, $get(self.pos, 0))) + $b.abs($sub(self.mob_of_maid($get(m, "i")).y, $get(self.pos, 1)))) <= 2))) {
            $n.append(items, [$fmt1("Power cell for %s", $get(m, "name")), (($m) => ((m = $m) => self.use_cell(m)))(m)]);
          }
        }
      }
      if (!$T(items)) {
        self.say("You've nothing to use here.", "info");
        return null;
      }
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    first_aid: function () {
      const self = this;
      let p, n;
      p = self.p;
      self.take_item("first aid kit");
      n = roll("2d4+2");
      $set(p, "hp", $min2($get(p, "maxhp"), $add($get(p, "hp"), n)));
      self.say($fmt1("You patch yourself up: %d HP.", n), "good");
      self.sound.play("potion");
      self.end_turn();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, lines, w, things;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      p = self.p;
      lines = [$get(p, "name"), $fmt1("Manager of Six Petals (once a %s)", $n.lower($get(p, "bg"))), "", $n.join("   ", (($663) => {
        const $r = [];
        let s;
        for (const $664 of $663) {
          s = $664;
          $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
        }
        return $r;
      })(STATS)), $fmt("HP %d/%d   Level %d (%d XP)", [$max2(0, $get(p, "hp")), $get(p, "maxhp"), $get(p, "level"), $get(p, "xp")]), $fmt("Money $%d   Reputation %d/100", [$get(p, "coins"), $get(self.st, "rep")]), ""];
      w = self.weapon();
      $n.append(lines, $fmt1("In a fight: %s.", ($T(w) ? $add(w, $fmt1(" (%s)", $get(WEAPONS, w))) : "your fists")));
      things = (($665) => {
        const $r = [];
        let n, v;
        for (const $666 of $665) {
          const $667 = $u($666);
          n = $667[0];
          v = $667[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
        return $r;
      })($b.sorted($get(self.p, "items").items(), null, null));
      if ($T(things)) {
        lines = $iadd(lines, $add(["", "Carrying:"], (($668) => {
          const $r = [];
          let t;
          for (const $669 of $668) {
            t = $669;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      lines = $iadd(lines, ["", "(Any key closes this.)"]);
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    maid_lines: function (m) {
      const self = this;
      let st, ears, rel, out;
      st = $get(m, "stats");
      ears = (($get($get(m, "design"), "ears") === "None") ? "" : $fmt1(", %s ears", $n.lower($get($get(m, "design"), "ears"))));
      rel = ($T($get(m, "partner")) ? "your sweetheart" : (($get(m, "aff") >= 9) ? "would walk through fire for you" : (($get(m, "aff") >= 7) ? "a close friend" : (($get(m, "aff") >= 4) ? "a friend" : "getting to know you"))));
      if (($get(m, "state") === "wiped")) {
        rel = "wiped: a factory unit";
      }
      out = [$fmt("%s  (%s, %s, %s%s)", [$get(m, "name"), $get(m, "temper"), $get(m, "mind"), $get(m, "spec"), ears]), ("  " + $n.join("  ", (($670) => {
        const $r = [];
        let s;
        for (const $671 of $670) {
          s = $671;
          $r.push($fmt("%s %d", [$get(SKILL_SHORT, s), $get(st, s)]));
        }
        return $r;
      })(SKILLS))), $fmt("  Energy %d  Mood %d/10  HP %d/%d  %s", [$get(m, "energy"), $get(m, "mood"), $get(m, "hp"), $get(m, "maxhp"), self.maid_status(m)]), $fmt("  Affection %.1f/10: %s", [$get(m, "aff"), rel])];
      return out;
    },
    show_team: function () {
      const self = this;
      let lines, m;
      if (($T(self.busy) || $T(self.talk) || !$T(self.maids))) {
        return null;
      }
      lines = ["YOUR TEAM", ""];
      for (const $672 of self.maids) {
        m = $672;
        lines = $iadd(lines, $add(self.maid_lines(m), [""]));
      }
      $n.append(lines, "(Talk to one, and ask about STATS, for more.)");
      self.overlay = "team";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    show_maid: function (m) {
      const self = this;
      let lines, s;
      lines = $add(self.maid_lines(m), [""]);
      for (const $673 of SKILLS) {
        s = $673;
        $n.append(lines, $fmt("  %-8s %2d  (%d/%d to the next)  %s", [s, $get($get(m, "stats"), s), $get($get(m, "xp"), s), xp_needed($get($get(m, "stats"), s)), $get(SKILL_HELP, s)]));
      }
      lines = $iadd(lines, ["", $fmt("  Served %d customers; delighted %d.", [$get(m, "served"), $get(m, "delights")])]);
      if ($T(m.get("likes_known"))) {
        $n.append(lines, $fmt("  Likes %s and %s.", [$get(LIKES_TEMPER, $get(m, "temper")), $get(LIKES_MIND, $get(m, "mind"))]));
      }
      if ($T($get(m, "wish_known"))) {
        $n.append(lines, $fmt("  Her wish: %s%s", [$get($get(MIND_LINES, $get(m, "mind")), "wish"), ($T($get(m, "wish_done")) ? " (granted)" : "")]));
      }
      self.overlay = "maid";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    journal: function () {
      const self = this;
      let lines, kn, k, cr, cbits, cid, info, bits;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      lines = ["THE JOURNAL", "", "What customers like (what you've learned):", ""];
      kn = $get(self.st, "known");
      for (const $674 of $add(EVERYDAY, ["spy"])) {
        k = $674;
        info = kn.get(k);
        if (!$T(info)) {
          $n.append(lines, $fmt1("  %-16s ?", $get(KIND_SHORT, k)));
          continue;
        }
        bits = [];
        if ($T(info.get("skill"))) {
          $n.append(bits, $fmt1("counts: %s", $get(CUSTOMERS, k).skill));
        }
        if ($T($get(info, "likes"))) {
          $n.append(bits, ("likes " + $n.join(", ", $get(info, "likes"))));
        }
        if ($T($get(info, "dislikes"))) {
          $n.append(bits, ("not " + $n.join(", ", $get(info, "dislikes"))));
        }
        $n.append(lines, $fmt("  %-16s %s", [$get(KIND_SHORT, k), $or($n.join("; ", bits), () => "?")]));
      }
      cr = $get(self.world, "critic");
      cbits = [];
      if ($in("critic_skill", self.clues)) {
        $n.append(cbits, $fmt1("counts: %s", $get(cr, "skill")));
      }
      if ($in("critic_temper", self.clues)) {
        $n.append(cbits, $fmt("likes %s, not %s", [$get(cr, "temper"), $get(cr, "hates")]));
      }
      if ($in("critic_mind", self.clues)) {
        $n.append(cbits, $fmt1("likes %s", $get(cr, "mind")));
      }
      $n.append(lines, $fmt("  %-16s %s", ["The critic", $or($n.join("; ", cbits), () => "? (ask about the CRITIC)")]));
      lines = $iadd(lines, ["", "Clues:", ""]);
      for (const $675 of self.clues) {
        cid = $675;
        if ($in(cid, CLUES)) {
          $n.append(lines, ("  " + $get(CLUES, cid)));
        }
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    show_todo: function () {
      const self = this;
      let t, lines, v, ev, m, news, w, left;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      t = self.turn;
      lines = ["TO DO", ""];
      if (!$in("rent_paid", self.flags)) {
        $n.append(lines, $fmt("- The rent: $%d to Mr. Okafor by Sunday at 7 (you have $%d). He eats at Bistro Luna.", [RENT, $get(self.p, "coins")]));
      } else {
        $n.append(lines, "- The rent is paid. (Well done.)");
      }
      if ((!$in("critic_served", self.flags) && !$in("critic_left", self.flags))) {
        $n.append(lines, "- The critic comes on Sunday at 2. Find out what she likes: ask about the CRITIC around town.");
      }
      v = $get(self.st, "victim");
      if (((v != null) && !$in("rescued", self.flags))) {
        left = (WIPE - t);
        $n.append(lines, $fmt("- %s has been taken, under Main Street. Down the storm drain, to the Refurbishing Lab%s.", [$get($get(self.maids, v), "name"), ((left > 0) ? $fmt(", before Sunday at 10 (%dh %02dm)", [Math.floor(left / 60), $modn(left, 60)]) : ": too late")]));
      }
      if (($T($get(self.p, "items").get("drain key")) && (v == null))) {
        $n.append(lines, "- Gristle's key opens the storm drain in the alley beside the café.");
      }
      ev = (($676) => {
        const $r = [];
        let e;
        for (const $677 of $676) {
          e = $677;
          if (!($T($get(self.p, "items").get(e)))) continue;
          $r.push(e);
        }
        return $r;
      })(EVIDENCE);
      if ($T(ev)) {
        $n.append(lines, $fmt1("- Take the evidence to Detective Reyes: %s.", $n.join(", ", ev)));
      }
      for (const $678 of self.maids) {
        m = $678;
        if (($T($get(m, "wish_known")) && !($T($get(m, "wish_done"))))) {
          $n.append(lines, $fmt("- %s's wish: %s", [$get(m, "name"), $get($d(["library", "an evening reading at the library", "arcade", "to sing at the Neon Rabbit", "bistro", "dinner at Bistro Luna", "park", "the stars by the river, after nine"]), $get(DATE_SPOT, $get(m, "mind")))]));
        }
        if (($get(m, "state") === "offline")) {
          $n.append(lines, $fmt1("- %s is offline: Volt can REPAIR her, or a power cell.", $get(m, "name")));
        }
      }
      news = $n.pop(self.st, "news", []);
      if ($T(news)) {
        lines = $iadd(lines, $add(["", "While you were out:"], (($679) => {
          const $r = [];
          let n;
          for (const $680 of $679) {
            n = $680;
            $r.push(("  " + n));
          }
          return $r;
        })(news)));
      }
      w = $get(self.st, "week");
      lines = $iadd(lines, ["", $fmt("This week: %d served, %d delighted, $%d taken. Reputation %d.", [$get(w, "served"), $get(w, "delights"), $get(w, "takings"), $get(self.st, "rep")])]);
      self.overlay = "todo";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    the_end: function () {
      const self = this;
      let p;
      p = self.p;
      if ((!$in("rent_paid", self.flags) && ($get(p, "coins") >= RENT))) {
        { const $681 = p, $682 = "coins"; $set($681, $682, ($get($681, $682) - RENT)); }
        self.flags.add("rent_paid");
        self.say($fmt1("Seven o'clock on Sunday. Mr. Okafor comes in, and you count out $%d.", RENT), "quest");
      }
      self.flags.add("ended");
      self.interrupt = true;
      self.show_ending();
      return null;
    },
    ending_pages: function () {
      const self = this;
      let p, st, cr, stars, rescued, v, pages, review, g, b, d, m, won, last;
      p = self.p;
      st = self.st;
      cr = $get(self.world, "critic");
      stars = st.get("stars");
      rescued = $in("rescued", self.flags);
      v = $get(st, "victim");
      pages = [];
      review = $d([5, "a little miracle on Main Street. Every maid is someone. I went in a critic and came out a regular.", 4, "charming, warm, and very nearly perfect. Go.", 3, "pleasant enough. The service has heart, and not always a head.", 2, "a lovely idea, unevenly served.", 1, "I waited. And waited. Bellwether deserves better."]);
      g = ["THE BELLWETHER GAZETTE, MONDAY", ""];
      if ($T(stars)) {
        $n.append(g, $fmt1("SIX PETALS: %s", $add($mul("*", stars), $mul(".", (5 - stars)))));
        $n.append(g, $fmt1("by %s", $get(cr, "name")));
        $n.append(g, "");
        $n.append(g, $fmt1("'%s'", cap($get(review, stars))));
      } else {
        $n.append(g, "Our critic did not, in the end, review Six Petals.");
      }
      $n.append(g, "");
      if ($in("crane_arrested", self.flags)) {
        $n.append(g, "Also: MONOLITH MANAGER ARRESTED. Victor Crane, held on charges of theft, and of trafficking in stolen Daffodil cores. The Monolith Café is closed.");
      } else if ($in("crane_fled", self.flags)) {
        $n.append(g, "Also: the Monolith Café is shut 'for refurbishment'. Its manager could not be reached.");
      } else {
        $n.append(g, "Also: the Monolith Café announces a second branch.");
      }
      $n.append(pages, $n.join("\n", g));
      b = ["THE BOOKS", "", $fmt1("Customers this week:   %d", $get($get(st, "week"), "served")), $fmt1("Delighted:             %d", $get($get(st, "week"), "delights")), $fmt1("Taken:                 $%d", $get($get(st, "week"), "takings")), $fmt1("Reputation:            %d/100", $get(st, "rep")), ""];
      if ($in("rent_paid", self.flags)) {
        $n.append(b, "The rent is paid. Mr. Okafor shakes your hand: 'Another month, my friend. And another, I think.'");
      } else {
        $n.append(b, $fmt1("You're $%d short. Mr. Okafor is sorry, truly. The lease ends on Friday.", (RENT - $get(p, "coins"))));
      }
      $n.append(pages, $n.join("\n", b));
      d = ["YOUR DAFFODILS", ""];
      for (const $683 of self.maids) {
        m = $683;
        if (($eq($get(m, "i"), v) && !$T(rescued))) {
          $n.append(d, $fmt1("%s was never found. Some nights you go down to the storm drain and call her name.", $get(m, "name")));
        } else if (($get(m, "state") === "wiped")) {
          $n.append(d, $fmt1("%s came home a factory unit. She serves very well. Sometimes she stops by the window where you used to stand, and doesn't know why.", $get(m, "name")));
        } else if ($T($get(m, "partner"))) {
          $n.append(d, self.mf(m, $fmt1("%s is your sweetheart. She hangs the 'CLOSED' sign every night and says, 'Now you're mine.'", $get(m, "name"))));
        } else if (($get(m, "aff") >= 7)) {
          $n.append(d, self.mf(m, $fmt1("%s is your dearest friend, and the heart of the café.", $get(m, "name"))));
        } else if (($get(m, "aff") >= 4)) {
          $n.append(d, self.mf(m, $fmt("%s is a good friend, and getting better at %s every day.", [$get(m, "name"), $b.max(SKILLS, ((s) => $get($get(m, "stats"), s)), null)])));
        } else {
          $n.append(d, self.mf(m, $fmt("%s still calls you %s, and is still working you out.", [$get(m, "name"), self.you_for(m)])));
        }
        if (($T($get(m, "wish_done")) && ($get(m, "state") !== "wiped"))) {
          { const $684 = d, $685 = -1; $set($684, $685, $iadd($get($684, $685), " Her wish came true.")); }
        }
        $n.append(d, "");
      }
      $n.append(pages, $n.join("\n", d));
      won = $in("rent_paid", self.flags);
      last = ["MAIN STREET", ""];
      if (($T(won) && ((v == null) || $T(rescued)) && $T(stars) && (stars >= 4))) {
        $n.append(last, "Six Petals is the best thing to happen to Main Street in forty years. Hattie says so, and she'd know.");
      } else if ($T(won)) {
        $n.append(last, "Six Petals stays open, a little yellow flower on Main Street. It's a start.");
      } else {
        $n.append(last, "The sign comes down on Friday. Your six go back to Daffodil, in their silver boxes, and you keep the photograph of all of you, by the window.");
      }
      last = $iadd(last, ["", "(Space for the menu; N for a new week.)"]);
      $n.append(pages, $n.join("\n", last));
      return [pages, won];
    },
    show_ending: function () {
      const self = this;
      let pages, won;
      {
        const $686 = self.ending_pages();
        const $687 = $u($686);
        pages = $687[0];
        won = $687[1];
      }
      self.ending_won = won;
      self.overlay = "ending";
      self.overlay_text = $n.join("\n\n", pages);
      self.text_page = 0;
      self.paged_for = "ending";
      self.sound.tune = "party";
      self.render();
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let out, page;
      if ((self.overlay === "ending")) {
        out = [];
        for (const $688 of $get(self.ending_pages(), 0)) {
          page = $688;
          out = $iadd(out, $super(Game, "text_pages").call(self, page));
        }
        return out;
      }
      return $super(Game, "text_pages").call(self, text);
    },
    next_page: function () {
      const self = this;
      if ((self.overlay === "ending")) {
        self.overlay = ($T($getattr(self, "ending_won", false)) ? "won" : "doom");
        self.overlay_text = (((self.overlay === "won") ? "SIX PETALS\n\nThe café stays open." : "SIX PETALS\n\nThe café closes.") + "\n\n(Space for the menu; N for a new week.)");
        self.render();
        return true;
      }
      return false;
    },
    can_open_menu: function () {
      const self = this;
      return true;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["Your team", $attr(self, "show_team")], ["To-do", $attr(self, "show_todo")], ["Journal", $attr(self, "journal")], ["You", $attr(self, "show_sheet")]];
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
      self.open_menu("Start a new week on Main Street? This one's gone for good.", [["Yes, a new week", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    ending_colour: function () {
      const self = this;
      return ((self.overlay === "won") ? ACCENT : BAD);
    },
    map_area: function () {
      const self = this;
      return ((self.area.kind !== "dungeon") ? self.get_area(["city"]) : self.area);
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
    map_label: function (a, x, y) {
      const self = this;
      return true;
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
    render_chrome: function () {
      const self = this;
      let p, a, here, clock, v, lines, m, wait, cond, left, heart, c;
      p = self.p;
      a = self.area;
      here = a.name;
      self.shell.set_status(cap(here));
      clock = self.date_text();
      if ($T(self.is_open())) {
        clock = $iadd(clock, "   OPEN");
      }
      v = $get(self.st, "victim");
      if (((v != null) && !$in("rescued", self.flags) && (self.turn < WIPE))) {
        left = (WIPE - self.turn);
        clock = $iadd(clock, $fmt("   (%s: %dh %02dm)", [$get($get(self.maids, v), "name"), Math.floor(left / 60), $modn(left, 60)]));
      }
      self.shell.set_clock(clock);
      lines = [$get(p, "name"), $fmt("HP %d/%d   $%d", [$max2(0, $get(p, "hp")), $get(p, "maxhp"), $get(p, "coins")]), $fmt1("Reputation %d", $get(self.st, "rep")), $fmt("Rent $%d %s", [RENT, ($in("rent_paid", self.flags) ? "paid" : "due Sun 19:00")]), ""];
      for (const $689 of self.maids) {
        m = $689;
        heart = $fmt1("%.0f", $get(m, "aff"));
        $n.append(lines, $fmt("%-9s %s E%-3d %s", [$slice($get(m, "name"), null, 9), ($T($get(m, "partner")) ? ("♥" + heart) : ("♡" + heart)), $get(m, "energy"), self.maid_status(m)]));
      }
      wait = self.waiting();
      if ($T(wait)) {
        lines = $iadd(lines, ["", "Waiting:"]);
        for (const $690 of $slice($b.sorted(wait, ((c) => $get(c, "until")), null), null, 6)) {
          c = $690;
          $n.append(lines, $fmt("  %s (%d)", [$get(KIND_SHORT, $get(c, "kind")), $max2(0, $sub($get(c, "until"), self.turn))]));
        }
      }
      self.show_panel(lines);
      cond = [];
      if (($get(self.p, "hp") <= Math.floor($get(self.p, "maxhp") / 3))) {
        $n.append(cond, "HURT");
      }
      if ($in("breakin_on", self.flags)) {
        $n.append(cond, "BREAK-IN!");
      }
      if (((v != null) && ($get($get(self.maids, v), "state") === "taken"))) {
        $n.append(cond, $fmt1("%s TAKEN", $n.upper($get($get(self.maids, v), "name"))));
      }
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = ($in("ended", self.flags) ? "party" : $get(TUNE_OF, a.kind));
      return null;
    },
  });
  $M.Game = Game;
  CLUES = $d(["arrival", $fmt1("Monday: Six Petals opens. Rent $%d, Sunday at 7; the Gazette's critic, Sunday at 2.", RENT), "workorder", "A work order on Monolith letterhead: six Daffodil cores, from Main Street, $4,000. Somebody at Monolith hired the scrappers.", "drainkey", "Gristle's key opens the storm drain in the alley.", "badge", "A Monolith security pass, Level B. Somebody at Monolith watches the café.", "monolith", "Crane wants the lease. He'd like the Daffodils, too, 'refurbished' as Servitors.", "drains", "The scrappers use the storm drains under Main Street.", "taken", "Friday night: they took one of the Daffodils, down the storm drain. Crane's note: the lease, or she's refurbished on Sunday at ten.", "ledger", "Crane's ledger: every core, every scrapper, every dollar. Reyes needs it.", "arrest", "Victor Crane is arrested; the Monolith Café is closed.", "rent", "The rent is paid.", "critic_skill", "Hattie: the critic only cares about one thing.", "critic_mind", "The librarian: the critic reads a certain kind of book.", "critic_temper", "The maître d': the critic likes some waiters, and can't stand others."]);
  $M.CLUES = CLUES;
  OBJECT_NEXT = new $S(["home", "out", "back", "up", "down", "in", "to", "and", "a", "the", "something", "that", "what", "where", "how", "when", "for", "with", "alone", "off", "again", "now", "here", "there", "into", "onto", "from", "over", "all", "about", "so", "because", "if", "but", "or", "while", "like", "as", "by", "at", "on", "go", "be", "run", "anything", "know", "more", "best", "too", "very", "every"]);
  $M.OBJECT_NEXT = OBJECT_NEXT;
  masculine = (text) => {
    let her;
    her = (m) => {
      let sep, nxt, obj, out;
      { const $691 = m.group(2), $692 = $n.lower(m.group(3));
        sep = $691;
        nxt = $692;
      }
      obj = (!$T(nxt) || $in(nxt, OBJECT_NEXT) || (($693) => {
        let c;
        for (const $694 of $693) {
          c = $694;
          if ($in(c, sep)) return true;
        }
        return false;
      })(".,!?;:)'\""));
      out = ($T(obj) ? "him" : "his");
      return (($get(m.group(1), 0) === "H") ? $n.capitalize(out) : out);
    };
    text = re.sub("\\bherself\\b", "himself", text);
    text = re.sub("\\bHerself\\b", "Himself", text);
    text = re.sub("\\bhers\\b", "his", text);
    text = re.sub("\\bshe\\b", "he", text);
    text = re.sub("\\bShe\\b", "He", text);
    text = re.sub("\\bsweetheart\\b", "sweetheart", text);
    return re.sub("\\b([Hh]er)\\b(?=(\\W*)([A-Za-z']*))", her, text);
  };
  $M.masculine = masculine;
  an = (s) => {
    let vowel;
    vowel = ($in($slice(s, null, 1), "aeiou") && !($n.startswith(s, ["uni", "use", "eu"])));
    return ($n.startswith(s, ["a ", "an "]) ? s : $add(($T(vowel) ? "an " : "a "), s));
  };
  $M.an = an;
}
