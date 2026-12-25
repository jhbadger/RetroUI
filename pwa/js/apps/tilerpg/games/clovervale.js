// Written by tools/port_tilerpg.py from the Python TileRPG game clovervale: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $rest, $set, $slice, $static, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, math, random, re, namedtuple, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, wrap, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, keys, SAVE_FILE, DAY, START, LANTERN, DEADLINE, WALKABLE, OPAQUE, WATER, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, FLY_OVER, SPRITES, roll, RANK_DICE, AUTO_RANK, die_name, ESSENCES, DEFENSES, SKILLS, SKILL_ESSENCE, SKILL_HELP, ORIGINS, CALLINGS, HEARTS, SPELLS, UNICORN_SPELLS, DABBLER_SPELLS, LESSONS, ITEMS, FOOD, THROWN, WORN, GIFTS, Monster, MONSTERS, NAME_A, NAME_B, pony_name, GREETINGS, BYES, HEALTH, JOBS, TIPS, GLOOM_RUMOURS, PONY_SHAPES, EYE, pony, LOOKS, SHAPE_OF, PEOPLE, _origin, _looks, TOWNSFOLK_TILES, ART, FLOOR_ITEMS, GRASS, grass, dirt, oak, cloud_tile, thatch, draw_terrain, THEME_NAMES, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, LANE_X, LANE_Y, SQUARE, HALL, TOWER, FARM, ORCHARD, KEEP, LAKE, MINE, WOODPATH, CLOUDSTAIR, BOATHOUSE, KEEPGATE, SITES, BIG_SITES, GREEN, EDGE_ROADS, block_rect, brook, in_lake, district, make_city, ROOMS, ROOM_TILES, HATCH_LEADS, RESEARCH_SITES, make_interior, ROLES, FIXED_NAMES, AGENT_ROLES, COMPANIONS, SHOPS, CLOSES, make_people, make_person, fill, TOPICS, ROLE_TALK, Lead, LEADS, THEMES, STONE_NAMES, CASE_LEADS, HOOKS, RUMOURS, RESEARCH, LORE, generate_world, ERRAND_WORDS, PET_NAMES, PET_KINDS, PARCELS, ERRAND_ROLES, make_errands, Area, Mob, make_monster, befriend_need, role_talk, make_dungeon, CLUES, TAMED_TALK, MUSIC, TUNE_OF, TITLE, BANNER_FONT, MENU_SELECT, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, make_folk, an, _n, _coat, _mane, _mark;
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
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "clovervale";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2024, 6, 17, 10, 0);
  $M.START = START;
  LANTERN = Math.trunc(Math.floor($sub(datetime.datetime(2024, 6, 22, 20, 0), START).total_seconds() / 60));
  $M.LANTERN = LANTERN;
  DEADLINE = Math.trunc(Math.floor($sub(datetime.datetime(2024, 6, 23, 0, 0), START).total_seconds() / 60));
  $M.DEADLINE = DEADLINE;
  WALKABLE = new $S(["grass", "meadow", "path", "cobble", "bridge", "field", "hill", "sand", "door", "mineshaft", "woodpath", "cloudstair", "boathouse", "keepgate", "flowers", "dock", "floor", "rug", "tile", "boards", "exit", "hatch", "stairs_down", "stairs_up", "stage", "dfloor", "thorns", "gap", "deep", "spring", "mist", "rubble", "mud"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["forest"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  WATER = new $S(["water", "brook"]);
  $M.WATER = WATER;
  CITY_GROUND = new $S(["grass", "meadow", "path", "cobble", "bridge", "field", "hill", "sand", "flowers", "dock"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "rug", "tile", "boards", "stage"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "thorns", "gap", "deep", "spring", "mist", "rubble", "mud", "stairs_up", "stairs_down"]);
  $M.DUNGEON_FLOOR = DUNGEON_FLOOR;
  FLY_OVER = new $S(["tree", "orchard", "hedge", "fence", "rock", "pine", "lamp", "well", "haybale", "reeds"]);
  $M.FLY_OVER = FLY_OVER;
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
  RANK_DICE = $d([1, [2], 2, [4], 3, [6], 4, [8], 5, [10], 6, [12], 7, [8, 8], 8, [6, 6, 6]]);
  $M.RANK_DICE = RANK_DICE;
  AUTO_RANK = 9;
  $M.AUTO_RANK = AUTO_RANK;
  die_name = (rank) => {
    let d;
    if ((rank <= 0)) {
      return "-";
    }
    if ((rank >= AUTO_RANK)) {
      return "auto";
    }
    d = $get(RANK_DICE, rank);
    return (($b.len(d) === 1) ? $fmt1("d%d", $get(d, 0)) : $fmt("%dd%d", [$b.len(d), $get(d, 0)]));
  };
  $M.die_name = die_name;
  ESSENCES = ["Strength", "Speed", "Smarts", "Social"];
  $M.ESSENCES = ESSENCES;
  DEFENSES = $d(["Strength", "Toughness", "Speed", "Evasion", "Smarts", "Willpower", "Social", "Cleverness"]);
  $M.DEFENSES = DEFENSES;
  SKILLS = $d(["Strength", ["Athletics", "Brawn", "Conditioning", "Intimidation", "Might"], "Speed", ["Acrobatics", "Finesse", "Infiltration", "Initiative", "Targeting"], "Smarts", ["Alertness", "Culture", "Science", "Survival", "Technology"], "Social", ["Animal Handling", "Deception", "Performance", "Persuasion", "Streetwise"]]);
  $M.SKILLS = SKILLS;
  SKILL_ESSENCE = (($9) => {
    const $r = new $D();
    let e, ss, s;
    for (const $10 of $9) {
      const $11 = $u($10);
      e = $11[0];
      ss = $11[1];
      for (const $12 of ss) {
        s = $12;
        $r.set(s, e);
      }
    }
    return $r;
  })(SKILLS.items());
  $M.SKILL_ESSENCE = SKILL_ESSENCE;
  $set(SKILL_ESSENCE, "Spellcasting", "Smarts");
  SKILL_HELP = $d(["Athletics", "running, jumping, climbing, swimming", "Brawn", "lifting and shoving heavy things", "Conditioning", "toughing it out; every rank is a point of Health", "Intimidation", "scaring things off", "Might", "hoof-to-hoof scuffles and bucking things down", "Acrobatics", "keeping your balance, flying tricks", "Finesse", "nimble hooves, a quick nip at a monster", "Infiltration", "sneaking past, slipping locks", "Initiative", "reacting first when something jumps out", "Targeting", "throwing pies and buckballs", "Alertness", "searching, spotting traps, seeing through fibs", "Culture", "knowing about things: history, monsters, cooking", "Science", "looking things up, and patching ponies up", "Survival", "finding the way in the wild", "Technology", "locks, winches and clockwork", "Animal Handling", "befriending beasts", "Deception", "bluffing", "Performance", "singing, dancing, making a spook laugh", "Persuasion", "talking ponies (and talking monsters) round", "Streetwise", "gossip, and a bargain", "Spellcasting", "magic: each spell tires your Spellcasting for a while"]);
  $M.SKILL_HELP = SKILL_HELP;
  ORIGINS = $d(["Meadow pony", $d(["essence", "Strength", "health", 3, "skills", ["Brawn", "Conditioning"], "desc", "Hooves on the ground and a heart full of grit. Meadow ponies are tough (an extra point of Health) and can BUCK a boulder, a stuck door or a bramble out of the way (C). The land knows them: an upshift on Survival."]), "Pegasus", $d(["essence", "Speed", "health", 2, "skills", ["Acrobatics"], "desc", "Wings! A pegasus can FLY (C) over water, hedges, trees and holes, and walk about on clouds. An upshift on Acrobatics."]), "Unicorn", $d(["essence", "Smarts", "health", 2, "skills", ["Spellcasting"], "desc", "A horn that sparkles with magic. Unicorns cast SPELLS (C) and can fetch things from a little way off with TELEKINESIS."])]);
  $M.ORIGINS = ORIGINS;
  CALLINGS = $d(["Baker", $d(["skills", ["Culture", "Finesse", "Persuasion", "Conditioning"], "spec", "Cuisine", "mark", "a cupcake", "items", $d(["cupcake", 3, "berry pie", 2]), "desc", "Flour on your nose and a pie in every saddlebag. Knows food, and a pie in the face stops anything."]), "Bookworm", $d(["skills", ["Science", "Alertness", "Culture"], "spec", "Research", "mark", "an open book", "items", $d(["lantern", 1]), "desc", "Has read everything, twice. Looks things up faster than anypony, and notices what others miss."]), "Adventurer", $d(["skills", ["Athletics", "Survival", "Alertness", "Might"], "spec", "Climbing", "mark", "a compass", "items", $d(["rope", 1, "lantern", 1]), "desc", "Maps, ropes and a hat with a feather in it. At home in caves and woods."]), "Animal Friend", $d(["skills", ["Animal Handling", "Persuasion", "Survival", "Acrobatics"], "spec", "Wild animals", "mark", "three bunnies", "items", $d(["apple", 3]), "desc", "Every creature's friend. Monsters are just animals who haven't been asked nicely."]), "Performer", $d(["skills", ["Performance", "Persuasion", "Acrobatics", "Deception"], "spec", "Music", "mark", "a fiddle", "items", $d(["confetti popper", 1]), "desc", "Sings, dances, juggles and tells jokes. An audience of one is still an audience."]), "Tinkerer", $d(["skills", ["Technology", "Science", "Finesse", "Alertness"], "spec", "Clockwork", "mark", "a cog", "items", $d(["toolkit", 1]), "desc", "Can fix anything with a spring in it, and open anything with a lock on it."]), "Athlete", $d(["skills", ["Targeting", "Athletics", "Might", "Acrobatics"], "spec", "Buckball", "mark", "a buckball", "items", $d(["buckball", 3]), "desc", "Captain of the buckball team. Throws hard, runs fast and never gives up."]), "Fashion Pony", $d(["skills", ["Culture", "Persuasion", "Finesse", "Streetwise"], "spec", "Fashion", "mark", "a spool of ribbon", "items", $d(["festival ribbon", 1, "friendship bracelet", 2]), "desc", "Always dressed for the occasion. Knows everypony, and what they ought to be wearing."]), "Farmer", $d(["skills", ["Brawn", "Might", "Survival", "Conditioning"], "spec", "Lifting", "mark", "three apples", "items", $d(["apple", 4, "hay sandwich", 1]), "desc", "Up at dawn, strong as an ox and twice as stubborn."]), "Party Planner", $d(["skills", ["Streetwise", "Performance", "Persuasion", "Finesse"], "spec", "Gossip", "mark", "balloons", "items", $d(["confetti popper", 2, "cupcake", 1]), "desc", "Knows every birthday in the valley. Hears the news first and makes it a party."])]);
  $M.CALLINGS = CALLINGS;
  HEARTS = $d(["Generosity", $d(["essences", ["Social", "Smarts"], "skills", ["Persuasion", "Streetwise"], "desc", "You give, and give again. Shopkeepers give you a better price, and a gift you GIVE earns twice the friendship."]), "Honesty", $d(["essences", ["Strength", "Social"], "skills", ["Alertness", "Might"], "desc", "The truth, always. An upshift on Alertness, and Edge when you catch somepony in a fib."]), "Kindness", $d(["essences", ["Social", "Speed"], "skills", ["Animal Handling", "Persuasion", "Science"], "desc", "Gentle with everything. An upshift whenever you befriend a creature or tend a wound."]), "Laughter", $d(["essences", ["Social", "Speed"], "skills", ["Performance", "Acrobatics"], "desc", "A joke for every gloom. An upshift on Performance, and Edge when you make a spook laugh."]), "Loyalty", $d(["essences", ["Speed", "Strength"], "skills", ["Acrobatics", "Might", "Conditioning"], "desc", "You never let a friend down. An extra point of Health, and a friend at your side helps twice as much."]), "Wonder", $d(["essences", ["Smarts", "Social"], "skills", ["Spellcasting", "Alertness"], "desc", "Magic is everywhere, if you look. An upshift on Spellcasting; and even a pony without a horn learns a little magic."])]);
  $M.HEARTS = HEARTS;
  SPELLS = $d(["Sparkle Beam", [1, 10, true, "a beam of coloured light: 1 Health to something up to six squares away"], "Push Beam", [3, 10, true, "shoves something three squares back, for 1 Health"], "Shield", [1, 10, false, "a shimmering shield: +2 Toughness and Evasion for a while"], "Mend", [3, 10, false, "heals 2 Health"], "Glow", [1, 10, false, "lights up dark places for an hour"], "Knack", [1, 10, false, "an upshift on everything you try, for a few minutes"], "Blink", [3, 10, true, "a flash, and you're up to five squares away, past monsters, over holes"], "Butterfly Wings", [2, 10, false, "butterfly wings, for an hour: fly, and walk on clouds"], "Kindred Tongue", [2, 10, false, "you understand every creature, and they you: two upshifts to befriend them, for a while"], "Hush", [3, 15, false, "nothing notices you for a while"], "Wayfinder", [3, 15, false, "which way to the nearest Heartstone (or the way down)"]]);
  $M.SPELLS = SPELLS;
  UNICORN_SPELLS = ["Sparkle Beam", "Shield", "Glow", "Mend"];
  $M.UNICORN_SPELLS = UNICORN_SPELLS;
  DABBLER_SPELLS = ["Glow", "Knack", "Wayfinder"];
  $M.DABBLER_SPELLS = DABBLER_SPELLS;
  LESSONS = ["Blink", "Butterfly Wings", "Kindred Tongue", "Hush", "Push Beam"];
  $M.LESSONS = LESSONS;
  ITEMS = $d(["apple", ["a crisp apple: +1 Health", 1], "cupcake", ["a cupcake with sprinkles: +1 Health", 1], "hay sandwich", ["a hay sandwich: +1 Health", 2], "carrot cake", ["a slice of carrot cake: +2 Health", 3], "berry pie", ["a berry pie: throw it (F), or eat it (+2 Health)", 2], "buckball", ["a buckball: throw it (F) for 1 Health", 2], "confetti popper", ["a confetti popper: everything in sight is too dazzled to move for a few turns", 5], "sleepy dust", ["a pouch of sleepy dust: whatever's next to you dozes off", 6], "salve", ["a pot of healing salve: +2 Health", 5], "lantern", ["a lantern: light in dark places", 8], "rope", ["a coil of rope: an upshift for climbing and crossing", 4], "toolkit", ["a toolkit: an upshift on Technology", 10], "cloud boots", ["cloud boots: walk on clouds", 20], "bubble charm", ["a bubble charm: breathe under water", 15], "festival ribbon", ["a festival ribbon: you can't go to Lantern Night without one", 10], "friendship bracelet", ["a friendship bracelet: a gift for a friend", 3], "flower crown", ["a flower crown: a gift anypony would love", 4], "mine key", ["the key to the old mine's gate", 0], "grey letter", ["a letter sealed with grey wax", 0]]);
  $M.ITEMS = ITEMS;
  FOOD = $d(["apple", 1, "cupcake", 1, "hay sandwich", 1, "carrot cake", 2, "berry pie", 2]);
  $M.FOOD = FOOD;
  THROWN = $d(["berry pie", 0, "buckball", 1]);
  $M.THROWN = THROWN;
  WORN = ["lantern", "rope", "toolkit", "cloud boots", "bubble charm", "festival ribbon"];
  $M.WORN = WORN;
  GIFTS = ["friendship bracelet", "flower crown", "cupcake", "carrot cake", "apple"];
  $M.GIFTS = GIFTS;
  Monster = namedtuple("Monster", "name tile health atk defense will dmg scare soothe traits ranged hint");
  $M.Monster = Monster;
  MONSTERS = $d(["mole", Monster("rock mole", "mole", 2, 2, 11, 11, 1, 0, "Animal Handling", "erratic", null, "nearly blind, and very fond of pebbles"), "cavebat", Monster("cave bat", "cavebat", 1, 2, 13, 10, 1, 1, "Animal Handling", "fast erratic", null, "it only wants the way out"), "burrower", Monster("tunnel burrower", "burrower", 3, 3, 12, 13, 1, 2, "Persuasion", "talker grab", null, "a digger with paws like shovels; they love gems"), "crystalcrab", Monster("crystal crab", "crystalcrab", 3, 2, 14, 12, 1, 1, "Animal Handling", "slow armour", null, "it grows a gem on its back"), "molequeen", Monster("Queen Grubbina of the Burrowers", "molequeen", 8, 4, 14, 15, 1, 2, "Persuasion", "boss talker grab befriend3", null, "the queen of the diggers, who never gives anything back"), "thornling", Monster("thornling", "thornling", 2, 3, 12, 12, 1, 2, "Animal Handling", "", null, "a walking bramble; it hates being trodden on"), "wisp", Monster("will-o'-the-wisp", "wisp", 1, 2, 14, 11, 1, 2, "Performance", "fast erratic spook", null, "a lost little light that leads ponies astray"), "badger", Monster("grumpy badger", "badger", 3, 3, 12, 13, 1, 1, "Animal Handling", "", null, "it was asleep, and now it isn't"), "briarfox", Monster("briar fox", "briarfox", 2, 3, 13, 12, 1, 1, "Animal Handling", "fast", null, "sly, and hungry, and all elbows"), "bramblebear", Monster("the Bramble Bear", "bramblebear", 9, 4, 14, 15, 1, 3, "Animal Handling", "boss grab befriend3", null, "a bear grown over with briars: there's a thorn in its paw"), "stormsprite", Monster("storm sprite", "stormsprite", 2, 3, 13, 12, 1, 2, "Performance", "erratic spook", [3, 1, "throws a spark"], "a spark of mischief with a cloud for a hat"), "windwisp", Monster("gust", "windwisp", 1, 2, 15, 11, 1, 1, "Performance", "fast erratic spook", null, "a little whirlwind that steals hats"), "hailbird", Monster("hail hawk", "hailbird", 2, 3, 13, 13, 1, 1, "Animal Handling", "fast", null, "a bird of ice that never lands"), "thunderhead", Monster("Old Thunderhead", "thunderhead", 8, 4, 13, 15, 1, 3, "Persuasion", "boss talker spook befriend3", [4, 1, "rumbles a thunderbolt"], "a sulky storm cloud nobody ever asks to anything"), "snapper", Monster("snapping turtle", "snapper", 3, 3, 15, 12, 1, 1, "Animal Handling", "slow armour swim", null, "it snaps first and asks questions never"), "crawdad", Monster("giant crawdad", "crawdad", 2, 3, 12, 12, 1, 1, "Animal Handling", "grab swim", null, "it pinches, but it means well"), "frogling", Monster("bog frog", "frogling", 1, 2, 12, 10, 1, 0, "Animal Handling", "erratic swim", null, "big as a pumpkin, and loud"), "snapjaw", Monster("Granny Snapjaw", "snapjaw", 9, 4, 15, 15, 1, 2, "Persuasion", "boss talker slow armour swim befriend3", null, "the oldest turtle in the lake, and the crossest"), "windmouse", Monster("wind-up mouse", "windmouse", 1, 2, 13, 11, 1, 0, "Technology", "fast erratic", null, "key in its back, squeak in its spring"), "tinsoldier", Monster("tin soldier", "tinsoldier", 2, 3, 13, 12, 1, 1, "Technology", "armour", [3, 1, "fires a cork"], "it marches until it's wound down"), "jackbox", Monster("jack-in-the-box", "jackbox", 2, 3, 12, 12, 1, 2, "Performance", "slow spook", null, "it laughs at its own jokes; somepony should too"), "ballerina", Monster("the Clockwork Ballerina", "ballerina", 8, 4, 14, 15, 1, 2, "Technology", "boss befriend3", [3, 1, "pirouettes a sharp gust"], "a music box dancer who can't stop dancing"), "gloomling", Monster("gloomling", "gloomling", 2, 3, 12, 12, 1, 2, "Performance", "erratic spook gloomy", null, "a little grey sulk with eyes; it hates laughing"), "shadowbat", Monster("shadow bat", "shadowbat", 1, 3, 14, 11, 1, 2, "Animal Handling", "fast erratic", null, "a bat made of the dark between the stones"), "armour", Monster("haunted armour", "armour", 4, 3, 15, 13, 1, 2, "Performance", "slow armour spook", null, "empty, and very lonely in there"), "greyknight", Monster("the Grey Knight", "greyknight", 9, 4, 15, 16, 1, 3, "Persuasion", "boss talker spook gloomy befriend3", null, "a knight who forgot what he was guarding, long ago"), "bully", Monster("bully colt", "bully", 3, 3, 12, 12, 1, 0, "Persuasion", "talker thief", null, "wants your coins, and somepony to notice him"), "goose", Monster("honking goose", "goose", 2, 3, 12, 11, 1, 1, "Animal Handling", "fast", null, "it's a goose; there is no reason"), "gloom", Monster("the Gloom", "gloom", 8, 4, 14, 16, 1, 2, "Persuasion", "boss talker gloomy befriend3", [3, 1, "breathes a puff of grey"], "a grown-up of Clover Vale, grey all through"), "wyrm", Monster("the Greymist Wyrm", "wyrm", 12, 5, 15, 17, 1, 4, "Persuasion", "boss talker gloomy befriend4", [4, 1, "breathes a gust of greymist"], "fog with teeth, as long as the Lantern Hall")]);
  $M.MONSTERS = MONSTERS;
  NAME_A = ["Acorn", "Amber", "Barley", "Bramble", "Button", "Cinder", "Clover", "Copper", "Cricket", "Daisy", "Dewdrop", "Ember", "Fennel", "Fig", "Hazel", "Juniper", "Kettle", "Lark", "Maple", "Marigold", "Moss", "Nutmeg", "Oat", "Pebble", "Pepper", "Pip", "Plum", "Poppy", "Quill", "Puddle", "Saffron", "Sorrel", "Sprig", "Tansy", "Thimble", "Tumble", "Wren", "Yarrow"];
  $M.NAME_A = NAME_A;
  NAME_B = ["Bell", "Biscuit", "Bramble", "Brook", "Buttons", "Chime", "Dapple", "Drizzle", "Fiddle", "Gale", "Glow", "Hop", "Jingle", "Kettle", "Leaf", "Mallow", "Patch", "Petal", "Puff", "Ripple", "Skip", "Song", "Sprout", "Step", "Tassel", "Thistle", "Tuft", "Twirl", "Whistle", "Wick"];
  $M.NAME_B = NAME_B;
  pony_name = (rng) => {
    let a, b;
    while (true) {
      { const $13 = rng.choice(NAME_A), $14 = rng.choice(NAME_B);
        a = $13;
        b = $14;
      }
      if (!$eq(a, b)) {
        return $fmt("%s %s", [a, b]);
      }
    }
    return null;
  };
  $M.pony_name = pony_name;
  GREETINGS = ["Hello!", "Hi there!", "Oh, hello.", "Good day!", "Howdy!", "Well, hello there.", "Hiya!", "Lovely day, isn't it?"];
  $M.GREETINGS = GREETINGS;
  BYES = ["Bye now!", "See you around!", "Take care!", "Happy trails!", "Toodle-oo!", "See you at Lantern Night!"];
  $M.BYES = BYES;
  HEALTH = ["Fine, thank you!", "Never better!", "A bit tired. The festival preparations, you know.", "Can't complain. Well, I could, but it's too nice a day."];
  $M.HEALTH = HEALTH;
  JOBS = [["gardener", "I grow roses. They grow thorns. We have an understanding.", $d([])], ["mail carrier", "I carry the post. Up hill, down hill, and once into the brook.", $d([])], ["fiddler", "I play the fiddle at every dance in the valley. The LANTERN song's my favourite.", $d(["lant", "The Lantern song! Everypony sings it when the Great Lantern's lit. If it's lit."])], ["traveller", "I'm just passing through. Came over the mountains for the festival!", $d([])], ["retired stallion", "I'm retired. I sit on this bench and I watch the clouds. Somepony has to.", $d([])], ["cart puller", "I pull the vegetable cart to market. Turnips, mostly. Don't ask about the turnips.", $d([])], ["painter", "I paint the valley. It's hard, lately: the colours keep going GREY on me.", $d(["grey", "It started this week. Grey creeping in at the edges, like fog. Like the GREYMIST, my gran would have said."])], ["weather pony", "I'm on the weather team. Sunshine till Saturday, then a lovely clear night for the Lantern.", $d([])], ["beekeeper", "I keep bees. Well, they keep me, really.", $d([])], ["knitter", "I'm knitting scarves for everypony for the festival. I'm on scarf two hundred and six.", $d([])], ["young mother", "I'm minding the foal. He's teething. On everything.", $d([])], ["stonemason", "I fix walls. Clover Vale's walls are mostly holes held together with moss.", $d([])]];
  $M.JOBS = JOBS;
  TIPS = ["The Sugarloaf Bakery's cupcakes put the spring back in your step.", "The Inkwell Library has a book about everything. Look things up there.", "Bramble's General Store sells lanterns and rope, and the odd bubble charm.", "If you're poorly, Nurse at the Healer's Cottage will patch you up.", "You can't go to Lantern Night without a festival RIBBON. Ribbon & Bow sells them.", "Monsters are just animals who haven't been asked nicely. Mostly.", "The Haystack Inn has rooms, if you're too far from home to sleep.", "Lantern Night is Saturday, at sunset. Eight o'clock. Don't be late!", "A gift goes a long way in Clover Vale. A friendship BRACELET, say."];
  $M.TIPS = TIPS;
  GLOOM_RUMOURS = ["Have you noticed? Things are going grey at the edges. Flowers. Fences. Ponies, nearly.", "There's little grey things about at night. Gloomlings, my gran called them.", "Somepony took the HEARTSTONES out of the Great Lantern. Who'd do such a thing?", "My gran says the GREYMIST comes down if the Lantern isn't lit by midnight on Lantern Night.", "Somepony important said the festival ought to be cancelled this year. Too much fuss, they said.", "I saw a grey shape slipping out of town hall at midnight. Grey all over."];
  $M.GLOOM_RUMOURS = GLOOM_RUMOURS;
  PONY_SHAPES = $d(["E", ["...........c....", "..........mmm...", ".........mmcccc.", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmccc...", "........mccc....", ".nn..cccccccc...", "nnn.ccccccccc...", "nn..ckkcccccc...", "n...cccccccdd...", "....c.d...c.d...", "....c.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."], "P", ["...........c....", "..........mmm...", ".........mmcccc.", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmccc...", "....ggg.mccc....", ".nn.gggggcccc...", "nnn.cggggcccc...", "nn..ckkcccccc...", "n...cccccccdd...", "....c.d...c.d...", "....c.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."], "U", ["...........c..o.", "..........mmmo..", ".........mmcccc.", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmccc...", "........mccc....", ".nn..cccccccc...", "nnn.ccccccccc...", "nn..ckkcccccc...", "n...cccccccdd...", "....c.d...c.d...", "....c.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."], "W", ["...........a....", "..........aaa...", ".........aaaaa..", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmcccmm.", "........mcccmm..", ".nn..cccccccc...", "nnn.ccccccccc...", "nn..ckkcccccc...", "n...cccccccdd...", "....c.d...c.d...", "....c.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."], "H", ["................", "..........aaaa..", ".........aaaaaa.", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmccc...", "........mccc....", ".nn..cccccccc...", "nnn.ccccccccc...", "nn..ckkcccccc...", "n...cccccccdd...", "....c.d...c.d...", "....c.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."], "F", ["................", "................", "................", "...........mm...", "..........mmccc.", "..........mcwec.", "..........mccccd", ".........mmccc..", "..n...ccccccc...", ".nn..cccccccc...", ".n...ckccccc....", ".....cccccdd....", ".....c.d..c.d...", ".....c.d..c.d...", ".....h.h..h.h...", "................"], "FP", ["................", "................", "................", "...........mm...", "..........mmccc.", "..........mcwec.", "..........mccccd", ".........mmccc..", "..n...gggcccc...", ".nn..cgggcccc...", ".n...ckccccc....", ".....cccccdd....", ".....c.d..c.d...", ".....c.d..c.d...", ".....h.h..h.h...", "................"], "FU", ["................", "..............o.", ".............o..", "...........mm...", "..........mmccc.", "..........mcwec.", "..........mccccd", ".........mmccc..", "..n...ccccccc...", ".nn..cccccccc...", ".n...ckccccc....", ".....cccccdd....", ".....c.d..c.d...", ".....c.d..c.d...", ".....h.h..h.h...", "................"]]);
  $M.PONY_SHAPES = PONY_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  pony = $f((shape, coat, mane, mark = "#f05090", hoof = null, hat = null, horn = null) => {
    return [shape, $d(["c", coat, "d", shade(coat, 0.8), "m", mane, "n", mane, "e", EYE, "w", "#ffffff", "h", ($T(hoof) ? hoof : shade(coat, 0.55)), "g", mix(coat, "#ffffff", 0.35), "k", mark, "o", ($T(horn) ? horn : mix(coat, "#fff4c0", 0.5)), "a", ($T(hat) ? hat : "#3a3a8a")])];
  }, ["shape", "coat", "mane", "mark", "hoof", "hat", "horn"]);
  $M.pony = pony;
  LOOKS = $d(["Meadow pony", [["#f0a050", "#c04030", "#f0e040"], ["#f0e0b0", "#e06090", "#e04040"], ["#90a8d0", "#304080", "#f0f0f0"], ["#a0e0b0", "#e0a020", "#c03070"]], "Pegasus", [["#80c8f0", "#f04080", "#f0e040"], ["#f0e070", "#f08020", "#4080e0"], ["#c8a0e8", "#40b8b8", "#f0f0f0"], ["#c0c0c8", "#4060c0", "#f05050"]], "Unicorn", [["#f4f0f8", "#7060d0", "#f05090"], ["#f0a0c8", "#c03070", "#ffffff"], ["#b8a0e0", "#203070", "#f0d040"], ["#f0c8a0", "#40a060", "#e04040"]]]);
  $M.LOOKS = LOOKS;
  SHAPE_OF = $d(["Meadow pony", "E", "Pegasus", "P", "Unicorn", "U"]);
  $M.SHAPE_OF = SHAPE_OF;
  PEOPLE = $d(["wizard", $K(pony, null, ["W", "#d8d0e8", "#f0f0f0", "#f0d040"], {hat: "#3040a0"}), "mayor", $K(pony, null, ["H", "#e8d8a0", "#a0a0a0", "#c04040"], {hat: "#2a2a2a"}), "clerk", pony("U", "#a0c0e0", "#305080", "#f0f0f0"), "librarian", pony("U", "#c8b090", "#604020", "#4060c0"), "teacher", pony("E", "#f0c0a0", "#a04060", "#40a040"), "post", pony("P", "#a0b0c0", "#304060", "#e04040"), "baker", pony("E", "#f8e0c0", "#f080b0", "#f0a0c0"), "teapony", pony("U", "#e0f0d0", "#80a040", "#f0f0a0"), "shopkeep", pony("E", "#b08860", "#503020", "#f0d040"), "tailor", pony("U", "#f8f8ff", "#6040a0", "#40a0e0"), "nurse", pony("E", "#ffffff", "#f06080", "#f04040"), "toymaker", pony("U", "#c09060", "#e0e0e0", "#40c0c0"), "innkeeper", pony("E", "#c07850", "#402010", "#f0e0a0"), "farmer", $K(pony, null, ["H", "#e08040", "#f0d060", "#e03030"], {hat: "#c8a050"}), "festival", pony("P", "#f0d0f0", "#a040c0", "#f0d040"), "musician", pony("E", "#80a0c0", "#e0e0e0", "#a06030"), "foreman", $K(pony, null, ["H", "#a08060", "#403020", "#808080"], {hat: "#f0c020"}), "woodward", pony("E", "#608040", "#304020", "#a0e060"), "captain", pony("P", "#6080c0", "#f0f0f0", "#f0e040"), "ferry", pony("E", "#70a0a0", "#204040", "#f0f0f0"), "veteran", pony("E", "#a0a0a0", "#606060", "#c0a040"), "seller", pony("F", "#f0f080", "#f08040", "#f04040"), "farmkid", pony("F", "#d06030", "#f0c040", "#e04040"), "bookkid", pony("FU", "#c0a0f0", "#402080", "#f0f0f0"), "flyerkid", pony("FP", "#60c0f0", "#f04040", "#f0e040"), "artkid", pony("FU", "#f0b0d0", "#40a0a0", "#4040e0"), "schoolkid", pony("F", "#a0d080", "#806020", "#f0a020"), "sibling", pony("F", "#f0d0a0", "#c04080", "#a040e0"), "patron", pony("F", "#e0c0a0", "#6060c0", "#f0f040"), "patron2", pony("FP", "#f0f0a0", "#a060e0", "#f06090"), "bully", pony("F", "#807060", "#202020", "#606060"), "folk1", pony("E", "#e0b0b0", "#804040"), "folk2", pony("E", "#b0d0e0", "#304050", "#f0f040"), "folk3", pony("P", "#f0d090", "#a07030", "#40a0f0"), "folk4", pony("P", "#d0b0f0", "#f0f0f0", "#a040a0"), "folk5", pony("U", "#a0e0d0", "#208060", "#f0a040"), "folk6", pony("U", "#f0e0f0", "#e040a0", "#4040c0"), "folk7", pony("E", "#c0a080", "#f0f0e0", "#40a040"), "folk8", pony("P", "#9090a0", "#e06030", "#f0f0f0"), "folk9", pony("U", "#f0c070", "#a03020", "#ffffff"), "folk10", pony("F", "#b0e0a0", "#c06030", "#f0e040"), "folk11", pony("FP", "#f0b090", "#5050a0", "#40c0c0"), "folk12", $K(pony, null, ["H", "#d0c0a0", "#5a4030", "#a0a0a0"], {hat: "#4a6a3a"}), "gloom", $K(pony, null, ["E", "#7a7a84", "#4a4a54", "#5a5a64"], {hoof: "#3a3a44"})]);
  $M.PEOPLE = PEOPLE;
  for (const $15 of LOOKS.items()) {
    const $16 = $u($15);
    _origin = $16[0];
    _looks = $16[1];
    { let $17n = 0; for (const $17 of _looks) {
      _n = $17n++;
      const $18 = $u($17);
      _coat = $18[0];
      _mane = $18[1];
      _mark = $18[2];
      { const $19 = pony($get(SHAPE_OF, _origin), _coat, _mane, _mark);
        $set(PEOPLE, $fmt("you_%s_%d", [$n.lower($get($n.split(_origin), 0)), _n]), $19);
      }
    } }
  }
  TOWNSFOLK_TILES = (() => {
    const $r = [];
    let n;
    for (let $21 = 1, $21e = 13; $21 < $21e; $21 += 1) {
      n = $21;
      $r.push($fmt1("folk%d", n));
    }
    return $r;
  })();
  $M.TOWNSFOLK_TILES = TOWNSFOLK_TILES;
  ART = $d(["mole", [$d(["b", "#7a5a3a", "B", "#5a3e26", "p", "#f0a0b0", "w", "#e8e0d0", "e", "#1a1a1a"]), ["................", "................", "................", "................", "......bbbb......", "....bbbbbbbb....", "...bbbbbbbbbb...", "..bbebbbbbbebb..", "..bbbbbbbbbbbb..", ".bbbbbbppbbbbbb.", ".bbbbbbppbbbbbb.", ".bBbbbbbbbbbbBb.", "..BBbbbbbbbbBB..", "..ww.BBBBBB.ww..", "................", "................"]], "cavebat", [$d(["b", "#5a4a6a", "r", "#f04040", "w", "#f0f0f0"]), ["................", "................", "................", "................", "b.....b..b.....b", "bb...bbbbbb...bb", "bbb.bbbbbbbb.bbb", "bbbbbbrbbrbbbbbb", "bbbbbbbbbbbbbbbb", ".bbbb.bwwb.bbbb.", "..bb...bb...bb..", "................", "................", "................", "................", "................"]], "burrower", [$d(["b", "#a07850", "B", "#6a4a30", "e", "#1a1a1a", "n", "#3a2a1a", "y", "#40d0f0"]), ["................", "....bb....bb....", "....bbb..bbb....", "....bbbbbbbb....", "...bbebbbbebb...", "...bbbbbbbbbb...", "....bbbnnbbb....", "....bbbbbbbb....", "...yyyyyyyyyy...", "..bbbbbbbbbbbb..", ".bbbbbbbbbbbbbb.", ".BB.bbbbbbbb.BB.", ".BB.bbbbbbbb.BB.", "....bb....bb....", "...BBB....BBB...", "................"]], "crystalcrab", [$d(["c", "#a0f0f0", "C", "#40c0e0", "r", "#d06040", "e", "#1a1a1a", "w", "#ffffff"]), ["................", "................", ".......cc.......", "......cCCc......", ".....cCccCc.....", "......cccc......", "..r..rrrrrr..r..", ".rr.rrrrrrrr.rr.", ".rrrrewrrwerrrr.", "..rrrrrrrrrrrr..", "....rrrrrrrr....", "...r.r.rr.r.r...", "..r..r....r..r..", "................", "................", "................"]], "molequeen", [$d(["b", "#7a5a3a", "B", "#5a3e26", "p", "#f0a0b0", "w", "#e8e0d0", "e", "#1a1a1a", "r", "#a02060", "y", "#f0d040"]), ["......y.y.y.....", "......yyyyy.....", ".....bbbbbbb....", "...bbbbbbbbbbb..", "..bbbebbbbbebbb.", "..bbbbbbbbbbbbb.", ".bbbbbbbppbbbbbb", ".bbbbbbbppbbbbbb", ".bbrrrrrrrrrrbbb", ".brrrrrrrrrrrrbb", "bbrrrrryyrrrrrbb", "bBrrrrrrrrrrrrBb", "BBrrrrrrrrrrrrBB", ".ww.rrrrrrrrr.ww", "....BBB...BBB...", "................"]], "thornling", [$d(["g", "#4a8a3a", "G", "#2e5a24", "e", "#f0e040", "r", "#c03040"]), ["................", "...g..g...g.....", "..ggg.gg.ggg....", "...gGGgGGgg.....", "..gGGGGGGGGg....", ".gGGeGGGGeGGg...", "..GGGGGGGGGG....", ".gGGGrrrrGGGg...", "..GGGGGGGGGG....", ".g.GGGGGGGG.g...", "...G.G..G.G.....", "..G..G..G..G....", "................", "................", "................", "................"]], "wisp", [$d(["y", "#a0f0ff", "W", "#f0ffff", "e", "#2a4a8a"]), ["................", "................", "......yy........", ".....yWWy.......", "....yWWWWy......", "....yWeWey......", "....yWWWWy......", ".....yWWy.......", "......yy.y......", ".......y..y.....", "........y.......", "................", "................", "................", "................", "................"]], "badger", [$d(["k", "#2a2a2a", "w", "#f0f0f0", "e", "#f04040", "p", "#f0a0a0", "g", "#8a8a8a"]), ["................", "................", "................", "................", "....kk....kk....", "...kwwk..kwwk...", "...kwwwwwwwwk...", "..kkwwkkkkwwkk..", "..kekwwkkwwkek..", "..kkkwwppwwkkk..", ".kkkkkkkkkkkkkk.", ".kggggggggggggk.", ".kggggggggggggk.", "..kk.kk..kk.kk..", "................", "................"]], "briarfox", [$d(["o", "#d06030", "e", "#1a1a1a", "w", "#f0f0f0", "k", "#3a2010"]), ["................", "................", "................", "...o.......o....", "...oo.....oo....", "...oooooooo.....", "..ooeooooeoo....", "..ooooowoooo....", "...oooooooo..ooo", "....oooooooooooo", "...ooooooooooo..", "...owoooooooow..", "...o.o.....o.o..", "...k.k.....k.k..", "................", "................"]], "bramblebear", [$d(["b", "#6a4a2a", "B", "#3a2a1a", "e", "#f0e040", "n", "#1a1a1a", "g", "#3a8a2a"]), ["..bb........bb..", ".bbbb......bbbb.", ".bbbbbbbbbbbbbb.", "..bbebbbbbbebb..", "..bbbbbbbbbbbb..", "..bbbbbnnbbbbb..", "...bbbbbbbbbb...", ".gbbbbbbbbbbbbg.", "gbbbbgbbbbgbbbbg", "bbbbbbbbbbbbbbbb", "bbgbbbbbgbbbbgbb", "bbbbbbbbbbbbbbbb", ".bbbbbgbbbbbbbb.", ".bbbb......bbbb.", ".BBBB......BBBB.", "................"]], "stormsprite", [$d(["w", "#e0e8f0", "g", "#a0a8b8", "b", "#5a6aa0", "e", "#f0f040", "y", "#f0f040"]), ["................", "....wwwww.......", "..wwwwwwwww.....", ".wwgwwwwwgww....", "..wwwwwwwww.....", "....bbbbb.......", "...bbebebb......", "...bbbbbbb......", "....bbbbb.......", ".....y.y........", "....y...y.......", "...y.....y......", "................", "................", "................", "................"]], "windwisp", [$d(["w", "#d0e8f8", "e", "#3a5a8a"]), ["................", "................", "................", "....wwwwww......", "...w......w.....", "..w..wwww..w....", "..w.w....w.w....", "..w.w.ee.w.w....", "..w..w..w..w....", "...w..ww..w.....", "....w....w......", ".....wwww.......", "......ww........", ".......w........", "................", "................"]], "hailbird", [$d(["c", "#c0e8f8", "e", "#1a3a6a", "y", "#f0c040"]), ["................", "................", "................", "..........cc....", ".........cccc...", "........ccecy...", "..c....cccccc...", ".ccc..ccccc.....", "ccccccccccc.....", ".cccccccccc.....", "..ccccccccc.....", "...cc..cc.......", "................", "................", "................", "................"]], "thunderhead", [$d(["g", "#6a7080", "G", "#4a5060", "e", "#f0f0f0", "y", "#f0f040"]), ["................", "....gggg..ggg...", "..gggggggggggg..", ".ggggggggggggggg", "gggGGggggggGGggg", "ggGeeGggggGeeGgg", "gggggggggggggggg", "ggggggGGGGgggggg", "gggggGggggGggggg", ".gggggggggggggg.", "..gggg.gggg.ggg.", "....y.....y.....", "...y.....y......", "....y.....y.....", ".....y.....y....", "................"]], "snapper", [$d(["g", "#4a7a3a", "G", "#2e5024", "o", "#8a9a50", "e", "#1a1a1a"]), ["................", "................", "................", "................", "....gGgGgGg.....", "...gGgGgGgGg....", "..gGgGgGgGgGg.oo", "..ggggggggggggoe", "..oooooooooooooo", "...oo.......oo..", "...oo.......oo..", "................", "................", "................", "................", "................"]], "crawdad", [$d(["r", "#d04030", "e", "#1a1a1a"]), ["................", "................", ".rr..........rr.", "rrr..........rrr", "rr.r........r.rr", "....r......r....", ".....rrrrrr.....", "....rerrrrer....", "....rrrrrrrr....", ".....rrrrrr.....", "....r.rrrr.r....", "...r..rrrr..r...", "......rrrr......", ".......rr.......", "................", "................"]], "frogling", [$d(["g", "#5aa040", "w", "#f0f0f0", "e", "#1a1a1a", "r", "#c04040", "y", "#e0e080"]), ["................", "................", "................", "................", "................", "...gg......gg...", "..gwwg....gwwg..", "..gweggggggweg..", ".gggggggggggggg.", ".gggrrrrrrrrggg.", "..gggggggggggg..", ".ggyyyyyyyyyygg.", "gg..gg....gg..gg", "................", "................", "................"]], "snapjaw", [$d(["g", "#5a6a3a", "G", "#3a4a24", "o", "#9aa070", "w", "#f0f0f0", "e", "#1a1a1a"]), ["................", "................", "...gGgGgGg......", "..gGgGgGgGg.....", ".gGgGgGgGgGg.oo.", ".gGgGgGgGgGgoooo", "gGgGgGgGgGgGowew", "gggggggggggggooo", "ooooooooooooooo.", ".ooo.......ooo..", ".ooo.......ooo..", "................", "................", "................", "................", "................"]], "windmouse", [$d(["g", "#a0a0b0", "e", "#1a1a1a", "k", "#d0a040"]), ["................", "................", "................", "................", "................", "................", "............kk..", "...........kk...", "..ggggggg.k.....", ".ggggggggg......", "gegggggggg......", "ggggggggggggg...", ".g.g...g.g......", "................", "................", "................"]], "tinsoldier", [$d(["r", "#d03030", "k", "#2a2a2a", "w", "#f0d8b0", "e", "#1a1a1a", "b", "#3040a0", "y", "#f0d040"]), [".....rrrr.......", ".....rrrr.......", ".....kkkk.......", ".....wwww.......", ".....wewe.......", ".....wwww.......", "....bbbbbb......", "...bbybbybb.....", "...w.bbbb.w.....", "...w.bbbb.w.....", ".....bbbb.......", ".....kk.kk......", ".....kk.kk......", ".....kk.kk......", "....kkk.kkk.....", "................"]], "jackbox", [$d(["r", "#e04040", "w", "#f0f0f0", "e", "#1a1a1a", "y", "#c0c0c0", "b", "#3060c0"]), ["................", "......rr........", ".....rwwr.......", ".....wewe.......", ".....wrrw.......", "......ww........", "......y.........", ".......y........", "......y.........", "...bbbbbbbbb....", "...byybbbyyb....", "...bbbbbbbbb....", "...bbyybyybb....", "...bbbbbbbbb....", "...bbbbbbbbb....", "................"]], "ballerina", [$d(["k", "#3a2a2a", "w", "#f8e8e0", "e", "#1a1a1a", "p", "#f0a0c8", "y", "#d0a040"]), ["......kk........", ".....kkkk.......", ".....wwww.......", ".....wewe.......", "......ww........", ".....pppp.......", "..w.pppppp.w....", "...wpppppppw....", ".....pppp.......", "...pppppppp.....", "..pppppppppp....", "......ww........", "......w.w.......", "......w..w......", "....yyyyyyyy....", "...yyyyyyyyyy..."]], "gloomling", [$d(["g", "#8a8a94", "G", "#5a5a64", "e", "#2a2a34"]), ["................", "................", "................", "................", "......gggg......", "....gggggggg....", "...gggggggggg...", "...ggeggggegg...", "..gggggggggggg..", "..ggggGGGGgggg..", "..gggGggggGggg..", "...gggggggggg...", "..g.gg.gg.gg.g..", "................", "................", "................"]], "shadowbat", [$d(["b", "#2a1a3a", "r", "#f04040", "w", "#e0e0e0"]), ["................", "................", "................", "................", "b.....b..b.....b", "bb...bbbbbb...bb", "bbb.bbbbbbbb.bbb", "bbbbbbrbbrbbbbbb", "bbbbbbbbbbbbbbbb", ".bbbb.bwwb.bbbb.", "..bb...bb...bb..", "................", "................", "................", "................", "................"]], "armour", [$d(["s", "#a8b0b8", "S", "#6a7078", "b", "#1a1a20"]), ["......ssss......", ".....ssssss.....", ".....sbbbbs.....", ".....ssssss.....", "......ssss......", "...ssssssssss...", "..ssSssssssSss..", "..ss.ssssss.ss..", "..ss.ssSSss.ss..", "..s..ssssss..s..", ".....ss..ss.....", ".....ss..ss.....", ".....ss..ss.....", "....SSS..SSS....", "................", "................"]], "greyknight", [$d(["s", "#9098a0", "S", "#5a6068", "b", "#2a2a34", "r", "#a0a0b0", "k", "#3a3a40"]), ["..........rr....", "..........r.....", ".........ssss...", ".........sbbss..", "........sssssss.", "........ssssss..", "........ssss....", "....ssssssss....", ".rrssssssssss...", "rr.sSSSSSSSss...", "r..ssssssssss...", "...sssssssSS....", "...s.S...s.S....", "...s.S...s.S....", "...s.S...s.S....", "...k.k...k.k...."]], "goose", [$d(["w", "#f4f4f0", "g", "#c0c0c0", "e", "#1a1a1a", "o", "#f0a020"]), ["................", "................", "........ww......", ".......wwew.....", ".......wwwoo....", "........ww......", "........ww......", "........ww......", "..wwwwwwwww.....", ".wwwwgwwwwww....", ".wwwwwgwwwww....", "..wwwwwwwww.....", "....o...o.......", "...oo..oo.......", "................", "................"]], "wyrm", [$d(["g", "#8a8a96", "G", "#5a5a66", "r", "#c04060", "w", "#f0f0f0"]), ["...g.......g....", "...gg.....gg....", "...ggggggggg....", "..gggggggggggg..", "..ggrrgggggrrg..", "..gggggggggggggg", "..ggggggggggwgwg", "...gggggggggggg.", "....gggggggggg..", "..GG.gggggggg...", ".GGG..gggggg..GG", "GGGG...GGGGGGGGG", ".GGGGG..GGGGGG..", "...GGGGGGGGG....", ".....GGGGG......", "................"]], "pet", [$d(["o", "#f0a050", "e", "#1a1a1a", "p", "#f0a0b0"]), ["................", "................", "................", "................", "................", "................", "................", "..o.o...........", "..ooo...........", "..eoe......o....", "..opooooooo.....", "...ooooooooo....", "...o.o...o.o....", "................", "................", "................"]], "note", [$d(["p", "#f0e8c8", "l", "#8a7a5a", "r", "#c04040"]), ["................", "................", "................", "................", "....pppppppp....", "...rpppppppr....", "....pllllllp....", "....pppppppp....", "....plllllpp....", "....pppppppp....", "...rpppppppr....", "....pppppppp....", "................", "................", "................", "................"]], "stone", [$d(["p", "#f060a0", "P", "#ffa0d0", "w", "#ffffff", "d", "#a02060"]), ["................", "................", "................", "......pppp......", ".....pPPPPp.....", "....pPwwPPPp....", "....pPwPPPPp....", "....pPPPPPPp....", "....dpPPPPpd....", ".....dpPPpd.....", "......dppd......", ".......dd.......", "................", "................", "................", "................"]], "snack", [$d(["c", "#c08040", "p", "#f0a0c8", "w", "#ffffff", "r", "#e04040"]), ["................", "................", "................", "................", "................", ".......r........", ".....pppp.......", "....pwppwp......", "....pppppp......", "....cccccc......", ".....cccc.......", "................", "................", "................", "................", "................"]], "gear", [$d(["b", "#a06a3a", "B", "#6a4420", "y", "#f0d040"]), ["................", "................", "................", "................", "......BBBB......", ".....B....B.....", "....bbbbbbbb....", "....bbbbbbbb....", "....bbbyybbb....", "....bbbbbbbb....", "....bbbbbbbb....", "................", "................", "................", "................", "................"]], "coins", [$d(["y", "#f0d040", "Y", "#c0a020", "w", "#fff8c0"]), ["................", "................", "................", "................", "................", "................", ".......yyy......", "......ywyyy.....", "....yyyyyYy.....", "...ywyyyYy......", "...yyyyYy.yyy...", "....yYYy.ywyyy..", ".........yyyYy..", "..........YYY...", "................", "................"]], "trap", [$d(["m", "#6a5030", "M", "#8a6a40"]), ["................", "................", "................", "................", "................", "................", "................", "................", "....mmmMm.......", "..mmMmmmmmmm....", ".mmmmmMmmmMmm...", "..mmmmmmmmm.....", ".....mmm........", "................", "................", "................"]], "hit", [$d(["y", "#fff060", "w", "#ffffff"]), ["................", ".......y........", ".......y........", "..y....y....y...", "...y...y...y....", "....y.www.y.....", ".....wwwww......", "yyyywwwwwwwyyyy.", ".....wwwww......", "....y.www.y.....", "...y...y...y....", "..y....y....y...", ".......y........", ".......y........", "................", "................"]], "bolt", [$d(["p", "#f080f0", "y", "#f0f080", "c", "#80f0f0"]), ["................", "................", "................", "................", "................", ".......p........", "......pyc.......", ".....pyyyc......", "......pyc.......", ".......c........", "................", "................", "................", "................", "................", "................"]], "pie", [$d(["c", "#d0a060", "p", "#a02060", "w", "#ffffff"]), ["................", "................", "................", "................", "................", ".....wwwww......", "....pwpwpwp.....", "...ppppppppp....", "...ccccccccc....", "....ccccccc.....", "................", "................", "................", "................", "................", "................"]], "ball", [$d(["r", "#e04040", "w", "#f0f0f0"]), ["................", "................", "................", "................", "................", "......rrr.......", ".....rwrrr......", ".....rrrwr......", ".....rrrrr......", "......rrr.......", "................", "................", "................", "................", "................", "................"]], "confetti", [$d(["r", "#f04040", "y", "#f0f040", "b", "#4080f0", "g", "#40c040", "p", "#f080f0"]), ["................", "..r....y...b....", ".....g.....p..r.", ".y.......r......", "....b..p.....g..", "..g.........y...", "......r..b......", ".p...y.......r..", "...........g....", "..b...g..p......", ".......y....b...", "r...p.......y...", ".....b..r.......", "..y.......g..p..", "......p.........", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["note", "stone", "snack", "gear", "coins", "trap"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  GRASS = ["#5aae48", "#66bc52", "#4e9e40", "#f0e060", "#f0a0c0", "#ffffff"];
  $M.GRASS = GRASS;
  grass = (rng) => {
    let g;
    g = grid_of($get(GRASS, 0));
    speckle(g, rng, $slice(GRASS, 1, 3), 0.35);
    speckle(g, rng, $slice(GRASS, 3), 0.015);
    return g;
  };
  $M.grass = grass;
  dirt = (rng) => {
    let g;
    g = grid_of("#c8a070");
    speckle(g, rng, ["#d4ae80", "#b89060"], 0.3);
    return g;
  };
  $M.dirt = dirt;
  oak = (rng, under, fruit = null) => {
    let g, _, x, y;
    g = under(rng);
    rect(g, 7, 10, 8, 15, "#7a5030");
    rect(g, 6, 14, 9, 15, "#6a4428");
    disc(g, 7.5, 6, 6, "#2e7a2e", rng, 0.6);
    disc(g, 6.5, 5, 4.2, "#3c9a3c", rng, 0.6);
    disc(g, 5.5, 4, 1.8, "#58b850");
    if ($T(fruit)) {
      for (let $22 = 0, $22e = 6; $22 < $22e; $22 += 1) {
        _ = $22;
        { const $23 = rng.randrange(3, 13), $24 = rng.randrange(2, 10);
          x = $23;
          y = $24;
        }
        if (!$eq($get($get(g, y), x), $get(GRASS, 0))) {
          $set($get(g, y), x, fruit);
        }
      }
    }
    return g;
  };
  $M.oak = oak;
  cloud_tile = (rng, base, frame = 0) => {
    let g, _;
    g = grid_of(base);
    for (let $25 = 0, $25e = 5; $25 < $25e; $25 += 1) {
      _ = $25;
      disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(2.5, 4), "#ffffff", rng, 0.5);
    }
    if ($T(frame)) {
      speckle(g, rng, ["#fff8d0"], 0.03);
    }
    return g;
  };
  $M.cloud_tile = cloud_tile;
  thatch = (rng, base) => {
    let g, y, x;
    g = grid_of(base);
    for (let $26 = 0, $26e = 16; $26 < $26e; $26 += 1) {
      y = $26;
      for (let $27 = 0, $27e = 16; $27 < $27e; $27 += 1) {
        x = $27;
        if (($modn((x + (Math.floor(y / 3) * 2)), 3) === 0)) {
          $set($get(g, y), x, shade(base, 0.86));
        } else if ((rng.random() < 0.1)) {
          $set($get(g, y), x, shade(base, 1.1));
        }
      }
      if (($modn(y, 5) === 4)) {
        for (let $28 = 0, $28e = 16; $28 < $28e; $28 += 1) {
          x = $28;
          $set($get(g, y), x, shade(base, 0.7));
        }
      }
    }
    return g;
  };
  $M.thatch = thatch;
  draw_terrain = (name, frame = 0) => {
    let rng, g, y, _, x, i, shelf, lit, x0, k, w, h, c, dx, dy;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "meadow")) {
      g = grass(rng);
      speckle(g, rng, ["#f0e060", "#f080a0", "#ffffff", "#a080f0"], 0.08);
      return g;
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $29 = 1, $29e = 16; $29 < $29e; $29 += 4) {
        y = $29;
        for (let $30 = (1 + ($modn(Math.floor(y / 4), 2) * 2)), $30e = 16; $30 < $30e; $30 += 4) {
          x = $30;
          c = rng.choice(["#f04060", "#f0e040", "#f080d0", "#8060f0", "#ffffff"]);
          rect(g, x, y, (x + 1), (y + 1), c);
          $set($get(g, Math.min(15, (y + 2))), x, "#2e7a2e");
        }
      }
      return g;
    }
    if ((name === "path")) {
      return dirt(rng);
    }
    if ((name === "cobble")) {
      g = stone_blocks(rng, "#b8b0a0", "#8a8478", 4, 4);
      return g;
    }
    if ((name === "field")) {
      g = grid_of("#8a6a3a");
      for (let $31 = 1, $31e = 16; $31 < $31e; $31 += 4) {
        y = $31;
        for (let $32 = 0, $32e = 16; $32 < $32e; $32 += 1) {
          x = $32;
          $set($get(g, y), x, ($T($mod($add(x, y), 3)) ? "#5aae48" : "#7ac060"));
          $set($get(g, (y + 1)), x, "#4e9e40");
        }
      }
      return g;
    }
    if ((name === "hill")) {
      g = grid_of("#8ab060");
      speckle(g, rng, ["#7aa050", "#9ac070", "#a8a080"], 0.3);
      return g;
    }
    if ((name === "sand")) {
      g = grid_of("#e8d8a0");
      speckle(g, rng, ["#f0e0b0", "#d8c890"], 0.3);
      return g;
    }
    if ((name === "water" || name === "brook")) {
      g = grid_of(((name === "water") ? "#3a80c8" : "#4a90d0"));
      speckle(g, rng, ["#3474b8", "#4a90d8"], 0.3);
      for (let $33 = 2, $33e = 16; $33 < $33e; $33 += 5) {
        y = $33;
        x0 = $mod($add($mul(y, 3), $mul(frame, ((name === "brook") ? 4 : 2))), 16);
        for (let $34 = 0, $34e = 4; $34 < $34e; $34 += 1) {
          k = $34;
          $set($get(g, $modn((y + ((name === "brook") ? k : 0)), 16)), $modn((x0 + k), 16), "#a0d0f0");
        }
      }
      if (((name === "water") && $T(frame))) {
        $set($get(g, rng.randrange(16)), rng.randrange(16), "#ffffff");
      }
      return g;
    }
    if ((name === "bridge" || name === "dock")) {
      g = $K(planks, null, [rng, "#b08050", "#7a5430"], {vertical: (name === "bridge")});
      if ((name === "bridge")) {
        rect(g, 0, 0, 0, 15, "#5a3a20");
        rect(g, 15, 0, 15, 15, "#5a3a20");
      }
      return g;
    }
    if ((name === "tree")) {
      return oak(rng, grass);
    }
    if ((name === "orchard")) {
      return oak(rng, grass, "#e03030");
    }
    if ((name === "pine")) {
      g = grass(rng);
      rect(g, 7, 12, 8, 15, "#6a4428");
      for (let $35 = 1, $35e = 13; $35 < $35e; $35 += 1) {
        y = $35;
        w = Math.floor((y + 1) / 2);
        rect(g, (8 - w), y, (7 + w), y, ($T($mod(y, 3)) ? "#2a6a3a" : "#1e5a2e"));
      }
      return g;
    }
    if ((name === "forest")) {
      g = grid_of("#1e4a24");
      for (let $36 = 0, $36e = 9; $36 < $36e; $36 += 1) {
        _ = $36;
        disc(g, rng.uniform(1, 14), rng.uniform(1, 14), rng.uniform(2, 3.5), rng.choice(["#2a6a30", "#2e7a36", "#1a4020"]), rng, 0.6);
      }
      return g;
    }
    if ((name === "hedge")) {
      g = grass(rng);
      rect(g, 0, 3, 15, 13, "#2e7a30");
      speckle_within(g, rng, "#2e7a30", ["#3a9a3a", "#1e5a24", "#f0f0f0"], 0.25);
      return g;
    }
    if ((name === "fence")) {
      g = grass(rng);
      rect(g, 0, 6, 15, 6, "#b08050");
      rect(g, 0, 10, 15, 10, "#b08050");
      for (let $37 = 1, $37e = 16; $37 < $37e; $37 += 5) {
        x = $37;
        rect(g, x, 4, (x + 1), 13, "#9a6a40");
      }
      return g;
    }
    if ((name === "rock")) {
      g = grid_of("#8ab060");
      disc(g, 7.5, 8.5, 6.5, "#8a8478", rng, 0.8);
      disc(g, 6, 7, 4, "#a8a294", rng, 0.6);
      disc(g, 5, 5.5, 1.5, "#c0bcb0");
      return g;
    }
    if ((name === "reeds")) {
      g = grid_of("#4a8ac8");
      for (let $38 = 1, $38e = 16; $38 < $38e; $38 += 3) {
        x = $38;
        h = rng.randrange(4, 10);
        rect(g, x, (15 - h), x, 15, "#5a8a3a");
        rect(g, x, (15 - h), x, (16 - h), "#7a5030");
      }
      return g;
    }
    if ((name === "haybale")) {
      g = grass(rng);
      disc(g, 7.5, 9, 6, "#e0c060", rng, 0.4);
      for (let $39 = 4, $39e = 15; $39 < $39e; $39 += 3) {
        y = $39;
        rect(g, 3, y, 12, y, "#c0a040");
      }
      return g;
    }
    if ((name === "well")) {
      g = draw_terrain("cobble");
      disc(g, 7.5, 8, 6, "#8a8478");
      disc(g, 7.5, 8, 4, "#2a4a7a");
      rect(g, 2, 1, 2, 9, "#7a5030");
      rect(g, 13, 1, 13, 9, "#7a5030");
      rect(g, 1, 1, 14, 2, "#a0302a");
      return g;
    }
    if ((name === "cottage" || name === "cottage2" || name === "cottage3")) {
      if ((name === "cottage")) {
        return thatch(rng, "#d8b060");
      }
      return roof(rng, $get($d(["cottage2", "#c05a40", "cottage3", "#5a7ab0"]), name));
    }
    if ((name === "timber")) {
      g = grid_of("#f0e8d0");
      speckle(g, rng, ["#e8e0c8"], 0.2);
      for (const $40 of [0, 7, 15]) {
        x = $40;
        rect(g, x, 0, x, 15, "#6a4428");
      }
      rect(g, 0, 0, 15, 0, "#6a4428");
      rect(g, 0, 8, 15, 8, "#6a4428");
      for (let $41 = 0, $41e = 7; $41 < $41e; $41 += 1) {
        i = $41;
        $set($get(g, (1 + i)), (1 + i), "#6a4428");
        $set($get(g, (9 + $modn(i, 7))), (14 - i), "#6a4428");
      }
      return g;
    }
    if ((name === "stonewall")) {
      return stone_blocks(rng, "#a8a090", "#7a7468");
    }
    if ((name === "hall")) {
      g = stone_blocks(rng, "#d8c8a8", "#a89878");
      rect(g, 6, 2, 9, 13, "#a03050");
      rect(g, 6, 13, 9, 13, "#f0d040");
      return g;
    }
    if ((name === "tower")) {
      g = stone_blocks(rng, "#9aa0b8", "#6a7088", 5, 4);
      rect(g, 6, 5, 9, 10, "#2a3060");
      rect(g, 7, 6, 7, 6, "#f0f0a0");
      return g;
    }
    if ((name === "belltower")) {
      g = grid_of("#8ac0f0");
      rect(g, 2, 4, 13, 15, "#d8c8a8");
      rect(g, 1, 2, 14, 4, "#a03050");
      rect(g, 7, 0, 8, 2, "#a03050");
      disc(g, 7.5, 10, 3, "#f0d040");
      rect(g, 7, 13, 8, 14, "#c0a020");
      return g;
    }
    if ((name === "ruin")) {
      g = grid_of("#8ab060");
      for (let $42 = 0, $42e = 4; $42 < $42e; $42 += 1) {
        _ = $42;
        { const $43 = rng.randrange(0, 12), $44 = rng.randrange(0, 12);
          x = $43;
          y = $44;
        }
        rect(g, x, y, $add(x, rng.randrange(2, 5)), $add(y, rng.randrange(2, 4)), rng.choice(["#8a8478", "#a8a294", "#6a6458"]));
      }
      return g;
    }
    if ((name === "door")) {
      g = grid_of("#f0e8d0");
      rect(g, 4, 3, 11, 15, "#7a4a28");
      disc(g, 7.5, 4, 3.5, "#7a4a28");
      rect(g, 5, 4, 10, 15, "#a06a3a");
      rect(g, 7, 4, 8, 15, "#7a4a28");
      $set($get(g, 10), 9, "#f0d040");
      return g;
    }
    if ((name === "mineshaft")) {
      g = grid_of("#8ab060");
      disc(g, 7.5, 9, 7, "#8a8478", rng, 0.4);
      rect(g, 3, 5, 12, 15, "#1a1410");
      rect(g, 2, 4, 13, 5, "#7a5030");
      rect(g, 2, 4, 3, 15, "#7a5030");
      rect(g, 12, 4, 13, 15, "#7a5030");
      return g;
    }
    if ((name === "woodpath")) {
      g = grid_of("#1e4a24");
      disc(g, 7.5, 11, 6, "#3a2a1a", rng, 0.6);
      rect(g, 5, 8, 10, 15, "#c8a070");
      return g;
    }
    if ((name === "cloudstair")) {
      g = grid_of("#8ab060");
      for (let $45 = 0, $45e = 5; $45 < $45e; $45 += 1) {
        i = $45;
        rect(g, (2 + i), (13 - (i * 3)), (13 - i), (14 - (i * 3)), ($modn((i + frame), 2) ? "#ffffff" : "#e8f0ff"));
      }
      return g;
    }
    if ((name === "boathouse")) {
      g = $K(planks, null, [rng, "#9a6a40", "#6a4420"], {vertical: true});
      rect(g, 3, 5, 12, 15, "#2a3a5a");
      rect(g, 2, 0, 13, 4, "#c05a40");
      return g;
    }
    if ((name === "keepgate")) {
      g = stone_blocks(rng, "#8a8478", "#5a5448");
      rect(g, 3, 4, 12, 15, "#1a1a20");
      for (let $46 = 4, $46e = 12; $46 < $46e; $46 += 2) {
        x = $46;
        rect(g, x, 4, x, 15, "#5a5a60");
      }
      for (let $47 = 6, $47e = 15; $47 < $47e; $47 += 3) {
        y = $47;
        rect(g, 3, y, 12, y, "#5a5a60");
      }
      return g;
    }
    if ((name === "lamp")) {
      g = grass(rng);
      if ((frame === 0)) {
        disc(g, 7.5, 3, 4.5, mix($get(GRASS, 0), "#fff0a0", 0.35));
      }
      rect(g, 7, 5, 8, 15, "#4a3a2a");
      rect(g, 5, 1, 10, 5, "#4a3a2a");
      rect(g, 6, 2, 9, 4, ((frame === 0) ? "#fff0a0" : "#f0c060"));
      return g;
    }
    if ((name === "sign_n")) {
      g = grass(rng);
      rect(g, 7, 7, 8, 15, "#7a5030");
      rect(g, 1, 2, 14, 7, "#a07040");
      rect(g, 2, 3, 13, 3, "#5a3a20");
      rect(g, 2, 5, 10, 5, "#5a3a20");
      return g;
    }
    if ((name === "fountain")) {
      g = draw_terrain("cobble");
      disc(g, 7.5, 7.5, 7, "#a0a098");
      disc(g, 7.5, 7.5, 5.5, "#3a80c8");
      disc(g, 7.5, 7.5, 1.5, "#d0d0c8");
      disc(g, 7.5, ((frame === 0) ? 4 : 3), 1.5, "#c0e8ff");
      return g;
    }
    if ((name === "floor")) {
      return planks(rng, "#c09060", "#9a7048");
    }
    if ((name === "boards")) {
      return $K(planks, null, [rng, "#a07850", "#7a5838"], {vertical: true, width: 5});
    }
    if ((name === "rug")) {
      g = grid_of("#8a4a6a");
      speckle(g, rng, ["#93527a", "#80425e"], 0.3);
      for (let $48 = 0, $48e = 16; $48 < $48e; $48 += 1) {
        i = $48;
        {
          const $49 = "#a0607e";
          $set($get(g, i), i, $49);
          $set($get(g, i), (15 - i), $49);
        }
      }
      return g;
    }
    if ((name === "tile")) {
      g = grid_of("#f0f0ec");
      for (let $50 = 0, $50e = 16; $50 < $50e; $50 += 1) {
        y = $50;
        for (let $51 = 0, $51e = 16; $51 < $51e; $51 += 1) {
          x = $51;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#a0d0b0");
          }
        }
      }
      return g;
    }
    if ((name === "stage")) {
      g = planks(rng, "#8a5030", "#6a3a20");
      rect(g, 0, 0, 15, 1, "#a02040");
      return g;
    }
    if ((name === "wall")) {
      g = grid_of("#f0e8d0");
      rect(g, 0, 10, 15, 15, "#b08860");
      rect(g, 0, 10, 15, 10, "#8a6440");
      for (let $52 = 2, $52e = 16; $52 < $52e; $52 += 5) {
        x = $52;
        {
          const $53 = "#e0a0b0";
          $set($get(g, 4), x, $53);
          $set($get(g, 5), ((x < 15) ? (x + 1) : x), $53);
        }
      }
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng);
    }
    if ((name === "toys")) {
      g = grid_of("#6a4428");
      for (const $54 of [1, 6, 11]) {
        shelf = $54;
        for (let $55 = 1, $55e = 14; $55 < $55e; $55 += 4) {
          x = $55;
          c = rng.choice(["#e04040", "#4080e0", "#f0d040", "#40c040", "#f080d0"]);
          disc(g, (x + 1.5), (shelf + 2), 1.6, c);
        }
        rect(g, 0, (shelf + 4), 15, (shelf + 4), "#3a2414");
      }
      return g;
    }
    if ((name === "rack")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 1, 3, 14, 3, "#8a8a8a");
      for (let $56 = 2, $56e = 14; $56 < $56e; $56 += 3) {
        x = $56;
        c = rng.choice(["#f070b0", "#40c0e0", "#f0e040", "#40c040", "#e04040", "#a060e0"]);
        rect(g, x, 4, (x + 1), 13, c);
      }
      return g;
    }
    if ((name === "counter")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 0, 8, 15, 15, "#8a5a30");
      rect(g, 0, 8, 15, 9, "#e8d0a0");
      return g;
    }
    if ((name === "bed")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 2, 1, 13, 15, "#6a4a2a");
      rect(g, 3, 2, 12, 14, "#f0f0f0");
      rect(g, 4, 3, 11, 5, "#ffffff");
      rect(g, 3, 8, 12, 14, "#e080a0");
      rect(g, 3, 8, 12, 8, "#f0a0c0");
      return g;
    }
    if ((name === "table")) {
      g = planks(rng, "#c09060", "#9a7048");
      disc(g, 7.5, 7.5, 5.5, "#8a5a30");
      disc(g, 7.5, 7.5, 4.5, "#f0f0f0");
      rect(g, 6, 6, 9, 9, "#f0a0c0");
      return g;
    }
    if ((name === "desk")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 2, 4, 13, 10, "#8a6a40");
      rect(g, 2, 4, 13, 4, "#6a4a28");
      rect(g, 4, 6, 8, 8, "#f0e8c8");
      return g;
    }
    if ((name === "case")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 1, 2, 14, 13, "#8a6a40");
      rect(g, 2, 3, 13, 12, "#c0e8f0");
      disc(g, 5, 8, 1.5, "#f080b0");
      disc(g, 10, 8, 1.5, "#f0d040");
      return g;
    }
    if ((name === "oven")) {
      g = stone_blocks(rng, "#a05a40", "#6a3a28", 4, 3);
      rect(g, 3, 6, 12, 13, "#2a1a10");
      if ((frame === 0)) {
        rect(g, 4, 10, 11, 12, "#f08030");
      } else {
        rect(g, 4, 11, 11, 12, "#f0c040");
      }
      return g;
    }
    if ((name === "fireplace")) {
      g = stone_blocks(rng, "#8a8478", "#5a5448", 4, 3);
      rect(g, 3, 5, 12, 15, "#1a1410");
      disc(g, 7.5, (13 - frame), 3, "#f08030");
      disc(g, 7.5, 13, 1.5, "#f0e040");
      return g;
    }
    if ((name === "barrel")) {
      g = planks(rng, "#c09060", "#9a7048");
      disc(g, 7.5, 7.5, 6, "#8a5a30");
      disc(g, 7.5, 7.5, 4.5, "#a87040");
      rect(g, 2, 7, 13, 7, "#5a5a5a");
      return g;
    }
    if ((name === "plant")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 5, 10, 10, 15, "#c05a30");
      disc(g, 7.5, 6, 4.5, "#3a9a3a", rng, 0.6);
      {
        const $57 = "#f05080";
        $set($get(g, 4), 6, $57);
        $set($get(g, 6), 9, $57);
      }
      return g;
    }
    if ((name === "scope")) {
      g = planks(rng, "#c09060", "#9a7048");
      for (let $58 = 0, $58e = 9; $58 < $58e; $58 += 1) {
        i = $58;
        rect(g, (3 + i), (10 - i), (4 + i), (11 - i), "#c0a040");
      }
      rect(g, 6, 11, 6, 15, "#4a3a2a");
      rect(g, 9, 11, 9, 15, "#4a3a2a");
      return g;
    }
    if ((name === "lantern_dark" || name === "lantern_lit")) {
      g = planks(rng, "#8a5030", "#6a3a20");
      lit = (name === "lantern_lit");
      if ($T(lit)) {
        disc(g, 7.5, 7.5, 7, ((frame === 0) ? "#fff0a0" : "#ffe080"));
      }
      rect(g, 4, 2, 11, 3, "#c0a040");
      rect(g, 4, 12, 11, 13, "#c0a040");
      rect(g, 5, 4, 10, 11, ($T(lit) ? "#fff8d0" : "#5a5a6a"));
      for (const $59 of [4, 11]) {
        x = $59;
        rect(g, x, 3, x, 12, "#c0a040");
      }
      disc(g, 7.5, 7.5, 1.5, ($T(lit) ? "#f060a0" : "#3a3a4a"));
      return g;
    }
    if ((name === "window")) {
      g = grid_of("#f0e8d0");
      rect(g, 2, 1, 13, 9, "#6a4a2a");
      rect(g, 3, 2, 12, 8, "#a0d8f0");
      rect(g, 7, 2, 8, 8, "#6a4a2a");
      rect(g, 0, 10, 15, 15, "#b08860");
      return g;
    }
    if ((name === "exit")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 3, 2, 12, 13, "#3a8a4a");
      rect(g, 4, 3, 11, 12, "#4aaa5a");
      return g;
    }
    if ((name === "hatch")) {
      g = planks(rng, "#c09060", "#9a7048");
      rect(g, 2, 2, 13, 13, "#5a3a20");
      for (let $60 = 3, $60e = 13; $60 < $60e; $60 += 3) {
        y = $60;
        rect(g, 4, y, 11, y, "#c0a070");
      }
      rect(g, 4, 2, 4, 13, "#c0a070");
      rect(g, 11, 2, 11, 13, "#c0a070");
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#3a3a40");
      for (let $61 = 0, $61e = 5; $61 < $61e; $61 += 1) {
        i = $61;
        y = (1 + (i * 3));
        c = shade("#c8c0b0", ((name === "stairs_down") ? (1.0 - (i * 0.16)) : (0.4 + (i * 0.16))));
        rect(g, 2, y, 13, (y + 1), c);
      }
      return g;
    }
    if ((name === "dwall_mine")) {
      g = grid_of("#5a4a3a");
      for (let $62 = 0, $62e = 6; $62 < $62e; $62 += 1) {
        _ = $62;
        disc(g, rng.uniform(1, 14), rng.uniform(1, 14), rng.uniform(1.5, 3), rng.choice(["#6a5a48", "#4a3c2e"]));
      }
      if ((rng.random() < 1)) {
        $set($get(g, rng.randrange(16)), rng.randrange(16), "#40d0f0");
      }
      rect(g, 0, 0, 15, 1, "#7a5030");
      return g;
    }
    if ((name === "dfloor_mine")) {
      g = grid_of("#7a6a58");
      speckle(g, rng, ["#86765e", "#6a5a48"], 0.3);
      return g;
    }
    if ((name === "dwall_wood")) {
      g = grid_of("#1e3a1e");
      for (const $63 of [2, 7, 12]) {
        x = $63;
        rect(g, x, 0, (x + 2), 15, "#4a3420");
      }
      speckle(g, rng, ["#2e5a2a", "#3a6a30"], 0.25);
      return g;
    }
    if ((name === "dfloor_wood")) {
      g = grid_of("#4a6a3a");
      speckle(g, rng, ["#5a7a40", "#3e5a30", "#7a5a30"], 0.3);
      return g;
    }
    if ((name === "dwall_cloud")) {
      return cloud_tile(rng, "#c8d8f0");
    }
    if ((name === "dfloor_cloud")) {
      g = grid_of("#f4f8ff");
      speckle(g, rng, ["#e8f0ff", "#ffffff"], 0.3);
      return g;
    }
    if ((name === "dwall_lake")) {
      g = stone_blocks(rng, "#4a6a6a", "#2e4848", 5, 4);
      speckle(g, rng, ["#3a7a5a"], 0.1);
      return g;
    }
    if ((name === "dfloor_lake")) {
      g = grid_of("#7a8a80");
      speckle(g, rng, ["#86968a", "#6a7a70", "#5a8a7a"], 0.3);
      return g;
    }
    if ((name === "dwall_attic")) {
      g = $K(planks, null, [rng, "#8a6040", "#5a3c24"], {vertical: true, width: 4});
      rect(g, 0, 7, 15, 8, "#5a3c24");
      return g;
    }
    if ((name === "dfloor_attic")) {
      return $K(planks, null, [rng, "#b08860", "#8a6440"], {width: 4});
    }
    if ((name === "dwall_ruins")) {
      g = stone_blocks(rng, "#7a7a80", "#4a4a50");
      speckle(g, rng, ["#4a7a3a"], 0.06);
      return g;
    }
    if ((name === "dfloor_ruins")) {
      g = stone_blocks(rng, "#6a6a6e", "#55555a", 8, 8);
      return g;
    }
    if ((name === "thorns")) {
      g = grid_of("#4a6a3a");
      for (let $64 = 0, $64e = 6; $64 < $64e; $64 += 1) {
        _ = $64;
        { const $65 = rng.randrange(1, 14), $66 = rng.randrange(1, 14);
          x = $65;
          y = $66;
        }
        for (const $67 of [[0, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
          const $68 = $u($67);
          dx = $68[0];
          dy = $68[1];
          if (((($69) => (0 <= $69) && ($69 < 16))($add(x, dx)) && (($70) => (0 <= $70) && ($70 < 16))($add(y, dy)))) {
            $set($get(g, $add(y, dy)), $add(x, dx), (($T(dx) || $T(dy)) ? "#2e4a20" : "#c03040"));
          }
        }
      }
      return g;
    }
    if ((name === "gap")) {
      g = grid_of("#8ac0f0");
      disc(g, 7.5, 7.5, 8, "#a0d0f8", rng, 1.0);
      if ($T(frame)) {
        disc(g, 4, 10, 1.5, "#ffffff");
      } else {
        disc(g, 11, 5, 1.5, "#ffffff");
      }
      return g;
    }
    if ((name === "deep")) {
      g = grid_of("#2a5a90");
      for (let $71 = 2, $71e = 16; $71 < $71e; $71 += 4) {
        y = $71;
        x0 = $mod($add($mul(y, 5), $mul(frame, 3)), 16);
        for (let $72 = 0, $72e = 3; $72 < $72e; $72 += 1) {
          k = $72;
          $set($get(g, y), $modn((x0 + k), 16), "#5a90c8");
        }
      }
      return g;
    }
    if ((name === "spring")) {
      g = $K(planks, null, [rng, "#b08860", "#8a6440"], {width: 4});
      for (let $73 = 0, $73e = 4; $73 < $73e; $73 += 1) {
        i = $73;
        y = ((4 + (i * 2)) + frame);
        rect(g, 4, y, 11, y, "#c0c0c8");
      }
      rect(g, 3, (3 + frame), 12, (3 + frame), "#e04040");
      return g;
    }
    if ((name === "mist")) {
      g = grid_of("#6a6a6e");
      for (let $74 = 0, $74e = 5; $74 < $74e; $74 += 1) {
        _ = $74;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(2, 4), ($T(frame) ? "#9a9aa4" : "#8a8a94"), rng, 0.8);
      }
      return g;
    }
    if ((name === "rubble")) {
      g = grid_of("#7a6a58");
      for (let $75 = 0, $75e = 5; $75 < $75e; $75 += 1) {
        _ = $75;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(1, 2.2), rng.choice(["#9a8a78", "#5a4a3a"]));
      }
      return g;
    }
    if ((name === "mud")) {
      g = grid_of("#5a4a30");
      speckle(g, rng, ["#6a5a3a", "#4a3a24"], 0.4);
      disc(g, ($T(frame) ? 5 : 10), ($T(frame) ? 6 : 9), 1.2, "#7a6a48");
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#5a5a60");
      rect(g, 1, 1, 14, 15, "#6a4428");
      rect(g, 2, 2, 13, 15, "#8a5a34");
      for (let $76 = 4, $76e = 13; $76 < $76e; $76 += 3) {
        x = $76;
        rect(g, x, 2, x, 15, "#5a3a20");
      }
      rect(g, 2, 6, 13, 6, "#4a4a4a");
      rect(g, 2, 11, 13, 11, "#4a4a4a");
      rect(g, 10, 8, 11, 9, "#f0d040");
      return g;
    }
    if ((name === "crate")) {
      g = grid_of("#4a4a48");
      rect(g, 2, 4, 13, 13, "#a06a3a");
      rect(g, 2, 4, 13, 7, "#c08048");
      rect(g, 2, 7, 13, 7, "#5a3a20");
      rect(g, 7, 6, 8, 9, "#f0d040");
      return g;
    }
    if ((name === "crate_open")) {
      g = grid_of("#4a4a48");
      rect(g, 2, 2, 13, 5, "#c08048");
      rect(g, 2, 7, 13, 13, "#a06a3a");
      rect(g, 3, 8, 12, 12, "#5a3a20");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  THEME_NAMES = ["mine", "wood", "cloud", "lake", "attic", "ruins"];
  $M.THEME_NAMES = THEME_NAMES;
  TERRAIN = $add($add($add(["grass", "meadow", "flowers", "path", "cobble", "field", "hill", "sand", "water", "brook", "bridge", "dock", "tree", "orchard", "pine", "forest", "hedge", "fence", "rock", "reeds", "haybale", "well", "cottage", "cottage2", "cottage3", "timber", "stonewall", "hall", "tower", "belltower", "ruin", "door", "mineshaft", "woodpath", "cloudstair", "boathouse", "keepgate", "lamp", "sign_n", "fountain", "floor", "boards", "rug", "tile", "stage", "wall", "shelf", "toys", "rack", "counter", "bed", "table", "desk", "case", "oven", "fireplace", "barrel", "plant", "scope", "lantern_dark", "lantern_lit", "window", "exit", "hatch", "stairs_down", "stairs_up"], (($77) => {
    const $r = [];
    let t;
    for (const $78 of $77) {
      t = $78;
      $r.push(("dwall_" + t));
    }
    return $r;
  })(THEME_NAMES)), (($79) => {
    const $r = [];
    let t;
    for (const $80 of $79) {
      t = $80;
      $r.push(("dfloor_" + t));
    }
    return $r;
  })(THEME_NAMES)), ["thorns", "gap", "deep", "spring", "mist", "rubble", "mud", "gate", "crate", "crate_open"]);
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["water", "brook", "lamp", "fountain", "cloudstair", "oven", "fireplace", "lantern_lit", "gap", "deep", "spring", "mist", "mud"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px;
    tiles = $d([]);
    for (const $81 of TERRAIN) {
      name = $81;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $82 of PEOPLE.items()) {
      const $83 = $u($82);
      name = $83[0];
      const $84 = $u($83[1]);
      shape = $84[0];
      pal = $84[1];
      $set(sprites, name, art_pixels(pal, $get(PONY_SHAPES, shape)));
    }
    for (const $85 of ART.items()) {
      const $86 = $u($85);
      name = $86[0];
      const $87 = $u($86[1]);
      pal = $87[0];
      rows = $87[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "bolt", "pie", "ball", "confetti"]), FLOOR_ITEMS);
    for (const $88 of sprites.items()) {
      const $89 = $u($88);
      name = $89[0];
      px = $89[1];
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
  { const $90 = 80, $91 = 60;
    CITY_W = $90;
    CITY_H = $91;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  LANE_X = [12, 22, 32, 42, 52];
  $M.LANE_X = LANE_X;
  LANE_Y = [12, 20, 28, 36, 44];
  $M.LANE_Y = LANE_Y;
  SQUARE = [23, 21, 41, 27];
  $M.SQUARE = SQUARE;
  HALL = [23, 13, 41, 19];
  $M.HALL = HALL;
  TOWER = [46, 1, 50, 5];
  $M.TOWER = TOWER;
  FARM = [24, 46, 30, 49];
  $M.FARM = FARM;
  ORCHARD = [13, 46, 22, 57];
  $M.ORCHARD = ORCHARD;
  KEEP = [66, 30, 76, 38];
  $M.KEEP = KEEP;
  LAKE = [62, 51, 10, 7];
  $M.LAKE = LAKE;
  MINE = [22, 3];
  $M.MINE = MINE;
  WOODPATH = [6, 28];
  $M.WOODPATH = WOODPATH;
  CLOUDSTAIR = [70, 5];
  $M.CLOUDSTAIR = CLOUDSTAIR;
  BOATHOUSE = [52, 50];
  $M.BOATHOUSE = BOATHOUSE;
  KEEPGATE = [71, 30];
  $M.KEEPGATE = KEEPGATE;
  SITES = $d(["bakery", ["the Sugarloaf Bakery", "bakery", [0, 0, "L"], "cottage2"], "teahouse", ["the Daisy Tea Room", "teahouse", [0, 0, "R"], "cottage"], "library", ["the Inkwell Library", "library", [3, 0, null], "timber"], "general", ["Bramble's General Store", "general", [0, 1, "L"], "timber"], "post", ["the Post Office", "post", [0, 1, "R"], "cottage3"], "townhall", ["the Town Hall", "townhall", [3, 1, null], "stonewall"], "boutique", ["Ribbon & Bow", "boutique", [0, 2, "L"], "cottage3"], "healer", ["the Healer's Cottage", "healer", [0, 2, "R"], "cottage"], "toyshop", ["Tock's Toy Shop", "toyshop", [1, 2, "L"], "cottage2"], "inn", ["the Haystack Inn", "inn", [1, 2, "R"], "cottage"], "school", ["the Schoolhouse", "school", [2, 2, null], "cottage2"], "home", ["your cottage", "home", [1, 3, "L"], "cottage"]]);
  $M.SITES = SITES;
  BIG_SITES = $d(["hall", ["the Lantern Hall", "hall", [32, 19]], "startower", ["the Star Tower", "startower", [48, 5]], "farmhouse", ["the farmhouse at Pippin Orchard", "farmhouse", [27, 49]]]);
  $M.BIG_SITES = BIG_SITES;
  GREEN = [3, 3];
  $M.GREEN = GREEN;
  EDGE_ROADS = $d(["n", "The north road climbs over the mountains to the city of Silverspire, three days away.", "s", "The south road runs down through the farmlands to the sea.", "e", "The east road winds into the hills, towards the Sunrise Coast.", "w", "The Hollow Wood goes on, west, for ever and ever."]);
  $M.EDGE_ROADS = EDGE_ROADS;
  block_rect = (i, j, half = null) => {
    let x0, x1, y0, y1;
    { const $92 = ($get(LANE_X, i) + 1), $93 = ($get(LANE_X, (i + 1)) - 1);
      x0 = $92;
      x1 = $93;
    }
    { const $94 = ($get(LANE_Y, j) + 1), $95 = ($get(LANE_Y, (j + 1)) - 1);
      y0 = $94;
      y1 = $95;
    }
    if ((half === "L")) {
      x1 = (x0 + 3);
    } else if ((half === "R")) {
      x0 = (x0 + 5);
    }
    return [x0, y0, x1, y1];
  };
  $M.block_rect = block_rect;
  brook = (y) => {
    return (60 + $b.round((1.5 * math.sin((y / 6.0)))));
  };
  $M.brook = brook;
  in_lake = (x, y, pad = 0.0) => {
    let cx, cy, rx, ry;
    {
      const $96 = LAKE;
      const $97 = $u($96);
      cx = $97[0];
      cy = $97[1];
      rx = $97[2];
      ry = $97[3];
    }
    return ((Math.pow(($sub(x, cx) / $add(rx, pad)), 2) + Math.pow(($sub(y, cy) / $add(ry, pad)), 2)) <= 1);
  };
  $M.in_lake = in_lake;
  district = (x, y) => {
    if ((x < 8)) {
      return "the Hollow Wood";
    }
    if ($T(in_lake(x, y, 1.5))) {
      return "Lily Lake";
    }
    if ((($le($get(KEEP, 0), x) && $le(x, $get(KEEP, 2))) && ($le($get(KEEP, 1), y) && $le(y, $get(KEEP, 3))))) {
      return "Thornwall Keep";
    }
    if ((y < 11)) {
      if (((($get(TOWER, 0) - 3) <= x) && (x <= ($get(TOWER, 2) + 3)))) {
        return "the Star Tower knoll";
      }
      return ((x < 58) ? "Pebble Hill" : "the north-east hills");
    }
    if (((Math.abs(($sub(x, brook(y)) - 0.5)) <= 1.5) && (y < 45))) {
      return "Willowbrook";
    }
    if ((x > 58)) {
      return "the east meadows";
    }
    if ((y > 45)) {
      return "Pippin Orchard";
    }
    if ((($le($get(SQUARE, 0), x) && $le(x, $get(SQUARE, 2))) && ($le($get(SQUARE, 1), y) && $le(y, $get(SQUARE, 3))))) {
      return "the Town Square";
    }
    if ((x < 12)) {
      return "the edge of the Hollow Wood";
    }
    return ((y < 28) ? "the High Street" : "Bramble Lane");
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, y, x, area, used, blocks, i, j, x0, y0, x1, y1, sid, name, kind, half, look, door, hy, r, edge, hx, cells;
    rng = random.Random("clovervale");
    { const $98 = CITY_W, $99 = CITY_H;
      W = $98;
      H = $99;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $101 = 0, $101e = H; $101 < $101e; $101 += 1) {
        _ = $101;
        $r.push($mul(["grass"], W));
      }
      return $r;
    })();
    for (let $102 = 0, $102e = H; $102 < $102e; $102 += 1) {
      y = $102;
      for (let $103 = 0, $103e = W; $103 < $103e; $103 += 1) {
        x = $103;
        r = rng.random();
        if ((x < 7)) {
          $set($get(g, y), x, "forest");
        } else if ((x < 11)) {
          $set($get(g, y), x, ((r < 0.35) ? "tree" : ((r < 0.5) ? "pine" : "grass")));
        } else if ((y < 10)) {
          $set($get(g, y), x, ((r < 0.06) ? "rock" : ((r < 0.1) ? "pine" : "hill")));
        } else if ((r < 0.12)) {
          $set($get(g, y), x, "meadow");
        }
      }
    }
    for (let $104 = 0, $104e = H; $104 < $104e; $104 += 1) {
      y = $104;
      if ((y > 44)) {
        break;
      }
      for (const $105 of [brook(y), (brook(y) + 1)]) {
        x = $105;
        $set($get(g, y), x, "brook");
      }
      if ((($get($get(g, y), (brook(y) + 2)) === "grass") && (rng.random() < 0.3))) {
        $set($get(g, y), (brook(y) + 2), "reeds");
      }
    }
    for (let $106 = 0, $106e = H; $106 < $106e; $106 += 1) {
      y = $106;
      for (let $107 = 0, $107e = W; $107 < $107e; $107 += 1) {
        x = $107;
        if ($T(in_lake(x, y))) {
          $set($get(g, y), x, "water");
        } else if (($T(in_lake(x, y, 1.3)) && !$in($get($get(g, y), x), ["brook"]))) {
          $set($get(g, y), x, "sand");
        }
      }
    }
    for (const $108 of LANE_Y) {
      y = $108;
      for (let $109 = $get(LANE_X, 0), $109e = ($get(LANE_X, -1) + 1); $109 < $109e; $109 += 1) {
        x = $109;
        $set($get(g, y), x, "path");
      }
    }
    for (const $110 of LANE_X) {
      x = $110;
      for (let $111 = $get(LANE_Y, 0), $111e = ($get(LANE_Y, -1) + 1); $111 < $111e; $111 += 1) {
        y = $111;
        $set($get(g, y), x, "path");
      }
    }
    for (const $112 of [$get(LANE_Y, 0), $get(LANE_Y, 2)]) {
      y = $112;
      for (let $113 = $get(LANE_X, -1), $113e = ($eq(y, $get(LANE_Y, 0)) ? W : 77); $113 < $113e; $113 += 1) {
        x = $113;
        $set($get(g, y), x, (($get($get(g, y), x) === "brook") ? "bridge" : "path"));
      }
    }
    for (let $114 = $get(WOODPATH, 0), $114e = $get(LANE_X, 0); $114 < $114e; $114 += 1) {
      x = $114;
      $set($get(g, $get(WOODPATH, 1)), x, "path");
    }
    for (let $115 = 0, $115e = $get(LANE_Y, 0); $115 < $115e; $115 += 1) {
      y = $115;
      $set($get(g, y), 42, "path");
    }
    for (let $116 = $get(LANE_Y, -1), $116e = H; $116 < $116e; $116 += 1) {
      y = $116;
      $set($get(g, y), 32, "path");
    }
    for (let $117 = ($get(MINE, 1) + 1), $117e = $get(LANE_Y, 0); $117 < $117e; $117 += 1) {
      y = $117;
      $set($get(g, y), $get(MINE, 0), "path");
    }
    for (let $118 = ($get(TOWER, 3) + 1), $118e = $get(LANE_Y, 0); $118 < $118e; $118 += 1) {
      y = $118;
      $set($get(g, y), 48, "path");
    }
    for (let $119 = ($get(CLOUDSTAIR, 1) + 1), $119e = $get(LANE_Y, 0); $119 < $119e; $119 += 1) {
      y = $119;
      $set($get(g, y), $get(CLOUDSTAIR, 0), "path");
    }
    for (let $120 = $get(LANE_Y, -1), $120e = $get(BOATHOUSE, 1); $120 < $120e; $120 += 1) {
      y = $120;
      $set($get(g, y), $get(BOATHOUSE, 0), "path");
    }
    for (let $121 = ($get(LANE_Y, 2) + 1), $121e = $get(KEEPGATE, 1); $121 < $121e; $121 += 1) {
      y = $121;
      $set($get(g, y), $get(KEEPGATE, 0), "path");
    }
    for (let $122 = ($get(FARM, 0) + 3), $122e = 33; $122 < $122e; $122 += 1) {
      x = $122;
      $set($get(g, ($get(FARM, 3) + 2)), x, "path");
    }
    for (let $123 = ($get(FARM, 3) + 1), $123e = ($get(FARM, 3) + 3); $123 < $123e; $123 += 1) {
      y = $123;
      $set($get(g, y), 27, "path");
    }
    area = $K(Area, null, ["city", ["city"], g, "Clover Vale"], {edge: "grass"});
    used = new $S();
    blocks = (() => {
      const $r = [];
      let i, j;
      for (let $125 = 0, $125e = 4; $125 < $125e; $125 += 1) {
        i = $125;
        for (let $126 = 0, $126e = 4; $126 < $126e; $126 += 1) {
          j = $126;
          $r.push([i, j]);
        }
      }
      return $r;
    })();
    for (const $127 of blocks) {
      const $128 = $u($127);
      i = $128[0];
      j = $128[1];
      {
        const $129 = block_rect(i, j);
        const $130 = $u($129);
        x0 = $130[0];
        y0 = $130[1];
        x1 = $130[2];
        y1 = $130[3];
      }
      $set($get(g, y0), x0, "lamp");
    }
    {
      const $131 = SQUARE;
      const $132 = $u($131);
      x0 = $132[0];
      y0 = $132[1];
      x1 = $132[2];
      y1 = $132[3];
    }
    for (let $133 = y0, $133e = (y1 + 1); $133 < $133e; $133 += 1) {
      y = $133;
      for (let $134 = x0, $134e = (x1 + 1); $134 < $134e; $134 += 1) {
        x = $134;
        $set($get(g, y), x, "cobble");
        used.add([x, y]);
      }
    }
    $set($get(g, 24), 27, "well");
    $set($get(g, 24), 37, "fountain");
    $set(area.labels, [37, 24], "the fountain in the Town Square");
    $set(area.labels, [27, 24], "the wishing well");
    for (const $135 of [[23, 21], [41, 21], [23, 27], [41, 27]]) {
      const $136 = $u($135);
      x = $136[0];
      y = $136[1];
      $set($get(g, y), x, "lamp");
    }
    {
      const $137 = HALL;
      const $138 = $u($137);
      x0 = $138[0];
      y0 = $138[1];
      x1 = $138[2];
      y1 = $138[3];
    }
    for (let $139 = y0, $139e = (y1 + 1); $139 < $139e; $139 += 1) {
      y = $139;
      for (let $140 = x0, $140e = (x1 + 1); $140 < $140e; $140 += 1) {
        x = $140;
        $set($get(g, y), x, "hall");
        used.add([x, y]);
      }
    }
    $set($get(g, y0), 32, "belltower");
    {
      const $141 = TOWER;
      const $142 = $u($141);
      x0 = $142[0];
      y0 = $142[1];
      x1 = $142[2];
      y1 = $142[3];
    }
    for (let $143 = y0, $143e = (y1 + 1); $143 < $143e; $143 += 1) {
      y = $143;
      for (let $144 = x0, $144e = (x1 + 1); $144 < $144e; $144 += 1) {
        x = $144;
        $set($get(g, y), x, "tower");
      }
    }
    {
      const $145 = FARM;
      const $146 = $u($145);
      x0 = $146[0];
      y0 = $146[1];
      x1 = $146[2];
      y1 = $146[3];
    }
    for (let $147 = y0, $147e = (y1 + 1); $147 < $147e; $147 += 1) {
      y = $147;
      for (let $148 = x0, $148e = (x1 + 1); $148 < $148e; $148 += 1) {
        x = $148;
        $set($get(g, y), x, "cottage2");
      }
    }
    {
      const $149 = ORCHARD;
      const $150 = $u($149);
      x0 = $150[0];
      y0 = $150[1];
      x1 = $150[2];
      y1 = $150[3];
    }
    for (let $151 = y0, $151e = (y1 + 1); $151 < $151e; $151 += 1) {
      y = $151;
      for (let $152 = x0, $152e = (x1 + 1); $152 < $152e; $152 += 1) {
        x = $152;
        $set($get(g, y), x, (($T($mod(x, 2)) && $T($mod(y, 2))) ? "orchard" : "grass"));
      }
    }
    for (let $153 = 46, $153e = 57; $153 < $153e; $153 += 1) {
      y = $153;
      for (let $154 = 34, $154e = 48; $154 < $154e; $154 += 1) {
        x = $154;
        $set($get(g, y), x, ((rng.random() < 0.04) ? "haybale" : "field"));
      }
    }
    {
      const $155 = KEEP;
      const $156 = $u($155);
      x0 = $156[0];
      y0 = $156[1];
      x1 = $156[2];
      y1 = $156[3];
    }
    for (let $157 = y0, $157e = (y1 + 1); $157 < $157e; $157 += 1) {
      y = $157;
      for (let $158 = x0, $158e = (x1 + 1); $158 < $158e; $158 += 1) {
        x = $158;
        edge = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
        $set($get(g, y), x, ($T(edge) ? ((rng.random() < 0.7) ? "stonewall" : "ruin") : ((rng.random() < 0.3) ? "ruin" : "hill")));
      }
    }
    for (const $159 of SITES.items()) {
      const $160 = $u($159);
      sid = $160[0];
      const $161 = $u($160[1]);
      name = $161[0];
      kind = $161[1];
      const $162 = $u($161[2]);
      i = $162[0];
      j = $162[1];
      half = $162[2];
      look = $161[3];
      {
        const $163 = block_rect(i, j, half);
        const $164 = $u($163);
        x0 = $164[0];
        y0 = $164[1];
        x1 = $164[2];
        y1 = $164[3];
      }
      for (let $165 = (y0 + 1), $165e = (y1 + 1); $165 < $165e; $165 += 1) {
        y = $165;
        for (let $166 = x0, $166e = (x1 + 1); $166 < $166e; $166 += 1) {
          x = $166;
          $set($get(g, y), x, look);
        }
      }
      door = [Math.floor(($add(x0, x1) + 1) / 2), y1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
      for (let $167 = y0, $167e = (y1 + 1); $167 < $167e; $167 += 1) {
        y = $167;
        for (let $168 = x0, $168e = (x1 + 1); $168 < $168e; $168 += 1) {
          x = $168;
          used.add([x, y]);
        }
      }
    }
    for (const $169 of BIG_SITES.items()) {
      const $170 = $u($169);
      sid = $170[0];
      const $171 = $u($170[1]);
      name = $171[0];
      kind = $171[1];
      door = $171[2];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
    }
    {
      const $172 = block_rect(...GREEN);
      const $173 = $u($172);
      x0 = $173[0];
      y0 = $173[1];
      x1 = $173[2];
      y1 = $173[3];
    }
    for (let $174 = y0, $174e = (y1 + 1); $174 < $174e; $174 += 1) {
      y = $174;
      for (let $175 = x0, $175e = (x1 + 1); $175 < $175e; $175 += 1) {
        x = $175;
        edge = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
        $set($get(g, y), x, (($T(edge) && ($mod($add(x, y), 3) === 0)) ? "tree" : (($mod($add($mul(x, 7), $mul(y, 3)), 5) === 0) ? "flowers" : "meadow")));
        used.add([x, y]);
      }
    }
    $set(area.labels, [Math.floor($add(x0, x1) / 2), Math.floor($add(y0, y1) / 2)], "the Clover Green");
    for (const $176 of blocks) {
      const $177 = $u($176);
      i = $177[0];
      j = $177[1];
      {
        const $178 = block_rect(i, j);
        const $179 = $u($178);
        x0 = $179[0];
        y0 = $179[1];
        x1 = $179[2];
        y1 = $179[3];
      }
      for (let $180 = y0, $180e = (y1 + 1); $180 < $180e; $180 += 1) {
        y = $180;
        for (let $181 = x0, $181e = (x1 + 1); $181 < $181e; $181 += 1) {
          x = $181;
          if (($in([x, y], used) || ($get($get(g, y), x) === "lamp"))) {
            continue;
          }
          r = rng.random();
          $set($get(g, y), x, ((r < 0.08) ? "tree" : ((r < 0.12) ? "flowers" : "grass")));
        }
      }
      for (let $182 = (y0 + 1), $182e = y1; $182 < $182e; $182 += 3) {
        hy = $182;
        for (let $183 = x0, $183e = (x1 - 1); $183 < $183e; $183 += 4) {
          hx = $183;
          if ((rng.random() > 0.85)) {
            continue;
          }
          cells = (($184) => {
            const $r = [];
            let y, x;
            for (const $185 of $184) {
              y = $185;
              for (const $186 of [hx, (hx + 1), (hx + 2)]) {
                x = $186;
                if (!(($le(y, y1) && $le(x, x1)))) continue;
                $r.push([x, y]);
              }
            }
            return $r;
          })([hy, (hy + 1)]);
          if ((($187) => {
            let c;
            for (const $188 of $187) {
              c = $188;
              if (($in(c, used) || ($get($get(g, $get(c, 1)), $get(c, 0)) === "lamp"))) return true;
            }
            return false;
          })(cells)) {
            continue;
          }
          look = rng.choice(["cottage", "cottage2", "cottage3"]);
          for (const $189 of cells) {
            const $190 = $u($189);
            x = $190[0];
            y = $190[1];
            $set($get(g, y), x, look);
          }
        }
      }
    }
    {
      const $191 = "sign_n";
      $set($get(g, 0), 42, $191);
      $set($get(g, (H - 1)), 32, $191);
      $set($get(g, $get(LANE_Y, 0)), (W - 1), $191);
    }
    area.signs = $d([[42, 0], "n", [32, (H - 1)], "s", [(W - 1), $get(LANE_Y, 0)], "e"]);
    $set($get(g, $get(MINE, 1)), $get(MINE, 0), "mineshaft");
    $set(area.links, MINE, ["lead", "mine"]);
    $set(area.labels, MINE, "the old gem mine");
    $set($get(g, $get(WOODPATH, 1)), $get(WOODPATH, 0), "woodpath");
    $set(area.links, WOODPATH, ["lead", "wood"]);
    $set(area.labels, WOODPATH, "the old trail into the Hollow Wood");
    $set($get(g, $get(BOATHOUSE, 1)), $get(BOATHOUSE, 0), "boathouse");
    $set(area.links, BOATHOUSE, ["lead", "lake"]);
    $set(area.labels, BOATHOUSE, "the boathouse");
    $set($get(g, $get(KEEPGATE, 1)), $get(KEEPGATE, 0), "keepgate");
    $set(area.links, KEEPGATE, ["lead", "ruins"]);
    $set(area.labels, KEEPGATE, "the gate of Thornwall Keep");
    $set($get(g, $get(CLOUDSTAIR, 1)), $get(CLOUDSTAIR, 0), ($in("known:cloud", flags) ? "cloudstair" : "hill"));
    $set(area.links, CLOUDSTAIR, ["lead", "cloud"]);
    $set(area.labels, CLOUDSTAIR, "the cloud stair");
    area.start = [($get(LANE_X, 1) + 2), $get(LANE_Y, 4)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["bakery", ["tile", ["WWWWWWWWW", "WOO.1.OOW", "W.CCCCC.W", "W.......W", "WT.2...TW", "WWWW+WWWW"], $d(["1", "baker", "2", "patron"])], "teahouse", ["rug", ["WWWWWWWWW", "WS..1..PW", "W.CCCCC.W", "WT.T.T.TW", "W.2.....W", "WWWW+WWWW"], $d(["1", "teapony", "2", "patron2"])], "library", ["rug", ["WWWWWWWWWWWWW", "WSSSSS.SSSSSW", "W...........W", "WSSSSS.SSSSSW", "W...........W", "W.T.T.2.CC..W", "W........1..W", "WWWWWW+WWWWWW"], $d(["1", "librarian", "2", "bookkid"])], "general", ["floor", ["WWWWWWWWW", "WSSK1KSSW", "W.CCCCC.W", "WK.....KW", "WWWW+WWWW"], $d(["1", "shopkeeper"])], "post", ["floor", ["WWWWWWWWW", "WS..1..SW", "W.CCCCC.W", "W.......W", "WWWW+WWWW"], $d(["1", "postmaster"])], "townhall", ["rug", ["WWWWWWWWWWWWW", "W..S..1..S..W", "W....DDD....W", "W...........W", "WP.CCC..2..PW", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "mayor", "2", "clerk"])], "boutique", ["rug", ["WWWWWWWWW", "WRR.1.RRW", "W.CCCCC.W", "WR.....RW", "WWWW+WWWW"], $d(["1", "tailor"])], "healer", ["tile", ["WWWWWWWWW", "WB.B.1.SW", "W.......W", "WB.....PW", "WWWW+WWWW"], $d(["1", "nurse"])], "toyshop", ["floor", ["WWWWWWWWW", "WYY.1.YHW", "W.CCCC..W", "WY.....YW", "WWWW+WWWW"], $d(["1", "toymaker"])], "inn", ["floor", ["WWWWWWWWWWWWW", "WB.B.B.WF.1.W", "W......W.CC.W", "WWW.WWWW....W", "W..T.T..2.T.W", "W.3.........W", "WWWWWW+WWWWWW"], $d(["1", "innkeeper", "2", "veteran", "3", "patron3"])], "school", ["floor", ["WWWWWWWWWWWWW", "W...DDDDD...W", "W.....1.....W", "W.D.D.D.D.D.W", "W..2.....3..W", "W.D.D...D.D.W", "WWWWWW+WWWWWW"], $d(["1", "teacher", "2", "schoolkid", "3", "artkid"])], "home", ["floor", ["WWWWWWWWWWWWW", "WB..S.NW.OC.W", "W.....2W....W", "WWW.WWWW.T..W", "W...........W", "W.P..F...P..W", "WWWWWW+WWWWWW"], $d(["2", "sibling"])], "hall", ["floor", ["WWWWWWWWWWWWWWWWW", "W===============W", "W.......L.......W", "W...............W", "W...............W", "W...............W", "W..1.........2..W", "WTTTT.......TTTTW", "WWWWWWWW+WWWWWWWW"], $d(["1", "festival", "2", "musician"])], "startower", ["rug", ["WWWWWWWWWWW", "WSSS.U.SSSW", "W....1....W", "WS.......SW", "WS.T...T.SW", "WWWWW+WWWWW"], $d(["1", "thistlewick"])], "farmhouse", ["floor", ["WWWWWWWWWWW", "WK.OF..B.KW", "W....1....W", "W.T.T..2..W", "W.........W", "WWWWW+WWWWW"], $d(["1", "farmer", "2", "farmkid"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "S", "shelf", "C", "counter", "T", "table", "B", "bed", "X", "case", "D", "desk", "O", "oven", "F", "fireplace", "K", "barrel", "P", "plant", "R", "rack", "Y", "toys", "N", "window", "U", "scope", "=", "stage", "L", "lantern_dark", "H", "hatch", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  HATCH_LEADS = $d(["toyshop", "attic"]);
  $M.HATCH_LEADS = HATCH_LEADS;
  RESEARCH_SITES = $d(["library", 1, "startower", 0]);
  $M.RESEARCH_SITES = RESEARCH_SITES;
  make_interior = (world, sid) => {
    let floor, rows, cast, g, spots, y, row, area, role, x, name, kind, _, line, ch, t;
    if ($in(sid, SITES)) {
      {
        const $192 = $get(SITES, sid);
        const $193 = $u($192);
        name = $193[0];
        kind = $193[1];
        _ = $193[2];
        _ = $193[3];
      }
    } else {
      {
        const $194 = $get(BIG_SITES, sid);
        const $195 = $u($194);
        name = $195[0];
        kind = $195[1];
        _ = $195[2];
      }
    }
    {
      const $196 = $get(ROOMS, kind);
      const $197 = $u($196);
      floor = $197[0];
      rows = $197[1];
      cast = $197[2];
    }
    { const $198 = [], $199 = $d([]);
      g = $198;
      spots = $199;
    }
    { let $200n = 0; for (const $200 of rows) {
      y = $200n++;
      row = $200;
      line = [];
      { let $201n = 0; for (const $201 of row) {
        x = $201n++;
        ch = $201;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    area = $K(Area, null, ["inside", ["bld", sid], g, name], {edge: null});
    area.site = sid;
    { let $202n = 0; for (const $202 of g) {
      y = $202n++;
      row = $202;
      { let $203n = 0; for (const $203 of row) {
        x = $203n++;
        t = $203;
        if ((t === "exit")) {
          area.start = [x, (y - 1)];
        } else if ((t === "hatch")) {
          $set(area.links, [x, y], ["lead", $get(HATCH_LEADS, sid)]);
        }
      } }
    } }
    for (const $204 of spots.items()) {
      const $205 = $u($204);
      role = $205[0];
      const $206 = $u($205[1]);
      x = $206[0];
      y = $206[1];
      if ($in(role, $get(world, "people"))) {
        $n.append(area.mobs, make_person(world, role, x, y));
      }
    }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["thistlewick", ["wizard", "F", "Grandmare", "the wizard of the Star Tower", false], "mayor", ["mayor", null, "Mayor", "the mayor of Clover Vale", false], "clerk", ["clerk", null, "", "the town clerk", false], "librarian", ["librarian", null, "", "the librarian", false], "teacher", ["teacher", null, "", "the schoolteacher", false], "postmaster", ["post", null, "", "the postmaster", false], "baker", ["baker", null, "", "the baker", false], "teapony", ["teapony", null, "", "the owner of the tea room", false], "shopkeeper", ["shopkeep", null, "", "the storekeeper", false], "tailor", ["tailor", null, "", "the dressmaker", false], "nurse", ["nurse", "F", "Nurse", "the healer", false], "toymaker", ["toymaker", "M", "", "the toymaker", false], "innkeeper", ["innkeeper", null, "", "the innkeeper", false], "farmer", ["farmer", null, "", "the orchard farmer", false], "festival", ["festival", null, "", "the chair of the festival committee", false], "musician", ["musician", null, "", "the festival fiddler", false], "foreman", ["foreman", "M", "", "the old foreman of the mine", false], "woodward", ["woodward", null, "", "the warden of the Hollow Wood", false], "captain", ["captain", null, "Captain", "the captain of the weather team", false], "ferry", ["ferry", null, "", "the ferry pony", false], "veteran", ["veteran", null, "", "an old soldier of the Keep guard", false], "seller", ["seller", null, "", "a foal with an apple-juice stand", true], "farmkid", ["farmkid", null, "", "the farmer's youngest", true], "bookkid", ["bookkid", null, "", "a bookish young unicorn", true], "flyerkid", ["flyerkid", null, "", "a young pegasus racer", true], "artkid", ["artkid", null, "", "a young painter", true], "schoolkid", ["schoolkid", null, "", "a pupil at the schoolhouse", true], "sibling", ["sibling", null, "", "your little {sib}", true], "patron", ["patron", null, "", "a foal with a cupcake", true], "patron2", ["patron2", null, "", "a foal with a cup of cocoa", true], "patron3", ["folk7", null, "", "a traveller from over the mountains", false]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["thistlewick", "Thistlewick", "toymaker", "Tock Tinker"]);
  $M.FIXED_NAMES = FIXED_NAMES;
  AGENT_ROLES = ["mayor", "librarian", "teacher", "postmaster", "innkeeper", "festival"];
  $M.AGENT_ROLES = AGENT_ROLES;
  COMPANIONS = ["farmkid", "bookkid", "flyerkid", "artkid", "schoolkid", "sibling", "patron", "patron2", "patron3", "woodward", "veteran", "captain"];
  $M.COMPANIONS = COMPANIONS;
  SHOPS = $d(["baker", "bakery", "teapony", "tea", "shopkeeper", "general", "tailor", "boutique", "nurse", "healer", "innkeeper", "inn", "farmer", "farm", "seller", "juice"]);
  $M.SHOPS = SHOPS;
  CLOSES = new $S(["bakery", "tea", "general", "boutique", "farm", "juice"]);
  $M.CLOSES = CLOSES;
  make_people = (rng) => {
    let people, used, role, tile, sex, honorific, title, young, name, first, full, short;
    people = $d([]);
    used = new $S(FIXED_NAMES.values());
    for (const $207 of ROLES.items()) {
      const $208 = $u($207);
      role = $208[0];
      const $209 = $u($208[1]);
      tile = $209[0];
      sex = $209[1];
      honorific = $209[2];
      title = $209[3];
      young = $209[4];
      sex = ($T(sex) ? sex : rng.choice("MF"));
      name = FIXED_NAMES.get(role);
      while ((!$T(name) || ($in(name, used) && !$in(role, FIXED_NAMES)))) {
        name = pony_name(rng);
      }
      used.add(name);
      first = $get($n.split(name), 0);
      full = ($T(honorific) ? $fmt("%s %s", [honorific, name]) : name);
      short = ($T(honorific) ? $fmt("%s %s", [honorific, first]) : name);
      $set(people, role, $d(["first", first, "sex", sex, "tile", tile, "name", full, "short", short, "title", title, "young", young, "hon", honorific]));
    }
    return people;
  };
  $M.make_people = make_people;
  make_person = (world, role, x, y) => {
    let who, m;
    who = $get($get(world, "people"), role);
    m = Mob($get(who, "tile"), $get(who, "name"), x, y);
    m.role = role;
    m.title = fill($get(who, "title"), world);
    m.shop = SHOPS.get(role);
    m.leader = $eq(role, $get(world, "agent"));
    {
      const $210 = role_talk(world, role);
      const $211 = $u($210);
      m.talk = $211[0];
      m.greet = $211[1];
    }
    return m;
  };
  $M.make_person = make_person;
  fill = (text, world) => {
    let p, names, ag, r, v, m;
    p = $get(world, "people");
    names = (($212) => {
      const $r = new $D();
      let r, v;
      for (const $213 of $212) {
        const $214 = $u($213);
        r = $214[0];
        v = $214[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($215) => {
      const $r = new $D();
      let r, v;
      for (const $216 of $215) {
        const $217 = $u($216);
        r = $217[0];
        v = $217[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    ag = $get(p, $get(world, "agent"));
    names.update($d(["agent", $get(ag, "short"), "agent_full", $get(ag, "name"), "agent_title", $get(ag, "title"), "agent_he", (($get(ag, "sex") === "M") ? "he" : "she"), "agent_him", (($get(ag, "sex") === "M") ? "him" : "her"), "sib", (($get($get(p, "sibling"), "sex") === "M") ? "brother" : "sister")]));
    for (const $218 of p.items()) {
      const $219 = $u($218);
      r = $219[0];
      v = $219[1];
      m = ($get(v, "sex") === "M");
      names.update($d([(r + "_he"), ($T(m) ? "he" : "she"), (r + "_He"), ($T(m) ? "He" : "She"), (r + "_his"), ($T(m) ? "his" : "her"), (r + "_him"), ($T(m) ? "him" : "her"), (r + "_title"), $get(v, "title")]));
    }
    return $format(text, [], names);
  };
  $M.fill = fill;
  TOPICS = $d(["lant", "Lantern Night's Saturday, at sunset, in the Lantern Hall. The whole valley comes. If the Great Lantern isn't lit by midnight... well. Nopony likes to think about it.", "grea", "The Great Lantern hangs in the Lantern Hall, on the Town Square. Grandmare Thistlewick knows all about it.", "hear", "Heartstones? The Great Lantern's four gems. Grandmare Thistlewick at the Star Tower is looking for them, I heard.", "ston", "Heartstones? The Great Lantern's four gems. Grandmare Thistlewick at the Star Tower is looking for them, I heard.", "grey", "The Greymist? An old foals' tale, my gran said. Look it up at the Inkwell Library.", "gloo", "Gloomlings? Little grey things. They come out at night now. Don't let them get you down. That's what they want.", "this", "Grandmare Thistlewick lives in the Star Tower, up the knoll north of town. She's older than the hills. Some of the hills.", "star", "The Star Tower's up on the knoll at the north end of town, past the High Street.", "mine", "The old gem mine's up on Pebble Hill, north-west of town. Boarded up for forty years.", "pebb", "Pebble Hill's the rocky hill north of town. The old mine's up there.", "holl", "The Hollow Wood's to the west. The old trail goes in at the end of Bramble Lane. I'd not go in, myself.", "wood", "The Hollow Wood's to the west. The old trail goes in at the end of Bramble Lane. I'd not go in, myself.", "clou", "The Cloud Castle? The weather team's old castle, way up over the north-east hills. Ask the weather captain.", "cast", "The Cloud Castle? The weather team's old castle, way up over the north-east hills. Ask the weather captain.", "lily", "Lily Lake's south-east of town, where Willowbrook runs down. The ferry pony's at the boathouse.", "lake", "Lily Lake's south-east of town, where Willowbrook runs down. The ferry pony's at the boathouse.", "grot", "There's a grotto under Lily Lake, they say. The ferry pony would know.", "boat", "The boathouse is on the west shore of Lily Lake, at the bottom of the lane.", "atti", "The attic over Tock's Toy Shop? Tock's grandad's old workshop. Full of clockwork.", "toys", "Tock's Toy Shop, on Bramble Lane. Tock makes the best wind-up toys in the valley.", "thor", "Thornwall Keep's the old ruined castle on the east bank, past Willowbrook. Nopony goes there.", "keep", "Thornwall Keep's the old ruined castle on the east bank, past Willowbrook. Nopony goes there.", "ruin", "The ruins? Thornwall Keep, on the east bank. Spooky.", "ribb", "Ribbon & Bow sells festival ribbons. You can't go to Lantern Night without one!", "brac", "Friendship bracelets? Ribbon & Bow sells them. A lovely gift.", "gift", "Everypony loves a gift! A friendship bracelet, a flower crown, a cupcake. Just GIVE it to them.", "lib", "The Inkwell Library is at the east end of the High Street. Look anything up there.", "rese", "The Inkwell Library's the place to look things up. Grandmare Thistlewick has books too.", "heal", "The Healer's Cottage, on Bramble Lane. Nurse will patch you up.", "inn", "The Haystack Inn's on Bramble Lane, by the toy shop. Rooms by the night.", "cupc", "The Sugarloaf Bakery, at the west end of the High Street. Best cupcakes in the valley.", "bake", "The Sugarloaf Bakery, at the west end of the High Street. Best cupcakes in the valley.", "orch", "Pippin Orchard's south of town. Best apples anywhere.", "appl", "Apples? Pippin Orchard, south of town. Or the juice stand on the square.", "frie", "A friend is somepony who helps you, and lets you help them. Help somepony out, and you'll see.", "come", "Ask a friend to COME along, and they'll stick by you.", "fest", "The festival? Lantern Night! Saturday, at sunset, in the Lantern Hall.", "squa", "The Town Square's in the middle of town, in front of the Lantern Hall.", "song", "The Lantern song? Everypony sings it when the Great Lantern's lit. You'll know it when you hear it."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["thistlewick", ["Come in, come in, mind the cat. There isn't a cat. Mind it anyway.", $d(["job", "I'm the wizard of the Star Tower. I watch the stars, I keep the old books, and once a year I see that the GREAT Lantern is lit.", "grea", $d(["say", "The Great Lantern holds four HEARTSTONES. Lit on Lantern Night, it keeps the GREYMIST in the hills for another year. Unlit... well. Bring me the stones as you find them.", "topic", "LANTERN"]), "hear", "The Heartstones want to be found: they'll be where odd things gather. Listen to the NEWS. Talk to everypony. Look things up at the Inkwell Library.", "grey", $d(["say", "The Greymist drains the colour out of the world, and the cheer out of ponies. It has servants: gloomlings, and worse. If there's a GLOOM in town, it will look like a grown-up pony. They always do.", "topic", "GREYMIST"]), "gloo", "A Gloom is a little piece of the Greymist dressed up as a pony. Find proof, then ask them about the Greymist, and watch them squirm.", "help", "Talk to ponies. Words in capitals are worth asking about, and worth looking up.", "news", "The stars are all wrong this week. Well, not wrong. Grey.", "magi", "Bring me Heartstones and I'll teach you a spell for each one. Even if you haven't a horn. Especially then.", "spel", "Bring me Heartstones and I'll teach you a spell for each one. Even if you haven't a horn. Especially then.", "star", "The stars? They're in the sky, dear. Where they belong."])], "mayor", ["Ah! A voter. A young voter. Wonderful, wonderful.", $d(["job", "I'm the mayor of Clover Vale. I cut ribbons, I kiss foals, and I sign things. Mostly I sign things.", "news", "The FESTIVAL, of course! Lantern Night! The finest in the valley's history. Probably.", "fest", "Saturday at sunset, in the Lantern Hall. Speeches. Mine, mostly. Then the Lantern.", "hear", "The Heartstones? Missing? Nonsense. Well. Possibly. Grandmare Thistlewick is handling it."])], "clerk", ["Forms are on the left. Sorry, the other left.", $d(["job", "I'm the town clerk. I keep the records, and the records keep me.", "news", "Somepony asked for the old plans of THORNWALL Keep last week. Grey sort of pony. Didn't leave a name.", "thor", "The Keep's been a ruin for three hundred years. The plans are at the library now.", "reco", "Births, deaths, festival permits. Everything in Clover Vale, written down twice."])], "librarian", ["Shh. Oh, it's you. Shh anyway.", $d(["job", "I'm the librarian of the Inkwell Library. Every book in the valley, and a few from outside it.", "news", "Somepony's been borrowing books about the GREYMIST. And not bringing them back.", "book", "Look up anything you've heard about. The shelves are right there.", "look", "Walk up to the shelves and look up what you've heard about. Words in capitals, dear."])], "teacher", ["Good morning! Have you done your homework? Never mind, you're on holiday.", $d(["job", "I teach at the Schoolhouse. Reading, sums, and how to be kind to one another. The last one's hardest.", "news", "The foals are putting on a play for Lantern Night. It has a dragon in it. Well, a foal in a box.", "play", "The Tale of the Great Lantern. I wrote it myself. It rhymes, mostly."])], "postmaster", ["Post's in. Post's out. Post is always going somewhere.", $d(["job", "I'm the postmaster. Letters, parcels, and once a very confused duck.", "news", "Funny letters going through lately. Sealed with grey wax. No return address.", "lett", "Grey wax. I don't like grey wax. Nopony in Clover Vale uses grey wax."])], "baker", ["Welcome to the Sugarloaf! Mind the flour, it gets everywhere.", $d(["job", "I bake! Cupcakes, carrot cake, berry pies. A berry pie in the face stops anything, you know. Ask anypony who's had one.", "news", "I'm baking a cake as big as a cart for Lantern Night. If there IS a Lantern Night.", "pie", "Berry pies! Good to eat and better to throw.", "cake", "Carrot cake: two slices and you'll feel like a new pony."])], "teapony", ["Sit down, sit down! The kettle's always on.", $d(["job", "I run the Daisy Tea Room. Tea, sandwiches and the best gossip in town.", "news", "Everypony's talking about the Heartstones. And about the GROTTO. Somepony saw lights under the lake.", "goss", "Gossip? Me? Well. Since you ask..."])], "shopkeeper", ["Bramble's General! If we haven't got it, you don't need it.", $d(["job", "I keep the general store. Lanterns, rope, salve, sleepy dust, and the odd BUBBLE charm.", "news", "Sold out of lanterns twice this week. Ponies don't like the dark lately.", "bubb", "A bubble charm: wear it and you can breathe under water. Very handy, if you're a fish. Or going where fish go.", "boot", "Cloud boots! Walk on clouds like a pegasus. Twenty coins, and worth every one."])], "tailor", ["Oh! Your mane! No, no, it's lovely. It just needs... everything.", $d(["job", "I'm the dressmaker at Ribbon & Bow. Festival ribbons, flower crowns, friendship bracelets.", "news", "Everypony needs a festival RIBBON for Lantern Night. It's tradition. It's also the law. Well, it's my law.", "ribb", "Wear a ribbon to Lantern Night, or don't come. That's the rule.", "crow", "Flower crowns! A lovely gift. Anypony would love one."])], "nurse", ["Now then, what have we done to ourselves?", $d(["job", "I'm the healer. Cuts, bumps, bruises, and the occasional pony who sneezed through their horn.", "news", "Ponies keep coming in feeling GREY. Not sick. Just... grey. Glum. I give them a cupcake.", "grey", "There's no salve for feeling grey. A friend helps. A friend always helps."])], "toymaker", ["Tick, tock! Welcome to Tock's.", $d(["job", "I make wind-up toys. Mice, soldiers, jack-in-the-boxes, music boxes. My grandad made the clockwork ones.", "news", "Business is fine. Fine! Everything's fine.", "gran", "My grandad? He built a whole clockwork workshop. It's upstairs. Nopony goes up there."])], "innkeeper", ["Welcome to the Haystack! Room? Supper? Gossip?", $d(["job", "I keep the Haystack Inn. Hay's fresh, beds are soft, and the fire's always lit.", "news", "Full up for the festival! Travellers from over the mountains, all come for the LANTERN.", "room", "A room for the night is three coins. Just pick a bed."])], "farmer", ["Mornin'. Mind the chickens.", $d(["job", "I farm Pippin Orchard. Apples, hay, and a lot of hard work.", "news", "The apples are going GREY on the trees nearest the wood. Never seen the like.", "grey", "Grey apples. They taste of nothing. Of Tuesdays.", "appl", "Best apples in the valley. One coin each."])], "festival", ["Lantern Night! Lantern Night! Only so many days to go!", $d(["job", "I'm the chair of the festival committee. Bunting, cake, the band, the speeches, and the Great Lantern, of course.", "news", "Everything's ready but the LANTERN. And the Lantern's the only bit that matters.", "lant", "It's lit at sunset on Saturday, right here. If it's got its Heartstones back by then."])], "musician", ["Got a request? I know nine songs. Well, eight and a half.", $d(["job", "I play the fiddle for Lantern Night. And weddings, and birthdays, and once a very sad cow.", "news", "Nopony's dancing this week. The tunes keep coming out in a minor key.", "song", "The Lantern song goes: la la, LA la... You'll know it when everypony sings it."])], "foreman", ["Mind the rocks. Rocks don't mind you.", $d(["job", "I was foreman at the old gem mine, forty years back. Now I'm foreman of this bench.", "news", "Not much news on a bench."])], "woodward", ["Hush. Listen. The wood's talking. It's grumbling.", $d(["job", "I'm the warden of the Hollow Wood. I keep ponies out of it, and it out of ponies.", "news", "The wood's quiet. Too quiet. Not the good sort of quiet."])], "captain", ["Clear skies! Mostly.", $d(["job", "I'm the captain of the weather team. Sunshine, showers, and a lovely clear night for the Lantern.", "news", "Clear skies all week, and for Lantern Night. The weather team's very proud."])], "ferry", ["Ferry's closed. Well, it's open. But I'm not.", $d(["job", "I row the ferry over Lily Lake. Fishing ponies, picnics, the odd frog.", "news", "The fish are biting. My oars, mostly."])], "veteran", ["At ease, young'un. At ease.", $d(["job", "I was a soldier of the Keep guard, a long time ago. Now I guard this chair by the fire.", "news", "Lantern Night's coming. We used to light it from the top of the Keep, in my grandad's day."])], "seller", ["Apple juice! Fresh apple juice! Well, apples!", $d(["job", "I sell apples! Well, the juice press broke, so apples.", "news", "Mum says I can stay up for Lantern Night!"])], "farmkid", ["Howdy! Wanna arm-wrestle? Hoof-wrestle?", $d(["job", "I help on the farm! I can lift a whole hay bale. Two, if they're little.", "news", "Thorns came right up to the orchard fence this week. From the WOOD.", "wood", "The Hollow Wood. Pa says never go in. I've been in. A bit."])], "bookkid", ["Oh! Hello. I was reading. I'm always reading.", $d(["job", "I'm reading every book in the Inkwell Library. I'm on the letter K.", "news", "Did you know the Great Lantern's four hundred years old? It's in a book. It's in loads of books."])], "flyerkid", ["Race you! No? Okay. Later.", $d(["job", "I'm gonna be on the weather team! I can already do a loop. Mostly.", "news", "I flew up really high this week, and there were storm SPRITES up there! Tiny ones! Really rude ones!", "spri", "Little sparky cloud things. From the old CLOUD Castle, the captain says."])], "artkid", ["Hold still, I'm painting you. No, the other way.", $d(["job", "I paint! The valley, mostly. Everything's so COLOURFUL.", "news", "My paints keep going grey. Like somepony took the colour out of them.", "colo", "Red, yellow, blue. And the in-between ones. They're all going grey at the edges."])], "schoolkid", ["We're on holiday! For Lantern Night!", $d(["job", "I go to the Schoolhouse. We're doing a PLAY for the festival!", "news", "I'm a tree in the play. I've got two lines. They're both 'rustle'.", "play", "It's about the Great Lantern. There's a dragon. I'm a tree."])], "sibling", ["You're up! Finally!", $d(["job", "I'm your little {sib}! That's a job.", "news", "Grandmare Thistlewick wants you at the Star Tower. A pigeon came. It sat on the windowsill and stared."])], "patron", ["Mmmf. Cupcake.", $d(["job", "Eating a cupcake. It's hard work.", "news", "My toy mouse ran away! Up the stairs at Tock's. By itself!"])], "patron2", ["Cocoa's hot. Careful.", $d(["job", "I'm drinking cocoa. I'm very good at it.", "news", "There were lights under Lily Lake last night. I saw them from my window."])], "patron3", ["Greetings from over the mountains!", $d(["job", "I'm a traveller. I came over the mountains for Lantern Night. It's famous, you know!", "news", "The roads were grey, coming in. Grey fog in the passes. Odd for midsummer."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  Lead = namedtuple("Lead", "name theme levels boss monsters loot hazard tier");
  $M.Lead = Lead;
  LEADS = $d(["mine", Lead("the old gem mine under Pebble Hill", "mine", 2, "molequeen", ["mole", "cavebat", "burrower", "crystalcrab"], "crate", "rubble", 1), "wood", Lead("the heart of the Hollow Wood", "wood", 3, "bramblebear", ["thornling", "wisp", "briarfox", "badger"], "crate", "thorns", 2), "cloud", Lead("the Cloud Castle", "cloud", 2, "thunderhead", ["windwisp", "stormsprite", "hailbird", "stormsprite"], "crate", "gap", 2), "lake", Lead("the grotto under Lily Lake", "lake", 2, "snapjaw", ["frogling", "crawdad", "snapper", "crawdad"], "crate", "deep", 1), "attic", Lead("the Clockwork Attic over Tock's Toy Shop", "attic", 3, "ballerina", ["windmouse", "tinsoldier", "jackbox", "windmouse"], "crate", "spring", 2), "ruins", Lead("the cellars of Thornwall Keep", "ruins", 2, "greyknight", ["shadowbat", "gloomling", "armour", "gloomling"], "crate", "mist", 3)]);
  $M.LEADS = LEADS;
  THEMES = (($220) => {
    const $r = new $D();
    let k;
    for (const $221 of $220) {
      k = $221;
      $r.set(k, [("dwall_" + k), ("dfloor_" + k)]);
    }
    return $r;
  })(THEME_NAMES);
  $M.THEMES = THEMES;
  STONE_NAMES = ["the Dawn Stone", "the Dusk Stone", "the Hearth Stone", "the Hope Stone"];
  $M.STONE_NAMES = STONE_NAMES;
  CASE_LEADS = $b.list(LEADS);
  $M.CASE_LEADS = CASE_LEADS;
  HOOKS = $d(["mine", $d(["foreman", $d(["news", "Lights in the old MINE at night. Digging noises. BURROWERS, I'd wager. And their queen.", "mine", $d(["say", "Up on Pebble Hill, north of town, at the top of the path. There's a gate on it, and I've got the only KEY.", "learn", "mine_known"]), "key", $d(["skill", ["Persuasion", "Deception"], "diff", 13, "flag", "mine_key", "ok", "...All right. Bring it back. And mind the Burrowers: they bite, but they'll trade.", "give", "mine key", "fail", "Nopony goes down that mine. Not on my watch."]), "burr", "Burrowers. Diggers with paws like shovels. They love anything that sparkles. Their queen most of all.", "quee", "Queen Grubbina. Never gives anything back. But she's awful vain. Tell her she's pretty and see."]), "shopkeeper", $d(["news", "Burrowers came up out of the old MINE to buy pickaxes. Paid in gems. Big ones."])]), "wood", $d(["woodward", $d(["news", "Something's wrong in the HOLLOW Wood. The brambles are walking about. And there's a BEAR in there, sore as a bee sting.", "holl", $d(["say", "The old trail goes in at the end of Bramble Lane, west, past the trees. It's overgrown. You'll want a GUIDE, or a good nose for the way.", "learn", "wood_known"]), "guid", $d(["skill", ["Persuasion", "Survival"], "diff", 12, "flag", "wood_ok", "ok", "You know the wood, I'll grant you. Go on, then: follow the moss on the north side, and don't step on the thornlings.", "fail", "I'll not send a pony in there who doesn't know a beech from a bramble."]), "bear", "The Bramble Bear. Old as the wood, grown all over with briars. Something's hurting it. Something sharp."]), "farmkid", $d(["news", "Thorns came right up to the orchard fence this week, from the HOLLOW Wood. Pa's furious."])]), "cloud", $d(["captain", $d(["news", "Storm sprites, over the north-east hills! Out of the old CLOUD Castle, where Old THUNDERHEAD sulks. Nopony's been up there in years.", "clou", $d(["say", "The old weather castle, way up over the north-east hills. There's a cloud stair up to it, at the top of the hill path east of the brook. You can only see it once you know it's there.", "learn", "cloud_known"]), "stai", "The cloud stair. You'll need wings to climb it, or cloud BOOTS. Bramble's sells them.", "boot", "Cloud boots, from Bramble's General. Walk on clouds like a pegasus.", "thun", "Old Thunderhead? The grumpiest cloud there ever was. Lives up at the castle. Nopony ever asks it to anything."]), "flyerkid", $d(["news", "I flew up really high and there were storm sprites, by the old CLOUD Castle! Rude ones!"])]), "lake", $d(["ferry", $d(["news", "Something's grumbling under LILY Lake. Lights at night. Granny SNAPJAW came up and told me to clear off. Rude.", "lily", $d(["say", "There's a grotto under the lake. The way in's through the old boathouse, here. Through the water. I could ROW you over the deep bit, if you asked me nicely. Or for three coins.", "learn", "lake_known"]), "row", $d(["skill", ["Persuasion", "Streetwise"], "diff", 12, "flag", "ferry_ok", "ok", "Oh, go on then. Come to the boathouse and I'll row you over. Mind the turtle.", "fail", "Three coins. That's the fare. Walk into the boathouse and pay."]), "grot", $d(["say", "The grotto's under the lake. Way in's through the boathouse, here.", "learn", "lake_known"]), "turt", "Granny Snapjaw. Oldest turtle in the lake. Hates visitors. Loves compliments.", "snap", "Granny Snapjaw. Oldest turtle in the lake. Hates visitors. Loves compliments."]), "teapony", $d(["news", "Somepony saw lights under LILY Lake, down by the boathouse. Spooky!"])]), "attic", $d(["toymaker", $d(["news", "My toys keep walking off. Up the ladder, to the ATTIC. By themselves! At night!", "atti", $d(["say", "Grandad's old workshop. Up the ladder at the back of the shop. I don't go up there. Nopony goes up there. Something up there is DANCING.", "learn", "attic_known"]), "danc", "Grandad's music box. A clockwork ballerina. She never stops dancing, and she never lets anypony leave.", "lad", $d(["skill", ["Persuasion", "Technology"], "diff", 13, "flag", "attic_ok", "ok", "You really want to go up? ...All right. Wind them down if you can. They're only toys.", "fail", "No, no. It's not safe. Not even for toys."])]), "patron", $d(["news", "My wind-up mouse ran away! Up the ladder at Tock's, into the ATTIC!"])]), "ruins", $d(["veteran", $d(["news", "Lights in THORNWALL Keep, these last nights. Grey lights. And a KNIGHT on the walls, where no knight's stood in three hundred years.", "thor", $d(["say", "On the east bank, past the brook, on the hill. The gate's stuck fast, but there's a winch, if you know engines. Or a good strong buck might do it.", "learn", "ruins_known"]), "knig", "The Grey Knight. He guarded the Keep, once. The story goes he forgot what he was guarding, and stayed on anyway."]), "clerk", $d(["news", "Somepony asked for the old plans of THORNWALL Keep last week. Grey sort of pony."])])]);
  $M.HOOKS = HOOKS;
  RUMOURS = $d(["mine", "The old foreman on Pebble Hill says there's digging in the MINE again.", "wood", "The warden of the Hollow Wood says the brambles are walking about in the WOOD.", "cloud", "The weather captain says storm sprites are coming out of the old CLOUD Castle.", "lake", "The ferry pony says something's grumbling under LILY Lake.", "attic", "Tock the toymaker's toys keep walking up to the ATTIC by themselves.", "ruins", "An old soldier at the inn says there's lights in THORNWALL Keep."]);
  $M.RUMOURS = RUMOURS;
  RESEARCH = $d(["MINE", ["mine", "Clover Vale Chronicle, forty years ago: 'Gem mine closes after Burrowers dig up into it from below.' The mine is at the top of the Pebble Hill path; its gate key went to the foreman.", "mine_known"], "BURROWERS", ["mine", "A Field Guide to Diggers: Burrowers love gems above all things, and their queens love flattery above gems. Old mine gates rust at the hinges: a good buck does wonders.", "bonus:mine"], "HOLLOW", ["wood", "The Hollow Wood, a Walker's Guide: the old trail begins at the west end of Bramble Lane. The moss grows on the north side of the trees.", "wood_known"], "BEAR", ["wood", "Tales of the Hollow Wood: the Bramble Bear is kind at heart, and only cross when hurt. A gentle hoof and a thorn pulled out will make a friend of it for life.", "soft:bramblebear"], "CLOUD", ["cloud", "The Weather Team, a History: the old Cloud Castle stands over the north-east hills, reached by a cloud stair at the top of the hill path east of Willowbrook. Ponies without wings need cloud boots.", "cloud_known"], "THUNDERHEAD", ["cloud", "Clouds of Note: Old Thunderhead, a storm cloud of great age and greater sulks. Has never once been invited to anything.", "soft:thunderhead"], "LILY", ["lake", "Lily Lake, a Survey: a grotto lies under the lake, entered through the water by the old boathouse. The deep pools want a strong swimmer, or a bubble charm.", "lake_known"], "SNAPJAW", ["lake", "Turtles of the Valley: Granny Snapjaw, over two hundred years old. Vain about her shell. Tell her it shines.", "soft:snapjaw"], "ATTIC", ["attic", "Clockwork Wonders of Clover Vale: old Tinker's workshop over the toy shop, reached by a ladder at the back. His clockwork toys run until they're wound down.", "attic_known"], "DANCING", ["attic", "The Tinker Music Box: a clockwork ballerina made to dance for ever. Wind her key backwards, gently, and she'll rest at last.", "soft:ballerina"], "THORNWALL", ["ruins", "A History of Thornwall Keep: ruined three hundred years ago. The gate's winch is on the left of the arch; an engineer could work it.", "bonus:ruins"], "KNIGHT", ["ruins", "The Ballad of the Grey Knight: he guarded the Keep, and the valley below it, and forgot. Remind him what he was guarding, and he'll remember who he was.", "soft:greyknight"], "GREYMIST", [null, "The Greymist, an Old Foals' Tale: a fog that takes the colour from the world. Its servants are the gloomlings and the Glooms, who dress as grown-up ponies and seal their letters with grey wax. A Gloom cannot bear to be laughed at, or to be shown a kindness it hasn't earned.", null], "HEARTSTONES", [null, "The Great Lantern of Clover Vale: four Heartstones, of dawn, dusk, hearth and hope. 'Where odd things gather, there the stones will hide.'", null], "LANTERN", [null, "Lantern Night: on midsummer's eve, at sunset, the Great Lantern is lit in the Lantern Hall, and the valley sings. Festival ribbons are worn.", null]]);
  $M.RESEARCH = RESEARCH;
  LORE = $d(["mine", ["A Burrower's shopping list: 'Gems. More gems. Pickle.'", "A note in grey wax: 'The Queen keeps the stone. She thinks it's hers. Let her. -G.'"], "wood", ["A trail marker, grown over with thorns.", "A note in grey wax: 'The bear won't let anypony near. Good. -G.'", "A bird's nest, made of somepony's lost festival ribbon."], "cloud", ["A weather rota from forty years ago. Thunderhead is never on it.", "A note in grey wax: 'Give the stone to the sulky cloud. Nopony visits it. -G.'"], "lake", ["A waterlogged picnic menu: 'Cress sandwiches, lemonade.'", "A note in grey wax: 'The old turtle has the stone. She'll sit on it for a century. -G.'"], "attic", ["A drawing of a music box, labelled 'MY BEST WORK'.", "A note in grey wax: 'Hide the stone in the music box. It never stops dancing. -G.'", "A key, much too big for anything, painted gold."], "ruins", ["A guard's roster, three hundred years old.", "A note in grey wax: 'The knight guards the stone now. He has forgotten everything else. -G.'"]]);
  $M.LORE = LORE;
  generate_world = (seed) => {
    let rng, world, leads, names;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "people", make_people(rng)]);
    $set(world, "agent", rng.choice(AGENT_ROLES));
    leads = rng.sample(CASE_LEADS, 4);
    $set(world, "leads", leads);
    names = $b.list(STONE_NAMES);
    rng.shuffle(names);
    $set(world, "stones", $dict($b.zip(leads, names)));
    $set(world, "letter", rng.choice(leads));
    $set(world, "errands", make_errands(rng, world));
    return world;
  };
  $M.generate_world = generate_world;
  ERRAND_WORDS = ["help", "erra", "favo", "task", "work"];
  $M.ERRAND_WORDS = ERRAND_WORDS;
  PET_NAMES = ["Biscuit", "Mr. Whiskers", "Pickle", "Princess", "Bubbles", "Captain Fluff"];
  $M.PET_NAMES = PET_NAMES;
  PET_KINDS = ["kitten", "bunny", "ferret"];
  $M.PET_KINDS = PET_KINDS;
  PARCELS = ["a basket of muffins", "a letter tied with ribbon", "a library book, very overdue", "a jar of honey", "a painting, still a little wet"];
  $M.PARCELS = PARCELS;
  ERRAND_ROLES = ["patron", "patron2", "bookkid", "farmkid", "flyerkid", "artkid", "schoolkid", "sibling"];
  $M.ERRAND_ROLES = ERRAND_ROLES;
  make_errands = (rng, world) => {
    let errands, roles, pets, n, role, to;
    errands = [];
    roles = rng.sample(ERRAND_ROLES, 4);
    pets = rng.sample(PET_NAMES, 2);
    { let $222n = 0; for (const $222 of roles) {
      n = $222n++;
      role = $222;
      if (($modn(n, 2) === 0)) {
        $n.append(errands, $d(["id", $fmt1("e%d", n), "kind", "pet", "giver", role, "pet", $get(pets, Math.floor(n / 2)), "beast", rng.choice(PET_KINDS), "spot", [rng.choice($slice(LANE_X, 1, -1)), rng.choice($slice(LANE_Y, 1, -1))], "pay", rng.choice([3, 4, 5])]));
      } else {
        to = rng.choice((($223) => {
          const $r = [];
          let r;
          for (const $224 of $223) {
            r = $224;
            if (!((!$eq(r, role) && !$in(r, roles)))) continue;
            $r.push(r);
          }
          return $r;
        })($add(ERRAND_ROLES, ["librarian", "baker", "nurse"])));
        $n.append(errands, $d(["id", $fmt1("e%d", n), "kind", "parcel", "giver", role, "to", to, "thing", rng.choice(PARCELS), "pay", rng.choice([2, 3, 4])]));
      }
    } }
    return errands;
  };
  $M.make_errands = make_errands;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $225 = kind, $226 = key, $227 = grid, $228 = name;
        self.kind = $225;
        self.key = $226;
        self.grid = $227;
        self.name = $228;
      }
      { const $229 = $b.len(grid), $230 = $b.len($get(grid, 0));
        self.h = $229;
        self.w = $230;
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
      for (const $231 of self.mobs) {
        m = $231;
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
      { const $232 = tile, $233 = name, $234 = x, $235 = y;
        self.tile = $232;
        self.name = $233;
        self.x = $234;
        self.y = $235;
      }
      self.kind = null;
      self.hostile = false;
      {
        const $236 = 1;
        self.health = $236;
        self.maxhealth = $236;
      }
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.stuck = 0;
      self.calm = 0;
      self.tamed = false;
      self.won = 0;
      self.title = name;
      self.role = null;
      { const $237 = $d([]), $238 = "";
        self.talk = $237;
        self.greet = $238;
      }
      self.known = false;
      self.shop = null;
      self.leader = false;
      self.roam = null;
      self.home = null;
      self.errand = null;
      self.pet = null;
      self.ally = false;
      self.visitor = false;
      self.crowd = false;
      self.night_owl = false;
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
    {
      const $239 = m.health;
      mob.health = $239;
      mob.maxhealth = $239;
    }
    mob.boss = ($T(boss) ? boss : $in("boss", m.traits));
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  befriend_need = (kind) => {
    let found;
    found = re.search("befriend(\\d)", $get(MONSTERS, kind).traits);
    return ($T(found) ? $b.int(found.group(1)) : 1);
  };
  $M.befriend_need = befriend_need;
  role_talk = (world, role) => {
    let greet, talk, lead;
    {
      const $240 = $get(ROLE_TALK, role);
      const $241 = $u($240);
      greet = $241[0];
      talk = $241[1];
    }
    talk = $dict(talk);
    for (const $242 of $get(world, "leads")) {
      lead = $242;
      talk.update(HOOKS.get(lead, $d([])).get(role, $d([])));
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, wall, floor, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, lore, x, y, g, rooms, want, _, centers, carve, r, a, b, end, ring, openings, spots, kinds, kind, w, h, i, j, boss;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $243 = 40, $244 = 28;
      W = $243;
      H = $244;
    }
    last = $eq(level, info.levels);
    for (let $245 = 0, $245e = 80; $245 < $245e; $245 += 1) {
      attempt = $245;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(6, 8);
      for (let $246 = 0, $246e = 400; $246 < $246e; $246 += 1) {
        _ = $246;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $247 = rng.randint(4, 9), $248 = rng.randint(3, 6);
          w = $247;
          h = $248;
        }
        { const $249 = rng.randint(1, ((W - w) - 1)), $250 = rng.randint(1, ((H - h) - 1));
          x = $249;
          y = $250;
        }
        if ((($251) => {
          let r;
          for (const $252 of $251) {
            r = $252;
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
      centers = (($253) => {
        const $r = [];
        let r;
        for (const $254 of $253) {
          r = $254;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $255 = a, $256 = b;
          const $257 = $u($255);
          ax = $257[0];
          ay = $257[1];
          const $258 = $u($256);
          bx = $258[0];
          by = $258[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $260 = $min2(ax, bx), $260e = ($max2(ax, bx) + 1); $260 < $260e; $260 += 1) {
              x = $260;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $262 = $min2(ay, by), $262e = ($max2(ay, by) + 1); $262 < $262e; $262 += 1) {
              y = $262;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $264 = $min2(ay, by), $264e = ($max2(ay, by) + 1); $264 < $264e; $264 += 1) {
              y = $264;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $266 = $min2(ax, bx), $266e = ($max2(ax, bx) + 1); $266 < $266e; $266 += 1) {
              x = $266;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $267 of pts) {
          const $268 = $u($267);
          x = $268[0];
          y = $268[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $269 of rooms) {
        r = $269;
        for (let $270 = $get(r, 1), $270e = ($get(r, 3) + 1); $270 < $270e; $270 += 1) {
          y = $270;
          for (let $271 = $get(r, 0), $271e = ($get(r, 2) + 1); $271 < $271e; $271 += 1) {
            x = $271;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $272 of $b.zip(centers, $slice(centers, 1))) {
        const $273 = $u($272);
        a = $273[0];
        b = $273[1];
        carve(a, b);
      }
      for (let $274 = 0, $274e = 2; $274 < $274e; $274 += 1) {
        _ = $274;
        {
          const $275 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $276 = $u($275);
          i = $276[0];
          j = $276[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      end = $get(rooms, -1);
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $278 = ($get(end, 0) - 1), $278e = ($get(end, 2) + 2); $278 < $278e; $278 += 1) {
          x = $278;
          for (let $279 = ($get(end, 1) - 1), $279e = ($get(end, 3) + 2); $279 < $279e; $279 += 1) {
            y = $279;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($280) => {
        const $r = [];
        let x, y;
        for (const $281 of $280) {
          const $282 = $u($281);
          x = $282[0];
          y = $282[1];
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
      const $283 = $get(THEMES, info.theme);
      const $284 = $u($283);
      wall = $284[0];
      floor = $284[1];
    }
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, level %d", [cap(fill(info.name, world)), level])], {dark: (info.theme !== "cloud")});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    {
      const $285 = $get(centers, 0);
      const $286 = $u($285);
      sx = $286[0];
      sy = $286[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $287 = $get(centers, -1);
      const $288 = $u($287);
      ex = $288[0];
      ey = $288[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $290 = 0, $290e = H; $290 < $290e; $290 += 1) {
        y = $290;
        for (let $291 = 0, $291e = W; $291 < $291e; $291 += 1) {
          x = $291;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $293 = $get(end, 0), $293e = ($get(end, 2) + 1); $293 < $293e; $293 += 1) {
        x = $293;
        for (let $294 = $get(end, 1), $294e = ($get(end, 3) + 1); $294 < $294e; $294 += 1) {
          y = $294;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($295) => {
        const $r = [];
        let p;
        for (const $296 of $295) {
          p = $296;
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
      if (!$in(("stone:" + lid), flags)) {
        boss = $K(make_monster, null, [info.boss, ex, ey], {boss: true, rng: rng});
        boss.stone = lid;
        $n.append(area.mobs, boss);
      }
    }
    inner = (($297) => {
      const $r = [];
      let r, x, y;
      for (const $298 of $297) {
        r = $298;
        for (let $299 = ($get(r, 0) + 1), $299e = $get(r, 2); $299 < $299e; $299 += 1) {
          x = $299;
          for (let $300 = ($get(r, 1) + 1), $300e = $get(r, 3); $300 < $300e; $300 += 1) {
            y = $300;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1));
    if ($T(info.hazard)) {
      for (const $301 of free(rng.randint(4, 8), 3, inner)) {
        const $302 = $u($301);
        x = $302[0];
        y = $302[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    for (let $303 = 0, $303e = rng.randint(2, 4); $303 < $303e; $303 += 1) {
      n = $303;
      {
        const $304 = rng.choice(inner);
        const $305 = $u($304);
        x = $305[0];
        y = $305[1];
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
      for (const $306 of free(1, 5)) {
        const $307 = $u($306);
        x = $307[0];
        y = $307[1];
        $set(area.items, [x, y], "note");
        area.note = $get(lore, (level - 1));
      }
    }
    if (($T(last) && $eq(lid, world.get("letter")) && !$in("letter", flags))) {
      r = $get(rooms, -2);
      spots = (() => {
        const $r = [];
        let x, y;
        for (let $309 = $get(r, 0), $309e = ($get(r, 2) + 1); $309 < $309e; $309 += 1) {
          x = $309;
          for (let $310 = $get(r, 1), $310e = ($get(r, 3) + 1); $310 < $310e; $310 += 1) {
            y = $310;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      for (const $311 of free(1, 0, spots)) {
        const $312 = $u($311);
        x = $312[0];
        y = $312[1];
        $set(area.items, [x, y], "note");
        area.letter = [x, y];
      }
    }
    for (const $313 of free(rng.randint(1, 2), 4)) {
      const $314 = $u($313);
      x = $314[0];
      y = $314[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "snack", "gear", "coins"]));
    }
    for (const $315 of free(rng.randint(1, 3), 5)) {
      const $316 = $u($315);
      x = $316[0];
      y = $316[1];
      area.traps.add([x, y]);
    }
    n = ((1 + level) + Math.floor(info.tier / 2));
    for (const $317 of free(n, 8)) {
      const $318 = $u($317);
      x = $318[0];
      y = $318[1];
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
  CLUES = $d(["case", "Grandmare Thistlewick: find the Great Lantern's four Heartstones and bring them to her at the Star Tower, then light the Great Lantern in the Lantern Hall on Lantern Night (Saturday, sunset at 8 pm, to midnight). Wear a festival ribbon.", "mine_known", "The old gem mine on Pebble Hill, at the top of the path north-west of town. It's gated; the old foreman has the key.", "wood_known", "The heart of the Hollow Wood: the old trail goes in at the west end of Bramble Lane. The warden of the wood could guide you.", "cloud_known", "The Cloud Castle, over the north-east hills: the cloud stair is at the top of the hill path east of the brook. Wings, or cloud boots.", "lake_known", "The grotto under Lily Lake, through the old boathouse on the west shore. The ferry pony might row you over.", "attic_known", "The Clockwork Attic, up the ladder at the back of Tock's Toy Shop. Tock doesn't let anypony up.", "ruins_known", "The cellars of Thornwall Keep, the ruin on the east bank. The gate is stuck; there's a winch.", "letter", "A letter sealed with grey wax: 'All goes well. The Lantern will stay dark. Signed, {agent_full}, {agent_title}.' Ask them about the GREYMIST, and see what happens.", "suspect", "You saw through a fib: {agent_full} lied to you about the Greymist.", "final", "All four Heartstones are home! Grandmare Thistlewick has set them in the Great Lantern in the Lantern Hall. Be there on Saturday between sunset (8 pm) and midnight, and light it (walk into it)."]);
  $M.CLUES = CLUES;
  TAMED_TALK = $d(["Animal Handling", ["It nuzzles you happily.", $d(["job", "It looks at you, puzzled, and then licks your nose.", "news", "It wags something. Possibly a tail."])], "Persuasion", ["Oh! It's you. Hello, friend.", $d(["job", "Me? I'm just getting on with things. Being friendly. It's new. I like it.", "news", "I've been thinking: maybe I'll come to Lantern Night."])], "Technology", ["Tick. Tick. Whirr. (It sounds pleased.)", $d(["job", "Whirr. (It does a little twirl.)", "news", "Click. (It doesn't know any news. It's a toy.)"])], "Performance", ["Hee hee! Do the face again!", $d(["job", "I used to haunt things. Now I just giggle at them.", "news", "Everything's so much funnier than I thought!"])], "molequeen", ["Ah, the flatterer. You may approach.", $d(["job", "I am Queen of the Burrowers. We dig. We find shiny things. Some of us give them back.", "news", "We shall come up for your Lantern Night. We shall bring snacks. Gravel, mostly."])], "bramblebear", ["Hrrumf. (The bear sits down, gently, beside you.)", $d(["job", "Hrrr. (It shows you its paw. The thorn is out. It's very pleased.)", "news", "Hrrumf. (It points at the wood, and then at you, and nods.)"])], "thunderhead", ["Oh. It's you. The pony who actually asked me.", $d(["job", "I'm a storm cloud. I rain on things. I could rain somewhere useful, now I think about it.", "news", "I'm going to Lantern Night. I've never been invited to anything. I'll try not to thunder."])], "snapjaw", ["Ah, the polite one. My shell does shine, doesn't it?", $d(["job", "I'm two hundred and twelve. My job is to be old, and right.", "news", "In my day the Lantern was lit from the Keep. Ponies were politer then. You're polite."])], "ballerina", ["She curtsies, very slowly, and stays still.", $d(["job", "She points one hoof, gracefully, and then rests it.", "news", "She hums a little tune: the Lantern song."])], "greyknight", ["Halt! Oh. Friend. I remember you.", $d(["job", "I guard the Keep, and the valley below it. I remember now. The valley.", "news", "Light the Lantern, friend. I'll keep watch from the walls."])], "gloom", ["Hello. Is it still all right? To be friends?", $d(["job", "I used to be a Gloom. Now I'm just a little mist. I think I'd like to see the Lantern lit.", "news", "I'm sorry about the Heartstones. I just didn't want the party to happen without me. Silly."])], "wyrm", ["The little mist curls round your hooves, purring.", $d(["job", "I'm not a Wyrm any more. I'm just a mist who likes parties.", "news", "Light it! Light the Lantern! I want to see!"])], "bully", ["Oh. Hey. Sorry about before.", $d(["job", "I'm, um, not bullying anypony any more. Do you want to play buckball?", "news", "Nopony ever asked me what I wanted before. It was buckball. It was always buckball."])]]);
  $M.TAMED_TALK = TAMED_TALK;
  MUSIC = $d(["city", $d(["tempo", 280, "bar", 8, "chords", "G C G D  G C D G", "lead", ["square", 0.25, 0.07], "melody", "\n            G4 - B4 - D5 - B4 -   | C5 - E5 - G5 - E5 -    |\n            D5 - B4 - G4 - B4 -   | A4 - F#4 - D4 - F#4 -  |\n            B4 - D5 - G5 - D5 -   | E5 - C5 - G4 - C5 -    |\n            A4 - C5 - F#5 - A4 -  | G4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."], ["square", 0.25, 0.03, ". T4 . F4 . T4 . F4"]], "drums", "k . h . s . h ."]), "inside", $d(["tempo", 200, "bar", 6, "chords", "F Bb F C  F Bb C F", "lead", ["triangle", 0.5, 0.09], "melody", "\n            A4 - - C5 - F5 | D5 - - - Bb4 - |\n            C5 - A4 - F4 - | G4 - - - - -   |\n            A4 - C5 - F5 - | G5 - F5 - D5 - |\n            E5 - G5 - C5 - | F5 - - - . .", "voices", [["triangle", 0.5, 0.18, "R2 - - T3 . F3"], ["square", 0.25, 0.03, ". . T4 . F4 ."]], "drums", "k . . h . h"]), "dungeon", $d(["tempo", 170, "bar", 8, "chords", "Am Am F E  Am Dm E E", "lead", ["square", 0.125, 0.065], "melody", "\n            A4 - C5 - E5 - - -   | F5 - E5 - C5 - - -   |\n            A4 - - - C5 - F5 -   | E5 - - - G#4 - - -   |\n            A4 - C5 - E5 - A5 -  | F5 - D5 - A4 - - -   |\n            B4 - D5 - G#4 - - -  | E4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 - R2 - R3 - R2 -"], ["square", 0.125, 0.025, "R3 . F3 . R4 . F3 ."]], "drums", "k . . h k . s ."]), "festival", $d(["tempo", 300, "bar", 8, "chords", "D G D A  D G A D", "lead", ["square", 0.25, 0.07], "melody", "\n            F#5 - A5 - D6 - A5 -  | G5 - B5 - D6 - B5 -   |\n            A5 - F#5 - D5 - F#5 - | E5 - C#5 - A4 - C#5 - |\n            D5 - F#5 - A5 - F#5 - | B5 - G5 - D5 - G5 -   |\n            A5 - G5 - E5 - C#5 -  | D5 - - - D6 - . .", "voices", [["triangle", 0.5, 0.22, "R2 R3 R2 R3 R2 R3 R2 R3"], ["square", 0.25, 0.03, "T4 . F4 . T4 . F4 ."]], "drums", "k h s h k h s h"])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Clover Vale";
  $M.TITLE = TITLE;
  BANNER_FONT = ["Helvetica", 16, "bold italic"];
  $M.BANNER_FONT = BANNER_FONT;
  MENU_SELECT = "#3a2050";
  $M.MENU_SELECT = MENU_SELECT;
  PANEL = "#1e1a34";
  $M.PANEL = PANEL;
  LOG_BG = "#14102a";
  $M.LOG_BG = LOG_BG;
  INK = "#f4eeff";
  $M.INK = INK;
  INK_DIM = "#aaa0cc";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#ff9ad8";
  $M.ACCENT = ACCENT;
  GOOD = "#8af0a0";
  $M.GOOD = GOOD;
  BAD = "#ff8a7a";
  $M.BAD = BAD;
  TALK = "#9fe4ff";
  $M.TALK = TALK;
  GOLD = "#ffd860";
  $M.GOLD = GOLD;
  MAD = "#d8a0ff";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "roll", "#7a7098"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "sheet", "journal"];
  $M.PAGED = PAGED;
  HELP = "CLOVER VALE\n\nArrow keys / WASD   move; walk into ponies to talk,\n                    into monsters to scuffle with them\nSpace               wait\nTap or click        walk there; next to you, step\nE                   search here (Alertness)\nF + direction       throw a pie or a buckball\nT + direction       befriend a creature\nC                   a talent or a spell (fly, buck, magic)\nU                   use something    I  your pony\nJ                   journal          M  map of Clover Vale\nV / B               sound effects / music on and off\n+ / -               zoom   N  new game\n\nRolls: a d20 plus your Skill's die against a Difficulty\n(10 routine, 15 challenging, 20 difficult).  No rank in a\nSkill: two d20s, keep the worse.\n\nTalking: ask about NAME, JOB, NEWS and BYE; words in\nCAPITALS are worth asking about, and worth looking up at\nthe Inkwell Library.  GIVE a gift; ask a friend to COME.\n\nHealth: at zero you're Defeated for a few turns.  Sleep,\nfood and Nurse put it back.  Friendship Points (the Menu)\nbuy a pep talk, a hint, or a run of luck.\n\nBring the Heartstones to Grandmare Thistlewick in the Star\nTower.  Lantern Night: Saturday, sunset (8 pm) to midnight,\nin the Lantern Hall.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX throws, Y talents, LB uses, RB journal, View map, Start\nmenu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["search", "Search", $attr(self, "search")], ["throw", "Throw", $attr(self, "ready_throw")], ["befriend", "Befriend", $attr(self, "ready_befriend")], ["talent", "Talent", $attr(self, "choose_power")], ["use", "Use", $attr(self, "use_menu")], ["sheet", "Pony", $attr(self, "show_sheet")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.crit = false;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ready_throw"), "y", $attr(self, "choose_power"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "journal")]));
    },
    load_images: function () {
      const self = this;
      let tiles, name, px, tot, r, c, i;
      tiles = all_tiles();
      self.avg = $d([]);
      for (const $319 of tiles.items()) {
        const $320 = $u($319);
        name = $320[0];
        px = $320[1];
        if ($in($get($n.split(name, "@"), 0), SPRITES)) {
          continue;
        }
        tot = [0, 0, 0];
        for (const $321 of px) {
          r = $321;
          for (const $322 of r) {
            c = $322;
            for (let $323 = 0, $323e = 3; $323 < $323e; $323 += 1) {
              i = $323;
              { const $324 = tot, $325 = i; $set($324, $325, ($get($324, $325) + $b.int($slice(c, (1 + (2 * i)), (3 + (2 * i))), 16))); }
            }
          }
        }
        $set(self.avg, name, $fmt1("#%02x%02x%02x", $b.tuple((($326) => {
          const $r = [];
          let v;
          for (const $327 of $326) {
            v = $327;
            $r.push(Math.floor(v / 256));
          }
          return $r;
        })(tot))));
      }
      self.animated = (($328) => {
        const $r = new $S();
        let n;
        for (const $329 of $328) {
          n = $329;
          if (!($in((n + "@1"), tiles))) continue;
          $r.add(n);
        }
        return $r;
      })(tiles);
      self.screen.load_tiles(tiles);
      self.screen.set_scale(self.scale);
      return null;
    },
    assign_skills: $static((ess, origin, calling, heart) => {
      let want, skills, e, mine, rest, order, points, given, s;
      want = $add($add($add($mul($slice($get($get(CALLINGS, calling), "skills"), null, 1), 2), $slice($get($get(CALLINGS, calling), "skills"), 1)), $get($get(HEARTS, heart), "skills")), $get($get(ORIGINS, origin), "skills"));
      if ((origin === "Unicorn")) {
        want = $add(["Spellcasting"], want);
      }
      skills = $d([]);
      for (const $330 of ESSENCES) {
        e = $330;
        mine = (($331) => {
          const $r = [];
          let s;
          for (const $332 of $331) {
            s = $332;
            if (!($eq($get(SKILL_ESSENCE, s), e))) continue;
            $r.push(s);
          }
          return $r;
        })(want);
        if (((e === "Smarts") && $in("Spellcasting", mine) && (origin !== "Unicorn"))) {
          mine = (($333) => {
            const $r = [];
            let s;
            for (const $334 of $333) {
              s = $334;
              if (!((s !== "Spellcasting"))) continue;
              $r.push(s);
            }
            return $r;
          })(mine);
        }
        rest = $b.sorted($get(SKILLS, e), ((s) => (s !== "Conditioning")), null);
        if ((e === "Strength")) {
          mine = (($335) => {
            const $r = [];
            let s;
            for (const $336 of $335) {
              s = $336;
              if (!((s !== "Conditioning"))) continue;
              $r.push(s);
            }
            return $r;
          })(mine);
          $n.insert(mine, 1, "Conditioning");
        }
        order = $add(mine, (($337) => {
          const $r = [];
          let s;
          for (const $338 of $337) {
            s = $338;
            if (!(!$in(s, mine))) continue;
            $r.push(s);
          }
          return $r;
        })(rest));
        points = $get(ess, e);
        while ((points > 0)) {
          given = false;
          for (const $339 of order) {
            s = $339;
            if (($T(points) && (skills.get(s, 0) < 4))) {
              $set(skills, s, (skills.get(s, 0) + 1));
              points = (points - 1);
              given = true;
            }
          }
          if (!$T(given)) {
            break;
          }
        }
      }
      if (((heart === "Wonder") && !($T(skills.get("Spellcasting"))))) {
        $set(skills, "Spellcasting", 1);
      }
      return (($340) => {
        const $r = new $D();
        let s, n;
        for (const $341 of $340) {
          const $342 = $u($341);
          s = $342[0];
          n = $342[1];
          if (!$T(n)) continue;
          $r.set(s, n);
        }
        return $r;
      })(skills.items());
    }),
    make_pony: $static((who) => {
      let origin, calling, heart, ess, a, b, skills, spells, p;
      { const $343 = $get(who, "origin"), $344 = $get(who, "calling"), $345 = $get(who, "heart");
        origin = $343;
        calling = $344;
        heart = $345;
      }
      ess = $dict($get(who, "base"));
      { const $346 = ess, $347 = $get($get(ORIGINS, origin), "essence"); $set($346, $347, ($get($346, $347) + 1)); }
      {
        const $348 = $get($get(HEARTS, heart), "essences");
        const $349 = $u($348);
        a = $349[0];
        b = $349[1];
      }
      { const $350 = ess, $351 = a; $set($350, $351, ($get($350, $351) + 2)); }
      { const $352 = ess, $353 = b; $set($352, $353, ($get($352, $353) + 1)); }
      skills = Game.assign_skills(ess, origin, calling, heart);
      spells = [];
      if ((origin === "Unicorn")) {
        spells = $b.list(UNICORN_SPELLS);
      }
      if ((heart === "Wonder")) {
        spells = $iadd(spells, (($354) => {
          const $r = [];
          let s;
          for (const $355 of $354) {
            s = $355;
            if (!(!$in(s, spells))) continue;
            $r.push(s);
          }
          return $r;
        })(DABBLER_SPELLS));
      }
      p = $d(["name", $get(who, "name"), "sex", $get(who, "sex"), "origin", origin, "calling", calling, "heart", heart, "look", $get(who, "look"), "base", $dict($get(who, "base")), "ess", ess, "skills", skills, "specs", [$get($get($get(CALLINGS, calling), "skills"), 0)], "spells", spells, "sc", skills.get("Spellcasting", 0), "level", 1, "grow", 0, "fp", 3, "fp_total", 0, "coins", 15, "items", $dict($get($get(CALLINGS, calling), "items")), "out", 0, "fainted", false, "held", 0, "held_by", false, "on", $d([]), "flying", false, "freak", null, "slept", 0, "friends", [], "companion", null, "pals", 0]);
      $set(p, "health", Game.health_of(p));
      return p;
    }),
    health_of: $static((p) => {
      return ((($add($get($get(ORIGINS, $get(p, "origin")), "health"), $get(p, "skills").get("Conditioning", 0)) + (($get(p, "heart") === "Loyalty") ? 1 : 0)) + ($get(p, "level") >= 3)) + ($get(p, "level") >= 5));
    }),
    ask_pony: function (done, title = "A new pony") {
      const self = this;
      let rng, sheet, chosen;
      rng = random.Random();
      sheet = (who) => {
        let p, ess, c, desc, lines;
        p = self.make_pony(who);
        ess = (($356) => {
          const $r = new $D();
          let e;
          for (const $357 of $356) {
            e = $357;
            $r.set(e, $fmt("%-9s %d (%d)", [e, $get($get(who, "base"), e), $get($get(p, "ess"), e)]));
          }
          return $r;
        })(ESSENCES);
        c = $get(CALLINGS, $get(who, "calling"));
        desc = $add(($add(($get($get(ORIGINS, $get(who, "origin")), "desc") + "\n\n"), $fmt("%s (heartmark: %s). %s", [$get(who, "calling"), $get(c, "mark"), $get(c, "desc")])) + "\n\n"), $fmt("Heart of %s. %s", [$get(who, "heart"), $get($get(HEARTS, $get(who, "heart")), "desc")]));
        lines = [$fmt("Health %d   Coins %d   Friendship Points 3", [$get(p, "health"), $get(p, "coins")]), "", ("Skills: " + $n.join(", ", (($358) => {
          const $r = [];
          let s, n;
          for (const $359 of $358) {
            const $360 = $u($359);
            s = $360[0];
            n = $360[1];
            $r.push($fmt("%s %s%s", [s, die_name(n), ($in(s, $get(p, "specs")) ? "*" : "")]));
          }
          return $r;
        })($b.sorted($get(p, "skills").items(), null, null)))), "", ("Spells: " + $or($n.join(", ", $get(p, "spells")), () => "none yet")), "", ("Carrying: " + $n.join(", ", (($361) => {
          const $r = [];
          let k, v;
          for (const $362 of $361) {
            const $363 = $u($362);
            k = $363[0];
            v = $363[1];
            $r.push($fmt("%s%s", [k, ((v > 1) ? $fmt1(" x%d", v) : "")]));
          }
          return $r;
        })($get(p, "items").items())))];
        return [ess, desc, $n.join("\n", lines)];
      };
      chosen = (who) => {
        if ((who != null)) {
          who = $dict(who, $d(["name", $or($slice($n.join(" ", $n.split($get(who, "name"))), null, 24), () => "Pony")]));
        }
        done(who);
        return null;
      };
      self.shell.ask_pony(title, $d(["name", (() => pony_name(rng)), "sex", rng.choice("MF"), "sexes", [["F", "Mare"], ["M", "Stallion"]], "groups", [["origin", "Origin", $b.list(ORIGINS), "Meadow pony"], ["heart", "Heart", $b.list(HEARTS), "Kindness"], ["calling", "Calling", $b.list(CALLINGS), "Adventurer"]], "n_looks", 4, "looks", ((who) => (($364) => {
        const $r = [];
        let look;
        for (const $365 of $364) {
          look = $365;
          $r.push($slice(look, null, 2));
        }
        return $r;
      })($slice($get(LOOKS, $get(who, "origin")), null, 4))), "essences", $b.list(ESSENCES), "start", 3, "least", 1, "most", 6, "sheet", sheet]), chosen);
      return null;
    },
    default_pony: $static(() => {
      return $d(["name", "Clover Bell", "sex", "F", "origin", "Meadow pony", "calling", "Adventurer", "heart", "Kindness", "look", 0, "base", (($366) => {
        const $r = new $D();
        let e;
        for (const $367 of $366) {
          e = $367;
          $r.set(e, 3);
        }
        return $r;
      })(ESSENCES)]);
    }),
    new_game: function (who = null) {
      const self = this;
      let area, p, chosen;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              w = self.default_pony();
            }
            self.new_game(w);
            return null;
          };
          self.ask_pony(chosen);
          return null;
        }
        who = self.default_pony();
      }
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_pony(who);
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.stones = [];
      self.returned = [];
      self.side = $d([]);
      self.turn = 0;
      self.city = null;
      self.reset_view();
      self.shell.log_clear();
      self.city_pos = $b.list(self.door_of("home"));
      area = self.get_area(["bld", "home"]);
      self.flags.add("been:home");
      { const $368 = area, $369 = $b.list(self.bed_spot(area));
        self.area = $368;
        self.pos = $369;
      }
      $set(self.p, "slept", self.turn);
      p = self.p;
      self.say("Clover Vale. Monday morning, the week of the Lantern Festival.", "quest");
      self.say($fmt("%s, %s and %s with a heart of %s, is having a lie-in when the door bangs open.", [$get(p, "name"), an($n.lower($get(p, "origin"))), an($n.lower($get(p, "calling"))), $n.lower($get(p, "heart"))]));
      self.say(fill("Your little {sib}: 'Wake UP! A pigeon came from Grandmare Thistlewick! She wants you at the STAR Tower, right away! Something's happened to the Great Lantern!'", self.world), "talk");
      self.say("The Star Tower is up the knoll at the north end of town. Arrow keys or WASD move; walk into ponies to talk. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $370 of ["name", "origin", "calling", "heart", "ess", "skills", "health", "items", "on", "spells"]) {
        k = $370;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad pony");
        }
      }
      if ((!$in($get(p, "origin"), ORIGINS) || !$in($get(p, "calling"), CALLINGS) || !$in($get(p, "heart"), HEARTS) || !$in($get(p, "look"), $b.range(4)))) {
        throw $err("ValueError", "bad pony");
      }
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.stones = $b.list(g.get("stones", []));
      self.returned = $b.list(g.get("returned", []));
      self.side = (($371) => {
        const $r = new $D();
        let k, v;
        for (const $372 of $371) {
          const $373 = $u($372);
          k = $373[0];
          v = $373[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.turn = $b.int(g.get("turn", 0));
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
      self.pos = (($374) => {
        const $r = [];
        let v;
        for (const $375 of $374) {
          v = $375;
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
        const $376 = 0;
        $set(p, "out", $376);
        $set(p, "held", $376);
      }
      self.say($fmt1("Clover Vale, %s.", self.date_text()), "quest");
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
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "stones", self.stones, "returned", self.returned, "side", self.side, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T($getattr(self, "surface", null)) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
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
          for (let $378 = 0, $378e = area.h; $378 < $378e; $378 += 1) {
            y = $378;
            for (let $379 = 0, $379e = area.w; $379 < $379e; $379 += 1) {
              x = $379;
              if (!(($get($get(area.grid, y), x) === "lamp"))) continue;
              for (let $380 = -2, $380e = 3; $380 < $380e; $380 += 1) {
                dx = $380;
                for (let $381 = -2, $381e = 3; $381 < $381e; $381 += 1) {
                  dy = $381;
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
        for (const $382 of area.mobs) {
          m = $382;
          self.give_errand(m);
        }
        if (($get(key, 1) === "hall")) {
          self.dress_hall(area);
        }
        if (($T(self.unmasked()) && (($383) => {
          let m;
          for (const $384 of $383) {
            m = $384;
            if ($T(m.leader)) return true;
          }
          return false;
        })(area.mobs))) {
          area.mobs = (($385) => {
            const $r = [];
            let m;
            for (const $386 of $385) {
              m = $386;
              if (!(!$T(m.leader))) continue;
              $r.push(m);
            }
            return $r;
          })(area.mobs);
        }
      } else if (($get(key, 0) === "dun")) {
        { const $387 = $get(key, 1), $388 = $b.int($get(key, 2));
          lid = $387;
          level = $388;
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
    unmasked: function () {
      const self = this;
      return $in("unmasked", self.flags);
    },
    populate_city: function (area) {
      const self = this;
      let rng, lanes, doorsteps, i, out, role, x, y, roam, m;
      rng = random.Random($fmt1("%s:folk", $get(self.world, "seed")));
      lanes = (() => {
        const $r = [];
        let y, x;
        for (let $390 = 0, $390e = area.h; $390 < $390e; $390 += 1) {
          y = $390;
          for (let $391 = 0, $391e = area.w; $391 < $391e; $391 += 1) {
            x = $391;
            if (!(($in($get($get(area.grid, y), x), ["path", "cobble"]) && ((12 <= y) && (y <= 44)) && ((12 <= x) && (x <= 52))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      area.folk = [];
      doorsteps = (($392) => {
        const $r = new $S();
        let x, y, dx, dy;
        for (const $393 of $392) {
          const $394 = $u($393);
          x = $394[0];
          y = $394[1];
          for (const $395 of DIRS) {
            const $396 = $u($395);
            dx = $396[0];
            dy = $396[1];
            $r.add([$add(x, dx), $add(y, dy)]);
          }
        }
        return $r;
      })(area.links);
      lanes = (($397) => {
        const $r = [];
        let s;
        for (const $398 of $397) {
          s = $398;
          if (!(!$in(s, doorsteps))) continue;
          $r.push(s);
        }
        return $r;
      })(lanes);
      for (let $399 = 0, $399e = 24; $399 < $399e; $399 += 1) {
        i = $399;
        {
          const $400 = rng.choice(lanes);
          const $401 = $u($400);
          x = $401[0];
          y = $401[1];
        }
        if ($T(area.mob_at(x, y))) {
          continue;
        }
        m = make_folk(self.world, rng, i, x, y);
        $n.append(area.folk, m);
      }
      out = [];
      for (const $402 of [["foreman", [($get(MINE, 0) + 1), ($get(MINE, 1) + 3)], null], ["woodward", [($get(WOODPATH, 0) + 3), ($get(WOODPATH, 1) - 1)], null], ["captain", [($get(CLOUDSTAIR, 0) + 1), ($get(CLOUDSTAIR, 1) + 4)], new $S(["hill", "grass", "meadow"])], ["flyerkid", [($get(CLOUDSTAIR, 0) - 3), ($get(CLOUDSTAIR, 1) + 6)], new $S(["hill", "grass", "meadow"])], ["ferry", [($get(BOATHOUSE, 0) - 1), ($get(BOATHOUSE, 1) - 1)], null], ["seller", [30, 22], null]]) {
        const $403 = $u($402);
        role = $403[0];
        const $404 = $u($403[1]);
        x = $404[0];
        y = $404[1];
        roam = $403[2];
        m = make_person(self.world, role, x, y);
        if ($T(roam)) {
          { const $405 = roam, $406 = [x, y];
            m.roam = $405;
            m.home = $406;
          }
        }
        $n.append(out, m);
      }
      area.mobs = $add($b.list(area.folk), out);
      if ($T(self.unmasked())) {
        area.mobs = (($407) => {
          const $r = [];
          let m;
          for (const $408 of $407) {
            m = $408;
            if (!(!$T(m.leader))) continue;
            $r.push(m);
          }
          return $r;
        })(area.mobs);
      }
      for (const $409 of area.mobs) {
        m = $409;
        self.give_errand(m);
      }
      self.release_pets(area);
      return null;
    },
    dress_hall: function (area) {
      const self = this;
      let spots, rng, i, role, row, x, y, m, t;
      if ($in("won", self.flags)) {
        for (const $410 of area.grid) {
          row = $410;
          { let $411n = 0; for (const $411 of row) {
            x = $411n++;
            t = $411;
            if ((t === "lantern_dark")) {
              $set(row, x, "lantern_lit");
            }
          } }
        }
      }
      if ((self.turn < LANTERN)) {
        return null;
      }
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $413 = 4, $413e = 7; $413 < $413e; $413 += 1) {
          y = $413;
          for (let $414 = 2, $414e = (area.w - 2); $414 < $414e; $414 += 1) {
            x = $414;
            if (!((($get($get(area.grid, y), x) === "floor") && !($T(area.mob_at(x, y)))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random(Math.floor(self.turn / 60));
      rng.shuffle(spots);
      for (let $415 = 0, $415e = 7; $415 < $415e; $415 += 1) {
        i = $415;
        if (!$T(spots)) {
          break;
        }
        {
          const $416 = $n.pop(spots);
          const $417 = $u($416);
          x = $417[0];
          y = $417[1];
        }
        m = make_folk(self.world, rng, (100 + i), x, y);
        m.roam = new $S(["floor"]);
        m.home = [x, y];
        m.crowd = true;
        $n.append(area.mobs, m);
      }
      for (const $418 of ["thistlewick", "baker", "teacher", "farmkid"]) {
        role = $418;
        if (($T(spots) && !(($eq(role, $get(self.world, "agent")) && $T(self.unmasked()))))) {
          {
            const $419 = $n.pop(spots);
            const $420 = $u($419);
            x = $420[0];
            y = $420[1];
          }
          m = make_person(self.world, role, x, y);
          m.crowd = true;
          $n.append(area.mobs, m);
        }
      }
      return null;
    },
    go_outside: function () {
      const self = this;
      let a, city;
      a = self.area;
      if (((a.site === "hall") && (($421) => {
        let m;
        for (const $422 of $421) {
          m = $422;
          if ((m.kind === "wyrm")) return true;
        }
        return false;
      })(a.mobs))) {
        self.say("The doors are sealed with grey fog. You'll have to deal with the Wyrm first!", "bad");
        return null;
      }
      city = self.get_area(["city"]);
      self.cache = (($423) => {
        const $r = new $D();
        let k, v;
        for (const $424 of $423) {
          const $425 = $u($424);
          k = $425[0];
          v = $425[1];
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
        const $426 = link;
        const $427 = $u($426);
        kind = $427[0];
        what = $427[1];
      }
      if ((kind === "bld")) {
        $set(self.p, "flying", $and($get(self.p, "flying"), () => $in("Wings", $get(self.p, "on"))));
        self.city_pos = $b.list(self.pos);
        if ((what === "hall")) {
          $n.pop(self.cache, ["bld", "hall"], null);
        }
        area = self.get_area(["bld", what]);
        self.flags.add(("been:" + what));
        self.say($fmt1("You go into %s.", area.name), "info");
        self.enter(area, area.start);
        if ((what === "hall")) {
          self.hall_arrival();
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
      self.surface = [self.area.key, $b.list(self.pos)];
      area = self.get_area(["dun", lid, 1]);
      self.say($fmt1("You go into %s.", fill($get(LEADS, lid).name, self.world)), "info");
      self.enter(area, area.start, "stairs");
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, area, key, pos;
      {
        const $428 = self.area.key;
        const $429 = $u($428);
        _ = $429[0];
        lid = $429[1];
        level = $429[2];
      }
      if (($add(level, delta) === 0)) {
        {
          const $430 = self.surface;
          const $431 = $u($430);
          key = $431[0];
          pos = $431[1];
        }
        self.cache = (($432) => {
          const $r = new $D();
          let k, v;
          for (const $433 of $432) {
            const $434 = $u($433);
            k = $434[0];
            v = $434[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You climb back out, blinking, into the daylight (or whatever it is up here now).", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You go %s to level %d.", [((delta > 0) ? "down" : "up"), $add(level, delta)]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    max_health: function () {
      const self = this;
      return self.health_of(self.p);
    },
    defense: function (essence) {
      const self = this;
      let p;
      p = self.p;
      return ((10 + $get($get(p, "ess"), essence)) + (($in("Shield", $get(p, "on")) && (essence === "Strength" || essence === "Speed")) ? 2 : 0));
    },
    companion_here: function () {
      const self = this;
      return ($T(self.p.get("companion")) && (($435) => {
        let m;
        for (const $436 of $435) {
          m = $436;
          if ($T(m.ally)) return true;
        }
        return false;
      })(self.area.mobs));
    },
    shifts: function (skill, ctx = null) {
      const self = this;
      let p, n, why, add;
      p = self.p;
      { const $437 = 0, $438 = [];
        n = $437;
        why = $438;
      }
      add = (k, w) => {
        n = (n + k);
        $n.append(why, w);
        return null;
      };
      if ($eq(skill, $get($get($get(CALLINGS, $get(p, "calling")), "skills"), 0))) {
        add(1, "heartmark");
      }
      if ($in([$get(p, "origin"), skill], [["Pegasus", "Acrobatics"], ["Meadow pony", "Survival"]])) {
        add(1, $n.lower($get($n.split($get(p, "origin")), 0)));
      }
      if ($eq(skill, $d(["Honesty", "Alertness", "Laughter", "Performance", "Wonder", "Spellcasting"]).get($get(p, "heart")))) {
        add(1, $n.lower($get(p, "heart")));
      }
      if ((($get(p, "heart") === "Kindness") && (ctx === "befriend" || ctx === "heal"))) {
        add(1, "kindness");
      }
      if (((skill === "Technology") && $T($get(p, "items").get("toolkit")))) {
        add(1, "toolkit");
      }
      if (((skill === "Athletics") && $T($get(p, "items").get("rope")))) {
        add(1, "rope");
      }
      if ($in("Knack", $get(p, "on"))) {
        add(1, "knack");
      }
      if (((ctx === "befriend") && $in("Kindred", $get(p, "on")))) {
        add(2, "kindred tongue");
      }
      if ($T(self.companion_here())) {
        add((($get(p, "heart") === "Loyalty") ? 2 : 1), "a friend's help");
      }
      if (($T(self.tired()) && $in($get(SKILL_ESSENCE, skill), ["Smarts", "Social"]) && (skill !== "Spellcasting"))) {
        add(-1, "tired");
      }
      return [n, why];
    },
    roll_rank: $static((rank) => {
      let rolls;
      if ((rank <= 0)) {
        return [0, false];
      }
      rolls = (($439) => {
        const $r = [];
        let s;
        for (const $440 of $439) {
          s = $440;
          $r.push([random.randint(1, s), s]);
        }
        return $r;
      })($get(RANK_DICE, $min2(rank, (AUTO_RANK - 1))));
      return [$b.sum((($441) => {
        const $r = [];
        let v, _;
        for (const $442 of $441) {
          const $443 = $u($442);
          v = $443[0];
          _ = $443[1];
          $r.push(v);
        }
        return $r;
      })(rolls)), (($444) => {
        let v, s;
        for (const $445 of $444) {
          const $446 = $u($445);
          v = $446[0];
          s = $446[1];
          if ($eq(v, s)) return true;
        }
        return false;
      })(rolls)];
    }),
    test: $f(function (skills, dif, label = null, shift = 0, edge = 0, ctx = null, quiet = false, rank = null) {
      const self = this;
      let p, base, best, r, sh, why, trained, e, d20, crit, margin, other, sk, total, what, rolls;
      if (typeof skills === "string") {
        skills = [skills];
      }
      p = self.p;
      base = (s) => {
        return ((rank == null) ? $get(p, "skills").get(s, 0) : rank);
      };
      best = $b.max(skills, ((s) => ($add(base(s), $get(self.shifts(s, ctx), 0)) + ($in(s, $get(p, "specs")) ? 0.5 : 0))), null);
      r = base(best);
      {
        const $447 = self.shifts(best, ctx);
        const $448 = $u($447);
        sh = $448[0];
        why = $448[1];
      }
      sh = $iadd(sh, shift);
      trained = ((r > 0) || (rank != null));
      if ($in("Edge", $get(p, "on"))) {
        edge = (edge + 1);
      }
      if (!$T(trained)) {
        edge = (edge - 1);
      }
      e = ($T(trained) ? $add(r, sh) : $max2(0, sh));
      d20 = random.randint(1, 20);
      if ($T(edge)) {
        other = random.randint(1, 20);
        d20 = ((edge > 0) ? $max2(d20, other) : $min2(d20, other));
      }
      crit = false;
      if ((e >= AUTO_RANK)) {
        { const $449 = 0, $450 = $max2(dif, d20);
          sk = $449;
          total = $450;
        }
      } else if (($in(best, $get(p, "specs")) && (rank == null) && (e <= 6))) {
        rolls = (() => {
          const $r = [];
          let k;
          for (let $452 = 1, $452e = (e + 1); $452 < $452e; $452 += 1) {
            k = $452;
            $r.push([random.randint(1, $get($get(RANK_DICE, k), 0)), $get($get(RANK_DICE, k), 0)]);
          }
          return $r;
        })();
        sk = ($T(rolls) ? $b.max((($453) => {
          const $r = [];
          let v, _;
          for (const $454 of $453) {
            const $455 = $u($454);
            v = $455[0];
            _ = $455[1];
            $r.push(v);
          }
          return $r;
        })(rolls)) : 0);
        crit = (($456) => {
          let v, s;
          for (const $457 of $456) {
            const $458 = $u($457);
            v = $458[0];
            s = $458[1];
            if ($eq(v, s)) return true;
          }
          return false;
        })(rolls);
        total = $add(d20, sk);
      } else {
        {
          const $459 = self.roll_rank(e);
          const $460 = $u($459);
          sk = $460[0];
          crit = $460[1];
        }
        total = $add(d20, sk);
      }
      margin = $sub(total, dif);
      self.crit = ($T(crit) ? (margin >= 0) : crit);
      if (!$T(quiet)) {
        what = $fmt("%s %s", [best, ((e > 0) ? die_name(e) : "no die")]);
        if (($in(best, $get(p, "specs")) && (rank == null))) {
          what = $iadd(what, " (specialized)");
        }
        if ($T(sh)) {
          what = $iadd(what, $fmt(" (%s%d: %s)", [((sh > 0) ? "+" : ""), sh, $n.join(", ", $add(why, ($T(shift) ? ["help"] : [])))]));
        }
        if ($T(edge)) {
          what = $iadd(what, $fmt1(", %s", ((edge > 0) ? "Edge" : "Snag")));
        }
        if (!$T(trained)) {
          what = $iadd(what, ", untrained");
        }
        self.say($fmt("[%s%s: d20 %d + %d = %d vs %d: %s]", [($T(label) ? (label + ", ") : ""), what, d20, sk, total, dif, ($T(self.crit) ? "CRITICAL!" : ((margin >= 0) ? "success" : ((d20 === 1) ? "fumble!" : "no good")))]), "roll");
      }
      if (((d20 === 1) && (margin < 0))) {
        self.gain_fp(1, "for a glorious fumble");
      }
      return margin;
    }, ["skills", "dif", "label", "shift", "edge", "ctx", "quiet", "rank"]),
    ok: $f(function (...a) {
      const self = this;
      const kw = $rest(a);
      return ($K(self.test, self, [...a], {}, kw) >= 0);
    }, [], "last"),
    gain_fp: function (n, why) {
      const self = this;
      { const $462 = self.p, $463 = "fp"; $set($462, $463, $iadd($get($462, $463), n)); }
      { const $464 = self.p, $465 = "fp_total"; $set($464, $465, $iadd($get($464, $465), n)); }
      self.say($fmt("+%d Friendship Point%s, %s.", [n, ((n > 1) ? "s" : ""), why]), "gold");
      return null;
    },
    tired: function () {
      const self = this;
      return ($sub(self.turn, $get(self.p, "slept")) > (18 * 60));
    },
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("%s %d:%02d %s", [t.strftime("%a"), ($modn((t.hour - 1), 12) + 1), t.minute, ((t.hour < 12) ? "am" : "pm")]);
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _;
      before = self.phase();
      for (let $466 = 0, $466e = Math.floor(minutes / 30); $466 < $466e; $466 += 1) {
        _ = $466;
        self.turn = (self.turn + 30);
        self.daily();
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
    daily: function () {
      const self = this;
      if (((self.now().hour === 6) && !$in($fmt1("morning:%d", self.day_no()), self.flags))) {
        self.flags.add($fmt1("morning:%d", self.day_no()));
        self.morning();
      }
      return null;
    },
    morning: function () {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "fp") < 3)) {
        $set(p, "fp", 3);
        self.say("A new day! Your friends' good wishes are with you. (Friendship Points back up to 3.)", "gold");
      }
      if ((self.now().weekday() === 5)) {
        self.say("Saturday! Lantern Night is tonight, at sunset.", "quest");
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "ready_throw"), "t T", $attr(self, "ready_befriend"), "c C", $attr(self, "choose_power")])));
    },
    steps: function () {
      const self = this;
      return (($T($get(self.p, "flying")) && (self.area.kind === "city")) ? 2 : 1);
    },
    can_stand: function (x, y) {
      const self = this;
      let a, p, t;
      { const $467 = self.area, $468 = self.p;
        a = $467;
        p = $468;
      }
      t = $get($get(a.grid, y), x);
      if (($T($get(p, "flying")) && (a.kind === "city"))) {
        return ($in(t, WALKABLE) || $in(t, WATER) || $in(t, FLY_OVER));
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
          const $469 = random.choice(DIRS);
          const $470 = $u($469);
          dx = $470[0];
          dy = $470[1];
        }
        self.say("Eeeeek! Your hooves gallop off without you!", "mad");
      }
      if ($T($get(p, "held"))) {
        { const $471 = p, $472 = "held"; $set($471, $472, ($get($471, $472) - 1)); }
        self.say(($T(p.get("held_by")) ? "You're held fast! You wriggle." : "You pull yourself together."), "bad");
        self.end_turn();
        return null;
      }
      moved = false;
      for (let $473 = 0, $473e = self.steps(); $473 < $473e; $473 += 1) {
        i = $473;
        r = $K(self.step, self, [dx, dy], {first: (i === 0)});
        if ((r === "moved")) {
          moved = true;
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
    TOUCHABLE: new $S(["shelf", "case", "bed", "desk", "oven", "fireplace", "barrel", "plant", "rack", "toys", "scope", "lantern_dark", "lantern_lit", "window", "fountain", "well", "gate", "crate", "cottage", "cottage2", "cottage3", "timber", "stonewall", "hall", "tower", "belltower", "ruin", "rock", "orchard", "tree", "pine", "haybale", "table", "hedge", "fence", "reeds", "lamp", "counter"]),
    step: $f(function (dx, dy, first = true) {
      const self = this;
      let a, x, y, mob, t, link, behind, side;
      a = self.area;
      { const $475 = $add($get(self.pos, 0), dx), $476 = $add($get(self.pos, 1), dy);
        x = $475;
        y = $476;
      }
      if (!($T(a.inside(x, y)))) {
        if (!$T(first)) {
          return "blocked";
        }
        if ((a.kind === "inside")) {
          self.go_outside();
        } else if ((a.kind === "city")) {
          side = ((y < 0) ? "n" : ($ge(y, a.h) ? "s" : ((x < 0) ? "w" : "e")));
          self.say(($get(EDGE_ROADS, side) + " Not this week, though. This week it's Lantern Night."), "info");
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
        if ($T(mob.hostile)) {
          if (($T($get(self.p, "freak")) && ($get($get(self.p, "freak"), "kind") === "run"))) {
            self.say("You can't make yourself go near it!", "mad");
            self.end_turn();
            return "done";
          }
          self.attack(mob);
          self.end_turn();
        } else if ((mob.pet != null)) {
          self.catch_pet(mob);
        } else if (($T(mob.ally) || $T(mob.tamed) || $T(mob.crowd))) {
          if (($T(mob.tamed) && (random.random() < 0.25))) {
            self.npc_say(mob, mob.greet);
          } else if (($T(mob.crowd) && (random.random() < 0.25))) {
            self.say($fmt1("You squeeze past %s. 'Ooh, excuse me!'", mob.title), "info");
          }
          { const $477 = $get(self.pos, 0), $478 = $get(self.pos, 1), $479 = [x, y];
            mob.x = $477;
            mob.y = $478;
            self.pos = $479;
          }
          return "moved";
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
      if (($T(link) && (t === "door" || t === "mineshaft" || t === "woodpath" || t === "cloudstair" || t === "boathouse" || t === "keepgate" || t === "hatch"))) {
        if (!$T(first)) {
          return "blocked";
        }
        self.enter_link(link, x, y);
        return "done";
      }
      if (($in([x, y], a.signs) || (t === "sign_n"))) {
        if ($T(first)) {
          self.say(("A signpost. " + $get(EDGE_ROADS, a.signs.get([x, y], "n"))), "info");
        }
        return ($T(first) ? "done" : "blocked");
      }
      if (($in(t, self.TOUCHABLE) && !($T(self.can_stand(x, y))))) {
        if ($T(first)) {
          self.touch(t, x, y);
          return "done";
        }
        return "blocked";
      }
      if (((a.kind === "city") && $in(t, WATER) && !($T(self.can_stand(x, y))))) {
        if ($T(first)) {
          self.say($fmt1("%s: cool, wet and deep. You'd need wings to cross it, or a bridge.", cap(district(x, y))), "info");
          self.sound.play("bump");
          return "done";
        }
        return "blocked";
      }
      if (!($T(self.can_stand(x, y)))) {
        if ($T(first)) {
          self.bump();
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
      let a, p, t, spots, m;
      { const $480 = self.area, $481 = self.p;
        a = $480;
        p = $481;
      }
      if ($T($get(p, "flying"))) {
        return false;
      }
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        if ($T($K(self.ok, self, ["Acrobatics", 12], {label: "keeping your hooves"}))) {
          self.say("A slick of mud! You skid, wobble, and stay up.", "good");
        } else {
          self.say("A slick of mud! Your hooves go one way and you go the other.", "bad");
          self.flash(x, y);
          self.hurt(1, "Splat");
          for (const $483 of a.mobs) {
            m = $483;
            if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 10))) {
              m.aware = true;
            }
          }
        }
      }
      t = $get($get(a.grid, y), x);
      if ((t === "thorns")) {
        if (!($T($K(self.ok, self, ["Conditioning", 10], {quiet: true})))) {
          self.hurt(1, "Thorns! Ow, ow, ow");
        }
        return true;
      }
      if ((t === "gap")) {
        if (($get(p, "origin") === "Pegasus")) {
          return false;
        }
        if (($T($get(p, "items").get("cloud boots")) || $in("Wings", $get(p, "on")))) {
          self.say($fmt1("The cloud's thin here, but your %s hold you up.", ($T($get(p, "items").get("cloud boots")) ? "cloud boots" : "wings")), "info");
          return false;
        }
        self.say("The cloud's too thin here! You fall right through... and land, WHUMP, back where you came in.", "bad");
        self.pos = $b.list(a.start);
        self.hurt(1, "Oof");
        return false;
      }
      if ((t === "deep")) {
        if ($T($get(p, "items").get("bubble charm"))) {
          self.say("You wade into the deep water, breathing bubbles.", "info");
        } else if (!($T($K(self.ok, self, ["Athletics", 12], {quiet: true})))) {
          self.hurt(1, "You swallow half the pond");
        } else {
          self.say("You swim through the deep water.", "info");
        }
        return true;
      }
      if ((t === "spring")) {
        spots = (($486) => {
          const $r = [];
          let sx, sy;
          for (const $487 of $486) {
            const $488 = $u($487);
            sx = $488[0];
            sy = $488[1];
            if (!(((($b.abs($sub(sx, x)) + $b.abs($sub(sy, y))) > 4) && !($T(a.mob_at(sx, sy)))))) continue;
            $r.push([sx, sy]);
          }
          return $r;
        })(self.floor_spots(a));
        if ($T(spots)) {
          self.pos = $b.list(random.choice(spots));
          self.say("BOING! A loose spring flings you across the attic.", "mad");
        }
        return false;
      }
      if ((t === "mist")) {
        if ((($get(p, "heart") === "Laughter") || $T($K(self.ok, self, ["Performance", 10], {quiet: true})))) {
          self.say("Grey mist curls round your hooves. You hum a silly tune at it, and it backs off.", "info");
        } else {
          $set(p, "held", 1);
          $set(p, "held_by", false);
          self.say("Grey mist settles on you. Everything seems so... pointless. You just stand there a moment.", "mad");
        }
        return false;
      }
      if ((t === "rubble")) {
        self.say("You pick your way over the rubble.", "info");
        return true;
      }
      if ((t === "mud")) {
        self.say("Squelch.", "info");
        return true;
      }
      return false;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, now, k, fr, mob, px, py, tx, ty;
      { const $490 = self.p, $491 = self.area;
        p = $490;
        a = $491;
      }
      before = self.phase();
      self.turn = (self.turn + 1);
      now = self.phase();
      if (!$eq(now, before)) {
        if ((a.kind === "city")) {
          self.say($get($d(["dawn", "The sun comes up over Pebble Hill.", "day", "Another lovely day in Clover Vale.", "dusk", "The sun goes down behind the Hollow Wood. The lantern posts flicker on.", "night", "Night. The valley goes quiet, and the gloomlings come out."]), now), "info");
        }
        self.night_and_day();
      }
      if (($mod(self.turn, 30) === 0)) {
        self.daily();
        if ($T(self.overlay)) {
          return null;
        }
      }
      if ((($mod(self.turn, 60) === 0) && $lt($get(p, "health"), self.max_health()) && !($T($get(p, "out"))))) {
        { const $492 = p, $493 = "health"; $set($492, $493, ($get($492, $493) + 1)); }
      }
      if ($lt($get(p, "sc"), $get(p, "skills").get("Spellcasting", 0))) {
        { const $494 = p, $495 = "sc"; $set($494, $495, ($get($494, $495) + 1)); }
      }
      for (const $496 of $b.list($get(p, "on"))) {
        k = $496;
        { const $497 = $get(p, "on"), $498 = k; $set($497, $498, ($get($497, $498) - 1)); }
        if (($get($get(p, "on"), k) <= 0)) {
          $del($get(p, "on"), k);
          self.power_ends(k);
        }
      }
      fr = $get(p, "freak");
      if ($T(fr)) {
        { const $499 = fr, $500 = "turns"; $set($499, $500, ($get($499, $500) - 1)); }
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
          const $501 = self.pos;
          const $502 = $u($501);
          px = $502[0];
          py = $502[1];
        }
        for (const $503 of $b.list(a.traps)) {
          const $504 = $u($503);
          tx = $504[0];
          ty = $504[1];
          if (((($b.abs($sub(tx, px)) + $b.abs($sub(ty, py))) <= 1) && (random.random() < (0.15 + $mul(0.04, $get(p, "skills").get("Alertness", 0)))))) {
            a.traps.discard([tx, ty]);
            $set(a.items, [tx, ty], "trap");
            self.say("You spot a slick of mud on the floor. Nearly!", "info");
          }
        }
      }
      self.render();
      self.first_sight();
      for (const $505 of $b.list(a.mobs)) {
        mob = $505;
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
          if ((($get(p, "health") <= 0) && !($T($get(p, "out"))))) {
            self.defeated();
            return null;
          }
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
      return $in("Hush", $get(self.p, "on"));
    },
    monster_act: function (mob) {
      const self = this;
      let m, steps, _;
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.stuck)) {
        mob.stuck = (mob.stuck - 1);
        if (!$T(mob.stuck)) {
          self.say($fmt1("%s shakes itself and comes on again!", cap(self.the(mob))), "bad");
        }
        return null;
      }
      if ($T(mob.calm)) {
        mob.calm = (mob.calm - 1);
        self.drift(mob);
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $506 = 0, $506e = steps; $506 < $506e; $506 += 1) {
        _ = $506;
        if ((!$in(mob, self.area.mobs) || !$T(mob.hostile) || (($get(self.p, "health") <= 0) && !($T($get(self.p, "out")))))) {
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
        const $507 = self.pos;
        const $508 = $u($507);
        px = $508[0];
        py = $508[1];
      }
      { const $509 = $sub(px, mob.x), $510 = $sub(py, mob.y);
        dx = $509;
        dy = $510;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if ($T($get(self.p, "out"))) {
        if (((dist === 1) && (random.random() < 0.3))) {
          self.say($mod(random.choice(["%s braids your tail into knots.", "%s draws a moustache on you in berry juice.", "%s pokes you. You don't notice.", "%s puts a daisy behind your ear. How rude."]), cap(self.the(mob))), "mad");
          if (($in("thief", m.traits) && $T($get(self.p, "coins")))) {
            { const $511 = self.p, $512 = "coins"; $set($511, $512, ($get($511, $512) - 1)); }
            self.say("And a coin from your saddlebag.", "bad");
          }
        }
        return true;
      }
      if (($T(self.hidden_now()) && (dist > 1))) {
        mob.aware = false;
      }
      if (!$T(mob.aware)) {
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 7) && !($T(self.hidden_now())) && !($T($K(self.ok, self, ["Infiltration", 9], {quiet: true})))))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((mob.flee > 0)) {
        mob.flee = Math.max(0, (mob.flee - 1));
        for (const $514 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $515 = $u($514);
          sx = $515[0];
          sy = $515[1];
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
      if (($in("talker", m.traits) && (mob.health <= Math.floor(mob.maxhealth / 3)) && !$T(mob.boss) && (random.random() < 0.3))) {
        mob.flee = 6;
        self.say($fmt1("%s turns tail and runs!", cap(self.the(mob))), "info");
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
      for (const $516 of $slice(order, null, 2)) {
        const $517 = $u($516);
        sx = $517[0];
        sy = $517[1];
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          break;
        }
      }
      return false;
    },
    spawn_city: function () {
      const self = this;
      let a, px, py, night, h, day, kinds, _, x, y;
      a = self.area;
      {
        const $518 = self.pos;
        const $519 = $u($518);
        px = $519[0];
        py = $519[1];
      }
      a.mobs = (($520) => {
        const $r = [];
        let m;
        for (const $521 of $520) {
          m = $521;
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
      if (($b.sum((($522) => {
        const $r = [];
        let m;
        for (const $523 of $522) {
          m = $523;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (2 + Math.floor(day / 2)))) {
        return null;
      }
      kinds = ($T(night) ? ["gloomling", "gloomling", "shadowbat"] : ["bully", "goose"]);
      for (let $524 = 0, $524e = 20; $524 < $524e; $524 += 1) {
        _ = $524;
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
    harm: function (mob, n) {
      const self = this;
      if (($in("armour", $get(MONSTERS, mob.kind).traits) && !$T(self.crit) && (random.random() < 0.5))) {
        self.say("CLANG! It's armoured, and that just bounced off.", "info");
        return 0;
      }
      return n;
    },
    attack: function (mob) {
      const self = this;
      let m;
      m = $get(MONSTERS, mob.kind);
      self.break_cover();
      if (($K(self.test, self, [["Might", "Finesse"], $attr(m, "defense")], {label: "scuffling"}) < 0)) {
        self.say($fmt1("You swing a hoof at %s and miss.", self.the(mob)), "info");
        self.sound.play("miss");
        return null;
      }
      self.wound(mob, self.harm(mob, ($T(self.crit) ? 2 : 1)), $fmt("You %s %s", [random.choice(["bonk", "bop", "boop", "bump"]), self.the(mob)]));
      return null;
    },
    wound: function (mob, n, text) {
      const self = this;
      if ((n <= 0)) {
        self.say((text + ", to no effect!"), "bad");
        self.sound.play("miss");
        return null;
      }
      mob.health = $sub(mob.health, n);
      mob.aware = true;
      mob.calm = 0;
      self.flash(mob.x, mob.y);
      self.say($add(text, $fmt1(". (%d Health)", n)), "good");
      if ((mob.health <= 0)) {
        self.defeat(mob);
      } else {
        self.sound.play("hit");
      }
      return null;
    },
    defeat: function (mob) {
      const self = this;
      let a, m, how;
      a = self.area;
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      m = $get(MONSTERS, mob.kind);
      if ($in("spook", m.traits)) {
        how = "It fades away with a sad little sigh.";
      } else if ((m.soothe === "Technology")) {
        how = "It winds down with a sorry little sproing.";
      } else if ($in("talker", m.traits)) {
        how = "That's enough for them! They stomp off, grumbling.";
      } else {
        how = random.choice(["It's had enough, and scurries off into the dark.", "It flops over, sulks, and slinks away.", "It runs off with its tail between its legs."]);
      }
      self.say($fmt("%s is beaten! %s", [cap(self.the(mob)), how]), "good");
      self.sound.play("kill");
      if ($T($getattr(mob, "stone", null))) {
        $set(a.items, [mob.x, mob.y], "stone");
        self.say("Something glowing falls to the floor: a Heartstone!", "gold");
        self.gain_fp(1, $fmt1("for standing up to %s", self.the(mob)));
      }
      if (($T(mob.leader) || $in(mob.kind, ["gloom", "wyrm"]))) {
        self.flags.add("agent_done");
        self.say("The Gloom is beaten! It shrinks to a wisp of grey and blows away on the wind, out over the hills.", "quest");
        self.gain_fp(2, "for saving Lantern Night from the Greymist");
        if (((mob.kind === "wyrm") && (self.area.site === "hall"))) {
          self.say("The hall cheers. Now: the Great Lantern!", "quest");
        }
      }
      return null;
    },
    monster_attack: function (mob) {
      const self = this;
      let p, m, name, sk, _, n;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      name = cap(self.the(mob));
      {
        const $526 = self.roll_rank(m.atk);
        const $527 = $u($526);
        sk = $527[0];
        _ = $527[1];
      }
      if ($lt($add(random.randint(1, 20), sk), self.defense("Speed"))) {
        self.say($fmt1("%s lunges at you; you skip out of the way!", name), "good");
        self.sound.play("miss");
        return null;
      }
      self.hurt(m.dmg, $fmt("%s %s you", [name, random.choice((!$in("talker", m.traits) ? ["bumps", "nips", "thumps", "wallops"] : ["shoves", "kicks", "bumps", "thumps"]))]));
      if ((($get(p, "health") > 0) && $in("grab", m.traits))) {
        $set(p, "held", 1);
        $set(p, "held_by", true);
        self.say("It grabs you and won't let go!", "bad");
      }
      if ((($get(p, "health") > 0) && $in("gloomy", m.traits) && ($get(p, "heart") !== "Laughter") && (random.random() < 0.4))) {
        $set(p, "held", 1);
        $set(p, "held_by", false);
        self.say("Its touch is cold and grey. For a moment you can't think why you'd bother doing anything at all.", "mad");
      }
      if (($in("thief", m.traits) && ($get(p, "coins") > 0))) {
        n = $min2($get(p, "coins"), random.randint(1, 4));
        { const $528 = p, $529 = "coins"; $set($528, $529, $sub($get($528, $529), n)); }
        mob.stolen = $add($getattr(mob, "stolen", 0), n);
        self.say($fmt("%s grabs %d coin%s from your saddlebag!", [name, n, ((n > 1) ? "s" : "")]), "bad");
      }
      return null;
    },
    hurt: function (n, text) {
      const self = this;
      let p;
      p = self.p;
      { const $530 = p, $531 = "health"; $set($530, $531, $sub($get($530, $531), n)); }
      self.say($fmt("%s! (%d Health)", [text, n]), "bad");
      self.flash(...self.pos);
      self.sound.play("hurt");
      if (($T($get(p, "flying")) && ($get(p, "health") <= 0))) {
        self.fall();
      }
      if ((($get(p, "health") <= 0) && !($T($get(p, "out"))) && !$T(self.busy))) {
        self.shell.after(1, $attr(self, "defeated_check"));
      }
      return null;
    },
    defeated_check: function () {
      const self = this;
      if ((($get(self.p, "health") <= 0) && !($T($get(self.p, "out"))) && !$T(self.overlay))) {
        self.defeated();
      }
      return null;
    },
    fall: function () {
      const self = this;
      let p;
      p = self.p;
      $set(p, "flying", false);
      self.say("You tumble out of the sky. Oof.", "bad");
      if (((self.area.kind === "city") && $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
        self.splash();
      }
      return null;
    },
    splash: function () {
      const self = this;
      let a, x, y, best, r, dx, dy;
      a = self.area;
      {
        const $532 = self.pos;
        const $533 = $u($532);
        x = $533[0];
        y = $533[1];
      }
      best = null;
      for (let $534 = 1, $534e = 14; $534 < $534e; $534 += 1) {
        r = $534;
        for (let $535 = -r, $535e = (r + 1); $535 < $535e; $535 += 1) {
          dx = $535;
          for (const $536 of ((Math.abs(dx) !== r) ? [-r, r] : $b.range(-r, (r + 1)))) {
            dy = $536;
            if (($T(a.inside((x + dx), $add(y, dy))) && $in($get($get(a.grid, $add(y, dy)), (x + dx)), CITY_GROUND) && !($T(a.mob_at((x + dx), $add(y, dy)))))) {
              best = [(x + dx), $add(y, dy)];
              break;
            }
          }
          if ($T(best)) {
            break;
          }
        }
        if ($T(best)) {
          break;
        }
      }
      if ($T(best)) {
        self.pos = $b.list(best);
      }
      self.say("SPLASH. You paddle to the bank, dripping.", "bad");
      return null;
    },
    monster_ranged: function (mob) {
      const self = this;
      let m, rank, n, what, name, sk, _;
      m = $get(MONSTERS, mob.kind);
      {
        const $537 = m.ranged;
        const $538 = $u($537);
        rank = $538[0];
        n = $538[1];
        what = $538[2];
      }
      name = cap(self.the(mob));
      self.sound.play("spell");
      self.fly(self.line_path([mob.x, mob.y], $b.tuple(self.pos)), "bolt");
      {
        const $539 = self.roll_rank(rank);
        const $540 = $u($539);
        sk = $540[0];
        _ = $540[1];
      }
      if ($lt($add(random.randint(1, 20), sk), self.defense("Speed"))) {
        self.say($fmt("%s %s at you; you duck.", [name, what]), "info");
        return null;
      }
      self.hurt(n, $fmt("%s %s at you", [name, what]));
      return null;
    },
    defeated: function () {
      const self = this;
      let p, a;
      p = self.p;
      a = self.area;
      $set(p, "out", 3);
      $set(p, "fainted", false);
      $set(p, "held", 0);
      $set(p, "flying", false);
      self.walking = null;
      a.knockouts = (a.knockouts + 1);
      self.say($add(random.choice(["You're DEFEATED! Too worn out to go on, you lie down in a heap.", "That's it: your legs fold up under you. DEFEATED.", "You sit down hard, all the fight gone out of you. DEFEATED."]), $fmt1(" (%d turns)", $get(p, "out"))), "bad");
      self.sound.play("death");
      self.busy = true;
      self.shell.after(300, $attr(self, "out_step"));
      return null;
    },
    come_to: function () {
      const self = this;
      let p, a, gone, m;
      p = self.p;
      a = self.area;
      if ($T($get(p, "fainted"))) {
        $set(p, "fainted", false);
        self.say("You come round. Was that you squeaking?", "good");
        self.render();
        return null;
      }
      $set(p, "health", Math.max(1, Math.floor((self.max_health() + 1) / 2)));
      self.say($fmt1("You pick yourself up and shake out your mane. (Health %d)", $get(p, "health")), "good");
      if (((a.kind !== "inside") && (a.knockouts >= 3))) {
        self.carried_out();
        return null;
      }
      gone = [];
      for (const $541 of $b.list(a.mobs)) {
        m = $541;
        if (($T(m.hostile) && !$T(m.boss) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 4))) {
          if ((a.kind === "city")) {
            $n.remove(a.mobs, m);
            $n.append(gone, m);
          } else {
            m.calm = 8;
            m.aware = false;
          }
        }
      }
      if ($T(gone)) {
        self.say($fmt("%s wanders off, very pleased with %s.", [cap(self.the($get(gone, 0))), (($b.len(gone) === 1) ? "itself" : "themselves")]), "info");
      }
      self.render();
      return null;
    },
    carried_out: function () {
      const self = this;
      let p, night, sid, area;
      p = self.p;
      self.cache = (($542) => {
        const $r = new $D();
        let k, v;
        for (const $543 of $542) {
          const $544 = $u($543);
          k = $544[0];
          v = $544[1];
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
      $set(p, "health", self.max_health());
      $set(p, "held", 0);
      $set(p, "flying", false);
      night = !(((7 <= self.now().hour) && (self.now().hour < 20)));
      sid = ($T(night) ? "home" : "healer");
      area = self.get_area(["bld", sid]);
      self.city_pos = $b.list(self.door_of(sid));
      { const $546 = area, $547 = $b.list(self.bed_spot(area));
        self.area = $546;
        self.pos = $547;
      }
      if ($T(night)) {
        self.say(fill($fmt1("You wake up in your own bed, %s, tucked in. Somepony carried you home. Your little {sib} is fast asleep at the foot of the bed.", self.date_text()), self.world), "quest");
      } else {
        self.say($fmt1("You wake up in the Healer's Cottage, %s, with a bandage on your nose. 'Somepony found you and carried you here,' says Nurse. 'Go gently, now.'", self.date_text()), "quest");
      }
      self.layout();
      self.save();
      return null;
    },
    first_sight: function () {
      const self = this;
      let a, m, mon, first, d20, sk, _, will, scared;
      a = self.area;
      for (const $548 of a.mobs) {
        m = $548;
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
        self.say($fmt1("You see %s!", ($T(m.boss) ? self.the(m) : an(m.name))), "bad");
        if (($T(first) && $T($K(self.ok, self, ["Culture", 12], {quiet: true})))) {
          self.say($fmt1("You know about these: %s.", $attr(mon, "hint")), "mad");
        }
        if ($T(mon.scare)) {
          d20 = random.randint(1, 20);
          {
            const $550 = self.roll_rank(mon.scare);
            const $551 = $u($550);
            sk = $551[0];
            _ = $551[1];
          }
          will = self.defense("Smarts");
          scared = $ge($add(d20, sk), will);
          self.say($fmt("[Scariness: d20 %d + %d = %d vs your Willpower %d: %s]", [d20, sk, $add(d20, sk), will, ($T(scared) ? "the jitters!" : "you keep your nerve")]), "roll");
          if ($T(scared)) {
            self.freak_out();
            return null;
          }
        }
      }
      return null;
    },
    freak_out: function () {
      const self = this;
      let p, kind;
      p = self.p;
      kind = random.choice(["freeze", "run", "faint", "giggle"]);
      self.sound.play("horror");
      if ((kind === "freeze")) {
        $set(p, "held", 1);
        $set(p, "held_by", false);
        self.say("You freeze, like a bunny in a lantern beam.", "mad");
        return null;
      }
      if ((kind === "faint")) {
        self.say("You faint clean away. Flump.", "mad");
        $set(p, "out", 2);
        $set(p, "fainted", true);
        self.walking = null;
        self.busy = true;
        self.shell.after(300, $attr(self, "out_step"));
        return null;
      }
      $set(p, "freak", $d(["kind", kind, "turns", ((kind === "run") ? 4 : 20)]));
      self.say($get($d(["run", "You panic and gallop round in circles!", "giggle", "You get the nervous giggles. You can't stop! Nopony can make out a word you say."]), kind), "mad");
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
        const $552 = self.pos;
        const $553 = $u($552);
        px = $553[0];
        py = $553[1];
      }
      for (const $554 of a.mobs) {
        m = $554;
        if (($T(m.hostile) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 12))) {
          m.aware = true;
        }
      }
      return null;
    },
    throwables: function () {
      const self = this;
      return (($555) => {
        const $r = [];
        let n;
        for (const $556 of $555) {
          n = $556;
          if (!($T($get(self.p, "items").get(n)))) continue;
          $r.push(n);
        }
        return $r;
      })(THROWN);
    },
    ready_throw: function () {
      const self = this;
      let th;
      if (!($T(self.ready()))) {
        return null;
      }
      th = self.throwables();
      if (!$T(th)) {
        self.say("You've nothing to throw. The bakery sells berry pies, and the general store buckballs.", "info");
        return null;
      }
      if (($b.len(th) > 1)) {
        self.open_menu("Throw what?", $add((($557) => {
          const $r = [];
          let n;
          for (const $558 of $557) {
            n = $558;
            $r.push([cap($get($n.split($get($get(ITEMS, n), 0), ":"), 0)), (($n) => ((n = $n) => self.aim_throw(n)))(n)]);
          }
          return $r;
        })(th), [["Never mind", (() => null)]]));
        return null;
      }
      self.aim_throw($get(th, 0));
      return null;
    },
    aim_throw: function (n) {
      const self = this;
      self.aim = ["throw", n];
      self.say($fmt1("Throw the %s which way? (arrow keys, or tap)", n), "info");
      return null;
    },
    ready_befriend: function () {
      const self = this;
      let fr;
      if (!($T(self.ready()))) {
        return null;
      }
      fr = $get(self.p, "freak");
      if (($T(fr) && ($get(fr, "kind") === "giggle"))) {
        self.say("Hee hee hee. You can't get a word out.", "mad");
        return null;
      }
      self.aim = ["befriend"];
      self.say("Befriend which way? (arrow keys, or tap)", "info");
      return null;
    },
    aimed: function (dx, dy) {
      const self = this;
      let what;
      what = self.aim;
      self.aim = null;
      if (($get(what, 0) === "throw")) {
        self.throw($get(what, 1), dx, dy);
      } else if (($get(what, 0) === "befriend")) {
        self.befriend_at(dx, dy);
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
        const $559 = self.pos;
        const $560 = $u($559);
        x = $560[0];
        y = $560[1];
      }
      path = [];
      for (let $561 = 0, $561e = reach; $561 < $561e; $561 += 1) {
        _ = $561;
        { const $562 = $add(x, dx), $563 = $add(y, dy);
          x = $562;
          y = $563;
        }
        if ((!($T(a.inside(x, y))) || $in($get($get(a.grid, y), x), a.opaque) || (!$in($get($get(a.grid, y), x), WALKABLE) && !$in($get($get(a.grid, y), x), WATER) && !$in($get($get(a.grid, y), x), ["counter", "table", "desk", "crate", "barrel", "haybale", "fence", "hedge", "reeds"])))) {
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
    throw: function (n, dx, dy) {
      const self = this;
      let p, mob, path;
      p = self.p;
      {
        const $564 = self.target_in_line(dx, dy, 6);
        const $565 = $u($564);
        mob = $565[0];
        path = $565[1];
      }
      self.break_cover();
      { const $566 = $get(p, "items"), $567 = n; $set($566, $567, ($get($566, $567) - 1)); }
      if (!($T($get($get(p, "items"), n)))) {
        $del($get(p, "items"), n);
      }
      self.fly(path, ((n === "berry pie") ? "pie" : "ball"));
      self.sound.play("throw");
      self.noise();
      if ((mob == null)) {
        self.say(((n === "berry pie") ? "Splat. You pie the floor." : "The buckball bounces off into the distance."), "info");
      } else if (($K(self.test, self, ["Targeting", $attr($get(MONSTERS, mob.kind), "defense")], {label: "throwing"}) < 0)) {
        self.say($fmt1("You miss %s!", self.the(mob)), "info");
      } else if ((n === "berry pie")) {
        mob.stuck = ($T(self.crit) ? 5 : 3);
        mob.aware = true;
        self.flash(mob.x, mob.y, "pie");
        self.say($fmt1("SPLAT! %s gets a berry pie right in the face, and can't see a thing!", cap(self.the(mob))), "good");
      } else {
        self.wound(mob, self.harm(mob, ($T(self.crit) ? 2 : 1)), $fmt1("THWACK! The buckball bounces off %s", self.the(mob)));
      }
      self.end_turn();
      return null;
    },
    befriend_at: function (dx, dy) {
      const self = this;
      let mob, path;
      {
        const $570 = $K(self.target_in_line, self, [dx, dy, 3], {people: true});
        const $571 = $u($570);
        mob = $571[0];
        path = $571[1];
      }
      if ((mob == null)) {
        self.say("There's nothing there to make friends with.", "info");
        return null;
      }
      if (!$T(mob.hostile)) {
        if ((mob.pet != null)) {
          self.catch_pet(mob);
        } else if ($T(mob.tamed)) {
          self.start_talk(mob);
        } else {
          self.say($fmt1("%s is already friendly!", cap(($T(mob.kind) ? self.the(mob) : mob.title))), "info");
        }
        return null;
      }
      self.befriend(mob);
      self.end_turn();
      return null;
    },
    befriend: function (mob) {
      const self = this;
      let p, m, need, edge, shift;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      need = befriend_need(mob.kind);
      edge = ((($get(p, "heart") === "Laughter") && $in("spook", m.traits) && (m.soothe === "Performance")) ? 1 : 0);
      shift = ($in(("soft:" + mob.kind), self.flags) ? 2 : 0);
      self.break_cover();
      self.say($mod($get($d(["Animal Handling", "You hold out a hoof to %s and speak softly.", "Persuasion", "You talk to %s, kindly and honestly.", "Technology", "You feel around %s for its winding key.", "Performance", "You pull your silliest face at %s and do a little dance."]), m.soothe), self.the(mob)), "info");
      if (($K(self.test, self, [m.soothe, m.will], {label: "befriending", shift: shift, edge: edge, ctx: "befriend"}) < 0)) {
        mob.aware = true;
        self.say(($T(mob.boss) ? $fmt1("%s isn't ready to listen. Not yet.", cap(self.the(mob))) : $fmt1("%s doesn't want to know.", cap(self.the(mob)))), "info");
        return null;
      }
      mob.won = (mob.won + ($T(self.crit) ? 2 : 1));
      mob.calm = 2;
      if ($lt(mob.won, need)) {
        self.say($fmt("%s softens, just a little. (%d of %d)", [cap(self.the(mob)), mob.won, need]), "good");
        return null;
      }
      self.tame(mob);
      return null;
    },
    tame: function (mob) {
      const self = this;
      let p, m, greet, talk, lid;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      mob.hostile = false;
      mob.tamed = true;
      mob.aware = false;
      mob.stuck = 0;
      mob.home = [mob.x, mob.y];
      mob.roam = $bits("|", $bits("|", DUNGEON_FLOOR, CITY_GROUND), INSIDE_FLOOR);
      {
        const $573 = TAMED_TALK.get(mob.kind, $get(TAMED_TALK, m.soothe));
        const $574 = $u($573);
        greet = $574[0];
        talk = $574[1];
      }
      { const $575 = greet, $576 = $dict(talk);
        mob.greet = $575;
        mob.talk = $576;
      }
      mob.title = ($T(mob.boss) ? m.name : ("a friendly " + m.name));
      self.say($mod($get($d(["Animal Handling", "%s sniffs your hoof, and then nuzzles it. You've made a friend!", "Persuasion", "%s listens. Really listens. And then, slowly, smiles. You've made a friend!", "Technology", "You find the key on %s and wind it gently down. It ticks happily. You've made a friend!", "Performance", "%s giggles, then laughs, then laughs so hard the grey falls right off it. You've made a friend!"]), m.soothe), cap(self.the(mob))), "good");
      self.sound.play("level");
      { const $577 = p, $578 = "pals"; $set($577, $578, ($get($577, $578) + 1)); }
      if ($T($getattr(mob, "stolen", 0))) {
        { const $579 = p, $580 = "coins"; $set($579, $580, $iadd($get($579, $580), mob.stolen)); }
        self.say($fmt("%s gives you back your %d coins. 'Sorry.'", [cap(self.the(mob)), mob.stolen]), "gold");
        mob.stolen = 0;
      }
      if ($T($getattr(mob, "stone", null))) {
        lid = mob.stone;
        mob.stone = null;
        self.got_stone(lid, $fmt("%s gives you %s. 'Here. It was never mine, really.'", [cap(self.the(mob)), $get($get(self.world, "stones"), lid)]));
        self.gain_fp(2, $fmt1("for making a friend of %s", self.the(mob)));
      } else if (($T(mob.leader) || $in(mob.kind, ["gloom", "wyrm"]))) {
        self.flags.update(["agent_done", "agent_friend"]);
        self.say("The grey melts away like fog in the morning sun, and what's left is a small, shy wisp of mist with big eyes. 'Nopony ever asked me to the festival,' it whispers. 'Not once. Not in four hundred years.'", "quest");
        self.gain_fp(3, "for making a friend of the Greymist");
      } else if ((($get(p, "heart") === "Kindness") || ($mod($get(p, "pals"), 3) === 0))) {
        self.gain_fp(1, "for making a friend");
      }
      return null;
    },
    break_cover: function () {
      const self = this;
      if ($in("Hush", $get(self.p, "on"))) {
        $del($get(self.p, "on"), "Hush");
        self.power_ends("Hush");
      }
      return null;
    },
    talents: function () {
      const self = this;
      return $get($d(["Pegasus", ["Fly"], "Meadow pony", ["Buck"], "Unicorn", ["Telekinesis"]]), $get(self.p, "origin"));
    },
    TALENTS: $d(["Fly", "take to the air, over water and hedges and holes", "Buck", "a mighty kick: a monster, a stuck gate, a tree", "Telekinesis", "fetch something from four squares away, or hold a monster still"]),
    choose_power: function () {
      const self = this;
      let p, items, t, s, sc, label, cost, dif, aimed, what;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if (($T($get(p, "freak")) && ($get($get(p, "freak"), "kind") === "giggle"))) {
        self.say("Hee hee hee. You can't concentrate.", "mad");
        return null;
      }
      items = [];
      for (const $581 of self.talents()) {
        t = $581;
        label = t;
        if ((t === "Fly")) {
          label = ($T($get(p, "flying")) ? "Land" : "Fly");
        }
        $n.append(items, [$fmt("%s: %s", [label, $get(self.TALENTS, t)]), (($t) => ((t = $t) => self.use_power(t)))(t)]);
      }
      for (const $582 of $get(p, "spells")) {
        s = $582;
        {
          const $583 = $get(SPELLS, s);
          const $584 = $u($583);
          cost = $584[0];
          dif = $584[1];
          aimed = $584[2];
          what = $584[3];
        }
        $n.append(items, [$fmt("%s (-%d, DIF %d): %s", [s, cost, dif, what]), (($s) => ((s = $s) => self.use_power(s)))(s)]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      sc = $get(p, "skills").get("Spellcasting", 0);
      self.open_menu(("Talents and spells" + ($T($get(p, "spells")) ? $fmt(" (Spellcasting %s, now %s)", [die_name(sc), die_name($get(p, "sc"))]) : "")), items);
      return null;
    },
    use_power: function (pw) {
      const self = this;
      let p;
      p = self.p;
      if ((pw === "Fly")) {
        if ((self.area.kind === "inside")) {
          self.say("Not indoors! Think of the ceiling.", "info");
          return null;
        }
        $set(p, "flying", !($T($get(p, "flying"))));
        if ((!($T($get(p, "flying"))) && (self.area.kind === "city") && $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
          self.splash();
        }
        self.say(($T($get(p, "flying")) ? "You spread your wings and take off! Whee!" : "You flutter down to land."), "good");
        self.sound.play("spell");
        self.end_turn();
        return null;
      }
      if (((pw === "Buck" || pw === "Telekinesis") || $T($get($get(SPELLS, pw), 2)))) {
        self.aim = ["power", pw];
        self.say($fmt1("%s which way?", pw), "info");
        return null;
      }
      self.cast(pw);
      return null;
    },
    power_at: function (pw, dx, dy) {
      const self = this;
      if ((pw === "Buck")) {
        self.buck(dx, dy);
      } else if ((pw === "Telekinesis")) {
        self.telekinesis(dx, dy);
      } else {
        self.cast(pw, dx, dy);
      }
      return null;
    },
    cast: function (s, dx = 0, dy = 0) {
      const self = this;
      let p, cost, dif, aimed, what, mob, path, left, horn, _, n, m;
      p = self.p;
      {
        const $585 = $get(SPELLS, s);
        const $586 = $u($585);
        cost = $586[0];
        dif = $586[1];
        aimed = $586[2];
        what = $586[3];
      }
      mob = null;
      path = [];
      if ((s === "Sparkle Beam" || s === "Push Beam")) {
        {
          const $587 = self.target_in_line(dx, dy, 6);
          const $588 = $u($587);
          mob = $588[0];
          path = $588[1];
        }
        if ($T(mob)) {
          dif = $max2(dif, $attr($get(MONSTERS, mob.kind), "defense"));
        }
      }
      left = $sub($get(p, "sc"), cost);
      if ((left < 0)) {
        if ((-left >= $get(p, "health"))) {
          self.say("You're far too worn out to cast that. Rest a moment, and let your magic come back.", "info");
          return null;
        }
        $set(p, "sc", 0);
        self.hurt(-left, "You push yourself to cast it, and it takes it out of you");
      } else {
        $set(p, "sc", left);
      }
      if ((s === "Sparkle Beam" || s === "Push Beam")) {
        self.break_cover();
        self.noise();
      }
      self.sound.play("spell");
      horn = (($get(p, "origin") === "Unicorn") ? "horn" : "magic");
      if (($K(self.test, self, ["Spellcasting", dif], {label: ("casting " + s), rank: $get(p, "sc")}) < 0)) {
        self.say($fmt1("Your %s fizzles. Pfft.", horn), "info");
        self.end_turn();
        return null;
      }
      if ((s === "Sparkle Beam" || s === "Push Beam")) {
        self.fly(path, "bolt");
        if (!$T(mob)) {
          self.say("A beam of coloured light! It hits nothing. Pretty, though.", "info");
        } else {
          if ((s === "Push Beam")) {
            for (let $590 = 0, $590e = 3; $590 < $590e; $590 += 1) {
              _ = $590;
              if ($T(self.can_go(mob, $add(mob.x, dx), $add(mob.y, dy)))) {
                mob.x = $iadd(mob.x, dx);
                mob.y = $iadd(mob.y, dy);
              }
            }
          }
          self.wound(mob, self.harm(mob, ($T(self.crit) ? 2 : 1)), $fmt("Your beam %s %s", [((s === "Push Beam") ? "shoves" : "zaps"), self.the(mob)]));
        }
      } else if ((s === "Shield")) {
        $set($get(p, "on"), "Shield", 10);
        self.say("A shimmering shield pops up around you.", "good");
      } else if ((s === "Mend")) {
        n = $min2(2, $sub(self.max_health(), $get(p, "health")));
        { const $591 = p, $592 = "health"; $set($591, $592, $iadd($get($591, $592), n)); }
        self.say($fmt1("Warm light knits you back together. (+%d Health)", n), "good");
      } else if ((s === "Glow")) {
        $set($get(p, "on"), "Glow", 60);
        self.say($fmt1("Your %s glows like a little lantern.", horn), "good");
      } else if ((s === "Knack")) {
        $set($get(p, "on"), "Knack", 10);
        self.say("You feel a knack for things coming on.", "good");
      } else if ((s === "Blink")) {
        self.blink(dx, dy);
      } else if ((s === "Butterfly Wings")) {
        $set($get(p, "on"), "Wings", 60);
        if ((self.area.kind !== "inside")) {
          $set(p, "flying", true);
        }
        self.say($fmt1("Shimmering butterfly wings sprout from your back!%s", ($T($get(p, "flying")) ? " You flutter up." : "")), "good");
      } else if ((s === "Kindred Tongue")) {
        $set($get(p, "on"), "Kindred", 20);
        self.say("The squeaks and growls around you turn into words.", "good");
      } else if ((s === "Hush")) {
        $set($get(p, "on"), "Hush", 20);
        for (const $593 of self.area.mobs) {
          m = $593;
          if (($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) > 1))) {
            m.aware = false;
          }
        }
        self.say("A hush falls around you. Nothing notices you now.", "good");
      } else if ((s === "Wayfinder")) {
        self.wayfind();
      }
      self.end_turn();
      return null;
    },
    blink: function (dx, dy) {
      const self = this;
      let a, x, y, best, k, nx, ny;
      a = self.area;
      {
        const $594 = self.pos;
        const $595 = $u($594);
        x = $595[0];
        y = $595[1];
      }
      best = null;
      for (let $596 = 1, $596e = 6; $596 < $596e; $596 += 1) {
        k = $596;
        { const $597 = $add(x, $mul(dx, k)), $598 = $add(y, $mul(dy, k));
          nx = $597;
          ny = $598;
        }
        if ((!($T(a.inside(nx, ny))) || $in($get($get(a.grid, ny), nx), a.opaque))) {
          break;
        }
        if (($T(self.can_stand(nx, ny)) && !($T(a.mob_at(nx, ny))) && !$in([nx, ny], a.links))) {
          best = [nx, ny];
        }
      }
      if (!$T(best)) {
        self.say("Flash! ...and you're right where you were.", "info");
        return null;
      }
      self.pos = $b.list(best);
      self.say("Flash! You're over there now.", "good");
      self.step_on(...best);
      return null;
    },
    compass: $static((dx, dy) => {
      let ns, ew;
      if ((!$T(dx) && !$T(dy))) {
        return "right here";
      }
      ns = ((dy < (-($b.abs(dx)) / 2)) ? "north" : ((dy > ($b.abs(dx) / 2)) ? "south" : ""));
      ew = ((dx < (-($b.abs(dy)) / 2)) ? "west" : ((dx > ($b.abs(dy) / 2)) ? "east" : ""));
      return $n.join("-", (($599) => {
        const $r = [];
        let w;
        for (const $600 of $599) {
          w = $600;
          if (!$T(w)) continue;
          $r.push(w);
        }
        return $r;
      })([ns, ew]));
    }),
    wayfind: function () {
      const self = this;
      let a, x, y, what, left, spots, lid, sx, sy, boss, spot;
      a = self.area;
      {
        const $601 = self.pos;
        const $602 = $u($601);
        x = $602[0];
        y = $602[1];
      }
      what = $or((($get(self.p, "origin") === "Unicorn") && "Your horn"), () => "Something");
      if ((a.kind === "dungeon")) {
        boss = (($603) => {
          let m;
          for (const $604 of $603) {
            m = $604;
            if (!($T($getattr(m, "stone", null)))) continue;
            return m;
          }
          return null;
        })(a.mobs);
        spot = ($T(boss) ? [boss.x, boss.y] : a.down);
        if (!$T(spot)) {
          self.say($fmt1("%s tugs you nowhere at all. There's nothing more to find down here.", what), "info");
          return null;
        }
        self.say($fmt("%s tugs you %s.", [what, self.compass($sub($get(spot, 0), x), $sub($get(spot, 1), y))]), "good");
        return null;
      }
      if ((a.kind === "inside")) {
        self.say("Indoors, all you can feel is the way out.", "info");
        return null;
      }
      left = (($605) => {
        const $r = [];
        let lid;
        for (const $606 of $605) {
          lid = $606;
          if (!((!$in(lid, self.returned) && !$in(lid, self.stones)))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(self.world, "leads"));
      if (!$T(left)) {
        self.say($fmt1("%s tugs you towards the Star Tower. You've found them all!", what), "good");
        return null;
      }
      spots = $d(["mine", MINE, "wood", WOODPATH, "cloud", CLOUDSTAIR, "lake", BOATHOUSE, "ruins", KEEPGATE, "attic", self.door_of("toyshop")]);
      lid = $b.min(left, ((l) => ($b.abs($sub($get($get(spots, l), 0), x)) + $b.abs($sub($get($get(spots, l), 1), y)))), null);
      {
        const $607 = $get(spots, lid);
        const $608 = $u($607);
        sx = $608[0];
        sy = $608[1];
      }
      self.say($fmt("%s tugs you %s, towards %s.", [what, self.compass($sub(sx, x), $sub(sy, y)), district(sx, sy)]), "good");
      self.learn((lid + "_known"));
      return null;
    },
    buck: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, m, key;
      a = self.area;
      { const $609 = $add($get(self.pos, 0), dx), $610 = $add($get(self.pos, 1), dy);
        x = $609;
        y = $610;
      }
      mob = ($T(a.inside(x, y)) ? a.mob_at(x, y) : null);
      t = ($T(a.inside(x, y)) ? $get($get(a.grid, y), x) : null);
      if (($T(mob) && !$T(mob.hostile))) {
        self.say("You wouldn't buck a friend!", "info");
        return null;
      }
      self.sound.play("bump");
      if ($T(mob)) {
        m = $get(MONSTERS, mob.kind);
        if (($K(self.test, self, ["Might", $attr(m, "defense")], {label: "bucking", shift: 1}) < 0)) {
          self.say("You buck, and miss. Very athletic, though.", "info");
        } else {
          if ($T(self.can_go(mob, $add(mob.x, dx), $add(mob.y, dy)))) {
            mob.x = $iadd(mob.x, dx);
            mob.y = $iadd(mob.y, dy);
          }
          self.wound(mob, self.harm(mob, ($T(self.crit) ? 3 : 2)), $fmt1("You turn and BUCK %s with both back hooves", self.the(mob)));
        }
      } else if ((t === "gate")) {
        self.try_gate(x, y, "buck");
        return null;
      } else if ((t === "crate")) {
        self.say("You buck the chest open. CRACK.", "info");
        self.open_loot(x, y);
        return null;
      } else if ((t === "rubble")) {
        if ($T($K(self.ok, self, ["Might", 10], {label: "bucking"}))) {
          $set($get(a.grid, y), x, "dfloor");
          self.say("You buck the rubble out of the way.", "good");
        }
      } else if ((t === "orchard")) {
        key = $fmt("apple:%d:%d:%d", [x, y, self.day_no()]);
        if ($in(key, self.flags)) {
          self.say("THUMP. Leaves fall. No more apples today.", "info");
        } else if ($T($K(self.ok, self, ["Might", 10], {label: "bucking"}))) {
          self.flags.add(key);
          $set($get(self.p, "items"), "apple", ($get(self.p, "items").get("apple", 0) + 1));
          self.say("THUMP. An apple drops neatly into your saddlebag.", "gold");
        }
      } else if ((t === "tree" || t === "pine")) {
        self.say("THUMP. A squirrel glares down at you.", "info");
      } else {
        self.say("You buck the empty air. Very athletic.", "info");
      }
      self.end_turn();
      return null;
    },
    telekinesis: function (dx, dy) {
      const self = this;
      let a, mob, path, x, y, k, px, py, cx, cy, thing;
      a = self.area;
      {
        const $614 = self.target_in_line(dx, dy, 4);
        const $615 = $u($614);
        mob = $615[0];
        path = $615[1];
      }
      {
        const $616 = self.pos;
        const $617 = $u($616);
        x = $617[0];
        y = $617[1];
      }
      for (let $618 = 1, $618e = 5; $618 < $618e; $618 += 1) {
        k = $618;
        { const $619 = $add(x, $mul(dx, k)), $620 = $add(y, $mul(dy, k));
          cx = $619;
          cy = $620;
        }
        if (!($T(a.inside(cx, cy)))) {
          break;
        }
        if ((($get($get(a.grid, cy), cx) === "crate") && $in([cx, cy], a.loot))) {
          self.say("Your horn glows; the chest's lid creaks open.", "good");
          self.open_loot(cx, cy);
          return null;
        }
        if (!$in([cx, cy], path)) {
          break;
        }
      }
      for (const $621 of path) {
        const $622 = $u($621);
        px = $622[0];
        py = $622[1];
        if (($in([px, py], a.items) && ($get(a.items, [px, py]) !== "trap"))) {
          thing = $n.pop(a.items, [px, py]);
          $set(a.items, $b.tuple(self.pos), thing);
          self.say("Your horn glows. It floats over to you.", "good");
          self.step_on(...self.pos);
          self.end_turn();
          return null;
        }
      }
      if (($T(mob) && !$T(mob.boss))) {
        if ($T($K(self.ok, self, ["Alertness", $attr($get(MONSTERS, mob.kind), "defense")], {label: "holding it"}))) {
          mob.stuck = 2;
          self.say($fmt1("You hold %s in mid-air, kicking.", self.the(mob)), "good");
        } else {
          self.say("It wriggles out of your grip.", "info");
        }
      } else {
        self.say("Your horn glows. Nothing nearby moves.", "info");
      }
      self.end_turn();
      return null;
    },
    power_ends: function (pw) {
      const self = this;
      let p, text;
      p = self.p;
      if ((pw === "Wings")) {
        self.say("Your butterfly wings fade away.", "info");
        if (($T($get(p, "flying")) && ($get(p, "origin") !== "Pegasus"))) {
          $set(p, "flying", false);
          self.say("You float gently down.", "info");
          if (((self.area.kind === "city") && $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
            self.splash();
          }
        }
        return null;
      }
      text = $d(["Shield", "Your shield goes pop.", "Glow", "The glow fades.", "Knack", "The knack wears off.", "Kindred", "The animal voices fade back into squeaks and growls.", "Hush", "Things can notice you again.", "Edge", "Your lucky streak runs out."]).get(pw);
      if ($T(text)) {
        self.say(text, "info");
      }
      return null;
    },
    ally_act: function (mob) {
      const self = this;
      let a, dx, dy, px, py, sx, sy, t;
      a = self.area;
      for (const $624 of DIRS) {
        const $625 = $u($624);
        dx = $625[0];
        dy = $625[1];
        t = a.mob_at($add(mob.x, dx), $add(mob.y, dy));
        if (($T(t) && $T(t.hostile) && !$T(t.calm))) {
          if ((random.random() < 0.5)) {
            self.wound(t, self.harm(t, 1), $fmt("%s bumps %s", [$get($n.split(mob.name), 0), self.the(t)]));
          }
          return null;
        }
      }
      {
        const $626 = self.pos;
        const $627 = $u($626);
        px = $627[0];
        py = $627[1];
      }
      for (const $628 of $b.sorted(DIRS, ((d) => ($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
        const $629 = $u($628);
        sx = $629[0];
        sy = $629[1];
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
    place_companion: function () {
      const self = this;
      let role, a, m, x, y, dx, dy, nx, ny;
      role = self.p.get("companion");
      a = self.area;
      for (const $630 of $b.list(a.mobs)) {
        m = $630;
        if (($T(m.ally) && !$eq(m.role, role))) {
          m.ally = false;
          if ($T(m.visitor)) {
            $n.remove(a.mobs, m);
          }
        }
      }
      if (!$T(role)) {
        return null;
      }
      for (const $631 of a.mobs) {
        m = $631;
        if ($eq(m.role, role)) {
          m.ally = true;
          return null;
        }
      }
      {
        const $632 = self.pos;
        const $633 = $u($632);
        x = $633[0];
        y = $633[1];
      }
      for (const $634 of DIRS) {
        const $635 = $u($634);
        dx = $635[0];
        dy = $635[1];
        { const $636 = $add(x, dx), $637 = $add(y, dy);
          nx = $636;
          ny = $637;
        }
        if (($T(a.inside(nx, ny)) && !($T(a.mob_at(nx, ny))) && $in($get($get(a.grid, ny), nx), $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["dfloor"]))) && !$in([nx, ny], a.links))) {
          m = make_person(self.world, role, nx, ny);
          {
            const $638 = true;
            m.ally = $638;
            m.visitor = $638;
          }
          $n.append(a.mobs, m);
          return null;
        }
      }
      return null;
    },
    invite: function (mob) {
      const self = this;
      let p, role;
      p = self.p;
      role = mob.role;
      if (!$in(role, $get(p, "friends"))) {
        self.npc_say(mob, "Come with you? I hardly know you!");
        return null;
      }
      if (!$in(role, COMPANIONS)) {
        self.npc_say(mob, "Oh, I'd love to, but I've got my work to see to. Come and tell me all about it after!");
        return null;
      }
      if ($eq($get(p, "companion"), role)) {
        self.npc_say(mob, "I'm right here, silly!");
        return null;
      }
      if ($T($get(p, "companion"))) {
        self.dismiss();
      }
      $set(p, "companion", role);
      mob.ally = true;
      self.npc_say(mob, random.choice(["Really? Yes! Let's go!", "Adventure! I'll get my scarf.", "I thought you'd never ask!"]));
      self.say($fmt1("%s comes along with you. (Talk to them and say STAY to send them home.)", mob.name), "good");
      self.end_talk();
      return null;
    },
    dismiss: function () {
      const self = this;
      let role, m;
      role = $get(self.p, "companion");
      $set(self.p, "companion", null);
      for (const $639 of $b.list(self.area.mobs)) {
        m = $639;
        if (($eq(m.role, role) && $T(m.ally))) {
          m.ally = false;
          if ($T(m.visitor)) {
            $n.remove(self.area.mobs, m);
          }
        }
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, n, label;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      for (const $640 of ["apple", "cupcake", "hay sandwich", "carrot cake", "berry pie", "salve", "confetti popper", "sleepy dust", "buckball"]) {
        n = $640;
        if ($T($get(p, "items").get(n))) {
          label = $get($n.split($get($get(ITEMS, n), 0), ":"), 0);
          if ($in(n, THROWN)) {
            label = $add(((n === "buckball") ? "Throw " : "Throw or eat "), label);
          } else if (($get($get(p, "items"), n) > 1)) {
            label = $iadd(label, $fmt1(" (%d)", $get($get(p, "items"), n)));
          }
          $n.append(items, [cap(label), (($n) => ((n = $n) => self.use(n)))(n)]);
        }
      }
      if (!$T(items)) {
        self.say("You've nothing to use just now. The shops on the High Street will see you right.", "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    use: function (n) {
      const self = this;
      let p, hit, m;
      p = self.p;
      if ((n === "berry pie")) {
        self.open_menu("A berry pie: throw it, or eat it?", [["Throw it", (() => self.aim_throw(n))], ["Eat it (+2 Health)", (() => self.eat(n))], ["Never mind", (() => null)]]);
        return null;
      }
      if ((n === "buckball")) {
        self.aim_throw(n);
        return null;
      }
      if ($in(n, FOOD)) {
        self.eat(n);
        return null;
      }
      if ((n === "salve")) {
        if ($ge($get(p, "health"), self.max_health())) {
          self.say("You're as right as rain already.", "info");
          return null;
        }
        $set(p, "health", $min2(self.max_health(), ($get(p, "health") + 2)));
        self.say("You dab on the salve. It smells of mint. (+2 Health)", "good");
        self.sound.play("potion");
      } else if ((n === "confetti popper")) {
        hit = (($641) => {
          const $r = [];
          let m;
          for (const $642 of $641) {
            m = $642;
            if (!(($T(m.hostile) && $in([m.x, m.y], self.visible)))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
        for (const $643 of hit) {
          m = $643;
          m.stuck = 3;
          self.flash(m.x, m.y, "confetti");
        }
        self.say($fmt1("POP! A storm of confetti, glitter and streamers.%s", ($T(hit) ? " Everything in sight is too dazzled to move." : "")), "good");
        self.sound.play("fire");
      } else if ((n === "sleepy dust")) {
        hit = (($644) => {
          const $r = [];
          let dx, dy;
          for (const $645 of $644) {
            const $646 = $u($645);
            dx = $646[0];
            dy = $646[1];
            $r.push(self.area.mob_at($add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)));
          }
          return $r;
        })(DIRS);
        hit = (($647) => {
          const $r = [];
          let m;
          for (const $648 of $647) {
            m = $648;
            if (!(($T(m) && $T(m.hostile)))) continue;
            $r.push(m);
          }
          return $r;
        })(hit);
        if (!$T(hit)) {
          self.say("There's nothing next to you to put to sleep.", "info");
          return null;
        }
        for (const $649 of hit) {
          m = $649;
          m.stuck = 6;
        }
        self.say("You puff the sleepy dust. Yawn... snore.", "good");
      }
      { const $650 = $get(p, "items"), $651 = n; $set($650, $651, ($get($650, $651) - 1)); }
      if (($get($get(p, "items"), n) <= 0)) {
        $del($get(p, "items"), n);
      }
      self.end_turn();
      return null;
    },
    eat: function (n) {
      const self = this;
      let p, gain;
      p = self.p;
      if ($ge($get(p, "health"), self.max_health())) {
        self.say("You're full. (Your Health is as good as it gets.)", "info");
        return null;
      }
      gain = $get(FOOD, n);
      $set(p, "health", $min2(self.max_health(), $add($get(p, "health"), gain)));
      self.say($add($get($d(["apple", "Crunch. Juicy!", "cupcake", "Sprinkles everywhere. Worth it.", "hay sandwich", "A good, honest hay sandwich.", "carrot cake", "Mmm. Cream cheese icing.", "berry pie", "It's all over your face. Delicious."]), n), $fmt1(" (+%d Health)", gain)), "good");
      self.sound.play("potion");
      { const $652 = $get(p, "items"), $653 = n; $set($652, $653, ($get($652, $653) - 1)); }
      if (($get($get(p, "items"), n) <= 0)) {
        $del($get(p, "items"), n);
      }
      self.end_turn();
      return null;
    },
    you_tile: function () {
      const self = this;
      let p;
      p = self.p;
      return $fmt("you_%s_%d", [$n.lower($get($n.split($get(p, "origin")), 0)), $get(p, "look")]);
    },
    search: function () {
      const self = this;
      let a, px, py, near, traps, stair, found, pos;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $654 = self.pos;
        const $655 = $u($654);
        px = $655[0];
        py = $655[1];
      }
      near = (($656) => {
        const $r = [];
        let x, y;
        for (const $657 of $656) {
          const $658 = $u($657);
          x = $658[0];
          y = $658[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.hidden);
      traps = (($659) => {
        const $r = [];
        let x, y;
        for (const $660 of $659) {
          const $661 = $u($660);
          x = $661[0];
          y = $661[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.traps);
      stair = ((a.kind === "city") && (($b.abs($sub($get(CLOUDSTAIR, 0), px)) + $b.abs($sub($get(CLOUDSTAIR, 1), py))) <= 5) && ($get($get(a.grid, $get(CLOUDSTAIR, 1)), $get(CLOUDSTAIR, 0)) !== "cloudstair") && $in("cloud", $get(self.world, "leads")));
      self.say("You look around carefully.", "info");
      if (!($T($K(self.ok, self, ["Alertness", 12], {label: "searching"})))) {
        self.say("You find nothing. Not even a button.", "info");
      } else {
        found = false;
        for (const $663 of near) {
          pos = $663;
          $set(a.items, pos, $n.pop(a.hidden, pos));
          found = true;
        }
        for (const $664 of traps) {
          pos = $664;
          a.traps.discard(pos);
          $set(a.items, pos, "trap");
          found = true;
        }
        if ($T(stair)) {
          self.learn("cloud_known");
          self.say("Up on the hilltop, where the air shimmers: steps, made of cloud, climbing up into the sky!", "gold");
          found = true;
        }
        if (($T(near) || $T(traps))) {
          self.say(($T(near) ? "You find something!" : "You find a slick of mud. Nearly put your hoof in it."), "gold");
        } else if (!$T(found)) {
          self.say("There's nothing here to find.", "info");
        }
      }
      if (!((($665) => {
        let m;
        for (const $666 of $665) {
          m = $666;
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
    reveal_stair: function () {
      const self = this;
      let city;
      city = self.get_area(["city"]);
      $set($get(city.grid, $get(CLOUDSTAIR, 1)), $get(CLOUDSTAIR, 0), "cloudstair");
      return null;
    },
    got_stone: function (lid, text) {
      const self = this;
      $n.append(self.stones, lid);
      self.flags.add(("stone:" + lid));
      self.say((text + " It's warm, and it glows like a hearth. Bring it to Grandmare Thistlewick!"), "quest");
      self.sound.play("quest");
      return null;
    },
    step_on: function (x, y) {
      const self = this;
      let a, p, thing, n, what;
      { const $667 = self.area, $668 = self.p;
        a = $667;
        p = $668;
      }
      thing = a.items.get([x, y]);
      if ((!$T(thing) || (thing === "trap"))) {
        return false;
      }
      $del(a.items, [x, y]);
      if ((thing === "stone")) {
        self.got_stone(a.lead, $fmt1("You pick up %s.", $get($get(self.world, "stones"), a.lead)));
      } else if (((thing === "note") && $eq($getattr(a, "letter", null), [x, y]))) {
        self.flags.add("letter");
        $set($get(p, "items"), "grey letter", 1);
        self.learn("letter");
        self.say($fmt1("A letter sealed with grey wax. Inside: 'All goes well. The Lantern will stay dark.' And it's signed: %s.", $get($get($get(self.world, "people"), $get(self.world, "agent")), "name")), "quest");
        self.sound.play("gold");
      } else if ((thing === "note")) {
        self.say($getattr(a, "note", "A scrap of paper. Illegible."), "talk");
        self.flags.add($fmt("note:%s", [a.key]));
      } else if ((thing === "coins")) {
        n = roll("1d6+2");
        { const $669 = p, $670 = "coins"; $set($669, $670, $iadd($get($669, $670), n)); }
        self.say($fmt1("You find %d coins. Lucky!", n), "gold");
        self.sound.play("gold");
      } else if ((thing === "snack")) {
        what = random.choice(["cupcake", "apple", "hay sandwich"]);
        $set($get(p, "items"), what, ($get(p, "items").get(what, 0) + 1));
        self.say($fmt1("You find %s, wrapped in a napkin.", $get($n.split($get($get(ITEMS, what), 0), ":"), 0)), "gold");
        self.sound.play("gold");
      } else if ((thing === "gear")) {
        what = random.choice(["sleepy dust", "confetti popper", "salve", "buckball", "berry pie"]);
        $set($get(p, "items"), what, ($get(p, "items").get(what, 0) + 1));
        self.say($fmt1("You find %s!", $get($n.split($get($get(ITEMS, what), 0), ":"), 0)), "gold");
        self.sound.play("gold");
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
        self.say($fmt1("Shelves of %s.", $d(["home", "storybooks and a jar of buttons", "general", "rope, lanterns, string and nails", "teahouse", "teapots", "post", "parcels", "townhall", "ledgers", "healer", "bandages and jars of salve"]).get(kind, "this and that")), "info");
      } else if ((t === "bed")) {
        self.bed_menu();
      } else if ((t === "lantern_dark" || t === "lantern_lit")) {
        self.great_lantern();
      } else if ((t === "crate")) {
        self.open_loot(x, y);
      } else if ((t === "gate")) {
        self.gate(x, y);
      } else if ((t === "scope")) {
        self.say($fmt1("You put your eye to the telescope. The stars are bright, and one of them winks at you. %s", $fmt1("Lantern Night is %s.", ((self.now().weekday() === 5) ? "tonight!" : $fmt1("%d days away", (5 - self.now().weekday()))))), "info");
      } else if ((t === "desk")) {
        self.say("A desk. Somepony has carved a heart in it.", "info");
      } else if ((t === "case")) {
        self.say("A glass case of sugared buns and iced fancies.", "info");
      } else if ((t === "oven")) {
        self.say("The oven's hot, and smells of cinnamon.", "info");
      } else if ((t === "fireplace")) {
        self.say("The fire crackles. It's very cosy.", "info");
      } else if ((t === "barrel")) {
        self.say($fmt1("A barrel of %s.", random.choice(["apples", "oats", "nails", "pickles"])), "info");
      } else if ((t === "toys")) {
        self.say("Wind-up mice, tin soldiers, a jack-in-the-box. One of the mice is watching you.", "info");
      } else if ((t === "rack")) {
        self.say("Ribbons in every colour of the rainbow.", "info");
      } else if ((t === "plant")) {
        self.say("A potted geranium. It's doing well.", "info");
      } else if ((t === "window")) {
        self.say("Out of the window, the whole valley, green and gold.", "info");
      } else if ((t === "table")) {
        self.say("A table, with a jug of daisies on it.", "info");
      } else if ((t === "fountain")) {
        self.wish();
      } else if ((t === "well")) {
        self.say("The wishing well. You call down it; it calls back, politely.", "info");
      } else if ((t === "orchard" || t === "tree")) {
        self.say($fmt1("A tree. %s (A meadow pony could buck it.)", ((t === "orchard") ? "It's heavy with apples." : "A squirrel lives in it.")), "info");
      } else if (($n.startswith(t, "cottage") || (t === "timber"))) {
        self.say("Somepony's cottage. A cat watches you from the windowsill.", "info");
      } else if ((t === "hall" || t === "belltower")) {
        self.say("The Lantern Hall, with its bell tower. The door's on the square.", "info");
      } else if ((t === "tower")) {
        self.say("The Star Tower, all stone and stars. The door's on the south side.", "info");
      } else if ((t === "stonewall" || t === "ruin")) {
        self.say("Old stones, grown over with moss.", "info");
      } else if ((t === "haybale")) {
        self.say("A hay bale. It smells of summer.", "info");
      } else {
        self.bump();
      }
      return null;
    },
    wish: function () {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt1("wish:%d", self.day_no());
      if (!($T($get(p, "coins")))) {
        self.say("You'd toss a coin in the fountain and make a wish, if you had a coin.", "info");
        return null;
      }
      { const $671 = p, $672 = "coins"; $set($671, $672, ($get($671, $672) - 1)); }
      if ($in(key, self.flags)) {
        self.say("You toss a coin in the fountain. Plink.", "info");
        return null;
      }
      self.flags.add(key);
      self.say("You toss a coin in the fountain and make a wish. You feel lucky.", "good");
      $set($get(p, "on"), "Edge", 30);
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
      self.say("You open the chest.", "info");
      r = random.random();
      if ((r < 0.15)) {
        self.say("A spring-loaded boxing glove! BOING!", "bad");
        self.hurt(1, "It boffs you on the nose");
      } else if ((r < 0.3)) {
        kind = random.choice($get(LEADS, a.lead).monsters);
        self.say("Something was in there, and it's cross.", "bad");
        spots = (($673) => {
          const $r = [];
          let dx, dy;
          for (const $674 of $673) {
            const $675 = $u($674);
            dx = $675[0];
            dy = $675[1];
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
        { const $676 = random.choice(["coins", "snack", "gear", "coins"]);
          $set(a.items, $b.tuple(self.pos), $676);
        }
        self.step_on(...self.pos);
      } else {
        self.say("Cobwebs. Just cobwebs.", "info");
      }
      self.end_turn();
      return null;
    },
    gate: function (x, y) {
      const self = this;
      let p, opts;
      p = self.p;
      opts = [["Buck it open (Might, DIF 14)", (() => self.try_gate(x, y, "buck"))], ["Pick the lock (Infiltration, DIF 13)", (() => self.try_gate(x, y, "pick"))], ["Work the latch (Technology, DIF 12)", (() => self.try_gate(x, y, "fix"))]];
      if (($get(p, "origin") === "Unicorn")) {
        $n.append(opts, ["Lift the bar inside with telekinesis (Alertness, DIF 12)", (() => self.try_gate(x, y, "lift"))]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu("A heavy old door, barred and bolted. Beyond it, the heart of this place.", opts);
      return null;
    },
    try_gate: function (x, y, how) {
      const self = this;
      let a, skill, dif, shift, ok, m;
      a = self.area;
      {
        const $677 = $get($d(["buck", ["Might", 14], "pick", ["Infiltration", 13], "fix", ["Technology", 12], "lift", ["Alertness", 12]]), how);
        const $678 = $u($677);
        skill = $678[0];
        dif = $678[1];
      }
      shift = (((how === "buck") && ($get(self.p, "origin") === "Meadow pony")) ? 1 : 0);
      ok = $K(self.ok, self, [skill, dif], {label: $get($d(["buck", "bucking", "pick", "picking", "fix", "fiddling", "lift", "lifting"]), how), shift: shift});
      if ((!$T(ok) && (how === "buck"))) {
        for (const $680 of a.mobs) {
          m = $680;
          if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 12))) {
            m.aware = true;
          }
        }
        self.say("BOOM. That echoed.", "bad");
      }
      if ($T(ok)) {
        $set($get(a.grid, y), x, "dfloor");
        self.say("The door creaks open.", "good");
        self.sound.play("door");
      } else {
        self.say("It holds.", "info");
      }
      self.end_turn();
      return null;
    },
    at_lead: function (lid, x, y) {
      const self = this;
      let p, free, bonus, what, opts;
      p = self.p;
      if (!$in(lid, $get(self.world, "leads"))) {
        self.say($get($d(["mine", "The old mine. Boarded up, quiet, and full of nothing but dust this week.", "wood", "The old trail into the Hollow Wood. The wood is quiet. Peaceful, even. Nothing's stirring in there this week.", "cloud", "The cloud stair. Up top, the old castle's empty, just clouds being clouds.", "lake", "The boathouse. Inside: a rowing boat, some nets, and a very surprised duck.", "attic", "The ladder up to the attic. Up there: dusty clockwork, all wound down. Nothing's dancing.", "ruins", "The gate of Thornwall Keep. Behind it: rubble and sunshine and a lot of nettles."]), lid), "info");
        return null;
      }
      if (($in(lid, self.returned) || $in(lid, self.stones))) {
        self.say("You've got the Heartstone from down there already.", "info");
        self.open_menu("Go in anyway?", [["Yes", (() => self.descend(lid))], ["No", (() => null)]]);
        return null;
      }
      if ($in(("open:" + lid), self.flags)) {
        self.descend(lid);
        return null;
      }
      self.learn((lid + "_known"));
      free = null;
      if (((lid === "mine") && $T($get(p, "items").get("mine key")))) {
        free = "The foreman's key fits the padlock. Click.";
      } else if (((lid === "wood") && $in("wood_ok", self.flags))) {
        free = "You follow the warden's directions, the moss on the north side of the trees, deep into the wood.";
      } else if (((lid === "wood" || lid === "ruins") && $T($get(p, "flying")))) {
        free = $fmt1("You fly up over the %s, and drop down on the other side.", ((lid === "wood") ? "brambles" : "wall"));
      } else if (((lid === "cloud") && ($T($get(p, "flying")) || ($get(p, "origin") === "Pegasus") || $T($get(p, "items").get("cloud boots"))))) {
        free = "Up the cloud stair you go, step by springy step.";
      } else if (((lid === "lake") && $in("ferry_ok", self.flags))) {
        free = "The ferry pony rows you over the deep water to the grotto's mouth.";
      } else if (((lid === "lake") && $T($get(p, "items").get("bubble charm")))) {
        free = "You put on the bubble charm and wade right in.";
      } else if (((lid === "attic") && $in("attic_ok", self.flags))) {
        free = "Up the ladder you go.";
      }
      if ($T(free)) {
        self.say(free, "good");
        self.flags.add(("open:" + lid));
        self.descend(lid);
        return null;
      }
      bonus = ($in(("bonus:" + lid), self.flags) ? -3 : 0);
      what = $get($d(["mine", "The old mine. A gate of iron bars, padlocked, and behind it the dark, and a smell of gems and digging.", "wood", "The old trail into the Hollow Wood, choked with brambles. They seem to lean towards you.", "cloud", "The cloud stair, soft and white, climbing into the sky. Your hoof goes straight through the first step. You can't walk on clouds: you'd need wings, or cloud boots.", "lake", "The boathouse. The grotto's mouth is out across the deep water, under the willows.", "attic", "The ladder to the attic. Above, something goes tick, tick, tick, and something hums a little tune.", "ruins", "The gate of Thornwall Keep: an old portcullis, rusted shut."]), lid);
      opts = [];
      if ((lid === "mine")) {
        opts = $iadd(opts, [[$fmt1("Buck the gate (Might, DIF %d)", (14 + bonus)), (() => self.try_lead(lid, "Might", (14 + bonus)))], ["Pick the padlock (Infiltration, DIF 15)", (() => self.try_lead(lid, "Infiltration", 15))]]);
      } else if ((lid === "wood")) {
        opts = $iadd(opts, [["Find the old way in (Survival, DIF 13)", (() => self.try_lead(lid, "Survival", 13))], ["Push through the brambles (Might, DIF 15)", (() => self.try_lead(lid, "Might", 15))]]);
      } else if ((lid === "cloud")) {
        self.say(what, "info");
        return null;
      } else if ((lid === "lake")) {
        $n.append(opts, ["Swim for it (Athletics, DIF 14)", (() => self.try_lead(lid, "Athletics", 14))]);
        if ((($681) => {
          let m;
          for (const $682 of $681) {
            m = $682;
            if ((m.role === "ferry")) return true;
          }
          return false;
        })(self.area.mobs)) {
          $n.append(opts, ["Pay the ferry pony 3 coins to row you over", $attr(self, "pay_ferry")]);
        }
      } else if ((lid === "attic")) {
        opts = $iadd(opts, [["Creep up while Tock isn't looking (Infiltration, DIF 13)", (() => self.try_lead(lid, "Infiltration", 13))], ["Ask Tock nicely (Persuasion, DIF 13)", (() => self.try_lead(lid, "Persuasion", 13))]]);
      } else if ((lid === "ruins")) {
        opts = $iadd(opts, [[$fmt1("Work the old winch (Technology, DIF %d)", (14 + bonus)), (() => self.try_lead(lid, "Technology", (14 + bonus)))], ["Buck the portcullis (Might, DIF 16)", (() => self.try_lead(lid, "Might", 16))]]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu(what, opts);
      return null;
    },
    pay_ferry: function () {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "coins") < 3)) {
        self.say($fmt1("The ferry pony looks at your coins, and then at you. 'Three. Not %d.'", $get(p, "coins")), "talk");
        return null;
      }
      { const $683 = p, $684 = "coins"; $set($683, $684, ($get($683, $684) - 3)); }
      self.flags.update(["ferry_ok", "open:lake"]);
      self.say("The ferry pony pockets the coins and rows you over to the grotto's mouth. 'Mind the turtle.'", "good");
      self.descend("lake");
      return null;
    },
    try_lead: function (lid, skill, dif) {
      const self = this;
      let shift, ok;
      shift = (((skill === "Might") && ($get(self.p, "origin") === "Meadow pony")) ? 1 : 0);
      ok = $K(self.ok, self, [skill, dif], {shift: shift, label: $get($d(["Might", "bucking", "Infiltration", "sneaking", "Survival", "finding the way", "Athletics", "swimming", "Technology", "working the winch", "Persuasion", "asking"]), skill)});
      self.turn = (self.turn + 10);
      if ($T(ok)) {
        self.flags.add(("open:" + lid));
        self.say("You're in!", "good");
        self.descend(lid);
        return null;
      }
      self.say("No luck. Ten minutes wasted.", "info");
      if (((lid === "lake") && (skill === "Athletics"))) {
        self.hurt(1, "You swallow half the lake");
      }
      if (((lid === "attic") && (skill === "Infiltration") && (self.area.kind === "inside"))) {
        self.say("Tock catches you on the ladder. 'Down! Down! It's not safe!' He shoos you out of the shop.", "bad");
        self.go_outside();
        return null;
      }
      self.end_turn();
      return null;
    },
    research_menu: function () {
      const self = this;
      let a, topics, bonus;
      a = self.area;
      topics = $b.sorted((($686) => {
        const $r = [];
        let t;
        for (const $687 of $686) {
          t = $687;
          if (!(($in(t, RESEARCH) && !$in(("research:" + t), self.flags)))) continue;
          $r.push(t);
        }
        return $r;
      })(self.topics), null, null);
      if (!$T(topics)) {
        self.say("You browse, but you don't know what you're looking for. Words in CAPITALS that ponies mention can be looked up.", "info");
        return null;
      }
      bonus = $get(RESEARCH_SITES, a.site);
      self.open_menu("Look up what? (Science, about an hour)", $add((($688) => {
        const $r = [];
        let t;
        for (const $689 of $688) {
          t = $689;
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
        const $690 = $get(RESEARCH, topic);
        const $691 = $u($690);
        lid = $691[0];
        text = $691[1];
        effect = $691[2];
      }
      if (!($T($K(self.ok, self, [["Science", "Culture"], 12], {shift: bonus, label: "looking it up"})))) {
        self.pass_time(30);
        self.say("Half an hour of dusty pages and a sneezing fit.", "info");
        self.render();
        return null;
      }
      self.pass_time(60);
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
        self.say("(That'll help.)", "info");
      }
      if ((($get(self.p, "heart") === "Wonder") && !$in(("wonder:" + topic), self.flags))) {
        self.flags.add(("wonder:" + topic));
        self.gain_fp(1, "for the wonder of finding things out");
      }
      self.render();
      return null;
    },
    bed_menu: function () {
      const self = this;
      let a;
      a = self.area;
      if ((a.site === "home")) {
        self.open_menu("Your bed. The quilt your gran made.", [["Sleep until morning", (() => self.sleep(true))], ["Take a nap (2 hours)", (() => self.sleep(false))], ["Not now", (() => null)]]);
      } else if ((a.site === "inn")) {
        self.open_menu("A bed at the Haystack Inn: three coins a night.", [["Take a room until morning (3 coins)", (() => self.sleep(true, 3))], ["Not now", (() => null)]]);
      } else if ((a.site === "healer")) {
        if ($lt($get(self.p, "health"), self.max_health())) {
          self.say("Nurse tucks you in. 'Half an hour's rest, and you'll be right as rain.'", "talk");
          $K(self.pass_time, self, [30], {quiet: true});
          $set(self.p, "health", self.max_health());
          self.say($fmt1("You feel much better. (Health %d)", $get(self.p, "health")), "good");
          self.render();
        } else {
          self.say("Nurse: 'Beds are for poorly ponies, dear.'", "talk");
        }
      } else {
        self.say("Somepony else's bed.", "info");
      }
      return null;
    },
    sleep: function (night, cost = 0) {
      const self = this;
      let p, h, hours;
      p = self.p;
      if (($T(cost) && $lt($get(p, "coins"), cost))) {
        self.say($fmt1("You haven't got %d coins.", cost), "info");
        return null;
      }
      { const $694 = p, $695 = "coins"; $set($694, $695, $sub($get($694, $695), cost)); }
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
        $set(p, "health", self.max_health());
        $set(p, "sc", $get(p, "skills").get("Spellcasting", 0));
      }
      self.say($fmt("You wake up, %s.%s", [self.date_text(), ((hours >= 5) ? (" " + random.choice(["Birds are singing.", fill("Your little {sib} is bouncing on the end of the bed.", self.world), "Somepony's baking. You can smell it from here."])) : "")]), "good");
      self.render();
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
        if ((cid === "cloud_known")) {
          self.reveal_stair();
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
      self.heard = (($697) => {
        const $r = [];
        let w;
        for (const $698 of $697) {
          w = $698;
          if (!((!(w === "BYE" || w === "HI") && !($T(re.fullmatch("[IVXLC]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      for (const $699 of words) {
        w = $699;
        if ($in(w, RESEARCH)) {
          self.topics.add(w);
        }
      }
      return null;
    },
    speaker: function (mob) {
      const self = this;
      return (($T(mob.known) || $in(mob.role, ["thistlewick", "sibling"]) || ($T(mob.kind) && $T(mob.boss))) ? cap(mob.name) : cap(mob.title));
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
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      if ((mob.role === "thistlewick")) {
        self.mentor_greet(mob);
        if ($T(self.overlay)) {
          self.end_talk();
          return null;
        }
        self.talk_menu();
        return null;
      }
      self.say($fmt1("You talk to %s.", ($T(mob.kind) ? self.the(mob) : mob.title)), "info");
      e = $attr(mob, "errand");
      greet = mob.greet;
      if ((e != null)) {
        st = self.side.get($get(e, "id"));
        if (($T(st) && ($get(st, "state") === "active"))) {
          greet = "Oh! It's you. Any luck?";
        }
      }
      if ($T(mob.ally)) {
        greet = random.choice(["What's next?", "I'm right behind you!", "This is the best day ever."]);
      } else if ($in(mob.role, $get(p, "friends"))) {
        greet = random.choice(["Hello, friend!", "Oh, it's you! Hello!", "My favourite pony!"]);
      }
      self.npc_say(mob, ($T(self.closed(mob)) ? "We're closed. Come back in the morning." : greet));
      for (const $701 of $get(self.world, "errands")) {
        e = $701;
        if ($eq(e.get("to"), mob.role)) {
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
      return ($in(mob.shop, CLOSES) && (self.phase() === "night"));
    },
    talk_menu: function () {
      const self = this;
      let t, mob, words, w, items, gifts;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      if (($get(t, "mode") === "buy")) {
        items = (($702) => {
          const $r = [];
          let i, label, price, _;
          for (const $703 of $702) {
            const $704 = $u($703);
            i = $704[0];
            const $705 = $u($704[1]);
            label = $705[0];
            price = $705[1];
            _ = $705[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt(", %d coin%s", [price, ((price > 1) ? "s" : "")]) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have %d coins)", $get(self.p, "coins")), items, (() => self.choose_words("")));
        return null;
      }
      if (($get(t, "mode") === "give")) {
        gifts = (($706) => {
          const $r = [];
          let g;
          for (const $707 of $706) {
            g = $707;
            if (!($T($get(self.p, "items").get(g)))) continue;
            $r.push(g);
          }
          return $r;
        })(GIFTS);
        self.open_menu($fmt1("Give %s what?", self.speaker(mob)), $add((($708) => {
          const $r = [];
          let g;
          for (const $709 of $708) {
            g = $709;
            $r.push([cap($get($n.split($get($get(ITEMS, g), 0), ":"), 0)), (($g) => ((g = $g) => self.give(mob, g)))(g)]);
          }
          return $r;
        })(gifts), [["Nothing", (() => self.choose_words("never mind"))]]), (() => self.choose_words("never mind")));
        return null;
      }
      words = ["NAME", "JOB", "NEWS"];
      if ($T(mob.shop)) {
        $n.append(words, "BUY");
      }
      if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
        $n.append(words, "HELP");
      }
      if ((mob.role === "thistlewick")) {
        words = $iadd(words, ["GREAT LANTERN", "HEARTSTONES", "GREYMIST"]);
      } else if (($T(mob.role) && $in("GREYMIST", self.topics) && $in(mob.role, AGENT_ROLES))) {
        $n.append(words, "GREYMIST");
      }
      if (($T(mob.role) && !$T(mob.kind) && (($710) => {
        let g;
        for (const $711 of $710) {
          g = $711;
          if ($T($get(self.p, "items").get(g))) return true;
        }
        return false;
      })(GIFTS))) {
        $n.append(words, "GIVE");
      }
      if (($in(mob.role, $get(self.p, "friends")) && $in(mob.role, COMPANIONS))) {
        $n.append(words, ($T(mob.ally) ? "STAY" : "COME"));
      }
      for (const $712 of $getattr(self, "heard", [])) {
        w = $712;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($713) => {
        const $r = [];
        let w;
        for (const $714 of $713) {
          w = $714;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, word, reply, mode;
      t = self.talk;
      mob = $get(t, "mob");
      if ($in($get(t, "mode"), ["buy", "give"])) {
        { const $715 = $get(t, "mode"), $716 = "kw";
          mode = $715;
          $set(t, "mode", $716);
        }
        if (((mode === "buy") && $n.isdigit(w))) {
          self.buy(mob, $b.int(w));
          return null;
        }
        if ((!$T(w) || (w === "never mind"))) {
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
      if (($in($slice(word, null, 4), ["give", "gift", "pres"]) && $T(mob.role) && !$T(mob.kind))) {
        if (!((($717) => {
          let g;
          for (const $718 of $717) {
            g = $718;
            if ($T($get(self.p, "items").get(g))) return true;
          }
          return false;
        })(GIFTS))) {
          self.npc_say(mob, "That's sweet. But you haven't got anything to give!");
          return null;
        }
        $set(t, "mode", "give");
        return null;
      }
      if (($in($slice(word, null, 4), ["come", "join", "foll"]) && $T(mob.role))) {
        self.invite(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["stay", "home", "go"]) && $T(mob.ally) && $eq(mob.role, self.p.get("companion")))) {
        self.dismiss();
        self.npc_say(mob, "Right you are! I'll be about. Come and find me.");
        self.end_talk();
        return null;
      }
      if (($T(mob.leader) && $in($slice(word, null, 4), ["grey", "gray", "gloo", "mist"]))) {
        self.confront(mob);
        return null;
      }
      if (($in(mob.role, AGENT_ROLES) && $in($slice(word, null, 4), ["grey", "gray", "gloo"]))) {
        self.npc_say(mob, random.choice(["The Greymist? A foals' tale. Nothing to worry about.", "Grey? I hadn't noticed anything grey.", "Ha ha. No. Is that the time?"]));
        return null;
      }
      if (((mob.role === "thistlewick") && $in($slice(word, null, 4), ["hear", "ston"]) && $T(self.returned))) {
        self.npc_say(mob, $fmt("I have %d of the four. %s", [$b.len(self.returned), (($b.len(self.returned) >= 4) ? "The Great Lantern is ready! Saturday, the Lantern Hall, at sunset!" : "Keep looking, dear!")]));
        return null;
      }
      reply = (($719) => {
        let k, v;
        for (const $720 of $719) {
          const $721 = $u($720);
          k = $721[0];
          v = $721[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && $in($slice(word, null, 4), ["heal", "how'", "how"]))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && $T(mob.shop) && ($b.len(word) >= 4) && !($T(self.closed(mob))) && (($722) => {
        let label, _;
        for (const $723 of $722) {
          const $724 = $u($723);
          label = $724[0];
          _ = $724[1];
          _ = $724[2];
          if ($in($slice(word, null, 4), $n.lower(label))) return true;
        }
        return false;
      })(self.offers(mob)))) {
        self.list_offers(mob);
        return null;
      }
      if (((reply == null) && !$T(mob.kind))) {
        reply = (($725) => {
          let k, v;
          for (const $726 of $725) {
            const $727 = $u($726);
            k = $727[0];
            v = $727[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if (((reply == null) && $in($n.upper(word), RESEARCH) && !$T(mob.kind))) {
        reply = "I don't know much about that. Look it up at the Inkwell Library?";
      }
      if ((reply == null)) {
        reply = (!$T(mob.kind) ? random.choice(["I don't know anything about that.", "Hmm?", "I've no idea what you mean, dear."]) : "It tilts its head at you, puzzled.");
      }
      self.reply(mob, reply);
      self.render_chrome();
      return null;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, tried;
      if (typeof r === "string") {
        self.npc_say(mob, r);
        return null;
      }
      if ($in("skill", r)) {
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
        if ($T($K(self.ok, self, [$get(r, "skill"), r.get("diff", 12)], {shift: ($in(mob.role, $get(self.p, "friends")) ? 1 : 0), label: "persuading"}))) {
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
    give: function (mob, g) {
      const self = this;
      let p;
      p = self.p;
      $set(self.talk, "mode", "kw");
      { const $729 = $get(p, "items"), $730 = g; $set($729, $730, ($get($729, $730) - 1)); }
      if (!($T($get($get(p, "items"), g)))) {
        $del($get(p, "items"), g);
      }
      self.say($fmt("> (you give %s %s)", [self.speaker(mob), $get($n.split($get($get(ITEMS, g), 0), ":"), 0)]), "you");
      if ($in(("gift:" + mob.role), self.flags)) {
        self.npc_say(mob, "Another one? You're too kind! Thank you!");
        self.talk_menu();
        return null;
      }
      self.flags.add(("gift:" + mob.role));
      self.npc_say(mob, random.choice(["For me? Oh! Thank you! You're a real friend.", "Oh, that's lovely! I'll treasure it.", "You didn't have to! ...I'm glad you did."]));
      self.befriended(mob.role);
      self.gain_fp((($get(p, "heart") === "Generosity") ? 2 : 1), "for a gift from the heart");
      self.talk_menu();
      return null;
    },
    befriended: function (role) {
      const self = this;
      let p;
      p = self.p;
      if (($T(role) && !$in(role, $get(p, "friends")))) {
        $n.append($get(p, "friends"), role);
        if ($in(role, COMPANIONS)) {
          self.say($fmt1("%s is your friend now. (Ask a friend to COME along.)", $get($get($get(self.world, "people"), role), "name")), "good");
        }
      }
      return null;
    },
    confront: function (mob) {
      const self = this;
      let m;
      if ((!$in("letter", self.flags) && !$in("suspect", self.clues))) {
        self.npc_say(mob, "The Greymist? A foals' tale. Nothing to worry about. Run along now.");
        if (!$in("doubt:grey", self.flags)) {
          self.flags.add("doubt:grey");
          if ($T($K(self.ok, self, ["Alertness", 14], {edge: (($get(self.p, "heart") === "Honesty") ? 1 : 0), label: "seeing through it"}))) {
            self.say($fmt1("Their smile doesn't reach their eyes. Their eyes are grey. %s is fibbing.", mob.name), "mad");
            self.learn("suspect");
          }
        }
        return null;
      }
      self.npc_say(mob, "So. You know. What a pity. Clover Vale was so close to being perfectly, wonderfully GREY.");
      self.say(fill("The colour drains out of {agent_full}, mane, coat and all, until {agent_he}'s grey as fog, with eyes as flat as a wet Tuesday.", self.world), "bad");
      self.end_talk();
      m = $get(MONSTERS, "gloom");
      mob.kind = "gloom";
      mob.tile = "gloom";
      mob.hostile = true;
      mob.aware = true;
      mob.boss = true;
      {
        const $732 = m.health;
        mob.health = $732;
        mob.maxhealth = $732;
      }
      mob.title = "the Gloom";
      mob.name = $fmt1("the Gloom (%s)", mob.name);
      mob.shop = null;
      self.flags.add("unmasked");
      self.area.scared.add("gloom");
      self.render();
      return null;
    },
    offers: function (mob) {
      const self = this;
      let p, kind, o, give, item, n;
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
      if ((kind === "bakery")) {
        o = $iadd(o, [item("cupcake"), item("carrot cake"), item("berry pie")]);
      } else if ((kind === "tea")) {
        o = $iadd(o, [item("hay sandwich"), item("carrot cake")]);
      } else if ((kind === "farm" || kind === "juice")) {
        o = $iadd(o, [item("apple"), item("hay sandwich")]);
      } else if ((kind === "general")) {
        for (const $733 of ["lantern", "rope", "toolkit", "cloud boots", "bubble charm"]) {
          n = $733;
          if (!($T($get(p, "items").get(n)))) {
            $n.append(o, item(n));
          }
        }
        o = $iadd(o, [item("salve"), item("sleepy dust"), item("buckball"), item("confetti popper")]);
      } else if ((kind === "boutique")) {
        if (!($T($get(p, "items").get("festival ribbon")))) {
          $n.append(o, item("festival ribbon"));
        }
        o = $iadd(o, [item("friendship bracelet"), item("flower crown")]);
      } else if ((kind === "healer")) {
        $n.append(o, ["Patching up (Health back to full)", 0, $attr(self, "patch_up")]);
        $n.append(o, item("salve"));
      } else if ((kind === "inn")) {
        $n.append(o, ["A room for the night (pick a bed)", 0, (() => self.say("The innkeeper waves at the beds. 'Any you like. Three coins.'", "talk"))]);
        $n.append(o, item("hay sandwich"));
      }
      return o;
    },
    buy: function (mob, n) {
      const self = this;
      let p, offers, label, price, what;
      p = self.p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "Hmm?");
        return null;
      }
      {
        const $734 = $get(offers, (n - 1));
        const $735 = $u($734);
        label = $735[0];
        price = $735[1];
        what = $735[2];
      }
      if (($T(price) && ($get(p, "heart") === "Generosity"))) {
        price = Math.max(1, Math.floor($mul(price, 4) / 5));
        self.npc_say(mob, $fmt1("For you, a friend's price: %d.", price));
      } else if (((price >= 10) && !$in($fmt("haggle:%s:%d", [mob.role, self.day_no()]), self.flags))) {
        self.flags.add($fmt("haggle:%s:%d", [mob.role, self.day_no()]));
        if ($T($K(self.ok, self, [["Streetwise", "Persuasion"], 13], {label: "haggling"}))) {
          price = Math.floor($mul(price, 4) / 5);
          self.npc_say(mob, $fmt1("Oh, go on then: %d.", price));
        }
      }
      if ($gt(price, $get(p, "coins"))) {
        self.npc_say(mob, $fmt("You're %d coin%s short, dear.", [$sub(price, $get(p, "coins")), (($sub(price, $get(p, "coins")) > 1) ? "s" : "")]));
        return null;
      }
      { const $737 = p, $738 = "coins"; $set($737, $738, $sub($get($737, $738), price)); }
      what();
      self.sound.play("gold");
      self.render_chrome();
      return null;
    },
    patch_up: function () {
      const self = this;
      let p;
      p = self.p;
      if ($ge($get(p, "health"), self.max_health())) {
        self.say("Nurse looks you over. 'Not a scratch on you. Off you go.'", "talk");
        return null;
      }
      $set(p, "health", self.max_health());
      self.say($fmt1("Nurse cleans you up, puts a plaster on your knee, and gives you a lollipop. (Health %d)", $get(p, "health")), "good");
      return null;
    },
    mentor_greet: function (mob) {
      const self = this;
      let p, n, lid, _;
      p = self.p;
      self.say("You meet Grandmare Thistlewick, the wizard of the Star Tower: a pointed hat, a beard of silver mane, and spectacles on a chain.", "info");
      if (!$in("met_mentor", self.flags)) {
        self.flags.add("met_mentor");
        self.npc_say(mob, $fmt1("%s! At last. Sit, sit. Something dreadful has happened. The four HEARTSTONES have been taken from the GREAT Lantern, and hidden all over the valley.", $get(p, "name")));
        self.npc_say(mob, "If the Lantern isn't lit on Lantern Night, the GREYMIST comes down out of the hills and the colour goes out of everything for a hundred years. Find the stones. Bring them to me. And dear, if you meet anything grey, be kind to it, if you can. Here: ten coins from the festival fund.");
        { const $739 = p, $740 = "coins"; $set($739, $740, ($get($739, $740) + 10)); }
        self.say("Grandmare Thistlewick gives you 10 coins.", "gold");
        self.learn("case");
        self.topics.update(["HEARTSTONES", "GREYMIST", "LANTERN"]);
        return null;
      }
      if ($T(self.stones)) {
        for (const $741 of self.stones) {
          lid = $741;
          $n.append(self.returned, lid);
          self.flags.add(("back:" + lid));
          self.npc_say(mob, $fmt1("%s! Oh, look at it glow!", cap($get($get(self.world, "stones"), lid))));
        }
        n = $b.len(self.stones);
        self.stones = [];
        self.sound.play("level");
        self.gain_fp((2 * n), "for bringing the Heartstones home");
        for (let $742 = 0, $742e = n; $742 < $742e; $742 += 1) {
          _ = $742;
          self.level_up();
        }
        self.mentor_gives();
        return null;
      }
      n = $b.len(self.returned);
      self.npc_say(mob, ((n >= 4) ? "The Great Lantern is ready! The Lantern Hall, Saturday, at sunset. Light it, and SING." : $fmt1("I have %d of the four Heartstones. Keep listening, dear: where odd things gather, there the stones will be.", n)));
      return null;
    },
    level_up: function () {
      const self = this;
      let p;
      p = self.p;
      { const $743 = p, $744 = "level"; $set($743, $744, ($get($743, $744) + 1)); }
      { const $745 = p, $746 = "grow"; $set($745, $746, ($get($745, $746) + 1)); }
      self.say($fmt1("You reach level %d! (Choose how you grow from the Menu.)", $get(p, "level")), "gold");
      return null;
    },
    mentor_gives: function () {
      const self = this;
      let p, n, k, flag, spell, gift;
      p = self.p;
      n = $b.len(self.returned);
      for (let $747 = 1, $747e = (n + 1); $747 < $747e; $747 += 1) {
        k = $747;
        flag = $fmt1("lesson:%d", k);
        if ($in(flag, self.flags)) {
          continue;
        }
        self.flags.add(flag);
        spell = (($748) => {
          let s;
          for (const $749 of $748) {
            s = $749;
            if (!(!$in(s, $get(p, "spells")))) continue;
            return s;
          }
          return null;
        })(LESSONS);
        if ($T(spell)) {
          $n.append($get(p, "spells"), spell);
          if (!($T($get(p, "skills").get("Spellcasting")))) {
            $set($get(p, "skills"), "Spellcasting", 1);
            $set(p, "sc", 1);
          }
          self.say($fmt("Grandmare Thistlewick teaches you a spell: %s, %s. 'Horn or no horn, dear. Magic is everywhere.' (C casts it.)", [spell, $get($get(SPELLS, spell), 3)]), "gold");
        }
        gift = $d([1, ["salve", 2], 2, [(!($T($get(p, "items").get("cloud boots"))) ? "cloud boots" : "bubble charm"), 1], 3, ["confetti popper", 2]]).get(k);
        if (($T(gift) && !(($in($get(gift, 0), WORN) && $T($get(p, "items").get($get(gift, 0))))))) {
          $set($get(p, "items"), $get(gift, 0), $add($get(p, "items").get($get(gift, 0), 0), $get(gift, 1)));
          self.say($fmt("And she gives you %s%s.", [$get($n.split($get($get(ITEMS, $get(gift, 0)), 0), ":"), 0), (($get(gift, 1) > 1) ? " (two of them)" : "")]), "gold");
        }
      }
      if (((n >= 4) && !$in("final", self.flags))) {
        self.flags.add("final");
        self.learn("final");
        self.say("Grandmare Thistlewick takes the last Heartstone down to the Lantern Hall herself, and sets it in the Great Lantern with a click. 'There. Saturday, at sunset, you light it. And wear a RIBBON.'", "quest");
        self.sound.play("quest");
      }
      return null;
    },
    grow_menu: function () {
      const self = this;
      let p, items, e, s, r;
      p = self.p;
      if (!($T($get(p, "grow")))) {
        self.say("You'll grow when Grandmare Thistlewick has another Heartstone home.", "info");
        return null;
      }
      items = [];
      for (const $750 of ESSENCES) {
        e = $750;
        for (const $751 of $add($get(SKILLS, e), (((e === "Smarts") && $T($get(p, "skills").get("Spellcasting"))) ? ["Spellcasting"] : []))) {
          s = $751;
          r = $get(p, "skills").get(s, 0);
          if ((r < 6)) {
            $n.append(items, [$fmt("%s %s -> %s  (%s)", [s, die_name(r), die_name((r + 1)), $get(SKILL_HELP, s)]), (($s) => ((s = $s) => self.grow(s)))(s)]);
          }
        }
      }
      $n.append(items, ["Later", (() => null)]);
      self.open_menu($fmt1("You've grown! Raise a Skill (and its Essence): %d to choose", $get(p, "grow")), items);
      return null;
    },
    grow: function (s) {
      const self = this;
      let p, before;
      p = self.p;
      before = self.max_health();
      { const $752 = p, $753 = "grow"; $set($752, $753, ($get($752, $753) - 1)); }
      $set($get(p, "skills"), s, ($get(p, "skills").get(s, 0) + 1));
      { const $754 = $get(p, "ess"), $755 = $get(SKILL_ESSENCE, s); $set($754, $755, ($get($754, $755) + 1)); }
      if ((s === "Spellcasting")) {
        $set(p, "sc", $get($get(p, "skills"), s));
      }
      { const $756 = p, $757 = "health"; $set($756, $757, $iadd($get($756, $757), $sub(self.max_health(), before))); }
      self.say($fmt("Your %s goes up to %s, and your %s to %d.", [s, die_name($get($get(p, "skills"), s)), $get(SKILL_ESSENCE, s), $get($get(p, "ess"), $get(SKILL_ESSENCE, s))]), "good");
      self.render_chrome();
      if ($T($get(p, "grow"))) {
        self.grow_menu();
      }
      return null;
    },
    hall_arrival: function () {
      const self = this;
      if (((self.turn < LANTERN) || $in("won", self.flags))) {
        return null;
      }
      self.say("Lantern Night! Bunting, a cake the size of a cart, the fiddler tuning up, and the whole valley here in its best ribbons.", "quest");
      if (!($T($get(self.p, "items").get("festival ribbon")))) {
        self.say("Everypony's wearing a festival ribbon but you. Somepony tuts.", "bad");
      }
      if (($b.len(self.returned) < 4)) {
        self.say($fmt("The Great Lantern hangs dark over the stage. It's missing %d Heartstone%s.", [(4 - $b.len(self.returned)), (((4 - $b.len(self.returned)) > 1) ? "s" : "")]), "bad");
      }
      return null;
    },
    great_lantern: function () {
      const self = this;
      let a;
      if ($in("won", self.flags)) {
        self.say("The Great Lantern shines, and shines, and the whole valley is singing.", "good");
        return null;
      }
      if (($b.len(self.returned) < 4)) {
        self.say($fmt1("The Great Lantern, dark, with %d of its four Heartstones. Grandmare Thistlewick will set the rest in it... once you find them.", $b.len(self.returned)), "info");
        return null;
      }
      if ((self.turn < LANTERN)) {
        self.say($fmt1("The Great Lantern, with all four Heartstones in place. Not yet! Saturday, at sunset. (It's %s.)", self.date_text()), "info");
        return null;
      }
      a = self.area;
      if ((!$in("agent_done", self.flags) && !((($758) => {
        let m;
        for (const $759 of $758) {
          m = $759;
          if ((m.kind === "wyrm")) return true;
        }
        return false;
      })(a.mobs)))) {
        self.wyrm();
        return null;
      }
      if ((($760) => {
        let m;
        for (const $761 of $760) {
          m = $761;
          if (((m.kind === "wyrm") && $T(m.hostile))) return true;
        }
        return false;
      })(a.mobs)) {
        self.say("Not with the Greymist Wyrm in the hall!", "bad");
        return null;
      }
      self.light();
      return null;
    },
    wyrm: function () {
      const self = this;
      let a, who, x, y, spots, bx, by, m, mob;
      a = self.area;
      who = $get($get(self.world, "people"), $get(self.world, "agent"));
      self.say(fill("You reach for the Lantern... and the doors blow open, and a grey fog pours in. In the middle of it is {agent_full}, {agent_title}! 'NO LANTERN!' {agent_he} howls, and the fog rises up around {agent_him} into the Greymist Wyrm, long as the hall and grey as rain.", self.world), "bad");
      self.sound.play("horror");
      {
        const $762 = self.pos;
        const $763 = $u($762);
        x = $763[0];
        y = $763[1];
      }
      spots = $b.sorted((() => {
        const $r = [];
        let sy, sx;
        for (let $765 = 0, $765e = a.h; $765 < $765e; $765 += 1) {
          sy = $765;
          for (let $766 = 0, $766e = a.w; $766 < $766e; $766 += 1) {
            sx = $766;
            if (!((($get($get(a.grid, sy), sx) === "floor") && !($T(a.mob_at(sx, sy))) && !$eq([sx, sy], self.pos)))) continue;
            $r.push([sx, sy]);
          }
        }
        return $r;
      })(), ((s) => -($b.abs($sub($get(s, 1), y)))), null);
      {
        const $767 = $get(spots, 0);
        const $768 = $u($767);
        bx = $768[0];
        by = $768[1];
      }
      m = $K(make_monster, null, ["wyrm", bx, by], {boss: true});
      m.name = $fmt1("the Greymist Wyrm (%s)", $get(who, "name"));
      m.leader = true;
      m.aware = true;
      a.mobs = $add((($769) => {
        const $r = [];
        let mob;
        for (const $770 of $769) {
          mob = $770;
          if (!(($T(mob.hostile) || $T(mob.ally) || $in(mob.role, ["festival", "thistlewick"])))) continue;
          $r.push(mob);
        }
        return $r;
      })(a.mobs), [m]);
      for (const $771 of a.mobs) {
        mob = $771;
        if (!$T(mob.hostile)) {
          mob.roam = null;
        }
      }
      self.render();
      return null;
    },
    light: function () {
      const self = this;
      let a, row, x, t;
      a = self.area;
      for (const $772 of a.grid) {
        row = $772;
        { let $773n = 0; for (const $773 of row) {
          x = $773n++;
          t = $773;
          if ((t === "lantern_dark")) {
            $set(row, x, "lantern_lit");
          }
        } }
      }
      self.flags.add("won");
      self.say("You touch the Great Lantern, and the four Heartstones catch, one after another: dawn, dusk, hearth and hope. Light pours out of the windows of the Lantern Hall and down the valley, and up on the hills the Greymist turns tail and rolls away for another year.", "quest");
      self.sound.play("quest");
      if ($T($K(self.ok, self, ["Performance", 12], {label: "leading the Lantern song"}))) {
        self.say("You lead the Lantern song, and the whole valley joins in. Even the gloomlings hum along.", "good");
        self.flags.add("sang");
      }
      self.save();
      self.render();
      self.shell.after(1200, $attr(self, "show_won"));
      return null;
    },
    rating: function () {
      const self = this;
      let p;
      p = self.p;
      return ((((1 + $in("agent_done", self.flags)) + $T($get(p, "items").get("festival ribbon"))) + $in("sang", self.flags)) + ($b.len($get(p, "friends")) >= 3));
    },
    show_won: function () {
      const self = this;
      let p, stars;
      p = self.p;
      stars = self.rating();
      self.overlay = "won";
      self.overlay_text = $fmt("THE GREAT LANTERN IS LIT!\n\nLight runs down the valley like honey,\nand the Greymist goes back to the hills.\n\nLantern Night: %s\n\n%s, the %s %s with a heart of %s.\n%s%sFriends made: %d.  Friendship Points earned: %d.\n\nPress N for a new week, or Escape to stay\nat the festival a while longer.", [$add($mul("*", stars), $mul(".", (5 - stars))), $get(p, "name"), $n.lower($get(p, "origin")), $n.lower($get(p, "calling")), $n.lower($get(p, "heart")), ($in("agent_friend", self.flags) ? "The Gloom was made a friend of, and came to the party.\n" : ($in("agent_done", self.flags) ? "The Gloom blew away over the hills.\n" : "")), ($T($get(p, "friends")) ? $fmt1("Your friends: %s.\n", $n.join(", ", (($775) => {
        const $r = [];
        let r;
        for (const $776 of $775) {
          r = $776;
          $r.push($get($get($get(self.world, "people"), r), "first"));
        }
        return $r;
      })($get(p, "friends")))) : ""), ($b.len($get(p, "friends")) + $get(p, "pals")), $get(p, "fp_total")]);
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
      self.overlay_text = $fmt1("MIDNIGHT.\n\nThe Great Lantern was never lit.\n\nThe Greymist comes down out of the hills,\nsoft and grey and cold, and the colour goes\nout of Clover Vale: out of the flowers, the\nribbons, the ponies. Nopony quite remembers\nwhy they used to sing.\n\nHeartstones found: %d of 4.\n\nPress N for a new week.", ($b.len(self.returned) + $b.len(self.stones)));
      self.sound.play("horror");
      self.render();
      return null;
    },
    friendship_menu: function () {
      const self = this;
      let p;
      p = self.p;
      if (!($T($get(p, "fp")))) {
        self.say("You have no Friendship Points to spend. Live by your Heart, and they'll come.", "info");
        return null;
      }
      self.open_menu($fmt1("Spend a Friendship Point (%d)", $get(p, "fp")), [["A pep talk: Health back to full", $attr(self, "pep_talk")], ["Ask around: a hint where a Heartstone is", $attr(self, "hint")], ["Feel the friendship: Edge on everything for a while", $attr(self, "lucky")], ["Save them", (() => null)]]);
      return null;
    },
    pep_talk: function () {
      const self = this;
      let p;
      p = self.p;
      if ($ge($get(p, "health"), self.max_health())) {
        self.say("You're feeling fine already!", "info");
        return null;
      }
      { const $777 = p, $778 = "fp"; $set($777, $778, ($get($777, $778) - 1)); }
      $set(p, "health", self.max_health());
      self.say($fmt1("You think of your friends, and how they'd cheer you on. You stand up straighter. (Health %d)", $get(p, "health")), "good");
      self.render_chrome();
      return null;
    },
    hint: function () {
      const self = this;
      let p, left, lid;
      p = self.p;
      left = (($779) => {
        const $r = [];
        let lid;
        for (const $780 of $779) {
          lid = $780;
          if (!((!$in(lid, self.returned) && !$in(lid, self.stones) && !$in(("known:" + lid), self.flags)))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(self.world, "leads"));
      if (!$T(left)) {
        self.say("You know where all the Heartstones are already. (The journal says.)", "info");
        return null;
      }
      { const $781 = p, $782 = "fp"; $set($781, $782, ($get($781, $782) - 1)); }
      lid = random.choice(left);
      self.say("You think about everything everypony's told you, and it comes together:", "info");
      self.say(fill($get(RUMOURS, lid), self.world), "talk");
      self.learn((lid + "_known"));
      self.render_chrome();
      return null;
    },
    lucky: function () {
      const self = this;
      let p;
      p = self.p;
      { const $783 = p, $784 = "fp"; $set($783, $784, ($get($783, $784) - 1)); }
      $set($get(p, "on"), "Edge", 20);
      self.say("You feel your friends' good wishes all around you. Everything's going to go your way.", "good");
      self.render_chrome();
      return null;
    },
    release_pets: function (area = null) {
      const self = this;
      let a, e, st, x, y, pet;
      a = ($T(area) ? area : self.cache.get(["city"]));
      if ((a == null)) {
        return null;
      }
      a.mobs = (($785) => {
        const $r = [];
        let m;
        for (const $786 of $785) {
          m = $786;
          if (!((m.pet == null))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $787 of $get(self.world, "errands")) {
        e = $787;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((($get(e, "kind") === "pet") && (st === "active") && !$in(("pet:" + $get(e, "id")), self.flags))) {
          {
            const $788 = $get(e, "spot");
            const $789 = $u($788);
            x = $789[0];
            y = $789[1];
          }
          while ($T(a.mob_at(x, y))) {
            x = (x + 1);
          }
          pet = Mob("pet", $get(e, "pet"), x, y);
          pet.pet = e;
          { const $790 = new $S(["path", "grass", "meadow"]), $791 = [x, y];
            pet.roam = $790;
            pet.home = $791;
          }
          pet.title = $fmt1("a %s", $get(e, "beast"));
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
        if (($get(e, "kind") === "pet")) {
          self.npc_say(mob, $fmt("My %s, %s, got out! Fluffy, about so big, comes to %s (sometimes). Last seen in %s. Bring %s home, please, please!", [$get(e, "beast"), $get(e, "pet"), $get(e, "pet"), district(...$get(e, "spot")), "it"]));
          self.release_pets();
        } else {
          who = $get($get(self.world, "people"), $get(e, "to"));
          self.npc_say(mob, $fmt("Could you take %s to %s, %s? I'd go, but I'm busy being little.", [$get(e, "thing"), $get(who, "name"), fill($get(who, "title"), self.world)]));
          self.say($fmt1("You take %s.", $get(e, "thing")), "info");
        }
      } else if (($get(st, "state") === "done")) {
        self.npc_say(mob, "Thanks again! You're the best!");
      } else if ($T(self.errand_ready(e))) {
        self.finish_errand(mob, e);
      } else {
        self.npc_say(mob, (($get(e, "kind") === "pet") ? $fmt1("Did you find %s yet?", $get(e, "pet")) : $fmt("Did you take %s to %s yet?", [$get(e, "thing"), $get($get($get(self.world, "people"), $get(e, "to")), "short")])));
      }
      return null;
    },
    errand_ready: function (e) {
      const self = this;
      return ((self.side.get($get(e, "id"), $d([])).get("state") === "active") && ($get(e, "kind") === "pet") && $in(("pet:" + $get(e, "id")), self.flags));
    },
    finish_errand: function (mob, e) {
      const self = this;
      $set($get(self.side, $get(e, "id")), "state", "done");
      self.npc_say(mob, $fmt("%s! You found %s! Oh, thank you! Here, take this. And you're my friend now. That's the rules.", [$get(e, "pet"), "them"]));
      { const $792 = self.p, $793 = "coins"; $set($792, $793, $iadd($get($792, $793), $get(e, "pay"))); }
      self.say($fmt1("You get %d coins.", $get(e, "pay")), "gold");
      self.befriended($get(e, "giver"));
      self.gain_fp(1, "for a good deed");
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
      self.npc_say(mob, $fmt("Is that %s? From %s? How lovely! Here, for your trouble.", [$get(e, "thing"), $get($get($get(self.world, "people"), $get(e, "giver")), "short")]));
      { const $794 = self.p, $795 = "coins"; $set($794, $795, $iadd($get($794, $795), $get(e, "pay"))); }
      self.say($fmt1("You get %d coins.", $get(e, "pay")), "gold");
      self.befriended($get(e, "giver"));
      self.gain_fp(1, "for a good deed");
      return null;
    },
    catch_pet: function (mob) {
      const self = this;
      let e, _;
      e = mob.pet;
      if ($T($K(self.ok, self, [["Animal Handling", "Finesse"], 10], {label: "catching"}))) {
        $n.remove(self.area.mobs, mob);
        self.flags.add(("pet:" + $get(e, "id")));
        self.say($fmt1("You scoop up %s, who wriggles, and then snuggles.", $get(e, "pet")), "good");
        self.sound.play("gold");
      } else {
        self.say($fmt1("%s slips out from under your hooves!", $get(e, "pet")), "info");
        for (let $797 = 0, $797e = 3; $797 < $797e; $797 += 1) {
          _ = $797;
          self.wander(mob);
        }
      }
      self.end_turn();
      return null;
    },
    journal: function () {
      const self = this;
      let w, p, lines, left, cid, lid, errs, e, wrapped, ln, stone, st;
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
      left = (LANTERN - self.turn);
      if ((left > 0)) {
        $n.append(lines, $fmt("%d days, %d hours until Lantern Night (Saturday, 8 pm).", [Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]));
      } else {
        $n.append(lines, "It's Lantern Night! The Greymist comes at midnight.");
      }
      $n.append(lines, "");
      if (!$in("met_mentor", self.flags)) {
        $n.append(lines, "Grandmare Thistlewick wants you at the Star Tower, up the knoll at the north end of town. Right away.");
      }
      for (const $798 of self.clues) {
        cid = $798;
        $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
      }
      $n.append(lines, "");
      $n.append(lines, "The Heartstones:");
      for (const $799 of $get(w, "leads")) {
        lid = $799;
        stone = $get($get(w, "stones"), lid);
        if ($in(lid, self.returned)) {
          $n.append(lines, $fmt1("  + %s, home in the Great Lantern", stone));
        } else if ($in(lid, self.stones)) {
          $n.append(lines, $fmt1("  * %s: you have it!", stone));
        } else if ($in(("known:" + lid), self.flags)) {
          $n.append(lines, $fmt1("  - one in %s", $get(LEADS, lid).name));
        } else {
          $n.append(lines, "  - one somewhere in Clover Vale");
        }
      }
      if ($T($get(p, "friends"))) {
        lines = $iadd(lines, ["", $add(("Friends: " + $n.join(", ", (($800) => {
          const $r = [];
          let r;
          for (const $801 of $800) {
            r = $801;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })($get(p, "friends")))), ($T($get(p, "companion")) ? $fmt1("; %s is with you.", $get($get($get(w, "people"), $get(p, "companion")), "first")) : ""))]);
      }
      if ($T(self.topics)) {
        lines = $iadd(lines, ["", ("To look up: " + $n.join(", ", $or($b.sorted((($802) => {
          const $r = [];
          let t;
          for (const $803 of $802) {
            t = $803;
            if (!(!$in(("research:" + t), self.flags))) continue;
            $r.push($n.title(t));
          }
          return $r;
        })(self.topics), null, null), () => ["(none)"])))]);
      }
      errs = [];
      for (const $804 of $get(w, "errands")) {
        e = $804;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((st === "active")) {
          $n.append(errs, (($get(e, "kind") === "pet") ? $fmt("Find %s the %s for %s", [$get(e, "pet"), $get(e, "beast"), $get($get($get(w, "people"), $get(e, "giver")), "short")]) : $fmt("Take %s to %s", [$get(e, "thing"), $get($get($get(w, "people"), $get(e, "to")), "name")])));
        }
      }
      if ($T(errs)) {
        lines = $iadd(lines, $add(["", "Errands:"], (($805) => {
          const $r = [];
          let s;
          for (const $806 of $805) {
            s = $806;
            $r.push(("  " + s));
          }
          return $r;
        })(errs)));
      }
      wrapped = [];
      for (const $807 of lines) {
        ln = $807;
        wrapped = $iadd(wrapped, $or(wrap(ln, 64), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, c, lines, e, s;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      c = $get(CALLINGS, $get(p, "calling"));
      lines = [$fmt("%s: a %s %s, %s", [$get(p, "name"), (($get(p, "sex") === "F") ? "mare" : "stallion"), $n.lower($get(p, "origin")), $n.lower($get(p, "calling"))]), $fmt("Heart of %s.  Heartmark: %s.  Level %d", [$get(p, "heart"), $get(c, "mark"), $get(p, "level")]), ""];
      for (const $808 of ESSENCES) {
        e = $808;
        $n.append(lines, $fmt("%-8s %2d  %-10s %2d   %s", [e, $get($get(p, "ess"), e), $get(DEFENSES, e), self.defense(e), $n.join(", ", (($809) => {
          const $r = [];
          let s;
          for (const $810 of $809) {
            s = $810;
            if (!($T($get(p, "skills").get(s)))) continue;
            $r.push($fmt("%s %s%s", [s, die_name($get($get(p, "skills"), s)), ($in(s, $get(p, "specs")) ? "*" : "")]));
          }
          return $r;
        })($get(SKILLS, e)))]));
      }
      lines = $iadd(lines, ["", $fmt("Health %d/%d   Coins %d   Friendship Points %d", [$max2(0, $get(p, "health")), self.max_health(), $get(p, "coins"), $get(p, "fp")])]);
      if ($T($get(p, "spells"))) {
        lines = $iadd(lines, ["", $fmt("Spellcasting %s (now %s). Spells:", [die_name($get(p, "skills").get("Spellcasting", 0)), die_name($get(p, "sc"))])]);
        for (const $811 of $get(p, "spells")) {
          s = $811;
          lines = $iadd(lines, (($812) => {
            const $r = [];
            let t;
            for (const $813 of $812) {
              t = $813;
              $r.push(("  " + t));
            }
            return $r;
          })(wrap($fmt("%s (-%d): %s", [s, $get($get(SPELLS, s), 0), $get($get(SPELLS, s), 3)]), 62)));
        }
      }
      lines = $iadd(lines, $add(["", "Talents:"], (($814) => {
        const $r = [];
        let t;
        for (const $815 of $814) {
          t = $815;
          $r.push($fmt("  %s: %s", [t, $get(self.TALENTS, t)]));
        }
        return $r;
      })(self.talents())));
      lines = $iadd(lines, [$fmt1("  Befriend (T): %s", "every creature has a way to its heart")]);
      if ($T($get(p, "grow"))) {
        lines = $iadd(lines, ["", "You can grow! Choose how from the Menu (Grow)."]);
      }
      lines = $iadd(lines, ["", "* specialized: roll every die up to the Skill's, and keep the best.", "Any key closes."]);
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    STAY: "Stay at the festival",
    menu_items: function () {
      const self = this;
      let p, items;
      p = self.p;
      items = [["Help", $attr(self, "show_help")], ["Journal", $attr(self, "journal")], ["Your pony", $attr(self, "show_sheet")], [$fmt1("Friendship Points (%d)", $get(p, "fp")), $attr(self, "friendship_menu")]];
      if ($T($get(p, "grow"))) {
        $n.append(items, [$fmt1("Grow (%d to choose)", $get(p, "grow")), $attr(self, "grow_menu")]);
      }
      return $add(items, [["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Talents and spells", $attr(self, "choose_power")]]);
    },
    passable: function (x, y, goal) {
      const self = this;
      let a, t, m;
      a = self.area;
      if (!($T(a.inside(x, y)))) {
        return false;
      }
      if ($eq([x, y], goal)) {
        return true;
      }
      t = $get($get(a.grid, y), x);
      m = a.mob_at(x, y);
      if ((($T(m) && !(($T(m.ally) || $T(m.tamed) || $T(m.crowd)))) || $in([x, y], a.links))) {
        return false;
      }
      return $and(self.can_stand(x, y), () => !(t === "stairs_up" || t === "stairs_down" || t === "exit" || t === "thorns" || t === "gap" || t === "spring" || t === "mist" || t === "deep"));
    },
    hostiles_in_view: function () {
      const self = this;
      return (($816) => {
        const $r = new $S();
        let m;
        for (const $817 of $816) {
          m = $817;
          if (!(($T(m.hostile) && !$T(m.calm) && $in([m.x, m.y], self.visible)))) continue;
          $r.add($b.id(m));
        }
        return $r;
      })(self.area.mobs);
    },
    light_radius: function () {
      const self = this;
      let a, p, ph, r;
      { const $818 = self.area, $819 = self.p;
        a = $818;
        p = $819;
      }
      if ($T(a.dark)) {
        return ($in("Glow", $get(p, "on")) ? 9 : ($T($get(p, "items").get("lantern")) ? 7 : (($get(p, "origin") === "Unicorn") ? 5 : 4)));
      }
      if ((a.kind !== "city")) {
        return null;
      }
      ph = self.phase();
      if ((ph === "day")) {
        return null;
      }
      r = ((ph === "dawn" || ph === "dusk") ? 10 : 5);
      if (($in("Glow", $get(p, "on")) || $T($get(p, "items").get("lantern")))) {
        r = (r + 3);
      }
      return r;
    },
    MAP_LABEL_ZOOM: 7,
    map_colour: function (a, x, y, t) {
      const self = this;
      return (((t === "door") || ($in([x, y], a.links) && (t !== "hill"))) ? "#ff5aa0" : ((t === "lamp") ? "#fff0a0" : $get(self.avg, t)));
    },
    map_label: function (a, x, y) {
      const self = this;
      return ($in($get($get(a.grid, y), x), ["door", "mineshaft", "woodpath", "boathouse", "keepgate", "cloudstair", "fountain", "well"]) || ($get(a.labels, [x, y]) === "the Clover Green"));
    },
    map_title: function (a) {
      const self = this;
      return "Clover Vale   (pink: doors and ways in; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, w, here, near, left, lines, things, n, v, cond, fr, k, label;
      p = self.p;
      a = self.area;
      w = self.world;
      here = ((a.kind !== "city") ? a.name : ("Clover Vale: " + district(...self.pos)));
      near = (($820) => {
        const $r = [];
        let dx, dy;
        for (const $821 of $820) {
          const $822 = $u($821);
          dx = $822[0];
          dy = $822[1];
          if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
          $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($T(near) && (a.kind === "city"))) {
        here = $iadd(here, (", by " + $get(near, 0)));
      }
      self.shell.set_status(cap(here));
      left = (LANTERN - self.turn);
      self.shell.set_clock($fmt("%s   (%s)", [self.date_text(), ((left >= DAY) ? $fmt1("%d days to Lantern Night", Math.floor(left / DAY)) : ((left > 0) ? $fmt1("%d hours to Lantern Night", Math.floor(left / 60)) : "IT'S LANTERN NIGHT"))]));
      lines = [$get(p, "name"), $fmt("%s %s", [(($get(p, "origin") !== "Meadow pony") ? $n.title($get($n.split($get(p, "origin")), 0)) : "Meadow pony"), $get(p, "calling")]), $fmt1("Heart of %s", $get(p, "heart")), $fmt1("Level %d", $get(p, "level")), "", $fmt("Health %2d/%-2d FP %d", [$max2(0, $get(p, "health")), self.max_health(), $get(p, "fp")]), $fmt1("Coins  %-5d", $get(p, "coins"))];
      if ($T($get(p, "spells"))) {
        $n.append(lines, $fmt("Magic  %s (now %s)", [die_name($get(p, "skills").get("Spellcasting", 0)), die_name($get(p, "sc"))]));
      }
      $n.append(lines, "");
      things = [];
      for (const $823 of $b.sorted($get(p, "items").items(), null, null)) {
        const $824 = $u($823);
        n = $824[0];
        v = $824[1];
        if ($T(v)) {
          $n.append(things, $fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
      }
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($825) => {
          const $r = [];
          let t;
          for (const $826 of $825) {
            t = $826;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      if ($T($get(p, "companion"))) {
        lines = $iadd(lines, ["", $fmt1("With you: %s", $get($get($get(w, "people"), $get(p, "companion")), "first"))]);
      }
      lines = $iadd(lines, ["", $fmt1("Heartstones %d/4 home", $b.len(self.returned))]);
      if ($T(self.stones)) {
        $n.append(lines, $fmt1("  carrying %d", $b.len(self.stones)));
      }
      if ($T($get(p, "grow"))) {
        lines = $iadd(lines, ["", "You can grow! (Menu)"]);
      }
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "out"))) {
        $n.append(cond, ($T($get(p, "fainted")) ? "FAINTED" : "DEFEATED"));
      }
      fr = $get(p, "freak");
      if ($T(fr)) {
        $n.append(cond, $get($d(["run", "PANICKING", "giggle", "GIGGLING"]), $get(fr, "kind")));
      }
      if ($T($get(p, "held"))) {
        $n.append(cond, "HELD FAST");
      }
      if ($T(self.tired())) {
        $n.append(cond, "TIRED");
      }
      if ($T($get(p, "flying"))) {
        $n.append(cond, "FLYING");
      }
      for (const $827 of [["Shield", "SHIELDED"], ["Glow", "GLOWING"], ["Knack", "KNACK"], ["Kindred", "KINDRED TONGUE"], ["Hush", "HUSHED"], ["Edge", "LUCKY"], ["Wings", "BUTTERFLY WINGS"]]) {
        const $828 = $u($827);
        k = $828[0];
        label = $828[1];
        if ($in(k, $get(p, "on"))) {
          $n.append(cond, label);
        }
      }
      if ((($829) => (0 < $829) && ($829 <= Math.floor(self.max_health() / 3)))($get(p, "health"))) {
        $n.append(cond, "WORN OUT");
      }
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = (((a.site === "hall") && ((self.turn >= LANTERN) || $in("won", self.flags))) ? "festival" : $get(TUNE_OF, a.kind));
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
  });
  $M.Game = Game;
  make_folk = (world, rng, i, x, y) => {
    let tile, name, job, line, extra, m, r, lid, news;
    tile = rng.choice(TOWNSFOLK_TILES);
    name = pony_name(rng);
    {
      const $830 = rng.choice(JOBS);
      const $831 = $u($830);
      job = $831[0];
      line = $831[1];
      extra = $831[2];
    }
    extra = $dict(extra);
    if (($mod(i, 9) === 4)) {
      { const $832 = "folk12", $833 = "town watch pony", $834 = "I keep an eye on things. Lately there's a lot of grey to keep an eye on.", $835 = $d([]);
        tile = $832;
        job = $833;
        line = $834;
        extra = $835;
      }
    }
    m = Mob(tile, name, x, y);
    m.title = an(job);
    m.greet = rng.choice(GREETINGS);
    r = rng.random();
    if ((r < 0.45)) {
      lid = rng.choice($get(world, "leads"));
      news = fill($get(RUMOURS, lid), world);
    } else if ((r < 0.7)) {
      news = rng.choice(GLOOM_RUMOURS);
    } else {
      news = rng.choice(TIPS);
    }
    m.talk = $d(["job", line, "news", news]);
    m.talk.update(extra);
    m.roam = new $S(["path", "cobble", "grass", "meadow"]);
    m.home = [x, y];
    m.night_owl = (i < 4);
    return m;
  };
  $M.make_folk = make_folk;
  an = (s) => {
    let vowel;
    vowel = ($in($slice(s, null, 1), "aeiou") && !($n.startswith(s, ["uni", "use", "eu"])));
    return $add(($T(vowel) ? "an " : "a "), s);
  };
  $M.an = an;
}
