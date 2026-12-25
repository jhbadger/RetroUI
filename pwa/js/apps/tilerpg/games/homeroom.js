// Written by tools/port_tilerpg.py from the Python TileRPG game homeroom: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $rest, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, math, random, re, namedtuple, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, wrap, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, FORMAL, DEADLINE, SCHOOL_HOURS, WALKABLE, OPAQUE, WATER, CITY_GROUND, ROAD, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, STATS, KINDS, KNACKS, CLIQUES, ALIEN_TABLES, HUMAN_TABLE, POWERS, ACTIVE_POWERS, AIMED_POWERS, POWER_REST, Gadget, GADGETS, ITEMS, WORN, FOOD, WHEELS, Monster, MONSTERS, MALE, FEMALE, ADULT_MALE, ADULT_FEMALE, SURNAMES, ALIEN_NAMES, ALIEN_WORLDS, GREETINGS, BYES, HEALTH, JOBS, TIPS, SNORR_RUMOURS, PERSON_SHAPES, SKIN, EYE, person, PEOPLE, SWAP_TILES, _a, _b, TOWNSFOLK_TILES, TEEN_TILES, ART, FLOOR_ITEMS, GRASS, grass, sand, asphalt, stucco, palm, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, STREET_X, STREET_Y, PIER_Y, DRAIN, SAUCER, LOOKOUT, CAMPUS, MALL_LOT, DRIVEIN, SCREEN_Y, SITES, BIG_SITES, PARK, EDGE_ROADS, block_rect, coast, district, make_city, ROOMS, ROOM_TILES, HATCH_LEADS, RESEARCH_SITES, make_interior, ROLES, AGENT_ROLES, DATE_ROLES, SHOPS, CLOSES, DATE_INFO, OUTINGS, JUDGE_WANTS, SUPERLATIVES, CLIFFHANGERS, AMENDS, SIB_BEAT_DAYS, SIB_CRUSHES, SIB_ADVICE, make_people, SWAP_HONORIFICS, SWAP_WORDS, swap_words, swap_person, make_person, fill, TOPICS, ROLE_TALK, Lead, LEADS, THEMES, SHARD_NAMES, CASE_LEADS, HOOKS, RUMOURS, RESEARCH, LORE, generate_world, ERRAND_WORDS, PET_NAMES, PET_KINDS, PARCELS, ERRAND_ROLES, make_errands, Area, Mob, make_monster, role_talk, make_dungeon, CLUES, MUSIC, TUNE_OF, TITLE, BANNER_FONT, MENU_SELECT, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, make_folk;
  datetime = $req("datetime");
  $M.datetime = datetime;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  namedtuple = $req("collections").namedtuple;
  $M.namedtuple = namedtuple;
  tilerpg = $req("tilerpg");
  $M.tilerpg = tilerpg;
  ANDROID = $req("shell").ANDROID;
  blank = $req("core").blank;
  cap = $req("core").cap;
  DIRS = $req("core").DIRS;
  HOME_DIR = $req("shell").HOME_DIR;
  pack_bits = $req("shell").pack_bits;
  unpack_bits = $req("shell").unpack_bits;
  wrap = $req("core").wrap;
  $M.ANDROID = ANDROID;
  $M.blank = blank;
  $M.cap = cap;
  $M.DIRS = DIRS;
  $M.HOME_DIR = HOME_DIR;
  $M.pack_bits = pack_bits;
  $M.unpack_bits = unpack_bits;
  $M.wrap = wrap;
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
  speckle_within = $req("art").speckle_within;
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
  $M.speckle_within = speckle_within;
  $M.stone_blocks = stone_blocks;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "homeroom";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(1997, 5, 12, 15, 0);
  $M.START = START;
  FORMAL = Math.trunc(Math.floor($sub(datetime.datetime(1997, 5, 17, 20, 0), START).total_seconds() / 60));
  $M.FORMAL = FORMAL;
  DEADLINE = Math.trunc(Math.floor($sub(datetime.datetime(1997, 5, 18, 0, 0), START).total_seconds() / 60));
  $M.DEADLINE = DEADLINE;
  SCHOOL_HOURS = [8, 15];
  $M.SCHOOL_HOURS = SCHOOL_HOURS;
  WALKABLE = new $S(["grass", "street", "lot", "sand", "boardwalk", "pier", "path", "field", "hill", "door", "drain", "hatchway", "crater", "lawn", "floor", "carpet", "tile", "gymfloor", "exit", "hatch", "stairs_down", "stairs_up", "rug", "dfloor", "sludge", "steam", "zapfloor", "glitch", "goo", "rubble", "stage"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["palm_dense"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  WATER = new $S(["water", "surf"]);
  $M.WATER = WATER;
  CITY_GROUND = new $S(["grass", "street", "lot", "sand", "boardwalk", "pier", "path", "field", "hill", "lawn"]);
  $M.CITY_GROUND = CITY_GROUND;
  ROAD = new $S(["street", "lot"]);
  $M.ROAD = ROAD;
  INSIDE_FLOOR = new $S(["floor", "carpet", "tile", "gymfloor", "rug"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "sludge", "steam", "zapfloor", "glitch", "goo", "rubble", "stairs_up", "stairs_down", "stage"]);
  $M.DUNGEON_FLOOR = DUNGEON_FLOOR;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  roll = (expr, rng = random) => {
    let total, sign, term, n, s, v;
    total = 0;
    for (const $1 of re.findall("([+-]?)(\\d+d\\d+|\\d+)", $n.replace($b.str(expr), " ", ""))) {
      const $2 = $u($1);
      sign = $2[0];
      term = $2[1];
      if ($in("d", term)) {
        {
          const $5 = (($3) => {
          const $r = [];
          let v;
          for (const $4 of $3) {
            v = $4;
            $r.push($b.int(v));
          }
          return $r;
        })($n.split(term, "d"));
          const $6 = $u($5);
          n = $6[0];
          s = $6[1];
        }
        v = $b.sum((() => {
          const $r = [];
          let _;
          for (let $8 = 0, $8e = n; $8 < $8e; $8 += 1) {
            _ = $8;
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
  STATS = ["Smarts", "Bod", "RWP", "Luck", "Driving", "Looks", "Cool", "Bonk"];
  $M.STATS = STATS;
  KINDS = $d(["Human", "A kid from around here. Earth is the coolest planet in the Galaxy, and any alien will believe whatever you tell it about Earth (Fake Out). Roll once on the Humans Only table.", "Near Human", "Passes for human, nearly: pointy ears, a little tail, hair in a colour nature didn't intend. Three alien powers.", "Not Very Near Human", "Antennae, green skin, too many fingers. Might pass in a dark alley. Three alien powers.", "Real Weirdie", "A blob with an eyestalk and great taste in sneakers. Causes traffic jams. Three alien powers."]);
  $M.KINDS = KINDS;
  KNACKS = $d(["Clobbering", ["Bod", "clobber"], "Kung Fooey", ["Bod", "clobber"], "Dodge Like Crazy", ["Bod", "dodge"], "Shoot Big Raygun", ["Bod", "shoot"], "Sneak", ["Bod", "sneak"], "Keep Your Balance", ["Bod", "balance"], "Figure Things Out", ["Smarts", "figure"], "Fixit", ["Smarts", "fix"], "Weird Science", ["Smarts", "fix"], "Remember Trivia", ["Smarts", "trivia"], "Know About Alien Stuff", ["Smarts", "trivia"], "Convince Anyone", ["Smarts", "convince"], "Whine & Wheedle", ["RWP", "parents"], "Sweet Talk Your Mom", ["RWP", "parents"], "Drive Like a Maniac", ["Driving", "drive"], "Flying Saucer Piloting", ["Driving", "drive"], "Get a Date", ["Cool", "date"], "Flirt Outrageously", ["Looks", "date"], "Dazzling Smile", ["Looks", "charm"], "Look Cool in Shades", ["Cool", "nerve"], "Party Hard", ["Cool", "party"], "Play Air Guitar", ["Cool", "party"]]);
  $M.KNACKS = KNACKS;
  CLIQUES = $d(["Jock", $d(["knacks", ["Clobbering", "Dodge Like Crazy", "Keep Your Balance", "Party Hard"], "gadgets", ["Hyperdimensional Hammer"], "items", $d(["soda", 2]), "traits", ["Competitive", "Hungry", "Loyal"], "desc", "Varsity everything. Good at hitting things and not being hit. Has a hammer from hyperspace for the hard cases."]), "Brain", $d(["knacks", ["Figure Things Out", "Weird Science", "Remember Trivia"], "gadgets", [], "items", $d(["bonk regenerator", 1]), "traits", ["Curious", "Absent-minded", "Know-it-all"], "desc", "Top of the class, bottom of the dodgeball rankings. Figures things out, invents things, remembers everything."]), "Gearhead", $d(["knacks", ["Fixit", "Drive Like a Maniac", "Weird Science"], "gadgets", [], "items", $d(["soopergloo", 1]), "traits", ["Reckless", "Greasy", "Stubborn"], "desc", "Lives in the auto shop. Can fix anything, open anything and drive anything, mostly into walls."]), "Prep", $d(["knacks", ["Get a Date", "Dazzling Smile", "Convince Anyone"], "gadgets", [], "items", $d(["timestop makeup", 1]), "traits", ["Stuck Up", "Smooth-talking", "Fashionable"], "desc", "Student council, perfect hair, everybody's phone number. Talks people into things."]), "Rebel", $d(["knacks", ["Sneak", "Look Cool in Shades", "Shoot Big Raygun"], "gadgets", ["Zap Gun"], "items", $d([]), "traits", ["Sarcastic", "Sneaky", "Rides Alone"], "desc", "Leather jacket, shades indoors, a zap gun nobody knows about. Never freaks out, never gets caught."]), "Surfer", $d(["knacks", ["Keep Your Balance", "Party Hard", "Look Cool in Shades", "Dodge Like Crazy"], "gadgets", [], "items", $d(["cosmo cake", 2]), "traits", ["Mellow", "Hungry", "Talks to the Ocean"], "desc", "Totally mellow. Hard to knock down, harder to impress. Knows everyone on the beach."]), "Band Geek", $d(["knacks", ["Play Air Guitar", "Remember Trivia", "Whine & Wheedle"], "gadgets", [], "items", $d(["popcorn grenade", 1]), "traits", ["Enthusiastic", "Loud", "Practical Joker"], "desc", "Marching band, jazz band, garage band. Gets on with parents (they think band is wholesome)."]), "Exchange Student", $d(["knacks", ["Know About Alien Stuff", "Flying Saucer Piloting", "Flirt Outrageously"], "gadgets", [], "items", $d(["pocket phone", 1]), "traits", ["Bewildered", "Trusting", "Will Eat Anything"], "desc", "Fresh off the saucer and crazy about Earth. Knows alien stuff, flies saucers, flirts with everything."])]);
  $M.CLIQUES = CLIQUES;
  ALIEN_TABLES = $d(["Getting Around", ["Nothing", "Fly", "Teleport", "Super Speed", "Telemove", "Bounce"], "Blasting", ["Nothing", "Zap", "Breathe Fire", "Monster Out", "Deep Freeze", "Bonk Drain"], "Body Stuff", ["Nothing", "Forcefield", "Shapechange", "Super Strength", "Talk to Aliens", "Telephone"], "Weird Stuff", ["Nothing", "Swap Shop", "Get Small", "Temporal Funk", "Nobody Home", "Three's a Crowd"], "Really Weird", ["Nothing", "Boy/Girl/Boy", "Nothing", "Read Minds", "Nothing", "Magical Girl"]]);
  $M.ALIEN_TABLES = ALIEN_TABLES;
  HUMAN_TABLE = $d([2, "Filthy Rich", 3, "Incredible Cute", 4, "Run Like Heck", 5, "Nothing", 6, "Nothing", 7, "Nothing", 8, "Nothing", 9, "Toughness", 10, "Lose It Completely", 11, "Lucky Break", 12, "Connections"]);
  $M.HUMAN_TABLE = HUMAN_TABLE;
  POWERS = $d(["Fly", "Fly over water, fences and rocks (C to take off or land). Getting Bonked in the air means falling down. Fast.", "Teleport", "Zip to any place you've been inside before.", "Super Speed", "Two squares for every step, always.", "Telemove", "Move things up to six squares away with your mind: pull them to you.", "Bounce", "Bounce off hard things unharmed: no pratfalls, no pits.", "Zap", "Throw two points of high-voltage Bonk at anything you can see.", "Breathe Fire", "A blast of fire, two Bonk to everything in a line of three squares.", "Monster Out", "Turn into a fifty-foot rubber monster with Super Strength for a while. Grown-ups hate this.", "Deep Freeze", "Freeze something solid for two turns (and one Bonk).", "Bonk Drain", "Drain two Bonk from something next to you, into you.", "Forcefield", "A bubble no Bonk gets through, for a few turns.", "Shapechange", "Turn into a potted plant (or anything). Monsters lose interest.", "Super Strength", "Clobbering does an extra Bonk; doors don't stand a chance.", "Talk to Aliens", "Talk to anything: rocks, dogs, monsters. Some of them only wanted someone to listen.", "Telephone", "Dial an imaginary phone and talk to anyone in the universe. Sometimes it's a wrong number.", "Swap Shop", "Swap bodies with someone for a while.", "Get Small", "Shrink to the size of a mouse: sneak anywhere, fit through anything.", "Temporal Funk", "Stop time for a few moments, once in a while.", "Nobody Home", "Nobody notices you, for a while.", "Three's a Crowd", "Two copies of you, who fight just like you.", "Boy/Girl/Boy", "Turn into the opposite-sex version of yourself. Your clothes don't always come along.", "Read Minds", "Hear what someone's thinking. Usually it's three things at once.", "Magical Girl", "Three wishes a day, granted by wrinkling your nose. Repercussions extra.", "Fake Out", "Tell any alien anything about Earth and be believed.", "Filthy Rich", "An unlimited supply of ready cash. Well, a lot.", "Incredible Cute", "Turn on the cute like a searchlight: monsters go 'awww', people say yes.", "Run Like Heck", "The fastest human around: two squares a step outdoors.", "Toughness", "Four extra Bonk.", "Lose It Completely", "At one Bonk left you go berserk: Super Strength, Super Speed and Toughness, for a few turns.", "Lucky Break", "Two extra on every Luck roll.", "Connections", "You know everyone who's anyone: discounts, favours, a guy who knows a guy."]);
  $M.POWERS = POWERS;
  ACTIVE_POWERS = ["Fly", "Teleport", "Telemove", "Zap", "Breathe Fire", "Monster Out", "Deep Freeze", "Bonk Drain", "Forcefield", "Shapechange", "Talk to Aliens", "Telephone", "Get Small", "Temporal Funk", "Nobody Home", "Three's a Crowd", "Boy/Girl/Boy", "Read Minds", "Magical Girl", "Incredible Cute"];
  $M.ACTIVE_POWERS = ACTIVE_POWERS;
  AIMED_POWERS = ["Zap", "Breathe Fire", "Deep Freeze", "Telemove", "Talk to Aliens", "Read Minds", "Bonk Drain"];
  $M.AIMED_POWERS = AIMED_POWERS;
  POWER_REST = $d(["Monster Out", 60, "Forcefield", 30, "Temporal Funk", 60, "Three's a Crowd", 60, "Nobody Home", 30, "Shapechange", 20, "Incredible Cute", 30]);
  $M.POWER_REST = POWER_REST;
  Gadget = namedtuple("Gadget", "bonk reach price knack note");
  $M.Gadget = Gadget;
  GADGETS = $d(["Fists", Gadget(1, 0, 0, "clobber", "clobbering"), "Hyperdimensional Hammer", Gadget(2, 0, 10, "clobber", "a giant plastic mallet from hyperspace"), "Zap Gun", Gadget(2, 8, 20, "shoot", "never runs out; loud"), "Goop Gun", Gadget(0, 6, 30, "shoot", "glues things down for three turns"), "Battle Bikini Blaster", Gadget(3, 8, 0, "shoot", "the HUGE gun that comes with the Cosmic Battle Bikini")]);
  $M.GADGETS = GADGETS;
  ITEMS = $d(["soda", ["a can of Fizz-O: +1 Bonk", 1], "burger", ["a Blaster Burger: +2 Bonk", 3], "cosmo cake", ["a Cosmo Cake, cream-filled: +1 Bonk", 1], "cookies", ["a tin of chocolate chip cookies, baked with love by a former bully: +1 Bonk", 0], "ice cream", ["a triple scoop: +2 Bonk and a better mood", 2], "bonk regenerator", ["a Bonk Regenerator Ray: +2 Bonk, three charges", 10], "popcorn grenade", ["a Hyperdimensional Popcorn Grenade: buries everything in sight in hot buttered popcorn", 10], "soopergloo", ["a can of Soopergloo: glues whatever's next to you to the floor", 2], "teleport doormat", ["a Teleport Doormat: step on it and you're home", 50], "instant hole", ["a can of Instant Hole: spray it and drop straight down a level", 10], "pocket phone", ["a Pocket Phone: call anyone in the universe", 25], "spring shoes", ["Spring Shoes: bounce like you had the power", 15], "rocket sneakers", ["Rocket Sneakers: as fast as a jetbike, an inch off the ground", 30], "boy/girl gun", ["a Boy/Girl Gun: one jolt, and you (or whoever you point it at) are the other one", 30], "timestop makeup", ["a Timestop Makeup Kit: Looks +1 (permanent until cold cream)", 10], "corsage", ["a corsage: for asking someone to the Formal", 5], "formalwear", ["formalwear, rented: you can't go to the Formal in that", 25], "battle bikini", ["a Cosmic Battle Bikini: 2 Bonk of armour and a HUGE gun", 100], "tokens", ["arcade tokens", 1], "janitor keys", ["the janitor's keys", 0], "dossier", ["a grey folder stamped SNORR", 0]]);
  $M.ITEMS = ITEMS;
  WORN = ["spring shoes", "rocket sneakers", "timestop makeup", "battle bikini", "formalwear"];
  $M.WORN = WORN;
  FOOD = $d(["soda", 1, "burger", 2, "cosmo cake", 1, "ice cream", 2, "cookies", 1]);
  $M.FOOD = FOOD;
  WHEELS = $d(["car", [2, "road"], "saucer", [2, "air"], "jetbike", [3, "ground"], "superdrive", [3, "air"], "board", [3, "surf"]]);
  $M.WHEELS = WHEELS;
  Monster = namedtuple("Monster", "name tile bonk bod dmg armour scare traits ranged hint");
  $M.Monster = Monster;
  MONSTERS = $d(["dustbunny", Monster("giant dust bunny", "dustbunny", 2, 2, 1, 0, 2, "fast erratic", null, "it's mostly lint and attitude"), "meat", Monster("cafeteria mystery meat", "meat", 4, 3, 1, 0, 4, "slow grab", null, "Tuesday's special, alive"), "hallbot", Monster("hall monitor robot", "hallbot", 4, 4, 1, 1, 3, "", [4, 1, "fires a detention ray"], "it wants to see your hall pass"), "sock", Monster("gym sock horror", "sock", 3, 3, 1, 0, 5, "slow", null, "three years in a locker"), "cart", Monster("runaway shopping cart", "cart", 3, 4, 1, 1, 1, "fast", null, "one wheel squeaks"), "mannequin", Monster("haunted mannequin", "mannequin", 4, 3, 1, 0, 4, "slow", null, "it moves when you aren't looking"), "securibot", Monster("mall securibot", "securibot", 5, 4, 1, 1, 3, "", [4, 1, "fires a stun ray"], "Have A Nice Day"), "goldfish", Monster("mutant goldfish", "goldfish", 3, 3, 1, 0, 3, "swim erratic", null, "someone flushed it, and it grew legs"), "gator", Monster("rubber sewer gator", "gator", 5, 4, 2, 0, 5, "grab rubbery swim", null, "squeaks when it bites"), "spacelice", Monster("Zorbian space louse", "spacelice", 1, 3, 1, 0, 2, "fast erratic", null, "itchy, and from space"), "gizmo", Monster("rogue saucer gizmo", "gizmo", 3, 4, 1, 1, 2, "", [4, 1, "zaps you"], "a kitchen appliance from Zorb"), "blob", Monster("gelatin blob", "blob", 6, 3, 1, 0, 5, "slow grab rubbery", null, "lime, with things in it"), "invader", Monster("pixel invader", "invader", 2, 3, 1, 0, 2, "erratic", [3, 1, "drops a pixel bomb"], "it moves left, then down, then right"), "glitch", Monster("glitch ghost", "glitch", 3, 4, 1, 0, 4, "fast erratic", null, "a bug in reality"), "ant", Monster("giant B-movie ant", "ant", 5, 4, 2, 1, 5, "grab", null, "THEM!, or one of them"), "drone", Monster("Snorrian drone", "drone", 4, 4, 1, 0, 2, "human alien", [4, 1, "fires a boredom ray"], "grey suit, grey tie, grey face"), "bully", Monster("school bully", "bully", 4, 4, 1, 0, 1, "human thief", null, "wants your lunch money"), "dog", Monster("yappy poodle", "dog", 2, 3, 1, 0, 1, "fast", null, "it has a bow in its hair"), "custodian", Monster("the Custodian 3000", "custodian", 9, 5, 2, 1, 4, "boss", [4, 1, "squirts floor polish"], "the robot janitor that cleans up kids"), "mannequeen", Monster("the Mannequin Queen", "mannequeen", 9, 5, 2, 0, 5, "boss", null, "she's wearing next season's look"), "gatorking", Monster("King Gator", "gatorking", 10, 5, 2, 1, 6, "boss grab rubbery swim", null, "the biggest rubber gator under California"), "zorgle", Monster("Zorgle, the ship's pet", "zorgle", 10, 4, 2, 0, 5, "boss slow grab rubbery", null, "a saucer's pet: part puppy, part pudding"), "pixeldragon", Monster("the Final Boss", "pixeldragon", 9, 5, 2, 0, 5, "boss", [5, 2, "breathes pixel fire"], "it's on the last level of everything"), "creature", Monster("the Creature from Row Z", "creature", 10, 5, 2, 1, 6, "boss grab", null, "it crawled off the screen in 1957"), "agent", Monster("the Snorrian agent", "agent", 8, 5, 2, 0, 3, "human alien", [4, 1, "fires a boredom ray"], "a grown-up, and grey all through"), "borelord", Monster("the Bore-Lord of Snorr", "borelord", 16, 6, 2, 1, 7, "boss alien freeze", [5, 2, "fires a mega-boredom ray"], "fifty feet of grey, Monstered Out, and it HATES dancing"), "frog", Monster("frog", "frog", 1, 1, 0, 0, 0, "erratic", null, "it rained frogs")]);
  $M.MONSTERS = MONSTERS;
  MALE = ["Brad", "Chad", "Dylan", "Eddie", "Jason", "Josh", "Kevin", "Kyle", "Matt", "Mike", "Ryan", "Scott", "Todd", "Trevor", "Tyler", "Zack", "Carlos", "Danny", "Hiro", "Marcus", "Raj", "Sean"];
  $M.MALE = MALE;
  FEMALE = ["Amber", "Ashley", "Becky", "Brandi", "Brittany", "Courtney", "Heather", "Jenny", "Kelly", "Kim", "Lisa", "Megan", "Nicole", "Stacy", "Tiffany", "Wendy", "Ana", "Keiko", "Maria", "Priya", "Tasha", "Yuki"];
  $M.FEMALE = FEMALE;
  ADULT_MALE = ["Bob", "Dave", "Frank", "Gary", "Howard", "Larry", "Ron", "Stan", "Walt", "Warren"];
  $M.ADULT_MALE = ADULT_MALE;
  ADULT_FEMALE = ["Barbara", "Carol", "Debbie", "Donna", "Gail", "Linda", "Marge", "Nancy", "Pam", "Sharon"];
  $M.ADULT_FEMALE = ADULT_FEMALE;
  SURNAMES = ["Alvarez", "Baker", "Chen", "Delgado", "Fischer", "Garcia", "Hanson", "Ito", "Jackson", "Kowalski", "Lee", "Martinez", "Murphy", "Nakamura", "O'Brien", "Patel", "Quinn", "Rossi", "Schmidt", "Sullivan", "Tanabe", "Vance", "Walsh", "Young"];
  $M.SURNAMES = SURNAMES;
  ALIEN_NAMES = ["Zorp", "Blix", "Qwee", "Vroon", "Glib", "Snerk", "Plotz", "Xyll", "Moob", "Tarq", "Yeeb", "Krell"];
  $M.ALIEN_NAMES = ALIEN_NAMES;
  ALIEN_WORLDS = ["Zorb", "Glorbia", "Nebulon IV", "the Crab Nebula", "Betelgeuse Minor", "the Seltzer Seas of Arcturus", "Planet Funk", "Rigel VII"];
  $M.ALIEN_WORLDS = ALIEN_WORLDS;
  GREETINGS = ["Hey.", "Hi!", "What's up?", "Yo.", "Oh, hi.", "Howdy.", "Like, hi.", "Greetings, Earthling! Or whatever."];
  $M.GREETINGS = GREETINGS;
  BYES = ["Later!", "See ya.", "Bye!", "Peace out.", "Don't be a stranger.", "Catch you on the flip side."];
  $M.BYES = BYES;
  HEALTH = ["Fine, thanks.", "Totally stoked.", "Bored. So bored.", "Can't complain. Well, I can, but I won't."];
  $M.HEALTH = HEALTH;
  JOBS = [["surfer", "Surfing. And waiting for waves. Mostly waiting.", $d(["wave", "The best waves are off the PIER, before school."])], ["skateboarder", "I skate. The mall cops hate me.", $d([])], ["jogger", "I run on the BOARDWALK every day. Gotta stay in shape.", $d(["boar", "The boardwalk's got the Snack Shack and the surf shop."])], ["mail carrier", "I deliver the mail. Ever tried delivering to a flying saucer?", $d([])], ["tourist", "I'm visiting from Ohio. Is it always this sunny?", $d([])], ["alien tourist", $fmt1("I am a tourist from %s! Your planet has CHEESEBURGERS!", "Glorbia"), $d(["chee", "On Glorbia we only have the paste. Grey paste. Every day.", "alien", true])], ["retiree", "I'm retired. I watch the kids and the aliens and I shake my head.", $d([])], ["pizza guy", "I deliver pizza. Thirty minutes or it's free, unless it's to a saucer.", $d([])], ["mall rat", "I'm at the MALL. Like, always.", $d(["mall", "Seaview Mall. East side. They've got everything."])], ["alien student", "I'm an exchange student! I'm learning Earth customs. Is it true you sing to your food?", $d(["alien", true])], ["gardener", "I keep the palm trees trimmed. They're taller every year.", $d([])], ["mom with stroller", "I'm walking the baby. He's teething.", $d([])]];
  $M.JOBS = JOBS;
  TIPS = ["Cutting class? The TRUANT officer checks the mall and the arcade first.", "Mrs. Rossi at Scoops gives extra sprinkles if you're polite.", "The library has every newspaper back to 1950. Look stuff up there.", "If your folks are mad, take out the trash. Works every time.", "Zeb at the saucer lot sells JETBIKES. Cheap. Mostly.", "Curfew's eleven on school nights. Don't push it.", "Gadget Galaxy at the mall sells zap guns. Legal ones, even.", "Burgers fix everything. Burger Blaster's on the coast road.", "The Formal's Saturday at eight, in the gym. Everyone's going. Everyone with a DATE, anyway.", "Tux & Tiara rents FORMALWEAR. You can't go to the Formal in that."];
  $M.TIPS = TIPS;
  SNORR_RUMOURS = ["There's men in grey suits around town at night. They don't blink.", "My mom says the Formal's a bad influence. Well, my mom and some grey guy she met at the P.T.A.", "Somebody painted over the mural at the beach. Grey. Just grey.", "Ever hear of SNORR? It's a planet. Fun's illegal there. Imagine.", "My dad saw a guy in a grey suit taking notes outside the gym.", "I heard someone wants the Formal cancelled. Someone important."];
  $M.SNORR_RUMOURS = SNORR_RUMOURS;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "......k..k......", ".....ss..ss....."], "A", ["...b........b...", "....b......b....", ".....bhhhhb.....", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "W", ["........b.......", ".......bbb......", ".......beb......", "........b.......", "........k.......", ".....kkkkkk.....", "....kkkkkkkk....", "...kkkcccckkk...", "...kkccccccckk..", "..kkkccwwccckk..", "..kkkcccccckkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "....kk....kk....", "...sss....sss...", "................"]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  { const $9 = "#e8b890", $10 = "#1a1a1a";
    SKIN = $9;
    EYE = $10;
  }
  $M.SKIN = SKIN;
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a4a8a", shoes = "#f0f0f0", skin = SKIN, tie = null, collar = null, antennae = null) => {
    return [shape, $d(["h", hair, "b", ($T(antennae) ? antennae : hair), "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes])];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "antennae"]);
  $M.person = person;
  PEOPLE = $d(["teen_m", $K(person, null, ["M", "#3a2a1a", "#e04848"], {pants: "#3a5aa8"}), "teen_f", $K(person, null, ["F", "#c88a3a", "#40b0c8"], {pants: "#d84890"}), "alien_m", $K(person, null, ["M", "#f060c0", "#a0e040"], {skin: "#d8c0f0", pants: "#5a3a8a"}), "alien_f", $K(person, null, ["F", "#40d0f0", "#f0a030"], {skin: "#d8c0f0", pants: "#2a6a6a"}), "nvnh_m", $K(person, null, ["A", "#2a6a2a", "#f0d040"], {skin: "#7ad070", antennae: "#2a6a2a", pants: "#4a2a6a"}), "nvnh_f", $K(person, null, ["A", "#2a6a6a", "#f05090"], {skin: "#70c0d8", antennae: "#2a6a6a", pants: "#3a3a8a"}), "weirdie", $K(person, null, ["W", "#a050e0", "#f0f040"], {skin: "#9070e0", antennae: "#c080ff", shoes: "#e04040"}), "weirdie_f", $K(person, null, ["W", "#f070b0", "#40e0e0"], {skin: "#e070b0", antennae: "#ff90d0", shoes: "#40a0f0"}), "kid", $K(person, null, ["M", "#6a4a2a", "#f0a030"], {pants: "#3a5aa8"}), "kid2", $K(person, null, ["M", "#1a1a1a", "#5aa0e0"], {pants: "#2a2a2a"}), "kid3", $K(person, null, ["M", "#d8b060", "#40c070"], {pants: "#c8a878", skin: "#c89068"}), "girl", $K(person, null, ["F", "#1a1a1a", "#f070b0"], {pants: "#4a4a9a"}), "girl2", $K(person, null, ["F", "#e0c060", "#a060e0"], {pants: "#2a8a8a"}), "girl3", $K(person, null, ["F", "#8a3a1a", "#f0e050"], {pants: "#e04848", skin: "#a87050"}), "jock", $K(person, null, ["M", "#4a2a1a", "#c02020"], {collar: "#f0f0f0", pants: "#c02020"}), "nerd", $K(person, null, ["M", "#3a2a1a", "#f0f0e0"], {tie: "#2a4a8a", pants: "#7a6a4a", shoes: "#3a2a1a"}), "surfer", $K(person, null, ["M", "#f0e060", "#40c0e0"], {pants: "#f08030", skin: "#d89060"}), "punk", $K(person, null, ["M", "#40e040", "#1a1a1a"], {pants: "#1a1a1a", shoes: "#1a1a1a"}), "exchange", $K(person, null, ["A", "#e0e0f0", "#f05050"], {skin: "#a0e0a0", antennae: "#f0f0f0", pants: "#5050f0"}), "teacher", $K(person, null, ["M", "#8a8a8a", "#a07850"], {tie: "#4a2a1a", pants: "#5a4a3a", shoes: "#2a1a0a"}), "teacher_f", $K(person, null, ["F", "#6a4a3a", "#8a5aa0"], {pants: "#6a5a8a", shoes: "#2a1a0a"}), "scientist", $K(person, null, ["F", "#f0f0f0", "#f8f8f8"], {tie: "#e04040", pants: "#4a4a6a", shoes: "#2a1a0a"}), "principal", $K(person, null, ["M", "#c8c8c8", "#2a2a4a"], {tie: "#c02020", collar: "#f0f0f0", pants: "#2a2a4a", shoes: "#1a1a1a"}), "janitor", $K(person, null, ["M", "#5a5a5a", "#5a7a5a"], {pants: "#5a7a5a", shoes: "#2a2a2a"}), "coach", $K(person, null, ["M", "#3a2a1a", "#808080"], {collar: "#c02020", pants: "#2a2a6a"}), "nurse", $K(person, null, ["F", "#f4f4f4", "#f4f4f4"], {pants: "#f4f4f4"}), "lunchlady", $K(person, null, ["F", "#f0f0f0", "#e0e0d0"], {pants: "#a0a0a0", shoes: "#2a2a2a"}), "cop", $K(person, null, ["M", "#1a2240", "#2a3a70"], {collar: "#c8a840", pants: "#1a2240", shoes: "#1a1a1a"}), "clerk", $K(person, null, ["M", "#6a4a2a", "#e04040"], {collar: "#f0f0f0", pants: "#2a2a2a", shoes: "#1a1a1a"}), "clerk_f", $K(person, null, ["F", "#c87a3a", "#40a060"], {pants: "#2a2a2a", shoes: "#1a1a1a"}), "suit", $K(person, null, ["M", "#4a3a2a", "#5a5a6a"], {tie: "#3a6aa0", collar: "#f0f0f0", pants: "#5a5a6a", shoes: "#1a1a1a"}), "suit_f", $K(person, null, ["F", "#3a2a1a", "#a03050"], {pants: "#3a3a4a", shoes: "#1a1a1a"}), "mom", $K(person, null, ["F", "#a06a3a", "#f0b0c0"], {pants: "#6a8ab0", shoes: "#f0f0f0"}), "dad", $K(person, null, ["M", "#6a5a4a", "#e0d0a0"], {collar: "#f0f0f0", tie: "#6a4a2a", pants: "#5a4a3a", shoes: "#3a2a1a"}), "oldsalt", $K(person, null, ["M", "#e0e0e0", "#2a3a6a"], {pants: "#3a3a3a", shoes: "#2a1a0a"}), "zeb", $K(person, null, ["A", "#f0a030", "#c8c8c8"], {skin: "#90a0f0", antennae: "#f0a030", pants: "#4a4a4a", shoes: "#2a2a2a"}), "merchant", $K(person, null, ["W", "#f0c040", "#4040e0"], {skin: "#40c080", antennae: "#f0f060", shoes: "#f0f0f0"}), "judge", $K(person, null, ["W", "#e0e0ff", "#f0d040"], {skin: "#c0a0ff", antennae: "#f0f0ff", shoes: "#f0d040"}), "drone", $K(person, null, ["M", "#6a6a6a", "#7a7a7a"], {tie: "#5a5a5a", collar: "#9a9a9a", pants: "#6a6a6a", skin: "#b8b8b8", shoes: "#4a4a4a"}), "agent", $K(person, null, ["M", "#4a4a4a", "#5a5a5a"], {tie: "#3a3a3a", collar: "#8a8a8a", pants: "#5a5a5a", skin: "#a0a0a0", shoes: "#2a2a2a"}), "bully", $K(person, null, ["M", "#1a1a1a", "#4a3020"], {pants: "#2a2a6a", shoes: "#1a1a1a"}), "sweetie", $K(person, null, ["F", "#1a1a1a", "#ffa8d0"], {pants: "#f070b0", shoes: "#ffffff", collar: "#ffffff"})]);
  $M.PEOPLE = PEOPLE;
  SWAP_TILES = $d([]);
  $M.SWAP_TILES = SWAP_TILES;
  for (const $11 of [["teen_m", "teen_f"], ["alien_m", "alien_f"], ["nvnh_m", "nvnh_f"], ["weirdie", "weirdie_f"], ["kid", "girl"], ["kid2", "girl2"], ["kid3", "girl3"], ["jock", "girl2"], ["nerd", "girl"], ["punk", "girl3"], ["surfer", "girl2"], ["teacher", "teacher_f"], ["suit", "suit_f"], ["clerk", "clerk_f"], ["dad", "mom"], ["principal", "suit_f"], ["coach", "teacher_f"], ["janitor", "lunchlady"], ["cop", "nurse"], ["oldsalt", "lunchlady"], ["zeb", "nvnh_f"], ["exchange", "nvnh_f"], ["drone", "suit_f"], ["agent", "suit_f"], ["scientist", "teacher"], ["bully", "girl3"]]) {
    const $12 = $u($11);
    _a = $12[0];
    _b = $12[1];
    SWAP_TILES.setdefault(_a, _b);
    SWAP_TILES.setdefault(_b, _a);
  }
  TOWNSFOLK_TILES = ["kid", "kid2", "kid3", "girl", "girl2", "girl3", "surfer", "suit", "suit_f", "mom", "dad", "oldsalt"];
  $M.TOWNSFOLK_TILES = TOWNSFOLK_TILES;
  TEEN_TILES = $d([["Human", "M"], "teen_m", ["Human", "F"], "teen_f", ["Near Human", "M"], "alien_m", ["Near Human", "F"], "alien_f", ["Not Very Near Human", "M"], "nvnh_m", ["Not Very Near Human", "F"], "nvnh_f", ["Real Weirdie", "M"], "weirdie", ["Real Weirdie", "F"], "weirdie_f"]);
  $M.TEEN_TILES = TEEN_TILES;
  ART = $d(["dustbunny", [$d(["g", "#b8b0a8", "G", "#8a847c", "e", "#1a1a1a", "p", "#f0a0b0"]), ["................", "................", "................", "....g......g....", "...ggg....ggg...", "...gpg....gpg...", "...ggGgggggGg...", "..gggggggggggg..", ".gggegggggeggggg", ".ggggggppggggggg", "gggggggggggggggG", "gGggggGggggGgggg", ".gggGgggggggGgg.", "..ggggggGggggg..", "....gg....gg....", "................"]], "meat", [$d(["m", "#a05a4a", "M", "#7a3a2a", "g", "#d0c080", "e", "#f0f0f0", "p", "#1a1a1a"]), ["................", "................", "................", "................", ".....mmmmmm.....", "...mmmmmmmmmm...", "..mmeemmmmeemm..", "..mmepmmmmepmm..", ".mmmmmmmmmmmmmm.", ".mMmmmgggggmmMm.", ".mmmmggggggmmmm.", "gmmmmmmmmmmmmmmg", "ggMmmmMmmmmMmmgg", ".gggggggggggggg.", "................", "................"]], "hallbot", [$d(["m", "#c0c8d0", "d", "#6a7480", "r", "#e02020", "y", "#f0e040", "b", "#2a2a3a"]), ["......dddd......", "......dyyd......", "....mmmmmmmm....", "....mrrmmrrm....", "....mmmmmmmm....", "....mbbbbbbm....", ".....mmmmmm.....", "...dmmmmmmmmd...", "..ddmyyyyyymdd..", "..d.mmmmmmmm.d..", "..d.mmmmmmmm.d..", ".....mmmmmm.....", ".....dd..dd.....", ".....dd..dd.....", "....bbbb.bbbb...", "................"]], "sock", [$d(["w", "#f0f0e0", "s", "#d0c890", "r", "#c02020", "g", "#8ac040", "e", "#1a1a1a"]), ["......g...g.....", ".....g..g...g...", "......wwwww.....", "......rrrrr.....", "......wwwww.....", "......rrrrr.....", "......wewew.....", "......wwwww.....", "......wwwww.....", "......wsws......", "......wwwww.....", "......wwwwwww...", "......wwwwwwww..", "......swwwwwww..", ".......sssssss..", "................"]], "cart", [$d(["m", "#a8b0b8", "d", "#5a6068", "r", "#e03030", "b", "#1a1a1a"]), ["................", "................", "................", "..d.............", "..dd............", "...dmmmmmmmmmmd.", "...dmdmdmdmdmdd.", "...dmmmmmmmmmmd.", "...dmdmdmdmdmdd.", "....dmmmmmmmmd..", "....rrrrrrrrrr..", ".....d......d...", "....ddddddddddd.", ".....bb....bb...", ".....bb....bb...", "................"]], "mannequin", [$d(["m", "#f0e0d0", "d", "#c0b0a0", "c", "#e05080", "C", "#a03060", "b", "#3a2a2a"]), ["......mmmm......", ".....mmmmmm.....", ".....mmmmmm.....", "......mmmm......", ".......mm.......", ".....cccccc.....", "....cccccccc....", "...m.cccccc.m...", "...m.cCCCCc.m...", "...m.cccccc.m...", ".....cccccc.....", ".....mm..mm.....", ".....mm..mm.....", ".....mm..mm.....", "......d..d......", "....bbbbbbbb...."]], "securibot", [$d(["m", "#3a4a6a", "d", "#1a2a4a", "y", "#f0d040", "r", "#40f0f0", "w", "#f0f0f0"]), ["................", ".....dddddd.....", "....dmmmmmmd....", "....mrrrrrrm....", "....mmmmmmmm....", "...dmmyyyymmd...", "..dmmmmmmmmmmd..", "..dmmwwmmmmmmd..", "..dmmwwmmmmmmd..", "..dmmmmmmmmmmd..", "...dmmmmmmmmd...", "....dddddddd....", "...dd......dd...", "..dd........dd..", "..d..........d..", "................"]], "goldfish", [$d(["o", "#f08020", "O", "#f0b040", "e", "#1a1a1a", "w", "#f0f0f0", "l", "#e0a070"]), ["................", "................", "................", "................", "......ooooo.....", "....ooOOOOOoo..o", "...owwoOOOOOooOo", "...oweoOOOOOOooo", "...oooOOOOOOooOo", "....oooooooooo.o", "......ooooo.....", "......l...l.....", ".....l...l......", "....ll..ll......", "................", "................"]], "gator", [$d(["g", "#40a050", "G", "#2a7a3a", "e", "#f0f040", "w", "#f0f0f0", "p", "#e06080"]), ["................", "................", "................", "................", "................", "......ge........", ".gggggggggg.....", "ggwgwgwgwgggGgg.", "pppppppppggGgggG", "ggwgwgwgwggGgggG", ".gggggggggGgggg.", "....gg..gg...gg.", "....g...g....g..", "................", "................", "................"]], "spacelice", [$d(["p", "#c040e0", "P", "#8020a0", "e", "#f0f040", "l", "#e0a0f0"]), ["................", "................", "................", "................", "................", "......l..l......", ".......ll.......", ".....pppppp.....", "....ppePPepp....", "...lppPPPPppl...", "..l.pppppppp.l..", "...lpPPPPPPpl...", "..l..pppppp..l..", "....l......l....", "................", "................"]], "gizmo", [$d(["m", "#e0e0e0", "d", "#909090", "r", "#f04040", "g", "#40f040", "b", "#2a2a2a"]), ["................", "................", ".......b........", "......bgb.......", ".......b........", "....dddddddd....", "...dmmmmmmmmd...", "...dmrmmmmgmd...", "...dmmmmmmmmd...", "...dmbbbbbbmd...", "...dmbmmmmbmd...", "...dmbbbbbbmd...", "...dmmmmmmmmd...", "....dddddddd....", "....b......b....", "................"]], "blob", [$d(["g", "#80e040", "G", "#a0f070", "d", "#5ab030", "e", "#1a1a1a", "x", "#e0d040", "f", "#c06030"]), ["................", "................", "................", "......gggg......", "....ggGGGggg....", "...gGGggggggg...", "..ggGgeggegggg..", "..gggggggggggg..", ".gggxggggggfggg.", ".gggggggggggggg.", ".ggggggfgggxggg.", "gggggggggggggggg", "gdggggggggggggdg", ".dddddddddddddd.", "................", "................"]], "invader", [$d(["g", "#40f060", "e", "#1a1a1a"]), ["................", "................", "................", "....g......g....", ".....g....g.....", "....gggggggg....", "...gg.gggg.gg...", "..gggggggggggg..", "..g.gggggggg.g..", "..g.g......g.g..", ".....gg..gg.....", "................", "................", "................", "................", "................"]], "glitch", [$d(["c", "#40f0f0", "m", "#f040f0", "w", "#f0f0f0", "k", "#1a1a2a"]), ["................", ".....cccccc.....", "....cmmcccccc...", "...ccwkccwkcc...", "...ccwwccwwccm..", "..mccccccccccc..", "...ccckkkkccc...", "...cccccccccc...", ".cccccmcccccc...", "...cccccccccccm.", "..cccccccccc....", "...ccmcc.cccc...", "..ccc..cc..ccc..", "...c....c....c..", "................", "................"]], "ant", [$d(["r", "#8a2a1a", "R", "#c04020", "e", "#f0f040", "l", "#5a1a0a"]), ["................", "................", "...l........l...", "....l......l....", ".....rrrrrr.....", "....rReRReRr....", "....rRRRRRRr....", "..l..rrrrrr..l..", "...l..rrrr..l...", "....lrrrrrrl....", "...lrRRRRRRrl...", "..l.rRRRRRRr.l..", ".l..rRRRRRRr..l.", ".....rrrrrr.....", "................", "................"]], "dog", [$d(["w", "#f0f0f0", "W", "#d8d8d8", "e", "#1a1a1a", "p", "#f070b0"]), ["................", "................", "................", "................", "................", "..........pww...", ".........wwwww..", ".........wwewwe.", "ww.......wwwww..", ".wwwwwwwwwwww...", "..wWwwwwwwwWw...", "..wwwwwwwwwww...", "..w.w.....w.w...", "..w.w.....w.w...", "..W.W.....W.W...", "................"]], "frog", [$d(["g", "#40c040", "G", "#2a8a2a", "e", "#f0f040", "k", "#1a1a1a"]), ["................", "................", "................", "................", "................", "................", "....ek....ek....", "....gggggggg....", "...gggggggggg...", "...ggGGGGGGgg...", "..gggggggggggg..", ".gg.gggggggg.gg.", ".g..g......g..g.", "................", "................", "................"]], "custodian", [$d(["m", "#a0a8b0", "d", "#5a6068", "y", "#f0c020", "r", "#f02020", "b", "#2a2a2a", "w", "#6ac0f0"]), ["....dddddddd....", "...dmmmmmmmmd...", "...dmrrmmrrmd...", "...dmmmmmmmmd...", "...dmbbbbbbmd..w", "....dddddddd..ww", "..yyyyyyyyyyy.w.", ".ymmmmmmmmmmmyb.", ".ymmyyyyyymmmyb.", ".ymmmmmmmmmmmyb.", ".yymmmmmmmmmyyb.", "...mmmmmmmmmm.b.", "...dd......dd.b.", "..dddd....dddd..", "..bbbb....bbbb..", "................"]], "mannequeen", [$d(["m", "#f0e0d0", "c", "#d02060", "C", "#900040", "y", "#f0d040", "b", "#1a1a1a"]), ["....y.y..y.y....", "....yyyyyyyy....", ".....mmmmmm.....", ".....mbmmbm.....", ".....mmmmmm.....", ".......mm.......", "...cccccccccc...", "..mcccCcCccccm..", "..m.cccccccc.m..", "..m.ccCCCCcc.m..", "...cccccccccc...", "..cccccccccccc..", ".cccccCcccCccccc", ".cccccccccccccc.", "....mm....mm....", "...bbb....bbb..."]], "gatorking", [$d(["g", "#30a040", "G", "#1a6a2a", "e", "#f0f040", "w", "#f0f0f0", "p", "#e06080", "y", "#f0d020"]), ["................", ".....y.y.y......", ".....yyyyy......", "......ge.ge.....", "..gggggggggggg..", "gggwgwgwgwggggGg", "pppppppppppggGgg", "pppppppppppGgggG", "gggwgwgwgwgggGgg", ".gggggggggGggggG", "..ggggggGgggggg.", "...gggggggggggg.", "....gg..gg..gg..", "....gg..gg..gg..", "................", "................"]], "zorgle", [$d(["p", "#f090c0", "P", "#d060a0", "e", "#1a1a1a", "w", "#f0f0f0", "t", "#f04070"]), ["................", "...pp......pp...", "..pPPp....pPPp..", "..pppppppppppp..", ".pppppppppppppp.", ".ppwwpppppwwppp.", ".ppwepppppweppp.", "pppppppppppppppp", "ppppppttttpppppp", "pPppppptttpppppP", "pPPppppppppppPPp", "ppPPPppppppPPPpp", ".ppppppppppppppp", "..pppp....pppp..", "................", "................"]], "pixeldragon", [$d(["r", "#e02020", "R", "#a01010", "y", "#f0e040", "w", "#f0f0f0", "k", "#1a1a1a"]), ["..r.r...........", "..rrrr..........", ".rrwkrr.........", ".rrrrrryy.......", "..rrrr..y.......", "...rr...rrr..r..", "...rrrrrrRrr.rr.", "..rrrRRrrrRrrrr.", ".rrRRRRrrrrRrr..", ".rrRRRRRrrrrr...", "..rrRRRRrrrr....", "...rrrrrrrr.....", "...rr...rr......", "..rrr..rrr......", "................", "................"]], "creature", [$d(["g", "#4a8a6a", "G", "#2a5a4a", "e", "#f0f040", "w", "#f0f0f0", "s", "#7ab090"]), ["....g......g....", "...gg......gg...", "...gggggggggg...", "..ggeggggggegg..", "..gggggggggggg..", "..gggwgwgwgggg..", "...gggggggggg...", ".ggsgggggggggsgg", "gg.sGGgggggGGs.g", "g..sgGGGGGGgs..g", "...sggggggggs...", "...gggggggggg...", "...gg.gGGg.gg...", "..ggg.g..g.ggg..", ".gggg......gggg.", "................"]], "borelord", [$d(["g", "#7a7a7a", "G", "#5a5a5a", "d", "#3a3a3a", "e", "#f04040", "t", "#2a2a2a", "w", "#a0a0a0"]), ["....gggggggg....", "...gGGGGGGGGg...", "...ggeeggeegg...", "...gggggggggg...", "...ggdddddddg...", "....gggggggg....", ".wwwwwwttwwwwww.", "gwwwwwwttwwwwwwg", "gGwwwwwttwwwwwGg", "g.wwwwwttwwwww.g", "g.wwwwwwwwwwww.g", "..wwwwwwwwwwww..", "..GGGGGGGGGGGG..", "..GGGG....GGGG..", "..GGGG....GGGG..", ".dddddd..dddddd."]], "monster", [$d(["g", "#f06030", "G", "#c04010", "e", "#f0f040", "w", "#f0f0f0", "s", "#f0c040"]), ["...s........s...", "...ss......ss...", "...gggggggggg...", "..ggegggggeggg..", "..gggggggggggg..", "..ggwwwwwwwwgg..", "...gggggggggg...", ".gggggggggggggg.", "gg.gGGGGGGGGg.gg", "g..gGGGGGGGGg..g", "...gggggggggg...", "...gggggggggg..s", "...ggg....ggg.ss", "..gggg....ggggs.", ".ggggg....ggggg.", "................"]], "plant", [$d(["g", "#3aa040", "G", "#2a7030", "p", "#c06030", "P", "#8a4020"]), ["................", "......g..g......", "....g.gg.g.g....", "...ggGggGgGgg...", "..gGgggGgggGgg..", "...gggGgGgggg...", "..gGggggggGgg...", "....gGgGggg.....", "......gGg.......", "....pppppppp....", "....pPpppppp....", ".....pppppp.....", ".....pppppp.....", ".....PPPPPP.....", "................", "................"]], "mouse", [$d(["g", "#a0a0a0", "p", "#f0a0b0", "e", "#1a1a1a"]), ["................", "................", "................", "................", "................", "................", "................", "................", ".......pp.......", "......pggp......", ".....gggegg.....", "....gggggggp....", "...gggggggg.....", "..p..g...g......", ".p..............", "................"]], "car", [$d(["r", "#e04040", "R", "#a02020", "w", "#a0d0f0", "b", "#1a1a1a", "y", "#f0e060", "g", "#c0c0c0"]), ["................", "................", "................", ".....rrrrrr.....", "....rwwwwwwr....", "...rwwwwwwwwr...", ".rrrrrrrrrrrrrr.", "yrRrrrrrrrrrrRry", "rrRrrrrrrrrrrRrr", "rrrrrrrrrrrrrrrr", "grrrrrrrrrrrrrrg", ".rbbbrrrrrrbbbr.", "..bgb......bgb..", "..bbb......bbb..", "................", "................"]], "saucer", [$d(["m", "#c0c8d0", "d", "#7a8088", "g", "#80e0f0", "y", "#f0e040", "r", "#f04040"]), ["................", "................", "................", "......gggg......", ".....gggggg.....", "....gggggggg....", "..mmmmmmmmmmmm..", ".mmmmmmmmmmmmmm.", "dmymmrmmymmrmmyd", ".dddddddddddddd.", "...dddddddddd...", "......y..y......", ".....y....y.....", "................", "................", "................"]], "jetbike", [$d(["r", "#4040e0", "R", "#2020a0", "m", "#c0c0c0", "f", "#f0a020", "y", "#f0f040", "b", "#1a1a1a"]), ["................", "................", "................", "................", "................", "..........m.....", "..........mm....", ".....rrrrrrrr...", "yf.rrRRRRRRrrr..", "fyrrrrrrrrrrrrm.", "yf.rrRRRRRRrr...", ".....rrrrrr.....", "....bb....bb....", "................", "................", "................"]], "pet", [$d(["o", "#e0a050", "w", "#f8f0e0", "e", "#1a1a1a", "p", "#f0a0b0", "a", "#80f080"]), ["................", "................", "................", "................", "................", "......a...a.....", ".......a.a......", "......ooooo.....", ".....oeoooeo....", ".....oooppoo....", "....owwwwwwwo...", "....owwwwwwwo...", ".....ooooooo....", ".....p.....p....", "................", "................"]], "hit", [$d(["r", "#ff3020", "y", "#ffe070", "w", "#ffffff"]), ["................", ".......y........", "..y....y....y...", "...y...y...y....", "....y.rrr.y.....", ".....rrwrr......", "..yyrrwwwrryy...", ".....rrwrr......", "....y.rrr.y.....", "...y...y...y....", "..y....y....y...", ".......y........", "................", "................", "................", "................"]], "bolt", [$d(["c", "#40f0f0", "w", "#f0ffff", "b", "#2060f0"]), ["................", "................", "................", "................", "................", "...........c....", "..c.......cwc...", ".cwc.....cwwwc..", "cwwwc...cwwbwwc.", ".cwwwc.cwwbbbwc.", "..cwwwcwwbbbbwc.", "...cwwwwbbbbwc..", "....cwwbbbbwc...", ".....cccccccc...", "................", "................"]], "goopshot", [$d(["g", "#f070d0", "w", "#ffc0f0"]), ["................", "................", "................", "................", "................", "......gggg......", ".....gwwggg.....", "....gwwggggg....", "....gggggggg....", "....gggggggg....", ".....gggggg.....", "......gggg......", "................", "................", "................", "................"]], "fire", [$d(["r", "#f04020", "y", "#f0e040", "o", "#f09020"]), ["................", "................", "......r.........", ".....rr...r.....", ".....ror.rr.....", "....roor.ror....", "...rooyorooor...", "...royyyoryor...", "..royyyyyyyyor..", "..royyyyyyyyor..", "..rooyyyyyyoor..", "...rooyyyyoor...", "....rroooorr....", "......rrrr......", "................", "................"]], "popcorn", [$d(["w", "#fff8e0", "y", "#f0e080", "o", "#e0c060"]), ["..ww...ww..w....", ".wyww.wwyw.ww.w.", "..ww.w.ww.wwyw..", ".w..wyw..w..ww..", "ww.w.ww.wyw.w.ww", "wyw.ww.w.ww.wyw.", ".w.wyw.wyw.w.w..", "..w.w.ww.w.wyw.w", ".wyw..wyw.w.w.wy", "ww.w.w.ww.wyw.w.", ".w.wyw.w.w.w..ww", "w.w.w.wyw.wyw.w.", ".wyw.w.w.w.w.wyw", "..w.wyw.wyw..w..", ".w.w.w.w.w.w.w..", "w.......w....w.."]], "note", [$d(["p", "#f8f4e0", "l", "#4060c0", "s", "#c0b890"]), ["................", "................", "................", "................", "....pppppppp....", "....pllllllp....", "....pppppppp....", "....pllllpps....", "....pppppppp....", "....plllllpp....", "....pppppppp....", "....sssssssp....", "................", "................", "................", "................"]], "shard", [$d(["c", "#c0f0ff", "w", "#ffffff", "m", "#f080f0", "y", "#f0f060"]), ["................", "................", ".......w........", "......wcw.......", ".....wccmw......", ".....cmccc......", "....wcccycw.....", "....cccmccc.....", "...wcycccmcw....", "....cccccyc.....", ".....cmccc......", "......ccw.......", ".......w........", "................", "................", "................"]], "snack", [$d(["r", "#e04040", "y", "#f0d060", "b", "#a06030", "g", "#40c040"]), ["................", "................", "................", "................", "................", "......bbbb......", ".....bybbyb.....", "....gggggggg....", "....rrrrrrrr....", "....yyyyyyyy....", "....bbbbbbbb....", ".....bbbbbb.....", "................", "................", "................", "................"]], "gadget", [$d(["m", "#c0c0d0", "d", "#606070", "r", "#f04040", "c", "#40f0f0"]), ["................", "................", "................", "................", "................", "....dddddd......", "...dmmmmmmdddd..", "...dmcmmmmmmmmc.", "...dmmmmmmdddd..", "...ddddrdd......", "......ddd.......", "......dd........", "................", "................", "................", "................"]], "cash", [$d(["g", "#5aa04a", "d", "#3a7a2a", "w", "#c8e8b0"]), ["................", "................", "................", "................", "................", "................", "...dddddddddd...", "...dggggggggd...", "...dgwwggwwgd...", "...dggggggggd...", "...dddddddddd...", "................", "................", "................", "................", "................"]], "tokens", [$d(["y", "#f0d040", "o", "#c0a020"]), ["................", "................", "................", "................", "................", "................", "................", "....yyyy........", "...yoooyy.yyyy..", "...yyyyy.yoooyy.", "....yyyy.yyyyyy.", "..........yyyy..", "................", "................", "................", "................"]], "trap", [$d(["y", "#f0e040", "b", "#a08020"]), ["................", "................", "................", "................", "................", "................", "................", "................", "......yy........", ".....yyyy.......", "....yyb.yy......", "...yy....yy.....", "..yy......yb....", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["note", "shard", "snack", "gadget", "cash", "tokens", "trap"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  GRASS = ["#4aa040", "#58b04a", "#3e9038", "#f0e060", "#f080a0"];
  $M.GRASS = GRASS;
  grass = (rng) => {
    let g;
    g = grid_of($get(GRASS, 0));
    speckle(g, rng, $slice(GRASS, 1, 3), 0.35);
    speckle(g, rng, $slice(GRASS, 3), 0.02);
    return g;
  };
  $M.grass = grass;
  sand = (rng) => {
    let g;
    g = grid_of("#e8d498");
    speckle(g, rng, ["#f0dca8", "#d8c488"], 0.3);
    return g;
  };
  $M.sand = sand;
  asphalt = (rng) => {
    let g;
    g = grid_of("#4a4a50");
    speckle(g, rng, ["#55555c", "#404046"], 0.3);
    return g;
  };
  $M.asphalt = asphalt;
  stucco = (rng, base) => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.06), shade(base, 0.94)], 0.3);
    return g;
  };
  $M.stucco = stucco;
  palm = (rng, under) => {
    let g, y, ang, x, a, k, dy, xi, yi;
    g = under(rng);
    for (let $13 = 5, $13e = 16; $13 < $13e; $13 += 1) {
      y = $13;
      x = (7 + Math.floor((15 - y) / 6));
      rect(g, x, y, (x + 1), y, ($modn(y, 2) ? "#8a6a3a" : "#a8844a"));
    }
    for (const $14 of [200, 235, 270, 305, 340, 160, 20]) {
      ang = $14;
      a = math.radians(ang);
      for (let $15 = 0, $15e = 7; $15 < $15e; $15 += 1) {
        k = $15;
        x = (8 + (math.cos(a) * k));
        y = ((4 + ((math.sin(a) * k) * 0.7)) + ((k * k) * 0.07));
        for (const $16 of [0, 1]) {
          dy = $16;
          { const $17 = Math.trunc($b.round(x)), $18 = (Math.trunc($b.round(y)) + dy);
            xi = $17;
            yi = $18;
          }
          if ((((0 <= xi) && (xi < 16)) && ((0 <= yi) && (yi < 16)))) {
            $set($get(g, yi), xi, ($T(dy) ? "#2a8a3a" : "#4ac05a"));
          }
        }
      }
    }
    disc(g, 8, 4.5, 1.3, "#6a4a2a");
    return g;
  };
  $M.palm = palm;
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, y, _, c, i, x0, k;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "lawn")) {
      g = grid_of("#50b048");
      for (let $19 = 0, $19e = 16; $19 < $19e; $19 += 4) {
        x = $19;
        rect(g, x, 0, (x + 1), 15, "#5ac052");
      }
      return g;
    }
    if ((name === "hill")) {
      g = grid_of("#c8a858");
      speckle(g, rng, ["#b89848", "#d8b868", "#8aa040"], 0.3);
      return g;
    }
    if ((name === "field")) {
      g = grid_of("#3a9a3a");
      for (let $20 = 0, $20e = 16; $20 < $20e; $20 += 8) {
        x = $20;
        rect(g, x, 0, x, 15, "#f0f0f0");
      }
      speckle(g, rng, ["#48a848"], 0.2);
      return g;
    }
    if ((name === "sand")) {
      return sand(rng);
    }
    if ((name === "path")) {
      g = grid_of("#c8c4b8");
      rect(g, 0, 7, 15, 7, "#a8a498");
      rect(g, 7, 0, 7, 15, "#a8a498");
      speckle(g, rng, ["#d0ccc0"], 0.1);
      return g;
    }
    if ((name === "street")) {
      g = asphalt(rng);
      rect(g, 6, 7, 9, 8, "#e0c040");
      return g;
    }
    if ((name === "lot")) {
      g = asphalt(rng);
      rect(g, 0, 0, 0, 7, "#e8e8e8");
      rect(g, 8, 0, 8, 7, "#e8e8e8");
      return g;
    }
    if ((name === "water" || name === "surf")) {
      g = grid_of("#2a70b0");
      speckle(g, rng, ["#2a64a0", "#3a80c0"], 0.3);
      for (let $21 = 2, $21e = 16; $21 < $21e; $21 += 5) {
        y = $21;
        x0 = $mod($add($mul(y, 3), $mul(frame, 4)), 16);
        for (let $22 = 0, $22e = 5; $22 < $22e; $22 += 1) {
          k = $22;
          $set($get(g, y), $modn((x0 + k), 16), "#70b0e0");
        }
      }
      if ((name === "surf")) {
        for (let $23 = 0, $23e = 16; $23 < $23e; $23 += 1) {
          y = $23;
          x = (12 + (($mod($add(y, $mul(frame, 3)), 6) < 3) ? 2 : 0));
          rect(g, x, y, 15, y, "#f0f8ff");
          rect(g, (x - 1), y, (x - 1), y, "#b0d8f0");
        }
      }
      return g;
    }
    if ((name === "boardwalk")) {
      return planks(rng, "#c09868", "#8a6a44");
    }
    if ((name === "pier")) {
      g = $K(planks, null, [rng, "#a88458", "#6a5034"], {vertical: true});
      rect(g, 0, 0, 0, 15, "#5a4028");
      rect(g, 15, 0, 15, 15, "#5a4028");
      return g;
    }
    if ((name === "rock")) {
      g = grid_of("#c8a858");
      disc(g, 7.5, 8.5, 6.5, "#8a8478", rng, 0.8);
      disc(g, 6, 7, 4, "#a8a294", rng, 0.6);
      disc(g, 5, 5.5, 1.5, "#c0bcb0");
      return g;
    }
    if ((name === "palm")) {
      return palm(rng, grass);
    }
    if ((name === "palm_sand")) {
      return palm(rng, sand);
    }
    if ((name === "palm_dense")) {
      g = grid_of("#1e5a24");
      for (let $24 = 0, $24e = 9; $24 < $24e; $24 += 1) {
        _ = $24;
        disc(g, rng.uniform(1, 14), rng.uniform(1, 14), rng.uniform(2, 3.5), rng.choice(["#2a8a3a", "#3aaa4a", "#226a2e"]), rng, 0.6);
      }
      return g;
    }
    if ((name === "hedge")) {
      g = grass(rng);
      rect(g, 0, 3, 15, 13, "#2a7a30");
      speckle_within(g, rng, "#2a7a30", ["#3a9a3a", "#1e5a24", "#f080a0"], 0.25);
      return g;
    }
    if ((name === "house" || name === "house2" || name === "house3")) {
      return roof(rng, $get($d(["house", "#e07a5a", "house2", "#5aa0c8", "house3", "#e0b85a"]), name));
    }
    if ((name === "bldg")) {
      return stucco(rng, "#f0e0c0");
    }
    if ((name === "bldg2")) {
      g = stucco(rng, "#a0c8e0");
      for (let $25 = 2, $25e = 16; $25 < $25e; $25 += 5) {
        y = $25;
        for (let $26 = 1, $26e = 16; $26 < $26e; $26 += 5) {
          x = $26;
          rect(g, x, y, (x + 2), (y + 2), "#3a6a9a");
        }
      }
      return g;
    }
    if ((name === "bldg3")) {
      return stone_blocks(rng, "#b8503a", "#8a3a2a", 4, 3);
    }
    if ((name === "mallwall")) {
      g = stucco(rng, "#f0c0d0");
      rect(g, 0, 11, 15, 12, "#40c0c0");
      return g;
    }
    if ((name === "door")) {
      g = stucco(rng, "#d8d0c0");
      rect(g, 3, 2, 12, 15, "#3a3a4a");
      rect(g, 4, 3, 11, 15, "#80c0e0");
      rect(g, 7, 3, 8, 15, "#3a3a4a");
      rect(g, 5, 4, 6, 6, "#c0e8f8");
      return g;
    }
    if ((name === "lamp")) {
      g = grass(rng);
      if ((frame === 0)) {
        disc(g, 7.5, 3, 4.5, mix($get(GRASS, 0), "#fff0a0", 0.35));
      }
      rect(g, 7, 4, 8, 15, "#5a5a60");
      rect(g, 4, 2, 11, 3, "#5a5a60");
      rect(g, 4, 4, 6, 4, ((frame === 0) ? "#fff0a0" : "#d8c880"));
      return g;
    }
    if ((name === "fence")) {
      g = grass(rng);
      rect(g, 0, 5, 15, 5, "#f0f0f0");
      rect(g, 0, 10, 15, 10, "#f0f0f0");
      for (let $27 = 1, $27e = 16; $27 < $27e; $27 += 4) {
        x = $27;
        rect(g, x, 3, (x + 1), 13, "#f0f0f0");
        rect(g, (x + 1), 3, (x + 1), 13, "#c8c8c8");
      }
      return g;
    }
    if ((name === "sign_n")) {
      g = grass(rng);
      rect(g, 7, 7, 8, 15, "#6a6a6a");
      rect(g, 1, 2, 14, 7, "#2a8a4a");
      rect(g, 2, 3, 13, 3, "#f0f0f0");
      rect(g, 2, 5, 10, 5, "#f0f0f0");
      return g;
    }
    if ((name === "drain")) {
      g = sand(rng);
      rect(g, 2, 3, 13, 12, "#3a3a3a");
      for (let $28 = 3, $28e = 13; $28 < $28e; $28 += 2) {
        x = $28;
        rect(g, x, 4, x, 11, "#7a7a7a");
      }
      if ((frame === 0)) {
        {
          const $29 = "#80ff60";
          $set($get(g, 7), 6, $29);
          $set($get(g, 8), 9, $29);
        }
      }
      return g;
    }
    if ((name === "crater")) {
      g = grid_of("#c8a858");
      disc(g, 7.5, 7.5, 7, "#7a6a4a", rng, 0.8);
      disc(g, 7.5, 7.5, 5, "#4a4030", rng, 0.6);
      return g;
    }
    if ((name === "wreck")) {
      g = grid_of("#4a4030");
      disc(g, 7.5, 8, 7, "#a0a8b0", rng, 0.4);
      disc(g, 7.5, 6, 4, "#70c8d8");
      rect(g, 1, 9, 14, 10, "#606870");
      {
        const $30 = ((frame === 0) ? "#f04040" : "#f0e040");
        $set($get(g, 9), 3, $30);
        $set($get(g, 9), 12, $30);
      }
      return g;
    }
    if ((name === "hatchway")) {
      g = grid_of("#4a4030");
      disc(g, 7.5, 8, 7, "#a0a8b0", rng, 0.4);
      rect(g, 4, 5, 11, 13, "#1a1a20");
      rect(g, 5, 6, 10, 12, ((frame === 0) ? "#40e0f0" : "#2090a0"));
      return g;
    }
    if ((name === "fountain")) {
      g = grid_of("#c8c4b8");
      disc(g, 7.5, 7.5, 7, "#a0a098");
      disc(g, 7.5, 7.5, 5.5, "#3a80c0");
      disc(g, 7.5, 7.5, 1.5, "#d0d0c8");
      if ((frame === 0)) {
        disc(g, 7.5, 4, 1.5, "#c0e8ff");
      } else {
        disc(g, 7.5, 3, 1.2, "#c0e8ff");
      }
      return g;
    }
    if ((name === "statue")) {
      g = draw_terrain("lawn");
      rect(g, 3, 11, 12, 15, "#a0a0a0");
      rect(g, 5, 3, 10, 10, "#f0c020");
      rect(g, 4, 1, 6, 3, "#f0c020");
      rect(g, 9, 1, 11, 3, "#f0c020");
      rect(g, 6, 5, 6, 5, "#1a1a1a");
      rect(g, 9, 5, 9, 5, "#1a1a1a");
      return g;
    }
    if ((name === "goalpost")) {
      g = draw_terrain("field");
      rect(g, 7, 4, 8, 15, "#f0e040");
      rect(g, 2, 4, 13, 5, "#f0e040");
      rect(g, 2, 0, 3, 4, "#f0e040");
      rect(g, 12, 0, 13, 4, "#f0e040");
      return g;
    }
    if ((name === "screen")) {
      g = grid_of("#f0f0f0");
      speckle(g, rng, ["#e0e0e0"], 0.2);
      if ((frame === 0)) {
        rect(g, 0, 14, 15, 15, "#6a6a6a");
      } else {
        disc(g, rng.uniform(3, 12), 8, 2.5, "#c8c8c8");
        rect(g, 0, 14, 15, 15, "#6a6a6a");
      }
      return g;
    }
    if ((name === "speaker")) {
      g = asphalt(rng);
      rect(g, 7, 6, 8, 15, "#6a6a6a");
      rect(g, 5, 2, 10, 6, "#3a3a3a");
      disc(g, 7.5, 4, 1.5, "#8a8a8a");
      return g;
    }
    if ((name === "saucer_lot")) {
      g = asphalt(rng);
      disc(g, 7.5, 9, 6.5, "#c0c8d0");
      disc(g, 7.5, 7, 3.5, "#80e0f0");
      rect(g, 1, 9, 14, 10, "#7a8088");
      rect(g, 5, 12, 10, 13, "#f04040");
      return g;
    }
    if ((name === "floor")) {
      return planks(rng, "#c09060", "#9a7048");
    }
    if ((name === "carpet")) {
      g = grid_of("#3a8a8a");
      for (let $31 = 0, $31e = 16; $31 < $31e; $31 += 1) {
        y = $31;
        for (let $32 = 0, $32e = 16; $32 < $32e; $32 += 1) {
          x = $32;
          if (($mod($add(x, y), 8) === 0)) {
            $set($get(g, y), x, "#f070b0");
          } else if (($mod($sub(x, y), 8) === 0)) {
            $set($get(g, y), x, "#f0e040");
          }
        }
      }
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#c05050");
      rect(g, 1, 1, 14, 14, "#e0a040");
      rect(g, 3, 3, 12, 12, "#c05050");
      return g;
    }
    if ((name === "tile")) {
      g = grid_of("#f0f0ec");
      for (let $33 = 0, $33e = 16; $33 < $33e; $33 += 1) {
        y = $33;
        for (let $34 = 0, $34e = 16; $34 < $34e; $34 += 1) {
          x = $34;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#e06080");
          }
        }
      }
      return g;
    }
    if ((name === "gymfloor")) {
      g = planks(rng, "#e0b070", "#c09050");
      rect(g, 0, 11, 15, 11, "#e04040");
      return g;
    }
    if ((name === "stage")) {
      g = planks(rng, "#8a5030", "#6a3a20");
      rect(g, 0, 0, 15, 1, "#a02040");
      return g;
    }
    if ((name === "wall")) {
      g = grid_of("#f0e8d0");
      rect(g, 0, 10, 15, 15, "#80b0c0");
      rect(g, 0, 10, 15, 10, "#5a8a9a");
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng);
    }
    if ((name === "rack")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 1, 3, 14, 3, "#8a8a8a");
      for (let $35 = 2, $35e = 14; $35 < $35e; $35 += 3) {
        x = $35;
        c = rng.choice(["#f070b0", "#40c0e0", "#f0e040", "#40c040", "#e04040", "#a060e0"]);
        rect(g, x, 4, (x + 2), 13, c);
      }
      return g;
    }
    if ((name === "counter")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 0, 9, 15, 15, "#e04848");
      rect(g, 0, 9, 15, 10, "#f0f0f0");
      return g;
    }
    if ((name === "bed")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 2, 1, 13, 15, "#6a4a2a");
      rect(g, 3, 2, 12, 14, "#f0f0f0");
      rect(g, 4, 3, 11, 5, "#ffffff");
      rect(g, 3, 8, 12, 14, "#40a0e0");
      rect(g, 3, 8, 12, 8, "#70c0f0");
      return g;
    }
    if ((name === "table")) {
      g = grid_of("#f0f0ec");
      rect(g, 2, 3, 13, 12, "#e04848");
      rect(g, 3, 4, 12, 11, "#f05858");
      rect(g, 5, 6, 7, 7, "#f0f0f0");
      return g;
    }
    if ((name === "desk")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 2, 4, 13, 10, "#d8b878");
      rect(g, 2, 4, 13, 4, "#a08048");
      rect(g, 3, 11, 3, 14, "#6a6a6a");
      rect(g, 12, 11, 12, 14, "#6a6a6a");
      return g;
    }
    if ((name === "locker")) {
      g = grid_of("#3a6ab0");
      for (const $36 of [0, 5, 10, 15]) {
        x = $36;
        rect(g, x, 0, x, 15, "#2a4a80");
      }
      for (const $37 of [2, 7, 12]) {
        x = $37;
        rect(g, x, 2, (x + 1), 2, "#1a2a50");
        rect(g, x, 4, (x + 1), 4, "#1a2a50");
        rect(g, (x + 1), 8, (x + 1), 9, "#c0c0c0");
      }
      return g;
    }
    if ((name === "case")) {
      g = grid_of("#f0f0ec");
      rect(g, 1, 2, 14, 13, "#8a8a8a");
      rect(g, 2, 3, 13, 12, "#b0e0f0");
      rect(g, 3, 4, 5, 4, "#f0ffff");
      rect(g, 6, 7, 9, 10, "#f0c020");
      return g;
    }
    if ((name === "cabinet")) {
      g = grid_of("#1a1a2a");
      rect(g, 2, 0, 13, 15, "#4040a0");
      rect(g, 3, 2, 12, 8, "#1a1a1a");
      c = $get(["#40f060", "#f04040", "#f0e040"], $mod(frame, 3));
      rect(g, 5, 4, 6, 5, c);
      rect(g, 9, 6, 10, 6, "#40f0f0");
      rect(g, 4, 10, 11, 11, "#c0c0c0");
      disc(g, 6, 10.5, 1, "#f04040");
      return g;
    }
    if ((name === "brokencab")) {
      g = grid_of("#1a1a2a");
      rect(g, 2, 0, 13, 15, "#3a3a6a");
      rect(g, 3, 2, 12, 8, "#1a1a1a");
      if ((frame === 0)) {
        for (let $38 = 2, $38e = 9; $38 < $38e; $38 += 2) {
          y = $38;
          rect(g, 3, y, 12, y, "#8a40f0");
        }
      }
      rect(g, 4, 10, 11, 11, "#8a8a8a");
      rect(g, 4, 13, 11, 13, "#f0e040");
      return g;
    }
    if ((name === "booth")) {
      g = grid_of("#f0f0ec");
      rect(g, 1, 1, 14, 14, "#e04848");
      rect(g, 3, 3, 12, 12, "#f0f0f0");
      return g;
    }
    if ((name === "disco")) {
      g = grid_of("#1a1a2a");
      disc(g, 7.5, 7.5, 6, "#c0c0d0");
      for (let $39 = 2, $39e = 14; $39 < $39e; $39 += 2) {
        y = $39;
        for (let $40 = 2, $40e = 14; $40 < $40e; $40 += 2) {
          x = $40;
          if ((((Math.pow((x - 7.5), 2) + Math.pow((y - 7.5), 2)) < 30) && ($mod($add($add(x, y), $mul(frame, 2)), 4) === 0))) {
            $set($get(g, y), x, rng.choice(["#f040f0", "#40f0f0", "#f0f040", "#ffffff"]));
          }
        }
      }
      return g;
    }
    if ((name === "disco_dark")) {
      g = grid_of("#1a1a2a");
      disc(g, 7.5, 7.5, 6, "#5a5a6a");
      for (let $41 = 2, $41e = 14; $41 < $41e; $41 += 3) {
        y = $41;
        rect(g, 3, y, 12, y, "#3a3a4a");
      }
      return g;
    }
    if ((name === "exit")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 3, 2, 12, 13, "#3a8a4a");
      rect(g, 4, 3, 11, 12, "#4aaa5a");
      return g;
    }
    if ((name === "hatch")) {
      g = grid_of("#f0f0ec");
      rect(g, 2, 2, 13, 13, "#5a5a60");
      rect(g, 3, 3, 12, 12, "#8a8a90");
      rect(g, 3, 7, 12, 8, "#f0d040");
      rect(g, 6, 5, 9, 10, "#3a3a40");
      return g;
    }
    if ((name === "window")) {
      g = grid_of("#f0e8d0");
      rect(g, 2, 1, 13, 9, "#6a4a2a");
      rect(g, 3, 2, 12, 8, "#a0d8f0");
      rect(g, 7, 2, 8, 8, "#6a4a2a");
      rect(g, 0, 10, 15, 15, "#80b0c0");
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#3a3a40");
      for (let $42 = 0, $42e = 5; $42 < $42e; $42 += 1) {
        i = $42;
        y = (1 + (i * 3));
        c = shade("#c8c0b0", ((name === "stairs_down") ? (1.0 - (i * 0.16)) : (0.4 + (i * 0.16))));
        rect(g, 2, y, 13, (y + 1), c);
      }
      return g;
    }
    if ((name === "dwall_boiler")) {
      g = stone_blocks(rng, "#7a7a78", "#5a5a58", 8, 5);
      rect(g, 0, 3, 15, 5, "#a05a3a");
      rect(g, 0, 3, 15, 3, "#c07a5a");
      rect(g, 0, 10, 15, 11, "#5a7a9a");
      return g;
    }
    if ((name === "dfloor_boiler")) {
      g = grid_of("#5a5a58");
      speckle(g, rng, ["#626260", "#525250"], 0.3);
      return g;
    }
    if ((name === "dwall_mall")) {
      g = grid_of("#c8c0b0");
      for (let $43 = 0, $43e = 16; $43 < $43e; $43 += 4) {
        y = $43;
        rect(g, 0, y, 15, y, "#a8a090");
      }
      for (let $44 = 0, $44e = 16; $44 < $44e; $44 += 8) {
        y = $44;
        for (let $45 = 0, $45e = 16; $45 < $45e; $45 += 8) {
          x = $45;
          rect(g, (x + ($T($mod(y, 8)) ? 4 : 0)), y, (x + ($T($mod(y, 8)) ? 4 : 0)), (y + 3), "#a8a090");
        }
      }
      return g;
    }
    if ((name === "dfloor_mall")) {
      g = grid_of("#d8d4cc");
      for (let $46 = 0, $46e = 16; $46 < $46e; $46 += 1) {
        y = $46;
        for (let $47 = 0, $47e = 16; $47 < $47e; $47 += 1) {
          x = $47;
          if ($modn((Math.floor(x / 8) + Math.floor(y / 8)), 2)) {
            $set($get(g, y), x, "#c8c4bc");
          }
        }
      }
      return g;
    }
    if ((name === "dwall_sewer")) {
      return stone_blocks(rng, "#6a4a3a", "#3a2a20", 4, 3);
    }
    if ((name === "dfloor_sewer")) {
      g = stone_blocks(rng, "#5a5a4a", "#3a3a30", 8, 8);
      speckle(g, rng, ["#6a8a3a"], 0.06);
      return g;
    }
    if ((name === "dwall_saucer")) {
      g = grid_of("#7a8890");
      for (let $48 = 0, $48e = 16; $48 < $48e; $48 += 8) {
        x = $48;
        rect(g, x, 0, x, 15, "#5a6870");
      }
      for (const $49 of [3, 12]) {
        y = $49;
        for (const $50 of [3, 11]) {
          x = $50;
          $set($get(g, y), x, "#c0c8d0");
        }
      }
      rect(g, 0, 7, 15, 7, "#40c0d0");
      return g;
    }
    if ((name === "dfloor_saucer")) {
      g = grid_of("#4a5058");
      for (let $51 = 0, $51e = 16; $51 < $51e; $51 += 3) {
        y = $51;
        rect(g, 0, y, 15, y, "#3a4048");
      }
      for (let $52 = 0, $52e = 16; $52 < $52e; $52 += 3) {
        x = $52;
        rect(g, x, 0, x, 15, "#3a4048");
      }
      return g;
    }
    if ((name === "dwall_arcade")) {
      g = grid_of("#1a1030");
      for (let $53 = 0, $53e = 16; $53 < $53e; $53 += 1) {
        i = $53;
        $set($get(g, i), i, "#f040f0");
        $set($get(g, i), (15 - i), "#40f0f0");
      }
      return g;
    }
    if ((name === "dfloor_arcade")) {
      g = grid_of("#100820");
      rect(g, 0, 0, 15, 0, "#5a20a0");
      rect(g, 0, 0, 0, 15, "#5a20a0");
      return g;
    }
    if ((name === "dwall_drivein")) {
      g = grid_of("#5a1a2a");
      for (let $54 = 0, $54e = 16; $54 < $54e; $54 += 3) {
        x = $54;
        rect(g, x, 0, x, 15, "#7a2a3a");
      }
      rect(g, 0, 13, 15, 15, "#3a1018");
      return g;
    }
    if ((name === "dfloor_drivein")) {
      g = grid_of("#2a2028");
      speckle(g, rng, ["#3a3038", "#f0e8c0"], 0.04);
      return g;
    }
    if ((name === "sludge")) {
      g = grid_of("#5a7a2a");
      speckle(g, rng, ["#6a8a3a", "#4a6a20"], 0.4);
      if ((frame === 0)) {
        disc(g, 5, 6, 1.2, "#8ab04a");
      } else {
        disc(g, 10, 9, 1.2, "#8ab04a");
      }
      return g;
    }
    if ((name === "steam")) {
      g = grid_of("#5a5a58");
      rect(g, 3, 3, 12, 12, "#3a3a38");
      for (let $55 = 4, $55e = 12; $55 < $55e; $55 += 2) {
        x = $55;
        rect(g, x, 4, x, 11, "#6a6a68");
      }
      if ((frame === 0)) {
        disc(g, 7, 6, 3.5, "#e8e8e8", rng, 0.8);
      } else {
        disc(g, 9, 4, 3, "#c8c8c8", rng, 0.8);
      }
      return g;
    }
    if ((name === "zapfloor")) {
      g = grid_of("#4a5058");
      c = ((frame === 0) ? "#f0f060" : "#60f0f0");
      x = 2;
      for (let $56 = 0, $56e = 16; $56 < $56e; $56 += 1) {
        y = $56;
        x = $max2(1, $min2(14, $add(x, rng.choice([-1, 1]))));
        $set($get(g, y), x, c);
      }
      return g;
    }
    if ((name === "glitch")) {
      g = grid_of("#100820");
      for (let $57 = 0, $57e = 16; $57 < $57e; $57 += 1) {
        y = $57;
        if (($mod($add(y, frame), 3) === 0)) {
          rect(g, rng.randrange(8), y, rng.randrange(8, 16), y, rng.choice(["#f040f0", "#40f0f0", "#40f060"]));
        }
      }
      return g;
    }
    if ((name === "goo")) {
      g = grid_of("#2a2028");
      disc(g, 7.5, 8, 6, "#f070d0", rng, 0.8);
      disc(g, 6, 6, 2, "#ffc0f0");
      return g;
    }
    if ((name === "rubble")) {
      g = grid_of("#5a5a58");
      for (let $58 = 0, $58e = 5; $58 < $58e; $58 += 1) {
        _ = $58;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(1, 2.2), rng.choice(["#8a8a88", "#6a6a68"]));
      }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#5a5a60");
      rect(g, 1, 1, 14, 15, "#c04030");
      rect(g, 2, 2, 13, 15, "#e05040");
      rect(g, 3, 5, 12, 7, "#f0f0f0");
      rect(g, 4, 6, 11, 6, "#c04030");
      rect(g, 10, 10, 11, 11, "#f0d040");
      return g;
    }
    if ((name === "crate")) {
      g = grid_of("#4a4a48");
      rect(g, 2, 3, 13, 13, "#c8a070");
      rect(g, 2, 3, 13, 4, "#a88050");
      rect(g, 7, 3, 8, 13, "#e0c060");
      return g;
    }
    if ((name === "crate_open")) {
      g = grid_of("#4a4a48");
      rect(g, 2, 5, 13, 13, "#a88050");
      rect(g, 3, 6, 12, 12, "#5a4028");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = ["grass", "lawn", "hill", "field", "sand", "path", "street", "lot", "water", "surf", "boardwalk", "pier", "rock", "palm", "palm_sand", "palm_dense", "hedge", "house", "house2", "house3", "bldg", "bldg2", "bldg3", "mallwall", "door", "lamp", "fence", "sign_n", "drain", "crater", "wreck", "hatchway", "fountain", "statue", "goalpost", "screen", "speaker", "saucer_lot", "floor", "carpet", "rug", "tile", "gymfloor", "stage", "wall", "shelf", "rack", "counter", "bed", "table", "desk", "locker", "case", "cabinet", "brokencab", "booth", "disco", "disco_dark", "exit", "hatch", "window", "stairs_down", "stairs_up", "dwall_boiler", "dfloor_boiler", "dwall_mall", "dfloor_mall", "dwall_sewer", "dfloor_sewer", "dwall_saucer", "dfloor_saucer", "dwall_arcade", "dfloor_arcade", "dwall_drivein", "dfloor_drivein", "sludge", "steam", "zapfloor", "glitch", "goo", "rubble", "gate", "crate", "crate_open"];
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["water", "surf", "lamp", "drain", "wreck", "hatchway", "fountain", "screen", "cabinet", "brokencab", "disco", "sludge", "steam", "zapfloor", "glitch"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px;
    tiles = $d([]);
    for (const $59 of TERRAIN) {
      name = $59;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $60 of PEOPLE.items()) {
      const $61 = $u($60);
      name = $61[0];
      const $62 = $u($61[1]);
      shape = $62[0];
      pal = $62[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $63 of ART.items()) {
      const $64 = $u($63);
      name = $64[0];
      const $65 = $u($64[1]);
      pal = $65[0];
      rows = $65[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "bolt", "goopshot", "fire", "popcorn"]), FLOOR_ITEMS);
    for (const $66 of sprites.items()) {
      const $67 = $u($66);
      name = $67[0];
      px = $67[1];
      $set(tiles, name, px);
      SPRITES.add(name);
      if ($in(name, still)) {
        continue;
      }
      $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  { const $68 = 84, $69 = 60;
    CITY_W = $68;
    CITY_H = $69;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  STREET_X = [18, 28, 38, 48, 58, 68, 78];
  $M.STREET_X = STREET_X;
  STREET_Y = [6, 14, 22, 30, 38, 46, 54];
  $M.STREET_Y = STREET_Y;
  PIER_Y = [33, 34];
  $M.PIER_Y = PIER_Y;
  DRAIN = [13, 44];
  $M.DRAIN = DRAIN;
  SAUCER = [41, 2];
  $M.SAUCER = SAUCER;
  LOOKOUT = [11, 3];
  $M.LOOKOUT = LOOKOUT;
  CAMPUS = [29, 15, 47, 29];
  $M.CAMPUS = CAMPUS;
  MALL_LOT = [49, 31, 67, 37];
  $M.MALL_LOT = MALL_LOT;
  DRIVEIN = [69, 31, 77, 45];
  $M.DRIVEIN = DRIVEIN;
  SCREEN_Y = 32;
  $M.SCREEN_Y = SCREEN_Y;
  SITES = $d(["burger", ["Burger Blaster", "burger", [0, 0, "L"], "bldg"], "arcade", ["Galaxy Arcade", "arcade", [0, 0, "R"], "bldg2"], "library", ["the Marigold Bay Public Library", "library", [1, 0, null], "bldg"], "cityhall", ["City Hall", "cityhall", [2, 0, null], "bldg"], "florist", ["Petal Pushers Florist", "florist", [3, 0, "L"], "bldg"], "scoops", ["Scoops Ice Cream", "scoops", [3, 0, "R"], "bldg2"], "videostore", ["Rewind Video", "videostore", [4, 0, "L"], "bldg2"], "zeb", ["Zeb's Pre-Owned Saucers", "zeb", [4, 0, "R"], "bldg2"], "surfshop", ["Totally Tubular Surf Shop", "surfshop", [0, 3, "L"], "bldg2"], "home", ["your house", "home", [1, 4, "L"], "house2"]]);
  $M.SITES = SITES;
  BIG_SITES = $d(["school", ["Marigold Bay High", "school", [38, 19]], "gym", ["the gym", "gym", [33, 28]], "mall", ["Seaview Mall", "mall", [58, 36]], "booth", ["the Starlite Drive-In", "booth", [73, 44]]]);
  $M.BIG_SITES = BIG_SITES;
  PARK = [3, 2];
  $M.PARK = PARK;
  EDGE_ROADS = $d(["n", "The coast highway north, to San Francisco and points weird.", "s", "The coast highway south, to Los Angeles.", "e", "The road east, into the desert, past the place the Air Force says isn't there.", "w", "The Pacific Ocean. Next stop, Hawaii."]);
  $M.EDGE_ROADS = EDGE_ROADS;
  block_rect = (i, j, half = null) => {
    let x0, x1, y0, y1;
    { const $70 = ($get(STREET_X, i) + 1), $71 = ($get(STREET_X, (i + 1)) - 1);
      x0 = $70;
      x1 = $71;
    }
    { const $72 = ($get(STREET_Y, j) + 1), $73 = ($get(STREET_Y, (j + 1)) - 1);
      y0 = $72;
      y1 = $73;
    }
    if ((half === "L")) {
      x1 = (x0 + 3);
    } else if ((half === "R")) {
      x0 = (x0 + 5);
    }
    return [x0, y0, x1, y1];
  };
  $M.block_rect = block_rect;
  coast = (y) => {
    return (7 + $b.round((1.2 * math.sin((y / 5.0)))));
  };
  $M.coast = coast;
  district = (x, y) => {
    if ($le(x, coast(y))) {
      return "the Pacific Ocean";
    }
    if ((($le($get(PIER_Y, 0), y) && $le(y, $get(PIER_Y, 1))) && (x <= 14))) {
      return "the pier";
    }
    if ((x < 15)) {
      return "the beach";
    }
    if ((x < 18)) {
      return "the boardwalk";
    }
    if ((y < 6)) {
      return ((x < 30) ? "Lover's Point" : "the hills");
    }
    if ((($le($get(CAMPUS, 0), x) && $le(x, $get(CAMPUS, 2))) && ($le($get(CAMPUS, 1), y) && $le(y, $get(CAMPUS, 3))))) {
      return "Marigold Bay High";
    }
    if ((($le($get(MALL_LOT, 0), x) && $le(x, $get(MALL_LOT, 2))) && ($le($get(MALL_LOT, 1), y) && $le(y, $get(MALL_LOT, 3))))) {
      return "the Seaview Mall";
    }
    if ((($le($get(DRIVEIN, 0), x) && $le(x, $get(DRIVEIN, 2))) && ($le($get(DRIVEIN, 1), y) && $le(y, $get(DRIVEIN, 3))))) {
      return "the Starlite Drive-In";
    }
    if ((x > 78)) {
      return "the edge of the desert";
    }
    if ((y < 15)) {
      return "downtown";
    }
    return ((x < 48) ? "Sunset Heights" : "Palm Grove");
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, y, x, area, used, blocks, i, j, cx0, cy0, cx1, cy1, mx0, my0, mx1, my1, dx0, dy0, dx1, dy1, sid, name, kind, half, look, door, x0, y0, x1, y1, c, hy, sx, sy, edge, hx, cells, r;
    rng = random.Random("marigold-1997");
    { const $74 = CITY_W, $75 = CITY_H;
      W = $74;
      H = $75;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $77 = 0, $77e = H; $77 < $77e; $77 += 1) {
        _ = $77;
        $r.push($mul(["grass"], W));
      }
      return $r;
    })();
    for (let $78 = 0, $78e = H; $78 < $78e; $78 += 1) {
      y = $78;
      c = coast(y);
      for (let $79 = 0, $79e = W; $79 < $79e; $79 += 1) {
        x = $79;
        if ($lt(x, c)) {
          $set($get(g, y), x, "water");
        } else if ($eq(x, c)) {
          $set($get(g, y), x, "surf");
        } else if ((x < 15)) {
          $set($get(g, y), x, ((rng.random() < 0.03) ? "palm_sand" : "sand"));
        } else if ((x < 17)) {
          $set($get(g, y), x, (((7 <= y) && (y <= 56)) ? "boardwalk" : "sand"));
        } else if ((x === 17)) {
          $set($get(g, y), x, (($mod(y, 3) === 0) ? "palm" : "grass"));
        } else if (((y < 6) || (x > 78))) {
          r = rng.random();
          $set($get(g, y), x, ((r < 0.06) ? "rock" : ((r < 0.1) ? "palm" : "hill")));
        }
      }
    }
    for (let $80 = 0, $80e = 6; $80 < $80e; $80 += 1) {
      y = $80;
      for (let $81 = (coast(y) + 1), $81e = 17; $81 < $81e; $81 += 1) {
        x = $81;
        $set($get(g, y), x, ((rng.random() < 0.3) ? "rock" : "hill"));
      }
    }
    $set($get(g, $get(LOOKOUT, 1)), $get(LOOKOUT, 0), "hill");
    $set($get(g, ($get(LOOKOUT, 1) + 1)), $get(LOOKOUT, 0), "hill");
    for (let $82 = (coast($get(PIER_Y, 0)) - 5), $82e = 15; $82 < $82e; $82 += 1) {
      x = $82;
      for (const $83 of PIER_Y) {
        y = $83;
        if ((x >= 0)) {
          $set($get(g, y), x, "pier");
        }
      }
    }
    for (const $84 of STREET_Y) {
      y = $84;
      for (let $85 = $get(STREET_X, 0), $85e = ($get(STREET_X, -1) + 1); $85 < $85e; $85 += 1) {
        x = $85;
        $set($get(g, y), x, "street");
      }
    }
    for (const $86 of STREET_X) {
      x = $86;
      for (let $87 = $get(STREET_Y, 0), $87e = ($get(STREET_Y, -1) + 1); $87 < $87e; $87 += 1) {
        y = $87;
        $set($get(g, y), x, "street");
      }
    }
    for (let $88 = 0, $88e = H; $88 < $88e; $88 += 1) {
      y = $88;
      $set($get(g, y), $get(STREET_X, 0), "street");
    }
    for (let $89 = $get(STREET_X, -1), $89e = W; $89 < $89e; $89 += 1) {
      x = $89;
      $set($get(g, 30), x, "street");
    }
    for (let $90 = $get(STREET_Y, 0), $90e = 0; $90 > $90e; $90 += -1) {
      y = $90;
      $set($get(g, y), 38, "path");
    }
    for (const $91 of [8, 22, 40, 52]) {
      y = $91;
      for (let $92 = 15, $92e = 18; $92 < $92e; $92 += 1) {
        x = $92;
        $set($get(g, y), x, ((x === 17) ? "path" : $get($get(g, y), x)));
      }
    }
    area = $K(Area, null, ["city", ["city"], g, "Marigold Bay"], {edge: "hill"});
    used = new $S();
    blocks = (() => {
      const $r = [];
      let i, j;
      for (let $94 = 0, $94e = 6; $94 < $94e; $94 += 1) {
        i = $94;
        for (let $95 = 0, $95e = 6; $95 < $95e; $95 += 1) {
          j = $95;
          $r.push([i, j]);
        }
      }
      return $r;
    })();
    for (const $96 of blocks) {
      const $97 = $u($96);
      i = $97[0];
      j = $97[1];
      {
        const $98 = block_rect(i, j);
        const $99 = $u($98);
        x0 = $99[0];
        y0 = $99[1];
        x1 = $99[2];
        y1 = $99[3];
      }
      $set($get(g, y0), x0, "lamp");
    }
    {
      const $100 = CAMPUS;
      const $101 = $u($100);
      cx0 = $101[0];
      cy0 = $101[1];
      cx1 = $101[2];
      cy1 = $101[3];
    }
    for (let $102 = cy0, $102e = (cy1 + 1); $102 < $102e; $102 += 1) {
      y = $102;
      for (let $103 = cx0, $103e = (cx1 + 1); $103 < $103e; $103 += 1) {
        x = $103;
        $set($get(g, y), x, "lawn");
        used.add([x, y]);
      }
    }
    for (let $104 = cx0, $104e = (cx1 + 1); $104 < $104e; $104 += 1) {
      x = $104;
      {
        const $105 = "path";
        $set($get(g, 20), x, $105);
        $set($get(g, 29), x, $105);
      }
    }
    for (let $106 = cy0, $106e = (cy1 + 1); $106 < $106e; $106 += 1) {
      y = $106;
      $set($get(g, y), 38, "path");
    }
    for (let $107 = 16, $107e = 20; $107 < $107e; $107 += 1) {
      y = $107;
      for (let $108 = 30, $108e = 47; $108 < $108e; $108 += 1) {
        x = $108;
        $set($get(g, y), x, "bldg3");
      }
    }
    for (let $109 = 24, $109e = 29; $109 < $109e; $109 += 1) {
      y = $109;
      for (let $110 = 30, $110e = 36; $110 < $110e; $110 += 1) {
        x = $110;
        $set($get(g, y), x, "bldg3");
      }
    }
    for (let $111 = 23, $111e = 29; $111 < $111e; $111 += 1) {
      y = $111;
      for (let $112 = 40, $112e = 47; $112 < $112e; $112 += 1) {
        x = $112;
        $set($get(g, y), x, "field");
      }
    }
    {
      const $113 = "goalpost";
      $set($get(g, 23), 43, $113);
      $set($get(g, 28), 43, $113);
    }
    $set($get(g, 22), 34, "statue");
    $set(area.labels, [34, 22], "the statue of Marvin the Marigold Bay Marlin");
    {
      const $114 = MALL_LOT;
      const $115 = $u($114);
      mx0 = $115[0];
      my0 = $115[1];
      mx1 = $115[2];
      my1 = $115[3];
    }
    for (let $116 = my0, $116e = (my1 + 1); $116 < $116e; $116 += 1) {
      y = $116;
      for (let $117 = mx0, $117e = (mx1 + 1); $117 < $117e; $117 += 1) {
        x = $117;
        $set($get(g, y), x, "lot");
        used.add([x, y]);
      }
    }
    for (let $118 = 32, $118e = 37; $118 < $118e; $118 += 1) {
      y = $118;
      for (let $119 = 50, $119e = 67; $119 < $119e; $119 += 1) {
        x = $119;
        $set($get(g, y), x, "mallwall");
      }
    }
    {
      const $120 = DRIVEIN;
      const $121 = $u($120);
      dx0 = $121[0];
      dy0 = $121[1];
      dx1 = $121[2];
      dy1 = $121[3];
    }
    for (let $122 = dy0, $122e = (dy1 + 1); $122 < $122e; $122 += 1) {
      y = $122;
      for (let $123 = dx0, $123e = (dx1 + 1); $123 < $123e; $123 += 1) {
        x = $123;
        $set($get(g, y), x, "lot");
        used.add([x, y]);
      }
    }
    for (let $124 = (dx0 + 1), $124e = dx1; $124 < $124e; $124 += 1) {
      x = $124;
      $set($get(g, SCREEN_Y), x, "screen");
    }
    for (let $125 = (SCREEN_Y + 3), $125e = 41; $125 < $125e; $125 += 3) {
      y = $125;
      for (let $126 = (dx0 + 1), $126e = dx1; $126 < $126e; $126 += 3) {
        x = $126;
        $set($get(g, y), x, "speaker");
      }
    }
    for (let $127 = 42, $127e = 45; $127 < $127e; $127 += 1) {
      y = $127;
      for (let $128 = 71, $128e = 76; $128 < $128e; $128 += 1) {
        x = $128;
        $set($get(g, y), x, "bldg2");
      }
    }
    for (const $129 of SITES.items()) {
      const $130 = $u($129);
      sid = $130[0];
      const $131 = $u($130[1]);
      name = $131[0];
      kind = $131[1];
      const $132 = $u($131[2]);
      i = $132[0];
      j = $132[1];
      half = $132[2];
      look = $131[3];
      {
        const $133 = block_rect(i, j, half);
        const $134 = $u($133);
        x0 = $134[0];
        y0 = $134[1];
        x1 = $134[2];
        y1 = $134[3];
      }
      for (let $135 = (y0 + 1), $135e = (y1 + 1); $135 < $135e; $135 += 1) {
        y = $135;
        for (let $136 = x0, $136e = (x1 + 1); $136 < $136e; $136 += 1) {
          x = $136;
          $set($get(g, y), x, look);
        }
      }
      door = [Math.floor(($add(x0, x1) + 1) / 2), y1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, ((sid !== "home") ? name : $fmt1("the %s house", $get(world, "family"))));
      for (let $137 = y0, $137e = (y1 + 1); $137 < $137e; $137 += 1) {
        y = $137;
        for (let $138 = x0, $138e = (x1 + 1); $138 < $138e; $138 += 1) {
          x = $138;
          used.add([x, y]);
        }
      }
    }
    for (const $139 of BIG_SITES.items()) {
      const $140 = $u($139);
      sid = $140[0];
      const $141 = $u($140[1]);
      name = $141[0];
      kind = $141[1];
      door = $141[2];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
    }
    {
      const $142 = block_rect(...PARK);
      const $143 = $u($142);
      x0 = $143[0];
      y0 = $143[1];
      x1 = $143[2];
      y1 = $143[3];
    }
    for (let $144 = y0, $144e = (y1 + 1); $144 < $144e; $144 += 1) {
      y = $144;
      for (let $145 = x0, $145e = (x1 + 1); $145 < $145e; $145 += 1) {
        x = $145;
        edge = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
        $set($get(g, y), x, (($T(edge) && ($mod($add(x, y), 3) === 0)) ? "palm" : "lawn"));
        used.add([x, y]);
      }
    }
    $set($get(g, Math.floor($add(y0, y1) / 2)), Math.floor($add(x0, x1) / 2), "fountain");
    $set(area.labels, [Math.floor($add(x0, x1) / 2), Math.floor($add(y0, y1) / 2)], "Marigold Park");
    {
      const $146 = block_rect(4, 0, "R");
      const $147 = $u($146);
      x0 = $147[0];
      y0 = $147[1];
      x1 = $147[2];
      y1 = $147[3];
    }
    for (let $148 = (x0 - 1), $148e = (x1 + 2); $148 < $148e; $148 += 1) {
      x = $148;
      if (!$in($get($get(g, y0), x), ["lamp", "door"])) {
        $set($get(g, y0), x, "saucer_lot");
      }
    }
    for (const $149 of blocks) {
      const $150 = $u($149);
      i = $150[0];
      j = $150[1];
      {
        const $151 = block_rect(i, j);
        const $152 = $u($151);
        x0 = $152[0];
        y0 = $152[1];
        x1 = $152[2];
        y1 = $152[3];
      }
      for (let $153 = y0, $153e = (y1 + 1); $153 < $153e; $153 += 1) {
        y = $153;
        for (let $154 = x0, $154e = (x1 + 1); $154 < $154e; $154 += 1) {
          x = $154;
          if (($in([x, y], used) || $in($get($get(g, y), x), ["lamp", "saucer_lot"]))) {
            continue;
          }
          $set($get(g, y), x, ((rng.random() < 0.1) ? "palm" : "grass"));
        }
      }
      for (let $155 = (y0 + 1), $155e = y1; $155 < $155e; $155 += 3) {
        hy = $155;
        for (let $156 = x0, $156e = (x1 - 1); $156 < $156e; $156 += 4) {
          hx = $156;
          if ((rng.random() > 0.85)) {
            continue;
          }
          cells = (($157) => {
            const $r = [];
            let y, x;
            for (const $158 of $157) {
              y = $158;
              for (const $159 of [hx, (hx + 1), (hx + 2)]) {
                x = $159;
                if (!(($le(y, y1) && $le(x, x1)))) continue;
                $r.push([x, y]);
              }
            }
            return $r;
          })([hy, (hy + 1)]);
          if ((($160) => {
            let c;
            for (const $161 of $160) {
              c = $161;
              if (($in(c, used) || $in($get($get(g, $get(c, 1)), $get(c, 0)), ["lamp", "saucer_lot"]))) return true;
            }
            return false;
          })(cells)) {
            continue;
          }
          look = rng.choice(["house", "house2", "house3"]);
          for (const $162 of cells) {
            const $163 = $u($162);
            x = $163[0];
            y = $163[1];
            $set($get(g, y), x, look);
          }
        }
      }
    }
    {
      const $164 = "sign_n";
      $set($get(g, 0), 19, $164);
      $set($get(g, (H - 1)), 19, $164);
      $set($get(g, 29), (W - 1), $164);
    }
    area.signs = $d([[19, 0], "n", [19, (H - 1)], "s", [(W - 1), 29], "e"]);
    $set($get(g, $get(DRAIN, 1)), $get(DRAIN, 0), "drain");
    $set(area.links, DRAIN, ["lead", "sewer"]);
    $set(area.labels, DRAIN, "a storm drain");
    $set(area.labels, LOOKOUT, "Lover's Point");
    if (($in("found:saucer", flags) || $in("known:saucer", flags))) {
      {
        const $165 = SAUCER;
        const $166 = $u($165);
        sx = $166[0];
        sy = $166[1];
      }
      for (let $167 = (sy - 1), $167e = (sy + 2); $167 < $167e; $167 += 1) {
        y = $167;
        for (let $168 = (sx - 1), $168e = (sx + 2); $168 < $168e; $168 += 1) {
          x = $168;
          $set($get(g, y), x, "crater");
        }
      }
      {
        const $169 = "wreck";
        $set($get(g, sy), (sx - 1), $169);
        $set($get(g, sy), (sx + 1), $169);
      }
      $set($get(g, sy), sx, "hatchway");
    }
    $set(area.links, SAUCER, ["lead", "saucer"]);
    $set(area.labels, SAUCER, "a crashed flying saucer");
    area.start = [($get(STREET_X, 1) + 4), $get(STREET_Y, 5)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["burger", ["tile", ["WWWWWWWWWWWWW", "W.....1.....W", "WCCCCCCCCC..W", "W...........W", "WO.2O...O.3OW", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "cook", "2", "jockkid", "3", "patron"])], "arcade", ["carpet", ["WWWWWWWWWWWWW", "WA.A.A.A.Z..W", "W...........W", "WA.......2..W", "W.....CCCC..W", "WA......1...W", "WWWWWW+WWWWWW"], $d(["1", "arcademgr", "2", "rebelkid"])], "library", ["carpet", ["WWWWWWWWWWWWWWW", "WSSSSSS.SSSSSSW", "W.............W", "WSSSSSS.SSSSSSW", "W.............W", "W.T..T.2..CC..W", "W..........1..W", "WWWWWWW+WWWWWWW"], $d(["1", "librarian", "2", "brainkid"])], "cityhall", ["rug", ["WWWWWWWWWWWWW", "W..S..1..S..W", "W....DDD....W", "W...........W", "W.CCC...2...W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "mayor", "2", "townclerk"])], "florist", ["tile", ["WWWWWWWWW", "WSS.1.SSW", "W.CCCCC.W", "W.......W", "WWWW+WWWW"], $d(["1", "florist"])], "scoops", ["tile", ["WWWWWWWWW", "W...1...W", "WXCCCCCXW", "W.......W", "WO..2..OW", "WWWW+WWWW"], $d(["1", "scooper", "2", "patron2"])], "videostore", ["carpet", ["WWWWWWWWW", "WSS.1.SSW", "W..CCC..W", "WS.....SW", "WS.....SW", "WWWW+WWWW"], $d(["1", "videoclerk"])], "zeb", ["floor", ["WWWWWWWWW", "WS..1..SW", "W.CCCCC.W", "W.......W", "WWWW+WWWW"], $d(["1", "zeb"])], "surfshop", ["floor", ["WWWWWWWWW", "WRR.1.RRW", "W.CCCCC.W", "WR.....RW", "WWWW+WWWW"], $d(["1", "surfdude"])], "home", ["carpet", ["WWWWWWWWWWWWWWW", "WB..S.NW..CC.1W", "W.....3W......W", "WWW.WWWW.T.T..W", "W.............W", "W.O..2...O....W", "WWWWWWW+WWWWWWW"], $d(["1", "mom", "2", "dad", "3", "sibling"])], "school", ["tile", ["WWWWWWWWWWWWWWWWWWWWWWWWWWW", "WLLLLLLLLLLLLLLLLLLLLLLLLLW", "W.........................W", "W.DDD.DDD.W.SSXS.W.C...H..W", "W.........W...4..W.C.6....W", "W.DDD.DDD.W.T.T..W.WWWWWWWW", "W....1....W......W........W", "WWWWW.WWWWWWW.WWWWWW.WWWW.W", "W.........................W", "W.CCCCC.W..T..T..W..B..B..W", "W...3...W....2...W...5....W", "W.TT.TT.W..T..T..WS.......W", "W.......W.....7..W........W", "WWWWWWWWWWWWW+WWWWWWWWWWWWW"], $d(["1", "exchangekid", "2", "principal", "3", "lunchlady", "4", "fizzwick", "5", "nurse", "6", "janitor", "7", "vp"])], "gym", ["gymfloor", ["WWWWWWWWWWWWWWWWW", "W===============W", "W.......M.......W", "W...............W", "W.......3.......W", "W...............W", "W..1.........2..W", "WTTTT.......TTTTW", "WWWWWWWW+WWWWWWWW"], $d(["1", "coach", "2", "prepkid", "3", "cheer"])], "mall", ["tile", ["WWWWWWWWWWWWWWWWWWWWWWWW", "WSSXS.W.RRRRR.W.CCCCC.HW", "W..1..W...2...W...3....W", "WCCCC.W.CCCC..W.T.T.T..W", "W.....W.......W....8...W", "WWW.WWWWW.WWWWWWWW.WWW.W", "W..........4...........W", "W....5......T....6.....W", "W.......7..............W", "WWWWWWWWWWWW+WWWWWWWWWWW"], $d(["1", "gizmo", "2", "tailor", "3", "foodcourt", "4", "mallmgr", "5", "mallrat", "6", "prepkid2", "7", "patron3", "8", "mallcop"])], "booth", ["floor", ["WWWWWWWWW", "WT.1..H.W", "W.......W", "WS.T.T.SW", "WWWW+WWWW"], $d(["1", "projectionist"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "S", "shelf", "C", "counter", "T", "table", "B", "bed", "X", "case", "D", "desk", "L", "locker", "A", "cabinet", "Z", "brokencab", "R", "rack", "O", "booth", "M", "disco_dark", "N", "window", "=", "stage", "H", "hatch", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  HATCH_LEADS = $d(["school", "boiler", "mall", "mall", "booth", "drivein", "arcade", "arcade"]);
  $M.HATCH_LEADS = HATCH_LEADS;
  RESEARCH_SITES = $d(["library", 1, "videostore", 0]);
  $M.RESEARCH_SITES = RESEARCH_SITES;
  make_interior = (world, sid) => {
    let floor, rows, cast, g, spots, y, row, area, role, x, name, kind, _, line, ch, t;
    if ($in(sid, SITES)) {
      {
        const $170 = $get(SITES, sid);
        const $171 = $u($170);
        name = $171[0];
        kind = $171[1];
        _ = $171[2];
        _ = $171[3];
      }
    } else {
      {
        const $172 = $get(BIG_SITES, sid);
        const $173 = $u($172);
        name = $173[0];
        kind = $173[1];
        _ = $173[2];
      }
    }
    {
      const $174 = $get(ROOMS, kind);
      const $175 = $u($174);
      floor = $175[0];
      rows = $175[1];
      cast = $175[2];
    }
    { const $176 = [], $177 = $d([]);
      g = $176;
      spots = $177;
    }
    { let $178n = 0; for (const $178 of rows) {
      y = $178n++;
      row = $178;
      line = [];
      { let $179n = 0; for (const $179 of row) {
        x = $179n++;
        ch = $179;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    if ((sid === "home")) {
      name = $fmt1("the %s house", $get(world, "family"));
    }
    area = $K(Area, null, ["inside", ["bld", sid], g, name], {edge: null});
    area.site = sid;
    { let $180n = 0; for (const $180 of g) {
      y = $180n++;
      row = $180;
      { let $181n = 0; for (const $181 of row) {
        x = $181n++;
        t = $181;
        if ((t === "exit")) {
          area.start = [x, (y - 1)];
        } else if ((t === "hatch" || t === "brokencab")) {
          $set(area.links, [x, y], ["lead", $get(HATCH_LEADS, sid)]);
        }
      } }
    } }
    for (const $182 of spots.items()) {
      const $183 = $u($182);
      role = $183[0];
      const $184 = $u($183[1]);
      x = $184[0];
      y = $184[1];
      if ($in(role, $get(world, "people"))) {
        $n.append(area.mobs, make_person(world, role, x, y));
      }
    }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["fizzwick", ["scientist", "F", "Dr.", "the science teacher", false], "principal", ["principal", null, "Principal", "the principal", false], "vp", ["suit", null, "Mr.", "the vice principal", false], "janitor", ["janitor", "M", "Mr.", "the janitor", false], "coach", ["coach", null, "Coach", "the gym coach", false], "nurse", ["nurse", "F", "Nurse", "the school nurse", false], "lunchlady", ["lunchlady", "F", "Mrs.", "the lunch lady", false], "cheer", ["girl2", "F", "", "the head cheerleader", false], "jockkid", ["jock", null, "", "the quarterback", false], "brainkid", ["nerd", null, "", "the class brain", false], "prepkid", ["girl", null, "", "the student council president", false], "exchangekid", ["exchange", null, "", "an exchange student from {world}", true], "rebelkid", ["punk", null, "", "the new kid in the leather jacket", false], "librarian", ["teacher_f", null, "Mrs.", "the librarian", false], "mayor", ["suit", null, "Mayor", "the mayor", false], "townclerk", ["clerk_f", null, "", "the town clerk", false], "mallmgr", ["suit", null, "Mr.", "the mall manager", false], "mallcop", ["cop", "M", "Officer", "the mall cop", false], "gizmo", ["merchant", null, "", "the Gadget Galaxy salesbeing", true], "tailor", ["clerk_f", null, "", "the Tux & Tiara clerk", false], "foodcourt", ["clerk", null, "", "the Cosmo Cakes cook", false], "mallrat", ["kid2", null, "", "a mall rat", false], "prepkid2", ["girl3", null, "", "a shopper", false], "patron", ["kid3", null, "", "a kid with a milkshake", false], "patron2", ["girl", null, "", "a kid with a cone", false], "patron3", ["mom", "F", "", "a shopper with bags", false], "cook", ["clerk", null, "", "the fry cook", false], "arcademgr", ["kid2", null, "", "the arcade manager", false], "florist", ["clerk_f", null, "", "the florist", false], "scooper", ["clerk_f", "F", "Mrs.", "the ice cream lady", false], "videoclerk", ["kid3", null, "", "the video store clerk", false], "zeb", ["zeb", "M", "", "Zeb, the saucer dealer", true], "surfdude", ["surfer", "M", "", "the surf shop guy", false], "projectionist", ["dad", "M", "Mr.", "the projectionist", false], "mom", ["mom", "F", "", "your mom", false], "dad", ["dad", "M", "", "your dad", false], "sibling", ["kid", null, "", "your little {sib}", false], "fisherman", ["oldsalt", "M", "", "an old fisherman", false], "lifeguard", ["surfer", null, "", "the lifeguard", false], "snack", ["girl3", "F", "", "the Snack Shack girl", false]]);
  $M.ROLES = ROLES;
  AGENT_ROLES = ["vp", "coach", "librarian", "mayor", "mallmgr", "principal"];
  $M.AGENT_ROLES = AGENT_ROLES;
  DATE_ROLES = ["jockkid", "brainkid", "prepkid", "exchangekid", "rebelkid", "cheer"];
  $M.DATE_ROLES = DATE_ROLES;
  SHOPS = $d(["cook", "burger", "arcademgr", "tokens", "florist", "flowers", "scooper", "icecream", "gizmo", "gadgets", "tailor", "formal", "foodcourt", "cakes", "zeb", "wheels", "surfdude", "surf", "snack", "snacks", "nurse", "nurse", "lunchlady", "lunch", "mom", "home"]);
  $M.SHOPS = SHOPS;
  CLOSES = new $S(["flowers", "icecream", "gadgets", "formal", "cakes", "wheels", "surf", "snacks", "nurse", "lunch"]);
  $M.CLOSES = CLOSES;
  DATE_INFO = $d(["jockkid", $d(["likes", "burger", "joke", ["Is a mole an animal? Coach says it's a unit. A unit of WHAT?", "I studied! I made flash cards! ...They're of plays.", "Good news: I passed the chem quiz. Bad news: it was a different class's quiz."], "formal", ["a tux with the letterman jacket over it", "a gown with the letterman jacket over it"], "arrive", "I wore the jacket. I always wear the jacket. It's lucky.", "later", "passed chemistry, barely, and still says it was your flash cards"]), "brainkid", $d(["likes", "library", "joke", ["The Vegan Science Academy sent me a brochure. It's in a language that's just smells.", "I calculated the odds of this going well. I'm not telling you. They're good, though.", "I've decided: M.I.T. AND the Crab Nebula. I'll commute."], "formal", ["a bow tie and a calculator-watch cummerbund", "a gown with a periodic-table sash"], "arrive", "Statistically this is the best night of my life. I've checked. Twice.", "later", "got into M.I.T. and the Crab Nebula, and commutes"]), "prepkid", $d(["likes", "scoops", "joke", ["I've made a seating chart for the Formal. You're at table one. Table one is me.", "The committee meeting ran three hours. We voted on napkins. Twice.", "I have a clipboard for my clipboards now."], "formal", ["a white dinner jacket with a STUDENT COUNCIL pin", "a ballgown with a STUDENT COUNCIL sash"], "arrive", "Everything's running exactly on time. Except my heart. That's running fast.", "later", "ran for mayor at nineteen, and won"]), "exchangekid", $d(["likes", "drivein", "joke", ["On Earth one 'goes Dutch'. I have prepared to become Dutch.", "Your 'brain freeze'. I thought it was a weapon. I am still not sure.", "I have learned your custom of holding hands. I have also learned that I have too many."], "formal", ["something from {world} that glows faintly", "something from {world} that glows faintly"], "arrive", "On {world} we wear this for weddings, funerals and dances. Mostly dances.", "later", "went home to {world}, where Earth dancing is now a craze"]), "rebelkid", $d(["likes", "arcade", "joke", ["This isn't a date. It's two people being somewhere. Together. ...Okay. It's a date.", "The jacket's real. The leather's fake. Tell anyone and you're dead.", "I don't smile. It's a muscle thing. ...Shut up."], "formal", ["a black tux with the leather jacket over it", "a black dress with the leather jacket over it"], "arrive", "Don't make it a thing. ...You look really good.", "later", "still doesn't do clubs, and started a band, which is a club"]), "cheer", $d(["likes", "boardwalk", "joke", ["Gimme a D! Gimme an A! Gimme a... T? Is that how you spell date?", "I've got a cheer for every occasion. This one's for ice cream. It's mostly screaming.", "Pom-poms are great. They're also great napkins. Don't tell Coach."], "formal", ["a tux in the school colours", "a sequined gown in the school colours"], "arrive", "Gimme an F! Gimme an O! ...I forgot the rest. You look AMAZING!", "later", "leads the cheer squad at the Galactic Games"]), "sweetie", $d(["likes", "scoops", "joke", ["I made cookies for the occasion. The occasion is that it's a day.", "Someone asked for their lunch money back today. I gave them double. And a cookie.", "I used to give swirlies. Now I give hugs. It's the same move, really, only nicer."], "formal", ["a pink tux", "a pink gown with a cookie corsage"], "arrive", "You came! I mean, of course you came. You're my DATE.", "later", "opened a bakery called Second Chances, where the cookies are free if you were ever mean to anybody"])]);
  $M.DATE_INFO = DATE_INFO;
  OUTINGS = $d(["scoops", ["Ice cream at Scoops", 3, "You share a banana split at Scoops. The ice cream lady gives you two spoons and a wink.", "You both reach for the cherry. The banana split ends up on the floor. The ice cream lady sighs.", [11, 21]], "burger", ["Burgers at Burger Blaster", 4, "A basket of Blaster Fries and two shakes. You steal fries off each other's side and pretend you didn't.", "The fry cook gets your order wrong four times. You get a fish sandwich. Neither of you ordered fish.", [10, 22]], "arcade", ["Games at the Galaxy Arcade", 2, "Air hockey, then skee-ball, then the claw machine, which for once gives up the stuffed alien.", "You lose every game, including one that was broken. A ten-year-old laughs at you.", [10, 22]], "drivein", ["A movie at the Starlite Drive-In", 5, "ATTACK OF THE FIFTY-FOOT PROM QUEEN, on the big screen, with the stars out above it. Nobody watches much of the movie.", "The speaker on the window only plays a radio station from Fresno. You watch the whole movie to polka.", [19, 24]], "boardwalk", ["A walk on the boardwalk", 0, "You walk the boardwalk while the sun goes down. A seagull steals nothing. It's perfect.", "A seagull steals your date's hat. You chase it the length of the pier. The seagull wins.", [7, 22]], "library", ["Studying at the library", 0, "You study together in the stacks, and pass notes, and the librarian pretends not to notice.", "SHHHHH! The librarian throws you both out for giggling. Worth it.", [9, 20]]]);
  $M.OUTINGS = OUTINGS;
  JUDGE_WANTS = ["A conga line! On Glorbia we conga to greet the dawn. Show me an Earth conga!", "Earth snacks! I have heard of your Cosmo Cake. Bring me food from your planet.", "A dance from your world! The famous one. The... 'Robot'?"];
  $M.JUDGE_WANTS = JUDGE_WANTS;
  SUPERLATIVES = [["zaps", 3, "Most Likely To Have Changed Everyone in Town (Twice)"], ["self_zaps", 2, "Most Likely To Answer to Either Name"], ["bonks", 10, "Most Likely To Bonk First and Ask Questions Later"], ["truant", 2, "Most Likely To Be Somewhere Else"], ["class", 4, "Most Likely To Actually Graduate"], ["detention", 1, "Most Likely To Know the Janitor by Name"], ["outings", 3, "Cutest Couple"], ["chores", 3, "Most Likely To Take Out the Trash Without Being Asked"], ["research", 3, "Most Likely To Have Overdue Library Books"], ["errands", 3, "Most Helpful"], ["cats", 2, "Most Likely To Be Followed Home by a Space Hamster"], ["freakouts", 3, "Most Likely To Scream at a Rubber Monster"], ["bonked_out", 2, "Most Likely To Wake Up in the Nurse's Office"], ["grounded", 1, "Most Likely To Climb Out a Window"], ["unreformed", 1, "Most Likely To Undo a Good Deed"]];
  $M.SUPERLATIVES = SUPERLATIVES;
  CLIFFHANGERS = ["Somewhere on Snorr, a very grey committee votes, unanimously and without enthusiasm, to try again next year.", "And deep under the drive-in, one last monster-movie reel is quietly rewinding itself...", "P.S. The Galactic judges left a card: NEXT YEAR, THE INTERGALACTIC PROM. YOUR PLANET. BE READY."];
  $M.CLIFFHANGERS = CLIFFHANGERS;
  AMENDS = ["I went round to {brainkid_full}'s house and said sorry for the swirly in seventh grade. We both cried. Their mom made lemonade.", "I paid back everybody's lunch money. With interest. I did the interest wrong. Everybody got a LOT.", "I said sorry to {janitor_full} for the thing with the toilet paper. He said it was the most creative mess he'd ever cleaned. Then I helped him mop.", "I wrote apology cards to the whole JV team. With glitter. They'll never get it out. That part I'm not sorry about."];
  $M.AMENDS = AMENDS;
  SIB_BEAT_DAYS = [1, 2, 4, 5];
  $M.SIB_BEAT_DAYS = SIB_BEAT_DAYS;
  SIB_CRUSHES = ["Becky Tran", "Kevin Ortiz", "Wendy Park", "Marcus Bell", "Tiffany Shore", "Danny Okafor"];
  $M.SIB_CRUSHES = SIB_CRUSHES;
  SIB_ADVICE = [["corsage", "'Bring a corsage. Trust me.'", "It worked. {crush} said yes, and wore the corsage all night. Your little {sib} thinks you're a genius. Don't get used to it."], ["yourself", "'Just be yourself.'", "Being themself went great right up until the Robot. Then it went even better."], ["custom", "'Tell them it's an Earth custom.'", "{crush} is from Earth, and was very confused, and said yes anyway."], ["mom", "'Ask Mom.'", "Mom's advice was from 1971. It worked anyway. Everyone's a little scared of how well it worked."]];
  $M.SIB_ADVICE = SIB_ADVICE;
  make_people = (rng) => {
    let people, role, tile, sex, honorific, title, alien, teen, full, short, first, last;
    people = $d([]);
    for (const $185 of ROLES.items()) {
      const $186 = $u($185);
      role = $186[0];
      const $187 = $u($186[1]);
      tile = $187[0];
      sex = $187[1];
      honorific = $187[2];
      title = $187[3];
      alien = $187[4];
      sex = ($T(sex) ? sex : rng.choice("MF"));
      teen = ($n.endswith(role, "kid") || (role === "cheer" || role === "mallrat" || role === "prepkid2" || role === "patron" || role === "patron2" || role === "sibling" || role === "snack" || role === "lifeguard" || role === "videoclerk" || role === "arcademgr"));
      if ((role === "fizzwick")) {
        { const $188 = "Ida", $189 = "Fizzwick";
          first = $188;
          last = $189;
        }
      } else if ($T(alien)) {
        { const $190 = rng.choice(ALIEN_NAMES), $191 = "";
          first = $190;
          last = $191;
        }
      } else {
        first = rng.choice(($T(teen) ? ((sex === "M") ? MALE : FEMALE) : ((sex === "M") ? ADULT_MALE : ADULT_FEMALE)));
        last = rng.choice(SURNAMES);
      }
      if (((sex === "F") && (tile === "suit" || tile === "teacher" || tile === "clerk" || tile === "kid" || tile === "kid2" || tile === "kid3" || tile === "jock" || tile === "nerd" || tile === "punk" || tile === "surfer" || tile === "principal" || tile === "coach"))) {
        tile = $d(["suit", "suit_f", "teacher", "teacher_f", "clerk", "clerk_f", "principal", "suit_f", "coach", "teacher_f", "jock", "girl2", "nerd", "girl", "punk", "girl3", "surfer", "girl2"]).get(tile, "girl");
      } else if (((sex === "M") && (tile === "girl" || tile === "girl2" || tile === "girl3" || tile === "clerk_f" || tile === "teacher_f" || tile === "suit_f"))) {
        tile = $d(["clerk_f", "clerk", "teacher_f", "teacher", "suit_f", "suit"]).get(tile, "kid3");
      }
      if (((honorific === "Mr.") && (sex === "F"))) {
        honorific = "Ms.";
      } else if (((honorific === "Mrs.") && (sex === "M"))) {
        honorific = "Mr.";
      }
      full = $n.strip($fmt("%s %s", [first, last]));
      short = (($T(honorific) && $T(last)) ? $fmt("%s %s", [honorific, last]) : first);
      if ((role === "mom" || role === "dad")) {
        {
          const $192 = cap(role);
          full = $192;
          short = $192;
        }
      }
      $set(people, role, $d(["first", first, "last", last, "sex", sex, "tile", tile, "name", (($T(honorific) && !(role === "mom" || role === "dad")) ? $fmt("%s %s", [honorific, full]) : full), "short", short, "title", title, "alien", alien, "teen", teen, "hon", honorific]));
    }
    return people;
  };
  $M.make_people = make_people;
  SWAP_HONORIFICS = $d(["Mr.", "Ms.", "Ms.", "Mr.", "Mrs.", "Mr."]);
  $M.SWAP_HONORIFICS = SWAP_HONORIFICS;
  SWAP_WORDS = $d(["mom", "dad", "dad", "mom", "brother", "sister", "sister", "brother", "guy", "gal", "gal", "guy", "lady", "man", "man", "lady", "girl", "boy", "boy", "girl", "nephew", "niece", "niece", "nephew"]);
  $M.SWAP_WORDS = SWAP_WORDS;
  swap_words = (text) => {
    let sub;
    sub = $f((m) => {
      let w, new$;
      w = m.group(0);
      new$ = $get(SWAP_WORDS, $n.lower(w));
      return ($T($n.isupper($get(w, 0))) ? cap(new$) : new$);
    }, ["m"]);
    return $K(re.sub, re, [$fmt1("\\b(%s)\\b", $n.join("|", SWAP_WORDS)), sub, text], {flags: re.IGNORECASE});
  };
  $M.swap_words = swap_words;
  swap_person = (who, role) => {
    let hon, full;
    if ($in("plain", who)) {
      who.update($n.pop(who, "plain"));
      return null;
    }
    $set(who, "plain", (($194) => {
      const $r = new $D();
      let k;
      for (const $195 of $194) {
        k = $195;
        $r.set(k, $get(who, k));
      }
      return $r;
    })(["sex", "name", "short", "title"]));
    $set(who, "sex", (($get(who, "sex") === "M") ? "F" : "M"));
    $set(who, "title", swap_words($get(who, "title")));
    hon = SWAP_HONORIFICS.get($get(who, "hon"), $get(who, "hon"));
    if ((role === "mom" || role === "dad")) {
      {
        const $196 = swap_words($get(who, "name"));
        $set(who, "name", $196);
        $set(who, "short", $196);
      }
    } else if ($T($get(who, "hon"))) {
      full = $n.strip($fmt("%s %s", [$get(who, "first"), $get(who, "last")]));
      $set(who, "name", $fmt("%s %s", [hon, full]));
      if ($T($get(who, "last"))) {
        $set(who, "short", $fmt("%s %s", [hon, $get(who, "last")]));
      }
    }
    return null;
  };
  $M.swap_person = swap_person;
  make_person = (world, role, x, y) => {
    let who, m;
    who = $get($get(world, "people"), role);
    m = Mob($get(who, "tile"), $get(who, "name"), x, y);
    m.role = role;
    m.title = fill($get(who, "title"), world);
    m.shop = SHOPS.get(role);
    m.leader = $eq(role, $get(world, "agent"));
    m.alien = $get(who, "alien");
    {
      const $197 = role_talk(world, role);
      const $198 = $u($197);
      m.talk = $198[0];
      m.greet = $198[1];
    }
    return m;
  };
  $M.make_person = make_person;
  fill = (text, world) => {
    let p, names, ag, r, v, m;
    p = $get(world, "people");
    names = (($199) => {
      const $r = new $D();
      let r, v;
      for (const $200 of $199) {
        const $201 = $u($200);
        r = $201[0];
        v = $201[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($202) => {
      const $r = new $D();
      let r, v;
      for (const $203 of $202) {
        const $204 = $u($203);
        r = $204[0];
        v = $204[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    ag = $get(p, $get(world, "agent"));
    names.update($d(["agent", $get(ag, "short"), "agent_full", $get(ag, "name"), "agent_title", $get(ag, "title"), "world", $get(world, "exchange_world"), "family", $get(world, "family"), "sib", (($get($get(p, "sibling"), "sex") === "M") ? "brother" : "sister")]));
    for (const $205 of p.items()) {
      const $206 = $u($205);
      r = $206[0];
      v = $206[1];
      m = ($get(v, "sex") === "M");
      names.update($d([(r + "_he"), ($T(m) ? "he" : "she"), (r + "_He"), ($T(m) ? "He" : "She"), (r + "_his"), ($T(m) ? "his" : "her"), (r + "_him"), ($T(m) ? "him" : "her"), (r + "_kin"), ($T(m) ? "nephew" : "niece"), (r + "_title"), $get(v, "title")]));
    }
    return $format(text, [], names);
  };
  $M.fill = fill;
  TOPICS = $d(["boil", "The boiler room's under the school. The janitor's got the only keys.", "date", "Ask somebody to the Formal! One of the kids from school. Bring a corsage.", "drai", "The storm drain on the beach, south of the pier. It smells awful, and lately it glows.", "driv", "The Starlite Drive-In, on the east side of town. Monster movies every night. The projectionist's nice.", "form", "The Formal's Saturday at eight, in the gym. Tux & Tiara at the mall rents formalwear.", "jetb", "Zeb sells jetbikes at the saucer lot, downtown.", "love", "Lover's Point: up in the hills north-west of town, over the ocean. Where kids go to, um, look at the view.", "cras", "Something crashed up in the hills behind Lover's Point last week. The Air Force says it was a weather balloon.", "out", "The OUT OF ORDER machine at the Galaxy Arcade? The manager hates that thing.", "pier", "The pier's on the beach. The old fisherman's always out at the end of it.", "snor", "Snorr? Some grey planet. Look it up at the library.", "sub", "The mall's sub-basement? Ask the mall cop. {mallcop_He} guards the door.", "trua", "The truant officer catches kids cutting class. The mall and the arcade first, every time.", "blob", "A blob? Like in the old monster movies at the drive-in?", "meat", "The cafeteria meat? Ask {lunchlady_title}. On second thought, don't.", "keys", "Keys? The janitor at the school has keys to everything.", "mall", "Seaview Mall, on the east side. They've got everything.", "hype", "The Hyperdisco? Dr. Fizzwick, the science teacher, knows all about it.", "shar", "Shards? Dr. Fizzwick at the school is looking for some, I heard.", "rese", "The library's the place to look things up. The video store has a shelf of movie books too."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["fizzwick", ["Ah! Just the Teener I wanted. Quick, close the door.", $d(["job", "I teach science. Also Weird Science, by appointment, and I'm the faculty adviser for the FORMAL, heaven help me.", "form", "The Galactic Spring Formal, Saturday at eight, in the gym. The Galactic judges arrive at eight and leave at midnight. If the HYPERDISCO isn't spinning by then...", "hype", $d(["say", "The Hyperdisco! The mirror ball that makes a party heard across four hundred light-years. Somebody dropped it. On purpose, I think. Four SHARDS, all over town. Bring them to me as you find them.", "topic", "SHARDS"]), "shar", "The shards want to be together: they'll have been hidden where weird things gather. Listen to the NEWS. Talk to people. Look things up at the library.", "earth", "If the judges like the Formal, Earth gets listed as a Fun Planet. If not, a rest stop. With a gift shop.", "snor", "SNORR? The planet where fun is illegal. They'd love to see us fail. If there's a Snorrian in town, it'll look like a grown-up. They always do.", "help", "Talk to people. Words in capitals are worth asking about, and worth looking up at the library.", "news", "Everything's news this week. Weird news, mostly.", "teen", "Bring me shards and I'll give you something from my lab. Teener Points, too, for being amazing.", "drai", "The storm drain on the beach, south of the pier. Just a drain. Smelly.", "drai", "The storm drain on the beach, south of the pier. Just a drain. Smelly."])], "principal", ["Shouldn't you be in class? Oh, it's you.", $d(["job", "I'm the principal of Marigold Bay High. Some days I wish I'd stayed in accounting.", "news", "The Galactic FORMAL. The school board is thrilled. I'm terrified. Do you know what Zorbians do at dances?", "form", "Saturday at eight in the gym. Formalwear required. Please, nobody Monster Out.", "trua", "If I catch you off campus during school hours, I call your parents. That's a promise."])], "vp", ["Walk, don't run. Name and homeroom.", $d(["job", "I'm the vice principal. Discipline. Detention. Hall passes.", "news", "Nothing is news. Everything is in order.", "form", "The Formal is an unnecessary disruption of the academic calendar."])], "janitor", ["Mind the wet floor.", $d(["job", "I keep the place clean. Clean as it gets, with you lot.", "news", "Somebody's been in my supply closet. Mopped the floor for me. I don't like it.", "key", "My KEYS? Nobody touches my keys.", "boil", "The boiler room? Under my closet. Nothing down there but the boiler, and the mops."])], "coach", ["Drop and give me twenty! Kidding. Unless you want to.", $d(["job", "I coach everything. Football, volleyball, dodgeball. Especially dodgeball.", "news", "They're doing the Formal in MY gym. My floor! If anybody scuffs my floor...", "form", "Saturday at eight. In my gym."])], "nurse", ["What did you do this time?", $d(["job", "I'm the school nurse. Ice packs, bandages, and the lie-down room for anybody who's been Bonked.", "news", "Third kid this week came in covered in floor polish. From the inside, somehow.", "bonk", "If you get Bonked out somewhere bad, you'll probably wake up here. Everybody does."])], "lunchlady", ["Tray. Napkin. Next!", $d(["job", "I make lunch. Two hundred lunches a day and nobody says thank you.", "news", "Tuesday's MEAT loaf walked off. I'm serious. Walked.", "meat", "Mystery meat, the kids call it. It's not a mystery. Well, it's a little bit of a mystery."])], "cheer", ["Gimme an H! Hi!", $d(["job", "Head cheerleader. Also yearbook, also student council, also I'm on the Formal committee.", "news", "Everybody's asking everybody to the FORMAL. It's like a war zone."])], "jockkid", ["Hey, what's up?", $d(["job", "Quarterback. Also shortstop. Also I'm failing chemistry.", "news", "Coach is freaking out about {coach_his} gym floor."])], "brainkid", ["Shh. I'm studying. Oh, it's fine. What?", $d(["job", "I'm going to M.I.T. Or Caltech. Or the Vegan Science Academy, it's in the Crab Nebula.", "news", "Did you know the Hyperdisco runs on pure boogie? It's in the literature."])], "prepkid", ["Oh my gosh, hi!", $d(["job", "Student council president. I'm basically running the Formal. Basically.", "news", "Somebody tried to cancel the Formal at the school board meeting. Someone important. In a grey suit."])], "exchangekid", ["Greetings! I am learning your custom of 'hanging out'.", $d(["job", "I am an exchange student from {world}! On my planet we do not have high school. We have it now. It is great.", "news", "My saucer club saw a saucer CRASH in the hills behind LOVER'S Point. Not one of ours. A very old model.", "earth", "Is it true that on Earth you dance to make the stars come out?", "love", "Lover's Point is in the hills, north-west of town. My saucer club goes there to look at the stars. Only the stars.", "cras", "A very old saucer. It came down hard. My club did not go and look. We are not that kind of club."])], "rebelkid", ["What do you want?", $d(["job", "Nothing. I play pinball. I don't do clubs.", "news", "There's a machine at the arcade that's OUT of order. Kids keep going in it. Not playing it. In it.", "out", "The corner machine at the Galaxy Arcade. Don't feed it. It's broken."])], "librarian", ["Shhh! Library voice, please.", $d(["job", "I run the Marigold Bay Public Library. Every newspaper since 1950. Walk to the shelves to RESEARCH.", "rese", "Walk into any of the shelves and tell me what you're looking for. It takes an hour.", "news", "The library will be closed Saturday evening for the Formal. As if anyone reads on a Saturday."])], "mayor", ["Vote for me! Oh, you're too young. Tell your parents.", $d(["job", "I'm the mayor of Marigold Bay, gateway to the Galaxy!", "news", "The Galactic Formal! Biggest thing to happen to this town since the saucer landed on the bandstand in '86.", "form", "I'll be giving a speech. A long one."])], "townclerk", ["Take a number.", $d(["job", "Permits, parking tickets, saucer licences.", "news", "Somebody filed a request to have the gym condemned. Saturday. Signed in grey ink."])], "mallmgr", ["Welcome to Seaview Mall! Have a nice day.", $d(["job", "I manage the Seaview Mall. Ninety stores, two floors, one food court.", "news", "The mall is closing at nine sharp all week. For maintenance."])], "mallcop", ["Keep it moving, kid.", $d(["job", "Mall security. I see everything. Mostly.", "news", "Strange noises from the SUB-basement at night. Shopping carts. Rolling around by themselves.", "sub", "The sub-basement's storage. Employees only. Sorry, kid."])], "gizmo", ["Greetings, valued customer! Today only, everything!", $d(["job", "I sell gadgets, by appointment of the Intergalactic Trade Agreement. Say BUY!", "news", "Business is booming. Everyone wants zap guns for the Formal. Corsage zap guns."])], "tailor", ["Ooh, you need a fitting.", $d(["job", "Tux & Tiara Rentals. You can't go to the FORMAL in that.", "form", "Formalwear, twenty-five dollars, returned by Sunday. No goop stains.", "news", "Somebody returned a tux covered in shopping cart tracks. From the inside."])], "foodcourt", ["Cosmo Cakes! Cream-filled, from outer space!", $d(["job", "I make Cosmo Cakes. Say BUY.", "news", "We had a delivery go missing in the sub-basement. The carts took it."])], "mallrat", ["Whatever.", $d(["job", "I hang out at the mall. It's a lifestyle.", "news", "The mannequins at the Gap moved. I swear. They were facing the other way."])], "prepkid2", ["Have you seen these shoes? Have you?", $d(["job", "Shopping for the Formal. I need something that says 'I am not from a rest-stop planet'.", "news", "Did you ask anybody to the Formal yet? You should."])], "patron", ["Mmmph. (slurp)", $d(["job", "Drinking a milkshake. That's my job right now.", "news", "The fry cook says the grease trap's full of goldfish."])], "patron2", ["This is the best ice cream in the Galaxy.", $d(["job", "Eating ice cream. Ask me again in five minutes.", "news", "My dad works at the DRIVE-in. He says the monster movies are coming out wrong. Like, out of the screen."])], "patron3", ["Oh! Sorry, these bags. Hello.", $d(["job", "I'm shopping for my daughter's Formal dress. She hates all of them.", "news", "Did you hear? Men in grey suits at the P.T.A. meeting. They didn't eat a single cookie."])], "cook", ["Welcome to Burger Blaster! Can I take your order?", $d(["job", "I flip burgers. Blaster Burgers. Say BUY.", "news", "Goldfish in the grease trap. Big ones. With legs."])], "arcademgr", ["Tokens are a dollar for five.", $d(["job", "I run the arcade. Say BUY for tokens.", "news", "That machine in the corner's OUT of order. Don't put tokens in it. Kids put tokens in it and... they're gone. Then they come back, an hour later, covered in pixels.", "out", $d(["say", "The one with no name on it. It just showed up last week. It's broken. Mostly. I'd need ten tokens and a real gamer to fix it.", "learn", "arcade_known"])])], "florist", ["Flowers for someone special?", $d(["job", "Petal Pushers. Corsages for the Formal! Say BUY.", "news", "Everyone's buying corsages. Love is in the air. And pollen.", "cors", "Asking someone to the Formal? Bring a corsage. It helps. Trust me."])], "scooper", ["What'll it be, hon?", $d(["job", "I own Scoops. Thirty-one flavours and one from Neptune. Say BUY.", "news", "My {projectionist_kin}'s the projectionist at the DRIVE-in. {projectionist_He} hasn't slept in a week. Says the movies won't stay on the screen."])], "videoclerk", ["Be kind, rewind.", $d(["job", "I work at Rewind Video. Ask me about any movie ever. Walk to the shelves to look stuff up.", "news", "Somebody rented every copy of 'The Creature from Row Z' and returned them blank.", "rese", "Walk into the shelves. We've got a book on every movie."])], "zeb", ["Step right up! Low, low prices on pre-owned saucers!", $d(["job", "I'm Zeb, from Zorb. Saucers, jetbikes, superdrives. Say BUY.", "news", "Heard a saucer go down in the hills last week. Old Zorbian cruiser. Didn't come to me for parts, so it's still up there somewhere, past the end of the path."])], "surfdude", ["Duuude.", $d(["job", "Surf shop, dude. Boards, wax, antigravity boogie boards. Say BUY.", "news", "The storm DRAIN on the beach is glowing at night, dude. Green. Not a good green."])], "projectionist", ["You're not supposed to be in here.", $d(["job", "I run the projector at the Starlite. Every night, monster movies.", "news", "Something's wrong with the old reels. The ones under the booth. Things keep coming off the screen."])], "mom", ["Hi, honey! Did you do your homework?", $d(["job", "I'm your mother. It's a full-time job.", "news", "Your father wants to know who dented the car.", "mone", "Money? What happened to your allowance?", "home", "Curfew is eleven on school nights, young Teener. Midnight Friday. One o'clock Saturday, for the Formal."])], "dad", ["Hey, sport.", $d(["job", "I work at the office. In an office. On an office chair. Your mother says I should have a hobby.", "news", "Somebody dented the car. I'm not saying it was you. I'm just saying it.", "keys", "The car keys? Ask your mother."])], "sibling", ["I'm telling Mom!", $d(["job", "I'm your {sib}. I'm going to be a Teener too, someday, and better than you.", "news", "I know where you hid your report card."])], "fisherman", ["Fish ain't biting. Something else is.", $d(["job", "Been fishing off this pier forty years.", "news", "Caught a goldfish yesterday. Ten pounds. Had legs. Threw it back. It walked off towards the storm DRAIN."])], "lifeguard", ["No running on the sand! Well, okay, running's fine.", $d(["job", "Lifeguard. I watch the water. And the sky, lately.", "news", "Lights over Lover's Point at night. Not cars. Above cars."])], "snack", ["Snack Shack! Get your snacks!", $d(["job", "I run the Snack Shack. Sodas, Cosmo Cakes, burgers. Say BUY.", "news", "Someone's pouring something grey into the ocean at night. The fish look bored."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  Lead = namedtuple("Lead", "name theme levels boss monsters loot hazard tier");
  $M.Lead = Lead;
  LEADS = $d(["boiler", Lead("the boiler room under Marigold Bay High", "boiler", 2, "custodian", ["dustbunny", "meat", "hallbot", "sock"], "crate", "steam", 1), "mall", Lead("the Seaview Mall sub-basement", "mall", 2, "mannequeen", ["cart", "mannequin", "securibot", "cart"], "crate", null, 1), "sewer", Lead("the storm drains", "sewer", 3, "gatorking", ["goldfish", "gator", "sock", "goldfish"], "crate", "sludge", 2), "saucer", Lead("the crashed saucer", "saucer", 2, "zorgle", ["spacelice", "gizmo", "spacelice", "blob"], "crate", "zapfloor", 2), "arcade", Lead("inside the broken arcade machine", "arcade", 3, "pixeldragon", ["invader", "glitch", "invader", "glitch"], "crate", "glitch", 2), "drivein", Lead("under the Starlite Drive-In", "drivein", 2, "creature", ["ant", "blob", "ant", "sock"], "crate", "goo", 3)]);
  $M.LEADS = LEADS;
  THEMES = (($207) => {
    const $r = new $D();
    let k;
    for (const $208 of $207) {
      k = $208;
      $r.set(k, [("dwall_" + k), ("dfloor_" + k)]);
    }
    return $r;
  })(["boiler", "mall", "sewer", "saucer", "arcade", "drivein"]);
  $M.THEMES = THEMES;
  SHARD_NAMES = ["the Groove Shard", "the Funk Shard", "the Boogie Shard", "the Glitter Shard"];
  $M.SHARD_NAMES = SHARD_NAMES;
  CASE_LEADS = $b.list(LEADS);
  $M.CASE_LEADS = CASE_LEADS;
  HOOKS = $d(["boiler", $d(["janitor", $d(["news", "Things in the BOILER room. Dust bunnies the size of dogs. And my old robot, the Custodian 3000. I unplugged that thing in 1989.", "boil", $d(["say", "Down the hatch in my supply closet, in the school. I've got the only KEYS.", "learn", "boiler_known"]), "key", $d(["stat", ["Smarts", "Cool"], "knack", "convince", "diff", 4, "flag", "janitor_keys", "ok", "...Fine. Bring 'em back. And mop up after yourself.", "give", "janitor keys", "fail", "Nice try. Nobody touches my keys."]), "cust", "The Custodian 3000. It cleaned up anything that wasn't nailed down. Including kids. Unplugged it myself."]), "lunchlady", $d(["news", "The meat loaf went down the hatch in the janitor's closet. Down to the BOILER room. I heard it squelch."])]), "mall", $d(["mallcop", $d(["news", "Noises from the SUB-basement at night. Carts, rolling by themselves. And something giving orders.", "sub", $d(["say", "Behind the EMPLOYEES-only door at the end of the food court. I'm not allowed to let anybody down there. Rules.", "learn", "mall_known"]), "empl", $d(["say", "Employees only. Unless you've got a good reason. A really good reason.", "learn", "mall_known"])]), "mallrat", $d(["news", "The mannequins went down to the SUB-basement. In a line. Like a parade."])]), "sewer", $d(["fisherman", $d(["drai", $d(["say", "The storm drain on the beach, south of the pier. There's a grate. It's rusted. A good kick'd do it. Or a better one.", "learn", "sewer_known"])]), "surfdude", $d(["drai", $d(["say", "South end of the beach, by the boardwalk, dude. Glows green after dark. Gators in there. Rubber ones.", "learn", "sewer_known"])])]), "saucer", $d(["exchangekid", $d(["love", $d(["say", "Behind Lover's Point, in the hills, past where the path ends. You'll need to look around. It will be hiding. Saucers are shy.", "learn", "saucer_known"]), "cras", $d(["say", "An old Zorbian cruiser. They had pets on board. Big pets.", "learn", "saucer_known"])]), "lifeguard", $d(["news", "Lights over LOVER'S Point at night. And a crash, last week, up in the hills."])]), "arcade", $d(["rebelkid", $d(["out", $d(["say", "The corner machine at the Galaxy Arcade. Put in enough tokens and fix it, and it lets you in.", "learn", "arcade_known"])])]), "drivein", $d(["projectionist", $d(["reel", $d(["say", "Under the booth. The old reels from 1957. Things come up the stairs. Ants. A BLOB. Something worse.", "learn", "drivein_known"]), "news", "Something's wrong with the old REELS. Under the booth. Things keep coming off the screen.", "down", $d(["stat", ["Cool", "Smarts"], "knack", "convince", "diff", 3, "flag", "booth_ok", "ok", "You want to go down there? Be my guest. Take the stairs in the corner.", "fail", "Nobody goes down there. Not even me."])]), "scooper", $d(["news", "My {projectionist_kin}'s the projectionist at the DRIVE-in. Says the movies won't stay on the screen."])])]);
  $M.HOOKS = HOOKS;
  RUMOURS = $d(["boiler", "The janitor at the high school won't go in the BOILER room any more.", "mall", "The mall cop says there's something in the SUB-basement.", "sewer", "The old fisherman on the pier says the storm DRAIN glows.", "saucer", "Somebody saw a saucer crash behind LOVER'S Point.", "arcade", "There's a machine at the arcade that's OUT of order, and kids go in it.", "drivein", "The projectionist at the DRIVE-in says the monsters come off the screen."]);
  $M.RUMOURS = RUMOURS;
  RESEARCH = $d(["BOILER", ["boiler", "Marigold Bay Gazette, 1989: 'Robot janitor retired after cleaning up the debate team.' The Custodian 3000 was stored in the boiler room, under the janitor's closet. It hates mess, and it HATES gum.", "boiler_known"], "MEAT", ["boiler", "School menu archives: the meat loaf recipe includes 'one (1) unidentified Zorbian ingredient'. Avoid contact. It is ticklish.", null], "SUB", ["mall", "Seaview Mall blueprints, 1979: a sub-basement for storage, reached from the food court. Mannequins are stored there between seasons.", "mall_known"], "MANNEQUINS", ["mall", "Fashion Weekly: 'The Mannequin Queen, a display figure from Glorbia, refuses to go out of style.' She is vain. Very vain.", null], "DRAIN", ["sewer", "City engineer's report: the beach storm drain connects to the old sewers. 'Mutant goldfish reported (unconfirmed).' The grate's bolts are rusted through.", "bonus:sewer"], "GATORS", ["sewer", "Urban Legends of California: 'Rubber gators in the sewers' are true in Marigold Bay. Their king squeaks when stepped on.", null], "LOVER'S", ["saucer", "Gazette, last week: 'Mystery crash in the hills behind Lover's Point. Air Force says it's a weather balloon. A weather balloon with a gift shop.' The crater is just east of where the hill path ends.", "saucer_known"], "SAUCERS", ["saucer", "Zorbian Saucer Owner's Manual: the emergency hatch opens if you say 'please' in Zorbian. Or with a really good kick.", "bonus:saucer"], "OUT", ["arcade", "Arcade Monthly: 'A cabinet with no name: those who enter say it has three levels and a Final Boss.' To start it, it takes ten tokens.", "arcade_known"], "DRIVE", ["drivein", "Gazette, 1957: 'The Creature from Row Z premieres at the Starlite! Audiences flee!' The original reels are stored under the projection booth.", "drivein_known"], "BLOB", ["drivein", "The B-Movie Encyclopedia: blobs are slow, rubbery and hate the cold.", null], "SNORR", [null, "Encyclopedia Galactica: Snorr, a grey planet where fun has been illegal since 1742. Snorrian agents disguise themselves as grown-ups in positions of authority. They cannot stand dancing. A dossier on any Snorrian agent will be stamped SNORR.", null], "HYPERDISCO", [null, "Galactic Party Monthly: 'The Hyperdisco, a mirror ball powered by pure boogie. In four pieces it is just four pieces.'", null], "FORMALWEAR", [null, "Etiquette for the Galactic Formal: formalwear is required. A corsage is customary when asking someone. Monstering Out on the dance floor is frowned upon.", null]]);
  $M.RESEARCH = RESEARCH;
  LORE = $d(["boiler", ["A detention slip, made out to 'EVERYONE', signed by a robot.", "A grey memo: 'Keep the shard down here. Nobody cleans a boiler room. -S.'"], "mall", ["A price tag: 'Hyperdisco shard, NOT FOR SALE.'", "A grey memo: 'The Queen keeps the shard. She thinks it makes her look fabulous. -S.'"], "sewer", ["A goldfish bowl, empty, with a note: 'Fluffy, please come home.'", "A grey memo: 'The gators will guard it. They are bored enough. -S.'", "A crown made of a bottle cap."], "saucer", ["A Zorbian logbook: 'Day 3. Pet escaped from cargo bay. Pet ate captain.'", "A grey memo: 'Hide it on the wreck. Nobody visits Lover's Point to look at saucers. -S.'"], "arcade", ["High score list: AAA, AAA, AAA, SNR.", "A grey memo: 'Put the shard on the last level. Nobody beats the last level. -S.'", "INSERT COIN, the wall says. You don't have a coin slot."], "drivein", ["A ticket stub: 'The Creature from Row Z, 1957. Admit one.'", "A grey memo: 'The Creature has the shard. It will not give it back. It never gives anything back. -S.'"]]);
  $M.LORE = LORE;
  generate_world = (seed) => {
    let rng, world, leads, names;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "people", make_people(rng), "family", rng.choice(SURNAMES), "exchange_world", rng.choice(ALIEN_WORLDS)]);
    $set(world, "agent", rng.choice(AGENT_ROLES));
    leads = rng.sample(CASE_LEADS, 4);
    $set(world, "leads", leads);
    names = $b.list(SHARD_NAMES);
    rng.shuffle(names);
    $set(world, "shards", $dict($b.zip(leads, names)));
    $set(world, "dossier", rng.choice(leads));
    $set(world, "dates", (($209) => {
      const $r = new $D();
      let r;
      for (const $210 of $209) {
        r = $210;
        $r.set(r, $d(["cool", rng.randint(2, 5), "smarts", rng.randint(2, 5)]));
      }
      return $r;
    })(DATE_ROLES));
    $set(world, "errands", make_errands(rng, world));
    return world;
  };
  $M.generate_world = generate_world;
  ERRAND_WORDS = ["help", "erra", "favo", "task", "work"];
  $M.ERRAND_WORDS = ERRAND_WORDS;
  PET_NAMES = ["Fluffy", "Mr. Wiggles", "Zorp Jr.", "Princess", "Bubbles", "Captain Fuzz"];
  $M.PET_NAMES = PET_NAMES;
  PET_KINDS = ["space hamster", "Glorbian hamster", "fuzzball from Rigel"];
  $M.PET_KINDS = PET_KINDS;
  PARCELS = ["a pizza, still warm", "a mix tape", "a love note, folded very small", "a library book, very overdue", "a homework assignment"];
  $M.PARCELS = PARCELS;
  ERRAND_ROLES = ["patron", "patron2", "mallrat", "prepkid2", "brainkid", "cheer", "videoclerk", "sibling"];
  $M.ERRAND_ROLES = ERRAND_ROLES;
  make_errands = (rng, world) => {
    let errands, roles, n, role, to;
    errands = [];
    roles = rng.sample(ERRAND_ROLES, 4);
    { let $211n = 0; for (const $211 of roles) {
      n = $211n++;
      role = $211;
      if (($modn(n, 2) === 0)) {
        $n.append(errands, $d(["id", $fmt1("e%d", n), "kind", "cat", "giver", role, "cat", rng.choice(PET_NAMES), "pet", rng.choice(PET_KINDS), "spot", [rng.choice($slice(STREET_X, 1, -1)), rng.choice($slice(STREET_Y, 1, -1))], "pay", rng.choice([3, 4, 5])]));
      } else {
        to = rng.choice((($212) => {
          const $r = [];
          let r;
          for (const $213 of $212) {
            r = $213;
            if (!((!$eq(r, role) && !$in(r, roles)))) continue;
            $r.push(r);
          }
          return $r;
        })($add(ERRAND_ROLES, ["librarian", "scooper", "cook"])));
        $n.append(errands, $d(["id", $fmt1("e%d", n), "kind", "parcel", "giver", role, "to", to, "thing", rng.choice(PARCELS), "pay", rng.choice([2, 3, 4])]));
      }
    } }
    return errands;
  };
  $M.make_errands = make_errands;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $214 = kind, $215 = key, $216 = grid, $217 = name;
        self.kind = $214;
        self.key = $215;
        self.grid = $216;
        self.name = $217;
      }
      { const $218 = $b.len(grid), $219 = $b.len($get(grid, 0));
        self.h = $218;
        self.w = $219;
      }
      self.edge = edge;
      self.dark = dark;
      self.mobs = [];
      self.items = $d([]);
      self.links = $d([]);
      self.labels = $d([]);
      self.hidden = $d([]);
      self.loot = new $S();
      self.traps = new $S();
      self.signs = $d([]);
      self.scared = new $S();
      self.knockouts = 0;
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.down = null;
      self.site = null;
      return null;
    }, ["kind", "key", "grid", "name", "edge", "dark"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $220 of self.mobs) {
        m = $220;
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
      { const $221 = tile, $222 = name, $223 = x, $224 = y;
        self.tile = $221;
        self.name = $222;
        self.x = $223;
        self.y = $224;
      }
      self.kind = null;
      self.hostile = false;
      {
        const $225 = 1;
        self.bonk = $225;
        self.maxbonk = $225;
      }
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.heard = false;
      self.stuck = 0;
      self.calm = 0;
      self.title = name;
      self.role = null;
      { const $226 = $d([]), $227 = "";
        self.talk = $226;
        self.greet = $227;
      }
      self.known = false;
      self.shop = null;
      self.leader = false;
      self.alien = false;
      self.roam = null;
      self.home = null;
      self.errand = null;
      self.cat = null;
      self.ally = 0;
      self.night_owl = false;
      self.follower = false;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  make_monster = $f((kind, x, y, boss = false, rng = random) => {
    let m, mob;
    m = $get(MONSTERS, kind);
    mob = Mob(m.tile, m.name, x, y);
    mob.kind = kind;
    mob.hostile = true;
    mob.bonk = m.bonk;
    mob.boss = ($T(boss) ? boss : $in("boss", m.traits));
    mob.alien = $in("alien", m.traits);
    mob.maxbonk = mob.bonk;
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  role_talk = (world, role) => {
    let greet, talk, lead;
    {
      const $228 = $get(ROLE_TALK, role);
      const $229 = $u($228);
      greet = $229[0];
      talk = $229[1];
    }
    talk = $dict(talk);
    for (const $230 of $get(world, "leads")) {
      lead = $230;
      talk.update(HOOKS.get(lead, $d([])).get(role, $d([])));
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, wall, floor, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, lore, x, y, g, rooms, want, _, centers, carve, r, a, b, end, ring, openings, spots, kinds, kind, w, h, i, j, boss;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $231 = 40, $232 = 28;
      W = $231;
      H = $232;
    }
    last = $eq(level, info.levels);
    for (let $233 = 0, $233e = 80; $233 < $233e; $233 += 1) {
      attempt = $233;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(6, 8);
      for (let $234 = 0, $234e = 400; $234 < $234e; $234 += 1) {
        _ = $234;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $235 = rng.randint(4, 9), $236 = rng.randint(3, 6);
          w = $235;
          h = $236;
        }
        { const $237 = rng.randint(1, ((W - w) - 1)), $238 = rng.randint(1, ((H - h) - 1));
          x = $237;
          y = $238;
        }
        if ((($239) => {
          let r;
          for (const $240 of $239) {
            r = $240;
            if (((x <= ($get(r, 2) + 2)) && ($get(r, 0) <= ($add(x, w) + 1)) && (y <= ($get(r, 3) + 2)) && ($get(r, 1) <= ($add(y, h) + 1)))) return true;
          }
          return false;
        })(rooms)) {
          continue;
        }
        $n.append(rooms, [x, y, ($add(x, w) - 1), ($add(y, h) - 1)]);
      }
      if (($b.len(rooms) < 5)) {
        continue;
      }
      $n.sort(rooms, ((r) => $add($add($get(r, 0), $get(r, 2)), rng.random())), null);
      centers = (($241) => {
        const $r = [];
        let r;
        for (const $242 of $241) {
          r = $242;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $243 = a, $244 = b;
          const $245 = $u($243);
          ax = $245[0];
          ay = $245[1];
          const $246 = $u($244);
          bx = $246[0];
          by = $246[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $248 = $min2(ax, bx), $248e = ($max2(ax, bx) + 1); $248 < $248e; $248 += 1) {
              x = $248;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $250 = $min2(ay, by), $250e = ($max2(ay, by) + 1); $250 < $250e; $250 += 1) {
              y = $250;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $252 = $min2(ay, by), $252e = ($max2(ay, by) + 1); $252 < $252e; $252 += 1) {
              y = $252;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $254 = $min2(ax, bx), $254e = ($max2(ax, bx) + 1); $254 < $254e; $254 += 1) {
              x = $254;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $255 of pts) {
          const $256 = $u($255);
          x = $256[0];
          y = $256[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $257 of rooms) {
        r = $257;
        for (let $258 = $get(r, 1), $258e = ($get(r, 3) + 1); $258 < $258e; $258 += 1) {
          y = $258;
          for (let $259 = $get(r, 0), $259e = ($get(r, 2) + 1); $259 < $259e; $259 += 1) {
            x = $259;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $260 of $b.zip(centers, $slice(centers, 1))) {
        const $261 = $u($260);
        a = $261[0];
        b = $261[1];
        carve(a, b);
      }
      for (let $262 = 0, $262e = 2; $262 < $262e; $262 += 1) {
        _ = $262;
        {
          const $263 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $264 = $u($263);
          i = $264[0];
          j = $264[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      end = $get(rooms, -1);
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $266 = ($get(end, 0) - 1), $266e = ($get(end, 2) + 2); $266 < $266e; $266 += 1) {
          x = $266;
          for (let $267 = ($get(end, 1) - 1), $267e = ($get(end, 3) + 2); $267 < $267e; $267 += 1) {
            y = $267;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($268) => {
        const $r = [];
        let x, y;
        for (const $269 of $268) {
          const $270 = $u($269);
          x = $270[0];
          y = $270[1];
          if (!(($get($get(g, y), x) !== "dwall"))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(ring);
      if (($T(last) && ($b.len(openings) !== 1))) {
        continue;
      }
      break;
    }
    {
      const $271 = $get(THEMES, info.theme);
      const $272 = $u($271);
      wall = $272[0];
      floor = $272[1];
    }
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, level %d", [cap(fill(info.name, world)), level])], {dark: true});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    {
      const $273 = $get(centers, 0);
      const $274 = $u($273);
      sx = $274[0];
      sy = $274[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $275 = $get(centers, -1);
      const $276 = $u($275);
      ex = $276[0];
      ey = $276[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $278 = 0, $278e = H; $278 < $278e; $278 += 1) {
        y = $278;
        for (let $279 = 0, $279e = W; $279 < $279e; $279 += 1) {
          x = $279;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $281 = $get(end, 0), $281e = ($get(end, 2) + 1); $281 < $281e; $281 += 1) {
        x = $281;
        for (let $282 = $get(end, 1), $282e = ($get(end, 3) + 1); $282 < $282e; $282 += 1) {
          y = $282;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($283) => {
        const $r = [];
        let p;
        for (const $284 of $283) {
          p = $284;
          if (!((($get($get(g, $get(p, 1)), $get(p, 0)) === "dfloor") && !$in(p, area.items) && (($b.abs($sub($get(p, 0), sx)) + $b.abs($sub($get(p, 1), sy))) >= far) && !($T(area.mob_at(...p)))))) continue;
          $r.push(p);
        }
        return $r;
      })(($T(within) ? within : floor_spots));
      return rng.sample(spots, $min2(n, $b.len(spots)));
    };
    if (!$T(last)) {
      $set($get(g, ey), ex, "stairs_down");
      area.down = [ex, ey];
    } else {
      $set($get(g, $get($get(openings, 0), 1)), $get($get(openings, 0), 0), "gate");
      if (!$in(("shard:" + lid), flags)) {
        boss = $K(make_monster, null, [info.boss, ex, ey], {boss: true, rng: rng});
        boss.shard = lid;
        $n.append(area.mobs, boss);
      }
    }
    inner = (($285) => {
      const $r = [];
      let r, x, y;
      for (const $286 of $285) {
        r = $286;
        for (let $287 = ($get(r, 0) + 1), $287e = $get(r, 2); $287 < $287e; $287 += 1) {
          x = $287;
          for (let $288 = ($get(r, 1) + 1), $288e = $get(r, 3); $288 < $288e; $288 += 1) {
            y = $288;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1));
    if ($T(info.hazard)) {
      for (const $289 of free(rng.randint(4, 8), 3, inner)) {
        const $290 = $u($289);
        x = $290[0];
        y = $290[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    for (let $291 = 0, $291e = rng.randint(2, 4); $291 < $291e; $291 += 1) {
      n = $291;
      {
        const $292 = rng.choice(inner);
        const $293 = $u($292);
        x = $293[0];
        y = $293[1];
      }
      if ((($get($get(g, y), x) !== "dfloor") || $eq([x, y], [ex, ey]) || $in([x, y], end_cells))) {
        continue;
      }
      if ($in($fmt("loot:%s:%d:%d:%d", [lid, level, x, y]), flags)) {
        $set($get(g, y), x, "crate_open");
      } else {
        $set($get(g, y), x, info.loot);
        area.loot.add([x, y]);
      }
    }
    lore = LORE.get(lid, []);
    if (((level - 1) < $b.len(lore))) {
      for (const $294 of free(1, 5)) {
        const $295 = $u($294);
        x = $295[0];
        y = $295[1];
        $set(area.items, [x, y], "note");
        area.note = $get(lore, (level - 1));
      }
    }
    if (($T(last) && $eq(lid, world.get("dossier")) && !$in("dossier", flags))) {
      r = $get(rooms, -2);
      spots = (() => {
        const $r = [];
        let x, y;
        for (let $297 = $get(r, 0), $297e = ($get(r, 2) + 1); $297 < $297e; $297 += 1) {
          x = $297;
          for (let $298 = $get(r, 1), $298e = ($get(r, 3) + 1); $298 < $298e; $298 += 1) {
            y = $298;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      for (const $299 of free(1, 0, spots)) {
        const $300 = $u($299);
        x = $300[0];
        y = $300[1];
        $set(area.items, [x, y], "note");
        area.dossier = [x, y];
      }
    }
    for (const $301 of free(rng.randint(1, 2), 4)) {
      const $302 = $u($301);
      x = $302[0];
      y = $302[1];
      $set(area.hidden, [x, y], rng.choice(["cash", "snack", "gadget", "cash"]));
    }
    for (const $303 of free(rng.randint(1, 3), 5)) {
      const $304 = $u($303);
      x = $304[0];
      y = $304[1];
      area.traps.add([x, y]);
    }
    n = ((1 + level) + Math.floor(info.tier / 2));
    for (const $305 of free(n, 8)) {
      const $306 = $u($305);
      x = $306[0];
      y = $306[1];
      if (($in([x, y], end_cells) && $T(last))) {
        continue;
      }
      kinds = info.monsters;
      kind = ((rng.random() < 0.7) ? $get(kinds, $min2(($b.len(kinds) - 1), rng.randrange((1 + level)))) : rng.choice(kinds));
      $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {rng: rng}));
    }
    return area;
  };
  $M.make_dungeon = make_dungeon;
  CLUES = $d(["case", "Dr. Fizzwick: find the four Disco Shards and bring them to her in the science lab at Marigold Bay High, then get the Hyperdisco spinning in the gym at the Formal (Saturday, 8 pm to midnight).", "boiler_known", "The boiler room under the school: down the hatch in the janitor's closet. The janitor has the keys.", "mall_known", "The Seaview Mall sub-basement, behind the EMPLOYEES ONLY door at the end of the food court. The mall cop guards it.", "sewer_known", "The storm drain on the beach, south of the pier: a rusty grate, glowing green at night.", "saucer_known", "A crashed saucer in the hills north of town, behind Lover's Point, near where the hill path ends.", "arcade_known", "The OUT OF ORDER machine in the corner of the Galaxy Arcade. It takes ten tokens, and some fixing.", "drivein_known", "Under the projection booth at the Starlite Drive-In: the old monster-movie reels. The projectionist might let you down.", "dossier", "A grey dossier stamped SNORR: 'Agent in place: {agent_full}, {agent_title}.' Ask them about SNORR, and see what happens.", "suspect", "You figured something out: {agent_full} lied to you about Snorr.", "sub", "The grey substitute teacher was taking orders from {agent_full}, {agent_title}. Ask them about SNORR.", "greyed", "Somebody greyed the former bully with a Snorrian Boredom Ray. She remembers who: {agent_full}, {agent_title}, who said 'this is for your own good' in a very flat voice. Ask them about SNORR.", "final", "All four shards are in! Dr. Fizzwick has rebuilt the Hyperdisco in the gym. Be there Saturday between 8 pm and midnight, and switch it on (walk into it)."]);
  $M.CLUES = CLUES;
  MUSIC = $d(["city", $d(["tempo", 300, "bar", 8, "chords", "E E A A  B A E B", "lead", ["square", 0.25, 0.07], "melody", "\n            E5 - G#5 - B5 - G#5 -  | E5 - - - B4 - - -     |\n            A4 - C#5 - E5 - C#5 -  | A4 - - - . . E5 -     |\n            F#5 - D#5 - B4 - D#5 - | E5 - C#5 - A4 - C#5 - |\n            B4 - G#4 - E4 - G#4 -  | B4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . R2 R3 . R2 F2 ."], ["square", 0.25, 0.03, ". T4 . F4 . T4 . F4"]], "drums", "k . h . s . h ."]), "inside", $d(["tempo", 220, "bar", 8, "chords", "C Am F G  C Am Dm G", "lead", ["square", 0.5, 0.06], "melody", "\n            E5 - - G5 - - E5 -  | C5 - - - A4 - - -  |\n            A4 - C5 - F5 - E5 - | D5 - - - B4 - . .  |\n            E5 - G5 - C6 - B5 - | A5 - - - E5 - - -  |\n            F5 - E5 - D5 - A4 - | B4 - D5 - G4 - . .", "voices", [["triangle", 0.5, 0.2, "R2 - . F2 - . R2 ."], ["square", 0.25, 0.03, "T4 . F4 T4 . F4 . ."]], "drums", "k . h . k h . h"]), "dungeon", $d(["tempo", 170, "bar", 8, "chords", "Em Em C B  Am Em B B", "lead", ["square", 0.125, 0.065], "melody", "\n            E4 - G4 - B4 - - -   | C5 - B4 - G4 - - -   |\n            E4 - - - G4 - C5 -   | B4 - - - D#5 - - -   |\n            C5 - A4 - E4 - - -   | G4 - E4 - B3 - - -   |\n            F#4 - A4 - D#4 - - - | B3 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 - R2 - R3 - R2 -"], ["square", 0.125, 0.025, "R3 . F3 . R4 . F3 ."]], "drums", "k . . h k . s ."]), "disco", $d(["tempo", 240, "bar", 8, "chords", "Am Am Dm Dm  G G C E", "lead", ["square", 0.25, 0.07], "melody", "\n            A4 - A5 - A4 - A5 -  | G5 - E5 - C5 - E5 -  |\n            D5 - D6 - D5 - D6 -  | C6 - A5 - F5 - A5 -  |\n            B4 - D5 - G5 - B5 -  | D6 - B5 - G5 - D5 -  |\n            E5 - G5 - C6 - G5 -  | G#5 - B5 - E6 - . .", "voices", [["triangle", 0.5, 0.22, "R2 R3 R2 R3 R2 R3 R2 R3"], ["square", 0.25, 0.03, "T4 . F4 . T4 . F4 ."]], "drums", "k h s h k h s h"])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Hyperspace Homeroom";
  $M.TITLE = TITLE;
  BANNER_FONT = ["Helvetica", 16, "bold italic"];
  $M.BANNER_FONT = BANNER_FONT;
  MENU_SELECT = "#3a2050";
  $M.MENU_SELECT = MENU_SELECT;
  PANEL = "#1a1430";
  $M.PANEL = PANEL;
  LOG_BG = "#100c20";
  $M.LOG_BG = LOG_BG;
  INK = "#f0eaff";
  $M.INK = INK;
  INK_DIM = "#a89ec8";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#ff7ad0";
  $M.ACCENT = ACCENT;
  GOOD = "#8af0a0";
  $M.GOOD = GOOD;
  BAD = "#ff8a7a";
  $M.BAD = BAD;
  TALK = "#8fe0ff";
  $M.TALK = TALK;
  GOLD = "#ffd860";
  $M.GOLD = GOLD;
  MAD = "#d8a0ff";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "roll", "#7a7098"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "sheet", "journal"];
  $M.PAGED = PAGED;
  HELP = "HYPERSPACE HOMEROOM\n\nArrow keys / WASD   move; walk into people to talk,\n                    into doors to go in, into monsters to\n                    clobber them (with what you hold)\nSpace               wait\nTap or click        walk there; next to you: step, clobber\n                    or talk; on you: wait\nE                   search here (Smarts)\nF + direction       fire what you hold (zap gun, goop gun)\nC                   use a power       U  use a gadget or snack\nG                   get in or out of your wheels (outdoors)\nI                   your Teener: Stats, Knacks, powers\nJ                   journal: the shards, clues, errands\nM                   map of Marigold Bay\n+ / -               zoom      V sound      B music\nN                   new game\n\nRolls: a die plus a Stat (plus a Knack) against a die plus a\ndifficulty; ties go to the other side.\n\nTalking: choose or type a word. Everyone knows NAME, JOB,\nNEWS and BYE; words in CAPITALS are worth asking about, and\nworth looking up: walk into the library's shelves. Ask\nsomeone to the FORMAL, if you dare.\n\nBonk: hits cost Bonk. At zero you stand about looking stupid\nfor a turn or more, then bounce back. RWP: your folks. Be\nhome by curfew (11 on school nights), go to class (8 to 3),\ndon't wreck the town. Below zero, you're grounded.\n\nBring the Disco Shards to Dr. Fizzwick in the science lab.\nThe Formal: Saturday, 8 pm to midnight, in the gym.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX fires, Y powers, LB gadgets, RB journal, View map, Start\nmenu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["search", "Search", $attr(self, "search")], ["fire", "Fire", $attr(self, "ready_fire")], ["power", "Power", $attr(self, "choose_power")], ["use", "Use", $attr(self, "use_menu")], ["wheels", "Wheels", $attr(self, "wheels")], ["sheet", "Teener", $attr(self, "show_sheet")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.funk = 0;
      self.heard = [];
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ready_fire"), "y", $attr(self, "choose_power"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "journal")]));
    },
    roll_teener: $static((rng = random) => {
      let stats;
      stats = (($307) => {
        const $r = new $D();
        let s;
        for (const $308 of $307) {
          s = $308;
          $r.set(s, rng.randint(1, 6));
        }
        return $r;
      })(STATS);
      return $d(["stats", stats, "tables", (($309) => {
        const $r = new $D();
        let t;
        for (const $310 of $309) {
          t = $310;
          $r.set(t, rng.randint(1, 6));
        }
        return $r;
      })(ALIEN_TABLES), "human", $add(rng.randint(1, 6), rng.randint(1, 6)), "knack_die", rng.randint(1, 6), "allowance", $mul(5, $add(rng.randint(1, 6), rng.randint(1, 6))), "weeks", rng.randint(1, 6)]);
    }),
    powers_of: $static((kind, rolled, tables) => {
      let out, pw, got;
      if ((kind === "Human")) {
        got = ["Fake Out", $get(HUMAN_TABLE, $get(rolled, "human"))];
      } else {
        got = (($311) => {
          const $r = [];
          let t;
          for (const $312 of $311) {
            t = $312;
            $r.push($get($get(ALIEN_TABLES, t), ($get($get(rolled, "tables"), t) - 1)));
          }
          return $r;
        })(tables);
      }
      out = [];
      for (const $313 of got) {
        pw = $313;
        if (((pw !== "Nothing") && !$in(pw, out))) {
          $n.append(out, pw);
        }
      }
      return out;
    }),
    make_teener: $static((who) => {
      let rolled, stats, c, knacks, points, powers, cash, wheels, p, k;
      rolled = $get(who, "rolled");
      stats = $dict($get(who, "stats"));
      c = $get(CLIQUES, $get(who, "clique"));
      knacks = $d([]);
      points = $get(rolled, "knack_die");
      while (((points > 0) && (($314) => {
        let k;
        for (const $315 of $314) {
          k = $315;
          if ((knacks.get(k, 0) < 3)) return true;
        }
        return false;
      })($get(c, "knacks")))) {
        for (const $316 of $get(c, "knacks")) {
          k = $316;
          if (($T(points) && (knacks.get(k, 0) < 3))) {
            $set(knacks, k, (knacks.get(k, 0) + 1));
            points = (points - 1);
          }
        }
      }
      powers = $b.list($get(who, "powers"));
      cash = $mul($get(rolled, "allowance"), $get(rolled, "weeks"));
      if ($in("Filthy Rich", powers)) {
        cash = (cash + 500);
      }
      wheels = [];
      if (($get(who, "kind") === "Human")) {
        $n.append(wheels, "car");
      } else if (!$in("Teleport", powers)) {
        $n.append(wheels, "saucer");
      }
      p = $d(["name", $get(who, "name"), "kind", $get(who, "kind"), "sex", $get(who, "sex"), "clique", $get(who, "clique"), "stats", stats, "knacks", knacks, "powers", powers, "traits", $b.list($get(c, "traits")), "cash", cash, "allowance", $get(rolled, "allowance"), "items", $dict($get(c, "items")), "gadgets", $add(["Fists"], $b.list($get(c, "gadgets"))), "tp", 0, "tp_total", 0, "freak", null, "out", 0, "fainted", false, "held", 0, "on", $d([]), "rest", $d([]), "flying", false, "driving", null, "wheels", wheels, "date", null, "wishes", [0, 3], "swapped", false, "rocket", false, "grounded", false, "slept", 0, "rwp", $get(stats, "RWP"), "rwp_lost", 0]);
      $set(p, "weapon", $get($get(p, "gadgets"), -1));
      $set(p, "bonk", ($get(stats, "Bonk") + ($in("Toughness", powers) ? 4 : 0)));
      return p;
    }),
    ask_teener: function (done, title = "A new Teener") {
      const self = this;
      let rng, state, sex0, who_of, bump, toggle, sheet, reroll, check, chosen;
      rng = random.Random();
      state = $d(["rolled", self.roll_teener(), "pool", 0, "tables", ["Getting Around", "Blasting", "Body Stuff"]]);
      $set(state, "stats", $dict($get($get(state, "rolled"), "stats")));
      sex0 = rng.choice("MF");
      who_of = (w) => {
        let powers;
        powers = self.powers_of($get(w, "kind"), $get(state, "rolled"), $get(state, "tables"));
        return $d(["name", $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 20), () => "Teener"), "sex", $get(w, "sex"), "kind", $get(w, "kind"), "clique", $get(w, "clique"), "stats", $dict($get(state, "stats")), "rolled", $get(state, "rolled"), "powers", powers]);
      };
      bump = (s, d) => {
        let st;
        st = $get(state, "stats");
        if (((d < 0) && ($get(st, s) > 1))) {
          { const $317 = st, $318 = s; $set($317, $318, ($get($317, $318) - 1)); }
          { const $319 = state, $320 = "pool"; $set($319, $320, ($get($319, $320) + 1)); }
        } else if (((d > 0) && ($get(st, s) < 6) && ($get(state, "pool") > 0))) {
          { const $321 = st, $322 = s; $set($321, $322, ($get($321, $322) + 1)); }
          { const $323 = state, $324 = "pool"; $set($323, $324, ($get($323, $324) - 1)); }
        }
        return null;
      };
      toggle = (t) => {
        let ts;
        ts = $get(state, "tables");
        if ($in(t, ts)) {
          $n.remove(ts, t);
        } else {
          $n.append(ts, t);
          if (($b.len(ts) > 3)) {
            $n.pop(ts, 0);
          }
        }
        return null;
      };
      sheet = (w) => {
        let p, lines;
        p = self.make_teener(who_of(w));
        lines = [$fmt("Bonk %d   Cash $%d (allowance $%d a week)", [$get(p, "bonk"), $get(p, "cash"), $get(p, "allowance")]), "", ("Knacks: " + $n.join(", ", (($325) => {
          const $r = [];
          let kv;
          for (const $326 of $325) {
            kv = $326;
            $r.push($fmt1("%s +%d", kv));
          }
          return $r;
        })($get(p, "knacks").items()))), "", ("Powers: " + $or($n.join(", ", $get(p, "powers")), () => "none")), "", ("Gadgets: " + $n.join(", ", $or($add($slice($get(p, "gadgets"), 1), $b.list($get(p, "items"))), () => ["none"]))), ("Wheels: " + $or($n.join(", ", $get(p, "wheels")), () => "none (you teleport)")), "", ("Traits: " + $n.join(", ", $get(p, "traits")))];
        return [[$add(($get(KINDS, $get(w, "kind")) + "\n\n"), $get($get(CLIQUES, $get(w, "clique")), "desc")), INK_DIM, F("Helvetica", 12)], [$n.join("\n", lines), INK, F(...MONO)]];
      };
      reroll = (w) => {
        $set(state, "rolled", self.roll_teener());
        $set(state, "stats", $dict($get($get(state, "rolled"), "stats")));
        $set(state, "pool", 0);
        return null;
      };
      check = (w) => {
        if ($T($get(state, "pool"))) {
          return $fmt("Put the %d point%s back first!", [$get(state, "pool"), (($get(state, "pool") > 1) ? "s" : "")]);
        }
        return null;
      };
      chosen = (w) => {
        done(((w == null) ? null : who_of(w)));
        return null;
      };
      self.shell.ask_form(title, $d(["heading", ["Who are you?", F("Helvetica", 16, "bold italic")], "name", rng.choice(((sex0 === "M") ? MALE : FEMALE)), "sexes", [["M", "Guy"], ["F", "Girl"]], "sex", sex0, "fields", [$d(["kind", "choice", "key", "kind", "label", "What", "values", $b.list(KINDS), "default", "Human"]), $d(["kind", "choice", "key", "clique", "label", "Clique", "values", $b.list(CLIQUES), "default", "Jock", "bold", true]), $d(["kind", "points", "label", "Stats (move points: - then +)", "keys", $b.list(STATS), "width", 12, "column", 1, "line", ((s) => $fmt("%-8s %d", [s, $get($get(state, "stats"), s)])), "bump", bump]), $d(["kind", "text", "colour", GOLD, "column", 1, "fn", ((w) => ($T($get(state, "pool")) ? $fmt1("Points in hand: %d", $get(state, "pool")) : ""))]), $d(["kind", "checks", "label", "Alien power tables (pick 3)", "column", 1, "items", (($327) => {
        const $r = [];
        let t;
        for (const $328 of $327) {
          t = $328;
          $r.push([t, t, true]);
        }
        return $r;
      })(ALIEN_TABLES), "on", ((t) => $in(t, $get(state, "tables"))), "toggle", toggle])], "sheet", sheet, "sheet_wrap", 330, "actions", [["Roll again", reroll]], "check", check]), chosen);
      return null;
    },
    default_teener: $static(() => {
      let rolled;
      rolled = Game.roll_teener();
      return $d(["name", "Teener", "sex", "F", "kind", "Human", "clique", "Jock", "stats", $dict($get(rolled, "stats")), "rolled", rolled, "powers", Game.powers_of("Human", rolled, [])]);
    }),
    new_game: function (who = null) {
      const self = this;
      let area, desk, p, chosen;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              w = self.default_teener();
            }
            self.new_game(w);
            return null;
          };
          self.ask_teener(chosen);
          return null;
        }
        who = self.default_teener();
      }
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_teener(who);
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.shards = [];
      self.returned = [];
      self.side = $d([]);
      self.turn = 0;
      self.funk = 0;
      self.city = null;
      self.reset_view();
      self.shell.log_clear();
      self.city_pos = $b.list(self.door_of("school"));
      area = self.get_area(["bld", "school"]);
      self.flags.add("been:school");
      desk = (() => {
        let y, x;
        for (let $330 = 0, $330e = area.h; $330 < $330e; $330 += 1) {
          y = $330;
          for (let $331 = 0, $331e = area.w; $331 < $331e; $331 += 1) {
            x = $331;
            if (!((($get($get(area.grid, y), x) === "desk") && $in($get($get(area.grid, (y + 1)), x), INSIDE_FLOOR)))) continue;
            return [x, (y + 1)];
          }
        }
        return $stop();
      })();
      { const $332 = area, $333 = $b.list(desk);
        self.area = $332;
        self.pos = $333;
      }
      p = self.p;
      self.say("Marigold Bay, California. Monday, three o'clock: the last bell.", "quest");
      self.say($fmt("%s, a %s %s, is stuffing books into a backpack when the PA crackles:", [$get(p, "name"), $n.lower($get(p, "kind")), $n.lower($get(p, "clique"))]));
      self.say($fmt1("ATTENTION. WOULD %s PLEASE REPORT TO DR. FIZZWICK IN THE SCIENCE LAB. IMMEDIATELY. THIS IS NOT A DRILL. WELL, IT IS A LITTLE BIT A DRILL.", $n.upper($get(p, "name"))), "talk");
      self.say("The science lab is up the hall, to the east. Arrow keys or WASD move; walk into people to talk. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $334 of ["name", "kind", "stats", "knacks", "bonk", "rwp", "powers", "clique"]) {
        k = $334;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad Teener");
        }
      }
      if ((!$in($get(p, "weapon"), GADGETS) || !$in($get(p, "clique"), CLIQUES))) {
        throw $err("ValueError", "bad gadget");
      }
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.swap_world();
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.shards = $b.list(g.get("shards", []));
      self.returned = $b.list(g.get("returned", []));
      self.side = (($335) => {
        const $r = new $D();
        let k, v;
        for (const $336 of $335) {
          const $337 = $u($336);
          k = $337[0];
          v = $337[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.turn = $b.int(g.get("turn", 0));
      self.funk = 0;
      self.city = null;
      self.reset_view();
      city = self.get_area(["city"]);
      city.seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      self.city_pos = g.get("city_pos");
      self.surface = g.get("surface");
      if ($T(self.surface)) {
        self.surface = [$b.tuple($get(self.surface, 0)), $get(self.surface, 1)];
      }
      key = $b.tuple($get(g, "key"));
      self.area = self.get_area(key);
      self.pos = (($338) => {
        const $r = [];
        let v;
        for (const $339 of $338) {
          v = $339;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      if (!($T(self.can_stand(...self.pos)))) {
        self.pos = $b.list(self.area.start);
      }
      {
        const $340 = 0;
        $set(p, "out", $340);
        $set(p, "held", $340);
      }
      self.say($fmt1("Marigold Bay, %s.", self.date_text()), "quest");
      self.say($fmt1("Welcome back, %s. Press ? for help.", $get(p, "name")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      } else if ((self.turn >= DEADLINE)) {
        self.doom();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "shards", self.shards, "returned", self.returned, "side", self.side, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T($getattr(self, "surface", null)) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    get_area: function (key) {
      const self = this;
      let w, area, m, lid, level;
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        area = make_city(w, self.flags);
        self.populate_city(area);
        area.lit = (() => {
          const $r = new $S();
          let y, x, dx, dy;
          for (let $342 = 0, $342e = area.h; $342 < $342e; $342 += 1) {
            y = $342;
            for (let $343 = 0, $343e = area.w; $343 < $343e; $343 += 1) {
              x = $343;
              if (!(($get($get(area.grid, y), x) === "lamp"))) continue;
              for (let $344 = -2, $344e = 3; $344 < $344e; $344 += 1) {
                dx = $344;
                for (let $345 = -2, $345e = 3; $345 < $345e; $345 += 1) {
                  dy = $345;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 3))) continue;
                  $r.add([(x + dx), (y + dy)]);
                }
              }
            }
          }
          return $r;
        })();
      } else if (($get(key, 0) === "bld")) {
        if ((!$in($get(key, 1), SITES) && !$in($get(key, 1), BIG_SITES))) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, $get(key, 1));
        for (const $346 of area.mobs) {
          m = $346;
          self.give_errand(m);
        }
        if (($get(key, 1) === "gym")) {
          self.dress_gym(area);
        }
        self.apply_swaps(area);
        if (($get(key, 1) === "home")) {
          area.mobs = (($347) => {
            const $r = [];
            let m;
            for (const $348 of $347) {
              m = $348;
              if (!(((m.role !== "dad") || !(((8 <= self.now().hour) && (self.now().hour < 18))) || (self.now().weekday() >= 5)))) continue;
              $r.push(m);
            }
            return $r;
          })(area.mobs);
        }
      } else if (($get(key, 0) === "dun")) {
        { const $349 = $get(key, 1), $350 = $b.int($get(key, 2));
          lid = $349;
          level = $350;
        }
        if ((!$in(lid, LEADS) || !(((1 <= level) && (level <= $get(LEADS, lid).levels))))) {
          throw $err("ValueError", "bad level");
        }
        area = make_dungeon(w, lid, level, self.flags);
        key = area.key;
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      return area;
    },
    populate_city: function (area) {
      const self = this;
      let rng, streets, doorsteps, i, fisher, guard, snack, m, x, y;
      rng = random.Random($fmt1("%s:folk", $get(self.world, "seed")));
      streets = (() => {
        const $r = [];
        let y, x;
        for (let $352 = 0, $352e = area.h; $352 < $352e; $352 += 1) {
          y = $352;
          for (let $353 = 0, $353e = area.w; $353 < $353e; $353 += 1) {
            x = $353;
            if (!(($in($get($get(area.grid, y), x), ["street", "boardwalk"]) && ((6 <= y) && (y <= 54))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      area.folk = [];
      doorsteps = (($354) => {
        const $r = new $S();
        let x, y, dx, dy;
        for (const $355 of $354) {
          const $356 = $u($355);
          x = $356[0];
          y = $356[1];
          for (const $357 of DIRS) {
            const $358 = $u($357);
            dx = $358[0];
            dy = $358[1];
            $r.add([$add(x, dx), $add(y, dy)]);
          }
        }
        return $r;
      })(area.links);
      streets = (($359) => {
        const $r = [];
        let s;
        for (const $360 of $359) {
          s = $360;
          if (!(!$in(s, doorsteps))) continue;
          $r.push(s);
        }
        return $r;
      })(streets);
      for (let $361 = 0, $361e = 24; $361 < $361e; $361 += 1) {
        i = $361;
        {
          const $362 = rng.choice(streets);
          const $363 = $u($362);
          x = $363[0];
          y = $363[1];
        }
        if ($T(area.mob_at(x, y))) {
          continue;
        }
        m = make_folk(self.world, rng, i, x, y);
        $n.append(area.folk, m);
      }
      fisher = make_person(self.world, "fisherman", 2, $get(PIER_Y, 0));
      guard = make_person(self.world, "lifeguard", 12, 26);
      { const $364 = new $S(["sand"]), $365 = [12, 26];
        guard.roam = $364;
        guard.home = $365;
      }
      snack = make_person(self.world, "snack", 16, 20);
      area.mobs = $add($b.list(area.folk), [fisher, guard, snack]);
      self.place_sweetheart(area);
      self.apply_swaps(area);
      for (const $366 of area.mobs) {
        m = $366;
        self.give_errand(m);
      }
      self.release_cats(area);
      return null;
    },
    dress_gym: function (area) {
      const self = this;
      let spots, rng, n, name, i, date, y, row, x, m, dad, t;
      if (($b.len(self.returned) >= 4)) {
        { let $367n = 0; for (const $367 of area.grid) {
          y = $367n++;
          row = $367;
          { let $368n = 0; for (const $368 of row) {
            x = $368n++;
            t = $368;
            if (((t === "disco_dark") && $in("won", self.flags))) {
              $set(row, x, "disco");
            }
          } }
        } }
      }
      if ((self.turn < FORMAL)) {
        return null;
      }
      area.mobs = (($369) => {
        const $r = [];
        let m;
        for (const $370 of $369) {
          m = $370;
          if (!$in(m.role, ["coach", "prepkid"])) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $372 = 3, $372e = 7; $372 < $372e; $372 += 1) {
          y = $372;
          for (let $373 = 2, $373e = (area.w - 2); $373 < $373e; $373 += 1) {
            x = $373;
            if (!(($get($get(area.grid, y), x) === "gymfloor"))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random(Math.floor(self.turn / 60));
      rng.shuffle(spots);
      { let $374n = 0; for (const $374 of ["Judge Glorp of Glorbia", "Judge Vexa of the Crab Nebula", "Judge Mmmf of Rigel VII"]) {
        n = $374n++;
        name = $374;
        { const $375 = (3 + (n * 5)), $376 = 2;
          x = $375;
          y = $376;
        }
        if (($get($get(area.grid, y), x) !== "gymfloor")) {
          {
            const $377 = $n.pop(spots);
            const $378 = $u($377);
            x = $378[0];
            y = $378[1];
          }
        }
        m = Mob("judge", name, x, y);
        m.judge = n;
        m.title = "a Galactic party judge";
        m.greet = random.choice(["This party is... adequate so far.", "Where is the famous Hyperdisco?", "On my planet the dancing has more legs."]);
        m.talk = $d(["job", "I judge parties for the Galactic Registry of Fun Planets.", "news", "We leave at midnight. With or without dancing.", "hype", "We have heard of it. We have not SEEN it."]);
        $n.append(area.mobs, m);
      } }
      for (let $379 = 0, $379e = 5; $379 < $379e; $379 += 1) {
        i = $379;
        if (!$T(spots)) {
          break;
        }
        {
          const $380 = $n.pop(spots);
          const $381 = $u($380);
          x = $381[0];
          y = $381[1];
        }
        m = make_folk(self.world, rng, (100 + i), x, y);
        m.roam = new $S(["gymfloor"]);
        $n.append(area.mobs, m);
      }
      date = self.p.get("date");
      if (((date === "sweetie") && $T(spots) && !((($382) => {
        let m;
        for (const $383 of $382) {
          m = $383;
          if ($T(self.is_date(m))) return true;
        }
        return false;
      })(area.mobs)))) {
        {
          const $384 = $n.pop(spots);
          const $385 = $u($384);
          x = $385[0];
          y = $385[1];
        }
        m = Mob("sweetie", $get(self.p, "sweetie"), x, y);
        self.make_sweetie(m, $get(self.p, "sweetie"));
        m.roam = new $S(["gymfloor"]);
        m.greet = "You came! I mean, of course you came. You're my DATE. I made you a cookie corsage. It's a cookie.";
        $n.append(area.mobs, m);
      } else if (($T(date) && (date !== "sweetie") && $T(spots) && !((($386) => {
        let m;
        for (const $387 of $386) {
          m = $387;
          if ($eq(m.role, date)) return true;
        }
        return false;
      })(area.mobs)))) {
        {
          const $388 = $n.pop(spots);
          const $389 = $u($388);
          x = $389[0];
          y = $389[1];
        }
        $n.append(area.mobs, make_person(self.world, date, x, y));
      }
      if ($T(spots)) {
        {
          const $390 = $n.pop(spots);
          const $391 = $u($390);
          x = $391[0];
          y = $391[1];
        }
        $n.append(area.mobs, make_person(self.world, "fizzwick", x, y));
      }
      if ($T(spots)) {
        {
          const $392 = $n.pop(spots);
          const $393 = $u($392);
          x = $393[0];
          y = $393[1];
        }
        dad = make_person(self.world, "dad", x, y);
        dad.title = "your dad, chaperoning";
        dad.greet = random.choice(["I'm not here! Pretend I'm not here! ...Hi!", "Is this what the kids call 'the hustle'?", "Your mother says I'm not allowed to do the Sprinkler. I'm going to do the Sprinkler."]);
        dad.roam = new $S(["gymfloor"]);
        $n.append(area.mobs, dad);
      }
      return null;
    },
    go_outside: function () {
      const self = this;
      let a, city;
      a = self.area;
      if (((a.site === "home") && $T($get(self.p, "grounded")) && !$in("sneaked", self.flags))) {
        self.grounded_door();
        return null;
      }
      if (((a.site === "gym") && (($394) => {
        let m;
        for (const $395 of $394) {
          m = $395;
          if ((m.kind === "borelord")) return true;
        }
        return false;
      })(a.mobs))) {
        self.say("The doors are jammed with grey goo. You'll have to deal with the Bore-Lord first!", "bad");
        return null;
      }
      city = self.get_area(["city"]);
      self.cache = (($396) => {
        const $r = new $D();
        let k, v;
        for (const $397 of $396) {
          const $398 = $u($397);
          k = $398[0];
          v = $398[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.enter(city, $or(self.city_pos, () => city.start));
      self.say($fmt1("You step out into %s.", district(...self.pos)), "info");
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let kind, what, area;
      {
        const $399 = link;
        const $400 = $u($399);
        kind = $400[0];
        what = $400[1];
      }
      if ((kind === "bld")) {
        if ($T($get(self.p, "driving"))) {
          self.say("You park, and go in.", "info");
          $set(self.p, "driving", null);
        }
        self.city_pos = $b.list(self.pos);
        if ((what === "gym")) {
          $n.pop(self.cache, ["bld", "gym"], null);
        }
        if ((what === "home")) {
          $n.pop(self.cache, ["bld", "home"], null);
        }
        area = self.get_area(["bld", what]);
        self.flags.add(("been:" + what));
        self.say($fmt1("You go into %s.", area.name), "info");
        self.enter(area, area.start);
        if ((what === "gym")) {
          self.gym_arrival();
        }
        return null;
      }
      self.at_lead(what, x, y);
      return null;
    },
    descend: function (lid) {
      const self = this;
      let area;
      if ((self.area.kind === "city")) {
        self.city_pos = $b.list(self.pos);
      }
      $set(self.p, "driving", null);
      self.surface = [self.area.key, $b.list(self.pos)];
      area = self.get_area(["dun", lid, 1]);
      self.say($fmt1("You go down into %s.", $get($n.split(area.name, ","), 0)), "info");
      self.enter(area, area.start, "stairs");
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, area, key, pos;
      {
        const $401 = self.area.key;
        const $402 = $u($401);
        _ = $402[0];
        lid = $402[1];
        level = $402[2];
      }
      if (($add(level, delta) === 0)) {
        {
          const $403 = self.surface;
          const $404 = $u($403);
          key = $404[0];
          pos = $404[1];
        }
        self.cache = (($405) => {
          const $r = new $D();
          let k, v;
          for (const $406 of $405) {
            const $407 = $u($406);
            k = $407[0];
            v = $407[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You climb back up, into the sunshine (or whatever it is up there now).", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You go %s to level %d.", [((delta > 0) ? "down" : "up"), $add(level, delta)]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    on: function (power) {
      const self = this;
      let p;
      p = self.p;
      if ($in(power, $get(p, "on"))) {
        return true;
      }
      if ((power === "Bounce")) {
        return ($in("Bounce", $get(p, "powers")) || $in("spring shoes", $get(p, "items")));
      }
      if ((power === "Super Strength")) {
        return ($in("Super Strength", $get(p, "powers")) || $in("Monster Out", $get(p, "on")) || $in("Lose It", $get(p, "on")));
      }
      if ((power === "Super Speed")) {
        return ($in("Super Speed", $get(p, "powers")) || $in("Lose It", $get(p, "on")));
      }
      return false;
    },
    max_bonk: function () {
      const self = this;
      let p;
      p = self.p;
      return (($get($get(p, "stats"), "Bonk") + (($in("Toughness", $get(p, "powers")) || $in("Lose It", $get(p, "on"))) ? 4 : 0)) + ($in("Monster Out", $get(p, "on")) ? 4 : 0));
    },
    stat: function (name) {
      const self = this;
      let p, v;
      p = self.p;
      if ((name === "RWP")) {
        return $get(p, "rwp");
      }
      v = $get($get(p, "stats"), name);
      if (((name === "Looks") && $in("timestop makeup", $get(p, "items")))) {
        v = (v + 1);
      }
      if (((name === "Bod") && $in("Monster Out", $get(p, "on")))) {
        v = (v + 2);
      }
      if (((name === "Smarts" || name === "Cool") && $T(self.tired()))) {
        v = (v - 1);
      }
      return v;
    },
    knack: function (ctx) {
      const self = this;
      let best, k, n;
      best = [null, 0];
      for (const $408 of $get(self.p, "knacks").items()) {
        const $409 = $u($408);
        k = $409[0];
        n = $409[1];
        if (($eq($get($get(KNACKS, k), 1), ctx) && $gt(n, $get(best, 1)))) {
          best = [k, n];
        }
      }
      return best;
    },
    tired: function () {
      const self = this;
      return ($sub(self.turn, $get(self.p, "slept")) > ((18 * 60) + $mul((15 * 60), ($get(self.p, "slept") === 0))));
    },
    stat_roll: $f(function (stats, ctx = null, diff = 0, bonus = 0, label = null, quiet = false) {
      const self = this;
      let best, k, kn, mine, theirs, total, against, margin, parts;
      if (typeof stats === "string") {
        stats = [stats];
      }
      best = $b.max(stats, $attr(self, "stat"), null);
      {
        const $410 = ($T(ctx) ? self.knack(ctx) : [null, 0]);
        const $411 = $u($410);
        k = $411[0];
        kn = $411[1];
      }
      if (((best === "Luck") && $in("Lucky Break", $get(self.p, "powers")))) {
        bonus = (bonus + 2);
      }
      { const $412 = random.randint(1, 6), $413 = random.randint(1, 6);
        mine = $412;
        theirs = $413;
      }
      total = $add($add($add(mine, self.stat(best)), kn), bonus);
      against = $add(theirs, diff);
      margin = $sub(total, against);
      if (!$T(quiet)) {
        parts = [$fmt("%s %d", [best, self.stat(best)])];
        if ($T(k)) {
          $n.append(parts, $fmt("%s %d", [k, kn]));
        }
        if ($T(bonus)) {
          $n.append(parts, $fmt1("%+d", bonus));
        }
        self.say($fmt("[%s%s + die %d = %d vs %d: %s]", [($T(label) ? (label + ": ") : ""), $n.join(" + ", parts), mine, total, against, ((margin > 0) ? "made it" : "no good")]), "roll");
      }
      return margin;
    }, ["stats", "ctx", "diff", "bonus", "label", "quiet"]),
    ok: $f(function (...a) {
      const self = this;
      const kw = $rest(a);
      return ($K(self.stat_roll, self, [...a], {}, kw) > 0);
    }, [], "last"),
    lose_rwp: function (n, why) {
      const self = this;
      let p, before;
      p = self.p;
      before = $get(p, "rwp");
      $set(p, "rwp", $max2(-5, $sub($get(p, "rwp"), n)));
      { const $415 = p, $416 = "rwp_lost"; $set($415, $416, $iadd($get($415, $416), n)); }
      self.say($fmt("%s RWP -%d (now %d).", [why, n, $get(p, "rwp")]), "bad");
      if ((($get(p, "rwp") < 0) && (0 <= before))) {
        self.say("Your folks are going to ground you for this.", "bad");
      }
      return null;
    },
    gain_rwp: function (n, why) {
      const self = this;
      let p, old;
      p = self.p;
      old = $get(p, "rwp");
      $set(p, "rwp", $min2($get($get(p, "stats"), "RWP"), $add($get(p, "rwp"), n)));
      if ($gt($get(p, "rwp"), old)) {
        self.say($fmt("%s RWP +%d (now %d).", [why, $sub($get(p, "rwp"), old), $get(p, "rwp")]), "good");
      }
      return null;
    },
    tally: function (key, n = 1) {
      const self = this;
      let t;
      t = self.p.setdefault("tally", $d([]));
      $set(t, key, $add(t.get(key, 0), n));
      return null;
    },
    gain_tp: function (n, why) {
      const self = this;
      { const $417 = self.p, $418 = "tp"; $set($417, $418, $iadd($get($417, $418), n)); }
      { const $419 = self.p, $420 = "tp_total"; $set($419, $420, $iadd($get($419, $420), n)); }
      self.say($fmt("+%d Teener Point%s, %s.", [n, ((n > 1) ? "s" : ""), why]), "gold");
      return null;
    },
    clock: function () {
      const self = this;
      let t;
      t = self.now();
      return [(Math.floor(self.turn / DAY) + 1), t.hour];
    },
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("%s %d:%02d %s", [t.strftime("%a"), ($modn((t.hour - 1), 12) + 1), t.minute, ((t.hour < 12) ? "am" : "pm")]);
    },
    school_time: function () {
      const self = this;
      let t;
      t = self.now();
      return ((t.weekday() < 5) && ($le($get(SCHOOL_HOURS, 0), t.hour) && $lt(t.hour, $get(SCHOOL_HOURS, 1))) && (self.day_no() >= 1));
    },
    curfew: function () {
      const self = this;
      let wd;
      wd = ((self.now().hour >= 5) ? self.now().weekday() : $sub(self.now(), $K(datetime.timedelta, datetime, [], {days: 1})).weekday());
      return $d([4, 24, 5, 25]).get(wd, 23);
    },
    at_home: function () {
      const self = this;
      return $eq(self.area.key, ["bld", "home"]);
    },
    at_school: function () {
      const self = this;
      let a;
      a = self.area;
      return ($in(a.key, [["bld", "school"], ["bld", "gym"]]) || ((a.kind === "dungeon") && (a.lead === "boiler")) || ((a.kind === "city") && (district(...self.pos) === "Marigold Bay High")));
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _;
      before = self.phase();
      for (let $422 = 0, $422e = Math.floor(minutes / 30); $422 < $422e; $422 += 1) {
        _ = $422;
        self.turn = (self.turn + 30);
        self.rules_of_the_house();
        if ($T(self.overlay)) {
          return null;
        }
      }
      self.turn = $iadd(self.turn, $mod(minutes, 30));
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It's %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      self.night_and_day();
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
      }
      return null;
    }, ["minutes", "quiet"]),
    rules_of_the_house: function () {
      const self = this;
      let t, day, hour, late;
      t = self.now();
      day = self.day_no();
      hour = (t.hour + ((t.hour < 5) ? 24 : 0));
      if ((self.turn >= DEADLINE)) {
        return null;
      }
      if (((hour >= self.curfew()) && !($T(self.at_home())) && !$in($fmt("late:%d:%d", [$sub(day, (t.hour < 5)), hour]), self.flags))) {
        self.flags.add($fmt("late:%d:%d", [$sub(day, (t.hour < 5)), hour]));
        late = (hour - self.curfew());
        if ((late === 0 || late === 2)) {
          self.lose_rwp(1, (!late ? "You're out past curfew!" : $fmt1("It's %d:00 and you're STILL not home!", ($modn((t.hour - 1), 12) + 1))));
        }
      }
      if (($T(self.school_time()) && !($T(self.at_school())) && !$in($fmt1("truant:%d", day), self.flags) && (t.minute < 30))) {
        if (!($T($K(self.ok, self, ["Luck"], {diff: 3, label: "Luck, not getting caught cutting class"})))) {
          self.flags.add($fmt1("truant:%d", day));
          self.tally("truant");
          self.say("The truant officer spots you. The school calls your folks.", "bad");
          self.lose_rwp(2, "Cutting class!");
        }
      }
      if (((t.hour === 6) && !$in($fmt1("morning:%d", day), self.flags))) {
        self.flags.add($fmt1("morning:%d", day));
        self.morning();
        self.grey_her();
      }
      return null;
    },
    morning: function () {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "rwp") < 0)) {
        if (!($T($get(p, "grounded")))) {
          self.say("Your folks have talked it over: you're GROUNDED. (RWP below zero. Chores will help.)", "bad");
        }
        if (!($T($get(p, "grounded")))) {
          self.tally("grounded");
        }
        $set(p, "grounded", true);
      } else if ($T($get(p, "grounded"))) {
        $set(p, "grounded", false);
        self.say("You're not grounded any more.", "good");
      }
      if (!($T($get(p, "rwp_lost")))) {
        self.gain_rwp(1, "A whole day without trouble!");
      }
      $set(p, "rwp_lost", 0);
      self.flags.discard("sneaked");
      if ($in("Filthy Rich", $get(p, "powers"))) {
        { const $424 = p, $425 = "cash"; $set($424, $425, ($get($424, $425) + 100)); }
      }
      if ((self.now().weekday() === 5)) {
        { const $426 = p, $427 = "cash"; $set($426, $427, $iadd($get($426, $427), $get(p, "allowance"))); }
        self.say($fmt1("Saturday: allowance day. +$%d.", $get(p, "allowance")), "gold");
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "ready_fire"), "c C", $attr(self, "choose_power"), "g G", $attr(self, "wheels")])));
    },
    steps: function () {
      const self = this;
      let p, a, n;
      { const $428 = self.p, $429 = self.area;
        p = $428;
        a = $429;
      }
      if ($T($get(p, "driving"))) {
        return $get($get(WHEELS, $get(p, "driving")), 0);
      }
      n = 1;
      if (($T(self.on("Super Speed")) || $T($get(p, "rocket")))) {
        n = 2;
      } else if (($in("Run Like Heck", $get(p, "powers")) && (a.kind === "city"))) {
        n = 2;
      } else if (($T($get(p, "flying")) && (a.kind === "city"))) {
        n = 2;
      }
      return n;
    },
    can_stand: function (x, y) {
      const self = this;
      let a, p, t, mode;
      { const $430 = self.area, $431 = self.p;
        a = $430;
        p = $431;
      }
      t = $get($get(a.grid, y), x);
      if ((a.kind === "city")) {
        mode = ($T($get(p, "driving")) ? $get($get(WHEELS, $get(p, "driving")), 1) : ($T($get(p, "flying")) ? "air" : "foot"));
        if ((mode === "road")) {
          return $in(t, ROAD);
        }
        if ((mode === "air")) {
          return ($in(t, CITY_GROUND) || $in(t, WATER) || (t === "rock" || t === "palm" || t === "palm_sand" || t === "hedge" || t === "fence" || t === "crater" || t === "speaker" || t === "saucer_lot" || t === "lamp"));
        }
        if ((mode === "surf")) {
          return ($in(t, CITY_GROUND) || $in(t, WATER));
        }
        if ((mode === "ground")) {
          return $in(t, CITY_GROUND);
        }
        return ($in(t, WALKABLE) || (t === "crater" || t === "saucer_lot"));
      }
      return $in(t, WALKABLE);
    },
    move: function (dx, dy) {
      const self = this;
      let p, fr, moved, i, r, slow;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      fr = $get(p, "freak");
      if (($T(fr) && ($get(fr, "kind") === "run") && (random.random() < 0.5))) {
        {
          const $432 = random.choice(DIRS);
          const $433 = $u($432);
          dx = $433[0];
          dy = $433[1];
        }
        self.say("AAAAAH! Your legs run off without you!", "mad");
      }
      if ($T($get(p, "held"))) {
        { const $434 = p, $435 = "held"; $set($434, $435, ($get($434, $435) - 1)); }
        self.say(($T(p.get("held_by")) ? "You're stuck! You wriggle." : "You pick yourself up."), "bad");
        self.end_turn();
        return null;
      }
      moved = false;
      for (let $436 = 0, $436e = self.steps(); $436 < $436e; $436 += 1) {
        i = $436;
        r = $K(self.step, self, [dx, dy], {first: (i === 0)});
        if ((r === "moved")) {
          moved = true;
          if (((self.area.kind === "dungeon") && ($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)) !== "dfloor"))) {
            break;
          }
          continue;
        }
        if ((r === "done")) {
          return null;
        }
        if ((r === "turn")) {
          moved = true;
        }
        break;
      }
      if ($T(moved)) {
        slow = ((self.area.kind === "dungeon") && self.underfoot(...self.pos));
        self.end_turn();
        if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
          self.end_turn();
        }
      }
      return null;
    },
    step: $f(function (dx, dy, first = true) {
      const self = this;
      let p, a, x, y, mob, t, link, behind, side;
      { const $438 = self.p, $439 = self.area;
        p = $438;
        a = $439;
      }
      { const $440 = $add($get(self.pos, 0), dx), $441 = $add($get(self.pos, 1), dy);
        x = $440;
        y = $441;
      }
      if (!($T(a.inside(x, y)))) {
        if (!$T(first)) {
          return "blocked";
        }
        if ((a.kind === "inside")) {
          self.go_outside();
        } else if ((a.kind === "city")) {
          side = ((y < 0) ? "n" : ($ge(y, a.h) ? "s" : ((x < 0) ? "w" : "e")));
          self.say(($get(EDGE_ROADS, side) + " Not this week. This week, it's the Formal."), "info");
          self.sound.play("bump");
        } else {
          self.bump();
        }
        return "done";
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        if (!$T(first)) {
          return "blocked";
        }
        if (($T($get(p, "driving")) && $T(mob.hostile))) {
          self.ram(mob);
          self.end_turn();
        } else if (($T(mob.hostile) && !$T(mob.calm) && !$T(mob.ally))) {
          if (($T($get(p, "freak")) && ($get($get(p, "freak"), "kind") === "run"))) {
            self.say("You can't make yourself go near it!", "mad");
            self.end_turn();
            return "done";
          }
          self.attack(mob);
          self.end_turn();
        } else if ((mob.cat != null)) {
          self.catch_cat(mob);
        } else if ($T(mob.ally)) {
          { const $442 = $get(self.pos, 0), $443 = $get(self.pos, 1), $444 = [x, y];
            mob.x = $442;
            mob.y = $443;
            self.pos = $444;
          }
          return "moved";
        } else if ($T(mob.hostile)) {
          self.say($fmt1("%s just wants to be left alone now.", cap(self.the(mob))), "info");
        } else if ($T($get(p, "driving"))) {
          self.say($fmt1("Beep beep! %s jumps out of the way. Just.", cap(mob.title)), "info");
          self.sound.play("bump");
        } else {
          self.start_talk(mob);
        }
        return "done";
      }
      t = $get($get(a.grid, y), x);
      if (((t === "counter") && $T(first))) {
        behind = a.mob_at($add(x, dx), $add(y, dy));
        if (($T(behind) && !$T(behind.hostile))) {
          self.start_talk(behind);
          return "done";
        }
      }
      link = a.links.get([x, y]);
      if (($T(link) && (t === "door" || t === "drain" || t === "hatchway" || t === "hatch" || t === "brokencab"))) {
        if (!$T(first)) {
          return "blocked";
        }
        self.enter_link(link, x, y);
        return "done";
      }
      if (($in([x, y], a.signs) || (t === "sign_n"))) {
        if ($T(first)) {
          self.say(("A sign. " + $get(EDGE_ROADS, a.signs.get([x, y], "n"))), "info");
        }
        return ($T(first) ? "done" : "blocked");
      }
      if (((t === "shelf" || t === "case" || t === "bed" || t === "desk" || t === "locker" || t === "cabinet" || t === "brokencab" || t === "disco" || t === "disco_dark" || t === "window" || t === "rack" || t === "fountain" || t === "statue" || t === "gate" || t === "crate" || t === "house" || t === "house2" || t === "house3" || t === "bldg" || t === "bldg2" || t === "bldg3" || t === "mallwall" || t === "screen" || t === "wreck" || t === "saucer_lot" || t === "rock" || t === "goalpost" || t === "booth" || t === "table") && !($T(self.can_stand(x, y))))) {
        if ($T(first)) {
          self.touch(t, x, y);
          return "done";
        }
        return "blocked";
      }
      if (((a.kind === "city") && $in(t, WATER) && !($T(self.can_stand(x, y))))) {
        if ($T(first)) {
          self.say("The Pacific. Cold, wet, and full of surfers. You'd need to fly, or a board.", "info");
          self.sound.play("bump");
          return "done";
        }
        return "blocked";
      }
      if (!($T(self.can_stand(x, y)))) {
        if ($T(first)) {
          if (($T($get(p, "driving")) && (a.kind === "city"))) {
            self.say($fmt1("Your %s can't go there.", $get(p, "driving")), "info");
            self.sound.play("bump");
          } else {
            self.bump();
          }
          return "done";
        }
        return "blocked";
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return "done";
      }
      if ((t === "stairs_down")) {
        self.change_level(1);
        return "done";
      }
      if ((t === "stairs_up")) {
        self.change_level(-1);
        return "done";
      }
      if ($T(self.step_on(x, y))) {
        return "turn";
      }
      return "moved";
    }, ["dx", "dy", "first"]),
    underfoot: function (x, y) {
      const self = this;
      let a, p, t, m, spots;
      { const $445 = self.area, $446 = self.p;
        a = $445;
        p = $446;
      }
      if ($T($get(p, "flying"))) {
        return false;
      }
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        if ($T(self.on("Bounce"))) {
          self.say("A banana peel! You bounce right off it. Boing!", "good");
        } else if ($T($K(self.ok, self, ["Bod", "balance"], {diff: 4, label: "Bod, keeping your feet"}))) {
          self.say("A banana peel! You windmill your arms, and stay up.", "good");
        } else {
          self.say("A banana peel! Your feet go one way and you go the other.", "bad");
          self.flash(x, y);
          self.hurt(1, "Splat");
          for (const $448 of a.mobs) {
            m = $448;
            if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 10))) {
              m.aware = true;
            }
          }
        }
      }
      t = $get($get(a.grid, y), x);
      if ((t === "steam")) {
        self.hurt(1, "A blast of steam frizzes your hair");
      } else if ((t === "zapfloor")) {
        self.hurt(1, "ZZZT! The floor zaps you");
      } else if ((t === "goo")) {
        if (!($T($K(self.ok, self, ["Bod", "balance"], {diff: 3, quiet: true})))) {
          $set(p, "held", 1);
          $set(p, "held_by", true);
          self.say("You're stuck in pink goo!", "bad");
        }
      } else if ((t === "glitch")) {
        spots = (($450) => {
          const $r = [];
          let sx, sy;
          for (const $451 of $450) {
            const $452 = $u($451);
            sx = $452[0];
            sy = $452[1];
            if (!(((($b.abs($sub(sx, x)) + $b.abs($sub(sy, y))) > 4) && !($T(a.mob_at(sx, sy)))))) continue;
            $r.push([sx, sy]);
          }
          return $r;
        })(self.floor_spots(a));
        if ($T(spots)) {
          self.pos = $b.list(random.choice(spots));
          self.say("The floor glitches. You are somewhere else. Bzzt.", "mad");
        }
      } else if ((t === "sludge")) {
        self.say("You squelch through sludge. Ew.", "info");
        return true;
      }
      return false;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, now, k, fr, mob, px, py, tx, ty;
      { const $453 = self.p, $454 = self.area;
        p = $453;
        a = $454;
      }
      before = self.phase();
      self.turn = (self.turn + 1);
      now = self.phase();
      if (!$eq(now, before)) {
        if ((a.kind === "city")) {
          self.say($get($d(["dawn", "The sun comes up over the hills.", "day", "Another perfect day in Marigold Bay.", "dusk", "The sun goes down into the Pacific. The street lights flicker on.", "night", "Night. The town goes quiet; the grey men come out."]), now), "info");
        }
        self.night_and_day();
      }
      if (($mod(self.turn, 30) === 0)) {
        self.rules_of_the_house();
        if ($T(self.overlay)) {
          return null;
        }
      }
      if ((($mod(self.turn, 60) === 0) && $lt($get(p, "bonk"), self.max_bonk()) && !($T($get(p, "out"))))) {
        { const $455 = p, $456 = "bonk"; $set($455, $456, ($get($455, $456) + 1)); }
      }
      for (const $457 of $b.list($get(p, "on"))) {
        k = $457;
        { const $458 = $get(p, "on"), $459 = k; $set($458, $459, ($get($458, $459) - 1)); }
        if (($get($get(p, "on"), k) <= 0)) {
          $del($get(p, "on"), k);
          self.power_ends(k);
        }
      }
      fr = $get(p, "freak");
      if ($T(fr)) {
        { const $460 = fr, $461 = "turns"; $set($460, $461, ($get($460, $461) - 1)); }
        if (($get(fr, "turns") <= 0)) {
          self.end_freak();
        }
      }
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
        return null;
      }
      if ((a.kind === "dungeon")) {
        {
          const $462 = self.pos;
          const $463 = $u($462);
          px = $463[0];
          py = $463[1];
        }
        for (const $464 of $b.list(a.traps)) {
          const $465 = $u($464);
          tx = $465[0];
          ty = $465[1];
          if (((($b.abs($sub(tx, px)) + $b.abs($sub(ty, py))) <= 1) && (random.random() < (0.15 + $mul(0.05, self.stat("Smarts")))))) {
            a.traps.discard([tx, ty]);
            $set(a.items, [tx, ty], "trap");
            self.say("You spot a banana peel on the floor. Classic.", "info");
          }
        }
      }
      self.render();
      self.first_sight();
      if ((self.funk > 0)) {
        self.funk = (self.funk - 1);
        if (!$T(self.funk)) {
          self.say("Time starts again. Everything blinks.", "mad");
        }
        self.render();
        return null;
      }
      for (const $466 of $b.list(a.mobs)) {
        mob = $466;
        if ($T(self.overlay)) {
          return null;
        }
        if ((!$in(mob, a.mobs) || (self.area !== a))) {
          continue;
        }
        if ($T(mob.ally)) {
          self.ally_act(mob);
        } else if ($T(mob.hostile)) {
          self.monster_act(mob);
          if ((($get(p, "bonk") <= 0) && !($T($get(p, "out"))))) {
            self.bonked_out();
            return null;
          }
        } else if ($T(mob.follower)) {
          self.follow(mob);
        } else {
          self.wander(mob);
        }
      }
      if ((a.kind === "city")) {
        self.spawn_city();
      }
      self.render();
      return null;
    },
    can_go: function (mob, x, y) {
      const self = this;
      let a, t;
      a = self.area;
      if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || $eq([x, y], self.pos))) {
        return false;
      }
      t = $get($get(a.grid, y), x);
      if ($in(t, WATER)) {
        return ($T(mob.kind) ? $in("swim", $get(MONSTERS, mob.kind).traits) : false);
      }
      if ((a.kind === "city")) {
        return $in(t, CITY_GROUND);
      }
      if ((a.kind === "inside")) {
        return $in(t, INSIDE_FLOOR);
      }
      return ($in(t, DUNGEON_FLOOR) && !(t === "stairs_up" || t === "stairs_down"));
    },
    hidden_now: function () {
      const self = this;
      let p;
      p = self.p;
      return (($467) => {
        let k;
        for (const $468 of $467) {
          k = $468;
          if ($in(k, $get(p, "on"))) return true;
        }
        return false;
      })(["Nobody Home", "Shapechange", "Get Small"]);
    },
    monster_act: function (mob) {
      const self = this;
      let m, steps, _;
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.stuck)) {
        mob.stuck = (mob.stuck - 1);
        if (!$T(mob.stuck)) {
          self.say($fmt1("%s gets free!", cap(self.the(mob))), "bad");
        }
        return null;
      }
      if ($T(mob.calm)) {
        mob.calm = (mob.calm - 1);
        self.drift(mob);
        if ((!$T(mob.calm) && !($T($getattr(mob, "tamed", false))))) {
          self.say($fmt1("%s remembers it was supposed to be mad at you.", cap(self.the(mob))), "bad");
        }
        return null;
      }
      if ($T($getattr(mob, "tamed", false))) {
        self.drift(mob);
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $469 = 0, $469e = steps; $469 < $469e; $469 += 1) {
        _ = $469;
        if ((!$in(mob, self.area.mobs) || (($get(self.p, "bonk") <= 0) && !($T($get(self.p, "out")))))) {
          return null;
        }
        if ($T(self.monster_step(mob, m))) {
          return null;
        }
      }
      return null;
    },
    monster_step: function (mob, m) {
      const self = this;
      let a, px, py, dx, dy, dist, chase, sx, sy, order;
      a = self.area;
      {
        const $470 = self.pos;
        const $471 = $u($470);
        px = $471[0];
        py = $471[1];
      }
      { const $472 = $sub(px, mob.x), $473 = $sub(py, mob.y);
        dx = $472;
        dy = $473;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if ($T($get(self.p, "out"))) {
        if (((dist === 1) && (random.random() < 0.3))) {
          self.say($mod(random.choice(["%s draws a moustache on your face.", "%s pokes you with a stick. You don't notice.", "%s puts a sign on your back: KICK ME.", "%s takes a photo of you drooling."]), cap(self.the(mob))), "mad");
          if (($in("thief", m.traits) && $T($get(self.p, "cash")))) {
            { const $474 = self.p, $475 = "cash"; $set($474, $475, ($get($474, $475) - 1)); }
            self.say("And a dollar from your pocket.", "bad");
          }
        }
        return true;
      }
      if (($T(self.hidden_now()) && (dist > 1))) {
        mob.aware = false;
      }
      if (!$T(mob.aware)) {
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 7) && !($T(self.hidden_now())) && !($T($K(self.ok, self, ["Bod", "sneak"], {diff: 2, quiet: true})))))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((mob.flee > 0)) {
        mob.flee = Math.max(0, (mob.flee - 1));
        for (const $477 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $478 = $u($477);
          sx = $478[0];
          sy = $478[1];
          if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
            mob.x = $iadd(mob.x, sx);
            mob.y = $iadd(mob.y, sy);
            break;
          }
        }
        return false;
      }
      if ((dist === 1)) {
        self.monster_attack(mob);
        return true;
      }
      if (($T(m.ranged) && ((dx === 0) || (dy === 0)) && (dist <= 6) && $T(self.line_clear(a, mob.x, mob.y, px, py)) && (random.random() < 0.4))) {
        self.monster_ranged(mob);
        return true;
      }
      if (($in("human", m.traits) && (mob.bonk <= Math.floor(mob.maxbonk / 3)) && !$T(mob.boss) && (random.random() < 0.3))) {
        mob.flee = 6;
        self.say($fmt1("%s turns and runs!", cap(self.the(mob))), "info");
        return false;
      }
      chase = (dist <= 12);
      if (($in("erratic", m.traits) && (random.random() < 0.4))) {
        chase = false;
      }
      if ($T(chase)) {
        order = $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null);
      } else {
        order = [random.choice(DIRS)];
      }
      for (const $479 of $slice(order, null, 2)) {
        const $480 = $u($479);
        sx = $480[0];
        sy = $480[1];
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          break;
        }
      }
      return false;
    },
    follow: function (mob) {
      const self = this;
      let a, px, py, sx, sy, x, y;
      a = self.area;
      {
        const $481 = self.pos;
        const $482 = $u($481);
        px = $482[0];
        py = $482[1];
      }
      if ((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) <= 1)) {
        if ((random.random() < 0.05)) {
          self.say($mod(random.choice(["%s sighs at you, dreamily.", "%s holds your hand. You let go. They hold it again.", "%s writes your name on their arm in ballpoint.", "%s tells everyone you're going steady."]), mob.name), "mad");
        }
        return null;
      }
      for (const $483 of $b.sorted(DIRS, ((d) => ($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
        const $484 = $u($483);
        sx = $484[0];
        sy = $484[1];
        { const $485 = $add(mob.x, sx), $486 = $add(mob.y, sy);
          x = $485;
          y = $486;
        }
        if (($T(a.inside(x, y)) && $T(self.can_go(mob, x, y)))) {
          { const $487 = x, $488 = y;
            mob.x = $487;
            mob.y = $488;
          }
          break;
        }
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, px, py, night, h, day, kinds, _, x, y;
      a = self.area;
      {
        const $489 = self.pos;
        const $490 = $u($489);
        px = $490[0];
        py = $490[1];
      }
      a.mobs = (($491) => {
        const $r = [];
        let m;
        for (const $492 of $491) {
          m = $492;
          if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 26)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      night = (self.phase() === "night");
      h = self.now().hour;
      if ((!$T(night) && !(((15 <= h) && (h < 18))))) {
        return null;
      }
      if ((random.random() > ($T(night) ? 0.04 : 0.01))) {
        return null;
      }
      day = self.day_no();
      if (($b.sum((($493) => {
        const $r = [];
        let m;
        for (const $494 of $493) {
          m = $494;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (2 + Math.floor(day / 2)))) {
        return null;
      }
      kinds = ($T(night) ? ["drone", "drone", "dog"] : ["bully"]);
      if (($T(night) && (day >= 3))) {
        kinds = $iadd(kinds, ["drone"]);
      }
      for (let $495 = 0, $495e = 20; $495 < $495e; $495 += 1) {
        _ = $495;
        x = $add(px, random.randint(-12, 12));
        y = $add(py, random.randint(-12, 12));
        if ((!($T(a.inside(x, y))) || !$in($get($get(a.grid, y), x), CITY_GROUND) || $in([x, y], self.visible) || $T(a.mob_at(x, y)) || (($b.abs($sub(x, px)) + $b.abs($sub(y, py))) < 8))) {
          continue;
        }
        $n.append(a.mobs, make_monster(random.choice(kinds), x, y));
        return null;
      }
      return null;
    },
    weapon: function () {
      const self = this;
      return $get(GADGETS, $get(self.p, "weapon"));
    },
    harm: function (mob, n, how) {
      const self = this;
      let m;
      m = $get(MONSTERS, mob.kind);
      if (((how === "clobber") && $in("rubbery", m.traits) && (random.random() < 0.5))) {
        self.say("It's rubbery! Your blow bounces off. Boing.", "info");
        return 0;
      }
      if (((how !== "power") && (n > 0))) {
        n = $max2(1, $sub(n, m.armour));
      }
      return $max2(0, n);
    },
    attack: function (mob) {
      const self = this;
      let p, w, m, name, margin, n;
      p = self.p;
      w = self.weapon();
      self.break_cover();
      if (($T(w.reach) && ($T(w.bonk) || !$T(mob.stuck)))) {
        self.shoot(mob, w);
        return null;
      }
      if ($T(w.reach)) {
        w = $get(GADGETS, ($in("Hyperdimensional Hammer", $get(p, "gadgets")) ? "Hyperdimensional Hammer" : "Fists"));
      }
      m = $get(MONSTERS, mob.kind);
      name = ((w === $get(GADGETS, "Fists")) ? "fists" : "hammer");
      margin = $K(self.stat_roll, self, ["Bod", "clobber"], {diff: m.bod, label: "clobbering"});
      if ((margin <= 0)) {
        self.say($fmt1("You swing at %s and miss.", self.the(mob)), "info");
        self.sound.play("miss");
        return null;
      }
      n = (w.bonk + ($T(self.on("Super Strength")) ? 1 : 0));
      self.wound(mob, self.harm(mob, n, "clobber"), $fmt("You bop %s with your %s", [self.the(mob), name]));
      return null;
    },
    shoot: function (mob, w) {
      const self = this;
      let m;
      m = $get(MONSTERS, mob.kind);
      self.sound.play("shot");
      self.noise();
      if (!$T(mob.hostile)) {
        self.say("You can't zap a person. (Well, you can. You don't.)", "info");
        return null;
      }
      if (($K(self.stat_roll, self, ["Bod", "shoot"], {diff: m.bod, label: "aiming"}) <= 0)) {
        self.say($fmt1("You miss %s!", self.the(mob)), "info");
        self.stray(mob, w);
        return null;
      }
      if (!$T(w.bonk)) {
        mob.stuck = 3;
        self.say($fmt1("Splorch! %s is glued to the floor in pink goop.", cap(self.the(mob))), "good");
        self.flash(mob.x, mob.y, "goopshot");
        return null;
      }
      self.wound(mob, self.harm(mob, w.bonk, "zap"), $fmt1("ZAP! You hit %s", self.the(mob)));
      return null;
    },
    stray: function (target, w) {
      const self = this;
      let a, near, m;
      a = self.area;
      near = (($498) => {
        const $r = [];
        let m;
        for (const $499 of $498) {
          m = $499;
          if (!(((m !== target) && $T(m.hostile) && (($b.abs($sub(m.x, target.x)) + $b.abs($sub(m.y, target.y))) <= 1)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if (($T(near) && $T(w.bonk))) {
        m = random.choice(near);
        self.say($fmt1("The shot goes wild and hits %s instead!", self.the(m)), "good");
        self.wound(m, self.harm(m, w.bonk, "zap"), $fmt1("It bonks %s", self.the(m)));
      }
      return null;
    },
    wound: function (mob, n, text) {
      const self = this;
      if ((n <= 0)) {
        self.say((text + ", to no effect!"), "bad");
        self.sound.play("miss");
        return null;
      }
      mob.bonk = $sub(mob.bonk, n);
      mob.aware = true;
      mob.calm = 0;
      self.flash(mob.x, mob.y);
      self.say($add(text, $fmt1(". (%d Bonk)", n)), "good");
      if ((mob.bonk <= 0)) {
        self.defeat(mob);
      } else {
        self.sound.play("hit");
      }
      return null;
    },
    defeat: function (mob) {
      const self = this;
      let a, m;
      a = self.area;
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      m = $get(MONSTERS, mob.kind);
      self.say($fmt("%s is BONKED! %s", [cap(self.the(mob)), (!$in("human", m.traits) ? random.choice(["It spins around three times and falls over.", "It runs off, smoking slightly.", "Stars and little birds circle its head. It wanders away.", "It goes POP, like a balloon."]) : "They run off, smoking slightly, muttering about your parents.")]), "good");
      self.sound.play("kill");
      self.tally("bonks");
      if ($T($getattr(mob, "shard", null))) {
        $set(a.items, [mob.x, mob.y], "shard");
        self.say("Something sparkly falls out: a Disco Shard!", "gold");
        self.gain_tp(1, $fmt1("for bonking %s", self.the(mob)));
      }
      if (($T(mob.leader) || (mob.kind === "borelord"))) {
        self.flags.add("agent_bonked");
        self.say("The Snorrian agent is Bonked! They zip up into the sky in a little grey saucer, shaking a little grey fist.", "quest");
        self.gain_tp(2, "for saving the Formal from Snorr");
        if (((mob.kind === "borelord") && (self.area.site === "gym"))) {
          self.say("The crowd cheers. Now: the Hyperdisco!", "quest");
        }
      }
      return null;
    },
    monster_attack: function (mob) {
      const self = this;
      let p, m, name, n;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      name = cap(self.the(mob));
      if ($in("Forcefield", $get(p, "on"))) {
        self.say($fmt1("%s bounces off your forcefield. Bwoing!", name), "good");
        return null;
      }
      if (($K(self.stat_roll, self, ["Bod", "dodge"], {diff: m.bod, quiet: true}) > 0)) {
        self.say($fmt1("%s lunges at you; you duck!", name), "good");
        self.sound.play("miss");
        return null;
      }
      self.hurt(m.dmg, $fmt("%s %s you", [name, random.choice(["bonks", "whacks", "thumps", "boffs"])]));
      if ((($get(p, "bonk") > 0) && $in("grab", m.traits))) {
        $set(p, "held", 1);
        $set(p, "held_by", true);
        self.say("It grabs you and won't let go!", "bad");
      }
      if (($in("thief", m.traits) && ($get(p, "cash") > 0))) {
        n = $min2($get(p, "cash"), random.randint(1, 6));
        { const $501 = p, $502 = "cash"; $set($501, $502, $sub($get($501, $502), n)); }
        $set(p, "stolen", $add(p.get("stolen", 0), n));
        self.say($fmt("%s takes $%d of your lunch money!", [name, n]), "bad");
      }
      return null;
    },
    hurt: function (n, text) {
      const self = this;
      let p;
      p = self.p;
      if ($in("Forcefield", $get(p, "on"))) {
        self.say($fmt1("%s, but your forcefield takes it.", text), "good");
        return null;
      }
      if (($T(p.get("bikini")) && (n > 0))) {
        n = Math.max(0, (n - 2));
        if (!$T(n)) {
          self.say($fmt1("%s, but it bounces off your Battle Bikini.", text), "good");
          return null;
        }
      }
      { const $503 = p, $504 = "bonk"; $set($503, $504, $sub($get($503, $504), n)); }
      self.say($fmt("%s! (%d Bonk)", [text, n]), "bad");
      self.flash(...self.pos);
      self.sound.play("hurt");
      if (($T($get(p, "flying")) && ($get(p, "bonk") <= 0))) {
        self.fall();
      }
      if ((($get(p, "bonk") === 1) && $in("Lose It Completely", $get(p, "powers")) && !$in("Lose It", $get(p, "on")))) {
        $set($get(p, "on"), "Lose It", 4);
        { const $505 = p, $506 = "bonk"; $set($505, $506, ($get($505, $506) + 4)); }
        self.say("That does it. You LOSE IT COMPLETELY! Super strength! Super speed! Super stubbornness!", "mad");
      }
      if ((($get(p, "bonk") <= 0) && !($T($get(p, "out"))) && !$T(self.busy))) {
        self.shell.after(1, $attr(self, "bonked_check"));
      }
      return null;
    },
    bonked_check: function () {
      const self = this;
      if ((($get(self.p, "bonk") <= 0) && !($T($get(self.p, "out"))) && !$T(self.overlay))) {
        self.bonked_out();
      }
      return null;
    },
    fall: function () {
      const self = this;
      let p;
      p = self.p;
      $set(p, "flying", false);
      self.say("You fall out of the sky. WHUMP.", "bad");
      if (((self.area.kind === "city") && $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
        self.splash();
      }
      return null;
    },
    splash: function () {
      const self = this;
      let a, x, y;
      a = self.area;
      {
        const $507 = self.pos;
        const $508 = $u($507);
        x = $508[0];
        y = $508[1];
      }
      while (($in($get($get(a.grid, y), x), WATER) && (x < (a.w - 1)))) {
        x = (x + 1);
      }
      self.pos = [x, y];
      self.say("SPLASH. You swim ashore, spluttering.", "bad");
      return null;
    },
    monster_ranged: function (mob) {
      const self = this;
      let m, bod, n, what, name;
      m = $get(MONSTERS, mob.kind);
      {
        const $509 = m.ranged;
        const $510 = $u($509);
        bod = $510[0];
        n = $510[1];
        what = $510[2];
      }
      name = cap(self.the(mob));
      self.sound.play("spell");
      self.fly(self.line_path([mob.x, mob.y], $b.tuple(self.pos)), "bolt");
      if (($K(self.stat_roll, self, ["Bod", "dodge"], {diff: bod, quiet: true}) > 0)) {
        self.say($fmt("%s %s at you; you dive out of the way.", [name, what]), "info");
        return null;
      }
      self.hurt(n, $fmt("%s %s at you", [name, what]));
      if (($in("freeze", m.traits) || $in(mob.kind, ["drone", "agent"]))) {
        if ((($get(self.p, "bonk") > 0) && !($T($K(self.ok, self, ["Cool", "nerve"], {diff: 3, quiet: true}))))) {
          $set(self.p, "held", 1);
          $set(self.p, "held_by", false);
          self.say("So... bored... can't... move...", "mad");
        }
      }
      return null;
    },
    ram: function (mob) {
      const self = this;
      let m;
      m = $get(MONSTERS, mob.kind);
      if ($T($K(self.ok, self, ["Driving", "drive"], {diff: m.bod, label: "ramming"}))) {
        self.wound(mob, self.harm(mob, 2, "clobber"), $fmt1("BEEP BEEP! You run %s down (gently)", self.the(mob)));
      } else {
        self.say("You swerve, and hit a lamp post instead.", "bad");
        self.hurt(1, "Crunch");
        if (($get(self.p, "driving") === "car")) {
          self.lose_rwp(1, "You dented the car!");
        }
      }
      return null;
    },
    bonked_out: function () {
      const self = this;
      let p, a;
      p = self.p;
      a = self.area;
      $set(p, "out", (1 + Math.max(0, -$get(p, "bonk"))));
      $set(p, "fainted", false);
      self.tally("bonked_out");
      $set(p, "held", 0);
      $set(p, "flying", false);
      self.walking = null;
      a.knockouts = (a.knockouts + 1);
      self.say($add(random.choice(["You're BONKED! You stand there looking stupid, smoking slightly.", "BONK! Little birds circle your head, tweeting.", "You're BONKED! Your legs turn to spaghetti. Cartoon spaghetti."]), $fmt(" (%d turn%s)", [$get(p, "out"), (($get(p, "out") > 1) ? "s" : "")])), "bad");
      self.sound.play("death");
      self.busy = true;
      self.shell.after(300, $attr(self, "out_step"));
      return null;
    },
    come_to: function () {
      const self = this;
      let p, a;
      p = self.p;
      a = self.area;
      if ($T($get(p, "fainted"))) {
        $set(p, "fainted", false);
        self.say("You come round. Was that you screaming?", "good");
        self.render();
        return null;
      }
      $set(p, "bonk", self.max_bonk());
      self.say($fmt1("You shake your head, and BOING, you're back! (Bonk %d)", $get(p, "bonk")), "good");
      if (((a.kind === "dungeon") && (a.knockouts >= 3))) {
        self.carried_out();
        return null;
      }
      self.render();
      return null;
    },
    carried_out: function () {
      const self = this;
      let p, night, sid, area;
      p = self.p;
      self.cache = (($514) => {
        const $r = new $D();
        let k, v;
        for (const $515 of $514) {
          const $516 = $u($515);
          k = $516[0];
          v = $516[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.say("...and the next thing you know, you're somewhere else entirely.", "bad");
      $K(self.pass_time, self, [60], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "bonk", self.max_bonk());
      $set(p, "held", 0);
      $set(p, "driving", null);
      $set(p, "flying", false);
      night = !(((7 <= self.now().hour) && (self.now().hour < 18)));
      sid = ($T(night) ? "home" : "school");
      $n.pop(self.cache, ["bld", "home"], null);
      area = self.get_area(["bld", sid]);
      self.city_pos = $b.list(self.door_of(sid));
      { const $518 = area, $519 = $b.list(self.bed_spot(area));
        self.area = $518;
        self.pos = $519;
      }
      if ($T(night)) {
        self.say($fmt("You wake up in your own bed, %s, with an ice pack on your head. Somebody carried you home. Your mom is standing in the doorway with %s arms folded.", [self.date_text(), fill("{mom_his}", self.world)]), "quest");
        self.lose_rwp(1, "Brought home at this hour!");
      } else {
        self.say($fmt1("You wake up in the school nurse's office, %s, with an ice pack on your head and no idea how you got here. Somebody carried you. Somebody strong.", self.date_text()), "quest");
      }
      self.layout();
      self.save();
      return null;
    },
    first_sight: function () {
      const self = this;
      let a, m, mon, first;
      a = self.area;
      for (const $520 of a.mobs) {
        m = $520;
        if ((!$T(m.hostile) || !$T(m.kind) || !$in([m.x, m.y], self.visible))) {
          continue;
        }
        mon = $get(MONSTERS, m.kind);
        if ($in(m.kind, a.scared)) {
          continue;
        }
        a.scared.add(m.kind);
        first = !$in(("seen:" + m.kind), self.flags);
        self.flags.add(("seen:" + m.kind));
        if ((!$T(first) && !$T(m.boss))) {
          continue;
        }
        self.say($fmt1("You see %s!", ($T(m.boss) ? self.the(m) : ("a " + m.name))), "bad");
        if (($T(first) && $T($K(self.ok, self, ["Smarts", "trivia"], {diff: 3, quiet: true})))) {
          self.say($fmt1("You know about these: %s.", mon.hint), "mad");
        }
        if (($T(mon.scare) && !($T($K(self.ok, self, ["Cool", "nerve"], {diff: mon.scare, label: "Cool, not freaking out"}))))) {
          self.freak_out();
          return null;
        }
      }
      return null;
    },
    freak_out: function () {
      const self = this;
      let p, kind;
      p = self.p;
      kind = random.choice(["scream", "run", "faint", "giggle"]);
      self.tally("freakouts");
      self.sound.play("horror");
      if ((kind === "scream")) {
        $set(p, "held", 1);
        $set(p, "held_by", false);
        self.say("You scream like a little kid. A really little kid.", "mad");
        return null;
      }
      if ((kind === "faint")) {
        self.say("You faint dead away. Boop.", "mad");
        $set(p, "out", 2);
        $set(p, "fainted", true);
        self.walking = null;
        self.busy = true;
        self.shell.after(300, $attr(self, "out_step"));
        return null;
      }
      $set(p, "freak", $d(["kind", kind, "turns", ((kind === "run") ? 4 : 20)]));
      self.say($get($d(["run", "You FREAK OUT and run around in circles!", "giggle", "You get the giggles. You can't stop. Nobody can understand a word you say."]), kind), "mad");
      return null;
    },
    end_freak: function () {
      const self = this;
      let fr;
      fr = $get(self.p, "freak");
      $set(self.p, "freak", null);
      if ($T(fr)) {
        self.say($get($d(["run", "You get a grip. Mostly.", "giggle", "The giggles wear off. Hee."]), $get(fr, "kind")), "good");
      }
      return null;
    },
    noise: function () {
      const self = this;
      let a, px, py, m;
      a = self.area;
      {
        const $523 = self.pos;
        const $524 = $u($523);
        px = $524[0];
        py = $524[1];
      }
      for (const $525 of a.mobs) {
        m = $525;
        if (($T(m.hostile) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 12))) {
          m.aware = true;
        }
      }
      if (((a.kind === "city") && (self.phase() !== "night") && !((($526) => {
        let m;
        for (const $527 of $526) {
          m = $527;
          if (!$in([m.x, m.y], self.visible)) continue;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)) && !($T($K(self.ok, self, ["Luck"], {diff: 3, quiet: true}))))) {
        self.lose_rwp(1, "Somebody calls your folks about you zapping things in broad daylight.");
      }
      return null;
    },
    ready_fire: function () {
      const self = this;
      let p, guns;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if (!($T(self.weapon().reach))) {
        guns = (($529) => {
          const $r = [];
          let g;
          for (const $530 of $529) {
            g = $530;
            if (!($T($get(GADGETS, g).reach))) continue;
            $r.push(g);
          }
          return $r;
        })($get(p, "gadgets"));
        if (!$T(guns)) {
          self.say("You've nothing to fire. (C for powers, if you have any.)", "info");
          return null;
        }
        $set(p, "weapon", $get(guns, -1));
        self.say($fmt1("You whip out your %s.", $get(guns, -1)), "info");
      }
      self.aim = ["fire"];
      self.say("Fire which way? (arrow keys, or tap)", "info");
      return null;
    },
    aimed: function (dx, dy) {
      const self = this;
      let what;
      what = self.aim;
      self.aim = null;
      if (($get(what, 0) === "fire")) {
        self.fire(dx, dy);
      } else if (($get(what, 0) === "gun")) {
        self.gender_zap(dx, dy);
      } else {
        self.power_at($get(what, 1), dx, dy);
      }
      return null;
    },
    target_in_line: $f(function (dx, dy, reach, people = false) {
      const self = this;
      let a, x, y, path, _, mob;
      a = self.area;
      {
        const $531 = self.pos;
        const $532 = $u($531);
        x = $532[0];
        y = $532[1];
      }
      path = [];
      for (let $533 = 0, $533e = reach; $533 < $533e; $533 += 1) {
        _ = $533;
        { const $534 = $add(x, dx), $535 = $add(y, dy);
          x = $534;
          y = $535;
        }
        if ((!($T(a.inside(x, y))) || $in($get($get(a.grid, y), x), a.opaque) || (!$in($get($get(a.grid, y), x), WALKABLE) && !$in($get($get(a.grid, y), x), WATER) && !$in($get($get(a.grid, y), x), ["counter", "table", "desk", "crate", "booth"])))) {
          break;
        }
        $n.append(path, [x, y]);
        mob = a.mob_at(x, y);
        if (($T(mob) && ($T(mob.hostile) || $T(people)) && !$T(mob.ally))) {
          return [mob, path];
        }
      }
      return [null, path];
    }, ["dx", "dy", "reach", "people"]),
    fire: function (dx, dy) {
      const self = this;
      let w, mob, path;
      w = self.weapon();
      {
        const $536 = self.target_in_line(dx, dy, w.reach);
        const $537 = $u($536);
        mob = $537[0];
        path = $537[1];
      }
      self.break_cover();
      self.fly(path, (!$T(w.bonk) ? "goopshot" : "bolt"));
      if ((mob == null)) {
        self.say("You fire, and hit nothing.", "info");
        self.sound.play("shot");
        self.noise();
      } else {
        self.shoot(mob, w);
      }
      self.end_turn();
      return null;
    },
    break_cover: function () {
      const self = this;
      let p, k;
      p = self.p;
      for (const $538 of ["Nobody Home", "Shapechange"]) {
        k = $538;
        if ($in(k, $get(p, "on"))) {
          $del($get(p, "on"), k);
          self.power_ends(k);
        }
      }
      return null;
    },
    choose_power: function () {
      const self = this;
      let p, mine, items, pw, label;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if (($T($get(p, "freak")) && ($get($get(p, "freak"), "kind") === "giggle"))) {
        self.say("Hee hee hee. You can't concentrate.", "mad");
        return null;
      }
      mine = (($539) => {
        const $r = [];
        let pw;
        for (const $540 of $539) {
          pw = $540;
          if (!$in(pw, ACTIVE_POWERS)) continue;
          $r.push(pw);
        }
        return $r;
      })($get(p, "powers"));
      if (($in("pocket phone", $get(p, "items")) && !$in("Telephone", mine))) {
        $n.append(mine, "Telephone");
      }
      if (!$T(mine)) {
        self.say("You don't have any powers you can use like that. Gadgets (U) might help.", "info");
        return null;
      }
      items = [];
      for (const $541 of mine) {
        pw = $541;
        label = pw;
        if ($in(pw, $get(p, "on"))) {
          label = $iadd(label, $fmt1(" (on: %d)", $get($get(p, "on"), pw)));
        } else if (((pw === "Fly") && $T($get(p, "flying")))) {
          label = $iadd(label, " (land)");
        } else if ($gt($get(p, "rest").get(pw, 0), self.turn)) {
          label = $iadd(label, $fmt1(" (resting: %d min)", $sub($get($get(p, "rest"), pw), self.turn)));
        } else if ((pw === "Magical Girl")) {
          label = $iadd(label, $fmt1(" (%d wishes)", self.wishes_left()));
        }
        $n.append(items, [$add((label + ": "), $get($n.split($get($n.split($get(POWERS, pw), ":"), 0), "."), 0)), (($pw) => ((pw = $pw) => self.use_power(pw)))(pw)]);
      }
      self.open_menu("Use which power?", items);
      return null;
    },
    wishes_left: function () {
      const self = this;
      let w;
      w = $get(self.p, "wishes");
      if (!$eq($get(w, 0), self.day_no())) {
        { const $542 = self.day_no(), $543 = 3;
          $set(w, 0, $542);
          $set(w, 1, $543);
        }
      }
      return $get(w, 1);
    },
    use_power: function (pw) {
      const self = this;
      let p, turns, places, m;
      p = self.p;
      if ($gt($get(p, "rest").get(pw, 0), self.turn)) {
        self.say("You're still recovering from the last time.", "info");
        return null;
      }
      if ($in(pw, AIMED_POWERS)) {
        self.aim = ["power", pw];
        self.say($fmt1("%s which way?", pw), "info");
        return null;
      }
      if ((pw === "Fly")) {
        if ((self.area.kind === "inside")) {
          self.say("Not indoors! Think of the ceiling.", "info");
          return null;
        }
        $set(p, "flying", !($T($get(p, "flying"))));
        if ((!($T($get(p, "flying"))) && (self.area.kind === "city") && $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
          self.splash();
        }
        self.say(($T($get(p, "flying")) ? "You take off! Whee!" : "You come in to land."), "good");
        self.sound.play("spell");
        self.end_turn();
        return null;
      }
      if ((pw === "Teleport")) {
        places = $b.sorted((($544) => {
          const $r = [];
          let s;
          for (const $545 of $544) {
            s = $545;
            if (!($n.startswith(s, "been:"))) continue;
            $r.push($slice(s, 5));
          }
          return $r;
        })(self.flags), null, null);
        self.open_menu("Teleport where?", $add((($546) => {
          const $r = [];
          let s;
          for (const $547 of $546) {
            s = $547;
            $r.push([((s !== "home") ? fill(($in(s, SITES) ? $get($get(SITES, s), 0) : $get($get(BIG_SITES, s), 0)), self.world) : "Home"), (($s) => ((s = $s) => self.teleport(s)))(s)]);
          }
          return $r;
        })(places), [["Never mind", (() => null)]]));
        return null;
      }
      if ((pw === "Telephone")) {
        self.telephone();
        return null;
      }
      if ((pw === "Magical Girl")) {
        self.magical_girl();
        return null;
      }
      if ((pw === "Boy/Girl/Boy")) {
        self.boy_girl();
        self.end_turn();
        return null;
      }
      if ((pw === "Temporal Funk")) {
        self.funk = 5;
        $set($get(p, "rest"), pw, $add(self.turn, $get(POWER_REST, pw)));
        self.say("You snap your fingers. Time stops. A seagull hangs in the air, mid-squawk.", "mad");
        self.sound.play("spell");
        self.render();
        return null;
      }
      if ((pw === "Three's a Crowd")) {
        self.copies();
        return null;
      }
      if ((pw === "Incredible Cute")) {
        self.cute();
        return null;
      }
      if ($in(pw, $get(p, "on"))) {
        $del($get(p, "on"), pw);
        self.power_ends(pw);
        self.end_turn();
        return null;
      }
      turns = $get($d(["Monster Out", 20, "Forcefield", 6, "Shapechange", 20, "Get Small", 30, "Nobody Home", 30]), pw);
      if ((pw === "Monster Out")) {
        { const $548 = p, $549 = "bonk"; $set($548, $549, ($get($548, $549) + 4)); }
        self.sound.play("horror");
        self.say("You MONSTER OUT: fifty feet of rubber, roaring!", "mad");
        if (((self.area.kind === "city") && (self.phase() !== "night"))) {
          self.say("Somebody screams. Somebody else calls your folks.", "bad");
          self.lose_rwp(1, "Monstering out in public!");
        }
        for (const $550 of self.area.mobs) {
          m = $550;
          if ((!$T(m.hostile) && $T(m.roam) && (self.area.kind === "city"))) {
            m.flee = 4;
          }
        }
      } else {
        self.say($get($d(["Forcefield", "A shimmering bubble pops up around you.", "Shapechange", "You turn into a potted plant. A very convincing potted plant.", "Get Small", "You shrink to the size of a mouse. Squeak!", "Nobody Home", "You switch off. Nobody notices you now. Nobody ever did, really."]), pw), "good");
        self.sound.play("spell");
      }
      $set($get(p, "on"), pw, turns);
      if ($in(pw, POWER_REST)) {
        $set($get(p, "rest"), pw, $add(self.turn, $get(POWER_REST, pw)));
      }
      if ((pw === "Shapechange" || pw === "Nobody Home" || pw === "Get Small")) {
        for (const $551 of self.area.mobs) {
          m = $551;
          if (($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) > 1))) {
            m.aware = false;
          }
        }
      }
      self.end_turn();
      return null;
    },
    power_ends: function (pw) {
      const self = this;
      let p;
      p = self.p;
      if ((pw === "Monster Out")) {
        $set(p, "bonk", $min2($get(p, "bonk"), self.max_bonk()));
        self.say("You shrink back down to Teener size. Your clothes survive, mostly.", "info");
      } else if ((pw === "Lose It")) {
        $set(p, "bonk", $max2(1, $min2($get(p, "bonk"), self.max_bonk())));
        self.say("You calm down. Whew. Sorry, everybody.", "info");
      } else if ((pw === "Forcefield" || pw === "Shapechange" || pw === "Get Small" || pw === "Nobody Home")) {
        self.say($get($d(["Forcefield", "Your forcefield goes pop.", "Shapechange", "You turn back into you.", "Get Small", "You grow back to your usual size.", "Nobody Home", "People can see you again."]), pw), "info");
      }
      return null;
    },
    power_at: function (pw, dx, dy) {
      const self = this;
      let p, reach, people, mob, path, m, hit, n;
      p = self.p;
      reach = $get($d(["Zap", 8, "Breathe Fire", 3, "Deep Freeze", 6, "Telemove", 6, "Talk to Aliens", 6, "Read Minds", 1, "Bonk Drain", 1]), pw);
      people = (pw === "Read Minds" || pw === "Talk to Aliens");
      {
        const $552 = self.target_in_line(dx, dy, reach, people);
        const $553 = $u($552);
        mob = $553[0];
        path = $553[1];
      }
      self.sound.play("spell");
      if ((pw === "Read Minds")) {
        if ((!$T(mob) || $T(mob.hostile))) {
          self.say("There's nobody there to read.", "info");
        } else {
          self.read_mind(mob);
        }
        self.end_turn();
        return null;
      }
      if ((pw === "Telemove")) {
        self.telemove(path);
        self.end_turn();
        return null;
      }
      if ((pw === "Breathe Fire")) {
        self.break_cover();
        self.fly(path, "fire");
        hit = (($554) => {
          const $r = [];
          let s;
          for (const $555 of $554) {
            s = $555;
            $r.push(self.area.mob_at(...s));
          }
          return $r;
        })(path);
        hit = (($556) => {
          const $r = [];
          let m;
          for (const $557 of $556) {
            m = $557;
            if (!(($T(m) && $T(m.hostile) && !$T(m.ally)))) continue;
            $r.push(m);
          }
          return $r;
        })(hit);
        if (!$T(hit)) {
          self.say("WHOOSH! You scorch the scenery.", "info");
        }
        for (const $558 of hit) {
          m = $558;
          self.wound(m, self.harm(m, 2, "power"), $fmt1("WHOOSH! You toast %s", self.the(m)));
        }
        if (((self.area.kind === "city") && (self.phase() !== "night") && !($T($K(self.ok, self, ["Luck"], {diff: 3, quiet: true}))))) {
          self.lose_rwp(1, "You scorched somebody's hedge.");
        }
        self.end_turn();
        return null;
      }
      if ((mob == null)) {
        self.fly(path, "bolt");
        self.say("Nothing there.", "info");
        self.end_turn();
        return null;
      }
      m = ($T(mob.kind) ? $get(MONSTERS, mob.kind) : null);
      if ((pw === "Talk to Aliens")) {
        self.talk_to_alien(mob);
        self.end_turn();
        return null;
      }
      self.break_cover();
      if ((pw === "Zap")) {
        self.fly(path, "bolt");
        if (($K(self.stat_roll, self, ["Bod", "shoot"], {diff: m.bod, label: "zapping"}) > 0)) {
          self.wound(mob, self.harm(mob, 2, "power"), $fmt1("ZZAP! You zap %s", self.the(mob)));
        } else {
          self.say("Your zap goes wide.", "info");
        }
      } else if ((pw === "Deep Freeze")) {
        self.fly(path, "bolt");
        if (($K(self.stat_roll, self, ["Bod", "shoot"], {diff: m.bod, label: "freezing"}) > 0)) {
          mob.stuck = 2;
          self.wound(mob, self.harm(mob, 1, "power"), $fmt1("You freeze %s solid", self.the(mob)));
        } else {
          self.say("You freeze the air. It's nice and cool now.", "info");
        }
      } else if ((pw === "Bonk Drain")) {
        n = $min2(2, mob.bonk);
        $set(p, "bonk", $min2(self.max_bonk(), $add($get(p, "bonk"), n)));
        self.wound(mob, n, $fmt1("You drain Bonk from %s (very rude)", self.the(mob)));
      }
      self.end_turn();
      return null;
    },
    telemove: function (path) {
      const self = this;
      let a, x, y, m, thing;
      a = self.area;
      for (const $562 of path) {
        const $563 = $u($562);
        x = $563[0];
        y = $563[1];
        if (($in([x, y], a.items) && !$in($get(a.items, [x, y]), ["trap", "goo"]))) {
          thing = $n.pop(a.items, [x, y]);
          $set(a.items, $b.tuple(self.pos), thing);
          self.say("You frown. It floats over to you.", "good");
          self.step_on(...self.pos);
          return null;
        }
        m = a.mob_at(x, y);
        if (($T(m) && $T(m.hostile) && !$T(m.boss))) {
          m.stuck = 2;
          self.say($fmt1("You hold %s in mid-air, kicking.", self.the(m)), "good");
          return null;
        }
      }
      self.say("You wave your fingers about. Nothing nearby moves.", "info");
      return null;
    },
    talk_to_alien: function (mob) {
      const self = this;
      let m;
      if (!$T(mob.hostile)) {
        self.say($fmt1("You talk to %s, and they talk back. In English. It was always going to be English.", mob.title), "info");
        return null;
      }
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.boss)) {
        self.say($fmt1("%s says: 'You talk to monsters? Cool. I'm still going to bonk you.'", cap(self.the(mob))), "talk");
        return null;
      }
      if ($T($K(self.ok, self, ["Cool", "trivia"], {diff: m.bod, label: "talking it round"}))) {
        mob.calm = 99;
        mob.tamed = true;
        mob.aware = false;
        self.say($mod(random.choice(["%s just wanted somebody to listen. It sniffles, and wanders off.", "You tell %s about the Formal. It's never been to a dance. It's going to think about its life.", "%s didn't know it was supposed to be scary. It apologises."]), cap(self.the(mob))), "good");
      } else {
        self.say($fmt1("%s says something rude in monster.", cap(self.the(mob))), "info");
      }
      return null;
    },
    read_mind: function (mob) {
      const self = this;
      let w, thoughts, pick, k, v;
      w = self.world;
      thoughts = ["homework", "lunch", random.choice(["whether that zit is noticeable", "the Formal", "a song that won't go away", "their cat"])];
      if ($T(mob.leader)) {
        thoughts = ["SNORR SNORR SNORR", "grey, everything grey", "the gym must not dance"];
      } else if ($in(mob.role, DATE_ROLES)) {
        $set(thoughts, 2, ("who to go to the FORMAL with" + ((random.random() < 0.5) ? " (maybe you!)" : "")));
      } else if ($T(mob.talk)) {
        for (const $565 of mob.talk.items()) {
          const $566 = $u($565);
          k = $566[0];
          v = $566[1];
          if (((v instanceof $D) && $T(v.get("learn")))) {
            $set(thoughts, 2, ($in("say", v) ? fill($get(v, "say"), w) : $get(thoughts, 2)));
            break;
          }
        }
      }
      pick = random.choice(thoughts);
      self.say($fmt("You read %s's mind. Three things at once... you catch one: '%s'", [mob.title, pick]), "mad");
      if ($T(mob.leader)) {
        self.learn("suspect");
      }
      self.hear(pick);
      return null;
    },
    teleport: function (sid) {
      const self = this;
      let p, city;
      p = self.p;
      $set(p, "driving", null);
      $set(p, "flying", false);
      self.cache = (($567) => {
        const $r = new $D();
        let k, v;
        for (const $568 of $567) {
          const $569 = $u($568);
          k = $569[0];
          v = $569[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      city = self.get_area(["city"]);
      self.say($fmt1("You squint, and BAMF: you're outside %s.", ((sid === "home") ? "your house" : fill($get($or(SITES.get(sid), () => $get(BIG_SITES, sid)), 0), self.world))), "good");
      self.enter(city, self.door_of(sid), "stairs");
      self.end_turn();
      return null;
    },
    telephone: function () {
      const self = this;
      self.open_menu("Dial an imaginary phone. Who?", [["Dr. Fizzwick (a hint)", $attr(self, "call_fizzwick")], ["Home (smooth things over)", $attr(self, "call_home")], ["A random number", $attr(self, "call_random")], ["Hang up", (() => null)]]);
      return null;
    },
    call_fizzwick: function () {
      const self = this;
      let live;
      live = (($570) => {
        const $r = [];
        let lid;
        for (const $571 of $570) {
          lid = $571;
          if (!((!$in(("known:" + lid), self.flags) && !$in(lid, self.returned) && !$in(lid, self.shards)))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(self.world, "leads"));
      self.say(("Dr. Fizzwick: " + ($T(live) ? fill($get(RUMOURS, random.choice(live)), self.world) : "You know as much as I do! Go, go!")), "talk");
      if ($T(live)) {
        self.hear($get(RUMOURS, $get(live, 0)));
      }
      self.end_turn();
      return null;
    },
    call_home: function () {
      const self = this;
      let key;
      key = $fmt1("phoned:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.say("Mom: 'You already called today, honey. Is everything all right? Are you eating?'", "talk");
        return null;
      }
      self.flags.add(key);
      if ($T($K(self.ok, self, ["RWP", "parents"], {diff: 3, label: "sweet-talking"}))) {
        self.say("Mom: 'Oh, that's so thoughtful of you to call!'", "talk");
        self.gain_rwp(1, "A nice phone call home.");
      } else {
        self.say("Mom: 'Where ARE you? Do you know what time it is?'", "talk");
      }
      self.end_turn();
      return null;
    },
    call_random: function () {
      const self = this;
      self.say(random.choice(["A deep voice: 'It's for you.' Click.", "'Galactic Pizza, can I take your order?'", "'Is your refrigerator running? Then you'd better... oh, it's you.'", "Heavy breathing. It's a Glorbian. They always breathe like that.", "'Sorry, wrong number. Wrong galaxy, actually.'"]), "talk");
      self.end_turn();
      return null;
    },
    magical_girl: function () {
      const self = this;
      if ((self.wishes_left() <= 0)) {
        self.say("You wrinkle your nose. Nothing. Out of wishes until tomorrow.", "info");
        return null;
      }
      self.open_menu("Wrinkle your nose and wish for...", [["All better (full Bonk)", (() => self.wish("heal"))], ["Take me home", (() => self.wish("home"))], ["Some pocket money", (() => self.wish("cash"))], ["Make the monsters go away", (() => self.wish("away"))], ["Never mind", (() => null)]]);
      return null;
    },
    wish: function (what) {
      const self = this;
      let p, gone, m;
      p = self.p;
      { const $573 = $get(p, "wishes"), $574 = 1; $set($573, $574, ($get($573, $574) - 1)); }
      self.sound.play("spell");
      self.say("You wrinkle your nose. Twinkle!", "mad");
      if ((what === "heal")) {
        $set(p, "bonk", self.max_bonk());
        self.say("You feel fantastic.", "good");
      } else if ((what === "cash")) {
        { const $575 = p, $576 = "cash"; $set($575, $576, ($get($575, $576) + 20)); }
        self.say("Twenty dollars appear in your pocket.", "gold");
      } else if ((what === "away")) {
        gone = (($577) => {
          const $r = [];
          let m;
          for (const $578 of $577) {
            m = $578;
            if (!(($T(m.hostile) && !$T(m.boss) && $in([m.x, m.y], self.visible)))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
        for (const $579 of gone) {
          m = $579;
          $n.remove(self.area.mobs, m);
        }
        self.say($fmt1("POOF! %s", ($T(gone) ? "They're gone." : "Nothing happens, because there was nothing to happen to.")), "good");
      }
      if ((random.random() < 0.5)) {
        self.repercussion();
      }
      if ((what === "home")) {
        self.go_home();
        return null;
      }
      self.end_turn();
      return null;
    },
    repercussion: function () {
      const self = this;
      let p, r, a, x, y, dx, dy, f;
      p = self.p;
      r = random.randrange(5);
      if ((r === 0)) {
        self.say("...and it starts raining frogs.", "mad");
        a = self.area;
        {
          const $580 = self.pos;
          const $581 = $u($580);
          x = $581[0];
          y = $581[1];
        }
        for (const $582 of $slice(DIRS, null, 2)) {
          const $583 = $u($582);
          dx = $583[0];
          dy = $583[1];
          if (($T(a.inside($add(x, dx), $add(y, dy))) && $T(self.can_stand($add(x, dx), $add(y, dy))))) {
            f = make_monster("frog", $add(x, dx), $add(y, dy));
            f.calm = 99;
            f.tamed = true;
            $n.append(a.mobs, f);
          }
        }
      } else if ((r === 1)) {
        self.say("...and your hair turns bright green. It'll grow out.", "mad");
      } else if ((r === 2)) {
        self.say("...and your mom finds out. Moms always find out.", "mad");
        self.lose_rwp(1, "Wishing without asking.");
      } else if (((r === 3) && ($get(p, "cash") >= 5))) {
        { const $584 = p, $585 = "cash"; $set($584, $585, ($get($584, $585) - 5)); }
        self.say("...and five dollars vanish from your pocket. Magic isn't free.", "mad");
      } else {
        self.say("...and nothing bad happens! Yet.", "mad");
      }
      return null;
    },
    boy_girl: function () {
      const self = this;
      let p;
      p = self.p;
      $set(p, "swapped", !($T($get(p, "swapped"))));
      self.tally("self_zaps");
      self.sound.play("spell");
      self.say($fmt("ZORP! You're %s now. Your clothes %s.", [(!$eq(($get(p, "sex") === "M"), $get(p, "swapped")) ? "a guy" : "a girl"), random.choice(["came along, luckily", "didn't quite make the trip", "fit, surprisingly"])]), "mad");
      return null;
    },
    aim_gun: function () {
      const self = this;
      self.aim = ["gun"];
      self.say("Zap who? (arrow keys, or tap)", "info");
      return null;
    },
    gender_zap: function (dx, dy) {
      const self = this;
      let mob, path, key;
      {
        const $587 = $K(self.target_in_line, self, [dx, dy, 6], {people: true});
        const $588 = $u($587);
        mob = $588[0];
        path = $588[1];
      }
      self.sound.play("spell");
      self.fly(path, "bolt");
      if ((mob == null)) {
        self.say("ZORP! The beam hits nothing. Somewhere, a seagull is very confused.", "info");
      } else if ($T(mob.ally)) {
        self.say("ZORP! Your copy is the other you now. You both find this very weird.", "mad");
        mob.tile = SWAP_TILES.get(mob.tile, mob.tile);
      } else if (((mob.kind === "bully") && $T(mob.hostile))) {
        self.reform_bully(mob);
      } else if ($T($getattr(mob, "reformed", false))) {
        self.unreform_bully(mob);
      } else if ($T(mob.hostile)) {
        mob.stuck = $max2(mob.stuck, 2);
        self.say($fmt("ZORP! %s is now a %s %s. It stops to think about that.", [cap(self.the(mob)), random.choice(["lady", "gentleman"]), $n.replace(mob.name, "the ", "")]), "mad");
      } else {
        self.tally("zaps");
        key = ("swapped:" + $or(mob.role, () => mob.name));
        if ($in(key, self.flags)) {
          self.flags.discard(key);
        } else {
          self.flags.add(key);
        }
        self.flags.add(("zapped:" + $or(mob.role, () => mob.name)));
        if ($T(mob.role)) {
          swap_person($get($get(self.world, "people"), mob.role), mob.role);
        }
        self.swap_mob(mob);
        self.say($mod(random.choice(["ZORP! %s is the other one now, pats their new hair, and screams.", "ZORP! %s looks down, then up, then at you. They're going to remember this. So is their mom.", "ZORP! %s's clothes didn't make the trip. Off they go, behind a potted plant."]), mob.name), "mad");
        if (($T(mob.role) && $eq(mob.role, self.p.get("date")))) {
          self.npc_say(mob, "Hey! We're still going to the Formal, right? Like this?");
        } else if ($in(mob.role, ["mom", "dad"])) {
          self.lose_rwp(1, "Zapping your folks!");
        } else if ((!$T(mob.alien) && (self.area.kind === "city") && (self.phase() !== "night") && !($T($K(self.ok, self, ["Luck"], {diff: 3, quiet: true}))))) {
          self.lose_rwp(1, "Somebody tells your folks what you did with that gun.");
        }
      }
      self.end_turn();
      return null;
    },
    swap_mob: function (mob) {
      const self = this;
      let who;
      mob.swapped = !($T($getattr(mob, "swapped", false)));
      if ($T(mob.swapped)) {
        { const $590 = mob.tile, $591 = mob.title;
          mob.plain_tile = $590;
          mob.plain_title = $591;
        }
        mob.tile = SWAP_TILES.get(mob.tile, mob.tile);
        mob.title = swap_words(mob.title);
      } else {
        mob.tile = $getattr(mob, "plain_tile", mob.tile);
        mob.title = $getattr(mob, "plain_title", mob.title);
      }
      if ($T(mob.role)) {
        who = $get($get(self.world, "people"), mob.role);
        { const $592 = $get(who, "name"), $593 = fill($get(who, "title"), self.world);
          mob.name = $592;
          mob.title = $593;
        }
      }
      return null;
    },
    swap_world: function () {
      const self = this;
      let f, role;
      for (const $594 of self.flags) {
        f = $594;
        role = $slice(f, 8);
        if (($n.startswith(f, "swapped:") && $in(role, $get(self.world, "people")))) {
          swap_person($get($get(self.world, "people"), role), role);
        }
      }
      return null;
    },
    reform_bully: function (mob) {
      const self = this;
      let rng, back;
      rng = random.Random();
      self.make_sweetie(mob, $fmt("%s %s", [rng.choice(FEMALE), rng.choice(SURNAMES)]));
      self.flags.add(("zapped:" + mob.name));
      self.sound.play("level");
      self.say($fmt1("ZORP! The bully goes pink, and sparkly, and... cute? %s blinks big eyes at you, then bursts into happy tears.", mob.name), "mad");
      if ((!($T(self.p.get("reformed"))) && !$in("unreformed", self.flags))) {
        $set(self.p, "reformed", $d(["name", mob.name, "day", self.day_no(), "amends", 0, "grey", false]));
      }
      if (!$in("reformed_bully", self.flags)) {
        self.flags.add("reformed_bully");
        back = $min2(10, $max2(3, self.p.get("stolen", 0)));
        { const $595 = self.p, $596 = "cash"; $set($595, $596, $iadd($get($595, $596), back)); }
        $set($get(self.p, "items"), "cosmo cake", ($get(self.p, "items").get("cosmo cake", 0) + 1));
        self.say($fmt1("She presses $%d and a Cosmo Cake into your hands. 'For all the lunches. I'm so sorry!'", back), "gold");
        self.gain_tp(1, "for turning a bully into a sweetheart");
      }
      return null;
    },
    make_sweetie: function (mob, name) {
      const self = this;
      mob.hostile = false;
      mob.reformed = true;
      mob.swapped = true;
      mob.aware = false;
      {
        const $597 = 0;
        mob.stuck = $597;
        mob.flee = $597;
      }
      mob.tile = "sweetie";
      mob.name = name;
      mob.title = "a former school bully";
      mob.roam = new $S(["street", "grass", "lawn", "boardwalk", "lot", "path", "floor", "tile", "carpet", "dfloor"]);
      mob.home = [mob.x, mob.y];
      mob.greet = "Hiii! Oh my gosh. I'm SO sorry about the lunch money thing. I don't know what I was thinking.";
      mob.talk = $d(["job", "I used to take lunch money. Now I bake cookies and volunteer at the animal shelter. It's a whole new me!", "news", random.choice($add(TIPS, SNORR_RUMOURS)), "sorr", "I really am sorry. Being mean is SO much work. Being nice is way easier. Who knew?", "lunc", "Your lunch money! I gave some back. The rest I spent on candy. I'm sorry! I'll make it up to you.", "cook", "Chocolate chip. I'll bring you some on Saturday.", "form", "The Formal? I've never been to a dance. Nobody ever asked me. I mean, I used to give people wedgies, so."]);
      return null;
    },
    is_sweetheart: function (mob) {
      const self = this;
      let sw;
      sw = self.p.get("reformed");
      return ($T(sw) && $eq($get(sw, "name"), mob.name));
    },
    sweet_amends: $f(function (mob, asked = false) {
      const self = this;
      let sw, day, key;
      sw = $get(self.p, "reformed");
      day = self.day_no();
      key = $fmt1("amends:%d", day);
      if (($le(day, $get(sw, "day")) || $in(key, self.flags) || ($get(sw, "amends") >= $b.len(AMENDS)))) {
        if ($T(asked)) {
          self.npc_say(mob, "I'm working my way down the list. It's a long list. I was a LOT.");
        }
        return null;
      }
      self.flags.add(key);
      self.npc_say(mob, fill($get(AMENDS, $get(sw, "amends")), self.world));
      { const $598 = sw, $599 = "amends"; $set($598, $599, ($get($598, $599) + 1)); }
      if (($get(sw, "amends") === $b.len(AMENDS))) {
        self.gain_tp(1, "for a whole list of sorries (hers, but you started it)");
      }
      return null;
    }, ["mob", "asked"]),
    sweet_cookies: function (mob) {
      const self = this;
      let key;
      key = $fmt1("cookies:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.npc_say(mob, "That was today's batch! Tomorrow's are oatmeal. Don't tell anyone, they'll riot.");
        return null;
      }
      self.flags.add(key);
      $set($get(self.p, "items"), "cookies", ($get(self.p, "items").get("cookies", 0) + 1));
      self.npc_say(mob, "Here! A whole tin. Give them to someone who needs a smile. Or eat them. I'm not your mom.");
      self.say("You get a tin of cookies.", "gold");
      return null;
    },
    grey_her: function () {
      const self = this;
      let sw, day, a, m;
      sw = self.p.get("reformed");
      day = self.day_no();
      if ((!$T(sw) || $T(sw.get("grey")) || $in("greyed", self.flags) || $in("agent_bonked", self.flags) || (day < ($get(sw, "day") + 2)) || (day > 4))) {
        return null;
      }
      $set(sw, "grey", true);
      self.flags.add("greyed");
      self.say($fmt1("Word at school: %s, the former bully, has gone grey and quiet overnight. Grey like a Snorrian. (Find her, and CHEER her UP.)", $get(sw, "name")), "bad");
      for (const $600 of [self.cache.get(["city"])]) {
        a = $600;
        for (const $601 of ($T(a) ? a.mobs : [])) {
          m = $601;
          if ($eq(m.name, $get(sw, "name"))) {
            self.grey_mob(m);
          }
        }
      }
      return null;
    },
    grey_mob: function (m) {
      const self = this;
      m.title = "a former school bully, gone grey";
      m.greet = random.choice(["Fun is... inefficient.", "Cookies are a waste of flour.", "I have stopped smiling. It saves energy."]);
      return null;
    },
    cheer_up: function (mob) {
      const self = this;
      let p, sw, bonus, snack, stat;
      p = self.p;
      sw = $get(p, "reformed");
      bonus = 0;
      for (const $602 of ["cookies", "cosmo cake", "ice cream"]) {
        snack = $602;
        if ($T($get(p, "items").get(snack))) {
          { const $603 = $get(p, "items"), $604 = snack; $set($603, $604, ($get($603, $604) - 1)); }
          if (!($T($get($get(p, "items"), snack)))) {
            $del($get(p, "items"), snack);
          }
          bonus = 2;
          self.say($fmt1("You offer her %s.", $get($n.split($get($get(ITEMS, snack), 0), ":"), 0)), "info");
          break;
        }
      }
      stat = ($ge(self.stat("Cool"), self.stat("Looks")) ? "Cool" : "Looks");
      if (!($T($K(self.ok, self, [stat, ((stat === "Cool") ? "party" : "charm")], {diff: 4, bonus: bonus, label: "cheering her up"})))) {
        self.npc_say(mob, "That is a joke. I recognise the shape of it. It does nothing for me.");
        return null;
      }
      $set(sw, "grey", false);
      self.make_sweetie(mob, mob.name);
      self.sound.play("level");
      self.say("She snorts. Then giggles. Then laughs so hard she has to sit down, and the colour comes flooding back: pink, and sparkly, and her.", "good");
      self.npc_say(mob, "Oh my GOSH. Somebody ZAPPED me. A grey ray. They said 'this is for your own good,' all flat. I know who it was!");
      self.learn("greyed");
      self.gain_tp(1, "for un-greying a sweetheart");
      return null;
    },
    place_sweetheart: function (area) {
      const self = this;
      let sw, rng, spots, x, y, m;
      sw = $and($getattr(self, "p", null), () => self.p.get("reformed"));
      if ((!$T(sw) || (($606) => {
        let m;
        for (const $607 of $606) {
          m = $607;
          if ($eq(m.name, $get(sw, "name"))) return true;
        }
        return false;
      })(area.mobs))) {
        return null;
      }
      rng = random.Random($fmt1("%s:sweet", $get(self.world, "seed")));
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $609 = 0, $609e = area.h; $609 < $609e; $609 += 1) {
          y = $609;
          for (let $610 = 0, $610e = area.w; $610 < $610e; $610 += 1) {
            x = $610;
            if (!(($in($get($get(area.grid, y), x), ["boardwalk", "street"]) && !($T(area.mob_at(x, y))) && ((6 <= y) && (y <= 54))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      if (!$T(spots)) {
        return null;
      }
      {
        const $611 = rng.choice(spots);
        const $612 = $u($611);
        x = $612[0];
        y = $612[1];
      }
      m = make_monster("bully", x, y);
      self.make_sweetie(m, $get(sw, "name"));
      if ($T(sw.get("grey"))) {
        self.grey_mob(m);
      }
      $n.append(area.mobs, m);
      return null;
    },
    unreform_bully: function (mob) {
      const self = this;
      let sw;
      mob.plain_name = mob.name;
      mob.hostile = true;
      mob.reformed = false;
      mob.swapped = false;
      mob.aware = true;
      mob.tile = "bully";
      mob.name = $get(MONSTERS, "bully").name;
      mob.title = mob.name;
      {
        const $613 = ($get(MONSTERS, "bully").bonk + 2);
        mob.bonk = $613;
        mob.maxbonk = $613;
      }
      self.sound.play("horror");
      self.say("ZORP! Oh no. The bully's back, and he remembers EVERYTHING. Especially the pink.", "bad");
      if ($T(self.is_date_name($getattr(mob, "plain_name", null)))) {
        {
          const $614 = null;
          $set(self.p, "date", $614);
          $set(self.p, "sweetie", $614);
        }
        self.say("He is NOT going to the Formal with you. He says so, loudly, while chasing you.", "bad");
      }
      sw = self.p.get("reformed");
      if (($T(sw) && $eq($get(sw, "name"), $getattr(mob, "plain_name", null)))) {
        $set(self.p, "reformed", null);
        self.flags.add("unreformed");
        self.tally("unreformed");
        $set(self.p, "tp", Math.max(0, ($get(self.p, "tp") - 2)));
        self.say("You've undone the nicest thing that happened all week. (-2 Teener Points.) Somewhere, a tin of cookies goes uneaten.", "bad");
        self.lose_rwp(1, "Word gets round what you did.");
      }
      return null;
    },
    likes_change: function (mob) {
      const self = this;
      if ($T($getattr(mob, "reformed", false))) {
        return true;
      }
      return (random.Random($fmt("%s:%s:likes", [$get(self.world, "seed"), $or(mob.role, () => mob.name)])).random() < 0.5);
    },
    about_change: function (mob) {
      const self = this;
      let likes;
      likes = self.likes_change(mob);
      if ($T($getattr(mob, "swapped", false))) {
        self.npc_say(mob, random.choice(($T(likes) ? ["Honestly? I love it. I've never felt more me. Thanks!", "It's great! Everybody says the new look really works. Don't you dare change me back.", "I was mad at first. Now I'm thinking of keeping it."] : ["Change me back! Right now!", "I'm not mad. I'm extremely, extremely mad. Fix it.", "My own mother didn't recognise me. Zap me back. Please."])));
        if (!$T(likes)) {
          self.say("(Zap them again to change them back.)", "info");
        } else if (!$in(("liked:" + $or(mob.role, () => mob.name)), self.flags)) {
          self.flags.add(("liked:" + $or(mob.role, () => mob.name)));
          self.gain_tp(1, "for making somebody's week");
        }
      } else {
        self.npc_say(mob, random.choice(($T(likes) ? ["You changed me back. Thanks... I guess. I kind of miss it.", "Back to boring old me. Aw."] : ["Thank you for changing me back. Never, ever do that again.", "Phew. Me again. Keep that gun away from me."])));
      }
      return null;
    },
    apply_swaps: function (area) {
      const self = this;
      let m;
      for (const $615 of area.mobs) {
        m = $615;
        if (($in(("swapped:" + $or(m.role, () => m.name)), self.flags) && !($T($getattr(m, "swapped", false))))) {
          self.swap_mob(m);
        }
      }
      return null;
    },
    copies: function () {
      const self = this;
      let p, a, x, y, made, dx, dy, nx, ny, m;
      p = self.p;
      a = self.area;
      {
        const $616 = self.pos;
        const $617 = $u($616);
        x = $617[0];
        y = $617[1];
      }
      made = 0;
      for (const $618 of DIRS) {
        const $619 = $u($618);
        dx = $619[0];
        dy = $619[1];
        if ((made === 2)) {
          break;
        }
        { const $620 = $add(x, dx), $621 = $add(y, dy);
          nx = $620;
          ny = $621;
        }
        if (($T(a.inside(nx, ny)) && $T(self.can_stand(nx, ny)) && !($T(a.mob_at(nx, ny))) && !$in($get($get(a.grid, ny), nx), ["exit", "stairs_up", "stairs_down"]))) {
          m = Mob(self.teen_tile(), $get(p, "name"), nx, ny);
          m.ally = 15;
          m.title = "a copy of you";
          $n.append(a.mobs, m);
          made = (made + 1);
        }
      }
      if (!made) {
        self.say("There's no room for more of you here.", "info");
        return null;
      }
      $set($get(p, "rest"), "Three's a Crowd", $add(self.turn, $get(POWER_REST, "Three's a Crowd")));
      self.say($fmt1("POP POP! There are %d of you now. You all say 'cool' at the same time.", (made + 1)), "good");
      self.end_turn();
      return null;
    },
    ally_act: function (mob) {
      const self = this;
      let a, dx, dy, px, py, sx, sy, t;
      a = self.area;
      mob.ally = (mob.ally - 1);
      if ((mob.ally <= 0)) {
        $n.remove(a.mobs, mob);
        self.say("One of your copies goes pop.", "info");
        return null;
      }
      for (const $622 of DIRS) {
        const $623 = $u($622);
        dx = $623[0];
        dy = $623[1];
        t = a.mob_at($add(mob.x, dx), $add(mob.y, dy));
        if (($T(t) && $T(t.hostile) && !$T(t.calm) && !$T(t.ally))) {
          if ((random.random() < 0.5)) {
            self.wound(t, self.harm(t, 1, "clobber"), $fmt1("Your copy bops %s", self.the(t)));
          }
          return null;
        }
      }
      {
        const $624 = self.pos;
        const $625 = $u($624);
        px = $625[0];
        py = $625[1];
      }
      for (const $626 of $b.sorted(DIRS, ((d) => ($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
        const $627 = $u($626);
        sx = $627[0];
        sy = $627[1];
        if ((($b.abs($sub(px, mob.x)) + $b.abs($sub(py, mob.y))) <= 2)) {
          break;
        }
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          break;
        }
      }
      return null;
    },
    cute: function () {
      const self = this;
      let p, n, m;
      p = self.p;
      $set($get(p, "rest"), "Incredible Cute", $add(self.turn, $get(POWER_REST, "Incredible Cute")));
      n = 0;
      for (const $628 of self.area.mobs) {
        m = $628;
        if (($T(m.hostile) && !$T(m.boss) && $in([m.x, m.y], self.visible))) {
          m.calm = 3;
          n = (n + 1);
        }
      }
      self.say($fmt1("You turn on the cute. %s", (n ? "Awwww, goes everything. Nobody wants to hit you." : "Nobody's there to see it. Shame.")), "good");
      if ((random.random() < (1 / 6))) {
        self.admirer();
      }
      self.end_turn();
      return null;
    },
    admirer: function () {
      const self = this;
      let rng, sex, m;
      if ($in("admirer", self.flags)) {
        return null;
      }
      self.flags.add("admirer");
      rng = random.Random();
      sex = rng.choice("MF");
      m = Mob(rng.choice(["kid3", "girl3", "nerd"]), $add((rng.choice(((sex === "M") ? MALE : FEMALE)) + " "), rng.choice(SURNAMES)), 0, 0);
      m.title = "your number one fan";
      m.follower = true;
      m.greet = "Hi! Hi! It's me! Hi!";
      m.talk = $d(["job", "Following you around! Isn't it great?", "news", "You're the news! You're ALWAYS the news!"]);
      $set(self.p, "admirer", m.name);
      self.say($fmt1("Uh oh. %s has fallen madly in love with you. They're going to follow you everywhere now. EVERYWHERE.", m.name), "mad");
      self.place_companion();
      return null;
    },
    place_companion: function () {
      const self = this;
      let name, a, x, y, dx, dy, m;
      name = self.p.get("admirer");
      a = self.area;
      if ((!$T(name) || (a.kind === "dungeon") || (($629) => {
        let m;
        for (const $630 of $629) {
          m = $630;
          if (($T(m.follower) || $eq(m.name, name))) return true;
        }
        return false;
      })(a.mobs))) {
        return null;
      }
      {
        const $631 = self.pos;
        const $632 = $u($631);
        x = $632[0];
        y = $632[1];
      }
      for (const $633 of DIRS) {
        const $634 = $u($633);
        dx = $634[0];
        dy = $634[1];
        if (($T(a.inside($add(x, dx), $add(y, dy))) && !($T(a.mob_at($add(x, dx), $add(y, dy)))) && $in($get($get(a.grid, $add(y, dy)), $add(x, dx)), $bits("|", CITY_GROUND, INSIDE_FLOOR)))) {
          m = Mob("kid3", name, $add(x, dx), $add(y, dy));
          m.title = "your number one fan";
          m.follower = true;
          m.greet = random.choice(["Hi! Hi! It's me!", "I saved you a seat!", "I wrote you a poem. It's forty pages."]);
          m.talk = $d(["job", "Following you around! Isn't it great?", "news", "You're the news! You're ALWAYS the news!", "go", "Go away? Ha ha! You're so funny!"]);
          $n.append(a.mobs, m);
          return null;
        }
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, n, w, label, g;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      for (const $635 of ["soda", "burger", "cosmo cake", "ice cream", "bonk regenerator", "popcorn grenade", "soopergloo", "teleport doormat", "instant hole", "pocket phone", "boy/girl gun", "rocket sneakers", "battle bikini"]) {
        n = $635;
        if ($T($get(p, "items").get(n))) {
          label = $get($n.split($get($get(ITEMS, n), 0), ":"), 0);
          if ((n === "rocket sneakers")) {
            label = (($T($get(p, "rocket")) ? "Take off" : "Lace up") + " the rocket sneakers");
          } else if ((n === "battle bikini")) {
            label = (($T(p.get("bikini")) ? "Take off" : "Put on") + " the Cosmic Battle Bikini");
          } else if (($get($get(p, "items"), n) > 1)) {
            label = $iadd(label, $fmt1(" (%d)", $get($get(p, "items"), n)));
          }
          $n.append(items, [cap(label), (($n) => ((n = $n) => self.use(n)))(n)]);
        }
      }
      for (const $636 of $get(p, "gadgets")) {
        w = $636;
        if (!$eq(w, $get(p, "weapon"))) {
          g = $get(GADGETS, w);
          $n.append(items, [$fmt("Hold your %s (%s)", [((w !== "Fists") ? w : "fists"), g.note]), (($w) => ((w = $w) => self.hold(w)))(w)]);
        }
      }
      if (!$T(items)) {
        self.say("You've got nothing to use. The mall sells gadgets.", "info");
        return null;
      }
      self.open_menu("Use what?", items);
      return null;
    },
    hold: function (w) {
      const self = this;
      $set(self.p, "weapon", w);
      self.say(((w === "Fists") ? "You put up your fists." : $fmt1("You hold your %s.", w)), "info");
      self.render_chrome();
      return null;
    },
    use: function (n) {
      const self = this;
      let p, gain, hit, m, a;
      p = self.p;
      if ($in(n, FOOD)) {
        if ($ge($get(p, "bonk"), self.max_bonk())) {
          self.say("You're not hungry. (Your Bonk's full.)", "info");
          return null;
        }
        gain = $get(FOOD, n);
        $set(p, "bonk", $min2(self.max_bonk(), $add($get(p, "bonk"), gain)));
        self.say($add($get($d(["soda", "Glug glug. BURP.", "burger", "Om nom nom.", "cosmo cake", "Cream-filled goodness, from space.", "ice cream", "Brain freeze! Worth it."]), n), $fmt1(" (+%d Bonk)", gain)), "good");
        self.sound.play("potion");
      } else if ((n === "bonk regenerator")) {
        if ($ge($get(p, "bonk"), self.max_bonk())) {
          self.say("Your Bonk is as full as it gets.", "info");
          return null;
        }
        $set(p, "bonk", $min2(self.max_bonk(), ($get(p, "bonk") + 2)));
        self.say("You zap yourself with the Bonk Regenerator Ray. Tingly! (+2 Bonk)", "good");
        self.sound.play("potion");
      } else if ((n === "popcorn grenade")) {
        hit = (($637) => {
          const $r = [];
          let m;
          for (const $638 of $637) {
            m = $638;
            if (!(($T(m.hostile) && $in([m.x, m.y], self.visible)))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
        for (const $639 of hit) {
          m = $639;
          m.stuck = 4;
          self.flash(m.x, m.y, "popcorn");
        }
        self.say($fmt1("FWOOMPH! A paisley explosion, and everything's buried in hot buttered popcorn.%s", ($T(hit) ? " Nothing can move for a while." : "")), "good");
        self.sound.play("fire");
      } else if ((n === "soopergloo")) {
        hit = (($640) => {
          const $r = [];
          let dx, dy;
          for (const $641 of $640) {
            const $642 = $u($641);
            dx = $642[0];
            dy = $642[1];
            $r.push(self.area.mob_at($add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)));
          }
          return $r;
        })(DIRS);
        hit = (($643) => {
          const $r = [];
          let m;
          for (const $644 of $643) {
            m = $644;
            if (!(($T(m) && $T(m.hostile)))) continue;
            $r.push(m);
          }
          return $r;
        })(hit);
        if (!$T(hit)) {
          self.say("Nothing next to you to glue.", "info");
          return null;
        }
        for (const $645 of hit) {
          m = $645;
          m.stuck = 5;
        }
        self.say("Pssst. Glued to the floor!", "good");
      } else if ((n === "teleport doormat")) {
        { const $646 = $get(p, "items"), $647 = n; $set($646, $647, ($get($646, $647) - 1)); }
        if (!($T($get($get(p, "items"), n)))) {
          $del($get(p, "items"), n);
        }
        self.say("You unfold the doormat and step on it. FOOMP.", "good");
        self.go_home();
        return null;
      } else if ((n === "instant hole")) {
        a = self.area;
        if (((a.kind !== "dungeon") || !$T(a.down))) {
          self.say("Better save it for somewhere with a down.", "info");
          return null;
        }
        { const $648 = $get(p, "items"), $649 = n; $set($648, $649, ($get($648, $649) - 1)); }
        if (!($T($get($get(p, "items"), n)))) {
          $del($get(p, "items"), n);
        }
        self.say("You spray a black circle on the floor, step on it, and fall through. Whee!", "good");
        self.change_level(1);
        return null;
      } else if ((n === "pocket phone")) {
        self.telephone();
        return null;
      } else if ((n === "boy/girl gun")) {
        self.open_menu("Point the Boy/Girl Gun at...", [["Yourself", (() => [self.boy_girl(), self.end_turn()])], ["Someone else (pick a direction)", $attr(self, "aim_gun")], ["Never mind", (() => null)]]);
        return null;
      } else if ((n === "rocket sneakers")) {
        $set(p, "rocket", !($T($get(p, "rocket"))));
        if ($T($get(p, "rocket"))) {
          self.say("You lace up the rocket sneakers and say 'Go!'. VWOOSH.", "good");
        } else if ($T($K(self.ok, self, ["Driving", "drive"], {diff: 2, label: "stopping on a dime"}))) {
          self.say("'Stop!' You stop on a dime.", "good");
        } else {
          self.say("'Stop!' Your sneakers stop. You don't.", "bad");
          self.hurt(1, "Faceplant");
        }
      } else if ((n === "battle bikini")) {
        $set(p, "bikini", !($T(p.get("bikini"))));
        if ($T($get(p, "bikini"))) {
          if (!$in("Battle Bikini Blaster", $get(p, "gadgets"))) {
            $n.append($get(p, "gadgets"), "Battle Bikini Blaster");
          }
          $set(p, "weapon", "Battle Bikini Blaster");
          self.say("You suit up in the Cosmic Battle Bikini: armour, rocket boots, and a HUGE gun.", "good");
        } else {
          if ($in("Battle Bikini Blaster", $get(p, "gadgets"))) {
            $n.remove($get(p, "gadgets"), "Battle Bikini Blaster");
          }
          if (($get(p, "weapon") === "Battle Bikini Blaster")) {
            $set(p, "weapon", $get($get(p, "gadgets"), -1));
          }
          self.say("You take off the Battle Bikini. Breezy.", "info");
        }
      }
      if ((!$in(n, WORN) && !(n === "pocket phone" || n === "boy/girl gun") && $in(n, $get(p, "items")))) {
        { const $651 = $get(p, "items"), $652 = n; $set($651, $652, ($get($651, $652) - 1)); }
        if (($get($get(p, "items"), n) <= 0)) {
          $del($get(p, "items"), n);
        }
      }
      self.end_turn();
      return null;
    },
    go_home: function () {
      const self = this;
      let p, area;
      p = self.p;
      $set(p, "driving", null);
      $set(p, "flying", false);
      self.cache = (($653) => {
        const $r = new $D();
        let k, v;
        for (const $654 of $653) {
          const $655 = $u($654);
          k = $655[0];
          v = $655[1];
          if (!((!$in($get(k, 0), ["dun"]) && !$eq(k, ["bld", "home"])))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      area = self.get_area(["bld", "home"]);
      self.city_pos = $b.list(self.door_of("home"));
      self.enter(area, self.bed_spot(area), "stairs");
      self.say("You're home.", "info");
      return null;
    },
    teen_tile: function () {
      const self = this;
      let p, sex;
      p = self.p;
      sex = (!($T($get(p, "swapped"))) ? $get(p, "sex") : (($get(p, "sex") === "M") ? "F" : "M"));
      return $get(TEEN_TILES, [$get(p, "kind"), sex]);
    },
    wheels: function () {
      const self = this;
      let p, a, what, here;
      if (!($T(self.ready()))) {
        return null;
      }
      { const $656 = self.p, $657 = self.area;
        p = $656;
        a = $657;
      }
      if ($T($get(p, "driving"))) {
        what = $get(p, "driving");
        here = $get($get(a.grid, $get(self.pos, 1)), $get(self.pos, 0));
        if ($in(here, WATER)) {
          self.say("Not here! You'd sink.", "info");
          return null;
        }
        if (!($T(self.can_stand_on_foot(...self.pos)))) {
          self.say("You can't get out here.", "info");
          return null;
        }
        $set(p, "driving", null);
        if (((what === "saucer" || what === "superdrive") && !($T($K(self.ok, self, ["Driving", "drive"], {diff: 1, label: "landing"}))))) {
          self.hurt(1, "You land with a bump");
        } else {
          self.say($fmt1("You park your %s and hop out.", what), "info");
        }
        self.end_turn();
        return null;
      }
      if ((a.kind !== "city")) {
        self.say("Your wheels are parked outside. (Cartoon parking: they're always right outside.)", "info");
        return null;
      }
      if (!($T($get(p, "wheels")))) {
        self.say("You don't have any wheels. Zeb's saucer lot, downtown, has a deal for you.", "info");
        return null;
      }
      if (($b.len($get(p, "wheels")) > 1)) {
        self.open_menu("Take which?", $add((($659) => {
          const $r = [];
          let w;
          for (const $660 of $659) {
            w = $660;
            $r.push([$n.title(w), (($w) => ((w = $w) => self.drive(w)))(w)]);
          }
          return $r;
        })($get(p, "wheels")), [["Walk", (() => null)]]));
        return null;
      }
      self.drive($get($get(p, "wheels"), 0));
      return null;
    },
    can_stand_on_foot: function (x, y) {
      const self = this;
      let t;
      t = $get($get(self.area.grid, y), x);
      return ($in(t, WALKABLE) || (t === "crater" || t === "saucer_lot"));
    },
    drive: function (w) {
      const self = this;
      let p, diff, margin;
      p = self.p;
      $set(p, "driving", w);
      if (!($T(self.can_stand(...self.pos)))) {
        $set(p, "driving", null);
        self.say($fmt("You can't get your %s going here. %s", [w, ((w === "car") ? "Cars go on roads." : "")]), "info");
        return null;
      }
      $set(p, "flying", false);
      diff = $d(["car", 1, "saucer", 3, "jetbike", 3, "superdrive", 4, "board", 3]).get(w, 2);
      margin = $K(self.stat_roll, self, ["Driving", "drive"], {diff: diff, label: ((w !== "car") ? "taking off" : "starting the car")});
      if ((margin <= -3)) {
        $set(p, "driving", null);
        self.hurt(Math.min(3, (-margin - 2)), "You stall, and bang your head on the steering thing");
      } else if ((margin <= 0)) {
        self.say("You bounce off the curb, but you're off.", "info");
      } else {
        self.say($d(["car", "You start up the family car. It smells like french fries.", "saucer", "Your saucer hums up off the ground.", "jetbike", "VROOOM! The jetbike leaps forward.", "superdrive", "Your souped-up saucer screams into the air.", "board", "You hop on the antigravity boogie board. Cowabunga!"]).get(w, "You're off!"), "good");
      }
      self.sound.play("fire");
      self.end_turn();
      return null;
    },
    search: function () {
      const self = this;
      let a, px, py, near, traps, saucer, found, pos;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $662 = self.pos;
        const $663 = $u($662);
        px = $663[0];
        py = $663[1];
      }
      near = (($664) => {
        const $r = [];
        let x, y;
        for (const $665 of $664) {
          const $666 = $u($665);
          x = $666[0];
          y = $666[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.hidden);
      traps = (($667) => {
        const $r = [];
        let x, y;
        for (const $668 of $667) {
          const $669 = $u($668);
          x = $669[0];
          y = $669[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.traps);
      saucer = ((a.kind === "city") && (($b.abs($sub($get(SAUCER, 0), px)) + $b.abs($sub($get(SAUCER, 1), py))) <= 5) && ($get($get(a.grid, $get(SAUCER, 1)), $get(SAUCER, 0)) !== "hatchway") && $in("saucer", $get(self.world, "leads")));
      self.say("You look around carefully.", "info");
      if (!($T($K(self.ok, self, ["Smarts", "figure"], {diff: 3, label: "searching"})))) {
        self.say("You find nothing. Not even lint.", "info");
      } else {
        found = false;
        for (const $671 of near) {
          pos = $671;
          $set(a.items, pos, $n.pop(a.hidden, pos));
          found = true;
        }
        for (const $672 of traps) {
          pos = $672;
          a.traps.discard(pos);
          $set(a.items, pos, "trap");
          found = true;
        }
        if ($T(saucer)) {
          self.flags.add("found:saucer");
          self.learn("saucer_known");
          self.reveal_saucer();
          self.say("Behind a clump of bushes: a crater, and a dented flying saucer, humming softly to itself.", "gold");
          found = true;
        }
        if (($T(near) || $T(traps))) {
          self.say(($T(near) ? "You find something!" : "You find a banana peel. Somebody's idea of a joke."), "gold");
        } else if (!$T(found)) {
          self.say("There's nothing here to find.", "info");
        }
      }
      if (!((($673) => {
        let m;
        for (const $674 of $673) {
          m = $674;
          if (!$in([m.x, m.y], self.visible)) continue;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs))) {
        self.turn = (self.turn + 4);
      }
      self.end_turn();
      return null;
    },
    reveal_saucer: function () {
      const self = this;
      let city, sx, sy, y, x;
      city = self.get_area(["city"]);
      {
        const $675 = SAUCER;
        const $676 = $u($675);
        sx = $676[0];
        sy = $676[1];
      }
      for (let $677 = (sy - 1), $677e = (sy + 2); $677 < $677e; $677 += 1) {
        y = $677;
        for (let $678 = (sx - 1), $678e = (sx + 2); $678 < $678e; $678 += 1) {
          x = $678;
          $set($get(city.grid, y), x, "crater");
        }
      }
      {
        const $679 = "wreck";
        $set($get(city.grid, sy), (sx - 1), $679);
        $set($get(city.grid, sy), (sx + 1), $679);
      }
      $set($get(city.grid, sy), sx, "hatchway");
      return null;
    },
    step_on: function (x, y) {
      const self = this;
      let a, p, thing, lid, n, what;
      { const $680 = self.area, $681 = self.p;
        a = $680;
        p = $681;
      }
      thing = a.items.get([x, y]);
      if ((!$T(thing) || (thing === "trap" || thing === "goo"))) {
        return false;
      }
      $del(a.items, [x, y]);
      if ((thing === "shard")) {
        lid = a.lead;
        $n.append(self.shards, lid);
        self.flags.add(("shard:" + lid));
        self.say($fmt1("You pick up %s. It's warm, and it hums disco. Bring it to Dr. Fizzwick!", $get($get(self.world, "shards"), lid)), "quest");
        self.sound.play("quest");
      } else if (((thing === "note") && $eq($getattr(a, "dossier", null), [x, y]))) {
        self.flags.add("dossier");
        $set($get(p, "items"), "dossier", 1);
        self.learn("dossier");
        self.say($fmt1("A grey folder stamped SNORR. Inside: 'AGENT IN PLACE: %s. Objective: no dancing.'", $n.upper($get($get($get(self.world, "people"), $get(self.world, "agent")), "name"))), "quest");
        self.sound.play("gold");
      } else if ((thing === "note")) {
        self.say($getattr(a, "note", "A scrap of paper. Illegible."), "talk");
        self.flags.add($fmt("note:%s", [a.key]));
      } else if ((thing === "cash")) {
        n = roll("1d6+2");
        { const $682 = p, $683 = "cash"; $set($682, $683, $iadd($get($682, $683), n)); }
        self.say($fmt1("You find $%d. Finders keepers!", n), "gold");
        self.sound.play("gold");
      } else if ((thing === "snack")) {
        what = random.choice(["cosmo cake", "soda", "burger"]);
        $set($get(p, "items"), what, ($get(p, "items").get(what, 0) + 1));
        self.say($fmt1("You find %s, still in the wrapper.", $get($n.split($get($get(ITEMS, what), 0), ":"), 0)), "gold");
        self.sound.play("gold");
      } else if ((thing === "gadget")) {
        what = random.choice(["soopergloo", "popcorn grenade", "bonk regenerator", "instant hole", "spring shoes"]);
        $set($get(p, "items"), what, ($get(p, "items").get(what, 0) + 1));
        self.say($fmt1("You find %s!", $get($n.split($get($get(ITEMS, what), 0), ":"), 0)), "gold");
        self.sound.play("gold");
      } else if ((thing === "tokens")) {
        $set($get(p, "items"), "tokens", ($get(p, "items").get("tokens", 0) + 5));
        self.say("You find five arcade tokens.", "gold");
      }
      return false;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, kind;
      a = self.area;
      kind = $or(a.site, () => "");
      if (((t === "shelf") && $in(kind, RESEARCH_SITES))) {
        self.research_menu();
      } else if ((t === "shelf")) {
        self.say($fmt1("Shelves of %s.", $d(["home", "your mom's romance novels", "school", "beakers, and a jar with something in it", "zeb", "saucer parts", "cityhall", "binders", "florist", "flowers", "mall", "gadgets in blister packs"]).get(kind, "this and that")), "info");
      } else if (((t === "desk") && (kind === "school"))) {
        self.class_menu();
      } else if ((t === "desk")) {
        self.say("A desk. Somebody carved 'SNORR RULEZ' in it. Huh.", "info");
      } else if ((t === "locker")) {
        self.say(random.choice(["Your locker. It smells like gym socks. It always will.", "Somebody's locker. There's a photo of a Glorbian pop star taped inside.", "A locker. Something inside it is ticking."]), "info");
      } else if ((t === "case")) {
        self.say(random.choice(["The trophy case: Marigold Bay High, 1974 Dodgeball Champions.", "A glass case. Inside: a moon rock, a real one.", "A display of Glorbian art. It's all grey. Hmm."]), "info");
      } else if ((t === "bed")) {
        self.bed_menu();
      } else if (((t === "window") && (kind === "home"))) {
        self.window_menu();
      } else if ((t === "cabinet")) {
        self.play_arcade();
      } else if ((t === "brokencab")) {
        self.at_lead("arcade", x, y);
      } else if ((t === "disco" || t === "disco_dark")) {
        self.hyperdisco();
      } else if ((t === "crate")) {
        self.open_loot(x, y);
      } else if ((t === "gate")) {
        self.gate(x, y);
      } else if ((t === "rack")) {
        self.say("A rack of clothes. Neon, mostly.", "info");
      } else if ((t === "fountain")) {
        self.say("You toss a penny in the fountain and wish for a date to the Formal.", "info");
      } else if ((t === "statue")) {
        self.say($fmt1("%s.", cap(a.labels.get([x, y], "a statue"))), "info");
      } else if ((t === "screen")) {
        self.say("The drive-in screen. Something's been scratched on the back: 'ROW Z'.", "info");
      } else if ((t === "wreck")) {
        self.say("A dented flying saucer. A sticker on it says MY OTHER SAUCER IS A SAUCER.", "info");
      } else if ((t === "saucer_lot")) {
        self.say("A used saucer for sale. $150, or best offer. Ask Zeb inside.", "info");
      } else if ($n.startswith(t, "house")) {
        self.say("Somebody's house. A dog barks inside.", "info");
      } else if (((t === "rock") && (($b.abs($sub(x, $get(LOOKOUT, 0))) + $b.abs($sub(y, $get(LOOKOUT, 1)))) <= 2))) {
        self.say("Lover's Point: the whole Pacific, and the whole town, and a lot of initials carved in the rock.", "info");
      } else {
        self.bump();
      }
      return null;
    },
    play_arcade: function () {
      const self = this;
      let p;
      p = self.p;
      if (!($T($get(p, "items").get("tokens")))) {
        self.say("A game called ZORB ATTACK. It wants tokens. The manager sells them.", "info");
        return null;
      }
      { const $684 = $get(p, "items"), $685 = "tokens"; $set($684, $685, ($get($684, $685) - 1)); }
      if (!($T($get($get(p, "items"), "tokens")))) {
        $del($get(p, "items"), "tokens");
      }
      $K(self.pass_time, self, [10], {quiet: true});
      if ($T($K(self.ok, self, [["Driving", "Bod"], "drive"], {diff: 4, label: "playing"}))) {
        self.say("NEW HIGH SCORE! You put in your initials. Everybody goes 'whoa'.", "good");
        if (!$in("highscore", self.flags)) {
          self.flags.add("highscore");
          self.gain_tp(1, "for the high score");
        }
      } else {
        self.say("GAME OVER. You were robbed. That jump was totally there.", "info");
      }
      self.render();
      return null;
    },
    open_loot: function (x, y) {
      const self = this;
      let a, r, kind, spots, m;
      a = self.area;
      if (!$in([x, y], a.loot)) {
        self.bump();
        return null;
      }
      a.loot.discard([x, y]);
      $set($get(a.grid, y), x, "crate_open");
      self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(a.key, 1), $get(a.key, 2), x, y]));
      self.say("You rip open the box.", "info");
      r = random.random();
      if ((r < 0.15)) {
        self.say("A jack-in-the-box! BOING!", "bad");
        self.hurt(1, "It boffs you on the nose");
      } else if ((r < 0.3)) {
        kind = random.choice($get(LEADS, a.lead).monsters);
        self.say("Something was in there, and it's annoyed.", "bad");
        spots = (($688) => {
          const $r = [];
          let dx, dy;
          for (const $689 of $688) {
            const $690 = $u($689);
            dx = $690[0];
            dy = $690[1];
            if (!(($T(a.inside($add(x, dx), $add(y, dy))) && $in($get($get(a.grid, $add(y, dy)), $add(x, dx)), DUNGEON_FLOOR) && !($T(a.mob_at($add(x, dx), $add(y, dy)))) && !$eq([$add(x, dx), $add(y, dy)], self.pos)))) continue;
            $r.push([$add(x, dx), $add(y, dy)]);
          }
          return $r;
        })(DIRS);
        if ($T(spots)) {
          m = make_monster(kind, ...$get(spots, 0));
          m.aware = true;
          $n.append(a.mobs, m);
        }
      } else if ((r < 0.8)) {
        { const $691 = random.choice(["cash", "snack", "gadget", "tokens"]);
          $set(a.items, $b.tuple(self.pos), $691);
        }
        self.step_on(...self.pos);
      } else {
        self.say("Styrofoam peanuts. Just styrofoam peanuts.", "info");
      }
      self.end_turn();
      return null;
    },
    gate: function (x, y) {
      const self = this;
      let p, opts;
      p = self.p;
      opts = [["Fix the lock (Smarts, Fixit, vs 4)", (() => self.try_gate(x, y, "fix"))], [$fmt1("Kick it in (Bod, vs %d)", ($T(self.on("Super Strength")) ? 1 : 5)), (() => self.try_gate(x, y, "kick"))]];
      if (($in("Get Small", $get(p, "powers")) || $in("Get Small", $get(p, "on")))) {
        $n.append(opts, ["Get Small and squeeze under", (() => self.try_gate(x, y, "small"))]);
      }
      if ($in("Telemove", $get(p, "powers"))) {
        $n.append(opts, ["Telemove the bolt (Smarts, vs 3)", (() => self.try_gate(x, y, "telemove"))]);
      }
      if ($in("Talk to Aliens", $get(p, "powers"))) {
        $n.append(opts, ["Ask the door nicely", (() => self.try_gate(x, y, "talk"))]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu("A big red door: KEEP OUT. THIS MEANS YOU. Beyond it, the end of this place.", opts);
      return null;
    },
    try_gate: function (x, y, how) {
      const self = this;
      let a, ok, m;
      a = self.area;
      if ((how === "fix")) {
        ok = $K(self.ok, self, ["Smarts", "fix"], {diff: 4, label: "fixing"});
      } else if ((how === "kick")) {
        ok = $K(self.ok, self, ["Bod", "clobber"], {diff: ($T(self.on("Super Strength")) ? 1 : 5), label: "kicking"});
        if (!$T(ok)) {
          for (const $694 of a.mobs) {
            m = $694;
            if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 12))) {
              m.aware = true;
            }
          }
          self.say("BONG. That echoed.", "bad");
        }
      } else if ((how === "telemove")) {
        ok = $K(self.ok, self, ["Smarts", "fix"], {diff: 3, label: "telemoving"});
      } else if ((how === "talk")) {
        self.say("The door says: 'Oh. Well, since you asked.'", "talk");
        ok = true;
      } else {
        self.say("You shrink, and squeeze under the door, and pop back to size on the other side... and open it.", "good");
        ok = true;
      }
      if ($T(ok)) {
        $set($get(a.grid, y), x, "dfloor");
        self.say("The door swings open.", "good");
        self.sound.play("door");
      } else {
        self.say("It holds.", "info");
      }
      self.end_turn();
      return null;
    },
    at_lead: function (lid, x, y) {
      const self = this;
      let p, what, opts, guarded, pw, label, have;
      p = self.p;
      if (!$in(lid, $get(self.world, "leads"))) {
        self.say($get($d(["boiler", "The janitor's hatch. Below, only a boiler and a lot of mops.", "mall", "EMPLOYEES ONLY. Through the crack: boxes of shoes. Nothing weird. This week.", "sewer", "A storm drain. It smells like a storm drain. Nothing glows.", "saucer", "Just a crater. The saucer's gone.", "arcade", "The broken machine says OUT OF ORDER. Today it means it.", "drivein", "Stairs to the reel store. Just reels, and dust."]), lid), "info");
        return null;
      }
      if (($in(lid, self.returned) || $in(lid, self.shards))) {
        self.say("You've got the shard from down there already.", "info");
        self.open_menu("Go down anyway?", [["Yes", (() => self.descend(lid))], ["No", (() => null)]]);
        return null;
      }
      if ($in(("open:" + lid), self.flags)) {
        self.descend(lid);
        return null;
      }
      self.learn((lid + "_known"));
      if (((lid === "boiler") && $T($get(p, "items").get("janitor keys")))) {
        self.say("The janitor's keys fit. Of course they do.", "good");
        self.flags.add("open:boiler");
        self.descend(lid);
        return null;
      }
      if (((lid === "drivein") && $in("booth_ok", self.flags))) {
        self.flags.add("open:drivein");
        self.descend(lid);
        return null;
      }
      what = $get($d(["boiler", "The hatch in the janitor's closet. Locked. A smell of floor polish comes up through it.", "mall", "EMPLOYEES ONLY. The mall cop is standing right there, arms folded.", "sewer", "A storm drain, glowing faintly green. The grate's bolted down.", "saucer", "The saucer's hatch. A little screen says, in Zorbian and then in English: PASSWORD?", "arcade", "The cabinet with no name. OUT OF ORDER. INSERT 10 TOKENS. The screen flickers: it's hungry.", "drivein", "Stairs down, behind a door marked REELS. Something down there is going 'blorp'."]), lid);
      opts = [];
      guarded = (lid === "mall");
      if ((lid === "arcade")) {
        have = $get(p, "items").get("tokens", 0);
        if ((have < 10)) {
          self.say($add(what, $fmt1(" (You have %d tokens.)", have)), "info");
          return null;
        }
        opts = $iadd(opts, [["Feed it 10 tokens and fix it (Smarts, Fixit, vs 4)", (() => self.try_lead(lid, "fix"))], ["Feed it 10 tokens and play like a maniac (Driving, vs 5)", (() => self.try_lead(lid, "play"))]]);
      } else if ($T(guarded)) {
        opts = $iadd(opts, [["Talk your way past (Smarts or Cool, vs 5)", (() => self.try_lead(lid, "talk"))], ["Flirt your way past (Looks, vs 5)", (() => self.try_lead(lid, "flirt"))], [fill("Wait till {mallcop_he} looks away, and sneak (Bod, vs 4)", self.world), (() => self.try_lead(lid, "sneak"))]]);
      } else {
        $n.append(opts, [$fmt1("Fix the lock (Smarts, Fixit, vs %d)", ((lid === "saucer") ? 5 : 4)), (() => self.try_lead(lid, "fix"))]);
        $n.append(opts, [$fmt1("Force it (Bod, vs %d)", self.force_diff(lid)), (() => self.try_lead(lid, "force"))]);
        if ((lid === "drivein")) {
          $n.append(opts, ["Sneak past the projectionist (Bod, vs 4)", (() => self.try_lead(lid, "sneak"))]);
        }
      }
      if ((lid === "saucer")) {
        $n.append(opts, [$fmt("Tell it you're the captain (Smarts%s, vs %d)", [($in("Fake Out", $get(p, "powers")) ? ", Fake Out" : ""), ($in("Fake Out", $get(p, "powers")) ? 1 : 5)]), (() => self.try_lead(lid, "fakeout"))]);
        $n.append(opts, ["Remember the Zorbian for 'please' (Smarts, trivia, vs 4)", (() => self.try_lead(lid, "trivia"))]);
      }
      for (const $696 of [["Get Small", "Get Small and slip through"], ["Shapechange", "Shapechange into something that belongs there"], ["Nobody Home", "Switch off and walk past"], ["Swap Shop", "Swap bodies with the mall cop"], ["Talk to Aliens", "Talk to it"], ["Connections", "Drop a name: you know a guy"]]) {
        const $697 = $u($696);
        pw = $697[0];
        label = $697[1];
        if (($in(pw, $get(p, "powers")) && !(((pw === "Swap Shop") && !$T(guarded))) && !(((pw === "Shapechange" || pw === "Nobody Home" || pw === "Connections") && (lid === "sewer" || lid === "saucer" || lid === "arcade"))))) {
          $n.append(opts, [label, (($pw) => ((pw = $pw) => self.try_lead(lid, pw)))(pw)]);
        }
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu(what, opts);
      return null;
    },
    force_diff: function (lid) {
      const self = this;
      let d;
      d = $d(["boiler", 6, "sewer", 4, "saucer", 6, "drivein", 4]).get(lid, 5);
      if ($in(("bonus:" + lid), self.flags)) {
        d = (d - 2);
      }
      if ($T(self.on("Super Strength"))) {
        d = (d - 4);
      }
      return $max2(1, d);
    },
    try_lead: function (lid, how) {
      const self = this;
      let p, ok;
      p = self.p;
      if (((lid === "arcade") && (how === "fix" || how === "play"))) {
        { const $698 = $get(p, "items"), $699 = "tokens"; $set($698, $699, ($get($698, $699) - 10)); }
        if (!($T($get($get(p, "items"), "tokens")))) {
          $del($get(p, "items"), "tokens");
        }
      }
      if ((how === "fix")) {
        ok = $K(self.ok, self, ["Smarts", "fix"], {diff: (((lid === "saucer") && !$in("bonus:saucer", self.flags)) ? 5 : 4), label: "fixing"});
      } else if ((how === "play")) {
        ok = $K(self.ok, self, ["Driving", "drive"], {diff: 5, label: "playing"});
      } else if ((how === "force")) {
        ok = $K(self.ok, self, ["Bod", "clobber"], {diff: self.force_diff(lid), label: "forcing"});
      } else if ((how === "talk")) {
        ok = $K(self.ok, self, [["Smarts", "Cool"], "convince"], {diff: 5, label: "talking"});
      } else if ((how === "flirt")) {
        ok = $K(self.ok, self, ["Looks", "date"], {diff: 5, label: "flirting"});
      } else if ((how === "sneak")) {
        ok = $K(self.ok, self, ["Bod", "sneak"], {diff: 4, label: "sneaking"});
      } else if ((how === "fakeout")) {
        ok = $K(self.ok, self, ["Smarts", "convince"], {diff: ($in("Fake Out", $get(p, "powers")) ? 1 : 5), label: "faking out"});
      } else if ((how === "trivia")) {
        ok = $K(self.ok, self, ["Smarts", "trivia"], {diff: 4, label: "remembering"});
      } else {
        ok = true;
        self.say($get($d(["Get Small", "You shrink to mouse size and scamper through a gap.", "Shapechange", "You turn into a stack of boxes. Nobody looks twice at a stack of boxes.", "Nobody Home", "You switch off and stroll past. Nobody notices. Story of your life.", "Swap Shop", ("You swap bodies with the mall cop, let yourself through, and swap back. " + fill("{mallcop_He}'s very confused.", self.world)), "Talk to Aliens", "You have a heart-to-heart with it. It lets you in.", "Connections", "'I know your boss's cousin.' '...Fine. Go on.'"]), how), "good");
      }
      self.turn = (self.turn + 10);
      if ($T(ok)) {
        self.flags.add(("open:" + lid));
        self.say("You're in!", "good");
        self.descend(lid);
        return null;
      }
      self.say("No luck. Ten minutes wasted.", "info");
      if ((lid === "arcade")) {
        self.say("The machine burps. Your tokens are gone.", "bad");
      }
      if (((how === "force" || how === "sneak" || how === "talk" || how === "flirt") && (lid === "boiler" || lid === "mall" || lid === "drivein") && !($T($K(self.ok, self, ["Luck"], {diff: 3, quiet: true}))))) {
        self.say($get($d(["boiler", "The janitor catches you. 'DETENTION!'", "mall", "The mall cop walks you to the exit. 'And stay out!'", "drivein", "The projectionist shoos you out."]), lid), "bad");
        if ((lid === "boiler")) {
          self.lose_rwp(1, "Detention!");
        }
        if ((self.area.kind === "inside")) {
          self.go_outside();
          return null;
        }
      }
      self.end_turn();
      return null;
    },
    research_menu: function () {
      const self = this;
      let a, topics, bonus;
      a = self.area;
      topics = $b.sorted((($709) => {
        const $r = [];
        let t;
        for (const $710 of $709) {
          t = $710;
          if (!(($in(t, RESEARCH) && !$in(("research:" + t), self.flags)))) continue;
          $r.push(t);
        }
        return $r;
      })(self.topics), null, null);
      if (!$T(topics)) {
        self.say("You browse, but you don't know what you're looking for. Words in CAPITALS that people mention can be looked up.", "info");
        return null;
      }
      bonus = $get(RESEARCH_SITES, a.site);
      self.open_menu("Look up what? (Smarts, about an hour)", $add((($711) => {
        const $r = [];
        let t;
        for (const $712 of $711) {
          t = $712;
          $r.push([$n.title(t), (($t) => ((t = $t) => self.research(t, bonus)))(t)]);
        }
        return $r;
      })(topics), [["Nothing", (() => null)]]));
      return null;
    },
    research: function (topic, bonus) {
      const self = this;
      let lid, text, effect;
      {
        const $713 = $get(RESEARCH, topic);
        const $714 = $u($713);
        lid = $714[0];
        text = $714[1];
        effect = $714[2];
      }
      if (!($T($K(self.ok, self, ["Smarts", "figure"], {diff: 3, bonus: bonus, label: "looking it up"})))) {
        self.pass_time(30);
        self.say("Half an hour of microfiche and a headache.", "info");
        self.render();
        return null;
      }
      self.pass_time(60);
      self.tally("research");
      self.flags.add(("research:" + topic));
      self.say("An hour later, you find it:", "info");
      self.say(fill(text, self.world), "talk");
      self.hear(fill(text, self.world));
      if (($T(lid) && !$in(lid, $get(self.world, "leads")))) {
        self.say("(Old news. Nothing's happening there this week.)", "info");
      } else if (($T(effect) && $n.endswith(effect, "_known"))) {
        self.learn(effect);
      } else if ($T(effect)) {
        self.flags.add(effect);
        self.say("(That'll make getting in easier.)", "info");
      }
      self.render();
      return null;
    },
    bed_menu: function () {
      const self = this;
      let a;
      a = self.area;
      if ((a.site === "home")) {
        self.open_menu("Your bed. It's unmade. It's always unmade.", [["Sleep until morning", (() => self.sleep(true))], ["Take a nap (2 hours)", (() => self.sleep(false))], ["Not now", (() => null)]]);
      } else if ((a.site === "school")) {
        self.say("The nurse's cot. 'Only if you're sick, dear.'", "info");
      } else {
        self.say("Somebody else's bed.", "info");
      }
      return null;
    },
    sleep: function (night) {
      const self = this;
      let p, h, hours;
      p = self.p;
      h = self.now().hour;
      if ($T(night)) {
        hours = ($modn(((24 + 7) - h), 24) || 24);
        if ((hours > 14)) {
          hours = 2;
        }
      } else {
        hours = 2;
      }
      self.say($fmt1("You sleep %d hours. Zzz.", hours), "info");
      $K(self.pass_time, self, [$mul(hours, 60)], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      if ((hours >= 5)) {
        $set(p, "slept", self.turn);
        $set(p, "bonk", self.max_bonk());
      }
      self.say($fmt("You wake up, %s.%s", [self.date_text(), ((hours >= 5) ? (" " + random.choice(["Mom's making pancakes.", $fmt1("Your little %s is banging on the door.", fill("{sib}", self.world)), "The radio's playing the Formal song again."])) : "")]), "good");
      if ((hours >= 5)) {
        self.breakfast();
      }
      self.render();
      return null;
    },
    breakfast: function () {
      const self = this;
      let p, w, key, sib, rwp, line;
      p = self.p;
      w = self.world;
      key = $fmt1("breakfast:%d", self.day_no());
      if (($in(key, self.flags) || !($T(self.at_home())))) {
        return null;
      }
      self.flags.add(key);
      sib = $get($get($get(w, "people"), "sibling"), "first");
      rwp = $get(p, "rwp");
      if ($T($get(p, "grounded"))) {
        line = $fmt1("Breakfast is very quiet. Your folks pass the toast without looking at you. %s is enjoying this enormously.", sib);
      } else if ((rwp <= 1)) {
        line = "Mom slides you a bowl of cold cereal. Dad reads the paper very loudly.";
      } else if ((rwp <= 3)) {
        line = "Toast, juice, and your dad's opinions about the traffic on the coast highway.";
      } else {
        line = "Pancakes! Mom's made them in the shape of your initials. Dad gives you a thumbs-up over the paper.";
      }
      self.say(line, ((rwp > 3) ? "good" : "info"));
      self.folks_react();
      self.sib_beat();
      return null;
    },
    folks_react: function () {
      const self = this;
      let p, f, d, first;
      p = self.p;
      f = self.flags;
      d = p.get("date");
      if (($T(d) && !$in("folks_date", f))) {
        f.add("folks_date");
        first = self.date_name(true);
        self.say($fmt1("Mom: 'So! Who's this %s I keep hearing about?'", first), "talk");
        self.say($d(["sweetie", "Dad: 'The one who took your LUNCH MONEY?' Mom: 'People change, dear. Look at your father.'", "exchangekid", "Dad: 'From another planet? Well. As long as they have you home by one.'", "rebelkid", "Dad: 'Leather jacket, huh? I had a leather jacket.' Mom: 'You had a vinyl jacket.'", "jockkid", "Dad: 'The QUARTERBACK? Ask them about the Bulldogs game. No, don't. Yes, do.'", "brainkid", "Mom: 'The class brain! Maybe some of it will rub off.' Dad: 'What's that supposed to mean?'"]).get(d, "Dad: 'Do I need to have a talk with their parents?' Mom: 'You do not.'"), "talk");
      }
      if (($T($get(p, "swapped")) && !$in("folks_swapped", f))) {
        f.add("folks_swapped");
        self.say("Dad looks at you. Then at Mom. Then back at you. 'Pass the syrup... kiddo.' Mom: 'Is this one of those phases, honey? It's fine if it is.'", "mad");
      } else if ((!($T($get(p, "swapped"))) && $in("folks_swapped", f) && !$in("folks_unswapped", f))) {
        f.add("folks_unswapped");
        self.say("Mom: 'Oh! You're back. I'd only just got used to the other you.'", "talk");
      }
      return null;
    },
    sib_crush: function () {
      const self = this;
      return random.Random($fmt1("%s:crush", $get(self.world, "seed"))).choice(SIB_CRUSHES);
    },
    sib_beat: function () {
      const self = this;
      let p, w, n, sib, crush, advise;
      p = self.p;
      w = self.world;
      n = p.get("sib_beat", 0);
      if (((n >= $b.len(SIB_BEAT_DAYS)) || $lt(self.day_no(), $get(SIB_BEAT_DAYS, n)))) {
        return null;
      }
      $set(p, "sib_beat", (n + 1));
      sib = $get($get($get(w, "people"), "sibling"), "first");
      crush = self.sib_crush();
      if ((n === 0)) {
        self.say($fmt("%s won't stop talking about somebody called %s in the eighth grade. There's an eighth-grade Spring Social on Friday. You are NOT to mention it.", [sib, crush]), "info");
      } else if ((n === 1)) {
        advise = (k, text) => {
          $set(p, "sib_advice", k);
          self.say($fmt("You tell %s: %s %s nods very seriously.", [sib, text, sib]), "info");
          return null;
        };
        self.open_menu($fmt1("%s, very quietly, over the cereal: 'How do you ask somebody to a dance?'", sib), (($717) => {
          const $r = [];
          let k, text, _;
          for (const $718 of $717) {
            const $719 = $u($718);
            k = $719[0];
            text = $719[1];
            _ = $719[2];
            $r.push([text, (($k, $t) => ((k = $k, t = $t) => advise(k, t)))(k, text)]);
          }
          return $r;
        })(SIB_ADVICE), (() => null));
      } else if ((n === 2)) {
        self.say($fmt1("Big night tonight: %s's social. They've combed their hair four times, and borrowed your cologne. All of it.", sib), "info");
      } else {
        self.say($fmt("%s comes down to breakfast floating. %s", [sib, $K(self.sib_outcome, self, [], {story: true})]), "good");
      }
      return null;
    },
    sib_outcome: $f(function (story = false) {
      const self = this;
      let p, sib, k, text;
      p = self.p;
      if (((p.get("sib_beat", 0) < 2) && !$T(story))) {
        return null;
      }
      sib = $get($get($get(self.world, "people"), "sibling"), "first");
      k = p.get("sib_advice");
      text = (($721) => {
        let kk, _, o;
        for (const $722 of $721) {
          const $723 = $u($722);
          kk = $723[0];
          _ = $723[1];
          o = $723[2];
          if (!$eq(kk, k)) continue;
          return o;
        }
        return $fmt1("Nobody asked you, so %s went to the social and danced with a chair. They say it was fine.", sib);
      })(SIB_ADVICE);
      text = $n.replace($n.replace(text, "{crush}", self.sib_crush()), "{sib}", sib);
      return ($T(story) ? text : $fmt("Your little %s %s: %s", [fill("{sib}", self.world), sib, text]));
    }, ["story"]),
    class_menu: function () {
      const self = this;
      if (!($T(self.school_time()))) {
        self.say("A desk. Class is over for the day.", "info");
        return null;
      }
      self.open_menu("It's a school day. Sit through class until 3?", [["Sit through class", $attr(self, "go_to_class")], ["Not now (keep cutting it close)", (() => null)]]);
      return null;
    },
    sub_day: function () {
      const self = this;
      return $eq(self.day_no(), random.Random($fmt1("%s:sub", $get(self.world, "seed"))).randint(1, 4));
    },
    go_to_class: function () {
      const self = this;
      let sub, subject, date, items;
      sub = self.sub_day();
      subject = ($T(sub) ? "Galactic Studies, with a substitute" : random.choice(["algebra", "history", "chemistry", "English", "Galactic Studies"]));
      if ($T(sub)) {
        self.say("Galactic Studies has a substitute today: Mx. Grey, in a grey suit and a grey tie, with a grey face, who lectures on the importance of sitting still.", "mad");
      }
      date = ($T(self.p.get("date")) ? self.date_name(true) : null);
      items = [["Answer a question (Smarts)", (() => self.class_done("answer"))], [$fmt1("Pass a note to %s (Cool)", ($T(date) ? date : "your crush")), (() => self.class_done("note"))], ["Doodle Snorr theories in the margins", (() => self.class_done("doodle"))], ["Take a nap", (() => self.class_done("nap"))]];
      if ($T(sub)) {
        $n.insert(items, 0, ["Watch the substitute (Smarts)", (() => self.class_done("sub"))]);
      }
      self.open_menu($fmt1("You sit through %s. What do you do?", subject), items, (() => self.class_done("nap")));
      return null;
    },
    class_done: function (what) {
      const self = this;
      let t, mins, p, day, caught, rumour, live, text, role;
      t = self.now();
      mins = $sub($mul($sub($get(SCHOOL_HOURS, 1), t.hour), 60), t.minute);
      p = self.p;
      day = self.day_no();
      caught = false;
      rumour = 4;
      if ((what === "answer")) {
        if ($T($K(self.ok, self, ["Smarts", "figure"], {diff: 4, label: "the answer"}))) {
          self.say("'Correct!' Half the class turns round to look at you.", "good");
          if (!$in("answered", self.flags)) {
            self.flags.add("answered");
            self.gain_tp(1, "for knowing a thing");
          }
          self.gain_rwp(1, "A gold star!");
        } else {
          self.say("You answer with total confidence. You are totally wrong.", "mad");
        }
      } else if ((what === "note")) {
        if ($T($K(self.ok, self, ["Cool", "date"], {diff: 3, label: "passing it"}))) {
          if ($T(p.get("date"))) {
            $set(p, "spark", Math.min(10, (p.get("spark", 0) + 1)));
            self.say($fmt("The note comes back from %s with a heart on it, and 'SAT!!!' (Spark +1: %d/10)", [self.date_name(true), $get(p, "spark")]), "good");
          } else {
            role = random.choice(DATE_ROLES);
            $set(p, "note_to", role);
            self.say($fmt1("The note comes back from %s: 'Who IS this?' and a smiley face. (Ask them to the FORMAL.)", $get($get($get(self.world, "people"), role), "name")), "good");
          }
        } else {
          self.say("The teacher intercepts the note and reads it aloud. To everybody.", "bad");
          caught = true;
        }
      } else if ((what === "doodle")) {
        self.say("You fill the margins with grey men, saucers, and the word SNORR in bubble letters.", "info");
        rumour = 2;
      } else if ((what === "sub")) {
        if ($T($K(self.ok, self, ["Smarts", "figure"], {diff: 5, label: "watching"}))) {
          self.say($fmt1("Mx. Grey takes a grey phone call in the hall. You catch: 'Yes, %s. The children are very nearly bored.'", $get($get($get(self.world, "people"), $get(self.world, "agent")), "title")), "good");
          self.learn("sub");
        } else {
          self.say("Mx. Grey stares at you until you stop watching. It takes forty minutes.", "mad");
        }
      } else if ($T($K(self.ok, self, ["Luck"], {diff: 3, label: "Luck, not getting caught"}))) {
        self.say("You nap. You dream about the Formal. It's lovely, and also on the moon.", "info");
        $set(p, "bonk", $min2(self.max_bonk(), ($get(p, "bonk") + 1)));
      } else {
        self.say("You snore. Loudly. During the quiet bit.", "bad");
        caught = true;
      }
      $K(self.pass_time, self, [mins], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      self.tally("class");
      if (!$in($fmt1("class:%d", day), self.flags)) {
        self.flags.add($fmt1("class:%d", day));
        self.gain_rwp(1, "A good report from school!");
        if ($T($K(self.ok, self, ["Smarts", "figure"], {diff: rumour, quiet: true}))) {
          live = (($730) => {
            const $r = [];
            let lid;
            for (const $731 of $730) {
              lid = $731;
              if (!(!$in(("known:" + lid), self.flags))) continue;
              $r.push(lid);
            }
            return $r;
          })($get(self.world, "leads"));
          if ($T(live)) {
            text = fill($get(RUMOURS, random.choice(live)), self.world);
            self.say($fmt1("In the hall after the bell, you overhear: '%s'", text), "talk");
            self.hear(text);
          }
        }
      }
      if ($T(caught)) {
        self.detention();
        return null;
      }
      self.say($fmt1("RRRRING! It's %s. School's out.", self.date_text()), "quest");
      self.render();
      return null;
    },
    detention: function () {
      const self = this;
      let w, live, text;
      self.say("RRRRING! School's out, but not for you: DETENTION.", "bad");
      self.tally("detention");
      self.lose_rwp(1, "Detention!");
      $K(self.pass_time, self, [60], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      w = self.world;
      live = (($733) => {
        const $r = [];
        let lid;
        for (const $734 of $733) {
          lid = $734;
          if (!(!$in(("known:" + lid), self.flags))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(w, "leads"));
      if ($in("boiler", live)) {
        live = ["boiler"];
      }
      self.say($fmt1("%s mops round your desk. 'You know,' he says, not looking up, 'a person hears things, mopping.'", $get($get($get(w, "people"), "janitor"), "name")), "info");
      if ($T(live)) {
        text = fill($get(RUMOURS, $get(live, 0)), w);
        self.say($fmt("%s: '%s'", [$get($get($get(w, "people"), "janitor"), "name"), text]), "talk");
        self.hear(text);
      }
      self.say($fmt1("Detention's over. It's %s.", self.date_text()), "info");
      self.render();
      self.render();
      return null;
    },
    window_menu: function () {
      const self = this;
      let p;
      p = self.p;
      if (!($T($get(p, "grounded")))) {
        self.say("Your bedroom window. You could climb out of it, but the door's right there.", "info");
        return null;
      }
      self.open_menu("Your bedroom window. You're grounded. Climb out?", [["Sneak out (Bod, vs 3)", $attr(self, "sneak_out")], ["No, be good", (() => null)]]);
      return null;
    },
    sneak_out: function () {
      const self = this;
      if ($T($K(self.ok, self, ["Bod", "sneak"], {diff: 3, label: "sneaking out"}))) {
        self.flags.add("sneaked");
        self.say("You climb out the window and down the drainpipe. Freedom!", "good");
        self.go_outside();
      } else {
        self.say("CRASH. You knock over the lamp. 'WHAT was that?'", "bad");
        self.lose_rwp(1, "Caught sneaking out!");
        self.end_turn();
      }
      return null;
    },
    grounded_door: function () {
      const self = this;
      self.say("Mom: 'And where do YOU think you're going? You're GROUNDED, young Teener.'", "talk");
      self.open_menu("You're grounded.", [["Beg (RWP, Whine & Wheedle, vs 5)", $attr(self, "beg")], ["Do your chores first", $attr(self, "chores")], ["Fine. Stay in.", (() => null)]]);
      return null;
    },
    beg: function () {
      const self = this;
      let key;
      key = $fmt1("begged:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.say("Mom: 'I said NO.'", "talk");
        return null;
      }
      self.flags.add(key);
      if ($T($K(self.ok, self, ["RWP", "parents"], {diff: 5, label: "begging"}))) {
        self.say("Mom: 'Oh... all right. But be home by curfew!'", "talk");
        self.flags.add("sneaked");
      } else {
        self.say("Mom: 'Nice try.'", "talk");
      }
      return null;
    },
    chores: function () {
      const self = this;
      let key;
      key = $fmt1("chores:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.say("You've already done your chores today. You could do more. You won't.", "info");
        return null;
      }
      self.flags.add(key);
      self.tally("chores");
      $K(self.pass_time, self, [30], {quiet: true});
      self.say("You take out the trash, do the dishes, and feed the goldfish (a normal one).", "info");
      self.gain_rwp(1, "Chores!");
      if (($T($get(self.p, "grounded")) && ($get(self.p, "rwp") >= 0))) {
        $set(self.p, "grounded", false);
        self.say("Mom: 'Fine. You're ungrounded. Don't make me regret it.'", "talk");
      }
      self.render();
      return null;
    },
    ask_money: function (mob) {
      const self = this;
      let key;
      key = $fmt1("advance:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.npc_say(mob, "I already gave you money today. What do you do with it all?");
        return null;
      }
      self.flags.add(key);
      if (($get(self.p, "rwp") < 0)) {
        self.npc_say(mob, "Money? After what you did? Ha!");
        return null;
      }
      if ($T($K(self.ok, self, ["RWP", "parents"], {diff: 4, label: "asking for money"}))) {
        { const $739 = self.p, $740 = "cash"; $set($739, $740, ($get($739, $740) + 10)); }
        self.npc_say(mob, "Here's ten dollars. Don't tell your father.");
        self.sound.play("gold");
      } else {
        self.npc_say(mob, "Money doesn't grow on trees, you know. Or on Zorb. I asked.");
      }
      return null;
    },
    learn: function (cid) {
      const self = this;
      if ($in(cid, self.clues)) {
        return null;
      }
      $n.append(self.clues, cid);
      if ($n.endswith(cid, "_known")) {
        self.flags.add(("known:" + $slice(cid, null, -6)));
        if ((cid === "saucer_known")) {
          self.reveal_saucer();
        }
      }
      self.say("(Your journal has a new entry. J reads it.)", "quest");
      self.sound.play("gold");
      return null;
    },
    hear: function (text) {
      const self = this;
      let words, w;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      self.heard = (($741) => {
        const $r = [];
        let w;
        for (const $742 of $741) {
          w = $742;
          if (!((!(w === "BYE" || w === "HI") && !($T(re.fullmatch("[IVXLC]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      for (const $743 of words) {
        w = $743;
        if ($in(w, RESEARCH)) {
          self.topics.add(w);
        }
      }
      return null;
    },
    speaker: function (mob) {
      const self = this;
      return (($T(mob.known) || $in(mob.role, ["fizzwick", "mom", "dad"])) ? mob.name : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let p, fr, e, greet, st;
      p = self.p;
      fr = $get(p, "freak");
      if (($T(fr) && ($get(fr, "kind") === "giggle"))) {
        self.say($fmt1("You try to talk to %s, but it all comes out as giggles. They back away.", mob.title), "mad");
        return null;
      }
      if ($in("Get Small", $get(p, "on"))) {
        self.say($fmt1("You squeak at %s. They don't hear you. You're the size of a mouse.", mob.title), "info");
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      if ((mob.role === "fizzwick")) {
        self.fizzwick_greet(mob);
        if ($T(self.overlay)) {
          self.end_talk();
          return null;
        }
        self.talk_menu();
        return null;
      }
      self.say($fmt1("You talk to %s.", mob.title), "info");
      e = $attr(mob, "errand");
      greet = mob.greet;
      if ((e != null)) {
        st = self.side.get($get(e, "id"));
        if (($T(st) && ($get(st, "state") === "active"))) {
          greet = "Oh! It's you. Any luck?";
        }
      }
      if (($T($getattr(mob, "reformed", false)) && $T(self.is_date(mob)))) {
        greet = random.choice(["Hi, DATE! Eee! I've never had a date before!", "I practised dancing in the mirror. I knocked over a lamp.", "I'm baking cookies for Saturday. Like, a LOT of cookies."]);
      } else if (($T($getattr(mob, "reformed", false)) && $T(self.is_sweetheart(mob)) && $T($get(self.p, "reformed").get("grey")))) {
        greet = mob.greet;
      } else if (($T($getattr(mob, "reformed", false)) && $in(("met:" + mob.name), self.flags))) {
        greet = random.choice(["Hi, friend!", "Want a cookie? I made cookies!", "You're my favourite person. Don't tell anyone."]);
      } else if ($T($getattr(mob, "reformed", false))) {
        self.flags.add(("met:" + mob.name));
      } else if ($T($getattr(mob, "swapped", false))) {
        greet = ($T(self.likes_change(mob)) ? "Hey! Check out the new me!" : "You! You did this! Change me back!");
      } else if (($T(p.get("date")) && $eq(p.get("date"), mob.role))) {
        greet = random.choice(["Hi, you! Saturday's going to be great.", "Hey, date!", "I bought shoes. For Saturday."]);
      }
      self.npc_say(mob, ($T(self.closed(mob)) ? "We're closed. Come back tomorrow." : greet));
      if (($T($getattr(mob, "reformed", false)) && $T(self.is_sweetheart(mob)) && !($T($get(self.p, "reformed").get("grey"))))) {
        self.sweet_amends(mob);
      }
      for (const $745 of $get(self.world, "errands")) {
        e = $745;
        if (($T(e.get("to")) && $eq(e.get("to"), mob.role))) {
          self.deliver(mob, e);
        }
      }
      if (((e != null) && $T(self.errand_ready(e)))) {
        self.finish_errand(mob, e);
      }
      if (!$in("talked", self.flags)) {
        self.flags.add("talked");
        self.say("(Choose what to ask about with the arrow keys and Return, or type a word such as NAME, JOB or NEWS and press Return. BYE, or Escape, ends the conversation.)", "info");
      }
      self.talk_menu();
      return null;
    },
    closed: function (mob) {
      const self = this;
      return ($in(mob.shop, CLOSES) && ((self.phase() === "night") || ((mob.shop === "lunch") && !(((11 <= self.now().hour) && (self.now().hour < 14))))));
    },
    talk_menu: function () {
      const self = this;
      let t, mob, words, w, items;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      if (($get(t, "mode") === "buy")) {
        items = (($746) => {
          const $r = [];
          let i, label, price, _;
          for (const $747 of $746) {
            const $748 = $u($747);
            i = $748[0];
            const $749 = $u($748[1]);
            label = $749[0];
            price = $749[1];
            _ = $749[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt1(", $%d", price) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have $%d)", $get(self.p, "cash")), items, (() => self.choose_words("")));
        return null;
      }
      words = ["NAME", "JOB", "NEWS"];
      if ($T(mob.shop)) {
        $n.append(words, "BUY");
      }
      if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
        $n.append(words, "HELP");
      }
      if ((mob.role === "fizzwick")) {
        words = $iadd(words, ["HYPERDISCO", "SHARDS", "SNORR"]);
      } else if ($in(mob.role, ["mom", "dad"])) {
        words = $iadd(words, ["MONEY", "CHORES"]);
      } else if (($T(mob.role) && $in("SNORR", self.topics) && $in(mob.role, AGENT_ROLES))) {
        $n.append(words, "SNORR");
      }
      if ($in(("zapped:" + $or(mob.role, () => mob.name)), self.flags)) {
        $n.append(words, "CHANGE");
      }
      if ((($in(mob.role, DATE_ROLES) || $T($getattr(mob, "reformed", false))) && !$in("FORMAL", words))) {
        $n.append(words, "FORMAL");
      }
      if (($T(self.is_date(mob)) && (self.turn < FORMAL))) {
        $n.append(words, "HANG OUT");
      }
      if (($getattr(mob, "judge", null) != null)) {
        $n.append(words, "WANT");
      }
      if (($T($getattr(mob, "reformed", false)) && $T(self.is_sweetheart(mob)))) {
        words = $iadd(words, ($T($get(self.p, "reformed").get("grey")) ? ["CHEER UP"] : ["COOKIES", "SORRY"]));
      }
      for (const $750 of $getattr(self, "heard", [])) {
        w = $750;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($751) => {
        const $r = [];
        let w;
        for (const $752 of $751) {
          w = $752;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, word, reply;
      t = self.talk;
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
        self.npc_say(mob, random.choice(BYES));
        self.end_talk();
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if ($n.startswith(word, "name")) {
        mob.known = true;
        self.npc_say(mob, (!$T(mob.role) ? $fmt1("I'm %s.", mob.name) : $fmt("%s, %s.", [mob.name, mob.title])));
        return null;
      }
      if (($in($slice(word, null, 4), ERRAND_WORDS) && ($attr(mob, "errand") != null))) {
        self.errand(mob);
        return null;
      }
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho", "sel"]))) {
        self.list_offers(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["chan", "zap", "zapp", "swit", "swap", "gun"]) && $in(("zapped:" + $or(mob.role, () => mob.name)), self.flags))) {
        self.about_change(mob);
        return null;
      }
      if (($in(mob.role, ["mom", "dad"]) && $in($slice(word, null, 4), ["mone", "allo", "cash"]))) {
        self.ask_money(mob);
        return null;
      }
      if (($in(mob.role, ["mom", "dad"]) && $in($slice(word, null, 4), ["chor", "tras"]))) {
        self.chores();
        return null;
      }
      if (($in($slice(word, null, 4), ["hang", "out", "outi"]) && $T(self.is_date(mob)))) {
        self.outing_menu(mob);
        return null;
      }
      if ((($getattr(mob, "judge", null) != null) && $in($slice(word, null, 4), ["want", "requ", "judg", "plea", "help"]))) {
        self.judge_request(mob);
        return null;
      }
      if (($T($getattr(mob, "reformed", false)) && $T(self.is_sweetheart(mob)))) {
        if (($in($slice(word, null, 4), ["chee", "hug", "joke", "laug", "smil"]) && $T($get(self.p, "reformed").get("grey")))) {
          self.cheer_up(mob);
          return null;
        }
        if ($in($slice(word, null, 4), ["cook", "bake"])) {
          self.sweet_cookies(mob);
          return null;
        }
        if ($in($slice(word, null, 4), ["sorr", "amen", "apol"])) {
          $K(self.sweet_amends, self, [mob], {asked: true});
          return null;
        }
      }
      if (($in($slice(word, null, 4), ["form", "date", "prom", "danc"]) && ($in(mob.role, DATE_ROLES) || $T($getattr(mob, "reformed", false))))) {
        self.ask_out(mob);
        return null;
      }
      if (($T(mob.leader) && $in($slice(word, null, 4), ["snor", "grey", "gray", "agen"]))) {
        self.confront(mob);
        return null;
      }
      if (($in(mob.role, AGENT_ROLES) && ($slice(word, null, 4) === "snor"))) {
        self.npc_say(mob, random.choice(["Snorr? Never heard of it. Sounds very dull.", "Is that a band? I don't follow the bands.", "Snorr? Ha ha. No."]));
        return null;
      }
      if (((mob.role === "fizzwick") && ($slice(word, null, 4) === "shar") && $T(self.returned))) {
        self.npc_say(mob, $fmt("I have %d of the four. %s", [$b.len(self.returned), (($b.len(self.returned) >= 4) ? "The Hyperdisco's ready! Saturday, the gym, eight o'clock!" : "Keep going!")]));
        return null;
      }
      reply = (($754) => {
        let k, v;
        for (const $755 of $754) {
          const $756 = $u($755);
          k = $756[0];
          v = $756[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && $in($slice(word, null, 4), ["heal", "how'", "how"]))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && $T(mob.shop) && ($b.len(word) >= 4) && !($T(self.closed(mob))) && (($757) => {
        let label, _;
        for (const $758 of $757) {
          const $759 = $u($758);
          label = $759[0];
          _ = $759[1];
          _ = $759[2];
          if ($in($slice(word, null, 4), $n.lower(label))) return true;
        }
        return false;
      })(self.offers(mob)))) {
        self.list_offers(mob);
        return null;
      }
      if ((reply == null)) {
        reply = (($760) => {
          let k, v;
          for (const $761 of $760) {
            const $762 = $u($761);
            k = $762[0];
            v = $762[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if (((reply == null) && $in($n.upper(word), RESEARCH))) {
        reply = "Like, I don't know much about that. Look it up at the library?";
      }
      if ((reply == null)) {
        reply = random.choice(["I don't know anything about that.", "Huh?", "Like, I have no idea what you're talking about."]);
      }
      self.reply(mob, reply);
      self.render_chrome();
      return null;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, tried, bonus;
      if (typeof r === "string") {
        self.npc_say(mob, r);
        return null;
      }
      if ($in("stat", r)) {
        flag = r.get("flag");
        if (($T(flag) && $in(flag, self.flags))) {
          self.npc_say(mob, "I've done all I'm going to do for you.");
          return null;
        }
        tried = $fmt("tried:%s:%d", [flag, self.day_no()]);
        if ($in(tried, self.flags)) {
          self.npc_say(mob, $get(r, "fail"));
          return null;
        }
        bonus = (($T(mob.alien) && $in("Fake Out", $get(self.p, "powers"))) ? 3 : 0);
        if ($T($K(self.ok, self, [$get(r, "stat"), r.get("knack")], {diff: r.get("diff", 3), bonus: bonus, label: "persuading"}))) {
          self.npc_say(mob, $get(r, "ok"));
          if ($T(flag)) {
            self.flags.add(flag);
          }
          if ($T(r.get("give"))) {
            $set($get(self.p, "items"), $get(r, "give"), 1);
            self.say($fmt1("You get the %s.", $get(r, "give")), "gold");
            self.sound.play("gold");
          }
        } else {
          self.flags.add(tried);
          self.npc_say(mob, $get(r, "fail"));
        }
        return null;
      }
      self.npc_say(mob, $get(r, "say"));
      if ($T(r.get("learn"))) {
        self.learn($get(r, "learn"));
      }
      if ($T(r.get("topic"))) {
        self.topics.add($get(r, "topic"));
      }
      return null;
    },
    ask_out: function (mob) {
      const self = this;
      let p, sweet, role, key, them, bonus, notes, stat, margin;
      p = self.p;
      sweet = $getattr(mob, "reformed", false);
      role = ($T(sweet) ? "sweetie" : mob.role);
      if ($T(self.is_date(mob))) {
        self.npc_say(mob, "We're already going together, silly!");
        return null;
      }
      if ($T(p.get("date"))) {
        self.npc_say(mob, $fmt1("Aren't you going with %s? I heard you were going with %s.", $mul([self.date_name(true)], 2)));
        return null;
      }
      if ($T(sweet)) {
        self.ask_sweetie(mob);
        return null;
      }
      key = $fmt("asked:%s:%d", [role, self.day_no()]);
      if ($in(key, self.flags)) {
        self.npc_say(mob, "You asked me already today! Ask me tomorrow. Maybe.");
        return null;
      }
      self.flags.add(key);
      them = $get($get(self.world, "dates"), role);
      bonus = 0;
      notes = [];
      if ($T($get(p, "items").get("corsage"))) {
        bonus = (bonus + 2);
        $n.append(notes, "the corsage");
      }
      if ($T($get(p, "items").get("formalwear"))) {
        bonus = (bonus + 1);
      }
      if ($in("Incredible Cute", $get(p, "powers"))) {
        bonus = (bonus + 2);
      }
      if ($eq(p.get("note_to"), role)) {
        bonus = (bonus + 1);
        $n.append(notes, "the note from class");
      }
      if (($T(mob.alien) && $in("Fake Out", $get(p, "powers")))) {
        bonus = (bonus + 3);
        $n.append(notes, "telling them it's an Earth custom");
      }
      if ((($764) => {
        let e;
        for (const $765 of $764) {
          e = $765;
          if (($eq($get(e, "giver"), role) && (self.side.get($get(e, "id"), $d([])).get("state") === "done"))) return true;
        }
        return false;
      })($get(self.world, "errands"))) {
        bonus = (bonus + 2);
      }
      stat = ($ge($add(self.stat("Cool"), $get(self.knack("date"), 1)), $add(self.stat("Looks"), $get(self.knack("charm"), 1))) ? "Cool" : "Looks");
      self.say($fmt("You take a deep breath and ask %s to the Formal%s.", [mob.name, ($T(notes) ? $fmt1(" (with %s)", $n.join(" and ", notes)) : "")]), "info");
      margin = $K(self.stat_roll, self, [stat, ((stat === "Cool") ? "date" : "charm")], {diff: $max2($get(them, "cool"), $get(them, "smarts")), bonus: bonus, label: "asking"});
      if ((margin <= 0)) {
        self.npc_say(mob, random.choice(["Oh! Um. I think I'm washing my hair Saturday.", "That's so sweet. No.", "I'm kind of waiting for somebody else to ask? Sorry.", "Ha ha! Oh, you're serious."]));
        return null;
      }
      $set(p, "date", role);
      if ($T($get(p, "items").get("corsage"))) {
        $del($get(p, "items"), "corsage");
      }
      mob.known = true;
      self.npc_say(mob, random.choice(["Yes! YES! I mean, sure. Cool.", "I thought you'd never ask!", "Okay! Pick me up at seven-thirty. Don't be late."]));
      self.sound.play("level");
      self.gain_tp(1, "for getting a date");
      if ((margin >= 6)) {
        self.say($fmt1("Uh oh. That went TOO well. %s is gazing at you like you're a cheeseburger.", mob.name), "mad");
        $set(self.p, "admirer", mob.name);
        self.flags.add("admirer");
        self.npc_say(mob, "I'm never going to leave your side. Ever. EVER.");
      }
      return null;
    },
    ask_sweetie: function (mob) {
      const self = this;
      let p, key, bonus, margin;
      p = self.p;
      key = $fmt("asked:sweetie:%s:%d", [mob.name, self.day_no()]);
      if ($in(key, self.flags)) {
        self.npc_say(mob, "You asked me already! I'm still thinking! (I'm not. I'm just nervous.)");
        return null;
      }
      self.flags.add(key);
      bonus = $add($mul(2, $T($get(p, "items").get("corsage"))), $T($get(p, "items").get("formalwear")));
      self.say($fmt1("You ask %s to the Formal. She stares at you like you've handed her a puppy.", mob.name), "info");
      margin = $K(self.stat_roll, self, ["Cool", "date"], {diff: 2, bonus: bonus, label: "asking"});
      if ((margin <= 0)) {
        self.npc_say(mob, random.choice(["Me? ME? Is this a prank? Is this because of the wedgies? ...I need to think about it. Ask me tomorrow?", "Oh my gosh. Oh my GOSH. I can't breathe. Ask me again when I can breathe. Tomorrow."]));
        return null;
      }
      { const $768 = "sweetie", $769 = mob.name;
        $set(p, "date", $768);
        $set(p, "sweetie", $769);
      }
      if ($T($get(p, "items").get("corsage"))) {
        $del($get(p, "items"), "corsage");
        self.say("She holds the corsage like it's made of glass.", "gold");
      }
      mob.known = true;
      self.npc_say(mob, random.choice(["YES! Yes yes yes. I'm going to cry. I'm crying. Happy crying!", "Nobody has EVER asked me to anything. Except to stop. Yes!", "Yes! I'll wear pink. I only own pink now. It's a whole thing."]));
      self.sound.play("level");
      self.gain_tp(1, "for getting a date");
      self.gain_tp(1, "for asking the former bully, of all people");
      return null;
    },
    date_role: function () {
      const self = this;
      let d;
      d = self.p.get("date");
      return ($in(d, DATE_INFO) ? d : null);
    },
    date_sex: function () {
      const self = this;
      let d;
      d = self.p.get("date");
      if ((d === "sweetie")) {
        return "F";
      }
      return ($T(d) ? $get($get($get(self.world, "people"), d), "sex") : "M");
    },
    outing_menu: function (mob) {
      const self = this;
      let key, info, h, items, k, label, price, _, a, b, fav, text;
      key = $fmt1("outing:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.npc_say(mob, "We already hung out today! Tomorrow?");
        return null;
      }
      info = $get(DATE_INFO, self.date_role());
      if (!$in("toldfav", self.flags)) {
        self.flags.add("toldfav");
        fav = $get($get(OUTINGS, $get(info, "likes")), 0);
        self.npc_say(mob, $fmt1("Ooh, where? I LOVE %s.", $add($n.lower($get(fav, 0)), $slice(fav, 1))));
      }
      h = self.now().hour;
      items = [];
      for (const $770 of OUTINGS.items()) {
        const $771 = $u($770);
        k = $771[0];
        const $772 = $u($771[1]);
        label = $772[0];
        price = $772[1];
        _ = $772[2];
        _ = $772[3];
        const $773 = $u($772[4]);
        a = $773[0];
        b = $773[1];
        if (!(($le(a, h) && $lt(h, b)))) {
          continue;
        }
        text = $add($add(label, ($T(price) ? $fmt1(", $%d", price) : "")), ($eq(k, $get(info, "likes")) ? " (their favourite)" : ""));
        $n.append(items, [text, (($k) => ((k = $k) => self.outing(mob, k)))(k)]);
      }
      if (!$T(items)) {
        self.npc_say(mob, "Everything's closed! Ask me in the morning.");
        return null;
      }
      $n.append(items, ["Not now", (() => null)]);
      self.end_talk();
      self.open_menu($fmt1("Where do you go with %s?", self.date_name(true)), items);
      return null;
    },
    outing: function (mob, k) {
      const self = this;
      let p, label, price, good, bad, _, info, n, fav, first, gain;
      p = self.p;
      {
        const $774 = $get(OUTINGS, k);
        const $775 = $u($774);
        label = $775[0];
        price = $775[1];
        good = $775[2];
        bad = $775[3];
        _ = $775[4];
      }
      if ($lt($get(p, "cash"), price)) {
        self.say($fmt("You can't afford that. ($%d; you have $%d.)", [price, $get(p, "cash")]), "bad");
        return null;
      }
      { const $776 = p, $777 = "cash"; $set($776, $777, $sub($get($776, $777), price)); }
      self.flags.add($fmt1("outing:%d", self.day_no()));
      info = $get(DATE_INFO, self.date_role());
      n = p.get("outings", 0);
      $set(p, "outings", (n + 1));
      self.tally("outings");
      $K(self.pass_time, self, [90], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      fav = $eq(k, $get(info, "likes"));
      first = self.date_name(true);
      self.say($fmt("%s with %s.", [label, first]), "info");
      if ($T($K(self.ok, self, ["Cool", "date"], {diff: 3, bonus: ($T(fav) ? 2 : 0), label: "the date"}))) {
        self.say(good, "good");
        gain = ($T(fav) ? 2 : 1);
        $set(p, "spark", Math.min(10, (p.get("spark", 0) + gain)));
        self.say($fmt("(Spark +%d: %d/10)", [gain, $get(p, "spark")]), "good");
      } else {
        self.say(bad, "mad");
        self.say("(It's still kind of great.)", "info");
      }
      self.npc_say(mob, fill($get($get(info, "joke"), $mod(n, 3)), self.world));
      if ((n === 0)) {
        self.gain_tp(1, "for a real date");
      }
      self.jealous(mob);
      self.render();
      return null;
    },
    jealous: function (mob) {
      const self = this;
      let fan;
      fan = self.p.get("admirer");
      if ((!$T(fan) || $in($fmt1("jealous:%d", self.day_no()), self.flags))) {
        return null;
      }
      self.flags.add($fmt1("jealous:%d", self.day_no()));
      self.say($mod(random.choice(["%s is watching you both from behind a potted plant, glaring.", "%s walks past three times, very slowly, sighing loudly.", "A note arrives, from %s: 'I SAW THAT.'"]), fan), "mad");
      self.npc_say(mob, random.choice(["Who IS that? They keep staring.", "Is that your... fan? Your fan is a lot.", "I think someone's jealous. I think it's that one."]));
      return null;
    },
    formal_arrival: function () {
      const self = this;
      let p, role, info, outfit, first;
      p = self.p;
      if ($in("formal_met", self.flags)) {
        return null;
      }
      self.flags.add("formal_met");
      role = self.date_role();
      if ($T(role)) {
        info = $get(DATE_INFO, role);
        outfit = fill($get($get(info, "formal"), (self.date_sex() === "F")), self.world);
        first = self.date_name(true);
        self.say($fmt("%s is waiting by the punch bowl in %s.", [first, outfit]), "quest");
        self.say($fmt("%s: %s", [first, fill($get(info, "arrive"), self.world)]), "talk");
        self.say($fmt("%s: %s", [first, ($T($get(p, "items").get("formalwear")) ? random.choice(["And look at YOU. You clean up nice.", "Is that a real tux? Is that a real YOU?", "Okay. Wow. Okay."]) : random.choice(["You came like THAT? ...Okay. I can work with this.", "Bold choice. Wearing that. To a formal."]))]), "talk");
      }
      self.say("Oh no. Your dad is here, as a chaperone, in his good suit and his 'Kiss the Cook' apron. He waves at you. With both arms.", "mad");
      return null;
    },
    judge_request: function (mob) {
      const self = this;
      let n, p, stat, food;
      n = mob.judge;
      p = self.p;
      if ($in($fmt1("judge:%d", n), self.flags)) {
        self.npc_say(mob, random.choice(["I have written you down as EXCELLENT.", "Very satisfactory. I am using my happy clipboard."]));
        return null;
      }
      self.npc_say(mob, $get(JUDGE_WANTS, n));
      if ((n === 1)) {
        food = (($780) => {
          let f;
          for (const $781 of $780) {
            f = $781;
            if (!($T($get(p, "items").get(f)))) continue;
            return f;
          }
          return null;
        })(["cookies", "cosmo cake", "burger", "ice cream", "soda"]);
        if (!$T(food)) {
          self.npc_say(mob, "Bring me something to eat. I will wait. I am patient. I am a crab.");
          return null;
        }
        { const $782 = $get(p, "items"), $783 = food; $set($782, $783, ($get($782, $783) - 1)); }
        if (!($T($get($get(p, "items"), food)))) {
          $del($get(p, "items"), food);
        }
        self.flags.add("judge:1");
        self.say($fmt1("You give Judge Vexa %s.", $get($n.split($get($get(ITEMS, food), 0), ":"), 0)), "info");
        self.npc_say(mob, ((food === "cookies") ? "Baked with love, by a former bully? This is the most Earth thing I have ever eaten. I weep from all eyes." : "Delicious! Your planet is a FOOD planet!"));
        self.gain_tp(1, "for feeding a Galactic judge");
        return null;
      }
      $K(self.pass_time, self, [10], {quiet: true});
      stat = ((n === 0) ? "Cool" : "Bod");
      if ($T($K(self.ok, self, [stat, "party"], {diff: 4, label: "the request"}))) {
        self.flags.add($fmt1("judge:%d", n));
        self.say($get(["You start a conga line. Coach joins. The PRINCIPAL joins. Judge Glorp joins, with all six legs.", "You do the Robot. Judge Mmmf, who is a robot, is deeply moved."], Math.floor(n / 2)), "good");
        self.gain_tp(1, "for a happy Galactic judge");
      } else {
        self.say($get(["Your conga line is you, then Judge Glorp, then nobody. Judge Glorp writes something down.", "You do the Robot. Judge Mmmf, who is a robot, asks if you are malfunctioning."], Math.floor(n / 2)), "mad");
        self.npc_say(mob, "Try again. I have until midnight.");
      }
      return null;
    },
    formal_night: function (beat = 0) {
      const self = this;
      let p, first, beats, b, on, slow, punch, fan, let$, stand, items, rival, others, zap, dance, hide, met;
      p = self.p;
      first = ($T(p.get("date")) ? self.date_name(true) : null);
      beats = $add(($T(first) ? ["slow", "rival"] : []), ["dad", "end"]);
      if ((beat >= $b.len(beats))) {
        return null;
      }
      b = $get(beats, beat);
      on = () => {
        self.render();
        self.shell.after(300, (() => self.formal_night((beat + 1))));
        return null;
      };
      if ((b === "slow")) {
        slow = () => {
          let bonus, stat;
          bonus = (Math.floor(p.get("spark", 0) / 3) + $T($get(p, "items").get("formalwear")));
          stat = ($ge(self.stat("Cool"), self.stat("Looks")) ? "Cool" : "Looks");
          if ($T($K(self.ok, self, [stat, ((stat === "Cool") ? "date" : "charm")], {diff: 4, bonus: bonus, label: "the slow dance"}))) {
            self.flags.add("slowdance");
            self.say($fmt1("The Hyperdisco throws stars across the floor, and you and %s turn slowly under them, and for one whole song the Galaxy goes quiet.", first), "good");
          } else {
            self.say($fmt("You step on %s's foot. Twice. %s laughs, and it's sort of perfect anyway.", [first, first]), "mad");
          }
          on();
          return null;
        };
        punch = () => {
          self.say($fmt1("You get punch. It fizzes. %s dances with the coach. It's fine.", first), "info");
          on();
          return null;
        };
        self.open_menu($fmt1("The music slows down. %s looks at you.", first), [[$fmt1("Slow dance with %s", first), slow], ["Get some punch", punch]], punch);
      } else if ((b === "rival")) {
        fan = p.get("admirer");
        if ($T(fan)) {
          rival = fan;
        } else {
          others = (($787) => {
            const $r = [];
            let r;
            for (const $788 of $787) {
              r = $788;
              if (!(!$eq(r, p.get("date")))) continue;
              $r.push(r);
            }
            return $r;
          })(DATE_ROLES);
          rival = $get($get($get(self.world, "people"), random.Random($get(self.world, "seed")).choice(others)), "name");
        }
        let$ = () => {
          self.flags.add("rival_ok");
          self.say($fmt("You step aside. %s dances one song with %s, then comes straight back. 'That was nice of you. Pity dance, though.'", [first, rival]), "good");
          on();
          return null;
        };
        stand = () => {
          if ($T($K(self.ok, self, ["Cool", "date"], {diff: 4, label: "standing your ground"}))) {
            self.flags.add("rival_ok");
            self.say($fmt("'Nope.' %s backs off. %s squeezes your hand.", [rival, first]), "good");
          } else {
            self.say($fmt("%s cuts in anyway. %s rolls their eyes the whole song, and comes back.", [rival, first]), "mad");
          }
          on();
          return null;
        };
        items = [["Let them cut in", let$], ["Stand your ground (Cool)", stand]];
        if ($in("boy/girl gun", $get(p, "gadgets"))) {
          zap = () => {
            self.flags.add("rival_ok");
            self.tally("zaps");
            self.say($fmt1("ZORP! %s is the other one now, looks down, and runs off to find a bathroom.", rival), "mad");
            on();
            return null;
          };
          $n.append(items, ["Zap them with the Boy/Girl Gun", zap]);
        }
        self.open_menu($fmt("%s taps %s on the shoulder: 'Mind if I cut in?'", [rival, first]), items, let$);
      } else if ((b === "dad")) {
        dance = () => {
          self.flags.add("dad_dance");
          if ($T($K(self.ok, self, ["Cool", "party"], {diff: 3, label: "being a good sport"}))) {
            self.say("You do the Sprinkler WITH him. The gym goes wild. Judge Mmmf writes: PARENTAL UNITS, ADORABLE.", "good");
            self.gain_rwp(1, "Dancing with your dad!");
          } else {
            self.say("You both do the Sprinkler. Badly. It's the best night of your dad's life.", "mad");
          }
          on();
          return null;
        };
        hide = () => {
          self.say("You hide behind the punch bowl. Your dad does the Sprinkler alone. He's having the time of his life.", "info");
          on();
          return null;
        };
        self.open_menu("The DJ plays the Sprinkler song. Your dad, the chaperone, starts doing the Sprinkler. Everybody looks at you.", [["Dance with your dad", dance], ["Pretend you don't know him", hide]], hide);
      } else {
        met = $b.sum((() => {
          const $r = [];
          let n;
          for (let $792 = 0, $792e = 3; $792 < $792e; $792 += 1) {
            n = $792;
            $r.push($in($fmt1("judge:%d", n), self.flags));
          }
          return $r;
        })());
        self.say($fmt1("The judges huddle. They've had %d of their three wishes. They hold up their scorecards...", met), "quest");
        self.save();
        self.render();
        self.shell.after(1200, $attr(self, "show_won"));
      }
      return null;
    },
    yearbook: function () {
      const self = this;
      let p, w, stars, date, night, t, got, flag, text, sup, superl, later, role, sw, sib, wrapped, ln, spark;
      p = self.p;
      w = self.world;
      stars = self.rating();
      date = p.get("date");
      night = $fmt("THE HYPERDISCO SPINS!\n\nThe judges confer. They hold up their\nscorecards: Earth is officially a FUN PLANET.\n\nParty rating: %s\n\n%s, %s %s%s.\n%s%sTeener Points earned: %d.\n\n(Return: turn the page.)", [$add($mul("*", stars), $mul(".", (5 - stars))), $get(p, "name"), "the", $n.lower($get(p, "clique")), ($T(date) ? $fmt(", who went with %s%s", [self.date_name(), ((date === "sweetie") ? ", a former school bully (now the sweetest kid in Marigold Bay)" : "")]) : ", who went stag"), ($in("agent_bonked", self.flags) ? "The Snorrian agent was bonked back to Snorr.\n" : ""), (($get(p, "rwp") >= 0) ? $fmt1("Your RWP is %d; your folks are proud of you.\n", $get(p, "rwp")) : "You're still grounded. Worth it.\n"), $get(p, "tp_total")]);
      t = p.get("tally", $d([]));
      got = (($793) => {
        const $r = [];
        let k, n, text;
        for (const $794 of $793) {
          const $795 = $u($794);
          k = $795[0];
          n = $795[1];
          text = $795[2];
          if (!($ge(t.get(k, 0), n))) continue;
          $r.push([(t.get(k, 0) / n), text]);
        }
        return $r;
      })(SUPERLATIVES);
      for (const $796 of [["agent_bonked", "Most Likely To Save the Planet (Again)"], ["danced", "Best Dancer"], ["dad_dance", "Best Sprinkler (Shared with Dad)"], ["slowdance", "Most Romantic"]]) {
        const $797 = $u($796);
        flag = $797[0];
        text = $797[1];
        if ($in(flag, self.flags)) {
          $n.append(got, [1.0, text]);
        }
      }
      if ((date === "sweetie")) {
        $n.append(got, [2.0, "Most Likely To Turn an Enemy into a Date"]);
      }
      if ($T(p.get("admirer"))) {
        $n.append(got, [1.5, "Most Likely To Have a Fan Club (of One)"]);
      }
      $n.sort(got, ((g) => -$get(g, 0)), null);
      sup = $or((($798) => {
        const $r = [];
        let _, text;
        for (const $799 of $798) {
          const $800 = $u($799);
          _ = $800[0];
          text = $800[1];
          $r.push(text);
        }
        return $r;
      })($slice(got, null, 4)), () => ["Most Likely To Have Been There"]);
      superl = $n.join("\n", $add($add(["MARIGOLD BAY HIGH YEARBOOK, CLASS OF '97", "", $fmt("%s, the %s:", [$get(p, "name"), $n.lower($get(p, "clique"))]), ""], (($801) => {
        const $r = [];
        let x;
        for (const $802 of $801) {
          x = $802;
          $r.push(("  * " + x));
        }
        return $r;
      })(sup)), ["", "(Return: turn the page.)"]));
      later = ["WHERE ARE THEY NOW?", ""];
      role = self.date_role();
      if ($T(role)) {
        spark = p.get("spark", 0);
        $n.append(later, $fmt("%s %s%s.", [self.date_name(), fill($get($get(DATE_INFO, role), "later"), w), ((spark >= 6) ? "; still writes to you every week" : ((spark >= 3) ? "; sends a card at Christmas" : ""))]));
      } else {
        $n.append(later, "You went stag, and danced with everyone. Mostly the judges.");
      }
      sw = p.get("reformed");
      if (($T(sw) && (date !== "sweetie"))) {
        $n.append(later, $fmt("%s, the former bully, %s.", [$get(sw, "name"), ($T(sw.get("grey")) ? "stayed grey for a while, then got better" : "runs the animal shelter's bake sale, and never took another lunch")]));
      }
      if ($T(p.get("admirer"))) {
        $n.append(later, $fmt1("%s started your fan club. It has one member. It meets daily.", $get(p, "admirer")));
      }
      sib = self.sib_outcome();
      if ($T(sib)) {
        $n.append(later, sib);
      }
      $n.append(later, "Dr. Fizzwick is building a bigger Hyperdisco: 'For the Intergalactic Prom. Are you free next spring?'");
      $n.append(later, $fmt1("%s is back on Snorr, filling in forms about it, in triplicate.", $get($get($get(w, "people"), $get(w, "agent")), "name")));
      $n.append(later, "");
      $n.append(later, random.Random($get(w, "seed")).choice(CLIFFHANGERS));
      later = $iadd(later, ["", "Press N for a new week, or Escape to stay", "at the party a while longer."]);
      wrapped = [];
      for (const $803 of later) {
        ln = $803;
        wrapped = $iadd(wrapped, $or(wrap(ln, 52), () => [""]));
      }
      return [night, superl, $n.join("\n", wrapped)];
    },
    is_date: function (mob) {
      const self = this;
      if ($T($getattr(mob, "reformed", false))) {
        return self.is_date_name(mob.name);
      }
      return ($T(mob.role) && $eq(self.p.get("date"), mob.role));
    },
    is_date_name: function (name) {
      const self = this;
      return ($T(name) && (self.p.get("date") === "sweetie") && $eq(self.p.get("sweetie"), name));
    },
    date_name: function (first = false) {
      const self = this;
      let d, n;
      d = self.p.get("date");
      if ((d === "sweetie")) {
        n = $or(self.p.get("sweetie"), () => "a former bully");
        return ($T(first) ? $get($n.split(n), 0) : n);
      }
      return $get($get($get(self.world, "people"), d), ($T(first) ? "first" : "name"));
    },
    confront: function (mob) {
      const self = this;
      let m;
      if ((!$in("dossier", self.flags) && !($T($bits("&", new $S(["suspect", "sub", "greyed"]), new $S(self.clues)))))) {
        self.npc_say(mob, "Snorr? Never heard of it. Sounds very dull.");
        if (!$in("doubt:snorr", self.flags)) {
          self.flags.add("doubt:snorr");
          if ($T($K(self.ok, self, ["Smarts", "figure"], {diff: 4, label: "seeing through it"}))) {
            self.say($fmt1("Their left eye twitches. Grey sweat. %s is lying.", mob.name), "mad");
            self.learn("suspect");
          }
        }
        return null;
      }
      self.npc_say(mob, "So. You know. A pity. This town was so close to being perfectly, wonderfully BORING.");
      self.say($fmt1("%s's skin goes grey, then greyer. Their tie straightens itself. Their eyes go flat as a spreadsheet.", mob.name), "bad");
      self.end_talk();
      m = $get(MONSTERS, "agent");
      mob.kind = "agent";
      mob.tile = "agent";
      mob.hostile = true;
      mob.aware = true;
      mob.boss = true;
      {
        const $805 = m.bonk;
        mob.bonk = $805;
        mob.maxbonk = $805;
      }
      mob.title = "the Snorrian agent";
      self.flags.add("unmasked");
      self.area.scared.add("agent");
      self.render();
      return null;
    },
    offers: function (mob) {
      const self = this;
      let p, kind, o, give, item, g, n;
      p = self.p;
      kind = mob.shop;
      o = [];
      give = (item, n = 1) => {
        let f;
        f = () => {
          $set($get(p, "items"), item, $add($get(p, "items").get(item, 0), n));
          self.say($fmt1("You buy %s.", $get($n.split($get($get(ITEMS, item), 0), ":"), 0)), "gold");
          return null;
        };
        return f;
      };
      item = (name) => {
        return [cap($get($n.split($get($get(ITEMS, name), 0), ":"), 0)), $get($get(ITEMS, name), 1), give(name)];
      };
      if ((kind === "burger")) {
        o = $iadd(o, [item("burger"), item("soda")]);
      } else if ((kind === "snacks")) {
        o = $iadd(o, [item("soda"), item("cosmo cake"), item("burger")]);
      } else if ((kind === "cakes")) {
        o = $iadd(o, [item("cosmo cake"), item("soda")]);
      } else if ((kind === "icecream")) {
        $n.append(o, item("ice cream"));
      } else if ((kind === "tokens")) {
        o = $iadd(o, [["Five tokens", 1, give("tokens", 5)], ["Ten tokens", 2, give("tokens", 10)]]);
      } else if ((kind === "flowers")) {
        $n.append(o, item("corsage"));
      } else if ((kind === "formal")) {
        if (!($T($get(p, "items").get("formalwear")))) {
          $n.append(o, item("formalwear"));
        }
      } else if ((kind === "gadgets")) {
        for (const $806 of ["Hyperdimensional Hammer", "Zap Gun", "Goop Gun"]) {
          g = $806;
          if (!$in(g, $get(p, "gadgets"))) {
            $n.append(o, [$fmt("%s (%s)", [g, $get(GADGETS, g).note]), $get(GADGETS, g).price, (($g) => ((g = $g) => self.got_gadget(g)))(g)]);
          }
        }
        for (const $807 of ["popcorn grenade", "soopergloo", "bonk regenerator", "pocket phone", "spring shoes", "rocket sneakers", "boy/girl gun", "teleport doormat", "instant hole", "timestop makeup", "battle bikini"]) {
          n = $807;
          if (($in(n, $add(WORN, ["pocket phone", "boy/girl gun"])) && $T($get(p, "items").get(n)))) {
            continue;
          }
          $n.append(o, item(n));
        }
      } else if ((kind === "wheels")) {
        if (!$in("jetbike", $get(p, "wheels"))) {
          $n.append(o, ["A jetbike (very fast, can't swim)", 200, (() => self.got_wheels("jetbike"))]);
        }
        if (!((($808) => {
          let w;
          for (const $809 of $808) {
            w = $809;
            if ($in(w, $get(p, "wheels"))) return true;
          }
          return false;
        })(["saucer", "superdrive"]))) {
          $n.append(o, ["A used flying saucer (flies over anything)", 150, (() => self.got_wheels("saucer"))]);
        } else if ($in("saucer", $get(p, "wheels"))) {
          $n.append(o, ["A superdrive for your saucer", 250, (() => self.got_wheels("superdrive"))]);
        }
      } else if ((kind === "surf")) {
        if (!$in("board", $get(p, "wheels"))) {
          $n.append(o, ["An antigravity boogie board (rides the waves, and the streets)", 100, (() => self.got_wheels("board"))]);
        }
        $n.append(o, ["Surf wax", 1, (() => self.say("You buy surf wax. It smells like coconut.", "info"))]);
      } else if ((kind === "nurse")) {
        $n.append(o, ["An ice pack (+2 Bonk)", 0, $attr(self, "ice_pack")]);
      } else if ((kind === "lunch")) {
        $n.append(o, ["School lunch (+1 Bonk)", 1, $attr(self, "school_lunch")]);
      } else if ((kind === "home")) {
        o = $iadd(o, [["Ask for money", 0, (() => self.ask_money(mob))], ["Do your chores", 0, $attr(self, "chores")]]);
      }
      return o;
    },
    buy: function (mob, n) {
      const self = this;
      let p, offers, label, price, what;
      p = self.p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "Huh?");
        return null;
      }
      {
        const $810 = $get(offers, (n - 1));
        const $811 = $u($810);
        label = $811[0];
        price = $811[1];
        what = $811[2];
      }
      if (($T(price) && $in("Connections", $get(p, "powers")))) {
        price = Math.max(1, Math.floor($mul(price, 4) / 5));
        self.npc_say(mob, $fmt1("Oh, you're a friend of a friend! Discount: $%d.", price));
      } else if (((price >= 20) && !$in($fmt("haggle:%s:%d", [mob.role, self.day_no()]), self.flags))) {
        self.flags.add($fmt("haggle:%s:%d", [mob.role, self.day_no()]));
        if ($T($K(self.ok, self, [["Cool", "Smarts"], "convince"], {diff: 4, label: "haggling"}))) {
          price = Math.floor($mul(price, 4) / 5);
          self.npc_say(mob, $fmt1("Fine, fine: $%d. You drive a hard bargain.", price));
        }
      }
      if ($gt(price, $get(p, "cash"))) {
        self.npc_say(mob, $fmt1("You're $%d short. Ask your folks?", $sub(price, $get(p, "cash"))));
        return null;
      }
      { const $813 = p, $814 = "cash"; $set($813, $814, $sub($get($813, $814), price)); }
      what();
      self.sound.play("gold");
      self.render_chrome();
      return null;
    },
    got_gadget: function (g) {
      const self = this;
      let p;
      p = self.p;
      $n.append($get(p, "gadgets"), g);
      $set(p, "weapon", g);
      self.say($fmt1("You buy the %s. It comes with a little instruction booklet in forty languages, none of them English.", g), "gold");
      return null;
    },
    got_wheels: function (w) {
      const self = this;
      let p;
      p = self.p;
      if ((w === "superdrive")) {
        $set(p, "wheels", (($815) => {
          const $r = [];
          let x;
          for (const $816 of $815) {
            x = $816;
            $r.push(((x !== "saucer") ? x : "superdrive"));
          }
          return $r;
        })($get(p, "wheels")));
        self.say("Zeb bolts a superdrive onto your saucer. 'She'll do three squares a step now. Don't tell your mom.'", "gold");
        return null;
      }
      $n.append($get(p, "wheels"), w);
      self.say($get($d(["jetbike", "A jetbike! It looks like a Harley that swallowed a rocket. (G to ride.)", "saucer", "A used saucer, painted Cosmovomit Green. It's yours. (G to fly.)", "board", "An antigravity boogie board! (G to ride; it goes over water.)"]), w), "gold");
      return null;
    },
    ice_pack: function () {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt1("ice:%d", Math.floor(self.turn / 60));
      if (($in(key, self.flags) || $ge($get(p, "bonk"), self.max_bonk()))) {
        self.say("The nurse looks you over. 'You're fine. Back to class.'", "info");
        return null;
      }
      self.flags.add(key);
      $set(p, "bonk", $min2(self.max_bonk(), ($get(p, "bonk") + 2)));
      self.say("An ice pack on the head. Ahhh. (+2 Bonk)", "good");
      return null;
    },
    school_lunch: function () {
      const self = this;
      let p;
      p = self.p;
      $set(p, "bonk", $min2(self.max_bonk(), ($get(p, "bonk") + 1)));
      $K(self.pass_time, self, [20], {quiet: true});
      self.say("Sloppy joe, tater tots, a carton of milk. The sloppy joe looks back at you. (+1 Bonk)", "good");
      return null;
    },
    fizzwick_greet: function (mob) {
      const self = this;
      let p, n, lid;
      p = self.p;
      self.say("You meet Dr. Ida Fizzwick, science teacher: lab coat, safety goggles, eyebrows slightly singed.", "info");
      if (!$in("met_fizzwick", self.flags)) {
        self.flags.add("met_fizzwick");
        self.npc_say(mob, $fmt1("%s! Thank goodness. Shut the door. Marigold Bay High is hosting the Galactic Spring FORMAL on Saturday, and someone has smashed the HYPERDISCO into four SHARDS and hidden them all over town.", $get(p, "name")));
        self.npc_say(mob, "No Hyperdisco, no party; no party, and Earth gets listed as a rest stop. Find the shards. Bring them to me. And Teener, if you smell anything grey, it's SNORR. Here: twenty dollars from the Formal committee.");
        { const $818 = p, $819 = "cash"; $set($818, $819, ($get($818, $819) + 20)); }
        self.say("Dr. Fizzwick gives you $20.", "gold");
        self.learn("case");
        self.topics.update(["HYPERDISCO", "SNORR"]);
        return null;
      }
      if ($T(self.shards)) {
        for (const $820 of self.shards) {
          lid = $820;
          $n.append(self.returned, lid);
          self.flags.add(("back:" + lid));
          self.npc_say(mob, $fmt1("%s! Look at it sparkle!", cap($get($get(self.world, "shards"), lid))));
        }
        n = $b.len(self.shards);
        self.shards = [];
        self.sound.play("level");
        self.gain_tp((2 * n), "for bringing shards home");
        self.fizzwick_gives();
        return null;
      }
      n = $b.len(self.returned);
      self.npc_say(mob, ((n >= 4) ? "The Hyperdisco's ready! The gym, Saturday, eight o'clock. Switch it on and DANCE." : $fmt1("I have %d of the four shards. Keep listening to the town: weird stuff means shards.", n)));
      return null;
    },
    fizzwick_gives: function () {
      const self = this;
      let p, n, gifts, k, flag, what, text;
      p = self.p;
      n = $b.len(self.returned);
      gifts = $d([1, ["Zap Gun", "a Zap Gun from her desk drawer"], 2, ["Goop Gun", "a Goop Gun, slightly used"], 3, ["popcorn grenade", "two popcorn grenades"]]);
      for (let $821 = 1, $821e = (n + 1); $821 < $821e; $821 += 1) {
        k = $821;
        flag = $fmt1("gift:%d", k);
        if ((!$in(k, gifts) || $in(flag, self.flags))) {
          continue;
        }
        self.flags.add(flag);
        {
          const $822 = $get(gifts, k);
          const $823 = $u($822);
          what = $823[0];
          text = $823[1];
        }
        if ($in(what, GADGETS)) {
          if ($in(what, $get(p, "gadgets"))) {
            $set($get(p, "items"), "bonk regenerator", ($get(p, "items").get("bonk regenerator", 0) + 1));
            text = "a Bonk Regenerator Ray";
          } else {
            $n.append($get(p, "gadgets"), what);
          }
        } else {
          $set($get(p, "items"), what, ($get(p, "items").get(what, 0) + 2));
        }
        self.say($fmt1("Dr. Fizzwick gives you %s. 'For emergencies. And science.'", text), "gold");
      }
      if (((n >= 4) && !$in("final", self.flags))) {
        self.flags.add("final");
        self.learn("final");
        self.say("Dr. Fizzwick fits the last shard in place with a pair of tweezers. 'It's done! It's in the gym. Saturday, eight o'clock, you switch it on. And wear something NICE.'", "quest");
        self.sound.play("quest");
      }
      return null;
    },
    gym_arrival: function () {
      const self = this;
      if (((self.turn < FORMAL) || $in("won", self.flags))) {
        return null;
      }
      self.say("The Galactic Spring Formal! Streamers, a punch bowl with something fizzing in it, and three Galactic judges with clipboards.", "quest");
      if (!($T($get(self.p, "items").get("formalwear")))) {
        self.say("Everyone's dressed up but you. The judges write something down.", "bad");
      }
      self.formal_arrival();
      self.say("(The judges each want something. Ask them what they WANT.)", "info");
      if (($b.len(self.returned) < 4)) {
        self.say($fmt("The Hyperdisco hangs dark and dented over the dance floor. It's missing %d shard%s.", [(4 - $b.len(self.returned)), (((4 - $b.len(self.returned)) > 1) ? "s" : "")]), "bad");
      }
      return null;
    },
    hyperdisco: function () {
      const self = this;
      let a;
      if ($in("won", self.flags)) {
        self.say("The Hyperdisco spins, and spins, and the whole Galaxy is dancing.", "good");
        return null;
      }
      if (($b.len(self.returned) < 4)) {
        self.say($fmt1("The Hyperdisco, dark and dented, with %d of its four shards. Dr. Fizzwick has the rest... once you find them.", $b.len(self.returned)), "info");
        return null;
      }
      if ((self.turn < FORMAL)) {
        self.say($fmt1("The Hyperdisco, all four shards in place. Not yet! Saturday, at eight. (It's %s.)", self.date_text()), "info");
        return null;
      }
      a = self.area;
      if ((!$in("agent_bonked", self.flags) && !((($824) => {
        let m;
        for (const $825 of $824) {
          m = $825;
          if ((m.kind === "borelord")) return true;
        }
        return false;
      })(a.mobs)))) {
        self.bore_lord();
        return null;
      }
      if ((($826) => {
        let m;
        for (const $827 of $826) {
          m = $827;
          if ((m.kind === "borelord")) return true;
        }
        return false;
      })(a.mobs)) {
        self.say("Not with the Bore-Lord in the room!", "bad");
        return null;
      }
      self.switch_on();
      return null;
    },
    bore_lord: function () {
      const self = this;
      let a, who, x, y, spots, bx, by, m, mob;
      a = self.area;
      who = $get($get(self.world, "people"), $get(self.world, "agent"));
      self.say($fmt("You reach for the switch... and the gym doors burst open. It's %s, %s! 'NO DANCING!' they bellow, and MONSTER OUT: fifty feet of grey, Snorrian rubber.", [$get(who, "name"), $get(who, "title")]), "bad");
      self.sound.play("horror");
      {
        const $828 = self.pos;
        const $829 = $u($828);
        x = $829[0];
        y = $829[1];
      }
      spots = $b.sorted((() => {
        const $r = [];
        let sy, sx;
        for (let $831 = 0, $831e = a.h; $831 < $831e; $831 += 1) {
          sy = $831;
          for (let $832 = 0, $832e = a.w; $832 < $832e; $832 += 1) {
            sx = $832;
            if (!((($get($get(a.grid, sy), sx) === "gymfloor") && !($T(a.mob_at(sx, sy))) && !$eq([sx, sy], self.pos)))) continue;
            $r.push([sx, sy]);
          }
        }
        return $r;
      })(), ((s) => -($b.abs($sub($get(s, 1), y)))), null);
      {
        const $833 = $get(spots, 0);
        const $834 = $u($833);
        bx = $834[0];
        by = $834[1];
      }
      m = $K(make_monster, null, ["borelord", bx, by], {boss: true});
      m.name = $fmt1("the Bore-Lord (%s)", $get(who, "name"));
      m.leader = true;
      m.aware = true;
      a.mobs = $add((($835) => {
        const $r = [];
        let mob;
        for (const $836 of $835) {
          mob = $836;
          if (!(($T(mob.hostile) || $in(mob.role, ["coach", "fizzwick"])))) continue;
          $r.push(mob);
        }
        return $r;
      })(a.mobs), [m]);
      for (const $837 of a.mobs) {
        mob = $837;
        if (!$T(mob.hostile)) {
          mob.roam = null;
        }
      }
      self.render();
      return null;
    },
    switch_on: function () {
      const self = this;
      let a, y, row, x, t;
      a = self.area;
      { let $838n = 0; for (const $838 of a.grid) {
        y = $838n++;
        row = $838;
        { let $839n = 0; for (const $839 of row) {
          x = $839n++;
          t = $839;
          if ((t === "disco_dark")) {
            $set(row, x, "disco");
          }
        } }
      } }
      self.flags.add("won");
      self.say("You flip the switch. The Hyperdisco spins, and light goes everywhere, and the music starts, and it's heard across four hundred light-years. Everybody dances. Even the judges. ESPECIALLY the judges.", "quest");
      self.sound.play("quest");
      if ($T($K(self.ok, self, ["Cool", "party"], {diff: 3, label: "dancing"}))) {
        self.say("You dance like nobody's watching. Everybody's watching. It's GREAT.", "good");
        self.flags.add("danced");
      }
      self.save();
      self.render();
      self.shell.after(600, $attr(self, "formal_night"));
      return null;
    },
    rating: function () {
      const self = this;
      let p, f, score;
      p = self.p;
      f = self.flags;
      score = $add($add($add($add($add($add($add($in("agent_bonked", f), $T(p.get("date"))), $T($get(p, "items").get("formalwear"))), $in("danced", f)), $in("slowdance", f)), $in("rival_ok", f)), $in("dad_dance", f)), $b.sum((() => {
        const $r = [];
        let n;
        for (let $842 = 0, $842e = 3; $842 < $842e; $842 += 1) {
          n = $842;
          $r.push($in($fmt1("judge:%d", n), f));
        }
        return $r;
      })()));
      return (1 + Math.floor($mul(score, 4) / 10));
    },
    show_won: function () {
      const self = this;
      self.won_pages = self.yearbook();
      self.won_page = 0;
      self.overlay = "won";
      self.overlay_text = $get(self.won_pages, 0);
      self.render();
      return null;
    },
    doom: function () {
      const self = this;
      if ((self.overlay === "doom")) {
        return null;
      }
      self.flags.add("doom");
      self.busy = false;
      self.menu = null;
      self.end_talk();
      self.overlay = "doom";
      self.overlay_text = $fmt1("MIDNIGHT.\n\nThe Galactic judges fold up their clipboards and \nfly away. The Hyperdisco never spun.\n\nOn Monday the official listing arrives: EARTH,\nGALACTIC REST STOP #7. Restrooms, vending\nmachines, a gift shop. Somewhere, on Snorr,\nsomeone is very, very pleased.\n\nShards found: %d of 4.\n\nPress N for a new week.", ($b.len(self.returned) + $b.len(self.shards)));
      self.sound.play("horror");
      self.render();
      return null;
    },
    spend_points: function () {
      const self = this;
      let p, items, k, n;
      p = self.p;
      if (!($T($get(p, "tp")))) {
        self.say("You have no Teener Points to spend. Do great things!", "info");
        return null;
      }
      items = [];
      for (const $843 of $b.sorted($get(p, "knacks").items(), null, null)) {
        const $844 = $u($843);
        k = $844[0];
        n = $844[1];
        if ((n < 6)) {
          $n.append(items, [$fmt("%s +%d -> +%d (1 point)", [k, n, (n + 1)]), (($k) => ((k = $k) => self.raise_knack(k)))(k)]);
        }
      }
      $n.append(items, ["A new Knack (1 point)", $attr(self, "new_knack_menu")]);
      $n.append(items, ["Cash it in: $5 (1 point)", $attr(self, "cash_point")]);
      $n.append(items, ["Save them", (() => null)]);
      self.open_menu($fmt1("Spend Teener Points (%d)", $get(p, "tp")), items);
      return null;
    },
    raise_knack: function (k) {
      const self = this;
      let p;
      p = self.p;
      { const $845 = p, $846 = "tp"; $set($845, $846, ($get($845, $846) - 1)); }
      $set($get(p, "knacks"), k, ($get(p, "knacks").get(k, 0) + 1));
      self.say($fmt("Your %s goes up to +%d.", [k, $get($get(p, "knacks"), k)]), "good");
      self.render_chrome();
      return null;
    },
    new_knack_menu: function () {
      const self = this;
      let p;
      p = self.p;
      self.open_menu("Which new Knack?", $add((($847) => {
        const $r = [];
        let k, s, _;
        for (const $848 of $847) {
          const $849 = $u($848);
          k = $849[0];
          const $850 = $u($849[1]);
          s = $850[0];
          _ = $850[1];
          if (!(!$in(k, $get(p, "knacks")))) continue;
          $r.push([$fmt("%s (%s)", [k, s]), (($k) => ((k = $k) => self.raise_knack(k)))(k)]);
        }
        return $r;
      })(KNACKS.items()), [["Never mind", (() => null)]]));
      return null;
    },
    cash_point: function () {
      const self = this;
      { const $851 = self.p, $852 = "tp"; $set($851, $852, ($get($851, $852) - 1)); }
      { const $853 = self.p, $854 = "cash"; $set($853, $854, ($get($853, $854) + 5)); }
      self.say("You cash in a Teener Point. +$5.", "gold");
      self.render_chrome();
      return null;
    },
    release_cats: function (area = null) {
      const self = this;
      let a, e, st, x, y, pet;
      a = ($T(area) ? area : self.cache.get(["city"]));
      if ((a == null)) {
        return null;
      }
      a.mobs = (($855) => {
        const $r = [];
        let m;
        for (const $856 of $855) {
          m = $856;
          if (!((m.cat == null))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $857 of $get(self.world, "errands")) {
        e = $857;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((($get(e, "kind") === "cat") && (st === "active") && !$in(("cat:" + $get(e, "id")), self.flags))) {
          {
            const $858 = $get(e, "spot");
            const $859 = $u($858);
            x = $859[0];
            y = $859[1];
          }
          while ($T(a.mob_at(x, y))) {
            x = (x + 1);
          }
          pet = Mob("pet", $get(e, "cat"), x, y);
          pet.cat = e;
          { const $860 = new $S(["street", "grass", "lawn"]), $861 = [x, y];
            pet.roam = $860;
            pet.home = $861;
          }
          pet.title = $fmt1("a %s", $get(e, "pet"));
          $n.append(a.mobs, pet);
        }
      }
      return null;
    },
    errand: function (mob) {
      const self = this;
      let e, st, who;
      e = $attr(mob, "errand");
      st = self.side.get($get(e, "id"));
      if ((st == null)) {
        $set(self.side, $get(e, "id"), $d(["state", "active"]));
        if (($get(e, "kind") === "cat")) {
          self.npc_say(mob, $fmt("My %s, %s, got out! Fuzzy, about this big, answers to %s (sometimes). Last seen %s. Bring %s home and I'll give you $%d!", [$get(e, "pet"), $get(e, "cat"), $get(e, "cat"), ($n.startswith(district(...$get(e, "spot")), "the") ? $n.replace(district(...$get(e, "spot")), "the ", "near the ", 1) : ("in " + district(...$get(e, "spot")))), "it", $get(e, "pay")]));
          self.release_cats();
        } else {
          who = $get($get(self.world, "people"), $get(e, "to"));
          self.npc_say(mob, $fmt("Could you take %s to %s, %s? They'll give you $%d for it.", [$get(e, "thing"), $get(who, "name"), fill($get(who, "title"), self.world), $get(e, "pay")]));
          self.say($fmt1("You take %s.", $get(e, "thing")), "info");
        }
      } else if (($get(st, "state") === "done")) {
        self.npc_say(mob, "Thanks again! You're the best!");
      } else if ($T(self.errand_ready(e))) {
        self.finish_errand(mob, e);
      } else {
        self.npc_say(mob, (($get(e, "kind") === "cat") ? $fmt1("Did you find %s yet?", $get(e, "cat")) : $fmt("Did you take %s to %s yet?", [$get(e, "thing"), $get($get($get(self.world, "people"), $get(e, "to")), "short")])));
      }
      return null;
    },
    errand_ready: function (e) {
      const self = this;
      return ((self.side.get($get(e, "id"), $d([])).get("state") === "active") && ($get(e, "kind") === "cat") && $in(("cat:" + $get(e, "id")), self.flags));
    },
    finish_errand: function (mob, e) {
      const self = this;
      $set($get(self.side, $get(e, "id")), "state", "done");
      self.tally("errands");
      self.npc_say(mob, $fmt("%s! You found %s! Here, take this.", [$get(e, "cat"), "it"]));
      { const $862 = self.p, $863 = "cash"; $set($862, $863, $iadd($get($862, $863), $get(e, "pay"))); }
      self.say($fmt1("You get $%d.", $get(e, "pay")), "gold");
      self.gain_tp(1, "for a good deed");
      self.sound.play("gold");
      return null;
    },
    deliver: function (mob, e) {
      const self = this;
      let st;
      st = self.side.get($get(e, "id"));
      if ((!$T(st) || ($get(st, "state") !== "active"))) {
        return null;
      }
      $set(st, "state", "done");
      self.npc_say(mob, $fmt("Is that %s? From %s? Cool. Here.", [$get(e, "thing"), $get($get($get(self.world, "people"), $get(e, "giver")), "short")]));
      { const $864 = self.p, $865 = "cash"; $set($864, $865, $iadd($get($864, $865), $get(e, "pay"))); }
      self.say($fmt1("You get $%d.", $get(e, "pay")), "gold");
      self.gain_tp(1, "for a good deed");
      return null;
    },
    catch_cat: function (mob) {
      const self = this;
      let e, _;
      e = mob.cat;
      if (($in("Talk to Aliens", $get(self.p, "powers")) || $T($K(self.ok, self, ["Bod", "balance"], {diff: 3, label: "grabbing"})))) {
        $n.remove(self.area.mobs, mob);
        self.flags.add(("cat:" + $get(e, "id")));
        self.tally("cats");
        self.say($fmt1("You scoop up %s, who squeaks, and then purrs.", $get(e, "cat")), "good");
        self.sound.play("gold");
      } else {
        self.say($fmt1("%s slips through your fingers. Squeak!", $get(e, "cat")), "info");
        for (let $867 = 0, $867e = 3; $867 < $867e; $867 += 1) {
          _ = $867;
          self.wander(mob);
        }
      }
      self.end_turn();
      return null;
    },
    journal: function () {
      const self = this;
      let w, p, lines, left, cid, lid, sw, errs, e, wrapped, ln, shard, st;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "journal")) {
        self.close_overlay();
        return null;
      }
      w = self.world;
      p = self.p;
      lines = [$fmt1("JOURNAL, %s", $n.upper(self.date_text())), ""];
      left = (FORMAL - self.turn);
      if ((left > 0)) {
        $n.append(lines, $fmt("%d days, %d hours until the Formal (Saturday, 8 pm).", [Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]));
      } else {
        $n.append(lines, "The Formal is ON! The judges leave at midnight.");
      }
      $n.append(lines, $fmt("Curfew tonight: %s.  RWP %d%s.", [$get($d([23, "11 pm", 24, "midnight", 25, "1 am"]), self.curfew()), $get(p, "rwp"), ($T($get(p, "grounded")) ? ", GROUNDED" : "")]));
      $n.append(lines, "");
      if (!$in("met_fizzwick", self.flags)) {
        $n.append(lines, "The PA said: report to Dr. Fizzwick in the science lab, in the school. Immediately.");
      }
      for (const $868 of self.clues) {
        cid = $868;
        $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
      }
      $n.append(lines, "");
      $n.append(lines, "The Disco Shards:");
      for (const $869 of $get(w, "leads")) {
        lid = $869;
        shard = $get($get(w, "shards"), lid);
        if ($in(lid, self.returned)) {
          $n.append(lines, $fmt1("  + %s, with Dr. Fizzwick", shard));
        } else if ($in(lid, self.shards)) {
          $n.append(lines, $fmt1("  * %s: you have it!", shard));
        } else if ($in(("known:" + lid), self.flags)) {
          $n.append(lines, $fmt1("  - one in %s", $get(LEADS, lid).name));
        } else {
          $n.append(lines, "  - one somewhere in Marigold Bay");
        }
      }
      if ($T(p.get("date"))) {
        lines = $iadd(lines, ["", $fmt("Your date to the Formal: %s. Spark %d/10 (ask them to HANG OUT).", [self.date_name(), p.get("spark", 0)])]);
      }
      sw = p.get("reformed");
      if (($T(sw) && $T(sw.get("grey")))) {
        lines = $iadd(lines, ["", $fmt1("%s, the former bully, has gone grey. CHEER her UP.", $get(sw, "name"))]);
      }
      if ($T(self.topics)) {
        lines = $iadd(lines, ["", ("To look up: " + $n.join(", ", $or($b.sorted((($870) => {
          const $r = [];
          let t;
          for (const $871 of $870) {
            t = $871;
            if (!(!$in(("research:" + t), self.flags))) continue;
            $r.push($n.title(t));
          }
          return $r;
        })(self.topics), null, null), () => ["(none)"])))]);
      }
      errs = [];
      for (const $872 of $get(w, "errands")) {
        e = $872;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((st === "active")) {
          $n.append(errs, (($get(e, "kind") === "cat") ? $fmt("Find %s the %s for %s", [$get(e, "cat"), $get(e, "pet"), $get($get($get(w, "people"), $get(e, "giver")), "short")]) : $fmt("Take %s to %s", [$get(e, "thing"), $get($get($get(w, "people"), $get(e, "to")), "name")])));
        }
      }
      if ($T(errs)) {
        lines = $iadd(lines, $add(["", "Errands:"], (($873) => {
          const $r = [];
          let s;
          for (const $874 of $873) {
            s = $874;
            $r.push(("  " + s));
          }
          return $r;
        })(errs)));
      }
      wrapped = [];
      for (const $875 of lines) {
        ln = $875;
        wrapped = $iadd(wrapped, $or(wrap(ln, 64), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, st, lines, i, pw;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      st = $get(p, "stats");
      lines = [$fmt("%s: %s, %s", [$get(p, "name"), $get(p, "kind"), $get(p, "clique")]), ""];
      for (let $876 = 0, $876e = 8; $876 < $876e; $876 += 4) {
        i = $876;
        $n.append(lines, $n.join("  ", (($877) => {
          const $r = [];
          let s;
          for (const $878 of $877) {
            s = $878;
            $r.push($fmt("%-7s %d", [s, ((s !== "RWP") ? $get(st, s) : $get(p, "rwp"))]));
          }
          return $r;
        })($slice(STATS, i, (i + 4)))));
      }
      lines = $iadd(lines, ["", $fmt("Bonk %d/%d   Cash $%d   Allowance $%d/week   Teener Points %d", [$max2(0, $get(p, "bonk")), self.max_bonk(), $get(p, "cash"), $get(p, "allowance"), $get(p, "tp")]), ""]);
      $n.append(lines, ("Knacks: " + $or($n.join(", ", (($879) => {
        const $r = [];
        let kv;
        for (const $880 of $879) {
          kv = $880;
          $r.push($fmt1("%s +%d", kv));
        }
        return $r;
      })($b.sorted($get(p, "knacks").items(), null, null))), () => "none")));
      $n.append(lines, "");
      $n.append(lines, "Powers:");
      for (const $881 of $get(p, "powers")) {
        pw = $881;
        lines = $iadd(lines, (($882) => {
          const $r = [];
          let s;
          for (const $883 of $882) {
            s = $883;
            $r.push(("  " + s));
          }
          return $r;
        })(wrap($fmt("%s: %s", [pw, $get(POWERS, pw)]), 62)));
      }
      if (!($T($get(p, "powers")))) {
        $n.append(lines, "  none (but you've got heart)");
      }
      lines = $iadd(lines, ["", ("Traits: " + $n.join(", ", $get(p, "traits")))]);
      lines = $iadd(lines, [("Wheels: " + $or($n.join(", ", $get(p, "wheels")), () => "none"))]);
      lines = $iadd(lines, ["", "(Teener Points: spend them from the Menu.)", "Any key closes."]);
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    STAY: "Stay at the party",
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Journal", $attr(self, "journal")], ["Teener", $attr(self, "show_sheet")], [$fmt1("Spend Teener Points (%d)", $get(self.p, "tp")), $attr(self, "spend_points")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Wheels", $attr(self, "wheels")]];
    },
    passable: function (x, y, goal) {
      const self = this;
      let a, t;
      a = self.area;
      if (!($T(a.inside(x, y)))) {
        return false;
      }
      if ($eq([x, y], goal)) {
        return true;
      }
      t = $get($get(a.grid, y), x);
      if (($T(a.mob_at(x, y)) || $in([x, y], a.links))) {
        return false;
      }
      return $and(self.can_stand(x, y), () => !(t === "stairs_up" || t === "stairs_down" || t === "exit" || t === "steam" || t === "glitch" || t === "zapfloor"));
    },
    hostiles_in_view: function () {
      const self = this;
      return (($884) => {
        const $r = new $S();
        let m;
        for (const $885 of $884) {
          m = $885;
          if (!(($T(m.hostile) && !$T(m.calm) && $in([m.x, m.y], self.visible)))) continue;
          $r.add($b.id(m));
        }
        return $r;
      })(self.area.mobs);
    },
    light_radius: function () {
      const self = this;
      let a, ph;
      a = self.area;
      if ($T(a.dark)) {
        return 6;
      }
      if ((a.kind !== "city")) {
        return null;
      }
      ph = self.phase();
      return ((ph === "day") ? null : ((ph === "dawn" || ph === "dusk") ? 10 : 5));
    },
    you_tile: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T($get(p, "driving"))) {
        return $d(["superdrive", "saucer", "board", "jetbike"]).get($get(p, "driving"), $get(p, "driving"));
      }
      if ($in("Monster Out", $get(p, "on"))) {
        return "monster";
      }
      if ($in("Shapechange", $get(p, "on"))) {
        return "plant";
      }
      if ($in("Get Small", $get(p, "on"))) {
        return "mouse";
      }
      return self.teen_tile();
    },
    MAP_LABEL_ZOOM: 7,
    map_colour: function (a, x, y, t) {
      const self = this;
      return ((t === "door") ? "#ff5aa0" : ((t === "lamp") ? "#fff0a0" : $get(self.avg, t)));
    },
    map_label: function (a, x, y) {
      const self = this;
      return ($in($get($get(a.grid, y), x), ["door", "drain", "hatchway", "fountain", "statue"]) || $eq([x, y], LOOKOUT));
    },
    map_title: function (a) {
      const self = this;
      return "Marigold Bay, California   (pink: doors; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, here, near, left, w, lines, things, n, v, cond, fr, h, k;
      p = self.p;
      a = self.area;
      here = ((a.kind !== "city") ? a.name : ("Marigold Bay: " + district(...self.pos)));
      near = (($886) => {
        const $r = [];
        let dx, dy;
        for (const $887 of $886) {
          const $888 = $u($887);
          dx = $888[0];
          dy = $888[1];
          if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
          $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($T(near) && (a.kind === "city"))) {
        here = $iadd(here, (", by " + $get(near, 0)));
      }
      self.shell.set_status(cap(here));
      left = (FORMAL - self.turn);
      self.shell.set_clock($fmt("%s   (%s)", [self.date_text(), ((left >= DAY) ? $fmt1("%d days to the Formal", Math.floor(left / DAY)) : ((left > 0) ? $fmt1("%d hours to the Formal", Math.floor(left / 60)) : "THE FORMAL IS ON"))]));
      w = self.weapon();
      lines = [$get(p, "name"), $fmt("%s %s", [$get(p, "kind"), $get(p, "clique")]), "", $fmt("Bonk   %2d/%-2d RWP %d/%d", [$max2(0, $get(p, "bonk")), self.max_bonk(), $get(p, "rwp"), $get($get(p, "stats"), "RWP")]), $fmt("Cash   $%-5d TP  %d", [$get(p, "cash"), $get(p, "tp")]), "", "Holding", $fmt("  %s (%d Bonk%s)", [(($get(p, "weapon") === "Fists") ? "fists" : $get(p, "weapon")), w.bonk, ($T(w.reach) ? $fmt1(", range %d", w.reach) : "")])];
      things = [];
      for (const $889 of $b.sorted($get(p, "items").items(), null, null)) {
        const $890 = $u($889);
        n = $890[0];
        v = $890[1];
        if ($T(v)) {
          $n.append(things, $fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
      }
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($891) => {
          const $r = [];
          let t;
          for (const $892 of $891) {
            t = $892;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      if ($T($get(p, "wheels"))) {
        lines = $iadd(lines, [("Wheels: " + $n.join(", ", $get(p, "wheels")))]);
      }
      if ($T($get(p, "powers"))) {
        lines = $iadd(lines, $add(["Powers"], (($893) => {
          const $r = [];
          let pw;
          for (const $894 of $893) {
            pw = $894;
            $r.push($fmt("  %s%s", [pw, ($in(pw, $get(p, "on")) ? " (on)" : "")]));
          }
          return $r;
        })($get(p, "powers"))));
      }
      lines = $iadd(lines, ["", $fmt1("Shards  %d/4 with Fizzwick", $b.len(self.returned))]);
      if ($T(self.shards)) {
        $n.append(lines, $fmt1("  carrying %d", $b.len(self.shards)));
      }
      if ($T(p.get("date"))) {
        $n.append(lines, $fmt1("Date: %s", self.date_name(true)));
      }
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "out"))) {
        $n.append(cond, ($T($get(p, "fainted")) ? "FAINTED" : "BONKED OUT"));
      }
      fr = $get(p, "freak");
      if ($T(fr)) {
        $n.append(cond, $get($d(["run", "FREAKING OUT", "giggle", "GIGGLING"]), $get(fr, "kind")));
      }
      if ($T($get(p, "held"))) {
        $n.append(cond, "STUCK");
      }
      if ($T($get(p, "grounded"))) {
        $n.append(cond, "GROUNDED");
      }
      if (($T(self.school_time()) && !($T(self.at_school())))) {
        $n.append(cond, "CUTTING CLASS");
      }
      h = (self.now().hour + ((self.now().hour < 5) ? 24 : 0));
      if (((h >= self.curfew()) && !($T(self.at_home())))) {
        $n.append(cond, "PAST CURFEW");
      }
      if ($T(self.tired())) {
        $n.append(cond, "TIRED");
      }
      if ($T($get(p, "flying"))) {
        $n.append(cond, "FLYING");
      }
      if ($T($get(p, "driving"))) {
        $n.append(cond, "DRIVING");
      }
      for (const $895 of ["Monster Out", "Forcefield", "Shapechange", "Get Small", "Nobody Home", "Lose It"]) {
        k = $895;
        if ($in(k, $get(p, "on"))) {
          $n.append(cond, $n.upper(k));
        }
      }
      if ($T(self.funk)) {
        $n.append(cond, "TIME STOPPED");
      }
      if ((($896) => (0 < $896) && ($896 <= Math.floor(self.max_bonk() / 3)))($get(p, "bonk"))) {
        $n.append(cond, "WOOZY");
      }
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = (((a.site === "gym") && ((self.turn >= FORMAL) || $in("won", self.flags))) ? "disco" : $get(TUNE_OF, a.kind));
      return null;
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ($in(self.overlay, ["won", "doom"])) {
        self.new_game();
        return null;
      }
      self.open_menu("Forget this week and start a new one?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    next_page: function () {
      const self = this;
      let pages;
      pages = $getattr(self, "won_pages", null);
      if (((self.overlay === "won") && $T(pages) && (self.won_page < ($b.len(pages) - 1)))) {
        self.won_page = (self.won_page + 1);
        self.overlay_text = $get(pages, self.won_page);
        self.render();
        return true;
      }
      return false;
    },
    overlay_key: function (k) {
      const self = this;
      if (((self.overlay === "won") && (k === "Escape"))) {
        self.action_menu();
      } else {
        $super(Game, "overlay_key").call(self, k);
      }
      return null;
    },
  });
  $M.Game = Game;
  make_folk = (world, rng, i, x, y) => {
    let tile, sex, teen, first, name, job, line, extra, alien, m, r, lid, news;
    tile = rng.choice(TOWNSFOLK_TILES);
    sex = ((tile === "girl" || tile === "girl2" || tile === "girl3" || tile === "suit_f" || tile === "mom") ? "F" : "M");
    teen = $n.startswith(tile, ["kid", "girl", "surfer"]);
    first = rng.choice(($T(teen) ? ((sex === "M") ? MALE : FEMALE) : ((sex === "M") ? ADULT_MALE : ADULT_FEMALE)));
    name = $fmt("%s %s", [first, rng.choice(SURNAMES)]);
    {
      const $897 = rng.choice(JOBS);
      const $898 = $u($897);
      job = $898[0];
      line = $898[1];
      extra = $898[2];
    }
    extra = $dict(extra);
    alien = $n.pop(extra, "alien", false);
    if ($T(alien)) {
      tile = rng.choice(["exchange", "merchant", "zeb"]);
      name = rng.choice(ALIEN_NAMES);
    }
    if (($mod(i, 9) === 4)) {
      { const $899 = "cop", $900 = "police officer", $901 = "I keep the peace. And the aliens' saucers out of the no-parking zones.", $902 = $d([]);
        tile = $899;
        job = $900;
        line = $901;
        extra = $902;
      }
    }
    m = Mob(tile, name, x, y);
    m.title = (!$in($get(job, 0), "aeiou") ? ("a " + job) : ("an " + job));
    m.alien = alien;
    m.greet = rng.choice(GREETINGS);
    r = rng.random();
    if ((r < 0.45)) {
      lid = rng.choice($get(world, "leads"));
      news = fill($get(RUMOURS, lid), world);
    } else if ((r < 0.7)) {
      news = rng.choice(SNORR_RUMOURS);
    } else {
      news = rng.choice(TIPS);
    }
    m.talk = $d(["job", line, "news", news]);
    m.talk.update(extra);
    m.roam = new $S(["street", "grass", "boardwalk", "lawn"]);
    m.home = [x, y];
    m.night_owl = (i < 4);
    return m;
  };
  $M.make_folk = make_folk;
}
