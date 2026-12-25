// Written by tools/port_tilerpg.py from the Python TileRPG game ashenclover: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $caught, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $put, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let forget_saved, math, random, re, namedtuple, deque, tilerpg, ANDROID, blank, cap, compass, DIRS, HOME_DIR, inside_poly, pack_bits, unpack_bits, where, wrap, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, keys, SAVE_FILE, DAY, MEND_EVERY, START_HOUR, DEADLINE, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SITE_TILES, LAIR_SITES, FIND_TILES, WALKABLE, OPAQUE, WATER, SPRITES, roll, HD_DAMAGE, USAGE_STEPS, usage_down, STATS, STAT_NAMES, MAX_LEVEL, ALL_WEAPONS, CLASSES, SNEAKY, DARKSIGHT, ORIGIN, Weapon, WEAPONS, MISSILE, GUN_AMMO, AMMO, ARMOR, SHIELDS, USAGE_ITEMS, COUNTED, SPELLS, MIRACLES, Enemy, ENEMIES, GOLD, ART, recolour, _old, FLOOR_ITEMS, MISSILES, _E, _with, PONY_SHAPES, EYE, pony, STEEL, PEOPLE, JUMP, STRIPE, TOWNSFOLK_TILES, WOMEN_TILES, GRASS, grass, water, tree, pave, asphalt, poly_fill, cracks, weeds_in, rubble_pile, ruin_roof, wreck, draw_terrain, THEMES, TERRAIN, ANIMATED_TERRAIN, Pic, lm_empire, lm_chrysler, lm_brooklyn, ruin, glyphs, BRICK, WHITE, GRANITE, lm_bunkerhill, lm_statehouse, lm_constitution, lm_brooklyn_broken, lm_fort, lm_bromo, lm_lincoln, lm_whitehouse, pony_statue, lm_stabledoor, lm_lanternhall, lm_startower, lm_statue, lm_harbormare, lm_palacespire, lm_lighthouse, lm_colasign, lm_cathedral, lm_stacks, LANDMARKS, landmark_tile, all_tiles, landmark_walkable, CITY_W, CITY_H, STREET_X, STREET_Y, CITY_ORDER, ROADS, block_rect, site_rect, rect_cells, CITIES, ARRIVE, district, make_city, ROOMS, ROOM_TILES, make_interior, FIRST, EPITHETS, hero_name, FIXED, ROLE_TALK, CITY_TALK, TOWNS_TALK, FOLK_JOBS, FOLK_GREETS, CITY_GREETS, FOLK_VIEWS, make_person, make_folk, Lair, LAIRS, SIDE_LAIRS, STRANGERS, TOLL, TOLD, RAIDER_NAMES, CARAVAN_NEWS, make_stranger, flight_days, generate_world, Area, Mob, make_monster, make_dungeon, WORLD_W, WORLD_H, WORLD_STEP, WORLD_SITES, WORLD_GROUND, REGION_DANGER, WORLD_LOOK, FIND_TEXT, smooth_noise, fractal, nearest_town, make_wasteland, STABLE_ROWS, STABLE_CAST, STABLE_ROOMS, STABLE_DOOR, STABLE_BED, VALE_STABLE, stable_room, make_stable, MUSIC, TITLE, BANNER_FONT, BUTTON_WIDTH, PANEL_WRAP, MENU_SELECT, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD_INK, MAD, LOG_TAGS, PAGED, HELP, OOFA, SHOP_STOCK, COUNT_COST, LIZARD_COST, Game, reachable;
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
  SAVE_FILE = "ashenclover";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  MEND_EVERY = 120;
  $M.MEND_EVERY = MEND_EVERY;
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
  SITE_TILES = new $S(["site_vale", "site_metro", "site_crown", "site_port", "site_colt"]);
  $M.SITE_TILES = SITE_TILES;
  LAIR_SITES = new $S(["site_sealed", "site_mine"]);
  $M.LAIR_SITES = LAIR_SITES;
  FIND_TILES = new $S(["shack", "skywreck", "wagonwreck"]);
  $M.FIND_TILES = FIND_TILES;
  WALKABLE = $bits("|", $bits("|", $bits("|", $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), DUNGEON_FLOOR), SITE_TILES), LAIR_SITES), new $S(["door", "exit", "stairs_up", "stairs_down", "hole", "ward_open", "bones", "waste", "waste2", "hills", "pink", "glow"]));
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(), "world", new $S(["deadwood", "mountain", "ruin"]), "inside", new $S(["wall", "wall_brick", "shelf", "palisade"]), "dungeon", new $S(["dwall"])]);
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
  CLASSES = $d(["Brawler", $d(["hd", 10, "dmg", 8, "twice", ["STR", "DEX"], "armor", 3, "weapons", ALL_WEAPONS, "melee", "Sledgehammer", "ranged", null, "wear", "leather barding", "items", $d(["rations", 8, "lamp oil", 6]), "coins", 20, "tile", "brawler", "special", "Stout: Advantage against poison and fear. An earth pony's buck: hooves hit as hard as a club.", "desc", "An earth pony of the wasteland, all shoulders and scars, who bucks first and asks afterwards. Big hit dice, hits hard, wears anything, fears nothing."]), "Griffon", $d(["hd", 12, "dmg", 8, "twice", ["STR", "CON"], "armor", 2, "weapons", new $S(["Talons", "Spiked Bat", "Lead Pipe", "Spear", "Fire Axe", "Pistol", "Hunting Rifle"]), "melee", "Talons", "ranged", "Pistol", "wear", "leather barding", "items", $d(["rations", 8, "lamp oil", 6, "bullets", 10]), "coins", 10, "tile", "griffon", "special", "Talons, never unarmed; a hunter's eyes see in the dark; once a day Hard as Nails halves the harm done to you for a while.", "desc", "A griffon sellsword, late of the Talons, who has decided for once to fight for something other than caps. The strongest of the free peoples, and they see in the dark."]), "Stable Dweller", $d(["hd", 8, "dmg", 6, "twice", ["DEX", "WIS"], "armor", 2, "weapons", new $S(["Machete", "Combat Knife", "Pistol", "Spark Pistol", "Spark Rifle", "Hunting Rifle"]), "melee", "Combat Knife", "ranged", "Pistol", "wear", "leather barding", "items", $d(["rations", 8, "lamp oil", 8, "bullets", 12]), "coins", 40, "tile", "dweller", "special", "Your PipBuck's targeting spell: Advantage against foes who haven't seen you, and 2d6 + level damage. Its scanner finds more when searching.", "desc", "A unicorn born in Stable Two, with a PipBuck on one foreleg and no idea what a sky is supposed to look like. Small, quiet, and very good at not being seen."]), "Steel Ranger", $d(["hd", 8, "dmg", 6, "twice", ["STR", "INT"], "armor", 0, "weapons", new $S(["Hooves", "Spiked Bat", "Lead Pipe", "Spark Pistol", "Spark Rifle"]), "melee", "Hooves", "ranged", "Spark Pistol", "wear", null, "items", $d(["lamp oil", 4, "spark cells", 10]), "coins", 10, "tile", "ranger", "special", "Power armor: soaks 1, its visor sees in the dark, its tubes feed you, and its seals keep poison out; lightning shorts it for double.", "desc", "A Steel Ranger in a suit of old-world power armor, sworn to gather the war's technology before anypony else can misuse it. Wears nothing over it; can't."]), "Zebra Shaman", $d(["hd", 6, "dmg", 6, "twice", ["WIS", "CHA"], "armor", 2, "weapons", new $S(["Combat Knife", "Spiked Bat", "Lead Pipe", "Machete", "Pistol", "Dart Gun"]), "melee", "Lead Pipe", "ranged", "Dart Gun", "wear", "leather barding", "items", $d(["rations", 8, "lamp oil", 6, "darts", 10]), "coins", 20, "tile", "zebra", "special", "Brews (C), a few a day: Heal, Heighten, Banish the dead, Night-Eye. Advantage against curses.", "desc", "A zebra, two hundred years after the war that zebras lost along with everypony else, who brews the old remedies and speaks, mostly, in rhyme."]), "Unicorn Mage", $d(["hd", 6, "dmg", 4, "twice", ["INT", "WIS"], "armor", 1, "weapons", new $S(["Machete", "Combat Knife", "Staff"]), "melee", "Staff", "ranged", null, "wear", null, "items", $d(["rations", 8, "lamp oil", 6]), "coins", 30, "tile", "mage", "special", "Spells (C) on an Intelligence test: Arcane Bolt, Sleep, Shield, Mend. A 20 burns the magic out for a day.", "desc", "A unicorn of the old schools of magic, horn and all, who learned from books that survived the fire. One of the few spellcasters who isn't a slaver. Yet."]), "Scamp", $d(["hd", 4, "dmg", 4, "twice", ["DEX", "CHA"], "armor", 1, "weapons", new $S(["Machete", "Combat Knife", "Pistol", "Dart Gun", "Slingshot"]), "melee", "Combat Knife", "ranged", "Slingshot", "wear", null, "items", $d(["rations", 6, "lamp oil", 6, "stones", 20]), "coins", 15, "tile", "scamp", "special", "Small: Advantage dodging big brutes. Sneaky. Bossy: once a day, talks a trader down for certain.", "desc", "A quick-hooved colt or filly of the ruins, born after the bombs and before anypony could stop them running wild. Has survived everything so far."]), "Pegasus", $d(["hd", 8, "dmg", 6, "twice", ["DEX", "INT"], "armor", 2, "weapons", new $S(["Pistol", "Hooves", "Spark Pistol", "Spark Rifle", "Hunting Rifle", "Spear", "Lead Pipe", "Machete"]), "melee", "Hooves", "ranged", "Spark Pistol", "wear", "leather barding", "items", $d(["rations", 8, "lamp oil", 6, "spark cells", 8]), "coins", 20, "tile", "pegasus", "special", "Dive: Advantage on the first blow at an unready foe. Cloud-schooled: Advantage on Intelligence. Coaxes one more charge from a spent cell, once an hour.", "desc", "A pegasus who left the Cloud Guard, above the grey cloud that hides the sun, and came down to the ground they swore never to touch."])]);
  $M.CLASSES = CLASSES;
  SNEAKY = new $S(["Stable Dweller", "Scamp"]);
  $M.SNEAKY = SNEAKY;
  DARKSIGHT = new $S(["Griffon", "Steel Ranger"]);
  $M.DARKSIGHT = DARKSIGHT;
  ORIGIN = $d(["Griffon", "You hatched in Stable Two, %s, from an egg a griffon refugee left the night the door shut, and you've been the Stable's only griffon ever since. This morning the Overmare sent for you.", "Zebra Shaman", "Your great-great-grandmother came into Stable Two with the last refugees before the door shut, %s, and taught your family the old brews. This morning the Overmare sent for you.", "Steel Ranger", "A Steel Ranger sheltered in Stable Two before the bombs, and left her armor in the armory; you're the first since who fits it, %s. This morning the Overmare sent for you.", null, "You were born in Stable Two, %s, like your parents and theirs, under the hill, with a PipBuck on your foreleg and two hundred years of rock over your head. This morning the Overmare sent for you."]);
  $M.ORIGIN = ORIGIN;
  Weapon = namedtuple("Weapon", "ranged twohand ammo cost desc");
  $M.Weapon = Weapon;
  WEAPONS = $d(["Hooves", Weapon(false, false, null, 0, "your hooves"), "Talons", Weapon(false, false, null, 0, "talons"), "Combat Knife", Weapon(false, false, null, 6, "a combat knife"), "Spiked Bat", Weapon(false, false, null, 3, "a spiked bat"), "Lead Pipe", Weapon(false, false, null, 10, "a lead pipe"), "Staff", Weapon(false, false, null, 4, "a mage's staff"), "Machete", Weapon(false, false, null, 15, "a machete"), "Fire Axe", Weapon(false, false, null, 12, "a fire axe"), "Spear", Weapon(false, false, null, 8, "a rebar spear"), "Sledgehammer", Weapon(false, true, null, 30, "a sledgehammer"), "Pistol", Weapon(true, false, "bullets", 20, "a pistol on a battle saddle"), "Slingshot", Weapon(true, false, "stones", 4, "a slingshot"), "Dart Gun", Weapon(true, false, "darts", 8, "a zebra dart gun"), "Spark Pistol", Weapon(true, false, "spark cells", 60, "a magical energy pistol"), "Spark Rifle", Weapon(true, true, "spark cells", 110, "a magical energy rifle"), "Hunting Rifle", Weapon(true, true, "rifle rounds", 80, "a hunting rifle")]);
  $M.WEAPONS = WEAPONS;
  MISSILE = $d(["bullets", "slug", "stones", "stone", "darts", "dart", "spark cells", "bolt", "rifle rounds", "slug"]);
  $M.MISSILE = MISSILE;
  GUN_AMMO = ["bullets", "spark cells", "rifle rounds"];
  $M.GUN_AMMO = GUN_AMMO;
  AMMO = ["bullets", "stones", "darts", "spark cells", "rifle rounds"];
  $M.AMMO = AMMO;
  ARMOR = $d(["leather barding", [1, 15], "scrap barding", [2, 45], "combat barding", [3, 120]]);
  $M.ARMOR = ARMOR;
  SHIELDS = $d(["scrap shield", [1, 10], "riot shield", [2, 25]]);
  $M.SHIELDS = SHIELDS;
  USAGE_ITEMS = $d(["rations", ["tinned rations", 5], "lamp oil", ["a flask of lamp oil", 4], "bullets", ["a box of bullets", 6], "stones", ["a bag of slingshot stones", 1], "darts", ["a pouch of darts", 4], "spark cells", ["spark cells", 25], "rifle rounds", ["rifle rounds", 20]]);
  $M.USAGE_ITEMS = USAGE_ITEMS;
  COUNTED = $d(["salve", "healing potion", "antidote", "antivenom", "radpurge", "Rad-Purge"]);
  $M.COUNTED = COUNTED;
  SPELLS = $d(["Arcane Bolt", "a lance of magic at a foe in a line: 2d6, more at higher levels", "Sleep", "every foe close by of fewer Hit Dice than your level + 3 nods off", "Shield", "a shimmering bubble that soaks 2 more from every hit for an hour", "Mend", "heals 1d6 + your level"]);
  $M.SPELLS = SPELLS;
  MIRACLES = $d(["Heal", "a healing brew: heals two of your hit dice", "Heighten", "a focus brew: Advantage on your next three tests", "Banish", "a spirit-ward: the dead flee or crumble (Wisdom)", "Night-Eye", "a night-eye brew: see in the dark for an hour"]);
  $M.MIRACLES = MIRACLES;
  Enemy = namedtuple("Enemy", "name hd tile weapon armor traits");
  $M.Enemy = Enemy;
  ENEMIES = $d(["raider", Enemy("raider", 1, "raider", "a rusty cleaver in its teeth", 0, "mook human"), "raidergun", Enemy("raider gunner", 1, "raidergun", "a battle-saddle pistol", 0, "mook human ranged coward"), "bloatsprite", Enemy("bloatsprite", 1, "bloatsprite", "a mouth full of needle teeth", 0, "mook fast flyer"), "dog", Enemy("two-headed dog", 1, "dog", "two sets of teeth", 0, "fast"), "ghoul", Enemy("feral ghoul", 2, "ghoul", "rotten hooves", 0, "undead"), "hellhound", Enemy("hellhound", 2, "hellhound", "steel claws", 0, ""), "digger", Enemy("hellhound digger", 2, "digger", "flung rocks", 0, "ranged"), "hellbrute", Enemy("hellhound brute", 4, "hellbrute", "claws like shovels", 1, "slow"), "junkbot", Enemy("junk-bot", 3, "junkbot", "flung scrap", 1, "ranged slow robot"), "spider", Enemy("mutant spider", 2, "spider", "a venomous bite", 1, "grab venom"), "cragadile", Enemy("cragadile", 3, "cragadile", "a crushing bite", 2, "swim"), "crab", Enemy("mud crab", 2, "crab", "a pincer", 2, "swim"), "slaver", Enemy("slaver", 2, "slaver", "a barbed whip", 1, "human"), "enforcer", Enemy("Red Eye's enforcer", 2, "enforcer", "an electric baton", 2, "human"), "sniper", Enemy("Red Eye's gunner", 2, "sniper", "a magical energy rifle", 1, "human ranged"), "spritebot", Enemy("sprite-bot", 1, "spritebot", "a zapping antenna", 1, "mook robot flyer"), "sentry", Enemy("robo-sentry", 3, "sentry", "a stun-beam", 2, "robot ranged shock"), "ghost", Enemy("pink-cloud ghost", 3, "ghost", "a chill touch", 0, "undead resist flyer"), "alicorn", Enemy("alicorn of the Goddess", 4, "alicorn", "a horn-blade of magic", 2, ""), "redeye", Enemy("Red Eye", 5, "redeye", "an iron-shod hoof", 2, "human"), "magister", Enemy("the Hollow Magister", 5, "magister", "crackling arcane lightning", 2, "ranged shock undead"), "grimjaw", Enemy("Grimjaw the Hellhound Alpha", 6, "grimjaw", "steel claws as long as knives", 2, ""), "sawtooth", Enemy("Sawtooth the Raider Queen", 5, "sawtooth", "a chain flail", 3, "human grab"), "ghoulmare", Enemy("the Ghoul Overmare", 4, "ghoulmare", "a rusted security baton", 1, "undead"), "gutterclaw", Enemy("Gutterclaw the Raider Boss", 4, "gutterclaw", "a spiked sledgehammer", 2, "human"), "goddess", Enemy("the Goddess", 8, "goddess", "a thousand voices of pink fire", 2, "ranged")]);
  $M.ENEMIES = ENEMIES;
  GOLD = "#e0b040";
  $M.GOLD = GOLD;
  ART = $d(["beastman", [$d(["f", "#7a5a3a", "d", "#4a3220", "h", "#e8e0c8", "e", "#f0d040", "n", "#2a1a10", "l", "#5a4a3a"]), ["...h........h...", "...hh.ffff.hh...", "....hffffffh....", "....ffeffeff....", "....ffffffff....", ".....fnnnnf.....", "...ffffffffff...", "..ffffddddffff..", ".fffffddddfffff.", ".ff.ffddddff.ff.", ".ff.ffffffff.ff.", ".d..llllllll..d.", "....llllllll....", "....fff..fff....", "....fff..fff....", "...ddd....ddd..."]], "robot", [$d(["m", "#9aa4ac", "d", "#5a646c", "e", "#40e0ff", "r", "#c8402a", "k", "#2a2e32"]), [".......r........", ".......d........", ".....mmmmmm.....", ".....mekkem.....", ".....mmmmmm.....", "......dddd......", "...mmmmmmmmmm...", "..mmdmmrrmmdmm..", "..mmdmmmmmmdmm..", "..md.mmmmmm.dm..", "..kd.dddddd.dk..", ".....mmmmmm.....", ".....mm..mm.....", ".....dd..dd.....", ".....dd..dd.....", "....kkk..kkk...."]], "raptor", [$d(["g", "#4a8a5a", "d", "#2e5a3a", "y", "#e8c040", "e", "#f0f040", "k", "#1a1a1a", "w", "#e8e4d0", "b", "#8a5a2a"]), ["................", "..........ggg...", ".........gggggy.", "........ggekgyy.", ".....y..gggggw..", "....yyy.gggg....", "....yy.gggg.....", "......ggggggg...", ".....gggbbggdg..", "....gggdbbgg.d..", "...gggg.ggg.....", "..ggd...ggg.....", ".gd.....g.g.....", "g.......g.g.....", "........d.d.....", ".......yy.yy...."]], "malgorath", [$d(["g", GOLD, "d", "#a07a20", "k", "#8ab8d0", "e", "#ff4040", "r", "#5a1a3a", "p", "#2a0a1a", "w", "#fff0a0"]), ["...g..g..g..g...", "...gggggggggg...", "....gwgggwgg....", "....kkkkkkkk....", "....kekkkkek....", ".....kkkkkk.....", "..rrrrggggrrrr..", ".rrrrrgddgrrrrr.", ".rrr.rggggr.rrr.", ".rr..rgddgr..rr.", ".kk..rrggrr..kk.", "....rrrrrrrr....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", ".pppppppppppppp.", "................"]], "rat", [$d(["f", "#7a6a5a", "d", "#4a3e32", "e", "#ff3030", "t", "#d89a8a", "w", "#f0e8d8"]), ["................", "................", "................", "................", "................", "...........ff...", "..........ffff..", "...ffffffffffew.", "..fffffffffffff.", ".tffffffffffd...", "t.ffdffffdfd....", "t..f.f...f.f....", ".t..............", "................", "................", "................"]], "dog", [$d(["f", "#5a4030", "d", "#3a2a1a", "e", "#f0c040", "n", "#141414", "w", "#e8e0d0"]), ["................", "................", "................", "..........ff.ff.", "........ffffffff", ".........fefffef", "f........fwnfwnf", ".fffffffffffff..", "..fffffffffff...", "..fdfffffdff....", "..ff.f...f.f....", "..f..f...f..f...", "................", "................", "................", "................"]], "ghoul", [$d(["s", "#8a9a7a", "d", "#5a6a4a", "e", "#f0f040", "r", "#5a4a3a", "m", "#3a2a2a", "b", "#c8c0a8"]), ["................", "......ssss......", ".....sesses.....", ".....ssmmss.....", "......sbbs......", "....rrrsrrrr....", "...srrrrrrrrs...", "..s.rrrrrrrr.s..", ".b..rrdrrdrr..b.", ".bb.rrrrrrrr.bb.", "....dddddddd....", ".....dd..dd.....", ".....ss..ss.....", ".....ss...ss....", "....ss.....ss...", "................"]], "apeman", [$d(["f", "#5a4a3a", "k", "#a08060", "e", "#e8d040", "b", "#e8e0c8", "d", "#3a2e22"]), ["................", "......ffff......", ".....ffffff.....", ".....fkkkkf.....", ".....kekkek.....", "......kkkk......", "...ffffffffff...", "..ffffffffffff.b", ".fff.ffkkff.fffb", ".ff..ffkkff..fbb", ".kk..ffffff...b.", ".....ffffff.....", ".....ff..ff.....", ".....ff..ff.....", "....kkk..kkk....", "................"]], "apearcher", [$d(["f", "#4a5a3a", "k", "#a08060", "e", "#e8d040", "s", "#c8b890", "t", "#8a8a90"]), ["...........t....", "......ffff.s....", ".....ffffffs....", ".....fkkkkfs....", ".....kekkeks....", "......kkkk.s....", "...ffffffffsf...", "..fffffffffsff..", ".fff.ffkkff.fff.", ".ff..ffkkff..ff.", ".kk..ffffff..kk.", ".....ffffff.....", ".....ff..ff.....", ".....ff..ff.....", "....kkk..kkk....", "................"]], "gorilla", [$d(["f", "#2a2a2e", "k", "#5a5a64", "e", "#f04020", "d", "#1a1a1e", "a", "#8a8a94"]), ["................", ".....ffffff.....", "....ffffffff....", "....fkkkkkkf....", "....kekkkkek....", "..ffffkkkkffff..", ".ffffffffffffff.", "ffffffaaaaffffff", "fffffaaaaaafffff", "fff.ffaaaaff.fff", "kkk.ffffffff.kkk", "kkk.ffffffff.kkk", "....fff..fff....", "....fff..fff....", "...kkkk..kkkk...", "................"]], "trash", [$d(["m", "#7a7a70", "r", "#9a5a2a", "g", "#5a7a3a", "w", "#d8d8c8", "e", "#ff6020", "b", "#3a3a42"]), [".......w........", "......mmrm......", ".....mmmmmm.....", ".....memmem.....", "....rrmmmmgg....", "..wbbrrbbggbbw..", ".mmbbbbbbbbbbmm.", ".mrbgwbbrwbbbrm.", ".mm.bbrbbgbbbmm.", ".r..bbbbbbbbb.r.", ".m..gbbwbbrbb.m.", "....bbbbbbbbb...", ".....mm...mm....", ".....mm...mm....", "....rrr...rrr...", "................"]], "spider", [$d(["r", "#9a4a2a", "d", "#5a2a14", "e", "#f0f040", "o", "#c87a3a"]), ["................", "................", "................", "..d..........d..", "...d...rr...d...", "....d.rrrr.d....", ".dd..rroorr..dd.", "...ddrrrrrrdd...", "....rrrrrrrr....", "..ddrrereerrdd..", ".d..drrrrrrd..d.", "...d..rrrr..d...", "..d....dd....d..", "................", "................", "................"]], "croc", [$d(["g", "#4a6a3a", "d", "#2e4a26", "e", "#f0d040", "w", "#e8e8d8", "b", "#8a9a6a"]), ["................", "................", "................", "................", "................", "..........ge....", ".dddgggggggggg..", "dggggggggggwwgg.", ".gbbbbbbbbbbbbgg", "..gggg..gggwwww.", "..g.g....g.g....", "................", "................", "................", "................", "................"]], "crab", [$d(["r", "#c8402a", "d", "#8a2414", "e", "#141414", "w", "#f0d8c8"]), ["................", "................", "................", ".rr..........rr.", "rr.r........r.rr", "rr.r..e..e..r.rr", ".rrr..d..d..rrr.", "...r.rrrrrr.r...", "....rrrrrrrr....", "...rrrwwwwrrr...", "...rrrrrrrrrr...", "..d.drrrrrrd.d..", ".d..d......d..d.", "................", "................", "................"]], "gearling", [$d(["m", "#a89a6a", "d", "#6a5e3e", "e", "#ff3020", "k", "#2a2a2a"]), ["................", "................", "................", "................", "......m.m.......", ".....mmmmmm.....", "....mmdkkdmm....", "....mdkeekdm....", "....mdkeekdm....", "....mmdkkdmm....", ".....mmmmmm.....", "......d..d......", ".....d....d.....", "....kk....kk....", "................", "................"]], "sentry", [$d(["m", "#c8ccd0", "d", "#7a7e86", "e", "#ff2020", "k", "#2a2e32", "y", "#f0c020"]), ["................", ".....mmmmmm.....", "....mmmmmmmm....", "....mkkeekkm....", "....mmmmmmmm....", ".....dddddd.....", "...mmmmmmmmmmkkk", "..mmyymmmmyymkk.", "..mmmmmmmmmmm...", "...dddddddddd...", "....mmmmmmmm....", "...mmm....mmm...", "...dd......dd...", "..kkkk....kkkk..", "................", "................"]], "ghost", [$d(["w", "#d8e8f0", "b", "#a8c0d0", "e", "#1a2a3a", "m", "#4a6a8a"]), ["................", ".....wwwwww.....", "....wwwwwwww....", "...wwewwwweww...", "...wweewweeww...", "...wwwwwwwwww...", "...wwwwmmwwww...", "..wwwwwmmwwwww..", "..wbwwwwwwwwbw..", ".wb.wwwwwwww.bw.", "....wwwwwwwww...", "....bwwwwwwbw...", "....b.wbwwb.w...", ".......b..b.b...", "................", "................"]], "skull", [$d(["b", "#e8e4d0", "e", "#ff4020", "k", "#1a1a1e", "a", "#3a3a46", "s", "#9aa0b0"]), ["..........s.....", ".....bbbb.s.....", "....bbbbbbs.....", "....bekkebs.....", "....bbbbbbs.....", ".....bkkb.s.....", "...aaaaaaaas....", "..aaaaaaaaaaa...", "..aa.aaaaa.aa...", "..bb.aaaaa.bb...", ".....aaaaa......", ".....aa.aa......", ".....bb.bb......", ".....bb.bb......", "....aaa.aaa.....", "................"]], "gearwitch", [$d(["m", "#b87a3a", "d", "#7a4a20", "e", "#80f0ff", "k", "#2a2a2a", "c", "#c8c8d8", "y", "#f0f040"]), ["..y....c....y...", "...y..ccc..y....", ".....mmmmm......", "....mmmmmmm.....", "....meemmeem....", ".....mmkkmm.....", "..ccmmmmmmmmcc..", ".cc.mdmmmmdm.cc.", ".c..mmmyymmm..c.", ".y..mdmmmmdm..y.", "....mmmmmmmm....", "...mmmmmmmmmm...", "..mmdmmdmmdmmm..", "..mmmmmmmmmmmm..", "...kkk....kkk...", "................"]], "apeking", [$d(["f", "#3a2a1e", "k", "#8a6a4a", "e", "#ff3010", "g", GOLD, "m", "#9a9aa0", "r", "#a02020"]), ["....g.g.g.g.....", "....ggggggg.....", "....fffffff.....", "...fkkkkkkkf....", "...fkekkkekf....", "..ffffkkkkfff..m", ".ffffffffffffffm", "fffffrrrrrfffffm", "ffff.rrrrr.ffffm", "fff..fffff..fffm", "kkk..fffff..kkkm", ".....fffff......", "....fff.fff.....", "....fff.fff.....", "...kkkk.kkkk....", "................"]], "crabbaron", [$d(["r", "#d8502a", "d", "#8a2a14", "e", "#141414", "g", GOLD, "w", "#f0d8c8"]), ["rrr..........rrr", "r.rr...g....rr.r", "rr.r..ggg...r.rr", ".rrr.rrrrr..rrr.", "...r.rerrer.r...", "....rrrrrrrrr...", "...rrrrrrrrrrr..", "..rrrwwwwwwwrrr.", "..rrrrwwwwwrrrr.", "..rrrrrrrrrrrrr.", "...rrrrrrrrrrr..", "..d.d.rrrrr.d.d.", ".d..d.......d..d", "d...d.......d...", "................", "................"]], "coins", [$d(["y", "#e0b040", "d", "#a07a20", "w", "#fff0a0"]), ["................", "................", "................", "................", "................", "................", "......yyy.......", ".....ywyyd.yyy..", ".....yyyyd.ywyd.", "......ddd..yyyd.", "...yyy......dd..", "..ywyyd.........", "..yyyyd.........", "...ddd..........", "................", "................"]], "salve", [$d(["g", "#5a9a5a", "c", "#8a5a2a", "w", "#e8e8d8"]), ["................", "................", "................", "................", "................", "......cccc......", "......wwww......", ".....gggggg.....", "....gggwwggg....", "....ggwwwwgg....", "....gggwwggg....", ".....gggggg.....", "................", "................", "................", "................"]], "food", [$d(["b", "#a0703a", "d", "#6a4a20", "r", "#c83a2a"]), ["................", "................", "................", "................", "................", "................", "....bbbbbbb.....", "...bbbdbbdbb....", "...bbbbbbbbbrr..", "....ddddddd.rr..", "................", "................", "................", "................", "................", "................"]], "torch", [$d(["y", "#f0d040", "o", "#f07020", "b", "#6a4a20"]), ["................", "................", "................", "................", "................", "................", "................", "..........yo....", "...bbbbbbbyoo...", "..........yo....", "................", "................", "................", "................", "................", "................"]], "ammo", [$d(["b", "#6a4a20", "w", "#e8e4d8", "g", "#9aa0a8"]), ["................", "................", "................", "................", "................", "................", "...w.w.w.w......", "...b.b.b.b......", "...b.b.b.b......", "..bbbbbbbbbb....", "..bggggggggb....", "..bbbbbbbbbb....", "................", "................", "................", "................"]], "moonstone", [$d(["w", "#f0f8ff", "b", "#a8d0f0", "d", "#5a8ac8", "y", "#fff8c0"]), ["................", "................", "................", ".......y........", "......wbw.......", ".....wbbbw......", "....wbbwbbd.....", "...ybbwwbbdy....", "....dbbwbbd.....", ".....dbbbd......", "......dbd.......", ".......d........", "................", "................", "................", "................"]], "note", [$d(["p", "#d8cca8", "i", "#4a3a2a"]), ["................", "................", "................", "................", "................", ".....pppppp.....", ".....piiiip.....", ".....pppppp.....", ".....piiipp.....", ".....pppppp.....", ".....piiiip.....", ".....pppppp.....", "................", "................", "................", "................"]], "gear", [$d(["m", "#9aa0a8", "d", "#5a5e66", "y", "#c8a040"]), ["................", "................", "................", "................", "................", "......m.m.......", ".....mmmmm......", "....mmdddmm.yy..", ".....mdydm..yy..", "....mmdddmm.....", ".....mmmmm......", "......m.m.......", "................", "................", "................", "................"]], "trap", [$d(["w", "#c8c8d0", "g", "#5a6a3a", "r", "#a02020"]), ["................", "................", "................", "................", "................", "................", "..g..........g..", "..gwwwwwwwwwwg..", "..g..........g..", "..r..........r..", "................", "................", "................", "................", "................", "................"]], "hit", [$d(["r", "#ff5030", "y", "#ffe060"]), ["................", "................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....ryyyr......", "..rrryyyyyrrr...", ".....ryyyr......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................"]], "zzz", [$d(["w", "#d8e8ff"]), ["................", "..........wwww..", "............w...", "...........w....", "..........wwww..", "......www.......", ".......w........", "......www.......", "................", "................", "................", "................", "................", "................", "................", "................"]], "arrow", [$d(["b", "#8a6a3a", "w", "#e8e8e8", "g", "#9aa0a8"]), ["................", "................", "................", "................", "................", "................", "................", "..ww.bbbbbbbgg..", "................", "................", "................", "................", "................", "................", "................", "................"]], "stone", [$d(["g", "#8a8a80"]), ["................", "................", "................", "................", "................", "................", "................", ".......gg.......", ".......gg.......", "................", "................", "................", "................", "................", "................", "................"]], "dart", [$d(["y", "#c8e8a0", "r", "#5a8a3a"]), ["................", "................", "................", "................", "................", "................", "................", "......ryyyy.....", "................", "................", "................", "................", "................", "................", "................", "................"]], "bolt", [$d(["r", "#ff3040", "w", "#ffd0d0"]), ["................", "................", "................", "................", "................", "................", "................", "...rrrwwwwrrr...", "................", "................", "................", "................", "................", "................", "................", "................"]], "slug", [$d(["y", "#ffe8a0"]), ["................", "................", "................", "................", "................", "................", "................", ".......yy.......", ".......yy.......", "................", "................", "................", "................", "................", "................", "................"]], "firebolt", [$d(["y", "#fff0a0", "o", "#f0a020", "r", "#e04020"]), ["................", "................", "................", "................", "................", "......rrr.......", "....rooooor.....", "..rooyyyyyorr...", "....rooooor.....", "......rrr.......", "................", "................", "................", "................", "................", "................"]], "spear", [$d(["b", "#8a6a3a", "g", "#c8c8d0"]), ["................", "................", "................", "................", "................", "................", "................", "..bbbbbbbbbbggg.", "................", "................", "................", "................", "................", "................", "................", "................"]], "junk", [$d(["m", "#7a7a70", "r", "#9a5a2a"]), ["................", "................", "................", "................", "................", "......mmr.......", ".....mrrmm......", ".....mmmrm......", "......rmm.......", "................", "................", "................", "................", "................", "................", "................"]], "lightning", [$d(["y", "#f0f060", "w", "#ffffff"]), ["................", "................", "................", "..........y.....", ".........y......", "........yw......", ".......ywwyyy...", "......yyywy.....", ".........y......", "........y.......", ".......y........", "................", "................", "................", "................", "................"]], "goldfire", [$d(["y", "#fff0a0", "g", "#e0b040", "w", "#ffffff"]), ["................", "................", "................", "................", "................", ".......g........", ".....gyyyg......", "...ggywwwygg....", ".....gyyyg......", ".......g........", "................", "................", "................", "................", "................", "................"]], "web", [$d(["w", "#e8e8e8"]), ["w......w......w.", ".w.....w.....w..", "..w....w....w...", "...wwwwwwwww....", "....w..w..w.....", "wwwwwwwwwwwwwwww", "....w..w..w.....", "...wwwwwwwww....", "..w....w....w...", ".w.....w.....w..", "w......w......w.", "................", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  $set(ART, "bones", [$d(["b", "#d8d0b8", "d", "#9a9078"]), ["................", "................", "................", "................", "................", "................", "................", "................", "....bb..........", "...bdbb.bbbbbb..", "...bbbb.b....b..", "....bb..bbbbbb..", ".........d..d...", "................", "................", "................"]]);
  recolour = (name, changes) => {
    let pal, rows;
    {
      const $7 = $get(ART, name);
      const $8 = $u($7);
      pal = $8[0];
      rows = $8[1];
    }
    pal = $dict(pal);
    pal.update(changes);
    return [pal, rows];
  };
  $M.recolour = recolour;
  ART.update($d(["griffon", [$d(["w", "#f0ece0", "e", "#1a1a1a", "y", "#e8b030", "b", "#7a5a3a", "c", "#c89a5a", "d", "#a07a42", "t", "#5a4028", "h", "#4a3a2a"]), ["................", "...........ww...", "..........wwww..", ".........wwwewy.", ".........wwwwyyy", "..........www...", "....bbb..wcc....", "...bbbbbbccc....", "..bbbbbccccc....", "t.bbbccccccc....", "t...cccccccdd...", ".t..cccccccdd...", "..ttc.d...c.d...", "....c.d...y.y...", "....c.d...y.y...", "....h.h...y.y..."]], "bloatsprite", [$d(["w", "#f0f0ff", "p", "#e080b0", "e", "#1a1a1a", "k", "#5a1a2a", "t", "#f0f0e0"]), ["................", "................", "....ww....ww....", "...wwww..wwww...", "....wwppppww....", "....pppppppp....", "...pppppppppp...", "...ppeppppepp...", "...pppppppppp...", "...ppkkkkkkpp...", "...ppktktktpp...", "....pkkkkkkp....", ".....pppppp.....", "................", "................", "................"]], "spritebot", [$d(["a", "#9aa0a8", "r", "#ff3030", "m", "#b8bcc4", "d", "#5a5e66", "g", "#2a2a2e"]), ["................", ".......a........", ".......a........", ".......r........", ".....mmmmm......", "....mmmmmmm.....", "...mmddddmmm....", "...mdgdgdgmm....", "...mdddddmmm....", "...mdgdgdgmm....", "....mmmmmmm.....", ".....mmmmm......", "......m.m.......", ".....m...m......", "................", "................"]], "hellhound", recolour("apeman", $d(["f", "#4a4440", "k", "#7a6a5a", "e", "#ff3020", "b", "#c8ccd0"])), "digger", recolour("apearcher", $d(["f", "#5a4a40", "k", "#8a7a6a", "e", "#ff3020", "s", "#8a7a6a", "t", "#7a6a5a"])), "hellbrute", recolour("gorilla", $d(["f", "#3a3430", "k", "#6a5a50", "e", "#ff3020", "a", "#c8ccd0"])), "grimjaw", recolour("apeking", $d(["f", "#2a2420", "k", "#5a4a40", "g", "#c8ccd0", "r", "#5a1a1a"])), "junkbot", $get(ART, "trash"), "cragadile", recolour("croc", $d(["g", "#7a7468", "d", "#4a463e", "b", "#9a948a", "e", "#ff6020"])), "coins", [$d(["r", "#c83a2a", "d", "#7a2a1a", "w", "#e8e4d8", "g", "#9aa0a8"]), ["................", "................", "................", "................", "................", "................", "......ggg.......", ".....grwrd.ggg..", ".....grrrd.grwd.", "......ddd..grrd.", "...ggg......dd..", "..grwrd.........", "..grrrd.........", "...ddd..........", "................", "................"]], "salve", [$d(["r", "#d03050", "c", "#5a5a5a", "w", "#f0e8e8", "g", "#a8c0c8"]), ["................", "................", "................", "................", ".......cc.......", ".......gg.......", "......gggg......", ".....grrrrg.....", ".....rrwwrr.....", ".....rwwwwr.....", ".....rrwwrr.....", ".....grrrrg.....", "......gggg......", "................", "................", "................"]], "food", [$d(["t", "#a8acb0", "d", "#6a6e72", "l", "#e0c040", "r", "#c83a2a"]), ["................", "................", "................", "................", "................", ".....tttttt.....", "....dttttttd....", "....llllllll....", "....lrrrrrrl....", "....llllllll....", "....dttttttd....", ".....dddddd.....", "................", "................", "................", "................"]], "torch", [$d(["m", "#5a5a62", "y", "#f8e080", "o", "#f0a030", "g", "#c8ccd0"]), ["................", "................", "................", "................", ".......mm.......", "......m..m......", "......mmmm......", ".....gyyyyg.....", ".....gyoyyg.....", ".....gyyyyg.....", ".....gyyyyg.....", "......mmmm......", "................", "................", "................", "................"]], "ammo", [$d(["b", "#6a5a3a", "w", "#e0c060", "g", "#9aa0a8"]), ["................", "................", "................", "................", "................", "................", "...w.w.w.w......", "...w.w.w.w......", "...g.g.g.g......", "..bbbbbbbbbb....", "..bggggggggb....", "..bbbbbbbbbb....", "................", "................", "................", "................"]], "moonstone", [$d(["w", "#f0f0f0", "b", "#d8c040", "d", "#8a7a20", "k", "#2a2a2a", "g", "#40c060"]), ["................", "................", "................", "................", "...bbbbbbbbbb...", "...bwwwwwwwwd...", "...bwkkkwgwwd...", "...bwwwwwwwwd...", "...bkkkkkkkkd...", "...bwwwwwwwwd...", "...bwkwkwkwkd...", "...ddddddddd....", "................", "................", "................", "................"]], "gear", [$d(["g", "#3a7a4a", "y", "#d8c040", "m", "#9aa0a8"]), ["................", "................", "................", "................", "................", "....gggggggg....", "....gyymgyyg....", "....gmgggmmg....", "....gyygmyyg....", "....gggggggg....", ".....m.m.m......", "................", "................", "................", "................", "................"]]]));
  $set(ART, "firebolt", recolour("firebolt", $d(["y", "#f0e0ff", "o", "#b080f0", "r", "#7040c0"])));
  $set(ART, "goldfire", recolour("goldfire", $d(["y", "#ffe0f8", "g", "#f070d0", "w", "#ffffff"])));
  for (const $9 of ["beastman", "robot", "raptor", "malgorath", "rat", "apeman", "apearcher", "gorilla", "trash", "croc", "gearwitch", "apeking", "crabbaron", "skull", "arrow", "spear", "ghoul", "gearling"]) {
    _old = $9;
    $n.pop(ART, _old, null);
  }
  FLOOR_ITEMS = new $S(["coins", "salve", "food", "torch", "ammo", "moonstone", "note", "gear", "trap", "bones"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  MISSILES = new $S(["stone", "dart", "bolt", "slug", "firebolt", "junk", "lightning", "goldfire"]);
  $M.MISSILES = MISSILES;
  _E = ["...........c....", "..........mmm...", ".........mmcccc.", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmccc...", "........mccc....", ".nn..cccccccc...", "nnn.ccccccccc...", "nn..ckkcccccc...", "n...cccccccdd...", "....c.d...c.d...", "....c.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."];
  $M._E = _E;
  _with = $f((rows, top = null, mid = null) => {
    rows = $b.list(rows);
    if ($T(top)) {
      $put(rows, null, $b.len(top), null, top);
    }
    if ($T(mid)) {
      $put(rows, 7, (7 + $b.len(mid)), null, mid);
    }
    return $b.tuple(rows);
  }, ["rows", "top", "mid"]);
  $M._with = _with;
  PONY_SHAPES = $d(["E", _E, "P", $K(_with, null, [_E], {mid: ["....ggg.mccc....", ".nn.gggggcccc...", "nnn.cggggcccc..."]}), "U", $K(_with, null, [_E], {top: ["...........c..o.", "..........mmmo.."]}), "A", $K(_with, null, [$K(_with, null, [_E], {top: ["...........c..o.", "..........mmmo.."]})], {mid: ["....ggg.mccc....", ".nn.gggggcccc...", "nnn.cggggcccc..."]}), "W", $K(_with, null, [_E], {top: ["...........a....", "..........aaa...", ".........aaaaa..", ".........mccccc.", ".........mccwec.", "........mmcccccd", "........mmcccmm.", "........mcccmm.."]}), "H", $K(_with, null, [_E], {top: ["................", "..........aaaa..", ".........aaaaaa."]}), "HP", $K(_with, null, [$K(_with, null, [_E], {top: ["................", "..........aaaa..", ".........aaaaaa."]})], {mid: ["....ggg.mccc....", ".nn.gggggcccc...", "nnn.cggggcccc..."]}), "Z", ["...........c....", "..........mmm...", ".........mmcscc.", ".........mcsccc.", ".........mcswec.", "........mmscsccd", "........mmcsc...", "........mscs....", ".nn..cscscscs...", "nnn.ccscscscs...", "nn..csscscscs...", "n...cscscscdd...", "....s.d...s.d...", "....c.d...c.d...", "....s.d...s.d...", "....h.h...h.h..."], "R", ["................", "..........aaa...", ".........aaaaaa.", ".........accccca", ".........acvvvva", "........aacccccd", "........aaccc...", "........accc....", ".n...aaaaaaaa...", "nn..cccccccccc..", "n...caaccccaac..", "....cccccccdd...", "....c.d...c.d...", "....a.a...a.a...", "....c.d...c.d...", "....h.h...h.h..."], "X", $K(_with, null, [_E], {top: [".........m.m.m..", "..........mmm..."], mid: ["....a.a.mccc....", ".nn.aaaaacccc...", "nnn.caaaacccc..."]}), "K", $K(_with, null, [_E], {mid: ["..ooooo.mccc....", ".nn.aaaaaaacc...", "nnn.aaaaaaacc...", "nn..caaaaaacc..."]}), "G", ["...........c....", "..........m.m...", ".........m.cxcc.", ".........mccccc.", ".........mxcwec.", "........m.cccccd", "........m.cxc...", "........mccc....", ".n...cxcccxcc...", "n.n.ccccxcccc...", "n...cxccccxcc...", "....ccxccccdd...", "....c.d...x.d...", "....x.d...c.d...", "....c.d...c.d...", "....h.h...h.h..."], "J", $K(_with, null, [_E], {mid: ["........mcaa....", ".nn..aaaaaaaa...", "nnn.aoooooooa...", "nn..aaaaaaaaa...", "n...aaaaaaaaa...", "....a.a...a.a...", "....a.a...a.a..."]}), "F", ["................", "................", "................", "...........mm...", "..........mmccc.", "..........mcwec.", "..........mccccd", ".........mmccc..", "..n...ccccccc...", ".nn..cccccccc...", ".n...ckccccc....", ".....cccccdd....", ".....c.d..c.d...", ".....c.d..c.d...", ".....h.h..h.h...", "................"], "FP", ["................", "................", "................", "...........mm...", "..........mmccc.", "..........mcwec.", "..........mccccd", ".........mmccc..", "..n...gggcccc...", ".nn..cgggcccc...", ".n...ckccccc....", ".....cccccdd....", ".....c.d..c.d...", ".....c.d..c.d...", ".....h.h..h.h...", "................"], "FU", ["................", "..............o.", ".............o..", "...........mm...", "..........mmccc.", "..........mcwec.", "..........mccccd", ".........mmccc..", "..n...ccccccc...", ".nn..cccccccc...", ".n...ckccccc....", ".....cccccdd....", ".....c.d..c.d...", ".....c.d..c.d...", ".....h.h..h.h...", "................"]]);
  $M.PONY_SHAPES = PONY_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  pony = $f((shape, coat, mane, mark = "#f05090", hoof = null, hat = null, horn = null, stripe = null, visor = "#60e0ff", eye = EYE, white = "#ffffff") => {
    return [shape, $d(["c", coat, "d", shade(coat, 0.8), "m", mane, "n", mane, "e", eye, "w", white, "h", ($T(hoof) ? hoof : shade(coat, 0.55)), "g", mix(coat, "#ffffff", 0.35), "k", mark, "o", ($T(horn) ? horn : mix(coat, "#fff4c0", 0.5)), "a", ($T(hat) ? hat : "#3a3a8a"), "s", ($T(stripe) ? stripe : "#1a1a1a"), "v", visor, "x", shade(coat, 0.45)])];
  }, ["shape", "coat", "mane", "mark", "hoof", "hat", "horn", "stripe", "visor", "eye", "white"]);
  $M.pony = pony;
  STEEL = "#8a9098";
  $M.STEEL = STEEL;
  GOLD = "#e0b040";
  $M.GOLD = GOLD;
  PEOPLE = $d(["brawler", pony("E", "#b07848", "#3a2a1a", "#c0c0c0"), "brawler_f", pony("E", "#d8a070", "#a02a2a", "#c0c0c0"), "dweller", $K(pony, null, ["U", "#a8c048", "#5a2a6a", "#3060c0"], {horn: "#c8d880"}), "dweller_f", $K(pony, null, ["U", "#f0ec90", "#6a3a80", "#3060c0"], {horn: "#f8f4c0"}), "ranger", $K(pony, null, ["R", STEEL, "#4a4e56"], {hat: "#5a6068"}), "ranger_f", $K(pony, null, ["R", "#9aa0a8", "#3a3e46"], {hat: "#6a7078", visor: "#ff9040"}), "zebra", $K(pony, null, ["Z", "#e8e8e0", "#1a1a1a"], {stripe: "#202020"}), "zebra_f", $K(pony, null, ["Z", "#f0f0e8", "#2a2a2a"], {stripe: "#30303a", hoof: "#5a5a5a"}), "mage", $K(pony, null, ["U", "#7060a8", "#e8e8f8", "#f0d040"], {horn: "#c8b8f8"}), "mage_f", pony("U", "#f4f0f8", "#3050a0", "#a040c0"), "scamp", pony("F", "#d0a060", "#5a3a1a", "#a0a0a0"), "scamp_f", pony("FP", "#f0a040", "#a03080", "#f0e040"), "pegasus", pony("P", "#7a8aa0", "#2a3a5a", "#f0f0f0"), "pegasus_f", pony("P", "#c8d0e0", "#f04060", "#40c0f0"), "elder", $K(pony, null, ["H", "#c8b890", "#d8d8d8", "#40a040"], {hat: "#5a4a3a"}), "lorekeeper", pony("U", "#b0a088", "#e8e8e8", "#4060c0"), "smith", pony("E", "#6a5a4a", "#2a2a2a", "#c0c0c0"), "trader", $K(pony, null, ["H", "#c8a060", "#6a3a1a", "#e0c040"], {hat: "#7a5a2a"}), "healer", pony("U", "#f4ece0", "#1a1a1e", "#c03040"), "innkeep", pony("E", "#a06040", "#e0d0a0", "#f0a040"), "stablehand", $K(pony, null, ["HP", "#c86a3a", "#6a3a1a", "#f0c040"], {hat: "#6a4a2a"}), "leader", pony("E", "#7a8a6a", "#2a2a1a", "#a02020"), "leader_f", pony("U", "#e0c8e0", "#2a1a3a", "#f0e040"), "fisher", $K(pony, null, ["H", "#5a7a8a", "#d8d0b0", "#3a5a6a"], {hat: "#c8b860"}), "rebel", pony("E", "#8a6a5a", "#1a1a1a", "#c02020"), "ranger_npc", $K(pony, null, ["R", "#6a7078", "#3a3e46"], {hat: "#4a5058", visor: "#ff4040"}), "folk1", pony("E", "#a08a70", "#4a3a2a", "#808080"), "folk2", pony("E", "#c0a0a0", "#6a3a3a", "#e0e040"), "folk3", pony("P", "#a0a8b0", "#4a5060", "#40a0f0"), "folk4", pony("P", "#d0c0a0", "#8a6a3a", "#c04040"), "folk5", pony("U", "#90a890", "#2a4a2a", "#f0a040"), "folk6", pony("U", "#c8b0c8", "#6a3a6a", "#4040c0"), "folk7", $K(pony, null, ["H", "#b09070", "#3a2a1a", "#40a040"], {hat: "#5a5a4a"}), "folk8", pony("F", "#c0b080", "#7a4a2a", "#e04040"), "captive", $K(pony, null, ["E", "#8a8070", "#4a4038", "#6a6a6a"], {hoof: "#4a4a4a"}), "captive_f", $K(pony, null, ["E", "#a09080", "#5a4a40", "#6a6a6a"], {hoof: "#4a4a4a"}), "raider", $K(pony, null, ["X", "#8a7a6a", "#e02020", "#2a2a2a"], {hat: "#6a6a70"}), "raidergun", $K(pony, null, ["K", "#7a6a5a", "#30a030", "#2a2a2a"], {hat: "#5a4a3a", horn: "#2a2a2e"}), "slaver", $K(pony, null, ["K", "#5a4a3a", "#1a1a1a", "#2a2a2a"], {hat: "#5a2a1a", horn: "#3a3a3e"}), "enforcer", $K(pony, null, ["K", "#6a5a5a", "#2a2a2a", "#a02020"], {hat: "#8a2020", horn: "#2a2a2e"}), "sniper", $K(pony, null, ["K", "#7a7070", "#3a3a3a", "#a02020"], {hat: "#6a2020", horn: "#c84040"}), "ghoul", $K(pony, null, ["G", "#8a9a7a", "#3a3a2a", "#5a5a4a"], {eye: "#f0f040"}), "alicorn", $K(pony, null, ["A", "#c070d0", "#f0a0f0", "#f070f0"], {eye: "#ff60ff", white: "#ffc0ff", horn: "#ffc0ff"}), "redeye", $K(pony, null, ["E", "#6a6a6a", "#1a1a1a", "#c02020"], {eye: "#ff2020", white: "#ff8080"}), "magister", $K(pony, null, ["W", "#7a8a6a", "#c8d0b0", "#5a5a4a"], {hat: "#3a2a5a", eye: "#80f0ff"}), "sawtooth", $K(pony, null, ["X", "#b04a2a", "#f0e0d0", "#2a2a2a"], {hat: "#9aa0a8", eye: "#ff3010"}), "goddess", $K(pony, null, ["A", "#e070c0", "#ffe0ff", "#ffffff"], {eye: "#ff80ff", white: "#ffffff", horn: "#fff0ff"})]);
  $M.PEOPLE = PEOPLE;
  { const $10 = "#3a5aa8", $11 = "#e0c030";
    JUMP = $10;
    STRIPE = $11;
  }
  $M.JUMP = JUMP;
  $M.STRIPE = STRIPE;
  PEOPLE.update($d(["overmare", $K(pony, null, ["J", "#e8d8b0", "#a04060"], {hat: JUMP, horn: STRIPE}), "s_doctor", $K(pony, null, ["J", "#f0f0f0", "#40a0a0"], {hat: "#e8e8f0", horn: "#c04040"}), "s_cook", $K(pony, null, ["J", "#f0b070", "#6a3a1a"], {hat: JUMP, horn: STRIPE}), "s_security", $K(pony, null, ["J", "#7a7a8a", "#2a2a3a"], {hat: "#2a3a6a", horn: STRIPE}), "s_quarter", $K(pony, null, ["J", "#b0c890", "#4a6a2a"], {hat: JUMP, horn: STRIPE}), "s_friend", $K(pony, null, ["J", "#f0c0d0", "#7040c0"], {hat: JUMP, horn: STRIPE}), "s_aide", $K(pony, null, ["J", "#c0d0f0", "#303060"], {hat: JUMP, horn: STRIPE}), "s_engineer", $K(pony, null, ["J", "#a08060", "#f0a020"], {hat: JUMP, horn: STRIPE}), "s_gardener", pony("F", "#a0e0a0", "#40a040", "#f0e040"), "ghoulmare", $K(pony, null, ["J", "#8a9a7a", "#3a3a2a"], {hat: JUMP, horn: STRIPE, eye: "#f0f040"}), "gutterclaw", $K(pony, null, ["X", "#4a3a30", "#f0a020", "#2a2a2a"], {hat: "#3a3a40", eye: "#ff3010"})]));
  TOWNSFOLK_TILES = (() => {
    const $r = [];
    let n;
    for (let $13 = 1, $13e = 9; $13 < $13e; $13 += 1) {
      n = $13;
      $r.push($fmt1("folk%d", n));
    }
    return $r;
  })();
  $M.TOWNSFOLK_TILES = TOWNSFOLK_TILES;
  WOMEN_TILES = new $S(["brawler_f", "dweller_f", "ranger_f", "zebra_f", "mage_f", "scamp_f", "pegasus_f", "healer", "leader_f", "folk2", "overmare", "s_doctor", "s_friend", "folk4", "folk6", "captive_f"]);
  $M.WOMEN_TILES = WOMEN_TILES;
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
    for (let $14 = 2, $14e = 16; $14 < $14e; $14 += 4) {
      y = $14;
      x0 = $modn(((y * 5) + $mul(phase, 3)), 16);
      for (let $15 = 0, $15e = 4; $15 < $15e; $15 += 1) {
        k = $15;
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
      const $16 = colours;
      const $17 = $u($16);
      light = $17[0];
      mid = $17[1];
      dark = $17[2];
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
    for (let $18 = 0, $18e = 16; $18 < $18e; $18 += 1) {
      i = $18;
      {
        const $19 = line;
        $set($get(g, 7), i, $19);
        $set($get(g, 15), i, $19);
      }
      {
        const $20 = line;
        $set($get(g, i), 7, $20);
        $set($get(g, i), 15, $20);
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
    xs = (($21) => {
      const $r = [];
      let p;
      for (const $22 of $21) {
        p = $22;
        $r.push($get(p, 0));
      }
      return $r;
    })(pts);
    ys = (($23) => {
      const $r = [];
      let p;
      for (const $24 of $23) {
        p = $24;
        $r.push($get(p, 1));
      }
      return $r;
    })(pts);
    for (let $25 = Math.max(0, $b.int($b.min(ys))), $25e = Math.min($b.len(g), ($b.int($b.max(ys)) + 1)); $25 < $25e; $25 += 1) {
      y = $25;
      for (let $26 = Math.max(0, $b.int($b.min(xs))), $26e = Math.min($b.len($get(g, 0)), ($b.int($b.max(xs)) + 1)); $26 < $26e; $26 += 1) {
        x = $26;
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
    for (let $27 = 0, $27e = n; $27 < $27e; $27 += 1) {
      _ = $27;
      { const $28 = rng.randrange(16), $29 = rng.randrange(16);
        x = $28;
        y = $29;
      }
      for (let $30 = 0, $30e = length; $30 < $30e; $30 += 1) {
        _ = $30;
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
    for (let $31 = 0, $31e = 16; $31 < $31e; $31 += 1) {
      y = $31;
      for (let $32 = 0, $32e = 16; $32 < $32e; $32 += 1) {
        x = $32;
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
    for (let $33 = 0, $33e = 9; $33 < $33e; $33 += 1) {
      _ = $33;
      { const $34 = rng.uniform(2, 13), $35 = rng.uniform(4, 13);
        cx = $34;
        cy = $35;
      }
      disc(g, cx, cy, rng.uniform(1.5, 3.2), shade(base, rng.uniform(0.7, 1.2)));
    }
    for (let $36 = 0, $36e = 4; $36 < $36e; $36 += 1) {
      _ = $36;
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
    for (const $37 of [5, 10]) {
      y = $37;
      rect(g, 0, y, 15, y, shade(base, 0.75));
    }
    for (let $38 = 0, $38e = holes; $38 < $38e; $38 += 1) {
      _ = $38;
      { const $39 = rng.uniform(4, 11), $40 = rng.uniform(4, 11);
        cx = $39;
        cy = $40;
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
    let rng, g, x, i, y, _, a, flame, base, theme, k, tx, ty, hgt, hx, hy, rw, prng, town, h, y0, x0, x1, y1, c, bx, by, t, top, d, half;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "weeds")) {
      g = grass(rng);
      for (let $41 = 0, $41e = 16; $41 < $41e; $41 += 2) {
        x = $41;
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
      for (let $42 = 0, $42e = 16; $42 < $42e; $42 += 1) {
        i = $42;
        {
          const $43 = "#90877a";
          $set($get(g, i), i, $43);
          $set($get(g, i), (15 - i), $43);
        }
      }
      cracks(g, rng, "#6a6458", 3, 7);
      weeds_in(g, rng, 0.04);
      return g;
    }
    if ((name === "steps")) {
      g = grid_of("#b8b0a0");
      for (let $44 = 0, $44e = 16; $44 < $44e; $44 += 4) {
        y = $44;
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
      g = grid_of("#7a7670");
      speckle(g, rng, ["#8a8680", "#6a6662", "#5e5a56"], 0.45);
      return g;
    }
    if ((name === "bog")) {
      g = grid_of("#3a4a2a");
      speckle(g, rng, ["#4a5a32", "#2e3e22", "#5a6a3a"], 0.4);
      for (let $45 = 0, $45e = 4; $45 < $45e; $45 += 1) {
        _ = $45;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), 1.6, ((frame === 0) ? "#2a3a3a" : "#324242"));
      }
      return g;
    }
    if ((name === "debris")) {
      g = asphalt(rng);
      for (let $46 = 0, $46e = 7; $46 < $46e; $46 += 1) {
        _ = $46;
        { const $47 = rng.randrange(1, 14), $48 = rng.randrange(1, 14);
          x = $47;
          y = $48;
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
        for (const $49 of [[8, 6, 13, 2], [7, 8, 2, 4], [8, 4, 10, 0], [7, 5, 4, 1]]) {
          const $50 = $u($49);
          x0 = $50[0];
          y0 = $50[1];
          x1 = $50[2];
          y1 = $50[3];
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
      for (let $51 = 0, $51e = 3; $51 < $51e; $51 += 1) {
        _ = $51;
        x = rng.randrange(1, 15);
        rect(g, x, rng.randrange(0, 8), x, 15, "#1e3a44");
      }
      return g;
    }
    if ((name === "wreck" || name === "wreck2" || name === "bus")) {
      g = asphalt(rng);
      if ((name === "bus")) {
        rect(g, 0, 1, 15, 14, "#a07a2a");
        for (let $52 = 1, $52e = 15; $52 < $52e; $52 += 3) {
          x = $52;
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
      for (let $53 = 0, $53e = 8; $53 < $53e; $53 += 1) {
        a = $53;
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
      for (let $54 = 0, $54e = 16; $54 < $54e; $54 += 4) {
        x = $54;
        rect(g, x, 0, (x + 2), 15, "#7a5a32");
        rect(g, x, 0, x, 15, "#5a4224");
        poly_fill(g, [[x, 2], [(x + 3), 2], [(x + 1.5), -1]], "#8a6a3a");
      }
      rect(g, 0, 6, 15, 7, "#4a3218");
      return g;
    }
    if ((name === "garden")) {
      g = grid_of("#5a4430");
      for (let $55 = 1, $55e = 16; $55 < $55e; $55 += 4) {
        y = $55;
        rect(g, 0, y, 15, (y + 1), "#4a3420");
        for (let $56 = 1, $56e = 16; $56 < $56e; $56 += 3) {
          x = $56;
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
        for (let $57 = 0, $57e = 16; $57 < $57e; $57 += 4) {
          y = $57;
          rect(g, 0, y, 15, y, "#4a4038");
          for (let $58 = rng.randrange(2), $58e = 16; $58 < $58e; $58 += 5) {
            x = $58;
            rect(g, x, (y + 1), (x + 3), (y + 3), rng.choice(["#7a5a3a", "#5a6a7a", "#8a3a2a", "#6a6058"]));
          }
        }
        return g;
      }
      g = $K(ruin_roof, null, [rng, base], {holes: ((name === "b_gold" || name === "b_white") ? 1 : 2)});
      if ((name === "b_glass")) {
        for (let $59 = 1, $59e = 16; $59 < $59e; $59 += 4) {
          x = $59;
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
      for (let $60 = 0, $60e = 16; $60 < $60e; $60 += 4) {
        y = $60;
        rect(g, 0, (y + 3), 15, (y + 3), "#8a8274");
      }
      if ((name === "ward")) {
        c = ((frame === 0) ? ["#a8d0f0", "#5a8ac8"] : ["#5a8ac8", "#a8d0f0"]);
        for (let $61 = 0, $61e = 16; $61 < $61e; $61 += 3) {
          x = $61;
          rect(g, x, 0, x, 15, $get(c, 0));
        }
        for (let $62 = 1, $62e = 16; $62 < $62e; $62 += 3) {
          y = $62;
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
      for (let $63 = 1, $63e = 16; $63 < $63e; $63 += 3) {
        x = $63;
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
      g = stone_blocks(rng, "#5a5054", "#3e363a", 8, 8);
      rect(g, 3, 1, 12, 14, "#2a2a30");
      rect(g, 5, 3, 10, 9, "#8a1a2a");
      rect(g, 3, 10, 12, 11, "#4a4a52");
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
        for (let $64 = 0, $64e = 16; $64 < $64e; $64 += 5) {
          x = $64;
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
        g = stone_blocks(rng, "#4a4448", "#2a2428", 8, 4);
        rect(g, 0, 6, 15, 7, "#8a1a1a");
        cracks(g, rng, "#1a1418", 2, 5);
        return g;
      }
    }
    if ($n.startswith(name, "dfloor_")) {
      theme = $slice(name, 7);
      if ((theme === "tunnel")) {
        g = asphalt(rng);
        for (const $65 of [2, 6, 10, 14]) {
          y = $65;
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
        g = stone_blocks(rng, "#5a5054", "#3e363a", 8, 8);
        speckle(g, rng, ["#8a2a2a"], 0.05);
        return g;
      }
    }
    if ((name === "rubble_low")) {
      g = grid_of("#4a4642");
      for (let $66 = 0, $66e = 8; $66 < $66e; $66 += 1) {
        _ = $66;
        { const $67 = rng.randrange(1, 14), $68 = rng.randrange(1, 14);
          x = $67;
          y = $68;
        }
        rect(g, x, y, (x + 1), (y + 1), rng.choice(["#6a645a", "#5a5650"]));
      }
      return g;
    }
    if ((name === "rails")) {
      g = asphalt(rng);
      for (let $69 = 1, $69e = 16; $69 < $69e; $69 += 4) {
        x = $69;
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
      g = grid_of("#b86a9a");
      speckle(g, rng, ["#e08ac0", "#9a5a80", "#f0b0d8"], 0.4);
      return g;
    }
    if ((name === "glyph")) {
      g = stone_blocks(rng, "#5a5054", "#3e363a", 8, 8);
      disc(g, 7.5, 7.5, 6, ((frame === 0) ? "#f0a0e0" : "#c050b0"));
      disc(g, 7.5, 7.5, 4.5, "#5a5054");
      rect(g, 7, 2, 8, 13, "#c050b0");
      rect(g, 2, 7, 13, 8, "#c050b0");
      return g;
    }
    if ((name === "stairs_up" || name === "stairs_down")) {
      g = grid_of("#2a2a2a");
      { let $70n = 0; for (const $70 of $b.range(1, 16, 3)) {
        k = $70n++;
        y = $70;
        c = shade("#9a9488", ((name === "stairs_down") ? (1 - (k * 0.12)) : (0.5 + (k * 0.12))));
        rect(g, 1, y, 14, (y + 1), c);
      } }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#2a2a2a");
      for (let $71 = 1, $71e = 16; $71 < $71e; $71 += 3) {
        x = $71;
        rect(g, x, 0, (x + 1), 15, "#6a6a72");
      }
      rect(g, 0, 3, 15, 4, "#5a5a62");
      rect(g, 0, 11, 15, 12, "#5a5a62");
      return g;
    }
    if ((name === "console")) {
      g = grid_of("#2a2a32");
      rect(g, 1, 3, 14, 12, "#4a5a6a");
      for (let $72 = 3, $72e = 13; $72 < $72e; $72 += 3) {
        x = $72;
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
    if ((name === "waste")) {
      g = grid_of("#7a6a52");
      speckle(g, rng, ["#86765c", "#6a5a44", "#8e7e62"], 0.4);
      cracks(g, rng, "#5a4a36", 3, 7);
      return g;
    }
    if ((name === "waste2")) {
      g = grid_of("#7e6e54");
      speckle(g, rng, ["#8a7a5e", "#6e5e46", "#948466"], 0.45);
      cracks(g, rng, "#5a4a36", 2, 9);
      return g;
    }
    if ((name === "deadwood")) {
      g = draw_terrain("waste");
      for (const $73 of [[4, 7, 8], [11, 4, 9]]) {
        const $74 = $u($73);
        tx = $74[0];
        ty = $74[1];
        hgt = $74[2];
        rect(g, tx, ty, (tx + 1), $add(ty, hgt), "#4a4038");
        for (const $75 of [[-2, 1], [2, 0], [-1, -2], [3, 3]]) {
          const $76 = $u($75);
          bx = $76[0];
          by = $76[1];
          $set($get(g, ($add(ty, by) + 2)), $add(tx, bx), "#5a5048");
          $set($get(g, ($add(ty, by) + 3)), (tx + Math.floor(bx / 2)), "#5a5048");
        }
        rect(g, (tx - 1), $add(ty, hgt), (tx + 2), $add(ty, hgt), "#3a3028");
      }
      return g;
    }
    if ((name === "hills")) {
      g = draw_terrain("waste");
      for (const $77 of [[5, 11, 5.5], [11, 8, 4.5]]) {
        const $78 = $u($77);
        hx = $78[0];
        hy = $78[1];
        rw = $78[2];
        for (let $79 = 0, $79e = 16; $79 < $79e; $79 += 1) {
          y = $79;
          for (let $80 = 0, $80e = 16; $80 < $80e; $80 += 1) {
            x = $80;
            d = (Math.pow(($sub(x, hx) / rw), 2) + Math.pow(($sub(y, hy) / $mul(rw, 0.7)), 2));
            if (((d < 1) && (y <= (hy + 2)))) {
              $set($get(g, y), x, ((x < (hx - 1)) ? "#b09a70" : ($le(x, hx) ? "#9a8460" : "#5e4c36")));
            } else if ((((1 <= d) && (d < 1.25)) && $gt(y, hy))) {
              $set($get(g, y), x, "#5a4a34");
            }
          }
        }
      }
      return g;
    }
    if ((name === "mountain")) {
      g = grid_of("#6a6460");
      poly_fill(g, [[0, 15], [6, 2], [12, 15]], "#8a847e");
      poly_fill(g, [[6, 15], [12, 5], [16, 15]], "#7a746e");
      poly_fill(g, [[5, 4], [6, 2], [7.5, 5]], "#c8c4c0");
      poly_fill(g, [[11, 7], [12, 5], [13, 7.5]], "#c8c4c0");
      return g;
    }
    if ((name === "ruin")) {
      g = draw_terrain("waste");
      rect(g, 2, 6, 3, 13, "#8a7a6a");
      rect(g, 2, 12, 12, 13, "#8a7a6a");
      rect(g, 11, 9, 12, 13, "#8a7a6a");
      rect(g, 5, 4, 6, 7, "#9a8a7a");
      for (const $81 of [[7, 11], [9, 10], [4, 9], [13, 14], [8, 14]]) {
        const $82 = $u($81);
        x = $82[0];
        y = $82[1];
        $set($get(g, y), x, "#6a5e52");
      }
      return g;
    }
    if ((name === "pink")) {
      g = draw_terrain("waste");
      prng = random.Random(("pink" + $b.str(frame)));
      for (let $83 = 0, $83e = 16; $83 < $83e; $83 += 1) {
        y = $83;
        for (let $84 = 0, $84e = 16; $84 < $84e; $84 += 1) {
          x = $84;
          t = (0.45 + (0.25 * math.sin(($add($add(x, $mul(y, 0.7)), $mul(frame, 3)) / 2.5))));
          $set($get(g, y), x, mix($get($get(g, y), x), "#f0a0d0", t));
        }
      }
      speckle(g, prng, ["#ffd0f0"], 0.05);
      return g;
    }
    if ((name === "glow")) {
      g = draw_terrain("ash");
      disc(g, 7.5, 7.5, 7, "#3a3a32");
      disc(g, 7.5, 7.5, 5, "#4a5a2a");
      disc(g, 7.5, 7.5, 3, ((frame === 0) ? "#8af040" : "#5ac030"));
      disc(g, 7.5, 7.5, 1.5, "#e0ffa0");
      return g;
    }
    if (($n.startswith(name, "site_") && !$in(name, LAIR_SITES))) {
      g = draw_terrain("waste");
      town = $slice(name, 5);
      if ((town === "vale")) {
        for (const $85 of [1, 10]) {
          x0 = $85;
          rect(g, x0, 9, (x0 + 4), 14, "#c8b890");
          poly_fill(g, [[(x0 - 1), 9.5], [(x0 + 6), 9.5], [(x0 + 2.5), 6]], "#7a3a2a");
        }
        rect(g, 6, 5, 9, 14, "#d8c8a0");
        poly_fill(g, [[5, 5.5], [11, 5.5], [8, 1]], "#7a3a2a");
        $set($get(g, 3), 8, "#f0d060");
      } else if ((town === "metro")) {
        for (const $86 of [[1, 4], [6, 1], [11, 6]]) {
          const $87 = $u($86);
          x0 = $87[0];
          top = $87[1];
          rect(g, x0, top, (x0 + 3), 15, "#9a9488");
          for (let $88 = (top + 1), $88e = 15; $88 < $88e; $88 += 2) {
            y = $88;
            {
              const $89 = "#4a5060";
              $set($get(g, y), (x0 + 1), $89);
              $set($get(g, y), (x0 + 2), $89);
            }
          }
          {
            const $90 = "#7a6a52";
            $set($get(g, top), (x0 + 3), $90);
            $set($get(g, (top + 1)), (x0 + 3), $90);
          }
        }
      } else if ((town === "crown")) {
        for (let $91 = 0, $91e = 16; $91 < $91e; $91 += 1) {
          y = $91;
          for (let $92 = 0, $92e = 16; $92 < $92e; $92 += 1) {
            x = $92;
            $set($get(g, y), x, mix($get($get(g, y), x), "#f0a0d0", 0.45));
          }
        }
        rect(g, 6, 5, 9, 15, "#e8e4d8");
        poly_fill(g, [[5.5, 5.5], [10.5, 5.5], [8, 0]], "#a070c0");
        $set($get(g, 0), 8, GOLD);
        rect(g, 2, 10, 4, 15, "#d8d4c8");
        rect(g, 11, 9, 13, 15, "#d8d4c8");
      } else if ((town === "port")) {
        rect(g, 0, 12, 15, 15, "#2a4a5e");
        for (let $93 = 2, $93e = 13; $93 < $93e; $93 += 1) {
          y = $93;
          half = (1 + Math.floor((y - 2) / 4));
          rect(g, (8 - half), y, (8 + half), y, ($modn(Math.floor(y / 3), 2) ? "#e8e4d8" : "#c83a2a"));
        }
        rect(g, 7, 0, 9, 2, "#f0e070");
        rect(g, 1, 9, 5, 12, "#9a5a3a");
      } else if ((town === "colt")) {
        for (const $94 of [3, 9]) {
          x0 = $94;
          rect(g, x0, 3, (x0 + 2), 15, BRICK);
          rect(g, x0, 3, (x0 + 2), 3, "#3a3a3a");
        }
        disc(g, 5, 1.5, 1.6, "#6a6670");
        disc(g, 11, 1, 1.6, "#6a6670");
        rect(g, 0, 11, 15, 15, "#4a4448");
        rect(g, 6, 12, 8, 15, "#e05020");
      }
      return g;
    }
    if ((name === "vwall")) {
      g = grid_of("#5a6a7a");
      rect(g, 0, 0, 15, 1, "#7a8a9a");
      for (const $95 of [0, 8]) {
        x = $95;
        rect(g, x, 0, x, 15, "#3a4a5a");
      }
      for (const $96 of [[3, 4], [12, 4], [3, 11], [12, 11]]) {
        const $97 = $u($96);
        x = $97[0];
        y = $97[1];
        $set($get(g, y), x, "#9aaaba");
      }
      rect(g, 0, 7, 15, 7, "#e0c030");
      return g;
    }
    if ((name === "vfloor")) {
      g = grid_of("#8a9098");
      for (let $98 = 0, $98e = 16; $98 < $98e; $98 += 4) {
        k = $98;
        rect(g, k, 0, k, 15, "#7a8088");
        rect(g, 0, k, 15, k, "#7a8088");
      }
      speckle(g, rng, ["#9aa0a8"], 0.08);
      return g;
    }
    if ((name === "cogexit")) {
      g = grid_of("#2a2a2e");
      disc(g, 7.5, 7.5, 7.5, "#9aa0a8");
      disc(g, 7.5, 7.5, 5.5, "#7a8088");
      disc(g, 7.5, 7.5, 2, "#5a5e66");
      for (let $99 = 0, $99e = 8; $99 < $99e; $99 += 1) {
        k = $99;
        a = ((math.pi * k) / 4);
        $set($get(g, Math.trunc($b.round((7.5 + (7 * math.sin(a)))))), Math.trunc($b.round((7.5 + (7 * math.cos(a))))), "#e0c030");
      }
      return g;
    }
    if ((name === "shack")) {
      g = draw_terrain("waste");
      rect(g, 2, 7, 13, 14, "#7a5a3a");
      for (let $100 = 3, $100e = 13; $100 < $100e; $100 += 3) {
        x = $100;
        rect(g, x, 7, x, 14, "#5a3a22");
      }
      rect(g, 6, 10, 8, 14, "#2a1e14");
      poly_fill(g, [[1, 7.5], [14.5, 5.5], [14.5, 7.5], [1, 8.5]], "#8a8a90");
      {
        const $101 = "#a05a3a";
        $set($get(g, 6), 4, $101);
        $set($get(g, 6), 9, $101);
      }
      return g;
    }
    if ((name === "skywreck")) {
      g = draw_terrain("waste");
      poly_fill(g, [[2, 12], [11, 6], [14, 9], [5, 14.5]], "#9aa0a8");
      poly_fill(g, [[4, 12], [10, 8], [11, 9.5], [6, 13]], "#5a6a7a");
      poly_fill(g, [[9, 6], [13, 1], [14, 2], [11, 7]], "#c8402a");
      rect(g, 1, 13, 4, 14, "#3a3a3a");
      disc(g, 12, 10, 1.2, "#2a2a2e");
      return g;
    }
    if ((name === "wagonwreck")) {
      g = draw_terrain("waste");
      rect(g, 1, 6, 12, 11, "#8a6a40");
      rect(g, 1, 6, 12, 6, "#5a4028");
      rect(g, 1, 9, 12, 9, "#5a4028");
      disc(g, 3.5, 12, 2.4, "#4a3a28");
      disc(g, 3.5, 12, 1, "#8a6a40");
      disc(g, 12.5, 4, 2.4, "#4a3a28");
      disc(g, 12.5, 4, 1, "#8a6a40");
      {
        const $102 = "#e8e0c8";
        $set($get(g, 13), 9, $102);
        $set($get(g, 13), 10, $102);
        $set($get(g, 12), 11, $102);
      }
      return g;
    }
    if ((name === "site_sealed" || name === "site_mine")) {
      g = draw_terrain("hills");
      poly_fill(g, [[0, 15], [8, 2], [16, 15]], "#8a7658");
      poly_fill(g, [[8, 2], [16, 15], [11, 15]], "#6e5c42");
      if ((name === "site_sealed")) {
        disc(g, 8, 10.5, 4.2, "#9aa0a8");
        disc(g, 8, 10.5, 3, "#5a6a7a");
        disc(g, 8, 10.5, 1, "#e0c030");
        rect(g, 4, 14, 12, 15, "#5a5048");
      } else {
        rect(g, 5, 8, 11, 15, "#1a1410");
        rect(g, 4, 7, 12, 7, "#7a5a3a");
        rect(g, 4, 7, 4, 15, "#7a5a3a");
        rect(g, 12, 7, 12, 15, "#7a5a3a");
        {
          const $103 = "#e02020";
          $set($get(g, 5), 6, $103);
          $set($get(g, 5), 10, $103);
        }
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  THEMES = (($104) => {
    const $r = new $D();
    let k;
    for (const $105 of $104) {
      k = $105;
      $r.set(k, [("dwall_" + k), ("dfloor_" + k)]);
    }
    return $r;
  })(["tunnel", "tower", "fort", "gilded"]);
  $M.THEMES = THEMES;
  TERRAIN = $add($add($add($add(["grass", "weeds", "road", "cracked", "pave", "square", "steps", "path", "dirt", "sand", "ash", "bog", "debris", "rubble", "tree", "tree_dead", "bush", "water", "bridge", "quay", "pier", "wreck", "wreck2", "bus", "lamp", "sign", "hydrant", "campfire", "tent", "palisade", "garden", "b_brick", "b_concrete", "b_glass", "b_stone", "b_vines", "b_white", "b_hut", "b_gold", "b_shack", "door", "hole", "ward", "ward_open", "floor", "plank", "tile", "marble", "rug", "wall", "wall_brick", "counter", "table", "bed", "shelf", "forge", "anvil", "barrel", "bars", "cauldron", "plant", "throne", "crate", "scrap", "exit", "dwall", "dfloor", "rubble_low", "rails", "pool", "ooze", "glyph", "stairs_up", "stairs_down", "gate", "console", "bones", "waste", "deadwood", "hills", "mountain", "pink", "glow", "vwall", "waste2", "ruin", "vfloor", "cogexit"], $b.sorted(SITE_TILES, null, null)), $b.sorted(LAIR_SITES, null, null)), $b.sorted(FIND_TILES, null, null)), (($106) => {
    const $r = [];
    let pair, t;
    for (const $107 of $106) {
      pair = $107;
      for (const $108 of pair) {
        t = $108;
        $r.push(t);
      }
    }
    return $r;
  })(THEMES.values()));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["water", "campfire", "forge", "cauldron", "pool", "glyph", "ward", "console", "bog", "pink", "glow"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  $set(THEMES, "stable", ["vwall", "vfloor"]);
  Pic = $class("Pic", null, {
    __init__: $f(function (w, h, ground) {
      const self = this;
      let base;
      { const $109 = $mul(w, 16), $110 = $mul(h, 16);
        self.W = $109;
        self.H = $110;
      }
      base = draw_terrain(ground);
      self.g = (() => {
        const $r = [];
        let y;
        for (let $112 = 0, $112e = self.H; $112 < $112e; $112 += 1) {
          y = $112;
          $r.push((() => {
            const $r = [];
            let x;
            for (let $114 = 0, $114e = self.W; $114 < $114e; $114 += 1) {
              x = $114;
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
      { const $115 = Math.trunc($b.round(x)), $116 = Math.trunc($b.round(y));
        x = $115;
        y = $116;
      }
      if ((((0 <= x) && $lt(x, self.W)) && ((0 <= y) && $lt(y, self.H)))) {
        $set($get(self.g, y), x, c);
      }
      return null;
    },
    rect: $f(function (x0, y0, x1, y1, c) {
      const self = this;
      let y, row, x;
      for (let $117 = Math.max(0, $b.int(y0)), $117e = $min2(self.H, ($b.int(y1) + 1)); $117 < $117e; $117 += 1) {
        y = $117;
        row = $get(self.g, y);
        for (let $118 = Math.max(0, $b.int(x0)), $118e = $min2(self.W, ($b.int(x1) + 1)); $118 < $118e; $118 += 1) {
          x = $118;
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
      for (let $119 = Math.max(0, $b.int($sub(cy, ry))), $119e = $min2(self.H, ($b.int($add(cy, ry)) + 1)); $119 < $119e; $119 += 1) {
        y = $119;
        if (($T(top) && (y > cy))) {
          continue;
        }
        for (let $120 = Math.max(0, $b.int($sub(cx, rx))), $120e = $min2(self.W, ($b.int($add(cx, rx)) + 1)); $120 < $120e; $120 += 1) {
          x = $120;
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
      for (let $121 = 0, $121e = (n + 1); $121 < $121e; $121 += 1) {
        k = $121;
        t = (k / n);
        { const $122 = $add(x0, $mul($sub(x1, x0), t)), $123 = $add(y0, $mul($sub(y1, y0), t));
          x = $122;
          y = $123;
        }
        for (let $124 = 0, $124e = w; $124 < $124e; $124 += 1) {
          dx = $124;
          for (let $125 = 0, $125e = w; $125 < $125e; $125 += 1) {
            dy = $125;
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
    onion: $f(function (cx, base, r, c, stripe = null) {
      const self = this;
      let y, t, w, x, cc;
      for (let $127 = $b.int($sub(base, $mul(2.4, r))), $127e = ($b.int(base) + 1); $127 < $127e; $127 += 1) {
        y = $127;
        t = ((base - y) / $mul(2.4, r));
        w = ((t < 0.8) ? $mul($mul(r, math.sin((math.pi * Math.min(1, (t * 1.25))))), (1 - (t * 0.25))) : ($mul($mul(r, 0.25), (1 - t)) / 0.2));
        for (let $128 = $b.int($sub(cx, w)), $128e = ($b.int($add(cx, w)) + 1); $128 < $128e; $128 += 1) {
          x = $128;
          cc = c;
          if (($T(stripe) && ($modn(Math.trunc(((x - cx) + (y * 0.6))), 4) < 2))) {
            cc = stripe;
          }
          self.px(x, y, cc);
        }
      }
      self.line(cx, ($sub(base, $mul(2.4, r)) - 3), cx, $sub(base, $mul(2.4, r)), "#d8b040");
      return null;
    }, ["cx", "base", "r", "c", "stripe"]),
    tiles: function () {
      const self = this;
      return (() => {
        const $r = new $D();
        let i, j;
        for (let $130 = 0, $130e = Math.floor(self.W / 16); $130 < $130e; $130 += 1) {
          i = $130;
          for (let $131 = 0, $131e = Math.floor(self.H / 16); $131 < $131e; $131 += 1) {
            j = $131;
            $r.set([i, j], (($132) => {
              const $r = [];
              let row;
              for (const $133 of $132) {
                row = $133;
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
    { const $134 = "#c0b8a8", $135 = "#8a8478", $136 = "#4a5060";
      lime = $134;
      dark = $135;
      win = $136;
    }
    for (const $137 of [[2, 45, 92], [6, 41, 50], [10, 37, 30], [15, 32, 18]]) {
      const $138 = $u($137);
      x0 = $138[0];
      x1 = $138[1];
      y0 = $138[2];
      p.rect(x0, y0, x1, 111, lime);
      p.rect(x0, y0, x1, y0, "#e0d8c8");
      for (let $139 = (x0 + 2), $139e = (x1 - 1); $139 < $139e; $139 += 3) {
        x = $139;
        p.rect(x, (y0 + 2), x, 111, dark);
        for (let $140 = (y0 + 3), $140e = 111; $140 < $140e; $140 += 4) {
          y = $140;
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
    { const $141 = "#dfe4e8", $142 = "#c8c4b8", $143 = "#3a4050";
      steel = $141;
      body = $142;
      win = $143;
    }
    p.rect(8, 44, 39, 111, body);
    for (let $144 = 10, $144e = 38; $144 < $144e; $144 += 3) {
      x = $144;
      p.rect(x, 46, x, 111, "#a09c90");
    }
    for (let $145 = 48, $145e = 111; $145 < $145e; $145 += 5) {
      y = $145;
      p.rect(10, y, 37, y, win);
    }
    for (let $146 = 0, $146e = 5; $146 < $146e; $146 += 1) {
      k = $146;
      r = (15 - (3 * k));
      cy = (44 - (6 * k));
      $K(p.ellipse, p, [23.5, cy, r, (r * 0.9), steel], {top: true});
      for (let $148 = 0, $148e = 5; $148 < $148e; $148 += 1) {
        a = $148;
        ang = ((math.pi * (a + 0.5)) / 5);
        p.poly([[(23.5 - ((r * 0.8) * math.cos(ang))), ((cy - ((r * 0.7) * math.sin(ang))) + 1)], [((23.5 - ((r * 0.6) * math.cos(ang))) + 1), ((cy - ((r * 0.7) * math.sin(ang))) + 1)], [(23.5 - ((r * 0.7) * math.cos(ang))), (cy - ((r * 0.85) * math.sin(ang)))]], "#3a4050");
      }
    }
    p.rect(23, 0, 24, 18, steel);
    return null;
  };
  $M.lm_chrysler = lm_chrysler;
  lm_brooklyn = (p) => {
    let granite, cable, tx, xa, xb, x, ax, t, y;
    { const $149 = "#a89a80", $150 = "#d8d8d0";
      granite = $149;
      cable = $150;
    }
    for (const $151 of [10, 82]) {
      tx = $151;
      p.rect(tx, 2, (tx + 15), 50, granite);
      p.rect(tx, 2, (tx + 15), 4, "#c4b89c");
      for (const $152 of [(tx + 2), (tx + 9)]) {
        ax = $152;
        p.pointed(ax, 14, (ax + 4), 40, "#4a4440");
      }
    }
    for (const $153 of [[0, 10], [25, 82], [97, 111]]) {
      const $154 = $u($153);
      xa = $154[0];
      xb = $154[1];
      for (let $155 = xa, $155e = (xb + 1); $155 < $155e; $155 += 1) {
        x = $155;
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
    for (let $156 = 0, $156e = 112; $156 < $156e; $156 += 8) {
      x = $156;
      p.rect((x + 2), 55, (x + 4), 55, "#d8d8c8");
    }
    return null;
  };
  $M.lm_brooklyn = lm_brooklyn;
  ruin = $f((p, ground, seed, bites = 3, depth = 0.25, vines = 0.5, crack = 6) => {
    let rng, base, W, H, bare, top, x, cols, span, colours, debris, _, foot, solid, y, low, t, cx, w, d, edge, cut, r;
    rng = random.Random(("ruin:" + seed));
    base = draw_terrain(ground);
    { const $157 = p.W, $158 = p.H;
      W = $157;
      H = $158;
    }
    bare = (x, y) => {
      return $eq($get($get(p.g, y), x), $get($get(base, $mod(y, 16)), $mod(x, 16)));
    };
    top = [];
    for (let $159 = 0, $159e = W; $159 < $159e; $159 += 1) {
      x = $159;
      t = (() => {
        let y;
        for (let $161 = 0, $161e = H; $161 < $161e; $161 += 1) {
          y = $161;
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
      for (let $163 = 0, $163e = W; $163 < $163e; $163 += 1) {
        x = $163;
        if (!(($get(top, x) != null))) continue;
        $r.push(x);
      }
      return $r;
    })();
    if (!$T(cols)) {
      return null;
    }
    span = $b.max((($164) => {
      const $r = [];
      let x;
      for (const $165 of $164) {
        x = $165;
        $r.push($get(top, x));
      }
      return $r;
    })(cols));
    colours = $d([]);
    for (const $166 of cols) {
      x = $166;
      for (let $167 = $get(top, x), $167e = H; $167 < $167e; $167 += 1) {
        y = $167;
        if (!($T(bare(x, y)))) {
          $set(colours, $get($get(p.g, y), x), (colours.get($get($get(p.g, y), x), 0) + 1));
        }
      }
    }
    debris = $or($slice($b.sorted(colours, ((c) => -$get(colours, c)), null), null, 4), () => ["#7a746a"]);
    for (let $168 = 0, $168e = bites; $168 < $168e; $168 += 1) {
      _ = $168;
      cx = rng.choice(cols);
      w = rng.randint(4, Math.max(5, Math.floor(W / 4)));
      d = Math.max(3, $b.int($mul($mul($sub(H, $b.min((($169) => {
        const $r = [];
        let x;
        for (const $170 of $169) {
          x = $170;
          $r.push($get(top, x));
        }
        return $r;
      })(cols))), depth), rng.uniform(0.4, 1.0))));
      for (let $171 = Math.max(0, (cx - Math.floor(w / 2))), $171e = $min2(W, ((cx + Math.floor(w / 2)) + 1)); $171 < $171e; $171 += 1) {
        x = $171;
        if (($get(top, x) == null)) {
          continue;
        }
        edge = (1 - ($b.abs($sub(x, cx)) / ((w / 2) + 1)));
        cut = Math.trunc(((d * edge) + rng.randint(-2, 2)));
        for (let $172 = $get(top, x), $172e = Math.min((H - 6), ($get(top, x) + cut)); $172 < $172e; $172 += 1) {
          y = $172;
          $set($get(p.g, y), x, $get($get(base, $mod(y, 16)), $mod(x, 16)));
        }
      }
    }
    foot = $or((($173) => {
      const $r = [];
      let x;
      for (const $174 of $173) {
        x = $174;
        if (!(!($T(bare(x, (H - 1)))))) continue;
        $r.push(x);
      }
      return $r;
    })(cols), () => cols);
    for (let $175 = 0, $175e = Math.floor(W / 3); $175 < $175e; $175 += 1) {
      _ = $175;
      x = $add(rng.choice(foot), rng.randint(-4, 4));
      y = ((H - 1) - rng.randint(0, 5));
      if (((0 <= x) && $lt(x, W))) {
        r = rng.choice([1, 1, 2]);
        p.rect(x, y, $add(x, r), ($add(y, r) - 1), shade(rng.choice(debris), rng.uniform(0.6, 0.9)));
      }
    }
    solid = (($176) => {
      const $r = [];
      let x, y;
      for (const $177 of $176) {
        x = $177;
        for (let $178 = $or($get(top, x), () => 0), $178e = H; $178 < $178e; $178 += 1) {
          y = $178;
          if (!(!($T(bare(x, y))))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })(cols);
    if (!$T(solid)) {
      return null;
    }
    for (let $179 = 0, $179e = crack; $179 < $179e; $179 += 1) {
      _ = $179;
      {
        const $180 = rng.choice(solid);
        const $181 = $u($180);
        x = $181[0];
        y = $181[1];
      }
      for (let $182 = 0, $182e = rng.randint(5, 14); $182 < $182e; $182 += 1) {
        _ = $182;
        if ((((0 <= x) && $lt(x, W)) && ((0 <= y) && $lt(y, H)) && !($T(bare(x, y))))) {
          $set($get(p.g, y), x, shade($get($get(p.g, y), x), 0.45));
        }
        x = $iadd(x, rng.choice([-1, 0, 1]));
        y = $iadd(y, rng.choice([0, 1, 1]));
      }
    }
    for (const $183 of rng.sample(solid, Math.floor($b.len(solid) / 18))) {
      const $184 = $u($183);
      x = $184[0];
      y = $184[1];
      $set($get(p.g, y), x, shade($get($get(p.g, y), x), 0.8));
    }
    low = (($185) => {
      const $r = [];
      let x, y;
      for (const $186 of $185) {
        const $187 = $u($186);
        x = $187[0];
        y = $187[1];
        if (!((y > (H - 20)))) continue;
        $r.push([x, y]);
      }
      return $r;
    })(solid);
    for (let $188 = 0, $188e = Math.trunc(($mul(W, vines) / 3)); $188 < $188e; $188 += 1) {
      _ = $188;
      if (!$T(low)) {
        break;
      }
      {
        const $189 = rng.choice(low);
        const $190 = $u($189);
        x = $190[0];
        y = $190[1];
      }
      for (let $191 = 0, $191e = rng.randint(6, Math.trunc((10 + $mul(span, 0.3)))); $191 < $191e; $191 += 1) {
        _ = $191;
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
    font = $d(["D", "110101101101110", "O", "111101101101111", "M", "101111111101101", "I", "111010010010111", "N", "110101101101101", "S", "111100111001111", "U", "101101101101111", "G", "111100101101111", "A", "111101111101101", "R", "110101110101101", "B", "110101110101110", "E", "111100110100111", "L", "100100100100111", "T", "111010010010010", "Z", "111001010100111", " ", "000000000000000", "C", "111100100100111", "P", "110101110100100", "K", "101101110101101", "2", "111001111100111"]);
    for (const $192 of text) {
      ch = $192;
      bits = font.get(ch, $get(font, " "));
      { let $193n = 0; for (const $193 of bits) {
        k = $193n++;
        b = $193;
        if ((b === "1")) {
          { const $194 = $add(x, $mul($modn(k, 3), scale)), $195 = $add(y, $mul(Math.floor(k / 3), scale));
            px = $194;
            py = $195;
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
  lm_bunkerhill = (p) => {
    let y;
    p.rect(1, 88, 14, 95, "#8a8478");
    p.poly([[3, 88], [12, 88], [10, 10], [5, 10]], GRANITE);
    p.poly([[5, 10], [10, 10], [7.5, 3]], "#b8b2a4");
    for (let $196 = 16, $196e = 88; $196 < $196e; $196 += 8) {
      y = $196;
      p.line((4 + (y / 40)), y, (11 - (y / 40)), y, "#8a8478");
    }
    return null;
  };
  $M.lm_bunkerhill = lm_bunkerhill;
  lm_statehouse = (p) => {
    let x, y;
    p.rect(0, 30, 79, 63, BRICK);
    for (let $197 = 4, $197e = 78; $197 < $197e; $197 += 7) {
      x = $197;
      for (const $198 of [36, 48]) {
        y = $198;
        p.rect(x, y, (x + 3), (y + 7), "#2a2a32");
      }
    }
    p.rect(22, 38, 57, 63, WHITE);
    for (let $199 = 24, $199e = 57; $199 < $199e; $199 += 5) {
      x = $199;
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
    for (let $202 = 14, $202e = 68; $202 < $202e; $202 += 6) {
      x = $202;
      p.rect(x, 33, (x + 2), 34, "#e8e4d0");
    }
    p.line(24, 27, 20, 2, "#4a3a2a", 2);
    p.line(44, 28, 44, 6, "#4a3a2a", 2);
    p.line(62, 29, 70, 14, "#4a3a2a", 2);
    p.poly([[21, 8], [34, 10], [31, 20], [22, 18]], "#c8c0a0");
    p.poly([[44, 10], [54, 13], [52, 22], [44, 20]], "#b8b090");
    for (let $203 = 14, $203e = 70; $203 < $203e; $203 += 3) {
      x = $203;
      p.px(x, (42 + $modn(x, 2)), "#3a5a6a");
    }
    return null;
  };
  $M.lm_constitution = lm_constitution;
  lm_brooklyn_broken = (p) => {
    let base, y, x;
    lm_brooklyn(p);
    base = draw_terrain("water");
    for (let $204 = 0, $204e = 64; $204 < $204e; $204 += 1) {
      y = $204;
      for (let $205 = 44, $205e = 62; $205 < $205e; $205 += 1) {
        x = $205;
        $set($get(p.g, y), x, $get($get(base, $mod(y, 16)), $mod(x, 16)));
      }
    }
    for (const $206 of [[44, 52], [45, 54], [60, 53], [61, 55]]) {
      const $207 = $u($206);
      x = $207[0];
      y = $207[1];
      p.rect(x, y, (x + 1), (y + 6), "#5a5a60");
    }
    return null;
  };
  $M.lm_brooklyn_broken = lm_brooklyn_broken;
  lm_fort = (p) => {
    let wall, top, pts, k, inner, inner2, x, y, a, r;
    { const $208 = "#a8584a", $209 = "#c87a5a";
      wall = $208;
      top = $209;
    }
    pts = [];
    for (let $210 = 0, $210e = 10; $210 < $210e; $210 += 1) {
      k = $210;
      a = ((-math.pi / 2) + ((k * math.pi) / 5));
      r = (($modn(k, 2) === 0) ? 38 : 22);
      $n.append(pts, [(48 + (r * math.cos(a))), (42 + ((r * math.sin(a)) * 0.95))]);
    }
    p.poly(pts, wall);
    inner = (($211) => {
      const $r = [];
      let x, y;
      for (const $212 of $211) {
        const $213 = $u($212);
        x = $213[0];
        y = $213[1];
        $r.push([(48 + ((x - 48) * 0.78)), (42 + ((y - 42) * 0.78))]);
      }
      return $r;
    })(pts);
    p.poly(inner, top);
    inner2 = (($214) => {
      const $r = [];
      let x, y;
      for (const $215 of $214) {
        const $216 = $u($215);
        x = $216[0];
        y = $216[1];
        $r.push([(48 + ((x - 48) * 0.62)), (42 + ((y - 42) * 0.62))]);
      }
      return $r;
    })(pts);
    p.poly(inner2, "#5a7a3a");
    for (const $217 of [[40, 38], [54, 36], [46, 48]]) {
      const $218 = $u($217);
      x = $218[0];
      y = $218[1];
      p.rect(x, y, (x + 5), (y + 3), "#8a8478");
    }
    p.rect(47, 8, 48, 34, "#6a6a6a");
    p.poly([[49, 9], [64, 11], [60, 15], [63, 18], [49, 18]], "#a02a2a");
    for (const $219 of [11, 14, 17]) {
      y = $219;
      p.line(50, y, 60, (y + 1), "#e8e4d8");
    }
    p.rect(49, 9, 54, 13, "#2a3a6a");
    p.rect(44, 72, 51, 79, "#2a2018");
    return null;
  };
  $M.lm_fort = lm_fort;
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
    glyphs(p, 9, 3, "TI", "#c8402a");
    glyphs(p, 9, 26, "ME", "#c8402a");
    p.rect(15, 0, 16, 10, "#6a6a6a");
    return null;
  };
  $M.lm_bromo = lm_bromo;
  lm_lincoln = (p) => {
    let x, y;
    p.rect(2, 10, 77, 16, WHITE);
    p.rect(0, 6, 79, 10, "#d8d4c8");
    p.rect(4, 16, 75, 38, "#3a3632");
    for (let $223 = 4, $223e = 76; $223 < $223e; $223 += 6) {
      x = $223;
      p.rect(x, 16, (x + 3), 38, "#f0ece0");
      p.rect((x + 3), 16, (x + 3), 38, "#c8c4b8");
    }
    p.rect(33, 22, 46, 38, "#3a3632");
    p.rect(35, 26, 44, 37, "#d8d4c8");
    p.disc(39.5, 24, 2.5, "#d8d4c8");
    p.rect(0, 38, 79, 47, "#c8c4b8");
    for (let $224 = 40, $224e = 48; $224 < $224e; $224 += 2) {
      y = $224;
      p.rect(0, y, 79, y, "#a8a498");
    }
    return null;
  };
  $M.lm_lincoln = lm_lincoln;
  lm_whitehouse = (p) => {
    let x, y;
    p.rect(0, 14, 79, 44, WHITE);
    for (let $225 = 4, $225e = 78; $225 < $225e; $225 += 7) {
      x = $225;
      for (const $226 of [19, 31]) {
        y = $226;
        p.rect(x, y, (x + 3), (y + 6), "#2a2a32");
      }
    }
    p.rect(26, 10, 53, 44, "#f4f0e8");
    p.ellipse(39.5, 30, 12, 10, "#f4f0e8");
    for (let $227 = 28, $227e = 52; $227 < $227e; $227 += 5) {
      x = $227;
      p.rect(x, 22, (x + 2), 44, "#ffffff");
      p.rect((x + 2), 22, (x + 2), 44, "#c8c4b8");
    }
    p.rect(0, 10, 79, 14, "#c8c4b8");
    p.rect(0, 44, 79, 47, "#a8a498");
    return null;
  };
  $M.lm_whitehouse = lm_whitehouse;
  pony_statue = (p, shape, x0, y0, scale, body, shadow, mirror = false) => {
    let rows, j, row, i, ch, c, ii;
    rows = $get(PONY_SHAPES, shape);
    { let $228n = 0; for (const $228 of rows) {
      j = $228n++;
      row = $228;
      { let $229n = 0; for (const $229 of row) {
        i = $229n++;
        ch = $229;
        if ((ch === ".")) {
          continue;
        }
        c = ($in(ch, "dhnxe") ? shadow : body);
        if ($in(ch, "wk")) {
          c = shade(body, 1.15);
        }
        ii = ($T(mirror) ? (15 - i) : i);
        p.rect($add(x0, $mul(ii, scale)), $add(y0, $mul(j, scale)), ($add($add(x0, $mul(ii, scale)), scale) - 1), ($add($add(y0, $mul(j, scale)), scale) - 1), c);
      } }
    } }
    return null;
  };
  $M.pony_statue = pony_statue;
  lm_stabledoor = (p) => {
    let earth, grass_, x, k, cx, cy, y, a, c;
    { const $230 = "#6a5236", $231 = "#5a7a3a";
      earth = $230;
      grass_ = $231;
    }
    $K(p.ellipse, p, [48, 48, 50, 40, earth], {top: true});
    for (let $233 = 0, $233e = 96; $233 < $233e; $233 += 1) {
      x = $233;
      for (let $234 = 0, $234e = 48; $234 < $234e; $234 += 1) {
        y = $234;
        if (($eq($get($get(p.g, y), x), earth) && ((y < 14) || ($modn(((x * 7) + (y * 3)), 11) === 0)))) {
          if (((Math.pow(((x - 48) / 50.0), 2) + Math.pow(((y - 48) / 40.0), 2)) > 0.82)) {
            p.px(x, y, grass_);
          }
        }
      }
    }
    p.disc(44, 30, 17, "#2a2a2e");
    for (let $235 = 0, $235e = 48; $235 < $235e; $235 += 1) {
      k = $235;
      a = (((2 * math.pi) * k) / 48);
      c = (($modn(k, 4) < 2) ? "#e0c020" : "#1a1a1a");
      p.line((44 + (15 * math.cos(a))), (30 + (15 * math.sin(a))), (44 + (17 * math.cos(a))), (30 + (17 * math.sin(a))), c);
    }
    p.disc(44, 30, 13, "#0e0e10");
    { const $236 = 66, $237 = 30;
      cx = $236;
      cy = $237;
    }
    for (let $238 = 0, $238e = 10; $238 < $238e; $238 += 1) {
      k = $238;
      a = (((2 * math.pi) * k) / 10);
      p.disc((cx + (14 * math.cos(a))), (cy + (14 * math.sin(a))), 3.5, "#8a9098");
    }
    p.disc(cx, cy, 14, "#9aa0a8");
    p.disc(cx, cy, 11, "#7a8088");
    p.disc(cx, cy, 4, "#5a5e66");
    glyphs(p, (cx - 1), (cy - 9), "2", "#e0c020", 1);
    p.rect(30, 46, 58, 47, "#5a5048");
    return null;
  };
  $M.lm_stabledoor = lm_stabledoor;
  lm_lanternhall = (p) => {
    let wall, beam, roof_, x, y, x0;
    { const $239 = "#d8c8a0", $240 = "#6a4a2a", $241 = "#7a3a2a";
      wall = $239;
      beam = $240;
      roof_ = $241;
    }
    p.rect(6, 40, 73, 79, wall);
    for (let $242 = 6, $242e = 74; $242 < $242e; $242 += 11) {
      x = $242;
      p.rect(x, 40, (x + 1), 79, beam);
    }
    p.rect(6, 40, 73, 41, beam);
    p.poly([[2, 41], [78, 41], [40, 14]], roof_);
    for (let $243 = 18, $243e = 41; $243 < $243e; $243 += 4) {
      y = $243;
      p.line((40 - ((y - 14) * 1.4)), y, (40 + ((y - 14) * 1.4)), y, "#5a2a1e");
    }
    p.disc(40, 32, 6, "#f0e0a0");
    p.disc(40, 32, 4, "#4a3a2a");
    p.line(40, 26, 40, 38, beam);
    p.line(34, 32, 46, 32, beam);
    p.rect(32, 2, 47, 16, beam);
    p.rect(34, 4, 45, 15, "#2a2420");
    p.rect(37, 6, 42, 14, "#c8a040");
    p.line(38, 7, 41, 13, "#2a2420");
    p.poly([[30, 3], [49, 3], [39.5, -6]], roof_);
    p.arch(34, 58, 45, 79, "#3a2a1e");
    for (const $244 of [14, 56]) {
      x0 = $244;
      p.rect(x0, 52, (x0 + 8), 62, "#4a5a6a");
      p.rect((x0 + 4), 52, (x0 + 4), 62, beam);
    }
    return null;
  };
  $M.lm_lanternhall = lm_lanternhall;
  lm_startower = (p) => {
    let stone, dark, x, y;
    { const $245 = "#a8a294", $246 = "#7a766c";
      stone = $245;
      dark = $246;
    }
    p.rect(4, 62, 75, 95, "#9a948a");
    p.poly([[0, 63], [80, 63], [40, 48]], "#5a5a7a");
    for (let $247 = 10, $247e = 72; $247 < $247e; $247 += 14) {
      x = $247;
      p.rect(x, 72, (x + 6), 82, "#3a3a4a");
    }
    p.rect(26, 18, 53, 63, stone);
    for (let $248 = 22, $248e = 62; $248 < $248e; $248 += 6) {
      y = $248;
      p.rect(26, y, 53, y, dark);
    }
    for (const $249 of [30, 44]) {
      y = $249;
      p.arch(37, y, 42, (y + 8), "#3a3a4a");
    }
    $K(p.ellipse, p, [39.5, 20, 17, 16, "#5a6a9a"], {top: true});
    p.poly([[36, 4], [44, 4], [41, 20], [38, 20]], "#1a1a2a");
    p.line(40, 14, 66, 2, "#c8b070", 3);
    p.disc(20, 8, 1, "#f0f0c0");
    p.disc(62, 14, 1, "#f0f0c0");
    return null;
  };
  $M.lm_startower = lm_startower;
  lm_statue = (p) => {
    p.rect(4, 34, 43, 47, GRANITE);
    p.rect(2, 34, 45, 36, "#c4bcac");
    p.rect(2, 45, 45, 47, "#8a8274");
    pony_statue(p, "W", 8, 2, 2, "#5a9a80", "#3a6a58");
    return null;
  };
  $M.lm_statue = lm_statue;
  lm_harbormare = (p) => {
    p.rect(2, 52, 29, 79, "#a89878");
    p.rect(6, 40, 25, 52, "#c4b494");
    p.rect(4, 40, 27, 42, "#a89878");
    pony_statue(p, "U", 0, 6, 2, "#5aa08c", "#3a7a6a");
    p.line(28, 2, 28, 18, "#5aa08c", 2);
    p.disc(28, 2, 2.5, "#f0c040");
    return null;
  };
  $M.lm_harbormare = lm_harbormare;
  lm_palacespire = (p) => {
    let y;
    p.rect(4, 40, 27, 95, WHITE);
    for (let $251 = 46, $251e = 95; $251 < $251e; $251 += 10) {
      y = $251;
      p.rect(4, y, 27, (y + 1), "#b8a0c8");
      p.pointed(13, (y + 3), 18, (y + 8), "#5a4a7a");
    }
    p.rect(8, 22, 23, 40, WHITE);
    p.rect(8, 22, 23, 23, GOLD);
    $K(p.onion, p, [15.5, 22, 8, "#a070c0"], {stripe: GOLD});
    return null;
  };
  $M.lm_palacespire = lm_palacespire;
  lm_lighthouse = (p) => {
    let y, t, half, c;
    for (let $253 = 18, $253e = 96; $253 < $253e; $253 += 1) {
      y = $253;
      t = ((y - 18) / 78.0);
      half = (3 + (3 * t));
      c = ($modn(Math.floor(y / 12), 2) ? "#e8e4d8" : "#c83a2a");
      p.rect((8 - half), y, (7 + half), y, c);
    }
    p.rect(3, 12, 12, 18, "#2a2a2e");
    p.rect(4, 13, 11, 17, "#6a7a8a");
    p.poly([[2, 12], [13, 12], [7.5, 5]], "#2a2a2e");
    p.arch(6, 80, 9, 95, "#3a2a1e");
    return null;
  };
  $M.lm_lighthouse = lm_lighthouse;
  lm_colasign = (p) => {
    let steel, x, y;
    steel = "#5a5a62";
    for (let $254 = 0, $254e = 96; $254 < $254e; $254 += 12) {
      x = $254;
      p.line(x, 31, (x + 6), 18, steel);
      p.line((x + 12), 31, (x + 6), 18, steel);
    }
    p.rect(0, 16, 95, 18, steel);
    glyphs(p, 2, 2, "SPARKLE", "#30a0e0", 2);
    glyphs(p, 62, 2, "COLA", "#d82a2a", 2);
    for (const $255 of [[18, 4], [42, 3], [78, 5]]) {
      const $256 = $u($255);
      x = $256[0];
      y = $256[1];
      p.rect(x, y, (x + 5), (y + 9), "#202a3a");
    }
    return null;
  };
  $M.lm_colasign = lm_colasign;
  lm_cathedral = (p) => {
    let stone, dark, y, tx, k, x, a;
    { const $257 = "#4a4448", $258 = "#2e2a2e";
      stone = $257;
      dark = $258;
    }
    p.rect(10, 34, 101, 79, stone);
    for (let $259 = 38, $259e = 79; $259 < $259e; $259 += 6) {
      y = $259;
      p.rect(10, y, 101, y, dark);
    }
    for (const $260 of [10, 84]) {
      tx = $260;
      p.rect(tx, 10, (tx + 17), 79, "#3e383c");
      p.poly([[(tx - 1), 11], [(tx + 18), 11], [(tx + 8.5), -10]], "#2a2428");
      p.pointed((tx + 5), 24, (tx + 12), 44, "#a02020");
    }
    p.poly([[28, 35], [84, 35], [56, 6]], "#3e383c");
    p.disc(56, 30, 10, "#7a1a1a");
    for (let $261 = 0, $261e = 8; $261 < $261e; $261 += 1) {
      k = $261;
      a = ((math.pi * k) / 4);
      p.line(56, 30, (56 + (10 * math.cos(a))), (30 + (10 * math.sin(a))), "#f05050");
    }
    p.disc(56, 30, 3, "#ff9070");
    p.rect(46, 44, 65, 60, "#8a1a1a");
    p.ellipse(55.5, 52, 6, 3.5, "#e8e4d8");
    p.disc(55.5, 52, 2.2, "#ff2020");
    p.pointed(48, 62, 63, 79, "#141012");
    for (const $262 of [30, 38, 72, 80]) {
      x = $262;
      p.pointed(x, 48, (x + 4), 66, "#5a1a1a");
    }
    return null;
  };
  $M.lm_cathedral = lm_cathedral;
  lm_stacks = (p) => {
    let x0, y0, y;
    for (const $263 of [2, 18]) {
      x0 = $263;
      p.rect(x0, 20, (x0 + 11), 127, BRICK);
      for (let $264 = 24, $264e = 127; $264 < $264e; $264 += 5) {
        y = $264;
        p.rect(x0, y, (x0 + 11), y, "#7a3a2a");
      }
      p.rect((x0 - 1), 18, (x0 + 12), 22, "#3a3a3a");
    }
    for (const $265 of [[7, 12], [23, 8], [4, 6], [26, 2], [12, 2]]) {
      const $266 = $u($265);
      x0 = $266[0];
      y0 = $266[1];
      p.disc(x0, y0, 4, "#6a6670");
      p.disc((x0 + 1), (y0 - 1), 2.5, "#8a8690");
    }
    p.rect(0, 108, 31, 127, "#5a4a44");
    p.rect(10, 114, 21, 127, "#1a1414");
    return null;
  };
  $M.lm_stacks = lm_stacks;
  LANDMARKS = $d(["stabledoor", [6, 3, "grass", lm_stabledoor, $b.tuple((() => {
    const $r = [];
    let i;
    for (let $268 = 0, $268e = 6; $268 < $268e; $268 += 1) {
      i = $268;
      $r.push([i, 2]);
    }
    return $r;
  })()), $d(["bites", 0, "vines", 0.6])], "lanternhall", [5, 5, "pave", lm_lanternhall, [], $d(["bites", 3, "depth", 0.3])], "startower", [5, 6, "grass", lm_startower, [], $d(["bites", 2, "depth", 0.2])], "statue", [3, 3, "square", lm_statue, [], $d(["bites", 1, "depth", 0.15, "vines", 0.3])], "stabletec", [3, 7, "pave", lm_empire, [], $d(["bites", 4, "depth", 0.35])], "tenpony", [3, 7, "pave", lm_chrysler, [], $d(["bites", 1, "depth", 0.1])], "harbormare", [2, 5, "water", lm_harbormare, [], $d(["bites", 1, "depth", 0.15, "vines", 0.2])], "bridge", [7, 4, "water", lm_brooklyn_broken, $b.tuple((() => {
    const $r = [];
    let i;
    for (let $270 = 0, $270e = 7; $270 < $270e; $270 += 1) {
      i = $270;
      if (!((i !== 3))) continue;
      $r.push([i, 3]);
    }
    return $r;
  })()), $d(["bites", 2, "vines", 0.2])], "spire", [2, 6, "pave", lm_palacespire, [], $d(["bites", 1, "depth", 0.15])], "obelisk", [1, 6, "grass", lm_bunkerhill, [], $d(["bites", 1, "depth", 0.1])], "ministry", [5, 4, "grass", lm_statehouse, [], $d(["bites", 2])], "skyship", [5, 3, "water", lm_constitution, [], $d(["bites", 2, "vines", 0])], "fort", [6, 5, "grass", lm_fort, [], $d(["bites", 3, "depth", 0.15])], "lighthouse", [1, 6, "sand", lm_lighthouse, [], $d(["bites", 1, "depth", 0.1])], "clock", [2, 6, "pave", lm_bromo, [], $d(["bites", 2, "depth", 0.15])], "colasign", [6, 2, "pave", lm_colasign, [], $d(["bites", 0, "vines", 0.3])], "cathedral", [7, 5, "square", lm_cathedral, [], $d(["bites", 1, "depth", 0.1, "vines", 0.1])], "stacks", [2, 8, "ash", lm_stacks, [], $d(["bites", 0, "vines", 0.0])], "exchange", [5, 3, "steps", lm_lincoln, [], $d(["bites", 3, "depth", 0.3])], "manor", [5, 3, "grass", lm_whitehouse, [], $d(["bites", 3, "depth", 0.4])]]);
  $M.LANDMARKS = LANDMARKS;
  landmark_tile = (name, i, j) => {
    return $fmt("lm_%s_%d_%d", [name, i, j]);
  };
  $M.landmark_tile = landmark_tile;
  all_tiles = () => {
    let tiles, name, w, h, ground, paint, walk, rs, sprites, shape, pal, rows, still, px, pic, i, j;
    tiles = $d([]);
    for (const $271 of TERRAIN) {
      name = $271;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    for (const $272 of LANDMARKS.items()) {
      const $273 = $u($272);
      name = $273[0];
      const $274 = $u($273[1]);
      w = $274[0];
      h = $274[1];
      ground = $274[2];
      paint = $274[3];
      walk = $274[4];
      rs = $274[5];
      pic = Pic(w, h, ground);
      paint(pic);
      $K(ruin, null, [pic, ground, name], {}, rs);
      for (const $275 of pic.tiles().items()) {
        const $276 = $u($275);
        const $277 = $u($276[0]);
        i = $277[0];
        j = $277[1];
        px = $276[1];
        $set(tiles, landmark_tile(name, i, j), px);
      }
    }
    sprites = $d([]);
    for (const $278 of PEOPLE.items()) {
      const $279 = $u($278);
      name = $279[0];
      const $280 = $u($279[1]);
      shape = $280[0];
      pal = $280[1];
      $set(sprites, name, art_pixels(pal, $get(PONY_SHAPES, shape)));
    }
    for (const $281 of ART.items()) {
      const $282 = $u($281);
      name = $282[0];
      const $283 = $u($282[1]);
      pal = $283[0];
      rows = $283[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", $bits("|", new $S(["hit", "zzz", "web", "junkbot", "sentry"]), FLOOR_ITEMS), MISSILES);
    for (const $284 of sprites.items()) {
      const $285 = $u($284);
      name = $285[0];
      px = $285[1];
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
    for (const $286 of LANDMARKS.items()) {
      const $287 = $u($286);
      name = $287[0];
      const $288 = $u($287[1]);
      w = $288[0];
      h = $288[1];
      ground = $288[2];
      paint = $288[3];
      walk = $288[4];
      rs = $288[5];
      for (const $289 of walk) {
        const $290 = $u($289);
        i = $290[0];
        j = $290[1];
        out.add(landmark_tile(name, i, j));
      }
    }
    return out;
  };
  $M.landmark_walkable = landmark_walkable;
  WALKABLE = $bits("|=", WALKABLE, landmark_walkable());
  CITY_GROUND = $bits("|=", CITY_GROUND, landmark_walkable());
  { const $291 = 64, $292 = 48;
    CITY_W = $291;
    CITY_H = $292;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  STREET_X = [3, 11, 19, 27, 35, 43, 51, 59];
  $M.STREET_X = STREET_X;
  STREET_Y = [3, 11, 19, 27, 35, 43];
  $M.STREET_Y = STREET_Y;
  CITY_ORDER = ["vale", "metro", "crown", "port", "colt"];
  $M.CITY_ORDER = CITY_ORDER;
  ROADS = $d([["vale", "metro"], 2, ["metro", "crown"], 3, ["vale", "port"], 2, ["port", "colt"], 1]);
  $M.ROADS = ROADS;
  block_rect = (i, j) => {
    let x0, y0;
    { const $293 = (4 + $mul(8, i)), $294 = (4 + $mul(8, j));
      x0 = $293;
      y0 = $294;
    }
    return [x0, y0, (x0 + 6), (y0 + 6)];
  };
  $M.block_rect = block_rect;
  site_rect = (i, j, half = null) => {
    let x0, y0, x1, y1;
    {
      const $295 = block_rect(i, j);
      const $296 = $u($295);
      x0 = $296[0];
      y0 = $296[1];
      x1 = $296[2];
      y1 = $296[3];
    }
    { const $297 = (x0 + 1), $298 = (y0 + 1), $299 = (x1 - 1), $300 = (y1 - 1);
      x0 = $297;
      y0 = $298;
      x1 = $299;
      y1 = $300;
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
      const $301 = r;
      const $302 = $u($301);
      x0 = $302[0];
      y0 = $302[1];
      x1 = $302[2];
      y1 = $302[3];
    }
    return (() => {
      const $r = [];
      let y, x;
      for (let $304 = y0, $304e = (y1 + 1); $304 < $304e; $304 += 1) {
        y = $304;
        for (let $305 = x0, $305e = (x1 + 1); $305 < $305e; $305 += 1) {
          x = $305;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
  };
  $M.rect_cells = rect_cells;
  CITIES = $d(["vale", $d(["name", "Clover Vale", "short", "New Clover", "looks", ["b_brick", "b_hut", "b_vines"], "tune", "hold", "water", [[53, 0, 63, 47]], "bridges", [["cells", (() => {
    const $r = [];
    let x;
    for (let $307 = 53, $307e = 58; $307 < $307e; $307 += 1) {
      x = $307;
      $r.push([x, 11]);
    }
    return $r;
  })()]], "parks", [[1, 2], [5, 0]], "squares", [[3, 3], [2, 1]], "gardens", [[5, 3], [1, 4]], "landmarks", [["statue", 30, 29, "Grandmare Thistlewick's statue", "A bronze mare in a pointed hat, green with age, on a plinth carved with lanterns. Somepony has hung a clover garland round her neck."], ["lanternhall", 29, 20, "the Lantern Hall", "The old festival hall, its roof half fallen. Up in the cupola the Great Lantern hangs cold and cracked. It hasn't been lit in two hundred years."], ["startower", 21, 12, "the Star Tower", "A round stone tower, its observatory dome split open. The telescope still points at the sky, though there's been no sky to see since the cloud came."], ["stabledoor", 4, 6, "Stable Two", "A great cog of steel in the hillside, rolled aside: the door of Stable Two. Its number is painted in yellow. Cold air breathes out of the dark behind it."]], "fixed", [["campfire", 32, 33], ["tent", 28, 34], ["tent", 34, 34], ["campfire", 21, 9], ["sign", 26, 19]], "stable_door", [6, 8], "sites", $d(["hall", ["the Town Hall", "hall", [4, 2, null], "b_brick"], "smithy", ["Brass Tack's workshop", "smithy", [4, 3, "L"], "b_brick"], "trader", ["the general store", "trading", [4, 3, "R"], "b_shack"], "inn", ["the Last Lantern saloon", "inn", [2, 3, null], "b_brick"], "healer", ["the clinic", "healer", [2, 2, "L"], "b_hut"], "stable", ["the sky-wagon shed", "stable", [2, 2, "R"], "b_hut"]]), "decor", [["wreck", 8], ["wreck2", 4], ["lamp", 8], ["bush", 6]], "danger", ["bloatsprite", "dog", "raider"], "folk", 14, "hostiles", 2, "districts", [[[53, 0, 63, 47], "the river"], [[20, 20, 43, 39], "New Clover"], [[0, 0, 19, 19], "the Stable hill"], [[20, 0, 52, 19], "the old town"]], "intro", "New Clover: a few streets of the ruined town, cleared of ash, with gardens in the old parks and a wall of wrecked carts round it all."]), "metro", $d(["name", "Maretropolis", "short", "the Tower City", "looks", ["b_glass", "b_concrete", "b_brick", "b_vines"], "tune", "ruins", "water", [[55, 0, 63, 47], [0, 41, 63, 47]], "bridges", [["x", 27]], "parks", [[1, 1], [2, 1]], "squares", [[3, 3]], "gardens", [], "landmarks", [["stabletec", 29, 11, "the Stable-Tec Tower", "The tower of the company that built the Stables, broken off a third of the way up. Hellhounds howl on its upper floors; a hole at its foot leads in."], ["tenpony", 37, 11, "Tenpony Tower", "A tower crowned with steel sunbursts, its windows boarded and its lobby guarded. The ponies inside still dress for dinner, and the radio plays from its roof."], ["harbormare", 9, 42, "the Harbor Mare", "A bronze unicorn on an island in the harbor, a torch held high in her magic, green with two hundred years of salt."], ["bridge", 56, 30, "the Broken Bridge", "Two stone towers and a web of cables over the river. The middle of the roadway fell when the bombs did."]], "fixed", [["hole", 30, 18]], "lair_door", [30, 18], "sites", $d(["camp", ["the Tower Market", "camp", [1, 3, null], "b_shack"], "pen", ["a slave pen", "pen", [5, 2, null], "b_concrete"]]), "decor", [["wreck", 12], ["wreck2", 8], ["bus", 4], ["rubble", 12], ["lamp", 6], ["hydrant", 4]], "danger", ["bloatsprite", "raider", "raidergun", "hellhound", "dog"], "folk", 6, "hostiles", 8, "districts", [[[55, 0, 63, 40], "the East River"], [[0, 41, 63, 47], "the harbor"], [[20, 4, 50, 26], "Midtown"], [[0, 0, 19, 40], "the West Side"]], "intro", "Maretropolis: canyons of broken glass, the streets turned to rivers of weeds, and something howling high in the towers."]), "crown", $d(["name", "Crownspire", "short", "under the Pink Cloud", "looks", ["b_white", "b_stone", "b_vines"], "tune", "pink", "water", [[52, 0, 63, 47]], "bridges", [], "parks", [[1, 1], [1, 2]], "squares", [[4, 3]], "gardens", [], "landmarks", [["spire", 37, 5, "the Palace Spire", "The last spire of the old palace, white and gold, standing up out of the pink like a finger raised for quiet."], ["obelisk", 8, 12, "the Victory Obelisk", "A granite needle raised for a victory over the zebras that turned out to be nothing of the sort."], ["ministry", 21, 21, "the Ministry of Arcane Science", "A brick hall under a dome that is still, somehow, gold. Beneath its steps are the Ministry's vaults, and something down there still hums."], ["skyship", 54, 23, "the fallen sky-ship", "A Cloud Guard warship, fallen out of the sky into the lake and listing, its masts snapped. Ghosts walk its decks, they say."]], "fixed", [["hole", 23, 26]], "lair_door", [23, 26], "sites", $d(["camp", ["the Steel Rangers' bunker", "camp", [3, 0, null], "b_stone"], "trader", ["the Rangers' quartermaster", "shop", [1, 3, null], "b_shack"]]), "decor", [["wreck", 10], ["wreck2", 6], ["rubble", 10], ["lamp", 6], ["tree_dead", 6]], "danger", ["bloatsprite", "spritebot", "ghoul", "ghost"], "folk", 6, "hostiles", 7, "districts", [[[52, 0, 63, 47], "the lake"], [[0, 4, 18, 26], "the Royal Gardens"], [[19, 0, 51, 19], "the palace quarter"], [[19, 20, 51, 47], "Ministry Walk"]], "intro", "Crownspire, the old capital on its mountain, still under the Pink Cloud the bombs left: a sweet-smelling haze that ate every pony it touched. Only ghouls live here now, and Steel Rangers in sealed armor."]), "port", $d(["name", "Hoofport", "short", "the Rust Coast", "looks", ["b_brick", "b_concrete", "b_vines"], "tune", "ruins", "water", [[36, 30, 63, 47], [52, 22, 63, 29]], "bridges", [], "parks", [[0, 0]], "squares", [[2, 0]], "gardens", [], "landmarks", [["fort", 12, 36, "Fort Shackle", "A five-pointed brick fort on the point, raider flags on every bastion. Sawtooth's whistle carries across the water from its casemates."], ["lighthouse", 23, 5, "the old lighthouse", "A lighthouse in red and white stripes, its lamp dark for two hundred years. The fishers climb it to watch for raider boats."], ["clock", 13, 12, "the Clock Tower", "A brick clock tower with letters on its faces that no one can make sense of. The clock says ten past four, always: the minute the bombs fell."], ["colasign", 44, 23, "the Sparkle-Cola sign", "Enormous letters on a steel frame above the harbor: SPARKLE COLA. Half of them are dark. The other half flicker, every night, on no power at all."]], "fixed", [["hole", 15, 41]], "lair_door", [15, 41], "sites", $d(["camp", ["the fishers' camp", "camp", [3, 2, null], "b_hut"], "trader", ["the bait shop", "shop", [2, 3, null], "b_shack"], "pen", ["a slave pen", "pen", [4, 1, null], "b_concrete"]]), "decor", [["wreck", 8], ["wreck2", 6], ["rubble", 8], ["lamp", 6], ["bush", 6]], "danger", ["bloatsprite", "raider", "crab", "raidergun"], "folk", 6, "hostiles", 7, "districts", [[[36, 28, 63, 47], "the harbor"], [[0, 28, 35, 47], "the Point"], [[0, 0, 35, 27], "the high streets"], [[36, 0, 63, 27], "the Docks"]], "intro", "Hoofport: a harbor full of rusted ships, crab shells piled like snowdrifts, and raider flags on the old fort."]), "colt", $d(["name", "Coltchester", "short", "the Foundry City", "looks", ["b_brick", "b_concrete", "b_stone", "b_shack"], "tune", "lair", "water", [[13, 29, 25, 31]], "bridges", [], "parks", [[1, 2], [3, 2], [2, 4]], "squares", [[4, 2]], "gardens", [], "landmarks", [["cathedral", 45, 20, "the Cathedral", "Red Eye's Cathedral: a black church of old stone and new iron, a red eye on the banner over its door. A field of blue light seals the steps. Inside, they say, the Goddess is being born."], ["stacks", 13, 20, "the Twin Stacks", "The foundry's two great smokestacks. They have smoked day and night since Red Eye came, and the ash falls like snow."], ["exchange", 4, 21, "the Old Exchange", "A temple of columns, its roof fallen in. Slaves sleep between the columns, chained in rows."], ["manor", 21, 5, "the Overseer's Manor", "A white mansion with a curved porch of columns, gutted by fire. Red Eye's enforcers drill on its lawn."]], "fixed", [["ward", 48, 25]], "lair_door", [48, 25], "sites", $d(["rebels", ["a hidden cellar", "rebels", [1, 3, null], "b_shack"], "pen", ["the great slave pen", "pen", [4, 3, null], "b_concrete"]]), "decor", [["wreck", 6], ["rubble", 10], ["lamp", 8], ["tree_dead", 6]], "danger", ["enforcer", "sniper", "dog", "slaver"], "folk", 3, "hostiles", 8, "districts", [[[40, 12, 63, 35], "Cathedral Hill"], [[0, 12, 39, 35], "the foundry yards"], [[0, 0, 63, 11], "the old avenues"], [[0, 36, 63, 47], "the river wards"]], "intro", "Coltchester: soot on everything, the clang of the foundry day and night, and slaves in chains on every street, building something enormous."])]);
  $M.CITIES = CITIES;
  ARRIVE = [1, $get(STREET_Y, 2)];
  $M.ARRIVE = ARRIVE;
  district = (cid, x, y) => {
    let x0, y0, x1, y1, name;
    for (const $308 of $get($get(CITIES, cid), "districts")) {
      const $309 = $u($308);
      const $310 = $u($309[0]);
      x0 = $310[0];
      y0 = $310[1];
      x1 = $310[2];
      y1 = $310[3];
      name = $309[1];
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
    { const $311 = CITY_W, $312 = CITY_H;
      W = $311;
      H = $312;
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
      for (let $314 = 0, $314e = H; $314 < $314e; $314 += 1) {
        y = $314;
        $r.push((() => {
          const $r = [];
          let x;
          for (let $316 = 0, $316e = W; $316 < $316e; $316 += 1) {
            x = $316;
            $r.push(look_at(x, y));
          }
          return $r;
        })());
      }
      return $r;
    })();
    for (const $317 of STREET_Y) {
      y = $317;
      for (let $318 = $get(STREET_X, 0), $318e = ($get(STREET_X, -1) + 1); $318 < $318e; $318 += 1) {
        x = $318;
        $set($get(g, y), x, "road");
      }
    }
    for (const $319 of STREET_X) {
      x = $319;
      for (let $320 = $get(STREET_Y, 0), $320e = ($get(STREET_Y, -1) + 1); $320 < $320e; $320 += 1) {
        y = $320;
        $set($get(g, y), x, "road");
      }
    }
    for (let $321 = 0, $321e = W; $321 < $321e; $321 += 1) {
      x = $321;
      $set($get(g, $get(STREET_Y, 2)), x, "road");
    }
    for (let $322 = 0, $322e = H; $322 < $322e; $322 += 1) {
      y = $322;
      $set($get(g, y), $get(STREET_X, 3), "road");
    }
    skip = $bits("|", $bits("|", new $S($get(spec, "parks")), new $S($get(spec, "squares"))), new $S($get(spec, "gardens")));
    for (let $323 = 0, $323e = 7; $323 < $323e; $323 += 1) {
      i = $323;
      for (let $324 = 0, $324e = 5; $324 < $324e; $324 += 1) {
        j = $324;
        {
          const $325 = block_rect(i, j);
          const $326 = $u($325);
          x0 = $326[0];
          y0 = $326[1];
          x1 = $326[2];
          y1 = $326[3];
        }
        { const $327 = look_at(x0, y0), $328 = look_at(x1, (y1 + 3));
          west_look = $327;
          east_look = $328;
        }
        fallen = (!$in([i, j], skip) && (rng.random() < 0.18));
        for (let $329 = y0, $329e = (y1 + 1); $329 < $329e; $329 += 1) {
          y = $329;
          for (let $330 = x0, $330e = (x1 + 1); $330 < $330e; $330 += 1) {
            x = $330;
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
    for (const $331 of $get(spec, "parks")) {
      const $332 = $u($331);
      i = $332[0];
      j = $332[1];
      {
        const $333 = block_rect(i, j);
        const $334 = $u($333);
        x0 = $334[0];
        y0 = $334[1];
        x1 = $334[2];
        y1 = $334[3];
      }
      for (let $335 = y0, $335e = (y1 + 1); $335 < $335e; $335 += 1) {
        y = $335;
        for (let $336 = x0, $336e = (x1 + 1); $336 < $336e; $336 += 1) {
          x = $336;
          mid = ((x === Math.floor($add(x0, x1) / 2)) || (y === Math.floor($add(y0, y1) / 2)));
          $set($get(g, y), x, ($T(mid) ? "path" : rng.choice(["tree", "tree", "weeds", "grass", "bush"])));
        }
      }
    }
    for (const $337 of $get(spec, "squares")) {
      const $338 = $u($337);
      i = $338[0];
      j = $338[1];
      for (const $339 of rect_cells(block_rect(i, j))) {
        const $340 = $u($339);
        x = $340[0];
        y = $340[1];
        $set($get(g, y), x, "square");
      }
    }
    for (const $341 of $get(spec, "gardens")) {
      const $342 = $u($341);
      i = $342[0];
      j = $342[1];
      for (const $343 of rect_cells(block_rect(i, j))) {
        const $344 = $u($343);
        x = $344[0];
        y = $344[1];
        $set($get(g, y), x, ($T($mod($add(x, y), 5)) ? "garden" : "path"));
      }
    }
    for (let $345 = 0, $345e = H; $345 < $345e; $345 += 1) {
      y = $345;
      for (let $346 = 0, $346e = W; $346 < $346e; $346 += 1) {
        x = $346;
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
    for (const $347 of $get(spec, "water")) {
      r = $347;
      for (const $348 of rect_cells(r)) {
        const $349 = $u($348);
        x = $349[0];
        y = $349[1];
        $set($get(g, y), x, "water");
      }
    }
    for (const $350 of $get(spec, "bridges")) {
      const $351 = $u($350);
      kind = $351[0];
      v = $351[1];
      cells = ((kind === "cells") ? v : ((kind === "x") ? (() => {
        const $r = [];
        let y;
        for (let $353 = 0, $353e = H; $353 < $353e; $353 += 1) {
          y = $353;
          $r.push([v, y]);
        }
        return $r;
      })() : (() => {
        const $r = [];
        let x;
        for (let $355 = 0, $355e = W; $355 < $355e; $355 += 1) {
          x = $355;
          $r.push([x, v]);
        }
        return $r;
      })()));
      for (const $356 of cells) {
        const $357 = $u($356);
        x = $357[0];
        y = $357[1];
        if (($get($get(g, y), x) === "water")) {
          $set($get(g, y), x, "bridge");
        }
      }
    }
    for (let $358 = 0, $358e = H; $358 < $358e; $358 += 1) {
      y = $358;
      for (let $359 = 0, $359e = W; $359 < $359e; $359 += 1) {
        x = $359;
        if (($in($get($get(g, y), x), ["pave", "road", "cracked", "weeds", "grass", "path", "square"]) && (($360) => {
          let dx, dy;
          for (const $361 of $360) {
            const $362 = $u($361);
            dx = $362[0];
            dy = $362[1];
            if (((($363) => (0 <= $363) && ($363 < W))($add(x, dx)) && (($364) => (0 <= $364) && ($364 < H))($add(y, dy)) && ($get($get(g, $add(y, dy)), $add(x, dx)) === "water"))) return true;
          }
          return false;
        })(DIRS))) {
          $set($get(g, y), x, "quay");
        }
      }
    }
    used = new $S();
    area.landmark = $d([]);
    for (const $365 of $get(spec, "landmarks")) {
      const $366 = $u($365);
      name = $366[0];
      lx = $366[1];
      ly = $366[2];
      label = $366[3];
      desc = $366[4];
      {
        const $367 = $slice($get(LANDMARKS, name), null, 2);
        const $368 = $u($367);
        w = $368[0];
        h = $368[1];
      }
      for (let $369 = 0, $369e = w; $369 < $369e; $369 += 1) {
        i = $369;
        for (let $370 = 0, $370e = h; $370 < $370e; $370 += 1) {
          j = $370;
          if ($T(area.inside($add(lx, i), $add(ly, j)))) {
            $set($get(g, $add(ly, j)), $add(lx, i), landmark_tile(name, i, j));
            $set(area.landmark, [$add(lx, i), $add(ly, j)], [label, desc]);
            used.add([$add(lx, i), $add(ly, j)]);
          }
        }
      }
      $set(area.labels, [(lx + Math.floor(w / 2)), ($add(ly, h) - 1)], label);
    }
    for (const $371 of spec.get("fixed", [])) {
      const $372 = $u($371);
      tile = $372[0];
      x = $372[1];
      y = $372[2];
      $set($get(g, y), x, tile);
      used.add([x, y]);
    }
    if ($T(spec.get("stable_door"))) {
      {
        const $373 = $get(spec, "stable_door");
        const $374 = $u($373);
        x = $374[0];
        y = $374[1];
      }
      $set(area.links, [x, y], ["stable"]);
      $set(area.labels, [x, y], "Stable Two");
    }
    if ($T(spec.get("lair_door"))) {
      {
        const $375 = $get(spec, "lair_door");
        const $376 = $u($375);
        x = $376[0];
        y = $376[1];
      }
      $set(area.links, [x, y], ["lair", cid]);
      $set(area.labels, [x, y], $get(LAIRS, cid).name);
    }
    for (const $377 of $get(spec, "sites").items()) {
      const $378 = $u($377);
      sid = $378[0];
      const $379 = $u($378[1]);
      name = $379[0];
      kind = $379[1];
      const $380 = $u($379[2]);
      bi = $380[0];
      bj = $380[1];
      half = $380[2];
      look = $379[3];
      {
        const $381 = site_rect(bi, bj, half);
        const $382 = $u($381);
        x0 = $382[0];
        y0 = $382[1];
        x1 = $382[2];
        y1 = $382[3];
      }
      for (let $383 = y0, $383e = (y1 + 1); $383 < $383e; $383 += 1) {
        y = $383;
        for (let $384 = x0, $384e = (x1 + 1); $384 < $384e; $384 += 1) {
          x = $384;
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
    for (let $385 = 0, $385e = 7; $385 < $385e; $385 += 1) {
      i = $385;
      for (let $386 = 0, $386e = 5; $386 < $386e; $386 += 1) {
        j = $386;
        for (const $387 of rect_cells(block_rect(i, j))) {
          const $388 = $u($387);
          x = $388[0];
          y = $388[1];
          {
            const $389 = block_rect(i, j);
            const $390 = $u($389);
            x0 = $390[0];
            y0 = $390[1];
            x1 = $390[2];
            y1 = $390[3];
          }
          if ((($in(x, [x0, x1]) || $in(y, [y0, y1])) && $in($get($get(g, y), x), ["pave", "weeds"]) && !$in([x, y], used))) {
            $n.append(rings, [x, y]);
          }
        }
      }
    }
    for (const $391 of STREET_Y) {
      y = $391;
      for (let $392 = 0, $392e = W; $392 < $392e; $392 += 1) {
        x = $392;
        if (($in($get($get(g, y), x), ["road", "cracked"]) && !$eq(x, $get(STREET_X, 3)) && !$eq(y, $get(STREET_Y, 2)) && !$in([x, y], used))) {
          $n.append(rings, [x, y]);
        }
      }
    }
    doorsteps = (($393) => {
      const $r = new $S();
      let x, y, dx, dy;
      for (const $394 of $393) {
        const $395 = $u($394);
        x = $395[0];
        y = $395[1];
        for (const $396 of DIRS) {
          const $397 = $u($396);
          dx = $397[0];
          dy = $397[1];
          $r.add([$add(x, dx), $add(y, dy)]);
        }
      }
      return $r;
    })(area.links);
    rings = (($398) => {
      const $r = [];
      let c;
      for (const $399 of $398) {
        c = $399;
        if (!(!$in(c, doorsteps))) continue;
        $r.push(c);
      }
      return $r;
    })(rings);
    rng.shuffle(rings);
    for (const $400 of $get(spec, "decor")) {
      const $401 = $u($400);
      tile = $401[0];
      n = $401[1];
      for (let $402 = 0, $402e = n; $402 < $402e; $402 += 1) {
        _ = $402;
        if ($T(rings)) {
          {
            const $403 = $n.pop(rings);
            const $404 = $u($403);
            x = $404[0];
            y = $404[1];
          }
          $set($get(g, y), x, tile);
          $set(area.decor, [x, y], tile);
        }
      }
    }
    {
      const $405 = ARRIVE;
      const $406 = $u($405);
      x = $406[0];
      y = $406[1];
    }
    for (let $407 = 0, $407e = 4; $407 < $407e; $407 += 1) {
      k = $407;
      $set($get(g, y), (x + k), "road");
    }
    area.start = ARRIVE;
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["hall", ["plank", ["bbbbbbbbbbbbbbbbb", "bSSSS.RRRRR.SSSSb", "b......R1R......b", "b...T..RRR..T.2.b", "b......RRR......b", "bP..T.......T..Pb", "b...............b", "bbbbbbbb+bbbbbbbb"], $d(["1", "elder", "2", "lorekeeper"])], "smithy", ["dirt", ["bbbbbbbbb", "bFF..BB.b", "b...1...b", "b.A.....b", "bCCCCC..b", "b.......b", "bbbb+bbbb"], $d(["1", "smith"])], "trading", ["plank", ["WWWWWWWWW", "WSSSSSSSW", "W...1...W", "WCCCCCC.W", "WB.....BW", "W.......W", "WWWW+WWWW"], $d(["1", "trader"])], "shop", ["plank", ["WWWWWWWWW", "WSSBBSSSW", "W...1...W", "WCCCCCC.W", "WX......W", "WWWW+WWWW"], $d(["1", "trader"])], "inn", ["plank", ["bbbbbbbbbbbbbbb", "bE.bE.bE.bE.bEb", "b..b..b..b..b.b", "bb.bb.bb.bb.b.b", "b.............b", "bBCCCCC..T.T..b", "b...1.....2.3.b", "bbbbbbb+bbbbbbb"], $d(["1", "innkeep", "2", "guest", "3", "bard"])], "healer", ["dirt", ["WWWWWWWWW", "WE.E.E.PW", "W.......W", "W..1..U.W", "WP......W", "WWWW+WWWW"], $d(["1", "healer"])], "stable", ["dirt", ["WWWWWWWWWWW", "WI.I.I.I.IW", "W.........W", "W...1.....W", "WB.......BW", "WWWWW+WWWWW"], $d(["1", "stablehand"])], "camp", ["dirt", ["bbbbbbbbbbbbb", "bE.E.E.SSSS.b", "b...........b", "b.T..1...2..b", "b...........b", "bBB..3....P.b", "bbbbbb+bbbbbb"], $d(["1", "leader", "2", "trader", "3", "camper"])], "pen", ["dirt", ["WWWWWWWWWWWWW", "W1.I2.I3.I4.W", "W..I..I..I..W", "WIIIIIIIIII.W", "W....5......W", "W.B......6..W", "WWWWWW+WWWWWW"], $d(["1", "captive", "2", "captive", "3", "captive", "4", "captive", "5", "slaver", "6", "slaver2"])], "rebels", ["dirt", ["WWWWWWWWWWW", "WSSXX.XXE.W", "W.........W", "W..T.1....W", "WB.....2..W", "WWWWW+WWWWW"], $d(["1", "rebel", "2", "camper"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "b", "wall_brick", "C", "counter", "T", "table", "E", "bed", "S", "shelf", "F", "forge", "A", "anvil", "B", "barrel", "I", "bars", "U", "cauldron", "P", "plant", "R", "rug", "X", "crate", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  make_interior = (world, cid, sid, flags) => {
    let name, kind, _, floor, rows, cast, g, spots, y, row, area, freed, role, x, line, ch, t, m;
    {
      const $408 = $get($get($get(CITIES, cid), "sites"), sid);
      const $409 = $u($408);
      name = $409[0];
      kind = $409[1];
      _ = $409[2];
      _ = $409[3];
    }
    {
      const $410 = $get(ROOMS, kind);
      const $411 = $u($410);
      floor = $411[0];
      rows = $411[1];
      cast = $411[2];
    }
    { const $412 = [], $413 = [];
      g = $412;
      spots = $413;
    }
    { let $414n = 0; for (const $414 of rows) {
      y = $414n++;
      row = $414;
      line = [];
      { let $415n = 0; for (const $415 of row) {
        x = $415n++;
        ch = $415;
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
    { let $416n = 0; for (const $416 of g) {
      y = $416n++;
      row = $416;
      { let $417n = 0; for (const $417 of row) {
        x = $417n++;
        t = $417;
        if ((t === "exit")) {
          area.start = [x, (y - 1)];
        } else if (((t === "crate") && !$in($fmt("loot:%s:%s:%d:%d", [cid, sid, x, y]), flags))) {
          area.loot.add([x, y]);
        }
      } }
    } }
    freed = $in(("freed:" + cid), flags);
    for (const $418 of spots) {
      const $419 = $u($418);
      role = $419[0];
      x = $419[1];
      y = $419[2];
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
  FIRST = $d(["M", ["Bolt", "Brass", "Cinder", "Cobble", "Copper", "Flint", "Gravel", "Hayseed", "Jinx", "Kettle", "Lugnut", "Mudslide", "Nails", "Oakum", "Patch", "Rivet", "Scrap", "Sprocket", "Tumble", "Wrench", "Zip", "Dusty"], "F", ["Ashes", "Blossom", "Bramble", "Cinnamon", "Daisy", "Ember", "Fizzy", "Gale", "Honey", "Ivy", "Juniper", "Lily", "Marigold", "Nettle", "Pippin", "Rosie", "Sage", "Sparks", "Thistle", "Clementine", "Willow", "Zinnia"]]);
  $M.FIRST = FIRST;
  EPITHETS = ["Steelhoof", "Ashmane", "Quickstep", "Ironshod", "Dustwalker", "Brightblade", "Scrapwing", "Stormcaller", "Wildheart", "Longroad", "Lightfoot", "Emberglow", "Thornhoof", "Wastewalker", "Cloverleaf", "Sparkwhistle"];
  $M.EPITHETS = EPITHETS;
  hero_name = (rng, sex) => {
    return $fmt("%s %s", [rng.choice($get(FIRST, sex)), rng.choice(EPITHETS)]);
  };
  $M.hero_name = hero_name;
  FIXED = $d([["vale", "elder"], ["elder", "Mayor Clover Thistlewick", "the Mayor of New Clover", "Ah, the one from the Stable. Sit, if you've the time. You haven't."], ["vale", "lorekeeper"], ["lorekeeper", "Old Inkwell", "the archivist", "A visitor who can read? Oh, wonderful. Mind the books; they're older than the bombs."], ["vale", "smith"], ["smith", "Brass Tack", "the gunsmith", "Mind the bench, the powder's loose. What'll it be?"], ["vale", "trader"], ["trader", "Copper Bit", "the storekeeper", "Everything's for sale, friend. Caps only. Bottle caps, mind; no buttons."], ["vale", "innkeep"], ["innkeep", "Cider Jack", "the barkeep", "Welcome to the Last Lantern! We're the only lantern still lit."], ["vale", "guest"], ["folk7", "Dusty Trail", "a caravan guard", "Long road. Longer every year."], ["vale", "bard"], ["folk6", "Sweet Chord", "a wandering singer", "Got a cap for a song? Got a song for a cap?"], ["vale", "healer"], ["healer", "Velvet Remedy", "the doctor", "Hurt? Sit down, darling. Bleed on the floor, not the sheets."], ["vale", "stablehand"], ["stablehand", "Calamity", "the sky-wagon pilot", "Howdy. Y'need flyin' somewhere? Ah fly fast."], ["stable", "overmare"], ["overmare", "Overmare Bright Ledger", "the Overmare of Stable Two", "There you are. Sit down. No, don't sit down; there isn't time."], ["stable", "healer"], ["s_doctor", "Doctor Feverfew", "the Stable's doctor", "Out of bed already? Good. Let me look at you before you go."], ["stable", "cook"], ["s_cook", "Cookie Crumb", "the cook", "Hay casserole again. It's always hay casserole."], ["stable", "smith"], ["s_security", "Chief Steelwool", "the head of security", "Halt. Oh, it's you. At ease."], ["stable", "trader"], ["s_quarter", "Quartermaster Tally", "the quartermaster", "Sign here, and here, and here. Then we'll talk about what you can take."], ["stable", "friend"], ["s_friend", "Sunny Side", "your oldest friend", "You're really going out there? Really really?"], ["stable", "aide"], ["s_aide", "Ledger Line", "the Overmare's aide", "The Overmare will see you now. Well, she's seeing you now."], ["stable", "engineer"], ["s_engineer", "Gizmo", "the engineer", "Don't touch that. Or that. Especially not that."], ["stable", "gardener"], ["s_gardener", "Sprout", "a Stable foal", "Is it true there's a sky? What colour is it?"], ["metro", "leader"], ["leader_f", "Homage", "the voice of the radio", "Shh. I'm on air in ten minutes. Talk fast, Stable pony."], ["metro", "trader"], ["trader", "Old Gearbox", "the market trader", "Got bits, bolts and bullets. Some of each."], ["metro", "camper"], ["folk1", "Sprocket", "a tower hand", "Shh. Listen. The howling's louder today."], ["crown", "leader"], ["ranger_npc", "Star Paladin Ironmane", "the Steel Rangers' commander", "Halt. State your business, civilian. Quickly; this armor itches."], ["crown", "trader"], ["ranger_npc", "Quartermaster Bolt", "the Rangers' quartermaster", "Technology goes to the Rangers. Caps go to me. Everypony's happy."], ["crown", "camper"], ["ranger_npc", "Knight Cobble", "a Steel Ranger", "Don't take your mask off out there. Ever."], ["port", "leader"], ["fisher", "Bosun Brine", "the chief of the fishers", "Mind the shells. They cut."], ["port", "trader"], ["trader", "Barnacle Bea", "the bait-seller", "Bait, line, knives. And crab. Always crab."], ["port", "camper"], ["folk4", "Old Kelp", "a fisher", "The tide's red again. Sawtooth's doing."], ["colt", "rebel"], ["rebel", "Ember Spark", "the captain of the rebels", "Get in, and shut that before they see."], ["colt", "camper"], ["folk8", "Rivet", "a rebel", "Every enforcer in this city wants us dead."]]);
  $M.FIXED = FIXED;
  ROLE_TALK = $d(["elder", $d(["job", "I keep New Clover. Feed it, mend it, take in whoever escapes the slave PENS, and pray RED EYE doesn't notice us. He has noticed us.", "red eye", "An earth pony with a machine where one eye should be. He holds COLTCHESTER with ten thousand slaves, and he's building something in his CATHEDRAL there.", "cathedral", "His church, in the middle of Coltchester. The slaves say he's making a GODDESS in it.", "goddess", "A mind made of many minds, the slaves say: unicorns and pegasi he's fed into her one by one. On the night of the twenty-first day she wakes, and her UNITY spell goes out across the whole wasteland.", "unity", "Every mind joined into hers. No more hunger, no more fear, no more you. Red Eye calls it peace. I call it the end of us.", "seal", "The Cathedral was a Ministry building once, and its door is still sealed by a Ministry SEAL: a wall of blue light no hoof can cross. It's keyed to three PASSKEYS.", "passkeys", "Old Ministry passkeys. Red Eye gave them to his three LIEUTENANTS to keep, so that no one of them could turn on him. Bring me all three and you can walk through his seal.", "lieutenants", "GRIMJAW, the hellhound alpha, holds MARETROPOLIS. The HOLLOW MAGISTER haunts CROWNSPIRE. And SAWTOOTH, the raider queen, holds HOOFPORT. Each keeps a passkey in their lair.", "grimjaw", "Up the Stable-Tec Tower in MARETROPOLIS, with his pack. Two days north on hoof.", "hollow magister", "Under the Ministry of Arcane Science in CROWNSPIRE, under the PINK CLOUD. Three days beyond Maretropolis.", "sawtooth", "In Fort Shackle at HOOFPORT, two days south. Coltchester is a day further on.", "pens", "Slave PENS in every town Red Eye's slavers work. Break them open, send the ponies here, and I'll see you rewarded. Two pens freed would put heart in everypony.", "stable two", "Two hundred years shut, and then one morning the door rolls open and out you walk, blinking. Welcome to the wasteland, little one. It's worse than it looks.", "news", "A caravan came up from Coltchester empty. The slavers had taken the drivers. Even the drivers."]), "lorekeeper", $d(["job", "I keep the BOOKS of the old Inkwell Library, what's left. And the story of the WAR.", "books", "Recipes, mostly. Ponies before the war ate a great deal of cake. Then they didn't.", "war", "Ponies and zebras fought for twenty years over gems and coal and pride, and at the end both sides threw their MEGASPELLS. Balefire, pink cloud, everything. And here we are.", "megaspells", "Spells the size of cities. Some burned; some, like the PINK CLOUD, just ate. They raised the cloud that hides the sun, too. Nopony alive has seen a blue sky.", "pink cloud", "It still sits on CROWNSPIRE, the old capital. Sweet as candy floss, and it rots anypony who breathes it into a GHOUL. Or worse.", "ghoul", "Ponies the spells didn't quite kill. Most keep their wits. The feral ones don't.", "great lantern", "The Lantern in the Lantern Hall. My great-great-great-grandmother lit it every Lantern Night. Someday, maybe, somepony will again.", "news", "A sprite-bot floated over the wall last night playing a song I hadn't heard in sixty years. Then it floated away. The radio tower in MARETROPOLIS sends them out."]), "smith", $d(["job", "I make and mend WEAPONS and BARDING. Want any? Ask to TRADE.", "weapons", "Knives, pipes, machetes, a sledgehammer if you've the shoulders. Pistols on battle saddles, so you can shoot with your mouth like a civilised pony.", "barding", "Leather, scrap, and a suit of COMBAT BARDING I dug out of a bunker. Heavy. Only a brawler could wear it and fight.", "combat barding", "Old Ministry issue. Says 'Property of the Ministry of Wartime Technology' on the inside, in very small letters.", "news", "Steel's dear. Red Eye's foundry takes every scrap his slavers can drag in."]), "trader", $d(["job", "I trade. Food, LAMP OIL, bullets, potions. Say TRADE.", "lamp oil", "You'll want light in the lairs. Dark as the inside of a Stable with the power off.", "caps", "Bottle caps: the money of the wasteland. Nopony can make more of them, so they're worth something.", "news", "Caravans from the south stopped coming. Slavers on every road."]), "innkeep", $d(["job", "Beds, cider, and gossip, in that order. A bed's three caps. Ask to SLEEP.", "news", "Fella came in last night swore he saw an ALICORN flying over the hills. Then he had another cider and saw a dragon.", "alicorn", "Unicorn horn and pegasus wings both, like the princesses in the old stories. Red Eye's got some now, they say. Made them. Don't ask me how."]), "guest", $d(["job", "I guard caravans. When there are caravans.", "news", "Road to Hoofport's crawling with raiders. Road to Maretropolis is crawling with worse.", "road", "Two days to Maretropolis, two to Hoofport. Or ask Calamity about the SKY-WAGON, and it's half that."]), "bard", $d(["job", "I sing the old songs. And some new ones, about whoever pays.", "news", "There's a song about the GREAT LANTERN. Want to hear it? No? Wise.", "great lantern", "Light the lantern, light the hall, keep the grey mist off us all... It's an old foal's song. Older than the war."]), "healer", $d(["job", "I mend the hurt. Ask me to HEAL you: it costs what you can pay. POTIONS too, to carry.", "potions", "Healing potions. They taste of cherries and regret.", "news", "More broken legs every week. The roads are bad, and the slavers are worse."]), "stablehand", $d(["job", "Ah fly the SKY-WAGON. Two wheels, one seat, and me pullin'. Anywhere y'want, twice as fast as hoofin' it.", "sky-wagon", "Ah call her the Sky Bandit. Sixty caps and Ah'm yours for the duration. Ask to TRADE.", "cloud guard", "Up above the cloud. Mah old outfit. They swore never to come down and help. Ah came down anyway.", "news", "Red Eye's slavers bought six sky-wagons last spring. Paid in chains. Ah didn't sell."]), "leader", $d(["job", "I keep my ponies alive. That's the whole job."]), "camper", $d(["job", "Whatever needs doing. Mostly hiding."]), "rebel", $d(["job", "I fight Red Eye, in his own city, under his nose.", "seal", "The blue field on the Cathedral steps. Bring the three PASSKEYS and walk into it; it'll open like a door. Without them it'll burn you to cinders.", "red eye", "He never leaves the Cathedral now. Enforcers, gunners, ALICORNS in the halls. And the GODDESS.", "goddess", "She's not a pony any more. She's lots of ponies. Her voice comes out of the walls at night, all of them at once, singing.", "alicorns", "Her soldiers. Each one used to be somepony. They fight with horn-blades of magic, and they don't flinch.", "pens", "The great PEN's south of the yards. Hundreds in there. We can't break it alone.", "news", "Every night the singing in the Cathedral's a little louder. The enforcers have started to hum along."])]);
  $M.ROLE_TALK = ROLE_TALK;
  CITY_TALK = $d(["stable", $d(["overmare", $d(["job", "I keep Stable Two. For two hundred years the first rule of keeping it has been: the DOOR stays shut. Today I'm breaking it.", "door", "The great door, at the west end of the atrium. It hasn't opened since the bombs fell. It opens today, for you, and shuts behind you.", "singing", "A month ago the radios started picking up a SONG from outside. Now ponies sleepwalk to the door at night, humming it. Three got halfway through the airlock before Security caught them.", "song", "Lovely, and many-voiced, and it wants us. Find out what's singing it, and stop it. That's an order. Well, a request. You're the one going outside.", "outside", "Above us are the ruins of CLOVER VALE. Our last radio contact says ponies live up there now: a town called NEW CLOVER. Find its MAYOR.", "mayor", "Whoever's in charge in New Clover. If anypony outside knows what the song is, they will.", "news", "Two more sleepwalkers last night. Security has chained the airlock wheel. Hurry."]), "healer", $d(["job", "I keep the Stable healthy. Ask me to HEAL you before you go, and come back if you can.", "news", "Nopony here has ever seen a sunburn. You'll be the first."]), "cook", $d(["job", "I feed the Stable. Hay casserole, hay soup, hay surprise. The surprise is more hay.", "news", "I've packed you a lunch. It's hay casserole."]), "smith", $d(["job", "I keep the Stable safe, and the armory locked. For you, it's open: ask to TRADE.", "news", "Two hundred years and Security's never had to fire a shot. Don't make us start now."]), "trader", $d(["job", "I keep the stores. Rations, lamp oil, potions. Caps, mind: we kept the old money in the vault just in case. Ask to TRADE.", "news", "The stores say we've food for another hundred years. The song says we won't need it."]), "friend", $d(["job", "Fixing the water pumps with Gizmo. Not that you care, now you're an ADVENTURER.", "adventurer", "Bring me something from outside. Anything. A rock. A real rock, from under a real sky.", "news", "I heard the song last night too. I didn't follow it. I didn't. I just... listened."]), "aide", $d(["job", "I keep the Overmare's diary and the Stable's records. Every birth, every death, every broken toilet, two hundred years of them.", "news", "You'll be the first entry in the records under OUTSIDE."]), "engineer", $d(["job", "I keep the reactor humming and the water clean. The DOOR's mine too, technically.", "door", "Hydraulics are fine. Seals are fine. I've oiled the cog every week for twenty years for exactly nothing. Till today.", "news", "The radios pick up the song best at night. I've unplugged most of them. Most."]), "gardener", $d(["job", "I help with the carrots! And the tomatoes. The tomatoes are mean.", "news", "Mama says outside is full of monsters. Is it? Will you bring me one?"])]), "metro", $d(["leader", $d(["stable-tec tower", "The broken tower. GRIMJAW lives at the top with his pack. The way in is the hole at its foot. Three floors up, he sits on a heap of stolen gems.", "grimjaw", "The hellhound alpha. Big as a wagon, claws like steel knives. Wears his PASSKEY on a chain round his neck. Don't let him corner you.", "hellhounds", "Diggers, from under the mountains. Their claws go through barding like it's paper. They love gems, and they hate ponies.", "radio", "Hope Radio, from the roof of Tenpony Tower. I play the old songs and the true news. Somepony has to.", "pens", "There's a slave PEN on the east side. Raiders run it and sell to Red Eye. We'd break it if we could.", "news", "Hellhound brutes on the stairs of the Stable-Tec Tower. Don't fight them where they've room to swing.", "job", "I tell the wasteland the truth, every night, whether it likes it or not. And the music. Mostly the music."]), "trader", $d(["job", "Bits, bolts and bullets. Food and LAMP OIL too, and potions. Say TRADE.", "news", "Grimjaw's pack raided the gem market. Gems are dear now. Turnips, oddly, are cheap."]), "camper", $d(["news", "Bloatsprites in the subways. Two-headed dogs the size of ponies in the streets.", "job", "I fix things for the tower. Radios, locks, sprite-bots. Mostly I listen for the HOWLING and count."])]), "crown", $d(["leader", $d(["hollow magister", "He ran the Ministry of Arcane Science's VAULTS before the war, and the pink cloud made him a ghoul instead of killing him. He never left. He's still running his experiments.", "vaults", "Under the Ministry, through the hole by its steps. Three levels; his laboratory at the bottom. His lightning goes right through barding.", "pink cloud", "Out in the streets it's thin enough, now, for a few hours. Below, it pools in the low places. Don't stand in the pink. Don't breathe it.", "lightning", "Power armor takes it double. If you're in a suit, stay out of his sight.", "steel rangers", "We gather the old world's technology so nopony can misuse it again. And we shoot anypony who tries. It's a living.", "news", "We hang lights on the Palace Spire when the sprite-bots come up to hunt.", "job", "I command this bunker. Eleven knights, one paladin, and a coffee machine that still works. Guard all three with your life."]), "trader", $d(["job", "Spark cells, rifle rounds, LAMP OIL, potions. Energy weapons, for those who can pay. Say TRADE.", "news", "Spark cells are rationed. The Magister buys them by the crate, through raiders. For what, nopony wants to know."]), "camper", $d(["news", "Robo-sentries on the lower levels of the vaults. They don't sleep, but they don't climb stairs either.", "job", "Patrol. Report. Patrol. My hooves are enormous. Look. Well, look at the boots."])]), "port", $d(["leader", $d(["sawtooth", "The raider queen. Red barding with spikes on it, a chain flail, and a laugh you can hear across the harbor. She holds FORT SHACKLE and takes a tithe of every catch. And of every foal.", "fort shackle", "The brick fort on the point. There's a way into its casemates south of it. Three levels; she's at the bottom on a throne of crates.", "cragadiles", "Crocodiles made of stone. They swim faster than you run, and they bite harder than they swim.", "pens", "There's a slave PEN up past the Clock Tower. Sawtooth's raiders fill it and sell to Red Eye.", "news", "Cragadiles in the lower casemates. Keep out of the water.", "job", "I keep the boats afloat and Sawtooth's tithe as small as I dare. Smaller every year. She's noticed."]), "trader", $d(["job", "Bait and blades. LAMP OIL and potions too, and crab. Say TRADE.", "news", "The crabs are walking inland. Never seen that before. Don't like it."]), "camper", $d(["news", "Sawtooth's chain'll wrap you up tight. Cut your way out or wriggle.", "job", "Fish. Mend the nets. Fish again. Hide the catch from the raiders."])]), "colt", $d(["rebel", $d([]), "camper", $d(["news", "Alicorns in the Cathedral. Don't let them get behind you.", "job", "Run messages. Steal bread. Keep off the yards in daylight."])])]);
  $M.CITY_TALK = CITY_TALK;
  TOWNS_TALK = $d(["vale", ["The Mayor's in the Town Hall, north of the Lantern Hall.", "Brass Tack can fix anything with a trigger.", "Velvet Remedy sang at Tenpony Tower once. She says.", "Night's dangerous even here. Bloatsprites come in off the river.", "Calamity's sky-wagon's the fastest thing on the road. Also the loudest.", "Cider Jack waters the cider. Everypony knows. Nopony says.", "A zebra came through last week selling potions that taste like feet. They work, though.", "They say Copper Bit once sold a pony his own saddlebags.", "Three new families came in from the pens this month. Thin as rails, but free.", "Sweet Chord's been singing about you. Well, about somepony from a Stable. Could be you.", "The river's high. Good for the gardens, bad for the cellars.", "Somepony painted 'No Chains' on the Lantern Hall again. Good.", "Ask Calamity about the sky-wagon, then ask about the landings.", "Old Inkwell read me a book once. All about cake. I cried.", "The night watch saw lights to the south. Slaver lanterns, coming north.", "Don't drink from the lake. Or do, and tell me if you glow."], "metro", ["Hear that? Howling.", "Don't drink the river. Don't swim in it either.", "The tower market trades for any old-world tech you find.", "The hellhounds took the bridge last spring. We take it back every autumn.", "Heard Grimjaw can count to twenty now. Terrifying.", "There's a garden on the roof of the old library. Best turnips in the city.", "Homage plays the old songs every night. Keeps us sane."], "crown", ["Keep your mask on.", "The Rangers'll trade with anypony who brings them tech.", "Sprite-bots hate water. Rust, you see.", "The lake's full of tea, they say. Royal tea. Nopony's brave enough to drink it.", "Star Paladin Ironmane hasn't taken her helmet off in three years. Or so she tells us.", "A ghoul took my cousin's kettle. Walked off with it. Bold as brass.", "Two lights on the Spire means run. One means walk quickly."], "port", ["Mind the crabs.", "Sawtooth's tide is red today.", "Fish? Fish!", "Sawtooth eats off a plate made of a hubcap. Classy.", "Bosun Brine lost two teeth to a cragadile and kept the cragadile's. Fair trade.", "Gulls steal anything shiny. Mind your caps.", "The Clock Tower stopped at the minute the bombs fell. Never started again."], "colt", ["Keep your head down.", "Don't look at the enforcers. They don't like it.", "Run.", "They're painting the Cathedral red. For the night the Goddess wakes, they say.", "Ember's lost more rebels this month than she's found."]]);
  $M.TOWNS_TALK = TOWNS_TALK;
  FOLK_JOBS = $d(["a survivor", ["Staying alive. You?", "I used to make horseshoes. Now I make do.", "Whatever keeps the bloatsprites off my foals.", "Waiting for the cloud to lift, mostly.", "Breathing, eating when I can. Same as anypony."], "a forager", ["Dandelions, cattails, the odd sad apple. Whatever grows wild.", "Hay from the old fields, if it doesn't glow. Roots. Don't ask what's been chewing them.", "The parks are orchards now, if you know where to look.", "I bring back anything you can eat. Some days that's nothing."], "a scrapper", ["I pull copper out of the walls. Old-world wire's worth more than bread.", "Pipes, wire, tins with no labels. Every tin's a gamble.", "I take the old world apart a bolt at a time.", "Glass, nails, hinges. If it's nailed down I take the nails too."], "a gardener", ["Carrots on the rooftops, squash in the bathtubs. We eat, mostly.", "I grow what the bloatsprites leave me.", "The soil's good where the old roads cracked open.", "Tomatoes. Don't laugh. A good tomato's worth a knife round here."], "a lookout", ["I watch the roads and shout if slavers come down them.", "I sit up high and try not to fall asleep. Or off.", "I count raiders. Today's count is better than yesterday's.", "Eyes on the ruins, all day. I saw you coming an hour ago."], "a water-carrier", ["I haul water from the clean spring. Forty trips, some days.", "Everypony needs water and nopony wants to carry it. So I do.", "I boil it, I carry it, and I stop fools drinking from the lake.", "Two buckets and a yoke. Don't knock me over."]]);
  $M.FOLK_JOBS = FOLK_JOBS;
  FOLK_GREETS = ["Hey.", "Who're you?", "Free pony?", "Hm?", "Keep your voice down.", "Oh! Thought you were a raider.", "Another stranger. Busy week.", "Well met, I suppose.", "If you're selling, I'm not buying.", "Make it quick, friend.", "Dark early tonight. Don't stay out.", "What now?", "Is that a PipBuck? Haven't seen one of those in years."];
  $M.FOLK_GREETS = FOLK_GREETS;
  CITY_GREETS = $d(["vale", ["Welcome to New Clover.", "Out of the Stable, are you?"], "metro", ["Hear the howling?", "Market pony or traveller?"], "crown", ["Keep your mask on.", "Rangers' business, or yours?"], "port", ["Smell that? Low tide.", "Watch your hooves."], "colt", ["Quiet! The enforcers...", "You're not chained. Good."]]);
  $M.CITY_GREETS = CITY_GREETS;
  FOLK_VIEWS = $d(["goddess", ["Don't say her name. My gran says she listens.", "I hear her singing at night, even out here. Don't you?", "A goddess. Pretty word for a monster.", "Some say she'll set us all free. Free of what, I asked. Ourselves, they said."], "red eye", ["Don't say his name so loud.", "One red eye, they say, that sees in the dark. And a smile that doesn't.", "He took my brother for the pens. I'd like a word with him. Several.", "He calls himself a builder. Of what? Chains."], "passkeys", ["Passkeys? Found one once. Opened a door to a broom cupboard. Sold it for a goat.", "Old Ministry cards. They beep, if you hold them to the right lock.", "Leave the old tech to the Rangers. They're welcome to it."], "pens", ["I was in the pens, two winters. I don't talk about it.", "If you break a pen open, send them here. We'll find room.", "Every town the slavers work has one. Every one."]]);
  $M.FOLK_VIEWS = FOLK_VIEWS;
  make_person = (world, cid, role, x, y) => {
    let rng, tile, name, title, greet, m, sex;
    rng = random.Random($fmt("%s:%s:%s:%d:%d", [$get(world, "seed"), cid, role, x, y]));
    if ((role === "captive")) {
      sex = rng.choice("MF");
      m = Mob(((sex === "M") ? "captive" : "captive_f"), rng.choice($get(FIRST, sex)), x, y);
      m.role = "captive";
      m.title = ("a chained " + ((sex === "M") ? "stallion" : "mare"));
      m.greet = rng.choice(["Please... the key's on the slaver.", "Are you here to buy us?", "Water. Please."]);
      m.city = cid;
      return m;
    }
    {
      const $420 = $or(FIXED.get([cid, role]), () => $or(FIXED.get(["vale", role]), () => ["folk1", rng.choice($get(FIRST, "M")), "a survivor", "Hello."]));
      const $421 = $u($420);
      tile = $421[0];
      name = $421[1];
      title = $421[2];
      greet = $421[3];
    }
    m = Mob(tile, name, x, y);
    m.role = role;
    m.city = cid;
    m.title = title;
    m.greet = greet;
    m.talk = $dict(ROLE_TALK.get(role, $d([])));
    m.talk.update(CITY_TALK.get(cid, $d([])).get(role, $d([])));
    if ((role === "trader" || role === "smith" || role === "stablehand")) {
      m.shop = (((cid === "vale") || (role !== "trader")) ? role : "camp");
    }
    return m;
  };
  $M.make_person = make_person;
  make_folk = (world, cid, rng, i, x, y) => {
    let sex, tile, m, own, news, topic, views;
    sex = rng.choice("MF");
    tile = rng.choice((($422) => {
      const $r = [];
      let t;
      for (const $423 of $422) {
        t = $423;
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
    for (const $424 of FOLK_VIEWS.items()) {
      const $425 = $u($424);
      topic = $425[0];
      views = $425[1];
      $set(m.talk, topic, own.choice(views));
    }
    m.roam = $sub(CITY_GROUND, new $S(["bridge"]));
    m.home = [x, y];
    return m;
  };
  $M.make_folk = make_folk;
  Lair = namedtuple("Lair", "name theme levels monsters boss hazard loot lore");
  $M.Lair = Lair;
  LAIRS = $d(["metro", Lair("the Stable-Tec Tower", "tower", 3, ["bloatsprite", "hellhound", "digger", "hellbrute"], "grimjaw", "rubble_low", "scrap", ["Scratched into a wall with claws: GRIMJAW IS ALPHA. GRIMJAW IS BIGGEST. GRIMJAW IS VERY SMART. (The last part is misspelled.)", "A note in a tower hand's writing: 'The brutes can't turn in the narrow halls. Fight them in a doorway.'", "A Stable-Tec poster, half eaten: A STABLE FOR EVERY PONY! Somepony has written under it: 'not every.'"]), "crown", Lair("the Ministry Vaults", "tunnel", 3, ["bloatsprite", "spritebot", "junkbot", "sentry"], "magister", "ooze", "scrap", ["A chalked diagram on a tile wall: a pony's outline, and a spell-matrix where its heart should be.", "'SPRITE-BOTS: copper hearts, tin heads, no brains. Make hundreds.' His hornwriting is very neat.", "A Ministry memo: PROJECT UNITY, PHASE ONE. Many minds, one will. (Somepony has added, much later: 'red eye wants the notes.')"]), "port", Lair("the Casemates", "fort", 3, ["bloatsprite", "crab", "slaver", "cragadile"], "sawtooth", "pool", "crate", ["Shells piled withers-high: crab, oyster, and some that aren't shells at all.", "A tally of Sawtooth's tithe: fish, crabs, foals. The last column is the longest.", "A letter in red ink: 'Keep the passkey close, Sawtooth. The Goddess wakes soon. -R.E.'"]), "colt", Lair("the Cathedral", "gilded", 3, ["enforcer", "sniper", "alicorn", "ghost"], "goddess", "glyph", "crate", ["A slave's collar, cast aside. Inside it, scratched: 'I was a farmer.'", "Plans for the Night of Unity, in red ink: a ring of glyphs, the Goddess at its center, her voice carried out across the wasteland by every radio tower that still stands.", "A page in Red Eye's hand: 'She will end the hunger and the fear and the loneliness. That the price is everypony is a price I am willing to pay. -R.E.'"]), "sealed", Lair("Stable Eighty-Eight", "stable", 2, ["ghoul", "junkbot", "ghoul", "sentry", "ghost"], "ghoulmare", "glow", "crate", ["A Stable log, the last page: 'Reactor shielding failed on level two. Overmare says the door stays shut. Overmare says we'll be fine.'", "Scratched on the Overmare's desk, over and over: THE DOOR STAYS SHUT. THE DOOR STAYS SHUT."]), "mine", Lair("the Gutter Mine", "tunnel", 2, ["raider", "raidergun", "dog", "slaver"], "gutterclaw", "rubble_low", "crate", ["A raider's tally on a pit prop: scratches for caps, skulls for ponies. There are more skulls.", "A note pinned with a knife: 'Gutterclaw. The Goddess's ponies pay double for live ones. -R.E.' Someone has drawn a smiley face on it."])]);
  $M.LAIRS = LAIRS;
  SIDE_LAIRS = $d(["sealed", "the Ghoul Overmare's office safe", "mine", "Gutterclaw's strongbox"]);
  $M.SIDE_LAIRS = SIDE_LAIRS;
  STRANGERS = new $S(["caravan", "wounded", "toll", "helped"]);
  $M.STRANGERS = STRANGERS;
  TOLL = 10;
  $M.TOLL = TOLL;
  TOLD = $d(["sealed", "A Stable, but its door's open, and what's inside isn't ponies any more. They say the Overmare's still down there.", "mine", "Gutterclaw's raiders hole up there, and sell what they catch to Red Eye. Somepony ought to stop them."]);
  $M.TOLD = TOLD;
  RAIDER_NAMES = ["Scab", "Gristle", "Rustbucket", "Knuckles", "Grin", "Splinter", "Hacksaw", "Bonesaw"];
  $M.RAIDER_NAMES = RAIDER_NAMES;
  CARAVAN_NEWS = ["Stable Eighty-Eight's in the hills somewhere. Door's open. Don't go in.", "Gutterclaw's raiders have a mine out here. They pay Red Eye in ponies.", "Craters that glow'll eat into you. Rad-Purge, friend: I sell it.", "Wrecks and shacks all over the waste. Most are picked clean. Most.", "Raiders on the roads want ten caps. Sometimes paying's cheaper than bleeding."];
  $M.CARAVAN_NEWS = CARAVAN_NEWS;
  make_stranger = (kind, x, y) => {
    let sex, m;
    sex = random.choice("MF");
    if ((kind === "toll")) {
      m = Mob("raider", random.choice(RAIDER_NAMES), x, y);
      m.title = "a raider at a roadblock";
      m.greet = random.choice(["Toll road, pony. Ten caps, or we take it out of your hide.", "Nice saddlebags. Ten caps and you keep them."]);
    } else if ((kind === "caravan")) {
      m = Mob("trader", random.choice($get(FIRST, sex)), x, y);
      m.title = "a caravan trader";
      m.greet = "Mind the cart. Need anything? I've come a long way, and I'm going further.";
      m.shop = "camp";
      m.roam = WORLD_GROUND;
      m.home = [x, y];
      m.talk = $d(["job", "I haul goods town to town, and the guards keep me alive while I do it. Want to trade?", "news", random.choice(CARAVAN_NEWS)]);
    } else {
      m = Mob(random.choice(TOWNSFOLK_TILES), random.choice($get(FIRST, sex)), x, y);
      m.title = "a wounded pony";
      m.greet = "Help... please. Raiders. My leg...";
    }
    m.role = kind;
    m.asked = false;
    return m;
  };
  $M.make_stranger = make_stranger;
  flight_days = (frm, to) => {
    let dist, q, c, a, b, d, x, y;
    dist = $d([frm, 0]);
    q = [frm];
    while ($T(q)) {
      c = $n.pop(q, 0);
      for (const $426 of ROADS.items()) {
        const $427 = $u($426);
        const $428 = $u($427[0]);
        a = $428[0];
        b = $428[1];
        d = $427[1];
        for (const $429 of [[a, b], [b, a]]) {
          const $430 = $u($429);
          x = $430[0];
          y = $430[1];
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
      { const $431 = kind, $432 = key, $433 = grid, $434 = name;
        self.kind = $431;
        self.key = $432;
        self.grid = $433;
        self.name = $434;
      }
      { const $435 = $b.len(grid), $436 = $b.len($get(grid, 0));
        self.h = $435;
        self.w = $436;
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
      for (const $437 of self.mobs) {
        m = $437;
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
      { const $438 = tile, $439 = name, $440 = x, $441 = y;
        self.tile = $438;
        self.name = $439;
        self.x = $440;
        self.y = $441;
      }
      self.kind = null;
      self.hostile = false;
      self.hd = 0;
      {
        const $442 = 1;
        self.hp = $442;
        self.maxhp = $442;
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
      { const $443 = $d([]), $444 = "";
        self.talk = $443;
        self.greet = $444;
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
      mob.hp = $mul(e.hd, ((kind === "goddess") ? 4 : 3));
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
    { const $445 = 44, $446 = 30;
      W = $445;
      H = $446;
    }
    last = $eq(level, info.levels);
    for (let $447 = 0, $447e = 400; $447 < $447e; $447 += 1) {
      attempt = $447;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(7, 9);
      for (let $448 = 0, $448e = 400; $448 < $448e; $448 += 1) {
        _ = $448;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $449 = rng.randint(4, 9), $450 = rng.randint(3, 6);
          w = $449;
          h = $450;
        }
        if (($T(last) && ($b.len(rooms) === (want - 1)))) {
          { const $451 = $max2(w, 8), $452 = $max2(h, 6);
            w = $451;
            h = $452;
          }
        }
        { const $453 = rng.randint(1, ((W - w) - 1)), $454 = rng.randint(1, ((H - h) - 1));
          x = $453;
          y = $454;
        }
        if ((($455) => {
          let r;
          for (const $456 of $455) {
            r = $456;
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
      centers = (($457) => {
        const $r = [];
        let r;
        for (const $458 of $457) {
          r = $458;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $459 = a, $460 = b;
          const $461 = $u($459);
          ax = $461[0];
          ay = $461[1];
          const $462 = $u($460);
          bx = $462[0];
          by = $462[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $464 = $min2(ax, bx), $464e = ($max2(ax, bx) + 1); $464 < $464e; $464 += 1) {
              x = $464;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $466 = $min2(ay, by), $466e = ($max2(ay, by) + 1); $466 < $466e; $466 += 1) {
              y = $466;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $468 = $min2(ay, by), $468e = ($max2(ay, by) + 1); $468 < $468e; $468 += 1) {
              y = $468;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $470 = $min2(ax, bx), $470e = ($max2(ax, bx) + 1); $470 < $470e; $470 += 1) {
              x = $470;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $471 of pts) {
          const $472 = $u($471);
          x = $472[0];
          y = $472[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $473 of rooms) {
        r = $473;
        for (let $474 = $get(r, 1), $474e = ($get(r, 3) + 1); $474 < $474e; $474 += 1) {
          y = $474;
          for (let $475 = $get(r, 0), $475e = ($get(r, 2) + 1); $475 < $475e; $475 += 1) {
            x = $475;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $476 of $b.zip(centers, $slice(centers, 1))) {
        const $477 = $u($476);
        a = $477[0];
        b = $477[1];
        carve(a, b);
      }
      for (let $478 = 0, $478e = 2; $478 < $478e; $478 += 1) {
        _ = $478;
        {
          const $479 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $480 = $u($479);
          i = $480[0];
          j = $480[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $482 = ($get(end, 0) - 1), $482e = ($get(end, 2) + 2); $482 < $482e; $482 += 1) {
          x = $482;
          for (let $483 = ($get(end, 1) - 1), $483e = ($get(end, 3) + 2); $483 < $483e; $483 += 1) {
            y = $483;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($484) => {
        const $r = [];
        let x, y;
        for (const $485 of $484) {
          const $486 = $u($485);
          x = $486[0];
          y = $486[1];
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
      const $487 = $get(THEMES, info.theme);
      const $488 = $u($487);
      wall = $488[0];
      floor = $488[1];
    }
    floor_word = ((info.theme === "tower") ? "floor" : "level");
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, %s %d", [info.name, floor_word, level])], {dark: true});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    {
      const $489 = $get(centers, 0);
      const $490 = $u($489);
      sx = $490[0];
      sy = $490[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $491 = $get(centers, -1);
      const $492 = $u($491);
      ex = $492[0];
      ey = $492[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $494 = 0, $494e = H; $494 < $494e; $494 += 1) {
        y = $494;
        for (let $495 = 0, $495e = W; $495 < $495e; $495 += 1) {
          x = $495;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $497 = $get(end, 0), $497e = ($get(end, 2) + 1); $497 < $497e; $497 += 1) {
        x = $497;
        for (let $498 = $get(end, 1), $498e = ($get(end, 3) + 1); $498 < $498e; $498 += 1) {
          y = $498;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($499) => {
        const $r = [];
        let p;
        for (const $500 of $499) {
          p = $500;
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
        const $501 = $get(openings, 0);
        const $502 = $u($501);
        ox = $502[0];
        oy = $502[1];
      }
      $set($get(g, oy), ox, "gate");
      area.gate = [ox, oy];
      if ((lid === "colt")) {
        {
          const $503 = end;
          const $504 = $u($503);
          x0 = $504[0];
          y0 = $504[1];
          x1 = $504[2];
          y1 = $504[3];
        }
        for (const $505 of end_cells) {
          const $506 = $u($505);
          x = $506[0];
          y = $506[1];
          if ((($mod($add(x, y), 3) === 0) && !$eq([x, y], [ex, ey]))) {
            $set($get(g, y), x, "glyph");
          }
        }
        $set($get(g, ey), ex, "throne");
        if (!$in("won", flags)) {
          { const $507 = ex, $508 = (($get($get(g, (ey + 1)), ex) !== "dwall") ? (ey + 1) : (ey - 1));
            bx = $507;
            by = $508;
          }
          boss = $K(make_monster, null, ["goddess", bx, by], {boss: true});
          $n.append(area.mobs, boss);
          for (const $509 of ["alicorn", "redeye", "sniper"]) {
            kind = $509;
            spots = (($510) => {
              const $r = [];
              let p;
              for (const $511 of $510) {
                p = $511;
                if (!(($in($get($get(g, $get(p, 1)), $get(p, 0)), ["dfloor", "glyph"]) && !($T(area.mob_at(...p))) && !$eq(p, [ox, oy])))) continue;
                $r.push(p);
              }
              return $r;
            })($b.sorted(end_cells, null, null));
            if ($T(spots)) {
              {
                const $512 = rng.choice(spots);
                const $513 = $u($512);
                x = $513[0];
                y = $513[1];
              }
              $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {rng: rng}));
            }
          }
        }
      } else if (!$in($add(($in(lid, SIDE_LAIRS) ? "boss:" : "stone:"), lid), flags)) {
        if ((info.boss === "sawtooth")) {
          for (const $514 of [-1, 0, 1]) {
            dx = $514;
            for (const $515 of [-1, 0, 1]) {
              dy = $515;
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
    inner = (($516) => {
      const $r = [];
      let r, x, y;
      for (const $517 of $516) {
        r = $517;
        for (let $518 = ($get(r, 0) + 1), $518e = $get(r, 2); $518 < $518e; $518 += 1) {
          x = $518;
          for (let $519 = ($get(r, 1) + 1), $519e = $get(r, 3); $519 < $519e; $519 += 1) {
            y = $519;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    for (const $520 of free(rng.randint(4, 8), 3, inner)) {
      const $521 = $u($520);
      x = $521[0];
      y = $521[1];
      $set($get(g, y), x, info.hazard);
    }
    for (let $522 = 0, $522e = rng.randint(2, 4); $522 < $522e; $522 += 1) {
      n = $522;
      if (!$T(inner)) {
        break;
      }
      {
        const $523 = rng.choice(inner);
        const $524 = $u($523);
        x = $524[0];
        y = $524[1];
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
      for (const $525 of free(1, 5)) {
        const $526 = $u($525);
        x = $526[0];
        y = $526[1];
        $set(area.items, [x, y], "note");
        area.note = $get(info.lore, (level - 1));
      }
    }
    for (const $527 of free(rng.randint(1, 2), 5)) {
      const $528 = $u($527);
      x = $528[0];
      y = $528[1];
      $set(area.items, [x, y], rng.choice(["coins", "food", "torch", "ammo"]));
    }
    for (const $529 of free(rng.randint(1, 3), 4)) {
      const $530 = $u($529);
      x = $530[0];
      y = $530[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "salve", "ammo", "coins", "gear"]));
    }
    for (const $531 of free(rng.randint(1, 3), 5)) {
      const $532 = $u($531);
      x = $532[0];
      y = $532[1];
      area.traps.add([x, y]);
    }
    n = (3 + $mul(level, 2));
    if ((lid === "colt")) {
      n = (n + 2);
    }
    for (const $533 of free(n, 8)) {
      const $534 = $u($533);
      x = $534[0];
      y = $534[1];
      if (($in([x, y], end_cells) && $T(last))) {
        continue;
      }
      kinds = info.monsters;
      kind = ((rng.random() < 0.7) ? $get(kinds, $min2(($b.len(kinds) - 1), rng.randrange((1 + level)))) : rng.choice(kinds));
      if (((kind === "cragadile" || kind === "crab") && (rng.random() < 0.6))) {
        $set($get(g, y), x, "pool");
        for (const $535 of DIRS) {
          const $536 = $u($535);
          dx = $536[0];
          dy = $536[1];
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
  { const $537 = 80, $538 = 60;
    WORLD_W = $537;
    WORLD_H = $538;
  }
  $M.WORLD_W = WORLD_W;
  $M.WORLD_H = WORLD_H;
  WORLD_STEP = 45;
  $M.WORLD_STEP = WORLD_STEP;
  WORLD_SITES = $d(["vale", [22, 30], "metro", [26, 8], "crown", [64, 11], "port", [32, 49], "colt", [58, 47]]);
  $M.WORLD_SITES = WORLD_SITES;
  WORLD_GROUND = new $S(["waste", "waste2", "ash", "hills", "road", "cracked", "bridge", "pink", "glow", "weeds"]);
  $M.WORLD_GROUND = WORLD_GROUND;
  REGION_DANGER = $d(["vale", ["bloatsprite", "dog", "raider"], "metro", ["raider", "raidergun", "hellhound", "dog"], "crown", ["ghoul", "ghost", "spritebot", "bloatsprite"], "port", ["raider", "crab", "raidergun", "cragadile"], "colt", ["slaver", "enforcer", "sniper", "dog"]]);
  $M.REGION_DANGER = REGION_DANGER;
  WORLD_LOOK = $d(["waste", "Dry, cracked earth, as far as you can see.", "waste2", "Dry, cracked earth, as far as you can see.", "ash", "Grey ash, ankle deep. Nothing grows.", "hills", "Low hills of rubble and dust.", "mountain", "Mountains, grey and sheer. No way over.", "deadwood", "A dead wood: grey trunks, no leaves, no birds.", "pink", "The Pink Cloud, thin here. It smells of candy floss.", "glow", "A crater, glowing green. Your PipBuck clicks.", "ruin", "The bones of a farmhouse.", "shack", "A fallen-in shack. You've picked it clean.", "skywreck", "A crashed sky-wagon. You've picked it clean.", "wagonwreck", "An overturned caravan cart, picked clean."]);
  $M.WORLD_LOOK = WORLD_LOOK;
  FIND_TEXT = $d(["shack", "You pull the tin roof off the shack and dig through what's under it.", "skywreck", "You climb into the crashed sky-wagon. The pilot's still strapped in, and past caring.", "wagonwreck", "You crawl under the overturned cart. Its cargo spilled long ago, but not all of it."]);
  $M.FIND_TEXT = FIND_TEXT;
  smooth_noise = (rng, w, h, cell) => {
    let gw, gh, pts, out, y, gy, y0, ty, row, x, gx, x0, tx, a, b;
    { const $539 = (Math.floor(w / cell) + 2), $540 = (Math.floor(h / cell) + 2);
      gw = $539;
      gh = $540;
    }
    pts = (() => {
      const $r = [];
      let _;
      for (let $542 = 0, $542e = gh; $542 < $542e; $542 += 1) {
        _ = $542;
        $r.push((() => {
          const $r = [];
          let _;
          for (let $544 = 0, $544e = gw; $544 < $544e; $544 += 1) {
            _ = $544;
            $r.push(rng.random());
          }
          return $r;
        })());
      }
      return $r;
    })();
    out = [];
    for (let $545 = 0, $545e = h; $545 < $545e; $545 += 1) {
      y = $545;
      gy = (y / cell);
      y0 = Math.trunc(gy);
      ty = (gy - y0);
      ty = ((ty * ty) * (3 - (2 * ty)));
      row = [];
      for (let $546 = 0, $546e = w; $546 < $546e; $546 += 1) {
        x = $546;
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
    layers = (($547) => {
      const $r = [];
      let c, wt;
      for (const $548 of $547) {
        const $549 = $u($548);
        c = $549[0];
        wt = $549[1];
        $r.push([smooth_noise(rng, w, h, c), wt]);
      }
      return $r;
    })([[16, 0.5], [8, 0.3], [4, 0.2]]);
    return (() => {
      const $r = [];
      let y;
      for (let $551 = 0, $551e = h; $551 < $551e; $551 += 1) {
        y = $551;
        $r.push((() => {
          const $r = [];
          let x;
          for (let $553 = 0, $553e = w; $553 < $553e; $553 += 1) {
            x = $553;
            $r.push($b.sum((($554) => {
              const $r = [];
              let l, wt;
              for (const $555 of $554) {
                const $556 = $u($555);
                l = $556[0];
                wt = $556[1];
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
  nearest_town = (x, y) => {
    return $b.min(WORLD_SITES, ((c) => ($b.abs($sub($get($get(WORLD_SITES, c), 0), x)) + $b.abs($sub($get($get(WORLD_SITES, c), 1), y)))), null);
  };
  $M.nearest_town = nearest_town;
  make_wasteland = (world, flags = []) => {
    let heapq, W, H, rng, elev, moist, cx, cy, level, peak, hill, wood, dry, g, y, sites, far_from_sites, _, cost, a, b, area, cid, x, sx, sy, reach, frng, open_ground, blocks, lid, tile, finds, spots, row, r, yy, start, goal, dist, prev, q, p, e, m, t, d, xx, dx, dy, n, nd;
    heapq = $req("heapq");
    { const $557 = WORLD_W, $558 = WORLD_H;
      W = $557;
      H = $558;
    }
    rng = random.Random($fmt1("%s:wasteland", $get(world, "seed")));
    { const $559 = fractal(rng, W, H), $560 = fractal(rng, W, H);
      elev = $559;
      moist = $560;
    }
    {
      const $561 = $get(WORLD_SITES, "crown");
      const $562 = $u($561);
      cx = $562[0];
      cy = $562[1];
    }
    level = (field, frac) => {
      let vals;
      vals = $b.sorted((($563) => {
        const $r = [];
        let row, v;
        for (const $564 of $563) {
          row = $564;
          for (const $565 of row) {
            v = $565;
            $r.push(v);
          }
        }
        return $r;
      })(field), null, null);
      return $get(vals, Math.trunc(($b.len(vals) * (1 - frac))));
    };
    { const $566 = level(elev, 0.05), $567 = level(elev, 0.16);
      peak = $566;
      hill = $567;
    }
    { const $568 = level(moist, 0.16), $569 = level(moist, 0.88);
      wood = $568;
      dry = $569;
    }
    g = [];
    for (let $570 = 0, $570e = H; $570 < $570e; $570 += 1) {
      y = $570;
      row = [];
      for (let $571 = 0, $571e = W; $571 < $571e; $571 += 1) {
        x = $571;
        { const $572 = $get($get(elev, y), x), $573 = $get($get(moist, y), x);
          e = $572;
          m = $573;
        }
        t = ($gt(e, peak) ? "mountain" : ($gt(e, hill) ? "hills" : ($gt(m, wood) ? "deadwood" : ($lt(m, dry) ? "ash" : "waste"))));
        d = math.hypot($sub(x, cx), $sub(y, cy));
        if (((9 <= d) && (d <= 11.2))) {
          t = "mountain";
        } else if (((d < 9) && (d > 1.5) && ($gt(e, hill) || $gt(m, dry)))) {
          t = "pink";
        } else if (((d < 9) && (t === "mountain"))) {
          t = "hills";
        }
        if (((y >= ((53 + (2.5 * math.sin((x / 7.0)))) + (3 * (e - 0.5)))) || ((x > 70) && (y > (42 + ((78 - x) * 0.4)))))) {
          t = "water";
        }
        $n.append(row, t);
      }
      $n.append(g, row);
    }
    for (let $574 = 0, $574e = H; $574 < $574e; $574 += 1) {
      y = $574;
      x = Math.trunc($b.round(((45 + (5 * math.sin((y / 8.0)))) + (2 * math.sin((y / 3.1))))));
      if ((($get($get(g, y), x) !== "water") && (math.hypot($sub(x, cx), $sub(y, cy)) > 11.5))) {
        $set($get(g, y), x, "water");
      }
    }
    sites = new $S(WORLD_SITES.values());
    far_from_sites = (x, y, n) => {
      return (($575) => {
        let sx, sy;
        for (const $576 of $575) {
          const $577 = $u($576);
          sx = $577[0];
          sy = $577[1];
          if (!((($b.abs($sub(x, sx)) + $b.abs($sub(y, sy))) > n))) return false;
        }
        return true;
      })(sites);
    };
    for (let $578 = 0, $578e = 9; $578 < $578e; $578 += 1) {
      _ = $578;
      { const $579 = rng.randrange(3, (W - 3)), $580 = rng.randrange(3, (H - 9));
        x = $579;
        y = $580;
      }
      if ((!($T(far_from_sites(x, y, 7))) || ($get($get(g, y), x) === "water"))) {
        continue;
      }
      r = rng.choice([1, 1.5, 2.2]);
      for (let $581 = $b.int($sub(y, r)), $581e = ($b.int($add(y, r)) + 1); $581 < $581e; $581 += 1) {
        yy = $581;
        for (let $582 = $b.int($sub(x, r)), $582e = ($b.int($add(x, r)) + 1); $582 < $582e; $582 += 1) {
          xx = $582;
          if (((math.hypot((xx - x), (yy - y)) <= r) && !$in($get($get(g, yy), xx), ["water", "mountain"]))) {
            $set($get(g, yy), xx, "glow");
          }
        }
      }
    }
    for (let $583 = 0, $583e = H; $583 < $583e; $583 += 1) {
      y = $583;
      for (let $584 = 0, $584e = W; $584 < $584e; $584 += 1) {
        x = $584;
        if (($in($get($get(g, y), x), ["waste", "ash"]) && (rng.random() < 0.02))) {
          $set($get(g, y), x, "ruin");
        } else if ((($get($get(g, y), x) === "waste") && (rng.random() < 0.5))) {
          $set($get(g, y), x, "waste2");
        }
      }
    }
    cost = (x, y) => {
      let t;
      t = $get($get(g, y), x);
      return $add($d(["water", 7, "mountain", 9, "deadwood", 3, "glow", 6, "pink", 2, "hills", 2, "road", 0.5, "bridge", 0.5]).get(t, 1.2), $mul(0.3, $get($get(elev, y), x)));
    };
    for (const $585 of ROADS) {
      const $586 = $u($585);
      a = $586[0];
      b = $586[1];
      { const $587 = $get(WORLD_SITES, a), $588 = $get(WORLD_SITES, b);
        start = $587;
        goal = $588;
      }
      { const $589 = $d([start, 0]), $590 = $d([]), $591 = [[0, start]];
        dist = $589;
        prev = $590;
        q = $591;
      }
      while ($T(q)) {
        {
          const $592 = heapq.heappop(q);
          const $593 = $u($592);
          d = $593[0];
          p = $593[1];
        }
        if ($eq(p, goal)) {
          break;
        }
        if ($gt(d, dist.get(p, 1000000000.0))) {
          continue;
        }
        for (const $594 of DIRS) {
          const $595 = $u($594);
          dx = $595[0];
          dy = $595[1];
          n = [$add($get(p, 0), dx), $add($get(p, 1), dy)];
          if (!(((($596) => (0 <= $596) && ($596 < W))($get(n, 0)) && (($597) => (0 <= $597) && ($597 < H))($get(n, 1))))) {
            continue;
          }
          if (($in(n, sites) && !$eq(n, goal))) {
            continue;
          }
          nd = $add(d, cost(...n));
          if ($lt(nd, dist.get(n, 1000000000.0))) {
            { const $598 = nd, $599 = p;
              $set(dist, n, $598);
              $set(prev, n, $599);
            }
            heapq.heappush(q, [nd, n]);
          }
        }
      }
      p = prev.get(goal);
      while (($T(p) && !$eq(p, start))) {
        {
          const $600 = p;
          const $601 = $u($600);
          x = $601[0];
          y = $601[1];
        }
        $set($get(g, y), x, ($in($get($get(g, y), x), ["water", "bridge"]) ? "bridge" : ((rng.random() < 0.25) ? "cracked" : "road")));
        p = prev.get(p);
      }
    }
    area = $K(Area, null, ["world", ["world"], g, "the wasteland"], {edge: "ash"});
    area.sites = $d([]);
    for (const $602 of WORLD_SITES.items()) {
      const $603 = $u($602);
      cid = $603[0];
      const $604 = $u($603[1]);
      x = $604[0];
      y = $604[1];
      $set($get(g, y), x, ("site_" + cid));
      $set(area.links, [x, y], ["town", cid]);
      $set(area.labels, [x, y], $get($get(CITIES, cid), "name"));
      $set(area.sites, [x, y], cid);
    }
    {
      const $605 = $get(WORLD_SITES, "vale");
      const $606 = $u($605);
      sx = $606[0];
      sy = $606[1];
    }
    area.start = (($607) => {
      let dx, dy;
      for (const $608 of $607) {
        const $609 = $u($608);
        dx = $609[0];
        dy = $609[1];
        if (!($in($get($get(g, $add(sy, dy)), $add(sx, dx)), WORLD_GROUND))) continue;
        return [$add(sx, dx), $add(sy, dy)];
      }
      return $stop();
    })(DIRS);
    reach = reachable(area, area.start, WORLD_GROUND);
    frng = random.Random($fmt1("%s:finds", $get(world, "seed")));
    open_ground = (x, y) => {
      return ($in([x, y], reach) && $in($get($get(g, y), x), ["waste", "waste2", "ash", "hills"]) && ((0 < x) && (x < (W - 1))) && ((0 < y) && (y < (H - 1))) && ($b.sum((($610) => {
        const $r = [];
        let dx, dy;
        for (const $611 of $610) {
          const $612 = $u($611);
          dx = $612[0];
          dy = $612[1];
          $r.push($in($get($get(g, $add(y, dy)), $add(x, dx)), WORLD_GROUND));
        }
        return $r;
      })(DIRS)) >= 3));
    };
    area.lairs = $d([]);
    blocks = (x, y, tile) => {
      let was, after;
      { const $613 = $get($get(g, y), x), $614 = tile;
        was = $613;
        $set($get(g, y), x, $614);
      }
      after = reachable(area, area.start, WORLD_GROUND);
      if (($b.len(after) !== ($b.len(reach) - 1))) {
        $set($get(g, y), x, was);
        return true;
      }
      reach = after;
      return false;
    };
    for (const $615 of [["sealed", "site_sealed"], ["mine", "site_mine"]]) {
      const $616 = $u($615);
      lid = $616[0];
      tile = $616[1];
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $618 = 0, $618e = H; $618 < $618e; $618 += 1) {
          y = $618;
          for (let $619 = 0, $619e = W; $619 < $619e; $619 += 1) {
            x = $619;
            if (!(($T(open_ground(x, y)) && ($get($get(g, y), x) === "hills") && $T(far_from_sites(x, y, 10)) && (($620) => {
              let lx, ly;
              for (const $621 of $620) {
                const $622 = $u($621);
                lx = $622[0];
                ly = $622[1];
                if (!(((Math.abs((x - lx)) + Math.abs((y - ly))) > 20))) return false;
              }
              return true;
            })(area.lairs.values())))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      if (!$T(spots)) {
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $624 = 0, $624e = H; $624 < $624e; $624 += 1) {
            y = $624;
            for (let $625 = 0, $625e = W; $625 < $625e; $625 += 1) {
              x = $625;
              if (!(($T(open_ground(x, y)) && $T(far_from_sites(x, y, 8))))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
      }
      frng.shuffle(spots);
      for (const $626 of spots) {
        const $627 = $u($626);
        x = $627[0];
        y = $627[1];
        if ($T(blocks(x, y, tile))) {
          continue;
        }
        break;
      }
      $set(area.links, [x, y], ["lair", lid]);
      $set(area.labels, [x, y], $get(LAIRS, lid).name);
      $set(area.lairs, lid, [x, y]);
      sites.add([x, y]);
    }
    finds = [];
    spots = (() => {
      const $r = [];
      let y, x;
      for (let $629 = 0, $629e = H; $629 < $629e; $629 += 1) {
        y = $629;
        for (let $630 = 0, $630e = W; $630 < $630e; $630 += 1) {
          x = $630;
          if (!(($T(open_ground(x, y)) && $T(far_from_sites(x, y, 4))))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    frng.shuffle(spots);
    for (const $631 of spots) {
      const $632 = $u($631);
      x = $632[0];
      y = $632[1];
      if (($b.len(finds) >= 26)) {
        break;
      }
      if ((!$in([x, y], reach) || (($633) => {
        let fx, fy;
        for (const $634 of $633) {
          const $635 = $u($634);
          fx = $635[0];
          fy = $635[1];
          if ((($b.abs($sub(x, fx)) + $b.abs($sub(y, fy))) < 6)) return true;
        }
        return false;
      })(finds) || $T(blocks(x, y, frng.choice(["shack", "shack", "skywreck", "wagonwreck"]))))) {
        continue;
      }
      $n.append(finds, [x, y]);
      if (!$in($fmt("loot:world:%d:%d", [x, y]), flags)) {
        area.loot.add([x, y]);
      }
    }
    return area;
  };
  $M.make_wasteland = make_wasteland;
  STABLE_ROWS = ["WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW", "WE.E.E.E.EWE.E.E..PPWSCCCCCCCSWKKK...SSSW", "W.........W.........W....3....W.RRRRR...W", "W.........W...2.....WT.T...T.TW.RR1RR..7W", "WE.E...E.EWE.E...E.SWT.T...T.TW.RRRRR..PW", "WWWWW.WWWWWWWWW.WWWWWWWWW.WWWWWWWWW.WWWWW", "W.......................................W", "+...6...................................W", "W.......................................W", "WWWWW.WWWWWWWWW.WWWWWWWWW.WWWWWWWWW.WWWWW", "WXXX......WSSSS.SSSSWKKKK.KKKKWPPPP.PPPPW", "W.........W.........W.........W.........W", "W....4....WCCCC.CCCCW...8.....W...9.....W", "WXX.....XXW....5....WKK.....KKWPP.PPP.PPW", "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW"];
  $M.STABLE_ROWS = STABLE_ROWS;
  STABLE_CAST = $d(["1", "overmare", "2", "healer", "3", "cook", "4", "smith", "5", "trader", "6", "friend", "7", "aide", "8", "engineer", "9", "gardener"]);
  $M.STABLE_CAST = STABLE_CAST;
  STABLE_ROOMS = [[[1, 1, 9, 4], "the living quarters"], [[11, 1, 19, 4], "the clinic"], [[21, 1, 29, 4], "the cafeteria"], [[31, 1, 39, 4], "the Overmare's office"], [[1, 6, 39, 8], "the atrium"], [[1, 10, 9, 13], "the armory"], [[11, 10, 19, 13], "the stores"], [[21, 10, 29, 13], "the reactor room"], [[31, 10, 39, 13], "hydroponics"]];
  $M.STABLE_ROOMS = STABLE_ROOMS;
  STABLE_DOOR = [1, 7];
  $M.STABLE_DOOR = STABLE_DOOR;
  STABLE_BED = [2, 2];
  $M.STABLE_BED = STABLE_BED;
  VALE_STABLE = $get($get(CITIES, "vale"), "stable_door");
  $M.VALE_STABLE = VALE_STABLE;
  stable_room = (x, y) => {
    let x0, y0, x1, y1, name;
    for (const $636 of STABLE_ROOMS) {
      const $637 = $u($636);
      const $638 = $u($637[0]);
      x0 = $638[0];
      y0 = $638[1];
      x1 = $638[2];
      y1 = $638[3];
      name = $637[1];
      if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
        return name;
      }
    }
    return "Stable Two";
  };
  $M.stable_room = stable_room;
  make_stable = (world) => {
    let tiles, g, spots, y, row, area, role, x, line, ch, m;
    tiles = $dict(ROOM_TILES, $d(["K", "console"]));
    { const $639 = [], $640 = [];
      g = $639;
      spots = $640;
    }
    { let $641n = 0; for (const $641 of STABLE_ROWS) {
      y = $641n++;
      row = $641;
      line = [];
      { let $642n = 0; for (const $642 of row) {
        x = $642n++;
        ch = $642;
        if ($n.isdigit(ch)) {
          $n.append(spots, [$get(STABLE_CAST, ch), x, y]);
          $n.append(line, "floor");
        } else {
          $n.append(line, tiles.get(ch, "floor"));
        }
      } }
      $n.append(g, line);
    } }
    area = Area("inside", ["stable"], g, "Stable Two");
    area.skin = $d(["wall", "vwall", "floor", "vfloor", "exit", "cogexit"]);
    area.city = "vale";
    area.kind_of = "stable";
    area.start = STABLE_DOOR;
    for (const $643 of spots) {
      const $644 = $u($643);
      role = $644[0];
      x = $644[1];
      y = $644[2];
      m = make_person(world, "stable", role, x, y);
      m.shop = $d(["smith", "smith", "trader", "trader"]).get(role);
      m.city = "vale";
      $n.append(area.mobs, m);
    }
    return area;
  };
  $M.make_stable = make_stable;
  MUSIC = $d(["hold", $d(["tempo", 300, "bar", 6, "chords", "G G C G  G Em A7 D", "lead", ["square", 0.5, 0.05], "melody", "\n            G4 - - B4 - D5 | D5 - - B4 - G4 | E5 - - D5 - C5 |\n            B4 - - - - .   | G4 - - B4 - D5 | E5 - - G5 - E5 |\n            C#5 - - E5 - A4 | D5 - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - - F2 - -"], ["square", 0.5, 0.03, ". . T4 . . F4"]], "drums", "k . . h . h"]), "wastes", $d(["tempo", 180, "bar", 8, "chords", "Dm Dm C Dm  Bb F C Dm", "lead", ["saw", 0.5, 0.04], "melody", "\n            D4 - - - F4 - A4 - | A4 - - - G4 - F4 - | E4 - - - G4 - C5 - |\n            D5 - - - - - . .   | D5 - C5 - Bb4 - A4 - | F4 - - - A4 - C5 - |\n            E4 - G4 - C5 - E4 - | D4 - - - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 . . . F2 . . ."], ["square", 0.25, 0.02, ". . T4 . . . . ."]], "drums", ". . . . k . . ."]), "pink", $d(["tempo", 200, "bar", 8, "chords", "Am Am Dm Am  F E Am E7", "lead", ["triangle", 0.5, 0.08], "melody", "\n            A5 - E5 - C5 - E5 - | A5 - - - G#5 - - - | F5 - D5 - A4 - D5 - |\n            E5 - - - C5 - - -   | F5 - E5 - D5 - C5 - | B4 - G#4 - E4 - - - |\n            A4 - C5 - E5 - A5 - | G#5 - - - E5 - - -", "voices", [["triangle", 0.5, 0.18, "R2 . . . F2 . . ."], ["square", 0.25, 0.02, ". . T5 . . . F5 ."]], "drums", ". . . . . . h ."]), "ruins", $d(["tempo", 220, "bar", 8, "chords", "Em Em F Em  Em Am F B7", "lead", ["saw", 0.5, 0.05], "melody", "\n            E4 - - - B3 - - -   | G4 - F#4 - E4 - - - | F4 - A4 - C5 - B4 - |\n            E4 - - - . . . .    | E5 - D5 - B4 - G4 - | A4 - C5 - E5 - - - |\n            F4 - - - A4 - C5 -  | B4 - - - D#4 - F#4 -", "voices", [["triangle", 0.5, 0.22, "R2 . . R2 . . F2 ."], ["square", 0.25, 0.02, ". . T4 . . . F4 ."]], "drums", "k . . s k . h s"]), "inside", $d(["tempo", 260, "bar", 8, "chords", "Am F C G  Am F E E7", "lead", ["triangle", 0.5, 0.09], "melody", "\n            A4 - C5 - E5 - C5 - | F4 - A4 - C5 - A4 - | G4 - C5 - E5 - G5 - |\n            G4 - B4 - D5 - - -  | A4 - - - E4 - A4 -  | F4 - A4 - C5 - - - |\n            E4 - G#4 - B4 - E5 - | D5 - C5 - B4 - G#4 -", "voices", [["triangle", 0.5, 0.18, "R2 . F2 . R3 . F2 ."]], "drums", ". . h . . . h ."]), "dungeon", $d(["tempo", 240, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A7 Dm", "lead", ["square", 0.25, 0.06], "melody", "\n            D4 - F4 - A4 - G#4 - | A4 - - - D4 - - -   | Bb4 - A4 - G4 - F4 - |\n            E4 - - - C#4 - E4 -  | D5 - - - A4 - - -   | G4 - Bb4 - D5 - Bb4 - |\n            A4 - C#5 - E5 - G5 - | F5 - E5 - D5 - - -", "voices", [["triangle", 0.5, 0.24, "R2 . R2 . R2 . F2 ."], ["square", 0.25, 0.02, ". T4 . . . T4 . ."]], "drums", "k . h . k k h s"]), "lair", $d(["tempo", 200, "bar", 8, "chords", "Cm Cm Ab G  Cm Fm G G7", "lead", ["saw", 0.5, 0.055], "melody", "\n            C4 - - - Eb4 - G4 -   | C5 - - - B4 - G4 -  | Ab4 - - - C5 - Eb5 - |\n            D5 - - - B4 - G4 -    | C5 - Eb5 - G5 - Eb5 - | F5 - - - Ab4 - C5 - |\n            B4 - D5 - G4 - - -    | G4 - F4 - Eb4 - D4 -", "voices", [["triangle", 0.5, 0.25, "R2 . R2 . R2 . R2 ."], ["square", 0.25, 0.025, ". . F4 . . . F4 ."]], "drums", "k . s . k k s s"])]);
  $M.MUSIC = MUSIC;
  TITLE = "Ashen Clover";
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
  HELP = "ASHEN CLOVER\n\nArrow keys / WASD   move; walk into foes to fight them,\n                    into ponies to talk, into doors to go in\nSpace               wait          Z  rest an hour\nTap or click        walk there; next to you: step, fight\n                    or talk; on you: wait\nE                   search here (Wisdom)\nF + direction       fire, throw or shoot\nC                   cast a spell or brew a potion\nU                   use, eat, light, wield or wear something\nI                   PipBuck: stats   J  PipBuck: quests\nM                   map of the town or wasteland\n+ / -               zoom\nV / B               sound / music    N  new game\nClosing the window   quits (saved)\n\nRules: everything that might fail is a d20 rolled under a\nstat: STR to hit or block in melee, DEX to shoot or dodge,\nCON against poison, INT for magic, WIS to notice, CHA to\nbargain. Foes never roll to hit: you roll to get out of the\nway. A foe two Hit Dice above your level gives you\nDisadvantage (roll twice, keep the worse), though bosses\ndon't. Armor soaks hits.\nAt 0 hit points you're Out of Action: roll on the table.\nWounds close by themselves, 1 HP every two hours, while\nyou're fed and not poisoned; rest, beds, healers and\npotions are quicker.\nDestiny Points save you from the worst, now and then.\n\nFood, lamp oil and ammunition have a usage die: after use,\nroll it; a 1 or 2 means it steps down (d12, d10, d8, d6,\nd4, gone). Caps are bottle caps: the wasteland's money.\n\nWalk off the edge of a town into the wasteland, a square\nat a time; walk onto a town to go in. Roads are safer.\nWalk into shacks and wrecks to dig through them. Glowing\ncraters give rads: each takes a point off the most HP you\ncan heal to, until Rad-Purge or a healer clears them.\n\nBring three Ministry passkeys to the Cathedral in\nColtchester before the Goddess wakes: midnight, the 21st\nday.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX fires, Y casts, LB uses, RB PipBuck, View map, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  OOFA = $d([1, "KO'd: just knocked out.", 2, "KO'd: just knocked out.", 3, "Fat Head: Disadvantage on everything for an hour.", 4, "Cracked Bones: STR, DEX and CON are 2 lower for a day.", 5, "Cracked Skull: INT and WIS are 2 lower for a day.", 6, "Crippled: STR or DEX is 2 lower for good.", 7, "Brain Damage: INT or WIS is 2 lower for good.", 8, "Scarred and Battered: CHA is 2 lower for good.", 9, "Limb Lost: DEX is 2 lower for good, until you find a prosthetic.", 10, "Dead."]);
  $M.OOFA = OOFA;
  SHOP_STOCK = $d(["smith", $add($add((($645) => {
    const $r = [];
    let w;
    for (const $646 of $645) {
      w = $646;
      $r.push(["weapon", w]);
    }
    return $r;
  })(["Combat Knife", "Spiked Bat", "Lead Pipe", "Spear", "Fire Axe", "Machete", "Sledgehammer", "Staff", "Pistol", "Slingshot", "Dart Gun"]), (($647) => {
    const $r = [];
    let a;
    for (const $648 of $647) {
      a = $648;
      $r.push(["armor", a]);
    }
    return $r;
  })(ARMOR)), (($649) => {
    const $r = [];
    let s;
    for (const $650 of $649) {
      s = $650;
      $r.push(["shield", s]);
    }
    return $r;
  })(SHIELDS)), "trader", $add((($651) => {
    const $r = [];
    let u;
    for (const $652 of $651) {
      u = $652;
      $r.push(["usage", u]);
    }
    return $r;
  })(["rations", "lamp oil", "bullets", "stones", "darts", "spark cells"]), [["count", "salve"], ["count", "antidote"], ["count", "radpurge"]]), "camp", $add((($653) => {
    const $r = [];
    let u;
    for (const $654 of $653) {
      u = $654;
      $r.push(["usage", u]);
    }
    return $r;
  })(["rations", "lamp oil", "bullets", "spark cells", "rifle rounds"]), [["count", "salve"], ["count", "radpurge"], ["weapon", "Spark Pistol"], ["weapon", "Hunting Rifle"], ["weapon", "Spark Rifle"]]), "stablehand", [["lizard", "the sky-wagon"]]]);
  $M.SHOP_STOCK = SHOP_STOCK;
  COUNT_COST = $d(["salve", 8, "antidote", 6, "radpurge", 12]);
  $M.COUNT_COST = COUNT_COST;
  LIZARD_COST = 60;
  $M.LIZARD_COST = LIZARD_COST;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["rest", "Rest", $attr(self, "rest")], ["search", "Search", $attr(self, "search")], ["fire", "Fire", $attr(self, "ready_fire")], ["cast", "Cast", $attr(self, "cast_menu")], ["use", "Use", $attr(self, "use_menu")], ["hero", "Hero", $attr(self, "show_sheet")], ["journal", "PipBuck", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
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
      return (($655) => {
        const $r = new $D();
        let s;
        for (const $656 of $655) {
          s = $656;
          $r.set(s, roll("2d6+5", rng));
        }
        return $r;
      })(STATS);
    }),
    make_hero: $static((name, sex, cls, stats) => {
      let c, hp, weapons, p;
      c = $get(CLASSES, cls);
      hp = (roll($fmt1("1d%d", $get(c, "hd"))) + 4);
      weapons = (($657) => {
        const $r = [];
        let w;
        for (const $658 of $657) {
          w = $658;
          if (!$T(w)) continue;
          $r.push(w);
        }
        return $r;
      })([$get(c, "melee"), $get(c, "ranged")]);
      p = $d(["name", name, "sex", sex, "cls", cls, "stats", $dict(stats), "level", 1, "hp", hp, "maxhp", hp, "destiny", 1, "coins", $add($get(c, "coins"), roll("1d10")), "melee", $get(c, "melee"), "ranged", $get(c, "ranged"), "weapons", weapons, "armor", $get(c, "wear"), "armors", ($T($get(c, "wear")) ? [$get(c, "wear")] : []), "shield", null, "shield_hits", 0, "usage", (($659) => {
        const $r = new $D();
        let k, v;
        for (const $660 of $659) {
          const $661 = $u($660);
          k = $661[0];
          v = $661[1];
          $r.set(k, v);
        }
        return $r;
      })($get(c, "items").items()), "count", $d(["salve", 1]), "stones", [], "lizard", false, "torch", false, "torch_turns", 0, "temp", [], "until", $d([]), "used", $d([]), "hungry", false, "held", 0, "poison", 0, "rads", 0, "heighten", 0]);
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
        lines = [$n.join("  ", (($662) => {
          const $r = [];
          let s;
          for (const $663 of $662) {
            s = $663;
            $r.push($fmt("%s %2d", [s, $get(st, s)]));
          }
          return $r;
        })($slice(STATS, null, 3))), $n.join("  ", (($664) => {
          const $r = [];
          let s;
          for (const $665 of $664) {
            s = $665;
            $r.push($fmt("%s %2d", [s, $get(st, s)]));
          }
          return $r;
        })($slice(STATS, 3))), "", $fmt("Hit die d%d (+4 to start)   Damage d%d", [$get(c, "hd"), $get(c, "dmg")]), $fmt1("Weapons: %s", $n.join(", ", (($666) => {
          const $r = [];
          let w;
          for (const $667 of $666) {
            w = $667;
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
            const $668 = who;
            const $669 = $u($668);
            n = $669[0];
            sex = $669[1];
            att = $669[2];
            cls = $669[3];
            st = $669[4];
          }
          who = [$or($slice($n.join(" ", $n.split(n)), null, 28), () => "Nameless"), sex, cls, st];
        }
        done(who);
        return null;
      };
      self.shell.ask_hero(title, $d(["heading", "Your wastelander", "sex", rng.choice("MF"), "attracted", null, "background", "Stable Dweller", "backgrounds", $b.list(CLASSES), "suggest", ((sex) => hero_name(rng, sex)), "roll", $attr(self, "roll_stats"), "sheet", sheet]), chosen);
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
        const $670 = who;
        const $671 = $u($670);
        name = $671[0];
        sex = $671[1];
        cls = $671[2];
        stats = $671[3];
      }
      self.world = generate_world(random.randrange(2147483648));
      self.cache = $d([]);
      self.p = self.make_hero(name, sex, cls, stats);
      self.flags = new $S();
      self.topics = new $S();
      self.notes = [];
      self.turn = 0;
      self.tallies = $d([]);
      self.city = "vale";
      self.city_pos = $d([]);
      self.seen = $d([]);
      self.surface = null;
      self.reset_view();
      self.shell.log_clear();
      area = self.get_area(["stable"]);
      $set(self.city_pos, "vale", [($get(VALE_STABLE, 0) - 1), $get(VALE_STABLE, 1)]);
      { const $672 = area, $673 = $b.list(STABLE_BED);
        self.area = $672;
        self.pos = $673;
      }
      self.say("Stable Two, under Clover Vale. The first day.", "quest");
      self.say($mod(ORIGIN.get(cls, $get(ORIGIN, null)), name));
      self.say("Overmare Bright Ledger waits in her office, at the east end of the Stable. Walk into ponies to talk to them.", "talk");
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
      for (const $674 of ["name", "cls", "stats", "hp", "maxhp", "level", "usage"]) {
        k = $674;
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
      self.city = g.get("city", "vale");
      if (!$in(self.city, CITIES)) {
        throw $err("ValueError", "bad city");
      }
      self.city_pos = (($675) => {
        const $r = new $D();
        let k, v;
        for (const $676 of $675) {
          const $677 = $u($676);
          k = $677[0];
          v = $677[1];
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
      self.pos = (($678) => {
        const $r = [];
        let v;
        for (const $679 of $678) {
          v = $679;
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
      self.say($fmt("%s, %s.", [$get($get(CITIES, self.city), "name"), self.date_text()]), "quest");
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
      for (const $680 of self.cache.items()) {
        const $681 = $u($680);
        k = $681[0];
        a = $681[1];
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
        if (((cid === "colt") && $in("ward_open", self.flags))) {
          {
            const $682 = $get($get(CITIES, cid), "lair_door");
            const $683 = $u($682);
            x = $683[0];
            y = $683[1];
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
          for (let $685 = 0, $685e = area.h; $685 < $685e; $685 += 1) {
            y = $685;
            for (let $686 = 0, $686e = area.w; $686 < $686e; $686 += 1) {
              x = $686;
              if (!($in($get($get(area.grid, y), x), lit))) continue;
              for (let $687 = -3, $687e = 4; $687 < $687e; $687 += 1) {
                dx = $687;
                for (let $688 = -3, $688e = 4; $688 < $688e; $688 += 1) {
                  dy = $688;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
                  $r.add([(x + dx), (y + dy)]);
                }
              }
            }
          }
          return $r;
        })();
      } else if (($get(key, 0) === "stable")) {
        area = make_stable(w);
      } else if (($get(key, 0) === "world")) {
        area = make_wasteland(w, self.flags);
        if ($in("world", self.seen)) {
          try {
            area.seen = unpack_bits($get(self.seen, "world"), $mul(area.w, area.h));
          } catch ($e) {
            if (!$caught($e, ["ValueError", "zlib.error"])) throw $e;
          }
        }
      } else if (($get(key, 0) === "bld")) {
        { const $689 = $get(key, 1), $690 = $get(key, 2);
          cid = $689;
          sid = $690;
        }
        if ((!$in(cid, CITIES) || !$in(sid, $get($get(CITIES, cid), "sites")))) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, cid, sid, self.flags);
      } else if (($get(key, 0) === "dun")) {
        { const $691 = $get(key, 1), $692 = $b.int($get(key, 2));
          lid = $691;
          level = $692;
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
        for (let $694 = 0, $694e = area.h; $694 < $694e; $694 += 1) {
          y = $694;
          for (let $695 = 0, $695e = area.w; $695 < $695e; $695 += 1) {
            x = $695;
            if (!(($in($get($get(area.grid, y), x), ["pave", "road", "cracked", "square", "weeds", "path"]) && ((2 < x) && (x < 61)) && ((2 < y) && (y < 45))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      doorsteps = (($696) => {
        const $r = new $S();
        let x, y, dx, dy;
        for (const $697 of $696) {
          const $698 = $u($697);
          x = $698[0];
          y = $698[1];
          for (const $699 of DIRS) {
            const $700 = $u($699);
            dx = $700[0];
            dy = $700[1];
            $r.add([$add(x, dx), $add(y, dy)]);
          }
        }
        return $r;
      })(area.links);
      ground = (($701) => {
        const $r = [];
        let s;
        for (const $702 of $701) {
          s = $702;
          if (!(!$in(s, doorsteps))) continue;
          $r.push(s);
        }
        return $r;
      })(ground);
      doors = (($703) => {
        const $r = [];
        let pos, l;
        for (const $704 of $703) {
          const $705 = $u($704);
          pos = $705[0];
          l = $705[1];
          if (!(($get(l, 0) === "bld"))) continue;
          $r.push(pos);
        }
        return $r;
      })(area.links.items());
      area.folk = [];
      for (let $706 = 0, $706e = $get(spec, "folk"); $706 < $706e; $706 += 1) {
        i = $706;
        near = (($707) => {
          const $r = [];
          let s;
          for (const $708 of $707) {
            s = $708;
            if (!(($T(doors) && ($b.min((($709) => {
              const $r = [];
              let d;
              for (const $710 of $709) {
                d = $710;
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
          const $711 = rng.choice(near);
          const $712 = $u($711);
          x = $712[0];
          y = $712[1];
        }
        if ($T(area.mob_at(x, y))) {
          continue;
        }
        m = make_folk(self.world, cid, rng, i, x, y);
        $n.append(area.folk, m);
        $n.append(area.mobs, m);
      }
      {
        const $713 = ARRIVE;
        const $714 = $u($713);
        ax = $714[0];
        ay = $714[1];
      }
      far = (($715) => {
        const $r = [];
        let s;
        for (const $716 of $715) {
          s = $716;
          if (!((($b.abs($sub($get(s, 0), ax)) + $b.abs($sub($get(s, 1), ay))) > 14))) continue;
          $r.push(s);
        }
        return $r;
      })(ground);
      for (let $717 = 0, $717e = $get(spec, "hostiles"); $717 < $717e; $717 += 1) {
        _ = $717;
        if (!$T(far)) {
          break;
        }
        {
          const $718 = rng.choice(far);
          const $719 = $u($718);
          x = $719[0];
          y = $719[1];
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
      if ($eq(self.area.key, ["stable"])) {
        self.out_of_stable();
        return null;
      }
      cid = $or(self.area.city, () => self.city);
      city = self.get_area(["city", cid]);
      self.cache = (($720) => {
        const $r = new $D();
        let k, v;
        for (const $721 of $720) {
          const $722 = $u($721);
          k = $722[0];
          v = $722[1];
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
      } else if ((kind === "stable")) {
        $set(self.city_pos, self.city, $b.list(self.pos));
        area = self.get_area(["stable"]);
        self.say("The cog rolls aside for you, grinding, and you go back into Stable Two.", "info");
        self.enter(area, STABLE_DOOR, "stairs");
      } else if ((kind === "town")) {
        self.enter_town($get(link, 1), $sub(x, $get(self.pos, 0)), $sub(y, $get(self.pos, 1)));
      }
      return null;
    },
    out_of_stable: function () {
      const self = this;
      let city;
      city = self.get_area(["city", "vale"]);
      self.city = "vale";
      self.enter(city, $or(self.city_pos.get("vale"), () => city.start), "stairs");
      if (!$in("been:vale", self.flags)) {
        self.flags.add("been:vale");
        self.say("The great cog rolls aside with a scream of old steel, and you step out under the sky for the first time. It isn't blue. It's a lid of grey cloud, from one edge of the world to the other.", "quest");
        self.say($get($get(CITIES, "vale"), "intro"), "info");
        self.say("Find the Mayor of New Clover: the Town Hall is in the middle of town, north of the old Lantern Hall. Walk off the edge of the town into the wasteland, when you're ready.", "talk");
      } else {
        self.say("You climb out of Stable Two into Clover Vale.", "info");
      }
      return null;
    },
    leave_town: function (dx, dy) {
      const self = this;
      let here, items, cid, hours;
      if (!($T($get(self.p, "lizard")))) {
        self.to_wasteland(dx, dy);
        return null;
      }
      here = self.city;
      items = [["Walk out into the wasteland", (() => self.to_wasteland(dx, dy))]];
      for (const $723 of CITY_ORDER) {
        cid = $723;
        if ((!$eq(cid, here) && $in(("been:" + cid), self.flags))) {
          hours = $mul(flight_days(here, cid), 12);
          $n.append(items, [$fmt("Fly to %s with Calamity (%d hours)", [$get($get(CITIES, cid), "name"), hours]), (($cid) => ((cid = $cid) => self.travel_to(cid)))(cid)]);
        }
      }
      $n.append(items, [$fmt1("Stay in %s", $get($get(CITIES, here), "name")), (() => null)]);
      self.open_menu($fmt1("Leaving %s", $get($get(CITIES, here), "name")), items);
      return null;
    },
    to_wasteland: function (dx, dy) {
      const self = this;
      let cid, w, sx, sy, spots, pos;
      cid = self.city;
      $set(self.city_pos, cid, $b.list(self.pos));
      self.cache = (($724) => {
        const $r = new $D();
        let k, v;
        for (const $725 of $724) {
          const $726 = $u($725);
          k = $726[0];
          v = $726[1];
          if (!($in($get(k, 0), ["city", "world", "stable"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      w = self.get_area(["world"]);
      {
        const $727 = $get(WORLD_SITES, cid);
        const $728 = $u($727);
        sx = $728[0];
        sy = $728[1];
      }
      spots = $add([[$add(sx, dx), $add(sy, dy)]], (($729) => {
        const $r = [];
        let ex, ey;
        for (const $730 of $729) {
          const $731 = $u($730);
          ex = $731[0];
          ey = $731[1];
          $r.push([$add(sx, ex), $add(sy, ey)]);
        }
        return $r;
      })(DIRS));
      pos = (($732) => {
        let p;
        for (const $733 of $732) {
          p = $733;
          if (!(($T(w.inside(...p)) && $in($get($get(w.grid, $get(p, 1)), $get(p, 0)), WORLD_GROUND) && !($T(w.mob_at(...p)))))) continue;
          return p;
        }
        return [sx, sy];
      })(spots);
      self.enter(w, pos, "door");
      self.say($fmt1("You leave %s for the wasteland. (Towns are red on the map: M.)", $get($get(CITIES, cid), "name")), "info");
      return null;
    },
    enter_town: function (cid, dx, dy) {
      const self = this;
      let city, target, reach, pos;
      self.city = cid;
      self.cache = (($734) => {
        const $r = new $D();
        let k, v;
        for (const $735 of $734) {
          const $736 = $u($735);
          k = $736[0];
          v = $736[1];
          if (!($in($get(k, 0), ["city", "world", "stable"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      city = self.get_area(["city", cid]);
      target = [((dx < 0) ? (CITY_W - 2) : ((dx > 0) ? 1 : $get(STREET_X, 3))), ((dy < 0) ? (CITY_H - 2) : ((dy > 0) ? 1 : $get(STREET_Y, 2)))];
      reach = $getattr(city, "reach", null);
      if ((reach == null)) {
        {
          const $739 = (($737) => {
          const $r = [];
          let p;
          for (const $738 of $737) {
            p = $738;
            if (!(!$in(p, city.links))) continue;
            $r.push(p);
          }
          return $r;
        })(reachable(city, ARRIVE, CITY_GROUND));
          reach = $739;
          city.reach = $739;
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
        tip = $d(["metro", "The Tower Market is in the south-west blocks: free ponies, and Homage.", "crown", "The Steel Rangers' bunker is in the north. They talk to civilians. Sometimes.", "port", "The fishers' camp is in the middle of town: free ponies.", "colt", "Rebels hide in a cellar in the south-west blocks. Find them."]).get(cid);
        if ($T(tip)) {
          self.say(tip, "talk");
        }
      }
      return null;
    },
    on_entering: function (area) {
      const self = this;
      if (((area.kind_of === "pen") && (($740) => {
        let m;
        for (const $741 of $740) {
          m = $741;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(area.mobs))) {
        self.say("Chains, straw, and the smell of despair. A slaver turns, whip in her teeth.", "bad");
      } else if (((area.kind_of === "pen") && (($742) => {
        let m;
        for (const $743 of $742) {
          m = $743;
          if ((m.role === "captive")) return true;
        }
        return false;
      })(area.mobs))) {
        self.say("The captives look up. Walk into them to set them free.", "info");
      } else if ((area.kind_of === "rebels")) {
        self.say("A hidden cellar: blankets, crates of stolen hay, and very sharp knives.", "info");
      }
      return null;
    },
    at_lair: function (cid, x, y) {
      const self = this;
      let lair, n;
      lair = $get(LAIRS, cid);
      if (((cid === "colt") && !$in("ward_open", self.flags))) {
        n = $b.len($get(self.p, "stones"));
        if ((n < 3)) {
          self.say($fmt1("The Ministry seal hums up as you come near: a wall of cold blue light across the Cathedral's steps. A voice from nowhere says ACCESS DENIED. (%s)", (n ? $fmt("You carry %d passkey%s; it wants three.", [n, ((n === 1) ? "" : "s")]) : "It wants three passkeys.")), "bad");
          self.sound.play("spell");
          if (!($T($get($K(self.test, self, ["WIS"], {label: "Wisdom, to stay back"}), 0)))) {
            self.say("You touch it anyway. It burns!", "bad");
            self.take_damage(roll("1d6"), "The seal");
          }
          self.render();
          return null;
        }
        self.flags.add("ward_open");
        $set($get(self.area.grid, y), x, "ward_open");
        self.sound.play("quest");
        self.say("The three passkeys chirp in your saddlebags. ACCESS GRANTED, says the voice, and the blue wall folds away. The way into the Cathedral is clear.", "quest");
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
      if ((lid === "metro")) {
        self.say("You climb through the hole into the broken tower. Something howls overhead.", "info");
      } else if ((lid === "crown")) {
        self.say("The air below is sweet as candy floss. Keep out of the pink.", "info");
      } else if ((lid === "sealed")) {
        self.say("The cog door was forced long ago. Inside, the lights still flicker, your PipBuck clicks, and something in a blue jumpsuit shuffles out of sight.", "info");
      } else if ((lid === "mine")) {
        self.say("The mine smells of smoke and blood. Somewhere below, raiders are laughing.", "info");
      }
      self.enter(area, area.start, "stairs");
      if ((!($T(self.light_radius())) || (self.light_radius() <= 2))) {
        self.say("It's dark in here. (Light your lantern: U.)", "info");
      }
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, up, area, key, pos;
      {
        const $745 = self.area.key;
        const $746 = $u($745);
        _ = $746[0];
        lid = $746[1];
        level = $746[2];
      }
      up = ($get(LAIRS, lid).theme === "tower");
      if (($add(level, delta) === 0)) {
        {
          const $747 = self.surface;
          const $748 = $u($747);
          key = $748[0];
          pos = $748[1];
        }
        self.cache = (($749) => {
          const $r = new $D();
          let k, v;
          for (const $750 of $749) {
            const $751 = $u($750);
            k = $751[0];
            v = $751[1];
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
      for (const $752 of re.findall("\\b[A-Z][A-Z'-]+(?: [A-Z][A-Z'-]+)*\\b", text)) {
        w = $752;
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
      for (const $753 of $get(p, "temp")) {
        const $754 = $u($753);
        stat_ = $754[0];
        n = $754[1];
        until = $754[2];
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
        { const $755 = p, $756 = "heighten"; $set($755, $756, ($get($755, $756) - 1)); }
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
      if (((s === "INT") && ($get(p, "cls") === "Pegasus"))) {
        adv = (adv + 1);
      }
      adv = $max2(-1, $min2(1, adv));
      dice = (() => {
        const $r = [];
        let _;
        for (let $758 = 0, $758e = ($T(adv) ? 2 : 1); $758 < $758e; $758 += 1) {
          _ = $758;
          $r.push(random.randint(1, 20));
        }
        return $r;
      })();
      r = ((adv > 0) ? $b.min(dice) : $b.max(dice));
      ok = ((r !== 20) && ((r === 1) || $lt($add(r, penalty), v)));
      if (!$T(quiet)) {
        how = ((adv > 0) ? " with Advantage" : ((adv < 0) ? " with Disadvantage" : ""));
        rolled = $n.join(" and ", (($759) => {
          const $r = [];
          let d;
          for (const $760 of $759) {
            d = $760;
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
        { const $761 = p, $762 = "destiny"; $set($761, $762, ($get($761, $762) + 1)); }
        self.say($fmt("%s A Destiny Point (%d).", [why, $get(p, "destiny")]), "gold");
        return null;
      }
      { const $763 = p, $764 = "level"; $set($763, $764, ($get($763, $764) + 1)); }
      c = $get(CLASSES, $get(p, "cls"));
      gain = $max2(1, roll($fmt1("1d%d", $get(c, "hd"))));
      { const $765 = p, $766 = "maxhp"; $set($765, $766, $iadd($get($765, $766), gain)); }
      { const $767 = p, $768 = "hp"; $set($767, $768, $iadd($get($767, $768), gain)); }
      { const $769 = p, $770 = "destiny"; $set($769, $770, ($get($769, $770) + 1)); }
      up = [];
      for (const $771 of STATS) {
        s = $771;
        st = $get(p, "stats");
        if (($gt(random.randint(1, 20), $get(st, s)) || ($in(s, $get(c, "twice")) && $gt(random.randint(1, 20), $get(st, s))))) {
          { const $772 = st, $773 = s; $set($772, $773, ($get($772, $773) + 1)); }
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
      if ((($get(p, "melee") === "Hooves") && !$in($get(p, "cls"), ["Steel Ranger", "Brawler"]))) {
        return $d([8, 6, 6, 4, 4, 1]).get(d, d);
      }
      return d;
    },
    in_class: function (weapon) {
      const self = this;
      let allowed;
      allowed = $get($get(CLASSES, $get(self.p, "cls")), "weapons");
      return ($eq(allowed, ALL_WEAPONS) || $in(weapon, allowed) || (weapon === "Hooves"));
    },
    armor_rp: function () {
      const self = this;
      let p, rp;
      p = self.p;
      rp = ($T($get(p, "armor")) ? $get($get(ARMOR, $get(p, "armor")), 0) : 0);
      if (($get(p, "cls") === "Steel Ranger")) {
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
      { const $774 = Math.floor($modn(t, DAY) / 60), $775 = $modn(t, 60);
        h = $774;
        m = $775;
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
      for (let $776 = 0, $776e = minutes; $776 < $776e; $776 += 1) {
        _ = $776;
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
      if (($get(p, "cls") !== "Steel Ranger")) {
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
      self.say($fmt("Day %d. The Goddess %s.", [day, ((left <= 1) ? "wakes tonight!" : ((left === 2) ? "will wake tomorrow night" : $fmt1("will wake in %d days", left)))]), ((left < 5) ? "quest" : "info"));
      return null;
    },
    timers: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T($get(p, "poison"))) {
        { const $777 = p, $778 = "poison"; $set($777, $778, ($get($777, $778) - 1)); }
        if ((($mod($get(p, "poison"), 20) === 0) && ($get(p, "hp") > 1))) {
          { const $779 = p, $780 = "hp"; $set($779, $780, ($get($779, $780) - 1)); }
        }
      } else if ((($mod(self.turn, MEND_EVERY) === 0) && (($781) => (0 < $781) && $lt($781, self.top_hp()))($get(p, "hp")) && !($T($get(p, "hungry"))))) {
        { const $782 = p, $783 = "hp"; $set($782, $783, ($get($782, $783) + 1)); }
      }
      if (($T($get(p, "torch")) && $T($getattr(self, "area", null)) && $T(self.area.dark))) {
        { const $784 = p, $785 = "torch_turns"; $set($784, $785, ($get($784, $785) + 1)); }
        if (($get(p, "torch_turns") >= 60)) {
          $set(p, "torch_turns", 0);
          if (!($T(self.use_up("lamp oil", "Your lantern sputters, and you top it up")))) {
            $set(p, "torch", false);
          } else if (!($T($get(p, "usage").get("lamp oil")))) {
            $set(p, "torch", false);
            self.say("Your lantern gutters out: no more oil.", "bad");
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
          if (((item === "spark cells") && ($get(self.p, "cls") === "Pegasus") && !($gt($get(self.p, "until").get("juice", 0), self.turn)))) {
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
    turn_page: function (d) {
      const self = this;
      let n;
      n = $add($getattr(self, "text_page", 0), d);
      if (!(((0 <= n) && $lt(n, $getattr(self, "text_pages_n", 1))))) {
        return false;
      }
      self.text_page = n;
      self.render();
      return true;
    },
    move: function (dx, dy) {
      const self = this;
      let p, a, x, y, mob, t, link, slow, ok, _, behind, label, desc;
      if (!($T(self.ready()))) {
        return null;
      }
      { const $786 = self.p, $787 = self.area;
        p = $786;
        a = $787;
      }
      if ($T($get(p, "held"))) {
        {
          const $789 = $K(self.test, self, ["STR"], {label: "Strength, breaking free", physical: true});
          const $790 = $u($789);
          ok = $790[0];
          _ = $790[1];
        }
        if ($T(ok)) {
          $set(p, "held", 0);
          self.say("You tear yourself free!", "good");
        } else {
          { const $791 = p, $792 = "held"; $set($791, $792, ($get($791, $792) - 1)); }
          self.say("You struggle, and stay stuck.", "bad");
          self.end_turn();
          return null;
        }
      }
      { const $793 = $add($get(self.pos, 0), dx), $794 = $add($get(self.pos, 1), dy);
        x = $793;
        y = $794;
      }
      if (!($T(a.inside(x, y)))) {
        if ((a.kind === "inside")) {
          self.go_outside();
        } else if ((a.kind === "city")) {
          self.leave_town(dx, dy);
        } else if ((a.kind === "world")) {
          self.say("The wasteland goes on and on that way, and there's nothing in it for you.", "info");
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
          const $795 = $get(a.landmark, [x, y]);
          const $796 = $u($795);
          label = $796[0];
          desc = $796[1];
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
          const $798 = $K(self.test, self, ["INT"], {label: "Intelligence, watching your step"});
          const $799 = $u($798);
          ok = $799[0];
          _ = $799[1];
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
        $K(self.pass_time, self, [(WORLD_STEP - 1)], {quiet: true});
        if ($T(self.overlay)) {
          return null;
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
      { const $801 = self.area, $802 = self.p;
        a = $801;
        p = $802;
      }
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        self.say("Click. A trap!", "bad");
        self.flash(x, y);
        {
          const $804 = $K(self.test, self, ["DEX"], {label: "Dexterity, jumping clear", physical: true});
          const $805 = $u($804);
          ok = $805[0];
          _ = $805[1];
        }
        if (!$T(ok)) {
          $K(self.take_damage, self, [roll($get(HD_DAMAGE, Math.min(4, (1 + Math.floor($get(self.p, "level") / 2))))), "The trap"], {armor: false});
        }
        return false;
      }
      t = $get($get(a.grid, y), x);
      if ((t === "glyph")) {
        if (!($T($get($K(self.test, self, ["WIS"], {label: "Wisdom, against the glyph", quiet: true}), 0)))) {
          self.say("The glyph flares: pink sparks bite you.", "bad");
          $K(self.take_damage, self, [roll("1d4"), "The glyph"], {armor: false});
        }
      } else if ((t === "glow")) {
        if (($get(p, "cls") === "Steel Ranger")) {
          self.say("Your armor's counter ticks. Inside it, you're fine.", "info");
        } else if ($T($get($K(self.test, self, ["CON"], {label: "Constitution, against the glow", adv: (($get(p, "cls") === "Brawler") ? 1 : 0)}), 0))) {
          self.say("Your PipBuck clicks. You hurry through.", "info");
          self.irradiate(1);
        } else {
          self.say("Your PipBuck's clicking turns to a roar. Your teeth ache. Radiation!", "bad");
          self.irradiate((roll("1d4") + 1));
        }
      } else if ((t === "ooze" || t === "pink")) {
        if ((($get(p, "cls") !== "Steel Ranger") && !($T($get($K(self.test, self, ["CON"], {label: "Constitution, against the pink cloud", adv: (($get(p, "cls") === "Brawler") ? 1 : 0)}), 0))))) {
          $set(p, "poison", $max2($get(p, "poison"), 60));
          self.say("You breathe the pink. It's sweet, and it burns. Poisoned!", "bad");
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
      { const $811 = self.area, $812 = self.p;
        a = $811;
        p = $812;
      }
      item = $n.pop(a.items, [x, y], null);
      if ((item == null)) {
        return null;
      }
      if ((item === "coins")) {
        n = $mul(roll("2d6"), ((a.kind === "dungeon") ? 2 : 1));
        { const $813 = p, $814 = "coins"; $set($813, $814, $iadd($get($813, $814), n)); }
        self.sound.play("gold");
        self.say($fmt1("Caps! (+%d)", n), "gold");
      } else if ((item === "salve")) {
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        self.say("A healing potion.", "good");
      } else if ((item === "food")) {
        $set($get(p, "usage"), "rations", $max2(8, $get(p, "usage").get("rations", 0)));
        self.say($fmt1("Tinned oats and a crumbly old snack cake, still good. (Rations d%d.)", $get($get(p, "usage"), "rations")), "good");
      } else if ((item === "torch")) {
        $set($get(p, "usage"), "lamp oil", $max2(6, $get(p, "usage").get("lamp oil", 0)));
        self.say($fmt1("A flask of lamp oil. (d%d)", $get($get(p, "usage"), "lamp oil")), "good");
      } else if ((item === "ammo")) {
        self.find_ammo();
      } else if ((item === "gear")) {
        n = $mul(roll("1d6"), 3);
        { const $815 = p, $816 = "coins"; $set($815, $816, $iadd($get($815, $816), n)); }
        self.say($fmt1("Old-world circuit boards and copper wire: worth %d caps to any trader. You pocket them.", n), "gold");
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
        self.say($fmt1("A Ministry passkey! A card of brass and enamel, still warm from its keeper. (%d of 3)", $b.len($get(p, "stones"))), "quest");
        self.level_up("You've beaten one of Red Eye's lieutenants.");
        if (($b.len($get(p, "stones")) === 3)) {
          self.say("Three passkeys. The seal on the Cathedral in Coltchester will open for you now.", "quest");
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
      ammo = ($T(ammo) ? ammo : random.choice(["bullets", "stones", "darts", "spark cells"]));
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
      what = $d(["water", "Black water, and things moving under it.", "rubble", "A heap of broken stone and rebar.", "wreck", "A rusted wagon, long since stripped.", "wreck2", "A burned-out cart, full of birds' nests.", "bus", "A sky-carriage, crashed on its side. Somepony lives in it.", "tree", "A tree, growing out of the road.", "tree_dead", "A dead tree, grey as ash.", "bush", "A thicket of brambles and wild roses.", "lamp", "A rusted street lamp. Nopony remembers it lit.", "sign", "A sign, its words long since rusted away.", "hydrant", "A red iron stump. Water once came out of it.", "campfire", "A fire, crackling. It's warm.", "tent", "A patched tent. Somepony's home.", "palisade", "A wall of sharpened stakes.", "garden", "Carrots, squash and tomatoes, carefully tended.", "forge", "The forge roars.", "cauldron", "Something green, bubbling. It smells of mint.", "bars", "Iron bars.", "throne", "A throne of black iron.", "gate", "A gate.", "ward", "The Ministry seal.", "console", "Old machines, still blinking."]).get(t);
      if ($n.startswith(t, "b_")) {
        what = "A ruin, its doors long gone or bricked up.";
      }
      if ((a.kind === "world")) {
        what = WORLD_LOOK.get(t, what);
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
      { const $817 = self.area, $818 = self.p;
        a = $817;
        p = $818;
      }
      a.loot.discard([x, y]);
      key = a.key;
      if ((a.kind === "world")) {
        self.flags.add($fmt("loot:world:%d:%d", [x, y]));
        self.say(FIND_TEXT.get($get($get(a.grid, y), x), "You dig through it."), "info");
        $K(self.pass_time, self, [19], {quiet: true});
      } else if ((a.kind === "dungeon")) {
        self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(key, 1), $get(key, 2), x, y]));
        $set($get(a.grid, y), x, "rubble_low");
      } else {
        self.flags.add($fmt("loot:%s:%s:%d:%d", [$get(key, 1), $get(key, 2), x, y]));
        $set($get(a.grid, y), x, "floor");
      }
      self.sound.play("gold");
      r = random.random();
      bonus = (($get(p, "cls") === "Stable Dweller") ? 1 : 0);
      n = $add($mul(roll("2d10"), $max2(1, $get(p, "level"))), $mul(bonus, roll("2d6")));
      { const $820 = p, $821 = "coins"; $set($820, $821, $iadd($get($820, $821), n)); }
      found = [$fmt1("%d caps", n)];
      if ((r < 0.3)) {
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        $n.append(found, "a healing potion");
      } else if ((r < 0.5)) {
        self.find_ammo();
      } else if ((r < 0.62)) {
        $set($get(p, "usage"), "lamp oil", $max2(6, $get(p, "usage").get("lamp oil", 0)));
        $n.append(found, "lamp oil");
      } else if ((r < (0.72 + (0.1 * bonus)))) {
        w = random.choice(["Fire Axe", "Machete", "Spear", "Lead Pipe", "Pistol", "Spark Pistol", "Hunting Rifle", "Spark Rifle"]);
        if (!$in(w, $get(p, "weapons"))) {
          $n.append($get(p, "weapons"), w);
          $n.append(found, $get(WEAPONS, w).desc);
        }
      } else if ((r < 0.8)) {
        arm = random.choice(["scrap barding", "combat barding", "riot shield"]);
        if ($in(arm, SHIELDS)) {
          if (!($T($get(p, "shield")))) {
            { const $822 = arm, $823 = $get($get(SHIELDS, arm), 0);
              $set(p, "shield", $822);
              $set(p, "shield_hits", $823);
            }
            $n.append(found, ("a " + arm));
          }
        } else if (!$in(arm, $get(p, "armors"))) {
          $n.append($get(p, "armors"), arm);
          $n.append(found, arm);
        }
      }
      if (((a.kind === "world") && (random.random() < 0.3))) {
        $set($get(p, "count"), "radpurge", ($get(p, "count").get("radpurge", 0) + 1));
        $n.append(found, "a dose of Rad-Purge");
      }
      self.say($fmt("%s: %s.", [((a.kind === "world") ? "You find" : "You break it open"), $n.join(", ", found)]), "gold");
      self.end_turn();
      return null;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, day, now, mob;
      { const $824 = self.p, $825 = self.area;
        p = $824;
        a = $825;
      }
      before = self.phase();
      day = $get(self.clock(), 0);
      self.turn = (self.turn + 1);
      if (!$eq($get(self.clock(), 0), day)) {
        self.new_day();
      }
      self.timers();
      now = self.phase();
      if ((!$eq(now, before) && $in(a.kind, ["city", "world"]))) {
        self.say($mod($get($d(["dawn", "Grey dawn over %s.", "day", "The cloud brightens to day over %s.", "dusk", "The cloud goes red with sunset over %s.", "night", "Night in %s. Far off, the Goddess sings."]), now), ((a.kind === "world") ? "the wasteland" : $get($get(CITIES, self.city), "name"))), "info");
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
      for (const $826 of $b.list(a.mobs)) {
        mob = $826;
        if (($T(self.overlay) || ($get(p, "hp") <= 0) || (self.area !== a))) {
          return null;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.monster_act(mob);
        } else if ((mob.role === "toll")) {
          self.toll_step(mob);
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
        return ($in(t, WORLD_GROUND) && !$in([x, y], a.links));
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
          const $827 = self.pos;
          const $828 = $u($827);
          px = $828[0];
          py = $828[1];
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
      for (let $829 = 0, $829e = steps; $829 < $829e; $829 += 1) {
        _ = $829;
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
        const $830 = self.pos;
        const $831 = $u($830);
        px = $831[0];
        py = $831[1];
      }
      { const $832 = $sub(px, mob.x), $833 = $sub(py, mob.y);
        dx = $832;
        dy = $833;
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
        for (const $834 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $835 = $u($834);
          sx = $835[0];
          sy = $835[1];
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
        self.fly(self.line_path([mob.x, mob.y], [px, py]), $d(["raidergun", "slug", "digger", "stone", "junkbot", "junk", "magister", "lightning", "goddess", "goldfire"]).get(mob.kind, "bolt"));
        $K(self.monster_attack, self, [mob], {ranged: true});
        return true;
      }
      order = ((dist <= 16) ? $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null) : [random.choice(DIRS)]);
      for (const $838 of $slice(order, null, 2)) {
        const $839 = $u($838);
        sx = $839[0];
        sy = $839[1];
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
      cry = $d(["grimjaw", "Grimjaw rears up on his heap of gems and howls: 'LITTLE PONY! GRIMJAW WILL WEAR YOUR HOOVES ON A NECKLACE!'", "magister", "The Hollow Magister's voice crackles from a dozen old speakers: 'A living subject. How untidy. Hold still while I take notes.'", "sawtooth", "Sawtooth swings her chain and laughs: 'Another little pony for the pens! Red Eye pays double for the ones with spirit!'", "goddess", "The Goddess unfolds her wings, and a thousand voices speak at once, gently: 'Little one. You have come so far, and you are so alone. Join us.'"]).get(mob.kind);
      if ($T(cry)) {
        self.say(cry, "mad");
        self.sound.play(((mob.kind === "goddess") ? "horror" : "fire"));
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, cid, px, py, rate, kinds, _, x, y;
      a = self.area;
      cid = self.city;
      {
        const $840 = self.pos;
        const $841 = $u($840);
        px = $841[0];
        py = $841[1];
      }
      a.mobs = (($842) => {
        const $r = [];
        let m;
        for (const $843 of $842) {
          m = $843;
          if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 26)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      rate = ((self.phase() === "night") ? 0.04 : 0.008);
      if ((cid === "vale")) {
        rate = (rate / 3);
      }
      if ((random.random() > rate)) {
        return null;
      }
      if (($b.sum((($844) => {
        const $r = [];
        let m;
        for (const $845 of $844) {
          m = $845;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (3 + Math.floor(self.day() / 4)))) {
        return null;
      }
      kinds = $get($get(CITIES, cid), "danger");
      for (let $846 = 0, $846e = 20; $846 < $846e; $846 += 1) {
        _ = $846;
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
        const $847 = self.pos;
        const $848 = $u($847);
        px = $848[0];
        py = $848[1];
      }
      a.mobs = (($849) => {
        const $r = [];
        let m;
        for (const $850 of $849) {
          m = $850;
          if (!((($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 20))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      rate = ((self.phase() === "night") ? 0.11 : 0.05);
      if ($in($get($get(a.grid, py), px), ["road", "cracked", "bridge"])) {
        rate = (rate / 2);
      }
      if ((!((($851) => {
        let m;
        for (const $852 of $851) {
          m = $852;
          if ($in(m.role, STRANGERS)) return true;
        }
        return false;
      })(a.mobs)) && (random.random() < ((self.phase() === "night") ? 0.015 : 0.035)))) {
        self.meet_stranger();
        return null;
      }
      if (((random.random() > rate) || ($b.sum((($853) => {
        const $r = [];
        let m;
        for (const $854 of $853) {
          m = $854;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (3 + Math.floor(self.day() / 5))))) {
        return null;
      }
      for (let $855 = 0, $855e = 12; $855 < $855e; $855 += 1) {
        _ = $855;
        ang = $mul($mul(random.random(), 2), math.pi);
        r = random.uniform(5, 9);
        { const $856 = (px + $b.round($mul(r, math.cos(ang)))), $857 = (py + $b.round($mul(r, math.sin(ang))));
          x = $856;
          y = $857;
        }
        if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || !$in($get($get(a.grid, y), x), WORLD_GROUND) || $in([x, y], a.links))) {
          continue;
        }
        kinds = $get(REGION_DANGER, nearest_town(x, y));
        if (($get($get(a.grid, y), x) === "pink")) {
          kinds = ["ghoul", "ghost"];
        }
        $n.append(a.mobs, make_monster(random.choice(kinds), x, y));
        return null;
      }
      return null;
    },
    meet_stranger: function () {
      const self = this;
      let a, px, py, kind, _, ang, r, x, y, m;
      a = self.area;
      {
        const $858 = self.pos;
        const $859 = $u($858);
        px = $859[0];
        py = $859[1];
      }
      kind = random.choice(["caravan", "wounded", "toll"]);
      for (let $860 = 0, $860e = 12; $860 < $860e; $860 += 1) {
        _ = $860;
        ang = $mul($mul(random.random(), 2), math.pi);
        r = random.uniform(3, 6);
        { const $861 = (px + $b.round($mul(r, math.cos(ang)))), $862 = (py + $b.round($mul(r, math.sin(ang))));
          x = $861;
          y = $862;
        }
        if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || !$in($get($get(a.grid, y), x), WORLD_GROUND) || $in([x, y], a.links))) {
          continue;
        }
        m = make_stranger(kind, x, y);
        $n.append(a.mobs, m);
        self.say($get($d(["caravan", $fmt1("A trader's cart creaks along %s, guards and all.", where([px, py], [x, y])), "wounded", $fmt1("Someone's lying in the dirt %s, groaning.", where([px, py], [x, y])), "toll", $fmt1("A raider steps out %s, grinning. Not attacking. Yet.", where([px, py], [x, y]))]), kind), "info");
        return null;
      }
      return null;
    },
    toll_step: function (mob) {
      const self = this;
      let px, py, dx, dy, sx, sy;
      {
        const $863 = self.pos;
        const $864 = $u($863);
        px = $864[0];
        py = $864[1];
      }
      if ((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) <= 1)) {
        if (!(($T(self.talk) || $T(self.menu) || $T(self.overlay) || $T(self.busy)))) {
          self.start_talk(mob);
        }
        return null;
      }
      dx = $sub($gt(px, mob.x), $lt(px, mob.x));
      dy = $sub($gt(py, mob.y), $lt(py, mob.y));
      for (const $865 of ((random.random() < 0.5) ? [[dx, 0], [0, dy]] : [[0, dy], [dx, 0]])) {
        const $866 = $u($865);
        sx = $866[0];
        sy = $866[1];
        if ((($T(sx) || $T(sy)) && $T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy))))) {
          { const $867 = $add(mob.x, sx), $868 = $add(mob.y, sy);
            mob.x = $867;
            mob.y = $868;
          }
          return null;
        }
      }
      return null;
    },
    stranger: function (mob) {
      const self = this;
      let p, items;
      p = self.p;
      self.say($fmt("%s (%s): %s", [mob.name, mob.title, mob.greet]), "talk");
      self.hear(mob.greet);
      if ((mob.role === "wounded")) {
        items = [];
        if ($T($get(p, "count").get("salve"))) {
          $n.append(items, [$fmt1("Give them a healing potion (%d)", $get($get(p, "count"), "salve")), (() => self.help_wounded(mob, true))]);
        }
        $n.append(items, ["Patch them up (Intelligence)", (() => self.help_wounded(mob, false))]);
        $n.append(items, ["Walk on", (() => self.say("You walk on. The groaning follows you a long way.", "info"))]);
        self.open_menu($fmt1("%s is hurt", mob.name), items);
      } else {
        items = [];
        if (($get(p, "coins") >= TOLL)) {
          $n.append(items, [$fmt1("Pay %d caps", TOLL), (() => self.pay_toll(mob))]);
        }
        $n.append(items, ["Talk your way past (Charisma)", (() => self.talk_past(mob))]);
        $n.append(items, ["Fight", (() => self.toll_fight(mob))]);
        $K(self.open_menu, self, [$fmt("%s wants %d caps", [mob.name, TOLL]), items], {cancel: (() => self.toll_fight(mob))});
      }
      return null;
    },
    help_wounded: function (mob, potion) {
      const self = this;
      let p, a, n, told, ok, _, lx, ly, yy, xx;
      { const $870 = self.p, $871 = self.area;
        p = $870;
        a = $871;
      }
      if ($T(potion)) {
        { const $872 = $get(p, "count"), $873 = "salve"; $set($872, $873, ($get($872, $873) - 1)); }
        self.say("You tip the potion between their teeth. The bleeding stops.", "good");
      } else {
        $K(self.pass_time, self, [20], {quiet: true});
        {
          const $876 = $K(self.test, self, ["INT", ($in($get(p, "cls"), ["Stable Dweller", "Unicorn Mage"]) ? 1 : 0)], {label: "Intelligence, binding wounds"});
          const $877 = $u($876);
          ok = $877[0];
          _ = $877[1];
        }
        if (!$T(ok)) {
          self.say("You do what you can. It isn't enough: they thank you, and close their eyes, and don't open them again.", "bad");
          if ($in(mob, a.mobs)) {
            $n.remove(a.mobs, mob);
          }
          self.render();
          return null;
        }
        self.say("You splint the leg and bind the cuts. They'll live.", "good");
      }
      { const $878 = "helped", $879 = "a grateful pony";
        mob.role = $878;
        mob.title = $879;
      }
      mob.greet = "Thank you. I can make it to town from here.";
      mob.talk = $d(["job", "I was a scavenger. I think I'll be something else now.", "news", "Raiders. They're always raiders."]);
      n = (roll("2d6") + 3);
      { const $880 = p, $881 = "coins"; $set($880, $881, ($get($880, $881) + n)); }
      told = (($882) => {
        let lid;
        for (const $883 of $882) {
          lid = $883;
          if (!((!$in(("told:" + lid), self.flags) && !$in(("boss:" + lid), self.flags)))) continue;
          return lid;
        }
        return null;
      })(["sealed", "mine"]);
      if ($T(told)) {
        self.flags.add(("told:" + told));
        {
          const $884 = $get(a.lairs, told);
          const $885 = $u($884);
          lx = $885[0];
          ly = $885[1];
        }
        for (let $886 = (ly - 2), $886e = (ly + 3); $886 < $886e; $886 += 1) {
          yy = $886;
          for (let $887 = (lx - 2), $887e = (lx + 3); $887 < $887e; $887 += 1) {
            xx = $887;
            if ($T(a.inside(xx, yy))) {
              $set(a.seen, ($mul(yy, a.w) + xx), 1);
            }
          }
        }
        self.npc_say(mob, $fmt("Here, it's all I've got: %d caps. And listen: %s, %s of here. %s", [n, $get(LAIRS, told).name, compass($sub(lx, $get(self.pos, 0)), $sub(ly, $get(self.pos, 1))), $get(TOLD, told)]));
        self.say("(It's on your map now: M.)", "info");
      } else {
        self.npc_say(mob, $fmt1("Here, it's all I've got: %d caps.", n));
      }
      self.tally("helped");
      self.render();
      return null;
    },
    pay_toll: function (mob) {
      const self = this;
      { const $888 = self.p, $889 = "coins"; $set($888, $889, ($get($888, $889) - TOLL)); }
      self.sound.play("gold");
      self.npc_say(mob, "Pleasure doing business. Mind how you go.");
      if ($in(mob, self.area.mobs)) {
        $n.remove(self.area.mobs, mob);
      }
      self.render();
      return null;
    },
    talk_past: function (mob) {
      const self = this;
      let p, ok, _;
      p = self.p;
      mob.asked = true;
      {
        const $891 = $K(self.test, self, ["CHA", (($get(p, "cls") === "Scamp") ? 1 : (($get(p, "cls") === "Steel Ranger") ? -1 : 0))], {label: "Charisma, talking your way past"});
        const $892 = $u($891);
        ok = $892[0];
        _ = $892[1];
      }
      if ($T(ok)) {
        self.npc_say(mob, random.choice(["...Fine. You're not worth the bother.", "Huh. You've got guts. Go on, before I change my mind.", "Red Eye's ponies are hunting you? Then you're none of mine. Go."]));
        if ($in(mob, self.area.mobs)) {
          $n.remove(self.area.mobs, mob);
        }
        self.render();
      } else {
        self.npc_say(mob, "Nice try.");
        self.toll_fight(mob);
      }
      return null;
    },
    toll_fight: function (mob) {
      const self = this;
      let a, foe, px, py, dx, dy, x, y, gun;
      a = self.area;
      if (!$in(mob, a.mobs)) {
        return null;
      }
      self.say($fmt1("%s whistles, and another raider rises out of the dirt with a gun.", mob.name), "bad");
      $n.remove(a.mobs, mob);
      foe = make_monster("raider", mob.x, mob.y);
      foe.name = mob.name;
      foe.aware = true;
      $n.append(a.mobs, foe);
      {
        const $893 = self.pos;
        const $894 = $u($893);
        px = $894[0];
        py = $894[1];
      }
      for (const $895 of [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, -2]]) {
        const $896 = $u($895);
        dx = $896[0];
        dy = $896[1];
        { const $897 = $add(mob.x, dx), $898 = $add(mob.y, dy);
          x = $897;
          y = $898;
        }
        if (($T(a.inside(x, y)) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && $in($get($get(a.grid, y), x), WORLD_GROUND))) {
          gun = make_monster("raidergun", x, y);
          gun.aware = true;
          $n.append(a.mobs, gun);
          break;
        }
      }
      self.render();
      return null;
    },
    powerful: function (mob) {
      const self = this;
      return ((mob.hd >= ($get(self.p, "level") + 2)) && !$T(mob.boss));
    },
    hit_dice_damage: $static((mob) => {
      return $get(HD_DAMAGE, $min2(($T(mob.boss) ? 3 : 10), mob.hd));
    }),
    attack: $f(function (mob, free = false, ranged = false) {
      const self = this;
      let p, wname, w, e, unready, adv, ok, r, dmg;
      p = self.p;
      wname = ($T(ranged) ? $get(p, "ranged") : $get(p, "melee"));
      w = $get(WEAPONS, wname);
      e = $get(ENEMIES, mob.kind);
      unready = (!$T(mob.aware) || $or(mob.asleep, () => mob.stun));
      adv = 0;
      if (($T(unready) && $in($get(p, "cls"), $bits("|", SNEAKY, new $S(["Pegasus"]))))) {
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
        const $900 = $K(self.test, self, [($T(ranged) ? "DEX" : "STR"), adv], {label: $fmt("%s, %s", [($T(ranged) ? "Dexterity" : "Strength"), ($T(ranged) ? "shooting" : "attacking")]), penalty: ($T(w.twohand) ? 2 : 0), physical: true});
        const $901 = $u($900);
        ok = $901[0];
        r = $901[1];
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
      if (($T(unready) && ($get(p, "cls") === "Stable Dweller"))) {
        dmg = $add(roll("2d6"), $get(p, "level"));
        self.say("Your PipBuck's targeting spell lines it up. From the shadows!", "good");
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
      if ((mob.kind === "goddess")) {
        self.flags.add("won");
        self.say("The Goddess cries out in a thousand voices, and then in one, and then in none. All over Coltchester the singing stops. Somewhere a slave laughs, and can't stop.", "quest");
        self.sound.play("quest");
        self.save();
        self.shell.after(1200, $attr(self, "show_won"));
        return null;
      }
      self.say($fmt("%s %s.", [cap(self.the(mob)), ($in("robot", e.traits) ? "falls apart in a shower of sparks" : ($in("undead", e.traits) ? "crumbles to dust" : "is dead"))]), "good");
      if ($in(mob.stone, SIDE_LAIRS)) {
        self.flags.add(("boss:" + mob.stone));
        self.side_prize(mob.stone);
      } else if ($T(mob.stone)) {
        $set(a.items, [mob.x, mob.y], "moonstone");
        self.flags.add(("boss:" + mob.stone));
        self.say("Something clatters from the lieutenant's chain: a Ministry passkey!", "gold");
      } else if (($in("human", e.traits) && !$in([mob.x, mob.y], a.items) && (random.random() < 0.5))) {
        $set(a.items, [mob.x, mob.y], "coins");
      }
      if (((a.kind_of === "pen") && !((($903) => {
        let m;
        for (const $904 of $903) {
          m = $904;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)))) {
        self.flags.add(("pen_won:" + a.city));
        self.say("The pen is yours. The captives stare at you, not daring to hope. (Walk into them.)", "quest");
      }
      return null;
    },
    side_prize: function (lid) {
      const self = this;
      let p, n, found, w;
      p = self.p;
      n = (40 + roll("2d20"));
      { const $905 = p, $906 = "coins"; $set($905, $906, ($get($905, $906) + n)); }
      $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 2));
      found = [$fmt1("%d caps", n), "two healing potions"];
      if ((lid === "sealed")) {
        $set($get(p, "count"), "radpurge", ($get(p, "count").get("radpurge", 0) + 2));
        $n.append(found, "two doses of Rad-Purge");
      } else {
        w = (($907) => {
          let w;
          for (const $908 of $907) {
            w = $908;
            if (!(!$in(w, $get(p, "weapons")))) continue;
            return w;
          }
          return null;
        })(["Hunting Rifle", "Spark Rifle", "Sledgehammer"]);
        if ($T(w)) {
          $n.append($get(p, "weapons"), w);
          $n.append(found, $get(WEAPONS, w).desc);
        }
      }
      self.sound.play("gold");
      self.say($fmt("You crack open %s: %s.", [$get(SIDE_LAIRS, lid), $n.join(", ", found)]), "gold");
      self.level_up($fmt1("You've cleared %s.", $get(LAIRS, lid).name));
      self.save();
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
      if ((($get(p, "cls") === "Scamp") && (mob.hd >= 3))) {
        adv = (adv + 1);
      }
      stat = ($T(ranged) ? "DEX" : "STR");
      {
        const $910 = $K(self.test, self, [stat, adv], {label: $fmt("%s, %s", [$get(STAT_NAMES, stat), ($T(ranged) ? "dodging" : "blocking")]), physical: true});
        const $911 = $u($910);
        ok = $911[0];
        r = $911[1];
      }
      if ((!$T(ok) && $T(self.destiny_auto) && ($get(p, "destiny") > 0) && ($get(p, "hp") <= (roll(self.hit_dice_damage(mob)) + 1)))) {
        { const $912 = p, $913 = "destiny"; $set($912, $913, ($get($912, $913) - 1)); }
        self.say($fmt1("Destiny! You roll again. (%d left)", $get(p, "destiny")), "gold");
        {
          const $915 = $K(self.test, self, [stat, adv], {label: $fmt1("%s, again", $get(STAT_NAMES, stat)), physical: true});
          const $916 = $u($915);
          ok = $916[0];
          r = $916[1];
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
      dmg = roll(self.hit_dice_damage(mob));
      if ((r === 20)) {
        dmg = $mul(dmg, 2);
        self.say("A terrible blow!", "bad");
      }
      if (($in("shock", e.traits) && ($get(p, "cls") === "Steel Ranger"))) {
        dmg = $mul(dmg, 2);
        self.say("Lightning! Your armor's circuits scream.", "bad");
      }
      $K(self.take_damage, self, [dmg, $fmt("%s, with %s", [name, e.weapon])], {armor: (mob.kind !== "goddess")});
      if (($get(p, "hp") <= 0)) {
        return null;
      }
      if (($in("venom", e.traits) && ($get(p, "cls") !== "Steel Ranger"))) {
        if (!($T($get($K(self.test, self, ["CON", (($get(p, "cls") === "Brawler") ? 1 : 0)], {label: "Constitution, against the venom"}), 0)))) {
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
        { const $920 = p, $921 = "shield_hits"; $set($920, $921, ($get($920, $921) - 1)); }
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
      { const $922 = p, $923 = "hp"; $set($922, $923, $sub($get($922, $923), dmg)); }
      self.say($fmt("%s: %d damage!%s", [text, dmg, (($get(p, "hp") > 0) ? $fmt1(" (%d left)", $get(p, "hp")) : "")]), "bad");
      if ((($get(p, "cls") === "Griffon") && (($924) => (0 < $924) && ($924 <= Math.floor($get(p, "maxhp") / 2)))($get(p, "hp")) && !($T(self.used_today("hide"))))) {
        self.use_today("hide");
        $set($get(p, "until"), "hide", ($add(self.turn, $get(p, "level")) + 4));
        self.say("You set your beak and ignore it. (Hard as Nails: half damage for a while.)", "good");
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
        { const $925 = p, $926 = "destiny"; $set($925, $926, ($get($925, $926) - 1)); }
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
        { const $929 = p, $930 = "temp"; $set($929, $930, $iadd($get($929, $930), (($927) => {
          const $r = [];
          let s;
          for (const $928 of $927) {
            s = $928;
            $r.push([s, 2, day]);
          }
          return $r;
        })(["STR", "DEX", "CON"]))); }
      } else if ((r === 5)) {
        { const $933 = p, $934 = "temp"; $set($933, $934, $iadd($get($933, $934), (($931) => {
          const $r = [];
          let s;
          for (const $932 of $931) {
            s = $932;
            $r.push([s, 2, day]);
          }
          return $r;
        })(["INT", "WIS"]))); }
      } else if ((r === 6 || r === 7 || r === 8 || r === 9)) {
        s = $get($d([6, random.choice(["STR", "DEX"]), 7, random.choice(["INT", "WIS"]), 8, "CHA", 9, "DEX"]), r);
        $set($get(p, "stats"), s, Math.max(3, ($get($get(p, "stats"), s) - 2)));
      }
      $set(p, "temp", (($935) => {
        const $r = [];
        let t;
        for (const $936 of $935) {
          t = $936;
          if (!($gt($get(t, 2), self.turn))) continue;
          $r.push(t);
        }
        return $r;
      })($get(p, "temp")));
      $set(p, "hp", roll("1d4"));
      $set(p, "held", 0);
      $set(p, "poison", 0);
      lost = Math.floor($get(p, "coins") / 2);
      { const $937 = p, $938 = "coins"; $set($937, $938, ($get($937, $938) - lost)); }
      a = self.area;
      if ((a.kind === "dungeon")) {
        pos = a.start;
        where_ = "near the way in";
      } else if (((a.kind === "city") && (self.city === "vale"))) {
        a = self.get_area(["bld", "vale", "healer"]);
        pos = a.start;
        where_ = "in Velvet Remedy's clinic";
      } else {
        pos = a.start;
        where_ = "where somepony dragged you";
      }
      for (const $939 of self.area.mobs) {
        m = $939;
        if ($T(m.hostile)) {
          m.aware = false;
        }
      }
      $K(self.pass_time, self, [120], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      self.say($fmt("You come to %s, two hours later, with %d hit point%s%s.", [where_, $get(p, "hp"), (($get(p, "hp") === 1) ? "" : "s"), (lost ? $fmt(" and lighter by %d cap%s", [lost, ((lost === 1) ? "" : "s")]) : "")]), "bad");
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
      self.pages = [$n.join("\n", [$fmt1("THE END OF %s", $n.upper($get(p, "name"))), "", $n.join("\n", wrap($fmt("%s, the %s, fell in %s on %s, cut down by %s.", [$get(p, "name"), $n.lower($get(p, "cls")), self.area.name, self.date_text(), $n.lower($get($n.split(text, ","), 0))]), 52)), "", $n.join("\n", wrap($fmt("%s passkey%s won, %d slave pen%s broken, %d foes laid low. New Clover will sing about you, a little.", [(stones || "No"), ((stones === 1) ? "" : "s"), $b.sum((($941) => {
        const $r = [];
        let f;
        for (const $942 of $941) {
          f = $942;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags)), (($b.sum((($943) => {
        const $r = [];
        let f;
        for (const $944 of $943) {
          f = $944;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags)) === 1) ? "" : "s"), self.tallies.get("foes", 0)]), 52)), "", "Press any key to set out again."])];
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
        self.say("You've nothing to shoot with. (Wield a pistol, rifle, slingshot or dart gun: U.)", "info");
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
        const $945 = self.pos;
        const $946 = $u($945);
        x = $946[0];
        y = $946[1];
      }
      path = [];
      for (let $947 = 0, $947e = reach; $947 < $947e; $947 += 1) {
        _ = $947;
        { const $948 = $add(x, dx), $949 = $add(y, dy);
          x = $948;
          y = $949;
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
        const $950 = self.target_in_line(dx, dy, 8);
        const $951 = $u($950);
        mob = $951[0];
        path = $951[1];
      }
      self.sound.play(($in(ammo, GUN_AMMO) ? "shot" : "throw"));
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
      if (($get(p, "cls") === "Unicorn Mage")) {
        if ($lt(self.turn, $get(p, "until").get("burnt", -1))) {
          self.say("The magic is burnt out of you until tomorrow.", "bad");
          return null;
        }
        items = (($953) => {
          const $r = [];
          let s, d;
          for (const $954 of $953) {
            const $955 = $u($954);
            s = $955[0];
            d = $955[1];
            $r.push([$fmt("%s: %s", [s, d]), (($s) => ((s = $s) => self.cast(s)))(s)]);
          }
          return $r;
        })(SPELLS.items());
        self.open_menu("Cast a spell (an Intelligence test)", $add(items, [["Nothing", (() => null)]]));
      } else if (($get(p, "cls") === "Zebra Shaman")) {
        left = self.miracles_left();
        if (!$T(left)) {
          self.say("Your herbs are spent. No more brews today.", "info");
          return null;
        }
        items = (($956) => {
          const $r = [];
          let s, d;
          for (const $957 of $956) {
            const $958 = $u($957);
            s = $958[0];
            d = $958[1];
            $r.push([$fmt("%s: %s", [s, d]), (($s) => ((s = $s) => self.miracle(s)))(s)]);
          }
          return $r;
        })(MIRACLES.items());
        self.open_menu($fmt1("Brew a potion (%d left today)", left), $add(items, [["Nothing", (() => null)]]));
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
      { const $959 = used, $960 = 1; $set($959, $960, ($get($959, $960) + 1)); }
      $set($get(self.p, "used"), "miracles", used);
      return null;
    },
    cast: function (spell) {
      const self = this;
      let p, ok, r, n, m;
      p = self.p;
      {
        const $962 = $K(self.test, self, ["INT"], {label: $fmt1("Intelligence, casting %s", spell)});
        const $963 = $u($962);
        ok = $963[0];
        r = $963[1];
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
      if ((spell === "Arcane Bolt")) {
        self.aim = ["firebolt"];
        self.say("Arcane Bolt: which way?", "you");
        return null;
      }
      if ((spell === "Sleep")) {
        n = 0;
        for (const $964 of $b.list(self.area.mobs)) {
          m = $964;
          if (($T(m.hostile) && $in([m.x, m.y], self.visible) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 4) && (m.hd < ($get(p, "level") + 3)) && !$T(m.boss) && !($T($bits("&", new $S(["undead", "robot"]), new $S($n.split($get(ENEMIES, m.kind).traits))))))) {
            m.asleep = (20 + $mul(roll("1d6"), $get(p, "level")));
            n = (n + 1);
          }
        }
        self.say($fmt1("A grey mist rolls out. %s", (n ? $fmt("%d foe%s nod%s off.", [n, ((n === 1) ? "" : "s"), ((n === 1) ? "s" : "")]) : "Nothing close by is sleepy enough.")), "good");
      } else if ((spell === "Shield")) {
        $set($get(p, "until"), "ward", (self.turn + 60));
        self.say("A shimmering bubble of magic wraps you. (Soaks 2 more for an hour.)", "good");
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
        const $965 = self.target_in_line(dx, dy, 8);
        const $966 = $u($965);
        mob = $966[0];
        path = $966[1];
      }
      self.fly(path, "firebolt");
      self.sound.play("fire");
      if ((mob == null)) {
        self.say("The bolt of magic splashes against the wall.", "info");
      } else {
        $K(self.harm, self, [mob, $add(roll("2d6"), $get(self.p, "level")), $fmt1("Arcane fire engulfs %s", self.the(mob))], {magic: true});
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
        self.heal(roll($fmt1("2d%d", hd)), "The brew burns going down, and mends you");
      } else if ((name === "Heighten")) {
        $set(p, "heighten", 3);
        self.say("The brew sharpens your senses. (Advantage on your next three tests.)", "good");
      } else if ((name === "Banish")) {
        self.say("You fling the spirit-ward and chant: 'Restless dead, be gone; this ground is not yours to walk upon!'", "you");
        {
          const $969 = $K(self.test, self, ["WIS"], {label: "Wisdom, banishing"});
          const $970 = $u($969);
          ok = $970[0];
          _ = $970[1];
        }
        n = 0;
        for (const $971 of $b.list(self.area.mobs)) {
          m = $971;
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
      } else if ((name === "Night-Eye")) {
        $set($get(p, "until"), "deathsight", (self.turn + 60));
        self.say("Your pupils go wide as a cat's; the dark is no darker than dusk. (An hour.)", "good");
      }
      self.end_turn();
      return null;
    },
    heal: function (n, text) {
      const self = this;
      let p, before;
      p = self.p;
      before = $get(p, "hp");
      $set(p, "hp", $max2($get(p, "hp"), $min2(self.top_hp(), $add($get(p, "hp"), n))));
      self.sound.play("potion");
      self.say($fmt("%s. (+%d: %d of %d%s)", [text, $sub($get(p, "hp"), before), $get(p, "hp"), self.top_hp(), ($T(p.get("rads")) ? ", for the rads" : "")]), "good");
      return null;
    },
    top_hp: function () {
      const self = this;
      let p;
      p = self.p;
      return $max2(1, $sub($get(p, "maxhp"), p.get("rads", 0)));
    },
    irradiate: function (n) {
      const self = this;
      let p;
      p = self.p;
      $set(p, "rads", $min2(($get(p, "maxhp") - 1), $add(p.get("rads", 0), n)));
      if ($gt($get(p, "hp"), self.top_hp())) {
        $set(p, "hp", self.top_hp());
      }
      self.say($fmt("(Rads %d: you can't heal past %d HP until they're purged.)", [$get(p, "rads"), self.top_hp()]), "bad");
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
        $n.append(items, [$fmt1("Drink a healing potion (%d)", $get($get(p, "count"), "salve")), $attr(self, "use_salve")]);
      }
      if (($T($get(p, "count").get("radpurge")) && $T(p.get("rads")))) {
        $n.append(items, [$fmt1("Drink Rad-Purge (%d)", $get($get(p, "count"), "radpurge")), $attr(self, "use_radpurge")]);
      }
      if (($T($get(p, "count").get("antidote")) && $T($get(p, "poison")))) {
        $n.append(items, [$fmt1("Drink antivenom (%d)", $get($get(p, "count"), "antidote")), $attr(self, "use_antidote")]);
      }
      if (($T($get(p, "usage").get("rations")) && $T($get(p, "hungry")))) {
        $n.append(items, ["Eat a ration", $attr(self, "eat")]);
      }
      if ($T($get(p, "torch"))) {
        $n.append(items, ["Put out your lantern", $attr(self, "torch_off")]);
      } else if ($T($get(p, "usage").get("lamp oil"))) {
        $n.append(items, [$fmt1("Light your lantern (oil d%d)", $get($get(p, "usage"), "lamp oil")), $attr(self, "torch_on")]);
      }
      for (const $972 of $get(p, "weapons")) {
        w = $972;
        if (!$in(w, [$get(p, "melee"), $get(p, "ranged")])) {
          $n.append(items, [$fmt("Wield %s%s", [$get(WEAPONS, w).desc, ($T(self.in_class(w)) ? "" : " (not your class's: Disadvantage)")]), (($w) => ((w = $w) => self.wield(w)))(w)]);
        }
      }
      for (const $973 of $get(p, "armors")) {
        arm = $973;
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
      { const $974 = $get(p, "count"), $975 = "salve"; $set($974, $975, ($get($974, $975) - 1)); }
      self.heal((roll("1d6") + 2), "The potion tastes of cherries, and the hurt fades");
      self.end_turn();
      return null;
    },
    use_radpurge: function () {
      const self = this;
      let p;
      p = self.p;
      { const $976 = $get(p, "count"), $977 = "radpurge"; $set($976, $977, ($get($976, $977) - 1)); }
      $set(p, "rads", Math.max(0, ($sub(p.get("rads", 0), roll("2d6")) - 2)));
      self.say($fmt1("The Rad-Purge tastes of chalk and orange peel. You feel sick, and then better. (Rads %d)", $get(p, "rads")), "good");
      self.end_turn();
      return null;
    },
    use_antidote: function () {
      const self = this;
      let p;
      p = self.p;
      { const $978 = $get(p, "count"), $979 = "antidote"; $set($978, $979, ($get($978, $979) - 1)); }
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
      self.say("You light your lantern.", "info");
      self.end_turn();
      return null;
    },
    torch_off: function () {
      const self = this;
      $set(self.p, "torch", false);
      self.say("You put out your lantern.", "info");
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
      if ((($get(p, "cls") === "Steel Ranger") && $T(arm))) {
        self.say("It doesn't fit over your power armor.", "info");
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
        const $982 = $K(self.test, self, ["WIS", (($get(p, "cls") === "Stable Dweller") ? 1 : 0)], {label: "Wisdom, searching"});
        const $983 = $u($982);
        ok = $983[0];
        _ = $983[1];
      }
      $K(self.pass_time, self, [9], {quiet: true});
      found = false;
      {
        const $985 = self.pos;
        const $986 = $u($985);
        px = $986[0];
        py = $986[1];
      }
      if ($T(ok)) {
        for (const $987 of $b.list(a.hidden.items())) {
          const $988 = $u($987);
          const $989 = $u($988[0]);
          x = $989[0];
          y = $989[1];
          what = $988[1];
          if ((($b.abs($sub(x, px)) <= 2) && ($b.abs($sub(y, py)) <= 2))) {
            $del(a.hidden, [x, y]);
            $set(a.items, [x, y], what);
            found = true;
          }
        }
        for (const $990 of $b.list(a.traps)) {
          const $991 = $u($990);
          x = $991[0];
          y = $991[1];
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
      if ((($992) => {
        let m;
        for (const $993 of $992) {
          m = $993;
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
      if ((($get(p, "cls") === "Zebra Shaman") && !($T(self.used_today("recharge"))) && (self.miracles_left() === 0))) {
        self.use_today("recharge");
        if ($T(self.luck())) {
          used = $get(p, "used").get("miracles", [self.day(), 0]);
          $set(used, 1, Math.max(0, ($get(used, 1) - 1)));
          $set($get(p, "used"), "miracles", used);
          self.say("You find the makings of one more brew today.", "good");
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
      kinds = ((a.kind === "dungeon") ? $get(LAIRS, a.lead).monsters : ((a.kind === "city") ? $get($get(CITIES, self.city), "danger") : ((a.kind === "world") ? $get(REGION_DANGER, nearest_town(...self.pos)) : null)));
      if (!$T(kinds)) {
        return null;
      }
      {
        const $995 = self.pos;
        const $996 = $u($995);
        px = $996[0];
        py = $996[1];
      }
      placed = 0;
      for (let $997 = 0, $997e = 60; $997 < $997e; $997 += 1) {
        _ = $997;
        if ((placed >= n)) {
          break;
        }
        x = $add(px, random.randint(-4, 4));
        y = $add(py, random.randint(-4, 4));
        if (((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) < 2) || !($T(a.inside(x, y))) || $T(a.mob_at(x, y)))) {
          continue;
        }
        t = $get($get(a.grid, y), x);
        if ((!$in(t, CITY_GROUND) && !$in(t, DUNGEON_FLOOR) && (!$in(t, WORLD_GROUND) || $in([x, y], a.links)))) {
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
    travel_menu: function () {
      const self = this;
      let here, items, cid, days;
      here = self.city;
      items = [];
      for (const $998 of CITY_ORDER) {
        cid = $998;
        if ($eq(cid, here)) {
          continue;
        }
        days = flight_days(here, cid);
        if ($T($get(self.p, "lizard"))) {
          days = (days / 2.0);
        }
        $n.append(items, [$fmt("%s, %s (%s)", [$get($get(CITIES, cid), "name"), $get($get(CITIES, cid), "short"), $fmt("%g day%s %s", [days, ((days === 1) ? "" : "s"), ($T($get(self.p, "lizard")) ? "by sky-wagon" : "on hoof")])]), (($cid) => ((cid = $cid) => self.travel_to(cid)))(cid)]);
      }
      $n.append(items, [$fmt1("Stay in %s", $get($get(CITIES, here), "name")), (() => null)]);
      self.open_menu($fmt1("The road out of %s. Where to?", $get($get(CITIES, here), "name")), items);
      return null;
    },
    travel_to: function (cid) {
      const self = this;
      let p, frm, days, minutes, city;
      p = self.p;
      frm = self.city;
      days = flight_days(frm, cid);
      minutes = Math.trunc(($mul(days, DAY) / ($T($get(p, "lizard")) ? 2 : 1)));
      if ((self.area.kind === "city")) {
        $set(self.city_pos, frm, $b.list(self.pos));
      }
      self.say($fmt("You set out for %s%s.", [$get($get(CITIES, cid), "name"), ($T($get(p, "lizard")) ? " in Calamity's sky-wagon" : "")]), "info");
      $K(self.pass_time, self, [minutes], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      self.city = cid;
      self.cache = (($1000) => {
        const $r = new $D();
        let k, v;
        for (const $1001 of $1000) {
          const $1002 = $u($1001);
          k = $1002[0];
          v = $1002[1];
          if (!($in($get(k, 0), ["city", "world", "stable"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      city = self.get_area(["city", cid]);
      self.enter(city, ARRIVE, "door");
      self.arrive(cid);
      if (((cid !== "vale") && $lt(random.random(), $min2(0.8, $mul(0.3, days))))) {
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
      if ($in(mob.role, ["wounded", "toll"])) {
        self.stranger(mob);
        return null;
      }
      self.talk = $d(["mob", mob]);
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt("%s (%s): %s", [mob.name, mob.title, mob.greet]), "talk");
      self.hear(mob.greet);
      if ((mob.role === "elder")) {
        self.elder_turns(mob);
      } else if ((mob.role === "overmare")) {
        self.overmare_turns(mob);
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
      known = (($1005) => {
        const $r = [];
        let k;
        for (const $1006 of $1005) {
          k = $1006;
          if (!(!(k === "job" || k === "news"))) continue;
          $r.push(k);
        }
        return $r;
      })(mob.talk);
      for (const $1007 of $b.sorted(self.topics, null, null)) {
        k = $1007;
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
        for (const $1009 of mob.talk.items()) {
          const $1010 = $u($1009);
          k = $1010[0];
          v = $1010[1];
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
      freed = $b.sum((($1011) => {
        const $r = [];
        let f;
        for (const $1012 of $1011) {
          f = $1012;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      if (!$in("met_elder", self.flags)) {
        self.flags.add("met_elder");
        self.npc_say(mob, "So you're the one. Out of STABLE TWO, or off the road, it doesn't matter now: you're the first pony in a long while to walk in here with a spine. I need somepony stubborn. Ask me about RED EYE.");
        self.npc_say(mob, "And take this: New Clover's gift to the free.");
        { const $1013 = p, $1014 = "coins"; $set($1013, $1014, ($get($1013, $1014) + 20)); }
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        self.say("(+20 caps and a healing potion.)", "gold");
        return null;
      }
      if (((freed >= 2) && !$in("pens_reward", self.flags))) {
        self.flags.add("pens_reward");
        self.npc_say(mob, "The ponies you freed are here, every one. They rang the Lantern Hall's old bell till the rope broke. New Clover owes you.");
        self.level_up("New Clover honors you.");
      }
      if (((n === 3) && !$in("told_three", self.flags))) {
        self.flags.add("told_three");
        self.npc_say(mob, "Three passkeys. I never thought to see it. Go to Coltchester. Walk into the seal with them, and end her.");
      } else if (n) {
        self.npc_say(mob, $fmt("%d passkey%s. %d to go. The Goddess won't wait.", [n, ((n === 1) ? "" : "s"), (3 - n)]));
      }
      return null;
    },
    overmare_turns: function (mob) {
      const self = this;
      let p, n;
      p = self.p;
      if (!$in("met_overmare", self.flags)) {
        self.flags.add("met_overmare");
        self.npc_say(mob, "The radios have been picking up a SINGING from outside, and it's calling our ponies to the door in their sleep. Somepony has to go OUTSIDE and stop it. I've chosen you.");
        self.npc_say(mob, "Take these. The Stable's caps, from the vault, and a potion from Doctor Feverfew. The great DOOR is at the west end of the atrium.");
        { const $1015 = p, $1016 = "coins"; $set($1015, $1016, ($get($1015, $1016) + 30)); }
        $set($get(p, "count"), "salve", ($get(p, "count").get("salve", 0) + 1));
        self.say("(+30 caps and a healing potion.)", "gold");
        return null;
      }
      n = $b.len($get(p, "stones"));
      if ($in("won", self.flags)) {
        self.npc_say(mob, "The singing's stopped. The sleepwalkers woke up this morning asking for breakfast. You did it.");
      } else if (($in("been:metro", self.flags) || n)) {
        self.npc_say(mob, "You came back! What's it like out there? No, don't tell me. The song's louder every night; get back out there.");
      }
      return null;
    },
    free_captives: function (mob) {
      const self = this;
      let a, captives, m, cid, n, freed;
      a = self.area;
      if ((($1017) => {
        let m;
        for (const $1018 of $1017) {
          m = $1018;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)) {
        self.say($fmt1("%s: 'Behind you!'", mob.name), "talk");
        return null;
      }
      captives = (($1019) => {
        const $r = [];
        let m;
        for (const $1020 of $1019) {
          m = $1020;
          if (!((m.role === "captive"))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $1021 of captives) {
        m = $1021;
        $n.remove(a.mobs, m);
      }
      cid = a.city;
      self.flags.add(("freed:" + cid));
      self.tally("freed", $b.len(captives));
      self.sound.play("quest");
      self.say($fmt1("You break the chains. %d ponies stumble out into the light. They're heading for New Clover, they tell you, and the Lantern Hall.", $b.len(captives)), "quest");
      n = (roll("2d6") + 5);
      { const $1022 = self.p, $1023 = "coins"; $set($1022, $1023, ($get($1022, $1023) + n)); }
      self.say($fmt1("One presses a pouch into your hoof: every cap they'd hidden from the slavers. (+%d caps)", n), "gold");
      freed = $b.sum((($1024) => {
        const $r = [];
        let f;
        for (const $1025 of $1024) {
          f = $1025;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      if (((freed >= 2) && !$in("pens_reward", self.flags))) {
        self.say("(The Mayor will want to hear about this.)", "info");
      }
      self.save();
      self.render();
      return null;
    },
    price: function (base, mob) {
      const self = this;
      let haggled;
      haggled = $and(self.talk, () => self.talk.get("haggled"));
      return Math.max(1, $b.int($mul($mul(base, ($T(haggled) ? 0.75 : 1.0)), (($get(self.p, "cls") === "Steel Ranger") ? 1.25 : 1))));
    },
    shop_menu: function (mob) {
      const self = this;
      let p, items, kind, what, cost, label;
      p = self.p;
      items = [];
      for (const $1026 of $get(SHOP_STOCK, mob.shop)) {
        const $1027 = $u($1026);
        kind = $1027[0];
        what = $1027[1];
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
          label = "Calamity's sky-wagon (halves every road)";
        }
        cost = self.price(cost, mob);
        $n.append(items, [$fmt("%s: %d caps", [label, cost]), (($k, $w, $c) => ((k = $k, w = $w, c = $c) => self.buy(mob, k, w, c)))(kind, what, cost)]);
      }
      if ((!($T(self.talk.get("haggled"))) && !($T(self.talk.get("haggle_try"))))) {
        $n.append(items, ["Haggle (Charisma)", (() => self.haggle(mob))]);
      }
      $n.append(items, ["Nothing more", $attr(self, "talk_menu")]);
      $K(self.open_menu, self, [$fmt("%s's goods (you have %d caps)", [mob.name, $get(p, "coins")]), items], {cancel: $attr(self, "talk_menu")});
      return null;
    },
    haggle: function (mob) {
      const self = this;
      let p, ok, _;
      p = self.p;
      $set(self.talk, "haggle_try", true);
      if ((($get(p, "cls") === "Scamp") && !($T(self.used_today("bossy"))))) {
        self.use_today("bossy");
        ok = true;
        self.say($fmt1("You stamp a hoof and boss %s about until they give in.", mob.name), "you");
      } else {
        {
          const $1030 = $K(self.test, self, ["CHA", (($get(p, "cls") === "Steel Ranger") ? -1 : 0)], {label: "Charisma, haggling"});
          const $1031 = $u($1030);
          ok = $1031[0];
          _ = $1031[1];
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
        self.npc_say(mob, "Come back with more caps.");
        self.shop_menu(mob);
        return null;
      }
      { const $1032 = p, $1033 = "coins"; $set($1032, $1033, $sub($get($1032, $1033), cost)); }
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
        { const $1034 = what, $1035 = $get($get(SHIELDS, what), 0);
          $set(p, "shield", $1034);
          $set(p, "shield_hits", $1035);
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
        self.npc_say(mob, "Pleasure doin' business. The Sky Bandit's at yer service: every road's half as long now.");
      }
      self.shop_menu(mob);
      return null;
    },
    healer: function (mob) {
      const self = this;
      let p, lost, rads, cracked, cost;
      p = self.p;
      lost = $sub($get(p, "maxhp"), $get(p, "hp"));
      rads = p.get("rads", 0);
      cracked = (($1036) => {
        const $r = [];
        let t;
        for (const $1037 of $1036) {
          t = $1037;
          if (!($gt($get(t, 2), self.turn))) continue;
          $r.push(t);
        }
        return $r;
      })($get(p, "temp"));
      if ((!$T(lost) && !($T($get(p, "poison"))) && !$T(cracked) && !$T(rads))) {
        self.npc_say(mob, "You're as well as you'll ever be. Shoo.");
        self.talk_menu();
        return null;
      }
      cost = $min2($get(p, "coins"), ((2 + Math.floor(lost / 2)) + rads));
      { const $1038 = p, $1039 = "coins"; $set($1038, $1039, $sub($get($1038, $1039), cost)); }
      $set(p, "rads", 0);
      $set(p, "hp", $get(p, "maxhp"));
      $set(p, "poison", 0);
      $set(p, "temp", []);
      $set($get(p, "until"), "fathead", -1);
      $K(self.pass_time, self, [60], {quiet: true});
      self.sound.play("potion");
      self.npc_say(mob, $fmt("There. Splinted, salved, sewn%s. %s", [($T(rads) ? " and purged" : ""), ($T(cost) ? $fmt1("That's %d caps.", cost) : "Pay me when you can.")]));
      self.talk_menu();
      return null;
    },
    sleep_inn: function (mob) {
      const self = this;
      let p, hd;
      p = self.p;
      if (($get(p, "coins") < 3)) {
        self.npc_say(mob, "Three caps a bed. Come back richer.");
        self.talk_menu();
        return null;
      }
      { const $1041 = p, $1042 = "coins"; $set($1041, $1042, ($get($1041, $1042) - 3)); }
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
      lines = ["PIPBUCK: QUESTS", "", $fmt1("%s. The Goddess wakes at midnight at the end of day 21:", cap(self.date_text())), $fmt("%d days and %d hours from now.", [Math.floor(self.days_left() / DAY), Math.floor($mod(self.days_left(), DAY) / 60)]), ""];
      n = $b.len($get(p, "stones"));
      if ($in("won", self.flags)) {
        $n.append(lines, "The Goddess is ended. You did it.");
      } else if ((n < 3)) {
        $n.append(lines, $fmt1("Win the three Ministry passkeys from Red Eye's lieutenants (%d of 3):", n));
        for (const $1044 of [["metro", "Grimjaw, atop the Stable-Tec Tower, Maretropolis"], ["crown", "the Hollow Magister, in the Ministry Vaults, Crownspire"], ["port", "Sawtooth, under Fort Shackle, Hoofport"]]) {
          const $1045 = $u($1044);
          lid = $1045[0];
          who = $1045[1];
          $n.append(lines, $fmt("  [%s] %s", [($in(lid, $get(p, "stones")) ? "x" : " "), who]));
        }
      } else {
        $n.append(lines, "Take the three passkeys to the Ministry seal on the Cathedral's steps, in Coltchester, and end the Goddess.");
      }
      freed = $b.sorted((($1046) => {
        const $r = [];
        let f;
        for (const $1047 of $1046) {
          f = $1047;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push($get($get(CITIES, $get($n.split(f, ":"), 1)), "name"));
        }
        return $r;
      })(self.flags), null, null);
      lines = $iadd(lines, ["", $fmt1("Slave pens broken: %s", ($T(freed) ? $n.join(", ", freed) : "none yet"))]);
      lines = $iadd(lines, ["", "The wasteland (M shows it): Maretropolis is north of Clover Vale, and Crownspire far to its east, in the mountains under the Pink Cloud. Hoofport is south, on the coast, and Coltchester east of it along the shore. Old roads join them all, and are safer."]);
      if ($T(self.topics)) {
        lines = $iadd(lines, ["", ("Worth asking about: " + $n.join(", ", $b.sorted(self.topics, null, null)))]);
      }
      for (const $1048 of $slice(self.notes, -3)) {
        note = $1048;
        lines = $iadd(lines, $add([""], wrap(note, 60)));
      }
      out = [];
      for (const $1049 of lines) {
        line = $1049;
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
      $n.append(lines, $n.join("   ", (($1050) => {
        const $r = [];
        let s;
        for (const $1051 of $1050) {
          s = $1051;
          $r.push($fmt("%s %2d%s", [s, self.stat(s), ($lt(self.stat(s), $get($get(p, "stats"), s)) ? "*" : "")]));
        }
        return $r;
      })(STATS)));
      lines = $add(["PIPBUCK: STATS", ""], lines);
      lines = $iadd(lines, ["", $fmt("Hit points %d of %d (d%d)%s   Destiny %d   Caps %d", [$get(p, "hp"), $get(p, "maxhp"), $get(c, "hd"), ($T(p.get("rads")) ? $fmt1(", rads %d", $get(p, "rads")) : ""), $get(p, "destiny"), $get(p, "coins")]), $fmt("Damage d%d%s   Armor soaks %d%s", [self.damage_die(), ($T($get(WEAPONS, $get(p, "melee")).twohand) ? " +2 (two-handed)" : ""), self.armor_rp(), ($T($get(p, "shield")) ? $fmt(", %s (%d)", [$get(p, "shield"), $get(p, "shield_hits")]) : "")]), ""]);
      $n.append(lines, $fmt("Melee: %s   Ranged: %s", [$get(p, "melee"), $or($get(p, "ranged"), () => "none")]));
      if (($b.len($get(p, "weapons")) > 2)) {
        $n.append(lines, ("Also carrying: " + $n.join(", ", (($1052) => {
          const $r = [];
          let w;
          for (const $1053 of $1052) {
            w = $1053;
            if (!(!$in(w, [$get(p, "melee"), $get(p, "ranged")]))) continue;
            $r.push(w);
          }
          return $r;
        })($get(p, "weapons")))));
      }
      $n.append(lines, $fmt("Armor: %s%s", [$or($get(p, "armor"), () => "none"), ($T(self.off_armor()) ? " (too heavy: Disadvantage)" : "")]));
      dice = (($1054) => {
        const $r = [];
        let k, v;
        for (const $1055 of $1054) {
          const $1056 = $u($1055);
          k = $1056[0];
          v = $1056[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s d%d", [k, v]));
        }
        return $r;
      })($b.sorted($get(p, "usage").items(), null, null));
      $n.append(lines, ("Supplies: " + $or($n.join(", ", dice), () => "none")));
      counted = (($1057) => {
        const $r = [];
        let k, v;
        for (const $1058 of $1057) {
          const $1059 = $u($1058);
          k = $1059[0];
          v = $1059[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s x%d", [$get(COUNTED, k), v]));
        }
        return $r;
      })($get(p, "count").items());
      if ($T(counted)) {
        $n.append(lines, ("Also: " + $n.join(", ", counted)));
      }
      if ($T($get(p, "lizard"))) {
        $n.append(lines, "Sky-wagon: Calamity's Sky Bandit");
      }
      lines = $iadd(lines, $add([""], wrap($get(c, "special"), 64)));
      if (($get(p, "cls") === "Unicorn Mage")) {
        lines = $iadd(lines, [("Spells: " + $n.join(", ", SPELLS))]);
      }
      if (($get(p, "cls") === "Zebra Shaman")) {
        lines = $iadd(lines, [$fmt("Brews today: %d (%s)", [self.miracles_left(), $n.join(", ", MIRACLES)])]);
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
      freed = $b.sum((($1060) => {
        const $r = [];
        let f;
        for (const $1061 of $1060) {
          f = $1061;
          if (!($n.startswith(f, "freed:"))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      self.pages = [$n.join("\n", $add($add($add($add($add($add(["THE SINGING STOPS", ""], wrap($fmt1("%s stood in the ruin of the Cathedral with three passkeys in their saddlebags, and the Goddess was gone: only a great many tired ponies, lying where she had been, blinking, remembering their own names. Out in the foundry yards the enforcers looked at their whips, puzzled, and put them down.", $get(p, "name")), 56)), [""]), wrap("Red Eye was never found. The slaves of Coltchester walked out through the open gates, and Homage played them out on the radio, all night, every song she had.", 56)), [""]), wrap($fmt1("In New Clover they climbed the Lantern Hall and lit the Great Lantern, for the first time in two hundred years. %s", ($T(freed) ? "The ponies you freed carried the oil." : "")), 56)), ["", "Press a key."])), $n.join("\n", [$fmt1("THE LEGEND OF %s", $n.upper($get(p, "name"))), "", $fmt("Level %d %s.", [$get(p, "level"), $n.lower($get(p, "cls"))]), $fmt("Won on %s, with %d days to spare.", [self.date_text(), Math.floor(self.days_left() / DAY)]), $fmt1("Foes laid low: %d.", self.tallies.get("foes", 0)), $fmt1("Captives freed: %d.", self.tallies.get("freed", 0)), "", "Press a key for the menu: a new legend, or stay a while."])];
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
      self.pages = [$n.join("\n", $add($add($add($add(["UNITY", ""], wrap("At midnight on the twenty-first day the Goddess opened her eyes in the Cathedral at Coltchester, and sang. Every radio tower that still stood carried her song across the wasteland, and every pony who heard it stopped being afraid, and stopped being anypony at all.", 56)), [""]), wrap("In the morning the ponies of New Clover walked south in a long line, singing with one voice, and the Lantern Hall stayed dark forever.", 56)), ["", "Press a key."]))];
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
      return [["Help", $attr(self, "show_help")], ["PipBuck: quests", $attr(self, "journal")], ["PipBuck: stats", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Rest an hour", $attr(self, "rest")], [$fmt1("Destiny Points: %s", ($T(self.destiny_auto) ? "used when needed" : "kept")), $attr(self, "toggle_destiny")]];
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
        { const $1062 = p, $1063 = "held"; $set($1062, $1063, ($get($1062, $1063) - 1)); }
      }
      self.say("You wait.", "info");
      self.end_turn();
      return null;
    },
    light_radius: function () {
      const self = this;
      let a, p, ph;
      { const $1064 = self.area, $1065 = self.p;
        a = $1064;
        p = $1065;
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
      return (((t === "door" || t === "hole" || t === "ward" || t === "ward_open" || t === "stairs_down" || t === "stairs_up") || $in(t, SITE_TILES) || $in([x, y], a.links)) ? "#e05040" : ((t === "campfire") ? "#f0a040" : self.avg.get(a.skin.get(t, t), "#808080")));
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
      title = ((a.kind === "dungeon") ? a.name : ((a.kind === "world") ? "The wasteland" : $fmt("%s, %s", [$get($get(CITIES, self.city), "name"), $get($get(CITIES, self.city), "short")])));
      return $fmt1("%s   (red: ways in; any key closes)", title);
    },
    render_chrome: function () {
      const self = this;
      let p, a, left, lines, sup, cond, here, near, ammo, tune, px, py, cid, tx, ty;
      p = self.p;
      a = self.area;
      if ((a.kind === "city")) {
        here = $fmt("%s: %s", [$get($get(CITIES, self.city), "name"), district(self.city, ...self.pos)]);
        near = (($1066) => {
          const $r = [];
          let dx, dy;
          for (const $1067 of $1066) {
            const $1068 = $u($1067);
            dx = $1068[0];
            dy = $1068[1];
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
          const $1069 = self.pos;
          const $1070 = $u($1069);
          px = $1070[0];
          py = $1070[1];
        }
        cid = nearest_town(px, py);
        {
          const $1071 = $get(WORLD_SITES, cid);
          const $1072 = $u($1071);
          tx = $1072[0];
          ty = $1072[1];
        }
        here = $fmt("The wasteland, %s of %s", [compass($sub(px, tx), $sub(py, ty)), $get($get(CITIES, cid), "name")]);
        near = (($1073) => {
          const $r = [];
          let dx, dy;
          for (const $1074 of $1073) {
            const $1075 = $u($1074);
            dx = $1075[0];
            dy = $1075[1];
            if (!($in([$add(px, dx), $add(py, dy)], a.labels))) continue;
            $r.push($get(a.labels, [$add(px, dx), $add(py, dy)]));
          }
          return $r;
        })(DIRS);
        if ($T(near)) {
          here = ("The wasteland, by " + $get(near, 0));
        }
      } else if ($eq(a.key, ["stable"])) {
        here = ("Stable Two: " + stable_room(...self.pos));
      } else if ((a.kind === "inside")) {
        here = $fmt("%s, %s", [a.name, $get($get(CITIES, a.city), "name")]);
      } else {
        here = a.name;
      }
      self.shell.set_status(cap(here));
      left = self.days_left();
      self.shell.set_clock($fmt("%s   (%s till the Goddess wakes)", [cap(self.date_text()), ((left >= DAY) ? $fmt("%dd %dh", [Math.floor(left / DAY), Math.floor($mod(left, DAY) / 60)]) : $fmt("%dh %dm", [Math.floor(left / 60), $mod(left, 60)]))]));
      lines = $add($add([$get(p, "name"), $fmt("Level %d %s", [$get(p, "level"), $get(p, "cls")]), "", $fmt("HP      %d/%d", [$get(p, "hp"), $get(p, "maxhp")])], ($T(p.get("rads")) ? [$fmt1("Rads    %d", $get(p, "rads"))] : [])), [$fmt1("Destiny %d", $get(p, "destiny")), $fmt1("Caps    %d", $get(p, "coins")), "", $fmt1("STR %2d  DEX %2d  CON %2d", $b.tuple((($1076) => {
        const $r = [];
        let s;
        for (const $1077 of $1076) {
          s = $1077;
          $r.push(self.stat(s));
        }
        return $r;
      })($slice(STATS, null, 3)))), $fmt1("INT %2d  WIS %2d  CHA %2d", $b.tuple((($1078) => {
        const $r = [];
        let s;
        for (const $1079 of $1078) {
          s = $1079;
          $r.push(self.stat(s));
        }
        return $r;
      })($slice(STATS, 3)))), "", "Holding", ("  " + $get(p, "melee"))]);
      if ($T($get(p, "ranged"))) {
        ammo = $get(WEAPONS, $get(p, "ranged")).ammo;
        $n.append(lines, $fmt("  %s (%s)", [$get(p, "ranged"), ($T($get(p, "usage").get(ammo)) ? $fmt1("d%d", $get($get(p, "usage"), ammo)) : "empty")]));
      }
      $n.append(lines, $fmt("  %s%s", [$or($get(p, "armor"), () => "no armor"), ($T($get(p, "shield")) ? (", " + $get(p, "shield")) : "")]));
      sup = (($1080) => {
        const $r = [];
        let k, v;
        for (const $1081 of $1080) {
          const $1082 = $u($1081);
          k = $1082[0];
          v = $1082[1];
          if (!(($T(v) && !$in(k, AMMO)))) continue;
          $r.push([k, v]);
        }
        return $r;
      })($b.sorted($get(p, "usage").items(), null, null));
      if (($T(sup) || $T($get(p, "count").get("salve")))) {
        lines = $iadd(lines, $add(["Supplies"], (($1083) => {
          const $r = [];
          let k, v;
          for (const $1084 of $1083) {
            const $1085 = $u($1084);
            k = $1085[0];
            v = $1085[1];
            $r.push($fmt("  %s d%d", [k, v]));
          }
          return $r;
        })(sup)));
        if ($T($get(p, "count").get("salve"))) {
          $n.append(lines, $fmt1("  potions x%d", $get($get(p, "count"), "salve")));
        }
      }
      lines = $iadd(lines, ["", $fmt1("Passkeys %d/3", $b.len($get(p, "stones")))]);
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
      if ($T(p.get("rads"))) {
        $n.append(cond, "IRRADIATED");
      }
      if ($T($get(p, "held"))) {
        $n.append(cond, "HELD FAST");
      }
      if ($lt(self.turn, $get(p, "until").get("fathead", -1))) {
        $n.append(cond, "FAT HEAD");
      }
      if ($lt(self.turn, $get(p, "until").get("ward", -1))) {
        $n.append(cond, "SHIELDED");
      }
      if ($lt(self.turn, $get(p, "until").get("hide", -1))) {
        $n.append(cond, "HARD AS NAILS");
      }
      if ($T($get(p, "torch"))) {
        $n.append(cond, "LANTERN LIT");
      }
      if ($lt(self.turn, $get(p, "until").get("burnt", -1))) {
        $n.append(cond, "MAGIC BURNT OUT");
      }
      if ((self.days_left() < DAY)) {
        $n.append(cond, "THE GODDESS WAKES");
      }
      self.shell.set_condition($n.join("\n", cond));
      if ((a.kind === "city")) {
        tune = $get($get(CITIES, self.city), "tune");
      } else if ((a.kind === "world")) {
        tune = "wastes";
      } else if ((a.kind === "inside")) {
        tune = "inside";
      } else {
        tune = ((a.lead === "colt") ? "lair" : "dungeon");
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
    { const $1086 = new $S([start]), $1087 = deque([start]);
      seen = $1086;
      q = $1087;
    }
    while ($T(q)) {
      {
        const $1088 = q.popleft();
        const $1089 = $u($1088);
        x = $1089[0];
        y = $1089[1];
      }
      for (const $1090 of DIRS) {
        const $1091 = $u($1090);
        dx = $1091[0];
        dy = $1091[1];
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
