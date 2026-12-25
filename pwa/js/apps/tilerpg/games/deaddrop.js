// Written by tools/port_tilerpg.py from the Python TileRPG game deaddrop: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $bits, $caught, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, math, random, re, namedtuple, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, inside_poly, pack_bits, unpack_bits, where, wrap, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, DEADLINE, WALKABLE, OPAQUE, WATER, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, success_chance, quality, QUALITY_NAMES, DAMAGE_CLASSES, WOUND_CHART, WOUND_NAMES, WOUND_SHORT, PAIN_EF, wound_level, shift_class, speed_of, hth_class, CHARS, CHAR_NAMES, SKILLS, COMBAT_SKILLS, MAX_LEVEL, BACKGROUNDS, RANKS, roll_chars, Weapon, WEAPONS, SHOP_WEAPONS, AMMO, ITEMS, GADGETS, START_GADGETS, DELIVERIES, Enemy, ENEMIES, PERSON_SHAPES, SKIN, EYE, person, bare, PEOPLE, TOWNSFOLK_TILES, WOMEN_TILES, ART, FLOOR_ITEMS, GRASS, grass, water, tree, pave, asphalt, facade_roof, NEON, draw_terrain, poly_fill, TERRAIN, ANIMATED_TERRAIN, Pic, PORTLAND, lm_bigben, lm_parliament, lm_towerbridge, lm_stpauls, lm_nelson, lm_eiffel, lm_arc, lm_notredame, lm_colosseum, lm_stpeters, lm_trevi, lm_pantheon, lm_brandenburg, lm_reichstag, lm_gedachtnis, lm_fernsehturm, lm_stbasil, lm_spasskaya, lm_mausoleum, lm_bolshoi, lm_empire, lm_chrysler, lm_liberty, lm_brooklyn, lm_un, lm_clocktower, lm_manmo, lm_junk, lm_hagiasophia, lm_bluemosque, lm_galata, lm_bazaar, lm_tokyotower, lm_kaminarimon, lm_pagoda, lm_torii, lm_missile, LANDMARKS, landmark_tile, all_tiles, landmark_walkable, CITY_W, CITY_H, STREET_X, STREET_Y, WORLD_CITIES, block_rect, site_rect, rect_cells, CITIES, CHECKPOINT, FERRY, district, make_city, door_step, ROOMS, ROOM_TILES, CLUB_FLOORS, CASINOS, GAMES, make_interior, NAMES, person_name, ROLES, FIXED_NAMES, CITY_ROLES, SHOPS, CLOSES, FATALES, Suspect, SUSPECTS, make_people, make_person, fill, front_name, GREETINGS, BYES, HEALTH, TOPICS, ROLE_TALK, CITY_TEXT, Lead, LEADS, THEMES, Lair, LAIRS, LAIR_LEVELS, STRIP_CLUES, LAIR_LORE, RESEARCH, _cid, _t, CLUES, suspect_talk, role_talk, ERRAND_WORDS, PARCELS, ERRAND_GIVERS, ERRAND_TAKERS, make_errands, generate_world, flight, Area, Mob, make_monster, make_dungeon, MUSIC, HEADLINES, HONOURS, EPILOGUE_HOOKS, TITLE, BANNER_FONT, BUTTON_WIDTH, PANEL_WRAP, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, make_folk, _w, _text, _effect;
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
  inside_poly = $req("core").inside_poly;
  pack_bits = $req("shell").pack_bits;
  unpack_bits = $req("shell").unpack_bits;
  where = $req("core").where;
  wrap = $req("core").wrap;
  $M.ANDROID = ANDROID;
  $M.blank = blank;
  $M.cap = cap;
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
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "deaddrop";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(1965, 10, 1, 9, 0);
  $M.START = START;
  DEADLINE = Math.trunc(Math.floor($sub(datetime.datetime(1965, 10, 11, 0, 0), START).total_seconds() / 60));
  $M.DEADLINE = DEADLINE;
  WALKABLE = new $S(["road", "cobble", "pave", "square", "grass", "path", "bridge", "quay", "dock", "door", "checkpoint", "pier", "rail", "floor", "carpet", "tile", "marble", "tatami", "exit", "hatch", "stairs_down", "stairs_up", "dfloor", "pool", "steam", "laser", "rubble", "control", "lava", "grate"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  WATER = new $S(["water"]);
  $M.WATER = WATER;
  CITY_GROUND = new $S(["road", "cobble", "pave", "square", "grass", "path", "bridge", "quay", "dock"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "carpet", "tile", "marble", "tatami"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "pool", "steam", "laser", "rubble", "control", "lava", "grate", "stairs_up", "stairs_down"]);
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
  success_chance = (pc, ef) => {
    ef = $max2(0.5, $min2(10, ef));
    return Math.max(1, $b.int($mul(pc, ef)));
  };
  $M.success_chance = success_chance;
  quality = (sc, r) => {
    let top;
    if (((r >= 100) || $gt(r, $min2(sc, 99)))) {
      return 0;
    }
    top = (-(Math.floor(-$min2(sc, 300) / 10)) * 10);
    if ((r <= Math.floor(top / 10))) {
      return 1;
    }
    if ((r <= Math.floor(top / 5))) {
      return 2;
    }
    if ((r <= Math.floor(top / 2))) {
      return 3;
    }
    return 4;
  };
  $M.quality = quality;
  QUALITY_NAMES = $d([0, "failure", 1, "Quality 1, Excellent", 2, "Quality 2, Very Good", 3, "Quality 3, Good", 4, "Quality 4, Acceptable"]);
  $M.QUALITY_NAMES = QUALITY_NAMES;
  DAMAGE_CLASSES = "ABCDEFGHIJKL";
  $M.DAMAGE_CLASSES = DAMAGE_CLASSES;
  WOUND_CHART = $d([4, [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 3], 3, [0, 0, 1, 1, 1, 2, 2, 3, 4, 4, 4, 4], 2, [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5], 1, [1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 5]]);
  $M.WOUND_CHART = WOUND_CHART;
  WOUND_NAMES = ["Stunned", "Light Wound", "Medium Wound", "Heavy Wound", "Incapacitated", "Killed"];
  $M.WOUND_NAMES = WOUND_NAMES;
  WOUND_SHORT = ["unhurt", "lightly wounded", "wounded", "badly wounded", "incapacitated", "dead"];
  $M.WOUND_SHORT = WOUND_SHORT;
  PAIN_EF = $d([1, 7, 2, 5, 3, 3]);
  $M.PAIN_EF = PAIN_EF;
  wound_level = (q, dc) => {
    let i;
    if (!$T(q)) {
      return null;
    }
    i = ($in(dc, DAMAGE_CLASSES) ? $n.index(DAMAGE_CLASSES, dc) : 0);
    return $get($get(WOUND_CHART, q), $max2(0, $min2(11, i)));
  };
  $M.wound_level = wound_level;
  shift_class = (dc, n) => {
    let i;
    i = $add($n.index(DAMAGE_CLASSES, dc), n);
    return $get(DAMAGE_CLASSES, $max2(0, $min2(11, i)));
  };
  $M.shift_class = shift_class;
  speed_of = (per, dex) => {
    let t;
    t = $add(per, dex);
    return ((t <= 7) ? 0 : ((t <= 15) ? 1 : ((t <= 23) ? 2 : 3)));
  };
  $M.speed_of = speed_of;
  hth_class = (str_) => {
    return ((str_ <= 8) ? "A" : ((str_ <= 13) ? "B" : "C"));
  };
  $M.hth_class = hth_class;
  CHARS = ["STR", "DEX", "WIL", "PER", "INT"];
  $M.CHARS = CHARS;
  CHAR_NAMES = $d(["STR", "Strength", "DEX", "Dexterity", "WIL", "Willpower", "PER", "Perception", "INT", "Intelligence"]);
  $M.CHAR_NAMES = CHAR_NAMES;
  SKILLS = $d(["Charisma", ["WIL"], "Connoisseur", ["INT"], "Cryptography", ["INT"], "Demolitions", ["INT"], "Disguise", ["INT"], "Driving", ["PER", "DEX"], "Electronics", ["INT"], "Evasion", ["STR", "DEX"], "Fire Combat", ["DEX", "PER"], "First Aid", ["INT"], "Gambling", ["PER"], "Hand-to-Hand", ["STR"], "Interrogation", ["INT"], "Local Customs", ["PER"], "Lockpicking", ["DEX"], "Photography", ["PER"], "Pickpocket", ["DEX"], "Science", ["INT"], "Seduction", null, "Sixth Sense", ["INT", "PER"], "Stealth", ["WIL"]]);
  $M.SKILLS = SKILLS;
  COMBAT_SKILLS = new $S(["Fire Combat", "Hand-to-Hand"]);
  $M.COMBAT_SKILLS = COMBAT_SKILLS;
  MAX_LEVEL = 15;
  $M.MAX_LEVEL = MAX_LEVEL;
  BACKGROUNDS = $d(["Naval Commander", $d(["late", "the Royal Navy", "chars", $d(["WIL", 2, "PER", 1]), "weapon", "9mm Automatic", "levels", $d(["Fire Combat", 6, "Hand-to-Hand", 4, "Charisma", 4, "Gambling", 4, "Seduction", 3, "Driving", 3, "Evasion", 3, "Sixth Sense", 3, "Connoisseur", 3, "Local Customs", 2, "First Aid", 2]), "cash", 120, "desc", "Twelve years at sea and two in Naval Intelligence. You shoot straight, play cards well, and know which wine goes with the fish."]), "Racing Driver", $d(["late", "the racing circuits", "chars", $d(["DEX", 2, "PER", 1]), "weapon", ".32 Automatic", "levels", $d(["Driving", 9, "Evasion", 5, "Fire Combat", 4, "Charisma", 3, "Seduction", 4, "Gambling", 3, "Hand-to-Hand", 2, "Sixth Sense", 3, "Electronics", 2, "Connoisseur", 2]), "cash", 100, "desc", "Le Mans, the Mille Miglia, the Targa Florio, and one crash too many. No one gets away from you in a car."]), "Cat Burglar", $d(["late", "the rooftops of Mayfair", "chars", $d(["DEX", 2, "WIL", 1]), "weapon", ".22 Silenced Pistol", "levels", $d(["Lockpicking", 9, "Stealth", 7, "Pickpocket", 6, "Evasion", 4, "Fire Combat", 3, "Electronics", 3, "Disguise", 3, "Sixth Sense", 2]), "cash", 80, "desc", "The Service caught you on a Mayfair rooftop with a duchess's emeralds, and offered you a choice. Locks open for you; guards don't see you."]), "Cryptanalyst", $d(["late", "the listening station", "chars", $d(["INT", 2, "PER", 1]), "weapon", ".32 Automatic", "levels", $d(["Cryptography", 9, "Electronics", 7, "Science", 6, "Demolitions", 3, "Fire Combat", 3, "Local Customs", 3, "Sixth Sense", 3, "Photography", 3, "Charisma", 2]), "cash", 70, "desc", "A mathematician from the listening station, lent to the field because you can read ORCUS's codes. You'll want to be at the console when it matters."]), "Commando", $d(["late", "the Special Boat Service", "chars", $d(["STR", 2, "WIL", 1]), "weapon", ".45 Automatic", "levels", $d(["Fire Combat", 7, "Hand-to-Hand", 7, "Demolitions", 5, "Stealth", 4, "Evasion", 4, "First Aid", 4, "Driving", 2, "Sixth Sense", 2]), "cash", 70, "desc", "Special Boat Service, then Aden, then the Service. You go in hard, and you come out again."]), "Society Darling", $d(["late", "the society pages", "chars", $d(["WIL", 1, "PER", 1, "INT", 1]), "weapon", ".22 Silenced Pistol", "levels", $d(["Charisma", 8, "Seduction", 8, "Gambling", 6, "Connoisseur", 7, "Local Customs", 4, "Disguise", 2, "Fire Combat", 2, "Driving", 3]), "cash", 220, "desc", "Eton or Cheltenham Ladies', a title somewhere in the family, and every casino on the Riviera knows your name. So does every head waiter. That's the point."]), "Foreign Correspondent", $d(["late", "Fleet Street", "chars", $d(["PER", 2, "INT", 1]), "weapon", ".38 Revolver", "levels", $d(["Local Customs", 8, "Interrogation", 5, "Disguise", 5, "Photography", 6, "Charisma", 4, "Sixth Sense", 4, "Fire Combat", 3, "Pickpocket", 2]), "cash", 90, "desc", "Twenty years filing from Cairo, Saigon and Budapest for a London daily. You speak six languages and know someone in every bar."]), "Police Inspector", $d(["late", "Scotland Yard", "chars", $d(["PER", 1, "WIL", 1, "STR", 1]), "weapon", ".38 Revolver", "levels", $d(["Interrogation", 8, "Fire Combat", 5, "Sixth Sense", 6, "Hand-to-Hand", 4, "Driving", 4, "Lockpicking", 3, "First Aid", 3, "Local Customs", 2]), "cash", 80, "desc", "Fifteen years at the Yard, Special Branch for the last five. People tell you things, sooner or later."])]);
  $M.BACKGROUNDS = BACKGROUNDS;
  RANKS = [[0, "Rookie"], [2, "Agent"], [4, "Senior Agent"]];
  $M.RANKS = RANKS;
  roll_chars = (bg, rng = random) => {
    let b;
    b = $get($get(BACKGROUNDS, bg), "chars");
    return (($9) => {
      const $r = new $D();
      let c;
      for (const $10 of $9) {
        c = $10;
        $r.set(c, Math.max(5, Math.min(15, ((5 + roll("2d5", rng)) + b.get(c, 0)))));
      }
      return $r;
    })(CHARS);
  };
  $M.roll_chars = roll_chars;
  Weapon = namedtuple("Weapon", "fire dc adj cap ammo range jam price silent desc");
  $M.Weapon = Weapon;
  WEAPONS = $d(["Fists", Weapon(false, null, 0, 0, null, 1, 101, 0, true, "your own two hands"), "Knife", Weapon(false, null, 1, 0, null, 1, 101, 3, true, "a flat throwing knife"), "Cosh", Weapon(false, null, 1, 0, null, 1, 101, 2, true, "a leather cosh"), "Swordstick", Weapon(false, null, 2, 0, null, 1, 101, 15, true, "a gentleman's cane with a blade in it"), ".22 Silenced Pistol", Weapon(true, "D", 0, 10, ".22 rounds", 6, 97, 30, true, "small, quiet and polite"), ".32 Automatic", Weapon(true, "E", 0, 7, ".32 rounds", 8, 98, 25, false, "a slim German pocket pistol"), ".38 Revolver", Weapon(true, "F", 0, 6, ".38 rounds", 8, 101, 25, false, "a police revolver; it never jams"), "9mm Automatic", Weapon(true, "G", 0, 13, "9mm rounds", 9, 99, 35, false, "a Belgian service pistol"), ".45 Automatic", Weapon(true, "H", 0, 7, ".45 rounds", 8, 98, 40, false, "heavy, loud and final"), "Machine Pistol", Weapon(true, "G", 0, 30, "9mm rounds", 7, 96, 60, false, "fires twice a turn")]);
  $M.WEAPONS = WEAPONS;
  SHOP_WEAPONS = ["Knife", "Cosh", "Swordstick", ".32 Automatic", ".38 Revolver", "9mm Automatic", ".45 Automatic"];
  $M.SHOP_WEAPONS = SHOP_WEAPONS;
  AMMO = $d([".22 rounds", [20, 4], ".32 rounds", [14, 3], ".38 rounds", [12, 3], "9mm rounds", [26, 4], ".45 rounds", [14, 4]]);
  $M.AMMO = AMMO;
  ITEMS = $d(["first aid kit", "dressings and morphine: First Aid heals a wound level", "brandy", "a hip flask: steadies the nerves (shakes off a stun)", "disguise kit", "wigs, putty and spectacles: Disguise gets you past people who know your face", "lockpicks", "+1 Ease Factor to Lockpicking", "forged papers", "a good passport in another name, for checkpoints", "formal wear", "a dinner jacket or an evening gown: the casinos insist"]);
  $M.ITEMS = ITEMS;
  GADGETS = $d(["Smoke Pellets", [3, "a cloud of smoke: anyone near loses you, and no one can shoot you through it for three turns"], "Skeleton Key", [null, "always used: +2 Ease Factor to Lockpicking"], "Dart Pen", [3, "a sleeping dart, fired in a line: a hit puts a guard to sleep (Fire Combat)"], "Wire Watch", [null, "a garrotte in the winder: a silent takedown of someone next to you who hasn't seen you (Stealth)"], "Limpet Mine", [2, "blows a locked gate, a safe or a console off its hinges (Demolitions)"], "Radio Lighter", [1, "calls the local station: they come and get you out of wherever you are"], "Signet Camera", [null, "always used: photographs the papers you find, for more intelligence"], "Rebreather", [null, "always used: water is no obstacle, and nothing drowns you"]]);
  $M.GADGETS = GADGETS;
  START_GADGETS = ["Smoke Pellets", "Skeleton Key"];
  $M.START_GADGETS = START_GADGETS;
  DELIVERIES = ["Dart Pen", "Limpet Mine", "Radio Lighter", "Signet Camera", "Rebreather", "Wire Watch"];
  $M.DELIVERIES = DELIVERIES;
  Enemy = namedtuple("Enemy", "name tile fire dc hth hdc wil speed survival traits weapon hint");
  $M.Enemy = Enemy;
  ENEMIES = $d(["hood", Enemy("ORCUS hood", "hood", 0, "A", 10, "C", 8, 1, 0, "human surrender", "a cosh", ""), "gunman", Enemy("ORCUS gunman", "gunman", 9, "E", 8, "B", 9, 1, 0, "human ranged surrender", "a pistol", ""), "guard", Enemy("ORCUS guard", "guard", 10, "G", 9, "B", 10, 1, 0, "human ranged surrender", "a machine pistol", ""), "dog", Enemy("guard dog", "dog", 0, "A", 11, "C", 12, 2, 0, "fast animal", "teeth", ""), "assassin", Enemy("assassin", "assassin", 12, "D", 11, "B", 11, 2, 0, "human ranged stealthy", "a silenced pistol", "an ORCUS assassin: quiet, and good"), "heavy", Enemy("bruiser", "heavy", 0, "A", 13, "D", 13, 1, 0, "human grab", "enormous hands", "a bruiser: keep out of reach of those hands"), "karateka", Enemy("karate man", "karateka", 0, "A", 13, "E", 11, 3, 0, "human fast", "the edge of a hand", "a karate man: faster than you"), "frogman", Enemy("frogman", "frogman", 9, "F", 8, "B", 10, 1, 0, "human ranged swim", "a speargun", ""), "tech", Enemy("ORCUS technician", "tech", 0, "A", 4, "A", 6, 1, 0, "human coward surrender", "a clipboard", "a technician in a white coat"), "shark", Enemy("shark", "shark", 0, "A", 12, "F", 14, 2, 0, "animal swim bound", "teeth", "a shark, in a tank: keep out of the water"), "perfumer", Enemy("the Perfumer", "perfumer", 12, "B", 9, "B", 12, 2, 2, "human ranged gas", "an atomiser of nerve gas", "the Perfumer: his scent sprays stun as they kill"), "gladiator", Enemy("the Gladiator", "gladiator", 0, "A", 14, "F", 14, 1, 2, "human grab", "a trident and a net", "the Gladiator, with a trident and a net"), "klinge", Enemy("Fräulein Klinge", "klinge", 13, "E", 11, "C", 12, 2, 2, "human ranged", "throwing knives", "Fräulein Klinge, who never misses with a knife"), "bear", Enemy("the Bear", "bear", 0, "A", 15, "E", 15, 1, 2, "human grab slow", "a bear hug", "the Bear: three hundred pounds of Siberian"), "silk", Enemy("Mr. Silk", "silk", 13, "D", 12, "D", 12, 2, 2, "human ranged stealthy grab", "a wire and a pistol", "Mr. Silk, who strangles with a silk scarf"), "abacus", Enemy("the Abacus", "abacus", 0, "A", 13, "F", 12, 2, 2, "human fast", "a sword in his cane", "the Abacus: he counts your moves before you make them"), "pehlivan", Enemy("the Pehlivan", "pehlivan", 0, "A", 15, "D", 15, 1, 2, "human grab", "oiled arms like cables", "the Pehlivan, champion of the oil wrestlers"), "kurogane", Enemy("Kurogane", "kurogane", 0, "A", 14, "G", 13, 3, 2, "human fast", "a hand of steel", "Kurogane: his right hand is steel"), "bodyguard", Enemy("the Chairman's bodyguard", "bodyguard", 12, "G", 13, "D", 13, 2, 1, "human ranged", "a machine pistol", ""), "chairman", Enemy("the Chairman of ORCUS", "chairman", 13, "H", 10, "B", 14, 2, 3, "human ranged", "a gold-plated pistol", "the Chairman of ORCUS")]);
  $M.ENEMIES = ENEMIES;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....bbbbbbbb....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....cccccc.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hhhhhh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....cccccccc....", "...cccccccccc...", "......k..k......", ".....ss..ss....."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  { const $11 = "#e0b090", $12 = "#1a1a1a";
    SKIN = $11;
    EYE = $12;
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
  PEOPLE = $d(["agent", $K(bare, null, ["M", "#2a2018", "#141418"], {tie: "#0a0a0a", shirt: "#f4f4f0", pants: "#141418"}), "agent_f", $K(bare, null, ["F", "#3a2414", "#8a1626"], {shoes: "#1a1a1a"}), "admiral", $K(bare, null, ["M", "#c8c8c8", "#1a2238"], {tie: "#6a1a1a", pants: "#1a2238"}), "secretary", bare("F", "#7a4a22", "#4a6a8a"), "tinker", $K(bare, null, ["M", "#a8a8a8", "#d8d4c8"], {tie: "#2a4a2a", pants: "#4a4a4a"}), "registrar", bare("F", "#5a5a5a", "#5a4a3a"), "chief", $K(bare, null, ["M", "#5a4a3a", "#4a4a42"], {tie: "#3a2a5a"}), "chief_f", bare("F", "#3a3a3a", "#3a4a3a"), "clerk", $K(bare, null, ["M", "#2a2018", "#6a1e1e"], {tie: "#d8b040", pants: "#2a1a1a"}), "doctor", $K(bare, null, ["M", "#4a3a2a", "#e8e8e8"], {tie: "#3a5a8a"}), "nurse", bare("F", "#4a3a2a", "#e8e8f0"), "barkeep", $K(bare, null, ["M", "#3a2a1a", "#3a2a1a"], {shirt: "#e8e4d8", tie: "#1a1a1a"}), "croupier", $K(bare, null, ["M", "#1a1a1a", "#1c1c20"], {tie: "#a01a1a"}), "tailor", $K(bare, null, ["M", "#7a7a7a", "#5a5a64"], {tie: "#d8b040"}), "armourer", $K(bare, null, ["M", "#4a4a3a", "#4a5a3a"], {tie: "#4a5a3a", shirt: "#4a5a3a"}), "fatale_f", $K(bare, null, ["F", "#f0d070", "#d8d8e8"], {shoes: "#c8c8d0"}), "fatale_f2", bare("F", "#a8301a", "#1a1a1a"), "fatale_f3", bare("F", "#141414", "#b81a3a"), "fatale_m", $K(bare, null, ["M", "#1a1410", "#ecebe4"], {tie: "#141414", shirt: "#ecebe4", pants: "#141414"}), "fatale_m2", $K(bare, null, ["M", "#c8a050", "#2a3a5a"], {tie: "#a0a0b0"}), "baron", $K(bare, null, ["M", "#d0d0d0", "#141418"], {tie: "#a01a1a", shirt: "#ffffff"}), "ferrier", bare("F", "#101010", "#1a6a4a"), "kalogeros", $K(bare, null, ["M", "#1a1a1a", "#ecebe4"], {tie: "#141414", pants: "#ecebe4"}), "marchbanks", $K(bare, null, ["M", "#b8905a", "#a88a5a"], {tie: "#7a2a1a", pants: "#7a6a4a"}), "malaspina", bare("F", "#8a3a1a", "#c8a040"), "thorne", $K(bare, null, ["M", "#e8e8e8", "#5a5040"], {tie: "#2a4a2a"}), "man", $K(person, null, ["M", "#2a2a2a", "#4a4a52"], {tie: "#3a2a5a"}), "man2", $K(bare, null, ["M", "#6a4a2a", "#6a5a40"], {tie: "#2a4a2a"}), "man3", $K(person, null, ["M", "#7a6a50", "#2a3a5a"], {brim: "#5a4a30", tie: "#8a2020"}), "beatnik", $K(bare, null, ["M", "#141414", "#141414"], {shirt: "#141414", tie: "#141414"}), "mod", $K(bare, null, ["M", "#3a2a1a", "#3a5a3a"], {tie: "#e0e0e0", pants: "#5a5a6a"}), "woman", bare("F", "#6a3a1a", "#c85a2a"), "woman2", bare("F", "#e0c060", "#3a7ac8"), "woman3", bare("F", "#2a1a10", "#e8e0d0"), "dolly", bare("F", "#141414", "#e83a8a"), "police_london", $K(person, null, ["M", "#101828", "#141c30"], {brim: "#101828", tie: "#141c30", pants: "#141c30"}), "police_paris", $K(person, null, ["M", "#1a2a5a", "#1a2a5a"], {brim: "#c83030", pants: "#1a2a5a"}), "police_rome", $K(person, null, ["M", "#ececec", "#1a1a2a"], {brim: "#1a1a1a", tie: "#ececec", pants: "#1a1a2a"}), "police_berlin", $K(person, null, ["M", "#4a5a4a", "#4a5a4a"], {brim: "#2a2a2a", pants: "#4a5a4a"}), "police_moscow", $K(person, null, ["M", "#3a4a6a", "#5a6a7a"], {brim: "#c83030", pants: "#3a4a6a"}), "police_newyork", $K(person, null, ["M", "#1a2448", "#1a2448"], {brim: "#101828", pants: "#1a2448"}), "police_hongkong", $K(person, null, ["M", "#a8986a", "#a8986a"], {brim: "#1a1a1a", pants: "#a8986a"}), "police_istanbul", $K(person, null, ["M", "#4a5a6a", "#4a5a6a"], {brim: "#141414", pants: "#4a5a6a"}), "police_tokyo", $K(person, null, ["M", "#1a2238", "#1a2238"], {brim: "#141414", pants: "#1a2238"}), "hood", $K(person, null, ["M", "#3a3a3a", "#4a4038"], {tie: "#4a4038", shirt: "#4a4038"}), "gunman", $K(person, null, ["M", "#1a1a1a", "#1e1e22"], {brim: "#101010", tie: "#1e1e22", shirt: "#3a3a40"}), "guard", $K(person, null, ["M", "#d86a10", "#d86a10"], {brim: "#a85008", tie: "#2a2a2a", shirt: "#d86a10", pants: "#d86a10"}), "assassin", $K(person, null, ["M", "#3a3020", "#8a7a5a"], {brim: "#2a2418", tie: "#8a7a5a"}), "heavy", $K(bare, null, ["M", SKIN, "#2a2a2a"], {tie: "#2a2a2a", shirt: "#2a2a2a"}), "karateka", $K(bare, null, ["M", "#141414", "#f0f0e8"], {tie: "#141414", shirt: "#f0f0e8", pants: "#f0f0e8", shoes: SKIN}), "tech", $K(bare, null, ["M", "#5a4a3a", "#ecece4"], {tie: "#d86a10", pants: "#d86a10"}), "bodyguard", $K(bare, null, ["M", "#141414", "#141418"], {tie: "#141418", shirt: "#d86a10"}), "chairman", $K(bare, null, ["M", "#c8c8d0", "#5a5a64"], {tie: "#5a5a64", shirt: "#5a5a64", pants: "#5a5a64"}), "perfumer", $K(bare, null, ["M", "#3a2a1a", "#9a7ac8"], {tie: "#f0c8f0", pants: "#5a3a7a"}), "klinge", $K(bare, null, ["F", "#f0e090", "#141414"], {shoes: "#3a3a3a"}), "bear", $K(person, null, ["M", "#6a4a2a", "#5a3a1a"], {brim: "#7a5a3a", tie: "#5a3a1a", shirt: "#5a3a1a"}), "silk", $K(bare, null, ["M", "#1a1a1a", "#e8e0c8"], {tie: "#f0f0f0", pants: "#c8c0a8"}), "abacus", $K(bare, null, ["M", "#141414", "#202830"], {tie: "#c8a040", shirt: "#202830"}), "pehlivan", $K(bare, null, ["M", "#141414", "#9a6a48"], {tie: "#9a6a48", shirt: "#9a6a48", pants: "#2a1a10", skin: "#9a6a48"}), "kurogane", $K(bare, null, ["M", "#141414", "#1a1a1a"], {tie: "#c8c8d0", shirt: "#1a1a1a", pants: "#1a1a1a", skin: "#e0b090"})]);
  $M.PEOPLE = PEOPLE;
  TOWNSFOLK_TILES = ["man", "man2", "man3", "beatnik", "mod", "woman", "woman2", "woman3", "dolly"];
  $M.TOWNSFOLK_TILES = TOWNSFOLK_TILES;
  WOMEN_TILES = new $S(["woman", "woman2", "woman3", "dolly", "agent_f", "secretary", "registrar", "chief_f", "nurse", "fatale_f", "fatale_f2", "fatale_f3", "ferrier", "malaspina", "klinge"]);
  $M.WOMEN_TILES = WOMEN_TILES;
  ART = $d(["dog", [$d(["f", "#2a1e14", "e", "#d8b040", "n", "#1a1a1a", "t", "#8a5a2a"]), ["................", "................", "................", "................", "................", "................", "...........ff...", "..........ffff..", "..........fffen.", "f.........ftf...", ".ffffffffffff...", "..fffffffff.....", "..ftfffftff.....", "..f.f....f.f....", "..f.f....f.f....", "................"]], "shark", [$d(["g", "#6a7a8a", "w", "#d8dce0", "e", "#141414", "t", "#f0f0f0", "m", "#3a1a1a"]), ["................", "................", "................", "......g.........", ".....gg.........", "....ggg.........", "...gggggggggg..g", ".ggggggggggggggg", "geggggggggggggg.", "gmtmwwwwwwwwgg.g", ".wwwwwwwwwwww..g", "...wwwwwwww.....", "................", "................", "................", "................"]], "frogman", [$d(["k", "#141414", "m", "#6a8a9a", "y", "#e0c020", "f", "#2a2a2a", "g", "#9a9aa0"]), ["................", "......kkkk......", ".....kkkkkk.....", ".....kmmmmk.....", ".....kmmmmk.....", "......kkkk..y...", "....kkkkkkkky...", "...kkkkkkkkky...", "..gkkkkkkkkk....", "..ggkkkkkkkk....", "...kkkkkkkk.....", ".....kkkkkk.....", ".....kk..kk.....", ".....kk..kk.....", "....fff..fff....", "...ffff..ffff..."]], "gladiator", [$d(["h", "#c8a040", "k", SKIN, "e", EYE, "r", "#a82020", "b", "#6a4a2a", "t", "#b8b8c0", "s", "#4a3020"]), ["....h...........", "....hhhh........", "...hhhhhh....t..", "...hheehh...ttt.", "...hhkkhh....t..", "....kkkk.....t..", "...kkkkkk....t..", "..kkrrrrkkk..t..", "..k.rrrrr.kkkt..", "....rrrrr....t..", "....bbbbb....t..", "....rrrrr....t..", "....k...k....t..", "....k...k.......", "....s...s.......", "...ss...ss......"]], "downed", [$d(["c", "#4a4a52", "k", SKIN, "y", "#3a2a1a", "p", "#2a2a30", "s", "#141414"]), ["................", "................", "................", "................", "................", "................", "................", "................", "................", "................", "..yy............", ".ykkkccccccppps.", ".ykkcccccccpppss", "..yy..kk....ps..", "................", "................"]], "film", [$d(["m", "#9aa0a8", "d", "#4a4e54", "b", "#141414", "y", "#e0b030"]), ["................", "................", "................", "................", ".....mmmmmm.....", "....mddddddm....", "....mdbbbbdm....", "....mdbyybdm....", "....mdbyybdm....", "....mdbbbbdm....", "....mddddddm....", ".....mmmmmm.....", "......bbbbbbbbb.", "......b.b.b.b.b.", "......bbbbbbbbb.", "................"]], "note", [$d(["p", "#e8e0c8", "i", "#3a3a6a"]), ["................", "................", "................", "................", "................", ".....pppppp.....", ".....piiiip.....", ".....pppppp.....", ".....piiipp.....", ".....pppppp.....", ".....piiiip.....", ".....pppppp.....", "................", "................", "................", "................"]], "papers", [$d(["f", "#c8a858", "p", "#f0ece0", "r", "#c82020", "d", "#8a7040"]), ["................", "................", "................", "................", "...fffffffff....", "...fpppppppfr...", "...fppppppprr...", "...fpdddddppr...", "...fpppppppfr...", "...fpddddpppf...", "...fpppppppff...", "...fffffffff....", "................", "................", "................", "................"]], "kit", [$d(["w", "#e8e8e8", "r", "#d02020", "g", "#8a8a8a"]), ["................", "................", "................", "................", "................", "....gggggggg....", "....wwwwwwww....", "....wwwrrwww....", "....wwrrrrww....", "....wwrrrrww....", "....wwwrrwww....", "....wwwwwwww....", "................", "................", "................", "................"]], "ammo", [$d(["b", "#5a4a2a", "y", "#d8b040", "d", "#3a2a14"]), ["................", "................", "................", "................", "................", "................", "....y.y.y.y.....", "....y.y.y.y.....", "...bbbbbbbbb....", "...bdddddddb....", "...bbbbbbbbb....", "...bbbbbbbbb....", "................", "................", "................", "................"]], "cash", [$d(["g", "#5a8a5a", "d", "#3a6a3a", "w", "#e8e8d0"]), ["................", "................", "................", "................", "................", "................", "...gggggggggg...", "...gddwwwwddg...", "...gdwgggdwdg...", "...gddwwwwddg...", "...gggggggggg...", "....dddddddddd..", "................", "................", "................", "................"]], "key", [$d(["y", "#d8b040", "d", "#8a6a20"]), ["................", "................", "................", "................", "................", "................", "....yyy.........", "...y...y........", "...y...yyyyyyy..", "...y...y...y.y..", "....yyy.........", "................", "................", "................", "................", "................"]], "trap", [$d(["w", "#c8c8d0", "g", "#5a6a3a", "r", "#a02020"]), ["................", "................", "................", "................", "................", "................", "..g..........g..", "..gwwwwwwwwwwg..", "..g..........g..", "..r..........r..", "................", "................", "................", "................", "................", "................"]], "smoke", [$d(["a", "#d8d8d8", "b", "#b0b0b4", "c", "#909098"]), ["................", "....aaa...bb....", "..aaaaabbbbbb...", ".aabbbbbbbaaaa..", ".abbbcccbbbaaaa.", "aabbcccccbbbaaa.", "aabbcccccbbbbaa.", ".abbbcccbbbbbaa.", ".aabbbbbbbbbaa..", "..aaabbbbbbaa...", "...aaaaaaaaa....", ".....aaaaa......", "................", "................", "................", "................"]], "hit", [$d(["r", "#ff5030", "y", "#ffe060"]), ["................", "................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....ryyyr......", "..rrryyyyyrrr...", ".....ryyyr......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................"]], "bullet", [$d(["y", "#ffe8a0"]), ["................", "................", "................", "................", "................", "................", "................", ".......yy.......", ".......yy.......", "................", "................", "................", "................", "................", "................", "................"]], "dart", [$d(["y", "#c8e8ff", "r", "#e02020"]), ["................", "................", "................", "................", "................", "................", "................", "......ryyyy.....", "................", "................", "................", "................", "................", "................", "................", "................"]], "gas", [$d(["p", "#c8a0e8", "q", "#a080c8"]), ["................", "................", "................", "................", "......pq.p......", ".....pqppqp.....", "....pqpqqpqp....", ".....pqppqp.....", "......pq.p......", "................", "................", "................", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["film", "note", "papers", "kit", "ammo", "cash", "key", "trap", "body"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  $set(ART, "body", [$dict($get($get(ART, "downed"), 0), $d(["c", "#3a2a2a", "k", "#c8a888"])), $get($get(ART, "downed"), 1)]);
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
    for (let $13 = 2, $13e = 16; $13 < $13e; $13 += 4) {
      y = $13;
      x0 = $modn(((y * 5) + $mul(phase, 3)), 16);
      for (let $14 = 0, $14e = 4; $14 < $14e; $14 += 1) {
        k = $14;
        $set($get(g, y), $modn((x0 + k), 16), shade(base, 1.7));
      }
    }
    return g;
  };
  $M.water = water;
  tree = (rng, colours, ground = null) => {
    let g, light, mid, dark;
    g = ($T(ground) ? ground : grass(rng));
    rect(g, 7, 11, 8, 15, "#4a3020");
    {
      const $15 = colours;
      const $16 = $u($15);
      light = $16[0];
      mid = $16[1];
      dark = $16[2];
    }
    disc(g, 7.5, 7, 6.6, dark, rng, 0.6);
    disc(g, 7.5, 6.5, 5.6, mid, rng, 0.6);
    disc(g, 6, 5, 2.6, light, rng, 0.5);
    speckle_within(g, rng, mid, [light, dark], 0.12);
    return g;
  };
  $M.tree = tree;
  pave = (rng, base = "#8e8a80", line = "#76726a") => {
    let g, i;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.05), shade(base, 0.95)], 0.25);
    for (let $17 = 0, $17e = 16; $17 < $17e; $17 += 1) {
      i = $17;
      {
        const $18 = line;
        $set($get(g, 7), i, $18);
        $set($get(g, 15), i, $18);
      }
      {
        const $19 = line;
        $set($get(g, i), 7, $19);
        $set($get(g, i), 15, $19);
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
  facade_roof = $f((rng, base, trim, chimneys = true) => {
    let g, x;
    g = roof(rng, base);
    rect(g, 0, 0, 15, 0, trim);
    rect(g, 0, 15, 15, 15, shade(trim, 0.7));
    if ($T(chimneys)) {
      x = rng.randrange(2, 12);
      rect(g, x, 3, (x + 2), 5, "#7a4a3a");
      rect(g, x, 3, (x + 2), 3, "#a86a5a");
    }
    return g;
  }, ["rng", "base", "trim", "chimneys"]);
  $M.facade_roof = facade_roof;
  NEON = ["#ff4aa8", "#4ae0ff", "#ffe04a", "#7aff6a", "#ff7a3a"];
  $M.NEON = NEON;
  draw_terrain = (name, frame = 0) => {
    let rng, g, i, y, x, _, c, k, rng2, cols, on, a, e, x0;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "road")) {
      return asphalt(rng);
    }
    if ((name === "cobble")) {
      g = stone_blocks(rng, "#6a6660", "#45423e", 4, 3);
      return g;
    }
    if ((name === "pave")) {
      return pave(rng);
    }
    if ((name === "square")) {
      g = pave(rng, "#a8a090", "#8a8274");
      for (let $20 = 0, $20e = 16; $20 < $20e; $20 += 1) {
        i = $20;
        {
          const $21 = "#988f80";
          $set($get(g, i), i, $21);
          $set($get(g, i), (15 - i), $21);
        }
      }
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#a89870");
      speckle(g, rng, ["#b8a880", "#988860", "#c8b890"], 0.4);
      return g;
    }
    if ((name === "tree" || name === "tree_r" || name === "tree_y")) {
      return tree(rng, $get($d(["tree", ["#6a9a4a", "#3e7a32", "#2a5a22"], "tree_r", ["#e08a3e", "#c8642e", "#8a3e1c"], "tree_y", ["#f0d850", "#d8b030", "#9a7a18"]]), name));
    }
    if ((name === "water")) {
      return water(rng, frame);
    }
    if ((name === "bridge")) {
      g = stone_blocks(rng, "#9a9284", "#7a7468", 8, 4);
      rect(g, 0, 0, 15, 1, "#5a564e");
      rect(g, 0, 14, 15, 15, "#5a564e");
      return g;
    }
    if ((name === "quay")) {
      g = stone_blocks(rng, "#a8a090", "#888070", 8, 8);
      return g;
    }
    if ((name === "dock")) {
      return $K(planks, null, [rng, "#7a5a36", "#3a2a18"], {vertical: true});
    }
    if ((name === "pier")) {
      g = $K(planks, null, [rng, "#8a6a40", "#4a3420"], {vertical: true});
      rect(g, 0, 0, 1, 15, "#d8d8d8");
      rect(g, 14, 0, 15, 15, "#d8d8d8");
      return g;
    }
    if ((name === "rail")) {
      g = asphalt(rng);
      for (const $22 of [1, 5, 9, 13]) {
        y = $22;
        rect(g, 3, y, 12, (y + 1), "#4a3420");
      }
      rect(g, 5, 0, 5, 15, "#b8b8c0");
      rect(g, 10, 0, 10, 15, "#b8b8c0");
      return g;
    }
    if ((name === "lamp")) {
      g = pave(rng);
      if ((frame === 0)) {
        disc(g, 7.5, 3, 4.5, mix("#8e8a80", "#f0d070", 0.35));
      }
      rect(g, 7, 5, 8, 15, "#2a2a2a");
      rect(g, 5, 14, 10, 15, "#2a2a2a");
      rect(g, 5, 1, 10, 4, ((frame === 0) ? "#f0d070" : "#c8a848"));
      rect(g, 5, 0, 10, 0, "#2a2a2a");
      return g;
    }
    if ((name === "door")) {
      g = stone_blocks(rng, "#7a6a5a", "#4a3e32", 4, 3);
      rect(g, 4, 2, 11, 15, "#2a1a0c");
      rect(g, 5, 3, 10, 15, "#5a3a22");
      rect(g, 7, 3, 8, 15, "#3a2414");
      rect(g, 9, 9, 9, 9, "#d8b040");
      rect(g, 3, 1, 12, 1, "#d8b040");
      return g;
    }
    if ((name === "hedge")) {
      g = grass(rng);
      rect(g, 0, 3, 15, 12, "#2e5a2a");
      speckle_within(g, rng, "#2e5a2a", ["#3a6a32", "#244a20"], 0.4);
      return g;
    }
    if ((name === "railing")) {
      g = pave(rng);
      rect(g, 0, 4, 15, 4, "#1a1a1a");
      rect(g, 0, 12, 15, 12, "#1a1a1a");
      for (let $23 = 1, $23e = 16; $23 < $23e; $23 += 3) {
        x = $23;
        rect(g, x, 2, x, 13, "#1a1a1a");
        $set($get(g, 1), x, "#c8a040");
      }
      return g;
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $24 = 0, $24e = 14; $24 < $24e; $24 += 1) {
        _ = $24;
        { const $25 = rng.randrange(1, 15), $26 = rng.randrange(1, 15);
          x = $25;
          y = $26;
        }
        $set($get(g, y), x, rng.choice(["#e04040", "#f0e040", "#f0f0f0", "#c050c0"]));
      }
      return g;
    }
    if ((name === "statue")) {
      g = pave(rng);
      rect(g, 3, 11, 12, 15, "#8a8a8a");
      rect(g, 4, 10, 11, 10, "#a0a0a0");
      rect(g, 6, 2, 9, 9, "#4a6a5a");
      rect(g, 7, 0, 8, 2, "#4a6a5a");
      rect(g, 5, 4, 10, 5, "#4a6a5a");
      return g;
    }
    if ((name === "fountain")) {
      g = pave(rng);
      disc(g, 7.5, 8, 7, "#a8a090");
      disc(g, 7.5, 8, 5.8, "#3a7a9a");
      rect(g, 7, 2, 8, 9, "#d8d8d0");
      c = ((frame === 0) ? "#d8f0ff" : "#a8d8f0");
      disc(g, 7.5, (3 + frame), 2.2, c);
      for (const $27 of [4, 11]) {
        x = $27;
        $set($get(g, (6 + frame)), x, c);
      }
      return g;
    }
    if ((name === "obelisk")) {
      g = pave(rng);
      poly_fill(g, [[6, 15], [10, 15], [9, 2], [7, 2]], "#b8a078");
      poly_fill(g, [[7, 2], [9, 2], [8, 0]], "#c8b088");
      rect(g, 5, 14, 11, 15, "#8a8070");
      return g;
    }
    if ((name === "bench")) {
      g = pave(rng);
      rect(g, 1, 6, 14, 8, "#6a4a2a");
      rect(g, 1, 4, 14, 4, "#6a4a2a");
      rect(g, 2, 9, 2, 12, "#1a1a1a");
      rect(g, 13, 9, 13, 12, "#1a1a1a");
      return g;
    }
    if ((name === "phonebox")) {
      g = pave(rng);
      rect(g, 4, 0, 11, 15, "#b81818");
      rect(g, 4, 0, 11, 1, "#8a1010");
      rect(g, 5, 3, 10, 3, "#f0f0f0");
      for (const $28 of [5, 8, 11]) {
        y = $28;
        rect(g, 5, y, 10, (y + 1), "#2a3a4a");
      }
      rect(g, 4, 15, 11, 15, "#5a0808");
      return g;
    }
    if ((name === "bus")) {
      g = asphalt(rng);
      rect(g, 0, 1, 15, 14, "#c81a1a");
      for (const $29 of [3, 8]) {
        y = $29;
        for (let $30 = 1, $30e = 15; $30 < $30e; $30 += 3) {
          x = $30;
          rect(g, x, y, (x + 1), (y + 2), "#2a3a4a");
        }
      }
      rect(g, 0, 7, 15, 7, "#f0e8c8");
      rect(g, 2, 14, 4, 15, "#141414");
      rect(g, 11, 14, 13, 15, "#141414");
      return g;
    }
    if ((name === "taxi")) {
      g = asphalt(rng);
      rect(g, 1, 6, 14, 12, "#f0c818");
      rect(g, 4, 3, 11, 6, "#f0c818");
      rect(g, 5, 4, 7, 6, "#4a5a6a");
      rect(g, 8, 4, 10, 6, "#4a5a6a");
      rect(g, 6, 2, 9, 2, "#e8e8e8");
      rect(g, 1, 9, 14, 9, "#1a1a1a");
      rect(g, 2, 12, 4, 14, "#141414");
      rect(g, 11, 12, 13, 14, "#141414");
      return g;
    }
    if ((name === "scooter")) {
      g = pave(rng);
      disc(g, 3.5, 12, 2.4, "#1a1a1a");
      disc(g, 12, 12, 2.4, "#1a1a1a");
      poly_fill(g, [[5, 13], [12, 13], [12, 8], [9, 8], [8, 11], [5, 11]], "#8ad0c0");
      rect(g, 4, 4, 5, 11, "#6a6a6a");
      rect(g, 2, 4, 7, 4, "#1a1a1a");
      rect(g, 8, 7, 12, 7, "#4a3020");
      return g;
    }
    if ((name === "kiosk")) {
      g = pave(rng);
      rect(g, 4, 3, 11, 15, "#2a5a3a");
      rect(g, 3, 1, 12, 2, "#2a5a3a");
      disc(g, 7.5, 0.5, 2, "#2a5a3a");
      for (let $31 = 4, $31e = 14; $31 < $31e; $31 += 3) {
        y = $31;
        rect(g, 5, y, 10, (y + 1), rng.choice(["#e8d0a0", "#d07050", "#a0c0d0", "#e8e0d0"]));
      }
      return g;
    }
    if ((name === "cafe")) {
      g = pave(rng);
      disc(g, 7.5, 6, 6.5, "#c83030");
      for (let $32 = 0, $32e = 16; $32 < $32e; $32 += 3) {
        k = $32;
        disc(g, (7.5 + (6 * math.cos(k))), (6 + (6 * math.sin(k))), 1.2, "#f0f0e8");
      }
      rect(g, 7, 6, 8, 14, "#3a3a3a");
      rect(g, 2, 13, 5, 13, "#3a3a3a");
      rect(g, 10, 13, 13, 13, "#3a3a3a");
      return g;
    }
    if ((name === "neon" || name === "neon2" || name === "billboard")) {
      g = grid_of("#1a1a22");
      rng2 = random.Random(name);
      cols = rng2.sample(NEON, 3);
      rect(g, 1, 1, 14, 14, "#26262e");
      on = (frame === 0);
      { let $33n = 0; for (const $33 of [3, 7, 11]) {
        k = $33n++;
        y = $33;
        c = (($T(on) || (k === 1)) ? $get(cols, k) : shade($get(cols, k), 0.35));
        x0 = rng2.randrange(2, 5);
        rect(g, x0, y, $add(x0, rng2.randrange(6, 10)), (y + 1), c);
      } }
      if ((name === "billboard")) {
        rect(g, 0, 0, 15, 0, ($T(on) ? "#e0e0e0" : "#8a8a8a"));
        rect(g, 0, 15, 15, 15, (!$T(on) ? "#e0e0e0" : "#8a8a8a"));
      }
      return g;
    }
    if ((name === "lantern")) {
      g = pave(rng);
      rect(g, 7, 10, 8, 15, "#3a2a1a");
      c = ((frame === 0) ? "#e83a2a" : "#c8281a");
      disc(g, 7.5, 6, 4.5, c);
      rect(g, 4, 1, 11, 2, "#1a1a1a");
      rect(g, 4, 10, 11, 10, "#1a1a1a");
      rect(g, 7, 4, 8, 8, "#f0d040");
      return g;
    }
    if ((name === "stall")) {
      g = pave(rng);
      for (let $34 = 0, $34e = 16; $34 < $34e; $34 += 4) {
        x = $34;
        rect(g, x, 0, (x + 1), 6, "#c83a2a");
        rect(g, (x + 2), 0, (x + 3), 6, "#f0e8d8");
      }
      rect(g, 1, 9, 14, 13, "#7a5a3a");
      for (let $35 = 2, $35e = 14; $35 < $35e; $35 += 3) {
        x = $35;
        disc(g, (x + 0.5), 9, 1.3, rng.choice(["#e0a030", "#c04030", "#80a040", "#e0e0c0"]));
      }
      return g;
    }
    if ((name === "junk_s")) {
      g = water(rng, frame);
      poly_fill(g, [[1, 11], [15, 11], [13, 15], [3, 15]], "#5a3a20");
      poly_fill(g, [[5, 1], [12, 3], [12, 10], [5, 10]], "#b04a2a");
      for (const $36 of [3, 5, 7, 9]) {
        y = $36;
        rect(g, 5, y, 12, y, "#7a2a14");
      }
      rect(g, 8, 0, 8, 11, "#3a2a1a");
      return g;
    }
    if ((name === "ferry")) {
      g = water(rng, frame);
      rect(g, 1, 5, 14, 12, "#2a5a3a");
      rect(g, 2, 3, 13, 6, "#f0f0e8");
      rect(g, 3, 4, 12, 4, "#5a7a8a");
      rect(g, 1, 12, 14, 13, "#1a2a1a");
      return g;
    }
    if ((name === "berlinwall")) {
      g = grid_of("#b8b4a8");
      speckle(g, rng, ["#a8a498", "#c8c4b8"], 0.3);
      for (let $37 = 0, $37e = 16; $37 < $37e; $37 += 4) {
        x = $37;
        rect(g, x, 0, x, 15, "#9a968a");
      }
      rect(g, 0, 0, 15, 3, "#c8c4bc");
      rect(g, 0, 3, 15, 3, "#8a867a");
      return g;
    }
    if ((name === "sand_w")) {
      g = grid_of("#b8a888");
      speckle(g, rng, ["#a89878", "#c8b898"], 0.4);
      for (let $38 = 0, $38e = 16; $38 < $38e; $38 += 5) {
        x = $38;
        $set($get(g, rng.randrange(16)), x, "#8a7a5a");
      }
      return g;
    }
    if ((name === "watchtower")) {
      g = grid_of("#b8a888");
      rect(g, 5, 4, 10, 15, "#a8a8a0");
      rect(g, 3, 0, 12, 5, "#c8c8c0");
      rect(g, 4, 2, 11, 3, "#2a3a4a");
      disc(g, 12, 1, 1.5, ((frame === 0) ? "#f0f0c0" : "#a8a888"));
      return g;
    }
    if ((name === "checkpoint")) {
      g = asphalt(rng);
      rect(g, 0, 7, 15, 8, "#e0e0e0");
      for (let $39 = 0, $39e = 16; $39 < $39e; $39 += 4) {
        x = $39;
        rect(g, x, 7, (x + 1), 8, "#c82020");
      }
      rect(g, 0, 0, 5, 5, "#e8e8e0");
      rect(g, 1, 1, 4, 2, "#5a7a9a");
      return g;
    }
    if ((name === "kremlin_w")) {
      g = stone_blocks(rng, "#a83a2a", "#7a2418", 4, 3);
      for (let $40 = 0, $40e = 16; $40 < $40e; $40 += 6) {
        x = $40;
        poly_fill(g, [[x, 4], [(x + 4), 4], [(x + 4), 0], [(x + 3), 2], [(x + 2), 0], [(x + 1), 2], [x, 0]], "#b84a3a");
      }
      rect(g, 0, 15, 15, 15, "#5a1a10");
      return g;
    }
    if ((name === "palace_w")) {
      g = stone_blocks(rng, "#8a8478", "#5a564e", 5, 4);
      rect(g, 0, 0, 15, 1, "#e8e4dc");
      return g;
    }
    if ((name === "dome_gold")) {
      g = grass(rng);
      rect(g, 4, 9, 11, 15, "#e8e0d0");
      disc(g, 7.5, 7, 4.2, "#e0b030");
      poly_fill(g, [[6, 4], [9, 4], [7.5, 0]], "#e0b030");
      disc(g, 6.2, 6, 1.3, "#f8e080");
      return g;
    }
    if ((name === "monument")) {
      g = pave(rng);
      rect(g, 3, 9, 12, 15, "#8a8478");
      rect(g, 5, 1, 10, 9, "#7a6a4a");
      disc(g, 7.5, 1.5, 2, "#7a6a4a");
      return g;
    }
    if ((name === "b_brick")) {
      return facade_roof(rng, "#5a4a44", "#8a4a32");
    }
    if ((name === "b_stucco")) {
      return facade_roof(rng, "#6a6a72", "#e8e4dc");
    }
    if ((name === "b_mansard")) {
      g = $K(facade_roof, null, [rng, "#7a8088", "#e0d8c4"], {chimneys: false});
      for (const $41 of [2, 7, 12]) {
        x = $41;
        rect(g, x, 5, (x + 2), 9, "#e0d8c4");
        rect(g, (x + 1), 6, (x + 1), 8, "#3a4048");
      }
      return g;
    }
    if ((name === "b_terra")) {
      g = roof(rng, "#b0582e");
      rect(g, 0, 0, 15, 0, "#d8b888");
      return g;
    }
    if ((name === "b_ochre")) {
      g = grid_of("#c89a58");
      speckle(g, rng, ["#d0a464", "#b88a4a"], 0.2);
      rect(g, 1, 1, 14, 14, "#b07a3a");
      rect(g, 2, 2, 13, 13, "#c8905a");
      for (let $42 = 0, $42e = 3; $42 < $42e; $42 += 1) {
        _ = $42;
        { const $43 = rng.randrange(3, 12), $44 = rng.randrange(3, 12);
          x = $43;
          y = $44;
        }
        disc(g, x, y, 1.3, "#4a7a3a");
      }
      return g;
    }
    if ((name === "b_grey")) {
      return facade_roof(rng, "#5a5a5e", "#9a9a98");
    }
    if ((name === "b_east")) {
      g = grid_of("#8a8a86");
      for (let $45 = 0, $45e = 16; $45 < $45e; $45 += 4) {
        y = $45;
        rect(g, 0, y, 15, y, "#6a6a66");
      }
      for (let $46 = 0, $46e = 16; $46 < $46e; $46 += 8) {
        x = $46;
        rect(g, x, 0, x, 15, "#6a6a66");
      }
      speckle(g, rng, ["#7a7a76"], 0.1);
      return g;
    }
    if ((name === "b_stalin")) {
      g = $K(facade_roof, null, [rng, "#3a6a4a", "#e8d8a0"], {chimneys: false});
      rect(g, 6, 6, 9, 9, "#d8c890");
      return g;
    }
    if ((name === "b_redbrick")) {
      return facade_roof(rng, "#6a3a30", "#b04a3a");
    }
    if ((name === "b_brown")) {
      return facade_roof(rng, "#4a3a32", "#7a4a3a");
    }
    if ((name === "b_sky")) {
      g = grid_of("#7a7a80");
      speckle(g, rng, ["#6a6a70", "#8a8a90"], 0.2);
      rect(g, 0, 0, 15, 0, "#c8c8c8");
      x = rng.randrange(2, 9);
      disc(g, (x + 2.5), 7, 3, "#6a4a2a");
      rect(g, x, 7, (x + 5), 12, "#5a3a20");
      rect(g, (x + 1), 12, (x + 1), 14, "#2a2a2a");
      rect(g, (x + 4), 12, (x + 4), 14, "#2a2a2a");
      return g;
    }
    if ((name === "b_tenement")) {
      g = grid_of("#a8a49a");
      speckle(g, rng, ["#989488", "#b8b4a8"], 0.3);
      for (const $47 of [3, 8, 13]) {
        y = $47;
        rect(g, 0, y, 15, y, "#6a665e");
        for (let $48 = 1, $48e = 15; $48 < $48e; $48 += 2) {
          x = $48;
          if ((rng.random() < 0.5)) {
            $set($get(g, (y + 1)), x, rng.choice(["#e04040", "#4060e0", "#f0f0f0", "#e0c040"]));
          }
        }
      }
      return g;
    }
    if ((name === "b_concrete")) {
      g = grid_of("#9a9a96");
      speckle(g, rng, ["#8a8a86", "#aaaaa6"], 0.2);
      rect(g, 0, 0, 15, 1, "#bababa");
      rect(g, 3, 4, 7, 8, "#7a7a76");
      return g;
    }
    if ((name === "b_wood")) {
      return facade_roof(rng, "#8a4a32", "#c8a070");
    }
    if ((name === "b_dome")) {
      g = grid_of("#c8b89a");
      disc(g, 7.5, 7.5, 6.6, "#7a8a96");
      disc(g, 6, 6, 3, "#8a9aa6");
      rect(g, 7, 0, 8, 1, "#d8b040");
      return g;
    }
    if ((name === "b_kawara")) {
      g = grid_of("#3e4248");
      for (let $49 = 0, $49e = 16; $49 < $49e; $49 += 3) {
        y = $49;
        for (let $50 = 0, $50e = 16; $50 < $50e; $50 += 1) {
          x = $50;
          if (($modn((x + Math.floor(y / 3)), 3) === 0)) {
            $set($get(g, y), x, "#2a2e34");
          }
        }
      }
      rect(g, 0, 7, 15, 8, "#5a5e64");
      return g;
    }
    if ((name === "b_hq")) {
      g = $K(facade_roof, null, [rng, "#4a4a52", "#d8d4c8"], {chimneys: false});
      rect(g, 6, 4, 9, 11, "#3a3a42");
      rect(g, 7, 2, 8, 3, "#8a8a92");
      return g;
    }
    if ((name === "floor")) {
      return planks(rng, "#7a5634", "#5e4024");
    }
    if ((name === "carpet")) {
      g = grid_of("#6e1e1e");
      speckle(g, rng, ["#7a2424"], 0.2);
      for (let $51 = 0, $51e = 16; $51 < $51e; $51 += 4) {
        i = $51;
        {
          const $52 = "#a08030";
          $set($get(g, 1), (i + 1), $52);
          $set($get(g, 14), (i + 2), $52);
        }
        {
          const $53 = "#a08030";
          $set($get(g, (i + 1)), 1, $53);
          $set($get(g, (i + 2)), 14, $53);
        }
      }
      return g;
    }
    if ((name === "tile")) {
      g = grid_of("#d8d8d0");
      for (let $54 = 0, $54e = 16; $54 < $54e; $54 += 1) {
        y = $54;
        for (let $55 = 0, $55e = 16; $55 < $55e; $55 += 1) {
          x = $55;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#3a3a3a");
          }
        }
      }
      return g;
    }
    if ((name === "marble")) {
      g = grid_of("#e0dcd4");
      speckle(g, rng, ["#d0ccc4", "#c8c4bc"], 0.2);
      for (let $56 = 0, $56e = 16; $56 < $56e; $56 += 1) {
        i = $56;
        $set($get(g, $modn(((i * 3) + 2), 16)), i, "#b8b0a8");
      }
      rect(g, 0, 15, 15, 15, "#b8b4ac");
      rect(g, 15, 0, 15, 15, "#b8b4ac");
      return g;
    }
    if ((name === "tatami")) {
      g = grid_of("#c8c088");
      for (let $57 = 0, $57e = 16; $57 < $57e; $57 += 2) {
        y = $57;
        rect(g, 0, y, 15, y, "#b8b078");
      }
      rect(g, 0, 0, 0, 15, "#2a3a2a");
      rect(g, 15, 0, 15, 15, "#2a3a2a");
      return g;
    }
    if ((name === "wall")) {
      g = grid_of("#8a7a5e");
      for (let $58 = 0, $58e = 16; $58 < $58e; $58 += 4) {
        x = $58;
        rect(g, x, 0, x, 9, "#7a6a50");
      }
      rect(g, 0, 10, 15, 15, "#4a3420");
      rect(g, 0, 10, 15, 10, "#3a2614");
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng);
    }
    if ((name === "files")) {
      g = grid_of("#5a5e64");
      for (const $59 of [0, 5, 10]) {
        y = $59;
        rect(g, 1, (y + 1), 14, (y + 4), "#7a7e86");
        rect(g, 6, (y + 2), 9, (y + 2), "#c8c8c8");
      }
      return g;
    }
    if ((name === "counter")) {
      g = planks(rng, "#8a6238", "#6a4a28");
      rect(g, 0, 12, 15, 15, "#5a3e20");
      rect(g, 0, 12, 15, 12, "#a07848");
      return g;
    }
    if ((name === "bar")) {
      g = planks(rng, "#5a3a20", "#3a2410");
      rect(g, 0, 12, 15, 15, "#3a2410");
      rect(g, 0, 11, 15, 11, "#c8a040");
      for (let $60 = 1, $60e = 15; $60 < $60e; $60 += 3) {
        x = $60;
        rect(g, x, 3, (x + 1), 9, rng.choice(["#3a7a3a", "#8a3a1a", "#d8c870", "#e8e8e8"]));
      }
      return g;
    }
    if ((name === "bed")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 2, 1, 13, 15, "#5a3a20");
      rect(g, 3, 2, 12, 14, "#e8e4d8");
      rect(g, 4, 3, 11, 5, "#f8f4ec");
      rect(g, 3, 8, 12, 14, "#8a1a2a");
      rect(g, 3, 8, 12, 8, "#c8a040");
      return g;
    }
    if ((name === "table")) {
      g = planks(rng, "#7a5634", "#5e4024");
      disc(g, 7.5, 7.5, 6, "#f0ece0");
      disc(g, 7.5, 7.5, 1.5, "#c8a040");
      return g;
    }
    if ((name === "cardtable")) {
      g = grid_of("#3a2410");
      disc(g, 7.5, 7.5, 7.2, "#1a5a2a");
      disc(g, 7.5, 7.5, (7.2 - 1.2), "#1e6a32");
      for (const $61 of [5, 8, 11]) {
        x = $61;
        rect(g, (x - 1), 6, x, 9, "#f0f0f0");
      }
      rect(g, 7, 3, 9, 3, "#d8b040");
      return g;
    }
    if ((name === "roulette")) {
      g = grid_of("#1e6a32");
      disc(g, 7.5, 7.5, 6.5, "#5a3a20");
      for (let $62 = 0, $62e = 12; $62 < $62e; $62 += 1) {
        k = $62;
        a = (((k + $mul(frame, 0.5)) * math.pi) / 6);
        disc(g, (7.5 + (4.6 * math.cos(a))), (7.5 + (4.6 * math.sin(a))), 1, ($modn(k, 2) ? "#c81a1a" : "#141414"));
      }
      disc(g, 7.5, 7.5, 2, "#d8b040");
      a = $mul(frame, 2.3);
      disc(g, (7.5 + (5.6 * math.cos(a))), (7.5 + (5.6 * math.sin(a))), 0.8, "#ffffff");
      return g;
    }
    if ((name === "desk")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 1, 3, 14, 12, "#4a2c14");
      rect(g, 2, 4, 13, 11, "#5e3a1c");
      rect(g, 3, 5, 6, 8, "#e8e0c8");
      rect(g, 10, 5, 12, 7, "#1a1a1a");
      return g;
    }
    if ((name === "telex")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 2, 3, 13, 13, "#5a6a5a");
      rect(g, 3, 4, 12, 7, "#e8e8d8");
      for (let $63 = 3, $63e = 13; $63 < $63e; $63 += 2) {
        x = $63;
        $set($get(g, 10), x, "#2a2a2a");
        $set($get(g, 11), (x + 1), "#2a2a2a");
      }
      $set($get(g, 5), (4 + $mul(frame, 4)), "#2a2a2a");
      rect(g, 12, 9, 12, 9, ((frame === 0) ? "#e04040" : "#602020"));
      return g;
    }
    if ((name === "plant")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 5, 11, 10, 15, "#8a5a3a");
      for (let $64 = 0, $64e = 9; $64 < $64e; $64 += 1) {
        _ = $64;
        disc(g, rng.uniform(3, 12), rng.uniform(1, 10), 1.8, rng.choice(["#3a7a3a", "#2a5a2a", "#4a8a4a"]));
      }
      return g;
    }
    if ((name === "rack")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 0, 2, 15, 2, "#a8a8a8");
      for (let $65 = 1, $65e = 15; $65 < $65e; $65 += 3) {
        x = $65;
        rect(g, x, 3, (x + 1), 13, rng.choice(["#1a1a22", "#3a3a5a", "#5a4a3a", "#ececec", "#7a1a2a"]));
      }
      return g;
    }
    if ((name === "case")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 1, 2, 14, 13, "#4a3020");
      rect(g, 2, 3, 13, 12, "#8ab0b8");
      rect(g, 3, 6, 9, 7, "#2a2a2a");
      rect(g, 3, 7, 4, 9, "#2a2a2a");
      rect(g, 4, 10, 12, 10, "#5a3a20");
      return g;
    }
    if ((name === "exit")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 3, 2, 12, 13, "#2a5a2a");
      rect(g, 4, 3, 11, 12, "#3a7a3a");
      return g;
    }
    if ((name === "hatch")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 2, 2, 13, 13, "#4a3018");
      rect(g, 3, 3, 12, 12, "#6a4424");
      disc(g, 7.5, 7.5, 1.6, "#8a8a90");
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#2a2620");
      for (let $66 = 0, $66e = 5; $66 < $66e; $66 += 1) {
        i = $66;
        y = (1 + (i * 3));
        c = shade("#8a8070", ((name === "stairs_down") ? (1.0 - (i * 0.16)) : (0.4 + (i * 0.16))));
        rect(g, 2, y, 13, (y + 1), c);
      }
      return g;
    }
    if ((name === "dwall_bones")) {
      g = grid_of("#3a342a");
      for (let $67 = 0, $67e = 9; $67 < $67e; $67 += 1) {
        _ = $67;
        { const $68 = rng.uniform(1, 14), $69 = rng.uniform(1, 14);
          x = $68;
          y = $69;
        }
        disc(g, x, y, 1.6, "#d8ceb0");
        $set($get(g, $b.int(y)), $b.int(x), "#1a1610");
      }
      for (const $70 of [4, 11]) {
        y = $70;
        rect(g, 0, y, 15, y, "#c8bc98");
      }
      return g;
    }
    if ((name === "dfloor_bones")) {
      g = grid_of("#3a3428");
      speckle(g, rng, ["#4a4434", "#2e2a20"], 0.4);
      return g;
    }
    if ((name === "dwall_ruin")) {
      return stone_blocks(rng, "#a8865a", "#6a5232", 5, 4);
    }
    if ((name === "dfloor_ruin")) {
      g = grid_of("#5a4a36");
      for (let $71 = 0, $71e = 16; $71 < $71e; $71 += 4) {
        y = $71;
        for (let $72 = 0, $72e = 16; $72 < $72e; $72 += 4) {
          x = $72;
          c = rng.choice(["#c8b898", "#3a3a3a", "#8a3a2a", "#e0d8c0"]);
          rect(g, (x + 1), (y + 1), (x + 2), (y + 2), c);
        }
      }
      return g;
    }
    if ((name === "dwall_conc")) {
      g = grid_of("#7a7a76");
      speckle(g, rng, ["#6a6a66", "#8a8a86"], 0.3);
      rect(g, 0, 5, 15, 5, "#5a5a56");
      rect(g, 0, 11, 15, 12, "#4a5a3a");
      return g;
    }
    if ((name === "dfloor_conc")) {
      g = grid_of("#4a4a48");
      speckle(g, rng, ["#525250", "#424240"], 0.2);
      return g;
    }
    if ((name === "dwall_metro")) {
      g = grid_of("#e0d8c0");
      for (let $73 = 0, $73e = 16; $73 < $73e; $73 += 3) {
        y = $73;
        rect(g, 0, y, 15, y, "#a89878");
      }
      for (let $74 = 0, $74e = 16; $74 < $74e; $74 += 5) {
        x = $74;
        rect(g, x, 0, x, 15, "#a89878");
      }
      rect(g, 0, 12, 15, 15, "#8a2a2a");
      return g;
    }
    if ((name === "dfloor_metro")) {
      g = grid_of("#7a6a5a");
      for (let $75 = 0, $75e = 16; $75 < $75e; $75 += 1) {
        y = $75;
        for (let $76 = 0, $76e = 16; $76 < $76e; $76 += 1) {
          x = $76;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#9a8a6a");
          }
        }
      }
      return g;
    }
    if ((name === "dwall_steel")) {
      g = grid_of("#5a6068");
      for (const $77 of [0, 8]) {
        y = $77;
        rect(g, 0, y, 15, y, "#3a4048");
      }
      for (const $78 of [[2, 2], [13, 2], [2, 10], [13, 10]]) {
        const $79 = $u($78);
        x = $79[0];
        y = $79[1];
        $set($get(g, y), x, "#8a9098");
      }
      rect(g, 0, 13, 15, 14, "#d8a020");
      for (let $80 = 0, $80e = 16; $80 < $80e; $80 += 4) {
        x = $80;
        rect(g, x, 13, (x + 1), 14, "#1a1a1a");
      }
      return g;
    }
    if ((name === "dfloor_steel")) {
      g = grid_of("#3a3e44");
      for (let $81 = 1, $81e = 16; $81 < $81e; $81 += 4) {
        y = $81;
        for (let $82 = 1, $82e = 16; $82 < $82e; $82 += 4) {
          x = $82;
          $set($get(g, y), x, "#5a5e64");
        }
      }
      return g;
    }
    if ((name === "dwall_godown")) {
      g = $K(planks, null, [rng, "#6a4a2a", "#3a2a14"], {vertical: true});
      rect(g, 0, 6, 15, 7, "#3a2a14");
      return g;
    }
    if ((name === "dfloor_godown")) {
      return planks(rng, "#5a4430", "#3e2e1e");
    }
    if ((name === "dwall_cistern")) {
      g = stone_blocks(rng, "#7a6a5a", "#4a3e32", 6, 4);
      rect(g, 5, 0, 10, 15, "#9a8a76");
      rect(g, 6, 0, 6, 15, "#b0a08a");
      return g;
    }
    if ((name === "dfloor_cistern")) {
      g = grid_of("#2a3a3a");
      speckle(g, rng, ["#324444", "#223232"], 0.4);
      return g;
    }
    if ((name === "dwall_dojo")) {
      g = grid_of("#e8e0c8");
      for (let $83 = 0, $83e = 16; $83 < $83e; $83 += 5) {
        x = $83;
        rect(g, x, 0, x, 15, "#5a3a20");
      }
      for (let $84 = 0, $84e = 16; $84 < $84e; $84 += 5) {
        y = $84;
        rect(g, 0, y, 15, y, "#5a3a20");
      }
      return g;
    }
    if ((name === "dfloor_dojo")) {
      return draw_terrain("tatami");
    }
    if ((name === "dwall_rock")) {
      g = grid_of("#3a2e2a");
      speckle(g, rng, ["#4a3a34", "#2a201c", "#5a3a2a"], 0.5);
      return g;
    }
    if ((name === "dfloor_rock")) {
      g = grid_of("#2e2a28");
      speckle(g, rng, ["#3a3430", "#26221e", "#4a2a1a"], 0.35);
      return g;
    }
    if ((name === "dwall_ice")) {
      g = stone_blocks(rng, "#9aa4ac", "#6a747c", 6, 4);
      rect(g, 0, 0, 15, 2, "#e8f0f8");
      return g;
    }
    if ((name === "dfloor_ice")) {
      g = stone_blocks(rng, "#6a6458", "#4a4438", 8, 8);
      return g;
    }
    if ((name === "dwall_sub")) {
      g = grid_of("#4a5a6a");
      disc(g, 7.5, 7.5, 5, "#2a3a4a");
      disc(g, 7.5, 7.5, 3.8, ((frame === 0) ? "#1a5a8a" : "#2a6a9a"));
      disc(g, 6, 6, 1, "#6aaad8");
      for (const $85 of [[1, 1], [14, 1], [1, 14], [14, 14]]) {
        const $86 = $u($85);
        x = $86[0];
        y = $86[1];
        $set($get(g, y), x, "#8a9aaa");
      }
      return g;
    }
    if ((name === "dfloor_sub")) {
      g = grid_of("#3a4048");
      for (let $87 = 0, $87e = 16; $87 < $87e; $87 += 4) {
        y = $87;
        rect(g, 0, y, 15, y, "#2a3038");
      }
      return g;
    }
    if ((name === "dwall_rig")) {
      g = grid_of("#6a5a4a");
      for (let $88 = -16, $88e = 16; $88 < $88e; $88 += 6) {
        i = $88;
        for (let $89 = 0, $89e = 16; $89 < $89e; $89 += 1) {
          k = $89;
          if ((($90) => (0 <= $90) && ($90 < 16))((i + k))) {
            $set($get(g, k), (i + k), "#d8a020");
          }
        }
      }
      rect(g, 0, 0, 15, 1, "#3a3a3a");
      return g;
    }
    if ((name === "dfloor_rig")) {
      return draw_terrain("grate");
    }
    if ((name === "grate")) {
      g = grid_of("#2a2a2c");
      for (let $91 = 0, $91e = 16; $91 < $91e; $91 += 3) {
        y = $91;
        rect(g, 0, y, 15, y, "#5a5a5e");
      }
      for (let $92 = 0, $92e = 16; $92 < $92e; $92 += 3) {
        x = $92;
        rect(g, x, 0, x, 15, "#4a4a4e");
      }
      return g;
    }
    if ((name === "pool")) {
      return water(rng, frame, "#1a4a5a");
    }
    if ((name === "steam")) {
      g = grid_of("#4a4a48");
      rect(g, 3, 3, 12, 12, "#2a2a28");
      for (let $93 = 4, $93e = 12; $93 < $93e; $93 += 2) {
        x = $93;
        rect(g, x, 4, x, 11, "#5a5a58");
      }
      if ((frame === 0)) {
        disc(g, 7, 6, 3.5, "#c8c8c8", rng, 0.8);
      } else {
        disc(g, 9, 4, 3, "#a8a8a8", rng, 0.8);
      }
      return g;
    }
    if ((name === "laser")) {
      g = grid_of("#2a2a2e");
      for (let $94 = 0, $94e = 16; $94 < $94e; $94 += 4) {
        y = $94;
        rect(g, 0, y, 15, y, "#3a3a3e");
      }
      c = ((frame === 0) ? "#ff2020" : "#a01010");
      for (const $95 of [3, 8, 13]) {
        y = $95;
        rect(g, 0, y, 15, y, c);
      }
      rect(g, 0, 2, 0, 14, "#5a5a5e");
      rect(g, 15, 2, 15, 14, "#5a5a5e");
      return g;
    }
    if ((name === "lava")) {
      g = grid_of("#3a1a10");
      for (let $96 = 0, $96e = 6; $96 < $96e; $96 += 1) {
        _ = $96;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(1, 3), ((frame === 0) ? "#e05010" : "#f08020"));
      }
      speckle(g, rng, ["#ffd040"], 0.04);
      return g;
    }
    if ((name === "rubble")) {
      g = grid_of("#2e2a26");
      for (let $97 = 0, $97e = 5; $97 < $97e; $97 += 1) {
        _ = $97;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(1, 2.2), rng.choice(["#5a5450", "#4a4440"]));
      }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#141414");
      for (let $98 = 1, $98e = 16; $98 < $98e; $98 += 3) {
        x = $98;
        rect(g, x, 0, x, 15, "#6a6a70");
      }
      rect(g, 0, 2, 15, 2, "#6a6a70");
      rect(g, 0, 13, 15, 13, "#6a6a70");
      rect(g, 10, 7, 11, 8, "#d8a020");
      return g;
    }
    if ((name === "crate")) {
      g = grid_of("#2e2a26");
      rect(g, 2, 2, 13, 13, "#8a6a3a");
      for (const $99 of [2, 13]) {
        e = $99;
        rect(g, 2, e, 13, e, "#5a4020");
        rect(g, e, 2, e, 13, "#5a4020");
      }
      for (let $100 = 0, $100e = 12; $100 < $100e; $100 += 1) {
        i = $100;
        $set($get(g, (2 + i)), (2 + i), "#5a4020");
      }
      rect(g, 4, 6, 8, 8, "#1a1a1a");
      return g;
    }
    if ((name === "safe")) {
      g = grid_of("#2e2a26");
      rect(g, 2, 1, 13, 14, "#3a4a3a");
      rect(g, 3, 2, 12, 13, "#4a5a4a");
      disc(g, 7.5, 7.5, 2.4, "#c8c8c8");
      disc(g, 7.5, 7.5, 1, "#3a3a3a");
      rect(g, 10, 6, 11, 9, "#d8b040");
      return g;
    }
    if ((name === "console")) {
      g = grid_of("#2a2a2e");
      rect(g, 1, 2, 14, 13, "#4a5058");
      rect(g, 2, 3, 13, 6, "#1a2a1a");
      rect(g, 3, 4, (3 + $modn((5 + $mul(frame, 4)), 10)), 4, "#40e060");
      { let $101n = 0; for (const $101 of $b.range(3, 13, 2)) {
        k = $101n++;
        x = $101;
        on = $modn((k + frame), 2);
        $set($get(g, 9), x, ($T(on) ? "#e04040" : "#602020"));
        $set($get(g, 11), x, (!$T(on) ? "#40c0e0" : "#204060"));
      } }
      return g;
    }
    if ((name === "control")) {
      g = grid_of("#3a3e44");
      rect(g, 0, 0, 15, 0, "#d8a020");
      rect(g, 0, 15, 15, 15, "#d8a020");
      for (let $102 = 2, $102e = 15; $102 < $102e; $102 += 3) {
        y = $102;
        for (let $103 = 2, $103e = 15; $103 < $103e; $103 += 3) {
          x = $103;
          $set($get(g, y), x, "#5a5e64");
        }
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  poly_fill = (g, pts, c) => {
    let xs, ys, y, x;
    xs = (($104) => {
      const $r = [];
      let p;
      for (const $105 of $104) {
        p = $105;
        $r.push($get(p, 0));
      }
      return $r;
    })(pts);
    ys = (($106) => {
      const $r = [];
      let p;
      for (const $107 of $106) {
        p = $107;
        $r.push($get(p, 1));
      }
      return $r;
    })(pts);
    for (let $108 = Math.max(0, $b.int($b.min(ys))), $108e = Math.min($b.len(g), ($b.int($b.max(ys)) + 1)); $108 < $108e; $108 += 1) {
      y = $108;
      for (let $109 = Math.max(0, $b.int($b.min(xs))), $109e = Math.min($b.len($get(g, 0)), ($b.int($b.max(xs)) + 1)); $109 < $109e; $109 += 1) {
        x = $109;
        if ($T(inside_poly((x + 0.5), (y + 0.5), pts))) {
          $set($get(g, y), x, c);
        }
      }
    }
    return null;
  };
  $M.poly_fill = poly_fill;
  TERRAIN = ["grass", "road", "cobble", "pave", "square", "path", "tree", "tree_r", "tree_y", "water", "bridge", "quay", "dock", "pier", "rail", "lamp", "door", "hedge", "railing", "flowers", "statue", "fountain", "obelisk", "bench", "phonebox", "bus", "taxi", "scooter", "kiosk", "cafe", "neon", "neon2", "billboard", "lantern", "stall", "junk_s", "ferry", "berlinwall", "sand_w", "watchtower", "checkpoint", "kremlin_w", "palace_w", "dome_gold", "monument", "b_brick", "b_stucco", "b_mansard", "b_terra", "b_ochre", "b_grey", "b_east", "b_stalin", "b_redbrick", "b_brown", "b_sky", "b_tenement", "b_concrete", "b_wood", "b_dome", "b_kawara", "b_hq", "floor", "carpet", "tile", "marble", "tatami", "wall", "shelf", "files", "counter", "bar", "bed", "table", "cardtable", "roulette", "desk", "telex", "plant", "rack", "case", "exit", "hatch", "stairs_down", "stairs_up", "dwall_bones", "dfloor_bones", "dwall_ruin", "dfloor_ruin", "dwall_conc", "dfloor_conc", "dwall_metro", "dfloor_metro", "dwall_steel", "dfloor_steel", "dwall_godown", "dfloor_godown", "dwall_cistern", "dfloor_cistern", "dwall_dojo", "dfloor_dojo", "dwall_rock", "dfloor_rock", "dwall_ice", "dfloor_ice", "dwall_sub", "dfloor_sub", "dwall_rig", "dfloor_rig", "grate", "pool", "steam", "laser", "lava", "rubble", "gate", "crate", "safe", "console", "control"];
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["water", "lamp", "fountain", "neon", "neon2", "billboard", "lantern", "junk_s", "ferry", "watchtower", "roulette", "telex", "dwall_sub", "pool", "steam", "laser", "lava", "console"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  Pic = $class("Pic", null, {
    __init__: $f(function (w, h, ground) {
      const self = this;
      let base;
      { const $110 = $mul(w, 16), $111 = $mul(h, 16);
        self.W = $110;
        self.H = $111;
      }
      base = draw_terrain(ground);
      self.g = (() => {
        const $r = [];
        let y;
        for (let $113 = 0, $113e = self.H; $113 < $113e; $113 += 1) {
          y = $113;
          $r.push((() => {
            const $r = [];
            let x;
            for (let $115 = 0, $115e = self.W; $115 < $115e; $115 += 1) {
              x = $115;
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
      { const $116 = Math.trunc($b.round(x)), $117 = Math.trunc($b.round(y));
        x = $116;
        y = $117;
      }
      if ((((0 <= x) && $lt(x, self.W)) && ((0 <= y) && $lt(y, self.H)))) {
        $set($get(self.g, y), x, c);
      }
      return null;
    },
    rect: $f(function (x0, y0, x1, y1, c) {
      const self = this;
      let y, row, x;
      for (let $118 = Math.max(0, $b.int(y0)), $118e = $min2(self.H, ($b.int(y1) + 1)); $118 < $118e; $118 += 1) {
        y = $118;
        row = $get(self.g, y);
        for (let $119 = Math.max(0, $b.int(x0)), $119e = $min2(self.W, ($b.int(x1) + 1)); $119 < $119e; $119 += 1) {
          x = $119;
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
      for (let $120 = Math.max(0, $b.int($sub(cy, ry))), $120e = $min2(self.H, ($b.int($add(cy, ry)) + 1)); $120 < $120e; $120 += 1) {
        y = $120;
        if (($T(top) && (y > cy))) {
          continue;
        }
        for (let $121 = Math.max(0, $b.int($sub(cx, rx))), $121e = $min2(self.W, ($b.int($add(cx, rx)) + 1)); $121 < $121e; $121 += 1) {
          x = $121;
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
      for (let $122 = 0, $122e = (n + 1); $122 < $122e; $122 += 1) {
        k = $122;
        t = (k / n);
        { const $123 = $add(x0, $mul($sub(x1, x0), t)), $124 = $add(y0, $mul($sub(y1, y0), t));
          x = $123;
          y = $124;
        }
        for (let $125 = 0, $125e = w; $125 < $125e; $125 += 1) {
          dx = $125;
          for (let $126 = 0, $126e = w; $126 < $126e; $126 += 1) {
            dy = $126;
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
      for (let $128 = $b.int($sub(base, $mul(2.4, r))), $128e = ($b.int(base) + 1); $128 < $128e; $128 += 1) {
        y = $128;
        t = ((base - y) / $mul(2.4, r));
        w = ((t < 0.8) ? $mul($mul(r, math.sin((math.pi * Math.min(1, (t * 1.25))))), (1 - (t * 0.25))) : ($mul($mul(r, 0.25), (1 - t)) / 0.2));
        for (let $129 = $b.int($sub(cx, w)), $129e = ($b.int($add(cx, w)) + 1); $129 < $129e; $129 += 1) {
          x = $129;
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
        for (let $131 = 0, $131e = Math.floor(self.W / 16); $131 < $131e; $131 += 1) {
          i = $131;
          for (let $132 = 0, $132e = Math.floor(self.H / 16); $132 < $132e; $132 += 1) {
            j = $132;
            $r.set([i, j], (($133) => {
              const $r = [];
              let row;
              for (const $134 of $133) {
                row = $134;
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
  PORTLAND = "#dcd8cc";
  $M.PORTLAND = PORTLAND;
  lm_bigben = (p) => {
    let stone, dark, slate, x, y, k, a;
    { const $135 = "#c9b27c", $136 = "#9a8456", $137 = "#3e4c56";
      stone = $135;
      dark = $136;
      slate = $137;
    }
    p.rect(6, 86, 25, 95, dark);
    p.rect(8, 34, 23, 95, stone);
    for (const $138 of [10, 13, 16, 19, 22]) {
      x = $138;
      p.rect(x, 36, x, 86, dark);
    }
    for (let $139 = 40, $139e = 86; $139 < $139e; $139 += 9) {
      y = $139;
      p.rect(11, y, 12, (y + 4), "#4a4030");
      p.rect(19, y, 20, (y + 4), "#4a4030");
    }
    p.rect(6, 18, 25, 34, stone);
    p.rect(6, 18, 25, 19, dark);
    p.rect(6, 33, 25, 34, dark);
    p.disc(15.5, 26, 6.5, "#3a3020");
    p.disc(15.5, 26, 5.5, "#f2ecd8");
    for (let $140 = 0, $140e = 12; $140 < $140e; $140 += 1) {
      k = $140;
      a = ((k * math.pi) / 6);
      p.px((15.5 + (4.6 * math.cos(a))), (26 + (4.6 * math.sin(a))), "#2a2418");
    }
    p.line(15.5, 26, 15.5, 22, "#141414");
    p.line(15.5, 26, 18.5, 27, "#141414");
    p.rect(8, 10, 23, 18, stone);
    for (const $141 of [10, 15, 20]) {
      x = $141;
      p.arch(x, 11, (x + 1), 17, "#3a3428");
    }
    p.poly([[6, 10.5], [26, 10.5], [16, -0.5]], slate);
    for (const $142 of [8, 13, 18, 23]) {
      x = $142;
      p.line(x, 9, 16, 1, "#56646e");
    }
    p.px(16, 0, "#d8b040");
    for (const $143 of [5, 26]) {
      x = $143;
      p.poly([[(x - 1), 19], [(x + 2), 19], [(x + 0.5), 12]], "#d8b040");
    }
    return null;
  };
  $M.lm_bigben = lm_bigben;
  lm_parliament = (p) => {
    let stone, dark, x, y;
    { const $144 = "#c9b27c", $145 = "#9a8456";
      stone = $144;
      dark = $145;
    }
    p.rect(0, 14, 79, 47, stone);
    p.rect(0, 12, 79, 14, "#3e4c56");
    for (let $146 = 0, $146e = 80; $146 < $146e; $146 += 8) {
      x = $146;
      p.rect(x, 9, (x + 1), 47, dark);
      p.poly([[(x - 1), 9.5], [(x + 3), 9.5], [(x + 1), 3]], dark);
      for (const $147 of [18, 30]) {
        y = $147;
        p.pointed((x + 3), y, (x + 5), (y + 7), "#4a5a6a");
      }
    }
    p.rect(0, 43, 79, 47, dark);
    return null;
  };
  $M.lm_parliament = lm_parliament;
  lm_towerbridge = (p) => {
    let stone, stone2, slate, blue, x, x0, x1, tx, k, y, t;
    { const $148 = "#cbbb8e", $149 = "#b4a274", $150 = "#3e4c56", $151 = "#5a7aa8";
      stone = $148;
      stone2 = $149;
      slate = $150;
      blue = $151;
    }
    p.rect(26, 12, 85, 20, blue);
    for (let $152 = 26, $152e = 86; $152 < $152e; $152 += 6) {
      x = $152;
      p.line(x, 12, (x + 6), 20, "#3a5a88");
      p.line((x + 6), 12, x, 20, "#3a5a88");
    }
    p.rect(26, 12, 85, 12, "#2a4a78");
    p.rect(26, 20, 85, 20, "#2a4a78");
    for (const $153 of [[8, 0], [103, 111]]) {
      const $154 = $u($153);
      x0 = $154[0];
      x1 = $154[1];
      for (let $155 = 0, $155e = 30; $155 < $155e; $155 += 1) {
        k = $155;
        t = (k / 29.0);
        x = $add(x0, $mul($sub(x1, x0), t));
        y = (22 + ((42 * t) * t));
        p.px(x, y, blue);
        p.px(x, (y + 1), blue);
        if (($modn(k, 4) === 0)) {
          p.line(x, y, x, 64, "#4a6a98");
        }
      }
    }
    for (const $156 of [8, 80]) {
      tx = $156;
      p.rect(tx, 16, (tx + 23), 66, stone);
      for (const $157 of [tx, (tx + 19)]) {
        x = $157;
        p.rect(x, 8, (x + 4), 66, stone2);
        p.poly([[(x - 1), 8.5], [(x + 6), 8.5], [(x + 2.5), 0]], slate);
        p.px((x + 2.5), 0, "#d8b040");
      }
      p.poly([[(tx + 4), 16.5], [(tx + 19), 16.5], [(tx + 11.5), 5]], slate);
      for (const $158 of [22, 32]) {
        y = $158;
        p.pointed((tx + 9), y, (tx + 13), (y + 6), "#4a4a50");
      }
      p.arch((tx + 6), 42, (tx + 17), 64, "#4a4a50");
    }
    p.rect(0, 64, 111, 79, "#5a5a60");
    p.rect(0, 64, 111, 65, "#2a3a5a");
    p.rect(0, 78, 111, 79, "#2a3a5a");
    for (let $159 = 0, $159e = 112; $159 < $159e; $159 += 8) {
      x = $159;
      p.rect((x + 2), 71, (x + 4), 71, "#d8d8c8");
    }
    return null;
  };
  $M.lm_towerbridge = lm_towerbridge;
  lm_stpauls = (p) => {
    let stone, stone2, lead, x, x0;
    { const $160 = PORTLAND, $161 = "#c4c0b4", $162 = "#7e8e96";
      stone = $160;
      stone2 = $161;
      lead = $162;
    }
    $K(p.ellipse, p, [40, 31, 19, 21, lead], {top: true});
    for (const $164 of [30, 36, 44, 50]) {
      x = $164;
      p.line(x, 31, (40 + ((x - 40) * 0.3)), 12, "#6a7a84");
    }
    p.rect(36, 4, 43, 11, stone);
    p.disc(39.5, 3, 2.2, "#d8b040");
    p.rect(39, 0, 40, 1, "#d8b040");
    p.rect(21, 30, 58, 44, stone2);
    for (let $165 = 23, $165e = 58; $165 < $165e; $165 += 4) {
      x = $165;
      p.rect(x, 31, (x + 1), 43, stone);
    }
    for (const $166 of [3, 64]) {
      x0 = $166;
      p.rect(x0, 26, (x0 + 12), 79, stone);
      $K(p.ellipse, p, [(x0 + 6), 26, 6, 7, stone2], {top: true});
      p.rect((x0 + 5), 14, (x0 + 7), 20, stone2);
      p.arch((x0 + 4), 34, (x0 + 8), 44, "#5a5a60");
    }
    p.rect(14, 46, 65, 79, stone);
    p.poly([[12, 52.5], [68, 52.5], [40, 40]], stone2);
    for (let $168 = 16, $168e = 64; $168 < $168e; $168 += 6) {
      x = $168;
      p.rect(x, 54, (x + 2), 77, "#f2eee4");
    }
    p.rect(12, 77, 68, 79, "#a8a498");
    return null;
  };
  $M.lm_stpauls = lm_stpauls;
  lm_nelson = (p) => {
    let y;
    p.rect(6, 14, 9, 72, "#d0c8b8");
    for (let $169 = 16, $169e = 72; $169 < $169e; $169 += 4) {
      y = $169;
      p.px(7, y, "#b0a898");
    }
    p.rect(5, 12, 10, 14, "#8a7a4a");
    p.rect(6, 4, 9, 12, "#4a4a4a");
    p.disc(7.5, 3, 1.8, "#4a4a4a");
    p.rect(2, 72, 13, 79, "#a8a090");
    p.rect(4, 74, 11, 77, "#7a6a3a");
    return null;
  };
  $M.lm_nelson = lm_nelson;
  lm_eiffel = (p) => {
    let iron, dark, cx, y, w, x, edge;
    { const $170 = "#7a5640", $171 = "#4a3424";
      iron = $170;
      dark = $171;
    }
    cx = 40;
    for (let $172 = 4, $172e = 128; $172 < $172e; $172 += 1) {
      y = $172;
      if ((y < 40)) {
        w = (2 + ((y - 4) * 0.08));
      } else if ((y < 80)) {
        w = (5 + ((y - 40) * 0.26));
      } else {
        w = (15.4 + ((y - 80) * 0.52));
      }
      for (let $173 = Math.trunc((cx - w)), $173e = (Math.trunc((cx + w)) + 1); $173 < $173e; $173 += 1) {
        x = $173;
        edge = ((Math.abs((x - (cx - w))) < 1.6) || (Math.abs((x - (cx + w))) < 1.6));
        if (($T(edge) || ($modn((x + y), 4) === 0) || ($modn((x - y), 4) === 0))) {
          p.px(x, y, ($T(edge) ? dark : iron));
        }
      }
    }
    for (let $174 = 100, $174e = 128; $174 < $174e; $174 += 1) {
      y = $174;
      for (let $175 = 10, $175e = 71; $175 < $175e; $175 += 1) {
        x = $175;
        if (((Math.pow(((x - cx) / 26.0), 2) + Math.pow(((y - 128) / 25.0), 2)) < 1)) {
          if (!((Math.abs(((Math.pow(((x - cx) / 26.0), 2) + Math.pow(((y - 128) / 25.0), 2)) - 1)) < 0.08))) {
            $set($get(p.g, y), x, (!$in($get($get(p.g, y), x), [iron, dark]) ? $get($get(p.g, y), x) : $get($get(draw_terrain("grass"), $mod(y, 16)), $modn(x, 16))));
          } else {
            p.px(x, y, dark);
          }
        }
      }
    }
    for (const $176 of [[40, 7], [80, 17]]) {
      const $177 = $u($176);
      y = $177[0];
      w = $177[1];
      p.rect((cx - w), (y - 1), (cx + w), (y + 2), dark);
      p.rect(((cx - w) + 1), y, ((cx + w) - 1), y, "#c8a040");
    }
    p.rect((cx - 1), 0, cx, 4, dark);
    p.px(cx, 0, "#e04040");
    return null;
  };
  $M.lm_eiffel = lm_eiffel;
  lm_arc = (p) => {
    let stone, stone2, shadow, x0;
    { const $178 = "#ddd0b0", $179 = "#c4b694", $180 = "#3a362c";
      stone = $178;
      stone2 = $179;
      shadow = $180;
    }
    p.rect(4, 6, 59, 63, stone);
    p.rect(2, 4, 61, 9, stone2);
    p.rect(4, 0, 59, 4, stone);
    p.rect(4, 1, 59, 1, stone2);
    p.arch(22, 26, 41, 63, shadow);
    for (const $181 of [8, 45]) {
      x0 = $181;
      p.rect(x0, 34, (x0 + 10), 52, "#c0b290");
      p.rect((x0 + 3), 38, (x0 + 7), 48, "#a89a78");
    }
    p.rect(4, 20, 59, 21, stone2);
    return null;
  };
  $M.lm_arc = lm_arc;
  lm_notredame = (p) => {
    let stone, dark, x0, k, x, a;
    { const $182 = "#c8bc9c", $183 = "#8a7e60";
      stone = $182;
      dark = $183;
    }
    p.line(40, 0, 40, 22, "#4a4a50");
    p.poly([[37, 22], [43, 22], [40, 6]], "#5a5a62");
    for (const $184 of [4, 52]) {
      x0 = $184;
      p.rect(x0, 6, (x0 + 23), 79, stone);
      p.rect(x0, 6, (x0 + 23), 7, dark);
      for (const $185 of [(x0 + 5), (x0 + 15)]) {
        x = $185;
        p.pointed(x, 12, (x + 3), 34, "#4a4436");
      }
    }
    p.rect(28, 22, 51, 79, stone);
    p.disc(40, 36, 9, dark);
    p.disc(40, 36, 8, "#5a2a5a");
    for (let $186 = 0, $186e = 8; $186 < $186e; $186 += 1) {
      k = $186;
      a = ((k * math.pi) / 4);
      p.line(40, 36, (40 + (7 * math.cos(a))), (36 + (7 * math.sin(a))), "#c84060");
    }
    p.disc(40, 36, 2, "#e0c040");
    p.rect(4, 48, 75, 52, "#b0a482");
    for (let $187 = 6, $187e = 75; $187 < $187e; $187 += 3) {
      x = $187;
      p.rect(x, 49, (x + 1), 51, dark);
    }
    for (const $188 of [9, 34, 59]) {
      x0 = $188;
      p.pointed(x0, 56, (x0 + 11), 79, "#3a3428");
    }
    p.rect(4, 4, 75, 5, dark);
    return null;
  };
  $M.lm_notredame = lm_notredame;
  lm_colosseum = (p) => {
    let stone, shade_, dark, x, ty, top, y;
    { const $189 = "#d4ba8e", $190 = "#a88a5e", $191 = "#4a3a26";
      stone = $189;
      shade_ = $190;
      dark = $191;
    }
    for (let $192 = 0, $192e = 96; $192 < $192e; $192 += 1) {
      x = $192;
      top = ((x < 58) ? 8 : Math.trunc(((8 + ((x - 58) * 0.7)) + (3 * math.sin(x)))));
      p.rect(x, top, x, 63, stone);
    }
    p.rect(0, 8, 57, 9, shade_);
    for (const $193 of [12, 30, 47]) {
      ty = $193;
      p.rect(0, (ty - 2), 95, (ty - 1), shade_);
      for (let $194 = 1, $194e = 96; $194 < $194e; $194 += 8) {
        x = $194;
        p.arch((x + 1), ty, (x + 5), (ty + 13), dark);
      }
    }
    for (let $195 = 62, $195e = 96; $195 < $195e; $195 += 1) {
      x = $195;
      for (let $196 = 10, $196e = 63; $196 < $196e; $196 += 1) {
        y = $196;
        if ((!$eq($get($get(p.g, y), x), stone) && !$eq($get($get(p.g, y), x), shade_) && !$eq($get($get(p.g, y), x), dark))) {
          continue;
        }
        top = Math.trunc(((8 + ((x - 58) * 0.7)) + (3 * math.sin(x))));
        if ((y < top)) {
          p.px(x, y, ($modn((x + y), 9) ? "#b49a70" : dark));
        }
      }
    }
    return null;
  };
  $M.lm_colosseum = lm_colosseum;
  lm_stpeters = (p) => {
    let stone, stone2, dome, x;
    { const $197 = "#ddd0b0", $198 = "#c4b694", $199 = "#b4bcc4";
      stone = $197;
      stone2 = $198;
      dome = $199;
    }
    $K(p.ellipse, p, [40, 34, 21, 24, dome], {top: true});
    for (const $201 of [27, 33, 40, 47, 53]) {
      x = $201;
      p.line(x, 34, (40 + ((x - 40) * 0.35)), 12, "#98a2ac");
    }
    p.rect(36, 5, 43, 11, stone);
    p.disc(39.5, 4, 2.2, "#d8b040");
    p.rect(39, 0, 40, 2, "#d8b040");
    p.rect(17, 30, 62, 40, stone2);
    p.rect(0, 40, 79, 79, stone);
    p.rect(0, 40, 79, 43, stone2);
    for (let $202 = 3, $202e = 79; $202 < $202e; $202 += 6) {
      x = $202;
      p.rect(x, 46, (x + 2), 78, "#ece4cc");
    }
    for (let $203 = 2, $203e = 79; $203 < $203e; $203 += 5) {
      x = $203;
      p.rect(x, 36, (x + 1), 39, "#c8bca0");
    }
    p.arch(35, 52, 44, 79, "#4a4436");
    p.rect(33, 50, 46, 51, "#a89a78");
    return null;
  };
  $M.lm_stpeters = lm_stpeters;
  lm_trevi = (p) => {
    let stone, stone2, water_, x, x0, _;
    { const $204 = "#e0d4b8", $205 = "#c4b894", $206 = "#3a8aaa";
      stone = $204;
      stone2 = $205;
      water_ = $206;
    }
    p.rect(0, 0, 79, 30, stone);
    p.rect(0, 0, 79, 3, stone2);
    for (let $207 = 4, $207e = 79; $207 < $207e; $207 += 9) {
      x = $207;
      p.rect(x, 4, (x + 2), 30, "#f0e8d4");
    }
    p.arch(32, 6, 47, 30, "#a89a7a");
    p.rect(37, 12, 42, 26, "#f4f0e8");
    p.disc(39.5, 10, 2.5, "#f4f0e8");
    for (const $208 of [14, 58]) {
      x0 = $208;
      p.arch(x0, 12, (x0 + 7), 26, "#b0a280");
      p.rect((x0 + 2), 16, (x0 + 5), 25, "#ece8e0");
    }
    p.rect(0, 28, 79, 34, "#c8c0a8");
    for (let $209 = 0, $209e = 18; $209 < $209e; $209 += 1) {
      _ = $209;
      p.disc(random.Random(_).uniform(4, 76), random.Random((_ + 99)).uniform(28, 36), 2.5, "#d0c8b0");
    }
    p.rect(0, 35, 79, 45, water_);
    for (let $210 = 2, $210e = 79; $210 < $210e; $210 += 7) {
      x = $210;
      p.rect(x, (37 + $modn(x, 3)), (x + 3), (37 + $modn(x, 3)), "#a8e0f0");
    }
    p.rect(0, 45, 79, 47, "#b8b0a0");
    return null;
  };
  $M.lm_trevi = lm_trevi;
  lm_pantheon = (p) => {
    let stone, stone2, x;
    { const $211 = "#c8b896", $212 = "#a89878";
      stone = $211;
      stone2 = $212;
    }
    $K(p.ellipse, p, [32, 20, 22, 14, "#a8a8a0"], {top: true});
    p.rect(10, 18, 53, 26, stone2);
    p.poly([[4, 26.5], [60, 26.5], [32, 14]], stone);
    p.rect(4, 26, 59, 29, stone2);
    for (let $214 = 6, $214e = 58; $214 < $214e; $214 += 6) {
      x = $214;
      p.rect(x, 30, (x + 2), 46, "#e0d4b8");
    }
    p.rect(2, 46, 61, 47, stone2);
    p.rect(26, 34, 37, 46, "#4a4030");
    return null;
  };
  $M.lm_pantheon = lm_pantheon;
  lm_brandenburg = (p) => {
    let stone, stone2, shadow, bronze, x;
    { const $215 = "#d0c098", $216 = "#b4a47c", $217 = "#5a5244", $218 = "#3e6a54";
      stone = $215;
      stone2 = $216;
      shadow = $217;
      bronze = $218;
    }
    p.rect(0, 8, 95, 14, stone);
    p.rect(0, 8, 95, 9, stone2);
    p.rect(22, 3, 73, 8, stone);
    p.rect(22, 3, 73, 3, stone2);
    p.rect(38, 0, 57, 3, bronze);
    for (const $219 of [39, 43, 47, 51]) {
      x = $219;
      p.rect(x, 0, (x + 2), 1, "#2e5a44");
    }
    p.rect(47, 0, 48, 0, bronze);
    for (let $220 = 0, $220e = 96; $220 < $220e; $220 += 16) {
      x = $220;
      p.rect((x + 7), 15, (x + 14), 47, shadow);
    }
    for (let $221 = 0, $221e = 96; $221 < $221e; $221 += 16) {
      x = $221;
      p.rect((x + 1), 14, (x + 6), 47, stone);
      p.rect((x + 2), 14, (x + 2), 47, "#e4d6b0");
    }
    p.rect(90, 14, 95, 47, stone);
    p.rect(0, 45, 95, 47, stone2);
    return null;
  };
  $M.lm_brandenburg = lm_brandenburg;
  lm_reichstag = (p) => {
    let stone, stone2, dark, x0, x, y;
    { const $222 = "#a8a090", $223 = "#8a8272", $224 = "#4a4438";
      stone = $222;
      stone2 = $223;
      dark = $224;
    }
    p.rect(0, 10, 95, 47, stone);
    for (const $225 of [0, 82]) {
      x0 = $225;
      p.rect(x0, 4, (x0 + 13), 47, stone2);
      p.rect(x0, 2, (x0 + 13), 4, stone);
    }
    p.poly([[28, 16.5], [68, 16.5], [48, 6]], stone2);
    p.rect(28, 16, 67, 18, stone2);
    p.rect(32, 19, 63, 19, dark);
    for (let $226 = 30, $226e = 66; $226 < $226e; $226 += 6) {
      x = $226;
      p.rect(x, 21, (x + 2), 44, "#c4bcac");
    }
    for (let $227 = 16, $227e = 80; $227 < $227e; $227 += 6) {
      x = $227;
      if (!(((28 <= x) && (x <= 66)))) {
        for (const $228 of [16, 30]) {
          y = $228;
          p.rect(x, y, (x + 2), (y + 6), "#3a4048");
        }
      }
    }
    p.rect(0, 44, 95, 47, dark);
    return null;
  };
  $M.lm_reichstag = lm_reichstag;
  lm_gedachtnis = (p) => {
    let stone, dark;
    { const $229 = "#6a6052", $230 = "#3e3830";
      stone = $229;
      dark = $230;
    }
    p.rect(7, 22, 24, 79, stone);
    p.poly([[7, 22], [11, 12], [14, 18], [18, 8], [21, 16], [24, 14], [24, 22]], stone);
    p.disc(15.5, 30, 4, "#c8c0a8");
    p.disc(15.5, 30, 3, "#2a2a2a");
    p.pointed(11, 40, 20, 68, "#2a3a6a");
    p.rect(14, 46, 17, 66, "#3a5aa8");
    p.rect(5, 74, 26, 79, dark);
    return null;
  };
  $M.lm_gedachtnis = lm_gedachtnis;
  lm_fernsehturm = (p) => {
    let conc, dark, y, w;
    { const $231 = "#d0d0c8", $232 = "#9a9a94";
      conc = $231;
      dark = $232;
    }
    for (let $233 = 24, $233e = 112; $233 < $233e; $233 += 1) {
      y = $233;
      w = (2 + ((y - 24) * 0.05));
      p.rect((16 - w), y, (15 + w), y, conc);
    }
    p.rect(13, 24, 18, 26, dark);
    p.rect(15, 4, 16, 24, "#d8a020");
    for (let $234 = 4, $234e = 24; $234 < $234e; $234 += 3) {
      y = $234;
      p.line(14, y, 17, (y + 3), "#b88010");
    }
    p.rect(0, 4, 31, 5, "#d8a020");
    p.line(16, 0, 0, 4, "#5a5a5a");
    p.line(16, 0, 31, 4, "#5a5a5a");
    p.line(4, 6, 4, 14, "#3a3a3a");
    p.rect(3, 14, 5, 15, "#5a5a5a");
    p.px(16, 0, "#ff3030");
    for (let $235 = 26, $235e = 40; $235 < $235e; $235 += 3) {
      y = $235;
      p.rect(12, y, 19, y, "#8a7a5a");
    }
    return null;
  };
  $M.lm_fernsehturm = lm_fernsehturm;
  lm_stbasil = (p) => {
    let brick, white, x, cx, w, top, y;
    { const $236 = "#b04030", $237 = "#ece4d8";
      brick = $236;
      white = $237;
    }
    p.rect(4, 46, 75, 79, brick);
    for (let $238 = 8, $238e = 75; $238 < $238e; $238 += 10) {
      x = $238;
      p.arch(x, 52, (x + 5), 66, white);
      p.arch((x + 1), 54, (x + 4), 66, "#5a2018");
    }
    p.rect(4, 46, 75, 47, white);
    p.rect(4, 72, 75, 79, "#8a3024");
    for (const $239 of [[14, 6, 30], [66, 6, 30], [25, 5, 28], [55, 5, 28]]) {
      const $240 = $u($239);
      cx = $240[0];
      w = $240[1];
      top = $240[2];
      p.rect($sub(cx, w), top, $add(cx, w), 46, brick);
      p.rect($sub(cx, w), top, $add(cx, w), (top + 1), white);
    }
    p.rect(35, 22, 45, 46, brick);
    p.poly([[34, 22.5], [46, 22.5], [40, 0]], "#3a8a4a");
    for (let $241 = 4, $241e = 22; $241 < $241e; $241 += 4) {
      y = $241;
      p.line((40 - ((y / 22.0) * 6)), y, (40 + ((y / 22.0) * 6)), y, "#e8d040");
    }
    p.onion(14, 30, 7, "#c83030", "#f0f0f0");
    p.onion(66, 30, 7, "#3a8a4a", "#e8d040");
    p.onion(25, 28, 5.5, "#3a5ac8", "#f0f0f0");
    p.onion(55, 28, 5.5, "#e8a020", "#3a8a4a");
    p.onion(40, 24, 3.5, "#e0b030");
    return null;
  };
  $M.lm_stbasil = lm_stbasil;
  lm_spasskaya = (p) => {
    let brick, white, k, x, y, a;
    { const $242 = "#a83a2a", $243 = "#ece4d8";
      brick = $242;
      white = $243;
    }
    p.rect(4, 44, 27, 95, brick);
    p.arch(11, 78, 20, 95, "#3a1410");
    p.rect(6, 28, 25, 44, brick);
    p.disc(15.5, 36, 6.5, white);
    p.disc(15.5, 36, 5.5, "#1a1a1a");
    for (let $244 = 0, $244e = 12; $244 < $244e; $244 += 1) {
      k = $244;
      a = ((k * math.pi) / 6);
      p.px((15.5 + (4.5 * math.cos(a))), (36 + (4.5 * math.sin(a))), "#d8b040");
    }
    p.line(15.5, 36, 15.5, 32, "#d8b040");
    p.line(15.5, 36, 18, 37, "#d8b040");
    p.rect(8, 20, 23, 28, white);
    for (const $245 of [10, 15, 20]) {
      x = $245;
      p.arch(x, 21, (x + 1), 27, "#5a2018");
    }
    p.poly([[8, 20.5], [24, 20.5], [16, 5]], "#3a6a4a");
    for (const $246 of [9, 13, 17]) {
      y = $246;
      p.line((16 - ((y - 5) * 0.5)), y, (16 + ((y - 5) * 0.5)), y, "#d8b040");
    }
    p.poly([[16, 0], [17.5, 3], [16, 5], [14.5, 3]], "#ff2a2a");
    for (const $247 of [4, 25]) {
      x = $247;
      p.poly([[(x - 1), 44.5], [(x + 3), 44.5], [(x + 1), 38]], brick);
    }
    return null;
  };
  $M.lm_spasskaya = lm_spasskaya;
  lm_mausoleum = (p) => {
    let red, black, x;
    { const $248 = "#7a2a2a", $249 = "#2a1a1a";
      red = $248;
      black = $249;
    }
    p.rect(0, 22, 47, 31, red);
    p.rect(6, 14, 41, 22, black);
    p.rect(12, 8, 35, 14, red);
    p.rect(18, 3, 29, 8, black);
    p.rect(14, 24, 33, 27, black);
    p.rect(20, 25, 27, 25, "#a07a50");
    for (const $250 of [0, 47]) {
      x = $250;
      p.rect(x, 20, x, 31, "#4a1a1a");
    }
    return null;
  };
  $M.lm_mausoleum = lm_mausoleum;
  lm_bolshoi = (p) => {
    let stone, stone2, x;
    { const $251 = "#ece0c4", $252 = "#d0c4a4";
      stone = $251;
      stone2 = $252;
    }
    p.rect(0, 14, 79, 47, "#c8a888");
    p.poly([[8, 16.5], [72, 16.5], [40, 6]], stone);
    p.rect(8, 16, 71, 19, stone2);
    for (let $253 = 10, $253e = 72; $253 < $253e; $253 += 8) {
      x = $253;
      p.rect(x, 20, (x + 3), 45, stone);
    }
    p.rect(6, 45, 73, 47, stone2);
    p.rect(34, 0, 46, 6, "#4a5a3a");
    for (const $254 of [35, 38, 41, 44]) {
      x = $254;
      p.rect(x, 0, (x + 1), 2, "#3a4a2a");
    }
    return null;
  };
  $M.lm_bolshoi = lm_bolshoi;
  lm_empire = (p) => {
    let lime, dark, win, x0, x1, y0, x, y;
    { const $255 = "#c0b8a8", $256 = "#8a8478", $257 = "#4a5060";
      lime = $255;
      dark = $256;
      win = $257;
    }
    for (const $258 of [[2, 45, 92], [6, 41, 50], [10, 37, 30], [15, 32, 18]]) {
      const $259 = $u($258);
      x0 = $259[0];
      x1 = $259[1];
      y0 = $259[2];
      p.rect(x0, y0, x1, 111, lime);
      p.rect(x0, y0, x1, y0, "#e0d8c8");
      for (let $260 = (x0 + 2), $260e = (x1 - 1); $260 < $260e; $260 += 3) {
        x = $260;
        p.rect(x, (y0 + 2), x, 111, dark);
        for (let $261 = (y0 + 3), $261e = 111; $261 < $261e; $261 += 4) {
          y = $261;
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
    { const $262 = "#dfe4e8", $263 = "#c8c4b8", $264 = "#3a4050";
      steel = $262;
      body = $263;
      win = $264;
    }
    p.rect(8, 44, 39, 111, body);
    for (let $265 = 10, $265e = 38; $265 < $265e; $265 += 3) {
      x = $265;
      p.rect(x, 46, x, 111, "#a09c90");
    }
    for (let $266 = 48, $266e = 111; $266 < $266e; $266 += 5) {
      y = $266;
      p.rect(10, y, 37, y, win);
    }
    for (let $267 = 0, $267e = 5; $267 < $267e; $267 += 1) {
      k = $267;
      r = (15 - (3 * k));
      cy = (44 - (6 * k));
      $K(p.ellipse, p, [23.5, cy, r, (r * 0.9), steel], {top: true});
      for (let $269 = 0, $269e = 5; $269 < $269e; $269 += 1) {
        a = $269;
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
    { const $270 = "#5aa08c", $271 = "#7ac0aa";
      green = $270;
      light = $271;
    }
    p.rect(2, 72, 29, 79, "#a89878");
    p.rect(6, 50, 25, 72, "#c4b494");
    p.rect(5, 50, 26, 52, "#a89878");
    for (const $272 of [56, 62]) {
      y = $272;
      p.rect(8, y, 23, y, "#a89878");
    }
    p.poly([[9, 50], [22, 50], [19, 25], [12, 25]], green);
    p.poly([[12, 25], [19, 25], [16, 29]], light);
    p.disc(15.5, 21, 3.2, green);
    for (let $273 = 0, $273e = 7; $273 < $273e; $273 += 1) {
      k = $273;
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
    { const $274 = "#a89a80", $275 = "#d8d8d0";
      granite = $274;
      cable = $275;
    }
    for (const $276 of [10, 82]) {
      tx = $276;
      p.rect(tx, 2, (tx + 15), 50, granite);
      p.rect(tx, 2, (tx + 15), 4, "#c4b89c");
      for (const $277 of [(tx + 2), (tx + 9)]) {
        ax = $277;
        p.pointed(ax, 14, (ax + 4), 40, "#4a4440");
      }
    }
    for (const $278 of [[0, 10], [25, 82], [97, 111]]) {
      const $279 = $u($278);
      xa = $279[0];
      xb = $279[1];
      for (let $280 = xa, $280e = (xb + 1); $280 < $280e; $280 += 1) {
        x = $280;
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
    for (let $281 = 0, $281e = 112; $281 < $281e; $281 += 8) {
      x = $281;
      p.rect((x + 2), 55, (x + 4), 55, "#d8d8c8");
    }
    return null;
  };
  $M.lm_brooklyn = lm_brooklyn;
  lm_un = (p) => {
    let glass, marble, y, x;
    { const $282 = "#4a7a86", $283 = "#e4e4dc";
      glass = $282;
      marble = $283;
    }
    p.rect(4, 4, 43, 95, glass);
    for (let $284 = 6, $284e = 95; $284 < $284e; $284 += 3) {
      y = $284;
      p.rect(4, y, 43, y, "#6a9aa6");
    }
    for (let $285 = 6, $285e = 43; $285 < $285e; $285 += 4) {
      x = $285;
      p.rect(x, 4, x, 95, "#3a6a76");
    }
    p.rect(2, 2, 5, 95, marble);
    p.rect(42, 2, 45, 95, marble);
    p.rect(4, 2, 43, 4, marble);
    p.rect(0, 92, 47, 95, "#b8b8b0");
    return null;
  };
  $M.lm_un = lm_un;
  lm_clocktower = (p) => {
    let brick, stone, y;
    { const $286 = "#b05a3a", $287 = "#d8ccb0";
      brick = $286;
      stone = $287;
    }
    p.rect(6, 20, 25, 79, brick);
    for (let $288 = 24, $288e = 79; $288 < $288e; $288 += 8) {
      y = $288;
      p.rect(6, y, 25, y, stone);
    }
    p.rect(4, 14, 27, 20, stone);
    p.disc(15.5, 26, 5, stone);
    p.disc(15.5, 26, 4, "#f0ece0");
    p.line(15.5, 26, 15.5, 23, "#1a1a1a");
    p.line(15.5, 26, 18, 27, "#1a1a1a");
    p.rect(9, 6, 22, 14, brick);
    p.arch(13, 7, 18, 13, "#3a2a1a");
    $K(p.ellipse, p, [15.5, 6, 7, 5, "#3a5a4a"], {top: true});
    p.rect(15, 0, 16, 2, "#3a5a4a");
    p.arch(12, 60, 19, 79, "#3a2a1a");
    return null;
  };
  $M.lm_clocktower = lm_clocktower;
  lm_manmo = (p) => {
    let red, green, gold, x, y;
    { const $290 = "#a82a2a", $291 = "#3a7a4a", $292 = "#d8b040";
      red = $290;
      green = $291;
      gold = $292;
    }
    p.rect(6, 20, 57, 47, "#d8c8a8");
    for (let $293 = 8, $293e = 57; $293 < $293e; $293 += 8) {
      x = $293;
      p.rect(x, 22, (x + 2), 47, red);
    }
    p.rect(22, 28, 41, 47, "#3a1a10");
    p.rect(24, 22, 39, 26, gold);
    p.poly([[0, 20.5], [64, 20.5], [56, 8], [8, 8]], green);
    p.poly([[-2, 22], [6, 18], [6, 21]], green);
    p.poly([[66, 22], [58, 18], [58, 21]], green);
    for (let $294 = 10, $294e = 20; $294 < $294e; $294 += 3) {
      y = $294;
      p.rect(8, y, 56, y, "#2a5a3a");
    }
    p.rect(10, 6, 54, 8, "#2a5a3a");
    for (const $295 of [14, 50]) {
      x = $295;
      p.poly([[(x - 3), 6], [(x + 3), 6], [x, 0]], gold);
    }
    p.disc(32, 4, 3, gold);
    return null;
  };
  $M.lm_manmo = lm_manmo;
  lm_junk = (p) => {
    let hull, sail, batten, x0, top, w, y;
    { const $296 = "#5a3a20", $297 = "#b04a2a", $298 = "#7a2a14";
      hull = $296;
      sail = $297;
      batten = $298;
    }
    p.poly([[2, 23], [46, 21], [42, 31], [8, 31]], hull);
    p.rect(4, 23, 44, 24, "#7a5a30");
    for (const $299 of [[8, 6, 10], [20, 1, 13], [36, 9, 8]]) {
      const $300 = $u($299);
      x0 = $300[0];
      top = $300[1];
      w = $300[2];
      p.poly([[x0, top], [$add(x0, w), (top + 2)], [$add(x0, w), 21], [x0, 21]], sail);
      for (let $301 = (top + 3), $301e = 21; $301 < $301e; $301 += 3) {
        y = $301;
        p.line(x0, y, $add(x0, w), (y + 1), batten);
      }
      p.line(x0, (top - 1), x0, 23, "#3a2a1a");
    }
    return null;
  };
  $M.lm_junk = lm_junk;
  lm_hagiasophia = (p) => {
    let red, lead, dark, x, top;
    { const $302 = "#c88a70", $303 = "#7e8c98", $304 = "#8a5a48";
      red = $302;
      lead = $303;
      dark = $304;
    }
    $K(p.ellipse, p, [48, 30, 24, 18, lead], {top: true});
    for (let $306 = 28, $306e = 70; $306 < $306e; $306 += 6) {
      x = $306;
      p.px(x, (18 + (Math.abs((x - 48)) * 0.3)), "#c8a040");
    }
    p.rect(46, 9, 49, 12, "#c8a040");
    $K(p.ellipse, p, [28, 38, 12, 9, lead], {top: true});
    $K(p.ellipse, p, [68, 38, 12, 9, lead], {top: true});
    p.rect(14, 30, 81, 79, red);
    for (let $309 = 18, $309e = 80; $309 < $309e; $309 += 8) {
      x = $309;
      p.arch(x, 44, (x + 3), 56, "#4a3a3a");
    }
    p.rect(14, 64, 81, 66, dark);
    for (const $310 of [[2, 6], [90, 6], [12, 16], [80, 16]]) {
      const $311 = $u($310);
      x = $311[0];
      top = $311[1];
      p.rect(x, top, (x + 3), 79, "#e0d4c4");
      p.poly([[(x - 0.5), (top + 0.5)], [(x + 4.5), (top + 0.5)], [(x + 2), (top - 8)]], "#6a7a88");
      p.rect((x - 1), (top + 12), (x + 4), (top + 13), "#c0b4a4");
    }
    p.rect(0, 76, 95, 79, dark);
    return null;
  };
  $M.lm_hagiasophia = lm_hagiasophia;
  lm_bluemosque = (p) => {
    let wall, lead, cx, x, top;
    { const $312 = "#d8d4cc", $313 = "#7a8a9c";
      wall = $312;
      lead = $313;
    }
    p.rect(14, 40, 81, 79, wall);
    $K(p.ellipse, p, [48, 30, 17, 15, lead], {top: true});
    p.rect(46, 12, 49, 15, "#c8a040");
    for (const $315 of [30, 66]) {
      cx = $315;
      $K(p.ellipse, p, [cx, 38, 10, 8, lead], {top: true});
    }
    for (const $317 of [22, 38, 58, 74]) {
      cx = $317;
      $K(p.ellipse, p, [cx, 44, 6, 5, lead], {top: true});
    }
    for (let $319 = 18, $319e = 80; $319 < $319e; $319 += 6) {
      x = $319;
      p.arch(x, 52, (x + 2), 62, "#5a6a7a");
    }
    p.rect(14, 70, 81, 72, "#b8b4ac");
    for (const $320 of [[1, 4], [7, 12], [12, 20], [82, 20], [87, 12], [93, 4]]) {
      const $321 = $u($320);
      x = $321[0];
      top = $321[1];
      p.rect(x, top, (x + 2), 79, "#ece8e0");
      p.poly([[(x - 0.5), (top + 0.5)], [(x + 3.5), (top + 0.5)], [(x + 1.5), (top - 7)]], lead);
      p.rect((x - 1), (top + 10), (x + 3), (top + 10), "#b8b4ac");
      p.rect((x - 1), (top + 22), (x + 3), (top + 22), "#b8b4ac");
    }
    return null;
  };
  $M.lm_bluemosque = lm_bluemosque;
  lm_galata = (p) => {
    let stone, dark, y, x;
    { const $322 = "#b0a28c", $323 = "#7a6e5c";
      stone = $322;
      dark = $323;
    }
    p.rect(5, 24, 26, 79, stone);
    for (let $324 = 28, $324e = 79; $324 < $324e; $324 += 6) {
      y = $324;
      p.rect(5, y, 26, y, dark);
    }
    for (const $325 of [9, 15, 21]) {
      x = $325;
      p.arch(x, 34, (x + 2), 42, "#3a3430");
      p.arch(x, 54, (x + 2), 62, "#3a3430");
    }
    p.rect(3, 18, 28, 24, "#c8bca8");
    for (let $326 = 5, $326e = 27; $326 < $326e; $326 += 4) {
      x = $326;
      p.rect(x, 19, (x + 1), 23, "#2a2a2e");
    }
    p.poly([[3, 18.5], [29, 18.5], [16, 0]], "#4a5a6c");
    p.px(16, 0, "#d8b040");
    p.arch(13, 66, 18, 79, "#2a2420");
    return null;
  };
  $M.lm_galata = lm_galata;
  lm_bazaar = (p) => {
    let stone, stone2, cx, x, x0;
    { const $327 = "#d4c4a0", $328 = "#b8a67e";
      stone = $327;
      stone2 = $328;
    }
    for (const $329 of [12, 28, 52, 68]) {
      cx = $329;
      $K(p.ellipse, p, [cx, 12, 8, 7, "#8a96a0"], {top: true});
    }
    p.rect(0, 12, 79, 47, stone);
    p.rect(0, 12, 79, 15, stone2);
    for (let $331 = 0, $331e = 80; $331 < $331e; $331 += 4) {
      x = $331;
      p.rect(x, 12, (x + 1), 13, "#9a8a64");
    }
    p.arch(30, 20, 49, 47, "#5a4430");
    p.arch(33, 23, 46, 47, "#2a1e14");
    p.rect(34, 16, 45, 19, "#2a5a3a");
    p.rect(36, 17, 43, 18, "#d8b040");
    for (const $332 of [6, 58]) {
      x0 = $332;
      p.arch(x0, 24, (x0 + 12), 40, "#a89470");
      p.rect((x0 + 2), 30, (x0 + 10), 40, "#c83a2a");
    }
    return null;
  };
  $M.lm_bazaar = lm_bazaar;
  lm_tokyotower = (p) => {
    let red, white, dark, cx, y, band, x, w, edge;
    { const $333 = "#e2532c", $334 = "#f0ece4", $335 = "#8a3018";
      red = $333;
      white = $334;
      dark = $335;
    }
    cx = 24;
    for (let $336 = 6, $336e = 128; $336 < $336e; $336 += 1) {
      y = $336;
      if ((y < 40)) {
        w = (1.5 + ((y - 6) * 0.06));
      } else if ((y < 74)) {
        w = (3.6 + ((y - 40) * 0.17));
      } else {
        w = (9.4 + ((y - 74) * 0.27));
      }
      band = ($modn(Math.floor(y / 12), 2) ? white : red);
      for (let $337 = Math.trunc((cx - w)), $337e = (Math.trunc((cx + w)) + 1); $337 < $337e; $337 += 1) {
        x = $337;
        edge = ((Math.abs((x - (cx - w))) < 1.4) || (Math.abs((x - (cx + w))) < 1.4));
        if (($T(edge) || ($modn((x + y), 4) === 0) || ($modn((x - y), 4) === 0))) {
          p.px(x, y, (($T(edge) && $eq(band, red)) ? dark : band));
        }
      }
    }
    for (let $338 = 108, $338e = 128; $338 < $338e; $338 += 1) {
      y = $338;
      for (let $339 = 8, $339e = 41; $339 < $339e; $339 += 1) {
        x = $339;
        if (((Math.pow(((x - cx) / 12.0), 2) + Math.pow(((y - 128) / 18.0), 2)) < 1)) {
          $set($get(p.g, y), x, $get($get(draw_terrain("pave"), $modn(y, 16)), $modn(x, 16)));
        }
      }
    }
    p.rect((cx - 6), 36, (cx + 6), 41, "#d8d8d0");
    p.rect((cx - 5), 37, (cx + 5), 39, "#4a5a6a");
    p.rect((cx - 12), 70, (cx + 12), 77, "#d8d8d0");
    p.rect((cx - 11), 71, (cx + 11), 74, "#4a5a6a");
    p.rect(cx, 0, cx, 6, red);
    p.px(cx, 0, "#ff3030");
    return null;
  };
  $M.lm_tokyotower = lm_tokyotower;
  lm_kaminarimon = (p) => {
    let red, roof_, dark, x, y;
    { const $340 = "#c8301e", $341 = "#3a3a40", $342 = "#2a1410";
      red = $340;
      roof_ = $341;
      dark = $342;
    }
    p.poly([[0, 12], [48, 12], [42, 2], [6, 2]], roof_);
    p.rect(0, 12, 47, 13, "#1a1a1e");
    p.poly([[-2, 13], [4, 9], [4, 12]], roof_);
    p.poly([[50, 13], [44, 9], [44, 12]], roof_);
    for (const $343 of [2, 41]) {
      x = $343;
      p.rect(x, 14, (x + 4), 47, red);
    }
    p.rect(2, 14, 45, 17, red);
    p.ellipse(24, 30, 11, 12, "#c82818");
    for (const $344 of [20, 40]) {
      y = $344;
      p.rect(15, y, 33, (y + 1), "#1a1a1a");
    }
    for (let $345 = 24, $345e = 37; $345 < $345e; $345 += 4) {
      y = $345;
      p.rect(18, y, 30, (y + 1), dark);
    }
    p.rect(21, 25, 22, 35, "#1a1a1a");
    p.rect(26, 25, 27, 35, "#1a1a1a");
    return null;
  };
  $M.lm_kaminarimon = lm_kaminarimon;
  lm_pagoda = (p) => {
    let red, roof_, k, y, w;
    { const $346 = "#b83a2a", $347 = "#3a3a42";
      red = $346;
      roof_ = $347;
    }
    for (let $348 = 0, $348e = 5; $348 < $348e; $348 += 1) {
      k = $348;
      y = (70 - (k * 13));
      w = (15 - (k * 1.5));
      p.rect(((16 - w) + 4), (y - 9), ((15 + w) - 4), y, red);
      p.poly([[((16 - w) - 1), (y - 8)], [((16 + w) + 1), (y - 8)], [((16 + w) - 3), (y - 12)], [((16 - w) + 3), (y - 12)]], roof_);
      p.px(((16 - w) - 1), (y - 9), roof_);
      p.px((16 + w), (y - 9), roof_);
    }
    p.rect(15, 0, 16, 10, "#c8a040");
    for (let $349 = 2, $349e = 10; $349 < $349e; $349 += 2) {
      y = $349;
      p.rect(14, y, 17, y, "#d8b850");
    }
    p.rect(4, 72, 27, 79, "#8a8478");
    return null;
  };
  $M.lm_pagoda = lm_pagoda;
  lm_torii = (p) => {
    let red, black;
    { const $350 = "#e04e2a", $351 = "#2a2a2a";
      red = $350;
      black = $351;
    }
    p.rect(8, 6, 11, 31, red);
    p.rect(36, 6, 39, 31, red);
    p.rect(3, 9, 44, 11, red);
    p.rect(1, 2, 46, 5, black);
    p.poly([[-1, 1], [4, 2], [4, 5], [-1, 3]], black);
    p.poly([[48, 1], [43, 2], [43, 5], [48, 3]], black);
    p.rect(22, 5, 25, 9, red);
    p.rect(7, 30, 12, 31, black);
    p.rect(35, 30, 40, 31, black);
    return null;
  };
  $M.lm_torii = lm_torii;
  lm_missile = (p) => {
    let white, red, dark, y;
    { const $352 = "#ecece8", $353 = "#d86a10", $354 = "#3a3a3e";
      white = $352;
      red = $353;
      dark = $354;
    }
    p.rect(0, 0, 31, 63, "#1a1a1e");
    for (let $355 = 0, $355e = 64; $355 < $355e; $355 += 8) {
      y = $355;
      p.rect(0, y, 31, y, "#2a2a30");
    }
    p.poly([[12, 12], [19, 12], [15.5, 0]], red);
    p.rect(12, 12, 19, 56, white);
    p.rect(12, 22, 19, 24, red);
    p.rect(14, 30, 17, 40, dark);
    p.rect(15, 32, 16, 38, red);
    p.poly([[12, 46], [12, 58], [6, 60]], red);
    p.poly([[19, 46], [19, 58], [25, 60]], red);
    p.rect(13, 57, 18, 60, dark);
    p.rect(2, 61, 29, 63, "#d8a020");
    return null;
  };
  $M.lm_missile = lm_missile;
  LANDMARKS = $d(["bigben", [2, 6, "pave", lm_bigben, []], "parliament", [5, 3, "pave", lm_parliament, []], "towerbridge", [7, 5, "water", lm_towerbridge, $b.tuple((() => {
    const $r = [];
    let i;
    for (let $357 = 0, $357e = 7; $357 < $357e; $357 += 1) {
      i = $357;
      $r.push([i, 4]);
    }
    return $r;
  })())], "stpauls", [5, 5, "pave", lm_stpauls, []], "nelson", [1, 5, "square", lm_nelson, []], "eiffel", [5, 8, "grass", lm_eiffel, [[1, 7], [2, 7], [3, 7]]], "arc", [4, 4, "square", lm_arc, [[1, 3], [2, 3]]], "notredame", [5, 5, "pave", lm_notredame, []], "colosseum", [6, 4, "square", lm_colosseum, []], "stpeters", [5, 5, "square", lm_stpeters, []], "trevi", [5, 3, "square", lm_trevi, []], "pantheon", [4, 3, "square", lm_pantheon, []], "brandenburg", [6, 3, "pave", lm_brandenburg, []], "reichstag", [6, 3, "grass", lm_reichstag, []], "gedachtnis", [2, 5, "pave", lm_gedachtnis, []], "fernsehturm", [2, 7, "pave", lm_fernsehturm, []], "stbasil", [5, 5, "cobble", lm_stbasil, []], "spasskaya", [2, 6, "cobble", lm_spasskaya, []], "mausoleum", [3, 2, "cobble", lm_mausoleum, []], "bolshoi", [5, 3, "square", lm_bolshoi, []], "empire", [3, 7, "pave", lm_empire, []], "chrysler", [3, 7, "pave", lm_chrysler, []], "liberty", [2, 5, "water", lm_liberty, []], "brooklyn", [7, 4, "water", lm_brooklyn, $b.tuple((() => {
    const $r = [];
    let i;
    for (let $359 = 0, $359e = 7; $359 < $359e; $359 += 1) {
      i = $359;
      $r.push([i, 3]);
    }
    return $r;
  })())], "un", [3, 6, "pave", lm_un, []], "clocktower", [2, 5, "pave", lm_clocktower, []], "manmo", [4, 3, "pave", lm_manmo, []], "junk", [3, 2, "water", lm_junk, []], "hagiasophia", [6, 5, "square", lm_hagiasophia, []], "bluemosque", [6, 5, "square", lm_bluemosque, []], "galata", [2, 5, "cobble", lm_galata, []], "bazaar", [5, 3, "cobble", lm_bazaar, [[2, 2]]], "tokyotower", [3, 8, "pave", lm_tokyotower, [[1, 7]]], "kaminarimon", [3, 3, "pave", lm_kaminarimon, [[1, 2]]], "pagoda", [2, 5, "pave", lm_pagoda, []], "torii", [3, 2, "path", lm_torii, [[1, 0], [1, 1]]], "missile", [2, 4, "grate", lm_missile, []]]);
  $M.LANDMARKS = LANDMARKS;
  landmark_tile = (name, i, j) => {
    return $fmt("lm_%s_%d_%d", [name, i, j]);
  };
  $M.landmark_tile = landmark_tile;
  all_tiles = () => {
    let tiles, name, w, h, ground, paint, walk, sprites, shape, pal, rows, still, px, pic, i, j;
    tiles = $d([]);
    for (const $360 of TERRAIN) {
      name = $360;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    for (const $361 of LANDMARKS.items()) {
      const $362 = $u($361);
      name = $362[0];
      const $363 = $u($362[1]);
      w = $363[0];
      h = $363[1];
      ground = $363[2];
      paint = $363[3];
      walk = $363[4];
      pic = Pic(w, h, ground);
      paint(pic);
      for (const $364 of pic.tiles().items()) {
        const $365 = $u($364);
        const $366 = $u($365[0]);
        i = $366[0];
        j = $366[1];
        px = $365[1];
        $set(tiles, landmark_tile(name, i, j), px);
      }
    }
    sprites = $d([]);
    for (const $367 of PEOPLE.items()) {
      const $368 = $u($367);
      name = $368[0];
      const $369 = $u($368[1]);
      shape = $369[0];
      pal = $369[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $370 of ART.items()) {
      const $371 = $u($370);
      name = $371[0];
      const $372 = $u($371[1]);
      pal = $372[0];
      rows = $372[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "bullet", "dart", "gas", "smoke", "downed"]), FLOOR_ITEMS);
    for (const $373 of sprites.items()) {
      const $374 = $u($373);
      name = $374[0];
      px = $374[1];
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
    let out, name, w, h, ground, paint, walk, i, j;
    out = new $S();
    for (const $375 of LANDMARKS.items()) {
      const $376 = $u($375);
      name = $376[0];
      const $377 = $u($376[1]);
      w = $377[0];
      h = $377[1];
      ground = $377[2];
      paint = $377[3];
      walk = $377[4];
      for (const $378 of walk) {
        const $379 = $u($378);
        i = $379[0];
        j = $379[1];
        out.add(landmark_tile(name, i, j));
      }
    }
    return out;
  };
  $M.landmark_walkable = landmark_walkable;
  WALKABLE = $bits("|=", WALKABLE, landmark_walkable());
  CITY_GROUND = $bits("|=", CITY_GROUND, landmark_walkable());
  { const $380 = 64, $381 = 48;
    CITY_W = $380;
    CITY_H = $381;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  STREET_X = [3, 11, 19, 27, 35, 43, 51, 59];
  $M.STREET_X = STREET_X;
  STREET_Y = [3, 11, 19, 27, 35, 43];
  $M.STREET_Y = STREET_Y;
  WORLD_CITIES = ["paris", "rome", "berlin", "moscow", "newyork", "hongkong", "istanbul", "tokyo"];
  $M.WORLD_CITIES = WORLD_CITIES;
  block_rect = (i, j) => {
    let x0, y0;
    { const $382 = (4 + $mul(8, i)), $383 = (4 + $mul(8, j));
      x0 = $382;
      y0 = $383;
    }
    return [x0, y0, (x0 + 6), (y0 + 6)];
  };
  $M.block_rect = block_rect;
  site_rect = (i, j, half = null) => {
    let x0, y0, x1, y1;
    {
      const $384 = block_rect(i, j);
      const $385 = $u($384);
      x0 = $385[0];
      y0 = $385[1];
      x1 = $385[2];
      y1 = $385[3];
    }
    { const $386 = (x0 + 1), $387 = (y0 + 1), $388 = (x1 - 1), $389 = (y1 - 1);
      x0 = $386;
      y0 = $387;
      x1 = $388;
      y1 = $389;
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
      const $390 = r;
      const $391 = $u($390);
      x0 = $391[0];
      y0 = $391[1];
      x1 = $391[2];
      y1 = $391[3];
    }
    return (() => {
      const $r = [];
      let y, x;
      for (let $393 = y0, $393e = (y1 + 1); $393 < $393e; $393 += 1) {
        y = $393;
        for (let $394 = x0, $394e = (x1 + 1); $394 < $394e; $394 += 1) {
          x = $394;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
  };
  $M.rect_cells = rect_cells;
  CITIES = $d(["london", $d(["name", "London", "country", "England", "coords", [51.5, -0.1], "street", "road", "ground", "pave", "looks", ["b_brick", "b_stucco"], "tree", "tree_r", "tune", "london", "police", "police_london", "terminal", "the West London Air Terminal", "airport", "London Airport", "water", [[45, 0, 49, 47]], "bridges", [["y", 11], ["y", 27], ["y", 43]], "parks", [[0, 0], [0, 1], [3, 2]], "squares", [[4, 2], [3, 1], [2, 2]], "landmarks", [["bigben", 41, 20, "Big Ben", "Big Ben, the great clock of the Houses of Parliament. It is never wrong, and it is never late."], ["parliament", 36, 23, "the Houses of Parliament", "The Houses of Parliament, gold-grey Gothic in the river light. Somewhere inside, a minister doesn't know yet."], ["towerbridge", 44, 15, "Tower Bridge", "Tower Bridge, its blue walkways high over the Thames. The bascules lift for a ship twice a day."], ["stpauls", 29, 13, "St Paul's Cathedral", "St Paul's. The dome came through the Blitz; so did the man selling pigeon seed on the steps."], ["nelson", 23, 20, "Nelson's Column", "Nelson on his column above Trafalgar Square, keeping an eye on the Admiralty."]], "fixed", [["fountain", 21, 23], ["fountain", 25, 23], ["statue", 22, 25], ["statue", 24, 25]], "sites", $d(["hq", ["Consolidated Marine Insurance", "hq", [3, 0, null], "b_hq"], "club", ["the Belgrave Club", "club", [2, 0, null], "b_stucco"], "tailor", ["Hollis & Pryce, Savile Row", "tailor", [2, 1, "L"], "b_stucco"], "bar", ["the Coach and Horses", "bar", [2, 1, "R"], "b_brick"], "terminal", ["the West London Air Terminal", "terminal", [1, 2, null], "b_stucco"], "flat", ["your flat in Chelsea", "flat", [1, 3, null], "b_stucco"]]), "decor", [["phonebox", 10], ["bus", 4], ["bench", 4]], "districts", [[[44, 0, 50, 47], "the Thames"], [[51, 0, 63, 47], "the Docks, south of the river"], [[0, 0, 11, 19], "Hyde Park"], [[0, 28, 19, 47], "Chelsea"], [[28, 0, 43, 19], "the City"], [[20, 0, 27, 19], "Mayfair"], [[20, 20, 43, 47], "Westminster"]], "intro", "London in October: wet pavements, red buses, and men in bowler hats who are not what they seem."]), "paris", $d(["name", "Paris", "country", "France", "coords", [48.86, 2.35], "street", "cobble", "ground", "pave", "looks", ["b_mansard"], "tree", "tree_r", "tune", "paris", "police", "police_paris", "terminal", "the Aérogare des Invalides", "airport", "Orly", "water", [[0, 20, 63, 26]], "bridges", [["x", 11], ["x", 27], ["x", 43], ["x", 51], ["cells", [[30, 20], [30, 26], [40, 20], [40, 26]]]], "land", [[[29, 21, 41, 25], "pave"]], "parks", [[3, 1], [0, 3], [0, 4]], "squares", [[1, 0]], "areas", [[[4, 35, 10, 35], "path"]], "landmarks", [["eiffel", 5, 33, "the Eiffel Tower", "The Eiffel Tower, seven thousand tons of iron lace. A lift goes up; you have no time to go with it."], ["arc", 13, 5, "the Arc de Triomphe", "The Arc de Triomphe, with twelve avenues of traffic swirling round it and nobody giving way."], ["notredame", 33, 21, "Notre-Dame", "Notre-Dame on the Île de la Cité, its gargoyles watching the river as they have for seven hundred years."]], "sites", $d(["embassy", ["the British Embassy", "embassy", [2, 0, null], "b_mansard"], "hotel", ["the Hôtel Vendôme", "hotel", [3, 0, null], "b_mansard"], "club", ["the Cercle Haussmann", "club", [4, 0, null], "b_mansard"], "tailor", ["Maison Ferrand", "tailor", [4, 1, "L"], "b_mansard"], "bar", ["the Café des Deux Clefs", "bar", [5, 3, null], "b_mansard"], "terminal", ["the Aérogare des Invalides", "terminal", [2, 3, null], "b_mansard"], "front", ["Parfums Valcour", "front", [4, 3, null], "b_mansard"]]), "decor", [["kiosk", 6], ["cafe", 8], ["scooter", 3], ["bench", 3]], "districts", [[[0, 20, 63, 26], "the Seine"], [[0, 27, 63, 47], "the Left Bank"], [[0, 0, 19, 19], "the Étoile"], [[20, 0, 63, 19], "the Right Bank"]], "intro", "Paris: chestnuts roasting on the boulevards, students in black, and the Seine the colour of old pewter."]), "rome", $d(["name", "Rome", "country", "Italy", "coords", [41.9, 12.5], "street", "cobble", "ground", "pave", "looks", ["b_terra", "b_ochre"], "tree", "tree", "tune", "rome", "police", "police_rome", "terminal", "the Air Terminal at Termini", "airport", "Fiumicino", "water", [[13, 0, 17, 47]], "bridges", [["y", 11], ["y", 19], ["y", 35]], "parks", [[2, 0]], "squares", [[0, 1], [5, 3], [3, 1], [2, 2]], "landmarks", [["stpeters", 5, 13, "St Peter's", "St Peter's, Michelangelo's dome over the Vatican. The Swiss Guards look at you as if they know."], ["colosseum", 45, 29, "the Colosseum", "The Colosseum. Lions, gladiators and sixty thousand Romans once; cats and tourists now."], ["trevi", 29, 14, "the Trevi Fountain", "The Trevi Fountain. Throw a coin in and you'll come back to Rome. You throw one; it can't hurt."], ["pantheon", 21, 21, "the Pantheon", "The Pantheon, two thousand years old, with a hole in its roof for the rain."]], "sites", $d(["embassy", ["the British Embassy, Porta Pia", "embassy", [5, 0, null], "b_ochre"], "hotel", ["the Albergo Flaminia, Via Veneto", "hotel", [4, 0, null], "b_ochre"], "club", ["the Club Dolce, Via Veneto", "club", [4, 1, null], "b_ochre"], "tailor", ["Sartoria Conti, Via Condotti", "tailor", [3, 0, null], "b_terra"], "bar", ["Da Nino, a trattoria in Trastevere", "bar", [0, 3, null], "b_terra"], "terminal", ["the Air Terminal at Termini", "terminal", [6, 1, null], "b_ochre"], "front", ["Aurora Film Studios", "front", [6, 3, null], "b_ochre"]]), "decor", [["scooter", 9], ["cafe", 5], ["fountain", 3]], "districts", [[[12, 0, 18, 47], "the Tiber"], [[0, 0, 11, 19], "the Vatican"], [[0, 20, 11, 47], "Trastevere"], [[36, 0, 63, 19], "the Via Veneto"], [[36, 20, 63, 47], "the Forum and the Colosseum"], [[19, 0, 35, 47], "the Centro Storico"]], "intro", "Rome: scooters, sunshine on ochre walls, film stars on the Via Veneto and photographers chasing them."]), "berlin", $d(["name", "Berlin", "country", "Germany", "coords", [52.5, 13.4], "street", "road", "ground", "pave", "looks", ["b_grey"], "east_looks", ["b_east"], "east_x", 41, "tree", "tree_r", "tune", "berlin", "police", "police_berlin", "terminal", "Tempelhof Airport", "airport", "Tempelhof", "water", [[41, 14, 63, 16], [0, 45, 37, 46]], "bridges", [["x", 43], ["x", 51], ["x", 59], ["x", 3], ["x", 11], ["x", 19], ["x", 27], ["x", 35]], "parks", [[2, 1], [3, 1]], "squares", [[0, 2], [6, 2]], "areas", [[[36, 0, 37, 47], "pave"], [[39, 0, 40, 47], "sand_w"], [[41, 0, 42, 47], "pave"], [[41, 19, 50, 26], "square"]], "lines", [["berlinwall", (() => {
    const $r = [];
    let y;
    for (let $396 = 0, $396e = 48; $396 < $396e; $396 += 1) {
      y = $396;
      $r.push([38, y]);
    }
    return $r;
  })()]], "fixed", [["watchtower", 40, 8], ["watchtower", 39, 40], ["road", 39, 27], ["road", 40, 27], ["checkpoint", 38, 27]], "skip", [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]], "landmarks", [["brandenburg", 42, 20, "the Brandenburg Gate", "The Brandenburg Gate, just behind the Wall, shut since 1961. The Quadriga drives east."], ["reichstag", 29, 13, "the Reichstag", "The Reichstag, gutted in '33 and shelled in '45, being patched up without its dome."], ["gedachtnis", 7, 20, "the Memorial Church", "The Kaiser Wilhelm Memorial Church, its broken spire left broken on purpose. Berliners call it the hollow tooth."], ["fernsehturm", 54, 20, "the television tower", "A television tower going up over Alexanderplatz, only a stump so far. They say it will be the tallest thing in Germany."]], "sites", $d(["embassy", ["the British Military Mission", "embassy", [1, 1, null], "b_grey"], "hotel", ["the Hotel Tiergarten", "hotel", [0, 1, null], "b_grey"], "club", ["the Kabarett Silberspiegel", "club", [2, 3, null], "b_grey"], "bar", ["the Eckkneipe Zum Grenzstein", "bar", [1, 3, null], "b_grey"], "tailor", ["Herrenmoden Lange, Kurfürstendamm", "tailor", [0, 3, null], "b_grey"], "terminal", ["Tempelhof Airport", "terminal", [2, 4, null], "b_grey"], "cafe", ["the Kaffeehaus Friedrichshain, Karl-Marx-Allee", "eastcafe", [5, 3, null], "b_east"], "front", ["VEB Spree-Optik", "front", [6, 3, null], "b_east"]]), "decor", [["cafe", 3], ["neon", 3], ["bench", 3]], "districts", [[[38, 0, 40, 47], "the Wall"], [[41, 0, 63, 47], "East Berlin"], [[0, 0, 37, 19], "the Tiergarten"], [[0, 20, 37, 47], "the Kurfürstendamm"]], "intro", "Berlin: a city cut in two by a wall of grey breeze-block and barbed wire, lit all night from both sides."]), "moscow", $d(["name", "Moscow", "country", "the Soviet Union", "coords", [55.75, 37.6], "street", "road", "ground", "pave", "looks", ["b_stalin", "b_redbrick"], "tree", "tree_y", "tune", "moscow", "police", "police_moscow", "terminal", "the Central Air Terminal", "airport", "Sheremetyevo", "water", [[0, 45, 63, 47]], "bridges", [], "parks", [[0, 2]], "squares", [[2, 0]], "areas", [[[12, 12, 26, 34], "grass"], [[27, 12, 42, 34], "cobble"]], "lines", [["kremlin_w", $add($add($add((() => {
    const $r = [];
    let x;
    for (let $398 = 12, $398e = 27; $398 < $398e; $398 += 1) {
      x = $398;
      $r.push([x, 12]);
    }
    return $r;
  })(), (() => {
    const $r = [];
    let x;
    for (let $400 = 12, $400e = 27; $400 < $400e; $400 += 1) {
      x = $400;
      $r.push([x, 34]);
    }
    return $r;
  })()), (() => {
    const $r = [];
    let y;
    for (let $402 = 12, $402e = 35; $402 < $402e; $402 += 1) {
      y = $402;
      $r.push([12, y]);
    }
    return $r;
  })()), (() => {
    const $r = [];
    let y;
    for (let $404 = 12, $404e = 35; $404 < $404e; $404 += 1) {
      y = $404;
      $r.push([26, y]);
    }
    return $r;
  })())]], "fixed", [["dome_gold", 16, 18], ["dome_gold", 19, 17], ["dome_gold", 22, 20], ["dome_gold", 17, 25], ["tree_y", 15, 29], ["tree_y", 20, 30], ["tree_y", 23, 27], ["tree_y", 14, 15]], "skip", [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3], [2, 3], [3, 1], [4, 1], [3, 2], [4, 2], [3, 3], [4, 3]], "landmarks", [["stbasil", 33, 29, "St Basil's Cathedral", "St Basil's: nine onion domes like boiled sweets. Ivan the Terrible, they say, blinded the architect."], ["spasskaya", 26, 21, "the Spasskaya Tower", "The Spasskaya Tower, its red star lit at night, its clock telling Moscow the time."], ["mausoleum", 28, 22, "Lenin's Mausoleum", "Lenin's Mausoleum. A queue a mile long, and a guard who doesn't blink."], ["bolshoi", 21, 5, "the Bolshoi Theatre", "The Bolshoi Theatre. Tonight, Swan Lake; tomorrow, Swan Lake."]], "sites", $d(["embassy", ["the British Embassy, Sofia Embankment", "embassy", [5, 4, null], "b_stalin"], "hotel", ["the Hotel Narodnaya", "hotel", [4, 0, null], "b_stalin"], "club", ["the Tbilisi restaurant, Gorky Street", "club", [6, 1, null], "b_stalin"], "bar", ["a beer hall on the Arbat", "bar", [6, 3, null], "b_redbrick"], "tailor", ["the hard-currency shop", "tailor", [0, 4, null], "b_stalin"], "terminal", ["the Central Air Terminal", "terminal", [0, 1, null], "b_stalin"], "front", ["GUM, the State Department Store", "front", [5, 2, null], "b_stalin"]]), "decor", [["stall", 3], ["monument", 2], ["bench", 4]], "districts", [[[12, 12, 26, 34], "the Kremlin"], [[27, 12, 42, 34], "Red Square"], [[0, 44, 63, 47], "the Moskva"], [[0, 0, 63, 47], "central Moscow"]], "intro", "Moscow: wide grey avenues, fur hats, queues at every shop, and a man in a raincoat who follows you everywhere."]), "newyork", $d(["name", "New York", "country", "the United States", "coords", [40.7, -74.0], "street", "road", "ground", "pave", "looks", ["b_brown", "b_sky"], "tree", "tree_r", "tune", "newyork", "police", "police_newyork", "terminal", "the East Side Airlines Terminal", "airport", "Kennedy Airport", "water", [[57, 0, 63, 47], [0, 40, 56, 47]], "bridges", [], "land", [[[18, 45, 23, 47], "grass"]], "parks", [[1, 0], [2, 0], [3, 0], [4, 0]], "squares", [[2, 1], [3, 2], [5, 1]], "landmarks", [["empire", 30, 20, "the Empire State Building", "The Empire State Building, a hundred and two storeys of limestone. On a clear day you can see five states."], ["chrysler", 46, 12, "the Chrysler Building", "The Chrysler Building's steel crown, catching the sun like a radiator grille."], ["un", 53, 12, "the United Nations", "The United Nations, a slab of green glass on the East River. Inside, everyone is talking and nobody is listening."], ["liberty", 20, 42, "the Statue of Liberty", "The Statue of Liberty, out in the harbour, holding up her torch."], ["brooklyn", 57, 32, "the Brooklyn Bridge", "The Brooklyn Bridge, its cables strung like a harp across the East River."]], "fixed", [["billboard", 20, 12], ["billboard", 22, 12], ["billboard", 24, 12], ["billboard", 26, 12], ["billboard", 20, 18], ["billboard", 26, 18], ["neon", 23, 15]], "sites", $d(["embassy", ["the British Consulate-General", "embassy", [5, 2, null], "b_sky"], "hotel", ["the Hotel Gotham Arms", "hotel", [4, 1, null], "b_sky"], "club", ["Club Midnight Blue", "club", [1, 3, null], "b_brown"], "bar", ["O'Rourke's Bar", "bar", [2, 3, null], "b_brown"], "tailor", ["Fifth Avenue Outfitters", "tailor", [3, 1, null], "b_sky"], "terminal", ["the East Side Airlines Terminal", "terminal", [0, 2, null], "b_brown"], "front", ["Halberd Tower", "front", [4, 3, null], "b_sky"]]), "decor", [["taxi", 10], ["neon", 3], ["bench", 2]], "districts", [[[57, 0, 63, 47], "the East River"], [[0, 40, 56, 47], "the harbour"], [[12, 0, 42, 11], "Central Park"], [[20, 12, 26, 18], "Times Square"], [[0, 28, 27, 39], "Greenwich Village"], [[0, 0, 63, 47], "Midtown Manhattan"]], "intro", "New York: steam from the manholes, yellow cabs honking, and a skyline that goes straight up."]), "hongkong", $d(["name", "Hong Kong", "country", "the Crown Colony of Hong Kong", "coords", [22.3, 114.2], "street", "road", "ground", "pave", "looks", ["b_tenement", "b_concrete"], "tree", "tree", "tune", "hongkong", "police", "police_hongkong", "terminal", "Kai Tak Airport", "airport", "Kai Tak", "water", [[0, 19, 63, 27]], "bridges", [], "parks", [], "squares", [[3, 1]], "areas", [[[0, 44, 63, 47], "grass"]], "landmarks", [["clocktower", 29, 13, "the Clock Tower", "The old railway clock tower at Tsim Sha Tsui, by the ferry pier."], ["manmo", 13, 30, "the Man Mo Temple", "The Man Mo Temple, thick with incense, where gods of literature and war listen to the same prayers."], ["junk", 8, 22, "a junk", "A junk under red battened sails, beating across the harbour."], ["junk", 44, 23, "a junk", "A junk at anchor, washing strung between the masts."]], "fixed", [["junk_s", 16, 24], ["junk_s", 36, 21], ["junk_s", 52, 25], ["ferry", 33, 23], ["pier", 27, 19], ["pier", 27, 20], ["pier", 27, 26], ["pier", 27, 27], ["tree", 5, 45], ["tree", 12, 46], ["tree", 20, 45], ["tree", 33, 46], ["tree", 41, 45], ["tree", 56, 46], ["rail", 51, 44], ["rail", 51, 45], ["rail", 51, 46], ["rail", 51, 47]], "sites", $d(["embassy", ["Government House", "embassy", [3, 3, null], "b_concrete"], "hotel", ["the Kowloon Grand Hotel", "hotel", [2, 1, null], "b_concrete"], "club", ["the Jade Palace", "club", [5, 3, null], "b_concrete"], "bar", ["the Golden Dragon Bar", "bar", [4, 0, null], "b_tenement"], "tailor", ["a Nathan Road tailor", "tailor", [1, 0, null], "b_tenement"], "terminal", ["Kai Tak Airport", "terminal", [6, 0, null], "b_concrete"], "front", ["the Golden Lotus godown", "front", [6, 4, null], "b_tenement"]]), "decor", [["neon", 10], ["neon2", 8], ["stall", 5], ["lantern", 3]], "districts", [[[0, 19, 63, 27], "Victoria Harbour"], [[0, 0, 63, 18], "Kowloon"], [[0, 44, 63, 47], "the Peak"], [[0, 28, 63, 47], "Hong Kong Island"]], "intro", "Hong Kong: neon in Chinese and English, junks and ferries crossing the harbour, and the smell of joss and diesel."]), "istanbul", $d(["name", "Istanbul", "country", "Turkey", "coords", [41.0, 29.0], "street", "cobble", "ground", "pave", "looks", ["b_wood", "b_dome"], "tree", "tree", "tune", "istanbul", "police", "police_istanbul", "terminal", "the Sirkeci Air Terminal", "airport", "Yeşilköy", "water", [[0, 13, 51, 17], [52, 0, 63, 47]], "bridges", [["x", 11], ["x", 27]], "parks", [], "squares", [[2, 0], [4, 2], [4, 3], [4, 4], [1, 3]], "landmarks", [["galata", 22, 5, "the Galata Tower", "The Galata Tower, a Genoese lookout over the Golden Horn for six hundred years."], ["hagiasophia", 37, 21, "the Hagia Sophia", "The Hagia Sophia: church, then mosque, now a museum, and fourteen centuries old."], ["bluemosque", 37, 37, "the Blue Mosque", "The Blue Mosque and its six minarets. The call to prayer rolls across the square."], ["bazaar", 13, 30, "the Grand Bazaar", "The Grand Bazaar: four thousand shops under one roof, and every one of them has a cousin."]], "fixed", [["obelisk", 39, 31], ["fountain", 41, 33]], "sites", $d(["embassy", ["the British Consulate-General, Pera House", "embassy", [1, 0, null], "b_wood"], "hotel", ["the Pera Grand Hotel", "hotel", [3, 0, null], "b_wood"], "club", ["the Club Lale", "club", [4, 0, null], "b_wood"], "tailor", ["a tailor in Beyoğlu", "tailor", [0, 0, null], "b_wood"], "bar", ["a coffee house by the Spice Bazaar", "bar", [2, 2, null], "b_dome"], "terminal", ["the Sirkeci Air Terminal", "terminal", [0, 2, null], "b_wood"]]), "front_landmark", ["bazaar", 15, 32], "decor", [["stall", 8], ["cafe", 3], ["fountain", 2]], "districts", [[[0, 13, 51, 17], "the Golden Horn"], [[52, 0, 63, 47], "the Bosphorus"], [[0, 0, 51, 12], "Beyoğlu"], [[36, 20, 51, 47], "Sultanahmet"], [[0, 18, 51, 47], "the old city"]], "intro", "Istanbul: minarets against the sky, ferries hooting on the Bosphorus, and tea in tulip glasses everywhere."]), "tokyo", $d(["name", "Tokyo", "country", "Japan", "coords", [35.7, 139.7], "street", "road", "ground", "pave", "looks", ["b_kawara", "b_concrete"], "tree", "tree_y", "tune", "tokyo", "police", "police_tokyo", "terminal", "the airport bus at Tokyo Station", "airport", "Haneda", "water", [[53, 0, 57, 47], [12, 12, 26, 12], [12, 26, 26, 26], [12, 12, 12, 26], [26, 12, 26, 26]], "bridges", [["y", 11], ["y", 35]], "parks", [[0, 1], [1, 4]], "squares", [[5, 0]], "areas", [[[13, 13, 25, 25], "grass"]], "lines", [["palace_w", $add($add($add((() => {
    const $r = [];
    let x;
    for (let $406 = 13, $406e = 26; $406 < $406e; $406 += 1) {
      x = $406;
      $r.push([x, 13]);
    }
    return $r;
  })(), (() => {
    const $r = [];
    let x;
    for (let $408 = 13, $408e = 26; $408 < $408e; $408 += 1) {
      x = $408;
      $r.push([x, 25]);
    }
    return $r;
  })()), (() => {
    const $r = [];
    let y;
    for (let $410 = 13, $410e = 26; $410 < $410e; $410 += 1) {
      y = $410;
      $r.push([13, y]);
    }
    return $r;
  })()), (() => {
    const $r = [];
    let y;
    for (let $412 = 13, $412e = 26; $412 < $412e; $412 += 1) {
      y = $412;
      $r.push([25, y]);
    }
    return $r;
  })())]], "fixed", [["tree", 16, 16], ["tree", 19, 18], ["tree", 22, 16], ["tree", 17, 21], ["tree", 21, 22], ["tree", 23, 20]], "skip", [[1, 1], [2, 1], [1, 2], [2, 2]], "landmarks", [["tokyotower", 14, 35, "Tokyo Tower", "Tokyo Tower, orange and white, taller than the Eiffel Tower and the pride of 1958."], ["pagoda", 48, 4, "the five-storey pagoda of Sensō-ji", "The five-storey pagoda at Sensō-ji, rebuilt after the war, incense drifting past it."], ["kaminarimon", 44, 7, "the Kaminarimon", "The Thunder Gate, with its great red lantern, the way into Sensō-ji."], ["torii", 5, 14, "the torii of the Meiji Shrine", "A great torii gate on the gravel path to the Meiji Shrine. Through it, the city goes quiet."]], "sites", $d(["embassy", ["the British Embassy", "embassy", [3, 1, null], "b_concrete"], "hotel", ["the Hotel Akasaka Grand", "hotel", [3, 2, null], "b_concrete"], "club", ["the Club Kurenai, Ginza", "club", [4, 2, null], "b_concrete"], "bar", ["an izakaya under the tracks at Yurakucho", "bar", [5, 2, null], "b_kawara"], "tailor", ["a Ginza tailor", "tailor", [4, 1, null], "b_kawara"], "terminal", ["the airport bus at Tokyo Station", "terminal", [2, 3, null], "b_concrete"], "front", ["the Kogane Pachinko Palace", "front", [4, 3, null], "b_concrete"]]), "decor", [["neon", 8], ["neon2", 6], ["lantern", 6]], "districts", [[[12, 12, 26, 26], "the Imperial Palace"], [[53, 0, 57, 47], "the Sumida River"], [[44, 0, 52, 10], "Asakusa"], [[36, 20, 52, 34], "the Ginza"], [[0, 0, 11, 19], "Harajuku"], [[0, 28, 27, 47], "Shiba"], [[0, 0, 63, 47], "central Tokyo"]], "intro", "Tokyo, a year after the Olympics: the new bullet train, neon on the Ginza, and gingko trees going gold."])]);
  $M.CITIES = CITIES;
  CHECKPOINT = [38, 27];
  $M.CHECKPOINT = CHECKPOINT;
  FERRY = $d([[27, 20], [27, 27], [27, 26], [27, 19]]);
  $M.FERRY = FERRY;
  district = (cid, x, y) => {
    let x0, y0, x1, y1, name;
    for (const $413 of $get($get(CITIES, cid), "districts")) {
      const $414 = $u($413);
      const $415 = $u($414[0]);
      x0 = $415[0];
      y0 = $415[1];
      x1 = $415[2];
      y1 = $415[3];
      name = $414[1];
      if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
        return name;
      }
    }
    return $get($get(CITIES, cid), "name");
  };
  $M.district = district;
  make_city = (world, cid, flags) => {
    let spec, rng, W, H, looks, east, look_at, g, street, y, x, skip, used, i, j, r, tile, area, kind, v, ground, cells, name, lx, ly, label, desc, sid, bi, bj, half, look, rings, doorsteps, n, x0, y0, x1, y1, w, h, door, _, fx, fy, dest, west_look, east_look, edge, mid, ring;
    spec = $get(CITIES, cid);
    rng = random.Random(("city-1965:" + cid));
    { const $416 = CITY_W, $417 = CITY_H;
      W = $416;
      H = $417;
    }
    looks = $get(spec, "looks");
    east = spec.get("east_x");
    look_at = (x, y = 0) => {
      let pick;
      pick = random.Random($fmt("%s:%d:%d", [cid, Math.floor(x / 3), Math.floor(y / 2)]));
      if (((east != null) && $ge(x, east))) {
        return pick.choice($get(spec, "east_looks"));
      }
      return pick.choice(looks);
    };
    g = (() => {
      const $r = [];
      let y;
      for (let $419 = 0, $419e = H; $419 < $419e; $419 += 1) {
        y = $419;
        $r.push((() => {
          const $r = [];
          let x;
          for (let $421 = 0, $421e = W; $421 < $421e; $421 += 1) {
            x = $421;
            $r.push(look_at(x, y));
          }
          return $r;
        })());
      }
      return $r;
    })();
    street = $get(spec, "street");
    for (const $422 of STREET_Y) {
      y = $422;
      for (let $423 = $get(STREET_X, 0), $423e = ($get(STREET_X, -1) + 1); $423 < $423e; $423 += 1) {
        x = $423;
        $set($get(g, y), x, street);
      }
    }
    for (const $424 of STREET_X) {
      x = $424;
      for (let $425 = $get(STREET_Y, 0), $425e = ($get(STREET_Y, -1) + 1); $425 < $425e; $425 += 1) {
        y = $425;
        $set($get(g, y), x, street);
      }
    }
    for (let $426 = 0, $426e = W; $426 < $426e; $426 += 1) {
      x = $426;
      $set($get(g, $get(STREET_Y, 2)), x, street);
    }
    for (let $427 = 0, $427e = H; $427 < $427e; $427 += 1) {
      y = $427;
      $set($get(g, y), $get(STREET_X, 3), street);
    }
    skip = $bits("|", $bits("|", new $S(spec.get("skip", [])), new $S($get(spec, "parks"))), new $S($get(spec, "squares")));
    used = new $S();
    for (let $428 = 0, $428e = 7; $428 < $428e; $428 += 1) {
      i = $428;
      for (let $429 = 0, $429e = 5; $429 < $429e; $429 += 1) {
        j = $429;
        {
          const $430 = block_rect(i, j);
          const $431 = $u($430);
          x0 = $431[0];
          y0 = $431[1];
          x1 = $431[2];
          y1 = $431[3];
        }
        { const $432 = look_at(x0, y0), $433 = look_at(x1, (y1 + 3));
          west_look = $432;
          east_look = $433;
        }
        for (let $434 = y0, $434e = (y1 + 1); $434 < $434e; $434 += 1) {
          y = $434;
          for (let $435 = x0, $435e = (x1 + 1); $435 < $435e; $435 += 1) {
            x = $435;
            ring = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
            $set($get(g, y), x, (($T(ring) || $in([i, j], skip)) ? $get(spec, "ground") : ((x < (x0 + 3)) ? west_look : east_look)));
          }
        }
      }
    }
    for (const $436 of $get(spec, "parks")) {
      const $437 = $u($436);
      i = $437[0];
      j = $437[1];
      {
        const $438 = block_rect(i, j);
        const $439 = $u($438);
        x0 = $439[0];
        y0 = $439[1];
        x1 = $439[2];
        y1 = $439[3];
      }
      for (let $440 = y0, $440e = (y1 + 1); $440 < $440e; $440 += 1) {
        y = $440;
        for (let $441 = x0, $441e = (x1 + 1); $441 < $441e; $441 += 1) {
          x = $441;
          edge = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
          mid = ((x === Math.floor($add(x0, x1) / 2)) || (y === Math.floor($add(y0, y1) / 2)));
          $set($get(g, y), x, ($T(mid) ? "path" : (((!$T(edge) && (rng.random() < 0.3)) || ($T(edge) && ($mod($add(x, y), 3) === 0))) ? $get(spec, "tree") : "grass")));
        }
      }
    }
    for (const $442 of $get(spec, "squares")) {
      const $443 = $u($442);
      i = $443[0];
      j = $443[1];
      {
        const $444 = block_rect(i, j);
        const $445 = $u($444);
        x0 = $445[0];
        y0 = $445[1];
        x1 = $445[2];
        y1 = $445[3];
      }
      for (let $446 = y0, $446e = (y1 + 1); $446 < $446e; $446 += 1) {
        y = $446;
        for (let $447 = x0, $447e = (x1 + 1); $447 < $447e; $447 += 1) {
          x = $447;
          $set($get(g, y), x, "square");
        }
      }
    }
    for (const $448 of spec.get("areas", [])) {
      const $449 = $u($448);
      r = $449[0];
      tile = $449[1];
      for (const $450 of rect_cells(r)) {
        const $451 = $u($450);
        x = $451[0];
        y = $451[1];
        $set($get(g, y), x, tile);
      }
    }
    area = $K(Area, null, ["city", ["city", cid], g, $get(spec, "name")], {edge: $get(looks, 0)});
    area.city = cid;
    for (const $452 of $get(spec, "water")) {
      r = $452;
      for (const $453 of rect_cells(r)) {
        const $454 = $u($453);
        x = $454[0];
        y = $454[1];
        $set($get(g, y), x, "water");
      }
    }
    for (const $455 of $get(spec, "bridges")) {
      const $456 = $u($455);
      kind = $456[0];
      v = $456[1];
      cells = ((kind === "cells") ? v : ((kind === "x") ? (() => {
        const $r = [];
        let y;
        for (let $458 = 0, $458e = H; $458 < $458e; $458 += 1) {
          y = $458;
          $r.push([v, y]);
        }
        return $r;
      })() : (() => {
        const $r = [];
        let x;
        for (let $460 = 0, $460e = W; $460 < $460e; $460 += 1) {
          x = $460;
          $r.push([x, v]);
        }
        return $r;
      })()));
      for (const $461 of cells) {
        const $462 = $u($461);
        x = $462[0];
        y = $462[1];
        if (($get($get(g, y), x) === "water")) {
          $set($get(g, y), x, "bridge");
        }
      }
    }
    for (const $463 of spec.get("land", [])) {
      const $464 = $u($463);
      r = $464[0];
      tile = $464[1];
      for (const $465 of rect_cells(r)) {
        const $466 = $u($465);
        x = $466[0];
        y = $466[1];
        $set($get(g, y), x, tile);
      }
    }
    ground = new $S(["pave", "road", "cobble", "square", "grass", "path"]);
    for (let $467 = 0, $467e = H; $467 < $467e; $467 += 1) {
      y = $467;
      for (let $468 = 0, $468e = W; $468 < $468e; $468 += 1) {
        x = $468;
        if (($in($get($get(g, y), x), ground) && (($469) => {
          let dx, dy;
          for (const $470 of $469) {
            const $471 = $u($470);
            dx = $471[0];
            dy = $471[1];
            if (((($472) => (0 <= $472) && ($472 < W))($add(x, dx)) && (($473) => (0 <= $473) && ($473 < H))($add(y, dy)) && ($get($get(g, $add(y, dy)), $add(x, dx)) === "water"))) return true;
          }
          return false;
        })(DIRS))) {
          $set($get(g, y), x, "quay");
        }
      }
    }
    for (const $474 of spec.get("lines", [])) {
      const $475 = $u($474);
      tile = $475[0];
      cells = $475[1];
      for (const $476 of cells) {
        const $477 = $u($476);
        x = $477[0];
        y = $477[1];
        $set($get(g, y), x, tile);
      }
    }
    for (const $478 of spec.get("fixed", [])) {
      const $479 = $u($478);
      tile = $479[0];
      x = $479[1];
      y = $479[2];
      $set($get(g, y), x, tile);
    }
    area.landmark = $d([]);
    for (const $480 of $get(spec, "landmarks")) {
      const $481 = $u($480);
      name = $481[0];
      lx = $481[1];
      ly = $481[2];
      label = $481[3];
      desc = $481[4];
      {
        const $482 = $slice($get(LANDMARKS, name), null, 2);
        const $483 = $u($482);
        w = $483[0];
        h = $483[1];
      }
      for (let $484 = 0, $484e = w; $484 < $484e; $484 += 1) {
        i = $484;
        for (let $485 = 0, $485e = h; $485 < $485e; $485 += 1) {
          j = $485;
          if ($T(area.inside($add(lx, i), $add(ly, j)))) {
            $set($get(g, $add(ly, j)), $add(lx, i), landmark_tile(name, i, j));
            $set(area.landmark, [$add(lx, i), $add(ly, j)], [label, desc]);
            used.add([$add(lx, i), $add(ly, j)]);
          }
        }
      }
      $set(area.labels, [(lx + Math.floor(w / 2)), ($add(ly, h) - 1)], label);
    }
    for (const $486 of $get(spec, "sites").items()) {
      const $487 = $u($486);
      sid = $487[0];
      const $488 = $u($487[1]);
      name = $488[0];
      kind = $488[1];
      const $489 = $u($488[2]);
      bi = $489[0];
      bj = $489[1];
      half = $489[2];
      look = $488[3];
      {
        const $490 = site_rect(bi, bj, half);
        const $491 = $u($490);
        x0 = $491[0];
        y0 = $491[1];
        x1 = $491[2];
        y1 = $491[3];
      }
      for (let $492 = y0, $492e = (y1 + 1); $492 < $492e; $492 += 1) {
        y = $492;
        for (let $493 = x0, $493e = (x1 + 1); $493 < $493e; $493 += 1) {
          x = $493;
          $set($get(g, y), x, look);
          used.add([x, y]);
        }
      }
      door = [Math.floor(($add(x0, x1) + 1) / 2), y1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ((kind === "front") ? ["lead", cid] : ["bld", cid, sid]));
      $set(area.labels, door, name);
    }
    if ($T(spec.get("front_landmark"))) {
      {
        const $494 = $get(spec, "front_landmark");
        const $495 = $u($494);
        _ = $495[0];
        fx = $495[1];
        fy = $495[2];
      }
      $set(area.links, [fx, fy], ["lead", cid]);
      $set(area.labels, [fx, fy], "the Grand Bazaar");
    }
    if ((cid === "berlin")) {
      $set(area.links, CHECKPOINT, ["checkpoint"]);
      $set(area.labels, CHECKPOINT, "Checkpoint Charlie");
    }
    if ((cid === "hongkong")) {
      for (const $496 of FERRY.items()) {
        const $497 = $u($496);
        const $498 = $u($497[0]);
        x = $498[0];
        y = $498[1];
        dest = $497[1];
        $set(area.links, [x, y], ["ferry", dest]);
        $set(area.labels, [x, y], "the Star Ferry pier");
      }
    }
    rings = [];
    for (let $499 = 0, $499e = 7; $499 < $499e; $499 += 1) {
      i = $499;
      for (let $500 = 0, $500e = 5; $500 < $500e; $500 += 1) {
        j = $500;
        {
          const $501 = block_rect(i, j);
          const $502 = $u($501);
          x0 = $502[0];
          y0 = $502[1];
          x1 = $502[2];
          y1 = $502[3];
        }
        if ($eq($get($get(g, y0), x0), $get(spec, "ground"))) {
          $set($get(g, y0), x0, "lamp");
        }
        for (const $503 of rect_cells([x0, y0, x1, y1])) {
          const $504 = $u($503);
          x = $504[0];
          y = $504[1];
          if ((($in(x, [x0, x1]) || $in(y, [y0, y1])) && $eq($get($get(g, y), x), $get(spec, "ground")) && !$in([x, y], used))) {
            $n.append(rings, [x, y]);
          }
        }
      }
    }
    doorsteps = (($505) => {
      const $r = new $S();
      let x, y, dx, dy;
      for (const $506 of $505) {
        const $507 = $u($506);
        x = $507[0];
        y = $507[1];
        for (const $508 of DIRS) {
          const $509 = $u($508);
          dx = $509[0];
          dy = $509[1];
          $r.add([$add(x, dx), $add(y, dy)]);
        }
      }
      return $r;
    })(area.links);
    rings = (($510) => {
      const $r = [];
      let c;
      for (const $511 of $510) {
        c = $511;
        if (!(!$in(c, doorsteps))) continue;
        $r.push(c);
      }
      return $r;
    })(rings);
    rng.shuffle(rings);
    for (const $512 of $get(spec, "decor")) {
      const $513 = $u($512);
      tile = $513[0];
      n = $513[1];
      for (let $514 = 0, $514e = n; $514 < $514e; $514 += 1) {
        _ = $514;
        if ($T(rings)) {
          {
            const $515 = $n.pop(rings);
            const $516 = $u($515);
            x = $516[0];
            y = $516[1];
          }
          $set($get(g, y), x, tile);
          $set(area.decor, [x, y], tile);
        }
      }
    }
    area.start = $or(door_step(area, ["bld", cid, "terminal"]), () => [$get(STREET_X, 3), $get(STREET_Y, 2)]);
    return area;
  };
  $M.make_city = make_city;
  door_step = (area, link) => {
    let pos, l;
    for (const $517 of area.links.items()) {
      const $518 = $u($517);
      pos = $518[0];
      l = $518[1];
      if ($eq(l, link)) {
        return [$get(pos, 0), ($get(pos, 1) + 1)];
      }
    }
    return null;
  };
  $M.door_step = door_step;
  ROOMS = $d(["hq", ["carpet", ["WWWWWWWWWWWWWWWWWWW", "WFFFFFFFWP..D....PW", "W...3...W.....2...W", "W.......WWWW.WWWWWW", "WWWW.WW......1....W", "W.......D....D.P..W", "WWWWW.WWWWW.WWWWWWW", "WKAAK...KW....EE..W", "W..4.....W.5..6...W", "W.T....T.W.CC.....W", "WWWWWWWWWWWWW+WWWWW"], $d(["1", "secretary", "2", "admiral", "3", "registrar", "4", "tinker", "5", "armourer", "6", "doctor"])], "flat", ["carpet", ["WWWWWWWWWWW", "WE...WK...W", "W....W....W", "WW.WWW.T..W", "W.......P.W", "WWWWW+WWWWW"], $d([])], "embassy", ["marble", ["WWWWWWWWWWWWWWW", "WFFFF.W.D.1.X.W", "W.....W.......W", "WWW.WWWWW.WWWWW", "W.............W", "WE.E..3...ACC.W", "W..........2..W", "WWWWWWW+WWWWWWW"], $d(["1", "chief", "2", "armourer", "3", "doctor"])], "hotel", ["carpet", ["WWWWWWWWWWWWWWW", "WE.W.E.W.E.W.EW", "W..W...W...W..W", "WW.WWW.WWW.WW.W", "W.............W", "W...CCCCC..T..W", "W.....1....2..W", "WWWWWWW+WWWWWWW"], $d(["1", "clerk", "2", "guest"])], "terminal", ["tile", ["WWWWWWWWWWWWWWW", "W......1......W", "W..CCCCCCCCC..W", "W.............W", "WP..T..T..T.2PW", "W.............W", "WWWWWWW+WWWWWWW"], $d(["1", "ticket", "2", "traveller"])], "club", ["carpet", ["WWWWWWWWWWWWWWWWW", "WBBBBB..P...P..PW", "W..........2....W", "W.G.3.G...R1R...W", "W...............W", "W.G...G..T.T..4.W", "W...............W", "WP.............PW", "WWWWWWWW+WWWWWWWW"], $d(["1", "croupier", "2", "fatale", "3", "suspect", "4", "patron"])], "bar", ["floor", ["WWWWWWWWWWWWW", "W....1......W", "WBBBBBBBBB..W", "W...........W", "WT.2T..T.3T.W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "barkeep", "2", "local", "3", "informer"])], "tailor", ["floor", ["WWWWWWWWWWW", "WKKKK.KKKKW", "W....1....W", "W.CCCCCCC.W", "W.........W", "WK.......KW", "WWWWW+WWWWW"], $d(["1", "tailor"])], "eastcafe", ["tile", ["WWWWWWWWWWWWW", "W....1......W", "WCCCCCCCCC..W", "W...........W", "WT..T.2T..T.W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "waiter", "2", "stasi"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "F", "files", "S", "shelf", "C", "counter", "B", "bar", "T", "table", "G", "cardtable", "R", "roulette", "D", "desk", "X", "telex", "P", "plant", "K", "rack", "A", "case", "E", "bed", "H", "hatch", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  CLUB_FLOORS = $d(["london", "carpet", "paris", "carpet", "rome", "marble", "berlin", "floor", "moscow", "carpet", "newyork", "floor", "hongkong", "carpet", "istanbul", "carpet", "tokyo", "tatami"]);
  $M.CLUB_FLOORS = CLUB_FLOORS;
  CASINOS = new $S(["london", "paris", "hongkong", "istanbul"]);
  $M.CASINOS = CASINOS;
  GAMES = $d(["london", "chemin de fer", "paris", "baccarat", "rome", "chemin de fer", "berlin", "skat", "moscow", "preference", "newyork", "poker", "hongkong", "mahjong", "istanbul", "baccarat", "tokyo", "hanafuda"]);
  $M.GAMES = GAMES;
  make_interior = (world, cid, sid) => {
    let name, kind, _, floor, rows, cast, g, spots, y, row, area, people, role, x, line, ch, t;
    {
      const $519 = $get($get($get(CITIES, cid), "sites"), sid);
      const $520 = $u($519);
      name = $520[0];
      kind = $520[1];
      _ = $520[2];
      _ = $520[3];
    }
    {
      const $521 = $get(ROOMS, kind);
      const $522 = $u($521);
      floor = $522[0];
      rows = $522[1];
      cast = $522[2];
    }
    if ((kind === "club")) {
      floor = $get(CLUB_FLOORS, cid);
      cast = $dict(cast);
      if ((cid === "london")) {
        $set(cast, "2", "suspect2");
      }
    }
    { const $523 = [], $524 = $d([]);
      g = $523;
      spots = $524;
    }
    { let $525n = 0; for (const $525 of rows) {
      y = $525n++;
      row = $525;
      line = [];
      { let $526n = 0; for (const $526 of row) {
        x = $526n++;
        ch = $526;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else if (((ch === "R") && !$in(cid, CASINOS))) {
          $n.append(line, "table");
        } else if (((ch === "H") && !(((cid === "berlin") && (kind === "club"))))) {
          $n.append(line, floor);
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    if (((cid === "berlin") && (kind === "club"))) {
      $set($get(g, 1), 7, "hatch");
    }
    area = $K(Area, null, ["inside", ["bld", cid, sid], g, name], {edge: null});
    area.site = sid;
    area.kind_of = kind;
    area.city = cid;
    { let $527n = 0; for (const $527 of g) {
      y = $527n++;
      row = $527;
      { let $528n = 0; for (const $528 of row) {
        x = $528n++;
        t = $528;
        if ((t === "exit")) {
          area.start = [x, (y - 1)];
        } else if ((t === "hatch")) {
          $set(area.links, [x, y], ["lead", cid]);
        }
      } }
    } }
    people = $get($get(world, "people"), cid);
    for (const $529 of spots.items()) {
      const $530 = $u($529);
      role = $530[0];
      const $531 = $u($530[1]);
      x = $531[0];
      y = $531[1];
      if (($in(role, people) || $n.startswith(role, "suspect"))) {
        $n.append(area.mobs, make_person(world, cid, role, x, y));
      }
    }
    return area;
  };
  $M.make_interior = make_interior;
  NAMES = $d(["london", [["Alistair", "Basil", "Cedric", "Clive", "Desmond", "Giles", "Hugo", "Jeremy", "Nigel", "Rupert", "Simon", "Trevor", "Colin", "Roger", "Ian", "Peter"], ["Annabel", "Celia", "Daphne", "Fiona", "Gillian", "Harriet", "Imogen", "Jane", "Lucinda", "Penelope", "Philippa", "Rosamund", "Sally", "Sarah", "Veronica", "Wendy"], ["Ashdown", "Barrington", "Carlisle", "Davenport", "Ellsworth", "Fanshawe", "Grimsby", "Hartley", "Huxley", "Kendrick", "Lockwood", "Merriman", "Pembroke", "Quarles", "Rathbone", "Stanhope", "Thursby", "Underwood", "Waverley", "Whitlock"]], "paris", [["Alain", "Bernard", "Claude", "Didier", "Étienne", "François", "Gaston", "Henri", "Jacques", "Jean-Luc", "Marcel", "Philippe", "René", "Serge", "Yves", "Lucien"], ["Amélie", "Brigitte", "Catherine", "Delphine", "Élise", "Françoise", "Geneviève", "Hélène", "Isabelle", "Juliette", "Marianne", "Monique", "Nathalie", "Odile", "Simone", "Sylvie"], ["Arnaud", "Bastien", "Chevalier", "Delacroix", "Duval", "Fabre", "Garnier", "Lambert", "Laval", "Leclerc", "Marchand", "Moreau", "Perrin", "Renard", "Rousseau", "Vidal"]], "rome", [["Alberto", "Bruno", "Carlo", "Dario", "Enzo", "Fabio", "Franco", "Giorgio", "Luca", "Marcello", "Massimo", "Paolo", "Renzo", "Roberto", "Sergio", "Vittorio"], ["Alessandra", "Anna", "Carla", "Claudia", "Elena", "Franca", "Gina", "Giulia", "Laura", "Lucia", "Marisa", "Paola", "Rosa", "Silvana", "Sofia", "Valeria"], ["Bassi", "Bellini", "Conti", "De Luca", "Esposito", "Galli", "Greco", "Lombardi", "Mancini", "Marino", "Moretti", "Ricci", "Romano", "Rossi", "Santoro", "Villa"]], "berlin", [["Dieter", "Ernst", "Franz", "Günter", "Hans", "Heinz", "Helmut", "Jürgen", "Klaus", "Kurt", "Manfred", "Otto", "Rolf", "Uwe", "Werner", "Wolfgang"], ["Anke", "Birgit", "Elke", "Erika", "Gisela", "Greta", "Hannelore", "Ingrid", "Karin", "Liesel", "Monika", "Renate", "Sabine", "Ursula", "Uta", "Waltraud"], ["Bauer", "Becker", "Brandt", "Fischer", "Hartmann", "Hoffmann", "Keller", "Klein", "Krüger", "Lange", "Meyer", "Neumann", "Richter", "Schmidt", "Schröder", "Weber"]], "moscow", [["Aleksei", "Anatoly", "Boris", "Dmitri", "Gennady", "Igor", "Ivan", "Konstantin", "Leonid", "Mikhail", "Nikolai", "Oleg", "Pavel", "Sergei", "Viktor", "Yuri"], ["Anna", "Galina", "Irina", "Katya", "Lyudmila", "Marina", "Nadezhda", "Natalya", "Olga", "Raisa", "Svetlana", "Tamara", "Tatiana", "Valentina", "Vera", "Zoya"], ["Antonov", "Belov", "Volkov", "Golubev", "Ivanov", "Kozlov", "Lebedev", "Morozov", "Novikov", "Orlov", "Petrov", "Smirnov", "Sokolov", "Zaitsev", "Kuznetsov", "Popov"]], "newyork", [["Al", "Bill", "Bob", "Chuck", "Don", "Eddie", "Frank", "Hank", "Jack", "Joe", "Larry", "Lou", "Marty", "Mike", "Ray", "Sal"], ["Betty", "Carol", "Connie", "Dolores", "Donna", "Doris", "Gloria", "Joan", "Judy", "Linda", "Marge", "Nancy", "Peggy", "Rita", "Shirley", "Sue"], ["Abrams", "Brennan", "Caruso", "Delgado", "Feldman", "Gallagher", "Goldberg", "Hoffman", "Kowalski", "Lombardo", "Malone", "McCarthy", "O'Hara", "Novak", "Russo", "Washington"]], "hongkong", [["Tai-man", "Wing-kit", "Kwok-wai", "Chi-keung", "Ka-ming", "Siu-lung", "Man-kit", "Wai-ming"], ["Mei-ling", "Suk-yee", "Wai-han", "Lai-ching", "Siu-wah", "Yuk-lan", "Mei-fung", "Kit-yee"], ["Chan", "Cheung", "Chow", "Ho", "Kwok", "Lam", "Lau", "Lee", "Leung", "Ng", "Tang", "Wong", "Yip"]], "istanbul", [["Ahmet", "Ali", "Burak", "Cem", "Emre", "Hakan", "Hasan", "İsmail", "Kemal", "Mehmet", "Murat", "Mustafa", "Orhan", "Selim", "Tarık", "Yusuf"], ["Ayşe", "Aylin", "Elif", "Emine", "Fatma", "Gül", "Hatice", "Leyla", "Meltem", "Nur", "Selin", "Sevgi", "Şule", "Yasemin", "Zehra", "Zeynep"], ["Akın", "Arslan", "Aydın", "Çelik", "Demir", "Doğan", "Erdem", "Güneş", "Kaya", "Koç", "Korkmaz", "Öztürk", "Polat", "Şahin", "Tekin", "Yıldız"]], "tokyo", [["Hiroshi", "Takeshi", "Kenji", "Akira", "Yoshio", "Masao", "Shigeru", "Tadashi", "Isamu", "Kazuo"], ["Keiko", "Yoko", "Michiko", "Sachiko", "Kazuko", "Hiroko", "Emiko", "Naomi", "Fumiko", "Reiko"], ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Yamamoto", "Nakamura", "Kobayashi", "Kato", "Yoshida", "Yamada", "Sasaki", "Matsumoto"]]]);
  $M.NAMES = NAMES;
  person_name = (rng, cid, sex) => {
    let male, female, last, first, surname;
    {
      const $532 = $get(NAMES, cid);
      const $533 = $u($532);
      male = $533[0];
      female = $533[1];
      last = $533[2];
    }
    first = rng.choice(((sex === "M") ? male : female));
    surname = rng.choice(last);
    if (((cid === "moscow") && (sex === "F"))) {
      surname = $iadd(surname, "a");
    }
    if ((cid === "hongkong")) {
      return [first, surname, $fmt("%s %s", [surname, first])];
    }
    return [first, surname, $fmt("%s %s", [first, surname])];
  };
  $M.person_name = person_name;
  ROLES = $d(["admiral", ["admiral", "M", "Admiral Sir", "the head of the Service"], "secretary", ["secretary", "F", "Miss", "the Admiral's secretary"], "tinker", ["tinker", "M", "Major", "the head of the Workshop"], "registrar", ["registrar", "F", "Mrs.", "the keeper of the Registry"], "chief", ["chief", null, "", "the Head of Station in {city}"], "doctor", ["doctor", null, "Dr.", "the doctor"], "armourer", ["armourer", "M", "Sgt.", "the armourer"], "clerk", ["clerk", null, "", "the desk clerk"], "guest", [null, null, "", "a hotel guest"], "ticket", ["clerk", null, "", "the ticket clerk"], "traveller", [null, null, "", "a traveller"], "croupier", ["croupier", "M", "", "the croupier"], "patron", [null, null, "", "a regular"], "barkeep", ["barkeep", null, "", "the barkeeper"], "local", [null, null, "", "a local"], "informer", [null, null, "", "a sharp-eyed regular"], "tailor", ["tailor", null, "", "the tailor"], "waiter", ["barkeep", null, "", "the waiter"], "stasi", ["man", "M", "", "a man reading the Party newspaper"]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["admiral", ["Rupert", "Gaunt"], "secretary", ["Prudence", "Ashby"], "tinker", ["Ambrose", "Tinker"], "registrar", ["Hilda", "Bream"], "armourer", ["Frank", "Mullins"], "doctor", ["Ravi", "Kapoor"]]);
  $M.FIXED_NAMES = FIXED_NAMES;
  CITY_ROLES = $d(["london", ["admiral", "secretary", "tinker", "registrar", "armourer", "doctor", "croupier", "patron", "barkeep", "local", "informer", "tailor", "ticket", "traveller"], "world", ["chief", "doctor", "armourer", "clerk", "guest", "ticket", "traveller", "croupier", "patron", "barkeep", "local", "informer", "tailor"]]);
  $M.CITY_ROLES = CITY_ROLES;
  SHOPS = $d(["admiral", "station", "chief", "station", "doctor", "doctor", "armourer", "armoury", "clerk", "hotel", "ticket", "flights", "croupier", "casino", "barkeep", "bar", "waiter", "bar", "informer", "informer", "stasi", "informer", "tailor", "tailor", "tinker", "workshop"]);
  $M.SHOPS = SHOPS;
  CLOSES = new $S(["tailor"]);
  $M.CLOSES = CLOSES;
  FATALES = $d(["paris", [["Odile", "Sorel", "a model for Parfums Valcour"], ["Lucien", "Sorel", "a model for Parfums Valcour"], "fatale_f", "fatale_m"], "rome", [["Marisa", "Testa", "a starlet at Aurora Film Studios"], ["Marcello", "Testa", "an actor at Aurora Film Studios"], "fatale_f3", "fatale_m"], "berlin", [["Liesel", "Vogel", "the singer at the Kabarett"], ["Jürgen", "Vogel", "the pianist at the Kabarett"], "fatale_f", "fatale_m2"], "moscow", [["Tatiana", "Orlova", "a dancer of the Bolshoi"], ["Konstantin", "Orlov", "a dancer of the Bolshoi"], "fatale_f2", "fatale_m"], "newyork", [["Rita", "Malone", "the singer at Club Midnight Blue"], ["Johnny", "Malone", "the trumpet player at Club Midnight Blue"], "fatale_f2", "fatale_m2"], "hongkong", [["Mei-ling", "Wong", "who sings at the Jade Palace"], ["Ka-ming", "Wong", "who plays piano at the Jade Palace"], "fatale_f3", "fatale_m"], "istanbul", [["Leyla", "Aydın", "a dancer at the Club Lale"], ["Selim", "Aydın", "the bandleader at the Club Lale"], "fatale_f3", "fatale_m2"], "tokyo", [["Kazuko", "Tanaka", "a hostess at the Club Kurenai"], ["Hiroshi", "Tanaka", "the pianist at the Club Kurenai"], "fatale_f", "fatale_m"]]);
  $M.FATALES = FATALES;
  Suspect = namedtuple("Suspect", "name sex tile title tell secret game");
  $M.Suspect = Suspect;
  SUSPECTS = $d(["baron", Suspect("Baron Konstantin von Reiss", "M", "baron", "an Austrian armaments magnate", "a duelling scar on the left cheek", "He sells rifles to both sides of a war in the Yemen. A scoundrel, but a small one.", "baccarat"), "ferrier", Suspect("Madame Solange Ferrier", "F", "ferrier", "a Paris couturière", "a jade cigarette holder", "She copies American designs and sells them back to the Americans as French. It is her only crime.", "chemin de fer"), "kalogeros", Suspect("Aristides Kalogeros", "M", "kalogeros", "a Greek shipping magnate", "a black pearl tie-pin", "Half his ships fly flags they have no right to, to dodge the taxman. That is all.", "poker"), "marchbanks", Suspect("Dr. Hollis Marchbanks", "M", "marchbanks", "a Texan oilman who once built rockets", "a white carnation in the buttonhole", "He is bankrupt, and everyone will know it by Christmas. Hence the high stakes.", "poker"), "malaspina", Suspect("Contessa Livia Malaspina", "F", "malaspina", "an Italian contessa with a racing stable", "a gold ring carved with a scarab", "Her racehorses are doped, and her trainer knows it. A scandal, not a conspiracy.", "baccarat"), "thorne", Suspect("Sir Jasper Thorne-Vance", "M", "thorne", "a British press baron", "a silver-topped ebony cane", "He is about to sell his newspapers to an American, and fears the Commons will hear of it.", "chemin de fer")]);
  $M.SUSPECTS = SUSPECTS;
  make_people = (rng, cid, attracted) => {
    let people, roles, role, tile, sex, honorific, title, short, f, m, ftile, mtile, first, last, full;
    people = $d([]);
    roles = $get(CITY_ROLES, ((cid === "london") ? "london" : "world"));
    if ((cid === "berlin")) {
      roles = $add(roles, ["waiter", "stasi"]);
    }
    for (const $534 of roles) {
      role = $534;
      {
        const $535 = $get(ROLES, role);
        const $536 = $u($535);
        tile = $536[0];
        sex = $536[1];
        honorific = $536[2];
        title = $536[3];
      }
      sex = ($T(sex) ? sex : rng.choice("MF"));
      if (((cid === "london") && $in(role, FIXED_NAMES))) {
        {
          const $537 = $get(FIXED_NAMES, role);
          const $538 = $u($537);
          first = $538[0];
          last = $538[1];
        }
        full = $fmt("%s %s", [first, last]);
      } else {
        {
          const $539 = person_name(rng, cid, sex);
          const $540 = $u($539);
          first = $540[0];
          last = $540[1];
          full = $540[2];
        }
      }
      if ((tile == null)) {
        tile = rng.choice((($541) => {
          const $r = [];
          let t;
          for (const $542 of $541) {
            t = $542;
            if (!($eq($in(t, WOMEN_TILES), (sex === "F")))) continue;
            $r.push(t);
          }
          return $r;
        })(TOWNSFOLK_TILES));
      } else if (((sex === "F") && !$in(tile, WOMEN_TILES))) {
        tile = $d(["chief", "chief_f", "doctor", "nurse", "clerk", "woman3", "barkeep", "woman", "tailor", "woman2"]).get(tile, "woman2");
      }
      if (((role === "doctor") && (cid === "london"))) {
        honorific = "Dr.";
      }
      if (((role === "armourer") && (cid !== "london"))) {
        honorific = "";
      }
      short = ($T(honorific) ? $fmt("%s %s", [$get($n.split(honorific), 0), last]) : first);
      if ((role === "admiral")) {
        short = "the Admiral";
      }
      $set(people, role, $d(["first", first, "last", last, "sex", sex, "tile", tile, "name", ($T(honorific) ? $fmt("%s %s", [honorific, full]) : full), "short", short, "title", $format(title, [], $d(["city", $get($get(CITIES, cid), "name")]))]));
    }
    if ($in(cid, FATALES)) {
      {
        const $543 = $get(FATALES, cid);
        const $544 = $u($543);
        f = $544[0];
        m = $544[1];
        ftile = $544[2];
        mtile = $544[3];
      }
      {
        const $545 = ((attracted === "F") ? f : m);
        const $546 = $u($545);
        first = $546[0];
        last = $546[1];
        title = $546[2];
      }
      if ((cid === "hongkong")) {
        full = $fmt("%s %s", [last, first]);
      } else {
        full = $fmt("%s %s", [first, last]);
      }
      $set(people, "fatale", $d(["first", first, "last", last, "sex", attracted, "tile", ((attracted === "F") ? ftile : mtile), "name", full, "short", first, "title", title]));
    }
    return people;
  };
  $M.make_people = make_people;
  make_person = (world, cid, role, x, y) => {
    let who, m, sid, s;
    if ($n.startswith(role, "suspect")) {
      sid = ((role === "suspect") ? $get(world, "suspects").get(cid) : $get($get(world, "london_suspects"), 1));
      if (((cid === "london") && (role === "suspect"))) {
        sid = $get($get(world, "london_suspects"), 0);
      }
      s = $get(SUSPECTS, sid);
      m = Mob(s.tile, s.name, x, y);
      m.role = "suspect";
      m.suspect = sid;
      m.title = s.title;
      m.city = cid;
      {
        const $547 = suspect_talk(world, sid);
        const $548 = $u($547);
        m.talk = $548[0];
        m.greet = $548[1];
      }
      return m;
    }
    who = $get($get($get(world, "people"), cid), role);
    m = Mob($get(who, "tile"), $get(who, "name"), x, y);
    m.role = role;
    m.city = cid;
    m.title = $get(who, "title");
    m.shop = SHOPS.get(role);
    m.known = ((cid === "london") && $in(role, FIXED_NAMES));
    {
      const $549 = role_talk(world, cid, role);
      const $550 = $u($549);
      m.talk = $550[0];
      m.greet = $550[1];
    }
    return m;
  };
  $M.make_person = make_person;
  fill = (text, world, cid = null) => {
    let names, c, ch, lair, r, v;
    names = $d([]);
    for (const $551 of ["london", cid]) {
      c = $551;
      if (($T(c) && $in(c, $get(world, "people")))) {
        for (const $552 of $get($get(world, "people"), c).items()) {
          const $553 = $u($552);
          r = $553[0];
          v = $553[1];
          $set(names, r, $get(v, "short"));
          $set(names, (r + "_full"), $get(v, "name"));
        }
      }
    }
    if ($in(cid, CITIES)) {
      $set(names, "city", $get($get(CITIES, cid), "name"));
      $set(names, "front", front_name(cid));
    }
    ch = $get(SUSPECTS, $get(world, "chairman"));
    lair = $get(LAIRS, $get(world, "lair"));
    names.update($d(["chairman", ch.name, "tell", ch.tell, "lair", lair.name, "region", lair.region, "where", lair.where]));
    return $format(text, [], names);
  };
  $M.fill = fill;
  front_name = (cid) => {
    let s;
    if ((cid === "istanbul")) {
      return "Haldun's carpet shop in the Grand Bazaar";
    }
    s = $get($get(CITIES, cid), "sites").get("front");
    return ($T(s) ? $get(s, 0) : "");
  };
  $M.front_name = front_name;
  GREETINGS = ["Hello.", "Good day.", "Yes?", "Hm? Oh, hello.", "Can I help you?", "Lovely weather. Isn't it?"];
  $M.GREETINGS = GREETINGS;
  BYES = ["Goodbye.", "Take care.", "Mind how you go.", "Ciao.", "So long.", "Be careful out there."];
  $M.BYES = BYES;
  HEALTH = ["Well enough, thank you.", "Can't complain.", "Tired. This city never sleeps.", "Better for seeing you."];
  $M.HEALTH = HEALTH;
  TOPICS = $d(["orcu", "ORCUS? Is that a band? A soap powder? Never heard of it.", "hesp", "HESPERUS? The papers say it's a rocket. Something to do with satellites. Over my head, literally.", "chai", "Chairman of what? I don't follow.", "film", "Microfilm? Like in the spy pictures? You've been watching too much television.", "rese", "There are FILES at your embassy, I suppose. Or a library.", "lond", "London? Swinging, they say. Carnaby Street, miniskirts, pop music.", "hote", "There's a good hotel in town. Ask anyone."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["admiral", ["Sit down. You'll want to hear this.", $d(["job", "I run the Service, and I sign for its float: ask to BUY if you're short. You'll find the rest of us downstairs: Tinker in the Workshop, Mrs. Bream in the Registry, Sergeant Mullins in the armoury and Dr. Kapoor in the sickbay.", "orcu", "The Organisation for Revenge, Coercion, Usurpation and Subversion. Criminals, traitors and fanatics, run like a company by a CHAIRMAN no one has ever seen.", "hesp", "HESPERUS is our new orbital rocket: one launch, one satellite, and both sides' early warning goes blind. Whoever fires it, East and West will each think the other did.", "chai", "The Chairman of ORCUS. Someone rich, respectable and invisible. Someone in the papers, most likely, smiling.", "film", "ORCUS keeps its plans on microfilm and cuts them into strips, one to each cell chief. Bring me the STRIPS, or give them to any of our stations.", "stri", "Four strips, four cells. Together they'll show us the base, the Chairman and the abort sequence.", "help", "Go where the money goes. Our stations abroad will help you; Tinker will equip you; Mrs. Bream's Registry knows everything that's ever been written down.", "news", "Everything's news this week. Read the papers, and read between the lines."])], "secretary", ["Good morning. He's waiting for you. He's been waiting since seven.", $d(["job", "I keep the Admiral's diary, his temper and his secrets. Mostly in that order.", "news", "The Workshop's been working all night. Tinker's got something for you, and he's been unbearable about it.", "dinn", "Dinner? When you get back. You always say that.", "admi", "He's through there. Don't let him see you smile; he thinks it means you're not taking it seriously."])], "tinker", ["Ah. Do try not to break anything this time.", $d(["job", "I run the Workshop: gadgets, tricks and the occasional miracle. Ask to BUY and I'll issue you what I can.", "gadg", "Every gadget comes back, or I hear about it. Use them with G. Some work all by themselves.", "news", "I've a fountain pen that fires sleeping darts and a lighter that's a radio. I'll send them out as you earn them: one for every strip of microfilm."])], "registrar", ["The Registry. Sign the book, and don't smoke.", $d(["job", "I keep the files: every name, every company, every scandal since 1909. Walk into the cabinets and tell me what you're looking for.", "file", "Any word you've heard, in capitals. The Registry is the best in the world; the stations abroad have scraps.", "news", "Somebody's been asking for the HESPERUS file. Somebody with clearance. I've told the Admiral."])], "chief", ["Hello. London said you'd come.", $d(["job", "I run the station here: the Service's eyes and ears in {city}. I can DRAW on the station's float for you; the armourer has ammunition and the doctor patches people up. The FILES are next door.", "file", "Walk into the filing cabinets and tell the clerk what you're after: any word you've heard in capitals.", "film", "Any strip of microfilm you find, give it to me. It goes to London tonight in the diplomatic bag.", "stri", "Bring me the strips. I'll see they reach the Admiral.", "draw", "Ask to BUY and I'll sign for it. Within reason.", "chai", "The Chairman of ORCUS? Nobody's ever seen the face.", "hesp", "If HESPERUS goes up, both sides go blind, and each thinks the other did it. We have until midnight on Sunday.", "help", "Find the ORCUS cell here. Talk to people, look things up, go where the money goes."])], "doctor", ["Sit down. Where does it hurt?", $d(["job", "I'm the doctor here. I can TREAT a wound, or keep you in the sickbay overnight. Ask to BUY.", "news", "Three gunshot wounds this month, all 'shaving accidents'."])], "armourer", ["Morning. Mind the bench; it's loaded.", $d(["job", "I keep the armoury: ammunition, first aid kits, and a few pieces for people who've lost theirs. Ask to BUY.", "news", "Somebody's buying up nine-millimetre all over town. Not us."])], "clerk", ["Welcome. How may we help?", $d(["job", "I keep the desk. A ROOM is £8 a night, and I can arrange a CAR for the day. Ask to BUY.", "room", "Up the stairs; walk into the bed when you want to sleep.", "car", "A fast car with a full tank, £12 for the day. Handy if someone follows you.", "news", "A gentleman in 312 asked if anyone had asked about him. Nobody had, until now."])], "ticket", ["Where can we fly you?", $d(["job", "I sell tickets: anywhere in the world, if you have the money and the time. Ask to BUY.", "news", "Every flight to everywhere is full this week. Except the ones that aren't."])], "croupier", ["Messieurs, mesdames, faites vos jeux.", $d(["job", "I run the tables. Ask to BUY into a game: the stakes are on the card.", "news", "The high table is busy tonight. Very busy, very rich."])], "barkeep", ["What'll it be?", $d(["job", "I pour drinks. BUY one and sit as long as you like."])], "informer", ["Psst. Over here.", $d(["job", "I hear things. For a fiver I might remember one. Ask to BUY.", "news", "News costs money, friend."])], "tailor", ["Good day. Something for the evening?", $d(["job", "I dress people for occasions: dinner jackets, evening gowns, and disguises for occasions you'd rather not attend as yourself. Ask to BUY.", "news", "Everyone wants a dinner jacket this week. The casinos are full of very rich people."])], "waiter", ["We have no coffee. We have ersatz coffee.", $d(["job", "I am a waiter. The state employs me to bring you things slowly. BUY something.", "news", "There is no news. It is all in the paper."])], "stasi", ["...", $d(["job", "I read the paper. All of it. Twice.", "news", "For West marks, I might remember who comes and goes at SPREE-OPTIK. BUY a word."])], "fatale", ["Good evening.", $d(["job", "I'm just passing the time."])], "guest", ["Hello!", $d(["job", "I'm here on business. Or pleasure. I haven't decided."])], "traveller", ["Excuse me, is this the queue?", $d(["job", "I'm waiting for a plane. I've been waiting since lunch."])], "patron", ["Evening.", $d(["job", "I come here most nights. Don't tell my wife."])], "local", ["Hello.", $d(["job", "I live round the corner."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  CITY_TEXT = $d(["london", $d(["talk", $d(["barkeep", ["Evening, guv. Usual?", $d(["news", "Fella from the Ministry was in here last night crying into his bitter about a ROCKET. HESPERUS, he said, and then he went white and left."])], "local", ["Lovely day for it.", $d(["news", "Two men in black were watching your door in Chelsea this morning. Thought you'd want to know."])], "croupier", ["Good evening. Chemin de fer at the long table.", $d(["news", "The international set are all in town before they fly off to their yachts. Two of them are here tonight."])]]), "rumours", ["They say there's a NATO rocket gone missing. HESPERUS or something. It was in the papers.", "Never mind the papers. The Stock Exchange is jumpy, and gold's up. Somebody knows something.", "Fella in the pub reckons there's a club for millionaires who want to rule the world. ORCUS, he called it, and then he laughed, a bit too loud."], "jobs", [["bus conductor", "Fares, please! Oh, sorry. Habit."], ["City gent", "I'm in insurance. Marine insurance."], ["model", "I model for the magazines. Very mod."], ["student", "I'm at the LSE. We're going to change everything."], ["flower seller", "Carnations, a shilling. For your buttonhole?"]], "chase", ["Round Piccadilly Circus, under the neon, past Eros.", "Down the Embankment, the Thames racing alongside.", "Through Mayfair's mews, mirrors folding against walls.", "Across Westminster Bridge with Big Ben striking."]]), "paris", $d(["talk", $d(["chief", ["Ah, bonjour. London said you'd come. Café? No? To business, then.", $d(["news", "ORCUS money has been moving through a perfumer: VALCOUR. Four hundred thousand francs last month, for scent nobody buys.", "orcu", "ORCUS has a cell in Paris, hiding behind a business. Follow the money: VALCOUR."])], "barkeep", ["Bonjour. Un café? Un pastis?", $d(["news", "The cataphiles, the students who go down into the CATACOMBS, say someone has put new iron gates under Saint-Germain. With guards.", "cata", "Six million Parisians in the bones down there. And now, it seems, a few live ones."])], "fatale", ["Bonsoir. You have the look of someone who is not here for the perfume.", $d(["job", "I model for Parfums VALCOUR. I wear the scent; they pay me; I ask no questions.", "news", "Monsieur Valcour has a new partner. He wears lilac and smells of almonds. The PERFUMER, they call him. I do not like him.", "perf", "He makes scents that are not for wearing."])]]), "rumours", ["The cataphiles say there are new gates in the CATACOMBS, under the Left Bank.", "Parfums VALCOUR on the Boulevard Saint-Germain? Nobody ever goes in. Nobody ever comes out.", "A friend at the Sûreté says there's a PERFUMER who kills with scent. Ridiculous, no?"], "research", $d(["VALCOUR", ["Parfums Valcour, Boulevard Saint-Germain, on the Left Bank: founded 1921, bought in 1963 by a Swiss holding company that does not exist. A survey of 1890 says its cellars open into the CATACOMBS.", "paris_known"], "CATACOMBS", ["The ossuaries under the Left Bank: two hundred miles of tunnel and six million dead. A new iron gate was reported last month beneath a perfumer's shop in Saint-Germain.", "paris_known"], "PERFUMER", ["Interpol: a chemist struck off in Lyon for poisoning a rival, now called the Perfumer. He kills with aerosols; an agent who keeps moving gives him a harder target.", "bonus:paris"]]), "clue", "ORCUS's Paris cell works from the cellars of Parfums Valcour, a perfumer's on the Left Bank, which open into the catacombs.", "key", "a Valcour cellar key", "entry", "Parfums Valcour: crystal bottles behind glass, and at the back a door marked PRIVÉ, locked.", "closed", "Parfums Valcour, a perfumer's. Expensive, and closed for stocktaking.", "lore", ["A chemist's notebook: 'Formula 9 kills in four minutes and smells of violets. Monsieur is pleased.'", "A shipping docket: 'Crates, six, to the Chairman, via Marseille. Perishable.'"], "headline", ["EXPLOSION IN A LEFT BANK PERFUMERY", "Firemen called to Parfums Valcour found the cellars full of smoke that smelled of violets. The owner has gone abroad."], "chase", ["You swing round the Arc de Triomphe, twelve lanes deep, a bus between you and them.", "Down the Champs-Élysées, a gendarme's whistle behind you.", "Across the Pont Neuf, a flower cart going over in a spray of carnations.", "Through the narrow streets of the Marais, mirrors scraping walls."], "trap", "You come to in a sealed ossuary, chained to a pillar of skulls. A hiss: the Perfumer's gas, the colour of violets, rising from the floor.", "cable", "LONDON TO PARIS STATION: SUGGEST LOOK INTO PERFUMERS STOP NAME VALCOUR RECURS STOP", "jobs", [["student", "I study at the Sorbonne. Philosophy. It is all absurd."], ["artist", "I paint the Seine. Every day it is different."], ["waiter", "I am a waiter. You are in my way."], ["flower seller", "Des fleurs? For someone special?"]], "arrive", "Orly, then the coach into the Invalides. A customs man glances at your passport and waves you through."]), "rome", $d(["talk", $d(["chief", ["Benvenuto. Close the door; the cleaners are Communists.", $d(["news", "ORCUS has paid for three sword-and-sandal pictures at AURORA Film Studios that no cinema has ever shown.", "orcu", "A film studio is a fine place to hide things: trucks come and go and everything is fake. AURORA."])], "barkeep", ["Prego, sit, eat. You're too thin.", $d(["news", "The extras who eat here say there's a GLADIATOR at Aurora who doesn't pull his blows. Two of them are in hospital.", "glad", "A big Bulgarian, they say. Real trident, real net. Not acting."])], "fatale", ["Ciao. You don't look like a producer. Producers are fatter.", $d(["job", "I'm in pictures at AURORA. Three films, and they never finish any of them.", "news", "On Stage Five nobody films anything, but there are guards. And a STAGE door that goes down, not out."])]]), "rumours", ["They're making another sword-and-sandal picture out at AURORA. They're always making one; nobody ever sees them.", "My cousin was an extra at Aurora. A GLADIATOR broke his arm. For real!", "Something under Stage Five at Aurora, they say. A STAGE door that goes down into the old Roman cellars."], "research", $d(["AURORA", ["Aurora Film Studios, out past the Colosseum: forty sword-and-sandal pictures since 1958, built over a Roman villa whose cellars were never excavated. Stage Five stands right on them.", "rome_known"], "STAGE", ["An insurance claim of 1964: Stage Five at Aurora, flooded from the Roman cellars below it.", "rome_known"], "GLADIATOR", ["Stoyan Gerov, wrestler and stuntman, deported from Marseille after a man died in a 'staged' fight. Uses a net: stay out of reach.", "bonus:rome"]]), "clue", "ORCUS's Rome cell works from beneath Stage Five at Aurora Film Studios, east of the Colosseum.", "key", "an Aurora studio pass", "entry", "Aurora Film Studios: a gate, a sleepy guard, and beyond him Stage Five, its doors chained.", "closed", "Aurora Film Studios. A sign: CLOSED SET. NO VISITORS.", "lore", ["A call sheet for a film called 'The Fall of the Empire'. Under CAST, one name only: HESPERUS.", "A ledger: lire paid to the Gladiator for 'extras, disposed of'."], "headline", ["FIRE ON A FILM SET AT AURORA", "A fire on Stage Five has uncovered Roman cellars full of modern machinery. The producer could not be reached."], "chase", ["Down the Spanish Steps, which no sane person drives down.", "Round the Colosseum against the traffic, a coach of nuns cheering.", "Through Trastevere, washing lines snapping across the windscreen.", "Across the Tiber on the Ponte Sisto, scattering pigeons."], "trap", "You wake in the pit of a buried amphitheatre. Above, the Gladiator raises his trident; at the far end a grille lifts, and a lion pads out, very hungry.", "cable", "LONDON TO ROME STATION: ORCUS FUNDS TRACED TO FILM PRODUCTION STOP STUDIO AURORA STOP", "jobs", [["photographer", "Paparazzo. I chase the stars on the Via Veneto."], ["priest", "I work for the Vatican. In a small way."], ["ice-cream seller", "Gelato! Pistachio, the best in Rome."], ["starlet", "I'm going to be in pictures. Soon."]], "arrive", "Fiumicino, and a taxi driver who sings all the way into Termini."]), "berlin", $d(["talk", $d(["chief", ["Come in, quickly. Half the waiters in this city work for somebody.", $d(["news", "Our people in the East say an optics works, SPREE-OPTIK, ships lenses nobody orders to buyers nobody has met. It's just over the Wall.", "orcu", "ORCUS likes Berlin: two police forces, four armies and a wall to hide behind. Look East. You'll want PAPERS to cross at Checkpoint Charlie; I can get you some.", "pape", "Forged papers: a West German businessman in optical instruments. Ask to BUY."])], "barkeep", ["Na? Ein Bier?", $d(["news", "Students dig TUNNELS under the Wall to get people out. One came up last month in the wrong cellar, and nobody came out of it.", "tunn", "Ask the singer at the Kabarett. Her brother dug one. He doesn't dig any more."])], "fatale", ["Willkommen. Sit; the next song is a sad one.", $d(["job", "I perform at the Kabarett. Old songs, sad songs. The best kind.", "news", "My brother dug a TUNNEL from the cellar here into the East. ORCUS found it. Now they use it, and my brother is gone.", "tunn", "The hatch is behind the bar. Locked. They come through it at night."])]]), "rumours", ["An optics works over in the East, SPREE-OPTIK, runs all night. In the East nothing runs all night.", "There's a TUNNEL under the Wall that the Vopos never found. Someone else did.", "You'll need papers to go through Checkpoint CHARLIE, or a very good face."], "research", $d(["SPREE-OPTIK", ["VEB Spree-Optik, Karl-Marx-Allee, East Berlin: a people's optics works exporting 'precision lenses' to a Swiss company that also owns a perfumer in Paris. Its cellars connect to a TUNNEL under the Wall.", "berlin_known"], "TUNNEL", ["Of thirty-one tunnels dug under the Wall since 1961, one, from the cellar of the Kabarett Silberspiegel, was never discovered by the East. Someone is using it.", "berlin_known"], "CHARLIE", ["Checkpoint Charlie, Friedrichstraße: the crossing for foreigners. Papers are checked twice; a good forgery, or a good disguise, gets you through.", null]]), "clue", "ORCUS's Berlin cell works from VEB Spree-Optik in East Berlin, joined to the West by a tunnel from the cellar of the Kabarett Silberspiegel.", "key", "the tunnel key", "entry", "A locked door, and beyond it the dark of a tunnel.", "closed", "A works in the East. A sign: ACHIEVE THE PLAN!", "lore", ["A Stasi report, unread: 'The Western group in the tunnel are not ours. Do not interfere. Orders from above.'", "A crate of lenses ground for something that will look down at the Earth from very high up."], "headline", ["SHOTS UNDER THE WALL", "Shots were heard last night under Checkpoint Charlie. The East says it was a burst water main."], "chase", ["Down the Kurfürstendamm, past the hollow tooth of the Memorial Church.", "Round the Victory Column, the golden angel watching.", "Along the Wall, searchlights sweeping your windscreen.", "Through the Tiergarten on the bridle paths, a riding school scattering."], "trap", "You wake in a flooded tunnel under the Wall, tied to a pipe. The water is rising, and somewhere above, Fräulein Klinge is whistling.", "cable", "LONDON TO BERLIN: ORCUS LENS ORDERS TRACED TO EAST BERLIN WORKS SPREE-OPTIK STOP", "jobs", [["soldier", "American Army. I'm counting the days."], ["student", "Free University. We argue about Marx all night."], ["pensioner", "I remember when there was no wall. I remember when there was no city."], ["musician", "I play jazz in the cellars. Very cool."]], "arrive", "Tempelhof, the plane coming in between apartment blocks. A military policeman checks your passport twice."]), "moscow", $d(["talk", $d(["chief", ["Hello. Assume the room is listening; it usually is.", $d(["news", "ORCUS has a man in the stockrooms of GUM, the department store on Red Square. Its basements go down a long way.", "orcu", "In Moscow? Yes. The KGB doesn't know, or knows and finds it useful. GUM.", "metr", "The METRO? Beautiful. And there are lines the public never sees."])], "barkeep", ["Pivo?", $d(["news", "My cousin drives a train on the METRO. There are tunnels, he says, that go from GUM's cellars to places on no map."])], "fatale", ["You are from the West. I can tell by your shoes.", $d(["job", "I dance at the Bolshoi. Tonight a swan; tomorrow also.", "news", "A man with GUM's stock lists comes to my dressing room and asks me to carry letters. I do not ask what is in them."])]]), "rumours", ["There's a new delivery at GUM every night, and the shelves are as empty as ever.", "My cousin says there's a second METRO. Under the first. For the Party.", "A wrestler from Irkutsk, the BEAR they call him, works nights in the GUM stockrooms. Strange job for a wrestler."], "research", $d(["GUM", ["GUM, the State Department Store, Red Square: three glass-roofed arcades. Its basements were dug in 1893 and deepened in the 1950s, into a branch of the secret METRO.", "moscow_known"], "METRO", ["Metro-2: a secret line for the Party, running beside the public Metro. One branch starts under GUM.", "moscow_known"], "BEAR", ["'The Bear', a wrestler from Irkutsk, broke a man's back in Vladivostok for a bet. Slow, but if he holds you, he does not let go.", "bonus:moscow"]]), "clue", "ORCUS's Moscow cell works from the stockrooms of GUM on Red Square, which go down into a secret Metro line.", "key", "a GUM stockroom pass", "entry", "GUM: the arcades, the fountain, and a staff door to the stockrooms, locked.", "closed", "GUM, the State Department Store. Queues for shoes; nothing else to see.", "lore", ["A KGB file, copied: 'ORCUS is useful to us. Let it be.' Underneath, in another hand: 'Not any more.'", "A timetable for a line that does not exist, ending at 'Platform Zero'."], "headline", ["DELAY ON THE MOSCOW METRO", "Tass reports a minor delay on the Moscow Metro last night. There was no delay, Tass adds."], "chase", ["Down Gorky Street, a policeman in a white coat waving his baton.", "Round Red Square, past the onion domes of St Basil's.", "Along the Moskva embankment, ice on the cobbles.", "Down a vast empty boulevard with no traffic at all, which is somehow worse."], "trap", "You wake tied to the sleepers of a tunnel nobody uses. Far off, a headlight, and a train that does not slow down.", "cable", "LONDON TO MOSCOW: ORCUS COURIER SEEN AT GUM STOCKROOMS STOP", "jobs", [["engineer", "I build tractors. For the Plan."], ["babushka", "In my day, young people wore hats."], ["student", "I study at the university. Physics."], ["cosmonaut's cousin", "My cousin has been to space. He says it is very quiet."]], "arrive", "Sheremetyevo: an hour in a customs hall under a portrait of Lenin, and a very thorough search of your luggage."]), "newyork", $d(["talk", $d(["chief", ["Hi. Sorry, habit. Good afternoon. Sit down.", $d(["news", "HALBERD Industries bought a rocket contractor last spring. Their tower on Park Avenue has six floors below the street. The plans say three.", "orcu", "ORCUS's American money washes through HALBERD. The FBI says it's a CIA matter; the CIA says it's ours."])], "barkeep", ["What'll it be, Mac?", $d(["news", "Union electrician drinks here. Says Halberd Tower's BASEMENT draws more juice than half of Brooklyn."])], "fatale", ["Hi, stranger. You're too well dressed for this joint.", $d(["job", "I play at Club Midnight Blue. Three sets a night, and the band's sharp.", "news", "There's a man comes in who wears a silk scarf in summer. Mr. SILK. He runs things at HALBERD. He scares the band."])]]), "rumours", ["HALBERD Tower on Park Avenue? My brother-in-law poured the concrete. He says it goes down further than it goes up.", "Something in that BASEMENT at Halberd hums all night.", "There's a guy, Mr. SILK, who works for Halberd. You don't want to meet him."], "research", $d(["HALBERD", ["Halberd Industries, Park Avenue: radio, rockets and refrigerators, owned through Liechtenstein. Its tower has a private freight elevator to a BASEMENT that is not on the plans.", "newyork_known"], "BASEMENT", ["The power company: Halberd Tower's sub-basements draw eleven megawatts at night.", "newyork_known"], "SILK", ["Interpol: 'Mr. Silk', strangler, ten deaths from Marseille to Montreal. Comes up behind you.", "bonus:newyork"]]), "clue", "ORCUS's New York cell works from the sub-basements of Halberd Tower on Park Avenue.", "key", "a Halberd security badge", "entry", "Halberd Tower: a marble lobby, a doorman, and a freight elevator marked AUTHORIZED PERSONNEL.", "closed", "Halberd Tower. Forty storeys of glass and a doorman who doesn't like your face.", "lore", ["A purchase order for gyroscopes, signed by a man who died in 1963.", "A memo: 'The Chairman will watch the launch from the base. Have the champagne cold.'"], "headline", ["BLACKOUT ON PARK AVENUE", "Power failed in a Park Avenue skyscraper after 'an electrical fault' in its basement. Halberd Industries declines to comment."], "chase", ["Down Fifth Avenue against the lights, cab horns following you.", "Through the Park on the transverse road, under the stone bridges.", "Under the El at full tilt, sparks raining down.", "Across Times Square, every billboard flashing at you."], "trap", "You wake on the roof of an elevator car, tied to the cable. Mr. Silk waves from the landing and cuts the brake line. Forty floors.", "cable", "LONDON TO NEW YORK: HESPERUS GYROSCOPES ORDERED THROUGH HALBERD INDUSTRIES STOP", "jobs", [["cabbie", "I drive a hack. Twenty years. Seen it all."], ["ad man", "Madison Avenue. I sell dreams, mostly cigarettes."], ["beat poet", "I read in the Village. Man."], ["hot-dog vendor", "Mustard? Kraut? Both?"]], "arrive", "Idlewild, Kennedy Airport now. A customs officer chewing gum asks if you have any fruit."]), "hongkong", $d(["talk", $d(["chief", ["Ah, London's finest. Gin? It's always gin o'clock east of Suez.", $d(["news", "A trading house, GOLDEN LOTUS, has been buying American transistors through Macau, paying in gold.", "orcu", "ORCUS here works through the triads, or the triads through ORCUS. Either way: GOLDEN LOTUS, and a man called the ABACUS."])], "barkeep", ["Drink? Very cold beer.", $d(["news", "The ABACUS runs Wan Chai. Nobody owes him money for long.", "abac", "Always clicking his beads. Counts the seconds before a man falls down."])], "fatale", ["Good evening. The harbour is beautiful tonight, yes?", $d(["job", "I perform at the Jade Palace. Cantonese opera for the old men, jazz for the young ones.", "news", "The Abacus keeps a GODOWN in Wan Chai, a LOTUS painted on the door. At night trucks come with no lights."])]]), "rumours", ["GOLDEN LOTUS Trading pays its coolies in gold. Nobody pays coolies in gold.", "There's a GODOWN in Wan Chai with more guards than the Bank.", "Don't cross the ABACUS. He counts."], "research", $d(["LOTUS", ["Golden Lotus Trading, Wan Chai: a godown on the waterfront, rent paid in gold. Tunnels dug under it during the Occupation were never filled in.", "hongkong_known"], "GODOWN", ["Harbour Police: a Wan Chai godown with a gold lotus on the door keeps more guards than the Bank.", "hongkong_known"], "ABACUS", ["The Abacus: a triad accountant who became its executioner. Very fast with a cane sword.", "bonus:hongkong"]]), "clue", "ORCUS's Hong Kong cell works from the Golden Lotus godown in Wan Chai, on the Island, over wartime tunnels.", "key", "a godown key on a jade fob", "entry", "The Golden Lotus godown: a padlocked shutter with a gold lotus painted on it.", "closed", "A godown, a warehouse. Shuttered. Smells of tea and diesel.", "lore", ["An abacus, its beads set to a number: the countdown, in seconds.", "A bill of lading: 'Transistors, four thousand. Consignee: the Chairman. Destination: {lair}.'"], "headline", ["WAN CHAI GODOWN BLAZE", "Fire gutted a waterfront warehouse in Wan Chai. Firemen found tunnels beneath it dating from the Occupation."], "chase", ["Up the Peak road, hairpin after hairpin, the harbour lights spinning below.", "Through the night market on Temple Street, a stall of watches flying.", "Along the Wan Chai waterfront, rickshaws scattering.", "Down Queen's Road under the trams, sparks above you."], "trap", "You wake in a sack on the deck of a junk, weighted with chain. The Abacus clicks his beads: 'Thirty seconds, I think.'", "cable", "LONDON TO HONG KONG: TRANSISTORS FOR HESPERUS SHIPPED THROUGH GOLDEN LOTUS TRADING STOP", "jobs", [["rickshaw puller", "Rickshaw? Cheap, very fast!"], ["tailor's tout", "Suit in twenty-four hours, best cloth!"], ["sailor", "Seventh Fleet. On shore leave. Woo!"], ["fortune teller", "Your future? Danger. Then more danger."]], "arrive", "Kai Tak, the plane skimming the rooftops of Kowloon so close you could read the washing."]), "istanbul", $d(["talk", $d(["chief", ["Welcome to Istanbul. Everybody here is a spy, including the cat.", $d(["news", "A carpet dealer in the Grand Bazaar, HALDUN, launders ORCUS money: kilims bought for a thousand, sold for a million.", "orcu", "ORCUS? HALDUN in the Grand Bazaar. And something under the old city: the CISTERN, they say."])], "barkeep", ["Çay? Kahve? Sit, sit.", $d(["news", "Fishermen say the carp swim in the dark under Sultanahmet, in an old CISTERN, and the guards down there are new. And oiled.", "cist", "Built by the Romans. Columns like a forest, under water. Who'd go down there?"])], "fatale", ["Hoş geldiniz. You came for the dancing?", $d(["job", "I perform at the Club Lale. For the tourists, belly dancing; for friends, something better.", "news", "HALDUN the carpet seller has a back room, and his back room has a stair. Down."])]]), "rumours", ["HALDUN in the Grand Bazaar sells a carpet a week and drives a new car. Explain that.", "There's an old CISTERN under the Bazaar. Full of water, columns and, lately, guards.", "The PEHLIVAN, the oil wrestler, works for somebody now. Somebody rich."], "research", $d(["HALDUN", ["Haldun's Carpets, Grand Bazaar: Haldun Bey pays for his kilims in Swiss francs. His back room lies over an old CISTERN.", "istanbul_known"], "CISTERN", ["Byzantine reservoirs under the old city: the Basilica Cistern, and another, unmapped, under the Grand Bazaar.", "istanbul_known"], "PEHLIVAN", ["The Pehlivan: champion oil wrestler of Edirne, three years running, now hired muscle. Fight him from a distance.", "bonus:istanbul"]]), "clue", "ORCUS's Istanbul cell works from Haldun's carpet shop in the Grand Bazaar, over an old cistern.", "key", "a brass key to Haldun's back room", "entry", "Haldun's carpet shop: stacks of kilims, Haldun's nephew asleep, and behind a hanging carpet a locked door.", "closed", "The Grand Bazaar, four thousand shops of it. Nobody bothers you, except to sell you a carpet.", "lore", ["A carpet whose pattern, read as a code, gives a position in {region}.", "Ledger: 'Pehlivan: for oil, 40 lira. For disposal of the British agent, 400.' The British agent is crossed out."], "headline", ["FLOOD IN THE GRAND BAZAAR", "Water rose through the floor of a carpet shop. The owner, Haldun Bey, has gone on pilgrimage."], "chase", ["Across the Galata Bridge, fishermen ducking your wing mirrors.", "Through the Grand Bazaar's alleys, carpets flying.", "Along the Bosphorus shore road, ferries hooting.", "Through the Hippodrome, round the obelisk twice."], "trap", "You wake chained to a column in the cistern, water to your chin and rising, and something brushing past your legs in the dark.", "cable", "LONDON TO ISTANBUL: ORCUS MONEY LAUNDERED THROUGH CARPET DEALER HALDUN GRAND BAZAAR STOP", "jobs", [["simit seller", "Simit! Fresh, with sesame!"], ["fisherman", "I fish off the Galata Bridge. Every day."], ["shoeshine", "Shine? Your shoes are a disgrace."], ["student", "I study at the university. Literature."]], "arrive", "Yeşilköy, then the coach along the sea walls to Sirkeci, gulls following every ferry."]), "tokyo", $d(["talk", $d(["chief", ["Welcome to Tokyo. Shoes off; it's that kind of station.", $d(["news", "The KOGANE pachinko parlours bank more money than the Bank of Tokyo, and their owner just bought a rocket-fuel plant in Osaka.", "orcu", "ORCUS is in Tokyo, under KOGANE. They say there's a DOJO beneath the Ginza parlour."])], "barkeep", ["Irasshai! Beer? Yakitori?", $d(["news", "A DOJO under a pachinko parlour? My nephew trained there. Now he won't say a word about it, even drunk.", "dojo", "They train with steel. The master has a steel hand. KUROGANE, they call him."])], "fatale", ["Irasshaimase. Please, sit. Sake?", $d(["job", "I work at the Club Kurenai. I pour drinks and laugh at jokes in four languages.", "news", "KOGANE's men drink here. They talk about a launch. They think we have no ears."])]]), "rumours", ["The KOGANE parlour on the Ginza never closes, and nobody ever wins.", "Men go down to a DOJO under the Ginza and come back with bruises the shape of a hand. A steel hand.", "KUROGANE? Don't say that name too loud."], "research", $d(["KOGANE", ["Kogane Amusements: fourteen pachinko parlours. The Ginza flagship stands over a wartime air-raid shelter, enlarged in 1962 into a DOJO.", "tokyo_known"], "DOJO", ["Police report: a hidden dojo under the Ginza; three students in hospital with 'steel bruises'.", "tokyo_known"], "KUROGANE", ["Kurogane: a karate master who lost his hand in the war and replaced it with steel. Faster than anyone; don't let him close.", "bonus:tokyo"]]), "clue", "ORCUS's Tokyo cell works from a dojo beneath the Kogane Pachinko Palace on the Ginza.", "key", "a token stamped with a golden crane", "entry", "The Kogane Pachinko Palace: a roar of steel balls, and at the back a lift marked STAFF ONLY, locked.", "closed", "A pachinko parlour, all noise and neon. Nobody looks up.", "lore", ["A training scroll: 'The hand of steel does not tire. Neither shall ORCUS.'", "A fuel manifest from Osaka: 'Liquid oxygen, forty tons, to {lair}.'"], "headline", ["PACHINKO PARLOUR CLOSED BY POLICE", "Police closed a Ginza pachinko parlour after reports of fighting in its basement."], "chase", ["Along the new expressway, built for the Olympics, at twice the limit.", "Through the Ginza, neon smearing across the windscreen.", "Past the Imperial Palace moat, swans taking off.", "Under the tracks at Yurakucho, a train thundering overhead."], "trap", "You wake on the floor of the dojo, bound hand and foot, as the ceiling begins, very slowly, to come down.", "cable", "LONDON TO TOKYO: HESPERUS FUEL ORDERS TRACED TO KOGANE AMUSEMENTS STOP", "jobs", [["salaryman", "I work for a trading company. Very long hours."], ["student", "I study engineering. Japan will build the best cars."], ["bar hostess", "I work in the Ginza. Very expensive."], ["Olympic volunteer", "I helped at the Olympics last year! Still wearing the badge."]], "arrive", "Haneda, the new monorail into the city, and a polite queue for everything."])]);
  $M.CITY_TEXT = CITY_TEXT;
  Lead = namedtuple("Lead", "name theme levels boss monsters loot hazard tier");
  $M.Lead = Lead;
  LEADS = $d(["paris", Lead("the catacombs beneath Parfums Valcour", "bones", 2, "perfumer", ["hood", "gunman", "dog", "gunman"], "crate", "pool", 1), "rome", Lead("the Roman cellars beneath Stage Five", "ruin", 2, "gladiator", ["hood", "gunman", "dog", "heavy"], "crate", "pool", 1), "berlin", Lead("the tunnel under the Wall", "conc", 2, "klinge", ["guard", "gunman", "dog", "hood"], "crate", "pool", 2), "moscow", Lead("the secret Metro beneath GUM", "metro", 2, "bear", ["guard", "hood", "gunman", "heavy"], "crate", "steam", 2), "newyork", Lead("the sub-basements of Halberd Tower", "steel", 2, "silk", ["guard", "gunman", "assassin", "dog"], "safe", "laser", 2), "hongkong", Lead("the tunnels beneath the Golden Lotus godown", "godown", 2, "abacus", ["hood", "gunman", "karateka", "dog"], "crate", "pool", 1), "istanbul", Lead("the cistern beneath the Grand Bazaar", "cistern", 2, "pehlivan", ["hood", "gunman", "heavy", "dog"], "crate", "pool", 1), "tokyo", Lead("the dojo beneath the Kogane Pachinko Palace", "dojo", 2, "kurogane", ["karateka", "gunman", "hood", "karateka"], "crate", "laser", 2)]);
  $M.LEADS = LEADS;
  THEMES = (($554) => {
    const $r = new $D();
    let k;
    for (const $555 of $554) {
      k = $555;
      $r.set(k, [("dwall_" + k), ("dfloor_" + k)]);
    }
    return $r;
  })(["bones", "ruin", "conc", "metro", "steel", "godown", "cistern", "dojo", "rock", "ice", "sub", "rig"]);
  $M.THEMES = THEMES;
  Lair = namedtuple("Lair", "name region theme hazard monsters coords where");
  $M.Lair = Lair;
  LAIRS = $d(["volcano", Lair("Mount Kaldera", "the Aegean", "rock", "lava", ["guard", "gunman", "tech", "dog", "heavy"], [36.4, 25.4], "a dormant volcano in the Aegean, hollowed out"), "alpine", Lair("Schloss Adlerhorst", "the Bernese Alps", "ice", "laser", ["guard", "gunman", "tech", "dog", "assassin"], [46.5, 8.0], "a fortress above the clouds in the Bernese Alps"), "undersea", Lair("Station Thalassa", "the Bahamas", "sub", "pool", ["guard", "frogman", "tech", "shark", "gunman"], [24.5, -77.5], "a base under the sea off the Bahamas"), "rig", Lair("the Kestrel Platform", "the North Sea", "rig", "steam", ["guard", "gunman", "tech", "heavy"], [57.0, 2.0], "an oil platform in the North Sea")]);
  $M.LAIRS = LAIRS;
  LAIR_LEVELS = 3;
  $M.LAIR_LEVELS = LAIR_LEVELS;
  STRIP_CLUES = ["region", "photo", "codes", "lair"];
  $M.STRIP_CLUES = STRIP_CLUES;
  LAIR_LORE = ["A countdown clock, running: the hours until midnight on Sunday.", "A seating plan for the launch party. The Chairman's place is at the head, under a portrait of the Chairman.", "Technician's notes: 'Abort sequence: three stages. If the console is interrupted, start again.'"];
  $M.LAIR_LORE = LAIR_LORE;
  RESEARCH = $d(["ORCUS", [null, "ORCUS: the Organisation for Revenge, Coercion, Usurpation and Subversion. Founded 1952. Run as a company, with cells in the world's great cities and a CHAIRMAN at its head. Has blackmailed two governments and bankrupted a third.", null], "HESPERUS", [null, "HESPERUS: a NATO orbital rocket. Its arming package was stolen on the 28th of September from a courier in Brussels. With it, ORCUS can launch from any pad with the right fuel and guidance.", null], "CHAIRMAN", [null, "The Chairman of ORCUS: never photographed, never named. Believed to be one of the international set: rich, famous, welcome everywhere. Believed to play cards for high stakes, and to win.", null]]);
  $M.RESEARCH = RESEARCH;
  for (const $556 of CITY_TEXT.items()) {
    const $557 = $u($556);
    _cid = $557[0];
    _t = $557[1];
    for (const $558 of _t.get("research", $d([])).items()) {
      const $559 = $u($558);
      _w = $559[0];
      const $560 = $u($559[1]);
      _text = $560[0];
      _effect = $560[1];
      $set(RESEARCH, _w, [_cid, _text, _effect]);
    }
  }
  CLUES = $d(["mission", "The Admiral: ORCUS has the HESPERUS arming package, and will fire at midnight on Sunday the 10th. Find the four strips of microfilm, one held by each ORCUS cell chief, and give them to the Admiral or to any Head of Station.", "region", "The first strip shows a coastline and a grid: the ORCUS base is somewhere in {region}.", "photo", "The second strip is a photograph of the ORCUS board at table. The Chairman's face is in shadow, but the camera caught {tell}.", "codes", "The third strip holds half the abort sequence for the launch. The other half must be on the last strip.", "lair", "The fourth strip completes it: the base is {lair}, {where}. Charter a flight from any air terminal; abort the launch at the console before midnight on Sunday.", "suspect", "Your Sixth Sense says {chairman} lied to you about ORCUS.", "unmasked", "{chairman} is the Chairman of ORCUS."]);
  $M.CLUES = CLUES;
  for (const $561 of CITY_TEXT.items()) {
    const $562 = $u($561);
    _cid = $562[0];
    _t = $562[1];
    if ($in("clue", _t)) {
      $set(CLUES, (_cid + "_known"), $get(_t, "clue"));
    }
  }
  suspect_talk = (world, sid) => {
    let s, talk, greet;
    s = $get(SUSPECTS, sid);
    talk = $d(["job", $fmt1("I am %s. Surely you've read about me.", s.title), "news", "News? I make the news, darling, I don't read it.", "orcu", "ORCUS? I don't believe I know them.", "game", $fmt1("A game? %s, then. A hundred pounds a hand. Ask to PLAY if you dare.", cap(s.game)), "play", "game"]);
    greet = $get($d(["baron", "Ah. Another admirer. Sit, if you must.", "ferrier", "Darling, that suit. Who did that to you?", "kalogeros", "Sit, sit! Have some champagne. I own the vineyard.", "marchbanks", "Howdy. You play cards, partner?", "malaspina", "Mm. You have nice manners. Unusual, these days.", "thorne", "I'm not giving interviews."]), sid);
    return [talk, greet];
  };
  $M.suspect_talk = suspect_talk;
  role_talk = (world, cid, role) => {
    let greet, talk, over, rng;
    {
      const $563 = $get(ROLE_TALK, role);
      const $564 = $u($563);
      greet = $564[0];
      talk = $564[1];
    }
    talk = $dict(talk);
    over = CITY_TEXT.get(cid, $d([])).get("talk", $d([])).get(role);
    if ($T(over)) {
      greet = $or($get(over, 0), () => greet);
      talk.update($get(over, 1));
    }
    if ((role === "guest" || role === "traveller" || role === "patron" || role === "local")) {
      rng = random.Random($fmt("%s:%s:%s", [$get(world, "seed"), cid, role]));
      $set(talk, "news", rng.choice($get($get(CITY_TEXT, cid), "rumours")));
    }
    if ((role === "croupier")) {
      $set(talk, "game", $fmt1("Tonight it's %s. Ask to BUY into the game.", $get(GAMES, cid)));
      $set(talk, "play", $get(talk, "game"));
    }
    if ((role === "fatale")) {
      $set(talk, "dinn", "dinner");
      $set(talk, "danc", "dinner");
      $set(talk, "drin", "dinner");
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  ERRAND_WORDS = ["help", "erra", "favo", "task"];
  $M.ERRAND_WORDS = ERRAND_WORDS;
  PARCELS = ["a sealed envelope", "a box of cigars", "a pair of theatre tickets", "a framed photograph", "a bottle of very old wine", "a small, heavy box"];
  $M.PARCELS = PARCELS;
  ERRAND_GIVERS = ["guest", "traveller", "patron", "local"];
  $M.ERRAND_GIVERS = ERRAND_GIVERS;
  ERRAND_TAKERS = ["chief", "tailor", "barkeep", "clerk", "ticket", "doctor"];
  $M.ERRAND_TAKERS = ERRAND_TAKERS;
  make_errands = (rng, world) => {
    let errands, cid, giver, to;
    errands = [];
    for (const $565 of $get(world, "cities")) {
      cid = $565;
      giver = rng.choice(ERRAND_GIVERS);
      to = rng.choice(ERRAND_TAKERS);
      $n.append(errands, $d(["id", ("e_" + cid), "city", cid, "giver", giver, "to", to, "thing", rng.choice(PARCELS), "pay", rng.choice([10, 15, 20])]));
    }
    return errands;
  };
  $M.make_errands = make_errands;
  generate_world = (seed, attracted = "F") => {
    let rng, cities, sus, world;
    rng = random.Random($fmt1("%s:world", seed));
    cities = rng.sample(WORLD_CITIES, 4);
    sus = $b.sorted(SUSPECTS, null, null);
    rng.shuffle(sus);
    world = $d(["seed", seed, "cities", cities, "attracted", attracted, "suspects", $dict($b.zip(cities, sus)), "london_suspects", $slice(sus, 4, 6), "chairman", rng.choice(sus), "lair", rng.choice($b.sorted(LAIRS, null, null))]);
    $set(world, "people", (($566) => {
      const $r = new $D();
      let c;
      for (const $567 of $566) {
        c = $567;
        $r.set(c, make_people(rng, c, attracted));
      }
      return $r;
    })($add(["london"], cities)));
    $set(world, "errands", make_errands(rng, world));
    return world;
  };
  $M.generate_world = generate_world;
  flight = (frm, to) => {
    let a, b, la1, lo1, la2, lo2, d, minutes;
    a = ($in(to, LAIRS) ? $get(LAIRS, to).coords : $get($get(CITIES, to), "coords"));
    b = ($in(frm, LAIRS) ? $get(LAIRS, frm).coords : $get($get(CITIES, frm), "coords"));
    {
      const $570 = (($568) => {
      const $r = [];
      let v;
      for (const $569 of $568) {
        v = $569;
        $r.push(math.radians(v));
      }
      return $r;
    })($add(a, b));
      const $571 = $u($570);
      la1 = $571[0];
      lo1 = $571[1];
      la2 = $571[2];
      lo2 = $571[3];
    }
    d = ((6371 * 2) * math.asin(math.sqrt((Math.pow(math.sin(($sub(la2, la1) / 2)), 2) + ((math.cos(la1) * math.cos(la2)) * Math.pow(math.sin(($sub(lo2, lo1) / 2)), 2))))));
    minutes = (Math.trunc($b.round(((((d / 700.0) * 60) + 100) / 15.0))) * 15);
    return [minutes, (20 + Math.trunc(Math.floor(d / 60)))];
  };
  $M.flight = flight;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $572 = kind, $573 = key, $574 = grid, $575 = name;
        self.kind = $572;
        self.key = $573;
        self.grid = $574;
        self.name = $575;
      }
      { const $576 = $b.len(grid), $577 = $b.len($get(grid, 0));
        self.h = $576;
        self.w = $577;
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
      self.smoke = $d([]);
      self.landmark = $d([]);
      self.decor = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.down = null;
      self.site = null;
      self.city = null;
      return null;
    }, ["kind", "key", "grid", "name", "edge", "dark"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $578 of self.mobs) {
        m = $578;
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
      { const $579 = tile, $580 = name, $581 = x, $582 = y;
        self.tile = $579;
        self.name = $580;
        self.x = $581;
        self.y = $582;
      }
      self.kind = null;
      self.hostile = false;
      self.wounds = 0;
      self.stun = 0;
      self.survival = 0;
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.heard = false;
      self.asleep = 0;
      self.captive = false;
      self.questioned = false;
      self.title = name;
      self.role = null;
      self.city = null;
      { const $583 = $d([]), $584 = "";
        self.talk = $583;
        self.greet = $584;
      }
      self.known = false;
      self.shop = null;
      self.suspect = null;
      self.roam = null;
      self.home = null;
      self.errand = null;
      self.night_owl = false;
      self.strip = null;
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
    mob.survival = e.survival;
    if ($T(boss)) {
      mob.boss = true;
    }
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  make_dungeon = (world, lid, level, flags) => {
    let lair, rng, W, H, last, attempt, wall, floor, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, lore, x, y, info, levels, theme, hazard, monsters, tier, name, loot, g, rooms, want, _, end, centers, carve, r, a, b, ring, openings, ox, oy, kinds, kind, w, h, i, j, x0, y0, x1, y1, crow, mcol, mrows, missile, step, spots, dx, dy, boss, ch;
    lair = (lid === "lair");
    if ($T(lair)) {
      info = $get(LAIRS, $get(world, "lair"));
      { const $585 = LAIR_LEVELS, $586 = info.theme, $587 = info.hazard, $588 = info.monsters, $589 = 3;
        levels = $585;
        theme = $586;
        hazard = $587;
        monsters = $588;
        tier = $589;
      }
      name = info.name;
      loot = "crate";
    } else {
      info = $get(LEADS, lid);
      { const $590 = info.levels, $591 = info.theme, $592 = info.hazard, $593 = info.monsters, $594 = info.tier;
        levels = $590;
        theme = $591;
        hazard = $592;
        monsters = $593;
        tier = $594;
      }
      name = info.name;
      loot = info.loot;
    }
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $595 = 44, $596 = 30;
      W = $595;
      H = $596;
    }
    last = $eq(level, levels);
    for (let $597 = 0, $597e = 400; $597 < $597e; $597 += 1) {
      attempt = $597;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(7, 9);
      for (let $598 = 0, $598e = 400; $598 < $598e; $598 += 1) {
        _ = $598;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $599 = rng.randint(4, 9), $600 = rng.randint(3, 6);
          w = $599;
          h = $600;
        }
        if (($T(last) && ($b.len(rooms) === (want - 1)))) {
          { const $601 = $max2(w, 7), $602 = $max2(h, 5);
            w = $601;
            h = $602;
          }
        }
        { const $603 = rng.randint(1, ((W - w) - 1)), $604 = rng.randint(1, ((H - h) - 1));
          x = $603;
          y = $604;
        }
        if ((($605) => {
          let r;
          for (const $606 of $605) {
            r = $606;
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
      if (($T(last) && $T(lair) && (($sub($get(end, 2), $get(end, 0)) < 6) || ($sub($get(end, 3), $get(end, 1)) < 4)))) {
        continue;
      }
      centers = (($607) => {
        const $r = [];
        let r;
        for (const $608 of $607) {
          r = $608;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $609 = a, $610 = b;
          const $611 = $u($609);
          ax = $611[0];
          ay = $611[1];
          const $612 = $u($610);
          bx = $612[0];
          by = $612[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $614 = $min2(ax, bx), $614e = ($max2(ax, bx) + 1); $614 < $614e; $614 += 1) {
              x = $614;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $616 = $min2(ay, by), $616e = ($max2(ay, by) + 1); $616 < $616e; $616 += 1) {
              y = $616;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $618 = $min2(ay, by), $618e = ($max2(ay, by) + 1); $618 < $618e; $618 += 1) {
              y = $618;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $620 = $min2(ax, bx), $620e = ($max2(ax, bx) + 1); $620 < $620e; $620 += 1) {
              x = $620;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $621 of pts) {
          const $622 = $u($621);
          x = $622[0];
          y = $622[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $623 of rooms) {
        r = $623;
        for (let $624 = $get(r, 1), $624e = ($get(r, 3) + 1); $624 < $624e; $624 += 1) {
          y = $624;
          for (let $625 = $get(r, 0), $625e = ($get(r, 2) + 1); $625 < $625e; $625 += 1) {
            x = $625;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $626 of $b.zip(centers, $slice(centers, 1))) {
        const $627 = $u($626);
        a = $627[0];
        b = $627[1];
        carve(a, b);
      }
      for (let $628 = 0, $628e = 2; $628 < $628e; $628 += 1) {
        _ = $628;
        {
          const $629 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $630 = $u($629);
          i = $630[0];
          j = $630[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $632 = ($get(end, 0) - 1), $632e = ($get(end, 2) + 2); $632 < $632e; $632 += 1) {
          x = $632;
          for (let $633 = ($get(end, 1) - 1), $633e = ($get(end, 3) + 2); $633 < $633e; $633 += 1) {
            y = $633;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($634) => {
        const $r = [];
        let x, y;
        for (const $635 of $634) {
          const $636 = $u($635);
          x = $636[0];
          y = $636[1];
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
      const $637 = $get(THEMES, theme);
      const $638 = $u($637);
      wall = $638[0];
      floor = $638[1];
    }
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, level %d", [fill(name, world), level])], {dark: true});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    area.city = null;
    {
      const $639 = $get(centers, 0);
      const $640 = $u($639);
      sx = $640[0];
      sy = $640[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $641 = $get(centers, -1);
      const $642 = $u($641);
      ex = $642[0];
      ey = $642[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $644 = 0, $644e = H; $644 < $644e; $644 += 1) {
        y = $644;
        for (let $645 = 0, $645e = W; $645 < $645e; $645 += 1) {
          x = $645;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $647 = $get(end, 0), $647e = ($get(end, 2) + 1); $647 < $647e; $647 += 1) {
        x = $647;
        for (let $648 = $get(end, 1), $648e = ($get(end, 3) + 1); $648 < $648e; $648 += 1) {
          y = $648;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($649) => {
        const $r = [];
        let p;
        for (const $650 of $649) {
          p = $650;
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
        const $651 = $get(openings, 0);
        const $652 = $u($651);
        ox = $652[0];
        oy = $652[1];
      }
      $set($get(g, oy), ox, "gate");
      area.gate = [ox, oy];
      if ($T(lair)) {
        {
          const $653 = end;
          const $654 = $u($653);
          x0 = $654[0];
          y0 = $654[1];
          x1 = $654[2];
          y1 = $654[3];
        }
        for (const $655 of end_cells) {
          const $656 = $u($655);
          x = $656[0];
          y = $656[1];
          $set($get(g, y), x, "control");
        }
        crow = ((oy === (y0 - 1)) ? y1 : y0);
        mcol = ($gt(ox, x1) ? x0 : (x1 - 1));
        mrows = ($eq(crow, y0) ? $b.range(y0, (y0 + 4)) : $b.range((y1 - 3), (y1 + 1)));
        missile = new $S();
        for (let $657 = 0, $657e = 2; $657 < $657e; $657 += 1) {
          i = $657;
          { let $658n = 0; for (const $658 of mrows) {
            j = $658n++;
            y = $658;
            $set($get(g, y), $add(mcol, i), landmark_tile("missile", i, j));
            missile.add([$add(mcol, i), y]);
          } }
        }
        area.consoles = new $S();
        for (let $659 = x0, $659e = (x1 + 1); $659 < $659e; $659 += 1) {
          x = $659;
          if (((($660) => {
            let mx_, _;
            for (const $661 of $660) {
              const $662 = $u($661);
              mx_ = $662[0];
              _ = $662[1];
              if (($b.abs($sub(x, mx_)) <= 1)) return true;
            }
            return false;
          })(missile) || (($b.abs($sub(x, ox)) + $b.abs($sub(crow, oy))) <= 1))) {
            continue;
          }
          $set($get(g, crow), x, "console");
          area.consoles.add([x, crow]);
        }
        step = ($eq(crow, y0) ? 1 : -1);
        area.circle = (($663) => {
          const $r = new $S();
          let x, _;
          for (const $664 of $663) {
            const $665 = $u($664);
            x = $665[0];
            _ = $665[1];
            $r.add([x, (crow + step)]);
          }
          return $r;
        })(area.consoles);
        spots = (($666) => {
          const $r = [];
          let x, y;
          for (const $667 of $666) {
            const $668 = $u($667);
            x = $668[0];
            y = $668[1];
            if (!((($get($get(g, y), x) === "control") && !$eq([x, y], [ox, oy]) && (($b.abs($sub(x, ox)) + $b.abs($sub(y, oy))) > 1)))) continue;
            $r.push([x, y]);
          }
          return $r;
        })($b.sorted(end_cells, null, null));
        rng.shuffle(spots);
        if (!$in("won", flags)) {
          if (!$in("chairman_dead", flags)) {
            {
              const $669 = $n.pop(spots);
              const $670 = $u($669);
              x = $670[0];
              y = $670[1];
            }
            ch = $K(make_monster, null, ["chairman", x, y], {boss: true});
            ch.name = $get(SUSPECTS, $get(world, "chairman")).name;
            ch.tile = $get(SUSPECTS, $get(world, "chairman")).tile;
            ch.chairman = true;
            $n.append(area.mobs, ch);
          }
          for (const $671 of ["bodyguard", "tech", "tech", "guard"]) {
            kind = $671;
            if ($T(spots)) {
              {
                const $672 = $n.pop(spots);
                const $673 = $u($672);
                x = $673[0];
                y = $673[1];
              }
              $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {boss: (kind === "bodyguard"), rng: rng}));
            }
          }
        }
      } else if (!$in(("strip:" + lid), flags)) {
        boss = $K(make_monster, null, [info.boss, ex, ey], {boss: true, rng: rng});
        boss.strip = lid;
        $n.append(area.mobs, boss);
      }
    }
    inner = (($674) => {
      const $r = [];
      let r, x, y;
      for (const $675 of $674) {
        r = $675;
        for (let $676 = ($get(r, 0) + 1), $676e = $get(r, 2); $676 < $676e; $676 += 1) {
          x = $676;
          for (let $677 = ($get(r, 1) + 1), $677e = $get(r, 3); $677 < $677e; $677 += 1) {
            y = $677;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    if ($T(hazard)) {
      for (const $678 of free(rng.randint(4, 8), 3, inner)) {
        const $679 = $u($678);
        x = $679[0];
        y = $679[1];
        $set($get(g, y), x, hazard);
      }
    }
    for (let $680 = 0, $680e = rng.randint(2, 4); $680 < $680e; $680 += 1) {
      n = $680;
      if (!$T(inner)) {
        break;
      }
      {
        const $681 = rng.choice(inner);
        const $682 = $u($681);
        x = $682[0];
        y = $682[1];
      }
      if ((($get($get(g, y), x) !== "dfloor") || $in([x, y], end_cells))) {
        continue;
      }
      if ($in($fmt("loot:%s:%d:%d:%d", [lid, level, x, y]), flags)) {
        $set($get(g, y), x, "rubble");
      } else {
        $set($get(g, y), x, loot);
        area.loot.add([x, y]);
      }
    }
    lore = ($T(lair) ? LAIR_LORE : $get($get(CITY_TEXT, lid), "lore"));
    if (((level - 1) < $b.len(lore))) {
      for (const $683 of free(1, 5)) {
        const $684 = $u($683);
        x = $684[0];
        y = $684[1];
        $set(area.items, [x, y], "note");
        area.note = fill($get(lore, (level - 1)), world, ($T(lair) ? null : lid));
      }
    }
    for (const $685 of free(rng.randint(1, 2), 5)) {
      const $686 = $u($685);
      x = $686[0];
      y = $686[1];
      $set(area.items, [x, y], "papers");
    }
    for (const $687 of free(rng.randint(1, 2), 4)) {
      const $688 = $u($687);
      x = $688[0];
      y = $688[1];
      $set(area.hidden, [x, y], rng.choice(["cash", "ammo", "kit", "cash"]));
    }
    for (const $689 of free(rng.randint(1, 3), 5)) {
      const $690 = $u($689);
      x = $690[0];
      y = $690[1];
      area.traps.add([x, y]);
    }
    n = ((2 + level) + Math.floor(tier / 2));
    for (const $691 of free(n, 8)) {
      const $692 = $u($691);
      x = $692[0];
      y = $692[1];
      if (($in([x, y], end_cells) && $T(last))) {
        continue;
      }
      kinds = monsters;
      kind = ((rng.random() < 0.7) ? $get(kinds, $min2(($b.len(kinds) - 1), rng.randrange((1 + level)))) : rng.choice(kinds));
      if ((kind === "shark")) {
        $set($get(g, y), x, "pool");
        for (const $693 of DIRS) {
          const $694 = $u($693);
          dx = $694[0];
          dy = $694[1];
          if (($get($get(g, $add(y, dy)), $add(x, dx)) === "dfloor")) {
            $set($get(g, $add(y, dy)), $add(x, dx), "pool");
          }
        }
      }
      $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {rng: rng}));
    }
    return area;
  };
  $M.make_dungeon = make_dungeon;
  MUSIC = $d(["theme", $d(["tempo", 280, "bar", 8, "chords", "Em Em Cmaj7 B7  Am7 B7 Em B7", "lead", ["saw", 0.5, 0.06], "melody", "\n            E4 . G4 . B4 - A4 G4  | B4 - - - . . G4 A4   |\n            B4 . C5 . E5 - D5 C5  | B4 - - - D#4 - F#4 - |\n            A4 . C5 . E5 - D5 C5  | D#5 - C5 - B4 - A4 - |\n            G4 - E4 - F#4 - G4 -  | F#4 - - - D#4 - B3 -", "voices", [["triangle", 0.5, 0.22, "R2 . R2 F2 R2 . S2 F2"], ["square", 0.25, 0.025, ". T4 . F4 . T4 . F4"]], "drums", "k . h s k k h s"]), "london", $d(["tempo", 300, "bar", 8, "chords", "A A D D  A F#m E E7", "lead", ["square", 0.25, 0.07], "melody", "\n            A4 - C#5 - E5 - C#5 - | D5 - C#5 - B4 - A4 - |\n            F#4 - A4 - D5 - A4 -  | B4 - - - A4 - F#4 -  |\n            E4 - A4 - C#5 - E5 -  | F#5 - E5 - C#5 - A4 - |\n            B4 - G#4 - E4 - B4 -  | A4 - - - . . E4 -", "voices", [["triangle", 0.5, 0.22, "R2 . R2 . F2 . R3 ."], ["square", 0.5, 0.03, ". T4 . T4 . F4 . F4"]], "drums", "k . s . k k s ."]), "paris", $d(["tempo", 360, "bar", 6, "chords", "Am Dm E7 Am  Dm Am E7 Am  C G7 C E7  Am Dm E7 Am", "lead", ["square", 0.5, 0.06], "melody", "\n            E5 - C5 - A4 -  | F5 - - E5 D5 -  | G#4 - B4 - D5 - |\n            C5 - - - A4 -   | A4 - D5 - F5 -  | E5 - C5 - A4 -  |\n            B4 - G#4 - E4 - | A4 - - - . .    |\n            G5 - E5 - C5 -  | D5 - F5 - B4 -  | C5 - E5 - G5 -  |\n            G#5 - - - E5 -  | A5 - E5 - C5 -  | D5 - F5 - A5 -  |\n            G#4 - B4 - E5 D5 | C5 - B4 - A4 -", "voices", [["triangle", 0.5, 0.22, "R2 - . . F2 ."], ["square", 0.5, 0.035, ". . T4 . T4 ."]], "drums", "k . h . h ."]), "rome", $d(["tempo", 420, "bar", 6, "chords", "Dm Dm A7 A7  Dm Gm A7 Dm  F F C7 C7  Dm Bb A7 Dm", "lead", ["square", 0.25, 0.065], "melody", "\n            D5 E5 F5 E5 D5 A4    | D5 E5 F5 E5 D5 A4  |\n            E5 F5 G5 F5 E5 C#5   | A4 - - C#5 - -     |\n            F5 G5 A5 G5 F5 D5    | G5 F5 E5 D5 Bb4 G4 |\n            A4 C#5 E5 G5 F5 E5   | D5 - - . . .       |\n            A4 C5 F5 C5 A4 C5    | F5 E5 F5 G5 A5 F5  |\n            G5 F5 E5 F5 G5 E5    | C5 - - E5 - -      |\n            D5 F5 A5 F5 D5 A4    | Bb4 D5 F5 D5 Bb4 D5 |\n            C#5 E5 A5 G5 F5 E5   | D5 - - A4 - -", "voices", [["triangle", 0.5, 0.22, "R2 . F2 R2 . F2"], ["square", 0.5, 0.03, ". T4 . . F4 ."]], "drums", "k . h s . h"]), "berlin", $d(["tempo", 240, "bar", 8, "chords", "Em Em B7 B7  Am Em B7 Em", "lead", ["square", 0.5, 0.065], "melody", "\n            E5 - . B4 E5 - G5 -   | F#5 - E5 - D#5 - E5 - |\n            F#5 - . D#5 F#5 - A5 - | G5 - F#5 - E5 - D#5 - |\n            C5 - . A4 C5 - E5 -   | B4 - - - G4 - E4 -    |\n            F#4 - A4 - D#5 - F#5 - | E5 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 - . F2 R2 . F2 ."], ["square", 0.25, 0.035, "T4 . T4 . T4 . . ."]], "drums", "k . . s k . s ."]), "moscow", $d(["tempo", 320, "bar", 8, "chords", "Am Am Dm Dm  E E Am Am", "lead", ["square", 0.125, 0.07], "melody", "\n            A4 - B4 - C5 - D5 -  | E5 - - - E5 - . .    |\n            F5 - E5 - D5 - F5 -  | E5 - D5 - C5 - A4 -  |\n            B4 - C5 - D5 - E5 -  | G#4 - B4 - E5 - D5 - |\n            C5 - B4 - A4 - G#4 - | A4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 . F2 . R2 . F2 ."], ["square", 0.125, 0.03, ". T4 . F4 . T4 . F4"]], "drums", "k . h . s . h ."]), "newyork", $d(["tempo", 320, "bar", 8, "chords", "F6 D7 Gm7 C7  F6 F7 Bb6 C7", "lead", ["square", 0.5, 0.06], "melody", "\n            A4 - C5 . D5 - C5 A4    | F#4 - A4 - C5 - D5 -  |\n            Bb4 - D5 . F5 - D5 Bb4  | E5 - G5 - Bb5 - A5 G5 |\n            A5 - F5 . D5 - C5 A4    | Eb5 - C5 - A4 - F4 -  |\n            G4 - Bb4 - D5 - F5 -    | E5 - - - . . G4 -", "voices", [["triangle", 0.5, 0.22, "R2 . T2 . F2 . S2 ."], ["square", 0.25, 0.025, ". . T4 . . . S4 ."]], "drums", "h . h s h . h s"]), "hongkong", $d(["tempo", 260, "bar", 8, "chords", "G G Em Em  C C D D", "lead", ["square", 0.125, 0.07], "melody", "\n            D5 - E5 - G5 - E5 D5 | B4 - - - D5 - . .   |\n            E5 - G5 - A5 - G5 E5 | D5 - B4 - A4 - . .  |\n            G4 - A4 - B4 - D5 -  | E5 - D5 - B4 - A4 - |\n            A4 - B4 - D5 - E5 -  | D5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 - . . F2 - . ."], ["square", 0.125, 0.03, "T4 . . F4 . . T4 ."]], "drums", "k . . h s . . h"]), "istanbul", $d(["tempo", 330, "bar", 9, "chords", "D D Gm Gm  D Cm D D", "lead", ["square", 0.25, 0.065], "melody", "\n            D5 Eb5 F#5 - G5 F#5 Eb5 - D5 | A4 - Bb4 - A4 G4 F#4 - -   |\n            G4 A4 Bb4 - C5 Bb4 A4 - G4   | Bb4 - A4 - G4 F#4 G4 - -   |\n            A4 Bb4 C5 - D5 C5 Bb4 - A4   | G4 - Eb5 - D5 C5 Bb4 - A4  |\n            Bb4 A4 G4 - F#4 G4 Eb4 - D4  | D4 - - - . . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . R2 . R2 . F2 . ."], ["square", 0.25, 0.03, ". T4 . F4 . . T4 . ."]], "drums", "k . s . k . s . h"]), "tokyo", $d(["tempo", 200, "bar", 8, "chords", "Am Am F F  Am Am E E", "lead", ["square", 0.125, 0.07], "melody", "\n            E5 - F5 - A5 - - -  | B5 - A5 - F5 - E5 - |\n            C5 - - - E5 - F5 -  | E5 - C5 - B4 - - -  |\n            A4 - B4 - C5 - E5 - | F5 - E5 - C5 - B4 - |\n            B4 - - - C5 - B4 -  | A4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 - - - . . . ."], ["square", 0.125, 0.03, ". . F4 . . . T4 ."]], "drums", "k . . . . . h ."]), "inside", $d(["tempo", 300, "bar", 8, "chords", "Dm7 G7 Cmaj7 A7  Dm7 G7 Cmaj7 Cmaj7", "lead", ["triangle", 0.5, 0.11], "melody", "\n            F4 - A4 - C5 - - E5  | D5 - - B4 - - G4 -  |\n            E5 - G5 - B5 - - A5  | G5 - - E5 - - C#5 - |\n            D5 - F5 - A5 - - G5  | F5 - - D5 - - B4 -  |\n            C5 - E5 - G5 - - B4  | C5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . . F2 R2 . . F2"], ["square", 0.5, 0.025, ". T4 . S4 . . T4 ."]], "drums", "k . h k . h k h"]), "casino", $d(["tempo", 260, "bar", 8, "chords", "Cm7 Cm7 Fm7 Fm7  Ab7 G7 Cm7 G7", "lead", ["triangle", 0.5, 0.11], "melody", "\n            G4 - Bb4 - Eb5 - D5 C5 | Bb4 - - - G4 - . .   |\n            Ab4 - C5 - Eb5 - F5 -  | Eb5 - C5 - Ab4 - . .  |\n            C5 - Eb5 - Gb5 - F5 Eb5 | D5 - B4 - G4 - F4 -  |\n            Eb4 - G4 - C5 - D5 -   | B4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . S2 . F2 ."], ["square", 0.25, 0.025, ". . T4 . . . S4 ."]], "drums", "h . s . h h s ."]), "dungeon", $d(["tempo", 300, "bar", 8, "chords", "Em Em C B  Em Em Am B", "lead", ["square", 0.125, 0.06], "melody", "\n            E4 . E4 . G4 . F#4 . | E4 . E4 . B4 - A4 -  |\n            E4 . E4 . G4 . A4 .  | B4 - - - A4 - F#4 -  |\n            E5 . E5 . D5 . B4 .  | C5 . B4 . G4 - F#4 - |\n            A4 . C5 . E5 . C5 .  | D#5 - - - B4 - - -", "voices", [["triangle", 0.5, 0.22, "R2 R2 . R2 F2 . R2 ."], ["square", 0.125, 0.02, ". . T3 . . . F3 ."]], "drums", "k . . k s . . ."]), "lair", $d(["tempo", 330, "bar", 8, "chords", "Dm Dm Bb Bb  Gm Gm A A", "lead", ["saw", 0.5, 0.06], "melody", "\n            D5 - A4 - D5 - E5 -  | F5 - E5 - D5 - A4 -  |\n            D5 - Bb4 - D5 - F5 - | G5 - F5 - D5 - Bb4 - |\n            G4 - Bb4 - D5 - G5 - | A5 - G5 - F5 - D5 -  |\n            E5 - C#5 - A4 - E5 - | A5 - - - C#5 - E5 -", "voices", [["triangle", 0.5, 0.22, "R2 R2 R2 R2 R2 R2 F2 F2"], ["square", 0.25, 0.025, ". T4 . T4 . T4 . T4"]], "drums", "k h s h k h s h"]), "chase", $d(["tempo", 380, "bar", 8, "chords", "Am Am F G  Am Am F E", "lead", ["saw", 0.5, 0.055], "melody", "\n            A4 A4 C5 A4 E5 A4 C5 A4 | G5 - E5 - D5 - C5 -    |\n            F4 F4 A4 F4 C5 F4 A4 F4 | G4 G4 B4 G4 D5 G4 B4 G4 |\n            A4 A4 C5 A4 E5 A4 C5 A4 | A5 - G5 - E5 - D5 -    |\n            C5 - A4 - F4 - A4 -     | G#4 - B4 - E5 - - -", "voices", [["triangle", 0.5, 0.22, "R2 R2 R2 R2 R2 R2 R2 R2"], ["square", 0.5, 0.02, "T4 . . T4 . . F4 ."]], "drums", "k h s h k k s h"])]);
  $M.MUSIC = MUSIC;
  HEADLINES = [["NATO COURIER FOUND DEAD IN BRUSSELS", "A courier of the Atlantic alliance was found dead in his hotel room. 'Heart failure,' say the Belgian police. His briefcase has not been found."], ["GOLD JUMPS IN ZURICH", "Someone bought two hundred tons of gold yesterday through eleven different banks. Nobody knows who."], ["TRACKING STATION GOES SILENT", "A NATO satellite tracking station in Norway lost contact with its satellites for six hours. 'Sunspots,' says a spokesman."], ["TANKER OF LIQUID OXYGEN VANISHES", "A tanker carrying rocket fuel from Marseille to Algiers never arrived. The sea was calm."], ["MOSCOW AND WASHINGTON TRADE NOTES", "Each side accuses the other of 'provocations in space'. Neither will say what was provoked."], ["FISHERMEN REPORT A GLARE AT SEA", "Trawlermen saw a great white glare on the horizon, 'like a rocket being tested'. The Admiralty has no comment."], ["UN SECURITY COUNCIL IN EMERGENCY SESSION", "The Council met behind closed doors until three in the morning. The Secretary-General looked tired."], ["STOCK MARKETS FALL ACROSS THE WORLD", "London, New York and Tokyo fell together. Someone, say the brokers, knows something."], ["BOMBERS ON ALERT", "Both sides have put their bombers on fifteen minutes' readiness. Neither has said why."], ["THE WORLD WAITS", "Diplomats in every capital expect 'something' tonight. Churches report record congregations."]];
  $M.HEADLINES = HEADLINES;
  HONOURS = [["downs", 8, "Not Strictly Diplomatic (%d of ORCUS put down)"], ["shots", 20, "Trigger-Happy (%d rounds fired)"], ["winnings", 300, "The Bank Has Been Broken (£%d won at the tables)"], ["seductions", 2, "Irresistible (%d hearts won over)"], ["interrogations", 2, "Has Ways of Making Them Talk (%d questioned)"], ["flights", 6, "Frequent Flyer (%d flights)"], ["gadgets", 5, "Tinker's Favourite (%d gadgets used)"], ["chases", 2, "Never Followed for Long (%d pursuers lost)"], ["hero", 4, "Charmed Life (%d Hero Points spent)"], ["research", 4, "Friend of the Registry (%d files read)"], ["errands", 2, "A Gentle Touch (%d favours done)"], ["escapes", 1, "Always Escapes (%d deathtraps)"]];
  $M.HONOURS = HONOURS;
  EPILOGUE_HOOKS = ["In a villa above Lake Geneva, someone turns the page of a newspaper, and smiles, and picks up the telephone.", "In the Workshop, Tinker is building something with an ejector seat. He won't say what it's for.", "The Registry opens a new file. It is labelled ORCUS (2), and it is already quite thick.", "Somewhere at sea, a white cat is lifted aboard a yacht. Its owner is not on any list."];
  $M.EPILOGUE_HOOKS = EPILOGUE_HOOKS;
  TITLE = "Dead Drop";
  $M.TITLE = TITLE;
  BANNER_FONT = ["Georgia", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 7;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  PANEL_WRAP = null;
  $M.PANEL_WRAP = PANEL_WRAP;
  MENU_SELECT = "#2c3320";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet", "journal", "casebook"];
  $M.BOXED = BOXED;
  PANEL = "#121418";
  $M.PANEL = PANEL;
  LOG_BG = "#0a0b0e";
  $M.LOG_BG = LOG_BG;
  INK = "#e8e4d8";
  $M.INK = INK;
  INK_DIM = "#9a96a0";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#d8b040";
  $M.ACCENT = ACCENT;
  GOOD = "#8ae08a";
  $M.GOOD = GOOD;
  BAD = "#ff7a6a";
  $M.BAD = BAD;
  TALK = "#9fd3ff";
  $M.TALK = TALK;
  GOLD = "#f0c85a";
  $M.GOLD = GOLD;
  MAD = "#e890c8";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "roll", "#6f6a78"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help"];
  $M.PAGED = PAGED;
  HELP = "DEAD DROP\n\nArrow keys / WASD   move; walk into people to talk,\n                    into doors to go in, into ORCUS to\n                    fight them (with what you hold)\nSpace               wait, and take cover (harder to hit)\nTap or click        walk there; next to you: step, fight\n                    or talk; on you: wait\nE                   search here (Perception)\nF + direction       fire your gun     R  reload\nG                   use a gadget      U  use something\nI                   your dossier: characteristics, skills\nJ                   journal: the mission, the intelligence\nP                   mission file: what's to do, the\n                    dossier, the international set\nM                   map of the city\n+ / -               zoom      V sound      B music\nN                   new game\n\nTalking: choose or type a word. Everyone knows NAME, JOB,\nNEWS and BYE; words in CAPITALS are worth asking about,\nand worth looking up in the FILES at any embassy, or in\nthe Registry in London.\n\nRules: a task's Success Chance is its Primary Chance times\nan Ease Factor (5 is ordinary). The roll's Quality, 1 to 4,\nsays how well it went; a 1 earns a Hero Point. Hero Points\nturn failures into successes and bullets aside. Wounds add\nup, Light to Killed; each makes everything harder.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX fires, Y gadget, LB uses, RB mission file, View map,\nStart menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["search", "Search", $attr(self, "search")], ["fire", "Fire", $attr(self, "ready_fire")], ["gadget", "Gadget", $attr(self, "gadget_menu")], ["use", "Use", $attr(self, "use_menu")], ["file", "File", $attr(self, "casebook")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.hero_auto = (saved.get("hero_auto", true) !== false);
      self.attacked = false;
      self.abort = null;
      self.chase = null;
      self.heard = [];
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ready_fire"), "y", $attr(self, "gadget_menu"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "casebook")]));
    },
    make_agent: $static((name, sex, attracted, bg, chars) => {
      let b, levels, w, p;
      b = $get(BACKGROUNDS, bg);
      levels = (($695) => {
        const $r = new $D();
        let s;
        for (const $696 of $695) {
          s = $696;
          $r.set(s, 0);
        }
        return $r;
      })(SKILLS);
      levels.update($get(b, "levels"));
      $set(levels, "Driving", $max2(1, $get(levels, "Driving")));
      $set(levels, "Charisma", $max2(1, $get(levels, "Charisma")));
      w = $get(b, "weapon");
      p = $d(["name", name, "sex", sex, "attracted", attracted, "bg", bg, "chars", $dict(chars), "levels", levels, "checks", [], "wounds", 0, "hero", 3, "fame", 0, "xp", 0, "cash", $get(b, "cash"), "weapons", ["Fists", w], "weapon", w, "loaded", $d([w, $get(WEAPONS, w).cap]), "items", $d([$get(WEAPONS, w).ammo, $get($get(AMMO, $get(WEAPONS, w).ammo), 0), "first aid kit", 1, "formal wear", 1]), "gadgets", (($697) => {
        const $r = new $D();
        let g;
        for (const $698 of $697) {
          g = $698;
          $r.set(g, ($T($get($get(GADGETS, g), 0)) ? $get($get(GADGETS, g), 0) : -1));
        }
        return $r;
      })(START_GADGETS), "held", 0, "cover", false, "disguised", -1]);
      return p;
    }),
    ask_agent: function (done, title = "A new agent") {
      const self = this;
      let rng, sex, suggest, sheet, chosen;
      rng = random.Random();
      sex = rng.choice("MF");
      suggest = (sex) => {
        let male, female, last;
        {
          const $699 = $get(NAMES, "london");
          const $700 = $u($699);
          male = $700[0];
          female = $700[1];
          last = $700[2];
        }
        return $fmt("%s %s", [rng.choice(((sex === "M") ? male : female)), rng.choice(last)]);
      };
      sheet = (b, sex, att, ch) => {
        let p, lines, best, i;
        p = self.make_agent("", sex, att, b, ch);
        lines = [$n.join("  ", (($701) => {
          const $r = [];
          let c;
          for (const $702 of $701) {
            c = $702;
            $r.push($fmt("%s %2d", [c, $get(ch, c)]));
          }
          return $r;
        })(CHARS)), "", $fmt("Speed %d   Hand-to-Hand Damage Class %s", [speed_of($get(ch, "PER"), $get(ch, "DEX")), hth_class($get(ch, "STR"))]), $fmt("Hero Points 3   Cash £%d   %s", [$get(p, "cash"), $get(p, "weapon")]), "", "Primary Chances:"];
        best = $slice($b.sorted((($703) => {
          const $r = [];
          let s;
          for (const $704 of $703) {
            s = $704;
            if (!($T($get($get(p, "levels"), s)))) continue;
            $r.push(s);
          }
          return $r;
        })(SKILLS), ((s) => -(self.pc_of(p, s))), null), null, 10);
        for (let $705 = 0, $705e = ($b.len(best) - 1); $705 < $705e; $705 += 2) {
          i = $705;
          $n.append(lines, $fmt("%-14s %2d   %-14s %2d", [$get(best, i), self.pc_of(p, $get(best, i)), $get(best, (i + 1)), self.pc_of(p, $get(best, (i + 1)))]));
        }
        return [$get($get(BACKGROUNDS, b), "desc"), $n.join("\n", lines)];
      };
      chosen = (who) => {
        let n, sex, att, b, ch;
        if ((who != null)) {
          {
            const $706 = who;
            const $707 = $u($706);
            n = $707[0];
            sex = $707[1];
            att = $707[2];
            b = $707[3];
            ch = $707[4];
          }
          who = [$or($slice($n.join(" ", $n.split(n)), null, 24), () => "Agent"), sex, att, b, ch];
        }
        done(who);
        return null;
      };
      self.shell.ask_agent(title, $d(["sex", sex, "attracted", ((sex === "M") ? "F" : "M"), "background", "Naval Commander", "backgrounds", $b.list(BACKGROUNDS), "suggest", suggest, "roll", roll_chars, "sheet", sheet]), chosen);
      return null;
    },
    default_agent: function () {
      const self = this;
      let bg, sex;
      bg = random.choice($b.list(BACKGROUNDS));
      sex = random.choice("MF");
      return ["Agent", sex, ((sex === "M") ? "F" : "M"), bg, roll_chars(bg)];
    },
    setup_world: function (seed, attracted) {
      const self = this;
      self.world = generate_world(seed, attracted);
      self.cache = $d([]);
      return null;
    },
    new_game: function (who = null) {
      const self = this;
      let name, sex, attracted, bg, chars, area, chosen;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              w = self.default_agent();
            }
            self.new_game(w);
            return null;
          };
          self.ask_agent(chosen);
          return null;
        }
        who = self.default_agent();
      }
      {
        const $708 = who;
        const $709 = $u($708);
        name = $709[0];
        sex = $709[1];
        attracted = $709[2];
        bg = $709[3];
        chars = $709[4];
      }
      self.setup_world(random.randrange(2147483648), attracted);
      self.p = self.make_agent(name, sex, attracted, bg, chars);
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.strips = [];
      self.returned = [];
      self.side = $d([]);
      self.turn = 0;
      self.lost_count = 0;
      self.fallen = [];
      self.tallies = $d([]);
      self.city = "london";
      self.city_pos = $d([]);
      self.seen = $d([]);
      self.surface = null;
      self.lair_from = null;
      self.reset_view();
      self.shell.log_clear();
      area = self.get_area(["bld", "london", "hq"]);
      $set(self.city_pos, "london", $b.list(self.door_of("london", "hq")));
      { const $710 = area, $711 = $b.list(area.start);
        self.area = $710;
        self.pos = $711;
      }
      self.say("London. Friday, the 1st of October, 1965.", "quest");
      self.say($fmt("%s, late of %s, is called in on a Friday morning. The brass plate says Consolidated Marine Insurance; the lift goes down further than it should.", [name, $get($get(BACKGROUNDS, bg), "late")]));
      self.say("Miss Ashby looks up from her typewriter: 'He's waiting. Go straight through.' The Admiral's office is up the passage to the north.", "talk");
      self.say("Arrow keys or WASD move; walk into people to talk. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    reset_view: function () {
      const self = this;
      $super(Game, "reset_view").call(self);
      self.abort = null;
      self.chase = null;
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, key;
      p = $get(g, "player");
      for (const $712 of ["name", "bg", "chars", "levels", "wounds", "hero"]) {
        k = $712;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad agent");
        }
      }
      if (!$in($get(p, "weapon"), WEAPONS)) {
        throw $err("ValueError", "bad weapon");
      }
      self.setup_world($b.int($get(g, "seed")), p.get("attracted", "F"));
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.strips = $b.list(g.get("strips", []));
      self.returned = $b.list(g.get("returned", []));
      self.side = (($713) => {
        const $r = new $D();
        let k, v;
        for (const $714 of $713) {
          const $715 = $u($714);
          k = $715[0];
          v = $715[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.turn = $b.int(g.get("turn", 0));
      self.lost_count = $b.int(g.get("lost", 0));
      self.fallen = $b.list(g.get("fallen", []));
      self.tallies = $dict(g.get("tallies", $d([])));
      self.city = g.get("city", "london");
      if ((!$in(self.city, CITIES) && (self.city !== "lair"))) {
        throw $err("ValueError", "bad city");
      }
      self.city_pos = (($716) => {
        const $r = new $D();
        let k, v;
        for (const $717 of $716) {
          const $718 = $u($717);
          k = $718[0];
          v = $718[1];
          $r.set(k, $b.list(v));
        }
        return $r;
      })(g.get("city_pos", $d([])).items());
      self.seen = $dict(g.get("seen", $d([])));
      self.lair_from = g.get("lair_from");
      self.reset_view();
      self.surface = g.get("surface");
      if ($T(self.surface)) {
        self.surface = [$b.tuple($get(self.surface, 0)), $get(self.surface, 1)];
      }
      key = $b.tuple($get(g, "key"));
      self.area = self.get_area(key);
      self.pos = (($719) => {
        const $r = [];
        let v;
        for (const $720 of $719) {
          v = $720;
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
      self.say($fmt("%s, %s.", [self.place_name(), self.date_text()]), "quest");
      self.say($fmt1("Welcome back, %s. Press ? for help.", $get(self.p, "name")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      } else if ((self.turn >= DEADLINE)) {
        self.doom();
      }
      return null;
    },
    place_name: function () {
      const self = this;
      return ((self.city === "lair") ? $get(LAIRS, $get(self.world, "lair")).name : $get($get(CITIES, self.city), "name"));
    },
    saved_options: function () {
      const self = this;
      return $d(["hero_auto", self.hero_auto]);
    },
    saved_game: function () {
      const self = this;
      let k, a;
      for (const $721 of self.cache.items()) {
        const $722 = $u($721);
        k = $722[0];
        a = $722[1];
        if (($get(k, 0) === "city")) {
          $set(self.seen, $get(k, 1), pack_bits(a.seen));
        }
      }
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "strips", self.strips, "returned", self.returned, "side", self.side, "turn", self.turn, "lost", self.lost_count, "fallen", self.fallen, "tallies", self.tallies, "city", self.city, "city_pos", self.city_pos, "seen", self.seen, "lair_from", self.lair_from, "key", $b.list(self.area.key), "pos", self.pos, "surface", ($T(self.surface) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null)]);
    },
    get_area: function (key) {
      const self = this;
      let w, cid, area, lit, sid, m, lid, level, levels;
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        cid = $get(key, 1);
        if ((!$in(cid, CITIES) || ((cid !== "london") && !$in(cid, $get(w, "cities"))))) {
          throw $err("ValueError", "bad city");
        }
        area = make_city(w, cid, self.flags);
        if ($in(cid, self.seen)) {
          try {
            area.seen = unpack_bits($get(self.seen, cid), $mul(area.w, area.h));
          } catch ($e) {
            if (!$caught($e, ["ValueError", "zlib.error"])) throw $e;
          }
        }
        self.populate_city(area);
        lit = new $S(["lamp", "neon", "neon2", "billboard", "lantern", "watchtower"]);
        area.lit = (() => {
          const $r = new $S();
          let y, x, dx, dy;
          for (let $724 = 0, $724e = area.h; $724 < $724e; $724 += 1) {
            y = $724;
            for (let $725 = 0, $725e = area.w; $725 < $725e; $725 += 1) {
              x = $725;
              if (!($in($get($get(area.grid, y), x), lit))) continue;
              for (let $726 = -2, $726e = 3; $726 < $726e; $726 += 1) {
                dx = $726;
                for (let $727 = -2, $727e = 3; $727 < $727e; $727 += 1) {
                  dy = $727;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 3))) continue;
                  $r.add([(x + dx), (y + dy)]);
                }
              }
            }
          }
          return $r;
        })();
      } else if (($get(key, 0) === "bld")) {
        { const $728 = $get(key, 1), $729 = $get(key, 2);
          cid = $728;
          sid = $729;
        }
        if ((!$in(cid, CITIES) || !$in(sid, $get($get(CITIES, cid), "sites")))) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, cid, sid);
        for (const $730 of area.mobs) {
          m = $730;
          self.give_errand(m);
        }
      } else if (($get(key, 0) === "dun")) {
        { const $731 = $get(key, 1), $732 = $b.int($get(key, 2));
          lid = $731;
          level = $732;
        }
        levels = ((lid === "lair") ? LAIR_LEVELS : ($in(lid, LEADS) ? $get(LEADS, lid).levels : 0));
        if (!(((1 <= level) && (level <= levels)))) {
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
      let cid, rng, ground, doorsteps, i, x, y, m;
      cid = area.city;
      rng = random.Random($fmt("%s:folk:%s", [$get(self.world, "seed"), cid]));
      ground = (() => {
        const $r = [];
        let y, x;
        for (let $734 = 0, $734e = area.h; $734 < $734e; $734 += 1) {
          y = $734;
          for (let $735 = 0, $735e = area.w; $735 < $735e; $735 += 1) {
            x = $735;
            if (!(($in($get($get(area.grid, y), x), ["pave", "road", "cobble", "square"]) && ((3 < x) && (x < 60)) && ((3 < y) && (y < 44))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      doorsteps = (($736) => {
        const $r = new $S();
        let x, y, dx, dy;
        for (const $737 of $736) {
          const $738 = $u($737);
          x = $738[0];
          y = $738[1];
          for (const $739 of DIRS) {
            const $740 = $u($739);
            dx = $740[0];
            dy = $740[1];
            $r.add([$add(x, dx), $add(y, dy)]);
          }
        }
        return $r;
      })(area.links);
      ground = (($741) => {
        const $r = [];
        let s;
        for (const $742 of $741) {
          s = $742;
          if (!(!$in(s, doorsteps))) continue;
          $r.push(s);
        }
        return $r;
      })(ground);
      area.folk = [];
      for (let $743 = 0, $743e = 20; $743 < $743e; $743 += 1) {
        i = $743;
        if (!$T(ground)) {
          break;
        }
        {
          const $744 = rng.choice(ground);
          const $745 = $u($744);
          x = $745[0];
          y = $745[1];
        }
        if ($T(area.mob_at(x, y))) {
          continue;
        }
        m = make_folk(self.world, cid, rng, i, x, y);
        $n.append(area.folk, m);
        $n.append(area.mobs, m);
      }
      return null;
    },
    city_area: function () {
      const self = this;
      return self.get_area(["city", self.city]);
    },
    go_outside: function () {
      const self = this;
      let cid, city;
      cid = self.city;
      if (((self.area.kind === "inside") && $T(self.area.city))) {
        cid = self.area.city;
      }
      city = self.get_area(["city", cid]);
      self.cache = (($746) => {
        const $r = new $D();
        let k, v;
        for (const $747 of $746) {
          const $748 = $u($747);
          k = $748[0];
          v = $748[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.enter(city, $or(self.city_pos.get(cid), () => city.start));
      self.say($fmt1("You step out into %s.", district(cid, ...self.pos)), "info");
      self.after_outside();
      return null;
    },
    after_outside: function () {
      const self = this;
      let cid, day;
      cid = self.city;
      day = $get(self.clock(), 0);
      if (($in(cid, self.strips) && !$in(("chased:" + cid), self.flags))) {
        self.flags.add(("chased:" + cid));
        self.say("A car pulls away from the kerb as you come out. ORCUS knows what you're carrying.", "bad");
        self.start_chase();
      } else if (($in(("alert:" + cid), self.flags) && !$in($fmt("chased:%s:%d", [cid, day]), self.flags) && (cid !== "london"))) {
        self.flags.add($fmt("chased:%s:%d", [cid, day]));
        self.say("Two men in dark glasses get into a car as you come out. You're being followed.", "bad");
        self.start_chase();
      }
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
        if (((area.kind_of === "club") && $in($get(self.clock(), 1), $b.range(4, 18)))) {
          self.say("It's quiet at this hour; the tables open in the evening.", "info");
        }
        return null;
      }
      if ((kind === "checkpoint")) {
        self.checkpoint(x, y);
        return null;
      }
      if ((kind === "ferry")) {
        self.pos = $b.list($get(link, 1));
        $K(self.pass_time, self, [10], {quiet: true});
        self.say("You ride the Star Ferry across the harbour, ten minutes and ten cents.", "info");
        self.sound.play("door");
        self.render();
        return null;
      }
      self.at_lead($get(link, 1), x, y);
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
      self.say($fmt1("You go down into %s.", $get($n.split(area.name, ","), 0)), "info");
      self.enter(area, area.start, "stairs");
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, area, key, pos;
      {
        const $750 = self.area.key;
        const $751 = $u($750);
        _ = $751[0];
        lid = $751[1];
        level = $751[2];
      }
      if (($add(level, delta) === 0)) {
        if ((lid === "lair")) {
          self.open_menu($fmt1("The charter plane is waiting at the landing stage. Fly back to %s?", $get($get(CITIES, $or(self.lair_from, () => "london")), "name")), [["Yes, fly back", (() => self.fly_to($or(self.lair_from, () => "london")))], ["No, stay", (() => null)]]);
          return null;
        }
        {
          const $752 = self.surface;
          const $753 = $u($752);
          key = $753[0];
          pos = $753[1];
        }
        self.cache = (($754) => {
          const $r = new $D();
          let k, v;
          for (const $755 of $754) {
            const $756 = $u($755);
            k = $756[0];
            v = $756[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You climb back up, into the air.", "info");
        self.enter(area, pos, "stairs");
        if ((area.kind === "city")) {
          self.after_outside();
        }
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You climb %s to level %d.", [((delta > 0) ? "down" : "up"), $add(level, delta)]), "info");
      self.enter(area, ((delta > 0) ? area.start : $attr(area, "down")), "stairs");
      return null;
    },
    the: $static((mob) => {
      return (($T(mob.boss) || $T(mob.role)) ? mob.name : ("the " + mob.name));
    }),
    pc_of: $static((p, name) => {
      let c, lv, f, base;
      c = $get(p, "chars");
      if ($in(name, CHARS)) {
        return $get(c, name);
      }
      lv = $get(p, "levels").get(name, 0);
      if ((name === "Seduction")) {
        return (Math.floor($add($get(c, "WIL"), $get(p, "levels").get("Charisma", 0)) / 2) + lv);
      }
      f = $get(SKILLS, name);
      base = (($b.len(f) === 1) ? $get(c, $get(f, 0)) : Math.floor($add($get(c, $get(f, 0)), $get(c, $get(f, 1))) / 2));
      return $add(base, lv);
    }),
    pc: function (name) {
      const self = this;
      return self.pc_of(self.p, name);
    },
    speed: function () {
      const self = this;
      let c;
      c = $get(self.p, "chars");
      return speed_of($get(c, "PER"), $get(c, "DEX"));
    },
    wound_penalty: function () {
      const self = this;
      return $min2(3, $get(self.p, "wounds"));
    },
    ease: function (name, ef) {
      const self = this;
      let p;
      p = self.p;
      ef = $sub(ef, self.wound_penalty());
      if (($in(name, SKILLS) && ($get(p, "levels").get(name, 0) === 0))) {
        ef = (ef - 3);
      }
      if ((name === "Lockpicking")) {
        if ($T($get(p, "items").get("lockpicks"))) {
          ef = (ef + 1);
        }
        if ($T(self.has_gadget("Skeleton Key"))) {
          ef = (ef + 2);
        }
      }
      if (((name === "Charisma" || name === "Seduction" || name === "Gambling") && $in($fmt("taste:%s:%d", [self.city, $get(self.clock(), 0)]), self.flags))) {
        ef = (ef + 1);
      }
      return ef;
    },
    check: $f(function (name, ef = 5, quiet = false, hero = false, label = null) {
      const self = this;
      let p, pc, e, sc, r, q;
      p = self.p;
      pc = self.pc(name);
      e = $max2(0.5, $min2(10, self.ease(name, ef)));
      sc = success_chance(pc, e);
      r = random.randint(1, 100);
      q = quality(sc, r);
      if (!$T(quiet)) {
        self.say($fmt("[%s %d x EF %s = %d: %d, %s]", [($T(label) ? label : name), pc, $fmt1("%g", e), sc, r, $get(QUALITY_NAMES, q)]), "roll");
      }
      if (((q === 1) && !$in(name, COMBAT_SKILLS))) {
        { const $757 = p, $758 = "hero"; $set($757, $758, ($get($757, $758) + 1)); }
        self.say($fmt1("Excellent! A Hero Point (%d).", $get(p, "hero")), "gold");
      }
      if (($T(q) && $in(name, SKILLS) && !$in(name, $get(p, "checks")))) {
        $n.append($get(p, "checks"), name);
      }
      if ((!$T(q) && $T(hero))) {
        q = self.hero_save();
      }
      return q;
    }, ["name", "ef", "quiet", "hero", "label"]),
    hero_save: function () {
      const self = this;
      let p;
      p = self.p;
      if ((($get(p, "hero") > 0) && $T(self.hero_auto))) {
        { const $759 = p, $760 = "hero"; $set($759, $760, ($get($759, $760) - 1)); }
        self.tally("hero");
        self.say($fmt1("You spend a Hero Point: somehow, it works. (%d left)", $get(p, "hero")), "gold");
        return 4;
      }
      return 0;
    },
    best_check: $f(function (names, ef = 5, hero = false) {
      const self = this;
      let best;
      best = $b.max(names, ((s) => $mul(self.pc(s), $max2(0.5, self.ease(s, ef)))), null);
      return [$K(self.check, self, [best, ef], {hero: hero}), best];
    }, ["names", "ef", "hero"]),
    char_check: $f(function (ch, ef = 5, label = null, hero = false) {
      const self = this;
      return $K(self.check, self, [ch, ef], {label: ($T(label) ? label : $get(CHAR_NAMES, ch)), hero: hero});
    }, ["ch", "ef", "label", "hero"]),
    npc_roll: $static((pc, ef = 5) => {
      return quality(success_chance(pc, ef), random.randint(1, 100));
    }),
    has_gadget: function (g) {
      const self = this;
      return ($get(self.p, "gadgets").get(g, 0) !== 0);
    },
    rank: function () {
      const self = this;
      let n;
      n = $b.len(self.returned);
      return $get((($763) => {
        const $r = [];
        let need, r;
        for (const $764 of $763) {
          const $765 = $u($764);
          need = $765[0];
          r = $765[1];
          if (!((n >= need))) continue;
          $r.push(r);
        }
        return $r;
      })(RANKS), -1);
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
      return $fmt("%s %d %s 1965, %d:%02d %s", [t.strftime("%a"), t.day, t.strftime("%b"), ($modn((t.hour - 1), 12) + 1), t.minute, ((t.hour < 12) ? "am" : "pm")]);
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before;
      before = self.phase();
      self.turn = $iadd(self.turn, minutes);
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It is %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      self.night_and_day();
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
      }
      return null;
    }, ["minutes", "quiet"]),
    night_and_day: function () {
      const self = this;
      let city, night, here, folk, m, px, py;
      city = self.cache.get(["city", self.city]);
      if ((!$T(city) || !($b.hasattr(city, "folk")))) {
        return null;
      }
      night = (self.phase() === "night");
      here = $getattr(self, "area", null);
      folk = (($766) => {
        const $r = [];
        let m;
        for (const $767 of $766) {
          m = $767;
          if (!((!$T(night) || $T(m.night_owl)))) continue;
          $r.push(m);
        }
        return $r;
      })(city.folk);
      city.mobs = (($768) => {
        const $r = [];
        let m;
        for (const $769 of $768) {
          m = $769;
          if (!((!$in(m, city.folk) || $in(m, folk)))) continue;
          $r.push(m);
        }
        return $r;
      })(city.mobs);
      for (const $770 of folk) {
        m = $770;
        if ((!$in(m, city.mobs) && !($T(city.mob_at(m.x, m.y))))) {
          $n.append(city.mobs, m);
        }
      }
      if ((!$T(night) && !$in(("alert:" + self.city), self.flags))) {
        {
          const $771 = ((here === city) ? self.pos : [-99, -99]);
          const $772 = $u($771);
          px = $772[0];
          py = $772[1];
        }
        city.mobs = (($773) => {
          const $r = [];
          let m;
          for (const $774 of $773) {
            m = $774;
            if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6)))) continue;
            $r.push(m);
          }
          return $r;
        })(city.mobs);
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "ready_fire"), "r R", $attr(self, "reload"), "g G c C", $attr(self, "gadget_menu"), "p P", $attr(self, "casebook")])));
    },
    next_page: function () {
      const self = this;
      let pages;
      pages = $getattr(self, "pages", null);
      if (($in(self.overlay, ["casebook", "won", "doom"]) && $T(pages) && (self.page < ($b.len(pages) - 1)))) {
        self.page = (self.page + 1);
        self.overlay_text = $get(pages, self.page);
        self.render();
        return true;
      }
      return false;
    },
    move: function (dx, dy) {
      const self = this;
      let p, a, x, y, mob, t, link, slow, behind, label, desc;
      if (!($T(self.ready()))) {
        return null;
      }
      { const $775 = self.p, $776 = self.area;
        p = $775;
        a = $776;
      }
      $set(p, "cover", false);
      if ($T($get(p, "held"))) {
        { const $777 = p, $778 = "held"; $set($777, $778, ($get($777, $778) - 1)); }
        self.say(($T(p.get("held_by")) ? "You fight to get free!" : "You struggle to your feet."), "bad");
        self.end_turn();
        return null;
      }
      { const $779 = $add($get(self.pos, 0), dx), $780 = $add($get(self.pos, 1), dy);
        x = $779;
        y = $780;
      }
      if (!($T(a.inside(x, y)))) {
        if ((a.kind === "inside")) {
          self.go_outside();
        } else if ((a.kind === "city")) {
          self.say($fmt1("The road out of %s. Your business is in the city; to go further, take a plane.", $get($get(CITIES, self.city), "name")), "info");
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
        } else if ($T(mob.captive)) {
          self.interrogate(mob);
        } else {
          self.start_talk(mob);
        }
        return null;
      }
      t = $get($get(a.grid, y), x);
      if ((t === "counter" || t === "bar")) {
        behind = a.mob_at($add(x, dx), $add(y, dy));
        if (($T(behind) && !$T(behind.hostile))) {
          self.start_talk(behind);
          return null;
        }
      }
      link = a.links.get([x, y]);
      if (($T(link) && $in(t, WALKABLE))) {
        self.enter_link(link, x, y);
        return null;
      }
      if (($in([x, y], a.landmark) && !$in(t, WALKABLE))) {
        {
          const $781 = $get(a.landmark, [x, y]);
          const $782 = $u($781);
          label = $782[0];
          desc = $782[1];
        }
        self.say(desc, "info");
        self.sound.play("bump");
        return null;
      }
      if (!$in(t, WALKABLE)) {
        self.touch(t, x, y);
        return null;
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
      slow = ((a.kind === "dungeon") && self.underfoot(x, y));
      self.end_turn();
      if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
        self.end_turn();
      }
      return null;
    },
    underfoot: function (x, y) {
      const self = this;
      let a, p, t, m;
      { const $783 = self.area, $784 = self.p;
        a = $783;
        p = $784;
      }
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        self.say("A tripwire! A charge goes off under your feet.", "bad");
        self.flash(x, y);
        self.enemy_hit(random.choice([3, 4, 4]), "D", "The blast");
      }
      t = $get($get(a.grid, y), x);
      if ((t === "steam")) {
        self.say("Scalding steam!", "bad");
        self.enemy_hit(4, "C", "The steam");
      } else if ((t === "lava")) {
        self.say("The rock here glows. It burns!", "bad");
        self.enemy_hit(3, "E", "The heat");
      } else if ((t === "laser")) {
        if ($T($K(self.check, self, ["Evasion", 4], {quiet: true}))) {
          self.say("You twist between the beams.", "good");
        } else {
          self.say("A beam catches you, and an alarm whoops!", "bad");
          self.enemy_hit(4, "D", "The laser");
          for (const $786 of a.mobs) {
            m = $786;
            if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 14))) {
              m.aware = true;
            }
          }
        }
      } else if ((t === "pool")) {
        if ($T(self.has_gadget("Rebreather"))) {
          return false;
        }
        self.say("You wade through black water.", "info");
        return true;
      }
      return false;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, now, pos, mob, px, py, tx, ty, left;
      { const $787 = self.p, $788 = self.area;
        p = $787;
        a = $788;
      }
      before = self.phase();
      self.turn = (self.turn + 1);
      now = self.phase();
      if (!$eq(now, before)) {
        if ((a.kind === "city")) {
          self.say($mod($get($d(["dawn", "Dawn comes up grey over %s.", "day", "The sun is up over %s.", "dusk", "The lights come on across %s.", "night", "Night in %s. ORCUS likes the dark."]), now), $get($get(CITIES, self.city), "name")), "info");
        }
        self.night_and_day();
      }
      for (const $789 of $b.list(a.smoke)) {
        pos = $789;
        { const $790 = a.smoke, $791 = pos; $set($790, $791, ($get($790, $791) - 1)); }
        if (($get(a.smoke, pos) <= 0)) {
          $del(a.smoke, pos);
        }
      }
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
        return null;
      }
      if ((a.kind === "dungeon")) {
        {
          const $792 = self.pos;
          const $793 = $u($792);
          px = $793[0];
          py = $793[1];
        }
        for (const $794 of $b.list(a.traps)) {
          const $795 = $u($794);
          tx = $795[0];
          ty = $795[1];
          if (((($b.abs($sub(tx, px)) + $b.abs($sub(ty, py))) <= 2) && (random.random() < (self.pc("Sixth Sense") / 50.0)))) {
            a.traps.discard([tx, ty]);
            $set(a.items, [tx, ty], "trap");
            self.say("Your Sixth Sense stops you: a tripwire.", "info");
          }
        }
        if ((($get(a.key, 1) === "lair") && ($mod(self.turn, 30) === 0))) {
          left = (DEADLINE - self.turn);
          self.say($fmt("A loudspeaker: 'Launch minus %d hours, %d minutes.'", [Math.floor(left / 60), $modn(left, 60)]), "bad");
        }
      }
      self.render();
      for (const $796 of $b.list(a.mobs)) {
        mob = $796;
        if (($T(self.overlay) || ($get(self.p, "wounds") >= 4))) {
          return null;
        }
        if ((!$in(mob, a.mobs) || (self.area !== a))) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.monster_act(mob);
        } else if (!$T(mob.captive)) {
          self.wander(mob);
        }
      }
      self.attacked = false;
      if ((a.kind === "city")) {
        self.spawn_city();
      }
      self.listen();
      self.daily_paper();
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
      if ($in("bound", traits)) {
        return (t === "pool");
      }
      if ($in(t, WATER)) {
        return $in("swim", traits);
      }
      if ((a.kind === "city")) {
        return $in(t, CITY_GROUND);
      }
      if ((a.kind === "inside")) {
        return $in(t, INSIDE_FLOOR);
      }
      if (((t === "pool") && $in("swim", traits))) {
        return true;
      }
      return ($in(t, DUNGEON_FLOOR) && !(t === "stairs_up" || t === "stairs_down"));
    },
    monster_act: function (mob) {
      const self = this;
      let e, diff, steps, _;
      e = $get(ENEMIES, mob.kind);
      if ($T(mob.asleep)) {
        mob.asleep = (mob.asleep - 1);
        if (!$T(mob.asleep)) {
          self.say($fmt1("%s wakes up, groggy.", cap(self.the(mob))), "bad");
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
      diff = $sub(self.speed(), $attr(e, "speed"));
      if (((diff > 0) && $T(mob.aware) && $lt(random.random(), $mul(0.15, diff)))) {
        return null;
      }
      steps = ($in("fast", e.traits) ? 2 : 1);
      for (let $797 = 0, $797e = steps; $797 < $797e; $797 += 1) {
        _ = $797;
        if ((!$in(mob, self.area.mobs) || ($get(self.p, "wounds") >= 4))) {
          return null;
        }
        if ($T(self.monster_step(mob, e))) {
          return null;
        }
      }
      return null;
    },
    in_smoke: function (x, y) {
      const self = this;
      return $in([x, y], self.area.smoke);
    },
    monster_step: function (mob, e) {
      const self = this;
      let a, px, py, dx, dy, dist, order, sx, sy, sc;
      a = self.area;
      {
        const $798 = self.pos;
        const $799 = $u($798);
        px = $799[0];
        py = $799[1];
      }
      { const $800 = $sub(px, mob.x), $801 = $sub(py, mob.y);
        dx = $800;
        dy = $801;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (($T(self.in_smoke(px, py)) || $T(self.in_smoke(mob.x, mob.y)))) {
        mob.aware = false;
        self.drift(mob);
        return false;
      }
      if (!$T(mob.aware)) {
        sc = $min2(95, success_chance(self.pc("Stealth"), (4 + ((self.phase() === "night") ? 1 : 0))));
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 8) && $gt(random.randint(1, 100), sc)))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ($in("coward", e.traits)) {
        mob.flee = 3;
      }
      if ((mob.flee > 0)) {
        mob.flee = Math.max(0, (mob.flee - 1));
        for (const $802 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $803 = $u($802);
          sx = $803[0];
          sy = $803[1];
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
      if ($in("bound", e.traits)) {
        return false;
      }
      if (($T($attr(e, "fire")) && $in("ranged", e.traits) && ((dx === 0) || (dy === 0)) && (dist <= 7) && $T(self.line_clear(a, mob.x, mob.y, px, py)) && !((($804) => {
        let c;
        for (const $805 of $804) {
          c = $805;
          if ($T(self.in_smoke(...c))) return true;
        }
        return false;
      })(self.line_path([mob.x, mob.y], [px, py]))) && (random.random() < 0.45))) {
        self.monster_ranged(mob, dist);
        return true;
      }
      if (($in("surrender", e.traits) && (mob.wounds >= 2) && !$T(mob.boss) && (random.random() < 0.25))) {
        mob.flee = 6;
        self.say($fmt1("%s turns to run!", cap(self.the(mob))), "info");
        return false;
      }
      order = ((dist <= 14) ? $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null) : [random.choice(DIRS)]);
      for (const $806 of $slice(order, null, 2)) {
        const $807 = $u($806);
        sx = $807[0];
        sy = $807[1];
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          break;
        }
      }
      return false;
    },
    wander: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if (((mob.roam == null) || (random.random() > 0.3))) {
        return null;
      }
      {
        const $808 = random.choice(DIRS);
        const $809 = $u($808);
        dx = $809[0];
        dy = $809[1];
      }
      { const $810 = $add(mob.x, dx), $811 = $add(mob.y, dy);
        x = $810;
        y = $811;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !((($812) => {
        let ex, ey;
        for (const $813 of $812) {
          const $814 = $u($813);
          ex = $814[0];
          ey = $814[1];
          if ($in([$add(x, ex), $add(y, ey)], a.links)) return true;
        }
        return false;
      })(DIRS)) && ((mob.home == null) || (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 6)))) {
        { const $815 = x, $816 = y;
          mob.x = $815;
          mob.y = $816;
        }
      }
      return null;
    },
    listen: function () {
      const self = this;
      let px, py, m, ef;
      {
        const $817 = self.pos;
        const $818 = $u($817);
        px = $818[0];
        py = $818[1];
      }
      for (const $819 of self.area.mobs) {
        m = $819;
        if (($T(m.hostile) && !$T(m.heard) && !$in([m.x, m.y], self.visible) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 9))) {
          m.heard = true;
          ef = ($in("stealthy", $get(ENEMIES, m.kind).traits) ? 3 : 5);
          if ($T($K(self.check, self, ["Sixth Sense", ef], {quiet: true}))) {
            self.say($fmt1("Your Sixth Sense prickles: someone %s.", where([px, py], [m.x, m.y])), "bad");
          }
        }
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, cid, px, py, alert, rate, kinds, _, x, y;
      a = self.area;
      cid = self.city;
      if ((cid === "london")) {
        return null;
      }
      {
        const $821 = self.pos;
        const $822 = $u($821);
        px = $822[0];
        py = $822[1];
      }
      a.mobs = (($823) => {
        const $r = [];
        let m;
        for (const $824 of $823) {
          m = $824;
          if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 26)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      alert = $in(("alert:" + cid), self.flags);
      rate = ((0.03 * (1 + ($get(self.p, "fame") / 10.0))) * ($T(alert) ? 2 : 1));
      if ($eq($get(self.p, "disguised"), $get(self.clock(), 0))) {
        rate = (rate / 3);
      }
      if ((((self.phase() !== "night") && !$T(alert)) || (random.random() > rate))) {
        return null;
      }
      if (($b.sum((($825) => {
        const $r = [];
        let m;
        for (const $826 of $825) {
          m = $826;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (2 + Math.floor($get(self.clock(), 0) / 3)))) {
        return null;
      }
      kinds = ["hood", "gunman"];
      if (($get(self.clock(), 0) >= 4)) {
        kinds = $iadd(kinds, ["gunman", "assassin"]);
      }
      if ((cid === "tokyo")) {
        kinds = $iadd(kinds, ["karateka"]);
      }
      for (let $827 = 0, $827e = 20; $827 < $827e; $827 += 1) {
        _ = $827;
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
      return $get(WEAPONS, $get(self.p, "weapon"));
    },
    hth_dc: function () {
      const self = this;
      return shift_class(hth_class($get($get(self.p, "chars"), "STR")), (!($T($attr(self.weapon(), "fire"))) ? self.weapon().adj : 0));
    },
    attack: function (mob) {
      const self = this;
      let p, w, ef, q, dc;
      p = self.p;
      w = self.weapon();
      if ((!$T(mob.aware) && !$T(mob.boss) && $T(self.has_gadget("Wire Watch")))) {
        self.takedown(mob);
        return null;
      }
      if ($T($attr(w, "fire"))) {
        if (($get(p, "loaded").get($get(p, "weapon"), 0) > 0)) {
          self.shoot(mob, 1);
          return null;
        }
        self.say("Click. Empty.", "bad");
        if ($T($K(self.reload, self, [], {free: true}))) {
          return null;
        }
      }
      self.attacked = true;
      ef = ((5 + (!$T(mob.aware) ? 2 : 0)) + (($T(mob.stun) || $T(mob.asleep)) ? 2 : 0));
      q = self.check("Hand-to-Hand", ef);
      if (!$T(q)) {
        self.say($fmt1("You swing at %s and miss.", self.the(mob)), "info");
        self.sound.play("miss");
        mob.aware = true;
        return null;
      }
      dc = (!($T($attr(w, "fire"))) ? self.hth_dc() : hth_class($get($get(p, "chars"), "STR")));
      self.harm(mob, wound_level(q, dc), "hand", $fmt1("You hit %s", self.the(mob)));
      return null;
    },
    harm: function (mob, wl, how, text) {
      const self = this;
      let e, q;
      e = $get(ENEMIES, mob.kind);
      mob.aware = true;
      self.flash(mob.x, mob.y);
      if ((wl === 0)) {
        if ((how === "hand")) {
          q = self.npc_roll(e.hth, 8);
          if (!$T(q)) {
            mob.stun = roll("1d6");
            self.say((text + ": they go down, dazed."), "good");
          } else {
            self.say((text + ", but they shake it off."), "info");
          }
        } else {
          q = self.npc_roll(e.wil, 8);
          if (!$T(q)) {
            mob.stun = 1;
            self.say((text + ": they duck, pinned down."), "good");
          } else {
            self.say((text + ", a graze."), "info");
          }
        }
        self.sound.play("hit");
        return null;
      }
      if (($T(mob.boss) && (mob.survival > 0) && ($add(mob.wounds, wl) >= 4))) {
        mob.survival = (mob.survival - 1);
        wl = Math.max(1, (wl - 1));
        self.say($fmt1("%s twists aside at the last instant!", cap(self.the(mob))), "bad");
      }
      mob.wounds = $iadd(mob.wounds, wl);
      self.say($fmt("%s: %s.", [text, $get(WOUND_NAMES, $min2(5, wl))]), "good");
      if ((mob.wounds >= 5)) {
        $K(self.down, self, [mob], {dead: true});
        return null;
      }
      if ((mob.wounds >= 4)) {
        $K(self.down, self, [mob], {dead: false});
        return null;
      }
      self.sound.play("hit");
      if (!($T(self.npc_roll(e.wil, $get(PAIN_EF, $min2(3, mob.wounds)))))) {
        mob.stun = roll("1d3");
        self.say($fmt1("%s falls, clutching the wound.", cap(self.the(mob))), "good");
        if (($in("surrender", e.traits) && !$T(mob.boss) && (random.random() < 0.5))) {
          self.surrender(mob);
        }
      }
      return null;
    },
    surrender: function (mob) {
      const self = this;
      mob.hostile = false;
      mob.captive = true;
      mob.tile = "downed";
      mob.title = ("a captured " + $n.replace($get(ENEMIES, mob.kind).name, "ORCUS ", ""));
      self.tally("downs");
      self.say($fmt1("%s puts up their hands. (Walk into them to ask questions.)", cap(self.the(mob))), "good");
      return null;
    },
    tally: function (key, n = 1) {
      const self = this;
      let t;
      t = self.tallies;
      $set(t, key, $add(t.get(key, 0), n));
      return null;
    },
    down: $f(function (mob, dead) {
      const self = this;
      let a, e;
      a = self.area;
      e = $get(ENEMIES, mob.kind);
      self.tally("downs");
      self.sound.play("kill");
      if ($T(mob.strip)) {
        $set(a.items, [mob.x, mob.y], "film");
        self.say($fmt1("Something falls from %s: a canister of microfilm.", self.the(mob)), "gold");
        self.flags.add(("boss:" + mob.strip));
      }
      if ($T($getattr(mob, "chairman", false))) {
        self.flags.add("chairman_dead");
        self.learn("unmasked");
        self.say("The Chairman of ORCUS is finished.", "quest");
      }
      if (($T(dead) || !$in("human", e.traits) || $T(mob.boss))) {
        if ($in(mob, a.mobs)) {
          $n.remove(a.mobs, mob);
        }
        self.say($fmt("%s %s.", [cap(self.the(mob)), (($T(dead) && $in("human", e.traits)) ? "is dead" : ($in("human", e.traits) ? "is down, and out of it" : "is finished"))]), "good");
        if (($in("human", e.traits) && !$in([mob.x, mob.y], a.items))) {
          $set(a.items, [mob.x, mob.y], "body");
        }
        return null;
      }
      mob.hostile = false;
      mob.captive = true;
      mob.tile = "downed";
      mob.title = ("an unconscious " + $n.replace(e.name, "ORCUS ", ""));
      self.say($fmt1("%s goes down, out cold.", cap(self.the(mob))), "good");
      return null;
    }, ["mob", "dead"]),
    monster_attack: function (mob) {
      const self = this;
      let e, name, ef, q;
      e = $get(ENEMIES, mob.kind);
      name = cap(self.the(mob));
      ef = (5 - ($T($get(self.p, "cover")) ? 2 : 0));
      q = self.npc_roll(e.hth, ef);
      if (!$T(q)) {
        self.say($fmt("%s goes for you with %s, and misses.", [name, $attr(e, "weapon")]), "info");
        self.sound.play("miss");
        return null;
      }
      $K(self.enemy_hit, self, [q, e.hdc, $fmt("%s, with %s", [name, $attr(e, "weapon")])], {hand: true});
      if (($in("grab", e.traits) && ($get(self.p, "wounds") < 4))) {
        $set(self.p, "held", 1);
        $set(self.p, "held_by", true);
        self.say($fmt1("%s gets a grip on you!", name), "bad");
      }
      return null;
    },
    monster_ranged: function (mob, dist) {
      const self = this;
      let e, name, ef, gas, q;
      e = $get(ENEMIES, mob.kind);
      name = cap(self.the(mob));
      ef = (((5 - ($T($get(self.p, "cover")) ? 2 : 0)) - ((dist > 4) ? 1 : 0)) + ((dist <= 2) ? 1 : 0));
      gas = $in("gas", e.traits);
      self.sound.play(($T(gas) ? "spell" : "shot"));
      self.fly(self.line_path([mob.x, mob.y], $b.tuple(self.pos)), ($T(gas) ? "gas" : "bullet"));
      q = self.npc_roll($attr(e, "fire"), ef);
      if (!$T(q)) {
        self.say($fmt("%s fires %s at you, and misses.", [name, $attr(e, "weapon")]), "info");
        return null;
      }
      if ($T(gas)) {
        self.say($fmt("%s sprays you with %s!", [name, $attr(e, "weapon")]), "bad");
        if (!($T($K(self.char_check, self, ["WIL", 6], {label: "Willpower, holding your breath"})))) {
          $set(self.p, "held", 2);
          $set(self.p, "held_by", false);
          self.say("You choke and stagger, helpless.", "bad");
        }
        if ((q <= 2)) {
          self.enemy_hit(q, e.dc, name);
        }
        return null;
      }
      self.enemy_hit(q, e.dc, $fmt("%s, with %s", [name, $attr(e, "weapon")]));
      return null;
    },
    enemy_hit: $f(function (q, dc, text, hand = false) {
      const self = this;
      let p, wl;
      p = self.p;
      wl = wound_level(q, dc);
      while (($T(self.hero_auto) && ($get(p, "hero") > 0) && $T(q) && ($add($get(p, "wounds"), $max2(0, wl)) >= 4))) {
        { const $833 = p, $834 = "hero"; $set($833, $834, ($get($833, $834) - 1)); }
        self.tally("hero");
        q = ((q < 4) ? (q + 1) : 0);
        wl = ($T(q) ? wound_level(q, dc) : null);
        self.say($fmt("A Hero Point (%d left): %s", [$get(p, "hero"), ($T(q) ? "it only grazes you." : "somehow it misses you entirely!")]), "gold");
      }
      if ((wl == null)) {
        return null;
      }
      self.hurt(wl, text, hand);
      return null;
    }, ["q", "dc", "text", "hand"]),
    hurt: function (wl, text, hand = false) {
      const self = this;
      let p;
      p = self.p;
      self.flash(...self.pos);
      self.sound.play("hurt");
      if ((self.abort != null)) {
        $set(self.abort, "hit", true);
      }
      if ((wl === 0)) {
        self.say($fmt1("%s: you're stunned!", text), "bad");
        if (!($T(self.char_check(($T(hand) ? "STR" : "WIL"), 8)))) {
          $set(p, "held", ($T(hand) ? roll("1d3") : 1));
          $set(p, "held_by", false);
          self.say(($T(hand) ? "You're down, seeing stars." : "You're pinned down by the fire."), "bad");
        }
        return null;
      }
      $set(p, "wounds", $min2(5, $add($get(p, "wounds"), wl)));
      self.say($fmt("%s: a %s! You are %s.", [text, $n.lower($get(WOUND_NAMES, $min2(5, wl))), $get(WOUND_SHORT, $get(p, "wounds"))]), "bad");
      if (($get(p, "wounds") >= 5)) {
        self.agent_lost("dead");
        return null;
      }
      if (($get(p, "wounds") >= 4)) {
        self.collapse();
        return null;
      }
      if (!($T($K(self.char_check, self, ["WIL", $get(PAIN_EF, $min2(3, $get(p, "wounds")))], {label: "Pain Resistance"})))) {
        $set(p, "held", 1);
        $set(p, "held_by", false);
        self.say("You go down, clutching the wound.", "bad");
      }
      return null;
    },
    collapse: function () {
      const self = this;
      let p;
      p = self.p;
      self.abort = null;
      self.walking = null;
      self.chase = null;
      self.say("The world goes dark...", "bad");
      self.sound.play("death");
      if ((self.area.kind === "dungeon")) {
        self.deathtrap();
        return null;
      }
      self.wake_in_sickbay();
      return null;
    },
    wake_in_sickbay: function () {
      const self = this;
      let p, cid, sid, area;
      p = self.p;
      self.cache = (($836) => {
        const $r = new $D();
        let k, v;
        for (const $837 of $836) {
          const $838 = $u($837);
          k = $838[0];
          v = $838[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      cid = ($in(self.city, CITIES) ? self.city : "london");
      self.city = cid;
      $K(self.pass_time, self, [(6 * 60)], {quiet: true});
      if (($in("won", self.flags) || (self.turn >= DEADLINE))) {
        return null;
      }
      $set(p, "wounds", 3);
      $set(p, "held", 0);
      sid = ((cid === "london") ? "hq" : "embassy");
      area = self.get_area(["bld", cid, sid]);
      $set(self.city_pos, cid, $b.list(self.door_of(cid, sid)));
      { const $840 = area, $841 = $b.list(self.bed_spot(area));
        self.area = $840;
        self.pos = $841;
      }
      self.say($fmt1("You wake in a sickbay bed, %s. Someone found you in the street and knew who to call.", self.date_text()), "quest");
      self.layout();
      self.save();
      return null;
    },
    deathtrap: function () {
      const self = this;
      let lid, p, boss, text;
      lid = $get(self.area.key, 1);
      p = self.p;
      $set(p, "wounds", 4);
      $set(p, "held", 0);
      if ((lid === "lair")) {
        boss = (!$in("chairman_dead", self.flags) ? $get(SUSPECTS, $get(self.world, "chairman")).name : "the Chairman's man");
        text = $fmt1("You wake strapped beneath the exhaust of the rocket. %s smiles: 'You'll have the best seat in the house at midnight.'", boss);
      } else {
        boss = $get(ENEMIES, $get(LEADS, lid).boss).name;
        text = $get($get(CITY_TEXT, lid), "trap");
      }
      self.say(text, "bad");
      self.say($fmt1("'Do sit still,' says %s. 'It's so much tidier.'", boss), "talk");
      self.trap = $d(["lid", lid, "tries", 3]);
      self.trap_menu();
      return null;
    },
    trap_menu: function () {
      const self = this;
      let p, t, opts, g;
      p = self.p;
      t = self.trap;
      opts = [];
      for (const $842 of ["Wire Watch", "Smoke Pellets", "Limpet Mine", "Radio Lighter"]) {
        g = $842;
        if ($T(self.has_gadget(g))) {
          $n.append(opts, [$fmt1("Use the %s", g), (($g) => ((g = $g) => self.trap_try("gadget", g)))(g)]);
        }
      }
      opts = $iadd(opts, [["Work your hands free (Evasion, EF 3)", (() => self.trap_try("Evasion", 3))], ["Pick the lock with a hidden pin (Lockpicking, EF 3)", (() => self.trap_try("Lockpicking", 3))], ["Talk the guard round (Charisma, EF 3)", (() => self.trap_try("Charisma", 3))]]);
      if (($get(p, "hero") > 0)) {
        $n.append(opts, [$fmt1("Spend a Hero Point: there's always a way (%d)", $get(p, "hero")), (() => self.trap_try("hero", 0))]);
      }
      self.open_menu($fmt("The trap. %d chance%s left.", [$get(t, "tries"), (($get(t, "tries") === 1) ? "" : "s")]), opts);
      $set(self.menu, "locked", true);
      $set(self.menu, "cancel", $attr(self, "trap_menu"));
      return null;
    },
    trap_try: function (how, arg) {
      const self = this;
      let p, ok, uses, a, m;
      p = self.p;
      ok = false;
      if ((how === "gadget")) {
        uses = $get(p, "gadgets").get(arg, 0);
        if ((uses > 0)) {
          $set($get(p, "gadgets"), arg, (uses - 1));
        }
        self.tally("gadgets");
        if ((arg === "Radio Lighter")) {
          self.say("You click the lighter three times. Twenty minutes later the station's people come through the wall with a cutting torch.", "gold");
          self.tally("escapes");
          self.trap = null;
          self.extract();
          return null;
        }
        self.say($get($d(["Wire Watch", "You pull the wire from the winder and saw through the straps.", "Smoke Pellets", "You crack a pellet with your heel; in the smoke you slip your bonds.", "Limpet Mine", "You set the mine against the bolts and roll away."]), arg), "gold");
        ok = true;
      } else if ((how === "hero")) {
        { const $843 = p, $844 = "hero"; $set($843, $844, ($get($843, $844) - 1)); }
        self.tally("hero");
        self.say("A Hero Point. The guard bends too close; a loose screw; a sharp edge. You're free.", "gold");
        ok = true;
      } else {
        ok = $T(self.check(how, arg));
      }
      if ($T(ok)) {
        self.tally("escapes");
        self.trap = null;
        $set(p, "wounds", 3);
        self.say("You're out, and very much alive. Heavily wounded, but alive.", "quest");
        a = self.area;
        self.pos = $b.list(a.start);
        for (const $845 of a.mobs) {
          m = $845;
          m.aware = false;
        }
        self.sound.play("level");
        self.render();
        return null;
      }
      { const $846 = self.trap, $847 = "tries"; $set($846, $847, ($get($846, $847) - 1)); }
      if (($get(self.trap, "tries") <= 0)) {
        self.trap = null;
        self.say("It isn't enough. Not this time.", "bad");
        self.agent_lost("dead");
        return null;
      }
      self.say("No good. It's getting closer.", "bad");
      self.trap_menu();
      return null;
    },
    extract: function () {
      const self = this;
      let cid, sid, area;
      cid = ($in(self.city, CITIES) ? self.city : $or(self.lair_from, () => "london"));
      self.city = cid;
      self.cache = (($848) => {
        const $r = new $D();
        let k, v;
        for (const $849 of $848) {
          const $850 = $u($849);
          k = $850[0];
          v = $850[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      $K(self.pass_time, self, [60], {quiet: true});
      sid = ((cid === "london") ? "hq" : "embassy");
      area = self.get_area(["bld", cid, sid]);
      $set(self.city_pos, cid, $b.list(self.door_of(cid, sid)));
      $set(self.p, "held", 0);
      { const $852 = area, $853 = $b.list(self.bed_spot(area));
        self.area = $852;
        self.pos = $853;
      }
      self.say($fmt1("An hour later you are at %s, with a cup of tea.", area.name), "quest");
      self.layout();
      self.save();
      return null;
    },
    agent_lost: function (why) {
      const self = this;
      let p, d, days;
      p = self.p;
      self.busy = false;
      self.abort = null;
      self.chase = null;
      self.menu = null;
      self.end_talk();
      self.walking = null;
      self.lost_count = (self.lost_count + 1);
      d = self.now().day;
      $n.append(self.fallen, $d(["name", $get(p, "name"), "bg", $get(p, "bg"), "city", self.place_name(), "date", $fmt("%s the %d%s", [self.now().strftime("%A"), d, ((($854) => (10 <= $854) && ($854 <= 20))($mod(d, 100)) ? "th" : $d([1, "st", 2, "nd", 3, "rd"]).get($mod(d, 10), "th"))])]));
      self.sound.play("death");
      days = Math.max(0, Math.floor((DEADLINE - self.turn) / DAY));
      self.overlay = "lost";
      self.overlay_text = $fmt("%s IS DEAD.\n\nIn %s, on %s. The newspapers will\ncall it an accident. The Admiral will know better.\n\nBut the mission is not over. Another agent\ntakes up the file.\n%d days remain before midnight on Sunday.\n\nPress any key to brief the next agent.", [$n.upper($get(p, "name")), self.place_name(), $get($get(self.fallen, -1), "date"), days]);
      self.save();
      self.render();
      return null;
    },
    successor: function () {
      const self = this;
      self.overlay = null;
      if ($T($getattr(self, "headless", false))) {
        self.successor_go(null);
        return null;
      }
      self.ask_agent($attr(self, "successor_go"), "The next agent");
      return null;
    },
    successor_go: function (who) {
      const self = this;
      let name, sex, attracted, bg, chars, area, cid;
      if ((who == null)) {
        who = self.default_agent();
      }
      {
        const $855 = who;
        const $856 = $u($855);
        name = $856[0];
        sex = $856[1];
        attracted = $856[2];
        bg = $856[3];
        chars = $856[4];
      }
      self.p = self.make_agent(name, sex, self.p.get("attracted", "F"), bg, chars);
      if ($T(self.strips)) {
        self.say("Your predecessor's strips of microfilm were found, and are in London now.", "quest");
        for (const $857 of $b.list(self.strips)) {
          cid = $857;
          $K(self.hand_in, self, [cid], {quiet: true});
        }
      }
      self.cache = $d([]);
      self.surface = null;
      self.reset_view();
      self.city = "london";
      $K(self.pass_time, self, [(($modn(((24 + 9) - self.now().hour), 24) * 60) || DAY)], {quiet: true});
      area = self.get_area(["bld", "london", "hq"]);
      { const $860 = area, $861 = $b.list(area.start);
        self.area = $860;
        self.pos = $861;
      }
      $set(self.city_pos, "london", $b.list(self.door_of("london", "hq")));
      self.say($fmt("%s, %s, is shown into the Admiral's outer office and handed a file with a black border. %s.", [$get(self.p, "name"), $n.lower(bg), self.date_text()]), "quest");
      self.layout();
      self.save();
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
      self.chase = null;
      self.end_talk();
      self.overlay = "doom";
      { const $862 = self.end_pages(false), $863 = 0;
        self.pages = $862;
        self.page = $863;
      }
      self.overlay_text = $get(self.pages, 0);
      self.sound.play("horror");
      self.render();
      return null;
    },
    show_won: function () {
      const self = this;
      self.overlay = "won";
      self.pages = self.end_pages(true);
      self.page = 0;
      self.overlay_text = $get(self.pages, 0);
      self.render();
      return null;
    },
    ready_fire: function () {
      const self = this;
      let p, w, guns;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      w = self.weapon();
      if (!($T($attr(w, "fire")))) {
        guns = (($864) => {
          const $r = [];
          let g;
          for (const $865 of $864) {
            g = $865;
            if (!($T($attr($get(WEAPONS, g), "fire")))) continue;
            $r.push(g);
          }
          return $r;
        })($get(p, "weapons"));
        if (!$T(guns)) {
          self.say("You have no gun.", "info");
          return null;
        }
        $set(p, "weapon", $get(guns, -1));
        self.say($fmt1("You draw your %s.", $get(guns, -1)), "info");
        w = self.weapon();
      }
      if (($get(p, "loaded").get($get(p, "weapon"), 0) <= 0)) {
        if (!($T(self.reload()))) {
          self.say($fmt1("You have no %s.", w.ammo), "bad");
        }
        return null;
      }
      self.aim = ["fire"];
      self.say("Fire which way? (arrow keys, or tap)", "info");
      return null;
    },
    reload: $f(function (free = false) {
      const self = this;
      let p, w, have, need, n;
      p = self.p;
      w = self.weapon();
      if (!($T($attr(w, "fire")))) {
        return false;
      }
      have = $get(p, "items").get(w.ammo, 0);
      need = $sub(w.cap, $get(p, "loaded").get($get(p, "weapon"), 0));
      if (((need <= 0) || (have <= 0))) {
        if (((need <= 0) && !$T(free))) {
          self.say("It's loaded.", "info");
        }
        return false;
      }
      n = $min2(need, have);
      $set($get(p, "items"), w.ammo, $sub(have, n));
      $set($get(p, "loaded"), $get(p, "weapon"), $add($get(p, "loaded").get($get(p, "weapon"), 0), n));
      self.say($fmt("You reload the %s (%d).", [$get(p, "weapon"), $get($get(p, "loaded"), $get(p, "weapon"))]), "info");
      if (!$T(free)) {
        self.end_turn();
      }
      return true;
    }, ["free"]),
    aimed: function (dx, dy) {
      const self = this;
      let what;
      what = self.aim;
      self.aim = null;
      if (($get(what, 0) === "fire")) {
        self.fire(dx, dy);
      } else if (($get(what, 0) === "dart")) {
        self.dart(dx, dy);
      }
      return null;
    },
    target_in_line: function (dx, dy, reach) {
      const self = this;
      let a, x, y, path, _, mob;
      a = self.area;
      {
        const $866 = self.pos;
        const $867 = $u($866);
        x = $867[0];
        y = $867[1];
      }
      path = [];
      for (let $868 = 0, $868e = reach; $868 < $868e; $868 += 1) {
        _ = $868;
        { const $869 = $add(x, dx), $870 = $add(y, dy);
          x = $869;
          y = $870;
        }
        if ((!($T(a.inside(x, y))) || $in($get($get(a.grid, y), x), a.opaque) || (!$in($get($get(a.grid, y), x), WALKABLE) && !$in($get($get(a.grid, y), x), WATER) && !$in($get($get(a.grid, y), x), ["counter", "table", "cardtable", "crate", "safe", "bar", "desk", "console", "pool"])))) {
          break;
        }
        $n.append(path, [x, y]);
        if ($in([x, y], a.smoke)) {
          break;
        }
        mob = a.mob_at(x, y);
        if ($T(mob)) {
          return [mob, path];
        }
      }
      return [null, path];
    },
    fire: function (dx, dy) {
      const self = this;
      let w, mob, path, shots, _, dist;
      w = self.weapon();
      {
        const $871 = self.target_in_line(dx, dy, w.range);
        const $872 = $u($871);
        mob = $872[0];
        path = $872[1];
      }
      shots = (($get(self.p, "weapon") === "Machine Pistol") ? 2 : 1);
      for (let $873 = 0, $873e = shots; $873 < $873e; $873 += 1) {
        _ = $873;
        if (($get(self.p, "loaded").get($get(self.p, "weapon"), 0) <= 0)) {
          break;
        }
        if (((mob == null) || !$in(mob, self.area.mobs) || !$T(mob.hostile))) {
          { const $874 = $get(self.p, "loaded"), $875 = $get(self.p, "weapon"); $set($874, $875, ($get($874, $875) - 1)); }
          self.tally("shots");
          self.say("You fire, and hit nothing.", "info");
          self.sound.play("shot");
          self.noise();
          self.fly(path, "bullet");
          continue;
        }
        dist = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
        self.fly(path, "bullet");
        self.shoot(mob, dist);
      }
      self.end_turn();
      return null;
    },
    shoot: function (mob, dist) {
      const self = this;
      let p, w, ef, pc, e, sc, r, q;
      p = self.p;
      w = self.weapon();
      self.attacked = true;
      self.tally("shots");
      { const $876 = $get(p, "loaded"), $877 = $get(p, "weapon"); $set($876, $877, ($get($876, $877) - 1)); }
      self.sound.play(($T(w.silent) ? "miss" : "shot"));
      self.noise(w.silent);
      if (!$T(mob.hostile)) {
        self.say("You hold your fire: that's a person.", "info");
        { const $878 = $get(p, "loaded"), $879 = $get(p, "weapon"); $set($878, $879, ($get($878, $879) + 1)); }
        return null;
      }
      ef = ((((5 + ((dist <= 2) ? 1 : 0)) - ((dist >= 6) ? 1 : 0)) + (!$T(mob.aware) ? 2 : 0)) + (($T(mob.stun) || $T(mob.asleep)) ? 1 : 0));
      pc = self.pc("Fire Combat");
      e = $max2(0.5, $min2(10, self.ease("Fire Combat", ef)));
      sc = success_chance(pc, e);
      r = random.randint(1, 100);
      if ($ge(r, w.jam)) {
        self.say($fmt("[Fire Combat %d x EF %g = %d: %d, a jam!] The %s jams; you clear it.", [pc, e, sc, r, $get(p, "weapon")]), "bad");
        return null;
      }
      q = quality(sc, r);
      self.say($fmt("[Fire Combat %d x EF %g = %d: %d, %s]", [pc, e, sc, r, $get(QUALITY_NAMES, q)]), "roll");
      if (($T(q) && !$in("Fire Combat", $get(p, "checks")))) {
        $n.append($get(p, "checks"), "Fire Combat");
      }
      if (!$T(q)) {
        self.say($fmt1("You fire at %s and miss.", self.the(mob)), "info");
        mob.aware = true;
        return null;
      }
      self.harm(mob, wound_level(q, w.dc), "fire", $fmt1("You shoot %s", self.the(mob)));
      return null;
    },
    noise: function (silent = false) {
      const self = this;
      let a, px, py, m, fine;
      a = self.area;
      {
        const $880 = self.pos;
        const $881 = $u($880);
        px = $881[0];
        py = $881[1];
      }
      for (const $882 of a.mobs) {
        m = $882;
        if (($T(m.hostile) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= ($T(silent) ? 4 : 14)))) {
          m.aware = true;
        }
      }
      if (($T(silent) || (a.kind !== "city") || (self.phase() === "night") || (($883) => {
        let m;
        for (const $884 of $883) {
          m = $884;
          if (!$in([m.x, m.y], self.visible)) continue;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs))) {
        return null;
      }
      { const $885 = self.p, $886 = "fame"; $set($885, $886, ($get($885, $886) + 1)); }
      if (!($T($K(self.check, self, ["Charisma", 5], {quiet: true})))) {
        fine = ((self.city === "moscow") ? 25 : 10);
        $set(self.p, "cash", Math.max(0, ($get(self.p, "cash") - fine)));
        self.say($fmt1("Police whistles! You talk fast, show a diplomatic passport, and pay £%d all the same.", fine), "bad");
      }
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
    gadget_menu: function () {
      const self = this;
      let p, items, g, uses, passive;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      for (const $888 of $b.sorted($get(p, "gadgets").items(), null, null)) {
        const $889 = $u($888);
        g = $889[0];
        uses = $889[1];
        if (($get($get(GADGETS, g), 0) == null)) {
          continue;
        }
        if ((uses === 0)) {
          continue;
        }
        $n.append(items, [$fmt("%s (%d): %s", [g, uses, $get($get(GADGETS, g), 1)]), (($g) => ((g = $g) => self.use_gadget(g)))(g)]);
      }
      passive = (($890) => {
        const $r = [];
        let g, u;
        for (const $891 of $890) {
          const $892 = $u($891);
          g = $892[0];
          u = $892[1];
          if (!(($get($get(GADGETS, g), 0) == null))) continue;
          $r.push(g);
        }
        return $r;
      })($get(p, "gadgets").items());
      if (!$T(items)) {
        self.say($fmt1("You have no gadgets to use%s.", ($T(passive) ? $fmt1(" (%s work by themselves)", $n.join(", ", $b.sorted(passive, null, null))) : "")), "info");
        return null;
      }
      self.open_menu("Which gadget?", $add(items, [["Never mind", (() => null)]]));
      return null;
    },
    spend_gadget: function (g) {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "gadgets").get(g, 0) > 0)) {
        { const $893 = $get(p, "gadgets"), $894 = g; $set($893, $894, ($get($893, $894) - 1)); }
      }
      self.tally("gadgets");
      return null;
    },
    use_gadget: function (g) {
      const self = this;
      let a, x, y, dx, m, dy, targets, tx, ty, q;
      a = self.area;
      {
        const $895 = self.pos;
        const $896 = $u($895);
        x = $896[0];
        y = $896[1];
      }
      if ((g === "Smoke Pellets")) {
        self.spend_gadget(g);
        for (let $897 = -1, $897e = 2; $897 < $897e; $897 += 1) {
          dx = $897;
          for (let $898 = -1, $898e = 2; $898 < $898e; $898 += 1) {
            dy = $898;
            if ($T(a.inside((x + dx), (y + dy)))) {
              $set(a.smoke, [(x + dx), (y + dy)], 3);
            }
          }
        }
        for (const $899 of a.mobs) {
          m = $899;
          if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 3))) {
            m.aware = false;
          }
        }
        self.say("You crush a pellet. White smoke boils up all around you.", "good");
        self.sound.play("potion");
        self.end_turn();
      } else if ((g === "Dart Pen")) {
        self.aim = ["dart"];
        self.say("Fire the dart which way?", "info");
      } else if ((g === "Limpet Mine")) {
        targets = (($900) => {
          const $r = [];
          let dx, dy;
          for (const $901 of $900) {
            const $902 = $u($901);
            dx = $902[0];
            dy = $902[1];
            if (!(($T(a.inside($add(x, dx), $add(y, dy))) && $in($get($get(a.grid, $add(y, dy)), $add(x, dx)), ["gate", "safe", "console"])))) continue;
            $r.push([$add(x, dx), $add(y, dy)]);
          }
          return $r;
        })(DIRS);
        if (!$T(targets)) {
          self.say("Nothing here worth blowing up.", "info");
          return null;
        }
        {
          const $903 = $get(targets, 0);
          const $904 = $u($903);
          tx = $904[0];
          ty = $904[1];
        }
        self.spend_gadget(g);
        q = $K(self.check, self, ["Demolitions", 6], {hero: true});
        self.sound.play("fire");
        self.flash(tx, ty);
        for (const $906 of a.mobs) {
          m = $906;
          if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 14))) {
            m.aware = true;
          }
        }
        if (!$T(q)) {
          self.say("The mine goes off with a flat bang and does nothing but tell everyone you're here.", "bad");
        } else if (($get($get(a.grid, ty), tx) === "console")) {
          self.blow_console();
          return null;
        } else if (($get($get(a.grid, ty), tx) === "safe")) {
          $K(self.open_loot, self, [tx, ty], {forced: true});
          return null;
        } else {
          $set($get(a.grid, ty), tx, "rubble");
          self.say("The gate goes up in a cloud of dust.", "good");
        }
        self.end_turn();
      } else if ((g === "Radio Lighter")) {
        if ((a.kind !== "dungeon")) {
          self.say("Better saved for a real emergency.", "info");
          return null;
        }
        self.spend_gadget(g);
        self.say("You click the lighter three times and wait.", "info");
        self.extract();
      }
      return null;
    },
    dart: function (dx, dy) {
      const self = this;
      let mob, path, dist, q;
      {
        const $908 = self.target_in_line(dx, dy, 6);
        const $909 = $u($908);
        mob = $909[0];
        path = $909[1];
      }
      self.spend_gadget("Dart Pen");
      self.fly(path, "dart");
      if (((mob == null) || !$T(mob.hostile))) {
        self.say("The dart flies off into the dark.", "info");
        self.end_turn();
        return null;
      }
      dist = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      q = self.check("Fire Combat", ((5 + ((dist <= 2) ? 1 : 0)) + (!$T(mob.aware) ? 2 : 0)));
      if (!$T(q)) {
        self.say($fmt1("The dart misses %s.", self.the(mob)), "info");
      } else if ($T(mob.boss)) {
        mob.stun = 2;
        self.say($fmt1("%s pulls the dart out and staggers.", cap(self.the(mob))), "good");
      } else {
        self.say($fmt1("The dart takes %s in the neck; they fold up and sleep.", self.the(mob)), "good");
        mob.hostile = false;
        mob.captive = true;
        mob.tile = "downed";
        mob.title = ("a sleeping " + $n.replace($get(ENEMIES, mob.kind).name, "ORCUS ", ""));
        self.tally("downs");
      }
      self.end_turn();
      return null;
    },
    takedown: function (mob) {
      const self = this;
      let q;
      q = self.check("Stealth", 5);
      if ($T(q)) {
        self.say($fmt1("You loop the wire over %s's head from behind. A moment later they're asleep, and quiet.", self.the(mob)), "good");
        self.tally("gadgets");
        $K(self.down, self, [mob], {dead: false});
      } else {
        self.say($fmt1("%s turns just in time!", cap(self.the(mob))), "bad");
        mob.aware = true;
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, n, w, wp;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      for (const $911 of ["first aid kit", "brandy", "disguise kit"]) {
        n = $911;
        if ($T($get(p, "items").get(n))) {
          $n.append(items, [$fmt("%s (%d): %s", [cap(n), $get($get(p, "items"), n), $get(ITEMS, n)]), (($n) => ((n = $n) => self.use(n)))(n)]);
        }
      }
      for (const $912 of $get(p, "weapons")) {
        w = $912;
        if (!$eq(w, $get(p, "weapon"))) {
          wp = $get(WEAPONS, w);
          $n.append(items, [$fmt("Ready %s (%s%s)", [w, ($T($attr(wp, "fire")) ? $fmt1("class %s", wp.dc) : $fmt1("class %s", shift_class(hth_class($get($get(p, "chars"), "STR")), wp.adj))), ($T($attr(wp, "fire")) ? $fmt1(", %d loaded", $get(p, "loaded").get(w, 0)) : "")]), (($w) => ((w = $w) => self.ready_weapon(w)))(w)]);
        }
      }
      $n.append(items, [$fmt1("Hero Points: %s", ($T(self.hero_auto) ? "spend them when it matters (on)" : "keep them (off)")), $attr(self, "toggle_hero")]);
      self.open_menu("Use what?", $add(items, [["Never mind", (() => null)]]));
      return null;
    },
    toggle_hero: function () {
      const self = this;
      self.hero_auto = !$T(self.hero_auto);
      self.say($fmt1("Hero Points will %s.", ($T(self.hero_auto) ? "be spent when a roll that matters fails, or a bullet would put you down" : "be kept, whatever happens")), "info");
      self.save();
      return null;
    },
    ready_weapon: function (w) {
      const self = this;
      $set(self.p, "weapon", w);
      self.say(((w === "Fists") ? $fmt1("You ready your %s.", $n.lower(w)) : $fmt1("You ready the %s.", w)), "info");
      self.render_chrome();
      return null;
    },
    use: function (n) {
      const self = this;
      let p, q;
      p = self.p;
      if ((n === "first aid kit")) {
        if (($get(p, "wounds") <= 0)) {
          self.say("You aren't hurt.", "info");
          return null;
        }
        { const $913 = $get(p, "items"), $914 = n; $set($913, $914, ($get($913, $914) - 1)); }
        if ($T(self.check("First Aid", 5))) {
          { const $915 = p, $916 = "wounds"; $set($915, $916, ($get($915, $916) - 1)); }
          self.say($fmt1("You dress the wound. You are %s.", $get(WOUND_SHORT, $get(p, "wounds"))), "good");
        } else {
          self.say("You fumble the dressing; little good comes of it.", "info");
        }
      } else if ((n === "brandy")) {
        { const $917 = $get(p, "items"), $918 = n; $set($917, $918, ($get($917, $918) - 1)); }
        $set(p, "held", 0);
        self.say("A long pull of brandy. Your head clears.", "good");
        self.sound.play("potion");
      } else if ((n === "disguise kit")) {
        q = self.check("Disguise", 6);
        { const $919 = $get(p, "items"), $920 = n; $set($919, $920, ($get($919, $920) - 1)); }
        if ($T(q)) {
          $set(p, "disguised", $get(self.clock(), 0));
          self.say("Spectacles, a moustache, a different walk. Nobody who knows your face would know you today.", "good");
        } else {
          self.say("You look like yourself in a false moustache.", "info");
        }
      }
      if (($get(p, "items").get(n) === 0)) {
        $del($get(p, "items"), n);
      }
      self.end_turn();
      return null;
    },
    search: function () {
      const self = this;
      let a, px, py, near, traps, pos;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $921 = self.pos;
        const $922 = $u($921);
        px = $922[0];
        py = $922[1];
      }
      near = (($923) => {
        const $r = [];
        let x, y;
        for (const $924 of $923) {
          const $925 = $u($924);
          x = $925[0];
          y = $925[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.hidden);
      traps = (($926) => {
        const $r = [];
        let x, y;
        for (const $927 of $926) {
          const $928 = $u($927);
          x = $928[0];
          y = $928[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.traps);
      self.say("You search carefully.", "info");
      if (!($T(self.char_check("PER", 5)))) {
        self.say("You find nothing.", "info");
      } else {
        for (const $929 of near) {
          pos = $929;
          $set(a.items, pos, $n.pop(a.hidden, pos));
        }
        for (const $930 of traps) {
          pos = $930;
          a.traps.discard(pos);
          $set(a.items, pos, "trap");
        }
        if (($T(near) || $T(traps))) {
          self.say(($T(near) ? "You find something!" : "You find a tripwire."), "gold");
        } else {
          self.say("There's nothing here to find.", "info");
        }
      }
      if (!((($931) => {
        let m;
        for (const $932 of $931) {
          m = $932;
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
    step_on: function (x, y) {
      const self = this;
      let a, p, thing, key, lid, n, w, kind;
      { const $933 = self.area, $934 = self.p;
        a = $933;
        p = $934;
      }
      thing = a.items.get([x, y]);
      if ((!$T(thing) || (thing === "trap"))) {
        return null;
      }
      if ((thing === "body")) {
        key = $fmt("body:%s:%d:%d", [a.key, x, y]);
        if (!$in(key, self.flags)) {
          self.flags.add(key);
          self.say("A body. Someone who worked for ORCUS, and doesn't any more.", "info");
        }
        return null;
      }
      $del(a.items, [x, y]);
      if ((thing === "film")) {
        lid = a.lead;
        $n.append(self.strips, lid);
        self.flags.add(("strip:" + lid));
        self.tally("strips");
        { const $935 = self.p, $936 = "fame"; $set($935, $936, ($get($935, $936) + 1)); }
        self.say($fmt1("You take the %s strip of microfilm: a few frames of ORCUS's plan, cut from the reel. Get it to a Head of Station, or to the Admiral.", $get($get(CITIES, lid), "name")), "quest");
        self.sound.play("quest");
      } else if ((thing === "note")) {
        self.say($getattr(a, "note", "A scrap of paper, illegible."), "talk");
        self.hear($getattr(a, "note", ""));
      } else if ((thing === "papers")) {
        self.read_papers();
      } else if ((thing === "cash")) {
        n = roll("2d10+5");
        { const $937 = p, $938 = "cash"; $set($937, $938, $iadd($get($937, $938), n)); }
        self.say($fmt1("You find £%d in a drawer.", n), "gold");
        self.sound.play("gold");
      } else if ((thing === "ammo")) {
        w = self.weapon();
        kind = ($T($attr(w, "fire")) ? w.ammo : random.choice($b.list(AMMO)));
        n = Math.floor($get($get(AMMO, kind), 0) / 2);
        $set($get(p, "items"), kind, $add($get(p, "items").get(kind, 0), n));
        self.say($fmt("You find %d %s.", [n, kind]), "gold");
        self.sound.play("gold");
      } else if ((thing === "kit")) {
        $set($get(p, "items"), "first aid kit", ($get(p, "items").get("first aid kit", 0) + 1));
        self.say("You find a first aid kit.", "gold");
        self.sound.play("gold");
      } else if ((thing === "key")) {
        self.say("You find a key.", "gold");
      }
      return null;
    },
    read_papers: function () {
      const self = this;
      let w, here, unknown, c, q;
      w = self.world;
      here = $getattr(self.area, "lead", null);
      unknown = (($939) => {
        const $r = [];
        let c;
        for (const $940 of $939) {
          c = $940;
          if (!((!$eq(c, here) && !$in(("known:" + c), self.flags)))) continue;
          $r.push(c);
        }
        return $r;
      })($get(w, "cities"));
      self.say("A sheaf of ORCUS papers: invoices, rotas, a menu.", "info");
      if (($T(unknown) && (random.random() < 0.6))) {
        c = random.choice(unknown);
        self.say($fmt("And an address book. Under %s: %s.", [$n.upper($get($get(CITIES, c), "name")), front_name(c)]), "gold");
        self.learn((c + "_known"));
      }
      if ($T(self.has_gadget("Signet Camera"))) {
        q = self.check("Photography", 6);
        if ($T(q)) {
          self.tally("research");
          { const $941 = self.p, $942 = "xp"; $set($941, $942, ($get($941, $942) + 1)); }
          self.say("Click: the signet camera has it all, for the Registry.", "good");
        }
      }
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, kind;
      a = self.area;
      kind = $getattr(a, "kind_of", null);
      if (((t === "files") && (kind === "hq" || kind === "embassy"))) {
        self.research_menu();
      } else if ((t === "files")) {
        self.say("Locked filing cabinets.", "info");
      } else if ((t === "bed")) {
        self.bed_menu();
      } else if ((t === "crate" || t === "safe")) {
        self.open_loot(x, y);
      } else if ((t === "gate")) {
        self.gate(x, y);
      } else if ((t === "console")) {
        self.console(x, y);
      } else if (((t === "case") && (kind === "hq"))) {
        self.say("A glass case of the Workshop's failures: an exploding bowler hat, a parachute umbrella, a very small submarine.", "info");
      } else if ((t === "case")) {
        self.say("A rack of rifles, chained.", "info");
      } else if ((t === "cardtable" || t === "roulette")) {
        self.say("The tables: talk to the croupier to play.", "info");
      } else if ((t === "telex")) {
        self.say("The teleprinter chatters: London, to every station: HESPERUS. ALL PRIORITY.", "info");
      } else if ((t === "rack")) {
        self.say("Racks of suits and dresses.", "info");
      } else if ((t === "phonebox")) {
        self.say("A red telephone box. You could call London, but London would only say: hurry.", "info");
      } else if ((t === "bus" || t === "taxi" || t === "scooter")) {
        self.say($get($d(["bus", "A red double-decker, ticking over.", "taxi", "A yellow cab. The driver is reading the racing results.", "scooter", "A scooter, its key still in it. Tempting."]), t), "info");
      } else if ((t === "kiosk" || t === "cafe" || t === "stall")) {
        self.say($get($d(["kiosk", "A newspaper kiosk, plastered with posters.", "cafe", "Café tables. Everyone is watching everyone else.", "stall", "A market stall. The man wants to sell you something."]), t), "info");
      } else if ((t === "berlinwall" || t === "sand_w" || t === "watchtower")) {
        self.say("The Wall, the death strip, the towers. Crossing here would end in a burst of fire. Use Checkpoint Charlie.", "bad");
      } else if ((t === "kremlin_w")) {
        self.say("The red walls of the Kremlin. You aren't invited.", "info");
      } else if ((t === "palace_w")) {
        self.say("The walls of the Imperial Palace, behind its moat.", "info");
      } else if ((t === "neon" || t === "neon2" || t === "billboard")) {
        self.say("Neon, buzzing.", "info");
      } else if ((t === "statue" || t === "monument" || t === "obelisk" || t === "fountain")) {
        self.say($get($d(["statue", "A statue of someone important, and a pigeon.", "monument", "A monument to the workers.", "obelisk", "An Egyptian obelisk, older than the city around it.", "fountain", "A fountain, full of coins."]), t), "info");
      } else if ((t === "water")) {
        self.say("The water is cold and deep.", "info");
        self.sound.play("bump");
      } else if ($n.startswith(t, "b_")) {
        self.say("Private property.", "info");
        self.sound.play("bump");
      } else {
        self.bump();
      }
      return null;
    },
    open_loot: $f(function (x, y, forced = false) {
      const self = this;
      let a, t, r, q;
      a = self.area;
      if (!$in([x, y], a.loot)) {
        self.bump();
        return null;
      }
      t = $get($get(a.grid, y), x);
      if (((t === "safe") && !$T(forced))) {
        q = self.check("Lockpicking", 4);
        self.turn = (self.turn + 3);
        if (!$T(q)) {
          self.say("The dial won't give up its secret.", "info");
          self.end_turn();
          return null;
        }
      }
      a.loot.discard([x, y]);
      $set($get(a.grid, y), x, "rubble");
      self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(a.key, 1), $get(a.key, 2), x, y]));
      self.say($fmt1("You open the %s.", ((t === "safe") ? "safe" : "crate")), "info");
      r = random.random();
      if ((r < 0.3)) {
        self.step_reward("papers");
      } else if ((r < 0.75)) {
        self.step_reward(random.choice(["cash", "ammo", "kit"]));
      } else {
        self.say("Machine parts, and nothing you can use.", "info");
      }
      self.end_turn();
      return null;
    }, ["x", "y", "forced"]),
    step_reward: function (thing) {
      const self = this;
      let a;
      a = self.area;
      $set(a.items, $b.tuple(self.pos), thing);
      self.step_on(...self.pos);
      return null;
    },
    gate: function (x, y) {
      const self = this;
      let opts;
      opts = [[$fmt1("Pick the lock (Lockpicking x EF 4: %d%%)", $min2(99, success_chance(self.pc("Lockpicking"), self.ease("Lockpicking", 4)))), (() => self.try_gate(x, y, "pick"))], [$fmt1("Force it (Strength x EF 2: %d%%)", $min2(99, success_chance(self.pc("STR"), self.ease("STR", 2)))), (() => self.try_gate(x, y, "force"))]];
      if ($T(self.has_gadget("Limpet Mine"))) {
        $n.append(opts, ["Blow it with a Limpet Mine (G)", (() => self.use_gadget("Limpet Mine"))]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu("A steel gate, locked. Beyond it, the heart of the place.", opts);
      return null;
    },
    try_gate: function (x, y, how) {
      const self = this;
      let a, ok, m;
      a = self.area;
      if ((how === "pick")) {
        ok = $K(self.check, self, ["Lockpicking", 4], {hero: true});
      } else {
        ok = self.char_check("STR", 2);
        if (!$T(ok)) {
          for (const $944 of a.mobs) {
            m = $944;
            if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 12))) {
              m.aware = true;
            }
          }
          self.say("The clang echoes.", "bad");
        }
      }
      if ($T(ok)) {
        $set($get(a.grid, y), x, "dfloor");
        self.say("The gate swings open.", "good");
        self.sound.play("door");
      } else {
        self.say("It holds.", "info");
      }
      self.end_turn();
      return null;
    },
    at_lead: function (lid, x, y) {
      const self = this;
      let t, bonus, chance, opts;
      t = $get(CITY_TEXT, lid);
      if (!$in(("known:" + lid), self.flags)) {
        self.say($get(t, "closed"), "info");
        return null;
      }
      if (($in(lid, self.returned) || $in(lid, self.strips))) {
        self.say("You have what was down there.", "info");
        self.open_menu("Go down anyway?", [["Yes", (() => self.descend(lid))], ["No", (() => null)]]);
        return null;
      }
      if ($in(("open:" + lid), self.flags)) {
        self.descend(lid);
        return null;
      }
      if ($T($get(self.p, "items").get($get(t, "key")))) {
        self.say($fmt1("You use %s.", $get(t, "key")), "good");
        self.flags.add(("open:" + lid));
        self.descend(lid);
        return null;
      }
      bonus = (($in(("code:" + lid), self.flags) ? 2 : 0) + ($in(("bonus:" + lid), self.flags) ? 1 : 0));
      chance = (skill, ef) => {
        return $min2(99, success_chance(self.pc(skill), self.ease(skill, (ef + bonus))));
      };
      opts = [[$fmt1("Pick the lock (Lockpicking: %d%%)", chance("Lockpicking", 4)), (() => self.try_lead(lid, "Lockpicking", (4 + bonus)))], [$fmt1("Talk your way in (Charisma: %d%%)", chance("Charisma", 3)), (() => self.try_lead(lid, "Charisma", (3 + bonus)))]];
      if ($eq($get(self.p, "disguised"), $get(self.clock(), 0))) {
        $n.append(opts, [$fmt1("Walk in as someone else (Disguise: %d%%)", chance("Disguise", 6)), (() => self.try_lead(lid, "Disguise", (6 + bonus)))]);
      }
      if ((self.phase() === "night")) {
        $n.append(opts, [$fmt1("Slip in in the dark (Stealth: %d%%)", chance("Stealth", 5)), (() => self.try_lead(lid, "Stealth", (5 + bonus)))]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu($get(t, "entry"), opts);
      return null;
    },
    try_lead: function (lid, skill, ef) {
      const self = this;
      let q;
      q = $K(self.check, self, [skill, ef], {hero: true});
      self.turn = (self.turn + 10);
      if ($T(q)) {
        self.flags.add(("open:" + lid));
        self.say("You're in.", "good");
        self.descend(lid);
        return null;
      }
      self.say("No luck, and ten minutes gone.", "info");
      if ((skill === "Charisma" || skill === "Disguise")) {
        self.flags.add(("alert:" + lid));
        self.say("Someone has had a good look at your face. ORCUS will be looking for you now.", "bad");
      }
      self.end_turn();
      return null;
    },
    checkpoint: function (x, y) {
      const self = this;
      let east, side, opts;
      east = $gt($get(self.pos, 0), x);
      side = ($T(east) ? "West" : "East");
      opts = [];
      if ($T($get(self.p, "items").get("forged papers"))) {
        $n.append(opts, ["Show your forged papers", (() => self.cross(x, y, "papers"))]);
      }
      opts = $iadd(opts, [["Bluff it out in another name (Charisma, EF 3)", (() => self.cross(x, y, "Charisma"))], ["Go through in disguise (Disguise, EF 5)", (() => self.cross(x, y, "Disguise"))]]);
      $n.append(opts, ["Turn back", (() => null)]);
      self.open_menu($fmt1("Checkpoint Charlie: a hut, sandbags, and the barrier into the %s. 'Papers.'", side), opts);
      return null;
    },
    cross: function (x, y, how) {
      const self = this;
      let east, q;
      if ((how === "papers")) {
        q = self.check("Charisma", 8);
      } else if (((how === "Disguise") && !$eq($get(self.p, "disguised"), $get(self.clock(), 0)))) {
        q = self.check("Disguise", 3);
      } else {
        q = $K(self.check, self, [how, ((how === "Charisma") ? 3 : 5)], {hero: true});
      }
      $K(self.pass_time, self, [20], {quiet: true});
      if (!$T(q)) {
        self.say("'Nein.' The guard waves you back, and writes something down.", "bad");
        self.flags.add("alert:berlin");
        self.render();
        return null;
      }
      east = $lt($get(self.pos, 0), x);
      self.pos = ($T(east) ? [(x + 3), y] : [(x - 2), y]);
      self.say($fmt1("The barrier lifts. You walk into %s Berlin.", ($T(east) ? "East" : "West")), "good");
      self.sound.play("door");
      self.render();
      return null;
    },
    research_menu: function () {
      const self = this;
      let a, topics, ef;
      a = self.area;
      topics = $b.sorted((($948) => {
        const $r = [];
        let t;
        for (const $949 of $948) {
          t = $949;
          if (!(($in(t, RESEARCH) && !$in(("research:" + t), self.flags)))) continue;
          $r.push(t);
        }
        return $r;
      })(self.topics), null, null);
      if (!$T(topics)) {
        self.say("You don't know what you're looking for. Words in CAPITALS that people mention can be looked up.", "info");
        return null;
      }
      ef = ((a.kind_of === "hq") ? 6 : 4);
      self.open_menu($fmt("Look up what? (Intelligence x EF %d: %d%%, about an hour)", [ef, $min2(99, success_chance(self.pc("INT"), self.ease("INT", ef)))]), $add((($950) => {
        const $r = [];
        let t;
        for (const $951 of $950) {
          t = $951;
          $r.push([$n.title(t), (($t) => ((t = $t) => self.research(t, ef)))(t)]);
        }
        return $r;
      })(topics), [["Nothing", (() => null)]]));
      return null;
    },
    research: function (topic, ef) {
      const self = this;
      let cid, text, effect;
      {
        const $952 = $get(RESEARCH, topic);
        const $953 = $u($952);
        cid = $953[0];
        text = $953[1];
        effect = $953[2];
      }
      if (!($T(self.char_check("INT", ef)))) {
        self.pass_time(30);
        self.say("Half an hour of carbon copies and nothing.", "info");
        self.render();
        return null;
      }
      self.pass_time(60);
      self.tally("research");
      self.flags.add(("research:" + topic));
      self.say("An hour later, you find it:", "info");
      self.say(fill(text, self.world, cid), "talk");
      self.hear(text);
      if (($T(cid) && (cid !== "london") && !$in(cid, $get(self.world, "cities")))) {
        self.say($fmt1("(An old file. ORCUS isn't working in %s this time.)", $get($get(CITIES, cid), "name")), "info");
      } else if (($T(effect) && $n.endswith(effect, "_known"))) {
        self.learn(effect);
      } else if ($T(effect)) {
        self.flags.add(effect);
        self.say("(Worth knowing when you meet them.)", "info");
      }
      self.render();
      return null;
    },
    bed_menu: function () {
      const self = this;
      let a, kind, cid;
      a = self.area;
      kind = $getattr(a, "kind_of", "");
      cid = a.city;
      if ((kind === "flat")) {
        self.open_menu("Your own bed.", [["Sleep until morning", (() => self.sleep(true))], ["Rest four hours", (() => self.sleep(false))], ["Not now", (() => null)]]);
      } else if (((kind === "hotel") && $in($fmt("room:%s:%d", [cid, $get(self.clock(), 0)]), self.flags))) {
        self.open_menu("Your hotel room.", [["Sleep until morning", (() => self.sleep(true))], ["Rest four hours", (() => self.sleep(false))], ["Not now", (() => null)]]);
      } else if ((kind === "hotel")) {
        self.say("These rooms are let. Ask the desk clerk for one.", "info");
      } else if ((kind === "embassy" || kind === "hq")) {
        self.say("A sickbay bed. Ask the doctor.", "info");
      } else {
        self.say("Someone else's bed.", "info");
      }
      return null;
    },
    sleep: $f(function (night, heal = 1) {
      const self = this;
      let p, h, hours;
      p = self.p;
      h = self.now().hour;
      if ($T(night)) {
        hours = ($modn(((24 + 7) - h), 24) || 24);
        if ((hours > 14)) {
          hours = 4;
        }
      } else {
        hours = 4;
      }
      self.say($fmt("You sleep %d hour%s.", [hours, ((hours === 1) ? "" : "s")]), "info");
      $K(self.pass_time, self, [$mul(hours, 60)], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "held", 0);
      if ((hours >= 6)) {
        if ($T($get(p, "wounds"))) {
          $set(p, "wounds", $max2(0, $sub($get(p, "wounds"), heal)));
        }
        self.say($fmt("You wake, %s. You are %s.", [self.date_text(), $get(WOUND_SHORT, $get(p, "wounds"))]), "good");
        self.cable();
      } else {
        self.say($fmt1("You wake, %s.", self.date_text()), "good");
      }
      self.daily_paper();
      self.render();
      return null;
    }, ["night", "heal"]),
    door_of: function (cid, sid) {
      const self = this;
      let city;
      city = self.get_area(["city", cid]);
      return $or(door_step(city, ["bld", cid, sid]), () => city.start);
    },
    learn: function (cid) {
      const self = this;
      if ($in(cid, self.clues)) {
        return null;
      }
      $n.append(self.clues, cid);
      if ($n.endswith(cid, "_known")) {
        self.flags.add(("known:" + $slice(cid, null, -6)));
      }
      self.say("(Your journal has a new entry. J reads it.)", "quest");
      self.sound.play("gold");
      return null;
    },
    hear: function (text) {
      const self = this;
      let words, w;
      words = re.findall("\\b[A-Z][A-Z'\\-]{2,}\\b", text);
      self.heard = (($955) => {
        const $r = [];
        let w;
        for (const $956 of $955) {
          w = $956;
          if (!(!(w === "BYE" || w === "STOP" || w === "ALL" || w === "PRIORITY"))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      for (const $957 of words) {
        w = $957;
        if ($in(w, RESEARCH)) {
          self.topics.add(w);
        }
      }
      return null;
    },
    speaker: function (mob) {
      const self = this;
      return (($T(mob.known) || $in(mob.role, ["admiral", "suspect", "fatale"])) ? mob.name : cap(mob.title));
    },
    npc_say: function (mob, text) {
      const self = this;
      text = fill(text, self.world, mob.city);
      self.say($fmt("%s: %s", [self.speaker(mob), text]), "talk");
      self.hear(text);
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let e, greet, cid;
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      if ((mob.role === "admiral")) {
        self.admiral_greet(mob);
        if ($T(self.overlay)) {
          self.end_talk();
          return null;
        }
        self.talk_menu();
        return null;
      }
      if ((mob.role === "suspect")) {
        self.flags.add(("met:" + mob.suspect));
        self.say($fmt("You meet %s, %s. You notice %s.", [mob.name, mob.title, $get(SUSPECTS, mob.suspect).tell]), "info");
      } else if ($T(mob.known)) {
        self.say($fmt("You meet %s, %s.", [mob.name, mob.title]), "info");
      } else {
        self.say($fmt1("You meet %s.", mob.title), "info");
      }
      e = $attr(mob, "errand");
      greet = mob.greet;
      if (((e != null) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) {
        greet = "Oh, it's you. Did you manage it?";
      }
      self.npc_say(mob, ($T(self.closed(mob)) ? "We're closed. Come back in the morning." : greet));
      if (((mob.role === "chief") && $T(self.strips))) {
        for (const $959 of $b.list(self.strips)) {
          cid = $959;
          self.hand_in(cid);
        }
      }
      for (const $960 of $get(self.world, "errands")) {
        e = $960;
        if (($eq(e.get("to"), mob.role) && $eq($get(e, "city"), mob.city))) {
          self.deliver(mob, e);
        }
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
      if (($in(mob.shop, CLOSES) && (self.phase() === "night"))) {
        return true;
      }
      return ((mob.shop === "casino") && $in($get(self.clock(), 1), $b.range(4, 18)));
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
        items = (($961) => {
          const $r = [];
          let i, label, price, _;
          for (const $962 of $961) {
            const $963 = $u($962);
            i = $963[0];
            const $964 = $u($963[1]);
            label = $964[0];
            price = $964[1];
            _ = $964[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt1(", £%d", price) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have £%d)", $get(self.p, "cash")), items, (() => self.choose_words("")));
        return null;
      }
      words = ["NAME", "JOB", "NEWS"];
      if ($T(mob.shop)) {
        $n.append(words, "BUY");
      }
      if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
        $n.append(words, "HELP");
      }
      if ((mob.role === "admiral")) {
        words = $iadd(words, ["ORCUS", "HESPERUS", "CHAIRMAN", "STRIPS"]);
      } else if ((mob.role === "chief")) {
        words = $iadd(words, ["ORCUS", "FILES", "STRIPS"]);
      } else if ((mob.role === "fatale")) {
        $n.append(words, "DINNER");
      } else if ((mob.role === "suspect")) {
        words = $iadd(words, ["ORCUS", "GAME"]);
      }
      for (const $965 of $getattr(self, "heard", [])) {
        w = $965;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($966) => {
        const $r = [];
        let w;
        for (const $967 of $966) {
          w = $967;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, word, reply, cid, lines;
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
        self.npc_say(mob, ($in(mob.role, ["admiral", "chief"]) ? "Good luck." : random.choice(BYES)));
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
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho", "ser", "dra", "tic", "pla", "roo"]))) {
        self.list_offers(mob);
        return null;
      }
      if ((mob.role === "suspect")) {
        if ($in($slice(word, null, 4), ["orcu", "chai"])) {
          self.suspect_orcus(mob);
          return null;
        }
        if ($in($slice(word, null, 4), ["game", "play", "card", "bacc", "poke", "chem"])) {
          self.high_stakes(mob);
          return null;
        }
      }
      if (((mob.role === "fatale") && $in($slice(word, null, 4), ["dinn", "danc", "drin", "kiss", "date"]))) {
        self.seduce(mob);
        return null;
      }
      if (($in(mob.role, ["admiral", "chief"]) && $in($slice(word, null, 4), ["stri", "film", "micr"]))) {
        if ($T(self.strips)) {
          for (const $968 of $b.list(self.strips)) {
            cid = $968;
            self.hand_in(cid);
          }
          return null;
        }
        self.npc_say(mob, $fmt("London has %d of the four strips. %s", [$b.len(self.returned), ($in("final", self.flags) ? "Get to the base!" : "Bring me the rest.")]));
        return null;
      }
      reply = (($969) => {
        let k, v;
        for (const $970 of $969) {
          const $971 = $u($970);
          k = $971[0];
          v = $971[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && ($slice(word, null, 4) === "heal"))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && $T(mob.shop) && ($b.len(word) >= 4) && !($T(self.closed(mob))) && (($972) => {
        let label, _;
        for (const $973 of $972) {
          const $974 = $u($973);
          label = $974[0];
          _ = $974[1];
          _ = $974[2];
          if ($in($slice(word, null, 4), $n.lower(label))) return true;
        }
        return false;
      })(self.offers(mob)))) {
        self.list_offers(mob);
        return null;
      }
      if (((reply == null) && $in($n.upper(word), RESEARCH) && $in(mob.role, ["guest", "traveller", "patron", "local", "barkeep", "informer"]) && !$in($fmt("lc:%s:%s", [$b.id(mob), word]), self.flags))) {
        self.flags.add($fmt("lc:%s:%s", [$b.id(mob), word]));
        if ($T(self.check("Local Customs", 5))) {
          lines = (($975) => {
            const $r = [];
            let r;
            for (const $976 of $975) {
              r = $976;
              if (!($in($slice($n.upper(word), null, 4), r))) continue;
              $r.push(r);
            }
            return $r;
          })(CITY_TEXT.get(mob.city, $d([])).get("rumours", []));
          if ($T(lines)) {
            reply = $fmt1("You say the right thing in the right way. They lean closer: '%s'", random.choice(lines));
          }
        }
      }
      if ((reply == null)) {
        reply = (($977) => {
          let k, v;
          for (const $978 of $977) {
            const $979 = $u($978);
            k = $979[0];
            v = $979[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if (((reply == null) && $in($n.upper(word), RESEARCH))) {
        reply = "Couldn't tell you. Try the files at your embassy.";
      }
      if ((reply == null)) {
        reply = random.choice(["I don't know anything about that.", "Can't help you there.", "Hm? I don't follow."]);
      }
      self.reply(mob, reply);
      self.render_chrome();
      return null;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, q, used;
      if (typeof r === "string") {
        self.npc_say(mob, r);
        return null;
      }
      if ($in("skill", r)) {
        flag = r.get("flag");
        if (($T(flag) && $in(flag, self.flags))) {
          self.npc_say(mob, "I've done all I'll do for you.");
          return null;
        }
        {
          const $980 = self.best_check($get(r, "skill"));
          const $981 = $u($980);
          q = $981[0];
          used = $981[1];
        }
        if ($T(q)) {
          self.npc_say(mob, $get(r, "ok"));
          if ($T(flag)) {
            self.flags.add(flag);
          }
          if ($T(r.get("give"))) {
            $set($get(self.p, "items"), $get(r, "give"), 1);
            self.say($fmt1("You get %s.", $get(r, "give")), "gold");
          }
        } else {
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
    seduce: function (mob) {
      const self = this;
      let cid, day, p, ef, q, key;
      cid = mob.city;
      day = $get(self.clock(), 0);
      p = self.p;
      if ($in(("ally:" + cid), self.flags)) {
        self.npc_say(mob, "I've told you everything. Be careful down there. Come back to me.");
        return null;
      }
      if ($in($fmt("dinner:%s:%d", [cid, day]), self.flags)) {
        self.npc_say(mob, "Not again tonight. Tomorrow, perhaps.");
        return null;
      }
      if (($get(p, "cash") < 15)) {
        self.npc_say(mob, "Dinner? On what, darling?");
        return null;
      }
      self.flags.add($fmt("dinner:%s:%d", [cid, day]));
      { const $982 = p, $983 = "cash"; $set($982, $983, ($get($982, $983) - 15)); }
      ef = (((5 + ($T($get(p, "items").get("formal wear")) ? 1 : 0)) + (($get(p, "fame") >= 5) ? 1 : 0)) - ($in(("alert:" + cid), self.flags) ? 1 : 0));
      self.say($fmt("You ask %s to dinner. Candlelight, a band, a dance; and later the lights of %s from a balcony.", [mob.name, $get($get(CITIES, cid), "name")]), "info");
      $K(self.pass_time, self, [120], {quiet: true});
      q = $K(self.check, self, ["Seduction", ef], {hero: true});
      mob.known = true;
      if (($T(q) && (q <= 2))) {
        self.flags.add(("ally:" + cid));
        self.tally("seductions");
        self.npc_say(mob, "I don't work for them. Not any more. Not after tonight.");
        self.npc_say(mob, $n.replace($get($get(CITY_TEXT, cid), "clue"), "ORCUS's", "Their"));
        self.learn((cid + "_known"));
        key = $get($get(CITY_TEXT, cid), "key");
        $set($get(p, "items"), key, 1);
        self.say($fmt("%s presses %s into your hand.", [mob.name, key]), "gold");
      } else if ($T(q)) {
        self.tally("seductions");
        self.npc_say(mob, ("You want to know about ORCUS. I know you do. All right: " + $n.replace($get($get(CITY_TEXT, cid), "clue"), "ORCUS's", "their")));
        self.learn((cid + "_known"));
      } else {
        self.flags.add(("alert:" + cid));
        self.say($fmt("Over the brandy, %s excuses %s to make a telephone call, and doesn't come back.", [mob.name, (($get($get($get($get(self.world, "people"), cid), "fatale"), "sex") === "F") ? "herself" : "himself")]), "bad");
        self.say("ORCUS knows you're here now.", "bad");
      }
      self.render_chrome();
      return null;
    },
    high_stakes: function (mob) {
      const self = this;
      let sid, s, day, p, q, them;
      sid = mob.suspect;
      s = $get(SUSPECTS, sid);
      day = $get(self.clock(), 0);
      p = self.p;
      if ($in($fmt("cards:%s:%d", [sid, day]), self.flags)) {
        self.npc_say(mob, "Once a night is enough, darling.");
        return null;
      }
      if (($get(p, "cash") < 100)) {
        self.npc_say(mob, "A hundred pounds a hand. Come back when you can afford me.");
        return null;
      }
      self.flags.add($fmt("cards:%s:%d", [sid, day]));
      self.say($fmt("You sit down to %s with %s. A crowd gathers.", [s.game, mob.name]), "info");
      $K(self.pass_time, self, [60], {quiet: true});
      q = self.check("Gambling", 5);
      them = self.npc_roll(13, 5);
      self.say($fmt("[%s: %s]", [mob.name, $get(QUALITY_NAMES, them)]), "roll");
      if (($T(q) && (!$T(them) || $lt(q, them)))) {
        { const $987 = p, $988 = "cash"; $set($987, $988, ($get($987, $988) + 100)); }
        { const $989 = p, $990 = "fame"; $set($989, $990, ($get($989, $990) + 1)); }
        self.tally("winnings", 100);
        self.say("You win the hand, and a hundred pounds.", "gold");
        if ($eq(sid, $get(self.world, "chairman"))) {
          self.npc_say(mob, "You play as though you expect to live for ever. How charming. How brief.");
          self.flags.add(("rattled:" + sid));
        } else {
          self.flags.add(("cleared:" + sid));
          self.say($fmt("Losing, %s says too much, and you learn the real secret: %s", [mob.name, s.secret]), "info");
        }
      } else if (($T(q) && $eq(q, them))) {
        self.say("A draw. The money goes back and forth and ends where it started.", "info");
      } else {
        { const $991 = p, $992 = "cash"; $set($991, $992, ($get($991, $992) - 100)); }
        self.tally("winnings", -100);
        self.say($fmt1("%s rakes in the pot.", mob.name), "bad");
      }
      self.render_chrome();
      return null;
    },
    suspect_orcus: function (mob) {
      const self = this;
      let sid, s, chairman;
      sid = mob.suspect;
      s = $get(SUSPECTS, sid);
      chairman = $eq(sid, $get(self.world, "chairman"));
      if (($T(chairman) && ($in("photo", self.clues) || $in(("liar:" + sid), self.flags)))) {
        self.confront(mob);
        return null;
      }
      if (($in("photo", self.clues) && !$T(chairman))) {
        self.npc_say(mob, "ORCUS? Is that one of those dreadful pop groups?");
        self.say($fmt("Whoever the Chairman is, it isn't %s: no %s.", [mob.name, $get(SUSPECTS, $get(self.world, "chairman")).tell]), "info");
        self.flags.add(("cleared:" + sid));
        return null;
      }
      self.npc_say(mob, random.choice(["ORCUS? I don't believe I know them. Are they in shipping?", "Should I have heard of it? I hear of so many things.", "I'm afraid you have me at a disadvantage."]));
      if (!$in(("psych:" + sid), self.flags)) {
        self.flags.add(("psych:" + sid));
        if ($T(self.check("Sixth Sense", 5))) {
          if ($T(chairman)) {
            self.flags.add(("liar:" + sid));
            self.say($fmt1("A flicker behind the eyes, gone at once. %s is lying.", mob.name), "mad");
            self.learn("suspect");
          } else {
            self.flags.add(("honest:" + sid));
            self.say($fmt1("As far as your Sixth Sense can tell, %s is telling the truth. (Noted in your file.)", mob.name), "info");
          }
        }
      }
      return null;
    },
    confront: function (mob) {
      const self = this;
      self.npc_say(mob, "So London has sent someone clever. What a nuisance. Very well.");
      self.say($fmt1("%s draws a gold-plated pistol from under the table, and the club empties in a stampede.", mob.name), "bad");
      self.end_talk();
      mob.kind = "chairman";
      mob.hostile = true;
      mob.aware = true;
      mob.boss = true;
      mob.chairman = true;
      mob.survival = $get(ENEMIES, "chairman").survival;
      mob.title = "the Chairman of ORCUS";
      self.flags.add("unmasked");
      self.learn("unmasked");
      self.render();
      return null;
    },
    interrogate: function (mob) {
      const self = this;
      if ($T(mob.questioned)) {
        self.say($fmt1("%s has told you all they know.", cap(mob.title)), "info");
        return null;
      }
      self.open_menu($fmt1("%s. What do you do?", cap(mob.title)), [["Question them hard (Interrogation, EF 5)", (() => self.question(mob, "Interrogation"))], ["Offer them a way out (Charisma, EF 4)", (() => self.question(mob, "Charisma"))], ["Leave them", (() => null)]]);
      return null;
    },
    question: function (mob, how) {
      const self = this;
      let q, a, cid;
      mob.questioned = true;
      q = self.check(how, ((how === "Interrogation") ? 5 : 4));
      self.turn = (self.turn + 5);
      if (!$T(q)) {
        self.say("They stare at the wall and say nothing at all.", "info");
        self.end_turn();
        return null;
      }
      self.tally("interrogations");
      a = self.area;
      cid = $or($getattr(a, "lead", null), () => a.city);
      if ((cid === "lair")) {
        if (!$in("codes", self.clues)) {
          self.say("'The abort? Three stages, at the console. If you're interrupted, you start again.'", "talk");
        } else {
          self.say("'The Chairman watches from the control room. Past the gate.'", "talk");
        }
      } else if (($in(cid, CITY_TEXT) && $in(cid, $get(self.world, "cities")) && !$in(("known:" + cid), self.flags))) {
        self.say($fmt1("'All right! %s'", $n.replace($get($get(CITY_TEXT, cid), "clue"), "ORCUS's", "Our")), "talk");
        self.learn((cid + "_known"));
      } else if (($in(cid, $get(self.world, "cities")) && !$in(("code:" + cid), self.flags) && !$in(cid, self.strips) && !$in(cid, self.returned))) {
        self.flags.add(("code:" + cid));
        self.say("'The door code is 7-4-1-9. The guards change at the hour.' (Getting in will be easier.)", "talk");
      } else if (((q <= 2) && !$in("photo", self.clues))) {
        self.say($fmt1("'The Chairman? I saw the Chairman once, from the back of a room. All I remember is %s.'", $get(SUSPECTS, $get(self.world, "chairman")).tell), "talk");
      } else {
        self.say("'I don't know anything else! I just carry things!'", "talk");
      }
      self.end_turn();
      return null;
    },
    offers: function (mob) {
      const self = this;
      let p, kind, cid, day, o, give, w, ammo, n, price, wp, here, dests, d, mins, _, stake;
      p = self.p;
      kind = mob.shop;
      cid = mob.city;
      day = $get(self.clock(), 0);
      o = [];
      give = (item, n = 1) => {
        let f;
        f = () => {
          $set($get(p, "items"), item, $add($get(p, "items").get(item, 0), n));
          self.say($fmt1("You buy %s.", ((n === 1) ? item : $fmt("%d %s", [n, item]))), "gold");
          return null;
        };
        return f;
      };
      if ((kind === "station")) {
        if ((!$in($fmt("float:%s:%d", [cid, day]), self.flags) && $in("met_admiral", self.flags))) {
          $n.append(o, ["Draw £60 from the station's float", 0, (() => self.draw_float(cid))]);
        }
        if (!($T($get(p, "items").get("forged papers")))) {
          $n.append(o, ["Forged papers in another name", 20, give("forged papers")]);
        }
      } else if ((kind === "workshop")) {
        if (($get(p, "gadgets").get("Smoke Pellets", 0) < 3)) {
          $n.append(o, ["A fresh tin of Smoke Pellets", 0, (() => [($set($get(p, "gadgets"), "Smoke Pellets", 3), null), self.say("Tinker hands you a fresh tin. 'Three. Count them.'", "gold")])]);
        }
        if (!($T($get(p, "items").get("lockpicks")))) {
          $n.append(o, ["A set of lockpicks", 0, give("lockpicks")]);
        }
        if (!($T($get(p, "items").get("disguise kit")))) {
          $n.append(o, ["A disguise kit", 0, give("disguise kit")]);
        }
        $n.append(o, ["A first aid kit", 0, give("first aid kit")]);
      } else if ((kind === "doctor")) {
        o = $iadd(o, [["Treat a wound", 5, $attr(self, "treat")], ["A night in the sickbay", 10, (() => $K(self.sleep, self, [true], {heal: 2}))]]);
      } else if ((kind === "armoury")) {
        for (const $994 of SHOP_WEAPONS) {
          w = $994;
          if (!$in(w, $get(p, "weapons"))) {
            wp = $get(WEAPONS, w);
            $n.append(o, [$fmt("%s (%s)", [w, wp.desc]), wp.price, (($w) => ((w = $w) => self.got_gun(w)))(w)]);
          }
        }
        for (const $995 of AMMO.items()) {
          const $996 = $u($995);
          ammo = $996[0];
          const $997 = $u($996[1]);
          n = $997[0];
          price = $997[1];
          $n.append(o, [$fmt("%d %s", [n, ammo]), price, give(ammo, n)]);
        }
        o = $iadd(o, [["A first aid kit", 3, give("first aid kit")], ["A flask of brandy", 2, give("brandy")]]);
      } else if ((kind === "hotel")) {
        $n.append(o, ["A room for the night", 8, (() => self.hotel_room(cid))]);
        if (!$in($fmt("car:%s:%d", [cid, day]), self.flags)) {
          $n.append(o, ["A fast car for the day", 12, (() => [self.flags.add($fmt("car:%s:%d", [cid, day])), self.say("A low, fast car with a full tank is waiting at the kerb. If anyone follows you today, you'll be driving.", "gold")])]);
        }
      } else if ((kind === "flights")) {
        here = self.city;
        dests = $add(["london"], $get(self.world, "cities"));
        for (const $998 of dests) {
          d = $998;
          if ($eq(d, here)) {
            continue;
          }
          {
            const $999 = flight(here, d);
            const $1000 = $u($999);
            mins = $1000[0];
            _ = $1000[1];
          }
          $n.append(o, [$fmt("To %s (%dh %02dm, on the Service's account)", [$get($get(CITIES, d), "name"), Math.floor(mins / 60), $mod(mins, 60)]), 0, (($d) => ((d = $d) => self.fly_to(d)))(d)]);
        }
        if ($in("final", self.flags)) {
          {
            const $1001 = flight(here, $get(self.world, "lair"));
            const $1002 = $u($1001);
            mins = $1002[0];
            price = $1002[1];
          }
          $n.append(o, [$fmt("A charter to %s (%dh %02dm)", [$get(LAIRS, $get(self.world, "lair")).region, Math.floor(mins / 60), $mod(mins, 60)]), 0, (() => self.fly_to("lair"))]);
        }
      } else if ((kind === "casino")) {
        for (const $1003 of [10, 50, 200]) {
          stake = $1003;
          $n.append(o, [$fmt("A game of %s, £%d a hand", [$get(GAMES, cid), stake]), 0, (($s) => ((s = $s) => self.gamble(mob, s)))(stake)]);
        }
        $n.append(o, ["A drink at the bar", 2, $attr(self, "taste")]);
      } else if ((kind === "bar")) {
        $n.append(o, ["A drink", 1, $attr(self, "taste")]);
        $n.append(o, ["Something to eat", 2, $attr(self, "meal")]);
      } else if ((kind === "informer")) {
        $n.append(o, ["A word in your ear", ((mob.role !== "stasi") ? 5 : 10), (() => self.tip(mob))]);
      } else if ((kind === "tailor")) {
        if (!($T($get(p, "items").get("formal wear")))) {
          $n.append(o, [(($get(p, "sex") === "M") ? "A dinner jacket" : "An evening gown"), 30, give("formal wear")]);
        }
        $n.append(o, ["A disguise kit", 15, give("disguise kit")]);
        $n.append(o, ["A suit, pressed while you wait", 3, (() => self.say("You look like a million dollars. Pounds.", "info"))]);
      }
      return o;
    },
    list_offers: function (mob) {
      const self = this;
      let offers;
      if ($T(self.closed(mob))) {
        self.npc_say(mob, "We're closed.");
        return null;
      }
      offers = self.offers(mob);
      if (!$T(offers)) {
        self.npc_say(mob, "There's nothing more I can do for you.");
        return null;
      }
      self.npc_say(mob, "Here's what I have.");
      $set(self.talk, "mode", "buy");
      return null;
    },
    buy: function (mob, n) {
      const self = this;
      let p, offers, label, price, what;
      p = self.p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "Pardon?");
        return null;
      }
      {
        const $1004 = $get(offers, (n - 1));
        const $1005 = $u($1004);
        label = $1005[0];
        price = $1005[1];
        what = $1005[2];
      }
      if ($gt(price, $get(p, "cash"))) {
        self.npc_say(mob, "You haven't the money. Your Head of Station can draw on the float.");
        return null;
      }
      { const $1006 = p, $1007 = "cash"; $set($1006, $1007, $sub($get($1006, $1007), price)); }
      what();
      if ($T(price)) {
        self.sound.play("gold");
      }
      self.render_chrome();
      return null;
    },
    draw_float: function (cid) {
      const self = this;
      self.flags.add($fmt("float:%s:%d", [cid, $get(self.clock(), 0)]));
      { const $1008 = self.p, $1009 = "cash"; $set($1008, $1009, ($get($1008, $1009) + 60)); }
      self.say("Sixty pounds, in an envelope. Sign here.", "gold");
      return null;
    },
    got_gun: function (w) {
      const self = this;
      let p, wp;
      p = self.p;
      $n.append($get(p, "weapons"), w);
      wp = $get(WEAPONS, w);
      if ($T($attr(wp, "fire"))) {
        $set($get(p, "loaded"), w, 0);
        $set($get(p, "items"), wp.ammo, $add($get(p, "items").get(wp.ammo, 0), $get($get(AMMO, wp.ammo), 0)));
      }
      $set(p, "weapon", w);
      self.say($fmt("You buy the %s%s, and ready it.", [w, ($T($attr(wp, "fire")) ? $fmt1(" and a box of %s", wp.ammo) : "")]), "gold");
      if ($T($attr(wp, "fire"))) {
        $K(self.reload, self, [], {free: true});
      }
      return null;
    },
    taste: function () {
      const self = this;
      let q, key;
      q = self.check("Connoisseur", 5);
      key = $fmt("taste:%s:%d", [self.city, $get(self.clock(), 0)]);
      if ($T(q)) {
        self.flags.add(key);
        self.say((random.choice(["You send back the first bottle; the second is perfect, and the barman looks at you with new respect.", "You name the year of the brandy to within one. Heads turn.", "You order something nobody else has heard of, and it is exactly right."]) + " (Charm comes easier today.)"), "good");
      } else {
        self.say("A drink. It's a drink.", "info");
      }
      $K(self.pass_time, self, [15], {quiet: true});
      return null;
    },
    meal: function () {
      const self = this;
      $K(self.pass_time, self, [30], {quiet: true});
      $set(self.p, "held", 0);
      self.say("You eat, and feel more yourself.", "good");
      return null;
    },
    hotel_room: function (cid) {
      const self = this;
      self.flags.add($fmt("room:%s:%d", [cid, $get(self.clock(), 0)]));
      self.say("Your key. The rooms are upstairs: walk into a bed to sleep.", "info");
      return null;
    },
    treat: function () {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt1("treat:%d", $get(self.clock(), 0));
      if (($in(key, self.flags) || ($get(p, "wounds") <= 0))) {
        self.say("The doctor looks you over. 'Rest is what you need.'", "info");
        return null;
      }
      self.flags.add(key);
      { const $1013 = p, $1014 = "wounds"; $set($1013, $1014, ($get($1013, $1014) - 1)); }
      $set(p, "held", 0);
      $K(self.pass_time, self, [30], {quiet: true});
      self.say($fmt1("Stitches and iodine. You are %s.", $get(WOUND_SHORT, $get(p, "wounds"))), "good");
      return null;
    },
    tip: function (mob) {
      const self = this;
      let cid, others, ch, c;
      cid = mob.city;
      if (($in(cid, $get(self.world, "cities")) && !$in(("known:" + cid), self.flags))) {
        self.npc_say(mob, random.choice($get($get(CITY_TEXT, cid), "rumours")));
        if ((mob.role === "stasi")) {
          self.learn("berlin_known");
        }
        return null;
      }
      others = (($1016) => {
        const $r = [];
        let c;
        for (const $1017 of $1016) {
          c = $1017;
          if (!(!$in(("known:" + c), self.flags))) continue;
          $r.push(c);
        }
        return $r;
      })($get(self.world, "cities"));
      if ($T(others)) {
        c = random.choice(others);
        self.npc_say(mob, $fmt("A friend in %s says: %s", [$get($get(CITIES, c), "name"), random.choice($get($get(CITY_TEXT, c), "rumours"))]));
        return null;
      }
      ch = $get(SUSPECTS, $get(self.world, "chairman"));
      self.npc_say(mob, $fmt1("They say the big man at the top of it all, or the big woman, plays cards with the rich, and never takes off %s.", ch.tell));
      return null;
    },
    gamble: function (mob, stake) {
      const self = this;
      let p, q, house, win;
      p = self.p;
      if ($lt($get(p, "cash"), stake)) {
        self.npc_say(mob, $fmt1("I'm afraid the table requires £%d.", stake));
        return null;
      }
      $K(self.pass_time, self, [30], {quiet: true});
      q = self.check("Gambling", 5);
      house = self.npc_roll(12, 5);
      self.say($fmt1("[The house: %s]", $get(QUALITY_NAMES, house)), "roll");
      if (($T(q) && (!$T(house) || $lt(q, house)))) {
        win = $mul(stake, ((q === 1) ? 2 : 1));
        { const $1019 = p, $1020 = "cash"; $set($1019, $1020, $iadd($get($1019, $1020), win)); }
        self.tally("winnings", win);
        if ((stake >= 200)) {
          { const $1021 = p, $1022 = "fame"; $set($1021, $1022, ($get($1021, $1022) + 1)); }
        }
        self.npc_say(mob, $fmt1("The bank pays. £%d.", win));
        self.sound.play("gold");
      } else if (($T(q) && $eq(q, house))) {
        self.npc_say(mob, "Égalité. Your stake is returned.");
      } else {
        { const $1023 = p, $1024 = "cash"; $set($1023, $1024, $sub($get($1023, $1024), stake)); }
        self.tally("winnings", -stake);
        self.npc_say(mob, "The bank wins.");
      }
      return null;
    },
    fly_to: function (dest) {
      const self = this;
      let frm, p, mins, _, area, lair;
      frm = self.city;
      p = self.p;
      {
        const $1025 = flight(frm, ((dest !== "lair") ? dest : $get(self.world, "lair")));
        const $1026 = $u($1025);
        mins = $1026[0];
        _ = $1026[1];
      }
      self.tally("flights");
      self.reset_view();
      self.cache = (($1027) => {
        const $r = new $D();
        let k, v;
        for (const $1028 of $1027) {
          const $1029 = $u($1028);
          k = $1029[0];
          v = $1029[1];
          if (!(($get(k, 0) === "city"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      if ((dest === "lair")) {
        self.lair_from = ($in(frm, CITIES) ? frm : "london");
      }
      self.say($fmt("You fly from %s. %d hours in the air, give or take.", [self.place_name(), Math.max(1, $b.round((mins / 60.0)))]), "info");
      $K(self.pass_time, self, [mins], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "held", 0);
      if ((dest === "lair")) {
        self.city = "lair";
        lair = $get(LAIRS, $get(self.world, "lair"));
        self.surface = [["bld", self.lair_from, "terminal"], [0, 0]];
        area = self.get_area(["dun", "lair", 1]);
        self.say($fmt("%s: %s. A seaplane, a rubber boat, a long climb in the dark, and you are in.", [lair.name, lair.where]), "quest");
        self.enter(area, area.start, "stairs");
        return null;
      }
      self.city = dest;
      area = self.get_area(["bld", dest, "terminal"]);
      $set(self.city_pos, dest, $b.list(self.door_of(dest, "terminal")));
      self.enter(area, area.start);
      self.say($fmt("%s, %s.", [$get($get(CITIES, dest), "name"), self.date_text()]), "quest");
      if ((dest !== "london")) {
        self.say($get($get(CITY_TEXT, dest), "arrive"), "info");
      }
      if (!$in(("visited:" + dest), self.flags)) {
        self.flags.add(("visited:" + dest));
        self.say($get($get(CITIES, dest), "intro"), "info");
        if ($in(dest, $get(self.world, "cities"))) {
          self.say($fmt1("Our station here is at %s.", $get($get($get($get(CITIES, dest), "sites"), "embassy"), 0)), "info");
        }
      }
      self.daily_paper();
      return null;
    },
    admiral_greet: function (mob) {
      const self = this;
      let p, w, cid;
      p = self.p;
      w = self.world;
      self.say("You meet Admiral Sir Rupert Gaunt, head of the Service: a grey man in a grey suit, with very cold eyes.", "info");
      if (!$in("met_admiral", self.flags)) {
        self.flags.add("met_admiral");
        self.npc_say(mob, $fmt1("Sit down, %s. Four days ago ORCUS killed a NATO courier in Brussels and took the arming package for HESPERUS, our new orbital rocket. They mean to fire it at midnight on Sunday the 10th, and blind both sides at once.", $get($n.split($get(p, "name")), -1)));
        self.npc_say(mob, $fmt1("ORCUS keeps its plans on microfilm, cut in strips, one to each cell chief. Our stations report cells active in %s. Get me the STRIPS.", $n.join(", ", (($1031) => {
          const $r = [];
          let c;
          for (const $1032 of $1031) {
            c = $1032;
            $r.push($get($get(CITIES, c), "name"));
          }
          return $r;
        })($get(w, "cities")))));
        self.npc_say(mob, "Mrs. Bream's Registry is down the passage; Tinker is waiting in the Workshop, and there's a plane at the air terminal whenever you want one. Here: expenses.");
        { const $1033 = p, $1034 = "cash"; $set($1033, $1034, ($get($1033, $1034) + 200)); }
        self.say("The Admiral gives you £200 in assorted currencies.", "gold");
        self.learn("mission");
        self.topics.update(["ORCUS", "HESPERUS", "CHAIRMAN"]);
        return null;
      }
      if ($T(self.strips)) {
        for (const $1035 of $b.list(self.strips)) {
          cid = $1035;
          self.hand_in(cid);
        }
        return null;
      }
      self.npc_say(mob, ($in("final", self.flags) ? "Get to the base, and stop that launch." : $fmt1("London has %d of the four strips. Keep going.", $b.len(self.returned))));
      return null;
    },
    hand_in: $f(function (cid, quiet = false) {
      const self = this;
      let n, p, g;
      if ($in(cid, self.strips)) {
        $n.remove(self.strips, cid);
      }
      if ($in(cid, self.returned)) {
        return null;
      }
      $n.append(self.returned, cid);
      self.flags.add(("back:" + cid));
      n = $b.len(self.returned);
      p = self.p;
      if (!$T(quiet)) {
        self.say($fmt1("The %s strip goes into the diplomatic bag.", $get($get(CITIES, cid), "name")), "quest");
        self.sound.play("level");
      }
      self.learn($get(STRIP_CLUES, (n - 1)));
      if ((n === 4)) {
        self.flags.add("final");
        self.say("All four strips. London has the base, and the abort sequence. Charter a flight from any air terminal.", "quest");
      }
      if (!$T(quiet)) {
        self.improve();
      }
      { const $1036 = p, $1037 = "hero"; $set($1036, $1037, ($get($1036, $1037) + 1)); }
      self.say($fmt("A Hero Point for the strip (%d). Rank: %s.", [$get(p, "hero"), self.rank()]), "gold");
      for (const $1038 of DELIVERIES) {
        g = $1038;
        if (!$in(g, $get(p, "gadgets"))) {
          $set($get(p, "gadgets"), g, ($T($get($get(GADGETS, g), 0)) ? $get($get(GADGETS, g), 0) : -1));
          self.say($fmt("The Workshop sends you, by return of bag: %s (%s).", [g, $get($get(GADGETS, g), 1)]), "gold");
          break;
        }
      }
      return null;
    }, ["cid", "quiet"]),
    improve: function () {
      const self = this;
      let p, s;
      p = self.p;
      if (!($T($get(p, "checks")))) {
        return null;
      }
      self.say("You think over what you have done, and learn from it:", "quest");
      for (const $1039 of $get(p, "checks")) {
        s = $1039;
        if (($get(p, "levels").get(s, 0) < MAX_LEVEL)) {
          $set($get(p, "levels"), s, ($get(p, "levels").get(s, 0) + 1));
          self.say($fmt("  %s rises to Skill Level %d (Primary Chance %d).", [s, $get($get(p, "levels"), s), self.pc(s)]), "good");
        }
      }
      $set(p, "checks", []);
      return null;
    },
    give_errand: function (mob) {
      const self = this;
      let e;
      for (const $1040 of $get(self.world, "errands")) {
        e = $1040;
        if (($eq($get(e, "giver"), mob.role) && $eq($get(e, "city"), mob.city))) {
          mob.errand = e;
        }
      }
      return null;
    },
    errand: function (mob) {
      const self = this;
      let e, st, who;
      e = $attr(mob, "errand");
      st = self.side.get($get(e, "id"));
      who = $get($get($get(self.world, "people"), $get(e, "city")), $get(e, "to"));
      if ((st == null)) {
        $set(self.side, $get(e, "id"), $d(["state", "active"]));
        self.npc_say(mob, $fmt("Would you take %s to %s, %s? I can't go myself. There's £%d in it.", [$get(e, "thing"), $get(who, "name"), $get(who, "title"), $get(e, "pay")]));
        self.say($fmt1("You take %s.", $get(e, "thing")), "info");
      } else if (($get(st, "state") === "done")) {
        self.npc_say(mob, "Thank you again!");
      } else {
        self.npc_say(mob, $fmt("Have you taken %s to %s yet?", [$get(e, "thing"), $get(who, "short")]));
      }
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
      self.tally("errands");
      self.npc_say(mob, $fmt1("%s? For me? How kind. Here, for your trouble.", cap($get(e, "thing"))));
      { const $1041 = self.p, $1042 = "cash"; $set($1041, $1042, $iadd($get($1041, $1042), $get(e, "pay"))); }
      self.say($fmt1("You get £%d.", $get(e, "pay")), "gold");
      return null;
    },
    journal: function () {
      const self = this;
      let w, lines, left, cid, c, todo, errs, e, wrapped, ln, name;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "journal")) {
        self.close_overlay();
        return null;
      }
      w = self.world;
      lines = [$fmt1("JOURNAL, %s", $n.upper(self.date_text())), ""];
      left = Math.max(0, (DEADLINE - self.turn));
      $n.append(lines, $fmt("%d days, %d hours to the launch: midnight on Sunday the 10th.", [Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]));
      $n.append(lines, "");
      if (!$in("met_admiral", self.flags)) {
        $n.append(lines, "The Admiral is waiting for you in his office, at headquarters in London.");
      }
      for (const $1043 of self.clues) {
        cid = $1043;
        if ($in(cid, CLUES)) {
          $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
        }
      }
      $n.append(lines, "");
      $n.append(lines, "The strips:");
      for (const $1044 of $get(w, "cities")) {
        c = $1044;
        name = $get($get(CITIES, c), "name");
        if ($in(c, self.returned)) {
          $n.append(lines, $fmt1("  + %s: with London", name));
        } else if ($in(c, self.strips)) {
          $n.append(lines, $fmt1("  * %s: you have it", name));
        } else if ($in(("known:" + c), self.flags)) {
          $n.append(lines, $fmt("  - %s: held below %s", [name, front_name(c)]));
        } else {
          $n.append(lines, $fmt1("  - %s: somewhere in the city", name));
        }
      }
      todo = $b.sorted((($1045) => {
        const $r = [];
        let t;
        for (const $1046 of $1045) {
          t = $1046;
          if (!(!$in(("research:" + t), self.flags))) continue;
          $r.push($n.title(t));
        }
        return $r;
      })(self.topics), null, null);
      if ($T(todo)) {
        lines = $iadd(lines, ["", ("To look up: " + $n.join(", ", todo))]);
      }
      errs = [];
      for (const $1047 of $get(w, "errands")) {
        e = $1047;
        if ((self.side.get($get(e, "id"), $d([])).get("state") === "active")) {
          $n.append(errs, $fmt("Take %s to %s, in %s", [$get(e, "thing"), $get($get($get($get(w, "people"), $get(e, "city")), $get(e, "to")), "name"), $get($get(CITIES, $get(e, "city")), "name")]));
        }
      }
      if ($T(errs)) {
        lines = $iadd(lines, $add(["", "Favours:"], (($1048) => {
          const $r = [];
          let s;
          for (const $1049 of $1048) {
            s = $1049;
            $r.push(("  " + s));
          }
          return $r;
        })(errs)));
      }
      wrapped = [];
      for (const $1050 of lines) {
        ln = $1050;
        wrapped = $iadd(wrapped, $or(wrap(ln, 64), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", self.sheet_lines("Any key closes."));
      self.render();
      return null;
    },
    sheet_lines: function (foot) {
      const self = this;
      let p, c, lines, names, half, i, gads, row, s;
      p = self.p;
      c = $get(p, "chars");
      lines = [$fmt("%s, %s", [$get(p, "name"), $get(p, "bg")]), $fmt("%s of the Service.   Fame %d", [self.rank(), $get(p, "fame")]), "", $n.join("  ", (($1051) => {
        const $r = [];
        let k;
        for (const $1052 of $1051) {
          k = $1052;
          $r.push($fmt("%s %2d", [k, $get(c, k)]));
        }
        return $r;
      })(CHARS)), $fmt("Speed %d   Hand-to-Hand Damage Class %s   Hero Points %d", [self.speed(), self.hth_dc(), $get(p, "hero")]), $fmt("Wounds: %s%s", [$get(WOUND_SHORT, $get(p, "wounds")), ($T($get(p, "wounds")) ? $fmt1(" (Ease Factor -%d on everything)", self.wound_penalty()) : "")]), "", "SKILL          LVL  PC   SKILL          LVL  PC"];
      names = $b.sorted(SKILLS, null, null);
      half = Math.floor(($b.len(names) + 1) / 2);
      for (let $1053 = 0, $1053e = half; $1053 < $1053e; $1053 += 1) {
        i = $1053;
        row = [];
        for (const $1054 of [$get(names, i), (((i + half) < $b.len(names)) ? $get(names, (i + half)) : null)]) {
          s = $1054;
          if ($T(s)) {
            $n.append(row, $fmt("%-14s %2d %3d%s", [s, $get(p, "levels").get(s, 0), self.pc(s), ($in(s, $get(p, "checks")) ? "*" : " ")]));
          }
        }
        $n.append(lines, $n.join("  ", row));
      }
      lines = $iadd(lines, ["", "* used well: rises when a strip goes home.", "A skill at level 0 is untrained: Ease Factor -3."]);
      gads = (($1055) => {
        const $r = [];
        let g, u;
        for (const $1056 of $1055) {
          const $1057 = $u($1056);
          g = $1057[0];
          u = $1057[1];
          $r.push($fmt("%s%s", [g, ((u < 0) ? "" : $fmt1(" (%d)", u))]));
        }
        return $r;
      })($b.sorted($get(p, "gadgets").items(), null, null));
      if ($T(gads)) {
        lines = $iadd(lines, $add([""], wrap(("Gadgets: " + $n.join(", ", gads)), 56)));
      }
      lines = $iadd(lines, ["", foot]);
      return lines;
    },
    casebook: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "casebook")) {
        self.close_overlay();
        return null;
      }
      self.menu = null;
      self.pages = [self.cb_todo(), $n.join("\n", self.sheet_lines("(Turn the page: any key, or a tap.)"))];
      if ($in("mission", self.clues)) {
        $n.append(self.pages, self.cb_suspects());
      }
      $set(self.pages, -1, $n.replace($get(self.pages, -1), "(Turn the page: any key, or a tap.)", "(Any key, or a tap, closes the file.)"));
      self.page = 0;
      self.overlay = "casebook";
      self.overlay_text = $get(self.pages, 0);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let w, p, f, out, c, todo, e, name;
      { const $1058 = self.world, $1059 = self.p, $1060 = self.flags;
        w = $1058;
        p = $1059;
        f = $1060;
      }
      out = [[$in("met_admiral", f), "See the Admiral at headquarters in London"]];
      for (const $1061 of $get(w, "cities")) {
        c = $1061;
        name = $get($get(CITIES, c), "name");
        if ($in(c, self.returned)) {
          $n.append(out, [true, $fmt1("The %s strip, with London", name)]);
        } else if ($in(c, self.strips)) {
          $n.append(out, [false, $fmt1("Get the %s strip to a Head of Station or the Admiral", name)]);
        } else if ($in(("known:" + c), f)) {
          $n.append(out, [false, $fmt("Take the %s strip from below %s", [name, front_name(c)])]);
        } else {
          $n.append(out, [false, $fmt1("Find the ORCUS cell in %s (see our station; ask about the NEWS)", name)]);
        }
      }
      todo = $b.sorted((($1062) => {
        const $r = [];
        let t;
        for (const $1063 of $1062) {
          t = $1063;
          if (!(!$in(("research:" + t), f))) continue;
          $r.push($n.title(t));
        }
        return $r;
      })(self.topics), null, null);
      if ($T(todo)) {
        $n.append(out, [false, $fmt1("Look up %s (embassy files, or the Registry in London)", $n.join(", ", $slice(todo, null, 5)))]);
      }
      if (($in("photo", self.clues) || $in("suspect", self.clues))) {
        $n.append(out, [($in("unmasked", f) || $in("chairman_dead", f)), "Find the international figure who is the Chairman of ORCUS, and ask them about ORCUS"]);
      }
      if (($get(p, "wounds") >= 2)) {
        $n.append(out, [false, $fmt1("See a doctor or rest (%s)", $get(WOUND_SHORT, $get(p, "wounds")))]);
      }
      if ($in("final", f)) {
        $n.append(out, [$in("won", f), $fmt1("Fly to %s and abort the launch at the console before midnight on Sunday", $get(LAIRS, $get(w, "lair")).name)]);
      }
      for (const $1064 of $get(w, "errands")) {
        e = $1064;
        if ((self.side.get($get(e, "id"), $d([])).get("state") === "active")) {
          $n.append(out, [false, $fmt("Take %s to %s, in %s", [$get(e, "thing"), $get($get($get($get(w, "people"), $get(e, "city")), $get(e, "to")), "name"), $get($get(CITIES, $get(e, "city")), "name")])]);
        }
      }
      return out;
    },
    cb_todo: function () {
      const self = this;
      let left, lines, done, text, parts;
      left = Math.max(0, (DEADLINE - self.turn));
      lines = [$fmt1("MISSION FILE: HESPERUS   %s", self.date_text()), $mul("-", 50), $fmt("TO DO   (%d days, %d hours to the launch)", [Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]), ""];
      for (const $1065 of self.todo()) {
        const $1066 = $u($1065);
        done = $1066[0];
        text = $1066[1];
        parts = wrap(text, 44);
        lines = $iadd(lines, $add([$add(($T(done) ? "[x] " : "[ ] "), $get(parts, 0))], (($1067) => {
          const $r = [];
          let x;
          for (const $1068 of $1067) {
            x = $1068;
            $r.push(("    " + x));
          }
          return $r;
        })($slice(parts, 1))));
      }
      lines = $iadd(lines, ["", "(Turn the page: any key, or a tap.)"]);
      return $n.join("\n", lines);
    },
    cb_suspects: function () {
      const self = this;
      let w, f, lines, where, sid, s, chair, seen, note;
      { const $1069 = self.world, $1070 = self.flags;
        w = $1069;
        f = $1070;
      }
      lines = ["MISSION FILE: THE INTERNATIONAL SET", $mul("-", 50)];
      lines = $iadd(lines, $add(wrap("Six of the very rich, in town this week. The Registry thinks the Chairman of ORCUS is one of them. Where they are, and what you know:", 50), [""]));
      where = (($1071) => {
        const $r = new $D();
        let c, sid;
        for (const $1072 of $1071) {
          const $1073 = $u($1072);
          c = $1073[0];
          sid = $1073[1];
          $r.set(sid, c);
        }
        return $r;
      })($get(w, "suspects").items());
      for (const $1074 of $get(w, "london_suspects")) {
        sid = $1074;
        $set(where, sid, "london");
      }
      for (const $1075 of $b.sorted(SUSPECTS.items(), ((kv) => $get(kv, 1).name), null)) {
        const $1076 = $u($1075);
        sid = $1076[0];
        s = $1076[1];
        chair = $eq(sid, $get(w, "chairman"));
        if (($T(chair) && $in("chairman_dead", f))) {
          note = "DEAD. The Chairman of ORCUS.";
        } else if (($T(chair) && $in("unmasked", f))) {
          note = "UNMASKED: the Chairman of ORCUS";
        } else if ($in(("liar:" + sid), f)) {
          note = "LIED to you about ORCUS";
        } else if ($in(("cleared:" + sid), f)) {
          note = "cleared";
        } else if ($in(("honest:" + sid), f)) {
          note = "seemed honest about ORCUS";
        } else {
          note = "not yet questioned";
        }
        seen = ($in(("met:" + sid), f) ? $fmt1("; wears %s", s.tell) : "");
        lines = $iadd(lines, wrap($fmt("%s, %s, at %s%s: %s", [s.name, s.title, $get($get($get($get(CITIES, $get(where, sid)), "sites"), "club"), 0), seen, note]), 50));
      }
      lines = $iadd(lines, ["", "(Turn the page: any key, or a tap.)"]);
      return $n.join("\n", lines);
    },
    daily_paper: function () {
      const self = this;
      let day, hour, key, w, news, c, head, text, gone;
      {
        const $1077 = self.clock();
        const $1078 = $u($1077);
        day = $1078[0];
        hour = $1078[1];
      }
      key = $fmt1("paper:%d", day);
      if (((hour < 7) || $in(key, self.flags) || (self.turn >= DEADLINE) || $in("won", self.flags))) {
        return null;
      }
      self.flags.add(key);
      w = self.world;
      news = null;
      for (const $1079 of $get(w, "cities")) {
        c = $1079;
        if ((($in(c, self.returned) || $in(c, self.strips)) && !$in(("reported:" + c), self.flags))) {
          self.flags.add(("reported:" + c));
          news = $get($get(CITY_TEXT, c), "headline");
          break;
        }
      }
      if (((news == null) && ($b.len(self.fallen) > $b.int(self.tallies.get("fallen_told", 0))))) {
        $set(self.tallies, "fallen_told", $b.len(self.fallen));
        gone = $get(self.fallen, -1);
        news = [$fmt1("BRITISH BUSINESSMAN DIES IN %s", $n.upper($get(gone, "city"))), $fmt1("%s, an import-export representative, was found dead. Police suspect nothing.", $get(gone, "name"))];
      }
      if ((news == null)) {
        news = $get(HEADLINES, ($min2(day, $b.len(HEADLINES)) - 1));
      }
      {
        const $1080 = news;
        const $1081 = $u($1080);
        head = $1081[0];
        text = $1081[1];
      }
      self.say($fmt("The Evening Courier, %s: %s", [self.now().strftime("%A"), fill(head, w)]), "quest");
      self.say(fill(text, w), "info");
      return null;
    },
    cable: function () {
      const self = this;
      let w, rng, unknown, text, c;
      w = self.world;
      rng = random.Random($fmt("%s:cable:%d", [$get(w, "seed"), $get(self.clock(), 0)]));
      if ((rng.random() < 0.35)) {
        return null;
      }
      unknown = (($1082) => {
        const $r = [];
        let c;
        for (const $1083 of $1082) {
          c = $1083;
          if (!(!$in(("known:" + c), self.flags))) continue;
          $r.push(c);
        }
        return $r;
      })($get(w, "cities"));
      if ($in(self.city, unknown)) {
        c = self.city;
      } else if ($T(unknown)) {
        c = rng.choice(unknown);
      } else {
        return null;
      }
      text = $get($get(CITY_TEXT, c), "cable");
      self.say("A cable has been slipped under your door:", "info");
      self.say(text, "talk");
      self.hear(text);
      return null;
    },
    end_pages: function (won) {
      const self = this;
      let w, p, f, lair, ch, pages, paper, text, t, honours, key, need, rep, mem, x, rng, after, c, fate, n, fat;
      { const $1084 = self.world, $1085 = self.p, $1086 = self.flags;
        w = $1084;
        p = $1085;
        f = $1086;
      }
      lair = $get(LAIRS, $get(w, "lair"));
      ch = $get(SUSPECTS, $get(w, "chairman"));
      pages = [];
      if ($T(won)) {
        $n.append(pages, $fmt("THE LAUNCH IS ABORTED.\n\nIn the control room of %s the countdown\nfreezes, and HESPERUS stays on its pad.\nThe lights go red; the self-destruct\nwhoops; you run.\n\nAt dawn a Royal Navy frigate picks you\nout of the sea.\n\n%s, %s.\n\n(Return, or a tap: the morning paper.)", [lair.name, $get(p, "name"), $n.lower($get(p, "bg"))]));
        if ($in("chairman_dead", f)) {
          fate = $fmt("%s, %s, is reported lost at sea.", [ch.name, ch.title]);
        } else {
          fate = $fmt("%s, %s, has cancelled all engagements and has not been seen since Sunday night.", [ch.name, ch.title]);
        }
        paper = ["THE EVENING COURIER", "Monday, October 11th, 1965", $mul("-", 50), $fmt1("MYSTERY BLAST IN %s", $n.upper(lair.region)), ""];
        for (const $1087 of [$fmt1("A great explosion was seen at midnight in %s. The Admiralty says it was a 'naval exercise'; the Soviet embassy says nothing.", lair.region), fate, "Both sides stood their bombers down at one in the morning. Gold fell in Zurich."]) {
          text = $1087;
          paper = $iadd(paper, $add(wrap(text, 50), [""]));
        }
        $n.append(paper, "(Turn the page: the report.)");
        $n.append(pages, $n.join("\n", paper));
        t = self.tallies;
        honours = [];
        for (const $1088 of HONOURS) {
          const $1089 = $u($1088);
          key = $1089[0];
          need = $1089[1];
          text = $1089[2];
          n = t.get(key, 0);
          if ($ge(n, need)) {
            $n.append(honours, [(n / $b.float(need)), $mod(text, n)]);
          }
        }
        if (!$T(self.fallen)) {
          $n.append(honours, [2.0, "Lost No One"]);
        }
        if (($in("unmasked", f) || $in("chairman_dead", f))) {
          $n.append(honours, [1.5, "Unmasked the Chairman"]);
        }
        if ((self.turn < (DEADLINE - DAY))) {
          $n.append(honours, [1.2, "With a Day to Spare"]);
        }
        $n.sort(honours, ((h) => -$get(h, 0)), null);
        rep = ["REPORT: OPERATION HESPERUS", $mul("-", 50), $fmt("Agent: %s, %s. Rank: %s.", [$get(p, "name"), $get(p, "bg"), self.rank()]), ""];
        rep = $iadd(rep, $or((($1090) => {
          const $r = [];
          let h;
          for (const $1091 of $1090) {
            h = $1091;
            $r.push(("  * " + $get(h, 1)));
          }
          return $r;
        })($slice(honours, null, 6)), () => ["  * Saved the World, Quietly"]));
        rep = $iadd(rep, ["", $fmt1("Strips recovered: 4 of 4.  Cities: %s.", $n.join(", ", (($1092) => {
          const $r = [];
          let c;
          for (const $1093 of $1092) {
            c = $1093;
            $r.push($get($get(CITIES, c), "name"));
          }
          return $r;
        })($get(w, "cities")))), "", "(Turn the page.)"]);
        $n.append(pages, $n.join("\n", rep));
      } else {
        $n.append(pages, $fmt("MIDNIGHT, SUNDAY THE 10TH.\n\nFrom %s a pillar of fire climbs\ninto the sky, and HESPERUS goes up.\n\nBy morning neither side can see the other.\nBy noon, both believe the other did it.\n\nWhat happens next is not a story anyone\nwill be left to tell.\n\nStrips that reached London: %d of 4.\n\n(Turn the page.)", [lair.name, $b.len(self.returned)]));
      }
      if ($T(self.fallen)) {
        mem = ["IN MEMORIAM", $mul("-", 50), ""];
        for (const $1094 of self.fallen) {
          x = $1094;
          mem = $iadd(mem, wrap($fmt("%s, %s. Died in %s, %s.", [$get(x, "name"), $n.lower($get(x, "bg")), $get(x, "city"), $get(x, "date")]), 50));
        }
        mem = $iadd(mem, $add([""], wrap("They are not on any memorial. The Admiral knows their names.", 50)));
        mem = $iadd(mem, ["", "(Turn the page.)"]);
        $n.append(pages, $n.join("\n", mem));
      }
      if ($T(won)) {
        rng = random.Random($fmt1("%s:after", $get(w, "seed")));
        after = ["AFTERWARDS", $mul("-", 50), ""];
        for (const $1095 of $get(w, "cities")) {
          c = $1095;
          if ($in(("ally:" + c), f)) {
            fat = $get($get($get(w, "people"), c), "fatale");
            after = $iadd(after, wrap($fmt("%s, %s, sends a postcard from %s. It says only: 'Come back.'", [$get(fat, "name"), $get(fat, "title"), $get($get(CITIES, c), "name")]), 50));
          }
        }
        after = $iadd(after, wrap("Miss Ashby puts a file marked HESPERUS in the Registry, and a single red rose on your desk. She denies both.", 50));
        after = $iadd(after, wrap("Tinker wants every gadget back. He gets the Skeleton Key, and a lecture about the rest.", 50));
        after = $iadd(after, $add([""], wrap(rng.choice(EPILOGUE_HOOKS), 50)));
        after = $iadd(after, ["", "Press N for a new mission, or Escape to stay a while."]);
        $n.append(pages, $n.join("\n", after));
      } else {
        $set(pages, -1, $n.replace($get(pages, -1), "(Turn the page.)", "Press N for a new mission."));
      }
      return pages;
    },
    console: function (x, y) {
      const self = this;
      let a, codes, ef, opts;
      a = self.area;
      if (!($T($getattr(a, "consoles", null)))) {
        self.say("Dials and switches.", "info");
        return null;
      }
      if ($in("won", self.flags)) {
        self.say("The console is dark. HESPERUS is going nowhere.", "info");
        return null;
      }
      codes = $in("final", self.flags);
      ef = ($T(codes) ? 6 : 1);
      opts = [[$fmt1("Begin the abort sequence (Electronics or Cryptography, EF %d; three stages)", ef), (() => self.begin_abort(ef))]];
      if ($T(self.has_gadget("Limpet Mine"))) {
        $n.append(opts, ["Blow the console with a Limpet Mine", (() => self.use_gadget("Limpet Mine"))]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu($fmt1("The launch console. %s", ($T(codes) ? "You have the abort sequence from the strips." : "Without the codes, you'll be guessing.")), opts);
      return null;
    },
    begin_abort: function (ef) {
      const self = this;
      self.say("You start the abort sequence. Somewhere a klaxon begins to sound.", "quest");
      self.abort = $d(["stage", 0, "hit", false, "ef", ef]);
      self.busy = true;
      self.walking = null;
      self.shell.after(400, $attr(self, "abort_step"));
      return null;
    },
    abort_step: function () {
      const self = this;
      let r, q, used;
      r = self.abort;
      if ((r == null)) {
        self.busy = false;
        return null;
      }
      self.busy = false;
      self.end_turn();
      if (((self.abort == null) || $T(self.overlay) || ($get(self.p, "wounds") >= 4))) {
        self.busy = false;
        self.abort = null;
        return null;
      }
      if ($T($get(r, "hit"))) {
        $set(r, "hit", false);
        if (!($T($K(self.char_check, self, ["WIL", 5], {label: "Willpower, keeping at it"})))) {
          self.say("Your hands leave the keys. The sequence resets. (Try again.)", "bad");
          self.abort = null;
          return null;
        }
      }
      {
        const $1098 = $K(self.best_check, self, [["Electronics", "Cryptography"], $get(r, "ef")], {hero: true});
        const $1099 = $u($1098);
        q = $1099[0];
        used = $1099[1];
      }
      if ($T(q)) {
        { const $1100 = r, $1101 = "stage"; $set($1100, $1101, ($get($1100, $1101) + 1)); }
        self.say($get(["Stage one: the fuel valves close.", "Stage two: the guidance unit disarms.", "Stage three: the countdown stops."], ($get(r, "stage") - 1)), "quest");
        self.sound.play("spell");
      } else {
        self.say("ERROR, says the console. You try again.", "bad");
      }
      if (($get(r, "stage") < 3)) {
        self.busy = true;
        self.shell.after(500, $attr(self, "abort_step"));
        return null;
      }
      self.abort = null;
      self.win();
      return null;
    },
    blow_console: function () {
      const self = this;
      self.say("The mine takes the console apart in a sheet of blue flame. Every light in the base dies, and the countdown with them.", "quest");
      self.win();
      return null;
    },
    win: function () {
      const self = this;
      let a, m;
      self.flags.add("won");
      a = self.area;
      for (const $1102 of a.mobs) {
        m = $1102;
        if (($T(m.hostile) && $in("human", $get(ENEMIES, m.kind).traits) && !($T($getattr(m, "chairman", false))))) {
          m.flee = 99;
        }
      }
      self.sound.play("quest");
      self.save();
      self.show_won();
      return null;
    },
    start_chase: function () {
      const self = this;
      let car;
      car = $in($fmt("car:%s:%d", [self.city, $get(self.clock(), 0)]), self.flags);
      self.chase = $d(["lead", 2, "round", 0, "car", car]);
      self.say($fmt1("A chase! %s", ($T(car) ? "You run for your car." : "You run for it.")), "bad");
      self.chase_round();
      return null;
    },
    chase_round: function () {
      const self = this;
      let c, skill, opts;
      c = self.chase;
      if ((c == null)) {
        return null;
      }
      skill = ($T($get(c, "car")) ? "Driving" : "Evasion");
      opts = [[$fmt1("Flat out (%s, EF 3: gain more ground)", skill), (() => self.chase_bid(3))], [$fmt1("Fast (%s, EF 5)", skill), (() => self.chase_bid(5))], [$fmt1("Careful (%s, EF 7: hold your lead)", skill), (() => self.chase_bid(7))]];
      if (($get(self.p, "gadgets").get("Smoke Pellets", 0) > 0)) {
        $n.append(opts, ["Smoke Pellets behind you", (() => self.chase_bid("smoke"))]);
      }
      $n.append(opts, ["Stop and fight them here", (() => self.chase_end(false))]);
      self.open_menu($fmt("They are %d length%s behind you. %s", [$get(c, "lead"), (($get(c, "lead") === 1) ? "" : "s"), ($T($get(c, "car")) ? "(In your car.)" : "(On foot.)")]), opts);
      $set(self.menu, "locked", true);
      $set(self.menu, "cancel", $attr(self, "chase_round"));
      return null;
    },
    chase_bid: function (ef) {
      const self = this;
      let c, lines, q, them, gain;
      c = self.chase;
      if ((c == null)) {
        return null;
      }
      { const $1103 = c, $1104 = "round"; $set($1103, $1104, ($get($1103, $1104) + 1)); }
      $K(self.pass_time, self, [2], {quiet: true});
      lines = $get($get(CITY_TEXT, self.city), "chase");
      self.say($get(lines, $modn(($get(c, "round") - 1), $b.len(lines))), "info");
      if ((ef === "smoke")) {
        self.spend_gadget("Smoke Pellets");
        { const $1106 = c, $1107 = "lead"; $set($1106, $1107, ($get($1106, $1107) + 2)); }
        self.say("A wall of smoke behind you; they plough into it blind.", "good");
      } else {
        q = self.check(($T($get(c, "car")) ? "Driving" : "Evasion"), ef);
        them = self.npc_roll(11, 5);
        gain = (($T(q) ? (5 - q) : 0) - ($T(them) ? (5 - them) : 0));
        if (((ef === 3) && $T(q))) {
          gain = (gain + 1);
        }
        if ((ef === 7)) {
          gain = Math.max(0, Math.min(gain, 1));
        }
        { const $1108 = c, $1109 = "lead"; $set($1108, $1109, ($get($1108, $1109) + Math.max(-2, Math.min(3, gain)))); }
        if ((!$T(q) && (ef === 3))) {
          if (!($T(self.char_check("DEX", 5)))) {
            self.say("You clip a corner too fast!", "bad");
            self.hurt(1, "The crash");
            { const $1110 = c, $1111 = "lead"; $set($1110, $1111, ($get($1110, $1111) - 1)); }
            if (($T(self.overlay) || ($get(self.p, "wounds") >= 4))) {
              self.chase = null;
              return null;
            }
          }
        }
        self.say($fmt("They are %d length%s behind.", [$max2(0, $get(c, "lead")), (($get(c, "lead") === 1) ? "" : "s")]), "info");
      }
      if ((($get(c, "lead") >= 5) || (($get(c, "round") >= 6) && ($get(c, "lead") >= 3)))) {
        self.chase_end(true);
      } else if ((($get(c, "lead") <= 0) || ($get(c, "round") >= 6))) {
        self.chase_end(false);
      } else {
        self.chase_round();
      }
      return null;
    },
    chase_end: function (escaped) {
      const self = this;
      let a, x, y, spots, kind, m;
      self.chase = null;
      self.menu = null;
      if ($T(escaped)) {
        self.tally("chases");
        { const $1112 = self.p, $1113 = "fame"; $set($1112, $1113, ($get($1112, $1113) + 1)); }
        self.say("You lose them. For now.", "good");
        self.render();
        return null;
      }
      self.say("They've caught you! Doors open; guns come out.", "bad");
      a = self.area;
      {
        const $1114 = self.pos;
        const $1115 = $u($1114);
        x = $1115[0];
        y = $1115[1];
      }
      spots = (() => {
        const $r = [];
        let dx, dy;
        for (let $1117 = -2, $1117e = 3; $1117 < $1117e; $1117 += 1) {
          dx = $1117;
          for (let $1118 = -2, $1118e = 3; $1118 < $1118e; $1118 += 1) {
            dy = $1118;
            if (!(($T(a.inside((x + dx), (y + dy))) && $in($get($get(a.grid, (y + dy)), (x + dx)), CITY_GROUND) && !($T(a.mob_at((x + dx), (y + dy)))) && !$eq([dx, dy], [0, 0])))) continue;
            $r.push([(x + dx), (y + dy)]);
          }
        }
        return $r;
      })();
      random.shuffle(spots);
      for (const $1119 of ["gunman", (($get(self.clock(), 0) < 5) ? "gunman" : "assassin")]) {
        kind = $1119;
        if ($T(spots)) {
          m = make_monster(kind, ...$n.pop(spots));
          m.aware = true;
          $n.append(a.mobs, m);
        }
      }
      self.render();
      return null;
    },
    STAY: "Stay a while",
    can_open_menu: function () {
      const self = this;
      return !(($T(self.chase) || $T($getattr(self, "trap", null))));
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Mission file: to do, dossier, suspects", $attr(self, "casebook")], ["Journal", $attr(self, "journal")], ["Dossier", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Reload", $attr(self, "reload")], [$fmt1("Hero Points %s", ($T(self.hero_auto) ? "off" : "on")), $attr(self, "toggle_hero")]];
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
      return ($in(t, WALKABLE) && !(t === "stairs_up" || t === "stairs_down" || t === "exit" || t === "steam" || t === "laser" || t === "lava"));
    },
    wait: function () {
      const self = this;
      let p;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if ($T($get(p, "held"))) {
        { const $1120 = p, $1121 = "held"; $set($1120, $1121, ($get($1120, $1121) - 1)); }
      }
      $set(p, "cover", true);
      self.say("You wait, keeping low.", "info");
      self.end_turn();
      $set(p, "cover", false);
      return null;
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
      return ((ph === "day") ? null : ((ph === "dawn" || ph === "dusk") ? 9 : 5));
    },
    draw_map: function () {
      const self = this;
      let scr, W, H;
      if (!$in(self.city, CITIES)) {
        scr = self.screen;
        {
          const $1122 = scr.size();
          const $1123 = $u($1122);
          W = $1123[0];
          H = $1123[1];
        }
        $K(scr.rect, scr, [0, 0, W, H], {fill: "#000000"});
        scr.text((W / 2), (H / 2), "No map of this place. You'll have to remember the way.", F(...MONO), ACCENT);
        return null;
      }
      $super(Game, "draw_map").call(self);
      return null;
    },
    map_area: function () {
      const self = this;
      return self.get_area(["city", self.city]);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ((t === "door") ? "#e05040" : ((t === "lamp") ? "#f0e080" : $get(self.avg, t)));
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
      return $fmt("%s, %s   (red: doors; any key closes)", [$get($get(CITIES, self.city), "name"), $get($get(CITIES, self.city), "country")]);
    },
    render_chrome: function () {
      const self = this;
      let p, a, left, w, lines, things, n, v, gads, best, cond, here, near, tune, k;
      p = self.p;
      a = self.area;
      if ((a.kind === "city")) {
        here = $fmt("%s: %s", [$get($get(CITIES, self.city), "name"), district(self.city, ...self.pos)]);
        near = (($1125) => {
          const $r = [];
          let dx, dy;
          for (const $1126 of $1125) {
            const $1127 = $u($1126);
            dx = $1127[0];
            dy = $1127[1];
            if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
            $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
          }
          return $r;
        })($add(DIRS, [[0, 0]]));
        if ($T(near)) {
          here = $iadd(here, (", by " + $get(near, 0)));
        }
      } else if ((a.kind === "inside")) {
        here = $fmt("%s, %s", [a.name, $get($get(CITIES, a.city), "name")]);
      } else {
        here = a.name;
      }
      self.shell.set_status(cap(here));
      left = Math.max(0, (DEADLINE - self.turn));
      self.shell.set_clock($fmt("%s   (%dd %dh to the launch)", [self.date_text(), Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]));
      w = self.weapon();
      lines = [$get(p, "name"), $fmt("%s, %s", [$get(p, "bg"), self.rank()]), "", $fmt1("Wounds  %s", $get(WOUND_SHORT, $get(p, "wounds"))), $fmt("Hero    %-3d  Fame %d", [$get(p, "hero"), $get(p, "fame")]), $fmt1("Cash    £%d", $get(p, "cash")), "", "Holding", $fmt("  %s%s", [$get(p, "weapon"), ($T($attr(w, "fire")) ? $fmt(" %d/%d", [$get(p, "loaded").get($get(p, "weapon"), 0), w.cap]) : "")])];
      things = [];
      for (const $1128 of $b.sorted($get(p, "items").items(), null, null)) {
        const $1129 = $u($1128);
        n = $1129[0];
        v = $1129[1];
        if ($T(v)) {
          $n.append(things, $fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
      }
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($1130) => {
          const $r = [];
          let t;
          for (const $1131 of $1130) {
            t = $1131;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      gads = (($1132) => {
        const $r = [];
        let g, u;
        for (const $1133 of $1132) {
          const $1134 = $u($1133);
          g = $1134[0];
          u = $1134[1];
          if (!((u !== 0))) continue;
          $r.push($fmt("%s%s", [g, ((u < 0) ? "" : $fmt1(" x%d", u))]));
        }
        return $r;
      })($b.sorted($get(p, "gadgets").items(), null, null));
      if ($T(gads)) {
        lines = $iadd(lines, $add(["Gadgets"], (($1135) => {
          const $r = [];
          let g;
          for (const $1136 of $1135) {
            g = $1136;
            $r.push(("  " + g));
          }
          return $r;
        })(gads)));
      }
      lines = $iadd(lines, ["", $fmt1("Strips  %d/4 home", $b.len(self.returned))]);
      if ($T(self.strips)) {
        $n.append(lines, $fmt1("  carrying %d", $b.len(self.strips)));
      }
      best = $slice($b.sorted((($1137) => {
        const $r = [];
        let s;
        for (const $1138 of $1137) {
          s = $1138;
          if (!($T($get(p, "levels").get(s)))) continue;
          $r.push(s);
        }
        return $r;
      })(SKILLS), ((s) => -(self.pc(s))), null), null, 6);
      lines = $iadd(lines, $add(["", "Best skills (PC)"], (($1139) => {
        const $r = [];
        let s;
        for (const $1140 of $1139) {
          s = $1140;
          $r.push($fmt("  %-14s%3d", [s, self.pc(s)]));
        }
        return $r;
      })(best)));
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "held"))) {
        $n.append(cond, (!($T(p.get("held_by"))) ? "DOWN" : "HELD"));
      }
      if (($get(p, "wounds") >= 3)) {
        $n.append(cond, "BADLY HURT");
      }
      if ($T($get(p, "cover"))) {
        $n.append(cond, "IN COVER");
      }
      if ($eq($get(p, "disguised"), $get(self.clock(), 0))) {
        $n.append(cond, "DISGUISED");
      }
      if (($in(self.city, CITIES) && $in(("alert:" + self.city), self.flags))) {
        $n.append(cond, "ORCUS IS HUNTING YOU");
      }
      if ((self.abort != null)) {
        $n.append(cond, $fmt1("ABORT SEQUENCE: STAGE %d", ($get(self.abort, "stage") + 1)));
      }
      self.shell.set_condition($n.join("\n", cond));
      if ($T(self.chase)) {
        tune = "chase";
      } else if ((a.kind === "city")) {
        tune = $get($get(CITIES, self.city), "tune");
      } else if ((a.kind === "inside")) {
        k = $getattr(a, "kind_of", "");
        tune = ((k === "hq") ? "theme" : ((k === "club") ? "casino" : "inside"));
      } else {
        tune = (($get(a.key, 1) === "lair") ? "lair" : "dungeon");
      }
      self.sound.tune = tune;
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
      self.open_menu("Abandon this mission and start a new one?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    after_loss: function () {
      const self = this;
      self.successor();
      return true;
    },
    overlay_key: function (k) {
      const self = this;
      if ((self.overlay === "lost")) {
        self.successor();
      } else if (($in(self.overlay, ["won", "doom"]) && (k === "Escape"))) {
        self.action_menu();
      } else {
        $super(Game, "overlay_key").call(self, k);
      }
      return null;
    },
    you_tile: function () {
      const self = this;
      return ((self.p.get("sex") === "F") ? "agent_f" : "agent");
    },
    top_tile: function (x, y, m) {
      const self = this;
      if ($in([x, y], self.area.smoke)) {
        return "smoke";
      }
      return $super(Game, "top_tile").call(self, x, y, m);
    },
  });
  $M.Game = Game;
  make_folk = (world, cid, rng, i, x, y) => {
    let sex, tile, first, last, name, job, line, m, r, news;
    sex = rng.choice("MF");
    tile = rng.choice((($1141) => {
      const $r = [];
      let t;
      for (const $1142 of $1141) {
        t = $1142;
        if (!($eq($in(t, WOMEN_TILES), (sex === "F")))) continue;
        $r.push(t);
      }
      return $r;
    })(TOWNSFOLK_TILES));
    {
      const $1143 = person_name(rng, cid, sex);
      const $1144 = $u($1143);
      first = $1144[0];
      last = $1144[1];
      name = $1144[2];
    }
    {
      const $1145 = rng.choice($get($get(CITY_TEXT, cid), "jobs"));
      const $1146 = $u($1145);
      job = $1146[0];
      line = $1146[1];
    }
    if (($mod(i, 9) === 4)) {
      { const $1147 = $get($get(CITIES, cid), "police"), $1148 = "policeman", $1149 = "Move along, please. Nothing to see.";
        tile = $1147;
        job = $1148;
        line = $1149;
      }
    }
    m = Mob(tile, name, x, y);
    m.city = cid;
    m.title = (!$in($get(job, 0), "aeiouAEIOU") ? ("a " + job) : ("an " + job));
    m.greet = rng.choice(GREETINGS);
    r = rng.random();
    if (($in(cid, $get(world, "cities")) && (r < 0.5))) {
      news = rng.choice($get($get(CITY_TEXT, cid), "rumours"));
    } else if ((r < 0.75)) {
      news = rng.choice($get($get(CITY_TEXT, "london"), "rumours"));
    } else {
      news = $fmt1("Haven't you heard? %s", $n.capitalize(fill($get(rng.choice(HEADLINES), 0), world)));
    }
    m.talk = $d(["job", line, "news", news]);
    m.roam = new $S(["pave", "road", "cobble", "square", "path"]);
    m.home = [x, y];
    m.night_owl = (i < 4);
    return m;
  };
  $M.make_folk = make_folk;
}
