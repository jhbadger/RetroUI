// Written by tools/port_tilerpg.py from the Python TileRPG game miskatonic: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, math, random, re, namedtuple, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, inside_poly, pack_bits, unpack_bits, where, wrap, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, DEADLINE, WALKABLE, OPAQUE, WATER, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, damage_bonus, resistance, CHARS, CHAR_DICE, SKILLS, SKILL_CAP, PERSONAL, OCCUPATIONS, Weapon, WEAPONS, SHOP_WEAPONS, AMMO, ITEMS, Book, BOOKS, SPELLS, Monster, MONSTERS, BOSS_TITLES, MALE, FEMALE, SURNAMES, OLD_FAMILIES, GREETINGS, BYES, HEALTH, JOBS, TIPS, CULT_RUMOURS, PERSON_SHAPES, SKIN, EYE, person, PEOPLE, TOWNSFOLK_TILES, ART, FLOOR_ITEMS, GRASS, grass, water, tree, draw_terrain, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, STREET_X, NORTH_Y, SOUTH_Y, RAIL_Y, BRIDGES, ISLAND, DOCK, CAVE, STONES, SITES, PARK, LAWNS, GRAVEYARD, MAUSOLEUM, TOMB, EDGE_ROADS, block_rect, river_rows, district, make_city, ROOMS, ROOM_TILES, HATCH_LEADS, RESEARCH_SITES, make_interior, ROLES, LEADER_ROLES, SHOPS, CLOSES, make_people, make_person, fill, TOPICS, ROLE_TALK, Lead, LEADS, THEMES, LEAF_NAMES, CASE_LEADS, HOOKS, RUMOURS, RESEARCH, RESEARCH_WHERE, LORE, generate_world, ERRAND_WORDS, CAT_NAMES, PARCELS, ERRAND_ROLES, make_errands, Area, Mob, make_monster, role_talk, make_dungeon, MUSIC, TUNE_OF, CLUES, HEADLINES, LEAD_HEADLINES, DREAMS, CASE_HONOURS, EPILOGUE_HOOKS, TITLE, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, make_folk;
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
  SAVE_FILE = "miskatonic";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(1925, 10, 22, 8, 0);
  $M.START = START;
  DEADLINE = Math.trunc(Math.floor($sub(datetime.datetime(1925, 11, 1, 0, 0), START).total_seconds() / 60));
  $M.DEADLINE = DEADLINE;
  WALKABLE = new $S(["grass", "street", "path", "bridge", "rail", "dock", "woods", "field", "door", "tomb", "cave", "slab", "sand", "floor", "carpet", "tile", "exit", "hatch", "stairs_down", "stairs_up", "pew", "dfloor", "pool", "steam", "angle", "circle", "rubble"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["woods"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  WATER = new $S(["water"]);
  $M.WATER = WATER;
  CITY_GROUND = new $S(["grass", "street", "path", "bridge", "rail", "dock", "woods", "field", "sand"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "carpet", "tile", "pew"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "pool", "steam", "angle", "circle", "rubble", "stairs_up", "stairs_down"]);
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
  damage_bonus = (str_, siz) => {
    let t;
    t = $add(str_, siz);
    if ((t <= 12)) {
      return "-1d6";
    }
    if ((t <= 16)) {
      return "-1d4";
    }
    if ((t <= 24)) {
      return "0";
    }
    if ((t <= 32)) {
      return "+1d4";
    }
    if ((t <= 40)) {
      return "+1d6";
    }
    return $fmt1("+%dd6", (2 + Math.floor((t - 41) / 16)));
  };
  $M.damage_bonus = damage_bonus;
  resistance = (active, passive) => {
    return Math.max(5, Math.min(95, (50 + $mul(5, $sub(active, passive)))));
  };
  $M.resistance = resistance;
  CHARS = ["STR", "CON", "SIZ", "INT", "POW", "DEX", "APP", "EDU"];
  $M.CHARS = CHARS;
  CHAR_DICE = $d(["STR", "3d6", "CON", "3d6", "SIZ", "2d6+6", "INT", "2d6+6", "POW", "3d6", "DEX", "3d6", "APP", "3d6", "EDU", "3d6+3"]);
  $M.CHAR_DICE = CHAR_DICE;
  SKILLS = $d(["Bargain", 5, "Credit Rating", 15, "Cthulhu Mythos", 0, "Dodge", 0, "Fast Talk", 5, "First Aid", 30, "Fist/Punch", 50, "Handgun", 20, "History", 20, "Latin", 1, "Library Use", 25, "Listen", 25, "Locksmith", 1, "Medicine", 5, "Melee", 25, "Occult", 5, "Persuade", 15, "Psychology", 5, "Rifle", 25, "Shotgun", 30, "Sneak", 10, "Spot Hidden", 25]);
  $M.SKILLS = SKILLS;
  SKILL_CAP = 85;
  $M.SKILL_CAP = SKILL_CAP;
  PERSONAL = $d(["Dodge", 3, "Spot Hidden", 3, "Listen", 2, "Handgun", 2, "First Aid", 2, "Sneak", 1, "Fist/Punch", 1, "Psychology", 1]);
  $M.PERSONAL = PERSONAL;
  OCCUPATIONS = $d(["Antiquarian", $d(["skills", $d(["Bargain", 2, "Credit Rating", 2, "History", 3, "Latin", 2, "Library Use", 3, "Occult", 2, "Spot Hidden", 2, "Psychology", 1]), "cash", 40, "weapons", ["Walking Cane"], "items", $d([]), "desc", "A collector of old things, with an eye for detail, a purse for rare books and a smattering of Latin."]), "Author", $d(["skills", $d(["Library Use", 3, "History", 2, "Occult", 2, "Persuade", 2, "Psychology", 2, "Latin", 1, "Fast Talk", 1, "Listen", 1]), "cash", 20, "weapons", [], "items", $d(["first aid kit", 1]), "desc", "A writer of strange tales who has read too much, and is about to learn that some of it was true."]), "Dilettante", $d(["skills", $d(["Credit Rating", 4, "Persuade", 2, "Fast Talk", 2, "Shotgun", 2, "Bargain", 1, "Occult", 1, "History", 1, "Latin", 1]), "cash", 90, "weapons", ["Shotgun"], "items", $d(["shells", 8]), "desc", "Wealthy and idle until now. Money opens many doors in Arkham, and a fine shotgun closes others."]), "Doctor of Medicine", $d(["skills", $d(["Medicine", 4, "First Aid", 3, "Psychology", 2, "Latin", 2, "Credit Rating", 1, "Persuade", 1, "Spot Hidden", 1, "Listen", 1]), "cash", 50, "weapons", [], "items", $d(["first aid kit", 3, "laudanum", 1]), "desc", "A physician: binds wounds better than anyone, steadies frayed nerves, and is welcome at the hospital and the Sanitarium."]), "Journalist", $d(["skills", $d(["Fast Talk", 3, "Persuade", 2, "Psychology", 2, "Library Use", 2, "History", 1, "Spot Hidden", 2, "Listen", 2, "Sneak", 1]), "cash", 15, "weapons", [], "items", $d(["flashlight", 1]), "desc", "A newspaperman with a nose for a story and a way with people, and the run of the newspaper morgues."]), "Police Detective", $d(["skills", $d(["Handgun", 3, "Fist/Punch", 1, "Spot Hidden", 2, "Listen", 2, "Psychology", 2, "Persuade", 1, "Dodge", 1, "Melee", 1]), "cash", 20, "weapons", [".38 Revolver"], "items", $d(["pistol rounds", 18, "flashlight", 1]), "desc", "On leave from the Boston police, with a badge, a revolver and the habit of asking questions."]), "Private Investigator", $d(["skills", $d(["Handgun", 2, "Locksmith", 3, "Sneak", 2, "Spot Hidden", 2, "Listen", 1, "Fast Talk", 2, "Psychology", 1, "Library Use", 1]), "cash", 25, "weapons", [".38 Revolver"], "items", $d(["pistol rounds", 12, "lockpicks", 1, "flashlight", 1]), "desc", "A gumshoe: picks locks, keeps to the shadows and carries a revolver."]), "Professor", $d(["skills", $d(["Library Use", 4, "Latin", 3, "History", 2, "Occult", 1, "Psychology", 1, "Persuade", 1, "Credit Rating", 2, "Medicine", 1]), "cash", 30, "weapons", [], "items", $d([]), "desc", "A colleague of the missing man. Dr. Armitage trusts you, and the University's books open to you."])]);
  $M.OCCUPATIONS = OCCUPATIONS;
  Weapon = namedtuple("Weapon", "skill dmg impale range cap ammo price");
  $M.Weapon = Weapon;
  WEAPONS = $d(["Fists", Weapon("Fist/Punch", "1d3", false, 0, 0, null, 0), "Switchblade", Weapon("Melee", "1d4", true, 0, 0, null, 2), "Walking Cane", Weapon("Melee", "1d6", false, 0, 0, null, 3), "Crowbar", Weapon("Melee", "1d6", false, 0, 0, null, 2), "Hunting Knife", Weapon("Melee", "1d6", true, 0, 0, null, 4), "Wood Axe", Weapon("Melee", "1d8+2", false, 0, 0, null, 5), ".32 Revolver", Weapon("Handgun", "1d8", true, 7, 6, "pistol rounds", 18), ".38 Revolver", Weapon("Handgun", "1d10", true, 8, 6, "pistol rounds", 25), ".45 Automatic", Weapon("Handgun", "1d10+2", true, 8, 7, "pistol rounds", 40), "Shotgun", Weapon("Shotgun", "4d6", false, 6, 2, "shells", 35), ".30-06 Rifle", Weapon("Rifle", "2d6+3", true, 12, 5, "rifle rounds", 45)]);
  $M.WEAPONS = WEAPONS;
  SHOP_WEAPONS = ["Switchblade", "Crowbar", "Hunting Knife", "Wood Axe", ".32 Revolver", ".38 Revolver", ".45 Automatic", "Shotgun", ".30-06 Rifle"];
  $M.SHOP_WEAPONS = SHOP_WEAPONS;
  AMMO = $d(["pistol rounds", [12, 2], "shells", [8, 2], "rifle rounds", [10, 3]]);
  $M.AMMO = AMMO;
  ITEMS = $d(["first aid kit", "bandages and iodine: First Aid heals 1D3", "laudanum", "calms the mind: ends a fit of insanity, +1 Sanity", "whiskey", "bootleg rye: ends a fit of insanity, +1 Sanity", "flashlight", "lights the dark below the ground", "lockpicks", "+20 to Locksmith", "elder sign", "a star-stone: things of the Mythos cannot pass it", "mausoleum key", "an old iron key", "basement key", "the Sanitarium's basement key", "tunnel key", "a janitor's key to the steam tunnels"]);
  $M.ITEMS = ITEMS;
  Book = namedtuple("Book", "lang hours san mythos occult spell price desc");
  $M.Book = Book;
  BOOKS = $d(["The Golden Bough", Book("English", 4, "0", 0, 3, null, 8, "Frazer's study of magic and religion."), "The Witch-Cult in Western Europe", Book("English", 4, "0", 0, 4, null, 10, "Miss Murray's book on the witches' sabbats."), "Isis Unveiled", Book("English", 6, "0", 0, 5, null, 12, "Madame Blavatsky's thick, strange volumes."), "The Arkham Sabbat Testimonies", Book("English", 6, "1d4", 2, 4, "Elder Sign", 40, "Trial records of 1692: what the accused said they saw."), "The Pale Lantern Liturgy", Book("Latin", 6, "1d6", 4, 2, "Shrivelling", 0, "The cult's own prayers, in a crabbed Latin hand."), "Necronomicon", Book("Latin", 10, "2d6", 8, 6, "Dominate", 0, "The Latin of Olaus Wormius. It should not exist.")]);
  $M.BOOKS = BOOKS;
  SPELLS = $d(["Elder Sign", $d(["mp", 5, "san", "1", "aim", false, "desc", "a ward: Mythos things cannot come near it"]), "Shrivelling", $d(["mp", 6, "san", "1d4", "aim", true, "desc", "withers flesh at a distance: 2D6, no armour"]), "Dominate", $d(["mp", 4, "san", "1", "aim", true, "desc", "POW against POW: the thing obeys you a while"]), "Rite of Dismissal", $d(["mp", 10, "san", "1d10", "aim", false, "desc", "three turns' chanting in the stone circle closes the door"])]);
  $M.SPELLS = SPELLS;
  Monster = namedtuple("Monster", "name tile hp atk dmg armour pow san traits ranged hint");
  $M.Monster = Monster;
  MONSTERS = $d(["rat", Monster("rat", "rat", "1d3", 40, "1d3", 0, 3, null, "", null, ""), "dog", Monster("stray dog", "dog", "2d4", 30, "1d6", 0, 6, null, "", null, ""), "thug", Monster("thug", "thug", "2d6+6", 45, "1d6+1", 0, 10, null, "human", null, ""), "cultist", Monster("cultist", "cultist", "2d6+6", 40, "1d6", 0, 11, null, "human ranged", [30, "1d10"], "a man, only a man, under that hood"), "madman", Monster("madman", "madman", "2d6+5", 35, "1d4+1", 0, 9, ["0", "1"], "human", null, ""), "ghoul", Monster("ghoul", "ghoul", "2d6+4", 35, "1d6+1d4", 0, 12, ["0", "1d6"], "half_firearms", null, "a ghoul: bullets and shot do it half harm"), "deepone", Monster("deep one", "deepone", "3d6+3", 30, "1d6+1d4", 1, 12, ["0", "1d6"], "swim", null, "a deep one, of the sea; its scales turn a little"), "ratthing", Monster("rat-thing", "ratthing", "1d4+1", 35, "1d4", 0, 8, ["0", "1d6"], "fast erratic", null, "a rat-thing, a witch's familiar"), "zombie", Monster("reanimated corpse", "zombie", "2d6+8", 30, "1d8", 0, 1, ["1", "1d8"], "half_firearms slow", null, "the reanimated dead: slow, but bullets do it half harm"), "migo", Monster("mi-go", "migo", "3d6", 30, "1d6", 0, 13, ["0", "1d6"], "erratic ranged", [25, "1d8"], "a fungus from Yuggoth; its mist projector stings"), "byakhee", Monster("byakhee", "byakhee", "3d6+5", 35, "1d6+1d6", 2, 11, ["1", "1d6"], "fast", null, "a byakhee, a thing that flies between stars"), "nightgaunt", Monster("nightgaunt", "nightgaunt", "2d6+6", 30, "1d3", 2, 10, ["0", "1d6"], "grab erratic", null, "a nightgaunt: it seizes, and tickles"), "witch", Monster("witch-crone", "witch", "2d6+6", 35, "1d4", 0, 18, ["0", "1d4"], "ranged", [35, "1d6"], "a witch, centuries old, who casts curses"), "darkyoung", Monster("dark young", "darkyoung", "3d6+10", 40, "2d6", 3, 16, ["1d3", "1d10"], "", null, "a dark young of Shub-Niggurath"), "master", Monster("cult master", "master", "2d6+8", 45, "1d6", 0, 18, ["0", "1d3"], "human ranged", [40, "2d6"], "the master of the Pale Lantern, a sorcerer"), "dweller", Monster("Dweller Between", "dweller", "80", 50, "2d6+1d6", 4, 30, ["1d6", "1d12"], "magic_only bound ranged", [35, "1d8"], "the thing beyond the door: only magic harms it; the Rite of Dismissal sends it back")]);
  $M.MONSTERS = MONSTERS;
  BOSS_TITLES = $d(["ghoul", "the Ghoul Elder", "witch", "the Witch-Crone", "zombie", "the Surgeon Reanimate", "migo", "the Mi-Go Surgeon", "deepone", "the Deep One Priest", "darkyoung", "the Dark Young of the Hill"]);
  $M.BOSS_TITLES = BOSS_TITLES;
  MALE = ["Abner", "Asa", "Barnabas", "Calvin", "Cyrus", "Ebenezer", "Edgar", "Elihu", "Ezra", "Franklin", "George", "Harold", "Herbert", "Hiram", "Ira", "Jedediah", "Josiah", "Lemuel", "Luther", "Moses", "Nahum", "Obed", "Silas", "Thaddeus", "Walter", "Wilbur", "Zadok", "Arthur", "Frank", "Joe", "Tom", "Charlie", "Sam", "Eddie", "Patrick"];
  $M.MALE = MALE;
  FEMALE = ["Abigail", "Agatha", "Bessie", "Clara", "Dorothy", "Edith", "Eliza", "Esther", "Hannah", "Harriet", "Hepzibah", "Lavinia", "Lydia", "Mabel", "Martha", "Mercy", "Mildred", "Prudence", "Ruth", "Sarah", "Temperance", "Violet", "Winifred", "Zelda", "Ida"];
  $M.FEMALE = FEMALE;
  SURNAMES = ["Allen", "Bishop", "Brown", "Carver", "Chandler", "Corey", "Curwen", "Dexter", "Eaton", "Fenner", "Gedney", "Gilman", "Hale", "Hathorne", "Hopkins", "Hutchins", "Lathrop", "Mather", "Noyes", "Olmstead", "Parris", "Peabody", "Pickering", "Prinn", "Proctor", "Putnam", "Saltonstall", "Sewall", "Stoddard", "Tarbox", "Tillinghast", "Upham", "Wakefield", "Whipple", "Winthrop", "Doyle", "Kowalski", "O'Brien", "Rossi", "Murphy", "Sullivan"];
  $M.SURNAMES = SURNAMES;
  OLD_FAMILIES = ["Corwin", "Hollister", "Pickering", "Whitcombe", "Lathrop", "Tillinghast", "Gedney", "Bowditch"];
  $M.OLD_FAMILIES = OLD_FAMILIES;
  GREETINGS = ["Good day.", "Afternoon.", "Hello there.", "Can I help you?", "Mm? Oh, hello.", "Evening's coming early these days."];
  $M.GREETINGS = GREETINGS;
  BYES = ["Good day to you.", "Mind how you go.", "Lock your door tonight.", "So long.", "Take care, now."];
  $M.BYES = BYES;
  HEALTH = ["Well enough, thank you.", "Can't complain.", "Haven't slept well, truth be told. Strange dreams.", "A touch of the grippe, but I'll live."];
  $M.HEALTH = HEALTH;
  JOBS = [["mill hand", "I work the looms at the textile MILL, ten hours a day.", $d(["mill", "The mill's on short time. Too much cloth, not enough buyers."])], ["newsboy", "I sell the Advertiser and the Gazette, mister! Extra!", $d(["extra", "Professor gone missing! Read all about it! Two cents!"])], ["student", "I'm a junior at MISKATONIC. Chemistry, mostly.", $d(["misk", "The University's the pride of Arkham. Its library has books they keep under lock and key, they say."])], ["housewife", "I keep house for my husband and four children.", $d([])], ["cab driver", "I drive a cab, when there's a fare. Mostly there isn't.", $d(["fare", "Nobody takes a cab in Arkham. It's all walking distance, they say. Even the GRAVEYARD."])], ["milkman", "I deliver milk. Up before dawn, every day.", $d(["dawn", "You see things, up before dawn. Folks coming home that shouldn't be out. Robes, I'd swear."])], ["mailman", "I carry the mail. Every street in Arkham, twice a day.", $d([])], ["seamstress", "I take in sewing.", $d([])], ["dockhand", "I load barges down in RIVERTOWN.", $d(["rive", "Rivertown's rough. Bootleggers, and the Innsmouth crowd."])], ["shop girl", "I work the counter at the five and dime.", $d([])], ["retired sea captain", "Sailed the China trade forty years. Now I walk, and remember.", $d(["chin", "Saw things in the South Seas I won't speak of. Fish that weren't fish."])], ["bricklayer", "I lay brick. There's building going on up on French Hill.", $d([])], ["schoolteacher", "I teach the third grade.", $d([])], ["handyman", "Odd jobs, mostly. Carpentry.", $d([])]];
  $M.JOBS = JOBS;
  TIPS = ["Dexter's Hardware sells guns, and ammunition, and good flashlights. You'll want a light, wherever you're going.", "Corcoran's drug store has first aid kits. And laudanum, for the nerves.", "The Sanitarium on Derby Street treats nervous cases. For a fee.", "St. Mary's Hospital on the campus will patch you up.", "Ask at the newspapers: the Advertiser keeps a MORGUE of old stories.", "The Hotel Miskatonic's the finest in town. Five stories tall!", "The bank on the Square holds your savings, if you've any left.", "They say the barber shop on Garrison Street sells more than shaves. Ask for the SPECIAL.", "There's an antiquarian bookshop up in Northside, all dust and Latin.", "Dr. ARMITAGE at the University library knows more than he tells.", "If you want to be on the river, old Gus at the dock rents boats."];
  $M.TIPS = TIPS;
  CULT_RUMOURS = ["Folks have seen lights on the river ISLAND at night. Nobody goes there. Nobody ever has.", "My cousin saw men in robes carrying a LANTERN past the graveyard, after midnight.", "Dogs have been going missing all over town. Cats too.", "There's talk of a secret society among the better families. The Pale LANTERN, someone called it, and then wouldn't say more.", "The professor who vanished, ASHCROFT, was asking questions about old Arkham families before he went."];
  $M.CULT_RUMOURS = CULT_RUMOURS;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....bbbbbbbb....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....cccccc.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hhhhhh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....cccccccc....", "...cccccccccc...", "......k..k......", ".....ss..ss....."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  { const $9 = "#e0b090", $10 = "#1a1a1a";
    SKIN = $9;
    EYE = $10;
  }
  $M.SKIN = SKIN;
  $M.EYE = EYE;
  person = $f((shape, hat, coat, hair = "#3a2a1a", brim = null, tie = null, shirt = "#e8e4d8", pants = "#3a3530", shoes = "#1e140c", skin = SKIN) => {
    return [shape, $d(["h", hat, "b", ($T(brim) ? brim : hat), "y", hair, "k", skin, "e", EYE, "c", coat, "w", shirt, "t", ($T(tie) ? tie : coat), "p", pants, "s", shoes])];
  }, ["shape", "hat", "coat", "hair", "brim", "tie", "shirt", "pants", "shoes", "skin"]);
  $M.person = person;
  PEOPLE = $d(["investigator", $K(person, null, ["M", "#6a4a2a", "#a88a5a"], {brim: "#4a3218", tie: "#7a1a1a"}), "man", $K(person, null, ["M", "#2a2a2a", "#55555c"], {tie: "#3a2a5a"}), "man2", $K(person, null, ["M", "#6a6a6a", "#6a4a30"], {tie: "#2a4a2a"}), "man3", $K(person, null, ["M", "#d8c080", "#2a3a5a"], {brim: "#b8a060", tie: "#8a2020"}), "worker", $K(person, null, ["M", "#4a4a4a", "#3a4a7a"], {tie: "#3a4a7a", shirt: "#3a4a7a"}), "student", $K(person, null, ["M", "#c8a050", "#8a2a2a"], {hair: "#c8a050", shirt: "#8a2a2a"}), "police", $K(person, null, ["M", "#1a2240", "#1e2a50"], {brim: "#101830", tie: "#1e2a50", shirt: "#c8a840", pants: "#1e2a50"}), "prof", $K(person, null, ["M", "#d0d0d0", "#5a5048"], {hair: "#d0d0d0", tie: "#6a3a1a"}), "armitage", $K(person, null, ["M", "#ececec", "#26262c"], {hair: "#ececec", tie: "#26262c"}), "doctor", $K(person, null, ["M", "#4a3a2a", "#e8e8e8"], {hair: "#4a3a2a", tie: "#3a5a8a"}), "priest", $K(person, null, ["M", "#8a8a8a", "#1a1a1a"], {hair: "#8a8a8a", tie: "#1a1a1a", shirt: "#ffffff"}), "boatman", $K(person, null, ["M", "#d8b030", "#d8b030"], {tie: "#d8b030", pants: "#3a3a3a"}), "shopkeep", $K(person, null, ["M", "#7a5a3a", "#ded6c4"], {hair: "#7a5a3a", tie: "#ded6c4", shirt: "#ded6c4"}), "thug", $K(person, null, ["M", "#2a2a2a", "#3a3030"], {tie: "#3a3030", pants: "#222222"}), "madman", $K(person, null, ["M", "#7a6a5a", "#d8d8c8"], {hair: "#7a6a5a", tie: "#d8d8c8", shirt: "#d8d8c8", pants: SKIN}), "woman", person("F", "#6a2a4a", "#8a3a5a"), "woman2", person("F", "#2a4a6a", "#3a5a8a"), "woman3", person("F", "#3a3a3a", "#5a5a3a"), "flapper", $K(person, null, ["F", "#1a1a1a", "#c0a040"], {hair: "#1a1a1a"}), "nurse", person("F", "#f4f4f4", "#ececec"), "landlady", $K(person, null, ["F", "#a8a8a8", "#4a3a5a"], {hair: "#a8a8a8"})]);
  $M.PEOPLE = PEOPLE;
  TOWNSFOLK_TILES = ["man", "man2", "man3", "worker", "student", "woman", "woman2", "woman3", "flapper"];
  $M.TOWNSFOLK_TILES = TOWNSFOLK_TILES;
  ART = $d(["cultist", [$d(["r", "#8a8a7a", "d", "#141414", "e", "#f0e060", "L", "#f8f0a0", "k", SKIN]), ["................", "......rrrr......", ".....rrrrrr.....", "....rrrddrrr....", "....rrddddrr....", "....rrdeedrr....", "....rrrddrrr....", "....rrrrrrrr....", "...rrrrrrrrrr...", "..rrrrrrrrrrrk..", "..rrrrrrrrrr.L..", "..rrrrrrrrrrLLL.", "..rrrrrrrrrr.L..", "..rrrrrrrrrr....", "..rrrrrrrrrr....", "...rr....rr....."]], "rat", [$d(["g", "#6a5a4a", "e", "#ff3030", "n", "#d08080", "t", "#c09090"]), ["................", "................", "................", "................", "................", "................", "................", "................", "................", "...gg...........", "..gggggg........", ".egggggggg......", "ngggggggggggt...", "..gggggggg..tt..", "...t..t......tt.", "................"]], "dog", [$d(["f", "#7a6040", "e", "#1a1a1a", "n", "#1a1a1a"]), ["................", "................", "................", "................", "................", "................", "...........ff...", "..........ffff..", "..........fffen.", "f.........fff...", ".ffffffffffff...", "..fffffffff.....", "..fffffffff.....", "..f.f....f.f....", "..f.f....f.f....", "................"]], "cat", [$d(["k", "#161616", "e", "#e0e040"]), ["................", "................", "................", "................", "................", "................", "................", "................", "................", "...........k.k..", "...........kkk..", ".k.........kek..", "..k.kkkkkkkkkk..", "..kkkkkkkkkkk...", "....kkkkkkkk....", "....k.k..k.k...."]], "ghoul", [$d(["g", "#6a7a5a", "e", "#e0e040", "m", "#3a2a2a", "t", "#e0e0d0", "c", "#d0d0b0"]), ["................", "................", ".....g....g.....", ".....gg..gg.....", ".....gggggg.....", "....ggeggegg....", "....gggggggg....", ".....gmmmmg.....", "......gttg......", "...gggggggggg...", "..gg.gggggg.gg..", ".gg..gggggg..gg.", ".c...gggggg...c.", ".....gg..gg.....", "....gg....gg....", "...ccc....ccc..."]], "deepone", [$d(["f", "#3a6a5a", "e", "#e0e0a0", "m", "#1a2a2a", "b", "#8aa890", "w", "#2a5a4a"]), ["................", "......ffff......", ".....ffffff.....", "....ffffffff....", "...eeffffffee...", "....ffffffff....", "....fmmmmmmf....", ".....ffffff.....", "...ffbbbbbbff...", "..ff.bbbbbb.ff..", "..f..bbbbbb..f..", ".ww..bbbbbb..ww.", ".....ffffff.....", ".....ff..ff.....", "....fff..fff....", "...www....www..."]], "ratthing", [$d(["h", "#4a3a30", "k", SKIN, "e", "#ff2020", "t", "#b09080"]), ["................", "................", "................", "................", "................", "................", "................", "................", "................", "...hh...........", "..hhhhhhh.......", ".kkehhhhhh......", "kkkkhhhhhhhht...", "..hhhhhhhh.tt...", "..hh..hh....tt..", "..kk..kk........"]], "zombie", [$d(["k", "#8a9a7a", "h", "#3a3a2a", "e", "#1a1a1a", "m", "#4a2a2a", "c", "#5a4a3a", "p", "#3a3a3a"]), ["................", "......hhhh......", ".....hkkkkh.....", ".....kekkek.....", ".....kkkkkk.....", "......kmmk......", "......kkkk......", "..kk.cccccc.....", "...kkccccccc....", ".....cccccckkk..", ".....cc.ccc.....", ".....cccccc.....", ".....pp..pp.....", ".....pp...p.....", "....ppp...pp....", "....kk.....kk..."]], "migo", [$d(["p", "#e090a0", "P", "#ff60a0", "w", "#7a5a7a", "b", "#c08070", "c", "#5a3a3a"]), ["................", "......pppp......", ".....pPppPp.....", "ww...pppppp...ww", "www...pppp...www", "wwww..bbbb..wwww", ".www.bbbbbb.www.", "..wwbbbbbbbbww..", "....bbbbbbbb....", "...cbbbbbbbbc...", "..c..bbbbbb..c..", ".c...bbbbbb...c.", ".....b.bb.b.....", "....b..bb..b....", "...b...bb...b...", "..c....cc....c.."]], "byakhee", [$d(["w", "#3a3040", "h", "#9a9080", "e", "#ff4020", "b", "#5a4a3a", "c", "#c0b090"]), ["................", "w..............w", "ww.....hh.....ww", "www...hhhh...www", "wwww.hehheh.wwww", "wwwwwhhhhhhwwwww", ".wwwwbbbbbbwwww.", "..wwwbbbbbbwww..", "...wwbbbbbbww...", "....wbbbbbbw....", ".....bbbbbb.....", "......bbbb......", ".....c.bb.c.....", "....c..bb..c....", "........b.......", "................"]], "nightgaunt", [$d(["b", "#1a1a22", "h", "#44444e", "w", "#26262e", "t", "#44444e"]), ["....h......h....", "....hh....hh....", ".....hhhhhh.....", ".....bbbbbb.....", "w....bbbbbb....w", "ww....bbbb....ww", "www.bbbbbbbb.www", "wwwwbbbbbbbbwwww", ".wwwbbbbbbbbwww.", "..wwbbbbbbbbww..", "....bbbbbbbb....", ".....bbbbbb.....", ".....bb..bb....t", ".....bb..bb...t.", "....bb....bbtt..", "....bb.....t...."]], "witch", [$d(["s", "#3a2a3a", "y", "#c0c0c0", "k", "#c0b090", "e", "#a0ff60", "n", "#a89870", "m", "#3a1a1a"]), ["................", "......ssss......", ".....ssssss.....", "....ssykkyss....", "....sykekeys....", "....ssknnkss....", "....sssmmsss....", "...ssssssssss...", "..ssssssssssss..", ".kssssssssssssk.", ".k.ssssssssss.k.", "...ssssssssss...", "...ssssssssss...", "...ssssssssss...", "....ssssssss....", "....kk....kk...."]], "darkyoung", [$d(["b", "#1e1a14", "t", "#2e2a1e", "m", "#a02020", "h", "#3a3a2a"]), ["..t..........t..", "...t..tttt..t...", "t...tttttttt...t", ".t.tbbbbbbbbt.t.", "..tbbbmbbbbbbt..", "..bbbbbbbmbbbb..", ".tbbmbbbbbbbbbt.", "t.bbbbbbbbmbbb.t", "..bbbbmbbbbbbb..", "..bbbbbbbbbbbb..", "...bbbbbbbbbb...", "....bbbbbbbb....", "....bb.bb.bb....", "....bb.bb.bb....", "...hhh.hh.hhh...", "................"]], "dweller", [$d(["o", "#4a3a6a", "O", "#8a6ab0", "e", "#f0f070"]), ["....oo....oo....", "...oOOo..oOOo...", "..ooOOooooOOoo..", ".oOOooeOOeooOOo.", ".oOooOOooOOooOo.", "oOOoeoOOOOoeoOOo", "oOooOOooooOOooOo", ".ooOOoeOOeoOOoo.", "..oOooOOOOooOo..", ".ooOOooooooOOoo.", "oOOoo.oOOo.ooOOo", "oOo..ooOOoo..oOo", ".o...oOooOo...o.", "....oOo..oOo....", "...oO......Oo...", "...o........o..."]], "boat", [$d(["b", "#6a4424", "B", "#8a5a30", "h", "#6a4a2a", "k", SKIN, "c", "#a88a5a", "o", "#c8b080"]), ["................", "................", "......bbbb......", ".....bBBBBb.....", "....bBBBBBBb....", "...bBBBhhBBBb...", "o..bBBhhhhBBb..o", ".o.bBBBkkBBBb.o.", "..obBBccccBBbo..", "...bBBccccBBb...", "...bbbbbbbbbb...", "...bBBBBBBBBb...", "....bBBBBBBb....", ".....bBBBBb.....", "......bbbb......", "................"]], "hit", [$d(["r", "#ff3020", "y", "#ffe070", "w", "#ffffff"]), ["................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....r.y.r......", "......yyy.......", "..rryyywyyyrr...", "......yyy.......", ".....r.y.r......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................"]], "bolt", [$d(["p", "#a040e0", "d", "#3a1050", "w", "#f0c0ff"]), ["................", "......pppp......", "....ppddddpp....", "...pdd....ddp...", "...pd..pp..dp...", "..pd..pwwp..dp..", "..pd.pw..wp.dp..", "..pd.pw.wwp.dp..", "..pd..pwwp..dp..", "..pdd..pp..ddp..", "...pdd....ddp...", "....ppddddpp....", "......pppp......", "................", "................", "................"]], "bullet", [$d(["y", "#ffe070", "w", "#ffffff"]), ["................", "................", "................", "................", "................", "................", ".......yy.......", "......ywwy......", "......ywwy......", ".......yy.......", "................", "................", "................", "................", "................", "................"]], "ward", [$d(["g", "#70c080", "G", "#c0ffd0", "e", "#ff7040"]), ["................", ".......gg.......", ".......GG.......", "......gGGg......", "gggggggGGggggggg", ".gGGGGgeeGGGGGg.", "..gGGGgeeGGGGg..", "...gGGGGGGGGg...", "....gGGGGGGg....", "....gGGggGGg....", "...gGGg..gGGg...", "...gGg....gGg...", "..gGg......gGg..", "..gg........gg..", "................", "................"]], "note", [$d(["p", "#e8e0c8", "l", "#7a7060", "s", "#a09880"]), ["................", "................", "................", "................", "................", ".....ppppppp....", ".....pllllpps...", ".....ppppppps...", ".....plllllps...", ".....ppppppps...", ".....pllllpps...", ".....ppppppps...", "......sssssss...", "................", "................", "................"]], "leaf", [$d(["p", "#d8c8a0", "l", "#5a3a1a", "r", "#a02020", "e", "#b8a880"]), ["................", "................", "................", "....ppppppppe...", "....pllllllppe..", "....pppppppppp..", "....plllllllpp..", "....ppppppppp...", "....plllllllpp..", "....pppppppppp..", "....pllllrlpp...", "....pppprrrppp..", "....ppppprpppp..", "....e.pp.pp.pe..", "................", "................"]], "book", [$d(["c", "#6a2a1a", "p", "#e8e0c8", "g", "#c8a040"]), ["................", "................", "................", "................", "................", ".....ccccccc....", ".....cgggggcp...", ".....ccccccccp..", ".....cccgcccp...", ".....ccccccccp..", ".....cccccccp...", ".....ccccccccp..", "......ppppppp...", "................", "................", "................"]], "key", [$d(["i", "#8a8a90", "d", "#4a4a50"]), ["................", "................", "................", "................", "................", "................", "....iii.........", "...i...i........", "...i...iiiiiiii.", "...i...i....d.d.", "....iii.....d.d.", "................", "................", "................", "................", "................"]], "kit", [$d(["w", "#ececec", "r", "#d02020", "s", "#a0a0a0"]), ["................", "................", "................", "................", "................", "....wwwwwwww....", "....wwwrrwwws...", "....wwwrrwwws...", "....wrrrrrrws...", "....wrrrrrrws...", "....wwwrrwwws...", "....wwwrrwwws...", ".....sssssssss..", "................", "................", "................"]], "ammo", [$d(["b", "#8a6a30", "y", "#d8b040", "d", "#5a4420"]), ["................", "................", "................", "................", "................", "................", ".....y.y.y.y....", ".....y.y.y.y....", "....bbbbbbbbb...", "....bdddddddb...", "....bbbbbbbbb...", "....bbbbbbbbb...", "................", "................", "................", "................"]], "cash", [$d(["g", "#5a8a4a", "d", "#3a6a2a", "w", "#c8d8b0"]), ["................", "................", "................", "................", "................", "................", "...ggggggggggg..", "...gdwwdgdwwdg..", "...gwgggwgggwg..", "...gdwwdgdwwdg..", "...ggggggggggg..", "................", "................", "................", "................", "................"]], "bones", [$d(["w", "#d8d4c0", "s", "#a8a490", "d", "#1a1a1a"]), ["................", "................", "................", "................", "................", "................", "................", "....wwww........", "...wdwwdw.......", "...wwwwww....w..", "....wsws.ww.ww..", "..........www...", "...ww...ww.wws..", "....wwwww...s...", "...ss...........", "................"]], "trap", [$d(["d", "#0a0a0a", "s", "#8a8a8a", "e", "#3a3a3a"]), ["................", "................", "................", "................", "....eeeeeeee....", "...edddddddde...", "...edsddsddde...", "...eddsddsdde...", "...edsddsddde...", "...eddddddsde...", "...edddsdddde...", "....eeeeeeee....", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  $set(ART, "master", [$dict($get($get(ART, "cultist"), 0), $d(["r", "#3a1a4a", "e", "#ff4040", "L", "#a0ff80"])), $get($get(ART, "cultist"), 1)]);
  FLOOR_ITEMS = new $S(["note", "leaf", "book", "key", "kit", "ammo", "cash", "bones", "trap", "ward"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  GRASS = ["#56602e", "#626d34", "#4a5428", "#8a5a24", "#a8642a"];
  $M.GRASS = GRASS;
  grass = (rng) => {
    let g;
    g = grid_of($get(GRASS, 0));
    speckle(g, rng, $slice(GRASS, 1, 3), 0.35);
    speckle(g, rng, $slice(GRASS, 3), 0.03);
    return g;
  };
  $M.grass = grass;
  water = (rng, phase) => {
    let g, y, x0, k;
    g = grid_of("#1c3644");
    speckle(g, rng, ["#20404e"], 0.3);
    for (let $11 = 2, $11e = 16; $11 < $11e; $11 += 4) {
      y = $11;
      x0 = $modn(((y * 5) + $mul(phase, 3)), 16);
      for (let $12 = 0, $12e = 4; $12 < $12e; $12 += 1) {
        k = $12;
        $set($get(g, y), $modn((x0 + k), 16), "#3a6474");
      }
    }
    return g;
  };
  $M.water = water;
  tree = (rng, colours) => {
    let g, light, mid, dark;
    g = grass(rng);
    rect(g, 7, 11, 8, 15, "#4a3020");
    {
      const $13 = colours;
      const $14 = $u($13);
      light = $14[0];
      mid = $14[1];
      dark = $14[2];
    }
    disc(g, 7.5, 7, 6.6, dark, rng, 0.6);
    disc(g, 7.5, 6.5, 5.6, mid, rng, 0.6);
    disc(g, 6, 5, 2.6, light, rng, 0.5);
    speckle_within(g, rng, mid, [light, dark], 0.12);
    return g;
  };
  $M.tree = tree;
  draw_terrain = (name, frame = 0) => {
    let rng, g, y, _, x, glow, i, c, pts, a;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "field")) {
      g = grid_of("#6b5a35");
      for (let $15 = 1, $15e = 16; $15 < $15e; $15 += 3) {
        y = $15;
        rect(g, 0, y, 15, y, "#55462a");
      }
      speckle(g, rng, ["#8a7845", "#7a6a3e"], 0.15);
      return g;
    }
    if ((name === "sand")) {
      g = grid_of("#9a8a60");
      speckle(g, rng, ["#aa9a6c", "#8a7a52"], 0.3);
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#6e5a3c");
      speckle(g, rng, ["#7e6a48", "#5e4a30"], 0.3);
      return g;
    }
    if ((name === "woods")) {
      g = grid_of("#2a2412");
      for (let $16 = 0, $16e = 7; $16 < $16e; $16 += 1) {
        _ = $16;
        c = rng.choice(["#6e3a1a", "#8a4a1c", "#4b5320", "#7a5a1e", "#5a2a14"]);
        disc(g, rng.uniform(1, 14), rng.uniform(1, 14), rng.uniform(2.5, 4.5), c, rng, 0.7);
      }
      speckle(g, rng, ["#2a2412", "#a8642a"], 0.08);
      return g;
    }
    if ((name === "tree" || name === "tree2" || name === "tree3")) {
      return tree(rng, $get($d(["tree", ["#e08a2e", "#c8641e", "#8a3e14"], "tree2", ["#c8502e", "#a8321e", "#6e1e12"], "tree3", ["#e0c040", "#c8a028", "#8a6a14"]]), name));
    }
    if ((name === "street")) {
      return stone_blocks(rng, "#58585e", "#3c3c40", 5, 4);
    }
    if ((name === "water")) {
      return water(rng, frame);
    }
    if ((name === "bridge")) {
      g = planks(rng, "#6e4e2e", "#4a321c");
      rect(g, 0, 0, 1, 15, "#3a2a1a");
      rect(g, 14, 0, 15, 15, "#3a2a1a");
      return g;
    }
    if ((name === "dock")) {
      return $K(planks, null, [rng, "#7a5a36", "#3a2a18"], {vertical: true});
    }
    if ((name === "rail")) {
      g = grid_of("#5a5248");
      speckle(g, rng, ["#6a6258", "#4a4238"], 0.4);
      for (const $17 of [1, 5, 9, 13]) {
        x = $17;
        rect(g, x, 3, (x + 1), 12, "#4a3420");
      }
      rect(g, 0, 5, 15, 5, "#9a9aa0");
      rect(g, 0, 10, 15, 10, "#9a9aa0");
      return g;
    }
    if ((name === "house" || name === "house2" || name === "house3")) {
      return roof(rng, $get($d(["house", "#4e5662", "house2", "#7a3a2e", "house3", "#5e4632"]), name));
    }
    if ((name === "bldg")) {
      return stone_blocks(rng, "#8a4030", "#5a2a20", 4, 3);
    }
    if ((name === "bldg2")) {
      return stone_blocks(rng, "#7a7a7e", "#55555a", 8, 5);
    }
    if ((name === "bldg3")) {
      g = grid_of("#c8c4b4");
      for (let $18 = 3, $18e = 16; $18 < $18e; $18 += 4) {
        y = $18;
        rect(g, 0, y, 15, y, "#9a968a");
      }
      return g;
    }
    if ((name === "door")) {
      g = stone_blocks(rng, "#5a3a2a", "#3a2418", 4, 3);
      rect(g, 4, 2, 11, 15, "#2a1a0c");
      rect(g, 5, 3, 10, 15, "#6a4222");
      rect(g, 7, 3, 8, 15, "#4a2c14");
      rect(g, 9, 9, 9, 9, "#d8b040");
      return g;
    }
    if ((name === "lamp")) {
      g = grass(rng);
      if ((frame === 0)) {
        disc(g, 7.5, 3, 4.5, mix($get(GRASS, 0), "#f0d070", 0.35));
      }
      rect(g, 7, 5, 8, 15, "#2a2a2a");
      rect(g, 5, 14, 10, 15, "#2a2a2a");
      rect(g, 5, 1, 10, 4, ((frame === 0) ? "#f0d070" : "#c8a848"));
      rect(g, 5, 0, 10, 0, "#2a2a2a");
      return g;
    }
    if ((name === "fence")) {
      g = grass(rng);
      rect(g, 0, 4, 15, 4, "#262628");
      rect(g, 0, 12, 15, 12, "#262628");
      for (let $19 = 1, $19e = 16; $19 < $19e; $19 += 3) {
        x = $19;
        rect(g, x, 2, x, 14, "#262628");
        $set($get(g, 1), x, "#3a3a3e");
      }
      return g;
    }
    if ((name === "grave")) {
      g = grass(rng);
      rect(g, 4, 5, 11, 13, "#8a8a8e");
      rect(g, 5, 3, 10, 4, "#8a8a8e");
      rect(g, 10, 5, 11, 13, "#6a6a6e");
      rect(g, 6, 6, 9, 6, "#5a5a5e");
      rect(g, 6, 8, 9, 8, "#5a5a5e");
      rect(g, 3, 14, 12, 14, "#3a4420");
      return g;
    }
    if ((name === "grave2")) {
      g = grass(rng);
      rect(g, 7, 2, 8, 14, "#9a9a9a");
      rect(g, 4, 5, 11, 6, "#9a9a9a");
      rect(g, 8, 2, 8, 14, "#727276");
      rect(g, 5, 14, 10, 15, "#3a4420");
      return g;
    }
    if ((name === "crypt")) {
      return stone_blocks(rng, "#9a968a", "#6e6a5e", 6, 4);
    }
    if ((name === "tomb")) {
      g = stone_blocks(rng, "#9a968a", "#6e6a5e", 6, 4);
      rect(g, 4, 3, 11, 15, "#0e0e0e");
      for (const $20 of [5, 7, 9, 11]) {
        x = $20;
        rect(g, x, 3, x, 15, "#4a4a50");
      }
      rect(g, 4, 9, 11, 9, "#4a4a50");
      return g;
    }
    if ((name === "statue")) {
      g = grass(rng);
      rect(g, 3, 11, 12, 15, "#8a8a8a");
      rect(g, 4, 10, 11, 10, "#a0a0a0");
      rect(g, 6, 2, 9, 9, "#6a5a3a");
      rect(g, 7, 0, 8, 2, "#6a5a3a");
      rect(g, 5, 4, 10, 5, "#6a5a3a");
      return g;
    }
    if ((name === "stone")) {
      g = grass(rng);
      rect(g, 4, 1, 11, 14, "#5a6058");
      rect(g, 5, 0, 10, 0, "#5a6058");
      rect(g, 9, 1, 11, 14, "#454a44");
      speckle_within(g, rng, "#5a6058", ["#6a7a50", "#4a5048"], 0.25);
      return g;
    }
    if ((name === "slab")) {
      g = grass(rng);
      rect(g, 2, 3, 13, 12, "#34343a");
      glow = ((frame === 0) ? "#60e080" : "#30a050");
      for (let $21 = 0, $21e = 8; $21 < $21e; $21 += 1) {
        i = $21;
        $set($get(g, (4 + (Math.floor(i / 2) * 2))), (3 + i), glow);
        $set($get(g, (11 - (Math.floor(i / 2) * 2))), (3 + i), glow);
      }
      rect(g, 7, 4, 8, 11, glow);
      return g;
    }
    if ((name === "sign_n")) {
      g = grass(rng);
      rect(g, 7, 6, 8, 15, "#4a3020");
      rect(g, 2, 2, 13, 6, "#8a6238");
      rect(g, 3, 3, 12, 3, "#4a3020");
      rect(g, 3, 5, 10, 5, "#4a3020");
      return g;
    }
    if ((name === "cave")) {
      g = grid_of("#4a4440");
      speckle(g, rng, ["#5a5450", "#3a3430"], 0.4);
      for (let $22 = 0, $22e = 16; $22 < $22e; $22 += 1) {
        y = $22;
        for (let $23 = 0, $23e = 16; $23 < $23e; $23 += 1) {
          x = $23;
          if (((Math.pow(((x - 7.5) / 5.5), 2) + Math.pow(((y - 10) / 7), 2)) < 1)) {
            $set($get(g, y), x, "#0a0806");
          }
        }
      }
      return g;
    }
    if ((name === "floor")) {
      return planks(rng, "#7a5634", "#5e4024");
    }
    if ((name === "carpet")) {
      g = grid_of("#6e1e1e");
      speckle(g, rng, ["#7a2424"], 0.2);
      for (let $24 = 0, $24e = 16; $24 < $24e; $24 += 4) {
        i = $24;
        {
          const $25 = "#a08030";
          $set($get(g, 1), (i + 1), $25);
          $set($get(g, 14), (i + 2), $25);
        }
        {
          const $26 = "#a08030";
          $set($get(g, (i + 1)), 1, $26);
          $set($get(g, (i + 2)), 14, $26);
        }
      }
      return g;
    }
    if ((name === "tile")) {
      g = grid_of("#d8d8d0");
      for (let $27 = 0, $27e = 16; $27 < $27e; $27 += 1) {
        y = $27;
        for (let $28 = 0, $28e = 16; $28 < $28e; $28 += 1) {
          x = $28;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#b4b4ac");
          }
        }
      }
      return g;
    }
    if ((name === "wall")) {
      g = grid_of("#7a6a4e");
      for (let $29 = 0, $29e = 16; $29 < $29e; $29 += 4) {
        x = $29;
        rect(g, x, 0, x, 9, "#6a5a40");
      }
      rect(g, 0, 10, 15, 15, "#4a3420");
      rect(g, 0, 10, 15, 10, "#3a2614");
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng);
    }
    if ((name === "counter")) {
      g = planks(rng, "#8a6238", "#6a4a28");
      rect(g, 0, 12, 15, 15, "#5a3e20");
      rect(g, 0, 12, 15, 12, "#a07848");
      return g;
    }
    if ((name === "bed")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 2, 1, 13, 15, "#5a3a20");
      rect(g, 3, 2, 12, 14, "#d0ccc0");
      rect(g, 4, 3, 11, 5, "#f0ece0");
      rect(g, 3, 8, 12, 14, "#3a5a8a");
      rect(g, 3, 8, 12, 8, "#5a7aaa");
      return g;
    }
    if ((name === "table")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 2, 3, 13, 12, "#5a3a1a");
      rect(g, 3, 4, 12, 11, "#6e4a26");
      rect(g, 5, 6, 7, 7, "#e8e0c8");
      return g;
    }
    if ((name === "case")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 1, 2, 14, 13, "#4a3020");
      rect(g, 2, 3, 13, 12, "#8ab0b8");
      rect(g, 3, 4, 5, 4, "#d0e8f0");
      rect(g, 6, 7, 9, 10, "#c8a040");
      return g;
    }
    if ((name === "altar")) {
      g = grid_of("#7a5634");
      rect(g, 1, 4, 14, 13, "#e8e4d8");
      rect(g, 7, 1, 8, 9, "#c8a040");
      rect(g, 5, 3, 10, 4, "#c8a040");
      return g;
    }
    if ((name === "pew")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 0, 4, 15, 11, "#4a2c14");
      rect(g, 0, 4, 15, 5, "#6a4224");
      return g;
    }
    if ((name === "exit")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 3, 2, 12, 13, "#8a2a2a");
      rect(g, 4, 3, 11, 12, "#a03a3a");
      return g;
    }
    if ((name === "hatch")) {
      g = planks(rng, "#7a5634", "#5e4024");
      rect(g, 2, 2, 13, 13, "#4a3018");
      rect(g, 3, 3, 12, 12, "#6a4424");
      for (const $30 of [6, 9]) {
        x = $30;
        rect(g, x, 3, x, 12, "#4a3018");
      }
      disc(g, 7.5, 7.5, 1.6, "#8a8a90");
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#2a2620");
      for (let $31 = 0, $31e = 5; $31 < $31e; $31 += 1) {
        i = $31;
        y = (1 + (i * 3));
        c = shade("#8a8070", ((name === "stairs_down") ? (1.0 - (i * 0.16)) : (0.4 + (i * 0.16))));
        rect(g, 2, y, 13, (y + 1), c);
      }
      return g;
    }
    if ((name === "dwall_crypt")) {
      return stone_blocks(rng, "#6a665e", "#3a3832", 6, 4);
    }
    if ((name === "dfloor_crypt")) {
      g = stone_blocks(rng, "#4a4840", "#34322c", 8, 8);
      return g;
    }
    if ((name === "dwall_angle")) {
      g = grid_of("#4a3a52");
      for (let $32 = 0, $32e = 16; $32 < $32e; $32 += 1) {
        y = $32;
        for (let $33 = 0, $33e = 16; $33 < $33e; $33 += 1) {
          x = $33;
          if (($modn((x + (y * 2)), 7) === 0)) {
            $set($get(g, y), x, "#6a5276");
          } else if (($modn(($mul(x, 3) - y), 11) === 0)) {
            $set($get(g, y), x, "#2e2234");
          }
        }
      }
      return g;
    }
    if ((name === "dfloor_angle")) {
      g = grid_of("#3a3226");
      for (let $34 = 0, $34e = 16; $34 < $34e; $34 += 1) {
        y = $34;
        for (let $35 = 0, $35e = 16; $35 < $35e; $35 += 1) {
          x = $35;
          if (($modn((x + y), 5) === 0)) {
            $set($get(g, y), x, "#2a2418");
          }
        }
      }
      return g;
    }
    if ((name === "dwall_cellar")) {
      return stone_blocks(rng, "#6a3a2a", "#3a2018", 4, 3);
    }
    if ((name === "dfloor_cellar")) {
      g = grid_of("#3a3228");
      speckle(g, rng, ["#443a2e", "#302a20"], 0.35);
      return g;
    }
    if ((name === "dwall_tunnel")) {
      g = grid_of("#6a6a66");
      speckle(g, rng, ["#5a5a56", "#727270"], 0.3);
      rect(g, 0, 4, 15, 6, "#8a5a3a");
      rect(g, 0, 4, 15, 4, "#aa7a5a");
      rect(g, 0, 11, 15, 12, "#5a6a7a");
      return g;
    }
    if ((name === "dfloor_tunnel")) {
      g = grid_of("#4a4a48");
      for (let $36 = 0, $36e = 16; $36 < $36e; $36 += 4) {
        x = $36;
        rect(g, x, 0, x, 15, "#3a3a38");
      }
      speckle(g, rng, ["#525250"], 0.15);
      return g;
    }
    if ((name === "dwall_brick")) {
      return stone_blocks(rng, "#4a3028", "#24160e", 4, 3);
    }
    if ((name === "dfloor_wet")) {
      g = stone_blocks(rng, "#3a4040", "#2a2e2e", 8, 8);
      speckle(g, rng, ["#3e5a5a"], 0.08);
      return g;
    }
    if ((name === "dwall_cave")) {
      g = grid_of("#4a4440");
      speckle(g, rng, ["#5a5450", "#3a3430", "#625a54"], 0.5);
      return g;
    }
    if ((name === "dfloor_cave")) {
      g = grid_of("#2e2a26");
      speckle(g, rng, ["#3a3530", "#26221e"], 0.35);
      return g;
    }
    if ((name === "dwall_vault")) {
      g = stone_blocks(rng, "#1e1e24", "#0e0e12", 8, 4);
      speckle(g, rng, ["#2a6a4a"], 0.03);
      return g;
    }
    if ((name === "dfloor_vault")) {
      return stone_blocks(rng, "#26262c", "#18181c", 8, 8);
    }
    if ((name === "pool")) {
      g = water(rng, frame);
      return g;
    }
    if ((name === "steam")) {
      g = grid_of("#4a4a48");
      rect(g, 3, 3, 12, 12, "#2a2a28");
      for (let $37 = 4, $37e = 12; $37 < $37e; $37 += 2) {
        x = $37;
        rect(g, x, 4, x, 11, "#5a5a58");
      }
      if ((frame === 0)) {
        disc(g, 7, 6, 3.5, "#c8c8c8", rng, 0.8);
      } else {
        disc(g, 9, 4, 3, "#a8a8a8", rng, 0.8);
      }
      return g;
    }
    if ((name === "angle")) {
      g = grid_of("#3a2a46");
      c = ((frame === 0) ? "#9a6ad0" : "#6a4aa0");
      for (let $38 = 0, $38e = 16; $38 < $38e; $38 += 1) {
        i = $38;
        {
          const $39 = c;
          $set($get(g, i), i, $39);
          $set($get(g, i), (15 - i), $39);
        }
        $set($get(g, i), $modn((i * 3), 16), "#5a3a70");
      }
      return g;
    }
    if ((name === "circle")) {
      g = stone_blocks(rng, "#26262c", "#18181c", 8, 8);
      c = ((frame === 0) ? "#60e080" : "#30a050");
      for (let $40 = 0, $40e = 16; $40 < $40e; $40 += 1) {
        i = $40;
        a = (((i / 16) * 2) * math.pi);
        $set($get(g, Math.trunc((7.5 + (6 * math.sin(a))))), Math.trunc((7.5 + (6 * math.cos(a)))), c);
      }
      return g;
    }
    if ((name === "rubble")) {
      g = grid_of("#2e2a26");
      for (let $41 = 0, $41e = 5; $41 < $41e; $41 += 1) {
        _ = $41;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(1, 2.2), rng.choice(["#5a5450", "#4a4440"]));
      }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#141414");
      for (let $42 = 1, $42e = 16; $42 < $42e; $42 += 3) {
        x = $42;
        rect(g, x, 0, x, 15, "#5a5a60");
      }
      rect(g, 0, 2, 15, 2, "#5a5a60");
      rect(g, 0, 13, 15, 13, "#5a5a60");
      rect(g, 10, 7, 11, 8, "#8a7a40");
      return g;
    }
    if ((name === "coffin")) {
      g = grid_of("#2e2a26");
      pts = [[5, 1], [10, 1], [13, 5], [11, 15], [4, 15], [2, 5]];
      for (let $43 = 0, $43e = 16; $43 < $43e; $43 += 1) {
        y = $43;
        for (let $44 = 0, $44e = 16; $44 < $44e; $44 += 1) {
          x = $44;
          if ($T(inside_poly((x + 0.5), (y + 0.5), pts))) {
            $set($get(g, y), x, "#5a3a20");
          }
        }
      }
      rect(g, 7, 4, 8, 11, "#8a6a3a");
      rect(g, 5, 6, 10, 7, "#8a6a3a");
      return g;
    }
    if ((name === "crate")) {
      g = grid_of("#2e2a26");
      rect(g, 2, 2, 13, 13, "#8a6a3a");
      rect(g, 2, 2, 13, 2, "#5a4020");
      rect(g, 2, 13, 13, 13, "#5a4020");
      rect(g, 2, 2, 2, 13, "#5a4020");
      rect(g, 13, 2, 13, 13, "#5a4020");
      for (let $45 = 0, $45e = 12; $45 < $45e; $45 += 1) {
        i = $45;
        $set($get(g, (2 + i)), (2 + i), "#5a4020");
      }
      return g;
    }
    if ((name === "dark_altar")) {
      g = grid_of("#18181c");
      rect(g, 1, 4, 14, 13, "#0a0a0c");
      rect(g, 1, 4, 14, 4, "#2a2a30");
      for (const $46 of [3, 12]) {
        x = $46;
        rect(g, x, 1, x, 4, "#e8e0c8");
        $set($get(g, 0), x, ((frame === 0) ? "#f8d060" : "#f89030"));
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = ["grass", "field", "sand", "path", "woods", "tree", "tree2", "tree3", "street", "water", "bridge", "dock", "rail", "house", "house2", "house3", "bldg", "bldg2", "bldg3", "door", "lamp", "fence", "grave", "grave2", "crypt", "tomb", "statue", "stone", "slab", "sign_n", "cave", "floor", "carpet", "tile", "wall", "shelf", "counter", "bed", "table", "case", "altar", "pew", "exit", "hatch", "stairs_down", "stairs_up", "dwall_crypt", "dfloor_crypt", "dwall_angle", "dfloor_angle", "dwall_cellar", "dfloor_cellar", "dwall_tunnel", "dfloor_tunnel", "dwall_brick", "dfloor_wet", "dwall_cave", "dfloor_cave", "dwall_vault", "dfloor_vault", "pool", "steam", "angle", "circle", "rubble", "gate", "coffin", "crate", "dark_altar"];
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["water", "lamp", "slab", "pool", "steam", "angle", "circle", "dark_altar"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px, swapped;
    tiles = $d([]);
    for (const $47 of TERRAIN) {
      name = $47;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $48 of PEOPLE.items()) {
      const $49 = $u($48);
      name = $49[0];
      const $50 = $u($49[1]);
      shape = $50[0];
      pal = $50[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $51 of ART.items()) {
      const $52 = $u($51);
      name = $52[0];
      const $53 = $u($52[1]);
      pal = $53[0];
      rows = $53[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "bolt", "bullet", "ward"]), FLOOR_ITEMS);
    for (const $54 of sprites.items()) {
      const $55 = $u($54);
      name = $55[0];
      px = $55[1];
      $set(tiles, name, px);
      SPRITES.add(name);
      if ($in(name, still)) {
        continue;
      }
      if ((name === "dweller")) {
        {
          const $56 = $get(ART, name);
          const $57 = $u($56);
          pal = $57[0];
          rows = $57[1];
        }
        swapped = $dict(pal, $d(["o", $get(pal, "O"), "O", $get(pal, "o")]));
        $set(tiles, (name + "@1"), art_pixels(swapped, rows));
      } else {
        $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
      }
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  { const $58 = 96, $59 = 72;
    CITY_W = $58;
    CITY_H = $59;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  STREET_X = [6, 16, 26, 36, 46, 56, 66, 76, 86];
  $M.STREET_X = STREET_X;
  NORTH_Y = [5, 11, 17, 23];
  $M.NORTH_Y = NORTH_Y;
  SOUTH_Y = [38, 45, 52, 59, 66];
  $M.SOUTH_Y = SOUTH_Y;
  RAIL_Y = 24;
  $M.RAIL_Y = RAIL_Y;
  BRIDGES = [16, 36, 66];
  $M.BRIDGES = BRIDGES;
  ISLAND = [51, 31];
  $M.ISLAND = ISLAND;
  DOCK = [50, 36];
  $M.DOCK = DOCK;
  CAVE = [2, 62];
  $M.CAVE = CAVE;
  STONES = [[49, 29], [53, 29], [47, 31], [55, 31], [49, 33], [53, 33]];
  $M.STONES = STONES;
  SITES = $d(["advertiser", ["the Arkham Advertiser", "newspaper", ["n", 1, 0, null], "bldg"], "bookshop", ["Bishop's Antiquarian Books", "bookshop", ["n", 2, 0, "L"], "bldg3"], "diner", ["the Silver Spoon Diner", "diner", ["n", 2, 0, "R"], "bldg"], "church", ["the First Church of Arkham", "church", ["n", 3, 0, null], "bldg3"], "sanitarium", ["Arkham Sanitarium", "sanitarium", ["n", 4, 0, null], "bldg2"], "police", ["the Police Station", "police", ["n", 5, 0, null], "bldg2"], "hardware", ["Dexter's Hardware & Sporting Goods", "hardware", ["n", 3, 1, "L"], "bldg"], "speakeasy", ["Nolan's Barber Shop", "speakeasy", ["n", 3, 1, "R"], "bldg3"], "publib", ["the Arkham Public Library", "publib", ["n", 4, 1, null], "bldg2"], "bank", ["the First Bank of Arkham", "bank", ["n", 6, 1, "L"], "bldg2"], "drugstore", ["Corcoran's Drug Store", "drugstore", ["n", 6, 1, "R"], "bldg"], "depot", ["the Boston & Maine Depot", "depot", ["n", 2, 2, null], "bldg"], "busstation", ["the Arkham Bus Station", "bus", ["n", 3, 2, "L"], "bldg"], "warehouse", ["the Marsh warehouse", "lead", ["n", 7, 2, null], "bldg"], "science", ["Science Hall", "science", ["s", 1, 0, null], "bldg"], "arts", ["the Liberal Arts Building", "arts", ["s", 2, 0, null], "bldg"], "library", ["the University Library", "library", ["s", 2, 1, null], "bldg2"], "museum", ["the Exhibit Museum", "museum", ["s", 3, 1, null], "bldg2"], "hospital", ["St. Mary's Hospital", "hospital", ["s", 1, 2, null], "bldg3"], "hotel", ["the Hotel Miskatonic", "hotel", ["s", 4, 1, null], "bldg"], "witchhouse", ["the Witch House", "witchhouse", ["s", 4, 3, "L"], "bldg3"], "boarding", ["your boarding house", "boarding", ["s", 6, 3, "L"], "bldg3"]]);
  $M.SITES = SITES;
  PARK = ["n", 5, 1];
  $M.PARK = PARK;
  LAWNS = [["s", 1, 1], ["s", 3, 0], ["s", 2, 2], ["s", 3, 2]];
  $M.LAWNS = LAWNS;
  GRAVEYARD = [57, 46, 65, 58];
  $M.GRAVEYARD = GRAVEYARD;
  MAUSOLEUM = [61, 47, 64, 48];
  $M.MAUSOLEUM = MAUSOLEUM;
  TOMB = [62, 48];
  $M.TOMB = TOMB;
  EDGE_ROADS = $d(["n", "The road north, to Innsmouth and the Chapman farm.", "w", "The road west, to Billington's Woods and, far beyond, Dunwich.", "s", "The road south, to Kingsport and Martin's Beach.", "e", "The road east, to Crowninshield Manor and Boynton Beach."]);
  $M.EDGE_ROADS = EDGE_ROADS;
  block_rect = (bank, i, j, half = null) => {
    let x0, x1, y0, y1;
    x0 = (7 + $mul(10, i));
    x1 = (x0 + 8);
    if ((bank === "n")) {
      { const $60 = (6 + $mul(6, j)), $61 = (10 + $mul(6, j));
        y0 = $60;
        y1 = $61;
      }
    } else {
      { const $62 = (39 + $mul(7, j)), $63 = (44 + $mul(7, j));
        y0 = $62;
        y1 = $63;
      }
    }
    if ((half === "L")) {
      x1 = (x0 + 3);
    } else if ((half === "R")) {
      x0 = (x0 + 5);
    }
    return [x0, y0, x1, y1];
  };
  $M.block_rect = block_rect;
  river_rows = (x) => {
    return [(26 + $b.round((0.8 * math.sin((x / 9.0))))), (35 + $b.round((0.8 * math.sin(((x / 7.0) + 1)))))];
  };
  $M.river_rows = river_rows;
  district = (x, y) => {
    let top, bot;
    {
      const $64 = river_rows($min2((CITY_W - 1), $max2(0, x)));
      const $65 = $u($64);
      top = $65[0];
      bot = $65[1];
    }
    if (((Math.pow(($sub(x, $get(ISLAND, 0)) / 5.0), 2) + Math.pow(($sub(y, $get(ISLAND, 1)) / 3.0), 2)) <= 1)) {
      return "the river island";
    }
    if (($le(top, y) && $le(y, bot))) {
      return "the Miskatonic River";
    }
    if ((x < 6)) {
      return "the woods west of Arkham";
    }
    if ($lt(y, top)) {
      if ((y < 5)) {
        return "the fields north of Arkham";
      }
      return ((x < 36) ? "Northside" : ((x < 66) ? "the Merchant District" : "Rivertown"));
    }
    if ((y > 66)) {
      return "the southern outskirts";
    }
    if ((((16 < x) && (x < 46)) && (y < 59))) {
      return "Miskatonic University";
    }
    return ((x < 46) ? "Uptown" : ((x < 66) ? "French Hill" : "Easttown"));
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, y, x, cx, cy, area, used, blocks, b, sid, name, kind, bank, i, j, half, look, x0, y0, x1, y1, gx0, gy0, gx1, gy1, mx0, my0, mx1, my1, top, bot, door, hy, bx, edge, hx, cells;
    rng = random.Random("arkham-1925");
    { const $66 = CITY_W, $67 = CITY_H;
      W = $66;
      H = $67;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $69 = 0, $69e = H; $69 < $69e; $69 += 1) {
        _ = $69;
        $r.push($mul(["grass"], W));
      }
      return $r;
    })();
    for (let $70 = 0, $70e = H; $70 < $70e; $70 += 1) {
      y = $70;
      for (let $71 = 0, $71e = W; $71 < $71e; $71 += 1) {
        x = $71;
        if (((x < 6) || ((y < 4) && (x < 30)) || ((y > 67) && (x < 40)))) {
          $set($get(g, y), x, ((rng.random() < 0.85) ? "woods" : "grass"));
        } else if (((y < 4) || (y > 67) || (x > 87))) {
          $set($get(g, y), x, ((rng.random() < 0.6) ? "field" : "grass"));
        }
      }
    }
    for (let $72 = 0, $72e = W; $72 < $72e; $72 += 1) {
      x = $72;
      {
        const $73 = river_rows(x);
        const $74 = $u($73);
        top = $74[0];
        bot = $74[1];
      }
      for (let $75 = top, $75e = (bot + 1); $75 < $75e; $75 += 1) {
        y = $75;
        $set($get(g, y), x, "water");
      }
      $set($get(g, RAIL_Y), x, "rail");
      for (let $76 = (RAIL_Y + 1), $76e = top; $76 < $76e; $76 += 1) {
        y = $76;
        $set($get(g, y), x, ((rng.random() < 0.3) ? "sand" : "grass"));
      }
      for (let $77 = (bot + 1), $77e = $get(SOUTH_Y, 0); $77 < $77e; $77 += 1) {
        y = $77;
        $set($get(g, y), x, ((rng.random() < 0.3) ? "sand" : "grass"));
      }
    }
    {
      const $78 = ISLAND;
      const $79 = $u($78);
      cx = $79[0];
      cy = $79[1];
    }
    for (let $80 = (cy - 3), $80e = (cy + 4); $80 < $80e; $80 += 1) {
      y = $80;
      for (let $81 = (cx - 5), $81e = (cx + 6); $81 < $81e; $81 += 1) {
        x = $81;
        if (((Math.pow(($sub(x, cx) / 5.0), 2) + Math.pow(($sub(y, cy) / 3.0), 2)) <= 1)) {
          $set($get(g, y), x, "grass");
        }
      }
    }
    for (const $82 of STONES) {
      const $83 = $u($82);
      x = $83[0];
      y = $83[1];
      $set($get(g, y), x, "stone");
    }
    $set($get(g, cy), cx, "slab");
    for (const $84 of NORTH_Y) {
      y = $84;
      for (let $85 = $get(STREET_X, 0), $85e = ($get(STREET_X, -1) + 1); $85 < $85e; $85 += 1) {
        x = $85;
        $set($get(g, y), x, "street");
      }
    }
    for (const $86 of SOUTH_Y) {
      y = $86;
      for (let $87 = $get(STREET_X, 0), $87e = ($get(STREET_X, -1) + 1); $87 < $87e; $87 += 1) {
        x = $87;
        $set($get(g, y), x, "street");
      }
    }
    for (const $88 of STREET_X) {
      x = $88;
      for (let $89 = $get(NORTH_Y, 0), $89e = ($get(NORTH_Y, -1) + 1); $89 < $89e; $89 += 1) {
        y = $89;
        $set($get(g, y), x, "street");
      }
      for (let $90 = $get(SOUTH_Y, 0), $90e = ($get(SOUTH_Y, -1) + 1); $90 < $90e; $90 += 1) {
        y = $90;
        $set($get(g, y), x, "street");
      }
    }
    for (let $91 = 0, $91e = $get(STREET_X, 0); $91 < $91e; $91 += 1) {
      x = $91;
      $set($get(g, 11), x, "street");
    }
    for (let $92 = $get(STREET_X, -1), $92e = W; $92 < $92e; $92 += 1) {
      x = $92;
      $set($get(g, 45), x, "street");
    }
    for (let $93 = 0, $93e = $get(NORTH_Y, 0); $93 < $93e; $93 += 1) {
      y = $93;
      $set($get(g, y), 46, "street");
    }
    for (let $94 = $get(SOUTH_Y, -1), $94e = H; $94 < $94e; $94 += 1) {
      y = $94;
      $set($get(g, y), 46, "street");
    }
    for (const $95 of BRIDGES) {
      x = $95;
      for (let $96 = (RAIL_Y + 1), $96e = $get(SOUTH_Y, 0); $96 < $96e; $96 += 1) {
        y = $96;
        for (const $97 of [x, (x + 1)]) {
          bx = $97;
          $set($get(g, y), bx, (($get($get(g, y), bx) === "water") ? "bridge" : "street"));
        }
      }
    }
    $set($get(g, $get(DOCK, 1)), $get(DOCK, 0), "dock");
    for (let $98 = ($get(DOCK, 1) + 1), $98e = $get(SOUTH_Y, 0); $98 < $98e; $98 += 1) {
      y = $98;
      $set($get(g, y), $get(DOCK, 0), "path");
    }
    area = $K(Area, null, ["city", ["city"], g, "Arkham"], {edge: "field"});
    used = new $S();
    blocks = $add((() => {
      const $r = [];
      let i, j;
      for (let $100 = 0, $100e = 8; $100 < $100e; $100 += 1) {
        i = $100;
        for (let $101 = 0, $101e = 3; $101 < $101e; $101 += 1) {
          j = $101;
          $r.push(["n", i, j]);
        }
      }
      return $r;
    })(), (() => {
      const $r = [];
      let i, j;
      for (let $103 = 0, $103e = 8; $103 < $103e; $103 += 1) {
        i = $103;
        for (let $104 = 0, $104e = 4; $104 < $104e; $104 += 1) {
          j = $104;
          $r.push(["s", i, j]);
        }
      }
      return $r;
    })());
    for (const $105 of blocks) {
      b = $105;
      {
        const $106 = block_rect(...b);
        const $107 = $u($106);
        x0 = $107[0];
        y0 = $107[1];
        x1 = $107[2];
        y1 = $107[3];
      }
      $set($get(g, y0), x0, "lamp");
    }
    for (const $108 of SITES.items()) {
      const $109 = $u($108);
      sid = $109[0];
      const $110 = $u($109[1]);
      name = $110[0];
      kind = $110[1];
      const $111 = $u($110[2]);
      bank = $111[0];
      i = $111[1];
      j = $111[2];
      half = $111[3];
      look = $110[3];
      {
        const $112 = block_rect(bank, i, j, half);
        const $113 = $u($112);
        x0 = $113[0];
        y0 = $113[1];
        x1 = $113[2];
        y1 = $113[3];
      }
      for (let $114 = (y0 + 1), $114e = (y1 + 1); $114 < $114e; $114 += 1) {
        y = $114;
        for (let $115 = x0, $115e = (x1 + 1); $115 < $115e; $115 += 1) {
          x = $115;
          $set($get(g, y), x, look);
        }
      }
      door = [Math.floor(($add(x0, x1) + 1) / 2), y1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      if ((sid === "warehouse")) {
        $set(area.links, door, ["lead", "warehouse"]);
      } else {
        $set(area.links, door, ["bld", sid]);
      }
      $set(area.labels, door, ((sid !== "boarding") ? name : $fmt1("Mrs. %s's boarding house", $get($get($get(world, "people"), "landlady"), "last"))));
      for (let $116 = y0, $116e = (y1 + 1); $116 < $116e; $116 += 1) {
        y = $116;
        for (let $117 = x0, $117e = (x1 + 1); $117 < $117e; $117 += 1) {
          x = $117;
          used.add([x, y]);
        }
      }
    }
    {
      const $118 = block_rect(...PARK);
      const $119 = $u($118);
      x0 = $119[0];
      y0 = $119[1];
      x1 = $119[2];
      y1 = $119[3];
    }
    for (let $120 = y0, $120e = (y1 + 1); $120 < $120e; $120 += 1) {
      y = $120;
      for (let $121 = x0, $121e = (x1 + 1); $121 < $121e; $121 += 1) {
        x = $121;
        edge = ($in(x, [x0, x1]) || $in(y, [y0, y1]));
        $set($get(g, y), x, (($T(edge) && $T($mod($add(x, y), 2))) ? "tree" : "grass"));
        used.add([x, y]);
      }
    }
    $set($get(g, Math.floor($add(y0, y1) / 2)), Math.floor($add(x0, x1) / 2), "statue");
    $set(area.labels, [Math.floor($add(x0, x1) / 2), Math.floor($add(y0, y1) / 2)], "Independence Square");
    for (const $122 of LAWNS) {
      b = $122;
      {
        const $123 = block_rect(...b);
        const $124 = $u($123);
        x0 = $124[0];
        y0 = $124[1];
        x1 = $124[2];
        y1 = $124[3];
      }
      for (let $125 = y0, $125e = (y1 + 1); $125 < $125e; $125 += 1) {
        y = $125;
        for (let $126 = x0, $126e = (x1 + 1); $126 < $126e; $126 += 1) {
          x = $126;
          if (($get($get(g, y), x) !== "lamp")) {
            $set($get(g, y), x, ((rng.random() < 0.18) ? rng.choice(["tree", "tree3"]) : "grass"));
          }
          used.add([x, y]);
        }
      }
    }
    {
      const $127 = block_rect("s", 2, 2);
      const $128 = $u($127);
      x0 = $128[0];
      y0 = $128[1];
      x1 = $128[2];
      y1 = $128[3];
    }
    $set($get(g, Math.floor($add(y0, y1) / 2)), Math.floor($add(x0, x1) / 2), "statue");
    $set(area.labels, [Math.floor($add(x0, x1) / 2), Math.floor($add(y0, y1) / 2)], "the Dean Halsey statue");
    {
      const $129 = GRAVEYARD;
      const $130 = $u($129);
      gx0 = $130[0];
      gy0 = $130[1];
      gx1 = $130[2];
      gy1 = $130[3];
    }
    for (let $131 = gy0, $131e = (gy1 + 1); $131 < $131e; $131 += 1) {
      y = $131;
      for (let $132 = gx0, $132e = (gx1 + 1); $132 < $132e; $132 += 1) {
        x = $132;
        edge = ($in(x, [gx0, gx1]) || $in(y, [gy0, gy1]));
        $set($get(g, y), x, ($T(edge) ? "fence" : "grass"));
        used.add([x, y]);
      }
    }
    {
      const $133 = "grass";
      $set($get(g, 49), gx0, $133);
      $set($get(g, 55), gx0, $133);
    }
    for (let $134 = (gy0 + 2), $134e = gy1; $134 < $134e; $134 += 2) {
      y = $134;
      for (let $135 = (gx0 + 2), $135e = (gx1 - 1); $135 < $135e; $135 += 2) {
        x = $135;
        if ((rng.random() < 0.7)) {
          $set($get(g, y), x, rng.choice(["grave", "grave", "grave2"]));
        }
      }
    }
    {
      const $136 = MAUSOLEUM;
      const $137 = $u($136);
      mx0 = $137[0];
      my0 = $137[1];
      mx1 = $137[2];
      my1 = $137[3];
    }
    for (let $138 = my0, $138e = (my1 + 1); $138 < $138e; $138 += 1) {
      y = $138;
      for (let $139 = mx0, $139e = (mx1 + 1); $139 < $139e; $139 += 1) {
        x = $139;
        $set($get(g, y), x, "crypt");
      }
    }
    for (let $140 = mx0, $140e = (mx1 + 1); $140 < $140e; $140 += 1) {
      x = $140;
      $set($get(g, (my1 + 1)), x, "grass");
    }
    $set($get(g, $get(TOMB, 1)), $get(TOMB, 0), "tomb");
    $set(area.links, TOMB, ["lead", "crypt"]);
    $set(area.labels, TOMB, $fmt1("the %s mausoleum", $get(world, "fam")));
    {
      const $141 = "the Old Arkham Graveyard";
      $set(area.labels, [gx0, 49], $141);
      $set(area.labels, [gx0, 55], $141);
    }
    for (const $142 of blocks) {
      b = $142;
      {
        const $143 = block_rect(...b);
        const $144 = $u($143);
        x0 = $144[0];
        y0 = $144[1];
        x1 = $144[2];
        y1 = $144[3];
      }
      for (let $145 = y0, $145e = (y1 + 1); $145 < $145e; $145 += 1) {
        y = $145;
        for (let $146 = x0, $146e = (x1 + 1); $146 < $146e; $146 += 1) {
          x = $146;
          if (($in([x, y], used) || ($get($get(g, y), x) === "lamp"))) {
            continue;
          }
          $set($get(g, y), x, ((rng.random() < 0.12) ? rng.choice(["tree", "tree2", "tree3"]) : "grass"));
        }
      }
      for (let $147 = (y0 + 1), $147e = y1; $147 < $147e; $147 += 3) {
        hy = $147;
        for (let $148 = x0, $148e = (x1 - 1); $148 < $148e; $148 += 4) {
          hx = $148;
          if ((rng.random() > 0.85)) {
            continue;
          }
          cells = (($149) => {
            const $r = [];
            let y, x;
            for (const $150 of $149) {
              y = $150;
              for (const $151 of [hx, (hx + 1), (hx + 2)]) {
                x = $151;
                if (!(($le(y, y1) && $le(x, x1)))) continue;
                $r.push([x, y]);
              }
            }
            return $r;
          })([hy, (hy + 1)]);
          if ((($152) => {
            let c;
            for (const $153 of $152) {
              c = $153;
              if (($in(c, used) || ($get($get(g, $get(c, 1)), $get(c, 0)) === "lamp"))) return true;
            }
            return false;
          })(cells)) {
            continue;
          }
          look = rng.choice(["house", "house2", "house3"]);
          for (const $154 of cells) {
            const $155 = $u($154);
            x = $155[0];
            y = $155[1];
            $set($get(g, y), x, look);
          }
        }
      }
    }
    {
      const $156 = "sign_n";
      $set($get(g, 0), 45, $156);
      $set($get(g, (11 - 1)), 0, $156);
      $set($get(g, (H - 1)), 47, $156);
      $set($get(g, 46), (W - 1), $156);
    }
    area.signs = $d([[45, 0], "n", [0, 10], "w", [47, (H - 1)], "s", [(W - 1), 46], "e"]);
    if (($in("found:cave", flags) || $in("known:woods", flags))) {
      $set($get(g, $get(CAVE, 1)), $get(CAVE, 0), "cave");
    }
    $set(area.links, CAVE, ["lead", "woods"]);
    $set(area.labels, CAVE, "a cave mouth");
    $set(area.links, ISLAND, ["lead", "vault"]);
    $set(area.labels, ISLAND, "the stone slab");
    for (const $157 of STONES) {
      const $158 = $u($157);
      x = $158[0];
      y = $158[1];
      $set(area.labels, [x, y], "a standing stone");
    }
    area.start = [($get(DOCK, 0) + 14), $get(SOUTH_Y, 3)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["newspaper", ["floor", ["WWWWWWWWWWWWWWW", "WSSSSSS.SSSSSSW", "W.............W", "WSSSSSS.SSSSSSW", "W.............W", "W.T..T....1T..W", "W.....2.......W", "W.T..T.....T..W", "WWWWWWW+WWWWWWW"], $d(["1", "editor", "2", "reporter"])], "bookshop", ["floor", ["WWWWWWWWWWW", "WSSSSSSSSSW", "W.........W", "WSS.SSS.SSW", "W....1....W", "W..CCCCC..W", "W.........W", "WWWWW+WWWWW"], $d(["1", "bookseller"])], "diner", ["tile", ["WWWWWWWWWWWWW", "W....1......W", "WCCCCCCCCC..W", "W...........W", "WT.2T..T.3T.W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "waitress", "2", "farmer", "3", "patron"])], "church", ["carpet", ["WWWWWWWWWWWWW", "W.....A.....W", "W.....1.....W", "W...........W", "WPPPP...PPPPW", "W...........W", "WPPPP...PPPPW", "W...........W", "WPPPP...PPPPW", "WWWWWW+WWWWWW"], $d(["1", "rector"])], "sanitarium", ["tile", ["WWWWWWWWWWWWWWW", "WB.B.B.W.T..1.W", "W......W......W", "W..3...W......W", "WWW.WWWWWW.WWWW", "W....4......2HW", "W.............W", "WWWWWWW+WWWWWWW"], $d(["1", "director", "2", "orderly", "3", "inmate", "4", "nurse2"])], "police", ["floor", ["WWWWWWWWWWWWW", "W.W.W.W.....W", "W.W.W.W..2..W", "WWWWWWW.....W", "W...........W", "W..CCCCC....W", "W....1......W", "WWWWWW+WWWWWW"], $d(["1", "sergeant", "2", "patrolman"])], "hardware", ["floor", ["WWWWWWWWWWW", "WSSSS.SSSSW", "W....1....W", "W.CCCCCCC.W", "W.........W", "WT.......TW", "WWWWW+WWWWW"], $d(["1", "hardware"])], "speakeasy", ["carpet", ["WWWWWWWWWWWWW", "W.....1.....W", "WCCCCCCCCCC.W", "W...........W", "WT.2..T.3.T.W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "bartender", "2", "flapper", "3", "bootlegger"])], "publib", ["carpet", ["WWWWWWWWWWWWWWW", "WSSSSS...SSSSSW", "W.............W", "WSSSSS...SSSSSW", "W.............W", "WSSSSS...SSSSSW", "W.....1.......W", "W.T.CCC.....T.W", "WWWWWWW+WWWWWWW"], $d(["1", "librarian"])], "bank", ["carpet", ["WWWWWWWWWWW", "W..T.1....W", "W.........W", "W.........W", "W....2....W", "WCCCCCCCC.W", "W.........W", "WWWWW+WWWWW"], $d(["1", "banker", "2", "teller"])], "drugstore", ["tile", ["WWWWWWWWWWW", "WSSSSSSSSSW", "W....1....W", "W.CCCCCCC.W", "W.........W", "WS.......SW", "WWWWW+WWWWW"], $d(["1", "druggist"])], "depot", ["floor", ["WWWWWWWWWWWWW", "W.....1.....W", "W..CCCCCCC..W", "W...........W", "WPPP.....PPPW", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "stationmaster"])], "bus", ["floor", ["WWWWWWWWW", "W...1...W", "W.CCCCC.W", "W.......W", "WPP...PPW", "WWWW+WWWW"], $d(["1", "busclerk"])], "science", ["tile", ["WWWWWWWWWWWWWWW", "WT.T.T.W..S.S.W", "W..1...W......W", "WT.T.T.W...2.HW", "WWW.WWWWWW.WWWW", "W.............W", "W.............W", "WWWWWWW+WWWWWWW"], $d(["1", "scientist", "2", "janitor"])], "arts", ["floor", ["WWWWWWWWWWWWW", "WS.T.W.S.T..W", "W..1.W...3..W", "WWW.WWWW.WWWW", "W...........W", "W....2......W", "WWWWWW+WWWWWW"], $d(["1", "anthropologist", "2", "student2", "3", "historian"])], "library", ["carpet", ["WWWWWWWWWWWWWWWWW", "WSSSSSS.X.SSSSSSW", "W.......1.......W", "WSSSSSS...SSSSSSW", "W...............W", "WSSSSSS...SSSSSSW", "W.......2.......W", "W.T.T..CCC..T.T.W", "W...............W", "WWWWWWWW+WWWWWWWW"], $d(["1", "armitage", "2", "assistant"])], "museum", ["floor", ["WWWWWWWWWWWWWWW", "WX.X.X.X.X.X.XW", "W.............W", "W.X...1...X...W", "W.............W", "W.X.......X...W", "W.............W", "WWWWWWW+WWWWWWW"], $d(["1", "curator"])], "hospital", ["tile", ["WWWWWWWWWWWWWWW", "WB.B.B.B.B.B.BW", "W.............W", "W....2....1...W", "WB.B.B...CCCC.W", "W.............W", "WWWWWWW+WWWWWWW"], $d(["1", "doctor", "2", "nurse"])], "hotel", ["carpet", ["WWWWWWWWWWWWWWW", "WB.W.B.W.B.W.BW", "W..W...W...W..W", "WW.WWW.WWW.WW.W", "W.............W", "W...CCCCC..T..W", "W.....1....2..W", "WWWWWWW+WWWWWWW"], $d(["1", "clerk", "2", "guest"])], "witchhouse", ["floor", ["WWWWWWWWWWW", "WB..W..T.HW", "W...W.....W", "WW.WWW.WWWW", "W..1......W", "W.T....2..W", "WWWWW+WWWWW"], $d(["1", "witchlandlady", "2", "lodger"])], "boarding", ["floor", ["WWWWWWWWWWWWW", "WB.T.W.B..T.W", "W....W......W", "WW.WWW.WW.WWW", "W...........W", "W.T..1...2..W", "WWWWWW+WWWWWW"], $d(["1", "landlady", "2", "lodger2"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "S", "shelf", "C", "counter", "T", "table", "B", "bed", "X", "case", "A", "altar", "P", "pew", "H", "hatch", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  HATCH_LEADS = $d(["sanitarium", "sanitarium", "science", "tunnels", "witchhouse", "witch"]);
  $M.HATCH_LEADS = HATCH_LEADS;
  RESEARCH_SITES = $d(["library", 10, "publib", 0, "newspaper", 0]);
  $M.RESEARCH_SITES = RESEARCH_SITES;
  make_interior = (world, sid) => {
    let name, kind, _, floor, rows, cast, g, spots, y, row, area, role, x, line, ch, t;
    {
      const $159 = $get(SITES, sid);
      const $160 = $u($159);
      name = $160[0];
      kind = $160[1];
      _ = $160[2];
      _ = $160[3];
    }
    {
      const $161 = $get(ROOMS, kind);
      const $162 = $u($161);
      floor = $162[0];
      rows = $162[1];
      cast = $162[2];
    }
    { const $163 = [], $164 = $d([]);
      g = $163;
      spots = $164;
    }
    { let $165n = 0; for (const $165 of rows) {
      y = $165n++;
      row = $165;
      line = [];
      { let $166n = 0; for (const $166 of row) {
        x = $166n++;
        ch = $166;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    if ((sid === "boarding")) {
      name = $fmt1("Mrs. %s's boarding house", $get($get($get(world, "people"), "landlady"), "last"));
    }
    area = $K(Area, null, ["inside", ["bld", sid], g, name], {edge: null});
    area.site = sid;
    { let $167n = 0; for (const $167 of g) {
      y = $167n++;
      row = $167;
      { let $168n = 0; for (const $168 of row) {
        x = $168n++;
        t = $168;
        if ((t === "exit")) {
          area.start = [x, (y - 1)];
        } else if ((t === "hatch")) {
          $set(area.links, [x, y], ["lead", $get(HATCH_LEADS, sid)]);
        }
      } }
    } }
    for (const $169 of spots.items()) {
      const $170 = $u($169);
      role = $170[0];
      const $171 = $u($170[1]);
      x = $171[0];
      y = $171[1];
      $n.append(area.mobs, make_person(world, role, x, y));
    }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["armitage", ["armitage", "M", "Dr.", "the University librarian"], "assistant", ["woman3", "F", "Miss", "the assistant librarian"], "editor", ["man", "M", "Mr.", "the editor of the Advertiser"], "reporter", ["man3", null, "", "a reporter"], "bookseller", ["prof", "M", "Mr.", "the bookseller"], "waitress", ["woman", "F", "", "the waitress"], "farmer", ["worker", "M", "", "an old farmer"], "patron", ["man2", null, "", "a diner"], "rector", ["priest", "M", "Rev.", "the rector"], "director", ["doctor", "M", "Dr.", "the director of the Sanitarium"], "orderly", ["worker", "M", "", "an orderly"], "inmate", ["madman", null, "", "a patient"], "nurse2", ["nurse", "F", "Nurse", "a nurse"], "sergeant", ["police", "M", "Sgt.", "the desk sergeant"], "patrolman", ["police", "M", "Officer", "a policeman"], "hardware", ["shopkeep", "M", "Mr.", "the proprietor"], "bartender", ["shopkeep", "M", "", "the barber"], "flapper", ["flapper", "F", "", "a flapper"], "bootlegger", ["thug", "M", "", "a rough-looking man"], "librarian", ["woman3", "F", "Mrs.", "the librarian"], "banker", ["man", "M", "Mr.", "the bank president"], "teller", ["man2", null, "", "a teller"], "druggist", ["shopkeep", "M", "Mr.", "the druggist"], "stationmaster", ["police", "M", "Mr.", "the stationmaster"], "busclerk", ["man3", null, "", "the ticket clerk"], "scientist", ["prof", "M", "Prof.", "a chemistry professor"], "janitor", ["worker", "M", "", "the janitor"], "anthropologist", ["prof", null, "Prof.", "the professor of anthropology"], "historian", ["man2", null, "Prof.", "a history professor"], "student2", ["student", null, "", "a student"], "curator", ["man", null, "Dr.", "the curator"], "doctor", ["doctor", null, "Dr.", "a doctor"], "nurse", ["nurse", "F", "Nurse", "a nurse"], "clerk", ["man3", "M", "", "the desk clerk"], "guest", ["woman2", null, "", "a hotel guest"], "witchlandlady", ["landlady", "F", "Mrs.", "the landlady"], "lodger", ["student", "M", "", "a lodger"], "landlady", ["landlady", "F", "Mrs.", "your landlady"], "lodger2", ["man2", null, "", "a lodger"], "sexton", ["worker", "M", "", "the sexton"], "boatman", ["boatman", "M", "", "an old boatman"]]);
  $M.ROLES = ROLES;
  LEADER_ROLES = ["banker", "director", "rector", "editor", "anthropologist", "curator"];
  $M.LEADER_ROLES = LEADER_ROLES;
  SHOPS = $d(["bookseller", "books", "waitress", "diner", "hardware", "hardware", "bartender", "speakeasy", "druggist", "drugstore", "clerk", "hotel", "teller", "bank", "doctor", "hospital", "director", "sanitarium", "boatman", "boat", "stationmaster", "travel", "busclerk", "travel", "landlady", "boarding", "rector", "church"]);
  $M.SHOPS = SHOPS;
  CLOSES = new $S(["books", "hardware", "drugstore", "bank", "travel", "boat", "church"]);
  $M.CLOSES = CLOSES;
  make_people = (rng) => {
    let people, role, tile, sex, honorific, title, full, short, first, last;
    people = $d([]);
    for (const $172 of ROLES.items()) {
      const $173 = $u($172);
      role = $173[0];
      const $174 = $u($173[1]);
      tile = $174[0];
      sex = $174[1];
      honorific = $174[2];
      title = $174[3];
      sex = ($T(sex) ? sex : rng.choice("MF"));
      if ((role === "armitage")) {
        { const $175 = "Henry", $176 = "Armitage";
          first = $175;
          last = $176;
        }
      } else {
        first = rng.choice(((sex === "M") ? MALE : FEMALE));
        last = rng.choice(SURNAMES);
      }
      if (((sex === "F") && (tile === "man" || tile === "man2" || tile === "man3" || tile === "prof" || tile === "student" || tile === "doctor"))) {
        tile = $d(["doctor", "nurse", "prof", "woman3", "student", "flapper"]).get(tile, "woman2");
      }
      if (((honorific === "Mr.") && (sex === "F"))) {
        honorific = "Mrs.";
      }
      full = $fmt("%s %s", [first, last]);
      short = ($T(honorific) ? $fmt("%s %s", [honorific, last]) : first);
      $set(people, role, $d(["first", first, "last", last, "sex", sex, "tile", tile, "name", ($T(honorific) ? $fmt("%s %s", [honorific, full]) : full), "short", short, "title", title]));
    }
    return people;
  };
  $M.make_people = make_people;
  make_person = (world, role, x, y) => {
    let who, m;
    who = $get($get(world, "people"), role);
    m = Mob($get(who, "tile"), $get(who, "name"), x, y);
    m.role = role;
    m.title = $get(who, "title");
    m.shop = SHOPS.get(role);
    m.leader = $eq(role, $get(world, "leader"));
    {
      const $177 = role_talk(world, role);
      const $178 = $u($177);
      m.talk = $178[0];
      m.greet = $178[1];
    }
    return m;
  };
  $M.make_person = make_person;
  fill = (text, world) => {
    let p, names;
    p = $get(world, "people");
    names = (($179) => {
      const $r = new $D();
      let r, v;
      for (const $180 of $179) {
        const $181 = $u($180);
        r = $181[0];
        v = $181[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($182) => {
      const $r = new $D();
      let r, v;
      for (const $183 of $182) {
        const $184 = $u($183);
        r = $184[0];
        v = $184[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    names.update($d(["fam", $get(world, "fam"), "FAM", $n.upper($get(world, "fam")), "leader", $get($get(p, $get(world, "leader")), "short"), "leader_full", $get($get(p, $get(world, "leader")), "name"), "leader_title", $get($get(p, $get(world, "leader")), "title")]));
    return $format(text, [], names);
  };
  $M.fill = fill;
  TOPICS = $d(["ashc", "Professor Ashcroft? The one who went missing. Dr. Armitage at the University Library was his friend. Ask him.", "armi", "Dr. Armitage keeps the University Library, south of the river. A clever old man. Tired, lately.", "bodi", "Bodies going missing from St. Mary's, they say. The nurses there would know, if they'd talk.", "grav", "The Old Arkham Graveyard, out on French Hill. The sexton's the man to ask.", "inns", "Innsmouth? Down the coast. Queer folk, and they smell of fish. Some of them come up the river to Rivertown.", "isla", "Nobody goes out to the island. There are old stones out there. The boatman by the dock rents boats, if you're fool enough.", "lant", "The Pale Lantern? I shouldn't talk about that. Better families, closed doors. Try the library.", "mead", "Meadow Hill's out in the woods, south-west of town. Folk who eat at the Silver Spoon talk about lights there.", "morg", "The Advertiser keeps a morgue of old papers; the editor might let you look. St. Mary's has the other kind.", "rats", "Rats? The Witch House on Pickman Street is crawling with them, the landlady says.", "spec", "Ask at Nolan's barber shop for the special. That's all I'll say about it.", "tunn", "The steam tunnels under the University. The janitor at Science Hall has the keys.", "humm", "A humming, under Science Hall? The janitor would know, if anyone does.", "base", "The Sanitarium basement? Locked, and the orderlies keep it that way.", "rive", "Rivertown's by the river, in the east. A rough part of town. The Marsh warehouse is there.", "rese", "The University Library, the public library and the Advertiser's morgue: walk into their shelves to research.", "acco", "The teller will see to your account. Ask to BUY, and say how much to WITHDRAW.", "bed", "Your bed's upstairs on the left. Walk into it when you want to sleep."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["armitage", ["You have come. Good. I fear we have little time.", $d(["job", "I keep the University's library, and some of its secrets.", "ashc", "Nathaniel Ashcroft taught Semitic languages here. He bought four LEAVES at an estate sale in 1921 and spent four years translating them. Then, last week, he was gone.", "leav", $d(["say", "Four leaves of a manuscript in four tongues: together, the Rite of Dismissal, which closes what a certain cult would open. Ashcroft's notes say the Pale LANTERN stole them. Find them. Bring them to me.", "topic", "LANTERN"]), "lant", $d(["say", "The Order of the Pale Lantern: an old Arkham society of the better families. They will try to open a door on the river ISLAND at midnight on HALLOWEEN.", "topic", "ISLAND"]), "isla", "No one goes to the island. The stones there are older than the colony. Gus at the dock rents boats, if you must.", "hall", "Hallowe'en. Midnight, when October ends. After that, nothing either of us does will matter.", "necr", "We keep a Latin Necronomicon in a locked case. I will not unlock it for anyone lightly.", "help", "Ask about Arkham. Read the NEWSpapers, talk to people, use the libraries. Things are moving: graves, rats, lights. Follow them.", "news", "Everything is news, now. People see things.", "spel", "Bring me the leaves, and I will teach you what Ashcroft taught me."])], "assistant", ["Shh. This is a library.", $d(["job", "I help {armitage}. The reading room is open to scholars; walk to the shelves to RESEARCH.", "rese", "Walk into any of the shelves and tell me what you're looking for. It takes an hour or two.", "news", "{armitage} hasn't slept since Professor ASHCROFT vanished."])], "editor", ["The Advertiser. What do you want?", $d(["job", "I edit the Arkham Advertiser. Best paper north of Boston.", "news", "Professor ASHCROFT, missing. The police have nothing. And nobody'll buy a story about lights on the river.", "morg", "Our MORGUE has every story back to 1880. Walk to the shelves and look, if you've a reason.", "lant", "Never heard of it. Who's been talking to you?"])], "reporter", ["Got a story? I'll trade you one.", $d(["job", "I write for the Advertiser. Crime, mostly. Not much of it.", "news", "Somebody's been at the GRAVES in the old burying ground. Editor won't run it.", "grav", "Ask the sexton at the Old Arkham Graveyard. He's scared of something."])], "bookseller", ["Mind the stacks. Some of them are older than you.", $d(["job", "I sell old books. Some of them are rare. Some of them are rarer than they should be. Ask to BUY.", "news", "A young man wanted Latin on witchcraft last week. Very pale. Paid in old silver.", "sabb", "The Sabbat Testimonies: the trial records of 1692, from the Witch House trials. Not for the nervous."])], "waitress", ["Coffee, hon? Pie's fresh.", $d(["job", "I pour coffee. Sit down; I'll bring you something. BUY a meal and you'll feel better.", "news", "Old {farmer} over there's been talking about lights on MEADOW Hill. Nobody listens to him."])], "farmer", ["Eh? Who're you?", $d(["job", "Farmed out past MEADOW Hill forty years. Sold up in twenty-two. Glad I did.", "news", "Whippoorwills. Hundreds of 'em, nights. They wait for souls, my granny said."])], "patron", ["Mmf. Morning.", $d(["job", "Salesman. Brushes. Nobody in Arkham needs brushes.", "news", "Fella at the hotel says there's a door in the river. A door! In a river!"])], "rector", ["Peace be with you.", $d(["job", "I am the rector of this church. I keep the parish, and its records, and pray for both. A DONATION buys a blessing and quiets the mind.", "news", "Attendance is down. The old families have stopped coming.", "lant", "A lantern is a light for the lost."])], "director", ["Yes? I am rather busy.", $d(["job", "I direct the Sanitarium. Nervous cases; the best care in the state. TREATMENT is costly, but it works.", "news", "Nothing that concerns you.", "base", "The basement is storage. Nothing more.", "bodi", "Whoever told you that is mistaken."])], "orderly", ["You lost?", $d(["job", "I keep the patients calm, and the BASEMENT door shut.", "news", "They don't pay me enough.", "door", "Basement. Nobody goes down. Doctor's orders."])], "inmate", ["They come up through the floor at night. Up through it!", $d(["job", "I was a professor once. Of something. Before the dreams.", "news", "The man with the lantern comes on Thursdays.", "lant", "Pale, pale, pale. It doesn't burn. It shows."])], "nurse2", ["Visiting hours are over at eight.", $d(["job", "I nurse the patients here.", "news", "There are noises from the BASEMENT. I don't go down."])], "sergeant", ["Arkham Police. What's the trouble?", $d(["job", "I run the desk. The chief's in Boston.", "news", "Professor ASHCROFT's missing. We've had men out, but it's a big county. And three more missing since.", "ashc", "Last seen leaving the University Library on the 14th. His rooms were tossed. Somebody wanted something.", "miss", "A mill girl, a drunk and a Rivertown fisherman. Nobody important, the Advertiser says. Hmph."])], "patrolman", ["Move along. Unless you've business.", $d(["job", "I walk a beat. French Hill to the river.", "news", "Somebody's been fishing out of RIVERTOWN at night with no fish to show for it."])], "hardware", ["Dexter's. Tools, guns, rope, the lot.", $d(["job", "Hardware and sporting goods since 1898. Guns are behind the counter. You'll want to BUY a flashlight, too.", "news", "Sold out of padlocks and rat poison both. Everybody's nervous."])], "bartender", ["Shave and a haircut?", $d(["job", "I'm a barber. Strictly a barber.", "spec", "Ah, the SPECIAL. Through the back, friend. Rye, a dollar a glass. BUY what you like and keep your voice down.", "news", "The Innsmouth boys drink here. They don't tip."])], "flapper", ["Hey, handsome. You buying?", $d(["job", "Job? Ha! I dance.", "news", "There's a boy who comes in from INNSMOUTH. Funny eyes. Wide. He never blinks.", "inns", "Up the coast. Smells of fish and gold. Nobody goes there, and the bus won't."])], "bootlegger", ["What're you looking at?", $d(["job", "I move merchandise. Up the river. Don't ask.", "news", "Mind your own business. That's the news."])], "librarian", ["Welcome to the Public Library.", $d(["job", "I'm the librarian. Walk to the stacks to RESEARCH anything you like. The old county records are here too.", "news", "Someone tore pages out of our copy of the town history. The chapter on the ISLAND."])], "banker", ["First Bank of Arkham. How may we help you?", $d(["job", "I am president of this bank, as my father was. The teller will see to your ACCOUNT.", "news", "Arkham is a sound town. Sound families.", "lant", "I'm afraid I don't follow."])], "teller", ["Next, please.", $d(["job", "I'm a teller. I can WITHDRAW from your account.", "news", "Old families have been taking out gold. Lots of gold."])], "druggist", ["Corcoran's. What ails you?", $d(["job", "I fill prescriptions. First aid kits, LAUDANUM, the usual. BUY what you need.", "laud", "For the nerves. A few drops, no more.", "news", "Everyone wants sleeping draughts this month. Bad dreams."])], "stationmaster", ["Trains to Boston, three a day.", $d(["job", "I run the depot. TICKETs at the counter.", "news", "Men off the night train carrying long boxes. Said they were surveying equipment.", "tick", "Boston, Salem, Newburyport. Ask to BUY, though I'd stay if I were you: there's work for you here."])], "busclerk", ["Bus station. Where to?", $d(["job", "I sell tickets. Kingsport, Dunwich, Boston. Not Innsmouth: that's Joe Sargent's bus, from Dyer Street.", "news", "Fog's closed the Kingsport road. Again."])], "scientist", ["Careful; that beaker's acid.", $d(["job", "I teach chemistry, and do a little research. The Science Hall basement holds the steam plant.", "news", "My instruments register a hum below the floor. A pitch no machine I know of makes."])], "janitor", ["Wipe your feet.", $d(["job", "I keep Science Hall. Floors, windows, the boilers below.", "news", "Nothing. Nothing I'll talk about."])], "anthropologist", ["Yes? Office hours are Tuesdays.", $d(["job", "I teach anthropology: the beliefs of primitive peoples, and of not-so-primitive ones.", "news", "Ashcroft's disappearance is a scandal. He was careless with dangerous things.", "lant", "A folk society. Harmless. Or so I'm told."])], "historian", ["Ah, a visitor! Sit, sit.", $d(["job", "I teach history: Arkham's, mostly, and the witch trials.", "news", "The old families of Arkham, the {fam}s and the rest, were mixed up in the trials. On the wrong side.", "kezi", "Keziah Mason: tried in Salem, 1692, escaped the jail. She lived in the Witch House. Some say she still does.", "isla", "The stones on the island were there when the first settlers came. Witches danced there. So the records say."])], "student2", ["Hello!", $d(["job", "I'm reading history. Exams next week. Ugh.", "news", "Professor ASHCROFT was nice. He gave everybody A's."])], "curator", ["Welcome to the Exhibit Museum.", $d(["job", "I am the curator of the University's collection.", "news", "A star-shaped stone in our Ponape collection has been much asked about. An ELDER sign, some call it.", "elde", $d(["skill", ["Occult", "Persuade"], "flag", "eldersign", "ok", "You know what it is? Then perhaps you should have it. {armitage} would want it used. Here.", "give", "elder sign", "fail", "It is University property, I'm afraid."])])], "doctor", ["St. Mary's. Are you hurt?", $d(["job", "I'm a physician. I can TREAT your wounds, or admit you for the night.", "news", "We've had dog bites. Strange ones. Too many teeth."])], "nurse", ["Can I help you?", $d(["job", "I'm a nurse here at St. Mary's.", "news", "We've had bodies go missing from the morgue. I'm not supposed to say."])], "clerk", ["Welcome to the Hotel Miskatonic.", $d(["job", "I'm the desk clerk. A ROOM is four dollars a night. Ask to BUY one.", "news", "A Boston man checked in asking about the island. Checked out the next morning without his luggage."])], "guest", ["Isn't this town quaint?", $d(["job", "I'm visiting my aunt. She's horribly old-fashioned.", "news", "Did you know there's a witch's house here? A real one!"])], "witchlandlady", ["Rooms to let. Cheap.", $d(["job", "I keep this house and let its rooms. Nobody stays long.", "news", "My last lodger heard things in the walls, and went off to the Sanitarium."])], "lodger", ["Do you hear that? No? Good. Good.", $d(["job", "Mathematics student. I stay because it's cheap.", "news", "The angles in my room are wrong. I've measured them.", "angl", "They don't add up. Not to three hundred and sixty. Sometimes more. Sometimes less."])], "landlady", ["Morning, dear. Did you sleep?", $d(["job", "I keep the house. Your room's upstairs on the left; the BED's made up whenever you need it.", "bed", "Sleep when you can. There's no charge for your own bed.", "news", "The milkman saw men in robes on Garrison Street at dawn. Robes!", "tele", "A telegram came for you this morning, from Dr. ARMITAGE at the University. You'd best go.", "armi", "The librarian at the University. South of the river, the big stone building on the campus."])], "lodger2", ["Evening.", $d(["job", "I sell insurance. Fire, life, that sort of thing.", "news", "I'd take out a policy, if I were you. Things happen."])], "sexton", ["Mind the graves.", $d(["job", "I keep the Old Arkham Graveyard. Dig, mow, mend.", "news", "Not much. It's quiet here. Usually."])], "boatman", ["Eh?", $d(["job", "I'm Gus. I rent BOATs. A dollar a day, three to buy one outright, which is what you'll do, 'cause I'm not rowing out to fetch it back.", "news", "Lights on the ISLAND again. And something big under the water off Rivertown, three nights running.", "isla", "Nobody lands there. I'll sell you a boat, but I'll not row you."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  Lead = namedtuple("Lead", "name theme levels boss monsters loot hazard tier leaf_place");
  $M.Lead = Lead;
  LEADS = $d(["crypt", Lead("the {fam} mausoleum", "crypt", 3, "ghoul", ["rat", "ghoul", "ghoul", "zombie"], "coffin", null, 2, "gnawed by something that reads"), "witch", Lead("the cellars of the Witch House", "angle", 2, "witch", ["rat", "ratthing", "ratthing", "rat"], "crate", "angle", 1, "kept by a witch three hundred years old"), "sanitarium", Lead("the Sanitarium basement", "cellar", 2, "zombie", ["madman", "zombie", "rat", "madman"], "crate", null, 1, "held by a dead surgeon"), "tunnels", Lead("the steam tunnels", "tunnel", 3, "migo", ["rat", "migo", "cultist", "migo"], "crate", "steam", 3, "carried by something from Yuggoth"), "warehouse", Lead("the Marsh warehouse", "wet", 2, "deepone", ["thug", "cultist", "deepone", "deepone"], "crate", "pool", 2, "in the hands of the sea's priests"), "woods", Lead("the cave under Meadow Hill", "cave", 3, "darkyoung", ["nightgaunt", "byakhee", "nightgaunt", "dog"], "crate", null, 3, "in the cave beneath the hill"), "vault", Lead("the vaults beneath the island", "vault", 2, "dweller", ["cultist", "cultist", "byakhee", "ghoul"], "coffin", null, 4, "")]);
  $M.LEADS = LEADS;
  THEMES = $d(["crypt", ["dwall_crypt", "dfloor_crypt"], "angle", ["dwall_angle", "dfloor_angle"], "cellar", ["dwall_cellar", "dfloor_cellar"], "tunnel", ["dwall_tunnel", "dfloor_tunnel"], "wet", ["dwall_brick", "dfloor_wet"], "cave", ["dwall_cave", "dfloor_cave"], "vault", ["dwall_vault", "dfloor_vault"]]);
  $M.THEMES = THEMES;
  LEAF_NAMES = ["the Latin leaf", "the Greek leaf", "the Arabic leaf", "the Hebrew leaf"];
  $M.LEAF_NAMES = LEAF_NAMES;
  CASE_LEADS = ["crypt", "witch", "sanitarium", "tunnels", "warehouse", "woods"];
  $M.CASE_LEADS = CASE_LEADS;
  HOOKS = $d(["crypt", $d(["sexton", $d(["news", "Somebody's been at the GRAVES. Fresh earth on old plots, and tracks. Not boots.", "grav", $d(["say", "Bare feet, long-toed, and the earth pulled back from below, not dug from above. Worst round the {fam} MAUSOLEUM.", "learn", "crypt_known"]), "maus", $d(["say", "The {fam} family tomb, north-east corner. Chained shut since 1890. I've a KEY, but I don't hand it to strangers.", "learn", "crypt_known"]), "key", $d(["skill", ["Persuade", "Credit Rating"], "flag", "sexton_key", "ok", "...All right. You've an honest face. Bring it back. And bring yourself back.", "give", "mausoleum key", "fail", "No. Not to you. Not today."])]), "reporter", $d(["news", "The sexton at the old graveyard says someone is digging GRAVES from underneath. My editor laughed."])]), "witch", $d(["witchlandlady", $d(["news", "RATS. Rats in the walls all night, and the old cellar door shakes when there's no wind.", "rats", $d(["say", "Big ones. One had a face. I saw it. A little face. And the CELLAR door's been nailed since my mother's day.", "learn", "witch_known"]), "cell", $d(["skill", ["Persuade", "Fast Talk"], "flag", "permit:witch", "ok", "Go down, then, if you're fool enough. I'll not pull the nails myself. Use the hatch in the back room.", "fail", "I'll not have strangers poking about my cellar."]), "kezi", "Don't say that name in this house."]), "historian", $d(["news", "Witch House on Pickman Street: Keziah Mason's house. KEZIAH. Students rent the attic."])]), "sanitarium", $d(["nurse", $d(["news", "BODIES have gone missing from our morgue. The orderlies say the SANITARIUM sent for them.", "bodi", $d(["say", "Three this month, all unclaimed. {director} at the Sanitarium signed for them, but denies it. There's a BASEMENT there no one sees.", "learn", "sanitarium_known"]), "sani", "On Derby Street, up past the church."]), "orderly", $d(["base", $d(["skill", ["Fast Talk", "Persuade", "Medicine"], "flag", "orderly_key", "ok", "...Fine. You didn't get this from me. The key sticks; jiggle it.", "give", "basement key", "fail", "Nobody goes down. Not you either."])])]), "tunnels", $d(["janitor", $d(["news", "There's something in the steam TUNNELS. A HUMMING, and the cats won't go near the hatch.", "tunn", $d(["say", "They run under the whole campus. The hatch is in the back room, past the labs. It's locked. I've the KEYS.", "learn", "tunnels_known"]), "humm", "Like bees. Like a hundred bees, talking.", "keys", $d(["skill", ["Persuade", "Fast Talk", "Credit Rating"], "flag", "janitor_key", "ok", "Take 'em. I don't want 'em. I don't go down there no more.", "give", "tunnel key", "fail", "More than my job's worth."])]), "scientist", $d(["news", "A HUMMING below Science Hall. The janitor knows the TUNNELS better than I do."])]), "warehouse", $d(["bootlegger", $d(["news", "Innsmouth boys are using the old Marsh WAREHOUSE.", "inns", "INNSMOUTH men. They unload crates at night.", "ware", $d(["say", "East end, by the river in Rivertown. Crates that slosh, and something in 'em knocks back. Stay away from it.", "learn", "warehouse_known"])]), "boatman", $d(["ware", $d(["say", "The Marsh WAREHOUSE in Rivertown, east end. Boats come up from Innsmouth with no lights.", "learn", "warehouse_known"])])]), "woods", $d(["farmer", $d(["mead", $d(["say", "Lights on the hill, nights, and whippoorwills by the hundred. There's a CAVE in the woods south and west of town, where the old path ends. My dog went in. Didn't come out.", "learn", "woods_known"]), "cave", $d(["say", "South-west, deep in the trees, past where anyone goes. You'd walk right by it.", "learn", "woods_known"])])])]);
  $M.HOOKS = HOOKS;
  RUMOURS = $d(["crypt", "The sexton at the old graveyard swears someone's at the GRAVES.", "witch", "The old Witch House on Pickman Street has RATS, the landlady says. Rats with faces.", "sanitarium", "A nurse at St. Mary's says BODIES go missing from the morgue. Off to the Sanitarium, they say.", "tunnels", "The janitor at Science Hall won't go in the steam TUNNELS any more.", "warehouse", "The rough crowd at Nolan's barber shop know what comes up the river from INNSMOUTH. Ask for the SPECIAL.", "woods", "Old {farmer}, who eats at the Silver Spoon, saw lights on MEADOW Hill."]);
  $M.RUMOURS = RUMOURS;
  RESEARCH = $d(["MAUSOLEUM", ["crypt", "The {fam}s: wealthy, reclusive, reputed wizards. The family mausoleum in the Old Arkham Graveyard was sealed in 1890 after 'disturbances'. A note: the chain was forged badly; it would give to a crowbar.", "bonus:crypt"], "GRAVES", ["crypt", "Graves have been disturbed in Arkham before: 1847, 1891, 1909. Always near the {fam} MAUSOLEUM.", null], "KEZIAH", ["witch", "Keziah Mason, accused in 1692, vanished from Salem gaol through angles chalked on the wall. Her house on Pickman Street has a sealed CELLAR, and rats.", "witch_known"], "RATS", ["witch", "An 1880 letter to the Gazette: a 'rat with a human face', killed in the Witch House. Its body was not kept. KEZIAH Mason's familiar was called Brown Jenkin.", null], "SANITARIUM", ["sanitarium", "The Sanitarium has a BASEMENT dating from 1850. Two orderlies quit last spring, citing 'noises'. {director} took charge in 1923.", "sanitarium_known"], "BODIES", ["sanitarium", "Unclaimed bodies from St. Mary's go to the SANITARIUM 'for study'. The director signs.", null], "TUNNELS", ["tunnels", "Plans of 1907: steam tunnels run from the plant beneath Science Hall under the whole campus. One branch was bricked up after 'subsidence'.", "tunnels_known"], "INNSMOUTH", ["warehouse", "Innsmouth: a decayed port up the coast, the Marsh family's town. Marsh owns a WAREHOUSE in Arkham's Rivertown, east end of River Street.", "warehouse_known"], "WAREHOUSE", ["warehouse", "The Marsh warehouse, Rivertown: bought 1846 by Obed Marsh of Innsmouth. Its cellars run to the river.", "warehouse_known"], "MEADOW", ["woods", "Meadow Hill, west of town. A 1789 survey marks a CAVE beneath it, 'shunned by the Indians', in the woods south-west of Arkham.", "woods_known"], "LANTERN", [null, "The Order of the Pale Lantern: a 'philosophical society' of Arkham's old families, founded 1793. Its members are not listed. Its master is always, the records hint, a pillar of the town.", null], "ASHCROFT", [null, "Professor Nathaniel Ashcroft bought a lot of papers at the 1921 sale of the {fam} estate. Among them, four LEAVES. He told a colleague they were 'a key that only locks'.", null], "ISLAND", [null, "The island stones: older than the colony. In 1692 witnesses spoke of 'a door in the stone' on the island, opened at the turning of the year.", null]]);
  $M.RESEARCH = RESEARCH;
  RESEARCH_WHERE = new $S(["library", "publib", "newspaper"]);
  $M.RESEARCH_WHERE = RESEARCH_WHERE;
  LORE = $d(["crypt", ["Scratched into a coffin lid: THEY EAT WHAT IS GIVEN. THEY GIVE WHAT IS ASKED.", "A sexton's ledger, 1847: 'Coffins found empty. Lids gnawed through from within.'", "Ashcroft's hand: 'The pack's elder took a leaf. It reads. God help me, it reads.'"], "witch", ["Chalked on a beam: angles, and a name. Keziah.", "A child's shoe, very old, and tiny tooth-marks in it."], "sanitarium", ["A chart: 'Patient 14. Reanimated 3 min. Violent.' Signed with an initial: L.", "A note: 'Feed them. The Master says they must be strong for Hallowe'en.'"], "tunnels", ["A cylinder of strange metal, humming. A voice inside begs, in English, to be let out.", "Chalk on the wall, in Ashcroft's hand: 'Not human. Not from here. They trade with the Lantern.'", "A map of the stars, marked: 'Yuggoth'."], "warehouse", ["A crate stencilled MARSH REFINING, INNSMOUTH. Inside: water, and scales.", "A tide table, the night of 31st October circled."], "woods", ["Bones of a dog, very clean.", "Carvings on the wall: a goat with a thousand young.", "Ashcroft's hat, crushed. Nothing else."], "vault", ["The Lantern's roll: thirteen names, one of them yours?! No. Only like it.", "Ashcroft's last note: 'The Rite must be spoken in the circle. Three breaths. Do not stop.'"]]);
  $M.LORE = LORE;
  generate_world = (seed) => {
    let rng, world, leads, names;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "fam", rng.choice(OLD_FAMILIES), "people", make_people(rng)]);
    $set(world, "leader", rng.choice(LEADER_ROLES));
    leads = rng.sample(CASE_LEADS, 4);
    $set(world, "leads", leads);
    names = $b.list(LEAF_NAMES);
    rng.shuffle(names);
    $set(world, "leaves", $dict($b.zip(leads, names)));
    $set(world, "diary", rng.choice(leads));
    $set(world, "errands", make_errands(rng, world));
    return world;
  };
  $M.generate_world = generate_world;
  ERRAND_WORDS = ["help", "erra", "favo", "task", "work"];
  $M.ERRAND_WORDS = ERRAND_WORDS;
  CAT_NAMES = ["Midnight", "Lucifer", "Sooty", "Pyewacket", "Inky", "Shadow"];
  $M.CAT_NAMES = CAT_NAMES;
  PARCELS = ["a letter", "a jar of preserves", "a borrowed book", "a package of medicine", "a pair of mended boots"];
  $M.PARCELS = PARCELS;
  ERRAND_ROLES = ["guest", "lodger2", "patron", "student2", "flapper", "lodger", "teller", "reporter"];
  $M.ERRAND_ROLES = ERRAND_ROLES;
  make_errands = (rng, world) => {
    let errands, roles, n, role, to;
    errands = [];
    roles = rng.sample(ERRAND_ROLES, 4);
    { let $185n = 0; for (const $185 of roles) {
      n = $185n++;
      role = $185;
      if (($modn(n, 2) === 0)) {
        $n.append(errands, $d(["id", $fmt1("e%d", n), "kind", "cat", "giver", role, "cat", rng.choice(CAT_NAMES), "spot", [rng.choice($slice(STREET_X, 1, -1)), rng.choice($add(SOUTH_Y, $slice(NORTH_Y, null, -1)))], "pay", rng.choice([3, 4, 5])]));
      } else {
        to = rng.choice((($186) => {
          const $r = [];
          let r;
          for (const $187 of $186) {
            r = $187;
            if (!((!$eq(r, role) && !$in(r, roles)))) continue;
            $r.push(r);
          }
          return $r;
        })($add(ERRAND_ROLES, ["sergeant", "druggist"])));
        $n.append(errands, $d(["id", $fmt1("e%d", n), "kind", "parcel", "giver", role, "to", to, "thing", rng.choice(PARCELS), "pay", rng.choice([2, 3, 4])]));
      }
    } }
    return errands;
  };
  $M.make_errands = make_errands;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $188 = kind, $189 = key, $190 = grid, $191 = name;
        self.kind = $188;
        self.key = $189;
        self.grid = $190;
        self.name = $191;
      }
      { const $192 = $b.len(grid), $193 = $b.len($get(grid, 0));
        self.h = $192;
        self.w = $193;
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
      self.wards = new $S();
      self.signs = $d([]);
      self.san_seen = new $S();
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
      for (const $194 of self.mobs) {
        m = $194;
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
      { const $195 = tile, $196 = name, $197 = x, $198 = y;
        self.tile = $195;
        self.name = $196;
        self.x = $197;
        self.y = $198;
      }
      self.kind = null;
      self.hostile = false;
      {
        const $199 = 1;
        self.hp = $199;
        self.maxhp = $199;
      }
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.heard = false;
      self.dominated = 0;
      self.title = name;
      self.role = null;
      { const $200 = $d([]), $201 = "";
        self.talk = $200;
        self.greet = $201;
      }
      self.known = false;
      self.shop = null;
      self.leader = false;
      self.roam = null;
      self.home = null;
      self.errand = null;
      self.cat = null;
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
    mob.hp = $max2(1, roll(m.hp, rng));
    if ($T(boss)) {
      mob.hp = $b.int($mul(mob.hp, 1.6));
      mob.boss = true;
      mob.name = BOSS_TITLES.get(kind, m.name);
    }
    mob.maxhp = mob.hp;
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  role_talk = (world, role) => {
    let greet, talk, lead;
    {
      const $202 = $get(ROLE_TALK, role);
      const $203 = $u($202);
      greet = $203[0];
      talk = $203[1];
    }
    talk = $dict(talk);
    for (const $204 of $get(world, "leads")) {
      lead = $204;
      talk.update(HOOKS.get(lead, $d([])).get(role, $d([])));
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, wall, floor, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, x, y, lore, g, rooms, want, _, centers, carve, r, a, b, end, ring, openings, spots, kinds, kind, w, h, i, j, boss;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $205 = 44, $206 = 30;
      W = $205;
      H = $206;
    }
    last = $eq(level, info.levels);
    for (let $207 = 0, $207e = 80; $207 < $207e; $207 += 1) {
      attempt = $207;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(7, 9);
      for (let $208 = 0, $208e = 400; $208 < $208e; $208 += 1) {
        _ = $208;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $209 = rng.randint(4, 9), $210 = rng.randint(3, 6);
          w = $209;
          h = $210;
        }
        { const $211 = rng.randint(1, ((W - w) - 1)), $212 = rng.randint(1, ((H - h) - 1));
          x = $211;
          y = $212;
        }
        if ((($213) => {
          let r;
          for (const $214 of $213) {
            r = $214;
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
      centers = (($215) => {
        const $r = [];
        let r;
        for (const $216 of $215) {
          r = $216;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $217 = a, $218 = b;
          const $219 = $u($217);
          ax = $219[0];
          ay = $219[1];
          const $220 = $u($218);
          bx = $220[0];
          by = $220[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $222 = $min2(ax, bx), $222e = ($max2(ax, bx) + 1); $222 < $222e; $222 += 1) {
              x = $222;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $224 = $min2(ay, by), $224e = ($max2(ay, by) + 1); $224 < $224e; $224 += 1) {
              y = $224;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $226 = $min2(ay, by), $226e = ($max2(ay, by) + 1); $226 < $226e; $226 += 1) {
              y = $226;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $228 = $min2(ax, bx), $228e = ($max2(ax, bx) + 1); $228 < $228e; $228 += 1) {
              x = $228;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $229 of pts) {
          const $230 = $u($229);
          x = $230[0];
          y = $230[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $231 of rooms) {
        r = $231;
        for (let $232 = $get(r, 1), $232e = ($get(r, 3) + 1); $232 < $232e; $232 += 1) {
          y = $232;
          for (let $233 = $get(r, 0), $233e = ($get(r, 2) + 1); $233 < $233e; $233 += 1) {
            x = $233;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $234 of $b.zip(centers, $slice(centers, 1))) {
        const $235 = $u($234);
        a = $235[0];
        b = $235[1];
        carve(a, b);
      }
      for (let $236 = 0, $236e = 2; $236 < $236e; $236 += 1) {
        _ = $236;
        {
          const $237 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $238 = $u($237);
          i = $238[0];
          j = $238[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      end = $get(rooms, -1);
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $240 = ($get(end, 0) - 1), $240e = ($get(end, 2) + 2); $240 < $240e; $240 += 1) {
          x = $240;
          for (let $241 = ($get(end, 1) - 1), $241e = ($get(end, 3) + 2); $241 < $241e; $241 += 1) {
            y = $241;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($242) => {
        const $r = [];
        let x, y;
        for (const $243 of $242) {
          const $244 = $u($243);
          x = $244[0];
          y = $244[1];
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
      const $245 = $get(THEMES, info.theme);
      const $246 = $u($245);
      wall = $246[0];
      floor = $246[1];
    }
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, level %d", [fill(info.name, world), level])], {dark: true});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    {
      const $247 = $get(centers, 0);
      const $248 = $u($247);
      sx = $248[0];
      sy = $248[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $249 = $get(centers, -1);
      const $250 = $u($249);
      ex = $250[0];
      ey = $250[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $252 = 0, $252e = H; $252 < $252e; $252 += 1) {
        y = $252;
        for (let $253 = 0, $253e = W; $253 < $253e; $253 += 1) {
          x = $253;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $255 = $get(end, 0), $255e = ($get(end, 2) + 1); $255 < $255e; $255 += 1) {
        x = $255;
        for (let $256 = $get(end, 1), $256e = ($get(end, 3) + 1); $256 < $256e; $256 += 1) {
          y = $256;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($257) => {
        const $r = [];
        let p;
        for (const $258 of $257) {
          p = $258;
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
    } else if ((lid === "vault")) {
      for (const $259 of end_cells) {
        const $260 = $u($259);
        x = $260[0];
        y = $260[1];
        if (((Math.max($b.abs($sub(x, ex)), $b.abs($sub(y, ey))) === 1) || $eq([x, y], [ex, ey]))) {
          $set($get(g, y), x, "circle");
        }
      }
      $set($get(g, $get($get(openings, 0), 1)), $get($get(openings, 0), 0), "gate");
      area.circle = end_cells;
    } else {
      $set($get(g, $get($get(openings, 0), 1)), $get($get(openings, 0), 0), "gate");
      if (!$in(("leaf:" + lid), flags)) {
        boss = $K(make_monster, null, [info.boss, ex, ey], {boss: true, rng: rng});
        boss.leaf = lid;
        $n.append(area.mobs, boss);
      }
    }
    inner = (($261) => {
      const $r = [];
      let r, x, y;
      for (const $262 of $261) {
        r = $262;
        for (let $263 = ($get(r, 0) + 1), $263e = $get(r, 2); $263 < $263e; $263 += 1) {
          x = $263;
          for (let $264 = ($get(r, 1) + 1), $264e = $get(r, 3); $264 < $264e; $264 += 1) {
            y = $264;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1));
    if ($T(info.hazard)) {
      for (const $265 of free(rng.randint(4, 8), 3, inner)) {
        const $266 = $u($265);
        x = $266[0];
        y = $266[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    for (let $267 = 0, $267e = rng.randint(2, 4); $267 < $267e; $267 += 1) {
      n = $267;
      {
        const $268 = rng.choice(inner);
        const $269 = $u($268);
        x = $269[0];
        y = $269[1];
      }
      if ((($get($get(g, y), x) !== "dfloor") || $eq([x, y], [ex, ey]) || $in([x, y], end_cells))) {
        continue;
      }
      if ($in($fmt("loot:%s:%d:%d:%d", [lid, level, x, y]), flags)) {
        $set($get(g, y), x, "rubble");
      } else {
        $set($get(g, y), x, info.loot);
        area.loot.add([x, y]);
      }
    }
    for (const $270 of free(rng.randint(2, 4), 4)) {
      const $271 = $u($270);
      x = $271[0];
      y = $271[1];
      $set(area.items, [x, y], "bones");
    }
    lore = LORE.get(lid, []);
    if (((level - 1) < $b.len(lore))) {
      for (const $272 of free(1, 5)) {
        const $273 = $u($272);
        x = $273[0];
        y = $273[1];
        $set(area.items, [x, y], "note");
        area.note = $get(lore, (level - 1));
      }
    }
    if (($T(last) && $eq(lid, world.get("diary")) && !$in("diary", flags))) {
      r = $get(rooms, -2);
      spots = (() => {
        const $r = [];
        let x, y;
        for (let $275 = $get(r, 0), $275e = ($get(r, 2) + 1); $275 < $275e; $275 += 1) {
          x = $275;
          for (let $276 = $get(r, 1), $276e = ($get(r, 3) + 1); $276 < $276e; $276 += 1) {
            y = $276;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      for (const $277 of free(1, 0, spots)) {
        const $278 = $u($277);
        x = $278[0];
        y = $278[1];
        $set(area.items, [x, y], "bones");
        area.diary_bones = [x, y];
      }
      for (const $279 of free(1, 0, spots)) {
        const $280 = $u($279);
        x = $280[0];
        y = $280[1];
        $set(area.items, [x, y], "book");
      }
    }
    for (const $281 of free(rng.randint(1, 2), 4)) {
      const $282 = $u($281);
      x = $282[0];
      y = $282[1];
      $set(area.hidden, [x, y], rng.choice(["cash", "ammo", "kit", "cash"]));
    }
    for (const $283 of free(rng.randint(1, 3), 5)) {
      const $284 = $u($283);
      x = $284[0];
      y = $284[1];
      area.traps.add([x, y]);
    }
    n = ((1 + level) + Math.floor(info.tier / 2));
    for (const $285 of free(n, 8)) {
      const $286 = $u($285);
      x = $286[0];
      y = $286[1];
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
  MUSIC = $d(["city", $d(["tempo", 200, "bar", 6, "chords", "Dm A Dm Gm  Dm Bb A A", "lead", ["square", 0.25, 0.075], "melody", "\n            D5 - F5 - A5 -  | G5 - F5 - E5 -  | F5 - - - D5 -   |\n            Bb4 - D5 - G5 - | A5 - G5 - F5 -  | F5 - E5 - D5 -  |\n            C#5 - E5 - A4 - | A4 - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 - . F2 . ."], ["square", 0.25, 0.03, ". . T4 F4 T4 F4"]], "drums", "k . . h . ."]), "inside", $d(["tempo", 180, "bar", 8, "chords", "F C Dm Bb  F C Bb C", "lead", ["square", 0.5, 0.065], "melody", "\n            A4 - C5 - F5 - E5 -  | E5 - D5 - C5 - - -  |\n            D5 - F5 - A5 - G5 -  | F5 - D5 - Bb4 - - - |\n            C5 - F5 - A5 - C6 -  | G5 - - - E5 - C5 -  |\n            D5 - F5 - Bb4 - D5 - | C5 - - - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 - - - F2 - - -"], ["square", 0.25, 0.03, "T4 . F4 . T4 . F4 ."]], "drums", "k . . . h . . ."]), "dungeon", $d(["tempo", 140, "bar", 8, "chords", "Am Am F E  Dm Am E E", "lead", ["square", 0.125, 0.065], "melody", "\n            A4 - - - - - - -  | C5 - - - B4 - - -  |\n            A4 - - - F4 - - - | G#4 - - - - - - -  |\n            F4 - - - A4 - - - | E4 - - - C5 - - -  |\n            B4 - - - G#4 - - -| A4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 - - - - - - -"], ["square", 0.125, 0.025, "R3 . F3 . R4 . F3 ."]], "drums", "k . . . . . . ."]), "island", $d(["tempo", 120, "bar", 8, "chords", "Em Em C B  Em Am B B", "lead", ["square", 0.25, 0.06], "melody", "\n            E4 - - - B4 - - -  | Bb4 - - - A4 - - - |\n            G4 - - - E4 - - -  | D#4 - - - F4 - - - |\n            E4 - G4 - Bb4 - - -| A4 - - - C5 - - -  |\n            B4 - - - D#5 - - - | E5 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 - - - R2 - - -"], ["square", 0.5, 0.02, "F3 - T4 - F3 - T4 -"]], "drums", "k . . . s . . ."])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  CLUES = $d(["case", "Dr. Armitage: find the four leaves of Ashcroft's manuscript and bring them to him at the University Library before midnight on Hallowe'en.", "crypt_known", "Something digs up from below near the {fam} mausoleum, in the north-east corner of the Old Arkham Graveyard (French Hill). Its door is chained; the sexton has a key.", "witch_known", "The Witch House, by the river south of the hotel: rats with faces, and a nailed-up cellar under the back room. The landlady might allow a look.", "sanitarium_known", "Bodies go from St. Mary's morgue to the Sanitarium's basement (Derby Street, Northside). An orderly keeps the key.", "tunnels_known", "Something hums in the steam tunnels under Science Hall, on the campus. The janitor has the keys; the hatch is in the back room.", "warehouse_known", "Innsmouth men use the Marsh warehouse in Rivertown, at the east end by the river.", "woods_known", "A cave beneath Meadow Hill, deep in the woods south-west of Arkham.", "diary", "Ashcroft's diary names the master of the Pale Lantern: {leader_full}, {leader_title}. Confront them about the LANTERN, if you dare.", "suspect", "Your Psychology says {leader_full} lied to you about the Pale Lantern.", "rite", "Armitage has pieced together the Rite of Dismissal. Row to the island, the slab will open now; speak the Rite in the stone circle below, or at its threshold (C casts it). Before midnight on Hallowe'en."]);
  $M.CLUES = CLUES;
  HEADLINES = [["PROFESSOR STILL MISSING", "Miskatonic's Prof. Ashcroft has not been seen in a week. The University declines to comment."], ["STUDENT VANISHES ON FRENCH HILL", "A Miskatonic sophomore walked out of a lecture on Tuesday and has not been seen since. Police are 'looking into it'."], ["CATTLE FOUND DRAINED ON MEADOW HILL", "Three of a farmer's cows were found in a ring, quite bloodless. Dogs, says the county."], ["LIGHTS OVER THE RIVER ISLAND", "Residents of Rivertown report green lights, and singing, on the island in the Miskatonic. Boys with lanterns, says the sergeant."], ["GRAVE ROBBERS IN OLD ARKHAM GRAVEYARD", "Six graves were found opened from below. The sexton has asked for a dog. A big one."], ["RIOT IN RIVERTOWN", "A brawl at the docks left two men in St. Mary's and a third, from Innsmouth, nowhere to be found."], ["SANITARIUM PATIENTS 'RESTLESS'", "{director_full}'s patients at the Arkham Sanitarium have taken to drawing the same shape on their walls. 'The weather,' says the director."], ["NO CHILD IN ARKHAM SLEEPS", "Parents across town report nightmares, every night this week, of a door in a stone. Doctors are baffled."], ["STRANGE STARS, SAYS OBSERVATORY", "The University observatory reports a 'disagreement' between the sky and its charts. The astronomer has gone home early."], ["HALLOWE'EN TONIGHT", "Mayor reminds citizens: be home by midnight. He gave no reason. He was not smiling."]];
  $M.HEADLINES = HEADLINES;
  LEAD_HEADLINES = $d(["crypt", ["VANDALS AT THE {FAM} MAUSOLEUM", "The family tomb was found open, and something in it was found smashed. The sexton will say only that it was 'not a man'."], "witch", ["FIRE AT THE WITCH HOUSE", "A small fire in the cellars of the old house by the river. The landlady blames the rats. The rats, she says, blame the lodger."], "sanitarium", ["BREAK-IN AT THE SANITARIUM", "Someone got into the basement of the Arkham Sanitarium. The director says nothing is missing. The morgue says otherwise."], "tunnels", ["STEAM TUNNEL EXPLOSION AT MISKATONIC", "A loud bang under Science Hall. The janitor reports 'a smell like the inside of a star'. Classes go on."], "warehouse", ["MARSH WAREHOUSE FLOODED", "The Rivertown warehouse was found knee-deep in seawater. It is two miles from the sea."], "woods", ["TREES FALL IN BILLINGTON'S WOODS", "A stand of oaks came down on Meadow Hill on a windless night. A farmer says they walked."]]);
  $M.LEAD_HEADLINES = LEAD_HEADLINES;
  DREAMS = $d(["crypt", "You dream of a door wrapped in chains, and of something underneath a family name, {FAM}, gnawing upward. MAUSOLEUM, says a voice that is not a voice.", "witch", "You dream of a crooked room where the corners are wrong, and a small thing with a man's face, running. KEZIAH, it whispers. KEZIAH.", "sanitarium", "You dream you are strapped to a cold table, and the doctor leaning over you has been dead for years. The SANITARIUM, you think, waking. The basement.", "tunnels", "You dream of heat, and pipes that sing, and a buzzing voice under the University that wants your brain in a jar. The TUNNELS.", "warehouse", "You dream of the sea coming up through a warehouse floor, and men with wide wet eyes from INNSMOUTH, waiting.", "woods", "You dream of a hill with a mouth, and black trees with too many legs, under MEADOW Hill.", "island", "You dream of the ISLAND, and a ring of stones, and a door in the stone that is very slightly open.", "lantern", "You dream of a pale lantern, and a face behind it you have met in daylight, smiling. LANTERN, it says."]);
  $M.DREAMS = DREAMS;
  CASE_HONOURS = [["books", 2, "Most Tomes Read (%d)"], ["research", 4, "Never Left the Library (%d hours of research)"], ["shots", 12, "Shot First (%d rounds fired)"], ["kills", 8, "Not a Fighting Man, Officially (%d foes)"], ["horrors", 5, "Has Seen Things (%d kinds of horror)"], ["spells", 3, "Dabbler in the Forbidden (%d spells cast)"], ["mythos", 10, "Knows Too Much (Cthulhu Mythos %d)"], ["dreams", 3, "Dreamed True (%d dreams remembered)"], ["errands", 2, "A Good Neighbour (%d errands)"], ["insanity", 2, "Not Entirely All There (%d episodes)"], ["hospital", 2, "Regular at St. Mary's (%d stays)"]];
  $M.CASE_HONOURS = CASE_HONOURS;
  EPILOGUE_HOOKS = ["In Innsmouth, someone reads the Advertiser twice, and makes a note.", "In the restricted stacks, the Necronomicon has been moved. Nobody moved it.", "Far out at sea, something that was waiting turns over, and goes back to sleep. For now.", "On the river island, one of the stones is a little warmer than the others."];
  $M.EPILOGUE_HOOKS = EPILOGUE_HOOKS;
  TITLE = "Miskatonic";
  $M.TITLE = TITLE;
  BANNER_FONT = ["Georgia", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 7;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#2c3320";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet", "journal", "casebook"];
  $M.BOXED = BOXED;
  PANEL = "#141216";
  $M.PANEL = PANEL;
  LOG_BG = "#0b0a0d";
  $M.LOG_BG = LOG_BG;
  INK = "#e6e0d2";
  $M.INK = INK;
  INK_DIM = "#9a93a0";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#9fbf6a";
  $M.ACCENT = ACCENT;
  GOOD = "#9be08a";
  $M.GOOD = GOOD;
  BAD = "#ff8a7a";
  $M.BAD = BAD;
  TALK = "#9fd3ff";
  $M.TALK = TALK;
  GOLD = "#f0c85a";
  $M.GOLD = GOLD;
  MAD = "#d08aff";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "roll", "#6f6a78"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help"];
  $M.PAGED = PAGED;
  HELP = "MISKATONIC\n\nArrow keys / WASD   move; walk into people to talk,\n                    into doors to go in, into horrors to\n                    fight them (with what you hold)\nSpace               wait (and dodge, if something swings)\nTap or click        walk there; next to you: step, fight\n                    or talk; on you: wait\nE                   search here (Spot Hidden)\nF + direction       fire your gun     R  reload\nC                   cast a spell      U  use something\nI                   your investigator: characteristics\n                    and skills\nJ                   journal: the case, clues, errands\nP                   casebook: what's to do, your\n                    particulars, and the suspects\nM                   map of Arkham\n+ / -               zoom      V sound      B music\nN                   new game\n\nTalking: choose or type a word. Everyone knows NAME, JOB,\nNEWS and BYE; words in CAPITALS are worth asking about,\nand become subjects to RESEARCH: walk into the shelves of\na library or a newspaper morgue.\n\nSanity: horrors cost Sanity. Rest, treatment at the\nSanitarium, a church's blessing, a leaf brought home and a\nhorror destroyed give some back. Bring leaves to Dr.\nArmitage at the University Library: your skills improve.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX fires, Y casts, LB uses, RB casebook, View map, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["search", "Search", $attr(self, "search")], ["fire", "Fire", $attr(self, "ready_fire")], ["cast", "Cast", $attr(self, "choose_spell")], ["use", "Use", $attr(self, "use_menu")], ["casebook", "Casebook", $attr(self, "casebook")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.attacked = false;
      self.dodged = false;
      self.rite = null;
      self.heard = [];
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ready_fire"), "y", $attr(self, "choose_spell"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "casebook")]));
    },
    roll_investigator: function (name, occ, rng = random) {
      const self = this;
      let chars;
      chars = (($287) => {
        const $r = new $D();
        let c;
        for (const $288 of $287) {
          c = $288;
          $r.set(c, roll($get(CHAR_DICE, c), rng));
        }
        return $r;
      })(CHARS);
      return self.make_investigator(name, occ, chars);
    },
    make_investigator: $static((name, occ, chars) => {
      let o, skills, spend, p;
      o = $get(OCCUPATIONS, occ);
      skills = $dict(SKILLS);
      $set(skills, "Dodge", $mul($get(chars, "DEX"), 2));
      spend = (points, weights) => {
        let total, _, left, s, w, give, room;
        total = $b.sum(weights.values());
        for (let $289 = 0, $289e = 3; $289 < $289e; $289 += 1) {
          _ = $289;
          left = 0;
          for (const $290 of weights.items()) {
            const $291 = $u($290);
            s = $291[0];
            w = $291[1];
            give = Math.floor($mul(points, w) / total);
            room = (SKILL_CAP - $get(skills, s));
            { const $292 = skills, $293 = s; $set($292, $293, ($get($292, $293) + Math.min(give, room))); }
            left = (left + (give - Math.min(give, room)));
          }
          if ((left <= 0)) {
            break;
          }
          points = left;
        }
        return null;
      };
      spend($mul($get(chars, "EDU"), 20), $get(o, "skills"));
      spend($mul($get(chars, "INT"), 10), PERSONAL);
      p = $d(["name", name, "occ", occ, "chars", chars, "skills", skills, "checks", [], "cash", ($add($get(o, "cash"), $get(chars, "APP")) + Math.floor($get(skills, "Credit Rating") / 3)), "savings", $mul($get(skills, "Credit Rating"), 6), "weapons", $add(["Fists"], $b.list($get(o, "weapons"))), "items", $dict($get(o, "items")), "books", [], "read", [], "spells", [], "insane", null, "disorder", null, "sanlog", [], "boat", false, "held", 0]);
      $set(p, "weapon", $get($get(p, "weapons"), -1));
      $set(p, "loaded", (($294) => {
        const $r = new $D();
        let w;
        for (const $295 of $294) {
          w = $295;
          $r.set(w, $get(WEAPONS, w).cap);
        }
        return $r;
      })($get(p, "weapons")));
      $set(p, "hp", Math.floor(($add($get(chars, "CON"), $get(chars, "SIZ")) + 1) / 2));
      $set(p, "mp", $get(chars, "POW"));
      $set(p, "san", $mul($get(chars, "POW"), 5));
      return p;
    }),
    ask_investigator: function (done, title = "A new investigator") {
      const self = this;
      let rng, state, a_name, sheet, reroll, chosen;
      rng = random.Random();
      state = $d(["chars", (($296) => {
        const $r = new $D();
        let c;
        for (const $297 of $296) {
          c = $297;
          $r.set(c, roll($get(CHAR_DICE, c)));
        }
        return $r;
      })(CHARS)]);
      a_name = () => {
        return $fmt("%s %s", [rng.choice($add(MALE, FEMALE)), rng.choice(SURNAMES)]);
      };
      sheet = (w) => {
        let o, p, ch, lines, best, i;
        o = $get(w, "occ");
        p = self.make_investigator("", o, $get(state, "chars"));
        ch = $get(state, "chars");
        lines = [$n.join("  ", (($298) => {
          const $r = [];
          let c;
          for (const $299 of $298) {
            c = $299;
            $r.push($fmt("%s %2d", [c, $get(ch, c)]));
          }
          return $r;
        })($slice(CHARS, null, 4))), $n.join("  ", (($300) => {
          const $r = [];
          let c;
          for (const $301 of $300) {
            c = $301;
            $r.push($fmt("%s %2d", [c, $get(ch, c)]));
          }
          return $r;
        })($slice(CHARS, 4))), "", $fmt("HP %d  MP %d  Sanity %d  Luck %d", [$get(p, "hp"), $get(p, "mp"), $get(p, "san"), $mul($get(ch, "POW"), 5)]), $fmt("Damage bonus %s   Cash $%d", [damage_bonus($get(ch, "STR"), $get(ch, "SIZ")), $get(p, "cash")]), ""];
        best = $slice($b.sorted((($302) => {
          const $r = [];
          let s;
          for (const $303 of $302) {
            s = $303;
            if (!((s !== "Cthulhu Mythos"))) continue;
            $r.push(s);
          }
          return $r;
        })($get(p, "skills")), ((s) => -($get($get(p, "skills"), s))), null), null, 10);
        for (let $304 = 0, $304e = 10; $304 < $304e; $304 += 2) {
          i = $304;
          $n.append(lines, $fmt("%-15s %2d%%  %-13s %2d%%", [$get(best, i), $get($get(p, "skills"), $get(best, i)), $get(best, (i + 1)), $get($get(p, "skills"), $get(best, (i + 1)))]));
        }
        return [[$get($get(OCCUPATIONS, o), "desc"), INK_DIM, F("Helvetica", 12)], [$n.join("\n", lines), INK, F(...MONO)]];
      };
      reroll = (w) => {
        $set(state, "chars", (($305) => {
          const $r = new $D();
          let c;
          for (const $306 of $305) {
            c = $306;
            $r.set(c, roll($get(CHAR_DICE, c)));
          }
          return $r;
        })(CHARS));
        return null;
      };
      chosen = (w) => {
        let n;
        if ((w == null)) {
          done(null);
          return null;
        }
        n = $slice($n.join(" ", $n.split($get(w, "name"))), null, 24);
        done([($T(n) ? n : "Investigator"), $get(w, "occ"), $dict($get(state, "chars"))]);
        return null;
      };
      self.shell.ask_form(title, $d(["heading", ["Who are you?", F("Georgia", 16, "bold")], "name", a_name(), "fields", [$d(["kind", "choice", "key", "occ", "label", "", "values", $b.list(OCCUPATIONS), "default", "Private Investigator", "bold", true])], "sheet", sheet, "sheet_wrap", 600, "actions", [["Roll again", reroll]]]), chosen);
      return null;
    },
    new_game: function (who = null) {
      const self = this;
      let name, occ, chars, area, chosen;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              w = ["Investigator", "Private Investigator", (($307) => {
                const $r = new $D();
                let c;
                for (const $308 of $307) {
                  c = $308;
                  $r.set(c, roll($get(CHAR_DICE, c)));
                }
                return $r;
              })(CHARS)];
            }
            self.new_game(w);
            return null;
          };
          self.ask_investigator(chosen);
          return null;
        }
        who = ["Investigator", "Private Investigator", (($309) => {
          const $r = new $D();
          let c;
          for (const $310 of $309) {
            c = $310;
            $r.set(c, roll($get(CHAR_DICE, c)));
          }
          return $r;
        })(CHARS)];
      }
      {
        const $311 = who;
        const $312 = $u($311);
        name = $312[0];
        occ = $312[1];
        chars = $312[2];
      }
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_investigator(name, occ, chars);
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.leaves = [];
      self.returned = [];
      self.side = $d([]);
      self.turn = 0;
      self.lost_count = 0;
      self.fallen = [];
      self.tallies = $d([]);
      self.city = null;
      self.reset_view();
      self.shell.log_clear();
      self.city_pos = $b.list(self.door_of("boarding"));
      area = self.get_area(["bld", "boarding"]);
      { const $313 = area, $314 = $b.list(self.bed_spot(area));
        self.area = $313;
        self.pos = $314;
      }
      self.surface = null;
      self.say("Arkham, Massachusetts. Thursday, the 22nd of October, 1925.", "quest");
      self.say($fmt("%s, %s, wakes in a rented room on French Hill. A telegram lies on the table:", [name, $n.lower(occ)]));
      self.say("COME AT ONCE STOP ASHCROFT VANISHED STOP THE LEAVES ARE GONE STOP UNIVERSITY LIBRARY STOP ARMITAGE", "talk");
      self.say("The University is south of the river, west of here. Arrow keys or WASD move; walk into people to talk. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    reset_view: function () {
      const self = this;
      $super(Game, "reset_view").call(self);
      self.rite = null;
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $315 of ["name", "occ", "chars", "skills", "hp", "san", "mp"]) {
        k = $315;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad investigator");
        }
      }
      if (!$in($get(p, "weapon"), WEAPONS)) {
        throw $err("ValueError", "bad weapon");
      }
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.leaves = $b.list(g.get("leaves", []));
      self.returned = $b.list(g.get("returned", []));
      self.side = (($316) => {
        const $r = new $D();
        let k, v;
        for (const $317 of $316) {
          const $318 = $u($317);
          k = $318[0];
          v = $318[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.turn = $b.int(g.get("turn", 0));
      self.lost_count = $b.int(g.get("lost", 0));
      self.fallen = $b.list(g.get("fallen", []));
      self.tallies = $dict(g.get("tallies", $d([])));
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
      self.pos = (($319) => {
        const $r = [];
        let v;
        for (const $320 of $319) {
          v = $320;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      if ((!$in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), WALKABLE) && !(($T($get(self.p, "boat")) && (self.area.kind === "city"))))) {
        self.pos = $b.list(self.area.start);
      }
      self.say($fmt1("Arkham, %s.", self.date_text()), "quest");
      self.say($fmt1("Welcome back, %s. Press ? for help.", $get(self.p, "name")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      } else if ((self.turn >= DEADLINE)) {
        self.doom();
      } else if ((($get(self.p, "hp") <= 0) || ($get(self.p, "san") <= 0))) {
        self.investigator_lost((($get(self.p, "hp") <= 0) ? "dead" : "mad"));
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "leaves", self.leaves, "returned", self.returned, "side", self.side, "turn", self.turn, "lost", self.lost_count, "fallen", self.fallen, "tallies", self.tallies, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T(self.surface) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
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
          for (let $322 = 0, $322e = area.h; $322 < $322e; $322 += 1) {
            y = $322;
            for (let $323 = 0, $323e = area.w; $323 < $323e; $323 += 1) {
              x = $323;
              if (!(($get($get(area.grid, y), x) === "lamp"))) continue;
              for (let $324 = -2, $324e = 3; $324 < $324e; $324 += 1) {
                dx = $324;
                for (let $325 = -2, $325e = 3; $325 < $325e; $325 += 1) {
                  dy = $325;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 3))) continue;
                  $r.add([(x + dx), (y + dy)]);
                }
              }
            }
          }
          return $r;
        })();
      } else if (($get(key, 0) === "bld")) {
        if (!$in($get(key, 1), SITES)) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, $get(key, 1));
        for (const $326 of area.mobs) {
          m = $326;
          self.give_errand(m);
        }
      } else if (($get(key, 0) === "dun")) {
        { const $327 = $get(key, 1), $328 = $b.int($get(key, 2));
          lid = $327;
          level = $328;
        }
        if ((!$in(lid, LEADS) || !(((1 <= level) && (level <= $get(LEADS, lid).levels))))) {
          throw $err("ValueError", "bad level");
        }
        area = make_dungeon(w, lid, level, self.flags);
        key = area.key;
        if (((lid === "vault") && (level === $get(LEADS, lid).levels))) {
          self.summon(area);
        }
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      return area;
    },
    populate_city: function (area) {
      const self = this;
      let rng, streets, doorsteps, i, sexton, boatman, x, y, m;
      rng = random.Random($fmt1("%s:folk", $get(self.world, "seed")));
      streets = (() => {
        const $r = [];
        let y, x;
        for (let $330 = 0, $330e = area.h; $330 < $330e; $330 += 1) {
          y = $330;
          for (let $331 = 0, $331e = area.w; $331 < $331e; $331 += 1) {
            x = $331;
            if (!((($get($get(area.grid, y), x) === "street") && ((6 < x) && (x < 86)) && !(((RAIL_Y < y) && (y < $get(SOUTH_Y, 0))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      area.folk = [];
      doorsteps = (($332) => {
        const $r = new $S();
        let x, y, dx, dy;
        for (const $333 of $332) {
          const $334 = $u($333);
          x = $334[0];
          y = $334[1];
          for (const $335 of DIRS) {
            const $336 = $u($335);
            dx = $336[0];
            dy = $336[1];
            $r.add([$add(x, dx), $add(y, dy)]);
          }
        }
        return $r;
      })(area.links);
      streets = (($337) => {
        const $r = [];
        let s;
        for (const $338 of $337) {
          s = $338;
          if (!(!$in(s, doorsteps))) continue;
          $r.push(s);
        }
        return $r;
      })(streets);
      for (let $339 = 0, $339e = 26; $339 < $339e; $339 += 1) {
        i = $339;
        {
          const $340 = rng.choice(streets);
          const $341 = $u($340);
          x = $341[0];
          y = $341[1];
        }
        m = make_folk(self.world, rng, i, x, y);
        $n.append(area.folk, m);
      }
      sexton = make_person(self.world, "sexton", 60, 51);
      { const $342 = new $S(["grass"]), $343 = [60, 51];
        sexton.roam = $342;
        sexton.home = $343;
      }
      boatman = make_person(self.world, "boatman", ($get(DOCK, 0) - 1), ($get(DOCK, 1) + 1));
      area.mobs = $add($b.list(area.folk), [sexton, boatman]);
      self.release_cats(area);
      return null;
    },
    summon: function (area) {
      const self = this;
      let cx, cy, d, spots, x, y, who, m;
      if ($in("won", self.flags)) {
        return null;
      }
      cx = Math.floor($b.sum((($344) => {
        const $r = [];
        let x, y;
        for (const $345 of $344) {
          const $346 = $u($345);
          x = $346[0];
          y = $346[1];
          $r.push(x);
        }
        return $r;
      })(area.circle)) / $b.len(area.circle));
      cy = Math.floor($b.sum((($347) => {
        const $r = [];
        let x, y;
        for (const $348 of $347) {
          const $349 = $u($348);
          x = $349[0];
          y = $349[1];
          $r.push(y);
        }
        return $r;
      })(area.circle)) / $b.len(area.circle));
      area.mobs = (($350) => {
        const $r = [];
        let m;
        for (const $351 of $350) {
          m = $351;
          if (!(!$in([m.x, m.y], area.circle))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      d = $K(make_monster, null, ["dweller", cx, cy], {boss: true});
      d.name = "the Dweller Between";
      $n.append(area.mobs, d);
      spots = (($352) => {
        const $r = [];
        let s;
        for (const $353 of $352) {
          s = $353;
          if (!(!$eq(s, [cx, cy]))) continue;
          $r.push(s);
        }
        return $r;
      })($b.sorted(area.circle, null, null));
      if (!$in("leader_dead", self.flags)) {
        who = $get($get(self.world, "people"), $get(self.world, "leader"));
        {
          const $354 = $get(spots, 0);
          const $355 = $u($354);
          x = $355[0];
          y = $355[1];
        }
        m = make_monster("master", x, y);
        m.name = $get(who, "name");
        m.boss = true;
        {
          const $356 = $mul(m.hp, 2);
          m.hp = $356;
          m.maxhp = $356;
        }
        m.leader = true;
        $n.append(area.mobs, m);
      }
      for (const $357 of $slice(spots, -2)) {
        const $358 = $u($357);
        x = $358[0];
        y = $358[1];
        $n.append(area.mobs, make_monster("cultist", x, y));
      }
      return null;
    },
    go_outside: function () {
      const self = this;
      let city;
      city = self.get_area(["city"]);
      self.cache = (($359) => {
        const $r = new $D();
        let k, v;
        for (const $360 of $359) {
          const $361 = $u($360);
          k = $361[0];
          v = $361[1];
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
        const $362 = link;
        const $363 = $u($362);
        kind = $363[0];
        what = $363[1];
      }
      if ((kind === "bld")) {
        self.city_pos = $b.list(self.pos);
        area = self.get_area(["bld", what]);
        self.say($fmt1("You go into %s.", area.name), "info");
        self.enter(area, area.start);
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
      self.say($fmt1("You go down into %s.", $get($n.split(area.name, ","), 0)), "info");
      self.enter(area, area.start, "stairs");
      if (($T(area.dark) && !($T($get(self.p, "items").get("flashlight"))))) {
        self.say("It is very dark. A flashlight would help.", "bad");
      }
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, area, key, pos;
      {
        const $364 = self.area.key;
        const $365 = $u($364);
        _ = $365[0];
        lid = $365[1];
        level = $365[2];
      }
      if (($add(level, delta) === 0)) {
        {
          const $366 = self.surface;
          const $367 = $u($366);
          key = $367[0];
          pos = $367[1];
        }
        self.cache = (($368) => {
          const $r = new $D();
          let k, v;
          for (const $369 of $368) {
            const $370 = $u($369);
            k = $370[0];
            v = $370[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You climb back up, into the air.", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You climb %s to level %d.", [((delta > 0) ? "down" : "up"), $add(level, delta)]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    the: $static((mob) => {
      return (($T(mob.boss) || $T(mob.role)) ? mob.name : ("the " + mob.name));
    }),
    max_hp: function () {
      const self = this;
      let c;
      c = $get(self.p, "chars");
      return Math.floor(($add($get(c, "CON"), $get(c, "SIZ")) + 1) / 2);
    },
    max_mp: function () {
      const self = this;
      return $get($get(self.p, "chars"), "POW");
    },
    max_san: function () {
      const self = this;
      return (99 - $get($get(self.p, "skills"), "Cthulhu Mythos"));
    },
    luck: function () {
      const self = this;
      return $mul($get($get(self.p, "chars"), "POW"), 5);
    },
    db: function () {
      const self = this;
      let c;
      c = $get(self.p, "chars");
      return damage_bonus($get(c, "STR"), $get(c, "SIZ"));
    },
    in_dark: function () {
      const self = this;
      return ((self.area.kind === "dungeon") || ((self.area.kind === "city") && (self.phase() === "night")));
    },
    skill: function (name) {
      const self = this;
      let v, dis;
      v = $get(self.p, "skills").get(name, 0);
      dis = $get(self.p, "disorder");
      if (((dis === "nyctophobia") && $T(self.in_dark()))) {
        v = (v - 20);
      }
      if (((dis === "tremors") && (name === "Handgun" || name === "Rifle" || name === "Shotgun" || name === "Locksmith" || name === "First Aid"))) {
        v = (v - 20);
      }
      if (((name === "Locksmith") && $T($get(self.p, "items").get("lockpicks")))) {
        v = (v + 20);
      }
      if (($T(self.area.dark) && (self.light_radius() <= 2) && (name === "Spot Hidden" || name === "Handgun" || name === "Rifle" || name === "Shotgun" || name === "Locksmith" || name === "Library Use"))) {
        v = (v - 20);
      }
      return $max2(1, v);
    },
    check: $f(function (name, mod = 0, quiet = false) {
      const self = this;
      let chance, r, ok;
      chance = $max2(1, $min2(99, $add(self.skill(name), mod)));
      r = random.randint(1, 100);
      ok = $le(r, chance);
      if (!$T(quiet)) {
        self.say($fmt("[%s %d%%: %d, %s]", [name, chance, r, ($T(ok) ? "success" : "failure")]), "roll");
      }
      if (($T(ok) && (name !== "Cthulhu Mythos") && !$in(name, $get(self.p, "checks")))) {
        $n.append($get(self.p, "checks"), name);
      }
      return ok;
    }, ["name", "mod", "quiet"]),
    best_check: function (names, mod = 0) {
      const self = this;
      let best;
      best = $b.max(names, ((s) => self.skill(s)), null);
      return [self.check(best, mod), best];
    },
    char_roll: $f(function (ch, mult = 5, mod = 0, label = null) {
      const self = this;
      let chance, r, ok;
      chance = $max2(1, $min2(99, $add($mul($get($get(self.p, "chars"), ch), mult), mod)));
      r = random.randint(1, 100);
      ok = $le(r, chance);
      self.say($fmt("[%s %d%%: %d, %s]", [($T(label) ? label : $fmt("%s x%d", [ch, mult])), chance, r, ($T(ok) ? "success" : "failure")]), "roll");
      return ok;
    }, ["ch", "mult", "mod", "label"]),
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
      return $fmt("%s %d %s 1925, %d:%02d %s", [t.strftime("%a"), t.day, t.strftime("%b"), ($modn((t.hour - 1), 12) + 1), t.minute, ((t.hour < 12) ? "am" : "pm")]);
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, p, ins;
      before = self.phase();
      p = self.p;
      self.turn = $iadd(self.turn, minutes);
      $set(p, "mp", $min2(self.max_mp(), ($get(p, "mp") + Math.floor(minutes / 60))));
      ins = $get(p, "insane");
      if (($T(ins) && ($get(ins, "kind") !== "faint"))) {
        { const $371 = ins, $372 = "turns"; $set($371, $372, $sub($get($371, $372), minutes)); }
        if (($get(ins, "turns") <= 0)) {
          self.end_insanity();
        }
      }
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It is %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      self.night_and_day();
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
      }
      return null;
    }, ["minutes", "quiet"]),
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "ready_fire"), "r R", $attr(self, "reload"), "c C", $attr(self, "choose_spell"), "p P", $attr(self, "casebook")])));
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
      let p, a, ins, x, y, mob, t, link, water, slow, behind, side;
      if (!($T(self.ready()))) {
        return null;
      }
      { const $373 = self.p, $374 = self.area;
        p = $373;
        a = $374;
      }
      ins = $get(p, "insane");
      if (($T(ins) && ($get(ins, "kind") === "panic") && (random.random() < 0.5))) {
        {
          const $375 = random.choice(DIRS);
          const $376 = $u($375);
          dx = $376[0];
          dy = $376[1];
        }
        self.say("Panic takes your legs!", "mad");
      }
      if ($T($get(p, "held"))) {
        { const $377 = p, $378 = "held"; $set($377, $378, ($get($377, $378) - 1)); }
        self.say(($T(p.get("held_by")) ? "You struggle in its grip!" : "You struggle to your feet."), "bad");
        self.end_turn();
        return null;
      }
      { const $379 = $add($get(self.pos, 0), dx), $380 = $add($get(self.pos, 1), dy);
        x = $379;
        y = $380;
      }
      if (!($T(a.inside(x, y)))) {
        if ((a.kind === "inside")) {
          self.go_outside();
        } else if ((a.kind === "city")) {
          side = ((y < 0) ? "n" : ($ge(y, a.h) ? "s" : ((x < 0) ? "w" : "e")));
          self.say(($get(EDGE_ROADS, side) + " Your business is in Arkham, for now."), "info");
          self.sound.play("bump");
        } else {
          self.bump();
        }
        return null;
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        if (($T(mob.hostile) && !$T(mob.dominated))) {
          if (($T(ins) && ($get(ins, "kind") === "panic"))) {
            self.say("You can't make yourself face it!", "mad");
            self.end_turn();
            return null;
          }
          self.attack(mob);
          self.end_turn();
        } else if ((mob.cat != null)) {
          self.catch_cat(mob);
        } else if ($T(mob.hostile)) {
          self.say($fmt1("%s stands, waiting on your will.", cap(self.the(mob))), "mad");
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
      if (($T(link) && (t === "door" || t === "tomb" || t === "cave" || t === "slab" || t === "hatch"))) {
        self.enter_link(link, x, y);
        return null;
      }
      if (($in([x, y], a.signs) || (t === "sign_n"))) {
        side = a.signs.get([x, y], "n");
        self.say(("A signpost. " + $get(EDGE_ROADS, side)), "info");
        return null;
      }
      if ((t === "shelf" || t === "case" || t === "bed" || t === "altar" || t === "stone" || t === "statue" || t === "grave" || t === "grave2" || t === "gate" || t === "coffin" || t === "crate" || t === "house" || t === "house2" || t === "house3" || t === "bldg" || t === "bldg2" || t === "bldg3" || t === "fence")) {
        self.touch(t, x, y);
        return null;
      }
      water = ((a.kind === "city") && $in(t, WATER));
      if (($T(water) && !($T($get(p, "boat"))))) {
        self.say("The Miskatonic is cold and deep. You'd need a boat.", "info");
        self.sound.play("bump");
        return null;
      }
      if ((!$in(t, WALKABLE) && !$T(water))) {
        self.bump();
        return null;
      }
      if (($T(water) && !$in($get($get(a.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
        self.say("You push off in your boat and row.", "info");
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
      if (($T(slow) && !$T(self.busy))) {
        self.end_turn();
      }
      return null;
    },
    underfoot: function (x, y) {
      const self = this;
      let a, p, t, dmg, spots;
      { const $381 = self.area, $382 = self.p;
        a = $381;
        p = $382;
      }
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        dmg = roll("1d6");
        { const $383 = p, $384 = "hp"; $set($383, $384, $sub($get($383, $384), dmg)); }
        self.say($fmt1("The floor gives way into a pit! (%d)", dmg), "bad");
        self.flash(x, y);
        self.sound.play("hurt");
      }
      t = $get($get(a.grid, y), x);
      if ((t === "steam")) {
        dmg = roll("1d3");
        { const $385 = p, $386 = "hp"; $set($385, $386, $sub($get($385, $386), dmg)); }
        self.say($fmt1("Scalding steam! (%d)", dmg), "bad");
        self.sound.play("hurt");
      } else if ((t === "angle")) {
        spots = (($387) => {
          const $r = [];
          let sx, sy;
          for (const $388 of $387) {
            const $389 = $u($388);
            sx = $389[0];
            sy = $389[1];
            if (!(((($b.abs($sub(sx, x)) + $b.abs($sub(sy, y))) > 4) && !($T(a.mob_at(sx, sy)))))) continue;
            $r.push([sx, sy]);
          }
          return $r;
        })(self.floor_spots(a));
        if ($T(spots)) {
          self.pos = $b.list(random.choice(spots));
          self.say("The angles of the floor fold. You are somewhere else.", "mad");
          if ((random.random() < 0.4)) {
            self.san_check("0", "1", "the folding angles");
          }
        }
      } else if ((t === "pool")) {
        self.say("You wade through black water.", "info");
        return true;
      }
      return false;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, now, ins, mob, px, py, tx, ty;
      { const $390 = self.p, $391 = self.area;
        p = $390;
        a = $391;
      }
      before = self.phase();
      self.turn = (self.turn + 1);
      now = self.phase();
      if (!$eq(now, before)) {
        if ((a.kind === "city")) {
          self.say($get($d(["dawn", "Dawn greys the sky over the river.", "day", "The sun is up over Arkham.", "dusk", "The sun sets. The street lamps come on.", "night", "Night. Arkham's doors are locked; other things are out."]), now), "info");
        }
        self.night_and_day();
      }
      if ((($mod(self.turn, 60) === 0) && $lt($get(p, "mp"), self.max_mp()))) {
        { const $392 = p, $393 = "mp"; $set($392, $393, ($get($392, $393) + 1)); }
      }
      if ((($mod(self.turn, 240) === 0) && $lt($get(p, "hp"), self.max_hp()) && ($get(p, "disorder") !== "nightmares"))) {
        { const $394 = p, $395 = "hp"; $set($394, $395, ($get($394, $395) + 1)); }
      }
      ins = $get(p, "insane");
      if (($T(ins) && ($get(ins, "kind") !== "faint"))) {
        { const $396 = ins, $397 = "turns"; $set($396, $397, ($get($396, $397) - 1)); }
        if (($get(ins, "turns") <= 0)) {
          self.end_insanity();
        }
      }
      if (($get(p, "hp") <= 0)) {
        self.collapse();
        return null;
      }
      if (((self.turn >= DEADLINE) && !$in("won", self.flags))) {
        self.doom();
        return null;
      }
      if ((a.kind === "dungeon")) {
        {
          const $398 = self.pos;
          const $399 = $u($398);
          px = $399[0];
          py = $399[1];
        }
        for (const $400 of $b.list(a.traps)) {
          const $401 = $u($400);
          tx = $401[0];
          ty = $401[1];
          if (((($b.abs($sub(tx, px)) + $b.abs($sub(ty, py))) <= 2) && (random.random() < (self.skill("Spot Hidden") / 400)))) {
            a.traps.discard([tx, ty]);
            $set(a.items, [tx, ty], "trap");
            self.say("You spot a trap in the floor.", "info");
          }
        }
      }
      self.render();
      self.horrors();
      for (const $402 of $b.list(a.mobs)) {
        mob = $402;
        if ($T(self.overlay)) {
          return null;
        }
        if ((!$in(mob, a.mobs) || (self.area !== a))) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.monster_act(mob);
          if (($get(p, "hp") <= 0)) {
            self.collapse();
            return null;
          }
        } else {
          self.wander(mob);
        }
      }
      {
        const $403 = false;
        self.attacked = $403;
        self.dodged = $403;
      }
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
      let a, t;
      a = self.area;
      if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)) || $eq([x, y], self.pos))) {
        return false;
      }
      t = $get($get(a.grid, y), x);
      if (($T(a.wards) && $T(mob.kind) && $T($get(MONSTERS, mob.kind).san) && (($404) => {
        let wx, wy;
        for (const $405 of $404) {
          const $406 = $u($405);
          wx = $406[0];
          wy = $406[1];
          if ((($b.abs($sub(x, wx)) + $b.abs($sub(y, wy))) <= 1)) return true;
        }
        return false;
      })(a.wards))) {
        return false;
      }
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
    monster_act: function (mob) {
      const self = this;
      let m, steps, _;
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.dominated)) {
        mob.dominated = (mob.dominated - 1);
        if (!$T(mob.dominated)) {
          self.say($fmt1("%s shakes off your will!", cap(self.the(mob))), "bad");
        }
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $407 = 0, $407e = steps; $407 < $407e; $407 += 1) {
        _ = $407;
        if ((!$in(mob, self.area.mobs) || ($get(self.p, "hp") <= 0))) {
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
      let a, px, py, dx, dy, dist, warded, chase, sx, sy, order;
      a = self.area;
      {
        const $408 = self.pos;
        const $409 = $u($408);
        px = $409[0];
        py = $409[1];
      }
      { const $410 = $sub(px, mob.x), $411 = $sub(py, mob.y);
        dx = $410;
        dy = $411;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (!$T(mob.aware)) {
        if (((dist <= 2) || ($in([mob.x, mob.y], self.visible) && (dist <= 8) && $gt(random.randint(1, 100), self.skill("Sneak"))))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      warded = $and(a.wards, () => $and(m.san, () => (($412) => {
        let wx, wy;
        for (const $413 of $412) {
          const $414 = $u($413);
          wx = $414[0];
          wy = $414[1];
          if ((($b.abs($sub(mob.x, wx)) + $b.abs($sub(mob.y, wy))) <= 2)) return true;
        }
        return false;
      })(a.wards)));
      if (((mob.flee > 0) || $T(warded))) {
        mob.flee = Math.max(0, (mob.flee - 1));
        for (const $415 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $416 = $u($415);
          sx = $416[0];
          sy = $416[1];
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
      if ($in("bound", m.traits)) {
        if (($T(m.ranged) && (dist <= 6) && (random.random() < 0.5) && $T(self.line_clear(a, mob.x, mob.y, px, py)))) {
          self.monster_ranged(mob);
          return true;
        }
        return false;
      }
      if (($T(m.ranged) && ((dx === 0) || (dy === 0)) && (dist <= 6) && $T(self.line_clear(a, mob.x, mob.y, px, py)) && (random.random() < 0.4))) {
        self.monster_ranged(mob);
        return true;
      }
      if (($in("human", m.traits) && (mob.hp < Math.floor(mob.maxhp / 3)) && !$T(mob.boss) && (random.random() < 0.3))) {
        mob.flee = 6;
        self.say($fmt1("%s turns to run!", cap(self.the(mob))), "info");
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
      for (const $417 of $slice(order, null, 2)) {
        const $418 = $u($417);
        sx = $418[0];
        sy = $418[1];
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          break;
        }
      }
      return false;
    },
    listen: function () {
      const self = this;
      let px, py, m;
      {
        const $419 = self.pos;
        const $420 = $u($419);
        px = $420[0];
        py = $420[1];
      }
      for (const $421 of self.area.mobs) {
        m = $421;
        if (($T(m.hostile) && !$T(m.heard) && !$in([m.x, m.y], self.visible) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 9))) {
          m.heard = true;
          if ($T($K(self.check, self, ["Listen"], {quiet: true}))) {
            self.say($fmt("You hear something %s, %s.", [((!$T(m.kind) || !$in("fast", $get(MONSTERS, m.kind).traits)) ? "shuffling" : "skittering"), where([px, py], [m.x, m.y])]), "bad");
          }
        }
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, px, py, day, dist, kinds, _, x, y;
      a = self.area;
      {
        const $423 = self.pos;
        const $424 = $u($423);
        px = $424[0];
        py = $424[1];
      }
      a.mobs = (($425) => {
        const $r = [];
        let m;
        for (const $426 of $425) {
          m = $426;
          if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 26)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if (((self.phase() !== "night") || (random.random() > 0.04))) {
        return null;
      }
      if (($b.sum((($427) => {
        const $r = [];
        let m;
        for (const $428 of $427) {
          m = $428;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (3 + Math.floor($get(self.clock(), 0) / 3)))) {
        return null;
      }
      day = $get(self.clock(), 0);
      dist = district(px, py);
      kinds = ["dog", "thug"];
      if ((day >= 3)) {
        kinds = $iadd(kinds, ["cultist"]);
      }
      if (((day >= 4) && (dist === "French Hill" || dist === "Easttown"))) {
        kinds = $iadd(kinds, ["ghoul", "ghoul"]);
      }
      if ((day >= 6)) {
        kinds = $iadd(kinds, ["cultist", ($in("Rivertown", dist) ? "deepone" : "ghoul")]);
      }
      if ((day >= 8)) {
        kinds = $iadd(kinds, ["byakhee"]);
      }
      for (let $429 = 0, $429e = 20; $429 < $429e; $429 += 1) {
        _ = $429;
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
    harm: function (mob, dmg, how) {
      const self = this;
      let m;
      m = $get(MONSTERS, mob.kind);
      if (($in("magic_only", m.traits) && (how !== "magic"))) {
        return 0;
      }
      if (($in("half_firearms", m.traits) && (how === "firearm" || how === "impale") && $T(self.weapon().ammo))) {
        dmg = Math.floor((dmg + 1) / 2);
      }
      if ((how !== "magic")) {
        dmg = $sub(dmg, m.armour);
      }
      return $max2(0, dmg);
    },
    attack: function (mob) {
      const self = this;
      let p, w, name, r, chance, ok, dmg;
      p = self.p;
      w = self.weapon();
      if ($T(w.ammo)) {
        if (($get(p, "loaded").get($get(p, "weapon"), 0) > 0)) {
          self.shoot(mob, 1);
          return null;
        }
        self.say("Click. Empty.", "bad");
        if ($T($K(self.reload, self, [], {free: true}))) {
          return null;
        }
        w = $get(WEAPONS, "Fists");
      }
      self.attacked = true;
      name = (!(($attr(w, "skill") === "Fist/Punch")) ? $get(p, "weapon") : "fists");
      r = random.randint(1, 100);
      chance = self.skill($attr(w, "skill"));
      ok = $le(r, chance);
      self.say($fmt("[%s %d%%: %d, %s]", [$attr(w, "skill"), chance, r, ($T(ok) ? "hit" : "miss")]), "roll");
      if (!$T(ok)) {
        self.say($fmt1("You swing at %s and miss.", self.the(mob)), "info");
        self.sound.play("miss");
        return null;
      }
      if (!$in($attr(w, "skill"), $get(p, "checks"))) {
        $n.append($get(p, "checks"), $attr(w, "skill"));
      }
      dmg = $add(roll(w.dmg), roll(self.db()));
      if (($T(w.impale) && (r <= Math.floor(chance / 5)))) {
        dmg = $iadd(dmg, roll(w.dmg));
        self.say("An impale!", "good");
      }
      dmg = self.harm(mob, $max2(0, dmg), ($T(w.impale) ? "impale" : "melee"));
      self.wound(mob, dmg, $fmt("You hit %s with your %s", [self.the(mob), ((name === "fists") ? $n.lower(name) : name)]));
      return null;
    },
    wound: function (mob, dmg, text) {
      const self = this;
      if ((dmg <= 0)) {
        self.say((text + ", to no effect!"), "bad");
        self.sound.play("miss");
        return null;
      }
      mob.hp = $sub(mob.hp, dmg);
      mob.aware = true;
      self.flash(mob.x, mob.y);
      if ((mob.hp <= 0)) {
        self.say($add(text, $fmt1(". (%d)", dmg)), "good");
        self.kill(mob);
      } else {
        self.say($add(text, $fmt1(". (%d)", dmg)), "good");
        self.sound.play("hit");
      }
      return null;
    },
    tally: function (key, n = 1) {
      const self = this;
      let t;
      t = self.tallies;
      $set(t, key, $add(t.get(key, 0), n));
      return null;
    },
    kill: function (mob) {
      const self = this;
      let a, m, human, gain;
      self.tally("kills");
      a = self.area;
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      m = $get(MONSTERS, mob.kind);
      human = $in("human", m.traits);
      self.say($fmt("%s %s.", [cap(self.the(mob)), ($T(human) ? "falls, and is still" : ($in(mob.kind, ["zombie", "dweller"]) ? "is destroyed" : "dies"))]), "good");
      self.sound.play("kill");
      if ($T($getattr(mob, "leaf", null))) {
        $set(a.items, [mob.x, mob.y], "leaf");
        self.say("Something falls from it: a leaf of old parchment.", "gold");
      }
      if ($T(mob.leader)) {
        self.flags.add("leader_dead");
        self.say("The master of the Pale Lantern is dead.", "quest");
      }
      if (($T(mob.boss) && $T(m.san))) {
        gain = roll("1d6");
        self.gain_san(gain, $fmt("for %s %s", [($T(human) ? "stopping" : "destroying"), self.the(mob)]));
      } else if (($T(human) && (mob.kind !== "madman"))) {
        self.san_check("0", "1", "killing a man");
      }
      return null;
    },
    monster_attack: function (mob) {
      const self = this;
      let p, m, name, dmg;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      name = cap(self.the(mob));
      if ($gt(random.randint(1, 100), m.atk)) {
        self.say($fmt1("%s attacks and misses.", name), "info");
        return null;
      }
      if ((!$T(self.attacked) && !$T(self.dodged))) {
        self.dodged = true;
        if ($T(self.check("Dodge"))) {
          self.say($fmt1("%s lunges; you dodge aside.", name), "good");
          self.sound.play("miss");
          return null;
        }
      }
      dmg = $max2(1, roll(m.dmg));
      self.hurt(dmg, $fmt1("%s hits you", name));
      if (($in("grab", m.traits) && ($get(p, "hp") > 0))) {
        $set(p, "held", 1);
        $set(p, "held_by", true);
        self.say("It seizes you, and its claws tickle horribly!", "bad");
      }
      return null;
    },
    hurt: function (dmg, text) {
      const self = this;
      let p;
      p = self.p;
      { const $431 = p, $432 = "hp"; $set($431, $432, $sub($get($431, $432), dmg)); }
      self.say($fmt("%s! (%d)", [text, dmg]), "bad");
      self.flash(...self.pos);
      self.sound.play("hurt");
      if ((self.rite != null)) {
        $set(self.rite, "hit", true);
      }
      if ((($get(p, "hp") > 0) && (dmg >= Math.floor((self.max_hp() + 1) / 2)))) {
        self.say("A major wound.", "bad");
        if (!($T(self.char_roll("CON")))) {
          $set(p, "held", 1);
          $set(p, "held_by", false);
          self.say("You are knocked to the ground.", "bad");
        }
      }
      return null;
    },
    monster_ranged: function (mob) {
      const self = this;
      let m, chance, dmg, what, name;
      m = $get(MONSTERS, mob.kind);
      {
        const $433 = m.ranged;
        const $434 = $u($433);
        chance = $434[0];
        dmg = $434[1];
      }
      what = $d(["cultist", "fires a revolver", "master", "points and speaks a word", "migo", "aims a humming tube", "witch", "spits a curse", "dweller", "lashes out with something like light"]).get(mob.kind, "shoots");
      name = cap(self.the(mob));
      self.sound.play(((mob.kind === "cultist") ? "shot" : "spell"));
      self.fly(self.line_path([mob.x, mob.y], $b.tuple(self.pos)), ((mob.kind === "cultist") ? "bullet" : "bolt"));
      if ($gt(random.randint(1, 100), chance)) {
        self.say($fmt("%s %s at you, and misses.", [name, what]), "info");
        return null;
      }
      self.hurt(roll(dmg), $fmt("%s %s at you", [name, what]));
      return null;
    },
    collapse: function () {
      const self = this;
      let p;
      p = self.p;
      self.rite = null;
      self.walking = null;
      if (($get(p, "hp") <= -2)) {
        self.investigator_lost("dead");
        return null;
      }
      self.say("You fall, and the world goes dark...", "bad");
      self.sound.play("death");
      if (((self.area.kind === "dungeon") && !($T($K(self.char_roll, self, ["POW", 5], {label: "Luck"}))))) {
        self.investigator_lost("dead");
        return null;
      }
      self.wake_in_hospital();
      return null;
    },
    wake_in_hospital: function (days = 1) {
      const self = this;
      let p, bill, hours, paid, area, bed;
      p = self.p;
      self.tally("hospital");
      bill = 10;
      self.cache = (($436) => {
        const $r = new $D();
        let k, v;
        for (const $437 of $436) {
          const $438 = $u($437);
          k = $438[0];
          v = $438[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      hours = ($modn((($mul(24, days) + 8) - self.now().hour), 24) || 24);
      $K(self.pass_time, self, [($mul(hours, 60) + ((days - 1) * DAY))], {quiet: true});
      if (($in("won", self.flags) || (self.turn >= DEADLINE))) {
        return null;
      }
      $set(p, "hp", $max2(1, $min2(self.max_hp(), (1 + roll("1d3")))));
      $set(p, "held", 0);
      paid = $min2(bill, $get(p, "cash"));
      { const $440 = p, $441 = "cash"; $set($440, $441, $sub($get($440, $441), paid)); }
      $set(p, "savings", Math.max(0, ($get(p, "savings") - (bill - paid))));
      area = self.get_area(["bld", "hospital"]);
      self.city_pos = $b.list(self.door_of("hospital"));
      bed = (() => {
        let y, x;
        for (let $443 = 0, $443e = area.h; $443 < $443e; $443 += 1) {
          y = $443;
          for (let $444 = 0, $444e = area.w; $444 < $444e; $444 += 1) {
            x = $444;
            if (!((($get($get(area.grid, y), x) === "bed") && $in($get($get(area.grid, (y + 1)), x), INSIDE_FLOOR)))) continue;
            return [x, (y + 1)];
          }
        }
        return $stop();
      })();
      { const $445 = area, $446 = $b.list(bed);
        self.area = $445;
        self.pos = $446;
      }
      self.say($fmt("You wake in St. Mary's Hospital, %s. Someone found you and brought you in. The bill is $%d.", [self.date_text(), bill]), "quest");
      self.layout();
      self.save();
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
      if (!$T(w.ammo)) {
        guns = (($447) => {
          const $r = [];
          let g;
          for (const $448 of $447) {
            g = $448;
            if (!($T($get(WEAPONS, g).ammo))) continue;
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
      if (!$T(w.ammo)) {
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
      } else {
        self.cast_at($get(what, 1), dx, dy);
      }
      return null;
    },
    target_in_line: function (dx, dy, reach) {
      const self = this;
      let a, x, y, path, _, mob;
      a = self.area;
      {
        const $449 = self.pos;
        const $450 = $u($449);
        x = $450[0];
        y = $450[1];
      }
      path = [];
      for (let $451 = 0, $451e = reach; $451 < $451e; $451 += 1) {
        _ = $451;
        { const $452 = $add(x, dx), $453 = $add(y, dy);
          x = $452;
          y = $453;
        }
        if ((!($T(a.inside(x, y))) || $in($get($get(a.grid, y), x), a.opaque) || (!$in($get($get(a.grid, y), x), WALKABLE) && !$in($get($get(a.grid, y), x), WATER) && !$in($get($get(a.grid, y), x), ["counter", "table", "pew", "coffin", "crate", "grave", "grave2"])))) {
          break;
        }
        $n.append(path, [x, y]);
        mob = a.mob_at(x, y);
        if ($T(mob)) {
          return [mob, path];
        }
      }
      return [null, path];
    },
    fire: function (dx, dy) {
      const self = this;
      let w, mob, path, dist;
      w = self.weapon();
      {
        const $454 = self.target_in_line(dx, dy, w.range);
        const $455 = $u($454);
        mob = $455[0];
        path = $455[1];
      }
      if ((mob == null)) {
        { const $456 = $get(self.p, "loaded"), $457 = $get(self.p, "weapon"); $set($456, $457, ($get($456, $457) - 1)); }
        self.say("You fire, and hit nothing.", "info");
        self.sound.play("shot");
        self.noise();
        self.fly(path, "bullet");
        self.end_turn();
        return null;
      }
      dist = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      self.fly(path, "bullet");
      self.shoot(mob, dist);
      self.end_turn();
      return null;
    },
    shoot: function (mob, dist) {
      const self = this;
      let p, w, r, chance, ok, dice, dmg;
      p = self.p;
      w = self.weapon();
      self.attacked = true;
      self.tally("shots");
      { const $458 = $get(p, "loaded"), $459 = $get(p, "weapon"); $set($458, $459, ($get($458, $459) - 1)); }
      self.sound.play("shot");
      self.noise();
      if (!$T(mob.hostile)) {
        self.say("You hold your fire: that's a person.", "info");
        { const $460 = $get(p, "loaded"), $461 = $get(p, "weapon"); $set($460, $461, ($get($460, $461) + 1)); }
        return null;
      }
      r = random.randint(1, 100);
      chance = (self.skill($attr(w, "skill")) + ((dist <= 1) ? 20 : 0));
      if ((r >= 99)) {
        self.say($fmt("[%s %d%%: %d, a fumble] The gun jams; you clear it.", [$attr(w, "skill"), chance, r]), "bad");
        return null;
      }
      ok = (r <= chance);
      self.say($fmt("[%s %d%%: %d, %s]", [$attr(w, "skill"), Math.min(99, chance), r, ($T(ok) ? "hit" : "miss")]), "roll");
      if (!$T(ok)) {
        self.say($fmt1("You fire at %s and miss.", self.the(mob)), "info");
        return null;
      }
      if (!$in($attr(w, "skill"), $get(p, "checks"))) {
        $n.append($get(p, "checks"), $attr(w, "skill"));
      }
      dice = w.dmg;
      if (($attr(w, "skill") === "Shotgun")) {
        dice = ((dist <= 2) ? "4d6" : ((dist <= 4) ? "2d6" : "1d6"));
      }
      dmg = roll(dice);
      if (($T(w.impale) && (r <= Math.floor(chance / 5)))) {
        dmg = $iadd(dmg, roll(dice));
        self.say("An impale!", "good");
      }
      dmg = self.harm(mob, dmg, ($T(w.impale) ? "impale" : "firearm"));
      self.wound(mob, dmg, $fmt1("You shoot %s", self.the(mob)));
      return null;
    },
    noise: function () {
      const self = this;
      let a, px, py, m, fine;
      a = self.area;
      {
        const $462 = self.pos;
        const $463 = $u($462);
        px = $463[0];
        py = $463[1];
      }
      for (const $464 of a.mobs) {
        m = $464;
        if (($T(m.hostile) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 14))) {
          m.aware = true;
        }
      }
      if (((a.kind !== "dungeon") && (self.phase() !== "night") && !((($465) => {
        let m;
        for (const $466 of $465) {
          m = $466;
          if (!$in([m.x, m.y], self.visible)) continue;
          if ($T(m.hostile)) return true;
        }
        return false;
      })(a.mobs)) && !($T($K(self.char_roll, self, ["POW", 5], {label: "Luck"}))))) {
        fine = 5;
        $set(self.p, "cash", Math.max(0, ($get(self.p, "cash") - fine)));
        self.say($fmt1("A police whistle! An officer fines you $%d for discharging a firearm within the town limits.", fine), "bad");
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
    horrors: function () {
      const self = this;
      let a, m, mon, first;
      a = self.area;
      for (const $468 of a.mobs) {
        m = $468;
        if ((!$T(m.hostile) || !$in([m.x, m.y], self.visible))) {
          continue;
        }
        mon = $get(MONSTERS, m.kind);
        if ((!$T(mon.san) || $in(m.kind, a.san_seen))) {
          continue;
        }
        a.san_seen.add(m.kind);
        first = !$in(("seen:" + m.kind), self.flags);
        if ($T(first)) {
          self.tally("horrors");
        }
        self.flags.add(("seen:" + m.kind));
        self.say($fmt("You see %s%s.", [($T(m.boss) ? "it: " : ""), ($T(m.boss) ? self.the(m) : ("a " + m.name))]), ($T(first) ? "bad" : "info"));
        if ((($T(first) && $T(mon.hint) && (($get($get(self.p, "skills"), "Cthulhu Mythos") > 0) && $T($K(self.check, self, ["Cthulhu Mythos"], {quiet: true})))) || ((m.kind === "dweller") && $T(first)))) {
          self.say($fmt1("You know it: %s.", mon.hint), "mad");
        }
        $K(self.san_check, self, [...mon.san], {what: m.name});
        if (($get(self.p, "san") <= 0)) {
          return null;
        }
      }
      return null;
    },
    san_check: $f(function (made, missed, what = "") {
      const self = this;
      let p, r, ok, n;
      p = self.p;
      r = random.randint(1, 100);
      ok = $le(r, $get(p, "san"));
      self.say($fmt("[Sanity %d: %d, %s]", [$get(p, "san"), r, ($T(ok) ? "made" : "missed")]), "roll");
      n = roll(($T(ok) ? made : missed));
      if ((n > 0)) {
        self.lose_san(n, what);
      } else if ($T(ok)) {
        self.say("You keep your head.", "info");
      }
      return null;
    }, ["made", "missed", "what"]),
    lose_san: function (n, what = "") {
      const self = this;
      let p, before, hour;
      p = self.p;
      before = $get(p, "san");
      { const $471 = p, $472 = "san"; $set($471, $472, $sub($get($471, $472), n)); }
      $set(p, "sanlog", (($473) => {
        const $r = [];
        let e;
        for (const $474 of $473) {
          e = $474;
          if (!(($sub(self.turn, $get(e, 0)) < 60))) continue;
          $r.push(e);
        }
        return $r;
      })($get(p, "sanlog")));
      $n.append($get(p, "sanlog"), [self.turn, n, before]);
      self.tally("san_lost", n);
      self.say($fmt("You lose %d Sanity%s.", [n, ($T(what) ? $fmt1(" (%s)", what) : "")]), "mad");
      self.sound.play("horror");
      if (($get(p, "san") <= 0)) {
        $set(p, "san", 0);
        self.investigator_lost("mad");
        return null;
      }
      if (((n >= 5) && !($T($get(p, "insane"))))) {
        self.say("Too much at once.", "mad");
        if ($T($K(self.char_roll, self, ["INT", 5], {label: "Idea"}))) {
          self.go_insane();
        }
      }
      hour = $get(p, "sanlog");
      if ((!($T($get(p, "disorder"))) && ($b.sum((($476) => {
        const $r = [];
        let e;
        for (const $477 of $476) {
          e = $477;
          $r.push($get(e, 1));
        }
        return $r;
      })(hour)) >= Math.max(1, Math.floor($get($get(hour, 0), 2) / 5))))) {
        $set(p, "disorder", random.choice(["nyctophobia", "paranoia", "tremors", "nightmares"]));
        self.say($fmt1("Something gives way inside you: %s. Only treatment at the Sanitarium will mend it.", $get($d(["nyctophobia", "a terror of the dark", "paranoia", "you trust no one now", "tremors", "your hands will not stop shaking", "nightmares", "you will dream of this, every night"]), $get(p, "disorder"))), "mad");
      }
      return null;
    },
    gain_san: function (n, why = "") {
      const self = this;
      let p, old;
      p = self.p;
      old = $get(p, "san");
      $set(p, "san", $min2(self.max_san(), $add($get(p, "san"), n)));
      if ($gt($get(p, "san"), old)) {
        self.say($fmt("You regain %d Sanity%s.", [$sub($get(p, "san"), old), ($T(why) ? (" " + why) : "")]), "good");
      }
      return null;
    },
    go_insane: function () {
      const self = this;
      let kind, turns;
      kind = random.choice(["faint", "panic", "babble", "hallucinate"]);
      turns = $get($d(["faint", roll("1d6+2"), "panic", roll("1d6+3"), "babble", $mul(roll("1d10"), 10), "hallucinate", $mul(roll("1d10"), 10)]), kind);
      $set(self.p, "insane", $d(["kind", kind, "turns", turns]));
      self.tally("insanity");
      self.say($get($d(["faint", "You faint dead away.", "panic", "Panic! You must get away!", "babble", "You are babbling. You can't stop. Nobody can understand you.", "hallucinate", "The faces around you are changing. Aren't they?"]), kind), "mad");
      if ((kind === "faint")) {
        self.walking = null;
        self.busy = true;
        self.shell.after(300, $attr(self, "faint_step"), turns);
      }
      return null;
    },
    faint_step: function (n) {
      const self = this;
      if ((($get(self.p, "hp") <= 0) || $T(self.overlay))) {
        self.busy = false;
        return null;
      }
      if ((n <= 0)) {
        self.busy = false;
        self.end_insanity();
        self.render();
        return null;
      }
      self.busy = false;
      self.end_turn();
      if ((($get(self.p, "hp") > 0) && !$T(self.overlay))) {
        self.busy = true;
        self.shell.after(250, $attr(self, "faint_step"), (n - 1));
      }
      return null;
    },
    end_insanity: function () {
      const self = this;
      let ins;
      ins = $get(self.p, "insane");
      $set(self.p, "insane", null);
      if ($T(ins)) {
        self.say($get($d(["faint", "You come to.", "panic", "The panic ebbs. You can think again.", "babble", "You can make words again.", "hallucinate", "The faces settle back into faces."]), $get(ins, "kind")), "good");
      }
      return null;
    },
    investigator_lost: function (why) {
      const self = this;
      let p, d, days, text;
      p = self.p;
      self.busy = false;
      self.rite = null;
      self.menu = null;
      self.end_talk();
      self.walking = null;
      self.lost_count = (self.lost_count + 1);
      d = self.now().day;
      $n.append(self.fallen, $d(["name", $get(p, "name"), "occ", $get(p, "occ"), "why", why, "date", $fmt("%s the %d%s", [self.now().strftime("%A"), d, ((($478) => (10 <= $478) && ($478 <= 20))($mod(d, 100)) ? "th" : $d([1, "st", 2, "nd", 3, "rd"]).get($mod(d, 10), "th"))])]));
      self.sound.play("death");
      if ((why === "dead")) {
        text = $fmt1("%s IS DEAD.\n\nThe Advertiser will call it an accident. Dr. Armitage\nwill know better.", $get(p, "name"));
      } else {
        text = $fmt("%s IS INSANE.\n\nThe Arkham Sanitarium has a quiet room for\nthose who have seen too much. %s will not\nleave it.", [$get(p, "name"), $get(p, "name")]);
      }
      days = Math.max(0, Math.floor((DEADLINE - self.turn) / DAY));
      self.overlay = "lost";
      self.overlay_text = $add(text, $fmt1("\n\nBut the case is not over. A friend takes up\nthe notes, the journal and the clues.\n%d days remain before Hallowe'en.\n\nPress any key to create the next investigator.", days));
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
      self.ask_investigator($attr(self, "successor_go"), "The next investigator");
      return null;
    },
    successor_go: function (who) {
      const self = this;
      let area, lid;
      if ((who == null)) {
        who = ["Investigator", "Private Investigator", (($479) => {
          const $r = new $D();
          let c;
          for (const $480 of $479) {
            c = $480;
            $r.set(c, roll($get(CHAR_DICE, c)));
          }
          return $r;
        })(CHARS)];
      }
      self.p = self.make_investigator(...who);
      if ($T(self.leaves)) {
        self.say($fmt("The police found %s among your predecessor's things, and took %s to Dr. Armitage.", [$n.join(" and ", (($481) => {
          const $r = [];
          let lid;
          for (const $482 of $481) {
            lid = $482;
            $r.push($get($get(self.world, "leaves"), lid));
          }
          return $r;
        })(self.leaves)), (($b.len(self.leaves) > 1) ? "them" : "it")]), "quest");
        for (const $483 of self.leaves) {
          lid = $483;
          $n.append(self.returned, lid);
          self.flags.add(("back:" + lid));
        }
        self.leaves = [];
        $K(self.armitage_teaches, self, [], {quiet: true});
      }
      self.cache = $d([]);
      self.surface = null;
      self.reset_view();
      $K(self.pass_time, self, [(((24 + 8) - self.now().hour) * 60)], {quiet: true});
      area = self.get_area(["bld", "boarding"]);
      { const $486 = area, $487 = $b.list(self.bed_spot(area));
        self.area = $486;
        self.pos = $487;
      }
      self.city_pos = $b.list(self.door_of("boarding"));
      self.say($fmt("%s, %s, takes the room on French Hill and the dead investigator's notes. %s.", [$get(self.p, "name"), $n.lower($get(self.p, "occ")), self.date_text()]), "quest");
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
      self.end_talk();
      self.overlay = "doom";
      { const $488 = self.end_pages(false), $489 = 0;
        self.pages = $488;
        self.page = $489;
      }
      self.overlay_text = $get(self.pages, 0);
      self.sound.play("horror");
      self.render();
      return null;
    },
    show_won: function () {
      const self = this;
      self.overlay = "won";
      self.pages = $add([$fmt("THE DOOR IS CLOSED.\n\nThe Rite of Dismissal echoes under the island,\nand the Dweller Between goes back to where\nit belongs. The lantern goes out.\n\nArkham wakes on the 1st of November to rain,\nand never knows.\n\n%s, %s,\nwith %d Sanity left%s.\n\n(Return, or a tap: the morning paper.)", [$get(self.p, "name"), $n.lower($get(self.p, "occ")), $get(self.p, "san"), (!$T(self.lost_count) ? "" : $fmt(" (%d investigator%s lost)", [self.lost_count, ((self.lost_count > 1) ? "s" : "")]))])], self.end_pages(true));
      self.page = 0;
      self.overlay_text = $get(self.pages, 0);
      self.render();
      return null;
    },
    choose_spell: function () {
      const self = this;
      let sp;
      if (!($T(self.ready()))) {
        return null;
      }
      sp = $get(self.p, "spells");
      if (!$T(sp)) {
        self.say("You know no spells. Dr. Armitage may teach you; some books might.", "info");
        return null;
      }
      self.open_menu($fmt1("Cast which spell? (MP %d)", $get(self.p, "mp")), (($490) => {
        const $r = [];
        let n;
        for (const $491 of $490) {
          n = $491;
          $r.push([$fmt("%s (%d MP, %s): %s", [n, $get($get(SPELLS, n), "mp"), $fmt1("%s Sanity", $get($get(SPELLS, n), "san")), $get($get(SPELLS, n), "desc")]), (($n) => ((n = $n) => self.cast(n)))(n)]);
        }
        return $r;
      })(sp));
      return null;
    },
    cast: function (name) {
      const self = this;
      let s, p;
      s = $get(SPELLS, name);
      p = self.p;
      if ($lt($get(p, "mp"), $get(s, "mp"))) {
        self.say($fmt("You haven't the strength: %s needs %d magic points.", [name, $get(s, "mp")]), "bad");
        return null;
      }
      if ((name === "Rite of Dismissal")) {
        self.begin_rite();
        return null;
      }
      if ($T($get(s, "aim"))) {
        self.aim = ["spell", name];
        self.say($fmt1("Cast %s which way?", name), "info");
        return null;
      }
      self.tally("spells");
      { const $492 = p, $493 = "mp"; $set($492, $493, $sub($get($492, $493), $get(s, "mp"))); }
      self.lose_san(roll($get(s, "san")), name);
      if (($get(p, "san") <= 0)) {
        return null;
      }
      if ((name === "Elder Sign")) {
        self.area.wards.add($b.tuple(self.pos));
        $set(self.area.items, $b.tuple(self.pos), "ward");
        self.say("You trace the Elder Sign; it glows, and holds.", "good");
        self.sound.play("spell");
      }
      self.end_turn();
      return null;
    },
    cast_at: function (name, dx, dy) {
      const self = this;
      let p, s, mob, path, pow_, chance, r;
      p = self.p;
      s = $get(SPELLS, name);
      self.tally("spells");
      {
        const $494 = self.target_in_line(dx, dy, 8);
        const $495 = $u($494);
        mob = $495[0];
        path = $495[1];
      }
      { const $496 = p, $497 = "mp"; $set($496, $497, $sub($get($496, $497), $get(s, "mp"))); }
      self.sound.play("spell");
      self.fly(path, "bolt");
      self.lose_san(roll($get(s, "san")), name);
      if (($get(p, "san") <= 0)) {
        return null;
      }
      if ((mob == null)) {
        self.say("The spell goes nowhere.", "info");
      } else if ((name === "Shrivelling")) {
        self.attacked = true;
        mob.aware = true;
        if ($T(mob.hostile)) {
          self.wound(mob, self.harm(mob, roll("2d6"), "magic"), $fmt1("%s shrivels and blackens", cap(self.the(mob))));
        } else {
          self.say("You can't bring yourself to do that to a person.", "info");
        }
      } else if ((name === "Dominate")) {
        pow_ = ($T(mob.kind) ? $get(MONSTERS, mob.kind).pow : 10);
        chance = resistance($get($get(p, "chars"), "POW"), pow_);
        r = random.randint(1, 100);
        self.say($fmt("[POW %d against %d: %d%%: %d]", [$get($get(p, "chars"), "POW"), pow_, chance, r]), "roll");
        if (($le(r, chance) && (mob.kind !== "dweller"))) {
          mob.dominated = 20;
          self.say($fmt1("%s is yours, for now.", cap(self.the(mob))), "good");
        } else {
          self.say($fmt1("%s resists your will.", cap(self.the(mob))), "bad");
        }
      }
      self.end_turn();
      return null;
    },
    begin_rite: function () {
      const self = this;
      let a, x, y;
      a = self.area;
      {
        const $498 = self.pos;
        const $499 = $u($498);
        x = $499[0];
        y = $499[1];
      }
      if (!(((a.kind === "dungeon") && $T($getattr(a, "circle", null)) && (($500) => {
        let dx, dy;
        for (const $501 of $500) {
          const $502 = $u($501);
          dx = $502[0];
          dy = $502[1];
          if ($in([$add(x, dx), $add(y, dy)], a.circle)) return true;
        }
        return false;
      })($add(DIRS, [[0, 0]]))))) {
        self.say("The Rite must be spoken in the stone circle below the island, or at its threshold.", "info");
        return null;
      }
      if (!((($503) => {
        let m;
        for (const $504 of $503) {
          m = $504;
          if ((m.kind === "dweller")) return true;
        }
        return false;
      })(a.mobs))) {
        self.say("There is nothing here to dismiss.", "info");
        return null;
      }
      { const $505 = self.p, $506 = "mp"; $set($505, $506, $sub($get($505, $506), $get($get(SPELLS, "Rite of Dismissal"), "mp"))); }
      self.say("You begin the Rite of Dismissal: Ashcroft's four leaves, in four tongues...", "quest");
      self.rite = $d(["step", 0, "hit", false]);
      self.busy = true;
      self.walking = null;
      self.shell.after(500, $attr(self, "rite_step"));
      return null;
    },
    rite_step: function () {
      const self = this;
      let r, a, m;
      r = self.rite;
      if ((r == null)) {
        self.busy = false;
        return null;
      }
      self.sound.play("chant");
      self.busy = false;
      self.end_turn();
      if (((self.rite == null) || $T(self.overlay))) {
        self.busy = false;
        return null;
      }
      if ($T($get(r, "hit"))) {
        $set(r, "hit", false);
        self.say("Pain! Do you keep chanting?", "bad");
        if (!($T($K(self.char_roll, self, ["POW", 5], {label: "POW x5"})))) {
          self.say("The words are gone. The Rite is broken. (Cast it again.)", "bad");
          self.rite = null;
          return null;
        }
      }
      { const $508 = r, $509 = "step"; $set($508, $509, ($get($508, $509) + 1)); }
      self.say($get(["The first verse. The air thickens.", "The second verse. The circle burns green.", "The third verse. The Dweller howls."], ($get(r, "step") - 1)), "quest");
      if (($get(r, "step") < 3)) {
        self.busy = true;
        self.shell.after(600, $attr(self, "rite_step"));
        return null;
      }
      self.rite = null;
      self.lose_san(roll($get($get(SPELLS, "Rite of Dismissal"), "san")), "the Rite of Dismissal");
      if (($get(self.p, "san") <= 0)) {
        return null;
      }
      a = self.area;
      for (const $510 of $b.list(a.mobs)) {
        m = $510;
        if ((m.kind === "dweller")) {
          $n.remove(a.mobs, m);
        } else if (($T(m.hostile) && $in("human", $get(MONSTERS, m.kind).traits))) {
          m.flee = 99;
        }
      }
      self.flags.add("won");
      self.say("It goes. It goes back. The door is shut.", "quest");
      self.sound.play("quest");
      self.gain_san(roll("2d10"), "for closing the door");
      self.save();
      self.show_won();
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, n, b, w, wp;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      for (const $511 of ["first aid kit", "laudanum", "whiskey", "elder sign"]) {
        n = $511;
        if ($T($get(p, "items").get(n))) {
          $n.append(items, [$fmt("%s (%d): %s", [cap(n), $get($get(p, "items"), n), $get(ITEMS, n)]), (($n) => ((n = $n) => self.use(n)))(n)]);
        }
      }
      for (const $512 of $get(p, "books")) {
        b = $512;
        $n.append(items, [$fmt("Read %s%s", [b, ($in(b, $get(p, "read")) ? " (again)" : "")]), (($b) => ((b = $b) => self.read(b)))(b)]);
      }
      for (const $513 of $get(p, "weapons")) {
        w = $513;
        if (!$eq(w, $get(p, "weapon"))) {
          wp = $get(WEAPONS, w);
          $n.append(items, [$fmt("Ready %s (%s%s)", [w, wp.dmg, ($T(wp.ammo) ? $fmt1(", %d loaded", $get(p, "loaded").get(w, 0)) : "")]), (($w) => ((w = $w) => self.ready_weapon(w)))(w)]);
        }
      }
      if (!$T(items)) {
        self.say("You have nothing to use.", "info");
        return null;
      }
      self.open_menu("Use what?", items);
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
      let p, ok, skill, heal;
      p = self.p;
      if ((n === "first aid kit")) {
        if ($ge($get(p, "hp"), self.max_hp())) {
          self.say("You aren't hurt.", "info");
          return null;
        }
        { const $514 = $get(p, "items"), $515 = n; $set($514, $515, ($get($514, $515) - 1)); }
        {
          const $516 = self.best_check(["First Aid", "Medicine"]);
          const $517 = $u($516);
          ok = $517[0];
          skill = $517[1];
        }
        if ($T(ok)) {
          heal = (roll("1d3") + ((skill === "Medicine") ? 1 : 0));
          $set(p, "hp", $min2(self.max_hp(), ($get(p, "hp") + heal)));
          self.say($fmt1("You bind your wounds. (+%d)", heal), "good");
        } else {
          self.say("You fumble with the bandages; little good comes of it.", "info");
        }
      } else if ((n === "laudanum" || n === "whiskey")) {
        { const $518 = $get(p, "items"), $519 = n; $set($518, $519, ($get($518, $519) - 1)); }
        self.say($fmt1("You take a %s.", ((n === "laudanum") ? "few drops" : "long pull")), "info");
        if ($T($get(p, "insane"))) {
          self.end_insanity();
        }
        if (!$in($fmt1("calm:%d", $get(self.clock(), 0)), self.flags)) {
          self.flags.add($fmt1("calm:%d", $get(self.clock(), 0)));
          self.gain_san(1, "as your nerves settle");
        }
        self.sound.play("potion");
      } else if ((n === "elder sign")) {
        if ((self.area.kind !== "dungeon")) {
          self.say("Better kept for the dark places.", "info");
          return null;
        }
        { const $520 = $get(p, "items"), $521 = n; $set($520, $521, ($get($520, $521) - 1)); }
        self.area.wards.add($b.tuple(self.pos));
        $set(self.area.items, $b.tuple(self.pos), "ward");
        self.say("You set down the star-stone. Things of the Mythos will not come near it.", "good");
      }
      if (($get(p, "items").get(n) === 0)) {
        $del($get(p, "items"), n);
      }
      self.end_turn();
      return null;
    },
    read: function (title) {
      const self = this;
      let p, b, again;
      p = self.p;
      b = $get(BOOKS, title);
      if ((self.area.kind === "dungeon")) {
        self.say("Not here. Not in the dark, with them about.", "info");
        return null;
      }
      again = $in(title, $get(p, "read"));
      if (($T(again) && (!$T(b.spell) || $in(b.spell, $get(p, "spells"))))) {
        self.say($fmt1("You have learned all %s has to teach.", title), "info");
        return null;
      }
      self.say($fmt("You read %s for %d hours...", [title, b.hours]), "info");
      $K(self.pass_time, self, [$mul(b.hours, 60)], {quiet: true});
      if (((b.lang === "Latin") && !$T(again) && !($T(self.check("Latin", 10))))) {
        self.say("The Latin defeats you. Perhaps another time.", "bad");
        return null;
      }
      if (!$T(again)) {
        $n.append($get(p, "read"), title);
        self.tally("books");
        self.say(b.desc, "info");
        if ($T(b.occult)) {
          $set($get(p, "skills"), "Occult", $min2(99, $add($get($get(p, "skills"), "Occult"), b.occult)));
          self.say($fmt1("Occult +%d.", b.occult), "good");
        }
        if ($T(b.mythos)) {
          self.gain_mythos(b.mythos);
        }
        if ((b.san !== "0")) {
          self.lose_san(roll(b.san), title);
          if (($get(p, "san") <= 0)) {
            return null;
          }
        }
      }
      if (($T(b.spell) && !$in(b.spell, $get(p, "spells")))) {
        if ($T($K(self.char_roll, self, ["INT", 3], {label: "INT x3"}))) {
          $n.append($get(p, "spells"), b.spell);
          self.say($fmt1("You learn a spell: %s.", b.spell), "quest");
        } else {
          self.say($fmt1("There is a spell in it, %s, but you can't make sense of it yet.", b.spell), "info");
        }
      }
      self.render();
      return null;
    },
    gain_mythos: function (n) {
      const self = this;
      let p;
      p = self.p;
      $set($get(p, "skills"), "Cthulhu Mythos", $min2(99, $add($get($get(p, "skills"), "Cthulhu Mythos"), n)));
      self.tally("mythos", n);
      self.say($fmt("Cthulhu Mythos +%d. Your maximum Sanity falls to %d.", [n, self.max_san()]), "mad");
      $set(p, "san", $min2($get(p, "san"), self.max_san()));
      return null;
    },
    search: function () {
      const self = this;
      let a, px, py, near, traps, cave, found, pos;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $524 = self.pos;
        const $525 = $u($524);
        px = $525[0];
        py = $525[1];
      }
      near = (($526) => {
        const $r = [];
        let x, y;
        for (const $527 of $526) {
          const $528 = $u($527);
          x = $528[0];
          y = $528[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.hidden);
      traps = (($529) => {
        const $r = [];
        let x, y;
        for (const $530 of $529) {
          const $531 = $u($530);
          x = $531[0];
          y = $531[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.traps);
      cave = ((a.kind === "city") && (($b.abs($sub($get(CAVE, 0), px)) + $b.abs($sub($get(CAVE, 1), py))) <= 4) && ($get($get(a.grid, $get(CAVE, 1)), $get(CAVE, 0)) !== "cave") && $in("woods", $get(self.world, "leads")));
      self.say("You search carefully.", "info");
      if (!($T(self.check("Spot Hidden")))) {
        self.say("You find nothing.", "info");
      } else {
        found = false;
        for (const $532 of near) {
          pos = $532;
          $set(a.items, pos, $n.pop(a.hidden, pos));
          found = true;
        }
        for (const $533 of traps) {
          pos = $533;
          a.traps.discard(pos);
          $set(a.items, pos, "trap");
          found = true;
        }
        if ($T(cave)) {
          $set($get(a.grid, $get(CAVE, 1)), $get(CAVE, 0), "cave");
          self.flags.add("found:cave");
          self.learn("woods_known");
          self.say("Behind a screen of brambles: the mouth of a cave.", "gold");
          found = true;
        }
        if (($T(near) || $T(traps))) {
          self.say(($T(near) ? "You find something!" : "You find a hidden trap."), "gold");
        } else if (!$T(found)) {
          self.say("There's nothing here to find.", "info");
        }
      }
      if (!((($534) => {
        let m;
        for (const $535 of $534) {
          m = $535;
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
      let a, p, thing, key, lid, n, kind;
      { const $536 = self.area, $537 = self.p;
        a = $536;
        p = $537;
      }
      thing = a.items.get([x, y]);
      if ((!$T(thing) || (thing === "trap" || thing === "ward"))) {
        return null;
      }
      if ((thing === "bones")) {
        key = $fmt("bones:%s:%d:%d", [a.key, x, y]);
        if ($in(key, self.flags)) {
          return null;
        }
        self.flags.add(key);
        if ($eq($getattr(a, "diary_bones", null), [x, y])) {
          self.say("A man's body, weeks dead, in the rags of a good tweed suit. Professor Ashcroft.", "bad");
          self.san_check("1", "1d6", "Ashcroft's body");
        } else {
          self.say("Human bones, gnawed.", "bad");
          self.san_check("0", "1d3", "gnawed bones");
        }
        return null;
      }
      $del(a.items, [x, y]);
      if ((thing === "leaf")) {
        lid = a.lead;
        $n.append(self.leaves, lid);
        self.flags.add(("leaf:" + lid));
        self.say($fmt1("You take %s: four columns of crabbed writing, still warm. Bring it to Dr. Armitage.", $get($get(self.world, "leaves"), lid)), "quest");
        self.sound.play("quest");
      } else if ((thing === "note")) {
        self.say($getattr(a, "note", "A scrap of paper, illegible."), "talk");
        self.flags.add($fmt("note:%s", [a.key]));
      } else if ((thing === "book")) {
        self.flags.add("diary");
        self.learn("diary");
        self.say($fmt1("Ashcroft's diary. The last entry: 'It is %s. I have seen the face under the hood. God help Arkham.'", $get($get($get(self.world, "people"), $get(self.world, "leader")), "name")), "quest");
        self.sound.play("gold");
      } else if ((thing === "cash")) {
        n = roll("1d10+2");
        { const $538 = p, $539 = "cash"; $set($538, $539, $iadd($get($538, $539), n)); }
        self.say($fmt1("You find $%d.", n), "gold");
        self.sound.play("gold");
      } else if ((thing === "ammo")) {
        kind = random.choice($b.list(AMMO));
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
    touch: function (t, x, y) {
      const self = this;
      let a;
      a = self.area;
      if (((t === "shelf") && (a.kind === "inside") && $in($get($get(SITES, a.site), 1), RESEARCH_WHERE))) {
        self.research_menu();
      } else if ((t === "shelf")) {
        self.say($fmt1("Shelves of %s.", $d(["bookshop", "old books, dusty", "drugstore", "bottles and tins", "hardware", "tools and rope", "science", "glassware", "arts", "lecture notes"]).get(($T(a.site) ? $get($get(SITES, a.site), 1) : ""), "this and that")), "info");
      } else if (((t === "case") && (a.site === "library"))) {
        self.necronomicon();
      } else if ((t === "case")) {
        self.say(random.choice(["A Ponape figurine: a squat thing with a face of tentacles.", "A tiara of strange gold, from Innsmouth, 1873.", "Arrowheads from Meadow Hill.", "A stone with a five-pointed star cut in it.", "A mummified hand, labelled 'Witch of Salem (?)'."]), "info");
      } else if ((t === "bed")) {
        self.bed_menu();
      } else if ((t === "altar")) {
        self.say("The altar. Candles and a brass cross.", "info");
      } else if ((t === "coffin" || t === "crate")) {
        self.open_loot(x, y);
      } else if ((t === "gate")) {
        self.gate(x, y);
      } else if ((t === "stone")) {
        self.say("A standing stone, older than Arkham, cold as winter. Its carvings move when you aren't looking.", "info");
      } else if ((t === "statue")) {
        self.say($fmt1("A statue: %s.", a.labels.get([x, y], "someone important")), "info");
      } else if ((t === "grave" || t === "grave2")) {
        self.say($fmt("A grave: %s %s, %d-%d.", [random.choice($add(MALE, FEMALE)), random.choice(SURNAMES), random.randint(1690, 1860), random.randint(1700, 1900)]), "info");
      } else if ($n.startswith(t, "house")) {
        self.say("A private house. The curtains are drawn.", "info");
      } else {
        self.bump();
      }
      return null;
    },
    open_loot: function (x, y) {
      const self = this;
      let a, what, r;
      a = self.area;
      if (!$in([x, y], a.loot)) {
        self.bump();
        return null;
      }
      a.loot.discard([x, y]);
      $set($get(a.grid, y), x, "rubble");
      self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(a.key, 1), $get(a.key, 2), x, y]));
      what = ($in(a.skin.get("dwall"), ["dwall_crypt", "dwall_vault"]) ? "coffin" : "crate");
      self.say($fmt1("You pry open the %s.", what), "info");
      r = random.random();
      if (((what === "coffin") && (r < 0.3))) {
        self.say("Inside, someone who should be dead, and is not quite.", "bad");
        self.san_check("0", "1d4", "the coffin");
        $n.append(a.mobs, make_monster("zombie", x, y));
        $set($get(a.grid, y), x, "dfloor");
      } else if ((r < 0.55)) {
        self.step_reward(random.choice(["cash", "ammo", "kit"]));
      } else if ((r < 0.7)) {
        self.say("Bones, and nothing else.", "info");
      } else {
        self.say("Empty.", "info");
      }
      self.end_turn();
      return null;
    },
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
      let a;
      a = self.area;
      self.open_menu("An iron gate, locked. Beyond it, the end of this place.", [[$fmt1("Pick the lock (Locksmith %d%%)", self.skill("Locksmith")), (() => self.try_gate(x, y, "pick"))], [$fmt1("Force it (STR x5: %d%%)", Math.min(99, ($mul($get($get(self.p, "chars"), "STR"), 5) + ($in("Crowbar", $get(self.p, "weapons")) ? 20 : 0)))), (() => self.try_gate(x, y, "force"))], ["Leave it", (() => null)]]);
      return null;
    },
    try_gate: function (x, y, how) {
      const self = this;
      let a, ok, m;
      a = self.area;
      if ((how === "pick")) {
        ok = self.check("Locksmith");
      } else {
        ok = self.char_roll("STR", 5, ($in("Crowbar", $get(self.p, "weapons")) ? 20 : 0));
        if (!$T(ok)) {
          for (const $540 of a.mobs) {
            m = $540;
            if (($T(m.hostile) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 12))) {
              m.aware = true;
            }
          }
          self.say("The clang echoes through the dark.", "bad");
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
      let p, key, what, force, opts;
      p = self.p;
      if ((lid === "vault")) {
        if ($in("final", self.flags)) {
          self.descend("vault");
        } else {
          self.say("A slab of black stone, cut with a sign that hurts the eye. It will not move, and you feel something on the other side lean towards you.", "bad");
          if (!$in("felt:slab", self.flags)) {
            self.flags.add("felt:slab");
            self.san_check("0", "1d2", "the slab");
          }
        }
        return null;
      }
      if (!$in(lid, $get(self.world, "leads"))) {
        self.say($get($d(["crypt", "The mausoleum is chained and silent. Nothing here, this time.", "witch", "A hatch, nailed down. Under it, only an old cellar.", "sanitarium", "The basement door. The orderly shakes his head: storage, nothing more.", "tunnels", "The hatch to the steam tunnels. Only pipes and heat down there.", "warehouse", "The warehouse is padlocked. Through a crack: empty, and smelling of fish.", "woods", "A cave, shallow. Only bats."]), lid), "info");
        return null;
      }
      if (($in(lid, self.returned) || $in(lid, self.leaves))) {
        self.say("You have what was down there. You don't need to go back.", "info");
        self.open_menu("Go down anyway?", [["Yes", (() => self.descend(lid))], ["No", (() => null)]]);
        return null;
      }
      if ($in(("open:" + lid), self.flags)) {
        self.descend(lid);
        return null;
      }
      if ((lid === "woods")) {
        self.flags.add("open:woods");
        self.learn("woods_known");
        self.descend("woods");
        return null;
      }
      key = $d(["crypt", "mausoleum key", "sanitarium", "basement key", "tunnels", "tunnel key"]).get(lid);
      if (($T(key) && $T($get(p, "items").get(key)))) {
        self.say($fmt1("Your %s turns in the lock.", key), "good");
        self.flags.add(("open:" + lid));
        self.descend(lid);
        return null;
      }
      what = $get($d(["crypt", $fmt1("The %s mausoleum: an iron door, chained and padlocked.", $get(self.world, "fam")), "witch", "A trapdoor in the floor, nailed shut. Scratching beneath it.", "sanitarium", "A heavy door marked BASEMENT, locked.", "tunnels", "A steel hatch, locked. A hum comes up through it, felt in the teeth.", "warehouse", "The Marsh warehouse: a padlocked door, and the smell of the sea."]), lid);
      force = (($mul($get($get(self.p, "chars"), "STR"), 5) + ($in("Crowbar", $get(p, "weapons")) ? 25 : 0)) + ($in(("bonus:" + lid), self.flags) ? 20 : 0));
      opts = [];
      if ((lid !== "witch")) {
        $n.append(opts, [$fmt1("Pick the lock (Locksmith %d%%)", self.skill("Locksmith")), (() => self.try_lead(lid, "pick"))]);
      }
      $n.append(opts, [$fmt("Force it (STR x5 %d%%%s)", [Math.min(99, force), ($in("Crowbar", $get(p, "weapons")) ? ", with the crowbar" : "")]), (() => self.try_lead(lid, "force"))]);
      if (((lid === "sanitarium") && (self.phase() === "night"))) {
        $n.append(opts, [$fmt1("Slip past the dozing orderly (Sneak %d%%)", self.skill("Sneak")), (() => self.try_lead(lid, "sneak"))]);
      }
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu(what, opts);
      return null;
    },
    try_lead: function (lid, how) {
      const self = this;
      let p, watched, ok, x, y, spots, w;
      p = self.p;
      if ((how === "pick")) {
        ok = self.check("Locksmith");
      } else if ((how === "sneak")) {
        ok = self.check("Sneak");
      } else {
        ok = self.char_roll("STR", 5, (($in("Crowbar", $get(p, "weapons")) ? 25 : 0) + ($in(("bonus:" + lid), self.flags) ? 20 : 0)));
      }
      self.turn = (self.turn + 10);
      if ($T(ok)) {
        self.flags.add(("open:" + lid));
        self.say("It gives.", "good");
        self.descend(lid);
        return null;
      }
      self.say("No luck. Ten minutes wasted.", "info");
      watched = $d(["witch", !$in("permit:witch", self.flags), "sanitarium", true, "tunnels", (self.phase() !== "night"), "warehouse", true]).get(lid, false);
      if (((how === "force") && $T(watched) && !($T($K(self.char_roll, self, ["POW", 5], {label: "Luck"}))))) {
        if ((lid === "warehouse")) {
          {
            const $542 = self.pos;
            const $543 = $u($542);
            x = $543[0];
            y = $543[1];
          }
          spots = (() => {
            const $r = [];
            let dx, dy;
            for (let $545 = -3, $545e = 4; $545 < $545e; $545 += 1) {
              dx = $545;
              for (let $546 = -3, $546e = 4; $546 < $546e; $546 += 1) {
                dy = $546;
                if (!(($T(self.area.inside((x + dx), (y + dy))) && $in($get($get(self.area.grid, (y + dy)), (x + dx)), CITY_GROUND) && !($T(self.area.mob_at((x + dx), (y + dy)))) && !$eq([dx, dy], [0, 0])))) continue;
                $r.push([(x + dx), (y + dy)]);
              }
            }
            return $r;
          })();
          if ($T(spots)) {
            w = make_monster("thug", ...random.choice(spots));
            w.name = "warehouse watchman";
            w.aware = true;
            $n.append(self.area.mobs, w);
            self.say("The noise brings the watchman, a man with wide wet eyes and a cosh.", "bad");
          }
        } else {
          self.say("Someone heard you. You are shown the door, firmly.", "bad");
          if ((self.area.kind === "inside")) {
            self.go_outside();
            return null;
          }
        }
      }
      self.end_turn();
      return null;
    },
    research_menu: function () {
      const self = this;
      let a, topics, bonus;
      a = self.area;
      topics = $b.sorted((($547) => {
        const $r = [];
        let t;
        for (const $548 of $547) {
          t = $548;
          if (!(($in(t, RESEARCH) && !$in(("research:" + t), self.flags)))) continue;
          $r.push(t);
        }
        return $r;
      })(self.topics), null, null);
      if (!$T(topics)) {
        self.say("You browse, but you don't know what you're looking for. Words in CAPITALS that people mention can be looked up.", "info");
        return null;
      }
      bonus = ($get(RESEARCH_SITES, $get($get(SITES, a.site), 1)) + ((($get(self.p, "occ") === "Journalist") && ($get($get(SITES, a.site), 1) === "newspaper")) ? 20 : 0));
      self.open_menu($fmt1("Research what? (Library Use %d%%, about two hours)", Math.min(99, (self.skill("Library Use") + bonus))), $add((($549) => {
        const $r = [];
        let t;
        for (const $550 of $549) {
          t = $550;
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
        const $551 = $get(RESEARCH, topic);
        const $552 = $u($551);
        lid = $552[0];
        text = $552[1];
        effect = $552[2];
      }
      if (!($T(self.check("Library Use", bonus)))) {
        self.pass_time(60);
        self.say("An hour of dust and nothing.", "info");
        self.render();
        return null;
      }
      self.pass_time(120);
      self.tally("research", 2);
      self.flags.add(("research:" + topic));
      self.say("Two hours later, you find it:", "info");
      self.say(fill(text, self.world), "talk");
      self.hear(fill(text, self.world));
      if (($T(lid) && !$in(lid, $get(self.world, "leads")))) {
        self.say("(Old history. Nothing seems to be stirring there now.)", "info");
      } else if (($T(effect) && $n.endswith(effect, "_known"))) {
        self.learn(effect);
      } else if ($T(effect)) {
        self.flags.add(effect);
        self.say("(That will make forcing it easier.)", "info");
      }
      self.render();
      return null;
    },
    necronomicon: function () {
      const self = this;
      if (!$in("necro_ok", self.flags)) {
        self.say("A locked glass case. Inside, a thick book bound in something that is not quite leather. Dr. Armitage has the key.", "info");
        return null;
      }
      if (!$in("Necronomicon", $get(self.p, "books"))) {
        $n.append($get(self.p, "books"), "Necronomicon");
        self.say("Dr. Armitage unlocks the case for you. 'Read it here, and God keep you.' (Use it from your things: U.)", "quest");
      } else {
        self.read("Necronomicon");
      }
      return null;
    },
    bed_menu: function () {
      const self = this;
      let a, kind;
      a = self.area;
      kind = ($T(a.site) ? $get($get(SITES, a.site), 1) : "");
      if ((kind === "boarding")) {
        self.open_menu("Your bed.", [["Sleep until morning", (() => self.sleep(true))], ["Rest four hours", (() => self.sleep(false))], ["Not now", (() => null)]]);
      } else if (((kind === "hotel") && $in($fmt1("room:%d", $get(self.clock(), 0)), self.flags))) {
        self.open_menu("Your hotel room.", [["Sleep until morning", (() => self.sleep(true))], ["Not now", (() => null)]]);
      } else if ((kind === "hotel")) {
        self.say("These rooms are let. Ask the desk clerk for one.", "info");
      } else {
        self.say("Someone else's bed.", "info");
      }
      return null;
    },
    sleep: function (night) {
      const self = this;
      let p, h, hours, heal;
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
      $set(p, "mp", self.max_mp());
      if (($get(p, "disorder") === "nightmares")) {
        self.say("Nightmares. You wake more tired than you lay down.", "mad");
        self.lose_san(1, "nightmares");
      } else if ((hours >= 6)) {
        self.dream();
        if ($T(self.overlay)) {
          return null;
        }
        heal = roll("1d3");
        $set(p, "hp", $min2(self.max_hp(), $add($get(p, "hp"), heal)));
        self.say($fmt("You wake, %s. (+%d HP)", [self.date_text(), heal]), "good");
      } else {
        self.say($fmt1("You wake, %s.", self.date_text()), "good");
      }
      self.daily_paper();
      self.render();
      return null;
    },
    learn: function (cid) {
      const self = this;
      let city;
      if ($in(cid, self.clues)) {
        return null;
      }
      $n.append(self.clues, cid);
      if ($n.endswith(cid, "_known")) {
        self.flags.add(("known:" + $slice(cid, null, -6)));
        if ((cid === "woods_known")) {
          city = self.get_area(["city"]);
          $set($get(city.grid, $get(CAVE, 1)), $get(CAVE, 0), "cave");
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
      self.heard = (($554) => {
        const $r = [];
        let w;
        for (const $555 of $554) {
          w = $555;
          if (!(!(w === "BYE"))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      for (const $556 of words) {
        w = $556;
        if ($in(w, RESEARCH)) {
          self.topics.add(w);
        }
      }
      return null;
    },
    speaker: function (mob) {
      const self = this;
      return (($T(mob.known) || $in(mob.role, ["armitage"])) ? mob.name : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let p, ins, e, greet, st;
      p = self.p;
      ins = $get(p, "insane");
      if (($T(ins) && ($get(ins, "kind") === "babble"))) {
        self.say($fmt1("You babble at %s, who backs away from you.", mob.title), "mad");
        return null;
      }
      if ((($get(p, "disorder") === "paranoia") && !($T($K(self.char_roll, self, ["POW", 5], {label: "POW x5, to trust"}))))) {
        self.say($fmt1("You can't bring yourself to trust %s.", mob.title), "mad");
        return null;
      }
      if (($T(ins) && ($get(ins, "kind") === "hallucinate") && (random.random() < 0.3))) {
        self.say($fmt1("%s's face slides, like wax. You look away. When you look back it is only a face.", cap(mob.title)), "mad");
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      if ((mob.role === "armitage")) {
        self.armitage_greet(mob);
        if ($T(self.overlay)) {
          self.end_talk();
          return null;
        }
        self.talk_menu();
        return null;
      }
      self.say($fmt1("You meet %s.", mob.title), "info");
      e = $attr(mob, "errand");
      greet = mob.greet;
      if ((e != null)) {
        st = self.side.get($get(e, "id"));
        if (($T(st) && ($get(st, "state") === "active"))) {
          greet = "Oh! It's you. Any luck?";
        }
      }
      self.npc_say(mob, ($T(self.closed(mob)) ? "We're closed. Come back in the morning." : greet));
      for (const $559 of $get(self.world, "errands")) {
        e = $559;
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
      return (($in(mob.shop, CLOSES) && $in(self.phase(), ["night"])) || ((mob.shop === "boat") && (self.phase() === "night")));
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
        items = (($560) => {
          const $r = [];
          let i, label, price, _;
          for (const $561 of $560) {
            const $562 = $u($561);
            i = $562[0];
            const $563 = $u($562[1]);
            label = $563[0];
            price = $563[1];
            _ = $563[2];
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
      if ((mob.role === "armitage")) {
        words = $iadd(words, ["LEAVES", "LANTERN", "SPELLS"]);
      } else if (($T(mob.role) && $in("LANTERN", self.topics))) {
        $n.append(words, "LANTERN");
      }
      for (const $564 of $getattr(self, "heard", [])) {
        w = $564;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($565) => {
        const $r = [];
        let w;
        for (const $566 of $565) {
          w = $566;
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
        self.npc_say(mob, ((mob.role === "armitage") ? "Goodbye." : random.choice(BYES)));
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
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho", "goo", "ser"]))) {
        self.list_offers(mob);
        return null;
      }
      if (($T(mob.leader) && $in($slice(word, null, 4), ["lant", "cult", "orde", "mast"]))) {
        self.confront(mob);
        return null;
      }
      if (($in(mob.role, LEADER_ROLES) && $in($slice(word, null, 4), ["lant", "cult", "orde", "mast"]))) {
        self.npc_say(mob, random.choice(["A lantern? I've no idea what you mean.", "The Pale what? Is this one of those student societies?", "Never heard of it. Is it a club? I'm in several clubs."]));
        if (!$in(("psych:" + mob.role), self.flags)) {
          self.flags.add(("psych:" + mob.role));
          if ($T(self.check("Psychology"))) {
            self.flags.add(("honest:" + mob.role));
            self.say($fmt1("As far as your Psychology can tell, %s is telling the truth. (Noted in your casebook.)", mob.name), "info");
          }
        }
        return null;
      }
      if ((mob.role === "armitage")) {
        if ((($slice(word, null, 4) === "leav") && $T(self.returned))) {
          self.npc_say(mob, $fmt("I have %d of the four. %s", [$b.len(self.returned), ($in("final", self.flags) ? "Go to the island!" : "Find the rest.")]));
          return null;
        }
        if ((($slice(word, null, 4) === "lant") && $in("diary", self.flags))) {
          self.npc_say(mob, $fmt1("%s? It cannot be... and yet it fits. Be careful how you accuse such a person.", $get($get($get(self.world, "people"), $get(self.world, "leader")), "name")));
          return null;
        }
      }
      if ((($slice(word, null, 4) === "spec") && (mob.role === "bartender"))) {
        self.flags.add("special");
      }
      reply = (($567) => {
        let k, v;
        for (const $568 of $567) {
          const $569 = $u($568);
          k = $569[0];
          v = $569[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && ($slice(word, null, 4) === "heal"))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && $T(mob.shop) && ($b.len(word) >= 4) && !($T(self.closed(mob))) && (($570) => {
        let label, _;
        for (const $571 of $570) {
          const $572 = $u($571);
          label = $572[0];
          _ = $572[1];
          _ = $572[2];
          if ($in($slice(word, null, 4), $n.lower(label))) return true;
        }
        return false;
      })(self.offers(mob)))) {
        self.list_offers(mob);
        return null;
      }
      if ((reply == null)) {
        reply = (($573) => {
          let k, v;
          for (const $574 of $573) {
            const $575 = $u($574);
            k = $575[0];
            v = $575[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if (((reply == null) && $in($n.upper(word), RESEARCH))) {
        reply = "I couldn't tell you much about that. You could look it up at a library, or in the Advertiser's morgue.";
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
      let flag, tried, ok, used;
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
        tried = $fmt("tried:%s:%d", [flag, $get(self.clock(), 0)]);
        if ($in(tried, self.flags)) {
          self.npc_say(mob, $get(r, "fail"));
          return null;
        }
        {
          const $576 = self.best_check($get(r, "skill"));
          const $577 = $u($576);
          ok = $577[0];
          used = $577[1];
        }
        if ($T(ok)) {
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
    confront: function (mob) {
      const self = this;
      let m;
      if (!$in("diary", self.flags)) {
        self.npc_say(mob, "The pale what? I'm afraid I've no idea what you mean.");
        if (!$in("psych:lantern", self.flags)) {
          self.flags.add("psych:lantern");
          if ($T(self.check("Psychology"))) {
            self.say($fmt1("A flicker in the eyes, gone at once. %s is lying.", mob.name), "mad");
            self.learn("suspect");
          }
        }
        return null;
      }
      self.npc_say(mob, "So you've read the old fool's diary. A pity. For you.");
      self.say($fmt1("%s's face goes slack and then not slack, and the eyes are wrong...", mob.name), "bad");
      self.end_talk();
      m = $get(MONSTERS, "master");
      mob.kind = "master";
      mob.tile = "master";
      mob.hostile = true;
      mob.aware = true;
      mob.boss = true;
      {
        const $578 = $mul(roll(m.hp), 2);
        mob.hp = $578;
        mob.maxhp = $578;
      }
      mob.title = "the master of the Pale Lantern";
      self.flags.add("unmasked");
      self.area.san_seen.add("master");
      self.san_check("0", "1d4", "the master's true face");
      self.render();
      return null;
    },
    offers: function (mob) {
      const self = this;
      let p, kind, o, give, w, ammo, n, price, b, info, place;
      p = self.p;
      kind = mob.shop;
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
      if ((kind === "hardware")) {
        for (const $579 of SHOP_WEAPONS) {
          w = $579;
          if (!$in(w, $get(p, "weapons"))) {
            $n.append(o, [$add(w, $fmt1(" (%s)", $get(WEAPONS, w).dmg)), $get(WEAPONS, w).price, (($w) => ((w = $w) => self.got_gun(w)))(w)]);
          }
        }
        for (const $580 of AMMO.items()) {
          const $581 = $u($580);
          ammo = $581[0];
          const $582 = $u($581[1]);
          n = $582[0];
          price = $582[1];
          $n.append(o, [$fmt("%d %s", [n, ammo]), price, give(ammo, n)]);
        }
        if (!($T($get(p, "items").get("flashlight")))) {
          $n.append(o, ["A flashlight", 3, give("flashlight")]);
        }
      } else if ((kind === "drugstore")) {
        o = $iadd(o, [["A first aid kit", 3, give("first aid kit")], ["Laudanum", 2, give("laudanum")]]);
      } else if ((kind === "books")) {
        for (const $583 of BOOKS.items()) {
          const $584 = $u($583);
          b = $584[0];
          info = $584[1];
          if (($T(info.price) && !$in(b, $get(p, "books")))) {
            $n.append(o, [b, info.price, (($b) => ((b = $b) => self.got_book(b)))(b)]);
          }
        }
      } else if ((kind === "speakeasy")) {
        if (!$in("special", self.flags)) {
          return [["A shave", 1, (() => self.say("A close shave. You feel almost respectable.", "info"))]];
        }
        o = $iadd(o, [["A glass of rye", 1, give("whiskey")], ["A word in your ear", 2, (() => self.tip(mob))]]);
        if (!($T($get(p, "items").get("lockpicks")))) {
          $n.append(o, ["A set of lockpicks, no questions", 6, give("lockpicks")]);
        }
      } else if ((kind === "diner")) {
        $n.append(o, ["A hot meal", 1, $attr(self, "meal")]);
      } else if ((kind === "hotel")) {
        $n.append(o, ["A room for the night", 4, $attr(self, "hotel_room")]);
      } else if ((kind === "boarding")) {
        o = $iadd(o, [["Sleep until morning", 0, (() => self.sleep(true))], ["Rest four hours", 0, (() => self.sleep(false))]]);
      } else if ((kind === "bank")) {
        for (const $585 of [20, 50]) {
          n = $585;
          if ($ge($get(p, "savings"), n)) {
            $n.append(o, [$fmt("Withdraw $%d (savings $%d)", [n, $get(p, "savings")]), 0, (($n) => ((n = $n) => self.withdraw(n)))(n)]);
          }
        }
      } else if ((kind === "hospital")) {
        o = $iadd(o, [["Treat my wounds", 5, $attr(self, "treat")], ["A bed for the night", 10, $attr(self, "hospital_night")]]);
      } else if ((kind === "sanitarium")) {
        $n.append(o, ["A day's treatment", 25, $attr(self, "therapy")]);
      } else if ((kind === "boat")) {
        if (!($T($get(p, "boat")))) {
          $n.append(o, ["A rowboat", 3, $attr(self, "got_boat")]);
        }
      } else if ((kind === "travel")) {
        for (const $586 of ["Boston", "Kingsport", "Dunwich", "Innsmouth"]) {
          place = $586;
          $n.append(o, [$fmt1("A ticket to %s", place), 0, (($place) => ((place = $place) => self.travel(mob, place)))(place)]);
        }
      } else if ((kind === "church")) {
        $n.append(o, ["A donation to the church", 1, $attr(self, "blessing")]);
      }
      return o;
    },
    list_offers: function (mob) {
      const self = this;
      let offers;
      if ($T(self.closed(mob))) {
        self.npc_say(mob, "We're closed for the night.");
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
        const $587 = $get(offers, (n - 1));
        const $588 = $u($587);
        label = $588[0];
        price = $588[1];
        what = $588[2];
      }
      if (((price >= 5) && $in(mob.shop, ["hardware", "books", "drugstore", "boat"]) && $T(self.check("Bargain")))) {
        price = Math.max(1, Math.floor($mul(price, 4) / 5));
        self.npc_say(mob, $fmt1("Oh, all right: $%d, and not a cent less.", price));
      }
      if ($gt(price, $get(p, "cash"))) {
        if (($le(price, $get(p, "savings")) && $T(self.check("Credit Rating")))) {
          self.npc_say(mob, "A cheque will do, for you.");
          { const $589 = p, $590 = "savings"; $set($589, $590, $sub($get($589, $590), price)); }
          what();
          self.render_chrome();
          return null;
        }
        self.npc_say(mob, "You haven't the money. Try the bank.");
        return null;
      }
      { const $591 = p, $592 = "cash"; $set($591, $592, $sub($get($591, $592), price)); }
      what();
      self.sound.play("gold");
      self.render_chrome();
      return null;
    },
    got_gun: function (w) {
      const self = this;
      let p, ammo;
      p = self.p;
      $n.append($get(p, "weapons"), w);
      $set($get(p, "loaded"), w, 0);
      if ($T($get(WEAPONS, w).ammo)) {
        ammo = $get(WEAPONS, w).ammo;
        $set($get(p, "items"), ammo, $add($get(p, "items").get(ammo, 0), $get($get(AMMO, ammo), 0)));
      }
      $set(p, "weapon", w);
      self.say(($T($get(WEAPONS, w).ammo) ? $fmt("You buy the %s and a box of %s, and ready it.", [w, $get(WEAPONS, w).ammo]) : $fmt1("You buy the %s, and ready it.", w)), "gold");
      if ($T($get(WEAPONS, w).ammo)) {
        $K(self.reload, self, [], {free: true});
      }
      return null;
    },
    got_book: function (b) {
      const self = this;
      $n.append($get(self.p, "books"), b);
      self.say($fmt1("You buy %s. (U to read it, somewhere safe.)", b), "gold");
      return null;
    },
    got_boat: function () {
      const self = this;
      $set(self.p, "boat", true);
      self.say("A small, leaky rowboat is yours. Walk out from the dock and row.", "gold");
      return null;
    },
    tip: function (mob) {
      const self = this;
      let live;
      live = (($594) => {
        const $r = [];
        let lid;
        for (const $595 of $594) {
          lid = $595;
          if (!(!$in(("known:" + lid), self.flags))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(self.world, "leads"));
      self.npc_say(mob, ($T(live) ? fill($get(RUMOURS, random.choice(live)), self.world) : "You know as much as I do, friend."));
      return null;
    },
    meal: function () {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt1("meal:%d", Math.floor(self.turn / 240));
      $K(self.pass_time, self, [30], {quiet: true});
      if ($in(key, self.flags)) {
        self.say("You eat, though you aren't hungry.", "info");
        return null;
      }
      self.flags.add(key);
      $set(p, "hp", $min2(self.max_hp(), ($get(p, "hp") + 1)));
      $set(p, "mp", $min2(self.max_mp(), ($get(p, "mp") + 1)));
      self.say("Pot roast and pie. You feel more yourself.", "good");
      return null;
    },
    hotel_room: function () {
      const self = this;
      self.flags.add($fmt1("room:%d", $get(self.clock(), 0)));
      self.say("Room 412, fourth floor. The beds are upstairs: walk into one to sleep.", "info");
      return null;
    },
    withdraw: function (n) {
      const self = this;
      let p;
      p = self.p;
      { const $597 = p, $598 = "savings"; $set($597, $598, $sub($get($597, $598), n)); }
      { const $599 = p, $600 = "cash"; $set($599, $600, $iadd($get($599, $600), n)); }
      self.say($fmt1("The teller counts out $%d.", n), "gold");
      return null;
    },
    treat: function () {
      const self = this;
      let p, key, heal;
      p = self.p;
      key = $fmt1("treat:%d", $get(self.clock(), 0));
      if (($in(key, self.flags) || $ge($get(p, "hp"), self.max_hp()))) {
        self.say("The doctor looks you over. 'Rest is what you need.'", "info");
        return null;
      }
      self.flags.add(key);
      heal = roll("1d3+1");
      $set(p, "hp", $min2(self.max_hp(), $add($get(p, "hp"), heal)));
      $K(self.pass_time, self, [30], {quiet: true});
      self.say($fmt1("Stitches and iodine. (+%d HP)", heal), "good");
      return null;
    },
    hospital_night: function () {
      const self = this;
      let p, h, hours, heal;
      p = self.p;
      h = self.now().hour;
      hours = ($modn(((24 + 7) - h), 24) || 24);
      $K(self.pass_time, self, [$mul(hours, 60)], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      heal = roll("2d3");
      $set(p, "hp", $min2(self.max_hp(), $add($get(p, "hp"), heal)));
      $set(p, "mp", self.max_mp());
      self.say($fmt("A night under the nurses' care. You wake, %s. (+%d HP)", [self.date_text(), heal]), "good");
      return null;
    },
    therapy: function () {
      const self = this;
      let p;
      p = self.p;
      self.say("A day of rest, talk and hydrotherapy...", "info");
      $K(self.pass_time, self, [DAY], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "insane", null);
      if ($T($get(p, "disorder"))) {
        self.say($fmt1("Your %s is gone, or nearly.", $get(p, "disorder")), "good");
        $set(p, "disorder", null);
      }
      self.gain_san(roll("1d6"), "under treatment");
      self.say($fmt1("It is %s.", self.date_text()), "info");
      self.render();
      return null;
    },
    blessing: function () {
      const self = this;
      let key;
      key = $fmt1("bless:%d", $get(self.clock(), 0));
      if ($in(key, self.flags)) {
        self.say("The rector thanks you warmly.", "info");
        return null;
      }
      self.flags.add(key);
      if ($T($get(self.p, "insane"))) {
        self.end_insanity();
      }
      self.gain_san(1, "in the quiet of the church");
      return null;
    },
    travel: function (mob, place) {
      const self = this;
      self.npc_say(mob, $get($d(["Boston", "The 4:10 to Boston? You'd be leaving a deal of trouble behind. Come back when Arkham's business is done.", "Kingsport", "Fog's closed the Kingsport road. Another time.", "Dunwich", "Dunwich? Nobody goes to Dunwich. Well. Not this month.", "Innsmouth", "Joe Sargent's bus leaves from Dyer Street, but he's not running till November."]), place));
      return null;
    },
    armitage_greet: function (mob) {
      const self = this;
      let p, n, lid;
      p = self.p;
      self.say("You meet Dr. Henry Armitage, librarian of Miskatonic University: old, white-haired, and very tired.", "info");
      if (!$in("met_armitage", self.flags)) {
        self.flags.add("met_armitage");
        self.npc_say(mob, $fmt1("%s? Thank God. Professor ASHCROFT is gone, and with him four LEAVES of a manuscript, the Rite of Dismissal. The Pale LANTERN has them: an old Arkham cult, and they mean to open a door on the river ISLAND at midnight on HALLOWEEN.", $get(p, "name")));
        self.npc_say(mob, "They will have hidden the leaves where they keep their... servants. Find them. Bring each to me as you find it. Here: the University's money for your expenses.");
        { const $604 = p, $605 = "cash"; $set($604, $605, ($get($604, $605) + 20)); }
        self.say("Dr. Armitage gives you $20.", "gold");
        self.learn("case");
        self.topics.update(["ASHCROFT", "LANTERN", "ISLAND"]);
        return null;
      }
      if ($T(self.leaves)) {
        for (const $606 of self.leaves) {
          lid = $606;
          $n.append(self.returned, lid);
          self.flags.add(("back:" + lid));
          self.npc_say(mob, $fmt1("%s! Ashcroft's own hand in the margins. Well done.", cap($get($get(self.world, "leaves"), lid))));
        }
        self.leaves = [];
        self.sound.play("level");
        self.improve();
        self.gain_san(roll("1d6"), "with the leaf safe");
        self.armitage_teaches();
        return null;
      }
      n = $b.len(self.returned);
      self.npc_say(mob, ($in("final", self.flags) ? "Go to the island. Speak the Rite in the circle." : $fmt1("I have %d of the four leaves. Arkham is talking: graves, rats, lights. Follow the talk.", n)));
      return null;
    },
    improve: function () {
      const self = this;
      let p, s, r, g;
      p = self.p;
      if (!($T($get(p, "checks")))) {
        self.say("You have learned nothing new about yourself.", "info");
        return null;
      }
      self.say("You think over what you have done, and learn from it:", "quest");
      for (const $607 of $get(p, "checks")) {
        s = $607;
        r = random.randint(1, 100);
        if (($gt(r, $get($get(p, "skills"), s)) || (r >= 95))) {
          g = roll("1d10");
          $set($get(p, "skills"), s, $min2(99, $add($get($get(p, "skills"), s), g)));
          self.say($fmt("  %s improves to %d%% (+%d).", [s, $get($get(p, "skills"), s), g]), "good");
        } else {
          self.say($fmt("  %s stays at %d%%.", [s, $get($get(p, "skills"), s)]), "info");
        }
      }
      $set(p, "checks", []);
      return null;
    },
    armitage_teaches: $f(function (quiet = false) {
      const self = this;
      let p, n, need, spell;
      p = self.p;
      n = $b.len(self.returned);
      for (const $608 of [[1, "Elder Sign"], [2, "Shrivelling"]]) {
        const $609 = $u($608);
        need = $609[0];
        spell = $609[1];
        if (((n >= need) && !$in(spell, $get(p, "spells")))) {
          $n.append($get(p, "spells"), spell);
          if (!$T(quiet)) {
            self.say($fmt("Dr. Armitage teaches you a spell from Ashcroft's notes: %s (%s).", [spell, $get($get(SPELLS, spell), "desc")]), "quest");
          }
        }
      }
      if (((n >= 3) && !$in("necro_ok", self.flags))) {
        self.flags.add("necro_ok");
        if (!$T(quiet)) {
          self.say("'You have earned the right to read our Necronomicon, if you dare. It's in the case upstairs.'", "quest");
        }
      }
      if (((n >= 4) && !$in("final", self.flags))) {
        self.flags.add("final");
        self.learn("rite");
      }
      if (((n >= 4) && !$in("Rite of Dismissal", $get(p, "spells")))) {
        $n.append($get(p, "spells"), "Rite of Dismissal");
        if (!$T(quiet)) {
          self.say("Armitage lays the four leaves side by side, and together you read the Rite of Dismissal aloud, once, softly. You know it now. 'The island. Before midnight on Hallowe'en. The slab will open for the Rite.'", "quest");
          self.sound.play("quest");
        }
      }
      return null;
    }, ["quiet"]),
    release_cats: function (area = null) {
      const self = this;
      let a, e, st, x, y, cat;
      a = ($T(area) ? area : self.cache.get(["city"]));
      if ((a == null)) {
        return null;
      }
      a.mobs = (($610) => {
        const $r = [];
        let m;
        for (const $611 of $610) {
          m = $611;
          if (!((m.cat == null))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $612 of $get(self.world, "errands")) {
        e = $612;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((($get(e, "kind") === "cat") && (st === "active") && !$in(("cat:" + $get(e, "id")), self.flags))) {
          {
            const $613 = $get(e, "spot");
            const $614 = $u($613);
            x = $614[0];
            y = $614[1];
          }
          while ($T(a.mob_at(x, y))) {
            x = (x + 1);
          }
          cat = Mob("cat", $get(e, "cat"), x, y);
          cat.cat = e;
          { const $615 = new $S(["street", "grass"]), $616 = [x, y];
            cat.roam = $615;
            cat.home = $616;
          }
          cat.title = "a black cat";
          $n.append(a.mobs, cat);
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
          self.npc_say(mob, $fmt("My cat, %s, has run off. Black as ink. Last seen in %s. Bring her home and I'll pay you $%d.", [$get(e, "cat"), district(...$get(e, "spot")), $get(e, "pay")]));
          self.release_cats();
        } else {
          who = $get($get(self.world, "people"), $get(e, "to"));
          self.npc_say(mob, $fmt("Would you take %s to %s, %s? They'll pay you $%d for your trouble.", [$get(e, "thing"), $get(who, "name"), $get(who, "title"), $get(e, "pay")]));
          self.say($fmt1("You take %s.", $get(e, "thing")), "info");
        }
      } else if (($get(st, "state") === "done")) {
        self.npc_say(mob, "Thank you again!");
      } else if ($T(self.errand_ready(e))) {
        self.finish_errand(mob, e);
      } else {
        self.npc_say(mob, (($get(e, "kind") === "cat") ? $fmt1("Have you found %s?", $get(e, "cat")) : $fmt("Have you taken %s to %s yet?", [$get(e, "thing"), $get($get($get(self.world, "people"), $get(e, "to")), "short")])));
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
      self.npc_say(mob, $fmt1("%s! Oh, you found her! Here, take this.", $get(e, "cat")));
      { const $617 = self.p, $618 = "cash"; $set($617, $618, $iadd($get($617, $618), $get(e, "pay"))); }
      self.say($fmt1("You get $%d.", $get(e, "pay")), "gold");
      self.gain_san(1, "for a small kindness");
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
      self.npc_say(mob, $fmt("Is that %s? From %s? How kind. Here.", [$get(e, "thing"), $get($get($get(self.world, "people"), $get(e, "giver")), "short")]));
      { const $619 = self.p, $620 = "cash"; $set($619, $620, $iadd($get($619, $620), $get(e, "pay"))); }
      self.say($fmt1("You get $%d.", $get(e, "pay")), "gold");
      self.gain_san(1, "for a small kindness");
      return null;
    },
    catch_cat: function (mob) {
      const self = this;
      let e, _;
      e = mob.cat;
      if ($T(self.char_roll("DEX", 5))) {
        $n.remove(self.area.mobs, mob);
        self.flags.add(("cat:" + $get(e, "id")));
        self.say($fmt1("You scoop up %s, who complains, and then purrs.", $get(e, "cat")), "good");
        self.sound.play("gold");
      } else {
        self.say("The cat slips through your fingers.", "info");
        for (let $621 = 0, $621e = 3; $621 < $621e; $621 += 1) {
          _ = $621;
          self.wander(mob);
        }
      }
      self.end_turn();
      return null;
    },
    journal: function () {
      const self = this;
      let w, lines, left, cid, lid, errs, e, wrapped, ln, leaf, st;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "journal")) {
        self.close_overlay();
        return null;
      }
      w = self.world;
      lines = [$fmt1("JOURNAL, %s", $n.upper(self.date_text())), ""];
      left = (DEADLINE - self.turn);
      $n.append(lines, $fmt("%d days, %d hours until midnight on Hallowe'en.", [Math.floor(left / DAY), Math.floor($modn(left, DAY) / 60)]));
      $n.append(lines, "");
      if (!$in("met_armitage", self.flags)) {
        $n.append(lines, "Dr. Armitage's telegram: go to the University Library, south of the river, at once.");
      }
      for (const $622 of self.clues) {
        cid = $622;
        $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
      }
      $n.append(lines, "");
      $n.append(lines, "The leaves:");
      for (const $623 of $get(w, "leads")) {
        lid = $623;
        leaf = $get($get(w, "leaves"), lid);
        if ($in(lid, self.returned)) {
          $n.append(lines, $fmt1("  + %s, with Dr. Armitage", leaf));
        } else if ($in(lid, self.leaves)) {
          $n.append(lines, $fmt1("  * %s: you have it", leaf));
        } else if ($in(("known:" + lid), self.flags)) {
          $n.append(lines, $fmt1("  - one in %s", fill($get(LEADS, lid).name, w)));
        } else {
          $n.append(lines, "  - one somewhere in Arkham");
        }
      }
      if ($T(self.topics)) {
        lines = $iadd(lines, ["", ("To research: " + $n.join(", ", $or($b.sorted((($624) => {
          const $r = [];
          let t;
          for (const $625 of $624) {
            t = $625;
            if (!(!$in(("research:" + t), self.flags))) continue;
            $r.push($n.title(t));
          }
          return $r;
        })(self.topics), null, null), () => ["(none)"])))]);
      }
      errs = [];
      for (const $626 of $get(w, "errands")) {
        e = $626;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((st === "active")) {
          $n.append(errs, (($get(e, "kind") === "cat") ? $fmt("Find %s the cat for %s", [$get(e, "cat"), $get($get($get(w, "people"), $get(e, "giver")), "short")]) : $fmt("Take %s to %s", [$get(e, "thing"), $get($get($get(w, "people"), $get(e, "to")), "name")])));
        }
      }
      if ($T(errs)) {
        lines = $iadd(lines, $add(["", "Errands:"], (($627) => {
          const $r = [];
          let s;
          for (const $628 of $627) {
            s = $628;
            $r.push(("  " + s));
          }
          return $r;
        })(errs)));
      }
      wrapped = [];
      for (const $629 of lines) {
        ln = $629;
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
      let p, c, lines, names, half, i, row, s;
      p = self.p;
      c = $get(p, "chars");
      lines = [$fmt("%s, %s", [$get(p, "name"), $get(p, "occ")]), "", $n.join("  ", (($630) => {
        const $r = [];
        let k;
        for (const $631 of $630) {
          k = $631;
          $r.push($fmt("%s %2d", [k, $get(c, k)]));
        }
        return $r;
      })($slice(CHARS, null, 4))), $n.join("  ", (($632) => {
        const $r = [];
        let k;
        for (const $633 of $632) {
          k = $633;
          $r.push($fmt("%s %2d", [k, $get(c, k)]));
        }
        return $r;
      })($slice(CHARS, 4))), "", $fmt("HP %d/%d   MP %d/%d   Sanity %d/%d   Luck %d", [$max2(0, $get(p, "hp")), self.max_hp(), $get(p, "mp"), self.max_mp(), $get(p, "san"), self.max_san(), self.luck()]), $fmt("Idea %d   Know %d   Damage bonus %s", [$mul($get(c, "INT"), 5), $mul($get(c, "EDU"), 5), self.db()]), ""];
      names = $b.sorted($get(p, "skills"), null, null);
      half = Math.floor(($b.len(names) + 1) / 2);
      for (let $634 = 0, $634e = half; $634 < $634e; $634 += 1) {
        i = $634;
        row = [];
        for (const $635 of [$get(names, i), (((i + half) < $b.len(names)) ? $get(names, (i + half)) : null)]) {
          s = $635;
          if ($T(s)) {
            $n.append(row, $fmt("%-15s%3d%%%s", [s, $get($get(p, "skills"), s), ($in(s, $get(p, "checks")) ? "*" : " ")]));
          }
        }
        $n.append(lines, $n.join("   ", row));
      }
      lines = $iadd(lines, ["", "* used well: may improve when a leaf goes home."]);
      if ($T($get(p, "spells"))) {
        lines = $iadd(lines, ["", ("Spells: " + $n.join(", ", $get(p, "spells")))]);
      }
      if ($T($get(p, "books"))) {
        lines = $iadd(lines, [("Books: " + $n.join(", ", $get(p, "books")))]);
      }
      if ($T($get(p, "disorder"))) {
        lines = $iadd(lines, ["", ("Disorder: " + $get(p, "disorder"))]);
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
      if ($in("case", self.clues)) {
        $n.append(self.pages, self.cb_suspects());
      }
      $set(self.pages, -1, $n.replace($get(self.pages, -1), "(Turn the page: any key, or a tap.)", "(Any key, or a tap, closes the casebook.)"));
      self.page = 0;
      self.overlay = "casebook";
      self.overlay_text = $get(self.pages, 0);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let w, p, f, out, lid, lost, todo, e, leaf;
      { const $636 = self.world, $637 = self.p, $638 = self.flags;
        w = $636;
        p = $637;
        f = $638;
      }
      out = [];
      $n.append(out, [$in("met_armitage", f), "See Dr. Armitage at the University Library, south of the river"]);
      for (const $639 of $get(w, "leads")) {
        lid = $639;
        leaf = $get($get(w, "leaves"), lid);
        if ($in(lid, self.returned)) {
          $n.append(out, [true, $fmt1("%s, with Dr. Armitage", cap(leaf))]);
        } else if ($in(lid, self.leaves)) {
          $n.append(out, [false, $fmt1("Take %s to Dr. Armitage", leaf)]);
        } else if ($in(("known:" + lid), f)) {
          $n.append(out, [false, $fmt1("Find the leaf in %s", fill($get(LEADS, lid).name, w))]);
        }
      }
      lost = (($640) => {
        const $r = [];
        let lid;
        for (const $641 of $640) {
          lid = $641;
          if (!((!$in(lid, self.returned) && !$in(lid, self.leaves) && !$in(("known:" + lid), f)))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(w, "leads"));
      if ($T(lost)) {
        $n.append(out, [false, $fmt("Find where %s leaf%s %s hidden (ask about the NEWS; look things up)", [(($b.len(lost) === 1) ? "one more" : $fmt1("%d more", $b.len(lost))), (($b.len(lost) === 1) ? "" : "s"), (($b.len(lost) === 1) ? "is" : "are")])]);
      }
      todo = $b.sorted((($642) => {
        const $r = [];
        let t;
        for (const $643 of $642) {
          t = $643;
          if (!(!$in(("research:" + t), f))) continue;
          $r.push($n.title(t));
        }
        return $r;
      })(self.topics), null, null);
      if ($T(todo)) {
        $n.append(out, [false, $fmt1("Look up %s (a library, or the Advertiser's morgue)", $n.join(", ", $slice(todo, null, 5)))]);
      }
      if (($in("diary", self.clues) || $in("suspect", self.clues))) {
        $n.append(out, [($in("unmasked", f) || $in("leader_dead", f)), fill("Confront {leader_full} about the LANTERN", w)]);
      }
      if ($T($get(p, "disorder"))) {
        $n.append(out, [false, $fmt1("Have the Sanitarium treat your %s", $get(p, "disorder"))]);
      }
      if (($get(p, "hp") <= Math.floor(self.max_hp() / 2))) {
        $n.append(out, [false, $fmt("See a doctor at St. Mary's (HP %d/%d)", [$max2(0, $get(p, "hp")), self.max_hp()])]);
      }
      if (($get(p, "san") < 30)) {
        $n.append(out, [false, $fmt1("Rest, and keep away from horrors (Sanity %d)", $get(p, "san"))]);
      }
      if ($in("rite", self.clues)) {
        $n.append(out, [$in("won", f), "Row to the island and speak the Rite before midnight on Hallowe'en"]);
      }
      for (const $644 of $get(w, "errands")) {
        e = $644;
        if ((self.side.get($get(e, "id"), $d([])).get("state") === "active")) {
          $n.append(out, [false, (($get(e, "kind") === "cat") ? $fmt("Find %s the cat for %s", [$get(e, "cat"), $get($get($get(w, "people"), $get(e, "giver")), "short")]) : $fmt("Take %s to %s", [$get(e, "thing"), $get($get($get(w, "people"), $get(e, "to")), "name")]))]);
        }
      }
      return out;
    },
    cb_todo: function () {
      const self = this;
      let left, lines, done, text, parts;
      left = (DEADLINE - self.turn);
      lines = [$fmt1("CASEBOOK   %s", self.date_text()), $mul("-", 50), $fmt("TO DO   (%d days, %d hours to midnight on Hallowe'en)", [Math.floor(Math.max(0, left) / DAY), Math.floor($modn(Math.max(0, left), DAY) / 60)]), ""];
      for (const $645 of self.todo()) {
        const $646 = $u($645);
        done = $646[0];
        text = $646[1];
        parts = wrap(text, 44);
        lines = $iadd(lines, $add([$add(($T(done) ? "[x] " : "[ ] "), $get(parts, 0))], (($647) => {
          const $r = [];
          let x;
          for (const $648 of $647) {
            x = $648;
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
      let w, f, lines, role, who, leader, note;
      { const $649 = self.world, $650 = self.flags;
        w = $649;
        f = $650;
      }
      lines = ["CASEBOOK: SUSPECTS", $mul("-", 50)];
      lines = $iadd(lines, $add(wrap("The respectable citizens Dr. Armitage can't rule out. Ask them about the LANTERN; Psychology can tell a lie from the truth.", 50), [""]));
      for (const $651 of LEADER_ROLES) {
        role = $651;
        who = $get($get(w, "people"), role);
        leader = $eq(role, $get(w, "leader"));
        if (($T(leader) && $in("leader_dead", f))) {
          note = "DEAD. It was them.";
        } else if (($T(leader) && $in("unmasked", f))) {
          note = "UNMASKED: the master of the Pale Lantern";
        } else if (($T(leader) && $in("diary", self.clues))) {
          note = "named in Ashcroft's diary";
        } else if (($T(leader) && $in("suspect", self.clues))) {
          note = "LIED to you about the Pale Lantern";
        } else if ($in(("honest:" + role), f)) {
          note = "seems to be telling the truth";
        } else if (($in(("psych:" + role), f) || ($T(leader) && $in("psych:lantern", f)))) {
          note = "questioned; you couldn't tell";
        } else {
          note = "not yet questioned";
        }
        lines = $iadd(lines, wrap($fmt("%s, %s: %s", [$get(who, "name"), $get(who, "title"), note]), 50));
      }
      lines = $iadd(lines, ["", "(Turn the page: any key, or a tap.)"]);
      return $n.join("\n", lines);
    },
    daily_paper: function () {
      const self = this;
      let day, hour, key, w, news, lid, head, text, gone;
      {
        const $652 = self.clock();
        const $653 = $u($652);
        day = $653[0];
        hour = $653[1];
      }
      key = $fmt1("paper:%d", day);
      if (((hour < 7) || $in(key, self.flags) || (self.turn >= DEADLINE) || $in("won", self.flags))) {
        return null;
      }
      self.flags.add(key);
      w = self.world;
      news = null;
      for (const $654 of $get(w, "leads")) {
        lid = $654;
        if ((($in(lid, self.returned) || $in(lid, self.leaves)) && !$in(("reported:" + lid), self.flags))) {
          self.flags.add(("reported:" + lid));
          news = $get(LEAD_HEADLINES, lid);
          break;
        }
      }
      if (((news == null) && ($b.len(self.fallen) > $b.int(self.tallies.get("fallen_told", 0))))) {
        $set(self.tallies, "fallen_told", $b.len(self.fallen));
        gone = $get(self.fallen, -1);
        news = [$fmt("%s %s", [$n.upper($get(gone, "name")), (($get(gone, "why") === "dead") ? "FOUND DEAD" : "COMMITTED")]), $fmt("The %s was %s. 'An accident,' say police. Friends say they had been asking questions.", [$n.lower($get(gone, "occ")), (($get(gone, "why") === "dead") ? "found at dawn" : "taken to the Sanitarium")])];
      }
      if ((news == null)) {
        news = $get(HEADLINES, ($min2(day, $b.len(HEADLINES)) - 1));
      }
      {
        const $655 = news;
        const $656 = $u($655);
        head = $656[0];
        text = $656[1];
      }
      self.say($fmt("The Arkham Advertiser, %s: %s", [self.now().strftime("%A"), fill(head, w)]), "quest");
      self.say(fill(text, w), "info");
      return null;
    },
    dream: function () {
      const self = this;
      let w, unknown, rng, where, text;
      w = self.world;
      unknown = (($657) => {
        const $r = [];
        let lid;
        for (const $658 of $657) {
          lid = $658;
          if (!((!$in(("known:" + lid), self.flags) && !$in(lid, self.returned) && !$in(lid, self.leaves)))) continue;
          $r.push(lid);
        }
        return $r;
      })($get(w, "leads"));
      rng = random.Random($fmt("%s:dream:%d", [$get(w, "seed"), $get(self.clock(), 0)]));
      if ($T(unknown)) {
        where = rng.choice(unknown);
      } else if ((!$in("diary", self.clues) && !$in("unmasked", self.flags))) {
        where = "lantern";
      } else {
        where = "island";
      }
      if ((rng.random() < 0.3)) {
        self.say("You sleep without dreams, or don't remember them.", "info");
        return null;
      }
      self.say("You dream.", "mad");
      self.san_check("0", "1", "a dream");
      if (($get(self.p, "san") <= 0)) {
        return null;
      }
      if ($T($K(self.char_roll, self, ["POW", 5], {label: "POW x5, remembering it"}))) {
        text = fill($get(DREAMS, where), w);
        self.say(text, "mad");
        self.hear(text);
        self.tally("dreams");
      } else {
        self.say("It slips away as you wake: water, a door, a name.", "info");
      }
      return null;
    },
    end_pages: function (won) {
      const self = this;
      let w, p, f, leader, pages, paper, text, t, honours, key, need, case$, mem, x, rng, after, fate, n;
      { const $660 = self.world, $661 = self.p, $662 = self.flags;
        w = $660;
        p = $661;
        f = $662;
      }
      leader = $get($get(w, "people"), $get(w, "leader"));
      pages = [];
      if ($T(won)) {
        if ($in("leader_dead", f)) {
          fate = $fmt("%s, %s, was found dead on Hallowe'en night. Heart failure, says the coroner.", [$get(leader, "name"), $get(leader, "title")]);
        } else if ($in("unmasked", f)) {
          fate = $fmt("%s, %s, has left Arkham suddenly, 'for reasons of health'.", [$get(leader, "name"), $get(leader, "title")]);
        } else {
          fate = $fmt("%s, %s, has made a generous gift to the Sanitarium, and was photographed smiling.", [$get(leader, "name"), $get(leader, "title")]);
        }
        paper = ["THE ARKHAM ADVERTISER", "Sunday, November 1st, 1925", $mul("-", 50), "GAS MAIN BLAMED FOR LIGHTS ON RIVER ISLAND", ""];
        for (const $663 of ["Rivertown residents who reported green lights, singing and 'a noise like the sky tearing' on the river island last night may rest easy: it was a gas main, says the city engineer. There is no gas main on the island.", fate, "Miskatonic University reports Professor Ashcroft still missing. A memorial service is planned."]) {
          text = $663;
          paper = $iadd(paper, $add(wrap(text, 50), [""]));
        }
        $n.append(paper, "(Turn the page: the case file.)");
        $n.append(pages, $n.join("\n", paper));
        t = self.tallies;
        honours = [];
        for (const $664 of CASE_HONOURS) {
          const $665 = $u($664);
          key = $665[0];
          need = $665[1];
          text = $665[2];
          n = t.get(key, 0);
          if ($ge(n, need)) {
            $n.append(honours, [(n / $b.float(need)), $mod(text, n)]);
          }
        }
        if (!$T(self.fallen)) {
          $n.append(honours, [2.0, "Lost No One"]);
        }
        if ($ge($get(p, "san"), $mul($mul(0.8, $get($get(p, "chars"), "POW")), 5))) {
          $n.append(honours, [1.5, $fmt1("Kept Their Wits (Sanity %d)", $get(p, "san"))]);
        }
        if (($in("unmasked", f) || $in("leader_dead", f))) {
          $n.append(honours, [1.4, "Unmasked the Master"]);
        }
        if ((self.turn < (DEADLINE - DAY))) {
          $n.append(honours, [1.2, "With a Day to Spare"]);
        }
        $n.sort(honours, ((h) => -$get(h, 0)), null);
        case$ = ["CASE FILE: THE ASHCROFT MANUSCRIPT", $mul("-", 50), $fmt("Closed by %s, %s.", [$get(p, "name"), $n.lower($get(p, "occ"))]), ""];
        case$ = $iadd(case$, $or((($666) => {
          const $r = [];
          let h;
          for (const $667 of $666) {
            h = $667;
            $r.push(("  * " + $get(h, 1)));
          }
          return $r;
        })($slice(honours, null, 5)), () => ["  * Closed the Door"]));
        case$ = $iadd(case$, ["", $fmt1("Leaves recovered: 4 of 4.   Sanity lost, all told: %d.", t.get("san_lost", 0)), "", "(Turn the page.)"]);
        $n.append(pages, $n.join("\n", case$));
      } else {
        $n.append(pages, $fmt1("MIDNIGHT, HALLOWE'EN.\n\nOn the river island the Pale Lantern sings,\nand the door in the stone opens.\n\nWhat comes through is not a thing that Arkham\nwill survive, or remember.\n\nLeaves returned to Dr. Armitage: %d of 4.\n\n(Turn the page.)", $b.len(self.returned)));
      }
      if ($T(self.fallen)) {
        mem = ["IN MEMORIAM", $mul("-", 50), ""];
        for (const $668 of self.fallen) {
          x = $668;
          mem = $iadd(mem, wrap($fmt("%s, %s. %s, %s.", [$get(x, "name"), $n.lower($get(x, "occ")), (($get(x, "why") === "dead") ? "Died" : "Committed to the Arkham Sanitarium"), $get(x, "date")]), 50));
        }
        mem = $iadd(mem, $add([""], wrap("They read the books, and asked the questions, and went down the stairs.", 50)));
        mem = $iadd(mem, ["", "(Turn the page.)"]);
        $n.append(pages, $n.join("\n", mem));
      }
      if ($T(won)) {
        rng = random.Random($fmt1("%s:after", $get(w, "seed")));
        after = ["WHAT BECAME OF ARKHAM", $mul("-", 50), ""];
        for (const $669 of ["Dr. Armitage locked the Ashcroft manuscript in the restricted stacks, and changed the lock, and then changed it again.", fill("{landlady_full} kept your room on French Hill just as you left it, and still won't let anyone else have it.", w), fill("{boatman_full} won't row anyone to the island now, not for any money.", w), fill("{sexton_full} got his dog. It won't go near the {fam} mausoleum either.", w)]) {
          text = $669;
          after = $iadd(after, wrap(text, 50));
        }
        if ((!$in("leader_dead", f) && !$in("unmasked", f))) {
          after = $iadd(after, wrap($fmt1("%s will be at the Christmas charity ball, smiling.", $get(leader, "name")), 50));
        }
        after = $iadd(after, $add([""], wrap(rng.choice(EPILOGUE_HOOKS), 50)));
        after = $iadd(after, ["", "Press N for a new case, or Escape to walk", "Arkham a while longer."]);
        $n.append(pages, $n.join("\n", after));
      } else {
        $set(pages, -1, $n.replace($get(pages, -1), "(Turn the page.)", "Press N for a new case."));
      }
      return pages;
    },
    STAY: "Keep walking Arkham",
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Casebook: to do, particulars, suspects", $attr(self, "casebook")], ["Journal", $attr(self, "journal")], ["Investigator", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Reload", $attr(self, "reload")]];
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
      if ($in(t, WATER)) {
        return ((a.kind === "city") && $get(self.p, "boat"));
      }
      return ($in(t, WALKABLE) && !(t === "stairs_up" || t === "stairs_down" || t === "exit" || t === "steam" || t === "angle"));
    },
    light_radius: function () {
      const self = this;
      let a, ph;
      a = self.area;
      if ($T(a.dark)) {
        return ($T($get(self.p, "items").get("flashlight")) ? 6 : 2);
      }
      if ((a.kind !== "city")) {
        return null;
      }
      ph = self.phase();
      return ((ph === "day") ? null : ((ph === "dawn" || ph === "dusk") ? 9 : 4));
    },
    MAP_LABEL_ZOOM: 7,
    map_colour: function (a, x, y, t) {
      const self = this;
      return ((t === "door") ? "#e05040" : ((t === "lamp") ? "#f0e080" : $get(self.avg, t)));
    },
    map_label: function (a, x, y) {
      const self = this;
      return $in($get($get(a.grid, y), x), ["door", "tomb", "statue", "cave"]);
    },
    map_title: function (a) {
      const self = this;
      return "Arkham, Massachusetts   (red: doors; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, here, near, left, w, lines, things, n, v, best, cond, ins;
      p = self.p;
      a = self.area;
      here = ((a.kind !== "city") ? a.name : ("Arkham: " + district(...self.pos)));
      near = (($670) => {
        const $r = [];
        let dx, dy;
        for (const $671 of $670) {
          const $672 = $u($671);
          dx = $672[0];
          dy = $672[1];
          if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
          $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($T(near) && (a.kind === "city"))) {
        here = $iadd(here, (", by " + $get(near, 0)));
      }
      self.shell.set_status(cap(here));
      left = Math.max(0, (DEADLINE - self.turn));
      self.shell.set_clock($fmt("%s   (%d days to Hallowe'en)", [self.date_text(), Math.floor(left / DAY)]));
      w = self.weapon();
      lines = [$get(p, "name"), $get(p, "occ"), "", $fmt("HP     %2d/%-2d MP %d/%d", [$max2(0, $get(p, "hp")), self.max_hp(), $get(p, "mp"), self.max_mp()]), $fmt("Sanity %2d/%-2d Luck %d", [$get(p, "san"), self.max_san(), self.luck()]), $fmt("Cash   $%-5d Bank $%d", [$get(p, "cash"), $get(p, "savings")]), "", "Holding", $fmt("  %s (%s%s)", [$get(p, "weapon"), w.dmg, ($T(w.ammo) ? $fmt(", %d/%d", [$get(p, "loaded").get($get(p, "weapon"), 0), w.cap]) : "")])];
      things = [];
      for (const $673 of $b.sorted($get(p, "items").items(), null, null)) {
        const $674 = $u($673);
        n = $674[0];
        v = $674[1];
        if ($T(v)) {
          $n.append(things, $fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
      }
      if ($T($get(p, "boat"))) {
        $n.append(things, "a rowboat");
      }
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($675) => {
          const $r = [];
          let t;
          for (const $676 of $675) {
            t = $676;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      if ($T($get(p, "spells"))) {
        lines = $iadd(lines, $add(["Spells"], (($677) => {
          const $r = [];
          let s;
          for (const $678 of $677) {
            s = $678;
            $r.push(("  " + s));
          }
          return $r;
        })($get(p, "spells"))));
      }
      lines = $iadd(lines, ["", $fmt1("Leaves  %d/4 with Armitage", $b.len(self.returned))]);
      if ($T(self.leaves)) {
        $n.append(lines, $fmt1("  carrying %d", $b.len(self.leaves)));
      }
      best = $slice($b.sorted((($679) => {
        const $r = [];
        let s;
        for (const $680 of $679) {
          s = $680;
          if (!((s !== "Cthulhu Mythos"))) continue;
          $r.push(s);
        }
        return $r;
      })($get(p, "skills")), ((s) => -($get($get(p, "skills"), s))), null), null, 6);
      lines = $iadd(lines, $add(["", "Best skills"], (($681) => {
        const $r = [];
        let s;
        for (const $682 of $681) {
          s = $682;
          $r.push($fmt("  %-14s%3d%%", [s, $get($get(p, "skills"), s)]));
        }
        return $r;
      })(best)));
      if ($T($get($get(p, "skills"), "Cthulhu Mythos"))) {
        $n.append(lines, $fmt("  %-14s%3d%%", ["Cthulhu Mythos", $get($get(p, "skills"), "Cthulhu Mythos")]));
      }
      self.show_panel(lines);
      cond = [];
      ins = $get(p, "insane");
      if ($T(ins)) {
        $n.append(cond, $get($d(["faint", "FAINTED", "panic", "PANIC", "babble", "BABBLING", "hallucinate", "HALLUCINATING"]), $get(ins, "kind")));
      }
      if ($T($get(p, "disorder"))) {
        $n.append(cond, $n.upper($get(p, "disorder")));
      }
      if ((self.rite != null)) {
        $n.append(cond, "CHANTING THE RITE");
      }
      if ($T($get(p, "held"))) {
        $n.append(cond, "HELD");
      }
      if ((($683) => (0 < $683) && ($683 <= Math.floor(self.max_hp() / 3)))($get(p, "hp"))) {
        $n.append(cond, "BADLY HURT");
      }
      if (($get(p, "san") <= Math.floor(self.max_san() / 4))) {
        $n.append(cond, "FRAYED");
      }
      if (($T(a.dark) && !($T($get(p, "items").get("flashlight"))))) {
        $n.append(cond, "IN THE DARK");
      }
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = ((((a.kind === "city") && (district(...self.pos) === "the river island")) || $eq($slice(a.key, null, 2), ["dun", "vault"])) ? "island" : $get(TUNE_OF, a.kind));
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
      self.open_menu("Abandon this case and start a new one?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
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
      let x, y;
      {
        const $684 = self.pos;
        const $685 = $u($684);
        x = $685[0];
        y = $685[1];
      }
      return ($in($get($get(self.area.grid, y), x), WATER) ? "boat" : "investigator");
    },
    mob_tile: function (m) {
      const self = this;
      let ins;
      ins = $get(self.p, "insane");
      if (($T(ins) && ($get(ins, "kind") === "hallucinate") && !$T(m.hostile))) {
        return $get(["ghoul", "deepone", "zombie", "witch"], $mod($b.id(m), 4));
      }
      return m.tile;
    },
  });
  $M.Game = Game;
  make_folk = (world, rng, i, x, y) => {
    let sex, tile, first, name, job, line, extra, m, r, lid, news;
    sex = rng.choice("MF");
    tile = rng.choice((($686) => {
      const $r = [];
      let t;
      for (const $687 of $686) {
        t = $687;
        if (!($eq(($n.startswith(t, "woman") || (t === "flapper")), (sex === "F")))) continue;
        $r.push(t);
      }
      return $r;
    })(TOWNSFOLK_TILES));
    first = rng.choice(((sex === "M") ? MALE : FEMALE));
    name = $fmt("%s %s", [first, rng.choice(SURNAMES)]);
    {
      const $688 = rng.choice(JOBS);
      const $689 = $u($688);
      job = $689[0];
      line = $689[1];
      extra = $689[2];
    }
    if (($mod(i, 9) === 4)) {
      { const $690 = "police", $691 = "policeman", $692 = "I walk a beat. Keep out of trouble.", $693 = $d([]);
        tile = $690;
        job = $691;
        line = $692;
        extra = $693;
      }
    }
    m = Mob(tile, name, x, y);
    m.title = (!$in($get(job, 0), "aeiou") ? ("a " + job) : ("an " + job));
    m.greet = rng.choice(GREETINGS);
    r = rng.random();
    if ((r < 0.45)) {
      lid = rng.choice($get(world, "leads"));
      news = fill($get(RUMOURS, lid), world);
    } else if ((r < 0.7)) {
      news = rng.choice(CULT_RUMOURS);
    } else {
      news = rng.choice(TIPS);
    }
    m.talk = $d(["job", line, "news", news]);
    m.talk.update(extra);
    m.roam = new $S(["street", "grass"]);
    m.home = [x, y];
    m.night_owl = (i < 4);
    return m;
  };
  $M.make_folk = make_folk;
}
