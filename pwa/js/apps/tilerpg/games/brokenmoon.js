// Written by tools/port_tilerpg.py from the Python TileRPG game brokenmoon: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $caught, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let forget_saved, math, random, re, namedtuple, deque, tilerpg, ANDROID, blank, cap, compass, DIRS, HOME_DIR, inside_poly, pack_bits, unpack_bits, where, wrap, art_pixels, bookshelf, disc, grid_of, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, keys, SAVE_FILE, DAY, START_HOUR, DEADLINE, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SITE_TILES, WILD_GROUND, WALKABLE, OPAQUE, WATER, SPRITES, roll, HD_DAMAGE, USAGE_STEPS, usage_down, STATS, STAT_NAMES, MAX_LEVEL, ALL_WEAPONS, CLASSES, SNEAKY, DARKSIGHT, Weapon, WEAPONS, MISSILE, ARMOR, SHIELDS, USAGE_ITEMS, COUNTED, SPELLS, MIRACLES, Enemy, ENEMIES, PERSON_SHAPES, SKIN, EYE, person, bare, FUR, TAN, GOLD, PEOPLE, TOWNSFOLK_TILES, WOMEN_TILES, ART, FLOOR_ITEMS, MISSILES, GRASS, grass, water, tree, pave, asphalt, poly_fill, cracks, weeds_in, rubble_pile, ruin_roof, wreck, draw_terrain, THEMES, TERRAIN, ANIMATED_TERRAIN, Pic, lm_empire, lm_chrysler, lm_liberty, lm_brooklyn, ruin, glyphs, BRICK, WHITE, GRANITE, BRONZE, lm_libertybell, lm_indhall, lm_cityhall, lm_artmuseum, lm_oldnorth, lm_bunkerhill, lm_statehouse, lm_constitution, lm_liberty_fallen, lm_brooklyn_broken, lm_fort, lm_washcolumn, lm_bromo, lm_domino, lm_capitol, lm_washmon, lm_lincoln, lm_whitehouse, LANDMARKS, landmark_tile, all_tiles, landmark_walkable, CITY_W, CITY_H, STREET_X, STREET_Y, CITY_ORDER, ROADS, block_rect, site_rect, rect_cells, CITIES, ARRIVE, district, make_city, door_step, ROOMS, ROOM_TILES, make_interior, FIRST, EPITHETS, hero_name, FIXED, ROLE_TALK, CITY_TALK, TOWNS_TALK, FOLK_JOBS, FOLK_GREETS, CITY_GREETS, FOLK_VIEWS, make_person, make_folk, Lair, LAIRS, flight_days, generate_world, Area, Mob, make_monster, make_dungeon, WILDS_W, WILDS_H, WILD_STEP, WILDS_SITES, COAST, RIVERS, ROADWAY, WILDS_DANGER, WILD_LOOK, smooth_noise, fractal, nearest_city, coast_x, make_wilds, road_squares, MUSIC, TITLE, BANNER_FONT, BUTTON_WIDTH, PANEL_WRAP, MENU_SELECT, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD_INK, MAD, LOG_TAGS, PAGED, HELP, OOFA, SHOP_STOCK, COUNT_COST, LIZARD_COST, Game, reachable;
  forget_saved = $req("shell").forget_saved;
  $M.forget_saved = forget_saved;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  namedtuple = $req("collections").namedtuple;
  deque = $req("collections").deque;
  $M.namedtuple = namedtuple;
  $M.deque = deque;
  tilerpg = $req("tilerpg");
  $M.tilerpg = tilerpg;
  ANDROID = $req("shell").ANDROID;
  blank = $req("core").blank;
  cap = $req("core").cap;
  compass = $req("core").compass;
  DIRS = $req("core").DIRS;
  HOME_DIR = $req("shell").HOME_DIR;
  inside_poly = $req("core").inside_poly;
  pack_bits = $req("shell").pack_bits;
  unpack_bits = $req("shell").unpack_bits;
  where = $req("core").where;
  wrap = $req("core").wrap;
  $M.ANDROID = ANDROID;
  $M.blank = blank;
  $M.cap = cap;
  $M.compass = compass;
  $M.DIRS = DIRS;
  $M.HOME_DIR = HOME_DIR;
  $M.inside_poly = inside_poly;
  $M.pack_bits = pack_bits;
  $M.unpack_bits = unpack_bits;
  $M.where = where;
  $M.wrap = wrap;
  art_pixels = $req("art").art_pixels;
  bookshelf = $req("art").bookshelf;
  disc = $req("art").disc;
  grid_of = $req("art").grid_of;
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
  $M.planks = planks;
  $M.rect = rect;
  $M.roof = roof;
  $M.shade = shade;
  $M.speckle = speckle;
  $M.speckle_within = speckle_within;
  $M.stone_blocks = stone_blocks;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "brokenmoon";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START_HOUR = 8;
  $M.START_HOUR = START_HOUR;
  DEADLINE = ((21 * DAY) - (START_HOUR * 60));
  $M.DEADLINE = DEADLINE;
  CITY_GROUND = new $S(["road", "cracked", "pave", "weeds", "grass", "path", "bridge", "quay", "sand", "square", "debris", "steps", "bog", "ash"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "plank", "dirt", "tile", "rug", "marble"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "rails", "pool", "rubble_low", "glyph", "ooze"]);
  $M.DUNGEON_FLOOR = DUNGEON_FLOOR;
  SITE_TILES = new $S(["site_phila", "site_newyork", "site_boston", "site_baltimore", "site_washington"]);
  $M.SITE_TILES = SITE_TILES;
  WILD_GROUND = new $S(["wild", "wild2", "hills", "road", "cracked", "bridge", "bog", "ash", "moonfall"]);
  $M.WILD_GROUND = WILD_GROUND;
  WALKABLE = $bits("|", $bits("|", $bits("|", $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), DUNGEON_FLOOR), WILD_GROUND), SITE_TILES), new $S(["door", "exit", "stairs_up", "stairs_down", "hole", "ward_open", "bones"]));
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(), "world", new $S(["forest", "mountain"]), "inside", new $S(["wall", "wall_brick", "shelf", "palisade"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  WATER = new $S(["water"]);
  $M.WATER = WATER;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  roll = (expr, rng = random) => {
    let total, sign, part, k, n, d;
    expr = $n.replace($b.str(expr), " ", "");
    total = 0;
    for (const $1 of re.findall("([+-]?)([^+-]+)", expr)) {
      const $2 = $u($1);
      sign = $2[0];
      part = $2[1];
      k = ((sign === "-") ? -1 : 1);
      if ($in("d", part)) {
        {
          const $3 = $n.split(part, "d");
          const $4 = $u($3);
          n = $4[0];
          d = $4[1];
        }
        total = (total + $mul(k, $b.sum((() => {
          const $r = [];
          let _;
          for (let $6 = 0, $6e = $b.int(($T(n) ? n : 1)); $6 < $6e; $6 += 1) {
            _ = $6;
            $r.push(rng.randint(1, $b.int(d)));
          }
          return $r;
        })())));
      } else {
        total = (total + (k * $b.int(part)));
      }
    }
    return total;
  };
  $M.roll = roll;
  HD_DAMAGE = $d([1, "1d6", 2, "2d4", 3, "1d10", 4, "1d12", 5, "1d6+1d8", 6, "2d8", 7, "3d6", 8, "2d10", 9, "1d10+1d12", 10, "3d10"]);
  $M.HD_DAMAGE = HD_DAMAGE;
  USAGE_STEPS = [20, 12, 10, 8, 6, 4];
  $M.USAGE_STEPS = USAGE_STEPS;
  usage_down = (die) => {
    let i;
    i = $n.index(USAGE_STEPS, die);
    return (((i + 1) < $b.len(USAGE_STEPS)) ? $get(USAGE_STEPS, (i + 1)) : 0);
  };
  $M.usage_down = usage_down;
  STATS = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
  $M.STATS = STATS;
  STAT_NAMES = $d(["STR", "Strength", "DEX", "Dexterity", "CON", "Constitution", "INT", "Intelligence", "WIS", "Wisdom", "CHA", "Charisma"]);
  $M.STAT_NAMES = STAT_NAMES;
  MAX_LEVEL = 6;
  $M.MAX_LEVEL = MAX_LEVEL;
  ALL_WEAPONS = "any";
  $M.ALL_WEAPONS = ALL_WEAPONS;
  CLASSES = $d(["Barbarian", $d(["hd", 10, "dmg", 8, "twice", ["STR", "DEX"], "armor", 3, "weapons", ALL_WEAPONS, "melee", "Greatsword", "ranged", null, "wear", "hide armor", "items", $d(["rations", 8, "torches", 6]), "coins", 20, "tile", "barbarian", "special", "Stout: Advantage against poison and fear.", "desc", "A warrior of the wild places, who broke the chains and kept the sword. Big hit dice, hits hard, wears anything, fears nothing."]), "Beastman", $d(["hd", 12, "dmg", 8, "twice", ["STR", "CON"], "armor", 2, "weapons", new $S(["Claws", "Club", "Mace", "Spear", "Axe", "Bow"]), "melee", "Claws", "ranged", "Bow", "wear", "hide armor", "items", $d(["rations", 8, "torches", 6, "arrows", 10]), "coins", 10, "tile", "beastman", "special", "Claws, never unarmed; sees in the dark; once a day Thick Hide halves the harm done to you for a while.", "desc", "Horned, furred, enormous, and gentler than they look. The strongest of the free peoples, and they see in the dark."]), "Scavenger", $d(["hd", 8, "dmg", 6, "twice", ["DEX", "WIS"], "armor", 2, "weapons", new $S(["Sword", "Dagger", "Bow", "Laser Pistol", "Laser Rifle", "Old Rifle"]), "melee", "Sword", "ranged", "Bow", "wear", "hide armor", "items", $d(["rations", 8, "torches", 8, "arrows", 12]), "coins", 40, "tile", "scavenger", "special", "Sneaky: Advantage against foes who haven't seen you, and 2d6 + level damage. Finds more when searching.", "desc", "A loner of the ruins with a pack full of old-world junk and a nose for more. Strikes from the shadows."]), "Robot", $d(["hd", 8, "dmg", 6, "twice", ["STR", "INT"], "armor", 0, "weapons", new $S(["Fists", "Club", "Mace", "Laser Pistol", "Laser Rifle"]), "melee", "Fists", "ranged", "Laser Pistol", "wear", null, "items", $d(["torches", 4, "energy cells", 10]), "coins", 10, "tile", "robot", "special", "A machine: plating soaks 1, sees in the dark, needs no food, can't be poisoned; lightning does it double.", "desc", "Built before the Moon broke, and woken by a lightning strike with a head full of nobody's memories. Wears no armor; doesn't need to."]), "Death Priest", $d(["hd", 6, "dmg", 6, "twice", ["WIS", "CHA"], "armor", 2, "weapons", new $S(["Dagger", "Club", "Mace", "Sword", "Bow", "Blowgun"]), "melee", "Mace", "ranged", "Blowgun", "wear", "hide armor", "items", $d(["rations", 8, "torches", 6, "darts", 10]), "coins", 20, "tile", "priest", "special", "Miracles (C), a few a day: Heal, Heighten, Banish the dead, Deathsight. Advantage against curses.", "desc", "One who hears the dead of the Breaking, all the countless dead, and turns their whispers into miracles."]), "Sorcerer", $d(["hd", 6, "dmg", 4, "twice", ["INT", "WIS"], "armor", 1, "weapons", new $S(["Sword", "Dagger", "Staff"]), "melee", "Staff", "ranged", null, "wear", null, "items", $d(["rations", 8, "torches", 6]), "coins", 30, "tile", "sorcerer", "special", "Spells (C) on an Intelligence test: Firebolt, Sleep, Ward, Mend. A 20 burns the magic out for a day.", "desc", "Moon-touched, strange-skinned, and dangerous: one of the few sorcerers who isn't a tyrant. Yet."]), "Urchin", $d(["hd", 4, "dmg", 4, "twice", ["DEX", "CHA"], "armor", 1, "weapons", new $S(["Sword", "Dagger", "Bow", "Blowgun", "Sling"]), "melee", "Dagger", "ranged", "Sling", "wear", null, "items", $d(["rations", 6, "torches", 6, "stones", 20]), "coins", 15, "tile", "urchin", "special", "Small: Advantage dodging big brutes. Sneaky. Bossy: once a day, talks a trader down for certain.", "desc", "A quick-fingered child of the ruins, who has survived everything so far and means to go on doing it."]), "Raptor", $d(["hd", 8, "dmg", 6, "twice", ["DEX", "INT"], "armor", 2, "weapons", new $S(["Bow", "Claws", "Laser Pistol", "Laser Rifle", "Old Rifle", "Spear", "Mace", "Sword"]), "melee", "Claws", "ranged", "Laser Pistol", "wear", "hide armor", "items", $d(["rations", 8, "torches", 6, "energy cells", 8]), "coins", 20, "tile", "raptor", "special", "Pounce: Advantage on the first blow at an unready foe. Clever: Advantage on Intelligence. Coaxes one more charge from a spent cell, once an hour.", "desc", "Feathered, quick and fiercely curious: one of the raptorfolk, who collect the old world's machines as others collect skulls."])]);
  $M.CLASSES = CLASSES;
  SNEAKY = new $S(["Scavenger", "Urchin"]);
  $M.SNEAKY = SNEAKY;
  DARKSIGHT = new $S(["Beastman", "Robot"]);
  $M.DARKSIGHT = DARKSIGHT;
  Weapon = namedtuple("Weapon", "ranged twohand ammo cost desc");
  $M.Weapon = Weapon;
  WEAPONS = $d(["Fists", Weapon(false, false, null, 0, "your bare hands"), "Claws", Weapon(false, false, null, 0, "claws"), "Dagger", Weapon(false, false, null, 6, "a dagger"), "Club", Weapon(false, false, null, 3, "a spiked club"), "Mace", Weapon(false, false, null, 10, "a mace"), "Staff", Weapon(false, false, null, 4, "a sorcerer's staff"), "Sword", Weapon(false, false, null, 15, "a sword"), "Axe", Weapon(false, false, null, 12, "an axe"), "Spear", Weapon(false, false, null, 8, "a spear"), "Greatsword", Weapon(false, true, null, 30, "a greatsword"), "Bow", Weapon(true, false, "arrows", 20, "a bow"), "Sling", Weapon(true, false, "stones", 4, "a sling"), "Blowgun", Weapon(true, false, "darts", 8, "a blowgun"), "Laser Pistol", Weapon(true, false, "energy cells", 60, "a laser pistol"), "Laser Rifle", Weapon(true, true, "energy cells", 110, "a laser rifle"), "Old Rifle", Weapon(true, true, "rifle rounds", 80, "an old-world rifle")]);
  $M.WEAPONS = WEAPONS;
  MISSILE = $d(["arrows", "arrow", "stones", "stone", "darts", "dart", "energy cells", "bolt", "rifle rounds", "slug"]);
  $M.MISSILE = MISSILE;
  ARMOR = $d(["hide armor", [1, 15], "scrap mail", [2, 45], "riot armor", [3, 120]]);
  $M.ARMOR = ARMOR;
  SHIELDS = $d(["small shield", [1, 10], "large shield", [2, 25]]);
  $M.SHIELDS = SHIELDS;
  USAGE_ITEMS = $d(["rations", ["rations", 5], "torches", ["torches", 4], "arrows", ["a quiver of arrows", 6], "stones", ["a bag of sling stones", 1], "darts", ["a pouch of darts", 4], "energy cells", ["energy cells", 25], "rifle rounds", ["rifle rounds", 20]]);
  $M.USAGE_ITEMS = USAGE_ITEMS;
  COUNTED = $d(["salve", "healing salve", "antidote", "antivenom"]);
  $M.COUNTED = COUNTED;
  SPELLS = $d(["Firebolt", "a bolt of moonfire at a foe in a line: 2d6, more at higher levels", "Sleep", "every foe close by of fewer Hit Dice than your level + 3 nods off", "Ward", "a shimmer that soaks 2 more from every hit for an hour", "Mend", "heals 1d6 + your level"]);
  $M.SPELLS = SPELLS;
  MIRACLES = $d(["Heal", "heals two of your hit dice", "Heighten", "Advantage on your next three tests", "Banish", "the dead flee or crumble (Wisdom)", "Deathsight", "see in the dark for an hour"]);
  $M.MIRACLES = MIRACLES;
  Enemy = namedtuple("Enemy", "name hd tile weapon armor traits");
  $M.Enemy = Enemy;
  ENEMIES = $d(["raider", Enemy("rust raider", 1, "raider", "a rusty cleaver", 0, "mook human"), "slinger", Enemy("raider slinger", 1, "slinger", "sling stones", 0, "mook human ranged coward"), "rat", Enemy("giant rat", 1, "rat", "yellow teeth", 0, "mook fast"), "dog", Enemy("two-headed dog", 1, "dog", "two sets of teeth", 0, "fast"), "ghoul", Enemy("scrap ghoul", 2, "ghoul", "hooked claws", 0, "undead"), "apeman", Enemy("ape-man", 2, "apeman", "a bone club", 0, ""), "apearcher", Enemy("ape-man spearthrower", 2, "apearcher", "thrown spears", 0, "ranged"), "gorilla", Enemy("war gorilla", 4, "gorilla", "fists like anvils", 1, "slow"), "trash", Enemy("trash golem", 3, "trash", "flung junk", 1, "ranged slow"), "spider", Enemy("rust spider", 2, "spider", "a venomous bite", 1, "grab venom"), "croc", Enemy("bog croc", 3, "croc", "a crushing bite", 2, "swim"), "crab", Enemy("crab soldier", 2, "crab", "a pincer", 2, "swim"), "slaver", Enemy("slave-driver", 2, "slaver", "a barbed whip", 1, "human"), "gilded", Enemy("gilded guard", 2, "gilded", "a laser halberd", 2, "human"), "gunner", Enemy("gilded gunner", 2, "gunner", "a laser rifle", 1, "human ranged"), "gearling", Enemy("gearling", 1, "gearling", "snapping gears", 1, "mook robot"), "sentry", Enemy("sentry robot", 3, "sentry", "a stun-laser", 2, "robot ranged shock"), "ghost", Enemy("moaning ghost", 3, "ghost", "a chill touch", 0, "undead resist flyer"), "skull", Enemy("skull knight", 4, "skull", "a black blade", 2, "undead"), "gearwitch", Enemy("Iron Mabel, the Gearwitch", 5, "gearwitch", "crackling lightning", 2, "robot ranged shock"), "apeking", Enemy("Gorrak the Ape-King", 6, "apeking", "a girder for a club", 2, ""), "crabbaron", Enemy("the Crab Baron", 5, "crabbaron", "claws the size of doors", 3, "swim grab"), "malgorath", Enemy("Malgorath the Gilded", 8, "malgorath", "golden moonfire", 2, "ranged resist human")]);
  $M.ENEMIES = ENEMIES;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....bbbbbbbb....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....cccccc.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hhhhhh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....cccccccc....", "...cccccccccc...", "......k..k......", ".....ss..ss....."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  { const $7 = "#e0b090", $8 = "#1a1a1a";
    SKIN = $7;
    EYE = $8;
  }
  $M.SKIN = SKIN;
  $M.EYE = EYE;
  person = $f((shape, hat, coat, hair = "#3a2a1a", brim = null, tie = null, shirt = "#e8e4d8", pants = "#2a2a30", shoes = "#141414", skin = SKIN) => {
    return [shape, $d(["h", hat, "b", ($T(brim) ? brim : hat), "y", hair, "k", skin, "e", EYE, "c", coat, "w", shirt, "t", ($T(tie) ? tie : coat), "p", pants, "s", shoes])];
  }, ["shape", "hat", "coat", "hair", "brim", "tie", "shirt", "pants", "shoes", "skin"]);
  $M.person = person;
  bare = $f((shape, hair, coat, kw = new $D()) => {
    return $K(person, null, [shape, hair, coat], {hair: hair}, kw);
  }, ["shape", "hair", "coat"], true);
  $M.bare = bare;
  FUR = "#6a4a2a";
  $M.FUR = FUR;
  TAN = "#c89068";
  $M.TAN = TAN;
  GOLD = "#e0b040";
  $M.GOLD = GOLD;
  PEOPLE = $d(["barbarian", $K(bare, null, ["M", "#2a1a10", TAN], {shirt: TAN, tie: FUR, pants: FUR, shoes: "#3a2414", skin: TAN}), "barbarian_f", $K(bare, null, ["F", "#a03a1a", FUR], {shoes: "#3a2414", skin: TAN}), "scavenger", $K(person, null, ["M", "#5a5040", "#6a6048"], {brim: "#4a4030", tie: "#8a7a50", pants: "#4a4436"}), "scavenger_f", $K(person, null, ["F", "#5a5040", "#6a6048"], {brim: "#4a4030"}), "priest", $K(person, null, ["M", "#1a1a1a", "#2a1a2a"], {brim: "#1a1a1a", tie: "#e8e4d8", shirt: "#e8e4d8", pants: "#1a1a1a", skin: "#d8d0c0"}), "priest_f", $K(person, null, ["F", "#1a1a1a", "#2a1a2a"], {brim: "#1a1a1a", skin: "#d8d0c0"}), "sorcerer", $K(bare, null, ["M", "#e8e8f8", "#4a2a7a"], {tie: GOLD, shirt: "#2a1a4a", pants: "#2a1a4a", skin: "#7ab8c8"}), "sorcerer_f", $K(bare, null, ["F", "#e8e8f8", "#4a2a7a"], {skin: "#7ab8c8"}), "urchin", $K(bare, null, ["M", "#6a4a20", "#7a5a3a"], {tie: "#a03020", shirt: "#7a5a3a", pants: "#4a4a52"}), "urchin_f", bare("F", "#2a1a10", "#5a7a3a"), "elder", $K(bare, null, ["F", "#d8d8d8", "#3a5a7a"], {skin: "#9a6a48"}), "smith", $K(bare, null, ["M", "#2a2a2a", "#4a3a2a"], {tie: "#2a2a2a", shirt: "#9a6a48", skin: "#9a6a48", pants: "#3a3a3a"}), "trader", $K(person, null, ["M", "#c8a040", "#8a3a3a"], {brim: "#a07a20", tie: GOLD, pants: "#4a3a2a"}), "healer", $K(bare, null, ["F", "#3a2a1a", "#e8e4d8"], {skin: "#e0b090"}), "innkeep", $K(bare, null, ["M", "#8a4a2a", "#7a5a3a"], {tie: "#e8e4d8", shirt: "#e8e4d8", skin: "#f0c8a0"}), "lorekeeper", $K(bare, null, ["M", "#e8e8e8", "#5a4a6a"], {tie: "#5a4a6a", skin: "#c89068"}), "stablehand", $K(bare, null, ["F", "#c8903a", "#5a6a3a"], {skin: "#f0c8a0"}), "leader", $K(bare, null, ["M", "#1a1a1a", "#3a4a5a"], {tie: "#a02020", skin: "#6a4430"}), "leader_f", $K(bare, null, ["F", "#7a3a1a", "#5a3a5a"], {skin: "#e8c090"}), "fisher", $K(person, null, ["M", "#d8c060", "#3a5a6a"], {brim: "#b8a040", tie: "#3a5a6a", pants: "#3a3a42"}), "rebel", $K(bare, null, ["F", "#141414", "#3a3a32"], {tie: "#3a3a32", skin: "#9a6a48"}), "survivor", $K(bare, null, ["M", "#5a3a1a", "#6a5a4a"], {tie: "#6a5a4a", pants: "#4a4038"}), "survivor2", bare("F", "#3a2a1a", "#7a4a4a"), "survivor3", $K(bare, null, ["M", "#a8a8a8", "#4a5a4a"], {skin: "#9a6a48"}), "survivor4", $K(bare, null, ["F", "#c8a050", "#4a4a6a"], {skin: "#f0c8a0"}), "captive", $K(bare, null, ["M", "#3a2a1a", "#8a8070"], {tie: "#5a5a5a", shirt: "#8a8070", pants: "#8a8070", shoes: TAN}), "captive_f", $K(bare, null, ["F", "#3a2a1a", "#8a8070"], {shoes: TAN}), "raider", $K(person, null, ["M", "#c83020", "#4a4038"], {brim: "#c83020", tie: "#2a2a2a", shirt: "#2a2a2a", pants: "#3a3430"}), "slinger", $K(bare, null, ["F", "#3a7a3a", "#4a4038"], {tie: "#2a2a2a"}), "slaver", $K(person, null, ["M", "#2a2a2a", "#5a2a1a"], {brim: "#1a1a1a", tie: "#2a2a2a", shirt: "#5a2a1a", pants: "#2a2a2a"}), "gilded", $K(person, null, ["M", GOLD, "#c89a30"], {brim: "#a07a20", tie: "#e8d080", shirt: "#c89a30", pants: "#5a4a2a", shoes: "#a07a20"}), "gunner", $K(person, null, ["M", GOLD, "#5a4a2a"], {brim: "#a07a20", tie: GOLD, shirt: "#5a4a2a", pants: "#5a4a2a", shoes: "#a07a20"})]);
  $M.PEOPLE = PEOPLE;
  TOWNSFOLK_TILES = ["survivor", "survivor2", "survivor3", "survivor4"];
  $M.TOWNSFOLK_TILES = TOWNSFOLK_TILES;
  WOMEN_TILES = new $S(["barbarian_f", "scavenger_f", "priest_f", "sorcerer_f", "urchin_f", "elder", "healer", "stablehand", "leader_f", "rebel", "survivor2", "survivor4", "captive_f", "slinger"]);
  $M.WOMEN_TILES = WOMEN_TILES;
  ART = $d(["beastman", [$d(["f", "#7a5a3a", "d", "#4a3220", "h", "#e8e0c8", "e", "#f0d040", "n", "#2a1a10", "l", "#5a4a3a"]), ["...h........h...", "...hh.ffff.hh...", "....hffffffh....", "....ffeffeff....", "....ffffffff....", ".....fnnnnf.....", "...ffffffffff...", "..ffffddddffff..", ".fffffddddfffff.", ".ff.ffddddff.ff.", ".ff.ffffffff.ff.", ".d..llllllll..d.", "....llllllll....", "....fff..fff....", "....fff..fff....", "...ddd....ddd..."]], "robot", [$d(["m", "#9aa4ac", "d", "#5a646c", "e", "#40e0ff", "r", "#c8402a", "k", "#2a2e32"]), [".......r........", ".......d........", ".....mmmmmm.....", ".....mekkem.....", ".....mmmmmm.....", "......dddd......", "...mmmmmmmmmm...", "..mmdmmrrmmdmm..", "..mmdmmmmmmdmm..", "..md.mmmmmm.dm..", "..kd.dddddd.dk..", ".....mmmmmm.....", ".....mm..mm.....", ".....dd..dd.....", ".....dd..dd.....", "....kkk..kkk...."]], "raptor", [$d(["g", "#4a8a5a", "d", "#2e5a3a", "y", "#e8c040", "e", "#f0f040", "k", "#1a1a1a", "w", "#e8e4d0", "b", "#8a5a2a"]), ["................", "..........ggg...", ".........gggggy.", "........ggekgyy.", ".....y..gggggw..", "....yyy.gggg....", "....yy.gggg.....", "......ggggggg...", ".....gggbbggdg..", "....gggdbbgg.d..", "...gggg.ggg.....", "..ggd...ggg.....", ".gd.....g.g.....", "g.......g.g.....", "........d.d.....", ".......yy.yy...."]], "malgorath", [$d(["g", GOLD, "d", "#a07a20", "k", "#8ab8d0", "e", "#ff4040", "r", "#5a1a3a", "p", "#2a0a1a", "w", "#fff0a0"]), ["...g..g..g..g...", "...gggggggggg...", "....gwgggwgg....", "....kkkkkkkk....", "....kekkkkek....", ".....kkkkkk.....", "..rrrrggggrrrr..", ".rrrrrgddgrrrrr.", ".rrr.rggggr.rrr.", ".rr..rgddgr..rr.", ".kk..rrggrr..kk.", "....rrrrrrrr....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", ".pppppppppppppp.", "................"]], "rat", [$d(["f", "#7a6a5a", "d", "#4a3e32", "e", "#ff3030", "t", "#d89a8a", "w", "#f0e8d8"]), ["................", "................", "................", "................", "................", "...........ff...", "..........ffff..", "...ffffffffffew.", "..fffffffffffff.", ".tffffffffffd...", "t.ffdffffdfd....", "t..f.f...f.f....", ".t..............", "................", "................", "................"]], "dog", [$d(["f", "#5a4030", "d", "#3a2a1a", "e", "#f0c040", "n", "#141414", "w", "#e8e0d0"]), ["................", "................", "................", "..........ff.ff.", "........ffffffff", ".........fefffef", "f........fwnfwnf", ".fffffffffffff..", "..fffffffffff...", "..fdfffffdff....", "..ff.f...f.f....", "..f..f...f..f...", "................", "................", "................", "................"]], "ghoul", [$d(["s", "#8a9a7a", "d", "#5a6a4a", "e", "#f0f040", "r", "#5a4a3a", "m", "#3a2a2a", "b", "#c8c0a8"]), ["................", "......ssss......", ".....sesses.....", ".....ssmmss.....", "......sbbs......", "....rrrsrrrr....", "...srrrrrrrrs...", "..s.rrrrrrrr.s..", ".b..rrdrrdrr..b.", ".bb.rrrrrrrr.bb.", "....dddddddd....", ".....dd..dd.....", ".....ss..ss.....", ".....ss...ss....", "....ss.....ss...", "................"]], "apeman", [$d(["f", "#5a4a3a", "k", "#a08060", "e", "#e8d040", "b", "#e8e0c8", "d", "#3a2e22"]), ["................", "......ffff......", ".....ffffff.....", ".....fkkkkf.....", ".....kekkek.....", "......kkkk......", "...ffffffffff...", "..ffffffffffff.b", ".fff.ffkkff.fffb", ".ff..ffkkff..fbb", ".kk..ffffff...b.", ".....ffffff.....", ".....ff..ff.....", ".....ff..ff.....", "....kkk..kkk....", "................"]], "apearcher", [$d(["f", "#4a5a3a", "k", "#a08060", "e", "#e8d040", "s", "#c8b890", "t", "#8a8a90"]), ["...........t....", "......ffff.s....", ".....ffffffs....", ".....fkkkkfs....", ".....kekkeks....", "......kkkk.s....", "...ffffffffsf...", "..fffffffffsff..", ".fff.ffkkff.fff.", ".ff..ffkkff..ff.", ".kk..ffffff..kk.", ".....ffffff.....", ".....ff..ff.....", ".....ff..ff.....", "....kkk..kkk....", "................"]], "gorilla", [$d(["f", "#2a2a2e", "k", "#5a5a64", "e", "#f04020", "d", "#1a1a1e", "a", "#8a8a94"]), ["................", ".....ffffff.....", "....ffffffff....", "....fkkkkkkf....", "....kekkkkek....", "..ffffkkkkffff..", ".ffffffffffffff.", "ffffffaaaaffffff", "fffffaaaaaafffff", "fff.ffaaaaff.fff", "kkk.ffffffff.kkk", "kkk.ffffffff.kkk", "....fff..fff....", "....fff..fff....", "...kkkk..kkkk...", "................"]], "trash", [$d(["m", "#7a7a70", "r", "#9a5a2a", "g", "#5a7a3a", "w", "#d8d8c8", "e", "#ff6020", "b", "#3a3a42"]), [".......w........", "......mmrm......", ".....mmmmmm.....", ".....memmem.....", "....rrmmmmgg....", "..wbbrrbbggbbw..", ".mmbbbbbbbbbbmm.", ".mrbgwbbrwbbbrm.", ".mm.bbrbbgbbbmm.", ".r..bbbbbbbbb.r.", ".m..gbbwbbrbb.m.", "....bbbbbbbbb...", ".....mm...mm....", ".....mm...mm....", "....rrr...rrr...", "................"]], "spider", [$d(["r", "#9a4a2a", "d", "#5a2a14", "e", "#f0f040", "o", "#c87a3a"]), ["................", "................", "................", "..d..........d..", "...d...rr...d...", "....d.rrrr.d....", ".dd..rroorr..dd.", "...ddrrrrrrdd...", "....rrrrrrrr....", "..ddrrereerrdd..", ".d..drrrrrrd..d.", "...d..rrrr..d...", "..d....dd....d..", "................", "................", "................"]], "croc", [$d(["g", "#4a6a3a", "d", "#2e4a26", "e", "#f0d040", "w", "#e8e8d8", "b", "#8a9a6a"]), ["................", "................", "................", "................", "................", "..........ge....", ".dddgggggggggg..", "dggggggggggwwgg.", ".gbbbbbbbbbbbbgg", "..gggg..gggwwww.", "..g.g....g.g....", "................", "................", "................", "................", "................"]], "crab", [$d(["r", "#c8402a", "d", "#8a2414", "e", "#141414", "w", "#f0d8c8"]), ["................", "................", "................", ".rr..........rr.", "rr.r........r.rr", "rr.r..e..e..r.rr", ".rrr..d..d..rrr.", "...r.rrrrrr.r...", "....rrrrrrrr....", "...rrrwwwwrrr...", "...rrrrrrrrrr...", "..d.drrrrrrd.d..", ".d..d......d..d.", "................", "................", "................"]], "gearling", [$d(["m", "#a89a6a", "d", "#6a5e3e", "e", "#ff3020", "k", "#2a2a2a"]), ["................", "................", "................", "................", "......m.m.......", ".....mmmmmm.....", "....mmdkkdmm....", "....mdkeekdm....", "....mdkeekdm....", "....mmdkkdmm....", ".....mmmmmm.....", "......d..d......", ".....d....d.....", "....kk....kk....", "................", "................"]], "sentry", [$d(["m", "#c8ccd0", "d", "#7a7e86", "e", "#ff2020", "k", "#2a2e32", "y", "#f0c020"]), ["................", ".....mmmmmm.....", "....mmmmmmmm....", "....mkkeekkm....", "....mmmmmmmm....", ".....dddddd.....", "...mmmmmmmmmmkkk", "..mmyymmmmyymkk.", "..mmmmmmmmmmm...", "...dddddddddd...", "....mmmmmmmm....", "...mmm....mmm...", "...dd......dd...", "..kkkk....kkkk..", "................", "................"]], "ghost", [$d(["w", "#d8e8f0", "b", "#a8c0d0", "e", "#1a2a3a", "m", "#4a6a8a"]), ["................", ".....wwwwww.....", "....wwwwwwww....", "...wwewwwweww...", "...wweewweeww...", "...wwwwwwwwww...", "...wwwwmmwwww...", "..wwwwwmmwwwww..", "..wbwwwwwwwwbw..", ".wb.wwwwwwww.bw.", "....wwwwwwwww...", "....bwwwwwwbw...", "....b.wbwwb.w...", ".......b..b.b...", "................", "................"]], "skull", [$d(["b", "#e8e4d0", "e", "#ff4020", "k", "#1a1a1e", "a", "#3a3a46", "s", "#9aa0b0"]), ["..........s.....", ".....bbbb.s.....", "....bbbbbbs.....", "....bekkebs.....", "....bbbbbbs.....", ".....bkkb.s.....", "...aaaaaaaas....", "..aaaaaaaaaaa...", "..aa.aaaaa.aa...", "..bb.aaaaa.bb...", ".....aaaaa......", ".....aa.aa......", ".....bb.bb......", ".....bb.bb......", "....aaa.aaa.....", "................"]], "gearwitch", [$d(["m", "#b87a3a", "d", "#7a4a20", "e", "#80f0ff", "k", "#2a2a2a", "c", "#c8c8d8", "y", "#f0f040"]), ["..y....c....y...", "...y..ccc..y....", ".....mmmmm......", "....mmmmmmm.....", "....meemmeem....", ".....mmkkmm.....", "..ccmmmmmmmmcc..", ".cc.mdmmmmdm.cc.", ".c..mmmyymmm..c.", ".y..mdmmmmdm..y.", "....mmmmmmmm....", "...mmmmmmmmmm...", "..mmdmmdmmdmmm..", "..mmmmmmmmmmmm..", "...kkk....kkk...", "................"]], "apeking", [$d(["f", "#3a2a1e", "k", "#8a6a4a", "e", "#ff3010", "g", GOLD, "m", "#9a9aa0", "r", "#a02020"]), ["....g.g.g.g.....", "....ggggggg.....", "....fffffff.....", "...fkkkkkkkf....", "...fkekkkekf....", "..ffffkkkkfff..m", ".ffffffffffffffm", "fffffrrrrrfffffm", "ffff.rrrrr.ffffm", "fff..fffff..fffm", "kkk..fffff..kkkm", ".....fffff......", "....fff.fff.....", "....fff.fff.....", "...kkkk.kkkk....", "................"]], "crabbaron", [$d(["r", "#d8502a", "d", "#8a2a14", "e", "#141414", "g", GOLD, "w", "#f0d8c8"]), ["rrr..........rrr", "r.rr...g....rr.r", "rr.r..ggg...r.rr", ".rrr.rrrrr..rrr.", "...r.rerrer.r...", "....rrrrrrrrr...", "...rrrrrrrrrrr..", "..rrrwwwwwwwrrr.", "..rrrrwwwwwrrrr.", "..rrrrrrrrrrrrr.", "...rrrrrrrrrrr..", "..d.d.rrrrr.d.d.", ".d..d.......d..d", "d...d.......d...", "................", "................"]], "coins", [$d(["y", "#e0b040", "d", "#a07a20", "w", "#fff0a0"]), ["................", "................", "................", "................", "................", "................", "......yyy.......", ".....ywyyd.yyy..", ".....yyyyd.ywyd.", "......ddd..yyyd.", "...yyy......dd..", "..ywyyd.........", "..yyyyd.........", "...ddd..........", "................", "................"]], "salve", [$d(["g", "#5a9a5a", "c", "#8a5a2a", "w", "#e8e8d8"]), ["................", "................", "................", "................", "................", "......cccc......", "......wwww......", ".....gggggg.....", "....gggwwggg....", "....ggwwwwgg....", "....gggwwggg....", ".....gggggg.....", "................", "................", "................", "................"]], "food", [$d(["b", "#a0703a", "d", "#6a4a20", "r", "#c83a2a"]), ["................", "................", "................", "................", "................", "................", "....bbbbbbb.....", "...bbbdbbdbb....", "...bbbbbbbbbrr..", "....ddddddd.rr..", "................", "................", "................", "................", "................", "................"]], "torch", [$d(["y", "#f0d040", "o", "#f07020", "b", "#6a4a20"]), ["................", "................", "................", "................", "................", "................", "................", "..........yo....", "...bbbbbbbyoo...", "..........yo....", "................", "................", "................", "................", "................", "................"]], "ammo", [$d(["b", "#6a4a20", "w", "#e8e4d8", "g", "#9aa0a8"]), ["................", "................", "................", "................", "................", "................", "...w.w.w.w......", "...b.b.b.b......", "...b.b.b.b......", "..bbbbbbbbbb....", "..bggggggggb....", "..bbbbbbbbbb....", "................", "................", "................", "................"]], "moonstone", [$d(["w", "#f0f8ff", "b", "#a8d0f0", "d", "#5a8ac8", "y", "#fff8c0"]), ["................", "................", "................", ".......y........", "......wbw.......", ".....wbbbw......", "....wbbwbbd.....", "...ybbwwbbdy....", "....dbbwbbd.....", ".....dbbbd......", "......dbd.......", ".......d........", "................", "................", "................", "................"]], "note", [$d(["p", "#d8cca8", "i", "#4a3a2a"]), ["................", "................", "................", "................", "................", ".....pppppp.....", ".....piiiip.....", ".....pppppp.....", ".....piiipp.....", ".....pppppp.....", ".....piiiip.....", ".....pppppp.....", "................", "................", "................", "................"]], "gear", [$d(["m", "#9aa0a8", "d", "#5a5e66", "y", "#c8a040"]), ["................", "................", "................", "................", "................", "......m.m.......", ".....mmmmm......", "....mmdddmm.yy..", ".....mdydm..yy..", "....mmdddmm.....", ".....mmmmm......", "......m.m.......", "................", "................", "................", "................"]], "trap", [$d(["w", "#c8c8d0", "g", "#5a6a3a", "r", "#a02020"]), ["................", "................", "................", "................", "................", "................", "..g..........g..", "..gwwwwwwwwwwg..", "..g..........g..", "..r..........r..", "................", "................", "................", "................", "................", "................"]], "hit", [$d(["r", "#ff5030", "y", "#ffe060"]), ["................", "................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....ryyyr......", "..rrryyyyyrrr...", ".....ryyyr......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................"]], "zzz", [$d(["w", "#d8e8ff"]), ["................", "..........wwww..", "............w...", "...........w....", "..........wwww..", "......www.......", ".......w........", "......www.......", "................", "................", "................", "................", "................", "................", "................", "................"]], "arrow", [$d(["b", "#8a6a3a", "w", "#e8e8e8", "g", "#9aa0a8"]), ["................", "................", "................", "................", "................", "................", "................", "..ww.bbbbbbbgg..", "................", "................", "................", "................", "................", "................", "................", "................"]], "stone", [$d(["g", "#8a8a80"]), ["................", "................", "................", "................", "................", "................", "................", ".......gg.......", ".......gg.......", "................", "................", "................", "................", "................", "................", "................"]], "dart", [$d(["y", "#c8e8a0", "r", "#5a8a3a"]), ["................", "................", "................", "................", "................", "................", "................", "......ryyyy.....", "................", "................", "................", "................", "................", "................", "................", "................"]], "bolt", [$d(["r", "#ff3040", "w", "#ffd0d0"]), ["................", "................", "................", "................", "................", "................", "................", "...rrrwwwwrrr...", "................", "................", "................", "................", "................", "................", "................", "................"]], "slug", [$d(["y", "#ffe8a0"]), ["................", "................", "................", "................", "................", "................", "................", ".......yy.......", ".......yy.......", "................", "................", "................", "................", "................", "................", "................"]], "firebolt", [$d(["y", "#fff0a0", "o", "#f0a020", "r", "#e04020"]), ["................", "................", "................", "................", "................", "......rrr.......", "....rooooor.....", "..rooyyyyyorr...", "....rooooor.....", "......rrr.......", "................", "................", "................", "................", "................", "................"]], "spear", [$d(["b", "#8a6a3a", "g", "#c8c8d0"]), ["................", "................", "................", "................", "................", "................", "................", "..bbbbbbbbbbggg.", "................", "................", "................", "................", "................", "................", "................", "................"]], "junk", [$d(["m", "#7a7a70", "r", "#9a5a2a"]), ["................", "................", "................", "................", "................", "......mmr.......", ".....mrrmm......", ".....mmmrm......", "......rmm.......", "................", "................", "................", "................", "................", "................", "................"]], "lightning", [$d(["y", "#f0f060", "w", "#ffffff"]), ["................", "................", "................", "..........y.....", ".........y......", "........yw......", ".......ywwyyy...", "......yyywy.....", ".........y......", "........y.......", ".......y........", "................", "................", "................", "................", "................"]], "goldfire", [$d(["y", "#fff0a0", "g", "#e0b040", "w", "#ffffff"]), ["................", "................", "................", "................", "................", ".......g........", ".....gyyyg......", "...ggywwwygg....", ".....gyyyg......", ".......g........", "................", "................", "................", "................", "................", "................"]], "web", [$d(["w", "#e8e8e8"]), ["w......w......w.", ".w.....w.....w..", "..w....w....w...", "...wwwwwwwww....", "....w..w..w.....", "wwwwwwwwwwwwwwww", "....w..w..w.....", "...wwwwwwwww....", "..w....w....w...", ".w.....w.....w..", "w......w......w.", "................", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  $set(ART, "bones", [$d(["b", "#d8d0b8", "d", "#9a9078"]), ["................", "................", "................", "................", "................", "................", "................", "................", "....bb..........", "...bdbb.bbbbbb..", "...bbbb.b....b..", "....bb..bbbbbb..", ".........d..d...", "................", "................", "................"]]);
  FLOOR_ITEMS = new $S(["coins", "salve", "food", "torch", "ammo", "moonstone", "note", "gear", "trap", "bones"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  MISSILES = new $S(["arrow", "stone", "dart", "bolt", "slug", "firebolt", "spear", "junk", "lightning", "goldfire"]);
  $M.MISSILES = MISSILES;
  GRASS = ["#4e6a32", "#58763a", "#46602c", "#7a8a3a", "#6a5a2a"];
  $M.GRASS = GRASS;
  grass = (rng) => {
    let g;
    g = grid_of($get(GRASS, 0));
    speckle(g, rng, $slice(GRASS, 1, 3), 0.35);
    speckle(g, rng, $slice(GRASS, 3), 0.03);
    return g;
  };
  $M.grass = grass;
  water = (rng, phase, base = "#1c3a4e") => {
    let g, y, x0, k;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.12)], 0.3);
    for (let $9 = 2, $9e = 16; $9 < $9e; $9 += 4) {
      y = $9;
      x0 = $modn(((y * 5) + $mul(phase, 3)), 16);
      for (let $10 = 0, $10e = 4; $10 < $10e; $10 += 1) {
        k = $10;
        $set($get(g, y), $modn((x0 + k), 16), shade(base, 1.7));
      }
    }
    return g;
  };
  $M.water = water;
  tree = $f((rng, colours, ground = null) => {
    let g, light, mid, dark;
    g = ($T(ground) ? ground : grass(rng));
    rect(g, 7, 11, 8, 15, "#4a3020");
    {
      const $11 = colours;
      const $12 = $u($11);
      light = $12[0];
      mid = $12[1];
      dark = $12[2];
    }
    disc(g, 7.5, 7, 6.6, dark, rng, 0.6);
    disc(g, 7.5, 6.5, 5.6, mid, rng, 0.6);
    disc(g, 6, 5, 2.6, light, rng, 0.5);
    speckle_within(g, rng, mid, [light, dark], 0.12);
    return g;
  }, ["rng", "colours", "ground"]);
  $M.tree = tree;
  pave = (rng, base = "#8e8a80", line = "#76726a") => {
    let g, i;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.05), shade(base, 0.95)], 0.25);
    for (let $13 = 0, $13e = 16; $13 < $13e; $13 += 1) {
      i = $13;
      {
        const $14 = line;
        $set($get(g, 7), i, $14);
        $set($get(g, 15), i, $14);
      }
      {
        const $15 = line;
        $set($get(g, i), 7, $15);
        $set($get(g, i), 15, $15);
      }
    }
    return g;
  };
  $M.pave = pave;
  asphalt = (rng) => {
    let g;
    g = grid_of("#3e3e42");
    speckle(g, rng, ["#46464a", "#36363a", "#4c4c50"], 0.35);
    return g;
  };
  $M.asphalt = asphalt;
  poly_fill = (g, pts, c) => {
    let xs, ys, y, x;
    xs = (($16) => {
      const $r = [];
      let p;
      for (const $17 of $16) {
        p = $17;
        $r.push($get(p, 0));
      }
      return $r;
    })(pts);
    ys = (($18) => {
      const $r = [];
      let p;
      for (const $19 of $18) {
        p = $19;
        $r.push($get(p, 1));
      }
      return $r;
    })(pts);
    for (let $20 = Math.max(0, $b.int($b.min(ys))), $20e = Math.min($b.len(g), ($b.int($b.max(ys)) + 1)); $20 < $20e; $20 += 1) {
      y = $20;
      for (let $21 = Math.max(0, $b.int($b.min(xs))), $21e = Math.min($b.len($get(g, 0)), ($b.int($b.max(xs)) + 1)); $21 < $21e; $21 += 1) {
        x = $21;
        if ($T(inside_poly((x + 0.5), (y + 0.5), pts))) {
          $set($get(g, y), x, c);
        }
      }
    }
    return null;
  };
  $M.poly_fill = poly_fill;
  cracks = (g, rng, colour, n = 3, length = 7) => {
    let _, x, y;
    for (let $22 = 0, $22e = n; $22 < $22e; $22 += 1) {
      _ = $22;
      { const $23 = rng.randrange(16), $24 = rng.randrange(16);
        x = $23;
        y = $24;
      }
      for (let $25 = 0, $25e = length; $25 < $25e; $25 += 1) {
        _ = $25;
        $set($get(g, y), x, colour);
        x = $min2(15, $max2(0, $add(x, rng.choice([-1, 0, 1]))));
        y = $min2(15, $max2(0, $add(y, rng.choice([-1, 0, 1, 1]))));
      }
    }
    return null;
  };
  $M.cracks = cracks;
  weeds_in = (g, rng, p = 0.08) => {
    let y, x;
    for (let $26 = 0, $26e = 16; $26 < $26e; $26 += 1) {
      y = $26;
      for (let $27 = 0, $27e = 16; $27 < $27e; $27 += 1) {
        x = $27;
        if ($lt(rng.random(), p)) {
          $set($get(g, y), x, rng.choice($slice(GRASS, null, 3)));
          if (((y > 0) && (rng.random() < 0.5))) {
            $set($get(g, (y - 1)), x, $get(GRASS, 1));
          }
        }
      }
    }
    return null;
  };
  $M.weeds_in = weeds_in;
  rubble_pile = (g, rng, base = "#7a746a") => {
    let _, cx, cy, x, y;
    for (let $28 = 0, $28e = 9; $28 < $28e; $28 += 1) {
      _ = $28;
      { const $29 = rng.uniform(2, 13), $30 = rng.uniform(4, 13);
        cx = $29;
        cy = $30;
      }
      disc(g, cx, cy, rng.uniform(1.5, 3.2), shade(base, rng.uniform(0.7, 1.2)));
    }
    for (let $31 = 0, $31e = 4; $31 < $31e; $31 += 1) {
      _ = $31;
      x = rng.randrange(1, 13);
      y = rng.randrange(2, 13);
      rect(g, x, y, $add(x, rng.randrange(2, 4)), y, "#5a3a2a");
    }
    return null;
  };
  $M.rubble_pile = rubble_pile;
  ruin_roof = $f((rng, base, holes = 3) => {
    let g, y, _, cx, cy, r;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.9), shade(base, 1.08)], 0.3);
    for (const $32 of [5, 10]) {
      y = $32;
      rect(g, 0, y, 15, y, shade(base, 0.75));
    }
    for (let $33 = 0, $33e = holes; $33 < $33e; $33 += 1) {
      _ = $33;
      { const $34 = rng.uniform(4, 11), $35 = rng.uniform(4, 11);
        cx = $34;
        cy = $35;
      }
      r = rng.uniform(1.8, 3.0);
      disc(g, cx, cy, (r + 0.9), shade(base, 0.62));
      disc(g, cx, cy, r, "#2a2420");
      rect(g, ($b.int(cx) - 1), $b.int($add(cy, $mul(r, 0.4))), ($b.int(cx) + 1), $b.int($add(cy, $mul(r, 0.4))), "#4a3e34");
    }
    cracks(g, rng, shade(base, 0.6), 2, 6);
    weeds_in(g, rng, 0.05);
    rect(g, 0, 0, 15, 0, shade(base, 1.2));
    return g;
  }, ["rng", "base", "holes"]);
  $M.ruin_roof = ruin_roof;
  wreck = (rng, g, body) => {
    rect(g, 1, 4, 14, 11, body);
    rect(g, 4, 2, 11, 4, shade(body, 0.9));
    rect(g, 5, 3, 7, 4, "#1a1a1a");
    rect(g, 8, 3, 10, 4, "#1a1a1a");
    speckle_within(g, rng, body, ["#7a3a1a", "#5a2a14", "#9a5a2a"], 0.35);
    rect(g, 2, 11, 4, 12, "#141414");
    rect(g, 11, 11, 13, 12, "#141414");
    return g;
  };
  $M.wreck = wreck;
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, i, y, _, a, flame, base, theme, k, cx, cy, r, hx, hy, rw, city, h, y0, x0, x1, y1, c, d;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "weeds")) {
      g = grass(rng);
      for (let $36 = 0, $36e = 16; $36 < $36e; $36 += 2) {
        x = $36;
        h = rng.randrange(3, 8);
        y0 = rng.randrange(8, 16);
        rect(g, x, $sub(y0, h), x, y0, rng.choice(["#6a8a3a", "#8a9a4a", "#4e6a32"]));
      }
      return g;
    }
    if ((name === "road")) {
      g = asphalt(rng);
      cracks(g, rng, "#26262a", 3, 8);
      weeds_in(g, rng, 0.04);
      return g;
    }
    if ((name === "cracked")) {
      g = asphalt(rng);
      disc(g, rng.uniform(4, 11), rng.uniform(4, 11), 3.2, "#2a2622", rng, 0.7);
      cracks(g, rng, "#26262a", 5, 9);
      weeds_in(g, rng, 0.09);
      return g;
    }
    if ((name === "pave")) {
      g = pave(rng, "#8a8478", "#6e695f");
      cracks(g, rng, "#5a564e", 3, 6);
      weeds_in(g, rng, 0.06);
      return g;
    }
    if ((name === "square")) {
      g = pave(rng, "#a09888", "#82796c");
      for (let $37 = 0, $37e = 16; $37 < $37e; $37 += 1) {
        i = $37;
        {
          const $38 = "#90877a";
          $set($get(g, i), i, $38);
          $set($get(g, i), (15 - i), $38);
        }
      }
      cracks(g, rng, "#6a6458", 3, 7);
      weeds_in(g, rng, 0.04);
      return g;
    }
    if ((name === "steps")) {
      g = grid_of("#b8b0a0");
      for (let $39 = 0, $39e = 16; $39 < $39e; $39 += 4) {
        y = $39;
        rect(g, 0, (y + 3), 15, (y + 3), "#8a8274");
      }
      cracks(g, rng, "#7a7264", 2, 6);
      weeds_in(g, rng, 0.04);
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#8a7a58");
      speckle(g, rng, ["#9a8a68", "#7a6a48", "#a89870"], 0.4);
      return g;
    }
    if ((name === "dirt")) {
      g = grid_of("#6a5236");
      speckle(g, rng, ["#7a6040", "#5a4430", "#86704c"], 0.4);
      return g;
    }
    if ((name === "sand")) {
      g = grid_of("#c8b488");
      speckle(g, rng, ["#d8c498", "#b8a478", "#e0d0a8"], 0.4);
      return g;
    }
    if ((name === "ash")) {
      g = grid_of("#5a5652");
      speckle(g, rng, ["#6a6662", "#4a4642", "#3a3632"], 0.45);
      return g;
    }
    if ((name === "bog")) {
      g = grid_of("#3a4a2a");
      speckle(g, rng, ["#4a5a32", "#2e3e22", "#5a6a3a"], 0.4);
      for (let $40 = 0, $40e = 4; $40 < $40e; $40 += 1) {
        _ = $40;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), 1.6, ((frame === 0) ? "#2a3a3a" : "#324242"));
      }
      return g;
    }
    if ((name === "debris")) {
      g = asphalt(rng);
      for (let $41 = 0, $41e = 7; $41 < $41e; $41 += 1) {
        _ = $41;
        { const $42 = rng.randrange(1, 14), $43 = rng.randrange(1, 14);
          x = $42;
          y = $43;
        }
        rect(g, x, y, $add(x, rng.randrange(1, 3)), $add(y, rng.randrange(0, 2)), rng.choice(["#7a746a", "#8a5a3a", "#5a5a5a"]));
      }
      weeds_in(g, rng, 0.05);
      return g;
    }
    if ((name === "rubble")) {
      g = asphalt(rng);
      rubble_pile(g, rng);
      weeds_in(g, rng, 0.04);
      return g;
    }
    if ((name === "tree" || name === "tree_dead" || name === "bush")) {
      if ((name === "tree_dead")) {
        g = grass(rng);
        rect(g, 7, 4, 8, 15, "#4a3a2a");
        for (const $44 of [[8, 6, 13, 2], [7, 8, 2, 4], [8, 4, 10, 0], [7, 5, 4, 1]]) {
          const $45 = $u($44);
          x0 = $45[0];
          y0 = $45[1];
          x1 = $45[2];
          y1 = $45[3];
          poly_fill(g, [[x0, y0], [x1, y1], [(x1 + 1), y1], [(x0 + 1), (y0 + 1)]], "#4a3a2a");
        }
        return g;
      }
      if ((name === "bush")) {
        g = grass(rng);
        disc(g, 7.5, 9, 6, "#2e5a2a", rng, 0.8);
        speckle_within(g, rng, "#2e5a2a", ["#3a6a32", "#244a20", "#c84a6a"], 0.18);
        return g;
      }
      return $K(tree, null, [rng, ["#6a9a4a", "#3e7a32", "#2a5a22"]], {ground: ((rng.random() < 0.3) ? asphalt(rng) : null)});
    }
    if ((name === "water")) {
      return water(rng, frame, "#1e3a44");
    }
    if ((name === "bridge")) {
      g = stone_blocks(rng, "#8a8478", "#6a645a", 8, 4);
      rect(g, 0, 0, 15, 1, "#4a4640");
      rect(g, 0, 14, 15, 15, "#4a4640");
      cracks(g, rng, "#4a463e", 2, 6);
      return g;
    }
    if ((name === "quay")) {
      g = stone_blocks(rng, "#9a9284", "#7a7264", 8, 8);
      weeds_in(g, rng, 0.05);
      return g;
    }
    if ((name === "pier")) {
      g = $K(planks, null, [rng, "#6a5236", "#3a2a18"], {vertical: true});
      for (let $46 = 0, $46e = 3; $46 < $46e; $46 += 1) {
        _ = $46;
        x = rng.randrange(1, 15);
        rect(g, x, rng.randrange(0, 8), x, 15, "#1e3a44");
      }
      return g;
    }
    if ((name === "wreck" || name === "wreck2" || name === "bus")) {
      g = asphalt(rng);
      if ((name === "bus")) {
        rect(g, 0, 1, 15, 14, "#a07a2a");
        for (let $47 = 1, $47e = 15; $47 < $47e; $47 += 3) {
          x = $47;
          rect(g, x, 3, (x + 1), 6, "#1a1a1a");
        }
        speckle_within(g, rng, "#a07a2a", ["#7a3a1a", "#5a2a14"], 0.4);
        weeds_in(g, rng, 0.06);
        return g;
      }
      return wreck(rng, g, ((name === "wreck") ? "#6a3a2a" : "#4a5a6a"));
    }
    if ((name === "lamp")) {
      g = pave(rng, "#8a8478", "#6e695f");
      rect(g, 7, 2, 8, 15, "#4a3a32");
      rect(g, 8, 2, 12, 3, "#4a3a32");
      rect(g, 11, 4, 12, 5, "#2a2a2a");
      weeds_in(g, rng, 0.05);
      return g;
    }
    if ((name === "sign")) {
      g = pave(rng, "#8a8478", "#6e695f");
      rect(g, 7, 6, 8, 15, "#5a5a5a");
      rect(g, 1, 1, 14, 6, "#2a6a3a");
      rect(g, 2, 3, 12, 4, "#d8d8d0");
      speckle_within(g, rng, "#2a6a3a", ["#7a3a1a"], 0.25);
      return g;
    }
    if ((name === "hydrant")) {
      g = pave(rng, "#8a8478", "#6e695f");
      rect(g, 5, 4, 10, 14, "#a02a20");
      rect(g, 4, 7, 11, 8, "#a02a20");
      rect(g, 6, 2, 9, 4, "#801a14");
      return g;
    }
    if ((name === "campfire")) {
      g = grid_of("#5a4a36");
      speckle(g, rng, ["#6a5640", "#4a3a28"], 0.4);
      for (let $48 = 0, $48e = 8; $48 < $48e; $48 += 1) {
        a = $48;
        x = (7.5 + (5 * math.cos(((a * math.pi) / 4))));
        y = (8 + (5 * math.sin(((a * math.pi) / 4))));
        disc(g, x, y, 1.3, "#7a7470");
      }
      rect(g, 4, 10, 11, 11, "#4a2e18");
      rect(g, 6, 8, 9, 12, "#4a2e18");
      flame = ((frame === 0) ? ["#f0d040", "#f07020"] : ["#f07020", "#f0d040"]);
      poly_fill(g, [[5, 11], [10, 11], [8, (2 + frame)]], $get(flame, 1));
      poly_fill(g, [[6, 11], [9, 11], [7.5, 5]], $get(flame, 0));
      return g;
    }
    if ((name === "tent")) {
      g = grid_of("#6a5236");
      poly_fill(g, [[0, 15], [16, 15], [8, 1]], "#8a7a5a");
      poly_fill(g, [[8, 1], [16, 15], [8, 15]], "#6a5a42");
      poly_fill(g, [[6, 15], [10, 15], [8, 8]], "#2a2016");
      return g;
    }
    if ((name === "palisade")) {
      g = grid_of("#6a5236");
      for (let $49 = 0, $49e = 16; $49 < $49e; $49 += 4) {
        x = $49;
        rect(g, x, 0, (x + 2), 15, "#7a5a32");
        rect(g, x, 0, x, 15, "#5a4224");
        poly_fill(g, [[x, 2], [(x + 3), 2], [(x + 1.5), -1]], "#8a6a3a");
      }
      rect(g, 0, 6, 15, 7, "#4a3218");
      return g;
    }
    if ((name === "garden")) {
      g = grid_of("#5a4430");
      for (let $50 = 1, $50e = 16; $50 < $50e; $50 += 4) {
        y = $50;
        rect(g, 0, y, 15, (y + 1), "#4a3420");
        for (let $51 = 1, $51e = 16; $51 < $51e; $51 += 3) {
          x = $51;
          rect(g, x, (y - 1), (x + 1), y, "#4e8a3a");
          $set($get(g, (y - 1)), x, ($T($mod($add(x, y), 2)) ? "#c8402a" : "#e0c040"));
        }
      }
      return g;
    }
    if ($n.startswith(name, "b_")) {
      base = $d(["b_brick", "#8a4a36", "b_concrete", "#8a8a84", "b_glass", "#3a4a52", "b_stone", "#a8a090", "b_vines", "#6a6a5a", "b_white", "#c8c4b8", "b_hut", "#7a6040", "b_gold", "#9a8030", "b_shack", "#6a6058"]).get(name, "#8a8a84");
      if ((name === "b_hut")) {
        g = roof(rng, base);
        speckle(g, rng, ["#8a7050", "#6a5030"], 0.2);
        rect(g, 0, 0, 15, 0, "#5a4428");
        return g;
      }
      if ((name === "b_shack")) {
        g = grid_of(base);
        for (let $52 = 0, $52e = 16; $52 < $52e; $52 += 4) {
          y = $52;
          rect(g, 0, y, 15, y, "#4a4038");
          for (let $53 = rng.randrange(2), $53e = 16; $53 < $53e; $53 += 5) {
            x = $53;
            rect(g, x, (y + 1), (x + 3), (y + 3), rng.choice(["#7a5a3a", "#5a6a7a", "#8a3a2a", "#6a6058"]));
          }
        }
        return g;
      }
      g = $K(ruin_roof, null, [rng, base], {holes: ((name === "b_gold" || name === "b_white") ? 1 : 2)});
      if ((name === "b_glass")) {
        for (let $54 = 1, $54e = 16; $54 < $54e; $54 += 4) {
          x = $54;
          rect(g, x, 1, (x + 1), 14, "#2a3a42");
        }
        speckle_within(g, rng, "#2a3a42", ["#6a8a9a", "#9ab8c8"], 0.1);
      }
      if ((name === "b_vines")) {
        speckle(g, rng, ["#3e7a32", "#2a5a22", "#4e6a32"], 0.45);
      }
      if ((name === "b_gold")) {
        speckle(g, rng, ["#c8a040", "#e0c060"], 0.15);
      }
      return g;
    }
    if ((name === "door")) {
      g = stone_blocks(rng, "#6a5a4a", "#4a3e32", 4, 3);
      rect(g, 4, 2, 11, 15, "#1a120c");
      rect(g, 5, 3, 10, 15, "#4a3220");
      rect(g, 7, 3, 8, 15, "#3a2414");
      cracks(g, rng, "#3a2e22", 2, 5);
      return g;
    }
    if ((name === "hole")) {
      g = asphalt(rng);
      rubble_pile(g, rng);
      disc(g, 7.5, 8.5, 5.2, "#0a0806", rng, 0.6);
      rect(g, 5, 7, 10, 7, "#3a3028");
      rect(g, 6, 10, 9, 10, "#3a3028");
      return g;
    }
    if ((name === "ward" || name === "ward_open")) {
      g = grid_of("#b8b0a0");
      for (let $55 = 0, $55e = 16; $55 < $55e; $55 += 4) {
        y = $55;
        rect(g, 0, (y + 3), 15, (y + 3), "#8a8274");
      }
      if ((name === "ward")) {
        c = ((frame === 0) ? ["#a8d0f0", "#5a8ac8"] : ["#5a8ac8", "#a8d0f0"]);
        for (let $56 = 0, $56e = 16; $56 < $56e; $56 += 3) {
          x = $56;
          rect(g, x, 0, x, 15, $get(c, 0));
        }
        for (let $57 = 1, $57e = 16; $57 < $57e; $57 += 3) {
          y = $57;
          rect(g, 0, y, 15, y, $get(c, 1));
        }
      } else {
        disc(g, 7.5, 8, 4, "#1a1a2a");
      }
      return g;
    }
    if ((name === "floor" || name === "plank")) {
      return $K(planks, null, [rng, ((name === "plank") ? "#7a5a3a" : "#8a8478"), ((name === "plank") ? "#4a3420" : "#6a665e")], {width: ((name === "plank") ? 4 : 8)});
    }
    if ((name === "tile")) {
      g = stone_blocks(rng, "#b8b4a8", "#8a867c", 4, 4);
      cracks(g, rng, "#6a6658", 2, 5);
      return g;
    }
    if ((name === "marble")) {
      g = stone_blocks(rng, "#d8d4c8", "#b8b4a8", 8, 8);
      speckle(g, rng, ["#c8c0b0"], 0.1);
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#7a2a2a");
      rect(g, 1, 1, 14, 14, "#9a3a2a");
      rect(g, 3, 3, 12, 12, "#c8a040");
      rect(g, 4, 4, 11, 11, "#7a2a2a");
      speckle(g, rng, ["#6a2424"], 0.1);
      return g;
    }
    if ((name === "wall" || name === "wall_brick")) {
      if ((name === "wall_brick")) {
        g = stone_blocks(rng, "#8a4a36", "#5a3024", 6, 3);
      } else {
        g = grid_of("#a8a090");
        speckle(g, rng, ["#b8b0a0", "#98907e"], 0.3);
        rect(g, 0, 12, 15, 15, "#7a7468");
      }
      cracks(g, rng, "#4a3e32", 2, 6);
      return g;
    }
    if ((name === "counter")) {
      g = planks(rng, "#6a4a2a", "#3a2a18");
      rect(g, 0, 0, 15, 2, "#8a6a40");
      return g;
    }
    if ((name === "table")) {
      g = $K(planks, null, [rng, "#8a8478", "#6a665e"], {width: 8});
      rect(g, 2, 3, 13, 11, "#7a5a3a");
      rect(g, 2, 3, 13, 3, "#9a7a4a");
      rect(g, 3, 12, 3, 14, "#4a3420");
      rect(g, 12, 12, 12, 14, "#4a3420");
      return g;
    }
    if ((name === "bed")) {
      g = $K(planks, null, [rng, "#8a8478", "#6a665e"], {width: 8});
      rect(g, 1, 2, 14, 14, "#a89a6a");
      speckle_within(g, rng, "#a89a6a", ["#b8aa7a", "#8a7a4a"], 0.4);
      rect(g, 2, 2, 13, 5, "#c8c0a0");
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng, ["#7a3a1a", "#3a4a6a", "#4a6a3a", "#8a7a5a", "#5a5a5a", "#9a6a3a"]);
    }
    if ((name === "forge")) {
      g = stone_blocks(rng, "#5a5450", "#3a3632", 4, 4);
      rect(g, 2, 4, 13, 13, "#2a2622");
      rect(g, 4, 7, 11, 11, ((frame === 0) ? "#f07020" : "#f0a020"));
      speckle_within(g, rng, ((frame === 0) ? "#f07020" : "#f0a020"), ["#f0d040", "#c84010"], 0.3);
      return g;
    }
    if ((name === "anvil")) {
      g = $K(planks, null, [rng, "#8a8478", "#6a665e"], {width: 8});
      rect(g, 3, 5, 12, 7, "#3a3a40");
      rect(g, 6, 8, 9, 12, "#3a3a40");
      rect(g, 4, 13, 11, 14, "#2a2a30");
      return g;
    }
    if ((name === "barrel")) {
      g = $K(planks, null, [rng, "#8a8478", "#6a665e"], {width: 8});
      disc(g, 7.5, 8, 6, "#7a5a32");
      disc(g, 7.5, 8, 4.5, "#5a4024");
      rect(g, 1, 7, 14, 8, "#3a3a3a");
      return g;
    }
    if ((name === "bars")) {
      g = $K(planks, null, [rng, "#5a5450", "#3a3632"], {width: 8});
      for (let $58 = 1, $58e = 16; $58 < $58e; $58 += 3) {
        x = $58;
        rect(g, x, 0, x, 15, "#2a2a2e");
      }
      rect(g, 0, 2, 15, 2, "#2a2a2e");
      rect(g, 0, 13, 15, 13, "#2a2a2e");
      return g;
    }
    if ((name === "cauldron")) {
      g = $K(planks, null, [rng, "#8a8478", "#6a665e"], {width: 8});
      disc(g, 7.5, 9, 6, "#2a2a2e");
      disc(g, 7.5, 8, 4.5, ((frame === 0) ? "#5a9a5a" : "#6aaa6a"));
      return g;
    }
    if ((name === "plant")) {
      g = $K(planks, null, [rng, "#8a8478", "#6a665e"], {width: 8});
      rect(g, 5, 10, 10, 14, "#8a4a2a");
      disc(g, 7.5, 6, 4.5, "#3e7a32", rng, 0.6);
      return g;
    }
    if ((name === "throne")) {
      g = stone_blocks(rng, "#d8d4c8", "#b8b4a8", 8, 8);
      rect(g, 3, 1, 12, 14, GOLD);
      rect(g, 5, 3, 10, 9, "#7a1a3a");
      rect(g, 3, 10, 12, 11, "#a07a20");
      return g;
    }
    if ((name === "crate")) {
      g = grid_of("#3a3630");
      rect(g, 2, 2, 13, 13, "#7a5a32");
      rect(g, 2, 2, 13, 2, "#9a7a4a");
      poly_fill(g, [[2, 3], [4, 3], [13, 12], [11, 12]], "#5a4024");
      rect(g, 2, 7, 13, 8, "#5a4024");
      return g;
    }
    if ((name === "scrap")) {
      g = grid_of("#3a3630");
      rubble_pile(g, rng, "#6a6a70");
      speckle(g, rng, ["#9a5a2a", "#c8a040", "#5a8a9a"], 0.06);
      return g;
    }
    if ((name === "exit")) {
      g = grid_of("#1a1a1a");
      rect(g, 0, 0, 15, 15, "#6a5a4a");
      rect(g, 3, 0, 12, 15, "#d8d0a0");
      rect(g, 5, 0, 10, 15, "#f0e8c0");
      return g;
    }
    if (((name === "dwall") || (name === "dfloor"))) {
      return grid_of("#3a3a3a");
    }
    if ($n.startswith(name, "dwall_")) {
      theme = $slice(name, 6);
      if ((theme === "tunnel")) {
        g = stone_blocks(rng, "#c8c4b0", "#8a8678", 4, 4);
        rect(g, 0, 9, 15, 10, "#3a6a8a");
        cracks(g, rng, "#5a5648", 3, 6);
        speckle(g, rng, ["#5a7a3a"], 0.03);
        return g;
      }
      if ((theme === "tower")) {
        g = grid_of("#7a7468");
        speckle(g, rng, ["#8a8478", "#6a645a"], 0.3);
        for (let $59 = 0, $59e = 16; $59 < $59e; $59 += 5) {
          x = $59;
          rect(g, x, 0, x, 15, "#5a564e");
        }
        cracks(g, rng, "#4a463e", 3, 7);
        return g;
      }
      if ((theme === "fort")) {
        g = stone_blocks(rng, "#8a4a36", "#5a3024", 6, 3);
        speckle(g, rng, ["#4a6a3a"], 0.05);
        return g;
      }
      if ((theme === "gilded")) {
        g = stone_blocks(rng, "#d8d4c8", "#a89a70", 8, 4);
        rect(g, 0, 6, 15, 7, GOLD);
        cracks(g, rng, "#8a8474", 2, 5);
        return g;
      }
    }
    if ($n.startswith(name, "dfloor_")) {
      theme = $slice(name, 7);
      if ((theme === "tunnel")) {
        g = asphalt(rng);
        for (const $60 of [2, 6, 10, 14]) {
          y = $60;
          rect(g, 2, y, 13, (y + 1), "#4a3420");
        }
        rect(g, 4, 0, 4, 15, "#7a6a5a");
        rect(g, 11, 0, 11, 15, "#7a6a5a");
        return g;
      }
      if ((theme === "tower")) {
        g = grid_of("#5a3a3a");
        speckle(g, rng, ["#6a4444", "#4a2e2e", "#3a3a3a"], 0.4);
        return g;
      }
      if ((theme === "fort")) {
        g = grid_of("#5a5038");
        speckle(g, rng, ["#6a5e44", "#4a4230", "#3e5a32"], 0.4);
        return g;
      }
      if ((theme === "gilded")) {
        g = stone_blocks(rng, "#e8e4d8", "#c8bca0", 8, 8);
        speckle(g, rng, ["#e0c060"], 0.05);
        return g;
      }
    }
    if ((name === "rubble_low")) {
      g = grid_of("#4a4642");
      for (let $61 = 0, $61e = 8; $61 < $61e; $61 += 1) {
        _ = $61;
        { const $62 = rng.randrange(1, 14), $63 = rng.randrange(1, 14);
          x = $62;
          y = $63;
        }
        rect(g, x, y, (x + 1), (y + 1), rng.choice(["#6a645a", "#5a5650"]));
      }
      return g;
    }
    if ((name === "rails")) {
      g = asphalt(rng);
      for (let $64 = 1, $64e = 16; $64 < $64e; $64 += 4) {
        x = $64;
        rect(g, x, 3, (x + 1), 12, "#4a3420");
      }
      rect(g, 0, 5, 15, 5, "#9a9aa0");
      rect(g, 0, 10, 15, 10, "#9a9aa0");
      return g;
    }
    if ((name === "pool")) {
      return water(rng, frame, "#1a2a2e");
    }
    if ((name === "ooze")) {
      g = grid_of("#3a5a2a");
      speckle(g, rng, ["#5a8a3a", "#2a4a1a", "#7aaa4a"], 0.4);
      return g;
    }
    if ((name === "glyph")) {
      g = stone_blocks(rng, "#e8e4d8", "#c8bca0", 8, 8);
      disc(g, 7.5, 7.5, 6, ((frame === 0) ? "#a8d0f0" : "#5a8ac8"));
      disc(g, 7.5, 7.5, 4.5, "#e8e4d8");
      rect(g, 7, 2, 8, 13, "#5a8ac8");
      rect(g, 2, 7, 13, 8, "#5a8ac8");
      return g;
    }
    if ((name === "stairs_up" || name === "stairs_down")) {
      g = grid_of("#2a2a2a");
      { let $65n = 0; for (const $65 of $b.range(1, 16, 3)) {
        k = $65n++;
        y = $65;
        c = shade("#9a9488", ((name === "stairs_down") ? (1 - (k * 0.12)) : (0.5 + (k * 0.12))));
        rect(g, 1, y, 14, (y + 1), c);
      } }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#2a2a2a");
      for (let $66 = 1, $66e = 16; $66 < $66e; $66 += 3) {
        x = $66;
        rect(g, x, 0, (x + 1), 15, "#6a6a72");
      }
      rect(g, 0, 3, 15, 4, "#5a5a62");
      rect(g, 0, 11, 15, 12, "#5a5a62");
      return g;
    }
    if ((name === "console")) {
      g = grid_of("#2a2a32");
      rect(g, 1, 3, 14, 12, "#4a5a6a");
      for (let $67 = 3, $67e = 13; $67 < $67e; $67 += 3) {
        x = $67;
        $set($get(g, 5), x, ($T($mod($add(x, frame), 2)) ? "#ff4040" : "#40ff60"));
      }
      rect(g, 3, 8, 12, 10, "#1a2a2a");
      return g;
    }
    if ((name === "bones")) {
      g = grid_of("#3a3630");
      rect(g, 3, 9, 12, 10, "#d8d0b8");
      disc(g, 5, 7, 2.2, "#d8d0b8");
      rect(g, 9, 6, 10, 12, "#c8c0a8");
      return g;
    }
    if ((name === "wild" || name === "wild2")) {
      g = grid_of(((name === "wild") ? "#5a6a3a" : "#5e6c3c"));
      speckle(g, rng, ["#66783f", "#4e5e32", "#6e7a44"], 0.4);
      speckle(g, rng, ["#6a5a3a", "#7a8a4a"], 0.05);
      if ((name === "wild2")) {
        speckle(g, rng, ["#c0b060", "#b07a9a"], 0.02);
      }
      return g;
    }
    if ((name === "forest")) {
      g = draw_terrain("wild");
      for (const $68 of [[4.5, 5, 4.2], [11.5, 6, 4.4], [7.5, 11, 4.6]]) {
        const $69 = $u($68);
        cx = $69[0];
        cy = $69[1];
        r = $69[2];
        disc(g, cx, cy, r, "#24401a", rng, 0.6);
        disc(g, (cx - 0.4), (cy - 0.5), (r - 1.2), "#2e5222", rng, 0.5);
        disc(g, (cx - 1.2), (cy - 1.4), $mul(r, 0.4), "#3e6a2e", rng, 0.4);
      }
      return g;
    }
    if ((name === "hills")) {
      g = draw_terrain("wild");
      for (const $70 of [[5, 11, 5.5], [11, 8, 4.5]]) {
        const $71 = $u($70);
        hx = $71[0];
        hy = $71[1];
        rw = $71[2];
        for (let $72 = 0, $72e = 16; $72 < $72e; $72 += 1) {
          y = $72;
          for (let $73 = 0, $73e = 16; $73 < $73e; $73 += 1) {
            x = $73;
            d = (Math.pow(($sub(x, hx) / rw), 2) + Math.pow(($sub(y, hy) / $mul(rw, 0.7)), 2));
            if (((d < 1) && (y <= (hy + 2)))) {
              $set($get(g, y), x, ((x < (hx - 1)) ? "#8a9a5a" : ($le(x, hx) ? "#76864c" : "#4a5a2e")));
            } else if ((((1 <= d) && (d < 1.25)) && $gt(y, hy))) {
              $set($get(g, y), x, "#3e4a26");
            }
          }
        }
      }
      return g;
    }
    if ((name === "mountain")) {
      g = grid_of("#4e5652");
      poly_fill(g, [[0, 15], [6, 2], [12, 15]], "#6e7672");
      poly_fill(g, [[6, 15], [12, 5], [16, 15]], "#5e6662");
      poly_fill(g, [[5, 4], [6, 2], [7.5, 5]], "#d8dce0");
      poly_fill(g, [[11, 7], [12, 5], [13, 7.5]], "#d8dce0");
      speckle_within(g, rng, "#4e5652", ["#3e5a32", "#46603a"], 0.5);
      return g;
    }
    if ((name === "oldtown")) {
      g = draw_terrain("wild");
      rect(g, 1, 3, 6, 8, "#8a847a");
      rect(g, 2, 4, 5, 7, "#3a3430");
      rect(g, 9, 2, 14, 6, "#7a3a2a");
      rect(g, 9, 6, 14, 7, "#8a847a");
      rect(g, 3, 11, 10, 14, "#8a847a");
      rect(g, 4, 12, 9, 13, "#2e2a26");
      rect(g, 12, 10, 14, 14, "#9a948a");
      for (const $74 of [[7, 4], [11, 9], [2, 10], [13, 1], [8, 9]]) {
        const $75 = $u($74);
        x = $75[0];
        y = $75[1];
        $set($get(g, y), x, "#6a645a");
      }
      weeds_in(g, rng, 0.1);
      return g;
    }
    if ((name === "moonfall")) {
      g = draw_terrain("ash");
      disc(g, 7.5, 7.5, 7, "#34343e");
      disc(g, 7.5, 7.5, 5, "#4a5a72");
      disc(g, 7.5, 7.5, 3.4, ((frame === 0) ? "#a8c8f0" : "#7aa0d8"));
      poly_fill(g, [[6, 9.5], [7.5, 3], [9.5, 8], [8.5, 11]], "#f0f8ff");
      return g;
    }
    if ($n.startswith(name, "site_")) {
      g = draw_terrain("wild");
      city = $slice(name, 5);
      if ((city === "phila")) {
        rect(g, 2, 2, 3, 15, "#6a4a2a");
        rect(g, 12, 2, 13, 15, "#6a4a2a");
        rect(g, 1, 2, 14, 3, "#7a5632");
        poly_fill(g, [[5, 13], [6, 5], [9.5, 5], [10.5, 13]], "#9a6a30");
        disc(g, 7.75, 5.5, 2.2, "#9a6a30");
        rect(g, 4, 12, 11, 13, "#b0803a");
        for (let $76 = 6, $76e = 12; $76 < $76e; $76 += 1) {
          y = $76;
          $set($get(g, y), (7 + $mod(y, 2)), "#3a2a1a");
        }
        rect(g, 7, 14, 8, 14, "#3a2a1a");
      } else if ((city === "newyork")) {
        rect(g, 0, 12, 15, 15, "#2a4a5e");
        rect(g, 5, 4, 10, 15, "#9a9488");
        rect(g, 6, 2, 9, 4, "#8a8478");
        for (let $77 = 5, $77e = 14; $77 < $77e; $77 += 2) {
          y = $77;
          for (const $78 of [6, 8]) {
            x = $78;
            $set($get(g, y), x, "#3a4050");
          }
        }
        poly_fill(g, [[9, 2], [10.5, 0], [11, 4]], "#7a746a");
        rect(g, 1, 9, 3, 15, "#7a746a");
        rect(g, 12, 7, 14, 15, "#8a8478");
      } else if ((city === "boston")) {
        rect(g, 4, 9, 11, 15, "#9a3e2a");
        rect(g, 6, 4, 9, 9, "#e8e4d8");
        poly_fill(g, [[5.5, 4.5], [10.5, 4.5], [8, 0]], "#d8d4c8");
        rect(g, 7, 6, 8, 7, "#3a3430");
        rect(g, 7, 12, 8, 15, "#3a2a1a");
      } else if ((city === "baltimore")) {
        rect(g, 0, 11, 15, 15, "#2a4a5e");
        poly_fill(g, [[7.5, 1], [9.3, 5.5], [14, 5.5], [10.3, 8.5], [12, 13], [7.5, 10.3], [3, 13], [4.7, 8.5], [1, 5.5], [5.7, 5.5]], "#6a8a4a");
        disc(g, 7.5, 7, 2, "#8a7a5a");
        {
          const $79 = "#c83a2a";
          $set($get(g, 6), 7, $79);
          $set($get(g, 6), 8, $79);
        }
      } else if ((city === "washington")) {
        rect(g, 1, 11, 14, 15, "#e8e4d8");
        rect(g, 3, 8, 12, 11, "#d8d4c8");
        disc(g, 7.5, 8, 4.4, GOLD);
        rect(g, 2, 9, 13, 11, "#d8d4c8");
        rect(g, 7, 2, 8, 4, GOLD);
        for (const $80 of [[6, 5], [7, 6], [8, 5], [9, 6]]) {
          const $81 = $u($80);
          x = $81[0];
          y = $81[1];
          $set($get(g, y), x, "#3a3430");
        }
        for (let $82 = 3, $82e = 13; $82 < $82e; $82 += 2) {
          x = $82;
          rect(g, x, 12, x, 15, "#b8b4a8");
        }
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  THEMES = (($83) => {
    const $r = new $D();
    let k;
    for (const $84 of $83) {
      k = $84;
      $r.set(k, [("dwall_" + k), ("dfloor_" + k)]);
    }
    return $r;
  })(["tunnel", "tower", "fort", "gilded"]);
  $M.THEMES = THEMES;
  TERRAIN = $add($add(["grass", "weeds", "road", "cracked", "pave", "square", "steps", "path", "dirt", "sand", "ash", "bog", "debris", "rubble", "tree", "tree_dead", "bush", "water", "bridge", "quay", "pier", "wreck", "wreck2", "bus", "lamp", "sign", "hydrant", "campfire", "tent", "palisade", "garden", "b_brick", "b_concrete", "b_glass", "b_stone", "b_vines", "b_white", "b_hut", "b_gold", "b_shack", "door", "hole", "ward", "ward_open", "floor", "plank", "tile", "marble", "rug", "wall", "wall_brick", "counter", "table", "bed", "shelf", "forge", "anvil", "barrel", "bars", "cauldron", "plant", "throne", "crate", "scrap", "exit", "dwall", "dfloor", "rubble_low", "rails", "pool", "ooze", "glyph", "stairs_up", "stairs_down", "gate", "console", "bones", "wild", "wild2", "forest", "hills", "mountain", "oldtown", "moonfall"], $b.sorted(SITE_TILES, null, null)), (($85) => {
    const $r = [];
    let pair, t;
    for (const $86 of $85) {
      pair = $86;
      for (const $87 of pair) {
        t = $87;
        $r.push(t);
      }
    }
    return $r;
  })(THEMES.values()));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["water", "campfire", "forge", "cauldron", "pool", "glyph", "ward", "console", "bog", "moonfall"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  Pic = $class("Pic", null, {
    __init__: $f(function (w, h, ground) {
      const self = this;
      let base;
      { const $88 = $mul(w, 16), $89 = $mul(h, 16);
        self.W = $88;
        self.H = $89;
      }
      base = draw_terrain(ground);
      self.g = (() => {
        const $r = [];
        let y;
        for (let $91 = 0, $91e = self.H; $91 < $91e; $91 += 1) {
          y = $91;
          $r.push((() => {
            const $r = [];
            let x;
            for (let $93 = 0, $93e = self.W; $93 < $93e; $93 += 1) {
              x = $93;
              $r.push($get($get(base, $modn(y, 16)), $modn(x, 16)));
            }
            return $r;
          })());
        }
        return $r;
      })();
      return null;
    }, ["w", "h", "ground"]),
    px: function (x, y, c) {
      const self = this;
      { const $94 = Math.trunc($b.round(x)), $95 = Math.trunc($b.round(y));
        x = $94;
        y = $95;
      }
      if ((((0 <= x) && $lt(x, self.W)) && ((0 <= y) && $lt(y, self.H)))) {
        $set($get(self.g, y), x, c);
      }
      return null;
    },
    rect: $f(function (x0, y0, x1, y1, c) {
      const self = this;
      let y, row, x;
      for (let $96 = Math.max(0, $b.int(y0)), $96e = $min2(self.H, ($b.int(y1) + 1)); $96 < $96e; $96 += 1) {
        y = $96;
        row = $get(self.g, y);
        for (let $97 = Math.max(0, $b.int(x0)), $97e = $min2(self.W, ($b.int(x1) + 1)); $97 < $97e; $97 += 1) {
          x = $97;
          $set(row, x, c);
        }
      }
      return null;
    }, ["x0", "y0", "x1", "y1", "c"]),
    poly: function (pts, c) {
      const self = this;
      poly_fill(self.g, pts, c);
      return null;
    },
    ellipse: $f(function (cx, cy, rx, ry, c, top = false) {
      const self = this;
      let y, x;
      for (let $98 = Math.max(0, $b.int($sub(cy, ry))), $98e = $min2(self.H, ($b.int($add(cy, ry)) + 1)); $98 < $98e; $98 += 1) {
        y = $98;
        if (($T(top) && (y > cy))) {
          continue;
        }
        for (let $99 = Math.max(0, $b.int($sub(cx, rx))), $99e = $min2(self.W, ($b.int($add(cx, rx)) + 1)); $99 < $99e; $99 += 1) {
          x = $99;
          if (((Math.pow((((x + 0.5) - cx) / rx), 2) + Math.pow((((y + 0.5) - cy) / ry), 2)) <= 1)) {
            $set($get(self.g, y), x, c);
          }
        }
      }
      return null;
    }, ["cx", "cy", "rx", "ry", "c", "top"]),
    disc: function (cx, cy, r, c) {
      const self = this;
      self.ellipse(cx, cy, r, r, c);
      return null;
    },
    line: function (x0, y0, x1, y1, c, w = 1) {
      const self = this;
      let n, k, t, x, y, dx, dy;
      n = (Math.trunc(Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0)))) + 1);
      for (let $100 = 0, $100e = (n + 1); $100 < $100e; $100 += 1) {
        k = $100;
        t = (k / n);
        { const $101 = $add(x0, $mul($sub(x1, x0), t)), $102 = $add(y0, $mul($sub(y1, y0), t));
          x = $101;
          y = $102;
        }
        for (let $103 = 0, $103e = w; $103 < $103e; $103 += 1) {
          dx = $103;
          for (let $104 = 0, $104e = w; $104 < $104e; $104 += 1) {
            dy = $104;
            self.px(((x + dx) - Math.floor(w / 2)), ((y + dy) - Math.floor(w / 2)), c);
          }
        }
      }
      return null;
    },
    arch: function (x0, y0, x1, y1, c) {
      const self = this;
      let r;
      r = (($sub(x1, x0) + 1) / 2.0);
      self.rect(x0, (y0 + r), x1, y1, c);
      $K(self.ellipse, self, [((x0 + r) - 0.5), (y0 + r), r, r, c], {top: true});
      return null;
    },
    pointed: function (x0, y0, x1, y1, c) {
      const self = this;
      let w;
      w = ($sub(x1, x0) + 1);
      self.rect(x0, (y0 + w), x1, y1, c);
      self.poly([[x0, ((y0 + w) + 0.5)], [(x1 + 1), ((y0 + w) + 0.5)], [(($add(x0, x1) + 1) / 2.0), y0]], c);
      return null;
    },
    onion: function (cx, base, r, c, stripe = null) {
      const self = this;
      let y, t, w, x, cc;
      for (let $106 = $b.int($sub(base, $mul(2.4, r))), $106e = ($b.int(base) + 1); $106 < $106e; $106 += 1) {
        y = $106;
        t = ((base - y) / $mul(2.4, r));
        w = ((t < 0.8) ? $mul($mul(r, math.sin((math.pi * Math.min(1, (t * 1.25))))), (1 - (t * 0.25))) : ($mul($mul(r, 0.25), (1 - t)) / 0.2));
        for (let $107 = $b.int($sub(cx, w)), $107e = ($b.int($add(cx, w)) + 1); $107 < $107e; $107 += 1) {
          x = $107;
          cc = c;
          if (($T(stripe) && ($modn(Math.trunc(((x - cx) + (y * 0.6))), 4) < 2))) {
            cc = stripe;
          }
          self.px(x, y, cc);
        }
      }
      self.line(cx, ($sub(base, $mul(2.4, r)) - 3), cx, $sub(base, $mul(2.4, r)), "#d8b040");
      return null;
    },
    tiles: function () {
      const self = this;
      return (() => {
        const $r = new $D();
        let i, j;
        for (let $109 = 0, $109e = Math.floor(self.W / 16); $109 < $109e; $109 += 1) {
          i = $109;
          for (let $110 = 0, $110e = Math.floor(self.H / 16); $110 < $110e; $110 += 1) {
            j = $110;
            $r.set([i, j], (($111) => {
              const $r = [];
              let row;
              for (const $112 of $111) {
                row = $112;
                $r.push($slice(row, (i * 16), ((i + 1) * 16)));
              }
              return $r;
            })($slice(self.g, (j * 16), ((j + 1) * 16))));
          }
        }
        return $r;
      })();
    },
  });
  $M.Pic = Pic;
  lm_empire = (p) => {
    let lime, dark, win, x0, x1, y0, x, y;
    { const $113 = "#c0b8a8", $114 = "#8a8478", $115 = "#4a5060";
      lime = $113;
      dark = $114;
      win = $115;
    }
    for (const $116 of [[2, 45, 92], [6, 41, 50], [10, 37, 30], [15, 32, 18]]) {
      const $117 = $u($116);
      x0 = $117[0];
      x1 = $117[1];
      y0 = $117[2];
      p.rect(x0, y0, x1, 111, lime);
      p.rect(x0, y0, x1, y0, "#e0d8c8");
      for (let $118 = (x0 + 2), $118e = (x1 - 1); $118 < $118e; $118 += 3) {
        x = $118;
        p.rect(x, (y0 + 2), x, 111, dark);
        for (let $119 = (y0 + 3), $119e = 111; $119 < $119e; $119 += 4) {
          y = $119;
          p.px((x + 1), y, win);
        }
      }
    }
    p.rect(20, 6, 27, 18, lime);
    p.rect(21, 8, 26, 8, dark);
    p.rect(23, 0, 24, 6, "#9a9aa0");
    p.px(23, 0, "#ff3030");
    return null;
  };
  $M.lm_empire = lm_empire;
  lm_chrysler = (p) => {
    let steel, body, win, x, y, k, r, cy, a, ang;
    { const $120 = "#dfe4e8", $121 = "#c8c4b8", $122 = "#3a4050";
      steel = $120;
      body = $121;
      win = $122;
    }
    p.rect(8, 44, 39, 111, body);
    for (let $123 = 10, $123e = 38; $123 < $123e; $123 += 3) {
      x = $123;
      p.rect(x, 46, x, 111, "#a09c90");
    }
    for (let $124 = 48, $124e = 111; $124 < $124e; $124 += 5) {
      y = $124;
      p.rect(10, y, 37, y, win);
    }
    for (let $125 = 0, $125e = 5; $125 < $125e; $125 += 1) {
      k = $125;
      r = (15 - (3 * k));
      cy = (44 - (6 * k));
      $K(p.ellipse, p, [23.5, cy, r, (r * 0.9), steel], {top: true});
      for (let $127 = 0, $127e = 5; $127 < $127e; $127 += 1) {
        a = $127;
        ang = ((math.pi * (a + 0.5)) / 5);
        p.poly([[(23.5 - ((r * 0.8) * math.cos(ang))), ((cy - ((r * 0.7) * math.sin(ang))) + 1)], [((23.5 - ((r * 0.6) * math.cos(ang))) + 1), ((cy - ((r * 0.7) * math.sin(ang))) + 1)], [(23.5 - ((r * 0.7) * math.cos(ang))), (cy - ((r * 0.85) * math.sin(ang)))]], "#3a4050");
      }
    }
    p.rect(23, 0, 24, 18, steel);
    return null;
  };
  $M.lm_chrysler = lm_chrysler;
  lm_liberty = (p) => {
    let green, light, y, k, a;
    { const $128 = "#5aa08c", $129 = "#7ac0aa";
      green = $128;
      light = $129;
    }
    p.rect(2, 72, 29, 79, "#a89878");
    p.rect(6, 50, 25, 72, "#c4b494");
    p.rect(5, 50, 26, 52, "#a89878");
    for (const $130 of [56, 62]) {
      y = $130;
      p.rect(8, y, 23, y, "#a89878");
    }
    p.poly([[9, 50], [22, 50], [19, 25], [12, 25]], green);
    p.poly([[12, 25], [19, 25], [16, 29]], light);
    p.disc(15.5, 21, 3.2, green);
    for (let $131 = 0, $131e = 7; $131 < $131e; $131 += 1) {
      k = $131;
      a = (math.pi + ((k * math.pi) / 6));
      p.line(15.5, 21, (15.5 + (6 * math.cos(a))), (21 + (6 * math.sin(a))), green);
    }
    p.line(19, 26, 22, 8, green, 2);
    p.rect(21, 5, 23, 8, "#c8a040");
    p.poly([[20.5, 5], [24, 5], [22, 0]], "#f0c040");
    p.rect(8, 31, 11, 38, light);
    p.line(11, 30, 9, 36, green, 2);
    return null;
  };
  $M.lm_liberty = lm_liberty;
  lm_brooklyn = (p) => {
    let granite, cable, tx, xa, xb, x, ax, t, y;
    { const $132 = "#a89a80", $133 = "#d8d8d0";
      granite = $132;
      cable = $133;
    }
    for (const $134 of [10, 82]) {
      tx = $134;
      p.rect(tx, 2, (tx + 15), 50, granite);
      p.rect(tx, 2, (tx + 15), 4, "#c4b89c");
      for (const $135 of [(tx + 2), (tx + 9)]) {
        ax = $135;
        p.pointed(ax, 14, (ax + 4), 40, "#4a4440");
      }
    }
    for (const $136 of [[0, 10], [25, 82], [97, 111]]) {
      const $137 = $u($136);
      xa = $137[0];
      xb = $137[1];
      for (let $138 = xa, $138e = (xb + 1); $138 < $138e; $138 += 1) {
        x = $138;
        t = ((x - xa) / $b.float($max2(1, $sub(xb, xa))));
        if ((xa === 0)) {
          y = (48 - ((44 * t) * t));
        } else if ((xb === 111)) {
          y = (4 + ((44 * t) * t));
        } else {
          y = (4 + (40 * (1 - Math.pow(((2 * t) - 1), 2))));
        }
        p.px(x, y, cable);
        p.px(x, (y + 1), cable);
        if (($modn(x, 4) === 0)) {
          p.line(x, y, x, 50, "#b8b8b0");
        }
      }
    }
    p.rect(0, 48, 111, 63, "#5a5a60");
    p.rect(0, 48, 111, 50, "#8a8478");
    p.rect(0, 62, 111, 63, "#8a8478");
    for (let $139 = 0, $139e = 112; $139 < $139e; $139 += 8) {
      x = $139;
      p.rect((x + 2), 55, (x + 4), 55, "#d8d8c8");
    }
    return null;
  };
  $M.lm_brooklyn = lm_brooklyn;
  ruin = $f((p, ground, seed, bites = 3, depth = 0.25, vines = 0.5, crack = 6) => {
    let rng, base, W, H, bare, top, x, cols, span, colours, debris, _, foot, solid, y, low, t, cx, w, d, edge, cut, r;
    rng = random.Random(("ruin:" + seed));
    base = draw_terrain(ground);
    { const $140 = p.W, $141 = p.H;
      W = $140;
      H = $141;
    }
    bare = $f((x, y) => {
      return $eq($get($get(p.g, y), x), $get($get(base, $mod(y, 16)), $mod(x, 16)));
    }, ["x", "y"]);
    top = [];
    for (let $142 = 0, $142e = W; $142 < $142e; $142 += 1) {
      x = $142;
      t = (() => {
        let y;
        for (let $144 = 0, $144e = H; $144 < $144e; $144 += 1) {
          y = $144;
          if (!(!($T(bare(x, y))))) continue;
          return y;
        }
        return null;
      })();
      $n.append(top, t);
    }
    cols = (() => {
      const $r = [];
      let x;
      for (let $146 = 0, $146e = W; $146 < $146e; $146 += 1) {
        x = $146;
        if (!(($get(top, x) != null))) continue;
        $r.push(x);
      }
      return $r;
    })();
    if (!$T(cols)) {
      return null;
    }
    span = $b.max((($147) => {
      const $r = [];
      let x;
      for (const $148 of $147) {
        x = $148;
        $r.push($get(top, x));
      }
      return $r;
    })(cols));
    colours = $d([]);
    for (const $149 of cols) {
      x = $149;
      for (let $150 = $get(top, x), $150e = H; $150 < $150e; $150 += 1) {
        y = $150;
        if (!($T(bare(x, y)))) {
          $set(colours, $get($get(p.g, y), x), (colours.get($get($get(p.g, y), x), 0) + 1));
        }
      }
    }
    debris = $or($slice($b.sorted(colours, ((c) => -$get(colours, c)), null), null, 4), () => ["#7a746a"]);
    for (let $151 = 0, $151e = bites; $151 < $151e; $151 += 1) {
      _ = $151;
      cx = rng.choice(cols);
      w = rng.randint(4, Math.max(5, Math.floor(W / 4)));
      d = Math.max(3, $b.int($mul($mul($sub(H, $b.min((($152) => {
        const $r = [];
        let x;
        for (const $153 of $152) {
          x = $153;
          $r.push($get(top, x));
        }
        return $r;
      })(cols))), depth), rng.uniform(0.4, 1.0))));
      for (let $154 = Math.max(0, (cx - Math.floor(w / 2))), $154e = $min2(W, ((cx + Math.floor(w / 2)) + 1)); $154 < $154e; $154 += 1) {
        x = $154;
        if (($get(top, x) == null)) {
          continue;
        }
        edge = (1 - ($b.abs($sub(x, cx)) / ((w / 2) + 1)));
        cut = Math.trunc(((d * edge) + rng.randint(-2, 2)));
        for (let $155 = $get(top, x), $155e = Math.min((H - 6), ($get(top, x) + cut)); $155 < $155e; $155 += 1) {
          y = $155;
          $set($get(p.g, y), x, $get($get(base, $mod(y, 16)), $mod(x, 16)));
        }
      }
    }
    foot = $or((($156) => {
      const $r = [];
      let x;
      for (const $157 of $156) {
        x = $157;
        if (!(!($T(bare(x, (H - 1)))))) continue;
        $r.push(x);
      }
      return $r;
    })(cols), () => cols);
    for (let $158 = 0, $158e = Math.floor(W / 3); $158 < $158e; $158 += 1) {
      _ = $158;
      x = $add(rng.choice(foot), rng.randint(-4, 4));
      y = ((H - 1) - rng.randint(0, 5));
      if (((0 <= x) && $lt(x, W))) {
        r = rng.choice([1, 1, 2]);
        p.rect(x, y, $add(x, r), ($add(y, r) - 1), shade(rng.choice(debris), rng.uniform(0.6, 0.9)));
      }
    }
    solid = (($159) => {
      const $r = [];
      let x, y;
      for (const $160 of $159) {
        x = $160;
        for (let $161 = $or($get(top, x), () => 0), $161e = H; $161 < $161e; $161 += 1) {
          y = $161;
          if (!(!($T(bare(x, y))))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })(cols);
    if (!$T(solid)) {
      return null;
    }
    for (let $162 = 0, $162e = crack; $162 < $162e; $162 += 1) {
      _ = $162;
      {
        const $163 = rng.choice(solid);
        const $164 = $u($163);
        x = $164[0];
        y = $164[1];
      }
      for (let $165 = 0, $165e = rng.randint(5, 14); $165 < $165e; $165 += 1) {
        _ = $165;
        if ((((0 <= x) && $lt(x, W)) && ((0 <= y) && $lt(y, H)) && !($T(bare(x, y))))) {
          $set($get(p.g, y), x, shade($get($get(p.g, y), x), 0.45));
        }
        x = $iadd(x, rng.choice([-1, 0, 1]));
        y = $iadd(y, rng.choice([0, 1, 1]));
      }
    }
    for (const $166 of rng.sample(solid, Math.floor($b.len(solid) / 18))) {
      const $167 = $u($166);
      x = $167[0];
      y = $167[1];
      $set($get(p.g, y), x, shade($get($get(p.g, y), x), 0.8));
    }
    low = (($168) => {
      const $r = [];
      let x, y;
      for (const $169 of $168) {
        const $170 = $u($169);
        x = $170[0];
        y = $170[1];
        if (!((y > (H - 20)))) continue;
        $r.push([x, y]);
      }
      return $r;
    })(solid);
    for (let $171 = 0, $171e = Math.trunc(($mul(W, vines) / 3)); $171 < $171e; $171 += 1) {
      _ = $171;
      if (!$T(low)) {
        break;
      }
      {
        const $172 = rng.choice(low);
        const $173 = $u($172);
        x = $173[0];
        y = $173[1];
      }
      for (let $174 = 0, $174e = rng.randint(6, Math.trunc((10 + $mul(span, 0.3)))); $174 < $174e; $174 += 1) {
        _ = $174;
        if ((((0 <= x) && $lt(x, W)) && ((0 <= y) && $lt(y, H)) && !($T(bare(x, y))))) {
          $set($get(p.g, y), x, rng.choice(["#3e7a32", "#2a5a22", "#4e8a3a"]));
        }
        x = $iadd(x, rng.choice([-1, 0, 0, 1]));
        y = (y - 1);
        if ((y < 0)) {
          break;
        }
      }
    }
    return null;
  }, ["p", "ground", "seed", "bites", "depth", "vines", "crack"]);
  $M.ruin = ruin;
  glyphs = (p, x, y, text, c, scale = 1) => {
    let font, ch, bits, k, b, px, py;
    font = $d(["D", "110101101101110", "O", "111101101101111", "M", "101111111101101", "I", "111010010010111", "N", "110101101101101", "S", "111100111001111", "U", "101101101101111", "G", "111100101101111", "A", "111101111101101", "R", "110101110101101", "B", "110101110101110", "E", "111100110100111", "L", "100100100100111", "T", "111010010010010", "Z", "111001010100111", " ", "000000000000000"]);
    for (const $175 of text) {
      ch = $175;
      bits = font.get(ch, $get(font, " "));
      { let $176n = 0; for (const $176 of bits) {
        k = $176n++;
        b = $176;
        if ((b === "1")) {
          { const $177 = $add(x, $mul($modn(k, 3), scale)), $178 = $add(y, $mul(Math.floor(k / 3), scale));
            px = $177;
            py = $178;
          }
          p.rect(px, py, ($add(px, scale) - 1), ($add(py, scale) - 1), c);
        }
      } }
      x = $iadd(x, $mul(4, scale));
    }
    return null;
  };
  $M.glyphs = glyphs;
  BRICK = "#9a4a36";
  $M.BRICK = BRICK;
  WHITE = "#e4e0d4";
  $M.WHITE = WHITE;
  GRANITE = "#a8a294";
  $M.GRANITE = GRANITE;
  BRONZE = "#7a5a2a";
  $M.BRONZE = BRONZE;
  lm_libertybell = (p) => {
    let wood, x, bell;
    wood = "#6a4a2a";
    for (const $179 of [5, 38]) {
      x = $179;
      p.rect(x, 6, (x + 4), 47, wood);
      p.rect(x, 6, x, 47, "#4a3018");
    }
    p.rect(3, 4, 44, 9, wood);
    p.rect(3, 4, 44, 4, "#8a6a40");
    p.rect(18, 10, 29, 13, "#3a2a1a");
    bell = "#8a6a3a";
    p.poly([[17, 14], [30, 14], [35, 34], [37, 39], [10, 39], [12, 34]], bell);
    $K(p.ellipse, p, [23.5, 15, 7, 4, bell], {top: true});
    p.rect(9, 37, 38, 40, "#6a4e28");
    p.rect(13, 20, 34, 21, "#9a7a48");
    p.line(26, 22, 23, 30, "#1a120a", 2);
    p.line(23, 30, 25, 38, "#1a120a", 2);
    p.rect(22, 40, 25, 43, "#5a4020");
    return null;
  };
  $M.lm_libertybell = lm_libertybell;
  lm_indhall = (p) => {
    let x, y;
    p.rect(0, 46, 79, 79, BRICK);
    p.rect(0, 46, 79, 48, WHITE);
    for (let $181 = 4, $181e = 78; $181 < $181e; $181 += 8) {
      x = $181;
      for (const $182 of [52, 64]) {
        y = $182;
        p.rect(x, y, (x + 3), (y + 7), "#2a2a32");
        p.rect(x, y, (x + 3), y, WHITE);
      }
    }
    p.rect(28, 16, 51, 46, BRICK);
    p.rect(28, 16, 51, 18, WHITE);
    p.rect(36, 66, 43, 79, "#3a2418");
    p.arch(36, 62, 43, 70, "#3a2418");
    p.rect(32, 6, 47, 16, WHITE);
    p.disc(39.5, 11, 3.5, "#d8d0b8");
    p.line(39.5, 11, 39.5, 8, "#1a1a1a");
    p.rect(35, 0, 44, 6, WHITE);
    p.poly([[34, 2], [45, 2], [39.5, -4]], "#7a9a8a");
    for (const $183 of [31, 46]) {
      x = $183;
      p.rect(x, 22, (x + 2), 40, WHITE);
    }
    return null;
  };
  $M.lm_indhall = lm_indhall;
  lm_cityhall = (p) => {
    let stone, x, y;
    stone = "#c8c0ac";
    p.rect(0, 56, 79, 95, stone);
    for (let $184 = 3, $184e = 78; $184 < $184e; $184 += 6) {
      x = $184;
      for (const $185 of [62, 74, 86]) {
        y = $185;
        p.rect(x, y, (x + 2), (y + 6), "#3a3a42");
      }
    }
    p.rect(0, 52, 79, 56, "#8a8270");
    for (const $186 of [0, 70]) {
      x = $186;
      p.rect(x, 44, (x + 9), 56, "#7a7a6a");
    }
    p.rect(28, 20, 51, 56, stone);
    for (let $187 = 24, $187e = 56; $187 < $187e; $187 += 8) {
      y = $187;
      p.rect(30, y, 49, y, "#a8a090");
    }
    p.disc(39.5, 30, 6, "#f0ece0");
    p.disc(39.5, 30, 5, "#e8e0c8");
    p.line(39.5, 30, 39.5, 26, "#1a1a1a");
    p.line(39.5, 30, 42.5, 31, "#1a1a1a");
    p.rect(31, 10, 48, 20, "#d8d0c0");
    $K(p.ellipse, p, [39.5, 12, 9, 9, "#8a9a8a"], {top: true});
    p.rect(52, 88, 70, 92, BRONZE);
    p.disc(72, 90, 3, BRONZE);
    p.rect(56, 86, 62, 88, "#5a4020");
    p.rect(34, 80, 45, 95, "#2a2a32");
    return null;
  };
  $M.lm_cityhall = lm_cityhall;
  lm_artmuseum = (p) => {
    let stone, x, y;
    stone = "#d8c8a0";
    p.poly([[4, 14], [91, 14], [47.5, 2]], stone);
    p.poly([[12, 13], [83, 13], [47.5, 5]], "#c8a060");
    p.rect(2, 14, 93, 18, stone);
    p.rect(6, 18, 89, 33, "#4a4038");
    for (let $189 = 8, $189e = 90; $189 < $189e; $189 += 10) {
      x = $189;
      p.rect(x, 18, (x + 4), 33, "#ece4cc");
      p.rect((x + 1), 18, (x + 1), 33, "#c8bca0");
    }
    p.rect(0, 33, 95, 35, stone);
    for (let $190 = 36, $190e = 48; $190 < $190e; $190 += 3) {
      y = $190;
      p.rect(0, y, 95, y, "#9a9080");
    }
    return null;
  };
  $M.lm_artmuseum = lm_artmuseum;
  lm_oldnorth = (p) => {
    let y;
    p.rect(6, 44, 25, 95, BRICK);
    for (const $191 of [52, 68, 84]) {
      y = $191;
      p.arch(13, y, 18, (y + 8), "#2a2a32");
    }
    p.rect(8, 30, 23, 44, WHITE);
    p.arch(13, 33, 18, 41, "#3a3a42");
    p.rect(10, 20, 21, 30, WHITE);
    p.disc(15.5, 25, 3, "#d8c890");
    p.poly([[10, 20], [21, 20], [15.5, 2]], WHITE);
    p.rect(15, 0, 16, 3, "#c8a040");
    return null;
  };
  $M.lm_oldnorth = lm_oldnorth;
  lm_bunkerhill = (p) => {
    let y;
    p.rect(1, 88, 14, 95, "#8a8478");
    p.poly([[3, 88], [12, 88], [10, 10], [5, 10]], GRANITE);
    p.poly([[5, 10], [10, 10], [7.5, 3]], "#b8b2a4");
    for (let $192 = 16, $192e = 88; $192 < $192e; $192 += 8) {
      y = $192;
      p.line((4 + (y / 40)), y, (11 - (y / 40)), y, "#8a8478");
    }
    return null;
  };
  $M.lm_bunkerhill = lm_bunkerhill;
  lm_statehouse = (p) => {
    let x, y;
    p.rect(0, 30, 79, 63, BRICK);
    for (let $193 = 4, $193e = 78; $193 < $193e; $193 += 7) {
      x = $193;
      for (const $194 of [36, 48]) {
        y = $194;
        p.rect(x, y, (x + 3), (y + 7), "#2a2a32");
      }
    }
    p.rect(22, 38, 57, 63, WHITE);
    for (let $195 = 24, $195e = 57; $195 < $195e; $195 += 5) {
      x = $195;
      p.rect(x, 42, (x + 2), 63, "#f0ece0");
    }
    p.poly([[20, 38], [59, 38], [39.5, 30]], WHITE);
    p.rect(26, 22, 53, 30, WHITE);
    $K(p.ellipse, p, [39.5, 22, 14, 14, "#d8a830"], {top: true});
    $K(p.ellipse, p, [36, 16, 4, 4, "#f0d060"], {top: true});
    p.rect(37, 4, 42, 9, WHITE);
    p.poly([[36, 4], [43, 4], [39.5, 0]], "#d8a830");
    return null;
  };
  $M.lm_statehouse = lm_statehouse;
  lm_constitution = (p) => {
    let hull, x;
    hull = "#2a2420";
    p.poly([[4, 26], [76, 30], [70, 42], [12, 40]], hull);
    p.rect(8, 30, 72, 31, "#e8e4d0");
    for (let $198 = 14, $198e = 68; $198 < $198e; $198 += 6) {
      x = $198;
      p.rect(x, 33, (x + 2), 34, "#e8e4d0");
    }
    p.line(24, 27, 20, 2, "#4a3a2a", 2);
    p.line(44, 28, 44, 6, "#4a3a2a", 2);
    p.line(62, 29, 70, 14, "#4a3a2a", 2);
    p.poly([[21, 8], [34, 10], [31, 20], [22, 18]], "#c8c0a0");
    p.poly([[44, 10], [54, 13], [52, 22], [44, 20]], "#b8b090");
    for (let $199 = 14, $199e = 70; $199 < $199e; $199 += 3) {
      x = $199;
      p.px(x, (42 + $modn(x, 2)), "#3a5a6a");
    }
    return null;
  };
  $M.lm_constitution = lm_constitution;
  lm_liberty_fallen = (p) => {
    let green, base, y, k, x, a;
    lm_liberty(p);
    green = "#5aa08c";
    base = draw_terrain("water");
    for (let $200 = 0, $200e = 30; $200 < $200e; $200 += 1) {
      y = $200;
      for (let $201 = 0, $201e = 32; $201 < $201e; $201 += 1) {
        x = $201;
        if (((y < 24) || ((y < 30) && (x > 17)))) {
          $set($get(p.g, y), x, $get($get(base, $modn(y, 16)), $modn(x, 16)));
        }
      }
    }
    p.disc(7, 70, 4, green);
    for (let $202 = 0, $202e = 5; $202 < $202e; $202 += 1) {
      k = $202;
      a = (math.pi + ((k * math.pi) / 4));
      p.line(7, 70, (7 + (6 * math.cos(a))), (70 + (6 * math.sin(a))), green);
    }
    return null;
  };
  $M.lm_liberty_fallen = lm_liberty_fallen;
  lm_brooklyn_broken = (p) => {
    let base, y, x;
    lm_brooklyn(p);
    base = draw_terrain("water");
    for (let $203 = 0, $203e = 64; $203 < $203e; $203 += 1) {
      y = $203;
      for (let $204 = 44, $204e = 62; $204 < $204e; $204 += 1) {
        x = $204;
        $set($get(p.g, y), x, $get($get(base, $mod(y, 16)), $mod(x, 16)));
      }
    }
    for (const $205 of [[44, 52], [45, 54], [60, 53], [61, 55]]) {
      const $206 = $u($205);
      x = $206[0];
      y = $206[1];
      p.rect(x, y, (x + 1), (y + 6), "#5a5a60");
    }
    return null;
  };
  $M.lm_brooklyn_broken = lm_brooklyn_broken;
  lm_fort = (p) => {
    let wall, top, pts, k, inner, inner2, x, y, a, r;
    { const $207 = "#a8584a", $208 = "#c87a5a";
      wall = $207;
      top = $208;
    }
    pts = [];
    for (let $209 = 0, $209e = 10; $209 < $209e; $209 += 1) {
      k = $209;
      a = ((-math.pi / 2) + ((k * math.pi) / 5));
      r = (($modn(k, 2) === 0) ? 38 : 22);
      $n.append(pts, [(48 + (r * math.cos(a))), (42 + ((r * math.sin(a)) * 0.95))]);
    }
    p.poly(pts, wall);
    inner = (($210) => {
      const $r = [];
      let x, y;
      for (const $211 of $210) {
        const $212 = $u($211);
        x = $212[0];
        y = $212[1];
        $r.push([(48 + ((x - 48) * 0.78)), (42 + ((y - 42) * 0.78))]);
      }
      return $r;
    })(pts);
    p.poly(inner, top);
    inner2 = (($213) => {
      const $r = [];
      let x, y;
      for (const $214 of $213) {
        const $215 = $u($214);
        x = $215[0];
        y = $215[1];
        $r.push([(48 + ((x - 48) * 0.62)), (42 + ((y - 42) * 0.62))]);
      }
      return $r;
    })(pts);
    p.poly(inner2, "#5a7a3a");
    for (const $216 of [[40, 38], [54, 36], [46, 48]]) {
      const $217 = $u($216);
      x = $217[0];
      y = $217[1];
      p.rect(x, y, (x + 5), (y + 3), "#8a8478");
    }
    p.rect(47, 8, 48, 34, "#6a6a6a");
    p.poly([[49, 9], [64, 11], [60, 15], [63, 18], [49, 18]], "#a02a2a");
    for (const $218 of [11, 14, 17]) {
      y = $218;
      p.line(50, y, 60, (y + 1), "#e8e4d8");
    }
    p.rect(49, 9, 54, 13, "#2a3a6a");
    p.rect(44, 72, 51, 79, "#2a2018");
    return null;
  };
  $M.lm_fort = lm_fort;
  lm_washcolumn = (p) => {
    let y;
    p.rect(1, 86, 14, 95, "#b8b0a0");
    p.rect(4, 22, 11, 86, WHITE);
    for (let $219 = 26, $219e = 86; $219 < $219e; $219 += 6) {
      y = $219;
      p.rect(4, y, 11, y, "#c8c4b8");
    }
    p.rect(3, 18, 12, 22, "#d8d4c8");
    p.rect(6, 6, 9, 18, "#8a9a8a");
    p.disc(7.5, 5, 2, "#8a9a8a");
    return null;
  };
  $M.lm_washcolumn = lm_washcolumn;
  lm_bromo = (p) => {
    let y, x;
    p.rect(6, 22, 25, 95, BRICK);
    for (let $220 = 30, $220e = 92; $220 < $220e; $220 += 10) {
      y = $220;
      for (const $221 of [9, 19]) {
        x = $221;
        p.rect(x, y, (x + 3), (y + 5), "#2a2a32");
      }
    }
    p.rect(4, 14, 27, 22, "#b8a890");
    for (let $222 = 4, $222e = 28; $222 < $222e; $222 += 4) {
      x = $222;
      p.rect(x, 10, (x + 1), 14, "#b8a890");
    }
    p.disc(15.5, 18, 5, "#f0ece0");
    glyphs(p, 9, 3, "BR", "#c8402a");
    glyphs(p, 9, 26, "OM", "#c8402a");
    p.rect(15, 0, 16, 10, "#6a6a6a");
    return null;
  };
  $M.lm_bromo = lm_bromo;
  lm_domino = (p) => {
    let steel, x, y;
    steel = "#5a5a62";
    for (let $223 = 0, $223e = 96; $223 < $223e; $223 += 12) {
      x = $223;
      p.line(x, 31, (x + 6), 18, steel);
      p.line((x + 12), 31, (x + 6), 18, steel);
    }
    p.rect(0, 16, 95, 18, steel);
    glyphs(p, 2, 2, "DOMINO", "#d82a2a", 2);
    glyphs(p, 52, 2, "SUGARS", "#d82a2a", 2);
    for (const $224 of [[14, 4], [66, 6], [84, 3]]) {
      const $225 = $u($224);
      x = $225[0];
      y = $225[1];
      p.rect(x, y, (x + 5), (y + 9), "#3a2020");
    }
    return null;
  };
  $M.lm_domino = lm_domino;
  lm_capitol = (p) => {
    let x;
    p.rect(0, 50, 111, 79, WHITE);
    for (let $226 = 2, $226e = 110; $226 < $226e; $226 += 5) {
      x = $226;
      p.rect(x, 54, (x + 2), 75, "#f4f0e4");
      p.rect((x + 3), 54, (x + 4), 75, "#b8b4a8");
    }
    p.rect(0, 48, 111, 50, "#c8c4b8");
    p.poly([[40, 48], [71, 48], [55.5, 40]], WHITE);
    p.rect(34, 26, 77, 48, WHITE);
    for (let $227 = 36, $227e = 76; $227 < $227e; $227 += 4) {
      x = $227;
      p.rect(x, 30, (x + 1), 46, "#c8c4b8");
    }
    $K(p.ellipse, p, [55.5, 27, 20, 20, "#ece8dc"], {top: true});
    for (let $229 = 38, $229e = 74; $229 < $229e; $229 += 5) {
      x = $229;
      p.line(x, 26, (55.5 + ((x - 55.5) * 0.4)), 10, "#c8c4b8");
    }
    p.rect(51, 2, 60, 8, WHITE);
    p.rect(54, 0, 57, 2, "#8a8a7a");
    p.line(46, 12, 58, 40, "#3a3632", 2);
    p.line(58, 40, 54, 48, "#3a3632", 2);
    return null;
  };
  $M.lm_capitol = lm_capitol;
  lm_washmon = (p) => {
    let y;
    p.rect(2, 120, 29, 127, "#a8a294");
    p.poly([[7, 120], [24, 120], [21, 20], [10, 20]], "#ece8dc");
    for (let $230 = 30, $230e = 120; $230 < $230e; $230 += 10) {
      y = $230;
      p.line((8 + (y / 60)), y, (23 - (y / 60)), y, "#d4d0c4");
    }
    p.rect(9, 22, 22, 24, "#c8c4b8");
    p.poly([[2, 118], [8, 112], [12, 118]], "#ece8dc");
    return null;
  };
  $M.lm_washmon = lm_washmon;
  lm_lincoln = (p) => {
    let x, y;
    p.rect(2, 10, 77, 16, WHITE);
    p.rect(0, 6, 79, 10, "#d8d4c8");
    p.rect(4, 16, 75, 38, "#3a3632");
    for (let $231 = 4, $231e = 76; $231 < $231e; $231 += 6) {
      x = $231;
      p.rect(x, 16, (x + 3), 38, "#f0ece0");
      p.rect((x + 3), 16, (x + 3), 38, "#c8c4b8");
    }
    p.rect(33, 22, 46, 38, "#3a3632");
    p.rect(35, 26, 44, 37, "#d8d4c8");
    p.disc(39.5, 24, 2.5, "#d8d4c8");
    p.rect(0, 38, 79, 47, "#c8c4b8");
    for (let $232 = 40, $232e = 48; $232 < $232e; $232 += 2) {
      y = $232;
      p.rect(0, y, 79, y, "#a8a498");
    }
    return null;
  };
  $M.lm_lincoln = lm_lincoln;
  lm_whitehouse = (p) => {
    let x, y;
    p.rect(0, 14, 79, 44, WHITE);
    for (let $233 = 4, $233e = 78; $233 < $233e; $233 += 7) {
      x = $233;
      for (const $234 of [19, 31]) {
        y = $234;
        p.rect(x, y, (x + 3), (y + 6), "#2a2a32");
      }
    }
    p.rect(26, 10, 53, 44, "#f4f0e8");
    p.ellipse(39.5, 30, 12, 10, "#f4f0e8");
    for (let $235 = 28, $235e = 52; $235 < $235e; $235 += 5) {
      x = $235;
      p.rect(x, 22, (x + 2), 44, "#ffffff");
      p.rect((x + 2), 22, (x + 2), 44, "#c8c4b8");
    }
    p.rect(0, 10, 79, 14, "#c8c4b8");
    p.rect(0, 44, 79, 47, "#a8a498");
    return null;
  };
  $M.lm_whitehouse = lm_whitehouse;
  LANDMARKS = $d(["libertybell", [3, 3, "square", lm_libertybell, [], $d(["bites", 0, "vines", 0.2, "crack", 1])], "indhall", [5, 5, "pave", lm_indhall, [], $d(["bites", 2, "depth", 0.2])], "cityhall", [5, 6, "square", lm_cityhall, [], $d(["bites", 3])], "artmuseum", [6, 3, "steps", lm_artmuseum, $b.tuple((() => {
    const $r = [];
    let i;
    for (let $237 = 0, $237e = 6; $237 < $237e; $237 += 1) {
      i = $237;
      $r.push([i, 2]);
    }
    return $r;
  })()), $d(["bites", 2, "depth", 0.3])], "oldnorth", [2, 6, "pave", lm_oldnorth, [], $d(["bites", 1, "depth", 0.15])], "bunkerhill", [1, 6, "grass", lm_bunkerhill, [], $d(["bites", 1, "depth", 0.1])], "statehouse", [5, 4, "grass", lm_statehouse, [], $d(["bites", 2])], "constitution", [5, 3, "water", lm_constitution, [], $d(["bites", 2, "vines", 0])], "empire", [3, 7, "pave", lm_empire, [], $d(["bites", 4, "depth", 0.35])], "chrysler", [3, 7, "pave", lm_chrysler, [], $d(["bites", 2, "depth", 0.3])], "liberty", [2, 5, "water", lm_liberty_fallen, [], $d(["bites", 1, "vines", 0.3])], "brooklyn", [7, 4, "water", lm_brooklyn_broken, $b.tuple((() => {
    const $r = [];
    let i;
    for (let $239 = 0, $239e = 7; $239 < $239e; $239 += 1) {
      i = $239;
      if (!((i !== 3))) continue;
      $r.push([i, 3]);
    }
    return $r;
  })()), $d(["bites", 2, "vines", 0.2])], "fort", [6, 5, "grass", lm_fort, [], $d(["bites", 3, "depth", 0.15])], "washcolumn", [1, 6, "square", lm_washcolumn, [], $d(["bites", 1, "depth", 0.1])], "bromo", [2, 6, "pave", lm_bromo, [], $d(["bites", 2, "depth", 0.15])], "domino", [6, 2, "pave", lm_domino, [], $d(["bites", 0, "vines", 0.3])], "capitol", [7, 5, "square", lm_capitol, [], $d(["bites", 3, "depth", 0.3])], "washmon", [2, 8, "grass", lm_washmon, [], $d(["bites", 0, "vines", 0.4])], "lincoln", [5, 3, "steps", lm_lincoln, [], $d(["bites", 3, "depth", 0.3])], "whitehouse", [5, 3, "grass", lm_whitehouse, [], $d(["bites", 3, "depth", 0.4])]]);
  $M.LANDMARKS = LANDMARKS;
  landmark_tile = (name, i, j) => {
    return $fmt("lm_%s_%d_%d", [name, i, j]);
  };
  $M.landmark_tile = landmark_tile;
  all_tiles = () => {
    let tiles, name, w, h, ground, paint, walk, rs, sprites, shape, pal, rows, still, px, pic, i, j;
    tiles = $d([]);
    for (const $240 of TERRAIN) {
      name = $240;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    for (const $241 of LANDMARKS.items()) {
      const $242 = $u($241);
      name = $242[0];
      const $243 = $u($242[1]);
      w = $243[0];
      h = $243[1];
      ground = $243[2];
      paint = $243[3];
      walk = $243[4];
      rs = $243[5];
      pic = Pic(w, h, ground);
      paint(pic);
      $K(ruin, null, [pic, ground, name], {}, rs);
      for (const $244 of pic.tiles().items()) {
        const $245 = $u($244);
        const $246 = $u($245[0]);
        i = $246[0];
        j = $246[1];
        px = $245[1];
        $set(tiles, landmark_tile(name, i, j), px);
      }
    }
    sprites = $d([]);
    for (const $247 of PEOPLE.items()) {
      const $248 = $u($247);
      name = $248[0];
      const $249 = $u($248[1]);
      shape = $249[0];
      pal = $249[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $250 of ART.items()) {
      const $251 = $u($250);
      name = $251[0];
      const $252 = $u($251[1]);
      pal = $252[0];
      rows = $252[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", $bits("|", new $S(["hit", "zzz", "web", "trash", "sentry"]), FLOOR_ITEMS), MISSILES);
    for (const $253 of sprites.items()) {
      const $254 = $u($253);
      name = $254[0];
      px = $254[1];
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
  landmark_walkable = () => {
    let out, name, w, h, ground, paint, walk, rs, i, j;
    out = new $S();
    for (const $255 of LANDMARKS.items()) {
      const $256 = $u($255);
      name = $256[0];
      const $257 = $u($256[1]);
      w = $257[0];
      h = $257[1];
      ground = $257[2];
      paint = $257[3];
      walk = $257[4];
      rs = $257[5];
      for (const $258 of walk) {
        const $259 = $u($258);
        i = $259[0];
        j = $259[1];
        out.add(landmark_tile(name, i, j));
      }
    }
    return out;
  };
  $M.landmark_walkable = landmark_walkable;
  WALKABLE = $bits("|=", WALKABLE, landmark_walkable());
  CITY_GROUND = $bits("|=", CITY_GROUND, landmark_walkable());
  { const $260 = 64, $261 = 48;
    CITY_W = $260;
    CITY_H = $261;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  STREET_X = [3, 11, 19, 27, 35, 43, 51, 59];
  $M.STREET_X = STREET_X;
  STREET_Y = [3, 11, 19, 27, 35, 43];
  $M.STREET_Y = STREET_Y;
  CITY_ORDER = ["phila", "newyork", "boston", "baltimore", "washington"];
  $M.CITY_ORDER = CITY_ORDER;
  ROADS = $d([["phila", "newyork"], 2, ["newyork", "boston"], 3, ["phila", "baltimore"], 2, ["baltimore", "washington"], 1]);
  $M.ROADS = ROADS;
  block_rect = (i, j) => {
    let x0, y0;
    { const $262 = (4 + $mul(8, i)), $263 = (4 + $mul(8, j));
      x0 = $262;
      y0 = $263;
    }
    return [x0, y0, (x0 + 6), (y0 + 6)];
  };
  $M.block_rect = block_rect;
  site_rect = (i, j, half = null) => {
    let x0, y0, x1, y1;
    {
      const $264 = block_rect(i, j);
      const $265 = $u($264);
      x0 = $265[0];
      y0 = $265[1];
      x1 = $265[2];
      y1 = $265[3];
    }
    { const $266 = (x0 + 1), $267 = (y0 + 1), $268 = (x1 - 1), $269 = (y1 - 1);
      x0 = $266;
      y0 = $267;
      x1 = $268;
      y1 = $269;
    }
    if ((half === "L")) {
      x1 = (x0 + 1);
    } else if ((half === "R")) {
      x0 = (x1 - 1);
    }
    return [x0, y0, x1, y1];
  };
  $M.site_rect = site_rect;
  rect_cells = (r) => {
    let x0, y0, x1, y1;
    {
      const $270 = r;
      const $271 = $u($270);
      x0 = $271[0];
      y0 = $271[1];
      x1 = $271[2];
      y1 = $271[3];
    }
    return (() => {
      const $r = [];
      let y, x;
      for (let $273 = y0, $273e = (y1 + 1); $273 < $273e; $273 += 1) {
        y = $273;
        for (let $274 = x0, $274e = (x1 + 1); $274 < $274e; $274 += 1) {
          x = $274;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
  };
  $M.rect_cells = rect_cells;
  CITIES = $d(["phila", $d(["name", "Philadelphia", "short", "the Free Hold", "looks", ["b_brick", "b_concrete", "b_vines"], "tune", "hold", "water", [[53, 0, 63, 47]], "bridges", [["cells", (() => {
    const $r = [];
    let x;
    for (let $276 = 53, $276e = 58; $276 < $276e; $276 += 1) {
      x = $276;
      $r.push([x, 11]);
    }
    return $r;
  })()]], "parks", [[1, 2], [5, 0]], "squares", [[3, 3], [2, 1]], "gardens", [[5, 3], [1, 4]], "landmarks", [["libertybell", 30, 29, "the Liberty Bell", "The great cracked bell of the old republic, hung again in a frame of salvaged beams. The Hold rings it for every slave who walks in free."], ["indhall", 29, 20, "Independence Hall", "A long brick hall with a white steeple, half its windows boarded. Something was signed here once that the Elder still reads aloud on feast days."], ["cityhall", 21, 12, "City Hall", "A mountain of carved stone, its tower cracked. The bronze statue that stood on top lies in the courtyard where it fell, hat and all."], ["artmuseum", 4, 6, "the Art Steps", "A temple of columns at the top of a long flight of steps. Children race up them, fists in the air, for reasons no one remembers."]], "fixed", [["campfire", 32, 33], ["tent", 28, 34], ["tent", 34, 34], ["campfire", 21, 9], ["sign", 26, 19]], "sites", $d(["hall", ["the Meeting Hall", "hall", [4, 2, null], "b_brick"], "smithy", ["Hollis's forge", "smithy", [4, 3, "L"], "b_brick"], "trader", ["the Trading Post", "trading", [4, 3, "R"], "b_shack"], "inn", ["the Cracked Bell inn", "inn", [2, 3, null], "b_brick"], "healer", ["the House of Mending", "healer", [2, 2, "L"], "b_hut"], "stable", ["the lizard pens", "stable", [2, 2, "R"], "b_hut"]]), "decor", [["wreck", 8], ["wreck2", 4], ["lamp", 8], ["bush", 6]], "danger", ["rat", "dog", "raider"], "folk", 14, "hostiles", 2, "districts", [[[53, 0, 63, 47], "the Delaware"], [[20, 20, 43, 39], "the Free Hold"], [[0, 0, 19, 19], "the Parkway"], [[20, 0, 52, 19], "Center City"]], "intro", "The Free Hold: a few blocks of the old city cleared of rubble, gardens in the parks, smoke from honest chimneys."]), "newyork", $d(["name", "New York", "short", "the Drowned City", "looks", ["b_glass", "b_concrete", "b_brick", "b_vines"], "tune", "ruins", "water", [[55, 0, 63, 47], [0, 41, 63, 47]], "bridges", [["x", 27]], "parks", [[1, 1], [2, 1]], "squares", [[3, 3]], "gardens", [], "landmarks", [["empire", 29, 11, "the Spire", "The tallest of the old towers, broken off a third of the way down. Ape-men drum on its upper floors; a great hole at its foot leads up inside."], ["chrysler", 37, 11, "the Steel Needle", "A tower crowned with steel sunbursts, its needle snapped and hanging. Eagles nest in the gargoyles."], ["liberty", 9, 42, "the Drowned Lady", "A green giantess standing in the harbor, her head fallen at her feet and her torch arm gone. Fishermen leave her offerings."], ["brooklyn", 56, 30, "the Broken Bridge", "Two stone towers and a web of cables over the river. The middle of the roadway fell long ago."]], "fixed", [["hole", 30, 18]], "lair_door", [30, 18], "sites", $d(["camp", ["the Tinkers' Camp", "camp", [1, 3, null], "b_shack"], "pen", ["a slave pen", "pen", [5, 2, null], "b_concrete"]]), "decor", [["wreck", 12], ["wreck2", 8], ["bus", 4], ["rubble", 12], ["lamp", 6], ["hydrant", 4]], "danger", ["rat", "raider", "slinger", "apeman", "dog"], "folk", 6, "hostiles", 8, "districts", [[[55, 0, 63, 40], "the East River"], [[0, 41, 63, 47], "the harbor"], [[20, 4, 50, 26], "Midtown"], [[0, 0, 19, 40], "the West Side"]], "intro", "New York: canyons of drowned glass, the streets turned to rivers of weeds, and drums high in the broken towers."]), "boston", $d(["name", "Boston", "short", "the City of Bells", "looks", ["b_brick", "b_stone", "b_vines"], "tune", "ruins", "water", [[52, 0, 63, 47]], "bridges", [], "parks", [[1, 1], [1, 2]], "squares", [[4, 3]], "gardens", [], "landmarks", [["oldnorth", 37, 5, "the Old North steeple", "A narrow white steeple on a brick church. The Bell-ringers hang lanterns in it when the Gearwitch's machines walk."], ["bunkerhill", 8, 12, "the Granite Needle", "A plain granite obelisk on a hill of grass, older than the Breaking and not much worse for it."], ["statehouse", 21, 21, "the Gold Dome", "A brick statehouse under a dome that is still, somehow, gold. Beneath its steps the old trains ran, and something still makes them hum."], ["constitution", 54, 23, "the Iron Ship", "An ancient wooden warship, fast aground and listing, masts snapped. Gulls own her now."]], "fixed", [["hole", 23, 26]], "lair_door", [23, 26], "sites", $d(["camp", ["the Bell-ringers' hall", "camp", [3, 0, null], "b_brick"], "trader", ["Fen's junk shop", "shop", [1, 3, null], "b_shack"]]), "decor", [["wreck", 10], ["wreck2", 6], ["rubble", 10], ["lamp", 6], ["tree_dead", 6]], "danger", ["rat", "gearling", "raider", "ghoul"], "folk", 6, "hostiles", 7, "districts", [[[52, 0, 63, 47], "the harbor"], [[0, 4, 18, 26], "the Common"], [[19, 0, 51, 19], "the North End"], [[19, 20, 51, 47], "Beacon Hill"]], "intro", "Boston: narrow brick lanes, bells in every steeple, and the ticking of machines under the streets."]), "baltimore", $d(["name", "Baltimore", "short", "the Crab Coast", "looks", ["b_brick", "b_concrete", "b_vines"], "tune", "ruins", "water", [[36, 30, 63, 47], [52, 22, 63, 29]], "bridges", [], "parks", [[0, 0]], "squares", [[2, 0]], "gardens", [], "landmarks", [["fort", 12, 36, "the Star Fort", "A five-pointed brick fort on the point, with a tattered flag still flying. The Crab Baron's claws click in its casemates."], ["washcolumn", 23, 5, "the White Column", "A tall white column with a little bronze general on top, looking north, as if expecting help."], ["bromo", 13, 12, "the Clock Tower", "A brick clock tower with letters on its faces that no one can make sense of. The clock says ten past four, always."], ["domino", 44, 23, "the Red Letters", "Enormous red letters on a steel frame above the harbor. The fishers say they were the name of a god of sweetness."]], "fixed", [["hole", 15, 41]], "lair_door", [15, 41], "sites", $d(["camp", ["the fishers' camp", "camp", [3, 2, null], "b_hut"], "trader", ["the bait shop", "shop", [2, 3, null], "b_shack"], "pen", ["a slave pen", "pen", [4, 1, null], "b_concrete"]]), "decor", [["wreck", 8], ["wreck2", 6], ["rubble", 8], ["lamp", 6], ["bush", 6]], "danger", ["rat", "raider", "crab", "slinger"], "folk", 6, "hostiles", 7, "districts", [[[36, 28, 63, 47], "the harbor"], [[0, 28, 35, 47], "the Point"], [[0, 0, 35, 27], "Mount Vernon"], [[36, 0, 63, 27], "the Docks"]], "intro", "Baltimore: a harbor full of wrecks, crab shells piled like snowdrifts, and the stink of the Baron's tide."]), "washington", $d(["name", "Washington", "short", "the Gilded City", "looks", ["b_white", "b_stone", "b_vines", "b_gold"], "tune", "lair", "water", [[13, 29, 25, 31]], "bridges", [], "parks", [[1, 2], [3, 2], [2, 4]], "squares", [[4, 2]], "gardens", [], "landmarks", [["capitol", 45, 20, "the Shattered Dome", "The great white dome, split by a crack you could ride a lizard through. Gold leaf glitters along every edge. Malgorath sits beneath it."], ["washmon", 13, 20, "the Broken Needle", "A white obelisk taller than anything for miles, its tip lying in the grass at its foot."], ["lincoln", 4, 21, "the Seated Giant's temple", "A temple of columns, its roof fallen in. Inside, a stone giant sits in a chair and looks very tired."], ["whitehouse", 21, 5, "the White House", "A white mansion with a curved porch of columns, gutted by fire. Gilded guards drill on its lawn."]], "fixed", [["ward", 48, 25]], "lair_door", [48, 25], "sites", $d(["rebels", ["a hidden cellar", "rebels", [1, 3, null], "b_shack"], "pen", ["the great slave pen", "pen", [4, 3, null], "b_concrete"]]), "decor", [["wreck", 6], ["rubble", 10], ["lamp", 8], ["tree_dead", 6]], "danger", ["gilded", "gunner", "dog", "ghoul"], "folk", 3, "hostiles", 8, "districts", [[[40, 12, 63, 35], "Capitol Hill"], [[0, 12, 39, 35], "the Mall"], [[0, 0, 63, 11], "the old avenues"], [[0, 36, 63, 47], "the river wards"]], "intro", "Washington: white stone everywhere, gold on every broken edge, and guards in gilded masks on every corner."])]);
  $M.CITIES = CITIES;
  ARRIVE = [1, $get(STREET_Y, 2)];
  $M.ARRIVE = ARRIVE;
  district = (cid, x, y) => {
    let x0, y0, x1, y1, name;
    for (const $277 of $get($get(CITIES, cid), "districts")) {
      const $278 = $u($277);
      const $279 = $u($278[0]);
      x0 = $279[0];
      y0 = $279[1];
      x1 = $279[2];
      y1 = $279[3];
      name = $278[1];
      if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
        return name;
      }
    }
    return $get($get(CITIES, cid), "name");
  };
  $M.district = district;
  make_city = (world, cid, flags) => {
    let spec, rng, W, H, looks, look_at, g, y, x, skip, i, j, area, r, kind, v, used, name, lx, ly, label, desc, tile, sid, bi, bj, half, look, rings, doorsteps, n, k, x0, y0, x1, y1, cells, w, h, door, _, west_look, east_look, fallen, t, mid, ring;
    spec = $get(CITIES, cid);
    rng = random.Random(("ruin-city:" + cid));
    { const $280 = CITY_W, $281 = CITY_H;
      W = $280;
      H = $281;
    }
    looks = $get(spec, "looks");
    look_at = (x, y = 0) => {
      let pick;
      pick = random.Random($fmt("%s:%d:%d", [cid, Math.floor(x / 3), Math.floor(y / 2)]));
      return pick.choice(looks);
    };
    g = (() => {
      const $r = [];
      let y;
      for (let $283 = 0, $283e = H; $283 < $283e; $283 += 1) {
        y = $283;
        $r.push((() => {
          const $r = [];
          let x;
          for (let $285 = 0, $285e = W; $285 < $285e; $285 += 1) {
            x = $285;
            $r.push(look_at(x, y));
          }
          return $r;
        })());
      }
      return $r;
    })();
    for (const $286 of STREET_Y) {
      y = $286;
      for (let $287 = $get(STREET_X, 0), $287e = ($get(STREET_X, -1) + 1); $287 < $287e; $287 += 1) {
        x = $287;
        $set($get(g, y), x, "road");
      }
    }
    for (const $288 of STREET_X) {
      x = $288;
      for (let $289 = $get(STREET_Y, 0), $289e = ($get(STREET_Y, -1) + 1); $289 < $289e; $289 += 1) {
        y = $289;
        $set($get(g, y), x, "road");
      }
    }
    for (let $290 = 0, $290e = W; $290 < $290e; $290 += 1) {
      x = $290;
      $set($get(g, $get(STREET_Y, 2)), x, "road");
    }
    for (let $291 = 0, $291e = H; $291 < $291e; $291 += 1) {
      y = $291;
      $set($get(g, y), $get(STREET_X, 3), "road");
    }
    skip = $bits("|", $bits("|", new $S($get(spec, "parks")), new $S($get(spec, "squares"))), new $S($get(spec, "gardens")));
    for (let $292 = 0, $292e = 7; $292 < $292e; $292 += 1) {
      i = $292;
      for (let $293 = 0, $293e = 5; $293 < $293e; $293 += 1) {
        j = $293;
        {
          const $294 = block_rect(i, j);
          const $295 = $u($294);
          x0 = $295[0];
          y0 = $295[1];
          x1 = $295[2];
          y1 = $295[3];
        }
        { const $296 = look_at(x0, y0), $297 = look_at(x1, (y1 + 3));
          west_look = $296;
          east_look = $297;
        }
        fallen = (!$in([i, j], skip) && (rng.random() < 0.18));
        for (let $298 = y0, $298e = (y1 + 1); $298 < $298e; $298 += 1) {
          y = $298;
          for (let $299 = x0, $299e = (x1 + 1); $299 < $299e; $299 += 1) {
            x = $299;
            ring = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
            if (($T(ring) || $in([i, j], skip))) {
              $set($get(g, y), x, "pave");
            } else if ($T(fallen)) {
              $set($get(g, y), x, rng.choice(["rubble", "weeds", "weeds", "debris", "tree"]));
            } else {
              $set($get(g, y), x, ((x < (x0 + 3)) ? west_look : east_look));
            }
          }
        }
      }
    }
    for (const $300 of $get(spec, "parks")) {
      const $301 = $u($300);
      i = $301[0];
      j = $301[1];
      {
        const $302 = block_rect(i, j);
        const $303 = $u($302);
        x0 = $303[0];
        y0 = $303[1];
        x1 = $303[2];
        y1 = $303[3];
      }
      for (let $304 = y0, $304e = (y1 + 1); $304 < $304e; $304 += 1) {
        y = $304;
        for (let $305 = x0, $305e = (x1 + 1); $305 < $305e; $305 += 1) {
          x = $305;
          mid = ((x === Math.floor($add(x0, x1) / 2)) || (y === Math.floor($add(y0, y1) / 2)));
          $set($get(g, y), x, ($T(mid) ? "path" : rng.choice(["tree", "tree", "weeds", "grass", "bush"])));
        }
      }
    }
    for (const $306 of $get(spec, "squares")) {
      const $307 = $u($306);
      i = $307[0];
      j = $307[1];
      for (const $308 of rect_cells(block_rect(i, j))) {
        const $309 = $u($308);
        x = $309[0];
        y = $309[1];
        $set($get(g, y), x, "square");
      }
    }
    for (const $310 of $get(spec, "gardens")) {
      const $311 = $u($310);
      i = $311[0];
      j = $311[1];
      for (const $312 of rect_cells(block_rect(i, j))) {
        const $313 = $u($312);
        x = $313[0];
        y = $313[1];
        $set($get(g, y), x, ($T($mod($add(x, y), 5)) ? "garden" : "path"));
      }
    }
    for (let $314 = 0, $314e = H; $314 < $314e; $314 += 1) {
      y = $314;
      for (let $315 = 0, $315e = W; $315 < $315e; $315 += 1) {
        x = $315;
        t = $get($get(g, y), x);
        r = rng.random();
        if ((t === "road")) {
          $set($get(g, y), x, ((r < 0.25) ? "cracked" : ((r < 0.3) ? "weeds" : (((r < 0.31) && !$in(x, [$get(STREET_X, 3), 0, (W - 1)]) && !$eq(y, $get(STREET_Y, 2))) ? "tree" : "road"))));
        } else if ((t === "pave")) {
          $set($get(g, y), x, ((r < 0.12) ? "weeds" : "pave"));
        }
      }
    }
    area = $K(Area, null, ["city", ["city", cid], g, $get(spec, "name")], {edge: "weeds"});
    area.city = cid;
    for (const $316 of $get(spec, "water")) {
      r = $316;
      for (const $317 of rect_cells(r)) {
        const $318 = $u($317);
        x = $318[0];
        y = $318[1];
        $set($get(g, y), x, "water");
      }
    }
    for (const $319 of $get(spec, "bridges")) {
      const $320 = $u($319);
      kind = $320[0];
      v = $320[1];
      cells = ((kind === "cells") ? v : ((kind === "x") ? (() => {
        const $r = [];
        let y;
        for (let $322 = 0, $322e = H; $322 < $322e; $322 += 1) {
          y = $322;
          $r.push([v, y]);
        }
        return $r;
      })() : (() => {
        const $r = [];
        let x;
        for (let $324 = 0, $324e = W; $324 < $324e; $324 += 1) {
          x = $324;
          $r.push([x, v]);
        }
        return $r;
      })()));
      for (const $325 of cells) {
        const $326 = $u($325);
        x = $326[0];
        y = $326[1];
        if (($get($get(g, y), x) === "water")) {
          $set($get(g, y), x, "bridge");
        }
      }
    }
    for (let $327 = 0, $327e = H; $327 < $327e; $327 += 1) {
      y = $327;
      for (let $328 = 0, $328e = W; $328 < $328e; $328 += 1) {
        x = $328;
        if (($in($get($get(g, y), x), ["pave", "road", "cracked", "weeds", "grass", "path", "square"]) && (($329) => {
          let dx, dy;
          for (const $330 of $329) {
            const $331 = $u($330);
            dx = $331[0];
            dy = $331[1];
            if (((($332) => (0 <= $332) && ($332 < W))($add(x, dx)) && (($333) => (0 <= $333) && ($333 < H))($add(y, dy)) && ($get($get(g, $add(y, dy)), $add(x, dx)) === "water"))) return true;
          }
          return false;
        })(DIRS))) {
          $set($get(g, y), x, "quay");
        }
      }
    }
    used = new $S();
    area.landmark = $d([]);
    for (const $334 of $get(spec, "landmarks")) {
      const $335 = $u($334);
      name = $335[0];
      lx = $335[1];
      ly = $335[2];
      label = $335[3];
      desc = $335[4];
      {
        const $336 = $slice($get(LANDMARKS, name), null, 2);
        const $337 = $u($336);
        w = $337[0];
        h = $337[1];
      }
      for (let $338 = 0, $338e = w; $338 < $338e; $338 += 1) {
        i = $338;
        for (let $339 = 0, $339e = h; $339 < $339e; $339 += 1) {
          j = $339;
          if ($T(area.inside($add(lx, i), $add(ly, j)))) {
            $set($get(g, $add(ly, j)), $add(lx, i), landmark_tile(name, i, j));
            $set(area.landmark, [$add(lx, i), $add(ly, j)], [label, desc]);
            used.add([$add(lx, i), $add(ly, j)]);
          }
        }
      }
      $set(area.labels, [(lx + Math.floor(w / 2)), ($add(ly, h) - 1)], label);
    }
    for (const $340 of spec.get("fixed", [])) {
      const $341 = $u($340);
      tile = $341[0];
      x = $341[1];
      y = $341[2];
      $set($get(g, y), x, tile);
      used.add([x, y]);
    }
    if ($T(spec.get("lair_door"))) {
      {
        const $342 = $get(spec, "lair_door");
        const $343 = $u($342);
        x = $343[0];
        y = $343[1];
      }
      $set(area.links, [x, y], ["lair", cid]);
      $set(area.labels, [x, y], $get(LAIRS, cid).name);
    }
    for (const $344 of $get(spec, "sites").items()) {
      const $345 = $u($344);
      sid = $345[0];
      const $346 = $u($345[1]);
      name = $346[0];
      kind = $346[1];
      const $347 = $u($346[2]);
      bi = $347[0];
      bj = $347[1];
      half = $347[2];
      look = $346[3];
      {
        const $348 = site_rect(bi, bj, half);
        const $349 = $u($348);
        x0 = $349[0];
        y0 = $349[1];
        x1 = $349[2];
        y1 = $349[3];
      }
      for (let $350 = y0, $350e = (y1 + 1); $350 < $350e; $350 += 1) {
        y = $350;
        for (let $351 = x0, $351e = (x1 + 1); $351 < $351e; $351 += 1) {
          x = $351;
          $set($get(g, y), x, look);
          used.add([x, y]);
        }
      }
      door = [Math.floor(($add(x0, x1) + 1) / 2), y1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ["bld", cid, sid]);
      $set(area.labels, door, name);
      used.add([$get(door, 0), ($get(door, 1) + 1)]);
      $set($get(g, ($get(door, 1) + 1)), $get(door, 0), "pave");
    }
    rings = [];
    for (let $352 = 0, $352e = 7; $352 < $352e; $352 += 1) {
      i = $352;
      for (let $353 = 0, $353e = 5; $353 < $353e; $353 += 1) {
        j = $353;
        for (const $354 of rect_cells(block_rect(i, j))) {
          const $355 = $u($354);
          x = $355[0];
          y = $355[1];
          {
            const $356 = block_rect(i, j);
            const $357 = $u($356);
            x0 = $357[0];
            y0 = $357[1];
            x1 = $357[2];
            y1 = $357[3];
          }
          if ((($in(x, [x0, x1]) || $in(y, [y0, y1])) && $in($get($get(g, y), x), ["pave", "weeds"]) && !$in([x, y], used))) {
            $n.append(rings, [x, y]);
          }
        }
      }
    }
    for (const $358 of STREET_Y) {
      y = $358;
      for (let $359 = 0, $359e = W; $359 < $359e; $359 += 1) {
        x = $359;
        if (($in($get($get(g, y), x), ["road", "cracked"]) && !$eq(x, $get(STREET_X, 3)) && !$eq(y, $get(STREET_Y, 2)) && !$in([x, y], used))) {
          $n.append(rings, [x, y]);
        }
      }
    }
    doorsteps = (($360) => {
      const $r = new $S();
      let x, y, dx, dy;
      for (const $361 of $360) {
        const $362 = $u($361);
        x = $362[0];
        y = $362[1];
        for (const $363 of DIRS) {
          const $364 = $u($363);
          dx = $364[0];
          dy = $364[1];
          $r.add([$add(x, dx), $add(y, dy)]);
        }
      }
      return $r;
    })(area.links);
    rings = (($365) => {
      const $r = [];
      let c;
      for (const $366 of $365) {
        c = $366;
        if (!(!$in(c, doorsteps))) continue;
        $r.push(c);
      }
      return $r;
    })(rings);
    rng.shuffle(rings);
    for (const $367 of $get(spec, "decor")) {
      const $368 = $u($367);
      tile = $368[0];
      n = $368[1];
      for (let $369 = 0, $369e = n; $369 < $369e; $369 += 1) {
        _ = $369;
        if ($T(rings)) {
          {
            const $370 = $n.pop(rings);
            const $371 = $u($370);
            x = $371[0];
            y = $371[1];
          }
          $set($get(g, y), x, tile);
          $set(area.decor, [x, y], tile);
        }
      }
    }
    {
      const $372 = ARRIVE;
      const $373 = $u($372);
      x = $373[0];
      y = $373[1];
    }
    for (let $374 = 0, $374e = 4; $374 < $374e; $374 += 1) {
      k = $374;
      $set($get(g, y), (x + k), "road");
    }
    area.start = ARRIVE;
    return area;
  };
  $M.make_city = make_city;
  door_step = (area, link) => {
    let pos, l;
    for (const $375 of area.links.items()) {
      const $376 = $u($375);
      pos = $376[0];
      l = $376[1];
      if ($eq(l, link)) {
        return [$get(pos, 0), ($get(pos, 1) + 1)];
      }
    }
    return null;
  };
  $M.door_step = door_step;
  ROOMS = $d(["hall", ["plank", ["bbbbbbbbbbbbbbbbb", "bSSSS.RRRRR.SSSSb", "b......R1R......b", "b...T..RRR..T.2.b", "b......RRR......b", "bP..T.......T..Pb", "b...............b", "bbbbbbbb+bbbbbbbb"], $d(["1", "elder", "2", "lorekeeper"])], "smithy", ["dirt", ["bbbbbbbbb", "bFF..BB.b", "b...1...b", "b.A.....b", "bCCCCC..b", "b.......b", "bbbb+bbbb"], $d(["1", "smith"])], "trading", ["plank", ["WWWWWWWWW", "WSSSSSSSW", "W...1...W", "WCCCCCC.W", "WB.....BW", "W.......W", "WWWW+WWWW"], $d(["1", "trader"])], "shop", ["plank", ["WWWWWWWWW", "WSSBBSSSW", "W...1...W", "WCCCCCC.W", "WX......W", "WWWW+WWWW"], $d(["1", "trader"])], "inn", ["plank", ["bbbbbbbbbbbbbbb", "bE.bE.bE.bE.bEb", "b..b..b..b..b.b", "bb.bb.bb.bb.b.b", "b.............b", "bBCCCCC..T.T..b", "b...1.....2.3.b", "bbbbbbb+bbbbbbb"], $d(["1", "innkeep", "2", "guest", "3", "bard"])], "healer", ["dirt", ["WWWWWWWWW", "WE.E.E.PW", "W.......W", "W..1..U.W", "WP......W", "WWWW+WWWW"], $d(["1", "healer"])], "stable", ["dirt", ["WWWWWWWWWWW", "WI.I.I.I.IW", "W.........W", "W...1.....W", "WB.......BW", "WWWWW+WWWWW"], $d(["1", "stablehand"])], "camp", ["dirt", ["bbbbbbbbbbbbb", "bE.E.E.SSSS.b", "b...........b", "b.T..1...2..b", "b...........b", "bBB..3....P.b", "bbbbbb+bbbbbb"], $d(["1", "leader", "2", "trader", "3", "camper"])], "pen", ["dirt", ["WWWWWWWWWWWWW", "W1.I2.I3.I4.W", "W..I..I..I..W", "WIIIIIIIIII.W", "W....5......W", "W.B......6..W", "WWWWWW+WWWWWW"], $d(["1", "captive", "2", "captive", "3", "captive", "4", "captive", "5", "slaver", "6", "slaver2"])], "rebels", ["dirt", ["WWWWWWWWWWW", "WSSXX.XXE.W", "W.........W", "W..T.1....W", "WB.....2..W", "WWWWW+WWWWW"], $d(["1", "rebel", "2", "camper"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "b", "wall_brick", "C", "counter", "T", "table", "E", "bed", "S", "shelf", "F", "forge", "A", "anvil", "B", "barrel", "I", "bars", "U", "cauldron", "P", "plant", "R", "rug", "X", "crate", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  make_interior = (world, cid, sid, flags) => {
    let name, kind, _, floor, rows, cast, g, spots, y, row, area, freed, role, x, line, ch, t, m;
    {
      const $377 = $get($get($get(CITIES, cid), "sites"), sid);
      const $378 = $u($377);
      name = $378[0];
      kind = $378[1];
      _ = $378[2];
      _ = $378[3];
    }
    {
      const $379 = $get(ROOMS, kind);
      const $380 = $u($379);
      floor = $380[0];
      rows = $380[1];
      cast = $380[2];
    }
    { const $381 = [], $382 = [];
      g = $381;
      spots = $382;
    }
    { let $383n = 0; for (const $383 of rows) {
      y = $383n++;
      row = $383;
      line = [];
      { let $384n = 0; for (const $384 of row) {
        x = $384n++;
        ch = $384;
        if ($n.isdigit(ch)) {
          $n.append(spots, [$get(cast, ch), x, y]);
          $n.append(line, (((ch !== "1") || (kind !== "pen")) ? floor : floor));
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    area = Area("inside", ["bld", cid, sid], g, name);
    area.site = sid;
    area.kind_of = kind;
    area.city = cid;
    { let $385n = 0; for (const $385 of g) {
      y = $385n++;
      row = $385;
      { let $386n = 0; for (const $386 of row) {
        x = $386n++;
        t = $386;
        if ((t === "exit")) {
          area.start = [x, (y - 1)];
        } else if (((t === "crate") && !$in($fmt("loot:%s:%s:%d:%d", [cid, sid, x, y]), flags))) {
          area.loot.add([x, y]);
        }
      } }
    } }
    freed = $in(("freed:" + cid), flags);
    for (const $387 of spots) {
      const $388 = $u($387);
      role = $388[0];
      x = $388[1];
      y = $388[2];
      if ((kind === "pen")) {
        if ($n.startswith(role, "slaver")) {
          if ($in(("pen_won:" + cid), flags)) {
            continue;
          }
          m = make_monster("slaver", x, y);
          m.aware = false;
          $n.append(area.mobs, m);
          continue;
        }
        if ($T(freed)) {
          continue;
        }
      }
      $n.append(area.mobs, make_person(world, cid, role, x, y));
    }
    return area;
  };
  $M.make_interior = make_interior;
  FIRST = $d(["M", ["Ash", "Brick", "Cole", "Dex", "Fenn", "Gage", "Hob", "Jory", "Kel", "Lark", "Moss", "Nash", "Orrin", "Pike", "Quill", "Rook", "Slate", "Tam", "Vance", "Wick", "Yarrow", "Zeb"], "F", ["Ada", "Bryn", "Cass", "Della", "Esme", "Fallow", "Greer", "Hazel", "Ivy", "Juno", "Kestrel", "Lyra", "Marigold", "Nell", "Oriel", "Pell", "Rue", "Sable", "Tansy", "Vesper", "Wren", "Zinnia"]]);
  $M.FIRST = FIRST;
  EPITHETS = ["the Bold", "Stonefist", "of the Long Road", "Ironjaw", "Ashwalker", "the Unbroken", "Redhand", "Moonborn", "Rustbane", "Lightfoot", "the Grim", "Thornheart", "the Free", "Skullsplitter", "Wolfsister", "of the Bell"];
  $M.EPITHETS = EPITHETS;
  hero_name = (rng, sex) => {
    return $fmt("%s %s", [rng.choice($get(FIRST, sex)), rng.choice(EPITHETS)]);
  };
  $M.hero_name = hero_name;
  FIXED = $d([["phila", "elder"], ["elder", "Elder Hesper Vane", "the Elder of the Free Hold", "Child. Sit, if you've the time. You haven't."], ["phila", "lorekeeper"], ["lorekeeper", "Old Ambrose", "the lorekeeper", "Ah! A visitor who can read? No? Pity."], ["phila", "smith"], ["smith", "Hollis", "the smith", "Mind the forge. What'll it be?"], ["phila", "trader"], ["trader", "Rudi Salt", "the trader", "Everything's for sale, friend. Even me, nearly."], ["phila", "innkeep"], ["innkeep", "Big Tobiah", "the innkeeper", "Welcome to the Cracked Bell! Mind the crack."], ["phila", "guest"], ["survivor3", "Gus", "a caravan guard", "Long road. Longer every year."], ["phila", "bard"], ["survivor4", "Lilt", "a wandering singer", "Got a coin for a song? Got a song for a coin?"], ["phila", "healer"], ["healer", "Sister Moss", "the healer", "Hurt? Sit. Bleed on the floor, not the beds."], ["phila", "stablehand"], ["stablehand", "Wren", "the lizard-keeper", "Careful, they nip. That one bites."], ["newyork", "leader"], ["leader", "Jax Rivera", "the chief of the Tinkers", "Free folk? Then you're welcome at our fire."], ["newyork", "trader"], ["trader", "Old Mo", "the Tinkers' trader", "Got bits, bolts and bullets. Some of each."], ["newyork", "camper"], ["survivor", "Pip", "a tinker", "Shh. Listen. The drums are louder today."], ["boston", "leader"], ["leader_f", "Mother Coggins", "the chief of the Bell-ringers", "The bells told me you'd come. Well, a bell."], ["boston", "trader"], ["trader", "Fen", "the junk-trader", "If it's broken, I've got it."], ["boston", "camper"], ["survivor2", "Tilly", "a bell-ringer", "Don't walk where the rails hum."], ["baltimore", "leader"], ["fisher", "Bosun Pike", "the chief of the fishers", "Mind the shells. They cut."], ["baltimore", "trader"], ["trader", "Clam Annie", "the bait-seller", "Bait, line, knives. And crab. Always crab."], ["baltimore", "camper"], ["survivor3", "Old Dunk", "a fisher", "The tide's red again. Baron's doing."], ["washington", "rebel"], ["rebel", "Nyla Stone", "the captain of the rebels", "Get in, and shut that before they see."], ["washington", "camper"], ["survivor", "Tuck", "a rebel", "Every guard in this city wants us dead."]]);
  $M.FIXED = FIXED;
  ROLE_TALK = $d(["elder", $d(["job", "I keep the Hold. Feed it, mend it, take in whoever escapes the king's slave PENS, and pray the SORCERER doesn't notice us. He has noticed us.", "sorcerer", "MALGORATH the Gilded. He sits under the SHATTERED DOME in Washington and calls himself king of everything he can see. He sees far.", "malgorath", "When the RED SHARD rises full, on the night of the twenty-first day, he will use its light to put a collar on every mind from the mountains to the sea. Ours too.", "red shard", "The red piece of the broken Moon. You can see it at night, low in the south, a little bigger every evening. Twenty-one days.", "shattered dome", "His palace. Its door is sealed by a MOON WARD no blade can cut.", "moon ward", "A ward of moonlight, keyed to three MOONSTONES. He gave the stones to his three WARLORDS to keep, so that no one of them can betray him.", "moonstones", "Bring me all three and you can walk through his ward. Then the rest is up to your sword.", "warlords", "Gorrak the APE-KING holds New York, Iron Mabel the GEARWITCH holds Boston, and the CRAB BARON holds Baltimore. Each keeps a stone in his lair.", "ape-king", "Up the Spire in NEW YORK, with his drums and his apes. A day's walk north-east, up the old highway.", "gearwitch", "Under the Gold Dome in BOSTON, in the old train tunnels. A day and more beyond New York, up the coast.", "crab baron", "In the Star Fort at BALTIMORE, a day south-west, on the bay. Washington is most of a day further on.", "pens", "Slave PENS in every city he owns. Break them open, send the people here, and I'll see you rewarded. Three pens freed would put heart in everyone.", "news", "The Red Shard's brighter tonight. Everyone's pretending not to look."]), "lorekeeper", $d(["job", "I keep the BOOKS, what's left. And the stories of the BREAKING.", "books", "Old-world books! Mostly about money. They had a great deal of money, and then they didn't.", "breaking", "The night the Moon broke. A wandering star struck it, they say, and the pieces have hung there ever since, and some fell, and brought SORCERY down with them.", "sorcery", "Moonstone dust in the blood. Most it kills; some it makes into sorcerers. Most sorcerers it makes into tyrants. Hah!", "liberty bell", "Cracked before the Breaking, and cracked still. It rang for freedom once. It does again.", "news", "A raptor came through yesterday, trading old radios for eggs. Clever creatures. Rude, mind."]), "smith", $d(["job", "I make WEAPONS and ARMOR. Want any? Ask to TRADE.", "weapons", "Swords, axes, spears, a greatsword if you've the arms for it.", "armor", "Hide, scrap mail, and a set of RIOT ARMOR I dug out of a cellar. Heavy. Only a barbarian could wear it and fight.", "riot armor", "Old-world. Says POLICE on the back. Whatever that meant.", "news", "Iron's dear. The Gearwitch takes every scrap she can find."]), "trader", $d(["job", "I trade. Food, TORCHES, arrows, salve. Say TRADE.", "torches", "You'll want light in the lairs. Dark as a sorcerer's heart down there.", "news", "Caravans from the south stopped coming. Gilded guards on every road."]), "innkeep", $d(["job", "Beds, beer, and gossip, in that order. A bed's a few coins. Ask to SLEEP.", "news", "Fella came in last night swore he saw the Ape-King's drummers marching south. Then he had another beer and saw a dragon."]), "guest", $d(["job", "I guard caravans. When there are caravans.", "news", "Road to Baltimore's swarming with raiders. Road to New York's swarming with worse.", "road", "Two days to New York, two to Baltimore. Buy a LIZARD and it's half that."]), "bard", $d(["job", "I sing the old songs. And some new ones about whoever pays.", "news", "There's a song about the CRACKED BELL. Want to hear it? No? Wise."]), "healer", $d(["job", "I mend the hurt. Ask me to HEAL you: it costs what you can pay. SALVE too, to carry.", "news", "More broken bones every week. The roads are bad."]), "stablehand", $d(["job", "I keep the riding LIZARDS. Buy one and the roads go twice as fast.", "lizards", "Big striped brutes. They eat anything. Including saddles. Sixty coins and she's yours. Ask to TRADE.", "news", "Gilded guards bought six of my best last spring. Paid in gold. Didn't pay much."]), "leader", $d(["job", "I keep my people alive. That's the whole job."]), "camper", $d(["job", "Whatever needs doing. Mostly hiding."]), "rebel", $d(["job", "I fight the king, in his own city, under his nose.", "moon ward", "The ward on the Dome's steps. Bring the three MOONSTONES and walk into it; it'll open like a flower. Without them it'll burn you to cinders.", "malgorath", "He never leaves the Dome. Gilded guards, skull knights, ghosts in the halls. And his GOLDFIRE.", "goldfire", "Golden fire that burns through armor. Keep moving.", "pens", "The great PEN's south of the Mall. Hundreds in there. We can't break it alone.", "news", "Every night the Red Shard's a little brighter. The guards have started to sing."])]);
  $M.ROLE_TALK = ROLE_TALK;
  CITY_TALK = $d(["newyork", $d(["leader", $d(["spire", "The tall broken tower. GORRAK lives at the top with his apes and his DRUMS. The way in is the hole at its foot. Three floors up, he sits on a throne of girders.", "gorrak", "The Ape-King. Big as a house, strong as a crane. Wears his MOONSTONE in a crown of bottle tops. Don't let him corner you.", "drums", "When the drums go quiet, he's hungry. When they speed up, he's coming.", "pens", "There's a slave PEN on the east side. Raiders run it, sell to the king. We'd break it if we could.", "news", "War gorillas on the stairs of the Spire. Don't fight them where they've room to swing.", "job", "I keep the Tinkers fed, armed, and out of sight of GORRAK. Two out of three, most days."]), "trader", $d(["job", "Bits, bolts and bullets. Food and TORCHES too, and salve. Say TRADE.", "news", "Gorrak's apes raided the bolt market. Bolts are dear now. Bananas, oddly, are cheap."]), "camper", $d(["news", "Rats the size of dogs in the subways. Dogs the size of ponies in the streets.", "job", "I fix things. Clocks, radios, locks. Mostly I listen to the DRUMS and count the beats."])]), "boston", $d(["leader", $d(["gearwitch", "IRON MABEL. She was a woman once, they say, before she put herself in a machine. She lives under the Gold Dome in the old TUNNELS, building gearlings out of anything she can catch.", "tunnels", "The old train tunnels. The hole by the Gold Dome leads down. Three levels, and her workshop at the bottom. Her lightning goes right through armor.", "iron mabel", "She hates water and loves copper. Hit her hard and keep hitting.", "lightning", "Robots take it double. If you're a machine, stay out of her sight.", "news", "We hang lanterns in the Old North steeple when her machines come up to hunt.", "job", "I keep the bells rung and the ringers together. And out of the TUNNELS, which is harder."]), "trader", $d(["job", "Junk! Lovely junk. Food, TORCHES, arrows and salve as well. Say TRADE.", "news", "Copper's not for sale. Not to anyone. The Gearwitch has ears in every wall."]), "camper", $d(["news", "Sentry robots on the lower levels. They don't sleep, but they don't climb stairs either.", "job", "I ring the warning bell when the machines come up. My arms are enormous. Look."])]), "baltimore", $d(["leader", $d(["crab baron", "Half man, half crab, all bad temper. He holds the STAR FORT and the harbor, and takes a tithe of every catch. And of every child.", "star fort", "The brick fort on the point. There's a way into its casemates south of it. Three levels; he's at the bottom in a pool of red water.", "pens", "There's a slave PEN up past the Clock Tower. The Baron's slavers fill it every full moon.", "news", "Bog crocs in the lower tunnels. They swim faster than you run.", "job", "I keep the boats afloat and the Baron's tithe as small as I dare. Smaller every year. He's noticed."]), "trader", $d(["job", "Bait and blades. TORCHES and salve too, and crab. Say TRADE.", "news", "The crabs are walking inland. Never seen that before. Don't like it."]), "camper", $d(["news", "The Baron's claws can hold you fast. Cut your way out or wriggle.", "job", "Fish. Mend the nets. Fish again. Hide the catch from the Baron's men."])]), "washington", $d(["rebel", $d([]), "camper", $d(["news", "Skull knights in the Dome. Banish them, if you've a priest's tongue.", "job", "Run messages. Steal bread. Keep off the Mall in daylight."])])]);
  $M.CITY_TALK = CITY_TALK;
  TOWNS_TALK = $d(["phila", ["The Elder's in the Meeting Hall, east of the old Hall.", "Hollis can fix anything with an edge.", "Ring the bell when you free someone. That's the custom.", "Night's dangerous even here. Rats come in off the river.", "Sister Moss can mend a broken leg in an afternoon. Ow.", "Big Tobiah waters the beer. Everyone knows. Nobody says.", "A raptor tried to buy my goat last week. With a radio.", "They say Rudi Salt once sold a man his own boots.", "Three new families came in from the pens this month. Thin as rakes, but free.", "Lilt's been singing about you. Well, about someone with a sword. Could be you.", "The river's high. Good for the gardens, bad for the cellars.", "Somebody painted 'No Kings' on the old Hall again. Good.", "Ask Wren about the lizards, then ask again about the biting.", "Old Ambrose read me a book once. All about interest rates. I cried.", "The night watch saw lights to the south. Gilded lanterns, moving north.", "Don't eat the blue mushrooms. Or do, and tell me what happens."], "newyork", ["The drums never stop.", "Don't drink the river. Don't swim in it either.", "The Tinkers trade for any old-world gear you find.", "The apes took the bridge last spring. We take it back every autumn.", "Heard Gorrak can count to twenty now. Terrifying.", "There's a garden on the roof of the old library. Best beans in the city.", "Jax had a brother. The apes got him. Don't ask Jax."], "boston", ["Listen for the bells.", "The rails hum before a machine comes.", "Gearlings hate water. Rust, you see.", "The harbor's full of tea, they say. Old-world tea. Nobody's brave enough to drink it.", "Mother Coggins hasn't slept since the Breaking. Or so she tells us.", "A gearling took my cousin's kettle. Walked off with it. Bold as brass.", "Two lanterns in the steeple means run. One means walk quickly."], "baltimore", ["Mind the crabs.", "The Baron's tide is red today.", "Fish? Fish!", "The Baron eats off a plate made of a hubcap. Classy.", "Bosun Pike lost two fingers to a croc and kept the croc's teeth. Fair trade.", "Gulls steal anything shiny. Mind your rings.", "The Clock Tower stopped at a quarter to the Breaking. Never started again."], "washington", ["Keep your head down.", "Don't look at the guards' masks. They don't like it.", "Run.", "They're polishing the Dome. For the night of the Shard, they say.", "Nyla's lost more rebels this month than she's found."]]);
  $M.TOWNS_TALK = TOWNS_TALK;
  FOLK_JOBS = $d(["a survivor", ["Staying alive. You?", "I used to make shoes. Now I make do.", "Whatever keeps the rats off my children.", "Waiting for the rest of the Moon to fall, mostly.", "Breathing, eating when I can. Same as anyone."], "a forager", ["Dandelions, cattails, the odd sad apple. Whatever grows wild.", "Mushrooms, roots, eggs from the high nests. Don't ask what laid them.", "The parks are orchards now, if you know where to look.", "I bring back anything you can eat. Some days that's nothing."], "a scrapper", ["I pull copper out of the walls. Old-world wire's worth more than bread.", "Pipes, wire, tins with no labels. Every tin's a gamble.", "I take the old world apart a bolt at a time.", "Glass, nails, hinges. If it's nailed down I take the nails too."], "a gardener", ["Beans on the rooftops, squash in the bathtubs. We eat, mostly.", "I grow what the rats leave me.", "The soil's good where the old roads cracked open.", "Tomatoes. Don't laugh. A good tomato's worth a knife round here."], "a lookout", ["I watch the roads and shout if anything gilded comes down them.", "I sit up high and try not to fall asleep. Or off.", "I count raiders. Today's count is better than yesterday's.", "Eyes on the ruins, all day. I saw you coming an hour ago."], "a water-carrier", ["I haul water from the clean spring. Forty trips, some days.", "Everybody needs water and nobody wants to carry it. So I do.", "I boil it, I carry it, and I stop fools drinking from the river.", "Two buckets and a yoke. Don't knock me over."]]);
  $M.FOLK_JOBS = FOLK_JOBS;
  FOLK_GREETS = ["Hey.", "Who're you?", "Free folk?", "Hm?", "Keep your voice down.", "Oh! Thought you were a raider.", "Another stranger. Busy week.", "Well met, I suppose.", "If you're selling, I'm not buying.", "Make it quick, friend.", "Moon's up early. Don't stay out late.", "What now?"];
  $M.FOLK_GREETS = FOLK_GREETS;
  CITY_GREETS = $d(["phila", ["Welcome to the Hold.", "Rung the bell yet?"], "newyork", ["Hear the drums?", "Tinker or traveller?"], "boston", ["Shh. Was that a bell?", "Mind the rails."], "baltimore", ["Smell that? Low tide.", "Watch your fingers."], "washington", ["Quiet! The guards...", "You're not gilded. Good."]]);
  $M.CITY_GREETS = CITY_GREETS;
  FOLK_VIEWS = $d(["red shard", ["Don't look at it. My gran says it looks back.", "Brighter every night. I've stopped going out after dark.", "Pretty, isn't it? That's the worst part.", "Some say it'll fall. I'd rather it fell than rose."], "malgorath", ["Don't say his name so loud.", "Gold skin, they say. Gold eyes. Gold teeth, I bet.", "He took my brother for the pens. I'd like a word with him. Several.", "Kings come and go. This one's taking his time going."], "moonstones", ["Moonstones? I found a bit once. Sold it for a goat. Best goat I ever had.", "They hum, if you hold them close. So I hear.", "Leave the stones to the sorcerers. They're welcome to them."], "pens", ["I was in the pens, two winters. I don't talk about it.", "If you break a pen open, bring them here. We'll find room.", "Every city he owns has one. Every one."]]);
  $M.FOLK_VIEWS = FOLK_VIEWS;
  make_person = (world, cid, role, x, y) => {
    let rng, tile, name, title, greet, m, sex;
    rng = random.Random($fmt("%s:%s:%s:%d:%d", [$get(world, "seed"), cid, role, x, y]));
    if ((role === "captive")) {
      sex = rng.choice("MF");
      m = Mob(((sex === "M") ? "captive" : "captive_f"), rng.choice($get(FIRST, sex)), x, y);
      m.role = "captive";
      m.title = ("a chained " + ((sex === "M") ? "man" : "woman"));
      m.greet = rng.choice(["Please... the key's on the guard.", "Are you here to buy us?", "Water. Please."]);
      m.city = cid;
      return m;
    }
    {
      const $389 = $or(FIXED.get([cid, role]), () => $or(FIXED.get(["phila", role]), () => ["survivor", rng.choice($get(FIRST, "M")), "a survivor", "Hello."]));
      const $390 = $u($389);
      tile = $390[0];
      name = $390[1];
      title = $390[2];
      greet = $390[3];
    }
    m = Mob(tile, name, x, y);
    m.role = role;
    m.city = cid;
    m.title = title;
    m.greet = greet;
    m.talk = $dict(ROLE_TALK.get(role, $d([])));
    m.talk.update(CITY_TALK.get(cid, $d([])).get(role, $d([])));
    if ((role === "trader" || role === "smith" || role === "stablehand")) {
      m.shop = (((cid === "phila") || (role !== "trader")) ? role : "camp");
    }
    return m;
  };
  $M.make_person = make_person;
  make_folk = (world, cid, rng, i, x, y) => {
    let sex, tile, m, own, news, topic, views;
    sex = rng.choice("MF");
    tile = rng.choice((($391) => {
      const $r = [];
      let t;
      for (const $392 of $391) {
        t = $392;
        if (!($eq($in(t, WOMEN_TILES), (sex === "F")))) continue;
        $r.push(t);
      }
      return $r;
    })(TOWNSFOLK_TILES));
    m = Mob(tile, rng.choice($get(FIRST, sex)), x, y);
    m.city = cid;
    m.role = "folk";
    m.title = rng.choice(["a survivor", "a forager", "a scrapper", "a gardener", "a lookout", "a water-carrier"]);
    own = random.Random($fmt("%s:folk:%s:%d", [$get(world, "seed"), cid, i]));
    news = $b.list($get(TOWNS_TALK, cid));
    random.Random($fmt("%s:news:%s", [$get(world, "seed"), cid])).shuffle(news);
    m.greet = own.choice($add(FOLK_GREETS, CITY_GREETS.get(cid, [])));
    m.talk = $d(["news", $get(news, $mod(i, $b.len(news))), "job", own.choice(FOLK_JOBS.get(m.title, $get(FOLK_JOBS, "a survivor")))]);
    for (const $393 of FOLK_VIEWS.items()) {
      const $394 = $u($393);
      topic = $394[0];
      views = $394[1];
      $set(m.talk, topic, own.choice(views));
    }
    m.roam = $sub(CITY_GROUND, new $S(["bridge"]));
    m.home = [x, y];
    return m;
  };
  $M.make_folk = make_folk;
  Lair = namedtuple("Lair", "name theme levels monsters boss hazard loot lore");
  $M.Lair = Lair;
  LAIRS = $d(["newyork", Lair("the Spire", "tower", 3, ["rat", "apeman", "apearcher", "gorilla"], "apeking", "rubble_low", "scrap", ["Painted on a wall in red: GORRAK IS KING. GORRAK IS BIGGEST. GORRAK IS VERY SMART. (The last part is misspelled.)", "A note in a tinker's hand: 'Gorrak's gorillas can't turn in the narrow halls. Fight them in a doorway.'", "Bottle-top crowns on a shelf: practice ones, presumably."]), "boston", Lair("the Under-Tunnels", "tunnel", 3, ["rat", "gearling", "trash", "sentry"], "gearwitch", "pool", "scrap", ["A schematic chalked on a tile wall: a woman's outline, and gears where her heart should be.", "'GEARLINGS: copper hearts, tin heads, no brains. Make hundreds.' Her handwriting is very neat.", "A blueprint: THE IRON MABEL, MARK IV. Weak point: none. (Someone has added: 'pool water?')"]), "baltimore", Lair("the Casemates", "fort", 3, ["rat", "crab", "slaver", "croc"], "crabbaron", "pool", "crate", ["Shells piled waist high: crab, oyster, and some that aren't shells at all.", "A tally of the Baron's tithe: fish, crabs, children. The last column is the longest.", "A letter in gold ink: 'Keep the stone close, Baron. The Shard rises soon. -M.'"]), "washington", Lair("the Gilded Court", "gilded", 3, ["gilded", "gunner", "ghost", "skull"], "malgorath", "glyph", "crate", ["A gilded mask, cast aside. Inside it, scratched: 'I was a farmer.'", "Plans for the Red Night, in gold ink: a ring of glyphs, a throne at its center, the Shard's light gathered by mirrors.", "A diary page: 'It is lonely, being a god. No one can tell me I am wrong. I am never wrong. -M.'"])]);
  $M.LAIRS = LAIRS;
  flight_days = (frm, to) => {
    let dist, q, c, a, b, d, x, y;
    dist = $d([frm, 0]);
    q = [frm];
    while ($T(q)) {
      c = $n.pop(q, 0);
      for (const $395 of ROADS.items()) {
        const $396 = $u($395);
        const $397 = $u($396[0]);
        a = $397[0];
        b = $397[1];
        d = $396[1];
        for (const $398 of [[a, b], [b, a]]) {
          const $399 = $u($398);
          x = $399[0];
          y = $399[1];
          if (($eq(x, c) && (!$in(y, dist) || $lt($add($get(dist, c), d), $get(dist, y))))) {
            $set(dist, y, $add($get(dist, c), d));
            $n.append(q, y);
          }
        }
      }
    }
    return dist.get(to);
  };
  $M.flight_days = flight_days;
  generate_world = (seed) => {
    return $d(["seed", seed]);
  };
  $M.generate_world = generate_world;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $400 = kind, $401 = key, $402 = grid, $403 = name;
        self.kind = $400;
        self.key = $401;
        self.grid = $402;
        self.name = $403;
      }
      { const $404 = $b.len(grid), $405 = $b.len($get(grid, 0));
        self.h = $404;
        self.w = $405;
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
      self.landmark = $d([]);
      self.decor = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.down = null;
      self.site = null;
      self.city = null;
      self.kind_of = null;
      return null;
    }, ["kind", "key", "grid", "name", "edge", "dark"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $406 of self.mobs) {
        m = $406;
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
      { const $407 = tile, $408 = name, $409 = x, $410 = y;
        self.tile = $407;
        self.name = $408;
        self.x = $409;
        self.y = $410;
      }
      self.kind = null;
      self.hostile = false;
      self.hd = 0;
      {
        const $411 = 1;
        self.hp = $411;
        self.maxhp = $411;
      }
      self.stun = 0;
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.asleep = 0;
      self.held = 0;
      self.title = name;
      self.role = null;
      self.city = null;
      { const $412 = $d([]), $413 = "";
        self.talk = $412;
        self.greet = $413;
      }
      self.shop = null;
      self.roam = null;
      self.home = null;
      self.stone = null;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  make_monster = $f((kind, x, y, boss = false, rng = random) => {
    let e, mob;
    e = $get(ENEMIES, kind);
    mob = Mob(e.tile, e.name, x, y);
    mob.kind = kind;
    mob.hostile = true;
    mob.hd = e.hd;
    if ($in("mook", e.traits)) {
      mob.hp = 1;
    } else if ($T(boss)) {
      mob.hp = $mul(e.hd, 8);
    } else {
      mob.hp = $max2($mul(e.hd, 2), roll($fmt1("%dd8", e.hd), rng));
    }
    mob.maxhp = mob.hp;
    mob.boss = boss;
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, wall, floor, floor_word, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, x, y, n, g, rooms, want, _, end, centers, carve, r, a, b, ring, openings, ox, oy, kinds, kind, m, w, h, i, j, x0, y0, x1, y1, dx, dy, bx, by, boss, spots;
    info = $get(LAIRS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $414 = 44, $415 = 30;
      W = $414;
      H = $415;
    }
    last = $eq(level, info.levels);
    for (let $416 = 0, $416e = 400; $416 < $416e; $416 += 1) {
      attempt = $416;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(7, 9);
      for (let $417 = 0, $417e = 400; $417 < $417e; $417 += 1) {
        _ = $417;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $418 = rng.randint(4, 9), $419 = rng.randint(3, 6);
          w = $418;
          h = $419;
        }
        if (($T(last) && ($b.len(rooms) === (want - 1)))) {
          { const $420 = $max2(w, 8), $421 = $max2(h, 6);
            w = $420;
            h = $421;
          }
        }
        { const $422 = rng.randint(1, ((W - w) - 1)), $423 = rng.randint(1, ((H - h) - 1));
          x = $422;
          y = $423;
        }
        if ((($424) => {
          let r;
          for (const $425 of $424) {
            r = $425;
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
      end = $get(rooms, -1);
      centers = (($426) => {
        const $r = [];
        let r;
        for (const $427 of $426) {
          r = $427;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $428 = a, $429 = b;
          const $430 = $u($428);
          ax = $430[0];
          ay = $430[1];
          const $431 = $u($429);
          bx = $431[0];
          by = $431[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $433 = $min2(ax, bx), $433e = ($max2(ax, bx) + 1); $433 < $433e; $433 += 1) {
              x = $433;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $435 = $min2(ay, by), $435e = ($max2(ay, by) + 1); $435 < $435e; $435 += 1) {
              y = $435;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $437 = $min2(ay, by), $437e = ($max2(ay, by) + 1); $437 < $437e; $437 += 1) {
              y = $437;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $439 = $min2(ax, bx), $439e = ($max2(ax, bx) + 1); $439 < $439e; $439 += 1) {
              x = $439;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $440 of pts) {
          const $441 = $u($440);
          x = $441[0];
          y = $441[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $442 of rooms) {
        r = $442;
        for (let $443 = $get(r, 1), $443e = ($get(r, 3) + 1); $443 < $443e; $443 += 1) {
          y = $443;
          for (let $444 = $get(r, 0), $444e = ($get(r, 2) + 1); $444 < $444e; $444 += 1) {
            x = $444;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $445 of $b.zip(centers, $slice(centers, 1))) {
        const $446 = $u($445);
        a = $446[0];
        b = $446[1];
        carve(a, b);
      }
      for (let $447 = 0, $447e = 2; $447 < $447e; $447 += 1) {
        _ = $447;
        {
          const $448 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $449 = $u($448);
          i = $449[0];
          j = $449[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $451 = ($get(end, 0) - 1), $451e = ($get(end, 2) + 2); $451 < $451e; $451 += 1) {
          x = $451;
          for (let $452 = ($get(end, 1) - 1), $452e = ($get(end, 3) + 2); $452 < $452e; $452 += 1) {
            y = $452;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($453) => {
        const $r = [];
        let x, y;
        for (const $454 of $453) {
          const $455 = $u($454);
          x = $455[0];
          y = $455[1];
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
      const $456 = $get(THEMES, info.theme);
      const $457 = $u($456);
      wall = $457[0];
      floor = $457[1];
    }
    floor_word = ((info.theme === "tower") ? "floor" : "level");
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, %s %d", [info.name, floor_word, level])], {dark: true});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    {
      const $458 = $get(centers, 0);
      const $459 = $u($458);
      sx = $459[0];
      sy = $459[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $460 = $get(centers, -1);
      const $461 = $u($460);
      ex = $461[0];
      ey = $461[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $463 = 0, $463e = H; $463 < $463e; $463 += 1) {
        y = $463;
        for (let $464 = 0, $464e = W; $464 < $464e; $464 += 1) {
          x = $464;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $466 = $get(end, 0), $466e = ($get(end, 2) + 1); $466 < $466e; $466 += 1) {
        x = $466;
        for (let $467 = $get(end, 1), $467e = ($get(end, 3) + 1); $467 < $467e; $467 += 1) {
          y = $467;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($468) => {
        const $r = [];
        let p;
        for (const $469 of $468) {
          p = $469;
          if (!((($get($get(g, $get(p, 1)), $get(p, 0)) === "dfloor") && !$in(p, area.items) && (($b.abs($sub($get(p, 0), sx)) + $b.abs($sub($get(p, 1), sy))) >= far) && !($T(area.mob_at(...p)))))) continue;
          $r.push(p);
        }
        return $r;
      })(($T(within) ? within : floor_spots));
      return rng.sample(spots, $min2(n, $b.len(spots)));
    };
    area.end_cells = end_cells;
    if (!$T(last)) {
      $set($get(g, ey), ex, "stairs_down");
      area.down = [ex, ey];
    } else {
      {
        const $470 = $get(openings, 0);
        const $471 = $u($470);
        ox = $471[0];
        oy = $471[1];
      }
      $set($get(g, oy), ox, "gate");
      area.gate = [ox, oy];
      if ((lid === "washington")) {
        {
          const $472 = end;
          const $473 = $u($472);
          x0 = $473[0];
          y0 = $473[1];
          x1 = $473[2];
          y1 = $473[3];
        }
        for (const $474 of end_cells) {
          const $475 = $u($474);
          x = $475[0];
          y = $475[1];
          if ((($mod($add(x, y), 3) === 0) && !$eq([x, y], [ex, ey]))) {
            $set($get(g, y), x, "glyph");
          }
        }
        $set($get(g, ey), ex, "throne");
        if (!$in("won", flags)) {
          { const $476 = ex, $477 = (($get($get(g, (ey + 1)), ex) !== "dwall") ? (ey + 1) : (ey - 1));
            bx = $476;
            by = $477;
          }
          boss = $K(make_monster, null, ["malgorath", bx, by], {boss: true});
          $n.append(area.mobs, boss);
          for (const $478 of ["skull", "skull", "gunner"]) {
            kind = $478;
            spots = (($479) => {
              const $r = [];
              let p;
              for (const $480 of $479) {
                p = $480;
                if (!(($in($get($get(g, $get(p, 1)), $get(p, 0)), ["dfloor", "glyph"]) && !($T(area.mob_at(...p))) && !$eq(p, [ox, oy])))) continue;
                $r.push(p);
              }
              return $r;
            })($b.sorted(end_cells, null, null));
            if ($T(spots)) {
              {
                const $481 = rng.choice(spots);
                const $482 = $u($481);
                x = $482[0];
                y = $482[1];
              }
              $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {rng: rng}));
            }
          }
        }
      } else if (!$in(("stone:" + lid), flags)) {
        if ((info.boss === "crabbaron")) {
          for (const $483 of [-1, 0, 1]) {
            dx = $483;
            for (const $484 of [-1, 0, 1]) {
              dy = $484;
              if (($in([$add(ex, dx), $add(ey, dy)], end_cells) && ($T(dx) || $T(dy)))) {
                $set($get(g, $add(ey, dy)), $add(ex, dx), "pool");
              }
            }
          }
        }
        boss = $K(make_monster, null, [info.boss, ex, ey], {boss: true});
        boss.stone = lid;
        $n.append(area.mobs, boss);
      }
    }
    inner = (($485) => {
      const $r = [];
      let r, x, y;
      for (const $486 of $485) {
        r = $486;
        for (let $487 = ($get(r, 0) + 1), $487e = $get(r, 2); $487 < $487e; $487 += 1) {
          x = $487;
          for (let $488 = ($get(r, 1) + 1), $488e = $get(r, 3); $488 < $488e; $488 += 1) {
            y = $488;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    for (const $489 of free(rng.randint(4, 8), 3, inner)) {
      const $490 = $u($489);
      x = $490[0];
      y = $490[1];
      $set($get(g, y), x, info.hazard);
    }
    for (let $491 = 0, $491e = rng.randint(2, 4); $491 < $491e; $491 += 1) {
      n = $491;
      if (!$T(inner)) {
        break;
      }
      {
        const $492 = rng.choice(inner);
        const $493 = $u($492);
        x = $493[0];
        y = $493[1];
      }
      if ((($get($get(g, y), x) !== "dfloor") || $in([x, y], end_cells))) {
        continue;
      }
      if ($in($fmt("loot:%s:%d:%d:%d", [lid, level, x, y]), flags)) {
        $set($get(g, y), x, "rubble_low");
      } else {
        $set($get(g, y), x, info.loot);
        area.loot.add([x, y]);
      }
    }
    if (((level - 1) < $b.len(info.lore))) {
      for (const $494 of free(1, 5)) {
        const $495 = $u($494);
        x = $495[0];
        y = $495[1];
        $set(area.items, [x, y], "note");
        area.note = $get(info.lore, (level - 1));
      }
    }
    for (const $496 of free(rng.randint(1, 2), 5)) {
      const $497 = $u($496);
      x = $497[0];
      y = $497[1];
      $set(area.items, [x, y], rng.choice(["coins", "food", "torch", "ammo"]));
    }
    for (const $498 of free(rng.randint(1, 3), 4)) {
      const $499 = $u($498);
      x = $499[0];
      y = $499[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "salve", "ammo", "coins", "gear"]));
    }
    for (const $500 of free(rng.randint(1, 3), 5)) {
      const $501 = $u($500);
      x = $501[0];
      y = $501[1];
      area.traps.add([x, y]);
    }
    n = (3 + $mul(level, 2));
    if ((lid === "washington")) {
      n = (n + 2);
    }
    for (const $502 of free(n, 8)) {
      const $503 = $u($502);
      x = $503[0];
      y = $503[1];
      if (($in([x, y], end_cells) && $T(last))) {
        continue;
      }
      kinds = info.monsters;
      kind = ((rng.random() < 0.7) ? $get(kinds, $min2(($b.len(kinds) - 1), rng.randrange((1 + level)))) : rng.choice(kinds));
      if (((kind === "croc" || kind === "crab") && (rng.random() < 0.6))) {
        $set($get(g, y), x, "pool");
        for (const $504 of DIRS) {
          const $505 = $u($504);
          dx = $505[0];
          dy = $505[1];
          if (($get($get(g, $add(y, dy)), $add(x, dx)) === "dfloor")) {
            $set($get(g, $add(y, dy)), $add(x, dx), "pool");
          }
        }
      }
      m = $K(make_monster, null, [kind, x, y], {rng: rng});
      m.asleep = rng.choice([0, 0, 0, 40]);
      $n.append(area.mobs, m);
    }
    return area;
  };
  $M.make_dungeon = make_dungeon;
  { const $506 = 80, $507 = 60;
    WILDS_W = $506;
    WILDS_H = $507;
  }
  $M.WILDS_W = WILDS_W;
  $M.WILDS_H = WILDS_H;
  WILD_STEP = 60;
  $M.WILD_STEP = WILD_STEP;
  WILDS_SITES = $d(["boston", [67, 9], "newyork", [52, 23], "phila", [40, 33], "baltimore", [28, 43], "washington", [21, 50]]);
  $M.WILDS_SITES = WILDS_SITES;
  COAST = [[0, 73], [12, 71], [18, 62], [25, 56], [34, 55], [42, 51], [59, 45]];
  $M.COAST = COAST;
  RIVERS = [[[50, 0], [52, 12], [53, 21]], [[45, 0], [43, 14], [42, 30], [44, 37], [48, 42], [52, 45]], [[0, 45], [10, 47], [18, 52], [25, 55], [34, 57]]];
  $M.RIVERS = RIVERS;
  ROADWAY = new $S(["road", "cracked", "bridge"]);
  $M.ROADWAY = ROADWAY;
  WILDS_DANGER = $d(["phila", ["dog", "raider", "rat"], "newyork", ["apeman", "raider", "apearcher", "dog"], "boston", ["gearling", "raider", "ghoul", "dog"], "baltimore", ["raider", "crab", "slinger", "croc"], "washington", ["gilded", "gunner", "dog", "ghoul"]]);
  $M.WILDS_DANGER = WILDS_DANGER;
  WILD_LOOK = $d(["wild", "Scrub and long grass, gone to seed.", "wild2", "Scrub and wildflowers, as far as you can see.", "hills", "Low green hills.", "mountain", "The mountains, steep and grey. No way over.", "forest", "Old woods, thick and dark. No way through.", "oldtown", "A town of the old world, fallen in on itself. Trees grow out of the roofs.", "moonfall", "A piece of the Moon, glowing in its crater.", "water", "Grey water, too deep and wide to wade."]);
  $M.WILD_LOOK = WILD_LOOK;
  smooth_noise = (rng, w, h, cell) => {
    let gw, gh, pts, out, y, gy, y0, ty, row, x, gx, x0, tx, a, b;
    { const $508 = (Math.floor(w / cell) + 2), $509 = (Math.floor(h / cell) + 2);
      gw = $508;
      gh = $509;
    }
    pts = (() => {
      const $r = [];
      let _;
      for (let $511 = 0, $511e = gh; $511 < $511e; $511 += 1) {
        _ = $511;
        $r.push((() => {
          const $r = [];
          let _;
          for (let $513 = 0, $513e = gw; $513 < $513e; $513 += 1) {
            _ = $513;
            $r.push(rng.random());
          }
          return $r;
        })());
      }
      return $r;
    })();
    out = [];
    for (let $514 = 0, $514e = h; $514 < $514e; $514 += 1) {
      y = $514;
      gy = (y / cell);
      y0 = Math.trunc(gy);
      ty = (gy - y0);
      ty = ((ty * ty) * (3 - (2 * ty)));
      row = [];
      for (let $515 = 0, $515e = w; $515 < $515e; $515 += 1) {
        x = $515;
        gx = (x / cell);
        x0 = Math.trunc(gx);
        tx = (gx - x0);
        tx = ((tx * tx) * (3 - (2 * tx)));
        a = $add($get($get(pts, y0), x0), $mul($sub($get($get(pts, y0), (x0 + 1)), $get($get(pts, y0), x0)), tx));
        b = $add($get($get(pts, (y0 + 1)), x0), $mul($sub($get($get(pts, (y0 + 1)), (x0 + 1)), $get($get(pts, (y0 + 1)), x0)), tx));
        $n.append(row, $add(a, $mul($sub(b, a), ty)));
      }
      $n.append(out, row);
    }
    return out;
  };
  $M.smooth_noise = smooth_noise;
  fractal = (rng, w, h) => {
    let layers;
    layers = (($516) => {
      const $r = [];
      let c, wt;
      for (const $517 of $516) {
        const $518 = $u($517);
        c = $518[0];
        wt = $518[1];
        $r.push([smooth_noise(rng, w, h, c), wt]);
      }
      return $r;
    })([[16, 0.5], [8, 0.3], [4, 0.2]]);
    return (() => {
      const $r = [];
      let y;
      for (let $520 = 0, $520e = h; $520 < $520e; $520 += 1) {
        y = $520;
        $r.push((() => {
          const $r = [];
          let x;
          for (let $522 = 0, $522e = w; $522 < $522e; $522 += 1) {
            x = $522;
            $r.push($b.sum((($523) => {
              const $r = [];
              let l, wt;
              for (const $524 of $523) {
                const $525 = $u($524);
                l = $525[0];
                wt = $525[1];
                $r.push($mul($get($get(l, y), x), wt));
              }
              return $r;
            })(layers)));
          }
          return $r;
        })());
      }
      return $r;
    })();
  };
  $M.fractal = fractal;
  nearest_city = (x, y) => {
    return $b.min(WILDS_SITES, ((c) => ($b.abs($sub($get($get(WILDS_SITES, c), 0), x)) + $b.abs($sub($get($get(WILDS_SITES, c), 1), y)))), null);
  };
  $M.nearest_city = nearest_city;
  coast_x = (y) => {
    let y0, x0, y1, x1;
    for (const $526 of $b.zip(COAST, $slice(COAST, 1))) {
      const $527 = $u($526);
      const $528 = $u($527[0]);
      y0 = $528[0];
      x0 = $528[1];
      const $529 = $u($527[1]);
      y1 = $529[0];
      x1 = $529[1];
      if (($le(y0, y) && $le(y, y1))) {
        return (x0 + ($mul($sub(x1, x0), $sub(y, y0)) / $sub(y1, y0)));
      }
    }
    return $get($get(COAST, -1), 1);
  };
  $M.coast_x = coast_x;
  make_wilds = (world) => {
    let heapq, W, H, rng, elev, moist, sites, level, hill, low, wood, wet, g, y, wet_cell, river, far_from_sites, _, cost, a, b, area, cid, x, sx, sy, row, x0, y0, x1, y1, r, yy, start, goal, dist, prev, q, p, e, m, ridge, t, n, i, xx, d, dx, dy, near, nd;
    heapq = $req("heapq");
    { const $530 = WILDS_W, $531 = WILDS_H;
      W = $530;
      H = $531;
    }
    rng = random.Random($fmt1("%s:wilds", $get(world, "seed")));
    { const $532 = fractal(rng, W, H), $533 = fractal(rng, W, H);
      elev = $532;
      moist = $533;
    }
    sites = new $S(WILDS_SITES.values());
    level = (field, frac) => {
      let vals;
      vals = $b.sorted((($534) => {
        const $r = [];
        let row, v;
        for (const $535 of $534) {
          row = $535;
          for (const $536 of row) {
            v = $536;
            $r.push(v);
          }
        }
        return $r;
      })(field), null, null);
      return $get(vals, Math.trunc(($b.len(vals) * (1 - frac))));
    };
    { const $537 = level(elev, 0.14), $538 = level(elev, 0.88);
      hill = $537;
      low = $538;
    }
    { const $539 = level(moist, 0.18), $540 = level(moist, 0.4);
      wood = $539;
      wet = $540;
    }
    g = [];
    for (let $541 = 0, $541e = H; $541 < $541e; $541 += 1) {
      y = $541;
      row = [];
      for (let $542 = 0, $542e = W; $542 < $542e; $542 += 1) {
        x = $542;
        { const $543 = $get($get(elev, y), x), $544 = $get($get(moist, y), x);
          e = $543;
          m = $544;
        }
        ridge = Math.abs((x - (25 - $mul(0.42, y))));
        t = ((ridge < (1.4 + $mul(2, e))) ? "mountain" : (((ridge < (4.5 + $mul(2, e))) || $gt(e, hill)) ? "hills" : ($gt(m, wood) ? "forest" : (($lt(e, low) && $gt(m, wet)) ? "bog" : ((rng.random() < 0.5) ? "wild" : "wild2")))));
        if ((x > (coast_x(y) + (4 * (e - 0.5))))) {
          t = "water";
        } else if (((y >= 41) && (((30 + ((y - 41) * 0.2)) <= x) && (x <= (32.5 + ((y - 41) * 0.35)))))) {
          t = "water";
        }
        $n.append(row, t);
      }
      $n.append(g, row);
    }
    wet_cell = (x, y) => {
      if ((((0 <= x) && (x < W)) && ((0 <= y) && (y < H)) && !$in([x, y], sites))) {
        $set($get(g, y), x, "water");
      }
      return null;
    };
    for (const $545 of RIVERS) {
      river = $545;
      for (const $546 of $b.zip(river, $slice(river, 1))) {
        const $547 = $u($546);
        const $548 = $u($547[0]);
        x0 = $548[0];
        y0 = $548[1];
        const $549 = $u($547[1]);
        x1 = $549[0];
        y1 = $549[1];
        n = (Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0))) * 2);
        prev = null;
        for (let $550 = 0, $550e = (n + 1); $550 < $550e; $550 += 1) {
          i = $550;
          x = $b.round((x0 + ($mul($sub(x1, x0), i) / n)));
          y = $b.round((y0 + ($mul($sub(y1, y0), i) / n)));
          if (($T(prev) && !$eq($get(prev, 0), x) && !$eq($get(prev, 1), y))) {
            wet_cell(x, $get(prev, 1));
          }
          wet_cell(x, y);
          prev = [x, y];
        }
      }
    }
    far_from_sites = (x, y, n) => {
      return (($551) => {
        let sx, sy;
        for (const $552 of $551) {
          const $553 = $u($552);
          sx = $553[0];
          sy = $553[1];
          if (!((($b.abs($sub(x, sx)) + $b.abs($sub(y, sy))) > n))) return false;
        }
        return true;
      })(sites);
    };
    for (let $554 = 0, $554e = 8; $554 < $554e; $554 += 1) {
      _ = $554;
      { const $555 = rng.randrange(3, (W - 3)), $556 = rng.randrange(3, (H - 3));
        x = $555;
        y = $556;
      }
      if ((!($T(far_from_sites(x, y, 7))) || $in($get($get(g, y), x), ["water", "mountain"]))) {
        continue;
      }
      r = rng.choice([1, 1.5, 2.2]);
      for (let $557 = $b.int($sub(y, r)), $557e = ($b.int($add(y, r)) + 1); $557 < $557e; $557 += 1) {
        yy = $557;
        for (let $558 = $b.int($sub(x, r)), $558e = ($b.int($add(x, r)) + 1); $558 < $558e; $558 += 1) {
          xx = $558;
          d = math.hypot((xx - x), (yy - y));
          if (($le(d, r) && !$in($get($get(g, yy), xx), ["water", "mountain"]))) {
            $set($get(g, yy), xx, ((d <= (r - 1)) ? "moonfall" : "ash"));
          }
        }
      }
    }
    for (let $559 = 0, $559e = H; $559 < $559e; $559 += 1) {
      y = $559;
      for (let $560 = 0, $560e = W; $560 < $560e; $560 += 1) {
        x = $560;
        if ($in($get($get(g, y), x), ["wild", "wild2"])) {
          near = $b.min((($561) => {
            const $r = [];
            let sx, sy;
            for (const $562 of $561) {
              const $563 = $u($562);
              sx = $563[0];
              sy = $563[1];
              $r.push(($b.abs($sub(x, sx)) + $b.abs($sub(y, sy))));
            }
            return $r;
          })(sites));
          if ((rng.random() < ((near <= 6) ? 0.12 : 0.02))) {
            $set($get(g, y), x, "oldtown");
          }
        }
      }
    }
    cost = (x, y) => {
      return $add($d(["water", 7, "mountain", 9, "forest", 3, "moonfall", 6, "ash", 2, "bog", 2.5, "hills", 2, "oldtown", 3, "road", 0.5, "bridge", 0.5]).get($get($get(g, y), x), 1.2), $mul(0.3, $get($get(elev, y), x)));
    };
    for (const $564 of ROADS) {
      const $565 = $u($564);
      a = $565[0];
      b = $565[1];
      { const $566 = $get(WILDS_SITES, a), $567 = $get(WILDS_SITES, b);
        start = $566;
        goal = $567;
      }
      { const $568 = $d([start, 0]), $569 = $d([]), $570 = [[0, start]];
        dist = $568;
        prev = $569;
        q = $570;
      }
      while ($T(q)) {
        {
          const $571 = heapq.heappop(q);
          const $572 = $u($571);
          d = $572[0];
          p = $572[1];
        }
        if ($eq(p, goal)) {
          break;
        }
        if ($gt(d, dist.get(p, 1000000000.0))) {
          continue;
        }
        for (const $573 of DIRS) {
          const $574 = $u($573);
          dx = $574[0];
          dy = $574[1];
          n = [$add($get(p, 0), dx), $add($get(p, 1), dy)];
          if (!(((($575) => (0 <= $575) && ($575 < W))($get(n, 0)) && (($576) => (0 <= $576) && ($576 < H))($get(n, 1))))) {
            continue;
          }
          if (($in(n, sites) && !$eq(n, goal))) {
            continue;
          }
          nd = $add(d, cost(...n));
          if ($lt(nd, dist.get(n, 1000000000.0))) {
            { const $577 = nd, $578 = p;
              $set(dist, n, $577);
              $set(prev, n, $578);
            }
            heapq.heappush(q, [nd, n]);
          }
        }
      }
      p = prev.get(goal);
      while (($T(p) && !$eq(p, start))) {
        {
          const $579 = p;
          const $580 = $u($579);
          x = $580[0];
          y = $580[1];
        }
        $set($get(g, y), x, ($in($get($get(g, y), x), ["water", "bridge"]) ? "bridge" : ((rng.random() < 0.25) ? "cracked" : "road")));
        p = prev.get(p);
      }
    }
    area = $K(Area, null, ["world", ["world"], g, "the wilds"], {edge: "wild"});
    area.sites = $d([]);
    for (const $581 of WILDS_SITES.items()) {
      const $582 = $u($581);
      cid = $582[0];
      const $583 = $u($582[1]);
      x = $583[0];
      y = $583[1];
      $set($get(g, y), x, ("site_" + cid));
      $set(area.links, [x, y], ["town", cid]);
      $set(area.labels, [x, y], $get($get(CITIES, cid), "name"));
      $set(area.sites, [x, y], cid);
    }
    {
      const $584 = $get(WILDS_SITES, "phila");
      const $585 = $u($584);
      sx = $585[0];
      sy = $585[1];
    }
    area.start = (($586) => {
      let dx, dy;
      for (const $587 of $586) {
        const $588 = $u($587);
        dx = $588[0];
        dy = $588[1];
        if (!($in($get($get(g, $add(sy, dy)), $add(sx, dx)), WILD_GROUND))) continue;
        return [$add(sx, dx), $add(sy, dy)];
      }
      return $stop();
    })(DIRS);
    return area;
  };
  $M.make_wilds = make_wilds;
  road_squares = (area, frm, to) => {
    let start, goal, dist, q, p, dx, dy, n;
    { const $589 = $get(WILDS_SITES, frm), $590 = $get(WILDS_SITES, to);
      start = $589;
      goal = $590;
    }
    { const $591 = $d([start, 0]), $592 = deque([start]);
      dist = $591;
      q = $592;
    }
    while ($T(q)) {
      p = q.popleft();
      if ($eq(p, goal)) {
        return $get(dist, p);
      }
      for (const $593 of DIRS) {
        const $594 = $u($593);
        dx = $594[0];
        dy = $594[1];
        n = [$add($get(p, 0), dx), $add($get(p, 1), dy)];
        if ((!$in(n, dist) && $T(area.inside(...n)) && ($in($get($get(area.grid, $get(n, 1)), $get(n, 0)), ROADWAY) || $in(n, area.sites)))) {
          $set(dist, n, ($get(dist, p) + 1));
          $n.append(q, n);
        }
      }
    }
    return null;
  };
  $M.road_squares = road_squares;
  MUSIC = $d(["hold", $d(["tempo", 360, "bar", 6, "chords", "D D G A  D G A D", "lead", ["square", 0.5, 0.06], "melody", "\n            D4 - F#4 A4 - F#4 | D4 - F#4 A4 - D5 | B4 - G4 B4 - D5 |\n            A4 - - E4 - F#4   | D4 - F#4 A4 - D5 | B4 - A4 G4 - B4 |\n            A4 - G4 F#4 - E4  | D4 - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - . F2 - ."], ["square", 0.5, 0.03, ". T4 . . T4 ."]], "drums", "k . h s . h"]), "ruins", $d(["tempo", 220, "bar", 8, "chords", "Em Em F Em  Em Am F B7", "lead", ["saw", 0.5, 0.05], "melody", "\n            E4 - - - B3 - - -   | G4 - F#4 - E4 - - - | F4 - A4 - C5 - B4 - |\n            E4 - - - . . . .    | E5 - D5 - B4 - G4 - | A4 - C5 - E5 - - - |\n            F4 - - - A4 - C5 -  | B4 - - - D#4 - F#4 -", "voices", [["triangle", 0.5, 0.22, "R2 . . R2 . . F2 ."], ["square", 0.25, 0.02, ". . T4 . . . F4 ."]], "drums", "k . . s k . h s"]), "wilds", $d(["tempo", 190, "bar", 8, "chords", "Am Am F G  Am C G Am", "lead", ["triangle", 0.5, 0.08], "melody", "\n            A3 - - - C4 - E4 -  | A4 - - - G4 - E4 -  | F4 - - - A4 - C5 - |\n            B4 - - - - - . .    | C5 - B4 - A4 - E4 - | G4 - - - E4 - C4 - |\n            D4 - G4 - B4 - D5 - | C5 - - - A4 - - -", "voices", [["triangle", 0.5, 0.2, "R2 . . . F2 . . ."], ["square", 0.25, 0.02, ". . T4 . . . F4 ."]], "drums", "k . . . . . h ."]), "inside", $d(["tempo", 260, "bar", 8, "chords", "Am F C G  Am F E E7", "lead", ["triangle", 0.5, 0.09], "melody", "\n            A4 - C5 - E5 - C5 - | F4 - A4 - C5 - A4 - | G4 - C5 - E5 - G5 - |\n            G4 - B4 - D5 - - -  | A4 - - - E4 - A4 -  | F4 - A4 - C5 - - - |\n            E4 - G#4 - B4 - E5 - | D5 - C5 - B4 - G#4 -", "voices", [["triangle", 0.5, 0.18, "R2 . F2 . R3 . F2 ."]], "drums", ". . h . . . h ."]), "dungeon", $d(["tempo", 240, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A7 Dm", "lead", ["square", 0.25, 0.06], "melody", "\n            D4 - F4 - A4 - G#4 - | A4 - - - D4 - - -   | Bb4 - A4 - G4 - F4 - |\n            E4 - - - C#4 - E4 -  | D5 - - - A4 - - -   | G4 - Bb4 - D5 - Bb4 - |\n            A4 - C#5 - E5 - G5 - | F5 - E5 - D5 - - -", "voices", [["triangle", 0.5, 0.24, "R2 . R2 . R2 . F2 ."], ["square", 0.25, 0.02, ". T4 . . . T4 . ."]], "drums", "k . h . k k h s"]), "lair", $d(["tempo", 200, "bar", 8, "chords", "Cm Cm Ab G  Cm Fm G G7", "lead", ["saw", 0.5, 0.055], "melody", "\n            C4 - - - Eb4 - G4 -   | C5 - - - B4 - G4 -  | Ab4 - - - C5 - Eb5 - |\n            D5 - - - B4 - G4 -    | C5 - Eb5 - G5 - Eb5 - | F5 - - - Ab4 - C5 - |\n            B4 - D5 - G4 - - -    | G4 - F4 - Eb4 - D4 -", "voices", [["triangle", 0.5, 0.25, "R2 . R2 . R2 . R2 ."], ["square", 0.25, 0.025, ". . F4 . . . F4 ."]], "drums", "k . s . k k s s"])]);
  $M.MUSIC = MUSIC;
  TITLE = "Broken Moon";
  $M.TITLE = TITLE;
  BANNER_FONT = ["Georgia", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 7;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  PANEL_WRAP = null;
  $M.PANEL_WRAP = PANEL_WRAP;
  MENU_SELECT = "#3a2a18";
  $M.MENU_SELECT = MENU_SELECT;
  PANEL = "#1a1612";
  $M.PANEL = PANEL;
  LOG_BG = "#100e0b";
  $M.LOG_BG = LOG_BG;
  INK = "#ece4d4";
  $M.INK = INK;
  INK_DIM = "#a09484";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#e09a40";
  $M.ACCENT = ACCENT;
  GOOD = "#8ae08a";
  $M.GOOD = GOOD;
  BAD = "#ff7a6a";
  $M.BAD = BAD;
  TALK = "#9fd3ff";
  $M.TALK = TALK;
  GOLD_INK = "#f0c85a";
  $M.GOLD_INK = GOLD_INK;
  MAD = "#c8a0ff";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD_INK, "quest", ACCENT, "mad", MAD, "roll", "#7a6e60"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "sheet", "journal"];
  $M.PAGED = PAGED;
  HELP = "BROKEN MOON\n\nArrow keys / WASD   move; walk into foes to fight them,\n                    into people to talk, into doors to go in\nSpace               wait          Z  rest an hour\nTap or click        walk there; next to you: step, fight\n                    or talk; on you: wait\nE                   search here (Wisdom)\nF + direction       fire, throw or shoot\nC                   cast a spell or call a miracle\nU                   use, eat, light, wield or wear something\nI                   your hero        J  the journal\nM                   map of the city or the wilds\n+ / -               zoom\nV / B               sound / music    N  new game\nClosing the window   quits (saved)\n\nRules: everything that might fail is a d20 rolled under a\nstat: STR to hit or block in melee, DEX to shoot or dodge,\nCON against poison, INT for magic, WIS to notice, CHA to\nbargain. Foes never roll to hit: you roll to get out of the\nway. A foe two Hit Dice above your level gives you\nDisadvantage (roll twice, keep the worse). Armor soaks hits.\nAt 0 hit points you're Out of Action: roll on the table.\nDestiny Points save you from the worst, now and then.\n\nFood, torches and ammunition have a usage die: after use,\nroll it; a 1 or 2 means it steps down (d12, d10, d8, d6,\nd4, gone).\n\nWalk off the edge of a city into the wilds, a square (an\nhour) at a time; walk onto a city to go in. The old\nhighways are safer.\n\nBring three Moonstones to the Shattered Dome in Washington\nbefore the Red Shard rises: midnight, the 21st day.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX fires, Y casts, LB uses, RB journal, View map, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  OOFA = $d([1, "KO'd: just knocked out.", 2, "KO'd: just knocked out.", 3, "Fat Head: Disadvantage on everything for an hour.", 4, "Cracked Bones: STR, DEX and CON are 2 lower for a day.", 5, "Cracked Skull: INT and WIS are 2 lower for a day.", 6, "Crippled: STR or DEX is 2 lower for good.", 7, "Brain Damage: INT or WIS is 2 lower for good.", 8, "Scarred and Battered: CHA is 2 lower for good.", 9, "Limb Lost: DEX is 2 lower for good, until you find a prosthetic.", 10, "Dead."]);
  $M.OOFA = OOFA;
  SHOP_STOCK = $d(["smith", $add($add((($595) => {
    const $r = [];
    let w;
    for (const $596 of $595) {
      w = $596;
      $r.push(["weapon", w]);
    }
    return $r;
  })(["Dagger", "Club", "Mace", "Spear", "Axe", "Sword", "Greatsword", "Staff", "Bow", "Sling", "Blowgun"]), (($597) => {
    const $r = [];
    let a;
    for (const $598 of $597) {
      a = $598;
      $r.push(["armor", a]);
    }
    return $r;
  })(ARMOR)), (($599) => {
    const $r = [];
    let s;
    for (const $600 of $599) {
      s = $600;
      $r.push(["shield", s]);
    }
    return $r;
  })(SHIELDS)), "trader", $add((($601) => {
    const $r = [];
    let u;
    for (const $602 of $601) {
      u = $602;
      $r.push(["usage", u]);
    }
    return $r;
  })(["rations", "torches", "arrows", "stones", "darts", "energy cells"]), [["count", "salve"], ["count", "antidote"]]), "camp", $add((($603) => {
    const $r = [];
    let u;
    for (const $604 of $603) {
      u = $604;
      $r.push(["usage", u]);
    }
    return $r;
  })(["rations", "torches", "arrows", "energy cells", "rifle rounds"]), [["count", "salve"], ["weapon", "Laser Pistol"], ["weapon", "Old Rifle"], ["weapon", "Laser Rifle"]]), "stablehand", [["lizard", "a riding lizard"]]]);
  $M.SHOP_STOCK = SHOP_STOCK;
  COUNT_COST = $d(["salve", 8, "antidote", 6]);
  $M.COUNT_COST = COUNT_COST;
  LIZARD_COST = 60;
  $M.LIZARD_COST = LIZARD_COST;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["rest", "Rest", $attr(self, "rest")], ["search", "Search", $attr(self, "search")], ["fire", "Fire", $attr(self, "ready_fire")], ["cast", "Cast", $attr(self, "cast_menu")], ["use", "Use", $attr(self, "use_menu")], ["hero", "Hero", $attr(self, "show_sheet")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.destiny_auto = (saved.get("destiny_auto", true) !== false);
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ready_fire"), "y", $attr(self, "cast_menu"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "journal")]));
    },
    roll_stats: $static((cls, rng = random) => {
      return (($605) => {
        const $r = new $D();
        let s;
        for (const $606 of $605) {
          s = $606;
          $r.set(s, roll("2d6+5", rng));
        }
        return $r;
      })(STATS);
    }),
    make_hero: $static((name, sex, cls, stats) => {
      let c, hp, weapons, p;
      c = $get(CLASSES, cls);
      hp = (roll($fmt1("1d%d", $get(c, "hd"))) + 4);
      weapons = (($607) => {
        const $r = [];
        let w;
        for (const $608 of $607) {
          w = $608;
          if (!$T(w)) continue;
          $r.push(w);
        }
        return $r;
      })([$get(c, "melee"), $get(c, "ranged")]);
      p = $d(["name", name, "sex", sex, "cls", cls, "stats", $dict(stats), "level", 1, "hp", hp, "maxhp", hp, "destiny", 1, "coins", $add($get(c, "coins"), roll("1d10")), "melee", $get(c, "melee"), "ranged", $get(c, "ranged"), "weapons", weapons, "armor", $get(c, "wear"), "armors", ($T($get(c, "wear")) ? [$get(c, "wear")] : []), "shield", null, "shield_hits", 0, "usage", (($609) => {
        const $r = new $D();
        let k, v;
        for (const $610 of $609) {
          const $611 = $u($610);
          k = $611[0];
          v = $611[1];
          $r.set(k, v);
        }
        return $r;
      })($get(c, "items").items()), "count", $d(["salve", 1]), "stones", [], "lizard", false, "torch", false, "torch_turns", 0, "temp", [], "until", $d([]), "used", $d([]), "hungry", false, "held", 0, "poison", 0, "heighten", 0]);
      return p;
    }),
    hero_tile: function (p = null) {
      const self = this;
      let t;
      p = ($T(p) ? p : self.p);
      t = $get($get(CLASSES, $get(p, "cls")), "tile");
      return ((($get(p, "sex") === "F") && $in((t + "_f"), PEOPLE)) ? (t + "_f") : t);
    },
    ask_hero: function (done, title = "A new hero") {
      const self = this;
      let rng, sheet, chosen;
      rng = random.Random();
      sheet = (cls, sex, att, st) => {
        let c, lines;
        c = $get(CLASSES, cls);
        lines = [$n.join("  ", (($612) => {
          const $r = [];
          let s;
          for (const $613 of $612) {
            s = $613;
            $r.push($fmt("%s %2d", [s, $get(st, s)]));
          }
          return $r;
        })($slice(STATS, null, 3))), $n.join("  ", (($614) => {
          const $r = [];
          let s;
          for (const $615 of $614) {
            s = $615;
            $r.push($fmt("%s %2d", [s, $get(st, s)]));
          }
          return $r;
        })($slice(STATS, 3))), "", $fmt("Hit die d%d (+4 to start)   Damage d%d", [$get(c, "hd"), $get(c, "dmg")]), $fmt1("Weapons: %s", $n.join(", ", (($616) => {
          const $r = [];
          let w;
          for (const $617 of $616) {
            w = $617;
            if (!$T(w)) continue;
            $r.push(w);
          }
          return $r;
        })([$get(c, "melee"), $get(c, "ranged")]))), $fmt1("Armor: %s", $or($get(c, "wear"), () => "none")), "", $n.join("\n", wrap($get(c, "special"), 44))];
        return [$get(c, "desc"), $n.join("\n", lines)];
      };
      chosen = (who) => {
        let n, sex, att, cls, st;
        if ((who != null)) {
          {
            const $618 = who;
            const $619 = $u($618);
            n = $619[0];
            sex = $619[1];
            att = $619[2];
            cls = $619[3];
            st = $619[4];
          }
          who = [$or($slice($n.join(" ", $n.split(n)), null, 28), () => "Nameless"), sex, cls, st];
        }
        done(who);
        return null;
      };
      self.shell.ask_hero(title, $d(["heading", "Your legend", "sex", rng.choice("MF"), "attracted", null, "background", "Barbarian", "backgrounds", $b.list(CLASSES), "suggest", ((sex) => hero_name(rng, sex)), "roll", $attr(self, "roll_stats"), "sheet", sheet]), chosen);
      return null;
    },
    default_hero: function () {
      const self = this;
      let cls, sex;
      cls = random.choice($b.list(CLASSES));
      sex = random.choice("MF");
      return [hero_name(random, sex), sex, cls, self.roll_stats(cls)];
    },
    new_game: function (who = null) {
      const self = this;
      let name, sex, cls, stats, area, chosen;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if (($T($getattr(self, "area", null)) && (self.overlay !== "lost"))) {
                return null;
              }
              w = self.default_hero();
            }
            self.new_game(w);
            return null;
          };
          self.ask_hero(chosen);
          return null;
        }
        who = self.default_hero();
      }
      {
        const $620 = who;
        const $621 = $u($620);
        name = $621[0];
        sex = $621[1];
        cls = $621[2];
        stats = $621[3];
      }
      self.world = generate_world(random.randrange(2147483648));
      self.cache = $d([]);
      self.p = self.make_hero(name, sex, cls, stats);
      self.flags = new $S();
      self.topics = new $S();
      self.notes = [];
      self.turn = 0;
      self.tallies = $d([]);
      self.city = "phila";
      self.city_pos = $d([]);
      self.seen = $d([]);
      self.surface = null;
      self.reset_view();
      self.shell.log_clear();
      area = self.get_area(["bld", "phila", "hall"]);
      $set(self.city_pos, "phila", $b.list(door_step(self.get_area(["city", "phila"]), ["bld", "phila", "hall"])));
      { const $622 = area, $623 = $b.list(area.start);
        self.area = $622;
        self.pos = $623;
      }
      self.flags.add("been:phila");
      self.say("The Free Hold of Philadelphia. The first day.", "quest");
      self.say($fmt1("You came in off the road last night, %s, with the chain marks still on your wrists. This morning the Elder sent for you.", name));
      self.say("Elder Hesper Vane waits in the Meeting Hall, at the far end by the rug. Walk into people to talk to them.", "talk");
      self.say("Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    reset_view: function () {
      const self = this;
      $super(Game, "reset_view").call(self);
      self.flights = [];
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k;
      p = $get(g, "player");
      for (const $624 of ["name", "cls", "stats", "hp", "maxhp", "level", "usage"]) {
        k = $624;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad hero");
        }
      }
      if ((!$in($get(p, "cls"), CLASSES) || !$in($get(p, "melee"), WEAPONS))) {
        throw $err("ValueError", "bad hero");
      }
      self.world = generate_world($b.int($get(g, "seed")));
      self.cache = $d([]);
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.topics = new $S(g.get("topics", []));
      self.notes = $b.list(g.get("notes", []));
      self.turn = $b.int(g.get("turn", 0));
      self.tallies = $dict(g.get("tallies", $d([])));
      self.city = g.get("city", "phila");
      if (!$in(self.city, CITIES)) {
        throw $err("ValueError", "bad city");
      }
      self.city_pos = (($625) => {
        const $r = new $D();
        let k, v;
        for (const $626 of $625) {
          const $627 = $u($626);
          k = $627[0];
          v = $627[1];
          $r.set(k, $b.list(v));
        }
        return $r;
      })(g.get("city_pos", $d([])).items());
      self.seen = $dict(g.get("seen", $d([])));
      self.reset_view();
      self.surface = g.get("surface");
      if ($T(self.surface)) {
        self.surface = [$b.tuple($get(self.surface, 0)), $get(self.surface, 1)];
      }
      self.area = self.get_area($b.tuple($get(g, "key")));
      self.pos = (($628) => {
        const $r = [];
        let v;
        for (const $629 of $628) {
          v = $629;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      if (!$in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WALKABLE)) {
        self.pos = $b.list(self.area.start);
      }
      self.say($fmt("%s, %s.", [((self.area.kind === "world") ? "The wilds" : $get($get(CITIES, self.city), "name")), self.date_text()]), "quest");
      self.say($fmt1("Welcome back, %s. Press ? for help.", $get(self.p, "name")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      } else if ((self.turn >= DEADLINE)) {
        self.doom();
      }
      return null;
    },
    saved_options: function () {
      const self = this;
      return $d(["destiny_auto", self.destiny_auto]);
    },
    can_save: function () {
      const self = this;
      return (self.overlay !== "lost");
    },
    saved_game: function () {
      const self = this;
      let k, a;
      for (const $630 of self.cache.items()) {
        const $631 = $u($630);
        k = $631[0];
        a = $631[1];
        if ($in($get(k, 0), ["city", "world"])) {
          $set(self.seen, $get(k, -1), pack_bits(a.seen));
        }
      }
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "topics", $b.sorted(self.topics, null, null), "notes", self.notes, "turn", self.turn, "tallies", self.tallies, "city", self.city, "city_pos", self.city_pos, "seen", self.seen, "key", $b.list(self.area.key), "pos", self.pos, "surface", ($T(self.surface) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null)]);
    },
    get_area: function (key) {
      const self = this;
      let w, cid, area, lit, x, y, sid, lid, level;
      key = $b.tuple(key);
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        cid = $get(key, 1);
        if (!$in(cid, CITIES)) {
          throw $err("ValueError", "bad city");
        }
        area = make_city(w, cid, self.flags);
        if (((cid === "washington") && $in("ward_open", self.flags))) {
          {
            const $632 = $get($get(CITIES, cid), "lair_door");
            const $633 = $u($632);
            x = $633[0];
            y = $633[1];
          }
          $set($get(area.grid, y), x, "ward_open");
        }
        if ($in(cid, self.seen)) {
          try {
            area.seen = unpack_bits($get(self.seen, cid), $mul(area.w, area.h));
          } catch ($e) {
            if (!$caught($e, ["ValueError", "zlib.error"])) throw $e;
          }
        }
        self.populate_city(area);
        lit = new $S(["campfire", "ward"]);
        area.lit = (() => {
          const $r = new $S();
          let y, x, dx, dy;
          for (let $635 = 0, $635e = area.h; $635 < $635e; $635 += 1) {
            y = $635;
            for (let $636 = 0, $636e = area.w; $636 < $636e; $636 += 1) {
              x = $636;
              if (!($in($get($get(area.grid, y), x), lit))) continue;
              for (let $637 = -3, $637e = 4; $637 < $637e; $637 += 1) {
                dx = $637;
                for (let $638 = -3, $638e = 4; $638 < $638e; $638 += 1) {
                  dy = $638;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
                  $r.add([(x + dx), (y + dy)]);
                }
              }
            }
          }
          return $r;
        })();
      } else if (($get(key, 0) === "world")) {
        area = make_wilds(w);
        if ($in("world", self.seen)) {
          try {
            area.seen = unpack_bits($get(self.seen, "world"), $mul(area.w, area.h));
          } catch ($e) {
            if (!$caught($e, ["ValueError", "zlib.error"])) throw $e;
          }
        }
      } else if (($get(key, 0) === "bld")) {
        { const $639 = $get(key, 1), $640 = $get(key, 2);
          cid = $639;
          sid = $640;
        }
        if ((!$in(cid, CITIES) || !$in(sid, $get($get(CITIES, cid), "sites")))) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, cid, sid, self.flags);
      } else if (($get(key, 0) === "dun")) {
        { const $641 = $get(key, 1), $642 = $b.int($get(key, 2));
          lid = $641;
          level = $642;
        }
        if ((!$in(lid, LAIRS) || !(((1 <= level) && (level <= $get(LAIRS, lid).levels))))) {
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
      let cid, spec, rng, ground, doorsteps, doors, i, ax, ay, far, _, near, x, y, m;
      cid = area.city;
      spec = $get(CITIES, cid);
      rng = random.Random($fmt("%s:folk:%s", [$get(self.world, "seed"), cid]));
      ground = (() => {
        const $r = [];
        let y, x;
        for (let $644 = 0, $644e = area.h; $644 < $644e; $644 += 1) {
          y = $644;
          for (let $645 = 0, $645e = area.w; $645 < $645e; $645 += 1) {
            x = $645;
            if (!(($in($get($get(area.grid, y), x), ["pave", "road", "cracked", "square", "weeds", "path"]) && ((2 < x) && (x < 61)) && ((2 < y) && (y < 45))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      doorsteps = (($646) => {
        const $r = new $S();
        let x, y, dx, dy;
        for (const $647 of $646) {
          const $648 = $u($647);
          x = $648[0];
          y = $648[1];
          for (const $649 of DIRS) {
            const $650 = $u($649);
            dx = $650[0];
            dy = $650[1];
            $r.add([$add(x, dx), $add(y, dy)]);
          }
        }
        return $r;
      })(area.links);
      ground = (($651) => {
        const $r = [];
        let s;
        for (const $652 of $651) {
          s = $652;
          if (!(!$in(s, doorsteps))) continue;
          $r.push(s);
        }
        return $r;
      })(ground);
      doors = (($653) => {
        const $r = [];
        let pos, l;
        for (const $654 of $653) {
          const $655 = $u($654);
          pos = $655[0];
          l = $655[1];
          if (!(($get(l, 0) === "bld"))) continue;
          $r.push(pos);
        }
        return $r;
      })(area.links.items());
      area.folk = [];
      for (let $656 = 0, $656e = $get(spec, "folk"); $656 < $656e; $656 += 1) {
        i = $656;
        near = (($657) => {
          const $r = [];
          let s;
          for (const $658 of $657) {
            s = $658;
            if (!(($T(doors) && ($b.min((($659) => {
              const $r = [];
              let d;
              for (const $660 of $659) {
                d = $660;
                $r.push(($b.abs($sub($get(s, 0), $get(d, 0))) + $b.abs($sub($get(s, 1), $get(d, 1)))));
              }
              return $r;
            })(doors)) <= 7)))) continue;
            $r.push(s);
          }
          return $r;
        })(ground);
        if (!$T(near)) {
          break;
        }
        {
          const $661 = rng.choice(near);
          const $662 = $u($661);
          x = $662[0];
          y = $662[1];
        }
        if ($T(area.mob_at(x, y))) {
          continue;
        }
        m = make_folk(self.world, cid, rng, i, x, y);
        $n.append(area.folk, m);
        $n.append(area.mobs, m);
      }
      {
        const $663 = ARRIVE;
        const $664 = $u($663);
        ax = $664[0];
        ay = $664[1];
      }
      far = (($665) => {
        const $r = [];
        let s;
        for (const $666 of $665) {
          s = $666;
          if (!((($b.abs($sub($get(s, 0), ax)) + $b.abs($sub($get(s, 1), ay))) > 14))) continue;
          $r.push(s);
        }
        return $r;
      })(ground);
      for (let $667 = 0, $667e = $get(spec, "hostiles"); $667 < $667e; $667 += 1) {
        _ = $667;
        if (!$T(far)) {
          break;
        }
        {
          const $668 = rng.choice(far);
          const $669 = $u($668);
          x = $669[0];
          y = $669[1];
        }
        if ($T(area.mob_at(x, y))) {
          continue;
        }
        m = $K(make_monster, null, [rng.choice($get(spec, "danger")), x, y], {rng: rng});
        $n.append(area.mobs, m);
      }
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      self.area = area;
      self.pos = $b.list(pos);
      self.sound.play(sound);
      self.layout();
      self.save();
      return null;
    },
    go_outside: function () {
      const self = this;
      let cid, city;
      cid = $or(self.area.city, () => self.city);
      city = self.get_area(["city", cid]);
      self.cache = (($670) => {
        const $r = new $D();
        let k, v;
        for (const $671 of $670) {
          const $672 = $u($671);
          k = $672[0];
          v = $672[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.enter(city, $or(self.city_pos.get(cid), () => city.start));
      self.say($fmt1("You step out into %s.", district(cid, ...self.pos)), "info");
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let kind, area;
      kind = $get(link, 0);
      if ((kind === "bld")) {
        $set(self.city_pos, self.city, $b.list(self.pos));
        area = self.get_area(link);
        self.say($fmt1("You go into %s.", area.name), "info");
        self.enter(area, area.start);
        self.on_entering(area);
        return null;
      }
      if ((kind === "lair")) {
        self.at_lair($get(link, 1), x, y);
      } else if ((kind === "town")) {
        self.enter_town($get(link, 1), $sub(x, $get(self.pos, 0)), $sub(y, $get(self.pos, 1)));
      }
      return null;
    },
    leave_town: function (dx, dy) {
      const self = this;
      let here, items, cid;
      if (!($T($get(self.p, "lizard")))) {
        self.to_wilds(dx, dy);
        return null;
      }
      here = self.city;
      items = [["Walk out into the wilds", (() => self.to_wilds(dx, dy))]];
      for (const $673 of CITY_ORDER) {
        cid = $673;
        if ((!$eq(cid, here) && $in(("been:" + cid), self.flags))) {
          $n.append(items, [$fmt("Ride the highway to %s (%d hours)", [$get($get(CITIES, cid), "name"), -(Math.floor(-(self.ride_minutes(here, cid)) / 60))]), (($cid) => ((cid = $cid) => self.travel_to(cid)))(cid)]);
        }
      }
      $n.append(items, [$fmt1("Stay in %s", $get($get(CITIES, here), "name")), (() => null)]);
      self.open_menu($fmt1("Leaving %s", $get($get(CITIES, here), "name")), items);
      return null;
    },
    ride_minutes: function (frm, to) {
      const self = this;
      let n;
      n = road_squares(self.get_area(["world"]), frm, to);
      if ((n == null)) {
        return Math.trunc(($mul(flight_days(frm, to), DAY) / 2));
      }
      return Math.floor($mul(n, WILD_STEP) / 2);
    },
    to_wilds: function (dx, dy) {
      const self = this;
      let cid, w, sx, sy, spots, pos;
      cid = self.city;
      $set(self.city_pos, cid, $b.list(self.pos));
      self.cache = (($674) => {
        const $r = new $D();
        let k, v;
        for (const $675 of $674) {
          const $676 = $u($675);
          k = $676[0];
          v = $676[1];
          if (!($in($get(k, 0), ["city", "world"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      w = self.get_area(["world"]);
      {
        const $677 = $get(WILDS_SITES, cid);
        const $678 = $u($677);
        sx = $678[0];
        sy = $678[1];
      }
      spots = $add([[$add(sx, dx), $add(sy, dy)]], (($679) => {
        const $r = [];
        let ex, ey;
        for (const $680 of $679) {
          const $681 = $u($680);
          ex = $681[0];
          ey = $681[1];
          $r.push([$add(sx, ex), $add(sy, ey)]);
        }
        return $r;
      })(DIRS));
      pos = (($682) => {
        let p;
        for (const $683 of $682) {
          p = $683;
          if (!(($T(w.inside(...p)) && $in($get($get(w.grid, $get(p, 1)), $get(p, 0)), WILD_GROUND) && !($T(w.mob_at(...p)))))) continue;
          return p;
        }
        return [sx, sy];
      })(spots);
      self.enter(w, pos, "door");
      self.say($fmt1("You leave %s for the wilds. (The cities are red on the map: M.)", $get($get(CITIES, cid), "name")), "info");
      return null;
    },
    enter_town: function (cid, dx, dy) {
      const self = this;
      let city, target, reach, pos;
      self.city = cid;
      self.cache = (($684) => {
        const $r = new $D();
        let k, v;
        for (const $685 of $684) {
          const $686 = $u($685);
          k = $686[0];
          v = $686[1];
          if (!($in($get(k, 0), ["city", "world"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      city = self.get_area(["city", cid]);
      target = [((dx < 0) ? (CITY_W - 2) : ((dx > 0) ? 1 : $get(STREET_X, 3))), ((dy < 0) ? (CITY_H - 2) : ((dy > 0) ? 1 : $get(STREET_Y, 2)))];
      reach = $getattr(city, "reach", null);
      if ((reach == null)) {
        {
          const $689 = (($687) => {
          const $r = [];
          let p;
          for (const $688 of $687) {
            p = $688;
            if (!(!$in(p, city.links))) continue;
            $r.push(p);
          }
          return $r;
        })(reachable(city, ARRIVE, CITY_GROUND));
          reach = $689;
          city.reach = $689;
        }
      }
      pos = $b.min(reach, ((p) => (($b.abs($sub($get(p, 0), $get(target, 0))) + $b.abs($sub($get(p, 1), $get(target, 1)))) + (($in($get(p, 0), [0, (CITY_W - 1)]) || $in($get(p, 1), [0, (CITY_H - 1)])) ? 0 : 3))), null);
      self.enter(city, pos, "door");
      self.arrive(cid);
      return null;
    },
    arrive: function (cid) {
      const self = this;
      let tip;
      self.say($fmt("%s, %s.", [$get($get(CITIES, cid), "name"), self.date_text()]), "quest");
      if (!$in(("been:" + cid), self.flags)) {
        self.flags.add(("been:" + cid));
        self.say($get($get(CITIES, cid), "intro"), "info");
        tip = $d(["newyork", "The Tinkers' Camp is in the south-west blocks: free folk.", "boston", "The Bell-ringers' hall is in the north: free folk.", "baltimore", "The fishers' camp is in the middle of town: free folk.", "washington", "Rebels hide in a cellar in the south-west blocks. Find them."]).get(cid);
        if ($T(tip)) {
          self.say(tip, "talk");
        }
      }
      return null;
    },
    on_entering: function (area) {
      const self = this;
      if (((area.kind_of === "pen") && (($690) => {
        let m;
        for (const $691 of $690) {
          m = $691;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(area.mobs))) {
        self.say("Chains, straw, and the smell of despair. A slave-driver turns, whip in hand.", "bad");
      } else if (((area.kind_of === "pen") && (($692) => {
        let m;
        for (const $693 of $692) {
          m = $693;
          if ((m.role === "captive")) return true;
        }
        return false;
      })(area.mobs))) {
        self.say("The captives look up. Walk into them to set them free.", "info");
      } else if ((area.kind_of === "rebels")) {
        self.say("A hidden cellar: blankets, crates of stolen food, and very sharp knives.", "info");
      }
      return null;
    },
    at_lair: function (cid, x, y) {
      const self = this;
      let lair, n;
      lair = $get(LAIRS, cid);
      if (((cid === "washington") && !$in("ward_open", self.flags))) {
        n = $b.len($get(self.p, "stones"));
        if ((n < 3)) {
          self.say($fmt1("The Moon Ward blazes up as you come near: a cage of cold blue light across the Dome's steps. (%s)", (n ? $fmt("You carry %d Moonstone%s; it wants three.", [n, ((n === 1) ? "" : "s")]) : "It wants three Moonstones.")), "bad");
          self.sound.play("spell");
          if (!($T($get($K(self.test, self, ["WIS"], {label: "Wisdom, to stay back"}), 0)))) {
            self.say("You touch it anyway. It burns!", "bad");
            self.take_damage(roll("1d6"), "The ward");
          }
          self.render();
          return null;
        }
        self.flags.add("ward_open");
        $set($get(self.area.grid, y), x, "ward_open");
        self.sound.play("quest");
        self.say("The three Moonstones blaze in your pack, and the Moon Ward opens like a flower. The way into the Shattered Dome is clear.", "quest");
      }
      self.open_menu($fmt1("Go into %s?", lair.name), [["Yes, go in", (() => self.descend(cid))], ["Not yet", (() => null)]]);
      return null;
    },
    descend: function (lid) {
      const self = this;
      let area;
      if ((self.area.kind === "city")) {
        $set(self.city_pos, self.city, $b.list(self.pos));
      }
      self.surface = [self.area.key, $b.list(self.pos)];
      area = self.get_area(["dun", lid, 1]);
      self.say($fmt1("You go into %s.", $get(LAIRS, lid).name), "info");
      if ((lid === "newyork")) {
        self.say("You climb through the hole into the broken tower. Drums thud overhead.", "info");
      }
      self.enter(area, area.start, "stairs");
      if ((!($T(self.light_radius())) || (self.light_radius() <= 2))) {
        self.say("It's dark in here. (Light a torch: U.)", "info");
      }
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, up, area, key, pos;
      {
        const $695 = self.area.key;
        const $696 = $u($695);
        _ = $696[0];
        lid = $696[1];
        level = $696[2];
      }
      up = ($get(LAIRS, lid).theme === "tower");
      if (($add(level, delta) === 0)) {
        {
          const $697 = self.surface;
          const $698 = $u($697);
          key = $698[0];
          pos = $698[1];
        }
        self.cache = (($699) => {
          const $r = new $D();
          let k, v;
          for (const $700 of $699) {
            const $701 = $u($700);
            k = $701[0];
            v = $701[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You climb back out into the air.", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You climb %s to %s.", [($T(up) ? ((delta > 0) ? "up" : "down") : ((delta > 0) ? "down" : "up")), $get($n.split(area.name, ", "), -1)]), "info");
      self.enter(area, ((delta > 0) ? area.start : $attr(area, "down")), "stairs");
      return null;
    },
    the: $static((mob) => {
      return (($T(mob.boss) || $T(mob.role)) ? mob.name : ("the " + mob.name));
    }),
    tally: function (key, n = 1) {
      const self = this;
      $set(self.tallies, key, $add(self.tallies.get(key, 0), n));
      return null;
    },
    hear: function (text) {
      const self = this;
      let w;
      for (const $702 of re.findall("\\b[A-Z][A-Z'-]+(?: [A-Z][A-Z'-]+)*\\b", text)) {
        w = $702;
        if ((($b.len(w) >= 3) && !$in($n.lower(w), ["bye", "job", "news", "name"]))) {
          self.topics.add($n.lower(w));
        }
      }
      return null;
    },
    stat: function (s) {
      const self = this;
      let p, v, stat_, n, until;
      p = self.p;
      v = $get($get(p, "stats"), s);
      for (const $703 of $get(p, "temp")) {
        const $704 = $u($703);
        stat_ = $704[0];
        n = $704[1];
        until = $704[2];
        if (($eq(stat_, s) && $lt(self.turn, until))) {
          v = $sub(v, n);
        }
      }
      return $max2(1, v);
    },
    off_armor: function () {
      const self = this;
      let p, rp;
      p = self.p;
      rp = ($T($get(p, "armor")) ? $get($get(ARMOR, $get(p, "armor")), 0) : 0);
      return $gt(rp, $get($get(CLASSES, $get(p, "cls")), "armor"));
    },
    test: $f(function (s, adv = 0, label = null, quiet = false, penalty = 0, physical = false) {
      const self = this;
      let p, v, dice, r, ok, how, rolled;
      p = self.p;
      v = self.stat(s);
      if (($get(p, "heighten") > 0)) {
        { const $705 = p, $706 = "heighten"; $set($705, $706, ($get($705, $706) - 1)); }
        adv = (adv + 1);
      }
      if ($T($get(p, "hungry"))) {
        adv = (adv - 1);
      }
      if ($lt(self.turn, $get(p, "until").get("fathead", -1))) {
        adv = (adv - 1);
      }
      if (($T(physical) && $T(self.off_armor()))) {
        adv = (adv - 1);
      }
      if (((s === "INT") && ($get(p, "cls") === "Raptor"))) {
        adv = (adv + 1);
      }
      adv = $max2(-1, $min2(1, adv));
      dice = (() => {
        const $r = [];
        let _;
        for (let $708 = 0, $708e = ($T(adv) ? 2 : 1); $708 < $708e; $708 += 1) {
          _ = $708;
          $r.push(random.randint(1, 20));
        }
        return $r;
      })();
      r = ((adv > 0) ? $b.min(dice) : $b.max(dice));
      ok = ((r !== 20) && ((r === 1) || $lt($add(r, penalty), v)));
      if (!$T(quiet)) {
        how = ((adv > 0) ? " with Advantage" : ((adv < 0) ? " with Disadvantage" : ""));
        rolled = $n.join(" and ", (($709) => {
          const $r = [];
          let d;
          for (const $710 of $709) {
            d = $710;
            $r.push($b.str(d));
          }
          return $r;
        })(dice));
        self.say($fmt("[%s %d%s: %s%s, %s]", [($T(label) ? label : $get(STAT_NAMES, s)), v, how, rolled, ($T(penalty) ? $fmt1(" +%d", penalty) : ""), ($T(ok) ? "success" : "failure")]), "roll");
      }
      return [ok, r];
    }, ["s", "adv", "label", "quiet", "penalty", "physical"]),
    luck: function () {
      const self = this;
      return (random.randint(1, 6) >= 4);
    },
    day: function () {
      const self = this;
      return (Math.floor(self.turn / DAY) + 1);
    },
    used_today: function (what) {
      const self = this;
      return $eq($get(self.p, "used").get(what), self.day());
    },
    use_today: function (what) {
      const self = this;
      $set($get(self.p, "used"), what, self.day());
      return null;
    },
    level_up: function (why) {
      const self = this;
      let p, c, gain, up, s, st;
      p = self.p;
      if (($get(p, "level") >= MAX_LEVEL)) {
        { const $711 = p, $712 = "destiny"; $set($711, $712, ($get($711, $712) + 1)); }
        self.say($fmt("%s A Destiny Point (%d).", [why, $get(p, "destiny")]), "gold");
        return null;
      }
      { const $713 = p, $714 = "level"; $set($713, $714, ($get($713, $714) + 1)); }
      c = $get(CLASSES, $get(p, "cls"));
      gain = $max2(1, roll($fmt1("1d%d", $get(c, "hd"))));
      { const $715 = p, $716 = "maxhp"; $set($715, $716, $iadd($get($715, $716), gain)); }
      { const $717 = p, $718 = "hp"; $set($717, $718, $iadd($get($717, $718), gain)); }
      { const $719 = p, $720 = "destiny"; $set($719, $720, ($get($719, $720) + 1)); }
      up = [];
      for (const $721 of STATS) {
        s = $721;
        st = $get(p, "stats");
        if (($gt(random.randint(1, 20), $get(st, s)) || ($in(s, $get(c, "twice")) && $gt(random.randint(1, 20), $get(st, s))))) {
          { const $722 = st, $723 = s; $set($722, $723, ($get($722, $723) + 1)); }
          $n.append(up, s);
        }
      }
      self.sound.play("level");
      self.say($fmt("%s You are now level %d! (+%d hit points%s, and a Destiny Point.)", [why, $get(p, "level"), gain, ($T(up) ? (", +1 " + $n.join(", +1 ", up)) : "")]), "quest");
      return null;
    },
    damage_die: function () {
      const self = this;
      let p, d;
      p = self.p;
      d = $get($get(CLASSES, $get(p, "cls")), "dmg");
      if ((($get(p, "melee") === "Fists") && ($get(p, "cls") !== "Robot"))) {
        return $d([8, 6, 6, 4, 4, 1]).get(d, d);
      }
      return d;
    },
    in_class: function (weapon) {
      const self = this;
      let allowed;
      allowed = $get($get(CLASSES, $get(self.p, "cls")), "weapons");
      return ($eq(allowed, ALL_WEAPONS) || $in(weapon, allowed) || (weapon === "Fists"));
    },
    armor_rp: function () {
      const self = this;
      let p, rp;
      p = self.p;
      rp = ($T($get(p, "armor")) ? $get($get(ARMOR, $get(p, "armor")), 0) : 0);
      if (($get(p, "cls") === "Robot")) {
        rp = (rp + 1);
      }
      if ($lt(self.turn, $get(p, "until").get("ward", -1))) {
        rp = (rp + 2);
      }
      return rp;
    },
    clock: function () {
      const self = this;
      let t;
      t = (self.turn + (START_HOUR * 60));
      return [(Math.floor(t / DAY) + 1), Math.floor($modn(t, DAY) / 60)];
    },
    date_text: function () {
      const self = this;
      let t, h, m;
      t = (self.turn + (START_HOUR * 60));
      { const $724 = Math.floor($modn(t, DAY) / 60), $725 = $modn(t, 60);
        h = $724;
        m = $725;
      }
      return $fmt("day %d, %d:%02d %s", [(Math.floor(t / DAY) + 1), ($modn((h - 1), 12) + 1), m, ((h < 12) ? "am" : "pm")]);
    },
    phase: function () {
      const self = this;
      let h;
      h = $get(self.clock(), 1);
      return (((h >= 21) || (h < 5)) ? "night" : ((h < 7) ? "dawn" : ((h >= 19) ? "dusk" : "day")));
    },
    days_left: function () {
      const self = this;
      return Math.max(0, (DEADLINE - self.turn));
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _, day;
      before = self.phase();
      for (let $726 = 0, $726e = minutes; $726 < $726e; $726 += 1) {
        _ = $726;
        day = $get(self.clock(), 0);
        self.turn = (self.turn + 1);
        if (!$eq($get(self.clock(), 0), day)) {
          self.new_day();
        }
        self.timers();
        if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
          self.doom();
          return null;
        }
      }
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It is %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      return null;
    }, ["minutes", "quiet"]),
    new_day: function () {
      const self = this;
      let p, day, left;
      p = self.p;
      day = $get(self.clock(), 0);
      left = Math.floor((DEADLINE - self.turn) / DAY);
      if (($get(p, "cls") !== "Robot")) {
        if ($T($get(p, "usage").get("rations"))) {
          self.use_up("rations", "You eat a ration");
          $set(p, "hungry", false);
        } else {
          if (!($T($get(p, "hungry")))) {
            self.say("You've nothing to eat. Hungry: Disadvantage on everything until you do.", "bad");
          }
          $set(p, "hungry", true);
        }
      }
      self.say($fmt("Day %d. The Red Shard %s.", [day, ((left <= 1) ? "rises tonight!" : ((left === 2) ? "will rise tomorrow night" : $fmt1("will rise in %d days", left)))]), ((left < 5) ? "quest" : "info"));
      return null;
    },
    timers: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T($get(p, "poison"))) {
        { const $727 = p, $728 = "poison"; $set($727, $728, ($get($727, $728) - 1)); }
        if ((($mod($get(p, "poison"), 20) === 0) && ($get(p, "hp") > 1))) {
          { const $729 = p, $730 = "hp"; $set($729, $730, ($get($729, $730) - 1)); }
        }
      }
      if (($T($get(p, "torch")) && $T($getattr(self, "area", null)) && $T(self.area.dark))) {
        { const $731 = p, $732 = "torch_turns"; $set($731, $732, ($get($731, $732) + 1)); }
        if (($get(p, "torch_turns") >= 60)) {
          $set(p, "torch_turns", 0);
          if (!($T(self.use_up("torches", "Your torch gutters")))) {
            $set(p, "torch", false);
          } else if (!($T($get(p, "usage").get("torches")))) {
            $set(p, "torch", false);
            self.say("Your last torch burns out.", "bad");
          }
        }
      }
      return null;
    },
    use_up: function (item, text = null) {
      const self = this;
      let p, die, r, new$;
      p = self.p;
      die = $get(p, "usage").get(item, 0);
      if (!$T(die)) {
        return false;
      }
      r = random.randint(1, die);
      if ((r <= 2)) {
        new$ = usage_down(die);
        $set($get(p, "usage"), item, new$);
        if ($T(new$)) {
          self.say($fmt("%s. (%s: d%d down to d%d.)", [($T(text) ? text : $fmt1("You use some %s", item)), item, die, new$]), "info");
        } else {
          self.say($fmt("%s. That was the last of your %s.", [($T(text) ? text : $fmt1("You use some %s", item)), item]), "bad");
          if (((item === "energy cells") && ($get(self.p, "cls") === "Raptor") && !($gt($get(self.p, "until").get("juice", 0), self.turn)))) {
            $set($get(self.p, "until"), "juice", (self.turn + 60));
            $set($get(self.p, "usage"), item, 4);
            self.say("You coax one more charge out of the dead cells. (d4)", "good");
          }
        }
      }
      return true;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "ready_fire"), "c C", $attr(self, "cast_menu"), "z Z", $attr(self, "rest")])));
    },
    next_page: function () {
      const self = this;
      let pages;
      pages = $getattr(self, "pages", null);
      if (($in(self.overlay, ["won", "doom", "lost"]) && $T(pages) && (self.page < ($b.len(pages) - 1)))) {
        self.page = (self.page + 1);
        self.overlay_text = $get(pages, self.page);
        self.render();
        return true;
      }
      return false;
    },
    move: function (dx, dy) {
      const self = this;
      let p, a, x, y, mob, t, link, slow, ok, _, behind, label, desc, before;
      if (!($T(self.ready()))) {
        return null;
      }
      { const $733 = self.p, $734 = self.area;
        p = $733;
        a = $734;
      }
      if ($T($get(p, "held"))) {
        {
          const $736 = $K(self.test, self, ["STR"], {label: "Strength, breaking free", physical: true});
          const $737 = $u($736);
          ok = $737[0];
          _ = $737[1];
        }
        if ($T(ok)) {
          $set(p, "held", 0);
          self.say("You tear yourself free!", "good");
        } else {
          { const $738 = p, $739 = "held"; $set($738, $739, ($get($738, $739) - 1)); }
          self.say("You struggle, and stay stuck.", "bad");
          self.end_turn();
          return null;
        }
      }
      { const $740 = $add($get(self.pos, 0), dx), $741 = $add($get(self.pos, 1), dy);
        x = $740;
        y = $741;
      }
      if (!($T(a.inside(x, y)))) {
        if ((a.kind === "inside")) {
          self.go_outside();
        } else if ((a.kind === "city")) {
          self.leave_town(dx, dy);
        } else if ((a.kind === "world")) {
          self.say("The wilds go on and on that way, and there's nothing in them for you.", "info");
          self.sound.play("bump");
        } else {
          self.bump();
        }
        return null;
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        if ($T(mob.hostile)) {
          self.attack(mob);
          self.end_turn();
        } else {
          self.start_talk(mob);
        }
        return null;
      }
      t = $get($get(a.grid, y), x);
      if ((t === "counter")) {
        behind = a.mob_at($add(x, dx), $add(y, dy));
        if (($T(behind) && !$T(behind.hostile))) {
          self.start_talk(behind);
          return null;
        }
      }
      link = a.links.get([x, y]);
      if (($T(link) && ($in(t, WALKABLE) || (t === "ward")))) {
        self.enter_link(link, x, y);
        return null;
      }
      if (($in([x, y], a.landmark) && !$in(t, WALKABLE))) {
        {
          const $742 = $get(a.landmark, [x, y]);
          const $743 = $u($742);
          label = $743[0];
          desc = $743[1];
        }
        self.say(desc, "info");
        self.sound.play("bump");
        return null;
      }
      if ((t === "gate")) {
        $set($get(a.grid, y), x, "dfloor");
        self.say("You heave the gate open. It grinds aside.", "info");
        self.sound.play("bump");
        self.end_turn();
        return null;
      }
      if (!$in(t, WALKABLE)) {
        self.touch(t, x, y);
        return null;
      }
      if ($in([x, y], a.traps)) {
        {
          const $745 = $K(self.test, self, ["INT"], {label: "Intelligence, watching your step"});
          const $746 = $u($745);
          ok = $746[0];
          _ = $746[1];
        }
        if ($T(ok)) {
          a.traps.discard([x, y]);
          $set(a.items, [x, y], "trap");
          self.say("You spot a tripwire just in time.", "good");
          self.end_turn();
          return null;
        }
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return null;
      }
      if ((t === "stairs_down")) {
        self.change_level(1);
        return null;
      }
      if ((t === "stairs_up")) {
        self.change_level(-1);
        return null;
      }
      self.step_on(x, y);
      slow = self.underfoot(x, y);
      if (((a.kind === "world") && !$T(self.overlay))) {
        before = self.phase();
        $K(self.pass_time, self, [(Math.floor(WILD_STEP / ($T($get(p, "lizard")) ? 2 : 1)) - 1)], {quiet: true});
        if ($T(self.overlay)) {
          return null;
        }
        if (!$eq(self.phase(), before)) {
          self.phase_news();
        }
      }
      self.end_turn();
      if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
        self.end_turn();
      }
      return null;
    },
    underfoot: function (x, y) {
      const self = this;
      let a, p, t, ok, _;
      { const $748 = self.area, $749 = self.p;
        a = $748;
        p = $749;
      }
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        self.say("Click. A trap!", "bad");
        self.flash(x, y);
        {
          const $751 = $K(self.test, self, ["DEX"], {label: "Dexterity, jumping clear", physical: true});
          const $752 = $u($751);
          ok = $752[0];
          _ = $752[1];
        }
        if (!$T(ok)) {
          $K(self.take_damage, self, [roll($get(HD_DAMAGE, Math.min(4, (1 + Math.floor($get(self.p, "level") / 2))))), "The trap"], {armor: false});
        }
        return false;
      }
      t = $get($get(a.grid, y), x);
      if ((t === "glyph")) {
        if (!($T($get($K(self.test, self, ["WIS"], {label: "Wisdom, against the glyph", quiet: true}), 0)))) {
          self.say("The glyph flares: golden sparks bite you.", "bad");
          $K(self.take_damage, self, [roll("1d4"), "The glyph"], {armor: false});
        }
      } else if ((t === "ooze")) {
        if ((($get(p, "cls") !== "Robot") && !($T($get($K(self.test, self, ["CON"], {label: "Constitution, against the ooze", adv: (($get(p, "cls") === "Barbarian") ? 1 : 0)}), 0))))) {
          $set(p, "poison", $max2($get(p, "poison"), 60));
          self.say("The ooze burns your skin. Poisoned!", "bad");
        }
      } else if ((t === "moonfall")) {
        if ((($get(p, "cls") !== "Robot") && !($T($get($K(self.test, self, ["CON"], {label: "Constitution, against the moonlight", adv: (($get(p, "cls") === "Barbarian") ? 1 : 0)}), 0))))) {
          $set(p, "poison", $max2($get(p, "poison"), 90));
          self.say("The fallen moonstone's light gets into your bones. Your teeth ache. Moon-sick!", "bad");
        }
      } else if ((t === "pool" || t === "bog")) {
        return true;
      } else if ((t === "rubble_low")) {
        return (random.random() < 0.3);
      }
      return false;
    },
    step_on: function (x, y) {
      const self = this;
      let a, p, item, n, text, lid;
      { const $758 = self.area, $759 = self.p;
        a = $758;
        p = $759;
      }
      item = $n.pop(a.items, [x, y], null);
      if ((item == null)) {
        return null;
      }
      if ((item === "coins")) {
        n = $mul(roll("2d6"), ((a.kind === "dungeon") ? 2 : 1));
        { const $760 = p, $761 = "coins"; $set($760, $761, $iadd($get($760, $761), n)); }
        self.sound.play("gold");
        self.say($fmt1("Coins! (+%d)", n), "gold");
      } else if ((item === "salve")) {
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        self.say("A pot of healing salve.", "good");
      } else if ((item === "food")) {
        $set($get(p, "usage"), "rations", $max2(8, $get(p, "usage").get("rations", 0)));
        self.say($fmt1("Dried meat and hard biscuit. (Rations d%d.)", $get($get(p, "usage"), "rations")), "good");
      } else if ((item === "torch")) {
        $set($get(p, "usage"), "torches", $max2(6, $get(p, "usage").get("torches", 0)));
        self.say($fmt1("A bundle of torches. (d%d)", $get($get(p, "usage"), "torches")), "good");
      } else if ((item === "ammo")) {
        self.find_ammo();
      } else if ((item === "gear")) {
        n = $mul(roll("1d6"), 3);
        { const $762 = p, $763 = "coins"; $set($762, $763, $iadd($get($762, $763), n)); }
        self.say($fmt1("Old-world gears and copper: worth %d coins to any trader. You pocket them.", n), "gold");
      } else if ((item === "note")) {
        text = $getattr(a, "note", "");
        self.say(text, "mad");
        self.hear(text);
        if (($T(text) && !$in(text, self.notes))) {
          $n.append(self.notes, text);
        }
      } else if ((item === "moonstone")) {
        lid = a.lead;
        $n.append($get(p, "stones"), lid);
        self.flags.add(("stone:" + lid));
        self.sound.play("quest");
        self.say($fmt1("A Moonstone! It's cold in your hand and bright as a little moon. (%d of 3)", $b.len($get(p, "stones"))), "quest");
        self.level_up("You've beaten a warlord.");
        if (($b.len($get(p, "stones")) === 3)) {
          self.say("Three stones. The Moon Ward in Washington will open for you now.", "quest");
        }
        self.save();
      } else if ((item === "trap" || item === "bones")) {
        $set(a.items, [x, y], item);
      }
      return null;
    },
    find_ammo: function () {
      const self = this;
      let p, w, ammo;
      p = self.p;
      w = $get(p, "ranged");
      ammo = ($T(w) ? $get(WEAPONS, w).ammo : null);
      ammo = ($T(ammo) ? ammo : random.choice(["arrows", "stones", "darts", "energy cells"]));
      $set($get(p, "usage"), ammo, $max2(8, $get(p, "usage").get(ammo, 0)));
      self.say($fmt("You find %s. (d%d)", [ammo, $get($get(p, "usage"), ammo)]), "good");
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, what;
      a = self.area;
      if ($in([x, y], a.loot)) {
        self.open_loot(x, y);
        return null;
      }
      what = $d(["water", "Black water, and things moving under it.", "rubble", "A heap of broken concrete and rebar.", "wreck", "A rusted car, long since stripped.", "wreck2", "A rusted car, full of birds' nests.", "bus", "A bus, sunk on its axles. Someone lives in it.", "tree", "A tree, growing out of the road.", "tree_dead", "A dead tree, white as bone.", "bush", "A thicket of brambles and wild roses.", "lamp", "A rusted lamp post. No one remembers it lit.", "sign", "A green sign, its words long since rusted away.", "hydrant", "A red iron stump. Water once came out of it.", "campfire", "A fire, crackling. It's warm.", "tent", "A patched tent. Someone's home.", "palisade", "A wall of sharpened stakes.", "garden", "Beans, squash and tomatoes, carefully tended.", "forge", "The forge roars.", "cauldron", "Something green, bubbling. It smells of mint.", "bars", "Iron bars.", "throne", "A throne of gold.", "gate", "A gate.", "ward", "The Moon Ward.", "console", "Old machines, still blinking."]).get(t);
      if ($n.startswith(t, "b_")) {
        what = "A ruin, its doors long gone or bricked up.";
      }
      if ((self.area.kind === "world")) {
        what = WILD_LOOK.get(t, what);
      }
      if ($T(what)) {
        self.say(what, "info");
      }
      self.sound.play("bump");
      return null;
    },
    open_loot: function (x, y) {
      const self = this;
      let a, p, key, r, bonus, n, found, w, arm;
      { const $764 = self.area, $765 = self.p;
        a = $764;
        p = $765;
      }
      a.loot.discard([x, y]);
      key = a.key;
      if ((a.kind === "dungeon")) {
        self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(key, 1), $get(key, 2), x, y]));
        $set($get(a.grid, y), x, "rubble_low");
      } else {
        self.flags.add($fmt("loot:%s:%s:%d:%d", [$get(key, 1), $get(key, 2), x, y]));
        $set($get(a.grid, y), x, "floor");
      }
      self.sound.play("gold");
      r = random.random();
      bonus = (($get(p, "cls") === "Scavenger") ? 1 : 0);
      n = $add($mul(roll("2d10"), $max2(1, $get(p, "level"))), $mul(bonus, roll("2d6")));
      { const $766 = p, $767 = "coins"; $set($766, $767, $iadd($get($766, $767), n)); }
      found = [$fmt1("%d coins", n)];
      if ((r < 0.3)) {
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        $n.append(found, "a pot of salve");
      } else if ((r < 0.5)) {
        self.find_ammo();
      } else if ((r < 0.62)) {
        $set($get(p, "usage"), "torches", $max2(6, $get(p, "usage").get("torches", 0)));
        $n.append(found, "torches");
      } else if ((r < (0.72 + (0.1 * bonus)))) {
        w = random.choice(["Axe", "Sword", "Spear", "Mace", "Bow", "Laser Pistol", "Old Rifle", "Laser Rifle"]);
        if (!$in(w, $get(p, "weapons"))) {
          $n.append($get(p, "weapons"), w);
          $n.append(found, $get(WEAPONS, w).desc);
        }
      } else if ((r < 0.8)) {
        arm = random.choice(["scrap mail", "riot armor", "large shield"]);
        if ($in(arm, SHIELDS)) {
          if (!($T($get(p, "shield")))) {
            { const $768 = arm, $769 = $get($get(SHIELDS, arm), 0);
              $set(p, "shield", $768);
              $set(p, "shield_hits", $769);
            }
            $n.append(found, ("a " + arm));
          }
        } else if (!$in(arm, $get(p, "armors"))) {
          $n.append($get(p, "armors"), arm);
          $n.append(found, arm);
        }
      }
      self.say($fmt1("You break it open: %s.", $n.join(", ", found)), "gold");
      self.end_turn();
      return null;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, day, mob;
      { const $770 = self.p, $771 = self.area;
        p = $770;
        a = $771;
      }
      before = self.phase();
      day = $get(self.clock(), 0);
      self.turn = (self.turn + 1);
      if (!$eq($get(self.clock(), 0), day)) {
        self.new_day();
      }
      self.timers();
      if (!$eq(self.phase(), before)) {
        self.phase_news();
      }
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
        return null;
      }
      if (($T($get(p, "poison")) && ($get(p, "hp") <= 0))) {
        self.out_of_action("The poison");
        return null;
      }
      self.render();
      for (const $772 of $b.list(a.mobs)) {
        mob = $772;
        if (($T(self.overlay) || ($get(p, "hp") <= 0) || (self.area !== a))) {
          return null;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.monster_act(mob);
        } else {
          self.wander(mob);
        }
      }
      if ((a.kind === "city")) {
        self.spawn_city();
      } else if ((a.kind === "world")) {
        self.spawn_world();
      }
      self.render();
      return null;
    },
    phase_news: function () {
      const self = this;
      let a, where;
      a = self.area;
      if ((a.kind === "city")) {
        where = $get($get(CITIES, self.city), "name");
      } else if ((a.kind === "world")) {
        where = "the wilds";
      } else {
        return null;
      }
      self.say($mod($get($d(["dawn", "Grey dawn over %s.", "day", "The sun is up over %s.", "dusk", "The sun goes down red over %s.", "night", "Night in %s. The Red Shard climbs."]), self.phase()), where), "info");
      return null;
    },
    can_go: function (mob, x, y) {
      const self = this;
      let a, t, traits;
      a = self.area;
      if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || $eq([x, y], self.pos))) {
        return false;
      }
      t = $get($get(a.grid, y), x);
      traits = ($T(mob.kind) ? $get(ENEMIES, mob.kind).traits : "");
      if ($in(t, WATER)) {
        return $in("swim", traits);
      }
      if ((a.kind === "city")) {
        return ($in(t, CITY_GROUND) && !$in([x, y], a.links));
      }
      if ((a.kind === "world")) {
        return ($in(t, WILD_GROUND) && !$in([x, y], a.links));
      }
      if ((a.kind === "inside")) {
        return $in(t, INSIDE_FLOOR);
      }
      if ((t === "pool")) {
        return true;
      }
      return ($in(t, DUNGEON_FLOOR) || (t === "glyph"));
    },
    monster_act: function (mob) {
      const self = this;
      let e, steps, _, px, py;
      e = $get(ENEMIES, mob.kind);
      if ($T(mob.asleep)) {
        {
          const $773 = self.pos;
          const $774 = $u($773);
          px = $774[0];
          py = $774[1];
        }
        if (((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) <= 1) && (random.random() < 0.3))) {
          mob.asleep = 0;
        } else {
          mob.asleep = (mob.asleep - 1);
          return null;
        }
        if (!$T(mob.asleep)) {
          self.say($fmt1("%s wakes up.", cap(self.the(mob))), "bad");
          mob.aware = true;
        }
        return null;
      }
      if ($T(mob.stun)) {
        mob.stun = (mob.stun - 1);
        return null;
      }
      if (($in("slow", e.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", e.traits) ? 2 : 1);
      for (let $775 = 0, $775e = steps; $775 < $775e; $775 += 1) {
        _ = $775;
        if ((!$in(mob, self.area.mobs) || ($get(self.p, "hp") <= 0) || $T(self.overlay))) {
          return null;
        }
        if ($T(self.monster_step(mob, e))) {
          return null;
        }
      }
      return null;
    },
    monster_step: function (mob, e) {
      const self = this;
      let a, px, py, dx, dy, dist, order, sx, sy, sneaky;
      a = self.area;
      {
        const $776 = self.pos;
        const $777 = $u($776);
        px = $777[0];
        py = $777[1];
      }
      { const $778 = $sub(px, mob.x), $779 = $sub(py, mob.y);
        dx = $778;
        dy = $779;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (!$T(mob.aware)) {
        sneaky = $in($get(self.p, "cls"), SNEAKY);
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 8) && (random.random() < ($T(sneaky) ? 0.35 : 0.6))))) {
          mob.aware = true;
          if ($T(mob.boss)) {
            self.boss_cry(mob);
          }
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((($in("coward", e.traits) && $lt(mob.hp, mob.maxhp)) || $T(mob.flee))) {
        mob.flee = Math.max(0, (mob.flee - 1));
        for (const $780 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $781 = $u($780);
          sx = $781[0];
          sy = $781[1];
          if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
            mob.x = $iadd(mob.x, sx);
            mob.y = $iadd(mob.y, sy);
            break;
          }
        }
        return false;
      }
      if ((dist === 1)) {
        $K(self.monster_attack, self, [mob], {ranged: false});
        return true;
      }
      if (($in("ranged", e.traits) && ((dx === 0) || (dy === 0)) && (dist <= 7) && $T(self.line_clear(a, mob.x, mob.y, px, py)) && (random.random() < 0.5))) {
        self.fly(self.line_path([mob.x, mob.y], [px, py]), $d(["slinger", "stone", "apearcher", "spear", "trash", "junk", "gearwitch", "lightning", "malgorath", "goldfire"]).get(mob.kind, "bolt"));
        $K(self.monster_attack, self, [mob], {ranged: true});
        return true;
      }
      order = ((dist <= 16) ? $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null) : [random.choice(DIRS)]);
      for (const $784 of $slice(order, null, 2)) {
        const $785 = $u($784);
        sx = $785[0];
        sy = $785[1];
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          break;
        }
      }
      return false;
    },
    boss_cry: function (mob) {
      const self = this;
      let cry;
      cry = $d(["apeking", "Gorrak beats his chest and roars: 'TINY THING! GORRAK WILL WEAR YOUR SKULL AS A HAT!'", "gearwitch", "Iron Mabel's voice crackles from a dozen speakers: 'Organic. How untidy. Hold still while I improve you.'", "crabbaron", "The Crab Baron rises from the red pool, clacking: 'Another snack walks into my larder!'", "malgorath", "Malgorath rises from his throne, golden fire in his hands: 'You have brought me my stones. How thoughtful. Kneel.'"]).get(mob.kind);
      if ($T(cry)) {
        self.say(cry, "mad");
        self.sound.play(((mob.kind === "malgorath") ? "horror" : "fire"));
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, cid, px, py, rate, kinds, _, x, y;
      a = self.area;
      cid = self.city;
      {
        const $786 = self.pos;
        const $787 = $u($786);
        px = $787[0];
        py = $787[1];
      }
      a.mobs = (($788) => {
        const $r = [];
        let m;
        for (const $789 of $788) {
          m = $789;
          if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 26)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      rate = ((self.phase() === "night") ? 0.04 : 0.008);
      if ((cid === "phila")) {
        rate = (rate / 3);
      }
      if ((random.random() > rate)) {
        return null;
      }
      if (($b.sum((($790) => {
        const $r = [];
        let m;
        for (const $791 of $790) {
          m = $791;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (3 + Math.floor(self.day() / 4)))) {
        return null;
      }
      kinds = $get($get(CITIES, cid), "danger");
      for (let $792 = 0, $792e = 20; $792 < $792e; $792 += 1) {
        _ = $792;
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
    spawn_world: function () {
      const self = this;
      let a, px, py, rate, _, ang, r, x, y, kinds;
      a = self.area;
      {
        const $793 = self.pos;
        const $794 = $u($793);
        px = $794[0];
        py = $794[1];
      }
      a.mobs = (($795) => {
        const $r = [];
        let m;
        for (const $796 of $795) {
          m = $796;
          if (!((!$T(m.hostile) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 20)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      rate = ((self.phase() === "night") ? 0.11 : 0.05);
      if ($in($get($get(a.grid, py), px), ROADWAY)) {
        rate = (rate / 2);
      }
      if (((random.random() > rate) || ($b.sum((($797) => {
        const $r = [];
        let m;
        for (const $798 of $797) {
          m = $798;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (3 + Math.floor(self.day() / 5))))) {
        return null;
      }
      for (let $799 = 0, $799e = 12; $799 < $799e; $799 += 1) {
        _ = $799;
        ang = $mul($mul(random.random(), 2), math.pi);
        r = random.uniform(5, 9);
        { const $800 = (px + $b.round($mul(r, math.cos(ang)))), $801 = (py + $b.round($mul(r, math.sin(ang))));
          x = $800;
          y = $801;
        }
        if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || !$in($get($get(a.grid, y), x), WILD_GROUND) || $in([x, y], a.links))) {
          continue;
        }
        kinds = $get(WILDS_DANGER, nearest_city(x, y));
        if ($in($get($get(a.grid, y), x), ["moonfall", "ash"])) {
          kinds = ["ghost", "ghoul"];
        }
        $n.append(a.mobs, make_monster(random.choice(kinds), x, y));
        return null;
      }
      return null;
    },
    powerful: function (mob) {
      const self = this;
      return (mob.hd >= ($get(self.p, "level") + 2));
    },
    attack: $f(function (mob, free = false, ranged = false) {
      const self = this;
      let p, wname, w, e, unready, adv, ok, r, dmg;
      p = self.p;
      wname = ($T(ranged) ? $get(p, "ranged") : $get(p, "melee"));
      w = $get(WEAPONS, wname);
      e = $get(ENEMIES, mob.kind);
      unready = (!$T(mob.aware) || $or(mob.asleep, () => mob.stun));
      adv = 0;
      if (($T(unready) && $in($get(p, "cls"), $bits("|", SNEAKY, new $S(["Raptor"]))))) {
        adv = (adv + 1);
      }
      if (($T(mob.asleep) || $T(mob.stun))) {
        adv = (adv + 1);
      }
      if (!($T(self.in_class(wname)))) {
        adv = (adv - 1);
      }
      if ($T(self.powerful(mob))) {
        adv = (adv - 1);
      }
      if (($T(ranged) && (($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) <= 1))) {
        adv = (adv - 1);
      }
      {
        const $803 = $K(self.test, self, [($T(ranged) ? "DEX" : "STR"), adv], {label: $fmt("%s, %s", [($T(ranged) ? "Dexterity" : "Strength"), ($T(ranged) ? "shooting" : "attacking")]), penalty: ($T(w.twohand) ? 2 : 0), physical: true});
        const $804 = $u($803);
        ok = $804[0];
        r = $804[1];
      }
      mob.aware = true;
      if (!$T(ok)) {
        if ((r === 20)) {
          $set(p, "held", 1);
          self.say("You fumble and stumble: you'll lose a moment getting your feet back.", "bad");
        } else {
          self.say($fmt("You %s %s, and miss.", [($T(ranged) ? "shoot at" : "swing at"), self.the(mob)]), "info");
        }
        self.sound.play("miss");
        return null;
      }
      if (($T(unready) && ($get(p, "cls") === "Scavenger"))) {
        dmg = $add(roll("2d6"), $get(p, "level"));
        self.say("From the shadows!", "good");
      } else {
        dmg = ((self.damage_die() > 1) ? roll($fmt1("1d%d", self.damage_die())) : 1);
      }
      if ($T(w.twohand)) {
        dmg = (dmg + 2);
      }
      if ((r === 1)) {
        dmg = $mul(dmg, 2);
        self.say("A critical blow!", "good");
      }
      $K(self.harm, self, [mob, dmg, $fmt1("You hit %s", self.the(mob))], {weapon: true});
      return null;
    }, ["mob", "free", "ranged"]),
    harm: $f(function (mob, dmg, text, weapon = true, magic = false) {
      const self = this;
      let e;
      e = $get(ENEMIES, mob.kind);
      mob.aware = true;
      mob.asleep = 0;
      if (!$T(magic)) {
        dmg = $max2(0, $sub(dmg, e.armor));
      }
      if (($in("resist", e.traits) && !$T(magic))) {
        dmg = Math.floor(dmg / 2);
      }
      self.flash(mob.x, mob.y);
      if ((dmg <= 0)) {
        self.say((text + ", but it glances off."), "info");
        self.sound.play("miss");
        return null;
      }
      if ($in("mook", e.traits)) {
        mob.hp = 0;
      } else {
        mob.hp = $sub(mob.hp, dmg);
      }
      if ((mob.hp <= 0)) {
        self.say($fmt("%s: %d damage.", [text, dmg]), "good");
        self.down(mob);
        return null;
      }
      self.sound.play("hit");
      self.say($fmt("%s: %d damage%s.", [text, dmg, ((mob.hp <= Math.floor(mob.maxhp / 3)) ? ", and it's badly hurt" : "")]), "good");
      return null;
    }, ["mob", "dmg", "text", "weapon", "magic"]),
    down: function (mob) {
      const self = this;
      let a, e;
      a = self.area;
      e = $get(ENEMIES, mob.kind);
      self.tally("foes");
      self.sound.play("kill");
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      if ((mob.kind === "malgorath")) {
        self.flags.add("won");
        self.say("Malgorath the Gilded screams, and the gold runs off him like wax. Far above, the Red Shard flickers, and fades to a dull ember.", "quest");
        self.sound.play("quest");
        self.save();
        self.shell.after(1200, $attr(self, "show_won"));
        return null;
      }
      self.say($fmt("%s %s.", [cap(self.the(mob)), ($in("robot", e.traits) ? "falls apart in a shower of sparks" : ($in("undead", e.traits) ? "crumbles to dust" : "is dead"))]), "good");
      if ($T(mob.stone)) {
        $set(a.items, [mob.x, mob.y], "moonstone");
        self.flags.add(("boss:" + mob.stone));
        self.say("Something rolls from the warlord's grip, glowing: a Moonstone!", "gold");
      } else if (($in("human", e.traits) && !$in([mob.x, mob.y], a.items) && (random.random() < 0.5))) {
        $set(a.items, [mob.x, mob.y], "coins");
      }
      if (((a.kind_of === "pen") && !((($806) => {
        let m;
        for (const $807 of $806) {
          m = $807;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)))) {
        self.flags.add(("pen_won:" + a.city));
        self.say("The pen is yours. The captives stare at you, not daring to hope. (Walk into them.)", "quest");
      }
      return null;
    },
    monster_attack: $f(function (mob, ranged = false) {
      const self = this;
      let p, e, name, adv, stat, ok, r, dmg;
      p = self.p;
      e = $get(ENEMIES, mob.kind);
      name = cap(self.the(mob));
      adv = 0;
      if ($T(self.powerful(mob))) {
        adv = (adv - 1);
      }
      if ((($get(p, "cls") === "Urchin") && (mob.hd >= 3))) {
        adv = (adv + 1);
      }
      stat = ($T(ranged) ? "DEX" : "STR");
      {
        const $809 = $K(self.test, self, [stat, adv], {label: $fmt("%s, %s", [$get(STAT_NAMES, stat), ($T(ranged) ? "dodging" : "blocking")]), physical: true});
        const $810 = $u($809);
        ok = $810[0];
        r = $810[1];
      }
      if ((!$T(ok) && $T(self.destiny_auto) && ($get(p, "destiny") > 0) && ($get(p, "hp") <= (roll($get(HD_DAMAGE, $min2(10, mob.hd))) + 1)))) {
        { const $811 = p, $812 = "destiny"; $set($811, $812, ($get($811, $812) - 1)); }
        self.say($fmt1("Destiny! You roll again. (%d left)", $get(p, "destiny")), "gold");
        {
          const $814 = $K(self.test, self, [stat, adv], {label: $fmt1("%s, again", $get(STAT_NAMES, stat)), physical: true});
          const $815 = $u($814);
          ok = $815[0];
          r = $815[1];
        }
      }
      if ($T(ok)) {
        self.say($fmt("%s %s with %s; you %s.", [name, ($T(ranged) ? "shoots at you" : "comes at you"), e.weapon, ($T(ranged) ? "duck" : "turn it aside")]), "info");
        self.sound.play("miss");
        if (((r === 1) && !$T(ranged))) {
          self.say("An opening! You strike back.", "good");
          $K(self.attack, self, [mob], {free: true});
        }
        return null;
      }
      dmg = roll($get(HD_DAMAGE, $min2(10, mob.hd)));
      if ((r === 20)) {
        dmg = $mul(dmg, 2);
        self.say("A terrible blow!", "bad");
      }
      if (($in("shock", e.traits) && ($get(p, "cls") === "Robot"))) {
        dmg = $mul(dmg, 2);
        self.say("Lightning! Your circuits scream.", "bad");
      }
      $K(self.take_damage, self, [dmg, $fmt("%s, with %s", [name, e.weapon])], {armor: (mob.kind !== "malgorath")});
      if (($get(p, "hp") <= 0)) {
        return null;
      }
      if (($in("venom", e.traits) && ($get(p, "cls") !== "Robot"))) {
        if (!($T($get($K(self.test, self, ["CON", (($get(p, "cls") === "Barbarian") ? 1 : 0)], {label: "Constitution, against the venom"}), 0)))) {
          $set(p, "poison", $max2($get(p, "poison"), 120));
          self.say("Venom burns in your veins. Poisoned!", "bad");
        }
      }
      if (($in("grab", e.traits) && !($T($get(p, "held"))))) {
        $set(p, "held", 2);
        self.say($fmt1("%s grabs you and holds on!", name), "bad");
      }
      return null;
    }, ["mob", "ranged"]),
    take_damage: $f(function (dmg, text, armor = true) {
      const self = this;
      let p, rp;
      p = self.p;
      rp = ($T(armor) ? self.armor_rp() : 0);
      dmg = $max2(0, $sub(dmg, rp));
      if (((dmg >= 4) && $T($get(p, "shield")) && $T(armor))) {
        { const $819 = p, $820 = "shield_hits"; $set($819, $820, ($get($819, $820) - 1)); }
        self.say($fmt("%s: your %s takes the blow%s!", [text, $get(p, "shield"), (($get(p, "shield_hits") <= 0) ? " and shatters" : "")]), "info");
        if (($get(p, "shield_hits") <= 0)) {
          $set(p, "shield", null);
        }
        return null;
      }
      if ($lt(self.turn, $get(p, "until").get("hide", -1))) {
        dmg = Math.floor((dmg + 1) / 2);
      }
      if ((dmg <= 0)) {
        self.say($fmt1("%s: your armor takes it.", text), "info");
        return null;
      }
      self.flash(...self.pos);
      self.sound.play("hurt");
      { const $821 = p, $822 = "hp"; $set($821, $822, $sub($get($821, $822), dmg)); }
      self.say($fmt("%s: %d damage!%s", [text, dmg, (($get(p, "hp") > 0) ? $fmt1(" (%d left)", $get(p, "hp")) : "")]), "bad");
      if ((($get(p, "cls") === "Beastman") && (($823) => (0 < $823) && ($823 <= Math.floor($get(p, "maxhp") / 2)))($get(p, "hp")) && !($T(self.used_today("hide"))))) {
        self.use_today("hide");
        $set($get(p, "until"), "hide", ($add(self.turn, $get(p, "level")) + 4));
        self.say("Your hide thickens like bark. (Thick Hide: half damage for a while.)", "good");
      }
      if (($get(p, "hp") <= 0)) {
        self.out_of_action(text);
      }
      return null;
    }, ["dmg", "text", "armor"]),
    out_of_action: function (text) {
      const self = this;
      let p, r, day, lost, a, m, pos, where_, s;
      p = self.p;
      $set(p, "hp", 0);
      self.walking = null;
      self.aim = null;
      self.flights = [];
      self.say("You go down...", "bad");
      self.sound.play("death");
      r = random.randint(1, 10);
      self.say($fmt("[Out of Action: %d. %s]", [r, $get(OOFA, r)]), "roll");
      if (((r >= 6) && ($get(p, "destiny") > 0) && $T(self.destiny_auto))) {
        { const $824 = p, $825 = "destiny"; $set($824, $825, ($get($824, $825) - 1)); }
        r = random.randint(1, 10);
        self.say($fmt("Destiny! You roll again: %d. %s", [r, $get(OOFA, r)]), "gold");
      }
      if ((r === 10)) {
        self.hero_dead(text);
        return null;
      }
      day = (self.turn + DAY);
      if ((r === 3)) {
        $set($get(p, "until"), "fathead", (self.turn + 60));
      } else if ((r === 4)) {
        { const $828 = p, $829 = "temp"; $set($828, $829, $iadd($get($828, $829), (($826) => {
          const $r = [];
          let s;
          for (const $827 of $826) {
            s = $827;
            $r.push([s, 2, day]);
          }
          return $r;
        })(["STR", "DEX", "CON"]))); }
      } else if ((r === 5)) {
        { const $832 = p, $833 = "temp"; $set($832, $833, $iadd($get($832, $833), (($830) => {
          const $r = [];
          let s;
          for (const $831 of $830) {
            s = $831;
            $r.push([s, 2, day]);
          }
          return $r;
        })(["INT", "WIS"]))); }
      } else if ((r === 6 || r === 7 || r === 8 || r === 9)) {
        s = $get($d([6, random.choice(["STR", "DEX"]), 7, random.choice(["INT", "WIS"]), 8, "CHA", 9, "DEX"]), r);
        $set($get(p, "stats"), s, Math.max(3, ($get($get(p, "stats"), s) - 2)));
      }
      $set(p, "temp", (($834) => {
        const $r = [];
        let t;
        for (const $835 of $834) {
          t = $835;
          if (!($gt($get(t, 2), self.turn))) continue;
          $r.push(t);
        }
        return $r;
      })($get(p, "temp")));
      $set(p, "hp", roll("1d4"));
      $set(p, "held", 0);
      $set(p, "poison", 0);
      lost = Math.floor($get(p, "coins") / 2);
      { const $836 = p, $837 = "coins"; $set($836, $837, ($get($836, $837) - lost)); }
      a = self.area;
      if ((a.kind === "dungeon")) {
        pos = a.start;
        where_ = "near the way in";
      } else if (((a.kind === "city") && (self.city === "phila"))) {
        a = self.get_area(["bld", "phila", "healer"]);
        pos = a.start;
        where_ = "in the House of Mending";
      } else {
        pos = a.start;
        where_ = "where someone dragged you";
      }
      for (const $838 of self.area.mobs) {
        m = $838;
        if ($T(m.hostile)) {
          m.aware = false;
        }
      }
      $K(self.pass_time, self, [120], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      self.say($fmt("You come to %s, two hours later, with %d hit point%s%s.", [where_, $get(p, "hp"), (($get(p, "hp") === 1) ? "" : "s"), (lost ? $fmt(" and lighter by %d coin%s", [lost, ((lost === 1) ? "" : "s")]) : "")]), "bad");
      self.enter(a, pos, "stairs");
      return null;
    },
    hero_dead: function (text) {
      const self = this;
      let p, stones;
      p = self.p;
      self.tally("deaths");
      self.overlay = "lost";
      stones = $b.len($get(p, "stones"));
      self.pages = [$n.join("\n", [$fmt1("THE END OF %s", $n.upper($get(p, "name"))), "", $n.join("\n", wrap($fmt("%s, the %s, fell in %s on %s, cut down by %s.", [$get(p, "name"), $n.lower($get(p, "cls")), self.area.name, self.date_text(), $n.lower($get($n.split(text, ","), 0))]), 52)), "", $n.join("\n", wrap($fmt("%s Moonstone%s won, %d slave pen%s broken, %d foes laid low. The Free Hold will sing about you, a little.", [(stones || "No"), ((stones === 1) ? "" : "s"), $b.sum((($840) => {
        const $r = [];
        let f;
        for (const $841 of $840) {
          f = $841;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags)), (($b.sum((($842) => {
        const $r = [];
        let f;
        for (const $843 of $842) {
          f = $843;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags)) === 1) ? "" : "s"), self.tallies.get("foes", 0)]), 52)), "", "Press any key to begin a new legend."])];
      self.page = 0;
      self.overlay_text = $get(self.pages, 0);
      forget_saved();
      self.render();
      return null;
    },
    ready_fire: function () {
      const self = this;
      let p, w, ammo;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      w = $get(p, "ranged");
      if (!$T(w)) {
        self.say("You've nothing to shoot with. (Wield a bow, sling, blowgun or gun: U.)", "info");
        return null;
      }
      ammo = $get(WEAPONS, w).ammo;
      if (!($T($get(p, "usage").get(ammo)))) {
        self.say($fmt1("You're out of %s.", ammo), "bad");
        return null;
      }
      self.aim = ["fire"];
      self.say($fmt1("Fire %s which way? (a direction; anything else to cancel)", $get(WEAPONS, w).desc), "you");
      return null;
    },
    aimed: function (dx, dy) {
      const self = this;
      let what;
      what = self.aim;
      self.aim = null;
      if (($get(what, 0) === "fire")) {
        self.fire(dx, dy);
      } else if (($get(what, 0) === "firebolt")) {
        self.firebolt(dx, dy);
      }
      return null;
    },
    target_in_line: function (dx, dy, reach) {
      const self = this;
      let a, x, y, path, _, mob;
      a = self.area;
      {
        const $844 = self.pos;
        const $845 = $u($844);
        x = $845[0];
        y = $845[1];
      }
      path = [];
      for (let $846 = 0, $846e = reach; $846 < $846e; $846 += 1) {
        _ = $846;
        { const $847 = $add(x, dx), $848 = $add(y, dy);
          x = $847;
          y = $848;
        }
        if ((!($T(a.inside(x, y))) || (!$in($get($get(a.grid, y), x), WALKABLE) && !$in($get($get(a.grid, y), x), WATER) && ($get($get(a.grid, y), x) !== "pool")))) {
          break;
        }
        $n.append(path, [x, y]);
        mob = a.mob_at(x, y);
        if (($T(mob) && $T(mob.hostile))) {
          return [mob, path];
        }
      }
      return [null, path];
    },
    fire: function (dx, dy) {
      const self = this;
      let p, w, ammo, mob, path;
      p = self.p;
      w = $get(p, "ranged");
      ammo = $get(WEAPONS, w).ammo;
      {
        const $849 = self.target_in_line(dx, dy, 8);
        const $850 = $u($849);
        mob = $850[0];
        path = $850[1];
      }
      self.sound.play(((ammo === "energy cells" || ammo === "rifle rounds") ? "shot" : "throw"));
      self.fly(path, $get(MISSILE, ammo));
      if ((mob == null)) {
        self.say("You shoot, and hit nothing.", "info");
      } else {
        $K(self.attack, self, [mob], {ranged: true});
      }
      self.use_up(ammo, $fmt1("You reach for more %s", ammo));
      self.end_turn();
      return null;
    },
    fly: function (path, tile) {
      const self = this;
      $n.append(self.flights, [$b.list($slice(path, null, 12)), tile]);
      if (($b.len(self.flights) === 1)) {
        self.fly_step();
      }
      return null;
    },
    cast_menu: function () {
      const self = this;
      let p, items, left;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if (($get(p, "cls") === "Sorcerer")) {
        if ($lt(self.turn, $get(p, "until").get("burnt", -1))) {
          self.say("The magic is burnt out of you until tomorrow.", "bad");
          return null;
        }
        items = (($852) => {
          const $r = [];
          let s, d;
          for (const $853 of $852) {
            const $854 = $u($853);
            s = $854[0];
            d = $854[1];
            $r.push([$fmt("%s: %s", [s, d]), (($s) => ((s = $s) => self.cast(s)))(s)]);
          }
          return $r;
        })(SPELLS.items());
        self.open_menu("Cast a spell (an Intelligence test)", $add(items, [["Nothing", (() => null)]]));
      } else if (($get(p, "cls") === "Death Priest")) {
        left = self.miracles_left();
        if (!$T(left)) {
          self.say("The dead are silent. No more miracles today.", "info");
          return null;
        }
        items = (($855) => {
          const $r = [];
          let s, d;
          for (const $856 of $855) {
            const $857 = $u($856);
            s = $857[0];
            d = $857[1];
            $r.push([$fmt("%s: %s", [s, d]), (($s) => ((s = $s) => self.miracle(s)))(s)]);
          }
          return $r;
        })(MIRACLES.items());
        self.open_menu($fmt1("Call a miracle (%d left today)", left), $add(items, [["Nothing", (() => null)]]));
      } else {
        self.say($fmt1("You've no magic. Your %s will have to do.", $get($n.split($get(WEAPONS, $get(p, "melee")).desc), -1)), "info");
      }
      return null;
    },
    miracles_left: function () {
      const self = this;
      let p, n, used;
      p = self.p;
      n = (2 + Math.floor(($get(p, "level") - 1) / 2));
      used = $get(p, "used").get("miracles", [0, 0]);
      if (!$eq($get(used, 0), self.day())) {
        used = [self.day(), 0];
      }
      return Math.max(0, (n - $get(used, 1)));
    },
    spend_miracle: function () {
      const self = this;
      let used;
      used = $get(self.p, "used").get("miracles", [0, 0]);
      if (!$eq($get(used, 0), self.day())) {
        used = [self.day(), 0];
      }
      { const $858 = used, $859 = 1; $set($858, $859, ($get($858, $859) + 1)); }
      $set($get(self.p, "used"), "miracles", used);
      return null;
    },
    cast: function (spell) {
      const self = this;
      let p, ok, r, n, m;
      p = self.p;
      {
        const $861 = $K(self.test, self, ["INT"], {label: $fmt1("Intelligence, casting %s", spell)});
        const $862 = $u($861);
        ok = $862[0];
        r = $862[1];
      }
      self.sound.play("spell");
      if (!$T(ok)) {
        if ((r === 20)) {
          $set($get(p, "until"), "burnt", (self.turn + DAY));
          self.say("The spell twists in your hands and burns the magic out of you for a day!", "bad");
        } else {
          self.say("The words come out wrong. Nothing happens.", "info");
        }
        self.end_turn();
        return null;
      }
      if ((spell === "Firebolt")) {
        self.aim = ["firebolt"];
        self.say("Firebolt: which way?", "you");
        return null;
      }
      if ((spell === "Sleep")) {
        n = 0;
        for (const $863 of $b.list(self.area.mobs)) {
          m = $863;
          if (($T(m.hostile) && $in([m.x, m.y], self.visible) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 4) && (m.hd < ($get(p, "level") + 3)) && !$T(m.boss) && !($T($bits("&", new $S(["undead", "robot"]), new $S($n.split($get(ENEMIES, m.kind).traits))))))) {
            m.asleep = (20 + $mul(roll("1d6"), $get(p, "level")));
            n = (n + 1);
          }
        }
        self.say($fmt1("A grey mist rolls out. %s", (n ? $fmt("%d foe%s nod%s off.", [n, ((n === 1) ? "" : "s"), ((n === 1) ? "s" : "")]) : "Nothing close by is sleepy enough.")), "good");
      } else if ((spell === "Ward")) {
        $set($get(p, "until"), "ward", (self.turn + 60));
        self.say("A shimmering ward wraps you. (Soaks 2 more for an hour.)", "good");
      } else if ((spell === "Mend")) {
        self.heal($add(roll("1d6"), $get(p, "level")), "Your wounds knit");
      }
      self.end_turn();
      return null;
    },
    firebolt: function (dx, dy) {
      const self = this;
      let mob, path;
      {
        const $864 = self.target_in_line(dx, dy, 8);
        const $865 = $u($864);
        mob = $865[0];
        path = $865[1];
      }
      self.fly(path, "firebolt");
      self.sound.play("fire");
      if ((mob == null)) {
        self.say("The firebolt splashes against the wall.", "info");
      } else {
        $K(self.harm, self, [mob, $add(roll("2d6"), $get(self.p, "level")), $fmt1("Moonfire engulfs %s", self.the(mob))], {magic: true});
      }
      self.end_turn();
      return null;
    },
    miracle: function (name) {
      const self = this;
      let p, hd, ok, _, n, m;
      p = self.p;
      self.spend_miracle();
      self.sound.play("chant");
      if ((name === "Heal")) {
        hd = $get($get(CLASSES, $get(p, "cls")), "hd");
        self.heal(roll($fmt1("2d%d", hd)), "The dead lend you their strength");
      } else if ((name === "Heighten")) {
        $set(p, "heighten", 3);
        self.say("The whispers sharpen your senses. (Advantage on your next three tests.)", "good");
      } else if ((name === "Banish")) {
        {
          const $868 = $K(self.test, self, ["WIS"], {label: "Wisdom, banishing"});
          const $869 = $u($868);
          ok = $869[0];
          _ = $869[1];
        }
        n = 0;
        for (const $870 of $b.list(self.area.mobs)) {
          m = $870;
          if (($T(m.hostile) && $in("undead", $get(ENEMIES, m.kind).traits) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6))) {
            n = (n + 1);
            if (($T(ok) && (m.hd <= ($get(p, "level") + 2)))) {
              self.say($fmt1("%s crumbles to dust!", cap(self.the(m))), "good");
              self.down(m);
            } else {
              m.flee = 10;
            }
          }
        }
        if (!n) {
          self.say("There are no restless dead here to banish.", "info");
        } else if (!$T(ok)) {
          self.say("The dead shrink back from you.", "info");
        }
      } else if ((name === "Deathsight")) {
        $set($get(p, "until"), "deathsight", (self.turn + 60));
        self.say("Your eyes cloud over grey; the dark is no darker than dusk. (An hour.)", "good");
      }
      self.end_turn();
      return null;
    },
    heal: function (n, text) {
      const self = this;
      let p, before;
      p = self.p;
      before = $get(p, "hp");
      $set(p, "hp", $min2($get(p, "maxhp"), $add($get(p, "hp"), n)));
      self.sound.play("potion");
      self.say($fmt("%s. (+%d: %d of %d)", [text, $sub($get(p, "hp"), before), $get(p, "hp"), $get(p, "maxhp")]), "good");
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, w, arm, heavy;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if ($T($get(p, "count").get("salve"))) {
        $n.append(items, [$fmt1("Rub on healing salve (%d)", $get($get(p, "count"), "salve")), $attr(self, "use_salve")]);
      }
      if (($T($get(p, "count").get("antidote")) && $T($get(p, "poison")))) {
        $n.append(items, [$fmt1("Drink antivenom (%d)", $get($get(p, "count"), "antidote")), $attr(self, "use_antidote")]);
      }
      if (($T($get(p, "usage").get("rations")) && $T($get(p, "hungry")))) {
        $n.append(items, ["Eat a ration", $attr(self, "eat")]);
      }
      if ($T($get(p, "torch"))) {
        $n.append(items, ["Put out your torch", $attr(self, "torch_off")]);
      } else if ($T($get(p, "usage").get("torches"))) {
        $n.append(items, [$fmt1("Light a torch (d%d)", $get($get(p, "usage"), "torches")), $attr(self, "torch_on")]);
      }
      for (const $871 of $get(p, "weapons")) {
        w = $871;
        if (!$in(w, [$get(p, "melee"), $get(p, "ranged")])) {
          $n.append(items, [$fmt("Wield %s%s", [$get(WEAPONS, w).desc, ($T(self.in_class(w)) ? "" : " (not your class's: Disadvantage)")]), (($w) => ((w = $w) => self.wield(w)))(w)]);
        }
      }
      if ((($get(p, "melee") !== "Fists") && !$in($get(p, "cls"), ["Beastman", "Raptor"]))) {
      }
      for (const $872 of $get(p, "armors")) {
        arm = $872;
        if (!$eq(arm, $get(p, "armor"))) {
          heavy = $gt($get($get(ARMOR, arm), 0), $get($get(CLASSES, $get(p, "cls")), "armor"));
          $n.append(items, [$fmt("Wear %s%s", [arm, ($T(heavy) ? " (too heavy for you: Disadvantage)" : "")]), (($arm) => ((arm = $arm) => self.wear(arm)))(arm)]);
        }
      }
      if ($T($get(p, "armor"))) {
        $n.append(items, [$fmt1("Take off %s", $get(p, "armor")), (() => self.wear(null))]);
      }
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    use_salve: function () {
      const self = this;
      let p;
      p = self.p;
      { const $873 = $get(p, "count"), $874 = "salve"; $set($873, $874, ($get($873, $874) - 1)); }
      self.heal((roll("1d6") + 2), "The salve stings, then soothes");
      self.end_turn();
      return null;
    },
    use_antidote: function () {
      const self = this;
      let p;
      p = self.p;
      { const $875 = $get(p, "count"), $876 = "antidote"; $set($875, $876, ($get($875, $876) - 1)); }
      $set(p, "poison", 0);
      self.say("The antivenom tastes of copper. The burning fades.", "good");
      self.end_turn();
      return null;
    },
    eat: function () {
      const self = this;
      let p;
      p = self.p;
      self.use_up("rations", "You eat");
      $set(p, "hungry", false);
      self.say("That's better.", "good");
      self.end_turn();
      return null;
    },
    torch_on: function () {
      const self = this;
      $set(self.p, "torch", true);
      self.say("You light a torch.", "info");
      self.end_turn();
      return null;
    },
    torch_off: function () {
      const self = this;
      $set(self.p, "torch", false);
      self.say("You put out your torch.", "info");
      self.end_turn();
      return null;
    },
    wield: function (w) {
      const self = this;
      let p;
      p = self.p;
      if ($T($get(WEAPONS, w).ranged)) {
        $set(p, "ranged", w);
      } else {
        $set(p, "melee", w);
      }
      self.say($fmt1("You ready %s.", $get(WEAPONS, w).desc), "info");
      self.end_turn();
      return null;
    },
    wear: function (arm) {
      const self = this;
      let p;
      p = self.p;
      if ((($get(p, "cls") === "Robot") && $T(arm))) {
        self.say("It doesn't fit over your plating.", "info");
        return null;
      }
      $set(p, "armor", arm);
      self.say($fmt1("You %s.", ($T(arm) ? ("put on the " + arm) : "take off your armor")), "info");
      $K(self.pass_time, self, [10], {quiet: true});
      self.render();
      return null;
    },
    search: function () {
      const self = this;
      let a, p, ok, _, found, px, py, x, y, what;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      p = self.p;
      {
        const $879 = $K(self.test, self, ["WIS", (($get(p, "cls") === "Scavenger") ? 1 : 0)], {label: "Wisdom, searching"});
        const $880 = $u($879);
        ok = $880[0];
        _ = $880[1];
      }
      $K(self.pass_time, self, [9], {quiet: true});
      found = false;
      {
        const $882 = self.pos;
        const $883 = $u($882);
        px = $883[0];
        py = $883[1];
      }
      if ($T(ok)) {
        for (const $884 of $b.list(a.hidden.items())) {
          const $885 = $u($884);
          const $886 = $u($885[0]);
          x = $886[0];
          y = $886[1];
          what = $885[1];
          if ((($b.abs($sub(x, px)) <= 2) && ($b.abs($sub(y, py)) <= 2))) {
            $del(a.hidden, [x, y]);
            $set(a.items, [x, y], what);
            found = true;
          }
        }
        for (const $887 of $b.list(a.traps)) {
          const $888 = $u($887);
          x = $888[0];
          y = $888[1];
          if ((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 4)) {
            a.traps.discard([x, y]);
            $set(a.items, [x, y], "trap");
            self.say($fmt1("A trap, %s.", where([px, py], [x, y])), "good");
            found = true;
          }
        }
      }
      self.say(($T(found) ? "You find something!" : "You search carefully, and find nothing."), ($T(found) ? "good" : "info"));
      self.end_turn();
      return null;
    },
    rest: function () {
      const self = this;
      let a, p, used;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      p = self.p;
      if ((($889) => {
        let m;
        for (const $890 of $889) {
          m = $890;
          if (($T(m.hostile) && ($in([m.x, m.y], self.visible) || (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6)))) return true;
        }
        return false;
      })(a.mobs)) {
        self.say("Not with foes about.", "bad");
        return null;
      }
      self.say("You sit with your back to a wall and rest an hour.", "info");
      $K(self.pass_time, self, [60], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      if (!($T(self.used_today("rest")))) {
        self.use_today("rest");
        self.heal(roll($fmt1("1d%d", $get($get(CLASSES, $get(p, "cls")), "hd"))), "The rest does you good");
      } else {
        self.say("You've rested once today already; it doesn't help much more.", "info");
      }
      if ((($get(p, "cls") === "Death Priest") && !($T(self.used_today("recharge"))) && (self.miracles_left() === 0))) {
        self.use_today("recharge");
        if ($T(self.luck())) {
          used = $get(p, "used").get("miracles", [self.day(), 0]);
          $set(used, 1, Math.max(0, ($get(used, 1) - 1)));
          $set($get(p, "used"), "miracles", used);
          self.say("The dead stir again: one more miracle today.", "good");
        }
      }
      if (((a.kind !== "inside") && (random.randint(1, 6) === 1))) {
        self.ambush("Something found you while you rested!");
      }
      self.render();
      return null;
    },
    ambush: $f(function (text, n = 1) {
      const self = this;
      let a, kinds, px, py, placed, _, x, y, t, m;
      a = self.area;
      kinds = ((a.kind === "dungeon") ? $get(LAIRS, a.lead).monsters : ((a.kind === "city") ? $get($get(CITIES, self.city), "danger") : ((a.kind === "world") ? $get(WILDS_DANGER, nearest_city(...self.pos)) : null)));
      if (!$T(kinds)) {
        return null;
      }
      {
        const $892 = self.pos;
        const $893 = $u($892);
        px = $893[0];
        py = $893[1];
      }
      placed = 0;
      for (let $894 = 0, $894e = 60; $894 < $894e; $894 += 1) {
        _ = $894;
        if ((placed >= n)) {
          break;
        }
        x = $add(px, random.randint(-4, 4));
        y = $add(py, random.randint(-4, 4));
        if (((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) < 2) || !($T(a.inside(x, y))) || $T(a.mob_at(x, y)))) {
          continue;
        }
        t = $get($get(a.grid, y), x);
        if ((!$in(t, CITY_GROUND) && !$in(t, DUNGEON_FLOOR) && (!$in(t, WILD_GROUND) || $in([x, y], a.links)))) {
          continue;
        }
        m = make_monster(random.choice($slice(kinds, null, 3)), x, y);
        m.aware = true;
        $n.append(a.mobs, m);
        placed = (placed + 1);
      }
      if (placed) {
        self.say(text, "bad");
      }
      return null;
    }, ["text", "n"]),
    travel_to: function (cid) {
      const self = this;
      let p, frm, minutes, city;
      p = self.p;
      frm = self.city;
      minutes = $mul(self.ride_minutes(frm, cid), ($T($get(p, "lizard")) ? 1 : 2));
      if ((self.area.kind === "city")) {
        $set(self.city_pos, frm, $b.list(self.pos));
      }
      self.say($fmt("You set out for %s%s.", [$get($get(CITIES, cid), "name"), ($T($get(p, "lizard")) ? " on your lizard" : "")]), "info");
      $K(self.pass_time, self, [minutes], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      self.city = cid;
      self.cache = (($896) => {
        const $r = new $D();
        let k, v;
        for (const $897 of $896) {
          const $898 = $u($897);
          k = $898[0];
          v = $898[1];
          if (!($in($get(k, 0), ["city", "world"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      city = self.get_area(["city", cid]);
      self.enter(city, ARRIVE, "door");
      self.arrive(cid);
      if (((cid !== "phila") && (random.random() < Math.min(0.8, (minutes / 3000))))) {
        $K(self.ambush, self, [$fmt1("Ambush! %s followed you in off the road.", cap(($get(ENEMIES, $get($get($get(CITIES, cid), "danger"), 0)).name + "s")))], {n: random.randint(1, 2)});
      }
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      if ((mob.role === "captive")) {
        self.free_captives(mob);
        return null;
      }
      self.talk = $d(["mob", mob]);
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt("%s (%s): %s", [mob.name, mob.title, mob.greet]), "talk");
      self.hear(mob.greet);
      if ((mob.role === "elder")) {
        self.elder_turns(mob);
      }
      self.talk_menu();
      return null;
    },
    talk_menu: function () {
      const self = this;
      let t, mob, items, known, k;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      items = [["Name", (() => self.converse("name"))], ["Job", (() => self.converse("job"))], ["News", (() => self.converse("news"))]];
      if ($T(mob.shop)) {
        $n.append(items, ["Trade", (() => self.converse("trade"))]);
      }
      if ((mob.role === "healer")) {
        $n.append(items, ["Heal me", (() => self.converse("heal"))]);
      }
      if ((mob.role === "innkeep")) {
        $n.append(items, ["A bed for the night", (() => self.converse("sleep"))]);
      }
      known = (($901) => {
        const $r = [];
        let k;
        for (const $902 of $901) {
          k = $902;
          if (!(!(k === "job" || k === "news"))) continue;
          $r.push(k);
        }
        return $r;
      })(mob.talk);
      for (const $903 of $b.sorted(self.topics, null, null)) {
        k = $903;
        if ($in(k, known)) {
          $n.append(items, [$n.upper(k), (($k) => ((k = $k) => self.converse(k)))(k)]);
        }
      }
      $n.append(items, ["Bye", $attr(self, "end_talk")]);
      $K(self.open_menu, self, [$fmt1("%s (type a word, or choose)", mob.name), items], {cancel: $attr(self, "end_talk")});
      return null;
    },
    converse: function (word) {
      const self = this;
      let t, mob, w, text, k, v;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      w = $n.lower($n.strip(word));
      self.say($fmt1("> %s", ($T(w) ? w : "bye")), "you");
      if ((w === "" || w === "bye" || w === "farewell")) {
        self.end_talk();
        return null;
      }
      if ((w === "name")) {
        self.npc_say(mob, $fmt1("I'm %s.", mob.name));
      } else if (($n.startswith(w, ["trad", "buy", "shop"]) && $T(mob.shop))) {
        self.shop_menu(mob);
        return null;
      } else if (($n.startswith(w, "heal") && (mob.role === "healer"))) {
        self.healer(mob);
        return null;
      } else if (($n.startswith(w, ["slee", "bed", "room"]) && (mob.role === "innkeep"))) {
        self.sleep_inn(mob);
        return null;
      } else {
        text = null;
        for (const $905 of mob.talk.items()) {
          const $906 = $u($905);
          k = $906[0];
          v = $906[1];
          if (($eq(w, k) || (($b.len(w) >= 4) && $n.startswith(k, $slice(w, null, 4))) || (($b.len(w) >= 4) && $n.startswith(w, $slice(k, null, 4))))) {
            text = v;
            break;
          }
        }
        if ((text == null)) {
          text = random.choice(["Never heard of it.", "Can't help you there.", "Ask someone else.", "Hm? No idea."]);
        }
        self.npc_say(mob, text);
      }
      self.talk_menu();
      return null;
    },
    npc_say: function (mob, text) {
      const self = this;
      self.say($fmt("%s: %s", [mob.name, text]), "talk");
      self.hear(text);
      return null;
    },
    on_entry: function (ev = null) {
      const self = this;
      let text;
      text = $n.strip(self.shell.take_entry());
      if (!$T(self.talk)) {
        return null;
      }
      if ((!$T(text) && $T(self.menu))) {
        self.menu_pick();
        return null;
      }
      self.menu = null;
      self.converse(text);
      return null;
    },
    elder_turns: function (mob) {
      const self = this;
      let p, n, freed;
      p = self.p;
      n = $b.len($get(p, "stones"));
      freed = $b.sum((($907) => {
        const $r = [];
        let f;
        for (const $908 of $907) {
          f = $908;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      if (!$in("met_elder", self.flags)) {
        self.flags.add("met_elder");
        self.npc_say(mob, "You're the one who broke the chain on the Baltimore road, and walked here with it still on. Good. I need someone stubborn. Ask me about the SORCERER.");
        self.npc_say(mob, "And take this: the Hold's gift to the free.");
        { const $909 = p, $910 = "coins"; $set($909, $910, ($get($909, $910) + 20)); }
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        self.say("(+20 coins and a pot of salve.)", "gold");
        return null;
      }
      if (((freed >= 2) && !$in("pens_reward", self.flags))) {
        self.flags.add("pens_reward");
        self.npc_say(mob, "The people you freed are here, every one. They rang the bell till the rope broke. The Hold owes you.");
        self.level_up("The Hold honors you.");
      }
      if (((n === 3) && !$in("told_three", self.flags))) {
        self.flags.add("told_three");
        self.npc_say(mob, "Three stones. I never thought to see it. Go to Washington. Walk into the Moon Ward with them, and end him.");
      } else if (n) {
        self.npc_say(mob, $fmt("%d stone%s. %d to go. The Shard won't wait.", [n, ((n === 1) ? "" : "s"), (3 - n)]));
      }
      return null;
    },
    free_captives: function (mob) {
      const self = this;
      let a, captives, m, cid, n, freed;
      a = self.area;
      if ((($911) => {
        let m;
        for (const $912 of $911) {
          m = $912;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)) {
        self.say($fmt1("%s: 'Behind you!'", mob.name), "talk");
        return null;
      }
      captives = (($913) => {
        const $r = [];
        let m;
        for (const $914 of $913) {
          m = $914;
          if (!((m.role === "captive"))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $915 of captives) {
        m = $915;
        $n.remove(a.mobs, m);
      }
      cid = a.city;
      self.flags.add(("freed:" + cid));
      self.tally("freed", $b.len(captives));
      self.sound.play("quest");
      self.say($fmt1("You break the chains. %d people stumble out into the light. They're heading for the Free Hold, they tell you, and the bell.", $b.len(captives)), "quest");
      n = (roll("2d6") + 5);
      { const $916 = self.p, $917 = "coins"; $set($916, $917, ($get($916, $917) + n)); }
      self.say($fmt1("One presses a purse into your hand: everything they'd hidden from the slavers. (+%d coins)", n), "gold");
      freed = $b.sum((($918) => {
        const $r = [];
        let f;
        for (const $919 of $918) {
          f = $919;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      if (((freed >= 2) && !$in("pens_reward", self.flags))) {
        self.say("(The Elder will want to hear about this.)", "info");
      }
      self.save();
      self.render();
      return null;
    },
    price: function (base, mob) {
      const self = this;
      let haggled;
      haggled = $and(self.talk, () => self.talk.get("haggled"));
      return Math.max(1, $b.int($mul($mul(base, ($T(haggled) ? 0.75 : 1.0)), (($get(self.p, "cls") === "Robot") ? 1.25 : 1))));
    },
    shop_menu: function (mob) {
      const self = this;
      let p, items, kind, what, cost, label;
      p = self.p;
      items = [];
      for (const $920 of $get(SHOP_STOCK, mob.shop)) {
        const $921 = $u($920);
        kind = $921[0];
        what = $921[1];
        if ((kind === "weapon")) {
          cost = $get(WEAPONS, what).cost;
          if ($in(what, $get(p, "weapons"))) {
            continue;
          }
          label = $fmt("%s (%s)", [what, ($T(self.in_class(what)) ? "fine" : "not your class's")]);
        } else if ((kind === "armor")) {
          cost = $get($get(ARMOR, what), 1);
          if ($in(what, $get(p, "armors"))) {
            continue;
          }
          label = $fmt("%s, soaks %d", [what, $get($get(ARMOR, what), 0)]);
        } else if ((kind === "shield")) {
          cost = $get($get(SHIELDS, what), 1);
          if ($T($get(p, "shield"))) {
            continue;
          }
          label = $fmt("%s, stops %d big blow%s", [what, $get($get(SHIELDS, what), 0), (($get($get(SHIELDS, what), 0) === 1) ? "" : "s")]);
        } else if ((kind === "usage")) {
          cost = $get($get(USAGE_ITEMS, what), 1);
          label = $fmt("%s (d%d to d12)", [$get($get(USAGE_ITEMS, what), 0), $get(p, "usage").get(what, 0)]);
        } else if ((kind === "count")) {
          cost = $get(COUNT_COST, what);
          label = $get(COUNTED, what);
        } else {
          cost = LIZARD_COST;
          if ($T($get(p, "lizard"))) {
            continue;
          }
          label = "a riding lizard (the wilds twice as fast)";
        }
        cost = self.price(cost, mob);
        $n.append(items, [$fmt("%s: %d coins", [label, cost]), (($k, $w, $c) => ((k = $k, w = $w, c = $c) => self.buy(mob, k, w, c)))(kind, what, cost)]);
      }
      if ((!($T(self.talk.get("haggled"))) && !($T(self.talk.get("haggle_try"))))) {
        $n.append(items, ["Haggle (Charisma)", (() => self.haggle(mob))]);
      }
      $n.append(items, ["Nothing more", $attr(self, "talk_menu")]);
      $K(self.open_menu, self, [$fmt("%s's goods (you have %d coins)", [mob.name, $get(p, "coins")]), items], {cancel: $attr(self, "talk_menu")});
      return null;
    },
    haggle: function (mob) {
      const self = this;
      let p, ok, _;
      p = self.p;
      $set(self.talk, "haggle_try", true);
      if ((($get(p, "cls") === "Urchin") && !($T(self.used_today("bossy"))))) {
        self.use_today("bossy");
        ok = true;
        self.say($fmt1("You put your hands on your hips and boss %s about until they give in.", mob.name), "you");
      } else {
        {
          const $924 = $K(self.test, self, ["CHA", (($get(p, "cls") === "Robot") ? -1 : 0)], {label: "Charisma, haggling"});
          const $925 = $u($924);
          ok = $925[0];
          _ = $925[1];
        }
      }
      if ($T(ok)) {
        $set(self.talk, "haggled", true);
        self.npc_say(mob, "Fine, fine. A quarter off. Robber.");
      } else {
        self.npc_say(mob, "Ha! The price is the price.");
      }
      self.shop_menu(mob);
      return null;
    },
    buy: function (mob, kind, what, cost) {
      const self = this;
      let p;
      p = self.p;
      if ($lt($get(p, "coins"), cost)) {
        self.npc_say(mob, "Come back with more coins.");
        self.shop_menu(mob);
        return null;
      }
      { const $926 = p, $927 = "coins"; $set($926, $927, $sub($get($926, $927), cost)); }
      self.sound.play("gold");
      if ((kind === "weapon")) {
        $n.append($get(p, "weapons"), what);
        if (($T($get(WEAPONS, what).ranged) && !($T($get(p, "ranged"))))) {
          $set(p, "ranged", what);
        }
        self.say($fmt1("You buy %s. (Wield it with U.)", $get(WEAPONS, what).desc), "gold");
        if (($T($get(WEAPONS, what).ammo) && !($T($get(p, "usage").get($get(WEAPONS, what).ammo))))) {
          $set($get(p, "usage"), $get(WEAPONS, what).ammo, 6);
          self.say($fmt("(%s throws in some %s.)", [mob.name, $get(WEAPONS, what).ammo]), "gold");
        }
      } else if ((kind === "armor")) {
        $n.append($get(p, "armors"), what);
        self.say($fmt1("You buy %s. (Wear it with U.)", what), "gold");
      } else if ((kind === "shield")) {
        { const $928 = what, $929 = $get($get(SHIELDS, what), 0);
          $set(p, "shield", $928);
          $set(p, "shield_hits", $929);
        }
        self.say($fmt1("You buy a %s and sling it on your arm.", what), "gold");
      } else if ((kind === "usage")) {
        $set($get(p, "usage"), what, 12);
        self.say($fmt1("You buy %s. (d12)", $get($get(USAGE_ITEMS, what), 0)), "gold");
      } else if ((kind === "count")) {
        $set($get(p, "count"), what, ($get(p, "count").get(what, 0) + 1));
        self.say($fmt1("You buy %s.", $get(COUNTED, what)), "gold");
      } else {
        $set(p, "lizard", true);
        self.npc_say(mob, "She's called Biscuit. Don't let her eat your boots. Every road's half as long now.");
      }
      self.shop_menu(mob);
      return null;
    },
    healer: function (mob) {
      const self = this;
      let p, lost, cracked, cost;
      p = self.p;
      lost = $sub($get(p, "maxhp"), $get(p, "hp"));
      cracked = (($930) => {
        const $r = [];
        let t;
        for (const $931 of $930) {
          t = $931;
          if (!($gt($get(t, 2), self.turn))) continue;
          $r.push(t);
        }
        return $r;
      })($get(p, "temp"));
      if ((!$T(lost) && !($T($get(p, "poison"))) && !$T(cracked))) {
        self.npc_say(mob, "You're as well as you'll ever be. Shoo.");
        self.talk_menu();
        return null;
      }
      cost = $min2($get(p, "coins"), (2 + Math.floor(lost / 2)));
      { const $932 = p, $933 = "coins"; $set($932, $933, $sub($get($932, $933), cost)); }
      $set(p, "hp", $get(p, "maxhp"));
      $set(p, "poison", 0);
      $set(p, "temp", []);
      $set($get(p, "until"), "fathead", -1);
      $K(self.pass_time, self, [60], {quiet: true});
      self.sound.play("potion");
      self.npc_say(mob, $fmt1("There. Splinted, salved and sewn. %s", ($T(cost) ? $fmt1("That's %d coins.", cost) : "Pay me when you can.")));
      self.talk_menu();
      return null;
    },
    sleep_inn: function (mob) {
      const self = this;
      let p, hd;
      p = self.p;
      if (($get(p, "coins") < 3)) {
        self.npc_say(mob, "Three coins a bed. Come back richer.");
        self.talk_menu();
        return null;
      }
      { const $935 = p, $936 = "coins"; $set($935, $936, ($get($935, $936) - 3)); }
      self.end_talk();
      self.say("You sleep in a real bed, under a real roof.", "info");
      $K(self.pass_time, self, [(8 * 60)], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      hd = $get($get(CLASSES, $get(p, "cls")), "hd");
      self.heal($add(roll($fmt1("1d%d", hd)), roll($fmt1("1d%d", hd))), "You wake rested");
      $set($get(p, "until"), "fathead", -1);
      self.say($fmt1("It's %s.", self.date_text()), "info");
      self.save();
      return null;
    },
    journal: function () {
      const self = this;
      let p, lines, n, freed, note, out, line, lid, who;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "journal")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      lines = ["JOURNAL", "", $fmt1("%s. The Red Shard rises at midnight at the end of day 21:", cap(self.date_text())), $fmt("%d days and %d hours from now.", [Math.floor(self.days_left() / DAY), Math.floor($mod(self.days_left(), DAY) / 60)]), ""];
      n = $b.len($get(p, "stones"));
      if ($in("won", self.flags)) {
        $n.append(lines, "Malgorath is dead. You did it.");
      } else if ((n < 3)) {
        $n.append(lines, $fmt1("Win the three Moonstones from the warlords (%d of 3):", n));
        for (const $938 of [["newyork", "Gorrak the Ape-King, at the top of the Spire, New York"], ["boston", "Iron Mabel the Gearwitch, under the Gold Dome, Boston"], ["baltimore", "the Crab Baron, under the Star Fort, Baltimore"]]) {
          const $939 = $u($938);
          lid = $939[0];
          who = $939[1];
          $n.append(lines, $fmt("  [%s] %s", [($in(lid, $get(p, "stones")) ? "x" : " "), who]));
        }
      } else {
        $n.append(lines, "Take the three Moonstones to the Moon Ward on the Shattered Dome's steps, in Washington, and kill Malgorath.");
      }
      freed = $b.sorted((($940) => {
        const $r = [];
        let f;
        for (const $941 of $940) {
          f = $941;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push($get($get(CITIES, $get($n.split(f, ":"), 1)), "name"));
        }
        return $r;
      })(self.flags), null, null);
      lines = $iadd(lines, ["", $fmt1("Slave pens broken: %s", ($T(freed) ? $n.join(", ", freed) : "none yet"))]);
      lines = $iadd(lines, ["", "The wilds (M shows them): New York is north-east of Philadelphia, and Boston further on up the coast. Baltimore is south-west, on the bay, and Washington beyond it. The old highways join them all, and are safer."]);
      if ($T(self.topics)) {
        lines = $iadd(lines, ["", ("Worth asking about: " + $n.join(", ", $b.sorted(self.topics, null, null)))]);
      }
      for (const $942 of $slice(self.notes, -3)) {
        note = $942;
        lines = $iadd(lines, $add([""], wrap(note, 60)));
      }
      out = [];
      for (const $943 of lines) {
        line = $943;
        out = $iadd(out, (($b.len(line) > 64) ? wrap(line, 64) : [line]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", out);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, c, lines, dice, counted;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      c = $get(CLASSES, $get(p, "cls"));
      lines = [$fmt("%s, %s %s, level %d", [$get(p, "name"), (!$in($get($get(p, "cls"), 0), "AEIOU") ? "a" : "an"), $get(p, "cls"), $get(p, "level")]), ""];
      $n.append(lines, $n.join("   ", (($944) => {
        const $r = [];
        let s;
        for (const $945 of $944) {
          s = $945;
          $r.push($fmt("%s %2d%s", [s, self.stat(s), ($lt(self.stat(s), $get($get(p, "stats"), s)) ? "*" : "")]));
        }
        return $r;
      })(STATS)));
      lines = $iadd(lines, ["", $fmt("Hit points %d of %d (d%d)   Destiny %d   Coins %d", [$get(p, "hp"), $get(p, "maxhp"), $get(c, "hd"), $get(p, "destiny"), $get(p, "coins")]), $fmt("Damage d%d%s   Armor soaks %d%s", [self.damage_die(), ($T($get(WEAPONS, $get(p, "melee")).twohand) ? " +2 (two-handed)" : ""), self.armor_rp(), ($T($get(p, "shield")) ? $fmt(", %s (%d)", [$get(p, "shield"), $get(p, "shield_hits")]) : "")]), ""]);
      $n.append(lines, $fmt("Melee: %s   Ranged: %s", [$get(p, "melee"), $or($get(p, "ranged"), () => "none")]));
      if (($b.len($get(p, "weapons")) > 2)) {
        $n.append(lines, ("Also carrying: " + $n.join(", ", (($946) => {
          const $r = [];
          let w;
          for (const $947 of $946) {
            w = $947;
            if (!(!$in(w, [$get(p, "melee"), $get(p, "ranged")]))) continue;
            $r.push(w);
          }
          return $r;
        })($get(p, "weapons")))));
      }
      $n.append(lines, $fmt("Armor: %s%s", [$or($get(p, "armor"), () => "none"), ($T(self.off_armor()) ? " (too heavy: Disadvantage)" : "")]));
      dice = (($948) => {
        const $r = [];
        let k, v;
        for (const $949 of $948) {
          const $950 = $u($949);
          k = $950[0];
          v = $950[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s d%d", [k, v]));
        }
        return $r;
      })($b.sorted($get(p, "usage").items(), null, null));
      $n.append(lines, ("Supplies: " + $or($n.join(", ", dice), () => "none")));
      counted = (($951) => {
        const $r = [];
        let k, v;
        for (const $952 of $951) {
          const $953 = $u($952);
          k = $953[0];
          v = $953[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s x%d", [$get(COUNTED, k), v]));
        }
        return $r;
      })($get(p, "count").items());
      if ($T(counted)) {
        $n.append(lines, ("Also: " + $n.join(", ", counted)));
      }
      if ($T($get(p, "lizard"))) {
        $n.append(lines, "Riding lizard: Biscuit");
      }
      lines = $iadd(lines, $add([""], wrap($get(c, "special"), 64)));
      if (($get(p, "cls") === "Sorcerer")) {
        lines = $iadd(lines, [("Spells: " + $n.join(", ", SPELLS))]);
      }
      if (($get(p, "cls") === "Death Priest")) {
        lines = $iadd(lines, [$fmt1("Miracles today: %d", self.miracles_left())]);
      }
      lines = $iadd(lines, ["", "* lowered for now by an injury"]);
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    show_won: function () {
      const self = this;
      let p, freed;
      p = self.p;
      freed = $b.sum((($954) => {
        const $r = [];
        let f;
        for (const $955 of $954) {
          f = $955;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      self.pages = [$n.join("\n", $add($add($add($add(["THE RED SHARD FADES", ""], wrap($fmt1("%s stood in the ruin of the Gilded Court with the three Moonstones blazing, and the Sorcerer-King was ash at their feet. Out in the night, every gilded mask in Washington fell to the pavement at once, and the people behind them looked at one another, puzzled, and went home.", $get(p, "name")), 56)), [""]), wrap($fmt1("In Philadelphia they rang the cracked bell until morning. %s", ($T(freed) ? "And the people you freed rang it loudest." : "")), 56)), ["", "Press a key."])), $n.join("\n", [$fmt1("THE LEGEND OF %s", $n.upper($get(p, "name"))), "", $fmt("Level %d %s.", [$get(p, "level"), $n.lower($get(p, "cls"))]), $fmt("Won on %s, with %d days to spare.", [self.date_text(), Math.floor(self.days_left() / DAY)]), $fmt1("Foes laid low: %d.", self.tallies.get("foes", 0)), $fmt1("Captives freed: %d.", self.tallies.get("freed", 0)), "", "Press a key for the menu: a new legend, or stay a while."])];
      self.page = 0;
      self.overlay = "won";
      self.overlay_text = $get(self.pages, 0);
      self.render();
      return null;
    },
    doom: function () {
      const self = this;
      if ($in(self.overlay, ["doom", "lost"])) {
        return null;
      }
      self.turn = $max2(self.turn, DEADLINE);
      self.pages = [$n.join("\n", $add($add($add($add(["THE RED NIGHT", ""], wrap("At midnight on the twenty-first day the Red Shard stood full in the south, and Malgorath the Gilded raised his hands under the Shattered Dome. The light came down red over the whole coast, and every free mind in it went quiet.", 56)), [""]), wrap("In the morning the people of the Free Hold walked south in a long line, singing the king's song, and the cracked bell never rang again.", 56)), ["", "Press a key."]))];
      self.page = 0;
      self.overlay = "doom";
      self.overlay_text = $get(self.pages, 0);
      self.sound.play("death");
      self.save();
      self.render();
      return null;
    },
    STAY: "Stay a while",
    MENU_ENDINGS: ["won", "doom", "lost"],
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Journal", $attr(self, "journal")], ["Your hero", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Rest an hour", $attr(self, "rest")], [$fmt1("Destiny Points: %s", ($T(self.destiny_auto) ? "used when needed" : "kept")), $attr(self, "toggle_destiny")]];
    },
    toggle_destiny: function () {
      const self = this;
      self.destiny_auto = !$T(self.destiny_auto);
      self.say($fmt1("Destiny Points will be %s.", ($T(self.destiny_auto) ? "spent when you'd fall" : "kept, whatever happens")), "info");
      self.save();
      return null;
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
      return ($in(t, WALKABLE) && !(t === "stairs_up" || t === "stairs_down" || t === "exit" || t === "glyph"));
    },
    wait: function () {
      const self = this;
      let p;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if ($T($get(p, "held"))) {
        { const $956 = p, $957 = "held"; $set($956, $957, ($get($956, $957) - 1)); }
      }
      self.say("You wait.", "info");
      self.end_turn();
      return null;
    },
    light_radius: function () {
      const self = this;
      let a, p, ph;
      { const $958 = self.area, $959 = self.p;
        a = $958;
        p = $959;
      }
      if ($T(a.dark)) {
        if ($T($get(p, "torch"))) {
          return 6;
        }
        if (($in($get(p, "cls"), DARKSIGHT) || $lt(self.turn, $get(p, "until").get("deathsight", -1)))) {
          return 4;
        }
        return 1;
      }
      if (!$in(a.kind, ["city", "world"])) {
        return null;
      }
      ph = self.phase();
      return ((ph === "day") ? null : ((ph === "dawn" || ph === "dusk") ? 9 : 5));
    },
    map_area: function () {
      const self = this;
      return ($in(self.area.kind, ["dungeon", "world"]) ? self.area : self.get_area(["city", self.city]));
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return (((t === "door" || t === "hole" || t === "ward" || t === "ward_open" || t === "stairs_down" || t === "stairs_up") || $in(t, SITE_TILES)) ? "#e05040" : ((t === "campfire") ? "#f0a040" : self.avg.get(a.skin.get(t, t), "#808080")));
    },
    map_you: function (a) {
      const self = this;
      if ((self.area === a)) {
        return self.pos;
      }
      return $or(self.city_pos.get(self.city), () => a.start);
    },
    map_title: function (a) {
      const self = this;
      let title;
      title = ((a.kind === "dungeon") ? a.name : ((a.kind === "world") ? "The wilds of the coast" : $fmt("%s, %s", [$get($get(CITIES, self.city), "name"), $get($get(CITIES, self.city), "short")])));
      return $fmt1("%s   (red: ways in; any key closes)", title);
    },
    render_chrome: function () {
      const self = this;
      let p, a, left, lines, sup, cond, here, near, ammo, tune, px, py, cid, tx, ty;
      p = self.p;
      a = self.area;
      if ((a.kind === "city")) {
        here = $fmt("%s: %s", [$get($get(CITIES, self.city), "name"), district(self.city, ...self.pos)]);
        near = (($960) => {
          const $r = [];
          let dx, dy;
          for (const $961 of $960) {
            const $962 = $u($961);
            dx = $962[0];
            dy = $962[1];
            if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
            $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
          }
          return $r;
        })($add(DIRS, [[0, 0]]));
        if ($T(near)) {
          here = $iadd(here, (", by " + $get(near, 0)));
        }
      } else if ((a.kind === "world")) {
        {
          const $963 = self.pos;
          const $964 = $u($963);
          px = $964[0];
          py = $964[1];
        }
        cid = nearest_city(px, py);
        {
          const $965 = $get(WILDS_SITES, cid);
          const $966 = $u($965);
          tx = $966[0];
          ty = $966[1];
        }
        here = $fmt("The wilds, %s of %s", [compass($sub(px, tx), $sub(py, ty)), $get($get(CITIES, cid), "name")]);
        near = (($967) => {
          const $r = [];
          let dx, dy;
          for (const $968 of $967) {
            const $969 = $u($968);
            dx = $969[0];
            dy = $969[1];
            if (!($in([$add(px, dx), $add(py, dy)], a.labels))) continue;
            $r.push($get(a.labels, [$add(px, dx), $add(py, dy)]));
          }
          return $r;
        })(DIRS);
        if ($T(near)) {
          here = ("The wilds, by " + $get(near, 0));
        }
      } else if ((a.kind === "inside")) {
        here = $fmt("%s, %s", [a.name, $get($get(CITIES, a.city), "name")]);
      } else {
        here = a.name;
      }
      self.shell.set_status(cap(here));
      left = self.days_left();
      self.shell.set_clock($fmt("%s   (%s to the Red Shard)", [cap(self.date_text()), ((left >= DAY) ? $fmt("%dd %dh", [Math.floor(left / DAY), Math.floor($mod(left, DAY) / 60)]) : $fmt("%dh %dm", [Math.floor(left / 60), $mod(left, 60)]))]));
      lines = [$get(p, "name"), $fmt("Level %d %s", [$get(p, "level"), $get(p, "cls")]), "", $fmt("HP      %d/%d", [$get(p, "hp"), $get(p, "maxhp")]), $fmt1("Destiny %d", $get(p, "destiny")), $fmt1("Coins   %d", $get(p, "coins")), "", $fmt1("STR %2d  DEX %2d  CON %2d", $b.tuple((($970) => {
        const $r = [];
        let s;
        for (const $971 of $970) {
          s = $971;
          $r.push(self.stat(s));
        }
        return $r;
      })($slice(STATS, null, 3)))), $fmt1("INT %2d  WIS %2d  CHA %2d", $b.tuple((($972) => {
        const $r = [];
        let s;
        for (const $973 of $972) {
          s = $973;
          $r.push(self.stat(s));
        }
        return $r;
      })($slice(STATS, 3)))), "", "Holding", ("  " + $get(p, "melee"))];
      if ($T($get(p, "ranged"))) {
        ammo = $get(WEAPONS, $get(p, "ranged")).ammo;
        $n.append(lines, $fmt("  %s (%s)", [$get(p, "ranged"), ($T($get(p, "usage").get(ammo)) ? $fmt1("d%d", $get($get(p, "usage"), ammo)) : "empty")]));
      }
      $n.append(lines, $fmt("  %s%s", [$or($get(p, "armor"), () => "no armor"), ($T($get(p, "shield")) ? (", " + $get(p, "shield")) : "")]));
      sup = (($974) => {
        const $r = [];
        let k, v;
        for (const $975 of $974) {
          const $976 = $u($975);
          k = $976[0];
          v = $976[1];
          if (!(($T(v) && !(k === "arrows" || k === "stones" || k === "darts" || k === "energy cells" || k === "rifle rounds")))) continue;
          $r.push([k, v]);
        }
        return $r;
      })($b.sorted($get(p, "usage").items(), null, null));
      if (($T(sup) || $T($get(p, "count").get("salve")))) {
        lines = $iadd(lines, $add(["Supplies"], (($977) => {
          const $r = [];
          let k, v;
          for (const $978 of $977) {
            const $979 = $u($978);
            k = $979[0];
            v = $979[1];
            $r.push($fmt("  %s d%d", [k, v]));
          }
          return $r;
        })(sup)));
        if ($T($get(p, "count").get("salve"))) {
          $n.append(lines, $fmt1("  salve x%d", $get($get(p, "count"), "salve")));
        }
      }
      lines = $iadd(lines, ["", $fmt1("Moonstones %d/3", $b.len($get(p, "stones")))]);
      self.show_panel(lines);
      cond = [];
      if (($get(p, "hp") <= Math.floor($get(p, "maxhp") / 4))) {
        $n.append(cond, "BADLY HURT");
      }
      if ($T($get(p, "hungry"))) {
        $n.append(cond, "HUNGRY");
      }
      if ($T($get(p, "poison"))) {
        $n.append(cond, "POISONED");
      }
      if ($T($get(p, "held"))) {
        $n.append(cond, "HELD FAST");
      }
      if ($lt(self.turn, $get(p, "until").get("fathead", -1))) {
        $n.append(cond, "FAT HEAD");
      }
      if ($lt(self.turn, $get(p, "until").get("ward", -1))) {
        $n.append(cond, "WARDED");
      }
      if ($lt(self.turn, $get(p, "until").get("hide", -1))) {
        $n.append(cond, "THICK HIDE");
      }
      if ($T($get(p, "torch"))) {
        $n.append(cond, "TORCH LIT");
      }
      if ($lt(self.turn, $get(p, "until").get("burnt", -1))) {
        $n.append(cond, "MAGIC BURNT OUT");
      }
      if ((self.days_left() < DAY)) {
        $n.append(cond, "THE RED SHARD RISES");
      }
      self.shell.set_condition($n.join("\n", cond));
      if ((a.kind === "city")) {
        tune = $get($get(CITIES, self.city), "tune");
      } else if ((a.kind === "world")) {
        tune = "wilds";
      } else if ((a.kind === "inside")) {
        tune = "inside";
      } else {
        tune = ((a.lead === "washington") ? "lair" : "dungeon");
      }
      self.sound.tune = tune;
      return null;
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ($in(self.overlay, ["won", "doom", "lost"])) {
        self.new_game();
        return null;
      }
      self.open_menu("Abandon this legend and start a new one?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    after_loss: function () {
      const self = this;
      self.new_game();
      return true;
    },
    you_tile: function () {
      const self = this;
      return (($T($get(self.p, "held")) && $T(self.frame)) ? "web" : self.hero_tile());
    },
    mob_tile: function (m) {
      const self = this;
      return (($T(m.asleep) && ($T(self.frame) && $T(m.hostile))) ? "zzz" : m.tile);
    },
  });
  $M.Game = Game;
  reachable = (a, start, ground) => {
    let seen, q, x, y, dx, dy, n;
    { const $980 = new $S([start]), $981 = deque([start]);
      seen = $980;
      q = $981;
    }
    while ($T(q)) {
      {
        const $982 = q.popleft();
        const $983 = $u($982);
        x = $983[0];
        y = $983[1];
      }
      for (const $984 of DIRS) {
        const $985 = $u($984);
        dx = $985[0];
        dy = $985[1];
        n = [$add(x, dx), $add(y, dy)];
        if ((!$in(n, seen) && $T(a.inside(...n)) && $in($get($get(a.grid, $get(n, 1)), $get(n, 0)), ground))) {
          seen.add(n);
          $n.append(q, n);
        }
      }
    }
    return seen;
  };
  $M.reachable = reachable;
}
