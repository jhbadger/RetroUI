// Written by tools/port_tilerpg.py from the Python TileRPG game lazarus: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, math, random, re, namedtuple, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, wrap, art_pixels, disc, grid_of, mix, rect, shade, speckle, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, DUE, NIGHT_TAKE, WALKABLE, OPAQUE, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, d100, STATS, SAVES, SKILL_BONUS, SKILLS, CLASSES, CLASS_TWEAK, LOADOUTS, TRINKETS, PATCHES, PANIC, CONDITIONS, WOUNDS, ADJ, CLOSE, LONG, EXTREME, Weapon, WEAPONS, Armour, ARMOUR, ITEMS, _w, _info, _a, AMMO, _ammo, _gun, EVIDENCE, Monster, MONSTERS, FIRST_M, FIRST_F, SURNAMES, person_name, BYES, HEALTH, NUMBERS, PERSON_SHAPES, SKIN, EYE, person, CREW_LOOKS, PEOPLE, _cls, _hair, _shirt, _pants, _n, _name, _shape, _pal, ART, FLOOR_ITEMS, plate, grating, wallpanel, ice, stars, draw_terrain, THEME_NAMES, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, COR_X, COR_Y, PLAZA, AIRLOCK, UMBILICAL, LIFT, BULKHEAD, SLUICE, SITES, BIG_SITES, block_rect, district, make_city, ROOMS, ROOM_TILES, HATCH_LEADS, SAFE_PLACES, BUNKS, make_interior, ROLES, MIMIC_ROLES, COMPANIONS, SAVEABLE, SHOPS, make_people, make_person, fill, TOPICS, ROLE_TALK, TELLS, ERRAND_WORDS, ERRANDS, Lead, LEADS, THEMES, LEVEL_NAMES, STASHES, RUMOURS, LORE, generate_world, Area, Mob, make_monster, role_talk, make_dungeon, CLUES, MUSIC, TUNE_OF, TITLE, BANNER, BANNER_FONT, MENU_SELECT, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, an, _skin, _sex;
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
  disc = $req("art").disc;
  grid_of = $req("art").grid_of;
  mix = $req("art").mix;
  rect = $req("art").rect;
  shade = $req("art").shade;
  speckle = $req("art").speckle;
  stone_blocks = $req("art").stone_blocks;
  $M.art_pixels = art_pixels;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.mix = mix;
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
  SAVE_FILE = "lazarus";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2000, 1, 1, 8, 0);
  $M.START = START;
  DUE = ((3 * DAY) + (12 * 60));
  $M.DUE = DUE;
  NIGHT_TAKE = 2;
  $M.NIGHT_TAKE = NIGHT_TAKE;
  WALKABLE = new $S(["deck", "grate", "plaza", "hazard", "dockfloor", "lamp", "hatch", "lift", "downhatch", "bulkhead", "umbilical", "sluice", "airlock", "floor", "tilef", "carpet", "mesh", "exit", "pew_gap", "stairs_down", "stairs_up", "dfloor", "slush", "crevasse", "steam", "rad", "blood", "breach", "water", "sludge", "throat"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["hull", "module", "module2", "module3", "pipes", "crates", "foam"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  CITY_GROUND = new $S(["deck", "grate", "plaza", "hazard", "dockfloor", "lamp"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "tilef", "carpet", "mesh", "pew_gap"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "slush", "crevasse", "steam", "rad", "blood", "breach", "water", "sludge", "throat", "stairs_up", "stairs_down"]);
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
  d100 = (rng = random) => {
    return $add($mul(rng.randint(0, 9), 10), rng.randint(0, 9));
  };
  $M.d100 = d100;
  STATS = ["Strength", "Speed", "Intellect", "Combat"];
  $M.STATS = STATS;
  SAVES = ["Sanity", "Fear", "Body"];
  $M.SAVES = SAVES;
  SKILL_BONUS = $d([1, 10, 2, 15, 3, 20]);
  $M.SKILL_BONUS = SKILL_BONUS;
  SKILLS = $d(["Linguistics", [1, [], "languages, and the marks on the Reliquary"], "Zoology", [1, [], "animals, and what used to be animals"], "Botany", [1, [], "plants: hydroponics"], "Geology", [1, [], "ice and rock: where the Dig goes, and why"], "Industrial Equipment", [1, [], "lifts, cutters, crowbars, heavy doors"], "Jury-Rigging", [1, [], "making do: a fix with what's to hand"], "Chemistry", [1, [], "what's in the jar, and what it does"], "Computers", [1, [], "terminals, logs and files"], "Zero-G", [1, [], "vacuum, vaccsuits and no gravity"], "Mathematics", [1, [], "numbers, and patterns in them"], "Archaeology", [1, [], "old things, and who made them"], "Theology", [1, [], "gods, prayer, and comfort"], "Military Training", [1, [], "drill: guns, and keeping your head"], "Rimwise", [1, [], "the seedy side of the Rim: haggling, contraband"], "Athletics", [1, [], "running, climbing, a hard shove"], "Psychology", [2, ["Linguistics"], "calming people, and reading them"], "Pathology", [2, ["Zoology"], "disease, and what's wrong with a body"], "Field Medicine", [2, ["Zoology", "Military Training"], "stopping the bleeding, setting bones"], "Ecology", [2, ["Botany"], "how living things fit together"], "Asteroid Mining", [2, ["Geology"], "mines, drills and blasting"], "Mechanical Repair", [2, ["Industrial Equipment", "Jury-Rigging"], "fixing machines properly"], "Explosives", [2, ["Jury-Rigging", "Chemistry", "Geology"], "setting charges so they do what you want"], "Pharmacology", [2, ["Chemistry"], "drugs: doses and mixtures"], "Hacking", [2, ["Computers"], "getting into what's locked"], "Piloting", [2, ["Zero-G", "Mathematics"], "flying a ship"], "Physics", [2, ["Mathematics"], "energy, radiation, the reactor"], "Mysticism", [2, ["Archaeology", "Theology"], "the hidden, the sung, the unsaid"], "Firearms", [2, ["Military Training", "Rimwise"], "shooting straight"], "Hand-to-Hand Combat", [2, ["Military Training", "Athletics", "Rimwise"], "fighting up close"], "Sophontology", [3, ["Psychology"], "minds that aren't human"], "Exobiology", [3, ["Pathology"], "life that isn't from anywhere"], "Surgery", [3, ["Field Medicine", "Pathology"], "cutting into the living, and the dead"], "Engineering", [3, ["Mechanical Repair", "Explosives"], "the station's guts: reactor, scrubbers, clamps"], "Artificial Intelligence", [3, ["Hacking"], "VESPER, the station mind"], "Xenoesotericism", [3, ["Mysticism"], "what the Psalm is for"], "Command", [3, ["Firearms", "Hand-to-Hand Combat"], "giving orders people follow"]]);
  $M.SKILLS = SKILLS;
  CLASSES = $d(["Marine", $d(["stats", $d(["Combat", 10]), "saves", $d(["Body", 10, "Fear", 20]), "wounds", 3, "skills", ["Military Training", "Athletics"], "trauma", "Whenever you Panic, anyone with you must keep their nerve or run.", "desc", "Handy in a fight, and paid to be. +10 Combat, +10 Body, +20 Fear, and a Wound to spare.", "specs", $d(["Rifleman", ["Firearms"], "Breacher", ["Hand-to-Hand Combat"], "Old hand", ["Rimwise", "Zero-G"]])]), "Android", $d(["stats", $d(["Intellect", 20]), "saves", $d(["Fear", 60]), "wounds", 3, "skills", ["Linguistics", "Computers", "Mathematics"], "trauma", "People don't trust what doesn't blink. Winning a survivor round is harder, but you don't breathe, and the Psalm finds nothing in you to hollow out.", "desc", "Cold, inhuman, and unnerving to be near. +20 Intellect, -10 to one Stat, +60 Fear, a Wound to spare. No air needed.", "specs", $d(["Systems", ["Hacking"], "Medical", ["Zoology", "Chemistry"], "Security", ["Military Training", "Athletics"]])]), "Scientist", $d(["stats", $d(["Intellect", 10]), "saves", $d(["Sanity", 30]), "wounds", 2, "skills", [], "trauma", "Whenever you fail a Sanity Save, whoever is with you loses their nerve too.", "desc", "A doctor, a researcher, someone who wants to cut it open and see. +10 Intellect, +5 to one Stat, +30 Sanity.", "specs", $d(["Physician", ["Zoology", "Field Medicine", "Surgery", "Chemistry"], "Xenobiologist", ["Zoology", "Pathology", "Exobiology", "Botany"], "Cyberneticist", ["Computers", "Hacking", "Artificial Intelligence", "Mathematics"], "Archaeologist", ["Archaeology", "Mysticism", "Xenoesotericism", "Linguistics"]])]), "Teamster", $d(["stats", (($9) => {
    const $r = new $D();
    let s;
    for (const $10 of $9) {
      s = $10;
      $r.set(s, 5);
    }
    return $r;
  })(STATS), "saves", (($11) => {
    const $r = new $D();
    let s;
    for (const $12 of $11) {
      s = $12;
      $r.set(s, 10);
    }
    return $r;
  })(SAVES), "wounds", 2, "skills", ["Industrial Equipment", "Zero-G"], "trauma", "Once a day you may take Advantage on a Panic Check: you've seen worse. Probably.", "desc", "Rough and tumble blue-collar spacer: mechanic, miner, pilot. +5 to every Stat, +10 to every Save.", "specs", $d(["Mechanic", ["Jury-Rigging", "Mechanical Repair"], "Miner", ["Geology", "Explosives"], "Pilot", ["Mathematics", "Piloting"]])])]);
  $M.CLASSES = CLASSES;
  CLASS_TWEAK = $d(["Android", ["Speed", -10], "Scientist", ["Intellect", 5]]);
  $M.CLASS_TWEAK = CLASS_TWEAK;
  LOADOUTS = $d(["Marine", [["battle dress", ["pulse rifle", "pulse rifle mag", "pulse rifle mag", "flashlight"]], ["battle dress", ["combat shotgun", "shotgun shells", "first aid kit", "flashlight"]], ["fatigues", ["revolver", "revolver rounds", "frag grenade", "cigarettes"]], ["battle dress", ["smg", "smg mag", "smg mag", "stimpak"]], ["heavy battle dress", ["boarding axe", "flamethrower", "flashlight"]]], "Android", [["vaccsuit", ["revolver", "revolver rounds", "portable terminal", "flashlight"]], ["hazard suit", ["revolver", "first aid kit", "flashlight", "infrared goggles"]], ["crew attire", ["stun baton", "medscanner", "chemlights"]], ["crew attire", ["tranq pistol", "lockpick set", "flashlight"]], ["vaccsuit", ["smart rifle", "smart rifle mag", "infrared goggles"]]], "Scientist", [["hazard suit", ["tranq pistol", "bioscanner", "flashlight"]], ["lab coat", ["scalpel", "medscanner", "stimpak", "flashlight"]], ["vaccsuit", ["foam gun", "first aid kit", "radiation pills", "flashlight"]], ["scrubs", ["scalpel", "automed", "first aid kit", "chemlights"]], ["hazard suit", ["flamethrower", "stimpak", "flashlight"]]], "Teamster", [["vaccsuit", ["laser cutter", "patch kit", "assorted tools", "flashlight"]], ["vaccsuit", ["revolver", "revolver rounds", "crowbar", "flashlight"]], ["work clothes", ["nail gun", "assorted tools", "headlamp"]], ["hazard suit", ["vibechete", "assorted tools", "flashlight"]], ["crew attire", ["flare gun", "crowbar", "stimpak", "whiskey"]]]]);
  $M.LOADOUTS = LOADOUTS;
  TRINKETS = ["a cigarette case with a dent the shape of a bullet", "a photo of a dog that died on Titan", "a deck of cards, two of them jokers, one of them blank", "a tin harmonica that only plays sharp", "a jar of soil from a planet that was strip-mined", "an ivory die with no sixes", "a pamphlet: KNOW YOUR RIGHTS AS A CONTRACTOR (all pages blank)", "a child's drawing of a ship, in crayon", "a wristwatch that runs backwards", "a rosary of spent shell casings", "a fossil fish, from a moon with no water", "a badge from a company that went bankrupt", "a lighter engraved 'FOR THE NEXT ONE'", "a plastic saint, glow-in-the-dark", "a Rubik's cube with the stickers peeled off", "half a love letter"];
  $M.TRINKETS = TRINKETS;
  PATCHES = ["'NOT PAID ENOUGH FOR THIS'", "a skull and crossed wrenches", "'LAST ONE OUT, KILL THE LIGHTS'", "a blood type: O NEG", "'EAT THE RICH'", "a smiling sun, glow-in-the-dark", "'I SURVIVED THE KESSLER RUN'", "a black cat", "'DO NOT RESUSCITATE'", "'COMPANY PROPERTY'", "a pair of dice, snake eyes", "'ASK ME ABOUT MY CONTRACT'"];
  $M.PATCHES = PATCHES;
  PANIC = $d([1, ["ADRENALINE RUSH", "Your head goes clear and cold. Advantage on everything for a while, and some of the Stress burns off."], 2, ["NERVOUS", "Your hands won't stop shaking. +1 Stress."], 3, ["JUMPY", "Every shadow moves. +1 Stress, and anyone with you is rattled."], 4, ["OVERWHELMED", "It's too much. Disadvantage on everything for a while, and your Minimum Stress goes up."], 5, ["COWARD", "New Condition: you must make a Fear Save to fight, or you run."], 6, ["FRIGHTENED", "New Condition: when you see what did this to you, Fear Save [-] or 1d5 Stress."], 7, ["NIGHTMARES", "New Condition: sleep is hard. Disadvantage on Rest Saves."], 8, ["LOSS OF CONFIDENCE", "New Condition: you lose a Skill's bonus. You can't remember how."], 9, ["SHAKING HANDS", "New Condition: Disadvantage on Combat."], 10, ["DOOMED", "New Condition: you feel cursed. Your Critical Successes are Critical Failures."], 11, ["PARANOID", "New Condition: anyone could be one of them. Disadvantage on winning people round."], 12, ["HAUNTED", "New Condition: the Psalm has your name now. It sings to you every night."], 13, ["DEATH WISH", "For the next day, you go for anything hostile you see unless you make a Sanity Save."], 14, ["PROPHETIC VISION", "You see something true, and it won't stop showing you. Minimum Stress +2."], 15, ["CATATONIC", "You stop. For a while you can't move at all. Some of the Stress goes away with you."], 16, ["RAGE", "Advantage on damage, for an hour, and you scare the people near you."], 17, ["SPIRALING", "New Condition: your Panic Checks are at Disadvantage."], 18, ["COMPOUNDING PROBLEMS", "Roll twice on this table, and your Minimum Stress goes up."], 19, ["HEART ATTACK", "Your chest locks. One fewer Wound you can take, Disadvantage for hours, and your Minimum Stress goes up."], 20, ["RETIRE", "You're done. You can't do this any more. You lock yourself in a cryopod and you do not come out."]]);
  $M.PANIC = PANIC;
  CONDITIONS = $d(["coward", "COWARD: Fear Save to fight", "frightened", "FRIGHTENED: of the hollowed", "nightmares", "NIGHTMARES: [-] on Rest Saves", "shaky", "SHAKING HANDS: [-] on Combat", "doomed", "DOOMED: crits turn bad", "paranoid", "PARANOID: [-] winning people round", "haunted", "HAUNTED: the Psalm comes at night", "spiraling", "SPIRALING: [-] on Panic Checks", "lost_skill", "LOSS OF CONFIDENCE: a Skill gone", "ankle", "SPRAINED ANKLE: [-] on Speed", "leg", "BROKEN LEG: [-] on Speed", "arm", "BROKEN ARM: [-] on Combat and fixing", "ribs", "BROKEN RIBS: [-] on Strength", "concussion", "CONCUSSION: [-] on Intellect", "bullet", "BULLET LODGED: needs surgery", "burns", "BURNS: [-] on Body Saves", "eyes", "EYES GOUGED: you can barely see"]);
  $M.CONDITIONS = CONDITIONS;
  WOUNDS = $d(["Blunt Force", [["Knocked down", 0, 0, null, 0, 0, 1], ["Winded", 0, 0, null, 0, 0, 3], ["Sprained ankle", 0, 1, "ankle", 0, 0, 0], ["Concussion", 0, 1, "concussion", 0, 0, 0], ["Leg broken", 0, 2, "leg", 1, 0, 0], ["Arm broken", 0, 2, "arm", 1, 0, 0], ["Ribs snapped", 0, 2, "ribs", 1, 0, 0], ["Back broken", 0, 3, null, 2, 0, 10], ["Skull fractured", 0, 3, "concussion", 2, 0, 10], ["Neck broken", 0, 4, null, 0, 0, 0]], "Bleeding", [["Grazed", 0, 0, null, 0, 0, 0], ["Bleeding", 1, 0, null, 0, 0, 0], ["Blood in your eyes", 0, 0, null, 0, 0, 3], ["Laceration", 1, 1, null, 1, 0, 0], ["Major cut", 2, 1, null, 1, 0, 0], ["Fingers severed", 3, 2, "arm", 2, 0, 0], ["Hand severed", 4, 2, "arm", 2, 1, 0], ["Limb severed", 5, 3, null, 3, 1, 0], ["Artery cut", 6, 3, null, 3, 0, 0], ["Throat opened", 0, 4, null, 0, 0, 0]], "Gunshot", [["Grazed, knocked down", 0, 0, null, 0, 0, 1], ["Lots of blood", 0, 0, null, 1, 0, 0], ["Broken rib", 0, 1, "ribs", 0, 0, 0], ["Fractured arm", 0, 1, "arm", 1, 0, 0], ["Internal bleeding", 2, 2, null, 1, 0, 0], ["Bullet lodged", 0, 2, "bullet", 1, 0, 0], ["Shot through the neck", 3, 2, null, 2, 0, 0], ["Limb shredded", 4, 3, null, 3, 1, 0], ["Sucking chest wound", 5, 3, null, 3, 0, 0], ["Headshot", 0, 4, null, 0, 0, 0]], "Fire", [["Hair burnt", 0, 0, null, 0, 0, 0], ["An ugly scar", 0, 0, null, 0, 1, 0], ["Singed", 0, 0, null, 0, 0, 2], ["A large burn", 0, 1, "burns", 1, 0, 0], ["Third-degree burns", 0, 2, "burns", 2, 0, 0], ["A major burn", 0, 2, "burns", 2, 1, 0], ["Skin grafts needed", 0, 2, "burns", 2, 1, 5], ["Your arm is on fire", 0, 3, "burns", 3, 0, 0], ["You're on fire", 0, 3, "burns", 3, 1, 0], ["Engulfed in flame", 0, 4, null, 0, 0, 0]], "Gore", [["You vomit", 0, 0, null, 0, 0, 2], ["An awful scar", 0, 0, null, 0, 1, 0], ["A finger mangled", 0, 1, "arm", 1, 0, 0], ["An eye gouged out", 0, 2, "eyes", 2, 1, 0], ["Flesh ripped away", 2, 2, null, 2, 0, 0], ["Ribs torn open", 3, 2, "ribs", 2, 1, 0], ["A limb torn off", 5, 3, null, 3, 1, 0], ["Impaled", 6, 3, null, 3, 1, 0], ["Opened up", 7, 3, null, 3, 1, 0], ["Torn apart", 0, 5, null, 0, 0, 0]]]);
  $M.WOUNDS = WOUNDS;
  { const $13 = 1, $14 = 4, $15 = 10, $16 = 18;
    ADJ = $13;
    CLOSE = $14;
    LONG = $15;
    EXTREME = $16;
  }
  $M.ADJ = ADJ;
  $M.CLOSE = CLOSE;
  $M.LONG = LONG;
  $M.EXTREME = EXTREME;
  Weapon = namedtuple("Weapon", "price reach dmg shots ammo wound special");
  $M.Weapon = Weapon;
  WEAPONS = $d(["fists", Weapon(0, ADJ, "str", 0, null, "Blunt Force", "melee"), "crowbar", Weapon(25, ADJ, "1d5", 0, null, "Blunt Force", "melee"), "assorted tools", Weapon(20, ADJ, "1d5", 0, null, "Blunt Force", "melee"), "scalpel", Weapon(50, ADJ, "1d5", 0, null, "Bleeding", "melee"), "stun baton", Weapon(150, ADJ, "1d5", 0, null, "Blunt Force", "melee stun"), "boarding axe", Weapon(150, ADJ, "2d10", 0, null, "Gore", "melee"), "vibechete", Weapon(1000, ADJ, "3d10", 0, null, "Gore", "melee aa"), "hand welder", Weapon(250, ADJ, "1d10", 0, null, "Fire", "melee fire"), "revolver", Weapon(750, CLOSE, "1d10+1", 6, "revolver rounds", "Gunshot", ""), "tranq pistol", Weapon(250, CLOSE, "1d5", 6, "tranq darts", "Blunt Force", "tranq"), "nail gun", Weapon(150, CLOSE, "1d5", 32, "nail cartridge", "Bleeding", ""), "smg", Weapon(1000, LONG, "2d10", 5, "smg mag", "Gunshot", ""), "combat shotgun", Weapon(1400, CLOSE, "4d10", 4, "shotgun shells", "Gunshot", "far"), "pulse rifle", Weapon(2400, LONG, "3d10", 5, "pulse rifle mag", "Gunshot", ""), "smart rifle", Weapon(5000, EXTREME, "4d10", 3, "smart rifle mag", "Gunshot", "aa close-"), "flamethrower", Weapon(4000, CLOSE, "2d10", 4, "fuel canister", "Fire", "fire"), "flare gun", Weapon(25, LONG, "1d5", 2, "flares", "Fire", "fire flare"), "foam gun", Weapon(500, CLOSE, "1", 3, "foam cartridge", "Blunt Force", "stick"), "laser cutter", Weapon(1200, LONG, "1d100", 6, "battery", "Gore", "slow"), "frag grenade", Weapon(400, CLOSE, "3d10", 0, null, "Fire", "blast")]);
  $M.WEAPONS = WEAPONS;
  Armour = namedtuple("Armour", "price ap dr air protects heavy");
  $M.Armour = Armour;
  ARMOUR = $d(["crew attire", Armour(100, 1, 0, 0, "", false), "lab coat", Armour(100, 1, 0, 0, "", false), "scrubs", Armour(100, 1, 0, 0, "", false), "fatigues", Armour(200, 2, 0, 0, "", false), "work clothes", Armour(200, 2, 0, 0, "cold", false), "vaccsuit", Armour(10000, 3, 0, 720, "vac cold rad", true), "hazard suit", Armour(4000, 5, 0, 60, "vac cold rad", false), "battle dress", Armour(2000, 7, 0, 0, "", false), "heavy battle dress", Armour(12000, 10, 3, 60, "vac rad", true)]);
  $M.ARMOUR = ARMOUR;
  ITEMS = $d(["flashlight", ["a flashlight: light, ten metres of it", 30], "headlamp", ["a headlamp: light, and your hands free", 30], "chemlights", ["chemlights: a dim green glow for an hour each", 5], "first aid kit", ["a first aid kit: stops bleeding, patches you up", 75], "stimpak", ["a stimpak: 1d10 Health, -1 Stress, Advantage a while. Too many and your heart stops", 1000], "automed", ["automed nanopills: Advantage healing up when you rest", 300], "sedatives", ["sedatives: -1d5 Stress, but you'll be slow", 150], "radiation pills", ["radiation pills: shrug off radiation for a while", 200], "medscanner", ["a medscanner: is that person alive, inside?", 8000], "bioscanner", ["a bioscanner: life signs, through walls", 3000], "infrared goggles", ["infrared goggles: see heat. The hollowed are cold", 1500], "patch kit", ["a patch kit: seals a punctured suit", 200], "oxygen tank", ["an oxygen tank: an hour more air in a suit", 50], "assorted tools", ["assorted tools: wrenches, spanners, screwdrivers (and a weapon, in a pinch)", 20], "electronic tools", ["an electronic tool set: [+] fixing and wiring", 100], "lockpick set", ["a lockpick set: [+] on locked doors and keypads", 40], "portable terminal", ["a portable terminal: [+] hacking", 1500], "crowbar", ["a crowbar: [+] forcing doors (and a weapon)", 25], "mining charges", ["mining charges and a detonator: enough to bring down a tunnel", 500], "mylar blanket", ["a mylar blanket: warmth, in the cold", 10], "mre", ["an MRE: a day's food, if not a good one", 10], "cigarettes", ["cigarettes: [+] on your next Rest Save", 5], "whiskey", ["a bottle of whiskey: [+] on your next Rest Save", 20], "frag grenade", ["a frag grenade: throw it (F)", 400], "spare filter", ["a CO2 scrubber filter cartridge, still sealed", 0], "blasting key", ["the key to the Blasting Store", 0], "director's card", ["the Director's keycard", 0], "the tooth", ["a curved thing like a tooth as long as your forearm, warm, humming", 0], "dog tags", ["a pair of dog tags", 0], "insulin", ["a box of insulin pens", 0], "music box", ["a child's music box", 0], "photo", ["a photograph in a cracked frame", 0], "wedding ring", ["a wedding ring on a chain", 0]]);
  $M.ITEMS = ITEMS;
  for (const $17 of WEAPONS.items()) {
    const $18 = $u($17);
    _w = $18[0];
    _info = $18[1];
    if ((!$in(_w, ITEMS) && (_w !== "fists"))) {
      $set(ITEMS, _w, [$fmt("a %s: %s, %s damage%s", [_w, $get($d([ADJ, "close in", CLOSE, "close range", LONG, "long range", EXTREME, "extreme range"]), _info.reach), _info.dmg, ($T(_info.shots) ? $fmt1(", %d shots", _info.shots) : "")]), _info.price]);
    }
  }
  for (const $19 of ARMOUR.items()) {
    const $20 = $u($19);
    _a = $20[0];
    _info = $20[1];
    $set(ITEMS, _a, [$fmt("%s: %d Armor Points%s", [_a, _info.ap, ($T(_info.air) ? $fmt1(", %d minutes of air", _info.air) : "")]), _info.price]);
  }
  AMMO = (($21) => {
    const $r = new $D();
    let n, w;
    for (const $22 of $21) {
      const $23 = $u($22);
      n = $23[0];
      w = $23[1];
      if (!$T(w.ammo)) continue;
      $r.set(w.ammo, n);
    }
    return $r;
  })(WEAPONS.items());
  $M.AMMO = AMMO;
  for (const $24 of AMMO.items()) {
    const $25 = $u($24);
    _ammo = $25[0];
    _gun = $25[1];
    $set(ITEMS, _ammo, [$fmt("%s for the %s: a full reload", [_ammo, _gun]), 50]);
  }
  EVIDENCE = $d(["directive", "Directive 9", "survey", "the Survey Log", "autopsy", "Dr. {doctor_short}'s autopsy notes", "manifest", "the Magdalene's manifest"]);
  $M.EVIDENCE = EVIDENCE;
  Monster = namedtuple("Monster", "name tile combat health dmg wound ap save stress traits ranged hint");
  $M.Monster = Monster;
  MONSTERS = $d(["hollow", Monster("hollowed miner", "hollow", 30, 12, "1d10", "Blunt Force", 0, "Fear", 1, "slow grab hum cold hollow", null, "it still wears its overalls, and its face, but there's nothing behind the eyes; it's empty, and it's humming"), "hollowed", Monster("hollowed", "hollowed", 35, 12, "1d10", "Blunt Force", 0, "Fear", 2, "slow grab hum cold hollow", null, "someone you spoke to, once, walking wrong"), "flayed", Monster("flayed thing", "flayed", 45, 16, "2d10", "Gore", 0, "Fear", 2, "fast hum cold hollow", null, "a hollowed one that has stepped out of its skin"), "chorister", Monster("chorister", "chorister", 30, 20, "1d10", "Gore", 0, "Sanity", 2, "still grab hum cold hollow", null, "bodies grown together into the ice, mouths open, singing"), "lamprey", Monster("pipe lamprey", "lamprey", 40, 6, "1d5", "Bleeding", 0, "Fear", 1, "fast swim bleed", null, "something that came up the water pipes; all mouth"), "ratknot", Monster("rat knot", "ratknot", 35, 8, "1d5", "Bleeding", 0, "Fear", 1, "fast erratic bleed", null, "hydroponics rats, tails grown together, a dozen of them moving as one"), "hound", Monster("hollowed dog", "hound", 40, 8, "1d10", "Bleeding", 0, "Fear", 1, "fast bleed cold hollow", null, "the security dog; its collar still says GOOD BOY"), "drone", Monster("security drone", "drone", 45, 10, "1d10", "Gunshot", 5, "", 0, "erratic", [45, "2d10", "Gunshot", "fires"], "a Company drone, still guarding Company property"), "deserter", Monster("frightened miner", "deserter", 35, 12, "1d5", "Blunt Force", 1, "", 0, "talker", [35, "1d10+1", "Gunshot", "fires a revolver"], "a survivor, terrified, with a gun and nothing left"), "mimic", Monster("the Second Skin", "mimic", 45, 30, "1d10+3", "Gore", 0, "Fear", 3, "fast rise hum cold hollow", null, "it wore someone you trusted; it can wear anyone"), "cantor", Monster("the Cantor", "cantor", 50, 90, "3d10", "Gore", 0, "Sanity", 3, "still boss hum", [50, "1d10", "Gore", "sings at"], "the thing at the bottom of the Reliquary: a throat as big as a church, and a voice"), "marine", Monster("Company marine", "marine", 50, 20, "2d10", "Gunshot", 7, "", 0, "", [50, "3d10", "Gunshot", "fires a pulse rifle"], "Halvorsen-Kade Asset Recovery: no insignia, no faces")]);
  $M.MONSTERS = MONSTERS;
  FIRST_M = ["Abel", "Anton", "Arjun", "Bastian", "Cole", "Dmitri", "Eamon", "Emeka", "Felix", "Gideon", "Hamid", "Ivo", "Jonah", "Kenji", "Lars", "Mateo", "Nikolai", "Oren", "Pavel", "Quentin", "Rafael", "Silas", "Tobiah", "Uriel", "Vikram", "Wes", "Yusuf", "Zeke"];
  $M.FIRST_M = FIRST_M;
  FIRST_F = ["Ada", "Anouk", "Beatriz", "Cass", "Dagny", "Esi", "Farah", "Greta", "Hana", "Imke", "Jun", "Kalinda", "Lena", "Marisol", "Noor", "Odile", "Priya", "Rhea", "Saoirse", "Tamsin", "Ulla", "Vesna", "Wren", "Ximena", "Yara", "Zofia"];
  $M.FIRST_F = FIRST_F;
  SURNAMES = ["Abara", "Brandt", "Castellanos", "Doyle", "Ekwueme", "Falk", "Grieve", "Haddad", "Ishikawa", "Janssen", "Kowalczyk", "Lindqvist", "Mbeki", "Nakamura", "Okafor", "Petrov", "Quill", "Rasmussen", "Saarinen", "Tran", "Ulrich", "Varga", "Whitlock", "Yilmaz", "Zubiri", "Achterberg", "Bose", "Cruz", "Drummond", "Ferreira", "Halloran", "Iwu", "Kessler", "Moreau", "Novak", "Oyelaran", "Pike", "Reyes", "Sorensen", "Thorne", "Voss"];
  $M.SURNAMES = SURNAMES;
  person_name = (rng, sex) => {
    let first;
    first = rng.choice(((sex === "M") ? FIRST_M : FIRST_F));
    return $fmt("%s %s", [first, rng.choice(SURNAMES)]);
  };
  $M.person_name = person_name;
  BYES = ["Watch yourself.", "Don't go below.", "Keep the lights on.", "Go on, then.", "If you hear singing, run.", "Shut the door behind you."];
  $M.BYES = BYES;
  HEALTH = ["How am I? I'm alive. Ask me again tomorrow.", "I haven't slept in a week. Every time I close my eyes it's singing.", "Fine. Fine. I'm fine.", "I keep counting the people left. The number keeps changing."];
  $M.HEALTH = HEALTH;
  NUMBERS = "4190";
  $M.NUMBERS = NUMBERS;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "....pp....pp....", "....pp....pp....", "....sss..sss...."], "S", ["................", ".....wwwwww.....", "....wwwwwwww....", "...wwvvvvvvww...", "...wvvkkkkvvw...", "...wvvekkevvw...", "...wwvvvvvvww...", "....wwccccww....", "...cccctccccc...", "..cccccttcccccc.", "..cc.cctcccc.cc.", "..tt.cccccccc.tt", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "C", ["................", "................", "................", "................", "......hhhh......", ".....hhhhhh.....", ".....hekkeh.....", "......kkkk......", ".....cccccc.....", "....kccwwcck....", "....kccccccck...", ".....cccccc.....", ".....pp..pp.....", ".....pp..pp.....", ".....ss..ss.....", "................"], "H", ["................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....keekek.....", ".....kkoook.....", "......kook......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...cccc.tcccc...", "...k.cccccc.k...", "..k..pppppp..k..", ".....pp..pp.....", "....pp....pp....", "...sss....sss..."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  SKIN = ["#e8b890", "#c08a60", "#8a5a3a", "#f0d0b0", "#5a3a28"];
  $M.SKIN = SKIN;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a3a44", shoes = "#2a2a2a", skin = $get(SKIN, 0), tie = null, collar = null, visor = "#5ad0e0", mouth = null) => {
    return [shape, $d(["h", hair, "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes, "v", visor, "o", ($T(mouth) ? mouth : "#1a0a0a")])];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "visor", "mouth"]);
  $M.person = person;
  CREW_LOOKS = $d(["Marine", ["#2a2a24", "#4a5a3a", "#3a4a2a"], "Android", ["#e8e8f0", "#d0d8e0", "#5a6a7a"], "Scientist", ["#5a3a20", "#e8ece8", "#4a4a6a"], "Teamster", ["#8a5a2a", "#d07a2a", "#3a3a4a"]]);
  $M.CREW_LOOKS = CREW_LOOKS;
  PEOPLE = $d([]);
  $M.PEOPLE = PEOPLE;
  for (const $26 of CREW_LOOKS.items()) {
    const $27 = $u($26);
    _cls = $27[0];
    const $28 = $u($27[1]);
    _hair = $28[0];
    _shirt = $28[1];
    _pants = $28[2];
    _skin = ((_cls === "Android") ? "#d8dce8" : $get(SKIN, 0));
    for (const $29 of [["M", 0], ["F", 1]]) {
      const $30 = $u($29);
      _sex = $30[0];
      _n = $30[1];
      { const $31 = $K(person, null, [_sex, (((_sex === "M") || (_cls !== "Android")) ? _hair : "#f0f0f8"), _shirt, _pants], {skin: ((_cls !== "Android") ? $get(SKIN, $mul(_n, 2)) : _skin), tie: ((_cls === "Marine") ? "#c03030" : null)});
        $set(PEOPLE, $fmt("you_%s_%s", [$n.lower(_cls), _sex]), $31);
      }
    }
    { const $32 = $K(person, null, ["S", _hair, ((_cls !== "Marine") ? "#c8ccd0" : "#5a6a4a"), _pants], {skin: _skin, tie: "#e08020"});
      $set(PEOPLE, $fmt1("you_%s_S", $n.lower(_cls)), $32);
    }
  }
  PEOPLE.update($d(["director", $K(person, null, ["M", "#9a9aa0", "#2a2a3a", "#2a2a3a"], {tie: "#a02020", collar: "#f0f0f0", skin: $get(SKIN, 3)}), "doctor", $K(person, null, ["F", "#2a1a10", "#f0f0f0", "#4a4a5a"], {skin: $get(SKIN, 2)}), "medic", $K(person, null, ["M", "#c08040", "#6ab0c0", "#6ab0c0"], {skin: $get(SKIN, 1)}), "deputy", $K(person, null, ["F", "#1a1a1a", "#3a4a6a", "#2a2a3a"], {tie: "#d0b040"}), "chaplain", $K(person, null, ["M", "#d0d0d0", "#1a1a1a", "#1a1a1a"], {collar: "#f0f0f0", skin: $get(SKIN, 4)}), "barkeep", $K(person, null, ["F", "#a02a2a", "#5a2a4a", "#2a2a2a"], {skin: $get(SKIN, 0)}), "cook", $K(person, null, ["M", "#3a2a1a", "#f0f0e8", "#5a5a5a"], {skin: $get(SKIN, 1)}), "quarter", $K(person, null, ["F", "#6a6a6a", "#7a6a3a", "#4a4a3a"], {skin: $get(SKIN, 3)}), "engineer", $K(person, null, ["M", "#2a2a2a", "#d0a020", "#3a3a3a"], {skin: $get(SKIN, 4)}), "mechanic", $K(person, null, ["F", "#d0a060", "#d07a2a", "#3a3a4a"], {skin: $get(SKIN, 0)}), "comms", $K(person, null, ["M", "#4a3a2a", "#4a6a8a", "#2a3a4a"], {skin: $get(SKIN, 0)}), "botanist", $K(person, null, ["F", "#3a6a2a", "#5a8a4a", "#4a3a2a"], {skin: $get(SKIN, 1)}), "miner", $K(person, null, ["M", "#4a3a2a", "#c06a20", "#4a4a4a"], {skin: $get(SKIN, 2)}), "miner2", $K(person, null, ["F", "#1a1a1a", "#c06a20", "#4a4a4a"], {skin: $get(SKIN, 1)}), "miner3", $K(person, null, ["M", "#c0a070", "#a05a20", "#3a3a3a"], {skin: $get(SKIN, 0)}), "kid", $K(person, null, ["C", "#8a4a1a", "#e05a7a", "#3a4a8a"], {skin: $get(SKIN, 1)}), "pilot", $K(person, null, ["F", "#f0e0a0", "#5a5a7a", "#3a3a4a"], {skin: $get(SKIN, 0)}), "widow", $K(person, null, ["F", "#5a3a2a", "#4a4a5a", "#2a2a2a"], {skin: $get(SKIN, 3)}), "deserter", $K(person, null, ["M", "#3a2a1a", "#c06a20", "#3a3a3a"], {skin: $get(SKIN, 1)}), "marine", $K(person, null, ["S", "#1a1a1a", "#2a2a30", "#1a1a20"], {skin: "#2a2a30", tie: "#2a2a30", visor: "#e02020"})]));
  { let $33n = 0; for (const $33 of [["#4a3a2a", "#a0602a"], ["#1a1a1a", "#5a5a6a"], ["#7a6a4a", "#4a6a7a"]]) {
    _n = $33n++;
    const $34 = $u($33);
    _hair = $34[0];
    _shirt = $34[1];
    $set(PEOPLE, $fmt1("hollow%s", (!$T(_n) ? "" : _n)), $K(person, null, ["H", _hair, _shirt, "#3a3a3a"], {skin: "#b8bcb0", mouth: "#0a0000"}));
  } }
  $set(PEOPLE, "hollowed", $get(PEOPLE, "hollow1"));
  for (const $35 of $b.list(PEOPLE.items())) {
    const $36 = $u($35);
    _name = $36[0];
    const $37 = $u($36[1]);
    _shape = $37[0];
    _pal = $37[1];
    $set(PEOPLE, ("cold_" + _name), [_shape, (($38) => {
      const $r = new $D();
      let k, v;
      for (const $39 of $38) {
        const $40 = $u($39);
        k = $40[0];
        v = $40[1];
        $r.set(k, mix(shade(v, 0.55), "#2040a0", 0.55));
      }
      return $r;
    })(_pal.items())]);
    $set(PEOPLE, ("warm_" + _name), [_shape, (($41) => {
      const $r = new $D();
      let k, v;
      for (const $42 of $41) {
        const $43 = $u($42);
        k = $43[0];
        v = $43[1];
        $r.set(k, mix(v, "#f06020", 0.55));
      }
      return $r;
    })(_pal.items())]);
  }
  ART = $d(["flayed", [$d(["r", "#a02020", "R", "#5a0a0a", "w", "#f0e0d0", "e", "#f0f0a0"]), ["................", "......rrrr......", ".....rRrrRr.....", ".....rewwer.....", ".....rRwwRr.....", "......rwwr......", "....rrrRRrrr....", "...rRwRrrRwRr...", "..rr.wrRRrw.rr..", "..r..rwrrwr..r..", ".rr..rrRRrr..rr.", ".w...rr..rr...w.", ".....rr..rr.....", "....rr....rr....", "...rR......Rr...", "..ww........ww.."]], "chorister", [$d(["i", "#b8d8e8", "I", "#7aa0b8", "k", "#d8c8b8", "o", "#1a0a0a", "e", "#2a2a3a"]), ["iiIiiiiiIiiiiIii", "iIkkkiiiikkkiiIi", "ikeoekiikeoekiii", "iikokIiiikokiIii", "iiikkkkkkkkkiiii", "IiikkokkkokkkiIi", "iikkkookkookkiii", "iIikkkkkkkkkiIii", "iiiikkeokekiiiii", "iiIikkookkiiIiii", "iiiiikkkkkiiiiIi", "iIiiikkokkiiiiii", "iiiiIikkkiiIiiii", "iiiiiiikiiiiiIii", "IiiiiiiiiiiiIiii", "iiiIiiiiiIiiiiii"]], "lamprey", [$d(["g", "#5a6a5a", "G", "#3a4a3a", "r", "#c04050", "w", "#f0f0e0"]), ["................", "................", "................", "........gggg....", ".......gGGGGg...", "......gG.rrGg...", "......gGrwwrGg..", "......gGrwwrGg..", ".......gGrrGg...", "..ggg...gGGg....", ".gGGGg...gGg....", "gG...Gggggg.....", "gG....GGGG......", ".gg.............", "................", "................"]], "ratknot", [$d(["b", "#6a5a4a", "B", "#4a3a2a", "p", "#e0a0a0", "e", "#f02020"]), ["................", "................", "................", "...bb.....bb....", "..bebb...bbeb...", "...bbbb.bbbb....", ".bb.bBBBBBb.bb..", "bebbbBpppBbbbeb.", ".bbbBpBBBpBbbb..", "...bBpBBBpBb....", ".bebBBpppBBbeb..", "..bbb.BBB..bbb..", "....bb.p..bb....", "...bb..p...bb...", "......pp........", "................"]], "hound", [$d(["g", "#8a8a84", "G", "#5a5a54", "e", "#0a0a0a", "r", "#a02020", "c", "#c03030"]), ["................", "................", "................", "................", "..gg............", ".gegg...........", "gggggg..........", "rrrGgg.......g..", "....ccGggggggg..", ".....gGGGGGGgg..", ".....gggggggggg.", ".....gg.gg.gg.g.", ".....g..g..g..g.", ".....g..g..g..g.", "....gg.gg.gg.gg.", "................"]], "drone", [$d(["m", "#a0a8b0", "M", "#5a6068", "r", "#f02020", "y", "#f0c020", "k", "#1a1a20"]), ["................", "................", ".......kk.......", ".......MM.......", "...mmmmmmmmmm...", "..mMMMMMMMMMMm..", ".mMmmmkkkkmmmMm.", ".mMmmkrrrrkmmMm.", ".mMmmkrrrrkmmMm.", ".mMmmmkkkkmmmMm.", "..mMMMMMMMMMMm..", "...mmmyyyymmm...", ".....kkMMkk.....", "......k..k......", "................", "................"]], "mimic", [$d(["w", "#e8e0d8", "W", "#b8b0a8", "r", "#8a1a2a", "t", "#f8f8f0", "e", "#0a0a0a"]), ["......wwww......", ".....wWwwWw.....", "....wweWWeww....", "....wwrrrrww....", "....wrtrtrtr....", "....wrrrrrrw....", "...wwrtrtrtww...", "..wwWwrrrrwWww..", ".ww.wWwwwwWw.ww.", ".w..wwWwwWww..w.", "ww..wWwwwwWw..ww", "w...wwrrrrww...w", "....wwrtrtww....", "...ww......ww...", "..wW........Ww..", ".ww..........ww."]], "cantor", [$d(["f", "#8a5a5a", "F", "#5a2a3a", "r", "#2a0a10", "t", "#e8e0c8", "R", "#c07070"]), ["FffFffffffffFffF", "fFfffRRRRRRfffFf", "ffffRttttttRffff", "fffRtrrrrrrtRfff", "ffRtrrrrrrrrtRff", "fRtrrRrrrrRrrtRf", "fRtrRrrrrrrRrtRf", "fRtrRrrrrrrRrtRf", "fRtrRrrrrrrRrtRf", "fRtrrRrrrrRrrtRf", "ffRtrrrrrrrrtRff", "fffRtrrrrrrtRfff", "ffffRttttttRffff", "fFfffRRRRRRfffFf", "FffffffFffffffFf", "fFffFffffffFfffF"]], "pet", [$d(["g", "#8a8a90", "G", "#5a5a60", "w", "#f0f0f0", "e", "#e0d040", "p", "#f0a0b0"]), ["................", "................", "................", "................", "................", "..g...g.........", "..gg.gg.........", "..ggggg.........", "..egeeg......g..", "..ggpgg.....g...", "...gggGGGGGgg...", "...GgggggggGg...", "...gggggggggg...", "...g.g...g.w....", "...g.g...g.w....", "................"]], "corpse", [$d(["k", "#b8a890", "c", "#6a5a4a", "p", "#3a3a3a", "h", "#3a2a1a", "r", "#5a0a0a", "R", "#7a1414"]), ["................", "................", "................", "................", "................", "...........rr...", "..hh.....rrRRr..", ".hkkcccccccpprr.", ".hkkccccccccppR.", "..k..c..c...pp..", "....rRr.........", "...rrRRr........", "................", "................", "................", "................"]], "note", [$d(["p", "#c8d0c8", "l", "#3a5a4a", "g", "#40e090", "k", "#2a2a2a"]), ["................", "................", "................", "....kkkkkkkk....", "....kppppppk....", "....kpgggppk....", "....kppppppk....", "....kpggggpk....", "....kppppppk....", "....kpgggppk....", "....kppppppk....", "....kpggpppk....", "....kkkkkkkk....", "................", "................", "................"]], "evidence", [$d(["k", "#2a2a2a", "g", "#d0a020", "r", "#e02020", "w", "#f0f0f0"]), ["................", "................", "................", "................", "...kkkkkkkkkk...", "...kwwwwwwwwk...", "...kwrrrrrrwk...", "...kwwwwwwwwk...", "...kwkkkkkkwk...", "...kwwwwwwwwk...", "...kwkkkkwwwk...", "...kwwwwwwwwk...", "...kkkggggkkk...", "................", "................", "................"]], "tooth", [$d(["t", "#e8e0c0", "T", "#a89870", "g", "#80f0c0"]), ["................", "................", "..........tt....", ".........tTt....", "........tTtg....", ".......tTtt.....", "......tTtt......", ".....tTttg......", "....tTtt........", "...tTttg........", "...tTtt.........", "..tTtt..........", "..tTt...........", "..tt............", "................", "................"]], "gear", [$d(["g", "#5a6a5a", "G", "#3a4a3a", "w", "#f0f0f0", "r", "#d03030"]), ["................", "................", "................", "................", "................", "...GGGGGGGGGG...", "...GggggggggG...", "...GgggwwgggG...", "...GggwwwwggG...", "...GgggwwgggG...", "...GggggggggG...", "...GGGGGGGGGG...", "................", "................", "................", "................"]], "ammo", [$d(["b", "#c09030", "B", "#8a6020", "k", "#3a3a3a"]), ["................", "................", "................", "................", "................", "....b.b.b.b.....", "...bbbbbbbbb....", "...BbBbBbBbB....", "...BbBbBbBbB....", "...kkkkkkkkk....", "...kBkBkBkBk....", "...kkkkkkkkk....", "................", "................", "................", "................"]], "medkit", [$d(["w", "#f0f0f0", "W", "#b0b0b0", "r", "#e02020"]), ["................", "................", "................", "................", "......WWWW......", "...WWWWWWWWWW...", "...WwwwrrwwwW...", "...WwwwrrwwwW...", "...WwrrrrrrwW...", "...WwwwrrwwwW...", "...WwwwrrwwwW...", "...WWWWWWWWWW...", "................", "................", "................", "................"]], "coins", [$d(["c", "#40a0e0", "C", "#2060a0", "w", "#e0f0ff"]), ["................", "................", "................", "................", "................", ".....CCCCCC.....", "....CccccccC....", "....CcwwwccC....", "....CcccccwC....", "....CccccccC....", ".....CCCCCC.....", "................", "................", "................", "................", "................"]], "trap", [$d(["y", "#f0e040", "b", "#4080f0", "k", "#2a2a2a"]), ["................", "................", "................", "................", "................", "........y.......", "...kkk.yb.......", "......kby..y....", ".......ykkby....", "......by...kkk..", ".....y..........", "................", "................", "................", "................", "................"]], "hit", [$d(["r", "#f04040", "y", "#f0e040", "w", "#ffffff"]), ["................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....r.y.r......", "..rrryywyyrrr...", ".....r.y.r......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................", "................"]], "bolt", [$d(["y", "#f0f080", "w", "#ffffff"]), ["................", "................", "................", "................", "................", "................", "......yyyy......", "....ywwwwwwy....", "......yyyy......", "................", "................", "................", "................", "................", "................", "................"]], "flame", [$d(["r", "#e04010", "y", "#f0c020", "w", "#fff0a0"]), ["................", "................", ".......r........", "......rr..r.....", ".....rry.rr.....", "....rryyrry.....", "....ryywyyrr....", "...rrywwwyyr....", "...ryywwwwyrr...", "..rryywwwyyyr...", "..ryyywwwyyrr...", "...ryyyyyyyr....", "....rryyyrr.....", "......rrr.......", "................", "................"]], "song", [$d(["g", "#80f0c0", "G", "#40a080"]), ["................", "................", "....g.......g...", "...gG.......Gg..", "..gG..g...g..Gg.", "..g..gG...Gg..g.", ".gG.gG.....Gg.Gg", ".g..g...g...g..g", ".gG.gG..G..Gg.Gg", "..g..gG...Gg..g.", "..gG..g...g..Gg.", "...gG.......Gg..", "....g.......g...", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["corpse", "note", "evidence", "tooth", "gear", "ammo", "medkit", "coins", "trap"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  plate = (rng, base = "#4a4e54", seam = "#34383e", rivet = "#6a6e74", size = 8) => {
    let g, y, x;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.06), shade(base, 0.94)], 0.25);
    for (let $44 = 0, $44e = 16; $44 < $44e; $44 += 1) {
      y = $44;
      for (let $45 = 0, $45e = 16; $45 < $45e; $45 += 1) {
        x = $45;
        if ((($modn(x, size) === 0) || ($modn(y, size) === 0))) {
          $set($get(g, y), x, seam);
        }
      }
    }
    for (const $46 of $b.range(2, 16, size)) {
      y = $46;
      for (const $47 of $b.range(2, 16, size)) {
        x = $47;
        $set($get(g, y), x, rivet);
      }
    }
    return g;
  };
  $M.plate = plate;
  grating = (rng, base = "#3a3e44", bar = "#5a5e64", gap = "#16181c") => {
    let g, y, x;
    g = grid_of(gap);
    for (let $48 = 0, $48e = 16; $48 < $48e; $48 += 1) {
      y = $48;
      for (let $49 = 0, $49e = 16; $49 < $49e; $49 += 1) {
        x = $49;
        if ((($modn(x, 3) === 0) || ($modn(y, 4) === 0))) {
          $set($get(g, y), x, ((rng.random() > 0.05) ? bar : base));
        }
      }
    }
    return g;
  };
  $M.grating = grating;
  wallpanel = (rng, base, trim, light = null) => {
    let g, x;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.08), shade(base, 0.9)], 0.2);
    rect(g, 0, 0, 15, 1, trim);
    rect(g, 0, 14, 15, 15, shade(trim, 0.7));
    for (const $50 of [0, 8]) {
      x = $50;
      rect(g, x, 2, x, 13, shade(base, 0.75));
    }
    if ($T(light)) {
      rect(g, 3, 4, 5, 5, light);
      rect(g, 11, 4, 13, 5, light);
    }
    return g;
  };
  $M.wallpanel = wallpanel;
  ice = (rng, base = "#a8c8d8") => {
    let g, _, x, y, k;
    g = grid_of(base);
    speckle(g, rng, ["#c8e0ec", "#90b0c4", "#b8d4e2"], 0.4);
    for (let $51 = 0, $51e = 3; $51 < $51e; $51 += 1) {
      _ = $51;
      { const $52 = rng.randrange(16), $53 = rng.randrange(16);
        x = $52;
        y = $53;
      }
      for (let $54 = 0, $54e = rng.randrange(3, 7); $54 < $54e; $54 += 1) {
        k = $54;
        if ((((0 <= x) && (x < 16)) && ((0 <= y) && (y < 16)))) {
          $set($get(g, y), x, "#e8f4fa");
        }
        x = $iadd(x, rng.choice([-1, 0, 1]));
        y = (y + 1);
      }
    }
    return g;
  };
  $M.ice = ice;
  stars = (rng, frame, base = "#04040c") => {
    let g, _, x, y;
    g = grid_of(base);
    for (let $55 = 0, $55e = 9; $55 < $55e; $55 += 1) {
      _ = $55;
      { const $56 = rng.randrange(16), $57 = rng.randrange(16);
        x = $56;
        y = $57;
      }
      $set($get(g, y), x, rng.choice(["#f0f0ff", "#a0a0c0", "#f0e0c0"]));
    }
    if ($T(frame)) {
      for (let $58 = 0, $58e = 3; $58 < $58e; $58 += 1) {
        _ = $58;
        $set($get(g, rng.randrange(16)), rng.randrange(16), "#ffffff");
      }
    }
    return g;
  };
  $M.stars = stars;
  draw_terrain = (name, frame = 0) => {
    let rng, g, y, base, x0, c, y0, _, x, door, cx, cy, down, ink, k, sy, w;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "deck")) {
      return plate(rng);
    }
    if ((name === "plaza")) {
      return plate(rng, "#52565c", "#3a3e44", "#72767c", 16);
    }
    if ((name === "grate")) {
      return grating(rng);
    }
    if ((name === "hazard")) {
      g = plate(rng);
      for (let $59 = 0, $59e = 16; $59 < $59e; $59 += 1) {
        y = $59;
        for (let $60 = 0, $60e = 16; $60 < $60e; $60 += 1) {
          x = $60;
          if (((y < 3) || (y > 12))) {
            $set($get(g, y), x, ($modn(Math.floor($add(x, y) / 3), 2) ? "#e0b020" : "#1a1a1a"));
          }
        }
      }
      return g;
    }
    if ((name === "dockfloor")) {
      g = plate(rng, "#3e4a52", "#2a343a", "#5a6a74");
      rect(g, 0, 7, 15, 8, "#c0a020");
      return g;
    }
    if ((name === "hull")) {
      g = grid_of("#2a2c30");
      speckle(g, rng, ["#34363a", "#222428"], 0.35);
      for (let $61 = 0, $61e = 16; $61 < $61e; $61 += 4) {
        y = $61;
        rect(g, 0, y, 15, y, "#1a1c20");
      }
      return g;
    }
    if ((name === "module" || name === "module2" || name === "module3")) {
      base = $get($d(["module", "#5a6068", "module2", "#6a5a50", "module3", "#4a5a5a"]), name);
      return wallpanel(rng, base, shade(base, 1.25));
    }
    if ((name === "viewport")) {
      g = stars(rng, frame);
      disc(g, 13, 13, 7, "#8a5a3a");
      for (let $62 = 0, $62e = 16; $62 < $62e; $62 += 1) {
        y = $62;
        for (let $63 = 0, $63e = 16; $63 < $63e; $63 += 1) {
          x = $63;
          if ((($get($get(g, y), x) === "#8a5a3a") && ($mod($add(x, $mul(2, y)), 5) === 0))) {
            $set($get(g, y), x, "#b07a4a");
          }
        }
      }
      rect(g, 0, 0, 15, 0, "#6a6e74");
      rect(g, 0, 15, 15, 15, "#6a6e74");
      rect(g, 0, 0, 0, 15, "#6a6e74");
      rect(g, 15, 0, 15, 15, "#6a6e74");
      return g;
    }
    if ((name === "pipes")) {
      g = grid_of("#2a2c30");
      for (const $64 of [[2, "#7a6a4a"], [7, "#5a6a7a"], [12, "#6a4a4a"]]) {
        const $65 = $u($64);
        x0 = $65[0];
        c = $65[1];
        rect(g, x0, 0, (x0 + 2), 15, c);
        rect(g, x0, 0, x0, 15, shade(c, 1.3));
        for (let $66 = rng.randrange(4), $66e = 16; $66 < $66e; $66 += 6) {
          y = $66;
          rect(g, (x0 - 1), y, (x0 + 3), (y + 1), "#3a3a3a");
        }
      }
      if ($T(frame)) {
        $set($get(g, rng.randrange(16)), rng.randrange(16), "#d0e0f0");
      }
      return g;
    }
    if ((name === "crates")) {
      g = grid_of("#2a2c30");
      for (const $67 of [[0, 0, "#7a5a2a"], [8, 0, "#5a6a3a"], [0, 8, "#5a5a6a"], [8, 8, "#7a4a2a"]]) {
        const $68 = $u($67);
        x0 = $68[0];
        y0 = $68[1];
        c = $68[2];
        rect(g, x0, y0, (x0 + 7), (y0 + 7), c);
        rect(g, x0, y0, (x0 + 7), y0, shade(c, 1.3));
        rect(g, (x0 + 1), (y0 + 3), (x0 + 6), (y0 + 3), shade(c, 0.7));
      }
      return g;
    }
    if ((name === "console")) {
      g = plate(rng);
      rect(g, 2, 2, 13, 13, "#2a2c30");
      rect(g, 3, 3, 12, 8, "#0a2a1a");
      for (const $69 of [4, 6]) {
        y = $69;
        rect(g, 4, y, rng.randrange(6, 11), y, "#40e090");
      }
      rect(g, 4, 10, 11, 11, "#4a4e54");
      if ($T(frame)) {
        rect(g, 11, 7, 11, 7, "#40e090");
      }
      return g;
    }
    if ((name === "lamp")) {
      g = plate(rng);
      rect(g, 5, 5, 10, 10, "#3a3e44");
      rect(g, 6, 6, 9, 9, (!$T(frame) ? "#f0d890" : "#f8e8a8"));
      return g;
    }
    if ((name === "foam")) {
      g = grid_of("#c8c0a0");
      for (let $70 = 0, $70e = 9; $70 < $70e; $70 += 1) {
        _ = $70;
        disc(g, rng.uniform(0, 15), rng.uniform(0, 15), rng.uniform(1.5, 3.5), rng.choice(["#d8d0b0", "#b0a888", "#e0d8c0"]));
      }
      return g;
    }
    if ((name === "placard")) {
      g = plate(rng);
      rect(g, 1, 4, 14, 11, "#e0b020");
      rect(g, 2, 5, 13, 10, "#1a1a1a");
      for (let $71 = 3, $71e = 13; $71 < $71e; $71 += 2) {
        x = $71;
        {
          const $72 = "#e0b020";
          $set($get(g, 7), x, $72);
          $set($get(g, 8), (x - 1), $72);
        }
      }
      return g;
    }
    if ((name === "hatch" || name === "airlock" || name === "lift" || name === "downhatch" || name === "bulkhead" || name === "umbilical" || name === "sluice")) {
      g = plate(rng, "#3a3e44", "#2a2c30", "#5a5e64");
      if ((name === "downhatch")) {
        disc(g, 7.5, 7.5, 6, "#2a2c30");
        disc(g, 7.5, 7.5, 5, "#5a5e64");
        rect(g, 3, 7, 12, 8, "#e0b020");
        return g;
      }
      if ((name === "sluice")) {
        disc(g, 7.5, 7.5, 6, "#2a3a40");
        disc(g, 7.5, 7.5, 4.5, "#3a5a6a");
        rect(g, 7, 2, 8, 13, "#6a8a9a");
        rect(g, 2, 7, 13, 8, "#6a8a9a");
        return g;
      }
      door = $get($d(["hatch", "#6a7078", "airlock", "#c0a020", "lift", "#7a6a4a", "bulkhead", "#8a3a2a", "umbilical", "#4a6a8a"]), name);
      rect(g, 1, 1, 14, 15, "#2a2c30");
      rect(g, 2, 2, 6, 15, door);
      rect(g, 9, 2, 13, 15, door);
      rect(g, 7, 2, 8, 15, "#1a1a1a");
      if ((name === "airlock")) {
        for (let $73 = 2, $73e = 15; $73 < $73e; $73 += 3) {
          y = $73;
          rect(g, 2, y, 6, y, "#1a1a1a");
          rect(g, 9, (y + 1), 13, (y + 1), "#1a1a1a");
        }
      }
      if ((name === "lift")) {
        rect(g, 3, 4, 12, 5, "#e0b020");
      }
      if ((name === "bulkhead")) {
        for (let $74 = 0, $74e = 6; $74 < $74e; $74 += 1) {
          _ = $74;
          disc(g, rng.uniform(2, 13), rng.uniform(2, 14), rng.uniform(1, 2.5), "#c8c0a0");
        }
        rect(g, 3, 7, 12, 8, "#f0e040");
      }
      if ((name === "umbilical")) {
        disc(g, 7.5, 8, 3, "#2a2c30");
        disc(g, 7.5, 8, 2, "#8ab0d0");
      }
      if (($T(frame) && (name === "airlock" || name === "lift"))) {
        rect(g, 7, 1, 8, 1, "#f02020");
      }
      return g;
    }
    if ((name === "pool")) {
      g = grid_of("#1a3a3a");
      for (let $75 = 0, $75e = 16; $75 < $75e; $75 += 1) {
        y = $75;
        x0 = $mod($add($mul(y, 5), $mul(frame, 3)), 16);
        $set($get(g, y), x0, "#3a6a6a");
        $set($get(g, y), $modn((x0 + 7), 16), "#2a5050");
      }
      return g;
    }
    if ((name === "floor")) {
      return plate(rng, "#44484e", "#30343a", "#5a5e64");
    }
    if ((name === "tilef")) {
      g = grid_of("#c8d0d0");
      for (let $76 = 0, $76e = 16; $76 < $76e; $76 += 1) {
        y = $76;
        for (let $77 = 0, $77e = 16; $77 < $77e; $77 += 1) {
          x = $77;
          if ((($mod(x, 4) === 0) || ($mod(y, 4) === 0))) {
            $set($get(g, y), x, "#a0aaaa");
          }
        }
      }
      speckle(g, rng, ["#b8c0c0"], 0.08);
      return g;
    }
    if ((name === "carpet")) {
      g = grid_of("#3a2a3a");
      speckle(g, rng, ["#44303f", "#302230"], 0.4);
      return g;
    }
    if ((name === "mesh")) {
      return grating(rng, "#34383c", "#4a4e54", "#101214");
    }
    if ((name === "pew_gap")) {
      return plate(rng, "#3a3030", "#2a2222", "#4a4040");
    }
    if ((name === "wall")) {
      return wallpanel(rng, "#5a6068", "#7a8088");
    }
    if ((name === "bed")) {
      g = plate(rng, "#44484e", "#30343a", "#5a5e64");
      rect(g, 1, 2, 14, 13, "#3a3e44");
      rect(g, 2, 3, 13, 12, "#5a6a7a");
      rect(g, 2, 3, 5, 12, "#c8ccd0");
      rect(g, 6, 3, 13, 12, "#4a5a6a");
      return g;
    }
    if ((name === "locker")) {
      g = grid_of("#5a6a5a");
      for (const $78 of [0, 8]) {
        x0 = $78;
        rect(g, x0, 0, (x0 + 7), 15, "#4a5a4a");
        rect(g, (x0 + 1), 1, (x0 + 6), 14, "#5a6a5a");
        for (const $79 of [3, 5, 7]) {
          y = $79;
          rect(g, (x0 + 2), y, (x0 + 5), y, "#2a3a2a");
        }
        rect(g, (x0 + 5), 10, (x0 + 5), 11, "#c0c0c0");
      }
      return g;
    }
    if ((name === "terminal")) {
      g = plate(rng, "#44484e", "#30343a", "#5a5e64");
      rect(g, 1, 1, 14, 11, "#1a1c20");
      rect(g, 2, 2, 13, 9, "#0a2a1a");
      for (const $80 of [3, 5, 7]) {
        y = $80;
        rect(g, 3, y, rng.randrange(6, 13), y, "#40e090");
      }
      rect(g, 3, 12, 12, 14, "#3a3e44");
      if ($T(frame)) {
        rect(g, 12, 8, 12, 8, "#40e090");
      }
      return g;
    }
    if ((name === "table")) {
      g = plate(rng, "#44484e", "#30343a", "#5a5e64");
      rect(g, 1, 3, 14, 12, "#6a6e74");
      rect(g, 1, 3, 14, 3, "#8a8e94");
      return g;
    }
    if ((name === "counter")) {
      g = grid_of("#5a5048");
      rect(g, 0, 0, 15, 3, "#8a8078");
      rect(g, 0, 4, 15, 4, "#3a3430");
      return g;
    }
    if ((name === "desk")) {
      g = plate(rng, "#44484e", "#30343a", "#5a5e64");
      rect(g, 1, 3, 14, 12, "#5a4a3a");
      rect(g, 1, 3, 14, 4, "#7a6a5a");
      rect(g, 9, 6, 13, 9, "#c8ccc0");
      return g;
    }
    if ((name === "medpod")) {
      g = plate(rng, "#c8d0d0", "#a0aaaa", "#d8e0e0");
      rect(g, 2, 1, 13, 14, "#d0d8e0");
      rect(g, 4, 3, 11, 12, (!$T(frame) ? "#5ad0e0" : "#7ae0f0"));
      rect(g, 6, 5, 9, 10, "#e8b890");
      return g;
    }
    if ((name === "cryopod")) {
      g = plate(rng);
      rect(g, 3, 0, 12, 15, "#8a9aa8");
      rect(g, 4, 1, 11, 14, (!$T(frame) ? "#a8d8f0" : "#c0e8f8"));
      rect(g, 6, 3, 9, 6, "#d8c0b0");
      rect(g, 5, 7, 10, 12, "#6a8a9a");
      return g;
    }
    if ((name === "shelf")) {
      g = grid_of("#3a3e44");
      for (const $81 of [1, 6, 11]) {
        y0 = $81;
        x = 1;
        while ((x < 15)) {
          w = rng.choice([1, 2, 3]);
          rect(g, x, y0, Math.min(14, ($add(x, w) - 1)), (y0 + 3), rng.choice(["#7a6a4a", "#5a6a7a", "#8a8a8a", "#6a4a3a", "#c0c0b0"]));
          x = (x + (w + 1));
        }
        rect(g, 0, (y0 + 4), 15, (y0 + 4), "#22262a");
      }
      return g;
    }
    if (((name === "crate") || (name === "crate_open"))) {
      g = plate(rng, "#44484e", "#30343a", "#5a5e64");
      if ((name === "crate")) {
        rect(g, 2, 3, 13, 13, "#6a7a5a");
        rect(g, 2, 3, 13, 5, "#8a9a7a");
        rect(g, 6, 7, 9, 9, "#e0b020");
      } else {
        rect(g, 2, 2, 13, 4, "#8a9a7a");
        rect(g, 2, 7, 13, 13, "#6a7a5a");
        rect(g, 3, 8, 12, 12, "#2a2c20");
      }
      return g;
    }
    if ((name === "pew")) {
      g = plate(rng, "#3a3030", "#2a2222", "#4a4040");
      rect(g, 0, 5, 15, 10, "#5a3a2a");
      rect(g, 0, 5, 15, 6, "#7a5a40");
      return g;
    }
    if ((name === "altar")) {
      g = plate(rng, "#3a3030", "#2a2222", "#4a4040");
      rect(g, 1, 5, 14, 14, "#d8d0c0");
      rect(g, 7, 0, 8, 6, "#c0a040");
      rect(g, 5, 2, 10, 3, "#c0a040");
      {
        const $82 = "#f8e080";
        $set($get(g, 7), 3, $82);
        $set($get(g, 7), 12, $82);
      }
      if ($T(frame)) {
        {
          const $83 = "#fff0b0";
          $set($get(g, 6), 3, $83);
          $set($get(g, 6), 12, $83);
        }
      }
      return g;
    }
    if ((name === "taps")) {
      g = grid_of("#5a3a2a");
      rect(g, 0, 0, 15, 3, "#8a6a4a");
      for (const $84 of [3, 7, 11]) {
        x = $84;
        rect(g, x, 4, (x + 1), 9, "#c0c0c0");
        rect(g, x, 4, (x + 1), 4, "#e0b020");
      }
      return g;
    }
    if ((name === "stove")) {
      g = grid_of("#3a3e44");
      rect(g, 1, 1, 14, 14, "#6a6e74");
      for (const $85 of [[4.5, 4.5], [11, 4.5], [4.5, 11], [11, 11]]) {
        const $86 = $u($85);
        cx = $86[0];
        cy = $86[1];
        disc(g, cx, cy, 2.5, "#2a2a2a");
        if ($T(frame)) {
          disc(g, cx, cy, 1.2, "#e05020");
        }
      }
      return g;
    }
    if ((name === "tray")) {
      g = grid_of("#3a3e44");
      rect(g, 1, 1, 14, 14, "#4a3a2a");
      for (let $87 = 2, $87e = 14; $87 < $87e; $87 += 3) {
        y = $87;
        for (let $88 = (2 + $mod(y, 2)), $88e = 14; $88 < $88e; $88 += 3) {
          x = $88;
          $set($get(g, y), x, "#5ab04a");
          $set($get(g, (y - 1)), x, "#3a8a3a");
        }
      }
      return g;
    }
    if ((name === "window")) {
      return draw_terrain("viewport", frame);
    }
    if ((name === "safe")) {
      g = grid_of("#5a6068");
      rect(g, 2, 2, 13, 13, "#3a3e44");
      disc(g, 7.5, 7.5, 3, "#8a8e94");
      rect(g, 7, 5, 8, 7, "#2a2a2a");
      return g;
    }
    if ((name === "morgue")) {
      g = grid_of("#8a9090");
      for (const $89 of [0, 5, 10]) {
        y0 = $89;
        for (const $90 of [0, 8]) {
          x0 = $90;
          rect(g, (x0 + 1), (y0 + 1), (x0 + 6), (y0 + 4), "#b0b8b8");
          rect(g, (x0 + 3), (y0 + 2), (x0 + 4), (y0 + 2), "#5a6060");
        }
      }
      return g;
    }
    if ((name === "rack")) {
      g = grid_of("#3a3e44");
      for (let $91 = 2, $91e = 15; $91 < $91e; $91 += 3) {
        x = $91;
        rect(g, x, 2, x, 13, "#2a2a2a");
        rect(g, (x - 1), 3, (x + 1), 5, "#5a5a5a");
      }
      return g;
    }
    if ((name === "vesper")) {
      g = grid_of("#1a1c20");
      for (let $92 = 1, $92e = 15; $92 < $92e; $92 += 2) {
        x = $92;
        rect(g, x, 1, x, 14, "#2a2c30");
        for (let $93 = 2, $93e = 14; $93 < $93e; $93 += 3) {
          y = $93;
          $set($get(g, y), x, rng.choice(["#40e090", "#e02020", "#1a1c20"]));
        }
      }
      if ($T(frame)) {
        disc(g, 7.5, 7.5, 2, "#e02020");
      }
      return g;
    }
    if ((name === "scrubber" || name === "scrubber_ok")) {
      g = grid_of("#2a2c30");
      rect(g, 1, 1, 14, 14, "#4a5058");
      for (let $94 = 3, $94e = 13; $94 < $94e; $94 += 3) {
        y = $94;
        rect(g, 3, y, 12, (y + 1), "#2a2c30");
      }
      rect(g, 11, 2, 12, 2, ((name === "scrubber_ok") ? "#40e090" : ($T(frame) ? "#e02020" : "#6a1010")));
      return g;
    }
    if ((name === "exit")) {
      g = plate(rng, "#3a3e44", "#2a2c30", "#5a5e64");
      rect(g, 4, 6, 11, 9, "#40e090");
      return g;
    }
    if (((name === "stairs_down") || (name === "stairs_up"))) {
      down = (name === "stairs_down");
      g = grid_of(($T(down) ? "#1a1c20" : "#5a5e64"));
      if ($T(down)) {
        rect(g, 0, 12, 15, 15, "#08090a");
      } else {
        rect(g, 0, 0, 15, 3, "#a0a4aa");
      }
      for (let $95 = 1, $95e = 16; $95 < $95e; $95 += 3) {
        y = $95;
        rect(g, 4, y, 11, y, "#c0a020");
      }
      rect(g, 3, 0, 3, 15, "#8a8e94");
      rect(g, 12, 0, 12, 15, "#8a8e94");
      ink = ($T(down) ? "#f07020" : "#40e090");
      for (let $96 = 0, $96e = 5; $96 < $96e; $96 += 1) {
        k = $96;
        y = ($T(down) ? (10 - k) : (3 + k));
        rect(g, ((7 - k) - 1), (y - 1), ((8 + k) + 1), (y + 1), "#000000");
      }
      sy = ($T(down) ? [2, 6] : [7, 12]);
      rect(g, 5, ($get(sy, 0) - 1), 10, ($get(sy, 1) + 1), "#000000");
      rect(g, 6, $get(sy, 0), 9, $get(sy, 1), ink);
      for (let $97 = 0, $97e = 5; $97 < $97e; $97 += 1) {
        k = $97;
        y = ($T(down) ? (10 - k) : (3 + k));
        rect(g, (7 - k), y, (8 + k), y, ink);
      }
      return g;
    }
    if ((name === "dwall_dig")) {
      g = ice(rng, "#7a98ac");
      speckle(g, rng, ["#5a7890", "#8aa8bc"], 0.3);
      return g;
    }
    if ((name === "dfloor_dig")) {
      return ice(rng);
    }
    if ((name === "dwall_under")) {
      g = grid_of("#2a2c30");
      for (let $98 = 0, $98e = 16; $98 < $98e; $98 += 5) {
        y = $98;
        rect(g, 0, y, 15, (y + 2), "#4a3a2a");
        rect(g, 0, y, 15, y, "#6a5a40");
      }
      rect(g, 6, 0, 8, 15, "#3a4a5a");
      return g;
    }
    if ((name === "dfloor_under")) {
      return grating(rng, "#2a2e34", "#40444a", "#0c0e10");
    }
    if ((name === "dwall_sector7")) {
      g = wallpanel(rng, "#4a4e50", "#6a6e70");
      for (let $99 = 0, $99e = 4; $99 < $99e; $99 += 1) {
        _ = $99;
        { const $100 = rng.randrange(1, 15), $101 = rng.randrange(2, 13);
          x = $100;
          y = $101;
        }
        rect(g, x, y, x, $add(y, rng.randrange(1, 4)), "#5a1a1a");
      }
      return g;
    }
    if ((name === "dfloor_sector7")) {
      g = plate(rng, "#3a3a3c", "#28282a", "#4a4a4c");
      speckle(g, rng, ["#4a2222"], 0.04);
      return g;
    }
    if ((name === "dwall_magdalene")) {
      g = wallpanel(rng, "#3a4048", "#5a6068");
      rect(g, 0, 7, 15, 8, "#8a6a20");
      return g;
    }
    if ((name === "dfloor_magdalene")) {
      g = plate(rng, "#30363e", "#20262e", "#48505a");
      speckle(g, rng, ["#c8d8e8"], 0.03);
      return g;
    }
    if ((name === "dwall_reclaim")) {
      g = stone_blocks(rng, "#4a5450", "#2a3230", 8, 4);
      speckle(g, rng, ["#3a5a4a", "#2a4a3a"], 0.12);
      return g;
    }
    if ((name === "dfloor_reclaim")) {
      g = grid_of("#3a4440");
      speckle(g, rng, ["#34403c", "#42504a", "#2a4a40"], 0.4);
      return g;
    }
    if ((name === "slush")) {
      g = ice(rng, "#90a8b8");
      speckle(g, rng, ["#6a8090", "#a0b8c8"], 0.4);
      return g;
    }
    if ((name === "crevasse")) {
      g = ice(rng);
      for (let $102 = 0, $102e = 16; $102 < $102e; $102 += 1) {
        y = $102;
        w = (3 + Math.trunc((2 * math.sin((y / 2.5)))));
        rect(g, (8 - w), y, (7 + w), y, "#0a1420");
        $set($get(g, y), (8 - w), "#4a6a80");
      }
      return g;
    }
    if ((name === "steam")) {
      g = grating(rng, "#2a2e34", "#40444a", "#0c0e10");
      for (let $103 = 0, $103e = 4; $103 < $103e; $103 += 1) {
        _ = $103;
        disc(g, rng.uniform(3, 12), $sub(rng.uniform(3, 12), $mul(frame, 2)), rng.uniform(2, 3.5), "#c8ccd0");
      }
      return g;
    }
    if ((name === "rad")) {
      g = grating(rng, "#2a2e34", "#40444a", "#0c0e10");
      disc(g, 7.5, 7.5, 5, (!$T(frame) ? "#4a8a20" : "#5aa028"));
      disc(g, 7.5, 7.5, 2, "#a0f040");
      return g;
    }
    if ((name === "blood")) {
      g = plate(rng, "#3a3a3c", "#28282a", "#4a4a4c");
      for (let $104 = 0, $104e = 5; $104 < $104e; $104 += 1) {
        _ = $104;
        disc(g, rng.uniform(2, 13), rng.uniform(2, 13), rng.uniform(1, 3.5), rng.choice(["#5a0a0a", "#7a1414"]));
      }
      return g;
    }
    if ((name === "breach")) {
      g = plate(rng, "#30363e", "#20262e", "#48505a");
      disc(g, 7.5, 7.5, 4.5, "#04040c");
      for (let $105 = 0, $105e = 5; $105 < $105e; $105 += 1) {
        _ = $105;
        $set($get(g, rng.randrange(4, 12)), rng.randrange(4, 12), "#f0f0ff");
      }
      for (let $106 = 0, $106e = 16; $106 < $106e; $106 += 1) {
        k = $106;
        if (($T(frame) && ($modn(k, 3) === 0))) {
          $set($get(g, k), rng.randrange(16), "#c8d8e8");
        }
      }
      return g;
    }
    if ((name === "water")) {
      g = grid_of("#2a4a48");
      for (let $107 = 0, $107e = 16; $107 < $107e; $107 += 1) {
        y = $107;
        x0 = $mod($add($mul(y, 3), $mul(frame, 2)), 16);
        {
          const $108 = "#4a7068";
          $set($get(g, y), x0, $108);
          $set($get(g, y), $modn((x0 + 1), 16), $108);
        }
      }
      return g;
    }
    if ((name === "sludge")) {
      g = grid_of("#4a4a2a");
      speckle(g, rng, ["#5a5a30", "#3a3a20", "#6a6a3a"], 0.5);
      if ($T(frame)) {
        disc(g, 9, 6, 1.2, "#7a7a4a");
      }
      return g;
    }
    if ((name === "throat")) {
      g = grid_of("#5a2a30");
      for (let $109 = 0, $109e = 16; $109 < $109e; $109 += 1) {
        y = $109;
        for (let $110 = 0, $110e = 16; $110 < $110e; $110 += 1) {
          x = $110;
          if (($mod($add($add(x, $mul(y, 2)), $mul(frame, 3)), 7) === 0)) {
            $set($get(g, y), x, "#7a3a40");
          } else if (($mod($add($mul(x, 3), y), 11) === 0)) {
            $set($get(g, y), x, "#3a1a20");
          }
        }
      }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#2a2c30");
      rect(g, 1, 0, 14, 15, "#6a5a3a");
      for (let $111 = 2, $111e = 14; $111 < $111e; $111 += 3) {
        x = $111;
        rect(g, x, 0, x, 15, "#3a3020");
      }
      rect(g, 1, 7, 14, 8, "#e0b020");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  THEME_NAMES = ["dig", "under", "sector7", "magdalene", "reclaim"];
  $M.THEME_NAMES = THEME_NAMES;
  TERRAIN = $add($add($add(["deck", "plaza", "grate", "hazard", "dockfloor", "hull", "module", "module2", "module3", "viewport", "pipes", "crates", "console", "lamp", "foam", "placard", "hatch", "airlock", "lift", "downhatch", "bulkhead", "umbilical", "sluice", "pool", "floor", "tilef", "carpet", "mesh", "pew_gap", "wall", "bed", "locker", "terminal", "table", "counter", "desk", "medpod", "cryopod", "shelf", "crate", "crate_open", "pew", "altar", "taps", "stove", "tray", "window", "safe", "morgue", "rack", "vesper", "exit", "scrubber", "scrubber_ok", "stairs_down", "stairs_up"], (($112) => {
    const $r = [];
    let t;
    for (const $113 of $112) {
      t = $113;
      $r.push(("dwall_" + t));
    }
    return $r;
  })(THEME_NAMES)), (($114) => {
    const $r = [];
    let t;
    for (const $115 of $114) {
      t = $115;
      $r.push(("dfloor_" + t));
    }
    return $r;
  })(THEME_NAMES)), ["slush", "crevasse", "steam", "rad", "blood", "breach", "water", "sludge", "throat", "gate"]);
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["viewport", "window", "pipes", "console", "lamp", "airlock", "lift", "pool", "terminal", "medpod", "cryopod", "altar", "stove", "vesper", "steam", "rad", "breach", "water", "sludge", "throat", "scrubber"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px;
    tiles = $d([]);
    for (const $116 of TERRAIN) {
      name = $116;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $117 of PEOPLE.items()) {
      const $118 = $u($117);
      name = $118[0];
      const $119 = $u($118[1]);
      shape = $119[0];
      pal = $119[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $120 of ART.items()) {
      const $121 = $u($120);
      name = $121[0];
      const $122 = $u($121[1]);
      pal = $122[0];
      rows = $122[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "bolt", "flame", "chorister", "cantor"]), FLOOR_ITEMS);
    for (const $123 of sprites.items()) {
      const $124 = $u($123);
      name = $124[0];
      px = $124[1];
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
  { const $125 = 66, $126 = 46;
    CITY_W = $125;
    CITY_H = $126;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  COR_X = [5, 19, 33, 47, 61];
  $M.COR_X = COR_X;
  COR_Y = [5, 17, 29, 41];
  $M.COR_Y = COR_Y;
  PLAZA = [34, 18, 46, 28];
  $M.PLAZA = PLAZA;
  AIRLOCK = [1, 23];
  $M.AIRLOCK = AIRLOCK;
  UMBILICAL = [64, 23];
  $M.UMBILICAL = UMBILICAL;
  LIFT = [40, 42];
  $M.LIFT = LIFT;
  BULKHEAD = [40, 30];
  $M.BULKHEAD = BULKHEAD;
  SLUICE = [58, 32];
  $M.SLUICE = SLUICE;
  SITES = $d(["ops", ["Ops", "ops", [0, 0, null], "module"], "infirmary", ["the Infirmary", "infirmary", [1, 0, null], "module3"], "security", ["Security", "security", [2, 0, "L"], "module"], "chapel", ["the Chapel", "chapel", [2, 0, "R"], "module2"], "dorms", ["the Dorms", "dorms", [3, 0, null], "module2"], "dock", ["the Docking Module", "dock", [0, 1, null], "module"], "galley", ["the Galley", "galley", [1, 1, "L"], "module2"], "sump", ["the Sump", "sump", [1, 1, "R"], "module2"], "commissary", ["the Commissary", "commissary", [3, 1, "L"], "module"], "hydro", ["Hydroponics", "hydro", [3, 1, "R"], "module3"], "engineering", ["Engineering", "engineering", [0, 2, null], "module"], "blasting", ["the Blasting Store", "blasting", [1, 2, "L"], "module2"], "dighead", ["the Dig Head", "dighead", [1, 2, "R"], "module"]]);
  $M.SITES = SITES;
  BIG_SITES = $d(["patience", ["the Patience", "patience"]]);
  $M.BIG_SITES = BIG_SITES;
  block_rect = (i, j, half = null) => {
    let x0, x1, y0, y1;
    { const $127 = ($get(COR_X, i) + 1), $128 = ($get(COR_X, (i + 1)) - 1);
      x0 = $127;
      x1 = $128;
    }
    { const $129 = ($get(COR_Y, j) + 1), $130 = ($get(COR_Y, (j + 1)) - 1);
      y0 = $129;
      y1 = $130;
    }
    if ((half === "L")) {
      x1 = (x0 + 5);
    } else if ((half === "R")) {
      x0 = (x0 + 7);
    }
    return [x0, y0, x1, y1];
  };
  $M.block_rect = block_rect;
  district = (x, y) => {
    if ((($le($get(PLAZA, 0), x) && $le(x, $get(PLAZA, 2))) && ($le($get(PLAZA, 1), y) && $le(y, $get(PLAZA, 3))))) {
      return "the Concourse";
    }
    if ($le(x, $get(COR_X, 0))) {
      return "the west corridor, by the docking ring";
    }
    if ($ge(x, $get(COR_X, -1))) {
      return "the east corridor, by the Magdalene's umbilical";
    }
    if ($le(y, $get(COR_Y, 0))) {
      return "the north corridor";
    }
    if ($ge(y, $get(COR_Y, -1))) {
      return "the south corridor, over the ice yard";
    }
    if ($ge(y, $get(COR_Y, 2))) {
      return (((33 <= x) && (x <= 47)) ? "the south ring, by Sector 7" : "the south ring");
    }
    return ((y < ($get(COR_Y, 1) + 2)) ? "the north ring" : "the middle ring");
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, area, used, y, x, j, x0, y0, x1, y1, sid, name, kind, i, half, look, door;
    rng = random.Random("lazarus");
    { const $131 = CITY_W, $132 = CITY_H;
      W = $131;
      H = $132;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $134 = 0, $134e = H; $134 < $134e; $134 += 1) {
        _ = $134;
        $r.push($mul(["hull"], W));
      }
      return $r;
    })();
    area = $K(Area, null, ["city", ["city"], g, "the Ring"], {edge: "hull"});
    used = new $S();
    for (const $135 of COR_Y) {
      y = $135;
      for (let $136 = $get(COR_X, 0), $136e = ($get(COR_X, -1) + 1); $136 < $136e; $136 += 1) {
        x = $136;
        $set($get(g, y), x, (($mod(x, 7) === 3) ? "grate" : "deck"));
      }
    }
    for (const $137 of COR_X) {
      x = $137;
      for (let $138 = $get(COR_Y, 0), $138e = ($get(COR_Y, -1) + 1); $138 < $138e; $138 += 1) {
        y = $138;
        $set($get(g, y), x, (($mod(y, 7) === 3) ? "grate" : "deck"));
      }
    }
    for (let $139 = 0, $139e = 3; $139 < $139e; $139 += 1) {
      j = $139;
      for (let $140 = 0, $140e = 4; $140 < $140e; $140 += 1) {
        i = $140;
        {
          const $141 = block_rect(i, j);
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
            $set($get(g, y), x, ((rng.random() < 0.08) ? "pipes" : ((rng.random() < 0.08) ? "crates" : "module")));
          }
        }
      }
    }
    {
      const $145 = PLAZA;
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
        $set($get(g, y), x, "plaza");
        used.add([x, y]);
      }
    }
    for (const $149 of [[36, 20], [44, 20], [36, 26], [44, 26]]) {
      const $150 = $u($149);
      x = $150[0];
      y = $150[1];
      $set($get(g, y), x, "console");
    }
    $set(area.labels, [40, 23], "the Concourse");
    $set($get(g, 23), 40, "placard");
    $set(area.labels, [40, 23], "the station directory");
    for (let $151 = $get(COR_Y, 0), $151e = ($get(COR_Y, -1) + 1); $151 < $151e; $151 += 4) {
      y = $151;
      for (const $152 of COR_X) {
        x = $152;
        if ((($get($get(g, y), x) === "deck") && !$in([x, y], used))) {
          $set($get(g, y), x, "lamp");
        }
      }
    }
    for (const $153 of SITES.items()) {
      const $154 = $u($153);
      sid = $154[0];
      const $155 = $u($154[1]);
      name = $155[0];
      kind = $155[1];
      const $156 = $u($155[2]);
      i = $156[0];
      j = $156[1];
      half = $156[2];
      look = $155[3];
      {
        const $157 = block_rect(i, j, half);
        const $158 = $u($157);
        x0 = $158[0];
        y0 = $158[1];
        x1 = $158[2];
        y1 = $158[3];
      }
      for (let $159 = y0, $159e = (y1 + 1); $159 < $159e; $159 += 1) {
        y = $159;
        for (let $160 = x0, $160e = (x1 + 1); $160 < $160e; $160 += 1) {
          x = $160;
          $set($get(g, y), x, look);
          used.add([x, y]);
        }
      }
      door = [Math.floor(($add(x0, x1) + 1) / 2), y1];
      $set($get(g, $get(door, 1)), $get(door, 0), "hatch");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
    }
    for (let $161 = 0, $161e = H; $161 < $161e; $161 += 1) {
      y = $161;
      for (let $162 = 0, $162e = W; $162 < $162e; $162 += 1) {
        x = $162;
        if ((($get($get(g, y), x) === "hull") && ($mod($add(x, y), 6) === 0) && (($in(x, [($get(COR_X, 0) - 1), ($get(COR_X, -1) + 1)]) && ($le($get(COR_Y, 0), y) && $le(y, $get(COR_Y, -1)))) || ($in(y, [($get(COR_Y, 0) - 1), ($get(COR_Y, -1) + 1)]) && ($le($get(COR_X, 0), x) && $le(x, $get(COR_X, -1))))))) {
          $set($get(g, y), x, "viewport");
        }
      }
    }
    for (let $163 = 20, $163e = 27; $163 < $163e; $163 += 1) {
      y = $163;
      for (const $164 of $add($b.list($b.range(1, $get(COR_X, 0))), $b.list($b.range(($get(COR_X, -1) + 1), (W - 1))))) {
        x = $164;
        $set($get(g, y), x, "dockfloor");
      }
    }
    for (let $165 = $get(COR_X, 0), $165e = ($get(COR_X, -1) + 1); $165 < $165e; $165 += 1) {
      x = $165;
      if (((38 <= x) && (x <= 42))) {
        $set($get(g, ($get(COR_Y, -1) + 1)), x, "deck");
      }
    }
    for (let $166 = 20, $166e = 27; $166 < $166e; $166 += 1) {
      y = $166;
      {
        const $167 = "hazard";
        $set($get(g, y), 2, $167);
        $set($get(g, y), (W - 3), $167);
      }
    }
    $set($get(g, $get(AIRLOCK, 1)), $get(AIRLOCK, 0), "airlock");
    $set(area.links, AIRLOCK, ["bld", "patience"]);
    $set(area.labels, AIRLOCK, "the docking airlock, and the Patience");
    $set($get(g, $get(UMBILICAL, 1)), $get(UMBILICAL, 0), "umbilical");
    $set(area.links, UMBILICAL, ["lead", "magdalene"]);
    $set(area.labels, UMBILICAL, "the Magdalene's umbilical");
    $set($get(g, $get(LIFT, 1)), $get(LIFT, 0), "lift");
    $set(area.links, LIFT, ["lead", "dig"]);
    $set(area.labels, LIFT, "the Dig lift");
    for (let $168 = 34, $168e = 47; $168 < $168e; $168 += 1) {
      x = $168;
      $set($get(g, 30), x, (!$eq(x, $get(BULKHEAD, 0)) ? "foam" : "bulkhead"));
    }
    for (let $169 = 31, $169e = 41; $169 < $169e; $169 += 1) {
      y = $169;
      for (let $170 = 34, $170e = 47; $170 < $170e; $170 += 1) {
        x = $170;
        $set($get(g, y), x, "module2");
      }
    }
    if ($in("open:sector7", flags)) {
      $set($get(g, 30), $get(BULKHEAD, 0), "hatch");
    }
    $set(area.links, BULKHEAD, ["lead", "sector7"]);
    $set(area.labels, BULKHEAD, "the Sector 7 bulkhead");
    $set($get(g, $get(SLUICE, 1)), $get(SLUICE, 0), "sluice");
    $set(area.links, SLUICE, ["lead", "reclaim"]);
    $set(area.labels, SLUICE, "the Reclamation sluice");
    for (let $171 = 31, $171e = 41; $171 < $171e; $171 += 1) {
      y = $171;
      for (let $172 = 48, $172e = 61; $172 < $172e; $172 += 1) {
        x = $172;
        if (($get($get(g, y), x) === "module")) {
          $set($get(g, y), x, ($T($mod($add(x, y), 3)) ? "pipes" : "module3"));
        }
      }
    }
    for (let $173 = ($get(SLUICE, 0) + 1), $173e = $get(COR_X, -1); $173 < $173e; $173 += 1) {
      x = $173;
      $set($get(g, $get(SLUICE, 1)), x, "deck");
    }
    area.start = [($get(AIRLOCK, 0) + 3), $get(AIRLOCK, 1)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["ops", ["carpet", ["WWWWWWWWWWWWW", "WNTTT.N.D.ZNW", "W.....W.1...W", "W.2...W.....W", "W.....WW.WWWW", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "director", "2", "comms"])], "infirmary", ["tilef", ["WWWWWWWWWWWWW", "WGGG.W.M.M.SW", "W.2..W.....SW", "W.T..W.1..M.W", "WW.WWW......W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "doctor", "2", "medic"])], "security", ["floor", ["WWWWWW", "WRR1LW", "W....W", "WT...W", "W2...W", "WWW+WW"], $d(["1", "deputy", "2", "prisoner"])], "chapel", ["pew_gap", ["WWWWWW", "W.A..W", "W..1.W", "WPP.PW", "WPP.PW", "WWW+WW"], $d(["1", "chaplain"])], "dorms", ["floor", ["WWWWWWWWWWWWW", "WB.B.B.WB.B.W", "W.1....W..4.W", "WB.B.B.W.B.BW", "W..2.......LW", "WL...3.....LW", "WWWWWW+WWWWWW"], $d(["1", "miner", "2", "widow", "3", "kid", "4", "miner2"])], "dock", ["floor", ["WWWWWWWWWWWWW", "WKK..T...KKKW", "W...........W", "WK....1.....W", "W.........KKW", "WL..........W", "WWWWWW+WWWWWW"], $d(["1", "pilot_dock"])], "galley", ["tilef", ["WWWWWW", "WOO1SW", "WCCC.W", "Wt.t.W", "W.t..W", "WWW+WW"], $d(["1", "cook"])], "sump", ["floor", ["WWWWWW", "WXX1SW", "WCCC.W", "W.t.tW", "Wt..2W", "WWW+WW"], $d(["1", "barkeep", "2", "drinker"])], "commissary", ["floor", ["WWWWWW", "WSS1SW", "WCCC.W", "WS..KW", "WK..SW", "WWW+WW"], $d(["1", "quarter"])], "hydro", ["mesh", ["WWWWWW", "WHH.HW", "W..1.W", "WH.HHW", "WH...W", "WWW+WW"], $d(["1", "botanist"])], "engineering", ["mesh", ["WWWWWWWWWWWWW", "WSS.T..v..KKW", "W...........W", "WK..1....2..W", "WLL.......SSW", "W....T......W", "WWWWWW+WWWWWW"], $d(["1", "engineer", "2", "mechanic"])], "blasting", ["floor", ["WWWWWW", "WKKSKW", "W....W", "WK..KW", "WS...W", "WWW+WW"], $d([])], "dighead", ["mesh", ["WWWWWW", "WT.u.W", "W....W", "WL..LW", "W.D..W", "WWW+WW"], $d([])], "patience", ["floor", ["WWWWWWWWWWWWW", "WQ..WYYYYW..W", "W...W....WBBW", "WW.WW....W..W", "W.....L.....W", "W..KK....KK.W", "WWWWWW+WWWWWW"], $d([])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "B", "bed", "L", "locker", "T", "terminal", "t", "table", "C", "counter", "D", "desk", "M", "medpod", "Y", "cryopod", "S", "shelf", "K", "crate", "P", "pew", "A", "altar", "X", "taps", "O", "stove", "H", "tray", "N", "window", "Z", "safe", "G", "morgue", "R", "rack", "V", "vesper", "Q", "terminal", "v", "downhatch", "u", "lift", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  HATCH_LEADS = $d(["engineering", "under", "dighead", "dig"]);
  $M.HATCH_LEADS = HATCH_LEADS;
  SAFE_PLACES = new $S(["patience", "chapel"]);
  $M.SAFE_PLACES = SAFE_PLACES;
  BUNKS = new $S(["dorms", "patience", "infirmary"]);
  $M.BUNKS = BUNKS;
  make_interior = (world, sid, flags) => {
    let floor, rows, cast, g, spots, y, row, area, role, x, name, kind, _, line, ch;
    if ($in(sid, SITES)) {
      {
        const $174 = $get(SITES, sid);
        const $175 = $u($174);
        name = $175[0];
        kind = $175[1];
        _ = $175[2];
        _ = $175[3];
      }
    } else {
      {
        const $176 = $get(BIG_SITES, sid);
        const $177 = $u($176);
        name = $177[0];
        kind = $177[1];
      }
    }
    {
      const $178 = $get(ROOMS, kind);
      const $179 = $u($178);
      floor = $179[0];
      rows = $179[1];
      cast = $179[2];
    }
    { const $180 = [], $181 = $d([]);
      g = $180;
      spots = $181;
    }
    { let $182n = 0; for (const $182 of rows) {
      y = $182n++;
      row = $182;
      line = [];
      { let $183n = 0; for (const $183 of row) {
        x = $183n++;
        ch = $183;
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
    { let $184n = 0; for (const $184 of rows) {
      y = $184n++;
      row = $184;
      { let $185n = 0; for (const $185 of row) {
        x = $185n++;
        ch = $185;
        if ((ch === "+")) {
          area.start = [x, (y - 1)];
        } else if ($in(ch, "vu")) {
          $set(area.links, [x, y], ["lead", $get(HATCH_LEADS, sid)]);
        } else if ((ch === "Q")) {
          area.helm = [x, y];
        }
      } }
    } }
    if (((sid === "blasting") && !$in("charges", flags))) {
      $set(area.items, [2, 2], "gear");
      area.charges = [2, 2];
    }
    for (const $186 of spots.items()) {
      const $187 = $u($186);
      role = $187[0];
      const $188 = $u($187[1]);
      x = $188[0];
      y = $188[1];
      if ($in(role, $get(world, "people"))) {
        $n.append(area.mobs, make_person(world, role, x, y));
      }
    }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["director", ["director", "M", "Director", "the Station Director", false], "comms", ["comms", null, "", "the comms officer", false], "doctor", ["doctor", "F", "Dr.", "the station physician", false], "medic", ["medic", null, "", "the medic", false], "deputy", ["deputy", "F", "Deputy", "the security deputy", false], "prisoner", ["miner3", "M", "", "a miner in a holding cell", false], "chaplain", ["chaplain", "M", "Father", "the chaplain", false], "miner", ["miner", "M", "", "a drill hand", false], "miner2", ["miner2", "F", "", "an ice cutter", false], "widow", ["widow", "F", "", "a widow from the Dig crew", false], "kid", ["kid", null, "", "a child, eight or nine", true], "pilot_dock", ["pilot", "F", "", "the docking controller", false], "cook", ["cook", null, "", "the cook", false], "barkeep", ["barkeep", null, "", "the bartender at the Sump", false], "drinker", ["miner3", null, "", "a loader driver, drinking", false], "quarter", ["quarter", null, "", "the quartermaster", false], "botanist", ["botanist", null, "", "the hydroponics tech", false], "engineer", ["engineer", "M", "Chief", "the chief engineer", false], "mechanic", ["mechanic", null, "", "a mechanic", false], "foreman", ["hollow", "M", "", "the Dig foreman", false], "pilot", ["pilot", "F", "", "the Magdalene's pilot", false]]);
  $M.ROLES = ROLES;
  MIMIC_ROLES = ["medic", "cook", "botanist", "miner", "miner2", "barkeep", "mechanic", "comms", "widow", "drinker", "pilot_dock"];
  $M.MIMIC_ROLES = MIMIC_ROLES;
  COMPANIONS = ["deputy", "medic", "miner", "miner2", "mechanic", "prisoner", "drinker", "pilot", "comms", "botanist", "widow", "kid", "pilot_dock", "cook", "barkeep"];
  $M.COMPANIONS = COMPANIONS;
  SAVEABLE = (($189) => {
    const $r = [];
    let r;
    for (const $190 of $189) {
      r = $190;
      if (!((r !== "foreman"))) continue;
      $r.push(r);
    }
    return $r;
  })(ROLES);
  $M.SAVEABLE = SAVEABLE;
  SHOPS = $d(["quarter", "commissary", "barkeep", "sump", "doctor", "infirmary", "cook", "galley", "deputy", "armory"]);
  $M.SHOPS = SHOPS;
  make_people = (rng) => {
    let people, used, role, tile, sex, honorific, title, young, name, first, last, full, short;
    people = $d([]);
    used = new $S();
    for (const $191 of ROLES.items()) {
      const $192 = $u($191);
      role = $192[0];
      const $193 = $u($192[1]);
      tile = $193[0];
      sex = $193[1];
      honorific = $193[2];
      title = $193[3];
      young = $193[4];
      sex = ($T(sex) ? sex : rng.choice("MF"));
      name = null;
      while ((!$T(name) || $in(name, used) || $in($get($n.split(name), 1), (($194) => {
        const $r = new $S();
        let n;
        for (const $195 of $194) {
          n = $195;
          $r.add($get($n.split(n), 1));
        }
        return $r;
      })(used)))) {
        name = person_name(rng, sex);
      }
      used.add(name);
      {
        const $196 = $n.split(name);
        const $197 = $u($196);
        first = $197[0];
        last = $197[1];
      }
      full = ($T(honorific) ? $fmt("%s %s", [honorific, name]) : name);
      short = ($T(honorific) ? $fmt("%s %s", [honorific, last]) : first);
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
    m.mimic = $eq(role, $get(world, "mimic"));
    {
      const $198 = role_talk(world, role);
      const $199 = $u($198);
      m.talk = $199[0];
      m.greet = $199[1];
    }
    return m;
  };
  $M.make_person = make_person;
  fill = (text, world) => {
    let p, names, r, v, mi, m;
    p = $get(world, "people");
    names = (($200) => {
      const $r = new $D();
      let r, v;
      for (const $201 of $200) {
        const $202 = $u($201);
        r = $202[0];
        v = $202[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($203) => {
      const $r = new $D();
      let r, v;
      for (const $204 of $203) {
        const $205 = $u($204);
        r = $205[0];
        v = $205[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    names.update((($206) => {
      const $r = new $D();
      let r, v;
      for (const $207 of $206) {
        const $208 = $u($207);
        r = $208[0];
        v = $208[1];
        $r.set((r + "_first"), $get(v, "first"));
      }
      return $r;
    })(p.items()));
    for (const $209 of p.items()) {
      const $210 = $u($209);
      r = $210[0];
      v = $210[1];
      m = ($get(v, "sex") === "M");
      names.update($d([(r + "_he"), ($T(m) ? "he" : "she"), (r + "_He"), ($T(m) ? "He" : "She"), (r + "_his"), ($T(m) ? "his" : "her"), (r + "_him"), ($T(m) ? "him" : "her"), (r + "_title"), $get(v, "title")]));
    }
    mi = $get(p, $get(world, "mimic"));
    names.update($d(["mimic", $get(mi, "short"), "mimic_full", $get(mi, "name"), "mimic_title", $get(mi, "title"), "mimic_he", (($get(mi, "sex") === "M") ? "he" : "she"), "mimic_He", (($get(mi, "sex") === "M") ? "He" : "She"), "mimic_his", (($get(mi, "sex") === "M") ? "his" : "her"), "mimic_him", (($get(mi, "sex") === "M") ? "him" : "her"), "doctor_short", $get($n.split($get($get(p, "doctor"), "name")), -1), "numbers", NUMBERS]));
    return $format(text, [], names);
  };
  $M.fill = fill;
  TOPICS = $d(["dig", "The Dig's the shaft, south side, off the Dig Head. Two kilometres down into the ice. They found something at the bottom. They brought something UP.", "reli", "The Reliquary. That's what the survey crew called it. Don't ask me why. Don't ask me anything about it.", "sect", "Sector 7's the south dorms. Foamed shut, three weeks back, with the Dig crew inside. Deputy {deputy} gave the order.", "magd", "The Magdalene. The ore hauler on the east umbilical. Came in forty days ago for a pickup. Nobody came off her. Nobody went aboard after the first lot. She's cold and dark and open to space.", "pati", "Your tug? The station's got it clamped. VESPER locked every clamp on the ring when the quarantine came down. Ask the DIRECTOR.", "clam", "The docking clamps are VESPER's. VESPER does what the Director says, and the Director does what the Company says.", "vesp", "VESPER's the station mind. Ops, life support, the clamps. Its core's down in the UNDERDECK, under Engineering.", "unde", "The Underdeck: scrubbers, reactor, VESPER's core. Hatch is in Engineering. Chief {engineer} won't go down any more.", "dire", "Director {director}. In Ops, north-west. Hasn't come out in a week. Talks to the Company on the long-range set. The Company doesn't talk back. Or it does, and he doesn't tell us.", "comp", "Halvorsen-Kade. They own the station, the ice, the air, and us. The DUE DILIGENCE is coming. That's their ship.", "due", "The Due Diligence. Company ship. Day four, evening, the Director says. He says it's a relief ship. He doesn't look relieved.", "psal", "The singing. The Psalm, the chaplain calls it. You hear it in the pipes at night. Some people listen too long. Then they don't come back. Or they do.", "hum", "The humming? It's coming up from the Dig. Through the ice, through the pipes, through the walls. Through you, if you let it.", "holl", "Hollowed. That's what we call them. People who went quiet, and then went walking. They look like themselves. They aren't.", "tooth", "The thing they brought up from the Dig. The Director had it locked away. Asset 9, the Company calls it.", "asse", "Asset 9. The Company's word for the thing from the Dig. Not ours.", "recl", "Reclamation. Water recycling, under the east side. Flooded since the pumps went. The sluice is on the south-east ring.", "scru", "The CO2 scrubbers are down in the Underdeck. They're failing. Chief {engineer} says we've got two days, three if we breathe slow.", "filt", "A scrubber filter? The quartermaster's out. The last spares went somewhere. Ask Chief {engineer}.", "blas", "The Blasting Store, south side, by the Dig Head. Charges, detonators. Locked. The foreman had a key. So did Security.", "char", "Mining charges are in the Blasting Store. Locked, though.", "fore", "Foreman {foreman_full}. Went down the Dig the day it all started, to bring his crew up. Didn't come back up.", "chap", "The chapel's got its own power cell. The lights never go out in there. Father {chaplain} keeps the door open. People sleep there now.", "doc", "Dr. {doctor_short}, in the Infirmary. If you're hurt, if you're sick. If you need to know whether someone's still a person.", "infi", "The Infirmary's north side, next to Ops.", "secu", "Security, north side. Deputy {deputy}'s there, and the cells, and the armory.", "evac", "Leave? On what? Your tug's clamped. If you get it loose, I'll go. Anyone would. Anyone who's still themselves.", "numb", "The numbers? Four, one, nine, zero. On the walls, on the mirrors. Nobody admits to writing them.", "4190", "Four, one, nine, zero. Somebody said it's a depth. In metres."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["director", ["Who let you in here? This is a restricted module.", $d(["job", "I am the Station Director of Lazarus Deep, a Halvorsen-Kade Extraction facility. I'm responsible for this station, its assets, and its personnel. In that order, I'm told.", "news", "Help is coming. The DUE Diligence docks on Day 4. Until then, the QUARANTINE stands. Nobody leaves.", "quar", "Quarantine Order 9. VESPER holds every clamp on the ring until the Company lifts it. Your tug included. I'm sorry. No, I'm not.", "pati", "Your tug stays clamped. I don't make the rules. I enforce them.", "clam", "The clamps stay shut. Don't ask me again.", "over", "The override is a Company code. I don't give out Company codes to contractors.", "due", "The Due Diligence is a relief ship. She'll take care of everything. Everything.", "dig", "The Dig is closed. Operational matter. Not your concern.", "reli", "I don't know what you're talking about.", "tooth", "I don't know what you're talking about.", "asse", "Where did you hear that word? ...It doesn't matter. Get out of my office.", "comp", "The Company has been very clear. We wait. We cooperate. We don't make it worse.", "safe", "Stay away from that."])], "comms", ["You're the tug crew? God. Somebody new.", $d(["job", "Comms. I run the array, the long-range set, the station net. Or I did. The Director's locked me out of half of it.", "news", "The Director talks to the Company every night on the long-range set. I hear his end. He says 'yes' a lot. He says 'understood'. Once he said 'all of them?'", "dire", "Fifty-eight days ago a packet came in for the Director, eyes only. I logged the header before he wiped it: DIRECTIVE 9. Then he started bringing things up from the Dig.", "arra", "The array can still reach the public relay at Kessler Point. Not the Company's net: the public one. If you had something worth BROADCASTING, the whole Rim would hear it. The Company couldn't bury it.", "broa", "Bring me proof. Real proof: the Directive, the logs. I'll send it from the array console, here in Ops. Or you can, if you know your way round a terminal.", "vesp", "VESPER's core is in the Underdeck, under Engineering. If anyone could talk VESPER into opening the clamps without the Director's code, it'd be someone who knows AI. Or someone with a big enough hammer."])], "doctor", ["Sit down before you fall down. Are you hurt? Are you... you?", $d(["job", "I'm the station physician. Also the Company's science liaison, God help me. I told {director} not to bring it up. I wrote it down. Nobody reads what I write down.", "news", "The morgue was full. Eleven bodies. Now it's empty. Nobody carried them out. They WALKED out.", "holl", "I've opened three of them. There's nothing inside. No organs, no blood. Skin and bone and a sort of... resonance. They're hollow, like a bell. They keep their temperature at ambient. They don't eat. And they don't stay down. Except the one we burned.", "burn", "We cremated one. Bryce, from the drill crew. It was the only one that didn't get back up. FIRE. Whatever's inside them, it doesn't like fire.", "fire", "Fire. It's the only thing that keeps them down. Remember that.", "tooth", "The thing from the Dig. A curved thing, like a tooth, as long as my arm. It was warm. It hummed. {director} took it from my cold store to his SAFE in Ops. As if a safe would help.", "note", $d(["say", "My notes. Everything I found. They're on my terminal. If something happens to me, someone should have them. ...Here. The password is my daughter's name.", "check", ["Intellect", ["Psychology", "Pathology", "Surgery"]], "mod", 10, "ok", "You want my notes? Fine. They're on the terminal by the morgue drawers. My password's my daughter's name: ELSPETH. Take them. Show them to everyone.", "fail", "My notes are mine until I know whose side you're on.", "flag", "doc_pass"]), "scan", "A medscanner will tell you if someone's still alive in there. No heartbeat, no heat: hollow. I had one. It went walking with Dr. Hale.", "medp", "The medpods mend Wounds, slowly. A week to do it properly. We don't have a week."])], "medic", ["Need patching? Doc's busy. Doc's always busy.", $d(["job", "I'm the medic. I set bones, sew cuts, and count the dead. Counting's the hard part.", "news", "Somebody's writing {numbers} on the mirrors. On the Infirmary mirror, last night. In something dark."])], "deputy", ["Stop there. Hands where I can see them. ...All right.", $d(["job", "Security deputy. The Chief's gone, so I'm security. I've got the armory, the cells, and a lot of things I'd like to forget.", "news", "I foamed SECTOR 7. Twenty-one days ago. The Chief went in after the Dig crew and I sealed it behind him, because he told me to. I can still hear him knocking, some nights. That's not him.", "sect", "The bulkhead's foamed and welded. You'd need a cutter or a welder to get through. And then you'd need a reason.", "chie", "Chief Marsh. He had the BLASTING Store key on him, and the armory codes. He went into Sector 7 with both.", "blas", "The Blasting Store's by the Dig Head. The Chief had one key. The foreman had the other. Both went below.", "armo", "The armory's mine to issue. I issue to people I trust. You want a gun, earn it.", "pris", $d(["say", "{prisoner_full} tried to cut the Sector 7 bulkhead open. Says his wife's in there. She is, in a way. He stays in the cell where he can't let anything out.", "check", ["Intellect", ["Command", "Psychology"]], "ok", "...Maybe you're right. Maybe locking up the ones who still cry is the wrong way round. Go on. He's free. Keep him away from that bulkhead.", "fail", "He stays where he is.", "flag", "freed"]), "free", $d(["say", "Let him go? Why would I?", "check", ["Intellect", ["Command", "Psychology"]], "ok", "...Maybe you're right. Maybe locking up the ones who still cry is the wrong way round. Go on. He's free. Keep him away from that bulkhead.", "fail", "He stays where he is.", "flag", "freed"])])], "prisoner", ["Are you here to let me out? Are you here to let HER out?", $d(["job", "I'm a loader driver. Was. My wife was on the Dig crew. She's in Sector 7. They sealed her in. They SEALED her in.", "news", "I hear her through the wall. She's singing. She never sang. She couldn't hold a tune to save her life.", "wife", "Her name's {prisoner_first}'s Annika. Annika Brandt-{prisoner_first}. She wears my ring on a chain round her neck because it's too big for her finger. If you go in there... if you find her... bring me the ring. Please."])], "chaplain", ["Come in. The lights stay on in here. That's all I can promise.", $d(["job", "I'm the chaplain. Station-licensed, all faiths, no particular god. I sit with people. Lately I sit with a lot of people.", "news", "People sleep here now. The chapel has its own power cell. The lights never go out. Nothing has come in here. Not yet.", "psal", $d(["say", "It's not singing to us. It's singing FOR something. Calling it, the way you call a dog. We're what it eats while it waits.", "learn", "psalm"]), "pray", "I pray. It doesn't answer. The other thing answers. I've stopped praying out loud.", "grav", "What's taken from a grave should go back to it. That's older than any church. They took something out of the ice. Put it back, and seal the grave behind it.", "tooth", "Put it back where it came from. And then bury it, deep. Don't sell it. Don't study it. Don't let the Company have it.", "reli", "The miners call it the Reliquary. A reliquary holds a saint's bones. I think it holds something's teeth. One of them's missing. It wants it back."])], "miner", ["Tug crew, yeah? You got room on that tug?", $d(["job", "Drill hand on the Dig. Four years. Best money I ever made. Worst money I ever made.", "news", "We broke through at FOUR thousand one hundred and ninety metres. Into nothing. A space. A RELIQUARY, the survey kids called it. Ribs. Like the inside of a throat.", "four", "Four, one, nine, zero. Four thousand one hundred and ninety metres. That's the depth. Somebody's writing it on the walls.", "dig", "Take the lift from the Dig Head. Three stops: the shaft foot, the breach, the Reliquary. It's cold enough down there to stop your heart. Something else will, first."])], "miner2", ["Don't. Just. Give me a minute.", $d(["job", "Ice cutter. I cut the ice they ship. Did. Nobody's shipped ice in three weeks.", "news", "The FOREMAN went down to get his crew out, the first day. He called up from the shaft foot. He said the survey was wrong. He said he had it all on his log. Then he stopped calling.", "fore", "{foreman_full}. Good man. Hard, but good. He'd have his SURVEY log on him: he never put it down. If you go down there, he'll be at the shaft foot. Whatever's left.", "surv", "The survey log. The foreman's recorder. Everything they found, and when the Company knew."])], "widow", ["You're not from here. You don't know anybody here. That's good. That's better.", $d(["job", "I was a cook on the Dig crew's shift. My husband, Tomas, was a driller. He's in Sector 7.", "news", "The kid keeps asking when her father's coming back. I don't know what to tell her.", "toma", "Tomas Iwu. He's in Sector 7. He's dead, or he's worse. I'd like his TAGS. I'd like something to bury."])], "kid", ["Are you a spaceman? You look like a spaceman.", $d(["job", "I'm eight. I don't have a job. I have a cat. HAD a cat.", "news", "Daddy's in Sector 7 singing. Mama says he isn't. But I hear him.", "cat", "Mister Buttons. He's grey and he's got one white foot. He went down the drains in Hydroponics and now he's in RECLAMATION. I hear him meowing in the pipes.", "butt", "Mister Buttons is my CAT. He's in Reclamation. Can you get him? Please?"])], "pilot_dock", ["Docking control. Such as it is.", $d(["job", "I run the docking ring. Ran. VESPER runs it now. I just watch the lights.", "news", "Your tug came in on auto-approach and VESPER clamped her before you'd thawed. Quarantine Order 9. Every clamp on the ring.", "clam", "Three ways to open a clamp. The DIRECTOR's override code. VESPER, if you can talk to its core. Or a pilot who'll fire the main drive with the clamps still on and RIP free. That tears the hull. People in the hold die.", "rip", "I've seen it done once. The tug made it. Half the hold didn't. If you've got PILOTING, you could try it. I wouldn't.", "magd", "The Magdalene came in forty days ago. Ore hauler. She docked, her crew went aboard the station for a night, and then they went back aboard her and she never left. She's been dark since. Somebody vented her to space."])], "cook", ["Eat something. Everyone has to eat something.", $d(["job", "I run the galley. Three meals a day, even now. Somebody has to.", "news", "Eleven people came to breakfast this morning. Twelve yesterday. I make the same amount. I can't stop.", "eat", "Here. Take a ration. It's not much.", "food", "Here. Take a ration. It's not much."])], "barkeep", ["The Sump's open. The Sump is always open.", $d(["job", "I pour drinks. People talk. I listen. That's the job, on any station, at the end of the world.", "news", "Things you hear at the bar: the Director's got something in his SAFE that hums. The Company ship isn't a relief ship. And Reclamation's got something in the water.", "cont", "Contraband? I might have a few things under the counter. For the right price. Ask to BUY."])], "drinker", ["Pull up a stool. It's that or the dark.", $d(["job", "I drove a loader in the ice yard. The yard's been dark since the pumps went.", "news", "I saw the Director carry a box out of the Infirmary, late. Little box. It was humming. He took it into Ops and he hasn't come out since."])], "quarter", ["Commissary. Company prices, Company scrip, no credit.", $d(["job", "Quartermaster. I stock it, I price it, I sell it. Company policy. Even now. ESPECIALLY now.", "news", "The Director requisitioned every spare scrubber FILTER in stores. Every one. Said they were Company assets. Then he sent them down to the Magdalene for the pickup, and they never came back.", "filt", "Scrubber filters? The last of them went over to the Magdalene, for the Company pickup. If they're anywhere, they're aboard her. Or somewhere somebody stashed one.", "pric", "The prices are the prices. Take it up with Halvorsen-Kade."])], "botanist", ["Careful of the trays. They're all we've got.", $d(["job", "Hydroponics. Air and food. The plants keep us breathing a little, now the SCRUBBERS are failing.", "news", "The rats went in one night. All forty. I found the cage door open from the inside. And their tails... there were tails left in the cage. Knotted together.", "rats", "The rats. Something knotted them together. I think the knot walked off on its own."])], "engineer", ["If you're not here to fix something, you're in the way.", $d(["job", "Chief engineer. Reactor, scrubbers, power, the lifts. I used to have a crew. Now I've got {mechanic_first} and a bad back.", "news", "The CO2 SCRUBBERS are going. Day three, maybe, the air starts to go bad. A day after that people stop waking up.", "scru", $d(["say", "The scrubber bank's on the first level of the Underdeck, through the hatch here. It needs a fresh FILTER cartridge, and somebody who knows what they're doing to fit it. I can't go down. Not any more.", "learn", "scrubbers"]), "filt", "A filter cartridge. A big grey canister, sealed. If you find one, take it to the scrubber bank, Underdeck level one. Fit it, and I'll owe you my life. Literally.", "unde", "The hatch to the Underdeck is right here in Engineering. Level one: the scrubbers. Level two: the reactor and VESPER's core. Mind the radiation; the shielding's cracked.", "vesp", "VESPER's core is on the bottom level of the Underdeck. It holds the clamp valves. Talk it round, if you know AI, or pull its plugs if you know HACKING.", "clam", "The clamps are hydraulic. VESPER holds the valves. Get VESPER to let go, or get the Director's code. Or cut them, from outside, in a suit. I wouldn't.", "weld", "Need to cut something? {mechanic_first} has a hand welder. Ask nicely."])], "mechanic", ["Hand me that... oh. You're not who I thought.", $d(["job", "Mechanic. I keep the Chief's tools in one place and the Chief in one piece.", "news", "Somebody tried to cut the Sector 7 bulkhead last week. Made a mess of it. You'd need a proper WELDER.", "weld", $d(["say", "My welder? It's not a toy.", "check", ["Intellect", ["Mechanical Repair", "Jury-Rigging", "Industrial Equipment", "Engineering"]], "ok", "You know which end's which, at least. Take it. Bring it back. Don't point it at anything you love.", "fail", "No. I've seen how you hold a wrench.", "flag", "got_welder", "give", "hand welder"])])], "pilot", ["Don't shoot! I'm not one of them! I'm NOT!", $d(["job", "I'm the pilot of the Magdalene. Was. Ore hauler, Company charter. Except we weren't here for ore.", "news", "We were sent for the Tooth. Company orders: pick up Asset 9 and run. Then the Director wouldn't hand it over, and my crew started humming, and I ran. I've been hiding down here in the water for three weeks.", "tooth", "Asset 9. The Company wants it more than they want any of us. Read the MANIFEST: it's on the Magdalene's bridge. And read who's on the Due Diligence's crew list. Asset Recovery. Not rescue. Recovery.", "mani", "The Magdalene's manifest is on her bridge, level two. Everything's in there: the pickup, the orders, the clean-up crew coming after us.", "due", "The Due Diligence is an Asset Recovery ship. They don't rescue people. They recover assets and they sterilize the site. That means us."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  TELLS = ["{mimic_full} hasn't eaten in a week. Comes to the galley, sits, doesn't eat. Smiles at the plate.", "{mimic_full} was in Sector 7 the night it was sealed. Walked out after the foam went on. Nobody asked how.", "I looked in on {mimic_full} last night. {mimic_He} was standing in the dark with {mimic_his} eyes open, humming.", "I shook {mimic_full}'s hand, Tuesday. It was cold. Not cold like you've been outside. Cold like the morgue.", "{mimic_full} doesn't sleep. Ever. I've watched. {mimic_He} just sits on the bunk with the light off."];
  $M.TELLS = TELLS;
  ERRAND_WORDS = ["help", "erra", "favo", "task", "need"];
  $M.ERRAND_WORDS = ERRAND_WORDS;
  ERRANDS = [$d(["id", "tags", "giver", "widow", "kind", "fetch", "thing", "dog tags", "lead", "sector7", "level", 1, "pay", 0, "ask", "Tomas is in Sector 7. If you go in, find him. Bring me his TAGS. Please. Something to bury.", "thanks", "...Thank you. Thank you. I'll... thank you. If you get that tug loose, I'll go. The kid and me. We'll go."]), $d(["id", "ring", "giver", "prisoner", "kind", "fetch", "thing", "wedding ring", "lead", "sector7", "level", 2, "pay", 0, "ask", "My wife's in Sector 7. She wears my ring on a chain round her neck. If you find her, bring me the ring. Whatever she is now.", "thanks", "That's hers. That's... she's gone, then. Really gone. ...All right. I'll go wherever you say. I've got nothing here."]), $d(["id", "cat", "giver", "kid", "kind", "pet", "thing", "Mister Buttons", "lead", "reclaim", "level", 1, "pay", 0, "ask", "Mister Buttons is in Reclamation, in the pipes. He's grey, with one white foot. Please get him. Please.", "thanks", "MISTER BUTTONS! You found him! You FOUND him! I'm going to tell everyone you're a real spaceman."]), $d(["id", "insulin", "giver", "drinker", "kind", "deliver", "thing", "insulin", "to", "drinker", "from", "doctor", "pay", 120, "ask", "I'm diabetic. Doc's got my insulin and won't let me have it while I'm drinking. Could you get it off her? Ask her for my INSULIN.", "thanks", "Oh, thank God. Here. Every credit I've got. It's not much. And... if you're getting out, I'm getting out."]), $d(["id", "filter", "giver", "engineer", "kind", "fix", "thing", "spare filter", "pay", 300, "ask", "Find a scrubber filter and fit it in the Underdeck. That's the only help I need. That's the only help any of us need.", "thanks", "The air's turning over. I can hear it. You beautiful idiot. Whatever you need from Engineering, it's yours. And I'll be on that tug."]), $d(["id", "pilot", "giver", "pilot", "kind", "rescue", "thing", "pilot", "lead", "reclaim", "level", 2, "pay", 0, "ask", "Get me out of here. Please. Take me up to the Ring. Somewhere with lights.", "thanks", "Lights. Real lights. Thank you. I'll tell you everything I know. And I can fly anything with an engine."])];
  $M.ERRANDS = ERRANDS;
  Lead = namedtuple("Lead", "name theme levels boss monsters hazard tier vacuum cold");
  $M.Lead = Lead;
  LEADS = $d(["dig", Lead("the Dig", "dig", 3, "cantor", ["hollow", "hollow", "chorister", "flayed"], "slush", 3, false, true), "under", Lead("the Underdeck", "under", 2, null, ["lamprey", "drone", "hollow", "hound"], "steam", 1, false, false), "sector7", Lead("Sector 7", "sector7", 2, null, ["ratknot", "hollow", "hound", "flayed"], "blood", 2, false, false), "magdalene", Lead("the Magdalene", "magdalene", 2, null, ["drone", "hollow", "drone", "flayed"], "breach", 2, true, false), "reclaim", Lead("Reclamation", "reclaim", 2, null, ["lamprey", "ratknot", "lamprey", "hollow"], "water", 1, false, false)]);
  $M.LEADS = LEADS;
  THEMES = (($211) => {
    const $r = new $D();
    let k;
    for (const $212 of $211) {
      k = $212;
      $r.set(k, [("dwall_" + k), ("dfloor_" + k)]);
    }
    return $r;
  })(THEME_NAMES);
  $M.THEMES = THEMES;
  LEVEL_NAMES = $d([["dig", 1], "the shaft foot", ["dig", 2], "the breach", ["dig", 3], "the Reliquary", ["under", 1], "the scrubber deck", ["under", 2], "the reactor deck", ["sector7", 1], "the dorms", ["sector7", 2], "the nest", ["magdalene", 1], "the cargo hold", ["magdalene", 2], "the bridge", ["reclaim", 1], "the settling tanks", ["reclaim", 2], "the deep cistern"]);
  $M.LEVEL_NAMES = LEVEL_NAMES;
  STASHES = $d(["spare filter", [["magdalene", 1], ["sector7", 2], ["reclaim", 2]], "blasting key", [["sector7", 2], ["reclaim", 1], ["under", 2]], "flamethrower", [["magdalene", 2], ["sector7", 1], ["under", 2], ["reclaim", 2]], "medscanner", [["under", 1], ["sector7", 1], ["magdalene", 1]]]);
  $M.STASHES = STASHES;
  RUMOURS = $d(["dig", "They found something at the bottom of the Dig. Four thousand metres down. The lift's in the Dig Head.", "under", "The scrubbers are in the Underdeck, under Engineering. They're failing.", "sector7", "Sector 7 was where the Dig crew slept. It's foamed shut. Something knocks.", "magdalene", "The Magdalene's still on the east umbilical. Open to space. Nobody's been aboard in a month.", "reclaim", "Reclamation's flooded. Something's living in the water."]);
  $M.RUMOURS = RUMOURS;
  LORE = $d([["dig", 1], "A torn page from a survey notebook: 'Strata are LAYERED. Ice doesn't layer like that. It was laid down. Around something.'", ["dig", 2], "Scratched into the ice wall, over and over, by hand: 4190 4190 4190 4190.", ["dig", 3], "Nothing. The walls are ribbed and wet, and warm.", ["under", 1], "A maintenance log: 'Filter cartridges requisitioned by the Director's office. Scrubber bank at 31%.'", ["under", 2], "A note taped to VESPER's core: 'DO NOT LET IT TALK TO YOU FOR LONG.'", ["sector7", 1], "A child's drawing on a bunk: a man with a hole where his face should be, singing. Written under it: DADDY.", ["sector7", 2], "Chief Marsh's notebook, the last page: 'They're in the walls. They're in the walls and they're singing my name and the foam won't hold.'", ["magdalene", 1], "A crew roster with every name crossed out but one: the pilot's.", ["magdalene", 2], "", ["reclaim", 1], "A water-quality report: 'Organic content: anomalous. Do not drink. Do not swim. Do not listen.'", ["reclaim", 2], ""]);
  $M.LORE = LORE;
  generate_world = (seed) => {
    let rng, world, witnesses, tells, stash, used, thing, places, options, spot;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "people", make_people(rng)]);
    $set(world, "mimic", rng.choice(MIMIC_ROLES));
    witnesses = (($213) => {
      const $r = [];
      let r;
      for (const $214 of $213) {
        r = $214;
        if (!(!$eq(r, $get(world, "mimic")))) continue;
        $r.push(r);
      }
      return $r;
    })(["cook", "barkeep", "medic", "miner", "botanist", "drinker", "mechanic", "widow", "chaplain"]);
    tells = rng.sample(TELLS, 3);
    $set(world, "tells", $dict($b.zip(rng.sample(witnesses, 3), tells)));
    { const $215 = $d([]), $216 = new $S();
      stash = $215;
      used = $216;
    }
    for (const $217 of STASHES.items()) {
      const $218 = $u($217);
      thing = $218[0];
      places = $218[1];
      options = $or((($219) => {
        const $r = [];
        let p;
        for (const $220 of $219) {
          p = $220;
          if (!(!$in(p, used))) continue;
          $r.push(p);
        }
        return $r;
      })(places), () => places);
      spot = rng.choice(options);
      used.add(spot);
      $set(stash, thing, $b.list(spot));
    }
    $set(world, "stash", stash);
    $set(world, "crew", (() => {
      const $r = [];
      let _;
      for (let $222 = 0, $222e = 3; $222 < $222e; $222 += 1) {
        _ = $222;
        $r.push(person_name(rng, rng.choice("MF")));
      }
      return $r;
    })());
    $set(world, "errands", (($223) => {
      const $r = [];
      let e;
      for (const $224 of $223) {
        e = $224;
        $r.push($dict(e));
      }
      return $r;
    })(ERRANDS));
    return world;
  };
  $M.generate_world = generate_world;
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
      self.bodies = $d([]);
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
      self.lead = null;
      self.vacuum = false;
      self.cold = false;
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
      self.burning = 0;
      self.down = 0;
      self.title = name;
      self.role = null;
      { const $237 = $d([]), $238 = "";
        self.talk = $237;
        self.greet = $238;
      }
      self.known = false;
      self.shop = null;
      self.mimic = false;
      self.roam = null;
      self.home = null;
      self.errand = null;
      self.pet = null;
      self.ally = false;
      self.visitor = false;
      self.was = null;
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
  role_talk = (world, role) => {
    let greet, talk, tell;
    {
      const $240 = ROLE_TALK.get(role, ["...", $d([])]);
      const $241 = $u($240);
      greet = $241[0];
      talk = $241[1];
    }
    talk = $dict(talk);
    tell = $get(world, "tells").get(role);
    if ($T(tell)) {
      $set(talk, "news", tell);
      talk.setdefault("mimi", tell);
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, wall, floor, name, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, lore, special, thing, slid, slevel, e, kind, who, things, x, y, g, rooms, want, _, centers, carve, r, a, b, end, ring, openings, far_spots, kinds, w, h, i, j;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $242 = 40, $243 = 28;
      W = $242;
      H = $243;
    }
    last = $eq(level, info.levels);
    for (let $244 = 0, $244e = 80; $244 < $244e; $244 += 1) {
      attempt = $244;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(6, 8);
      for (let $245 = 0, $245e = 400; $245 < $245e; $245 += 1) {
        _ = $245;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $246 = rng.randint(4, 9), $247 = rng.randint(3, 6);
          w = $246;
          h = $247;
        }
        if (($T(last) && $T(info.boss) && ($b.len(rooms) === (want - 1)))) {
          { const $248 = 9, $249 = 6;
            w = $248;
            h = $249;
          }
        }
        { const $250 = rng.randint(1, ((W - w) - 1)), $251 = rng.randint(1, ((H - h) - 1));
          x = $250;
          y = $251;
        }
        if ((($252) => {
          let r;
          for (const $253 of $252) {
            r = $253;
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
      centers = (($254) => {
        const $r = [];
        let r;
        for (const $255 of $254) {
          r = $255;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $256 = a, $257 = b;
          const $258 = $u($256);
          ax = $258[0];
          ay = $258[1];
          const $259 = $u($257);
          bx = $259[0];
          by = $259[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $261 = $min2(ax, bx), $261e = ($max2(ax, bx) + 1); $261 < $261e; $261 += 1) {
              x = $261;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $263 = $min2(ay, by), $263e = ($max2(ay, by) + 1); $263 < $263e; $263 += 1) {
              y = $263;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $265 = $min2(ay, by), $265e = ($max2(ay, by) + 1); $265 < $265e; $265 += 1) {
              y = $265;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $267 = $min2(ax, bx), $267e = ($max2(ax, bx) + 1); $267 < $267e; $267 += 1) {
              x = $267;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $268 of pts) {
          const $269 = $u($268);
          x = $269[0];
          y = $269[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $270 of rooms) {
        r = $270;
        for (let $271 = $get(r, 1), $271e = ($get(r, 3) + 1); $271 < $271e; $271 += 1) {
          y = $271;
          for (let $272 = $get(r, 0), $272e = ($get(r, 2) + 1); $272 < $272e; $272 += 1) {
            x = $272;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $273 of $b.zip(centers, $slice(centers, 1))) {
        const $274 = $u($273);
        a = $274[0];
        b = $274[1];
        carve(a, b);
      }
      for (let $275 = 0, $275e = 2; $275 < $275e; $275 += 1) {
        _ = $275;
        {
          const $276 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $277 = $u($276);
          i = $277[0];
          j = $277[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      end = $get(rooms, -1);
      ring = (() => {
        const $r = [];
        let x, y;
        for (let $279 = ($get(end, 0) - 1), $279e = ($get(end, 2) + 2); $279 < $279e; $279 += 1) {
          x = $279;
          for (let $280 = ($get(end, 1) - 1), $280e = ($get(end, 3) + 2); $280 < $280e; $280 += 1) {
            y = $280;
            if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      openings = (($281) => {
        const $r = [];
        let x, y;
        for (const $282 of $281) {
          const $283 = $u($282);
          x = $283[0];
          y = $283[1];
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
      const $284 = $get(THEMES, info.theme);
      const $285 = $u($284);
      wall = $285[0];
      floor = $285[1];
    }
    name = LEVEL_NAMES.get([lid, level], $fmt1("level %d", level));
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s, %s", [cap(info.name), name])], {dark: true});
    area.skin = $d(["dwall", wall, "dfloor", floor]);
    area.lead = lid;
    area.vacuum = info.vacuum;
    area.cold = info.cold;
    {
      const $286 = $get(centers, 0);
      const $287 = $u($286);
      sx = $287[0];
      sy = $287[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $288 = $get(centers, -1);
      const $289 = $u($288);
      ex = $289[0];
      ey = $289[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $291 = 0, $291e = H; $291 < $291e; $291 += 1) {
        y = $291;
        for (let $292 = 0, $292e = W; $292 < $292e; $292 += 1) {
          x = $292;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $294 = $get(end, 0), $294e = ($get(end, 2) + 1); $294 < $294e; $294 += 1) {
        x = $294;
        for (let $295 = $get(end, 1), $295e = ($get(end, 3) + 1); $295 < $295e; $295 += 1) {
          y = $295;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($296) => {
        const $r = [];
        let p;
        for (const $297 of $296) {
          p = $297;
          if (!((($get($get(g, $get(p, 1)), $get(p, 0)) === "dfloor") && !$in(p, area.items) && (($b.abs($sub($get(p, 0), sx)) + $b.abs($sub($get(p, 1), sy))) >= far) && !($T(area.mob_at(...p))) && !$in(p, area.bodies)))) continue;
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
    }
    if (((lid === "dig") && $T(last))) {
      for (const $298 of end_cells) {
        const $299 = $u($298);
        x = $299[0];
        y = $299[1];
        $set($get(g, y), x, "throat");
      }
      area.throat = end_cells;
      if ((!$in("sealed", flags) && !$in("cantor_dead", flags))) {
        $n.append(area.mobs, $K(make_monster, null, ["cantor", ex, ey], {boss: true}));
      }
    }
    inner = (($300) => {
      const $r = [];
      let r, x, y;
      for (const $301 of $300) {
        r = $301;
        for (let $302 = ($get(r, 0) + 1), $302e = $get(r, 2); $302 < $302e; $302 += 1) {
          x = $302;
          for (let $303 = ($get(r, 1) + 1), $303e = $get(r, 3); $303 < $303e; $303 += 1) {
            y = $303;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    if ($T(info.hazard)) {
      for (const $304 of free(rng.randint(4, 8), 3, inner)) {
        const $305 = $u($304);
        x = $305[0];
        y = $305[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    if ((lid === "under")) {
      for (const $306 of free(rng.randint(2, 4), 3, inner)) {
        const $307 = $u($306);
        x = $307[0];
        y = $307[1];
        $set($get(g, y), x, ((level === 2) ? "rad" : "steam"));
      }
    }
    if ((lid === "reclaim")) {
      for (const $308 of free(rng.randint(3, 6), 3, inner)) {
        const $309 = $u($308);
        x = $309[0];
        y = $309[1];
        $set($get(g, y), x, "sludge");
      }
    }
    if (((lid === "dig") && (level >= 2))) {
      for (const $310 of free(rng.randint(2, 4), 4, inner)) {
        const $311 = $u($310);
        x = $311[0];
        y = $311[1];
        $set($get(g, y), x, "crevasse");
      }
    }
    for (let $312 = 0, $312e = rng.randint(2, 4); $312 < $312e; $312 += 1) {
      n = $312;
      {
        const $313 = rng.choice(($T(inner) ? inner : floor_spots));
        const $314 = $u($313);
        x = $314[0];
        y = $314[1];
      }
      if ((($get($get(g, y), x) !== "dfloor") || $eq([x, y], [ex, ey]) || $in([x, y], end_cells))) {
        continue;
      }
      if ($in($fmt("loot:%s:%d:%d:%d", [lid, level, x, y]), flags)) {
        $set($get(g, y), x, "crate_open");
      } else {
        $set($get(g, y), x, "crate");
        area.loot.add([x, y]);
      }
    }
    lore = LORE.get([lid, level]);
    if ($T(lore)) {
      for (const $315 of free(1, 5)) {
        const $316 = $u($315);
        x = $316[0];
        y = $316[1];
        $set(area.items, [x, y], "note");
        area.note = lore;
      }
    }
    special = [];
    if (($eq([lid, level], ["dig", 1]) && !$in("evidence:survey", flags))) {
      $n.append(special, ["corpse", "the foreman", ["survey"]]);
    }
    if (($eq([lid, level], ["magdalene", 2]) && !$in("evidence:manifest", flags))) {
      $n.append(special, ["evidence", null, ["manifest"]]);
    }
    if ($eq([lid, level], ["under", 1])) {
      r = $get(rooms, Math.floor($b.len(rooms) / 2));
      area.scrubber = [$get(r, 0), $get(r, 1)];
      $set($get(g, $get(r, 1)), $get(r, 0), (!$in("scrubbed", flags) ? "scrubber" : "scrubber_ok"));
    }
    if ($eq([lid, level], ["under", 2])) {
      area.vesper = [ex, ey];
      $set($get(g, ey), ex, "vesper");
    }
    for (const $317 of $get(world, "stash").items()) {
      const $318 = $u($317);
      thing = $318[0];
      const $319 = $u($318[1]);
      slid = $319[0];
      slevel = $319[1];
      if (($eq([slid, slevel], [lid, level]) && !$in(("got:" + thing), flags))) {
        $n.append(special, ["corpse", rng.choice(["a security officer", "a miner", "a tech in a hazard suit", "someone in Company coveralls"]), [thing]]);
      }
    }
    for (const $320 of $get(world, "errands")) {
      e = $320;
      if (($eq(e.get("lead"), lid) && $eq(e.get("level"), level) && ($get(e, "kind") === "fetch") && !$in(("got:" + $get(e, "thing")), flags))) {
        $n.append(special, ["corpse", (($get(e, "id") === "tags") ? "Tomas Iwu" : "Annika Brandt"), [$get(e, "thing")]]);
      }
    }
    for (const $321 of special) {
      const $322 = $u($321);
      kind = $322[0];
      who = $322[1];
      things = $322[2];
      far_spots = (($323) => {
        const $r = [];
        let p;
        for (const $324 of $323) {
          p = $324;
          if (!(!$in(p, end_cells))) continue;
          $r.push(p);
        }
        return $r;
      })(floor_spots);
      for (const $325 of free(1, 10, far_spots)) {
        const $326 = $u($325);
        x = $326[0];
        y = $326[1];
        if ((kind === "corpse")) {
          $set(area.items, [x, y], "corpse");
          $set(area.bodies, [x, y], $d(["who", who, "things", things]));
        } else {
          $set(area.items, [x, y], "evidence");
          $set(area.bodies, [x, y], $d(["who", null, "things", things]));
        }
      }
    }
    for (const $327 of free(rng.randint(1, 2), 4)) {
      const $328 = $u($327);
      x = $328[0];
      y = $328[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "medkit", "ammo", "coins"]));
    }
    for (const $329 of free(rng.randint(1, 3), 5)) {
      const $330 = $u($329);
      x = $330[0];
      y = $330[1];
      area.traps.add([x, y]);
    }
    n = ((1 + level) + Math.floor(info.tier / 2));
    for (const $331 of free(n, 8)) {
      const $332 = $u($331);
      x = $332[0];
      y = $332[1];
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
  CLUES = $d(["case", "Your contract: Halvorsen-Kade hired the Patience to find out why Lazarus Deep stopped shipping, and report. VESPER clamped the Patience to the docking ring the moment you arrived: Quarantine Order 9. The Due Diligence, the Company's ship, docks on Day 4 at 8 pm.", "clamps", "Three ways to free the Patience: the Director's override code; VESPER's core, in the Underdeck; or rip free under power (Piloting), and lose some of whoever's in the hold.", "override", "You have the clamp override. The Patience can launch from her helm whenever you're ready.", "vesper_open", "VESPER has let go of the clamps. The Patience can launch from her helm whenever you're ready.", "scrubbers", "The CO2 scrubbers are failing. Chief {engineer} needs a filter cartridge fitted at the scrubber bank, Underdeck level one.", "scrubbed", "You fitted the filter. The air on the Ring will hold.", "psalm", "Father {chaplain}: the Psalm is calling something. What was taken from the Reliquary should go back, and the grave be sealed behind it.", "fire", "Dr. {doctor_short}: the hollowed don't stay down, except the one they burned. Fire.", "tooth", "The thing from the Dig (Asset 9, the Tooth) is in the Director's safe in Ops.", "got_tooth", "You have the Tooth. It hums against you, all the time.", "tooth_home", "You put the Tooth back in the Reliquary.", "charges", "You have mining charges and a detonator, from the Blasting Store.", "charges_set", "The charges are set in the Reliquary. Detonate them (Use) from anywhere above the Dig.", "sealed", "The Reliquary is buried under four kilometres of ice.", "broadcast", "The truth is out: Kessler Point relay has everything, and so does the whole Rim.", "unmasked", "{mimic_full} was the Second Skin.", "skin_dead", "The Second Skin is ash."]);
  $M.CLUES = CLUES;
  MUSIC = $d(["city", $d(["tempo", 96, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A A", "lead", ["triangle", 0.5, 0.06], "melody", "\n            D4 - - - - - F4 -    | E4 - - - - - - -     |\n            D4 - - - Bb3 - - -   | A3 - - - - - - -     |\n            D4 - - - F4 - A4 -   | G4 - - - Bb4 - - -   |\n            A4 - - - G4 - E4 -   | C#4 - - - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 - - - - - - -"], ["square", 0.125, 0.015, ". . . . F3 - - -"]], "drums", "k . . . k . . ."]), "inside", $d(["tempo", 110, "bar", 6, "chords", "Am F C E  Am Dm E Am", "lead", ["triangle", 0.5, 0.07], "melody", "\n            E5 - - C5 - A4 | F4 - - A4 - C5 |\n            E5 - - G4 - C5 | B4 - - - G#4 - |\n            A4 - - C5 - E5 | F5 - - D5 - A4 |\n            G#4 - - B4 - E5 | A4 - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 - - - - -"], ["square", 0.25, 0.02, ". . T4 . . F4"]], "drums", ". . . . . h"]), "dungeon", $d(["tempo", 120, "bar", 8, "chords", "Em Em C B  Em Am B B", "lead", ["square", 0.125, 0.05], "melody", "\n            E4 - - - . . G4 -    | F#4 - - - . . . .    |\n            E4 - - - . . C4 -    | B3 - - - - - . .     |\n            E4 - - - G4 - B4 -   | A4 - - - C5 - - -    |\n            B4 - - - A4 - F#4 -  | D#4 - - - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - - - R2 - - -"], ["square", 0.125, 0.02, ". . R3 . . . F3 ."]], "drums", "k . . s . . k ."]), "dig", $d(["tempo", 80, "bar", 8, "chords", "Cm Cm Ab G  Cm Fm G G", "lead", ["triangle", 0.5, 0.08], "melody", "\n            C5 - - - D5 - Eb5 -  | D5 - - - C5 - - -    |\n            C5 - - - Ab4 - - -   | G4 - - - - - - -     |\n            C5 - - - Eb5 - G5 -  | F5 - - - Ab5 - - -   |\n            G5 - - - F5 - D5 -   | B4 - - - - - - -", "voices", [["triangle", 0.5, 0.2, "R2 - - - - - - -"], ["triangle", 0.5, 0.06, ". . . . T3 - - -"]], "drums", ". . . . . . . ."])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Lazarus Deep";
  $M.TITLE = TITLE;
  BANNER = "LAZARUS DEEP";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  MENU_SELECT = "#3a2a14";
  $M.MENU_SELECT = MENU_SELECT;
  PANEL = "#141618";
  $M.PANEL = PANEL;
  LOG_BG = "#0c0e10";
  $M.LOG_BG = LOG_BG;
  INK = "#d8dcd0";
  $M.INK = INK;
  INK_DIM = "#8a9088";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#e0a040";
  $M.ACCENT = ACCENT;
  GOOD = "#70d090";
  $M.GOOD = GOOD;
  BAD = "#e06050";
  $M.BAD = BAD;
  TALK = "#a0c8d8";
  $M.TALK = TALK;
  GOLD = "#e8d070";
  $M.GOLD = GOLD;
  MAD = "#c090e0";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "roll", "#5a6058"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "sheet", "journal"];
  $M.PAGED = PAGED;
  HELP = "LAZARUS DEEP\n\nArrow keys / WASD   move; walk into people to talk,\n                    into things to fight them\nSpace               wait\nTap or click        walk there; next to you, step\nE                   search here (Intellect)\nF + direction       fire, or throw a grenade\nR                   reload\nU                   use something    I  your crew member\nJ                   journal          M  map of the Ring\nV / B               sound effects / music on and off\n+ / -               zoom   N  new game\n\nRolls: d100 under a Stat or Save, plus a Skill (+10,\n+15, +20).  90-99 always fails; doubles are critical.\nEvery failure is a point of Stress.  A critical failure,\nor a horror, calls for a Panic Check: a d20 over your\nStress, or something gives.\n\nHealth runs out: a Wound.  Wounds run out: a Death\nSave.  Bleeding kills slowly; a first aid kit stops it.\nArmour ignores hits smaller than its Armor Points, and\nbreaks on hits that aren't.\n\nTalking: NAME, JOB, NEWS and BYE; words in CAPITALS are\nworth asking about.  People who trust you will go\naboard the PATIENCE, or COME with you.\n\nThe Due Diligence docks on Day 4 at 8 pm.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX fires, Y reloads, LB uses, RB journal, View map, Start\nmenu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["search", "Search", $attr(self, "search")], ["fire", "Fire", $attr(self, "ready_fire")], ["reload", "Reload", $attr(self, "reload")], ["use", "Use", $attr(self, "use_menu")], ["sheet", "Crew", $attr(self, "show_sheet")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.crit = false;
      self.interrupt = false;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ready_fire"), "y", $attr(self, "reload"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "journal")]));
    },
    roll_crew: $static((rng = random) => {
      return $d(["stats", (($333) => {
        const $r = new $D();
        let s;
        for (const $334 of $333) {
          s = $334;
          $r.set(s, roll("2d10+25", rng));
        }
        return $r;
      })(STATS), "saves", (($335) => {
        const $r = new $D();
        let s;
        for (const $336 of $335) {
          s = $336;
          $r.set(s, roll("2d10+10", rng));
        }
        return $r;
      })(SAVES), "health", roll("1d10+10", rng), "credits", $mul(roll("2d10", rng), 10), "loadout", rng.randrange(5), "trinket", rng.choice(TRINKETS), "patch", rng.choice(PATCHES)]);
    }),
    make_crew: $static((who) => {
      let cls, spec, r, c, stats, saves, s, n, skills, armour, kit, items, guns, k, weapon, p;
      { const $337 = $get(who, "class"), $338 = $get(who, "spec"), $339 = $get(who, "rolled");
        cls = $337;
        spec = $338;
        r = $339;
      }
      c = $get(CLASSES, cls);
      stats = $dict($get(r, "stats"));
      saves = $dict($get(r, "saves"));
      for (const $340 of $get(c, "stats").items()) {
        const $341 = $u($340);
        s = $341[0];
        n = $341[1];
        { const $342 = stats, $343 = s; $set($342, $343, $iadd($get($342, $343), n)); }
      }
      for (const $344 of $get(c, "saves").items()) {
        const $345 = $u($344);
        s = $345[0];
        n = $345[1];
        { const $346 = saves, $347 = s; $set($346, $347, $iadd($get($346, $347), n)); }
      }
      if ($in(cls, CLASS_TWEAK)) {
        {
          const $348 = $get(CLASS_TWEAK, cls);
          const $349 = $u($348);
          s = $349[0];
          n = $349[1];
        }
        { const $350 = stats, $351 = s; $set($350, $351, $iadd($get($350, $351), n)); }
      }
      skills = $d([]);
      for (const $352 of $add($get(c, "skills"), $get($get(c, "specs"), spec))) {
        s = $352;
        $set(skills, s, $get($get(SKILLS, s), 0));
      }
      {
        const $353 = $get($get(LOADOUTS, cls), $mod($get(r, "loadout"), $b.len($get(LOADOUTS, cls))));
        const $354 = $u($353);
        armour = $354[0];
        kit = $354[1];
      }
      items = $d([]);
      guns = $d([]);
      for (const $355 of kit) {
        k = $355;
        $set(items, k, (items.get(k, 0) + 1));
        if (($in(k, WEAPONS) && $T($get(WEAPONS, k).shots))) {
          $set(guns, k, $get(WEAPONS, k).shots);
        }
      }
      if ($in("chemlights", items)) {
        $set(items, "chemlights", 3);
      }
      weapon = (($356) => {
        let k;
        for (const $357 of $356) {
          k = $357;
          if (!(($in(k, WEAPONS) && (k !== "frag grenade")))) continue;
          return k;
        }
        return "fists";
      })(kit);
      p = $d(["name", $get(who, "name"), "sex", $get(who, "sex"), "class", cls, "spec", spec, "stats", stats, "saves", saves, "skills", skills, "maxhp", $get(r, "health"), "health", $get(r, "health"), "wounds", 0, "maxwounds", $get(c, "wounds"), "stress", 2, "minstress", 2, "credits", $get(r, "credits"), "items", items, "guns", guns, "weapon", weapon, "armour", armour, "ap", $get(ARMOUR, armour).ap, "air", $get(ARMOUR, armour).air, "punctured", false, "bleed", 0, "burning", 0, "conds", [], "lost_skill", null, "on", $d([]), "out", 0, "held", 0, "dying", 0, "stims", [], "slept", 0, "rest_adv", 0, "goggles", false, "trust", [], "companion", null, "teamster_day", -1, "trinket", $get(r, "trinket"), "patch", $get(r, "patch"), "kills", 0]);
      return p;
    }),
    ask_crew: function (done, title = "Out of cryo", name = null, sex = null) {
      const self = this;
      let rng, state, sex0, who_of, sheet, reroll, chosen;
      rng = random.Random();
      state = $d(["rolled", self.roll_crew(rng)]);
      sex0 = ($T(sex) ? sex : rng.choice("MF"));
      who_of = (w) => {
        return $d(["name", $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 24), () => "Crew"), "sex", $get(w, "sex"), "class", $get(w, "class"), "spec", $get(w, "spec"), "rolled", $get(state, "rolled")]);
      };
      sheet = (w) => {
        let p, c, lines;
        p = self.make_crew(who_of(w));
        c = $get(CLASSES, $get(w, "class"));
        lines = [$n.join("  ", (($358) => {
          const $r = [];
          let s;
          for (const $359 of $358) {
            s = $359;
            $r.push($fmt("%s %d", [$n.upper($slice(s, null, 3)), $get($get(p, "stats"), s)]));
          }
          return $r;
        })(STATS)), $n.join("  ", (($360) => {
          const $r = [];
          let s;
          for (const $361 of $360) {
            s = $361;
            $r.push($fmt("%s %d", [s, $get($get(p, "saves"), s)]));
          }
          return $r;
        })(SAVES)), $fmt("Health %d   Wounds %d   Credits %d", [$get(p, "maxhp"), $get(p, "maxwounds"), $get(p, "credits")]), "", ("Skills: " + $n.join(", ", (($362) => {
          const $r = [];
          let s, n;
          for (const $363 of $362) {
            const $364 = $u($363);
            s = $364[0];
            n = $364[1];
            $r.push($fmt("%s (+%d)", [s, $get(SKILL_BONUS, n)]));
          }
          return $r;
        })($b.sorted($get(p, "skills").items(), null, null)))), "", $fmt("Wearing: %s (AP %d)", [$get(p, "armour"), $get(p, "ap")]), ("Carrying: " + $n.join(", ", (($365) => {
          const $r = [];
          let k, v;
          for (const $366 of $365) {
            const $367 = $u($366);
            k = $367[0];
            v = $367[1];
            $r.push($fmt("%s%s", [k, ((v > 1) ? $fmt1(" x%d", v) : "")]));
          }
          return $r;
        })($get(p, "items").items()))), "", ("Trinket: " + $get(p, "trinket")), ("Patch: " + $get(p, "patch"))];
        return [[$add(($get(c, "desc") + "\n\nTrauma response: "), $get(c, "trauma")), INK_DIM, F("Helvetica", 12)], [$n.join("\n", lines), INK, F(...MONO)]];
      };
      reroll = (w) => {
        $set(state, "rolled", self.roll_crew(rng));
        return null;
      };
      chosen = (w) => {
        done(((w == null) ? null : who_of(w)));
        return null;
      };
      self.shell.ask_form(title, $d(["heading", ["Who's in the pod?", F("Helvetica", 16, "bold")], "name", ($T(name) ? name : person_name(rng, sex0)), "sexes", [["F", "Woman"], ["M", "Man"]], "sex", sex0, "fields", [$d(["kind", "choice", "key", "class", "label", "Class", "values", $b.list(CLASSES), "default", "Teamster", "bold", true]), $d(["kind", "choice", "key", "spec", "label", "Speciality", "values", ((w) => $b.list($get($get(CLASSES, $get(w, "class")), "specs"))), "default", "Mechanic"])], "sheet", sheet, "sheet_wrap", 390, "actions", [["Roll again", reroll], ["Another name", ((w) => person_name(rng, $get(w, "sex")))]], "begin", "Wake up"]), chosen);
      return null;
    },
    default_crew: $static((name = "Dagny Voss", sex = "F") => {
      let rng;
      rng = random.Random(name);
      return $d(["name", name, "sex", sex, "class", "Teamster", "spec", "Mechanic", "rolled", Game.roll_crew(rng)]);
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
              w = self.default_crew();
            }
            self.new_game(w);
            return null;
          };
          self.ask_crew(chosen);
          return null;
        }
        who = self.default_crew();
      }
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_crew(who);
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.evidence = [];
      self.side = $d([]);
      self.aboard = [];
      self.taken = [];
      self.dead = [];
      self.crew_lost = [];
      self.remains = [];
      self.turn = 0;
      self.city = null;
      self.reset_view();
      self.shell.log_clear();
      self.city_pos = $b.list(self.door_of("patience"));
      area = self.get_area(["bld", "patience"]);
      { const $368 = area, $369 = $b.list(self.bed_spot(area));
        self.area = $368;
        self.pos = $369;
      }
      p = self.p;
      self.say("Lazarus Deep. Day 1, 08:00 station time.", "quest");
      self.say($fmt("The cryopod lid hisses open. Cold, and a taste like pennies. %s, %s %s, the first of the Patience's four to be woken.", [$get(p, "name"), an($n.lower($get(p, "class"))), $fmt1("(%s)", $n.lower($get(p, "spec")))]));
      self.say("The tug's computer, in its flat polite voice: 'We have arrived at Lazarus Deep. The station has engaged docking clamps. The station is not responding to hails. The station has... asked us to wait.'", "talk");
      self.say("Your other three crew are still under. Through the airlock, the Ring. Somewhere below it, very faintly, something is humming.", "info");
      self.say("Arrow keys or WASD move; walk into people to talk. Press ? for help.", "info");
      $K(self.learn, self, ["case"], {quiet: true});
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $371 of ["name", "class", "spec", "stats", "saves", "skills", "health", "items", "on", "guns", "weapon", "armour"]) {
        k = $371;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad crew");
        }
      }
      if ((!$in($get(p, "class"), CLASSES) || !$in($get(p, "spec"), $get($get(CLASSES, $get(p, "class")), "specs")))) {
        throw $err("ValueError", "bad crew");
      }
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.evidence = $b.list(g.get("evidence", []));
      self.side = (($372) => {
        const $r = new $D();
        let k, v;
        for (const $373 of $372) {
          const $374 = $u($373);
          k = $374[0];
          v = $374[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.aboard = $b.list(g.get("aboard", []));
      self.taken = $b.list(g.get("taken", []));
      self.dead = $b.list(g.get("dead", []));
      self.crew_lost = $b.list(g.get("crew_lost", []));
      self.remains = $b.list(g.get("remains", []));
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
      self.pos = (($375) => {
        const $r = [];
        let v;
        for (const $376 of $375) {
          v = $376;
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
        const $377 = 0;
        $set(p, "out", $377);
        $set(p, "held", $377);
      }
      self.say($fmt1("Lazarus Deep, %s.", self.date_text()), "quest");
      self.say($fmt1("Still here, %s. Press ? for help.", $get(p, "name")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      } else if ($in("doom", self.flags)) {
        self.doom(self.flags_doom());
      }
      return null;
    },
    flags_doom: function () {
      const self = this;
      return (($378) => {
        let f;
        for (const $379 of $378) {
          f = $379;
          if (!($n.startswith(f, "doom:"))) continue;
          return $slice(f, 5);
        }
        return "due";
      })(self.flags);
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "evidence", self.evidence, "side", self.side, "aboard", self.aboard, "taken", self.taken, "dead", self.dead, "crew_lost", self.crew_lost, "remains", self.remains, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T($getattr(self, "surface", null)) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    get_area: function (key) {
      const self = this;
      let w, r, area, pos, lid, level;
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
          for (let $381 = 0, $381e = area.h; $381 < $381e; $381 += 1) {
            y = $381;
            for (let $382 = 0, $382e = area.w; $382 < $382e; $382 += 1) {
              x = $382;
              if (!(($get($get(area.grid, y), x) === "lamp"))) continue;
              for (let $383 = -2, $383e = 3; $383 < $383e; $383 += 1) {
                dx = $383;
                for (let $384 = -2, $384e = 3; $384 < $384e; $384 += 1) {
                  dy = $384;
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
        area = make_interior(w, $get(key, 1), self.flags);
        self.settle(area);
      } else if (($get(key, 0) === "dun")) {
        { const $385 = $get(key, 1), $386 = $b.int($get(key, 2));
          lid = $385;
          level = $386;
        }
        if ((!$in(lid, LEADS) || !(((1 <= level) && (level <= $get(LEADS, lid).levels))))) {
          throw $err("ValueError", "bad level");
        }
        area = make_dungeon(w, lid, level, self.flags);
        key = area.key;
        self.below(area);
      } else {
        throw $err("ValueError", "bad area");
      }
      for (const $387 of $getattr(self, "remains", [])) {
        r = $387;
        if ($eq($b.tuple($get(r, "key")), $b.tuple(key))) {
          pos = $b.tuple($get(r, "pos"));
          $set(area.items, pos, ((r.get("kind") === "kit") ? "gear" : "corpse"));
          $set(area.bodies, pos, r);
        }
      }
      $set(self.cache, key, area);
      return area;
    },
    gone: function (role) {
      const self = this;
      return ($in(role, self.aboard) || $in(role, self.taken) || $in(role, self.dead) || ($eq(role, $get(self.world, "mimic")) && $in("unmasked", self.flags)) || ((role === "prisoner") && $in("freed", self.flags) && $in("prisoner_moved", self.flags)));
    },
    settle: function (area) {
      const self = this;
      let m, x, y, spots, role;
      area.mobs = (($388) => {
        const $r = [];
        let m;
        for (const $389 of $388) {
          m = $389;
          if (!(!($T(self.gone(m.role))))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      if (((area.site === "dock") && $in("pilot", self.side) && ($get(self.side, "pilot").get("state") === "done") && !($T(self.gone("pilot"))))) {
        { const $390 = 9, $391 = 2;
          x = $390;
          y = $391;
        }
        $n.append(area.mobs, make_person(self.world, "pilot", x, y));
      }
      if (((area.site === "dorms") && (self.side.get("ring", $d([])).get("state") === "done") && $in("freed", self.flags) && !($T(self.gone("prisoner"))))) {
        $n.append(area.mobs, make_person(self.world, "prisoner", 10, 4));
      }
      if ((area.site === "patience")) {
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $393 = 0, $393e = area.h; $393 < $393e; $393 += 1) {
            y = $393;
            for (let $394 = 0, $394e = area.w; $394 < $394e; $394 += 1) {
              x = $394;
              if (!((($get($get(area.grid, y), x) === "floor") && (x >= 5) && !$eq([x, y], area.start)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        for (const $395 of $b.zip(self.aboard, $slice(spots, null, null, -1))) {
          const $396 = $u($395);
          role = $396[0];
          const $397 = $u($396[1]);
          x = $397[0];
          y = $397[1];
          m = make_person(self.world, role, x, y);
          m.title = (fill($get($get($get(self.world, "people"), role), "title"), self.world) + ", aboard");
          $n.append(area.mobs, m);
        }
      }
      for (const $398 of area.mobs) {
        m = $398;
        self.give_errand(m);
      }
      return null;
    },
    below: function (area) {
      const self = this;
      let rng, role, where, spots, e, x, y, cat, m;
      rng = random.Random($fmt("%s:%s", [area.key, $b.len(self.taken)]));
      for (const $399 of self.taken) {
        role = $399;
        if ($T($get($get(self.world, "people"), role).get("young"))) {
          continue;
        }
        where = self.taken_to(role);
        if (!$eq(where, $slice(area.key, 1))) {
          continue;
        }
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $401 = 0, $401e = area.h; $401 < $401e; $401 += 1) {
            y = $401;
            for (let $402 = 0, $402e = area.w; $402 < $402e; $402 += 1) {
              x = $402;
              if (!((($get($get(area.grid, y), x) === "dfloor") && !($T(area.mob_at(x, y))) && ((Math.abs((x - $get(area.start, 0))) + Math.abs((y - $get(area.start, 1)))) > 8)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        if ($T(spots)) {
          {
            const $403 = rng.choice(spots);
            const $404 = $u($403);
            x = $404[0];
            y = $404[1];
          }
          $n.append(area.mobs, self.hollowed_one(role, x, y));
        }
      }
      if (($eq(area.key, ["dun", "reclaim", 1]) && !$in("pet:cat", self.flags) && (self.side.get("cat", $d([])).get("state") !== "done"))) {
        e = (($405) => {
          let e;
          for (const $406 of $405) {
            e = $406;
            if (!(($get(e, "id") === "cat"))) continue;
            return e;
          }
          return $stop();
        })($get(self.world, "errands"));
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $408 = 0, $408e = area.h; $408 < $408e; $408 += 1) {
            y = $408;
            for (let $409 = 0, $409e = area.w; $409 < $409e; $409 += 1) {
              x = $409;
              if (!((($get($get(area.grid, y), x) === "dfloor") && !($T(area.mob_at(x, y))) && ((Math.abs((x - $get(area.start, 0))) + Math.abs((y - $get(area.start, 1)))) > 12)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        {
          const $410 = rng.choice(spots);
          const $411 = $u($410);
          x = $411[0];
          y = $411[1];
        }
        cat = Mob("pet", "Mister Buttons", x, y);
        cat.pet = e;
        cat.title = "a grey cat with one white foot";
        $n.append(area.mobs, cat);
      }
      if (($eq(area.key, ["dun", "reclaim", 2]) && (self.side.get("pilot", $d([])).get("state") !== "done") && !($T(self.gone("pilot"))) && (self.p.get("companion") !== "pilot"))) {
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $413 = 0, $413e = area.h; $413 < $413e; $413 += 1) {
            y = $413;
            for (let $414 = 0, $414e = area.w; $414 < $414e; $414 += 1) {
              x = $414;
              if (!((($get($get(area.grid, y), x) === "dfloor") && !($T(area.mob_at(x, y))) && ((Math.abs((x - $get(area.start, 0))) + Math.abs((y - $get(area.start, 1)))) > 14)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        {
          const $415 = rng.choice(spots);
          const $416 = $u($415);
          x = $416[0];
          y = $416[1];
        }
        m = make_person(self.world, "pilot", x, y);
        self.give_errand(m);
        $n.append(area.mobs, m);
      }
      return null;
    },
    taken_to: function (role) {
      const self = this;
      let rng;
      rng = random.Random($fmt("%s:taken:%s", [$get(self.world, "seed"), role]));
      return rng.choice([["sector7", 1], ["sector7", 2], ["dig", 1], ["reclaim", 1], ["under", 1]]);
    },
    hollowed_one: function (role, x, y) {
      const self = this;
      let who, m;
      who = $get($get(self.world, "people"), role);
      m = make_monster("hollowed", x, y);
      m.tile = ($modn($b.len(role), 3) ? $fmt1("hollow%d", $modn($b.len(role), 3)) : "hollow");
      m.name = $fmt1("%s, hollowed", $get(who, "name"));
      m.was = role;
      return m;
    },
    populate_city: function (area) {
      const self = this;
      let rng, i, spots, x, y, m;
      area.folk = [];
      area.mobs = [];
      rng = random.Random($fmt1("%s:ring", $get(self.world, "seed")));
      for (let $417 = 0, $417e = (2 + Math.floor($b.len(self.taken) / 2)); $417 < $417e; $417 += 1) {
        i = $417;
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $419 = 0, $419e = area.h; $419 < $419e; $419 += 1) {
            y = $419;
            for (let $420 = 0, $420e = area.w; $420 < $420e; $420 += 1) {
              x = $420;
              if (!(($in($get($get(area.grid, y), x), ["deck", "grate"]) && ((Math.abs((x - $get(area.start, 0))) + Math.abs((y - $get(area.start, 1)))) > 20)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        {
          const $421 = rng.choice(spots);
          const $422 = $u($421);
          x = $422[0];
          y = $422[1];
        }
        m = make_monster("hollow", x, y);
        m.tile = rng.choice(["hollow", "hollow1", "hollow2"]);
        $n.append(area.folk, m);
      }
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      self.area = area;
      self.pos = $b.list(pos);
      if ((area.kind === "city")) {
        self.night_and_day();
      }
      self.sound.play(sound);
      self.layout();
      self.save();
      self.on_arrival();
      return null;
    },
    go_outside: function () {
      const self = this;
      let city;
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
        self.city_pos = $b.list(self.pos);
        $n.pop(self.cache, ["bld", what], null);
        if (((what === "blasting") && !$in("open:blasting", self.flags))) {
          self.blasting_door();
          return null;
        }
        area = self.get_area(["bld", what]);
        self.flags.add(("been:" + what));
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
      self.say($fmt1("You go down into %s.", $get(LEADS, lid).name), "info");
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
        self.say("You climb back up, into the light. What there is of it.", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You go %s: %s.", [((delta > 0) ? "down" : "up"), $get(LEVEL_NAMES, [lid, $add(level, delta)])]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    skill_of: function (skills) {
      const self = this;
      let p, best, bonus, s, r;
      p = self.p;
      { const $435 = null, $436 = 0;
        best = $435;
        bonus = $436;
      }
      for (const $437 of skills) {
        s = $437;
        r = $get(p, "skills").get(s, 0);
        if (($T(r) && !$eq(s, p.get("lost_skill")) && $gt($get(SKILL_BONUS, r), bonus))) {
          { const $438 = s, $439 = $get(SKILL_BONUS, r);
            best = $438;
            bonus = $439;
          }
        }
      }
      return [best, bonus];
    },
    air_bad: function () {
      const self = this;
      return ($in("airbad", self.flags) && !$in("scrubbed", self.flags) && (self.area.kind !== "dungeon") && ($get(self.p, "class") !== "Android"));
    },
    mods: function (what) {
      const self = this;
      let p, on, conds, n, why, add;
      p = self.p;
      { const $440 = $get(p, "on"), $441 = $get(p, "conds");
        on = $440;
        conds = $441;
      }
      { const $442 = 0, $443 = [];
        n = $442;
        why = $443;
      }
      add = (k, w) => {
        n = (n + k);
        $n.append(why, w);
        return null;
      };
      if ($in("adrenaline", on)) {
        add(1, "adrenaline");
      }
      if ($in("stim", on)) {
        add(1, "stimpak");
      }
      if ($in("overwhelmed", on)) {
        add(-1, "overwhelmed");
      }
      if ($in("heart", on)) {
        add(-1, "your heart");
      }
      if ($in("dis", on)) {
        add(-1, "hurt");
      }
      if ($in("cryosick", on)) {
        add(-1, "cryosick");
      }
      if ($T(self.air_bad())) {
        add(-1, "bad air");
      }
      if ((what === "Speed")) {
        if (($in("ankle", conds) || $in("leg", conds))) {
          add(-1, "your leg");
        }
        if (($T($get(ARMOUR, $get(p, "armour")).heavy) && $T($get(p, "ap")))) {
          add(-1, "a heavy suit");
        }
        if ($in("sedated", on)) {
          add(-1, "sedated");
        }
      }
      if ((what === "Combat")) {
        if ($in("arm", conds)) {
          add(-1, "your arm");
        }
        if ($in("shaky", conds)) {
          add(-1, "shaking hands");
        }
        if ($in("eyes", conds)) {
          add(-1, "half blind");
        }
      }
      if (((what === "Strength") && $in("ribs", conds))) {
        add(-1, "your ribs");
      }
      if (((what === "Intellect") && $in("concussion", conds))) {
        add(-1, "concussion");
      }
      if (((what === "Body") && $in("burns", conds))) {
        add(-1, "burns");
      }
      return [n, why];
    },
    check: $f(function (what, skills = [], mod = 0, adv = 0, label = null, quiet = false, stress = true) {
      const self = this;
      let p, base, sk, bonus, target, a, why, r1, r, ok, crit, critfail, r2, ok1, ok2, what_s, lo, hi;
      p = self.p;
      base = ($in(what, STATS) ? $get($get(p, "stats"), what) : $get($get(p, "saves"), what));
      {
        const $444 = self.skill_of(skills);
        const $445 = $u($444);
        sk = $445[0];
        bonus = $445[1];
      }
      target = $add($add(base, bonus), mod);
      {
        const $446 = self.mods(what);
        const $447 = $u($446);
        a = $447[0];
        why = $447[1];
      }
      a = $iadd(a, adv);
      r1 = d100();
      r = r1;
      if ($T(a)) {
        r2 = d100();
        ok1 = ($lt(r1, target) && (r1 < 90));
        ok2 = ($lt(r2, target) && (r2 < 90));
        if (!$eq(ok1, ok2)) {
          r = ((a > 0) ? ($T(ok1) ? r1 : r2) : ($T(ok1) ? r2 : r1));
        } else {
          { const $448 = $min2(r1, r2), $449 = $max2(r1, r2);
            lo = $448;
            hi = $449;
          }
          r = ((a > 0) ? lo : hi);
        }
      }
      ok = ($lt(r, target) && (r < 90));
      crit = ($mod(r, 11) === 0);
      if ((r === 0)) {
        ok = true;
      }
      if ((r === 99)) {
        ok = false;
      }
      if (($T(crit) && $T(ok) && $in("doomed", $get(p, "conds")))) {
        ok = false;
      }
      self.crit = ($T(crit) ? ok : crit);
      critfail = ($T(crit) ? !$T(ok) : crit);
      if (!$T(quiet)) {
        what_s = $add($add(what, ($T(sk) ? $fmt(" + %s %d", [sk, bonus]) : "")), ($T(mod) ? $fmt1(" %+d", mod) : ""));
        if ($T(a)) {
          what_s = $iadd(what_s, $fmt(", %s (%s)", [((a > 0) ? "[+]" : "[-]"), $n.join(", ", $add(why, ($T(adv) ? ["help"] : [])))]));
        }
        self.say($fmt("[%s%s: d100 %02d vs %d: %s]", [($T(label) ? (label + ", ") : ""), what_s, r, target, ($T(self.crit) ? "CRITICAL!" : ($T(ok) ? "success" : ($T(critfail) ? "CRITICAL FAILURE" : "failure")))]), "roll");
      }
      if ((!$T(ok) && $T(stress))) {
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      if (($T(critfail) && $T(stress))) {
        self.shell.after(1, $attr(self, "panic_check"));
      }
      return ok;
    }, ["what", "skills", "mod", "adv", "label", "quiet", "stress"]),
    gain_stress: $f(function (n, why = null, quiet = false) {
      const self = this;
      let p, over, s;
      p = self.p;
      if ((n <= 0)) {
        return null;
      }
      { const $451 = p, $452 = "stress"; $set($451, $452, $iadd($get($451, $452), n)); }
      if ($T(why)) {
        self.say($fmt("%s (+%d Stress)", [why, n]), "mad");
      } else if (!$T(quiet)) {
        self.say($fmt1("(+%d Stress)", n), "mad");
      }
      if (($get(p, "stress") > 20)) {
        over = ($get(p, "stress") - 20);
        $set(p, "stress", 20);
        s = $b.min(SAVES, ((k) => $get($get(p, "saves"), k)), null);
        $set($get(p, "saves"), s, Math.max(0, ($get($get(p, "saves"), s) - over)));
        self.say($fmt("Too much. Something in you gives: -%d %s.", [over, s]), "bad");
      }
      return null;
    }, ["n", "why", "quiet"]),
    lose_stress: function (n) {
      const self = this;
      let p, before;
      p = self.p;
      before = $get(p, "stress");
      $set(p, "stress", $max2($get(p, "minstress"), $sub($get(p, "stress"), n)));
      return $sub(before, $get(p, "stress"));
    },
    panic_check: function (why = null) {
      const self = this;
      let p, a, r, held, r2;
      p = self.p;
      if (($T(self.overlay) || $in("won", self.flags))) {
        return null;
      }
      a = ($in("spiraling", $get(p, "conds")) ? -1 : 0);
      if ((($get(p, "class") === "Teamster") && !$eq($get(p, "teamster_day"), self.day_no()))) {
        $set(p, "teamster_day", self.day_no());
        a = (a + 1);
        self.say("(You've seen worse. Probably. Advantage.)", "info");
      }
      r = random.randint(1, 20);
      if (a) {
        r2 = random.randint(1, 20);
        r = ((a > 0) ? $max2(r, r2) : $min2(r, r2));
      }
      held = $gt(r, $get(p, "stress"));
      self.say($fmt("[Panic Check%s: d20 %d vs Stress %d: %s]", [($T(why) ? (", " + why) : ""), r, $get(p, "stress"), ($T(held) ? "you hold it together" : "PANIC")]), "roll");
      if ($T(held)) {
        return null;
      }
      self.sound.play("horror");
      self.panic(random.randint(1, 20));
      if ((($get(p, "class") === "Marine") && $T(self.companion_here()))) {
        self.companion_flees("Your panic goes through %s like a current.");
      }
      self.render();
      return null;
    },
    panic: function (n) {
      const self = this;
      let p, title, text, on, conds, cond, have;
      p = self.p;
      {
        const $453 = $get(PANIC, n);
        const $454 = $u($453);
        title = $454[0];
        text = $454[1];
      }
      self.say($fmt("%s. %s", [title, text]), "mad");
      { const $455 = $get(p, "on"), $456 = $get(p, "conds");
        on = $455;
        conds = $456;
      }
      cond = (c) => {
        if (!$in(c, conds)) {
          $n.append(conds, c);
        }
        return null;
      };
      if ((n === 1)) {
        $set(on, "adrenaline", 20);
        self.lose_stress(roll("1d5"));
      } else if ((n === 2)) {
        $K(self.gain_stress, self, [1], {quiet: true});
      } else if ((n === 3)) {
        $K(self.gain_stress, self, [1], {quiet: true});
        if ($T(self.companion_here())) {
          self.companion_flees("%s backs away from you.");
        }
      } else if ((n === 4)) {
        $set(on, "overwhelmed", 10);
        { const $459 = p, $460 = "minstress"; $set($459, $460, ($get($459, $460) + 1)); }
      } else if ((n === 5)) {
        cond("coward");
      } else if ((n === 6)) {
        cond("frightened");
      } else if ((n === 7)) {
        cond("nightmares");
      } else if ((n === 8)) {
        have = (($461) => {
          const $r = [];
          let s;
          for (const $462 of $461) {
            s = $462;
            if (!(!$eq(s, p.get("lost_skill")))) continue;
            $r.push(s);
          }
          return $r;
        })($get(p, "skills"));
        if ($T(have)) {
          $set(p, "lost_skill", random.choice(have));
          cond("lost_skill");
          self.say($fmt1("(You've lost %s.)", $get(p, "lost_skill")), "bad");
        }
      } else if ((n === 9)) {
        cond("shaky");
      } else if ((n === 10)) {
        cond("doomed");
      } else if ((n === 11)) {
        cond("paranoid");
      } else if ((n === 12)) {
        cond("haunted");
      } else if ((n === 13)) {
        $set(on, "deathwish", DAY);
      } else if ((n === 14)) {
        { const $463 = p, $464 = "minstress"; $set($463, $464, ($get($463, $464) + 2)); }
        self.vision();
      } else if ((n === 15)) {
        self.lose_stress(roll("1d10"));
        $set(p, "out", roll("2d10"));
        self.walking = null;
        self.busy = true;
        self.shell.after(300, $attr(self, "out_step"));
      } else if ((n === 16)) {
        $set(on, "rage", 60);
        if ($T(self.companion_here())) {
          self.companion_flees("%s doesn't like what they see in your face.");
        }
      } else if ((n === 17)) {
        cond("spiraling");
      } else if ((n === 18)) {
        { const $465 = p, $466 = "minstress"; $set($465, $466, ($get($465, $466) + 1)); }
        self.panic(random.randint(1, 17));
        self.panic(random.randint(1, 17));
      } else if ((n === 19)) {
        $set(p, "maxwounds", Math.max(1, ($get(p, "maxwounds") - 1)));
        $set(on, "heart", 180);
        { const $467 = p, $468 = "minstress"; $set($467, $468, ($get($467, $468) + 1)); }
      } else if ((n === 20)) {
        self.retire();
      }
      $set(p, "stress", $max2($get(p, "stress"), $get(p, "minstress")));
      return null;
    },
    vision: function () {
      const self = this;
      let w;
      w = self.world;
      if ((!$in("unmasked", self.flags) && !$in($get(w, "mimic"), self.taken))) {
        self.say(fill("You see {mimic_full}, very clearly, standing in the dark at the foot of a bunk. {mimic_He} opens {mimic_his} mouth, and keeps opening it, and there is nothing inside but the Psalm.", w), "mad");
        self.flags.add("vision");
      } else {
        self.say("You see the Reliquary, four kilometres down, and something in it turning over in its sleep. It knows where you are.", "mad");
      }
      return null;
    },
    companion_flees: function (text) {
      const self = this;
      let role, mob;
      role = self.p.get("companion");
      if (!$T(role)) {
        return null;
      }
      mob = (($469) => {
        let m;
        for (const $470 of $469) {
          m = $470;
          if (!$eq(m.role, role)) continue;
          return m;
        }
        return null;
      })(self.area.mobs);
      if (($T(mob) && !($T($K(self.check, self, ["Fear"], {quiet: true, stress: false}))) && (random.random() < 0.5))) {
        self.say($add($mod(text, mob.name), $fmt1(" %s goes back alone.", mob.name)), "bad");
        self.dismiss();
      }
      return null;
    },
    companion_here: function () {
      const self = this;
      return ($T(self.p.get("companion")) && (($472) => {
        let m;
        for (const $473 of $472) {
          m = $473;
          if ($T(m.ally)) return true;
        }
        return false;
      })(self.area.mobs));
    },
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("Day %d, %02d:%02d", [(self.day_no() + 1), t.hour, t.minute]);
    },
    phase: function () {
      const self = this;
      let h;
      h = self.now().hour;
      return (((h >= 22) || (h < 6)) ? "night" : ((h < 7) ? "dawn" : ((h >= 19) ? "dusk" : "day")));
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _;
      before = self.phase();
      self.interrupt = false;
      for (let $474 = 0, $474e = Math.floor(minutes / 30); $474 < $474e; $474 += 1) {
        _ = $474;
        self.turn = (self.turn + 30);
        self.hourly();
        if ($T(self.overlay)) {
          return null;
        }
        if ($T(self.interrupt)) {
          self.night_and_day();
          return null;
        }
      }
      self.turn = $iadd(self.turn, $mod(minutes, 30));
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It's %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      self.night_and_day();
      self.hourly();
      return null;
    }, ["minutes", "quiet"]),
    hourly: function () {
      const self = this;
      let t, day, key;
      if (($T(self.overlay) || $in("won", self.flags))) {
        return null;
      }
      t = self.now();
      day = self.day_no();
      key = $fmt1("take:%d", day);
      if (((t.hour >= NIGHT_TAKE) && (t.hour < 6) && !$in(key, self.flags) && (day >= 1))) {
        self.flags.add(key);
        self.night_take();
      }
      if (((day >= 1) && (t.hour >= 7) && !$in($fmt1("morning:%d", day), self.flags))) {
        self.flags.add($fmt1("morning:%d", day));
        self.morning();
      }
      if (((self.turn >= ((2 * DAY) - (2 * 60))) && !$in("airbad", self.flags))) {
        self.flags.add("airbad");
        if (!$in("scrubbed", self.flags)) {
          self.say("VESPER, everywhere at once: 'Atmospheric advisory. Carbon dioxide at four per cent. Personnel should minimise exertion.' The air tastes of metal. Your head aches.", "bad");
          self.learn("scrubbers");
        }
      }
      if (((self.turn >= (DUE - 120)) && !$in("due_soon", self.flags))) {
        self.flags.add("due_soon");
        self.say("On every screen on the Ring: a contact, closing. Halvorsen-Kade vessel DUE DILIGENCE. Docking in two hours.", "quest");
      }
      if ((self.turn >= DUE)) {
        self.due_diligence();
      }
      return null;
    },
    night_take: function () {
      const self = this;
      let w, mimic, aboard, home, here, pool, rng, victim, watched, vsite;
      w = self.world;
      mimic = $get(w, "mimic");
      if (($in("unmasked", self.flags) || $in(mimic, self.taken) || $in(mimic, self.dead))) {
        return null;
      }
      aboard = $in(mimic, self.aboard);
      home = (($477) => {
        const $r = new $D();
        let s, _, cast, r;
        for (const $478 of $477) {
          const $479 = $u($478);
          s = $479[0];
          const $480 = $u($479[1]);
          _ = $480[0];
          _ = $480[1];
          cast = $480[2];
          for (const $481 of cast.values()) {
            r = $481;
            $r.set(r, s);
          }
        }
        return $r;
      })((($475) => {
        const $r = [];
        let s;
        for (const $476 of $475) {
          s = $476;
          $r.push([s, $get(ROOMS, $get($get(SITES, s), 1))]);
        }
        return $r;
      })(SITES));
      here = ((self.area.kind === "inside") ? self.area.site : null);
      pool = (($482) => {
        const $r = [];
        let r;
        for (const $483 of $482) {
          r = $483;
          if (!((!$eq(r, mimic) && !($T(self.gone(r))) && !($T($get($get($get(w, "people"), r), "young"))) && !$eq(r, self.p.get("companion")) && !(r === "pilot") && $eq($in(r, self.aboard), aboard) && ($T(aboard) || !$in(home.get(r), SAFE_PLACES))))) continue;
          $r.push(r);
        }
        return $r;
      })(SAVEABLE);
      if (!$T(pool)) {
        return null;
      }
      rng = random.Random($fmt("%s:night:%d", [$get(w, "seed"), self.day_no()]));
      victim = rng.choice(pool);
      watched = (($484) => {
        const $r = [];
        let r;
        for (const $485 of $484) {
          r = $485;
          if (!(($T(here) && $eq(home.get(r), here) && !$in(here, SAFE_PLACES)))) continue;
          $r.push(r);
        }
        return $r;
      })(pool);
      if (($T(watched) && (rng.random() < 0.6))) {
        victim = rng.choice(watched);
      }
      vsite = ($T(aboard) ? "patience" : home.get(victim));
      if (($T(here) && $eq(here, vsite))) {
        self.caught_in_the_act(victim);
        return null;
      }
      $n.append(self.taken, victim);
      if ($in(victim, self.aboard)) {
        $n.remove(self.aboard, victim);
      }
      self.cache = (($486) => {
        const $r = new $D();
        let k, v;
        for (const $487 of $486) {
          const $488 = $u($487);
          k = $488[0];
          v = $488[1];
          if (!((($get(k, 0) !== "bld") || $eq(k, self.area.key)))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      if ((self.area.kind === "inside")) {
        self.area.mobs = (($489) => {
          const $r = [];
          let m;
          for (const $490 of $489) {
            m = $490;
            if (!(!$eq(m.role, victim))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
      }
      self.flags.add(("missing:" + victim));
      return null;
    },
    caught_in_the_act: function (victim) {
      const self = this;
      let w, mob, x, y, spot;
      w = self.world;
      self.say(fill($fmt1("You wake, or think you do. In the red night light {mimic_full} is standing over %s, very close, mouth to mouth, and the humming is coming out of {mimic_him}. Then {mimic_he} turns and looks at you, and smiles, and keeps smiling, wider than a mouth goes.", $get($get($get(w, "people"), victim), "name")), w), "bad");
      self.sound.play("horror");
      mob = (($491) => {
        let m;
        for (const $492 of $491) {
          m = $492;
          if (!$T(m.mimic)) continue;
          return m;
        }
        return null;
      })(self.area.mobs);
      if ((mob == null)) {
        {
          const $493 = self.pos;
          const $494 = $u($493);
          x = $494[0];
          y = $494[1];
        }
        spot = (($495) => {
          let dx, dy;
          for (const $496 of $495) {
            const $497 = $u($496);
            dx = $497[0];
            dy = $497[1];
            if (!(($T(self.area.inside($add(x, dx), $add(y, dy))) && $in($get($get(self.area.grid, $add(y, dy)), $add(x, dx)), INSIDE_FLOOR) && !($T(self.area.mob_at($add(x, dx), $add(y, dy))))))) continue;
            return [$add(x, dx), $add(y, dy)];
          }
          return null;
        })(DIRS);
        if ((spot == null)) {
          return null;
        }
        mob = make_person(w, $get(w, "mimic"), ...spot);
        $n.append(self.area.mobs, mob);
      }
      self.unmask(mob);
      $set(self.p, "out", 0);
      self.busy = false;
      self.interrupt = true;
      return null;
    },
    morning: function () {
      const self = this;
      let w, day, gone, r, left;
      w = self.world;
      day = self.day_no();
      gone = (($498) => {
        const $r = [];
        let r;
        for (const $499 of $498) {
          r = $499;
          if (!(!$in(("told:" + r), self.flags))) continue;
          $r.push(r);
        }
        return $r;
      })(self.taken);
      for (const $500 of gone) {
        r = $500;
        self.flags.add(("told:" + r));
        self.say(fill($fmt("Day %d. Nobody has seen %s since last night. %s bunk is empty and cold.", [(day + 1), $get($get($get(w, "people"), r), "name"), cap(fill($fmt1("{%s_his}", r), w))]), w), "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      if (!$T(gone)) {
        self.say($fmt1("Day %d. The night shift lights come up to white. Everyone is where they were. You count twice to be sure.", (day + 1)), "info");
      }
      left = (DUE - self.turn);
      if ((left > 0)) {
        self.say($fmt1("The Due Diligence docks in %d hours.", Math.floor(left / 60)), "quest");
      }
      return null;
    },
    night_and_day: function () {
      const self = this;
      let city, night, here, px, py, m;
      city = self.cache.get(["city"]);
      if (!$T(city)) {
        return null;
      }
      night = (self.phase() === "night");
      here = $getattr(self, "area", null);
      {
        const $502 = ((here === city) ? self.pos : [-99, -99]);
        const $503 = $u($502);
        px = $503[0];
        py = $503[1];
      }
      if ($T(night)) {
        for (const $504 of city.folk) {
          m = $504;
          if ((!$in(m, city.mobs) && !($T(city.mob_at(m.x, m.y))))) {
            $n.append(city.mobs, m);
          }
        }
      } else {
        city.mobs = (($505) => {
          const $r = [];
          let m;
          for (const $506 of $505) {
            m = $506;
            if (!((!$in(m, city.folk) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6)))) continue;
            $r.push(m);
          }
          return $r;
        })(city.mobs);
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["f F", $attr(self, "ready_fire"), "r R", $attr(self, "reload")])));
    },
    move: function (dx, dy) {
      const self = this;
      let p, r, slow;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      if ($T($get(p, "held"))) {
        if ($T($K(self.check, self, ["Strength", ["Athletics", "Hand-to-Hand Combat"]], {label: "breaking free"}))) {
          $set(p, "held", 0);
          self.say("You wrench yourself free!", "good");
        } else {
          self.say("It's got you. You can't break its grip.", "bad");
        }
        self.end_turn();
        return null;
      }
      r = self.step(dx, dy);
      if ((r === "moved" || r === "turn")) {
        slow = ((self.area.kind === "dungeon") && self.underfoot(...self.pos));
        if ($in("leg", $get(p, "conds"))) {
          slow = true;
        }
        self.end_turn();
        if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
          self.end_turn();
        }
      }
      return null;
    },
    TOUCHABLE: new $S(["bed", "locker", "terminal", "table", "counter", "desk", "medpod", "cryopod", "shelf", "crate", "pew", "altar", "taps", "stove", "tray", "window", "safe", "morgue", "rack", "vesper", "gate", "viewport", "console", "pipes", "crates", "foam", "placard", "module", "module2", "module3", "hull", "scrubber", "scrubber_ok", "wall", "pool"]),
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, behind;
      a = self.area;
      { const $508 = $add($get(self.pos, 0), dx), $509 = $add($get(self.pos, 1), dy);
        x = $508;
        y = $509;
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
        if (($T(mob.hostile) || $T(mob.down))) {
          self.attack(mob);
          self.end_turn();
        } else if ((mob.pet != null)) {
          self.catch_pet(mob);
        } else if ($T(mob.ally)) {
          { const $510 = $get(self.pos, 0), $511 = $get(self.pos, 1), $512 = [x, y];
            mob.x = $510;
            mob.y = $511;
            self.pos = $512;
          }
          return "moved";
        } else {
          self.start_talk(mob);
        }
        return "done";
      }
      t = $get($get(a.grid, y), x);
      if ((t === "counter")) {
        behind = a.mob_at($add(x, dx), $add(y, dy));
        if (($T(behind) && !$T(behind.hostile))) {
          self.start_talk(behind);
          return "done";
        }
      }
      link = a.links.get([x, y]);
      if (($T(link) && (t === "hatch" || t === "airlock" || t === "lift" || t === "downhatch" || t === "bulkhead" || t === "umbilical" || t === "sluice"))) {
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
    },
    underfoot: function (x, y) {
      const self = this;
      let a, p, prot, t;
      { const $513 = self.area, $514 = self.p;
        a = $513;
        p = $514;
      }
      prot = ($T($get(p, "ap")) ? $get(ARMOUR, $get(p, "armour")).protects : "");
      if ($in([x, y], a.traps)) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        if ($T($K(self.check, self, ["Speed", ["Athletics"]], {label: "a live cable"}))) {
          self.say("A live cable, sparking in the dark. You jerk back in time.", "good");
        } else {
          self.flash(x, y);
          self.hurt(roll("1d10"), "Blunt Force", "A live cable! The shock throws you down");
          self.alert(10);
        }
      }
      t = $get($get(a.grid, y), x);
      if ((t === "slush")) {
        return true;
      }
      if ((t === "crevasse")) {
        if (!($T($K(self.check, self, ["Speed", ["Athletics", "Zero-G"]], {label: "the crevasse"})))) {
          self.hurt(roll("2d10"), "Blunt Force", "The ice gives way. You drop into the crevasse and hit the side");
          $K(self.gain_stress, self, [1], {quiet: true});
        }
        return true;
      }
      if ((t === "steam")) {
        if ((!$in("rad", prot) && !($T($K(self.check, self, ["Body"], {quiet: true}))))) {
          self.hurt(roll("1d5"), "Fire", "A jet of steam");
        }
        return false;
      }
      if ((t === "rad")) {
        if (($in("rad", prot) || $in("radpills", $get(p, "on")) || ($get(p, "class") === "Android"))) {
          return false;
        }
        if (!($T($K(self.check, self, ["Body"], {quiet: true})))) {
          self.hurt(roll("1d5"), "Fire", "Radiation, through your skin like heat");
          $set($get(p, "on"), "sick", 30);
        }
        return false;
      }
      if ((t === "blood")) {
        if (!$in($fmt("blood:%s", [a.key]), self.flags)) {
          self.flags.add($fmt("blood:%s", [a.key]));
          self.gain_stress(1, "The floor is tacky with old blood, drag marks, handprints.");
        }
        return false;
      }
      if ((t === "breach")) {
        if (!($T($K(self.check, self, ["Strength", ["Zero-G"]], {label: "the breach"})))) {
          self.hurt(roll("1d10"), "Blunt Force", "The breach drags at you, slams you into the frame");
        }
        return true;
      }
      if ((t === "water" || t === "sludge")) {
        if (((t === "sludge") && !$in("sick", $get(p, "on")) && !($T($K(self.check, self, ["Body"], {quiet: true}))))) {
          $set($get(p, "on"), "sick", 30);
          self.say("The sludge gets in your mouth. You retch.", "bad");
        }
        return true;
      }
      return false;
    },
    alert: function (r) {
      const self = this;
      let a, px, py, m;
      a = self.area;
      {
        const $522 = self.pos;
        const $523 = $u($522);
        px = $523[0];
        py = $523[1];
      }
      for (const $524 of a.mobs) {
        m = $524;
        if (($T(m.hostile) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= r))) {
          m.aware = true;
        }
      }
      return null;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, now, k, mob;
      { const $525 = self.p, $526 = self.area;
        p = $525;
        a = $526;
      }
      if (($get(p, "health") == null)) {
        return null;
      }
      before = self.phase();
      self.turn = (self.turn + 1);
      now = self.phase();
      if (!$eq(now, before)) {
        if ((a.kind === "city")) {
          self.say($get($d(["dawn", "The Ring's lights come up from red to white. Day shift. Nobody's on it.", "day", "VESPER announces the shift change, to nobody.", "dusk", "The lights dim towards the night shift.", "night", "Night shift. The corridor lights drop to red, and the humming in the walls gets louder."]), now), "info");
        }
        self.night_and_day();
      }
      if (($mod(self.turn, 30) === 0)) {
        self.hourly();
        if ($T(self.overlay)) {
          return null;
        }
      }
      for (const $527 of $b.list($get(p, "on"))) {
        k = $527;
        { const $528 = $get(p, "on"), $529 = k; $set($528, $529, ($get($528, $529) - 1)); }
        if (($get($get(p, "on"), k) <= 0)) {
          $del($get(p, "on"), k);
          self.wears_off(k);
        }
      }
      self.body_turn();
      if (($T(self.overlay) || ($get(p, "health") == null))) {
        return null;
      }
      self.render();
      self.first_sight();
      for (const $530 of $b.list(a.mobs)) {
        mob = $530;
        if (($T(self.overlay) || ($get(p, "health") == null) || (self.p !== p))) {
          return null;
        }
        if ((!$in(mob, a.mobs) || (self.area !== a))) {
          continue;
        }
        if ($T(mob.ally)) {
          self.ally_act(mob);
        } else if ($T(mob.down)) {
          self.mimic_rises(mob);
        } else if ($T(mob.hostile)) {
          self.monster_act(mob);
        } else {
          self.wander(mob);
        }
        if (($T(self.overlay) || (self.area !== a))) {
          return null;
        }
      }
      if ((a.kind === "city")) {
        self.spawn_city();
      }
      self.hum();
      self.render();
      return null;
    },
    wears_off: function (k) {
      const self = this;
      let text;
      text = $d(["adrenaline", "The adrenaline drains away. You're shaking.", "stim", "The stimpak wears off.", "overwhelmed", "You can think again. A bit.", "radpills", "The radiation pills wear off.", "chem", "Your chemlight gutters out.", "sedated", "The sedatives wear off.", "rage", "The rage burns out.", "cryosick", "The cryo fog clears from your head.", "heart", "Your heart settles into something like a rhythm."]).get(k);
      if ($T(text)) {
        self.say(text, "info");
      }
      return null;
    },
    body_turn: function () {
      const self = this;
      let p, a, prot, n;
      { const $531 = self.p, $532 = self.area;
        p = $531;
        a = $532;
      }
      prot = ($T($get(p, "ap")) ? $get(ARMOUR, $get(p, "armour")).protects : "");
      if (($T(a.vacuum) && ($get(p, "class") !== "Android"))) {
        if ($T($get(p, "punctured"))) {
          $set(p, "decomp", (p.get("decomp", (roll("1d5") + 1)) - 1));
          if (($get(p, "decomp") > 0)) {
            self.say($fmt1("Your suit is punctured: air screams out of it. (%d turns. Patch it, or get out!)", $get(p, "decomp")), "bad");
          } else {
            n = roll("1d10");
            if ($T($K(self.check, self, ["Body"], {quiet: true, stress: false}))) {
              n = Math.floor(n / 2);
            }
            $K(self.hurt, self, [n, "Blunt Force", "Decompression"], {raw: true});
          }
        } else if (($get(p, "air") > 0)) {
          { const $535 = p, $536 = "air"; $set($535, $536, ($get($535, $536) - 1)); }
          if ($in($get(p, "air"), [30, 10])) {
            self.say($fmt1("Your suit chimes: %d minutes of air.", $get(p, "air")), "bad");
          }
        } else {
          n = roll("1d10");
          if ($T($K(self.check, self, ["Body"], {quiet: true, stress: false}))) {
            n = Math.floor(n / 2);
          }
          $K(self.hurt, self, [n, "Blunt Force", "You're out of air. Your lungs burn"], {raw: true});
        }
      }
      if (($T(a.cold) && !$in("cold", prot) && ($mod(self.turn, 30) === 0) && ($get(p, "class") !== "Android"))) {
        if ((!($T($get(p, "items").get("mylar blanket"))) && !($T($K(self.check, self, ["Body"], {quiet: true}))))) {
          $K(self.hurt, self, [1, "Blunt Force", "The cold gets into your bones"], {raw: true});
        }
      }
      if ($T($get(p, "bleed"))) {
        $K(self.hurt, self, [$get(p, "bleed"), "Bleeding", "You're bleeding"], {raw: true});
        if (((self.p === p) && $T($get(p, "bleed")) && ($mod(self.turn, 10) === 0) && $T($K(self.check, self, ["Body"], {quiet: true, stress: false})))) {
          { const $543 = p, $544 = "bleed"; $set($543, $544, ($get($543, $544) - 1)); }
          self.say(($T($get(p, "bleed")) ? "The bleeding slows." : "The bleeding stops."), "info");
        }
      }
      if ($T($get(p, "burning"))) {
        { const $545 = p, $546 = "burning"; $set($545, $546, ($get($545, $546) - 1)); }
        $K(self.hurt, self, [roll("1d10"), "Fire", "You're on fire"], {raw: true});
        if (($T($get(p, "burning")) && $T($K(self.check, self, ["Body"], {quiet: true})))) {
          $set(p, "burning", 0);
          self.say("You beat the flames out.", "good");
        }
      }
      if ($T($get(p, "dying"))) {
        { const $549 = p, $550 = "dying"; $set($549, $550, ($get($549, $550) - 1)); }
        if (($get(p, "dying") <= 0)) {
          self.say("You can't hold on any longer.", "bad");
          self.death_save();
        } else if (($get(p, "dying") <= 3)) {
          self.say($fmt1("You're dying. Treat it: a first aid kit, a stimpak, a medpod. (%d turns)", $get(p, "dying")), "bad");
        }
      }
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
      if (((t === "water" || t === "pool") && $T(mob.kind) && !$in("swim", $get(MONSTERS, mob.kind).traits) && (random.random() < 0.5))) {
        return false;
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
      let m, steps, _, px, py;
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.burning)) {
        mob.burning = (mob.burning - 1);
        $K(self.wound, self, [mob, roll("1d10"), $fmt1("%s burns", cap(self.the(mob)))], {fire: true, quiet_miss: true});
        if ((!$in(mob, self.area.mobs) || $T(mob.down))) {
          return null;
        }
      }
      if ($T(mob.stuck)) {
        mob.stuck = (mob.stuck - 1);
        if (!$T(mob.stuck)) {
          self.say($fmt1("%s moves again.", cap(self.the(mob))), "bad");
        }
        return null;
      }
      if ($in("still", m.traits)) {
        {
          const $552 = self.pos;
          const $553 = $u($552);
          px = $553[0];
          py = $553[1];
        }
        if ((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) === 1)) {
          self.monster_attack(mob);
        } else if (($T(m.ranged) && $in([mob.x, mob.y], self.visible) && (random.random() < 0.5))) {
          self.monster_ranged(mob);
        }
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $554 = 0, $554e = steps; $554 < $554e; $554 += 1) {
        _ = $554;
        if ((!$in(mob, self.area.mobs) || !$T(mob.hostile) || $T($get(self.p, "out")) || $T(self.overlay))) {
          return null;
        }
        if (($T(self.monster_step(mob, m)) || ($get(self.p, "health") == null))) {
          return null;
        }
      }
      return null;
    },
    monster_step: function (mob, m) {
      const self = this;
      let a, px, py, dx, dy, dist, chase, sx, sy, sneak, order;
      a = self.area;
      {
        const $555 = self.pos;
        const $556 = $u($555);
        px = $556[0];
        py = $556[1];
      }
      { const $557 = $sub(px, mob.x), $558 = $sub(py, mob.y);
        dx = $557;
        dy = $558;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (!$T(mob.aware)) {
        sneak = $K(self.check, self, ["Speed", ["Athletics"]], {quiet: true, stress: false});
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 7) && !$T(sneak)))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((mob.flee > 0)) {
        mob.flee = (mob.flee - 1);
        for (const $560 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $561 = $u($560);
          sx = $561[0];
          sy = $561[1];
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
      if (($T(m.ranged) && ((dx === 0) || (dy === 0)) && (dist <= 8) && $T(self.line_clear(a, mob.x, mob.y, px, py)) && (random.random() < 0.5))) {
        self.monster_ranged(mob);
        return true;
      }
      chase = (dist <= 14);
      if (($in("erratic", m.traits) && (random.random() < 0.4))) {
        chase = false;
      }
      if ($T(chase)) {
        order = $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null);
      } else {
        order = [random.choice(DIRS)];
      }
      for (const $562 of $slice(order, null, 2)) {
        const $563 = $u($562);
        sx = $563[0];
        sy = $563[1];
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
      let a, px, py, kinds, _, x, y, m;
      a = self.area;
      {
        const $564 = self.pos;
        const $565 = $u($564);
        px = $565[0];
        py = $565[1];
      }
      a.mobs = (($566) => {
        const $r = [];
        let m;
        for (const $567 of $566) {
          m = $567;
          if (!((!$T(m.hostile) || $T(m.boss) || $T(m.mimic) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 26)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if ((self.phase() !== "night")) {
        return null;
      }
      if ((random.random() > 0.03)) {
        return null;
      }
      if (($b.sum((($568) => {
        const $r = [];
        let m;
        for (const $569 of $568) {
          m = $569;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= (2 + self.day_no()))) {
        return null;
      }
      kinds = $add($mul(["hollow"], 3), ["ratknot", "hound"]);
      for (let $570 = 0, $570e = 20; $570 < $570e; $570 += 1) {
        _ = $570;
        x = $add(px, random.randint(-12, 12));
        y = $add(py, random.randint(-12, 12));
        if ((!($T(a.inside(x, y))) || !$in($get($get(a.grid, y), x), CITY_GROUND) || $in([x, y], self.visible) || $T(a.mob_at(x, y)) || (($b.abs($sub(x, px)) + $b.abs($sub(y, py))) < 8))) {
          continue;
        }
        m = make_monster(random.choice(kinds), x, y);
        if ((m.kind === "hollow")) {
          m.tile = random.choice(["hollow", "hollow1", "hollow2"]);
        }
        $n.append(a.mobs, m);
        return null;
      }
      return null;
    },
    hum: function () {
      const self = this;
      let p, a, near, loud, every;
      { const $571 = self.p, $572 = self.area;
        p = $571;
        a = $572;
      }
      if ((($get(p, "class") === "Android") || $T(self.overlay))) {
        return null;
      }
      if (($in("tooth_home", self.flags) && $in("sealed", self.flags))) {
        return null;
      }
      near = (($573) => {
        const $r = [];
        let m;
        for (const $574 of $573) {
          m = $574;
          if (!(($T(m.hostile) && $T(m.kind) && $in("hum", $get(MONSTERS, m.kind).traits) && $in([m.x, m.y], self.visible) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 6)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      loud = ((($575) => {
        let m;
        for (const $576 of $575) {
          m = $576;
          if ((m.kind === "cantor")) return true;
        }
        return false;
      })(near) || $and($getattr(a, "throat", null), () => $in($b.tuple(self.pos), a.throat)));
      every = ($T(loud) ? 5 : 15);
      if ($in("the tooth", $get(p, "items"))) {
        every = Math.min(every, 60);
        near = ($T(near) ? near : ["tooth"]);
      }
      if (($T(near) && ($mod(self.turn, every) === 0))) {
        self.flash(...self.pos, "song");
        if (!($T($K(self.check, self, ["Sanity", ["Xenoesotericism", "Mysticism", "Theology"]], {label: "the Psalm", stress: false})))) {
          self.gain_stress(1, "The Psalm gets in behind your eyes.");
          if ((($get(p, "class") === "Scientist") && $T(self.companion_here()))) {
            self.companion_flees("%s sees your face and won't stay.");
          }
        }
      }
      return null;
    },
    melee_weapon: function () {
      const self = this;
      let p, w;
      p = self.p;
      w = $get(p, "weapon");
      if (($in(w, WEAPONS) && $in("melee", $get(WEAPONS, w).special) && $T($get(p, "items").get(w)))) {
        return w;
      }
      for (const $578 of ["vibechete", "boarding axe", "crowbar", "assorted tools", "scalpel"]) {
        w = $578;
        if ($T($get(p, "items").get(w))) {
          return w;
        }
      }
      return "fists";
    },
    attack: function (mob) {
      const self = this;
      let p, w, info, dmg;
      p = self.p;
      if ((!$T(mob.hostile) && !$T(mob.down))) {
        return null;
      }
      if (($in("coward", $get(p, "conds")) && !($T($K(self.check, self, ["Fear"], {label: "making yourself fight"}))))) {
        self.say("You can't. You can't make yourself go near it.", "mad");
        return null;
      }
      w = self.melee_weapon();
      info = $get(WEAPONS, w);
      if (!($T($K(self.check, self, ["Combat", ["Hand-to-Hand Combat"]], {label: ("fighting with " + ((w === "fists") ? "your fists" : ("the " + w)))})))) {
        self.say($fmt1("You swing at %s and miss.", self.the(mob)), "info");
        self.sound.play("miss");
        return null;
      }
      dmg = ((info.dmg === "str") ? Math.max(1, Math.floor($get($get(p, "stats"), "Strength") / 10)) : roll(info.dmg));
      if ($in("rage", $get(p, "on"))) {
        dmg = $max2(dmg, ((info.dmg !== "str") ? roll(info.dmg) : dmg));
      }
      self.hit_mob(mob, dmg, info, $fmt("You %s %s", [random.choice(["hit", "strike", "catch"]), self.the(mob)]));
      return null;
    },
    hit_mob: function (mob, dmg, info, text) {
      const self = this;
      let m, fire;
      m = MONSTERS.get(mob.kind);
      if ($T(self.crit)) {
        dmg = $mul(dmg, 2);
      }
      fire = $in("fire", info.special);
      if (($T(m) && $T(m.ap) && !$in("aa", info.special) && $lt(dmg, m.ap))) {
        self.say((text + ", and it glances off the armour."), "info");
        self.sound.play("miss");
        return null;
      }
      if (($T(m) && $T(m.ap) && !$in("aa", info.special))) {
        dmg = $sub(dmg, m.ap);
      }
      if (($in("stun", info.special) && (random.random() < 0.5))) {
        mob.stuck = $max2(mob.stuck, 1);
      }
      if (($in("tranq", info.special) && $T(dmg) && (random.random() < 0.5) && !$in(mob.kind, ["drone", "cantor"]))) {
        mob.stuck = $max2(mob.stuck, roll("1d10"));
        text = $iadd(text, " (it slumps, tranquillized)");
      }
      if ($in("stick", info.special)) {
        mob.stuck = $max2(mob.stuck, 3);
        text = $iadd(text, " (foam glues it in place)");
      }
      if (($T(fire) && !$in(mob.kind, ["drone"]) && (random.random() < 0.6))) {
        mob.burning = 3;
        text = $iadd(text, ", and it catches fire");
      }
      $K(self.wound, self, [mob, dmg, text], {fire: fire});
      return null;
    },
    wound: $f(function (mob, n, text, fire = false, quiet_miss = false) {
      const self = this;
      if ((n <= 0)) {
        if (!$T(quiet_miss)) {
          self.say((text + ", to no effect."), "bad");
          self.sound.play("miss");
        }
        return null;
      }
      if ($T(mob.down)) {
        if ($T(fire)) {
          self.say((text + "."), "good");
          $K(self.kill, self, [mob], {fire: true});
        } else {
          self.say((text + ". It twitches."), "info");
        }
        return null;
      }
      mob.health = $sub(mob.health, n);
      mob.aware = true;
      self.flash(mob.x, mob.y, ($T(fire) ? "flame" : "hit"));
      self.say($add(text, $fmt1(". (%d damage)", n)), "good");
      if ((mob.health <= 0)) {
        $K(self.kill, self, [mob], {fire: ($T(fire) ? fire : (mob.burning > 0))});
      } else {
        self.sound.play("hit");
      }
      return null;
    }, ["mob", "n", "text", "fire", "quiet_miss"]),
    kill: $f(function (mob, fire = false) {
      const self = this;
      let a, m, who;
      a = self.area;
      m = MONSTERS.get(mob.kind);
      if (($T(m) && $in("rise", m.traits) && !$T(fire))) {
        mob.down = 3;
        mob.hostile = false;
        mob.health = 0;
        self.say($fmt1("%s goes down in a heap. It's still humming.", cap(self.the(mob))), "bad");
        self.sound.play("kill");
        return null;
      }
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      { const $584 = self.p, $585 = "kills"; $set($584, $585, ($get($584, $585) + 1)); }
      self.sound.play("kill");
      if ((mob.kind === "cantor")) {
        self.flags.add("cantor_dead");
        self.say("The Cantor's song breaks, on a note that goes on in your teeth for a long time after. The great throat sags. It isn't dead. Things like this don't die. But it's quiet.", "quest");
        $K(self.gain_stress, self, [2], {quiet: true});
        return null;
      }
      if ((mob.kind === "mimic")) {
        self.flags.add("skin_dead");
        self.learn("skin_dead");
        self.say("The Second Skin burns. It burns for a long time, and it sings while it burns, and then it stops. What's left is ash, and a smell like a struck match.", "quest");
        return null;
      }
      if ((mob.kind === "deserter")) {
        self.say("The miner falls, and doesn't get up. They were only frightened.", "bad");
        $K(self.gain_stress, self, [2], {quiet: true});
        return null;
      }
      if ($T(mob.was)) {
        who = $get($get($get(self.world, "people"), mob.was), "name");
        self.say($fmt("%s falls %s. Whatever %s was, %s isn't any more.", [who, ($T(fire) ? "burning" : "and stays down, for now"), fill($fmt1("{%s_he}", mob.was), self.world), fill($fmt1("{%s_he}", mob.was), self.world)]), "good");
        if (!$in(mob.was, self.dead)) {
          $n.append(self.dead, mob.was);
        }
        if ($in(mob.was, self.taken)) {
          $n.remove(self.taken, mob.was);
        }
        $set(a.items, [mob.x, mob.y], "corpse");
        $set(a.bodies, [mob.x, mob.y], $d(["who", who, "things", []]));
        return null;
      }
      self.say($fmt("%s goes down%s.", [cap(self.the(mob)), ($T(fire) ? " in flames" : "")]), "good");
      if (($T(m) && $in("hollow", m.traits) && (random.random() < 0.35))) {
        $set(a.items, [mob.x, mob.y], random.choice(["ammo", "coins", "medkit"]));
      }
      return null;
    }, ["mob", "fire"]),
    mimic_rises: function (mob) {
      const self = this;
      mob.down = (mob.down - 1);
      if ((mob.down <= 0)) {
        mob.down = 0;
        mob.hostile = true;
        mob.health = Math.floor($get(MONSTERS, "mimic").health / 2);
        self.say("The Second Skin gets back up. Of course it does. (Only fire keeps it down.)", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
        $K(self.learn, self, ["fire"], {quiet: true});
      }
      return null;
    },
    monster_attack: function (mob) {
      const self = this;
      let p, m, name, before;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      name = cap(self.the(mob));
      if ($ge(d100(), m.combat)) {
        self.say($fmt("%s %s, and misses.", [name, (!$in("talker", m.traits) ? "lunges" : "swings")]), "good");
        self.sound.play("miss");
        return null;
      }
      before = [$get(p, "health"), $get(p, "wounds")];
      self.hurt(roll(m.dmg), $attr(m, "wound"), $fmt("%s %s you", [name, random.choice((!$in("talker", m.traits) ? ["claws", "tears at", "slams into", "grabs at"] : ["hits", "punches"]))]));
      if ((($or($get(p, "health"), () => 0) > 0) && $in("grab", m.traits) && !($T($get(p, "held"))))) {
        $set(p, "held", 1);
        self.say("It has hold of you. (Move to break free.)", "bad");
      }
      if ((($get(p, "health") != null) && $in("bleed", m.traits) && !$eq([$get(p, "health"), $get(p, "wounds")], before) && (random.random() < 0.3))) {
        { const $590 = p, $591 = "bleed"; $set($590, $591, ($get($590, $591) + 1)); }
        self.say("You're bleeding.", "bad");
      }
      return null;
    },
    monster_ranged: function (mob) {
      const self = this;
      let m, combat, dmg, wound, what, name;
      m = $get(MONSTERS, mob.kind);
      {
        const $592 = m.ranged;
        const $593 = $u($592);
        combat = $593[0];
        dmg = $593[1];
        wound = $593[2];
        what = $593[3];
      }
      name = cap(self.the(mob));
      self.sound.play(((wound === "Gunshot") ? "shot" : "spell"));
      self.fly(self.line_path([mob.x, mob.y], $b.tuple(self.pos)), ((wound === "Gunshot") ? "bolt" : "song"));
      if ($ge(d100(), combat)) {
        self.say($fmt("%s %s you, and misses.", [name, what]), "info");
        return null;
      }
      if ((mob.kind === "cantor")) {
        if (!($T($K(self.check, self, ["Sanity", ["Xenoesotericism", "Mysticism"]], {label: "its song", stress: false})))) {
          self.gain_stress(roll("1d5"), "The Cantor sings at you, and the song goes all the way through.");
        }
        return null;
      }
      self.hurt(roll(dmg), wound, $fmt("%s %s you", [name, what]));
      return null;
    },
    hurt: $f(function (n, wtype, text, raw = false, aa = false) {
      const self = this;
      let p, arm, carry;
      p = self.p;
      if (((n <= 0) || ($get(p, "health") == null))) {
        return null;
      }
      if (!$T(raw)) {
        arm = $get(ARMOUR, $get(p, "armour"));
        if (($T($get(p, "ap")) && $T(arm.dr))) {
          n = $sub(n, arm.dr);
        }
        if (($T($get(p, "ap")) && !$T(aa) && $lt(n, $get(p, "ap")))) {
          self.say($fmt("%s, but your %s takes it.", [text, $get(p, "armour")]), "info");
          self.sound.play("miss");
          return null;
        }
        if (($T($get(p, "ap")) && !$in($get(p, "armour"), ["crew attire", "lab coat", "scrubs"]))) {
          self.say($fmt1("Your %s is wrecked!", $get(p, "armour")), "bad");
          if (($T(arm.air) && $T(self.area.vacuum))) {
            $set(p, "punctured", true);
          }
          n = $sub(n, ($T(aa) ? 0 : $get(p, "ap")));
          $set(p, "ap", 0);
          if ((n <= 0)) {
            return null;
          }
        }
      }
      { const $595 = p, $596 = "health"; $set($595, $596, $sub($get($595, $596), n)); }
      self.say($fmt("%s! (%d damage)", [text, n]), "bad");
      self.flash(...self.pos);
      self.sound.play("hurt");
      while ((($get(p, "health") != null) && ($get(p, "health") <= 0) && (self.p === p))) {
        carry = $get(p, "health");
        self.take_wound(wtype);
        if (((self.p !== p) || ($get(p, "health") == null))) {
          return null;
        }
        $set(p, "health", $add($get(p, "maxhp"), carry));
      }
      return null;
    }, ["n", "wtype", "text", "raw", "aa"]),
    take_wound: function (wtype) {
      const self = this;
      let p, r, what, bleed, sev, cond, stress, minst, dis;
      p = self.p;
      { const $597 = p, $598 = "wounds"; $set($597, $598, ($get($597, $598) + 1)); }
      r = random.randint(0, 9);
      {
        const $599 = $get($get(WOUNDS, wtype), r);
        const $600 = $u($599);
        what = $600[0];
        bleed = $600[1];
        sev = $600[2];
        cond = $600[3];
        stress = $600[4];
        minst = $600[5];
        dis = $600[6];
      }
      self.say($fmt("WOUND (%s, d10 %d): %s.%s", [wtype, r, what, ($T(bleed) ? $fmt1(" Bleeding +%d.", bleed) : "")]), "bad");
      self.sound.play("death");
      { const $601 = p, $602 = "bleed"; $set($601, $602, $iadd($get($601, $602), bleed)); }
      if (($T(cond) && !$in(cond, $get(p, "conds")))) {
        $n.append($get(p, "conds"), cond);
      }
      if ($T(stress)) {
        $K(self.gain_stress, self, [stress], {quiet: true});
      }
      { const $604 = p, $605 = "minstress"; $set($604, $605, $iadd($get($604, $605), minst)); }
      if ($T(dis)) {
        $set($get(p, "on"), "dis", $max2($get(p, "on").get("dis", 0), dis));
      }
      if (((r === 0) && (wtype === "Blunt Force" || wtype === "Gunshot"))) {
        $set(p, "held", 0);
        $set(p, "out", 1);
      }
      if (((wtype === "Fire") && (sev === 3))) {
        $set(p, "burning", 3);
      }
      if ((sev === 5)) {
        self.die("torn apart");
        return null;
      }
      if ((sev === 4)) {
        self.death_save();
        return null;
      }
      if (((sev === 3) && !($T($get(p, "dying"))))) {
        $set(p, "dying", roll("1d10"));
        self.say($fmt1("That's lethal, if nobody does anything. You have %d turns.", $get(p, "dying")), "bad");
      }
      if ($ge($get(p, "wounds"), $get(p, "maxwounds"))) {
        self.say("That's as much as a body can take.", "bad");
        self.death_save();
        return null;
      }
      if ($T($get(p, "out"))) {
        self.walking = null;
        self.busy = true;
        self.shell.after(300, $attr(self, "out_step"));
      }
      return null;
    },
    death_save: function () {
      const self = this;
      let p, r, loss;
      p = self.p;
      r = random.randint(0, 9);
      self.say($fmt1("[Death Save: d10 %d]", r), "roll");
      if ((r === 0)) {
        loss = roll("1d5");
        $set(p, "maxhp", $max2(1, $sub($get(p, "maxhp"), loss)));
        $set(p, "wounds", Math.max(0, ($get(p, "maxwounds") - 1)));
        $set(p, "dying", 0);
        $set(p, "bleed", 0);
        $set(p, "health", Math.max(1, Math.floor($get(p, "maxhp") / 2)));
        $set(p, "out", roll("2d10"));
        self.say($fmt1("Everything goes black... and comes back, slowly. You're alive. You shouldn't be. (-%d maximum Health)", loss), "bad");
        self.walking = null;
        self.busy = true;
        self.shell.after(300, $attr(self, "out_step"));
      } else if ((r <= 2)) {
        $set(p, "dying", roll("1d5"));
        $set(p, "wounds", Math.max(0, ($get(p, "maxwounds") - 1)));
        $set(p, "health", 1);
        self.say($fmt1("You're dying. You have %d turns unless something is done.", $get(p, "dying")), "bad");
      } else {
        self.die(((r >= 5) ? "dead" : "comatose"));
      }
      return null;
    },
    come_to: function () {
      const self = this;
      self.say("You come round. You don't know how long you were out.", "good");
      self.render();
      return null;
    },
    door_of: function (sid) {
      const self = this;
      let city, x, y, link, dx, dy;
      city = self.get_area(["city"]);
      for (const $606 of city.links.items()) {
        const $607 = $u($606);
        const $608 = $u($607[0]);
        x = $608[0];
        y = $608[1];
        link = $607[1];
        if ($eq(link, ["bld", sid])) {
          for (const $609 of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
            const $610 = $u($609);
            dx = $610[0];
            dy = $610[1];
            if (($T(city.inside($add(x, dx), $add(y, dy))) && $in($get($get(city.grid, $add(y, dy)), $add(x, dx)), CITY_GROUND))) {
              return [$add(x, dx), $add(y, dy)];
            }
          }
        }
      }
      return city.start;
    },
    retire: function () {
      const self = this;
      let p;
      p = self.p;
      self.say($fmt1("%s lets go of everything they're carrying, walks back to the Patience, very calmly, climbs into a cryopod and closes the lid, and does not answer when you knock.", $get(p, "name")), "bad");
      self.die("retired");
      return null;
    },
    die: function (how) {
      const self = this;
      let p, a, things, pos, crew;
      p = self.p;
      a = self.area;
      $set(p, "health", null);
      {
        const $611 = 0;
        $set(p, "dying", $611);
        $set(p, "bleed", $611);
        $set(p, "burning", $611);
        $set(p, "out", $611);
      }
      $n.append(self.crew_lost, $get(p, "name"));
      self.flags.add("crew_dead");
      self.busy = true;
      self.walking = null;
      self.sound.play("death");
      things = (($612) => {
        const $r = [];
        let k, v, _;
        for (const $613 of $612) {
          const $614 = $u($613);
          k = $614[0];
          v = $614[1];
          for (let $615 = 0, $615e = v; $615 < $615e; $615 += 1) {
            _ = $615;
            $r.push(k);
          }
        }
        return $r;
      })($get(p, "items").items());
      pos = self.drop_spot($b.tuple(self.pos));
      if ((how === "retired")) {
        if ($T(things)) {
          $set(a.items, pos, "gear");
          self.remains_add(a.key, pos, $get(p, "name"), things, "kit");
        }
      } else {
        $set(a.items, pos, "corpse");
        self.remains_add(a.key, pos, $get(p, "name"), things);
        self.say($mod($get($d(["dead", "%s is dead.", "torn apart", "%s is dead, all at once.", "comatose", "%s slips into a coma, and doesn't come back."]), how), $get(p, "name")), "bad");
      }
      crew = (($616) => {
        const $r = [];
        let c;
        for (const $617 of $616) {
          c = $617;
          if (!(!$in(c, self.crew_lost))) continue;
          $r.push(c);
        }
        return $r;
      })($get(self.world, "crew"));
      if (!$T(crew)) {
        self.busy = false;
        self.doom("crew");
        return null;
      }
      self.say("...", "info");
      self.shell.after(600, (() => self.next_crew($get(crew, 0))));
      return null;
    },
    drop_spot: function (pos) {
      const self = this;
      let a, x0, y0, d, y, x, t;
      a = self.area;
      {
        const $618 = pos;
        const $619 = $u($618);
        x0 = $619[0];
        y0 = $619[1];
      }
      for (let $620 = 0, $620e = 8; $620 < $620e; $620 += 1) {
        d = $620;
        for (let $621 = (y0 - d), $621e = ((y0 + d) + 1); $621 < $621e; $621 += 1) {
          y = $621;
          for (let $622 = (x0 - d), $622e = ((x0 + d) + 1); $622 < $622e; $622 += 1) {
            x = $622;
            if (((Math.max(Math.abs((x - x0)), Math.abs((y - y0))) !== d) || !($T(a.inside(x, y))))) {
              continue;
            }
            if (($in([x, y], a.items) || $in([x, y], a.bodies) || $in([x, y], a.links))) {
              continue;
            }
            t = $get($get(a.grid, y), x);
            if (((d === 0) || ($in(t, WALKABLE) && !(t === "stairs_up" || t === "stairs_down")))) {
              return [x, y];
            }
          }
        }
      }
      return pos;
    },
    remains_add: function (key, pos, who, things, kind = "corpse") {
      const self = this;
      let r;
      r = $d(["key", $b.list(key), "pos", $b.list(pos), "who", who, "things", things, "kind", kind]);
      $n.append(self.remains, r);
      $set(self.area.bodies, $b.tuple(pos), r);
      return null;
    },
    next_crew: function (name) {
      const self = this;
      let sex;
      sex = ($in($get($n.split(name), 0), FIRST_F) ? "F" : "M");
      if (!($T($getattr(self, "headless", false)))) {
        self.ask_crew(((w) => self.next_crew_go(name, sex, w)), "The next pod opens", name, sex);
        return null;
      }
      self.next_crew_go(name, sex, null);
      return null;
    },
    next_crew_go: function (name, sex, who) {
      const self = this;
      let lost, area, crew;
      if ((who == null)) {
        who = self.default_crew(name, sex);
      }
      if (!$eq($get(who, "name"), name)) {
        crew = $get(self.world, "crew");
        if (($in($get(who, "name"), crew) || $in($get(who, "name"), self.crew_lost))) {
          $set(who, "name", name);
        } else {
          $set(crew, $n.index(crew, name), $get(who, "name"));
        }
      }
      name = $get(who, "name");
      lost = self.crew_lost;
      self.p = self.make_crew(who);
      $set($get(self.p, "on"), "cryosick", 60);
      self.busy = false;
      self.cache = (($623) => {
        const $r = new $D();
        let k, v;
        for (const $624 of $623) {
          const $625 = $u($624);
          k = $625[0];
          v = $625[1];
          if (!(($get(k, 0) === "city"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      area = self.get_area(["bld", "patience"]);
      self.city_pos = $b.list(self.door_of("patience"));
      { const $626 = area, $627 = $b.list(self.bed_spot(area));
        self.area = $626;
        self.pos = $627;
      }
      self.say($fmt("A cryopod hisses open. %s, coming up out of the cold, with cryo-fog in the head and no idea how long it's been. The tug's computer tells you: %s. %s.", [name, self.date_text(), $n.join("; ", (($628) => {
        const $r = [];
        let n;
        for (const $629 of $628) {
          n = $629;
          $r.push($fmt1("%s is gone", n));
        }
        return $r;
      })(lost))]), "quest");
      self.layout();
      self.save();
      return null;
    },
    first_sight: function () {
      const self = this;
      let a, p, m, mon, first, fright;
      { const $630 = self.area, $631 = self.p;
        a = $630;
        p = $631;
      }
      for (const $632 of a.mobs) {
        m = $632;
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
        fright = ($in("frightened", $get(p, "conds")) && $in("hollow", mon.traits));
        if ((!$T(first) && !$T(m.boss) && !$T(fright))) {
          continue;
        }
        self.say($fmt1("You see %s!", (($T(m.boss) || $T(m.was)) ? self.the(m) : an(m.name))), "bad");
        if ($T(first)) {
          self.say((cap(mon.hint) + "."), "mad");
        }
        if (($in("deathwish", $get(p, "on")) && !($T($K(self.check, self, ["Sanity"], {quiet: true}))))) {
          self.say("You want to go for it. You want to so badly.", "mad");
        }
        if (!($T($attr(mon, "save")))) {
          continue;
        }
        if ($T(fright)) {
          if (!($T($K(self.check, self, ["Fear"], {adv: -1, label: "frightened"})))) {
            self.gain_stress(roll("1d5"), "It's one of THEM.");
          }
          continue;
        }
        if ((($get(p, "class") === "Android") && ($attr(mon, "save") === "Fear"))) {
          continue;
        }
        if (!($T($K(self.check, self, [$attr(mon, "save")], {label: "the sight of it", stress: false})))) {
          $K(self.gain_stress, self, [mon.stress], {quiet: true});
          if ($T(first)) {
            self.shell.after(1, (() => self.panic_check("a horror")));
            return null;
          }
        }
      }
      return null;
    },
    ready_fire: function () {
      const self = this;
      let p, w;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      w = $get(p, "weapon");
      if (((w === "frag grenade") || (!$in(w, WEAPONS) || !($T($get(WEAPONS, w).shots))))) {
        if (($T($get(p, "items").get("frag grenade")) && (w === "frag grenade"))) {
          self.aim = ["throw", "frag grenade"];
          self.say("Throw the grenade which way?", "info");
          return null;
        }
        self.say("You've nothing to shoot with in your hands. Walk into something to fight it, or pick a gun (Use).", "info");
        return null;
      }
      if (($get(p, "guns").get(w, 0) <= 0)) {
        self.say($fmt1("Click. The %s is empty. (R reloads.)", w), "bad");
        self.sound.play("bump");
        return null;
      }
      if (($in("slow", $get(WEAPONS, w).special) && $in("cutter", $get(p, "on")))) {
        self.say("The cutter's still charging.", "info");
        return null;
      }
      self.aim = ["fire", w];
      self.say($fmt1("Fire the %s which way? (arrow keys, or tap)", w), "info");
      return null;
    },
    aimed: function (dx, dy) {
      const self = this;
      let what;
      what = self.aim;
      self.aim = null;
      if (($get(what, 0) === "fire")) {
        self.shoot($get(what, 1), dx, dy);
      } else if (($get(what, 0) === "throw")) {
        self.throw_grenade(dx, dy);
      } else if (($get(what, 0) === "scan")) {
        self.scan_at(dx, dy);
      }
      return null;
    },
    LOW: new $S(["counter", "table", "desk", "crate", "crate_open", "pew", "bed", "tray", "medpod", "slush", "water", "sludge", "rad", "steam", "breach", "crevasse", "throat", "blood"]),
    target_in_line: function (dx, dy, reach) {
      const self = this;
      let a, x, y, path, _, mob;
      a = self.area;
      {
        const $637 = self.pos;
        const $638 = $u($637);
        x = $638[0];
        y = $638[1];
      }
      path = [];
      for (let $639 = 0, $639e = reach; $639 < $639e; $639 += 1) {
        _ = $639;
        { const $640 = $add(x, dx), $641 = $add(y, dy);
          x = $640;
          y = $641;
        }
        if ((!($T(a.inside(x, y))) || $in($get($get(a.grid, y), x), a.opaque) || (!$in($get($get(a.grid, y), x), WALKABLE) && !$in($get($get(a.grid, y), x), self.LOW)))) {
          break;
        }
        $n.append(path, [x, y]);
        mob = a.mob_at(x, y);
        if (($T(mob) && !$T(mob.ally))) {
          return [mob, path];
        }
      }
      return [null, path];
    },
    shoot: $f(function (w, dx, dy, sure = false) {
      const self = this;
      let p, info, mob, path, dist, adv, skills, dmg;
      p = self.p;
      info = $get(WEAPONS, w);
      {
        const $642 = self.target_in_line(dx, dy, info.reach);
        const $643 = $u($642);
        mob = $643[0];
        path = $643[1];
      }
      if (((mob != null) && !$T(mob.hostile) && !$T(mob.down) && !$T(sure) && !($T($getattr(self, "headless", false))))) {
        self.open_menu($fmt1("%s is a person. Shoot anyway?", mob.name), [["Shoot", (() => $K(self.shoot, self, [w, dx, dy], {sure: true}))], ["Don't", (() => null)]]);
        return null;
      }
      { const $645 = $get(p, "guns"), $646 = w; $set($645, $646, ($get($645, $646) - 1)); }
      if ($in("slow", info.special)) {
        $set($get(p, "on"), "cutter", 2);
      }
      self.fly(path, ($in("fire", info.special) ? "flame" : "bolt"));
      self.sound.play(($in("fire", info.special) ? "fire" : "shot"));
      self.alert(14);
      if ($in("flare", info.special)) {
        $set($get(p, "on"), "flare", 20);
      }
      if ((mob == null)) {
        self.say($fmt1("You fire the %s into the dark. Nothing.", w), "info");
        self.end_turn();
        return null;
      }
      if ((!$T(mob.hostile) && !$T(mob.down))) {
        self.shoot_person(mob);
      }
      dist = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      adv = (($in("close-", info.special) && (dist <= CLOSE)) ? -1 : 0);
      skills = (!$in(info.ammo, ["fuel canister", "nail cartridge", "battery", "foam cartridge"]) ? ["Firearms", "Military Training"] : ["Firearms", "Industrial Equipment", "Military Training"]);
      if (!($T($K(self.check, self, ["Combat", skills], {adv: adv, label: ("firing the " + w)})))) {
        self.say($fmt1("You miss %s.", self.the(mob)), "info");
        self.end_turn();
        return null;
      }
      dmg = roll((($in("far", info.special) && (dist > CLOSE)) ? "1d10" : info.dmg));
      if ($in("rage", $get(p, "on"))) {
        dmg = $max2(dmg, roll(info.dmg));
      }
      self.hit_mob(mob, dmg, info, $fmt("The %s %s %s", [w, ($in("fire", info.special) ? "scorches" : "hits"), self.the(mob)]));
      self.end_turn();
      return null;
    }, ["w", "dx", "dy", "sure"]),
    shoot_person: function (mob) {
      const self = this;
      self.say($fmt1("You open fire on %s.", mob.name), "bad");
      if ($T(mob.mimic)) {
        self.unmask(mob);
      } else {
        self.turn_on(mob);
      }
      return true;
    },
    turn_on: function (mob) {
      const self = this;
      mob.hostile = true;
      mob.kind = "deserter";
      {
        const $648 = $get(MONSTERS, "deserter").health;
        mob.health = $648;
        mob.maxhealth = $648;
      }
      mob.was = null;
      mob.flee = 6;
      self.flags.add("murderer");
      self.gain_stress(2, "What are you DOING?");
      return null;
    },
    throw_grenade: function (dx, dy) {
      const self = this;
      let p, mob, path, spot, info, m;
      p = self.p;
      {
        const $649 = self.target_in_line(dx, dy, (CLOSE + 2));
        const $650 = $u($649);
        mob = $650[0];
        path = $650[1];
      }
      { const $651 = $get(p, "items"), $652 = "frag grenade"; $set($651, $652, ($get($651, $652) - 1)); }
      if (!($T($get($get(p, "items"), "frag grenade")))) {
        $del($get(p, "items"), "frag grenade");
        $set(p, "weapon", (($653) => {
          let w;
          for (const $654 of $653) {
            w = $654;
            if (!(($T($get(p, "items").get(w)) && (w !== "frag grenade")))) continue;
            return w;
          }
          return "fists";
        })(WEAPONS));
      }
      spot = ($T(mob) ? [mob.x, mob.y] : ($T(path) ? $get(path, -1) : $b.tuple(self.pos)));
      self.fly(path, "bolt");
      self.sound.play("fire");
      self.alert(20);
      self.say("You throw the grenade. BOOM.", "bad");
      info = $get(WEAPONS, "frag grenade");
      for (const $655 of $b.list(self.area.mobs)) {
        m = $655;
        if ((($b.abs($sub(m.x, $get(spot, 0))) + $b.abs($sub(m.y, $get(spot, 1)))) <= 1)) {
          self.hit_mob(m, roll(info.dmg), info, $fmt1("The blast catches %s", self.the(m)));
        }
      }
      if ((($b.abs($sub($get(self.pos, 0), $get(spot, 0))) + $b.abs($sub($get(self.pos, 1), $get(spot, 1)))) <= 1)) {
        self.hurt(roll(info.dmg), "Fire", "You're too close to the blast");
      }
      self.end_turn();
      return null;
    },
    reload: function () {
      const self = this;
      let p, w, ammo;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      w = $get(p, "weapon");
      if ((!$in(w, WEAPONS) || !($T($get(WEAPONS, w).shots)))) {
        self.say("There's nothing to reload.", "info");
        return null;
      }
      ammo = $get(WEAPONS, w).ammo;
      if ($ge($get(p, "guns").get(w, 0), $get(WEAPONS, w).shots)) {
        self.say($fmt1("The %s is full.", w), "info");
        return null;
      }
      if (!($T($get(p, "items").get(ammo)))) {
        self.say($fmt1("You've no %s left.", ammo), "bad");
        return null;
      }
      { const $656 = $get(p, "items"), $657 = ammo; $set($656, $657, ($get($656, $657) - 1)); }
      if (!($T($get($get(p, "items"), ammo)))) {
        $del($get(p, "items"), ammo);
      }
      $set($get(p, "guns"), w, $get(WEAPONS, w).shots);
      self.say($fmt("You reload the %s. (%d)", [w, $get($get(p, "guns"), w)]), "info");
      self.sound.play("bump");
      self.end_turn();
      return null;
    },
    give_item: function (n, k = 1) {
      const self = this;
      let p;
      p = self.p;
      if ($in(n, EVIDENCE)) {
        self.got_evidence(n);
        return null;
      }
      $set($get(p, "items"), n, $add($get(p, "items").get(n, 0), k));
      if (($in(n, WEAPONS) && $T($get(WEAPONS, n).shots) && !$in(n, $get(p, "guns")))) {
        $set($get(p, "guns"), n, $get(WEAPONS, n).shots);
      }
      if (($in(n, WEAPONS) && ($get(p, "weapon") === "fists") && (n !== "frag grenade"))) {
        $set(p, "weapon", n);
      }
      self.flags.add(("got:" + n));
      return null;
    },
    take_item: function (n, k = 1) {
      const self = this;
      let p;
      p = self.p;
      $set($get(p, "items"), n, $sub($get(p, "items").get(n, 0), k));
      if (($get($get(p, "items"), n) <= 0)) {
        $del($get(p, "items"), n);
        if ($eq($get(p, "weapon"), n)) {
          $set(p, "weapon", "fists");
        }
      }
      return null;
    },
    got_evidence: function (key) {
      const self = this;
      if ($in(key, self.evidence)) {
        return null;
      }
      $n.append(self.evidence, key);
      self.flags.add(("evidence:" + key));
      self.say($fmt("EVIDENCE: %s. (%d pieces now; the journal lists them.)", [cap(fill($get(EVIDENCE, key), self.world)), $b.len(self.evidence)]), "quest");
      self.sound.play("quest");
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, on_throat, n, w, arm, label;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      on_throat = $in($b.tuple(self.pos), $getattr(self.area, "throat", []));
      if (($T(on_throat) && $T($get(p, "items").get("the tooth")))) {
        $n.append(items, ["Put the Tooth back", $attr(self, "return_tooth")]);
      }
      if (($T(on_throat) && $T($get(p, "items").get("mining charges")) && !$in("charges_set", self.flags))) {
        $n.append(items, ["Set the mining charges here (Explosives)", $attr(self, "set_charges")]);
      }
      if (($in("charges_set", self.flags) && !$in("sealed", self.flags))) {
        $n.append(items, ["Detonate the charges", $attr(self, "detonate")]);
      }
      if (($T($get(p, "bleed")) && !($T($get(p, "items").get("first aid kit"))))) {
        $n.append(items, ["Bind the wound with what you've got (Intellect, Field Medicine)", $attr(self, "bind_wound")]);
      }
      for (const $658 of ["first aid kit", "stimpak", "automed", "sedatives", "radiation pills", "medscanner", "bioscanner", "infrared goggles", "patch kit", "oxygen tank", "chemlights", "mre", "whiskey", "cigarettes", "frag grenade"]) {
        n = $658;
        if ($T($get(p, "items").get(n))) {
          label = $get($n.split($get($get(ITEMS, n), 0), ":"), 0);
          if ((n === "infrared goggles")) {
            label = (($T($get(p, "goggles")) ? "Take off" : "Put on") + " the infrared goggles");
          } else if (($get($get(p, "items"), n) > 1)) {
            label = $iadd(label, $fmt1(" (%d)", $get($get(p, "items"), n)));
          }
          $n.append(items, [cap(label), (($n) => ((n = $n) => self.use(n)))(n)]);
        }
      }
      for (const $659 of WEAPONS) {
        w = $659;
        if (($T($get(p, "items").get(w)) && !$eq(w, $get(p, "weapon")))) {
          $n.append(items, [$fmt1("Ready the %s", w), (($w) => ((w = $w) => self.wield(w)))(w)]);
        }
      }
      for (const $660 of ARMOUR) {
        arm = $660;
        if ($T($get(p, "items").get(arm))) {
          $n.append(items, [$fmt1("Change into the %s", arm), (($arm) => ((arm = $arm) => self.wear(arm)))(arm)]);
        }
      }
      if (!$T(items)) {
        self.say("You've nothing to use. The Commissary sells things. The dead carry things.", "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    bind_wound: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T($K(self.check, self, ["Intellect", ["Field Medicine", "Surgery", "Military Training"]], {adv: -1, label: "binding the wound"}))) {
        $set(p, "bleed", Math.max(0, ($get(p, "bleed") - 2)));
        self.say($fmt1("You tear a sleeve into strips and pull them tight. %s", (!($T($get(p, "bleed"))) ? "The bleeding stops." : "It slows.")), "good");
      } else {
        self.say("Your hands are slick and shaking. It won't hold.", "bad");
      }
      self.end_turn();
      return null;
    },
    wield: function (w) {
      const self = this;
      $set(self.p, "weapon", w);
      self.say($fmt1("You ready the %s.", w), "info");
      self.render_chrome();
      return null;
    },
    wear: function (arm) {
      const self = this;
      let p, old;
      p = self.p;
      old = $get(p, "armour");
      self.take_item(arm);
      if (($T($get(p, "ap")) || (old === "crew attire" || old === "lab coat" || old === "scrubs"))) {
        $set($get(p, "items"), old, ($get(p, "items").get(old, 0) + 1));
      }
      $set(p, "armour", arm);
      $set(p, "ap", $get(ARMOUR, arm).ap);
      $set(p, "air", $get(ARMOUR, arm).air);
      $set(p, "punctured", false);
      self.say($fmt("You change into the %s. (AP %d)", [arm, $get(p, "ap")]), "info");
      $K(self.pass_time, self, [10], {quiet: true});
      self.render();
      return null;
    },
    use: function (n) {
      const self = this;
      let p, gain, text;
      p = self.p;
      if ((n === "first aid kit")) {
        if ((!($T($get(p, "bleed"))) && !($T($get(p, "dying"))) && $ge($get(p, "health"), $get(p, "maxhp")))) {
          self.say("You're not hurt. Not where a bandage helps.", "info");
          return null;
        }
        self.take_item(n);
        $set(p, "bleed", 0);
        gain = $min2($sub($get(p, "maxhp"), $get(p, "health")), roll("1d5"));
        { const $663 = p, $664 = "health"; $set($663, $664, $iadd($get($663, $664), gain)); }
        text = "You tape gauze over the worst of it.";
        if ($T($get(p, "dying"))) {
          if ($T($K(self.check, self, ["Intellect", ["Field Medicine", "Surgery", "Pathology"]], {adv: 1, label: "saving your own life"}))) {
            $set(p, "dying", 0);
            text = $iadd(text, " You've stopped yourself dying. For now.");
          } else {
            text = $iadd(text, " It isn't enough.");
          }
        }
        self.say($add(text, $fmt1(" (+%d Health, bleeding stopped)", gain)), "good");
      } else if ((n === "stimpak")) {
        self.take_item(n);
        $set(p, "stims", $add((($666) => {
          const $r = [];
          let t;
          for (const $667 of $666) {
            t = $667;
            if (!((t > (self.turn - DAY)))) continue;
            $r.push(t);
          }
          return $r;
        })($get(p, "stims")), [self.turn]));
        gain = $min2($sub($get(p, "maxhp"), $get(p, "health")), roll("1d10"));
        { const $668 = p, $669 = "health"; $set($668, $669, $iadd($get($668, $669), gain)); }
        self.lose_stress(1);
        $set($get(p, "on"), "stim", 10);
        $n.pop($get(p, "on"), "cryosick", null);
        $set(p, "dying", 0);
        self.say($fmt1("The stimpak hits like a train. (+%d Health, -1 Stress)", gain), "good");
        if ((($b.len($get(p, "stims")) > 1) && (random.randint(1, 10) < $b.len($get(p, "stims"))))) {
          self.say("Your heart stutters. Too many.", "bad");
          self.death_save();
        }
      } else if ((n === "automed")) {
        self.take_item(n);
        $set($get(p, "on"), "automed", DAY);
        self.say("You swallow the nanopills. They'll help, next time you rest.", "good");
      } else if ((n === "sedatives")) {
        self.take_item(n);
        self.lose_stress(roll("1d5"));
        $set($get(p, "on"), "sedated", 60);
        self.say("The world goes soft at the edges.", "good");
      } else if ((n === "radiation pills")) {
        self.take_item(n);
        $set($get(p, "on"), "radpills", 120);
        $K(self.hurt, self, [roll("1d5"), "Blunt Force", "The pills burn going down"], {raw: true});
      } else if ((n === "medscanner")) {
        self.aim = ["scan"];
        self.say("Scan who? (a direction)", "info");
        return null;
      } else if ((n === "bioscanner")) {
        self.bioscan();
        return null;
      } else if ((n === "infrared goggles")) {
        $set(p, "goggles", !($T($get(p, "goggles"))));
        self.say($fmt("You %s the goggles.%s", [($T($get(p, "goggles")) ? "put on" : "take off"), ($T($get(p, "goggles")) ? " The world goes to heat: the warm glow orange, the dead and the hollow stay cold." : "")]), "info");
        self.render();
        return null;
      } else if ((n === "patch kit")) {
        if ((!($T($get(p, "punctured"))) && $T($get(p, "ap")))) {
          self.say("Your suit doesn't need patching.", "info");
          return null;
        }
        self.take_item(n);
        $set(p, "punctured", false);
        $n.pop(p, "decomp", null);
        if (!($T($get(p, "ap")))) {
          $set(p, "ap", 1);
        }
        self.say($fmt1("You slap the patch over the tear and seal it. (AP %d)", $get(p, "ap")), "good");
      } else if ((n === "oxygen tank")) {
        if ((!($T($get(ARMOUR, $get(p, "armour")).air)) || !($T($get(p, "ap"))))) {
          self.say("You'd need a sealed suit to plug it into.", "info");
          return null;
        }
        self.take_item(n);
        { const $671 = p, $672 = "air"; $set($671, $672, ($get($671, $672) + 60)); }
        self.say("You clip the tank on. (+60 minutes of air)", "good");
      } else if ((n === "chemlights")) {
        self.take_item(n);
        $set($get(p, "on"), "chem", 60);
        self.say("You crack a chemlight. A sick green glow.", "info");
      } else if ((n === "mre")) {
        self.take_item(n);
        gain = $min2($sub($get(p, "maxhp"), $get(p, "health")), 2);
        { const $673 = p, $674 = "health"; $set($673, $674, $iadd($get($673, $674), gain)); }
        self.say($fmt1("Reconstituted beef. Probably beef. (+%d Health)", gain), "good");
        $K(self.pass_time, self, [10], {quiet: true});
      } else if ((n === "whiskey")) {
        self.take_item(n);
        self.lose_stress(1);
        $set(p, "rest_adv", 1);
        self.say("It burns all the way down. Good. (-1 Stress)", "good");
      } else if ((n === "cigarettes")) {
        self.take_item(n);
        $set(p, "rest_adv", 1);
        self.say("You smoke one, hands cupped, like it's a campfire.", "info");
      } else if ((n === "frag grenade")) {
        self.aim = ["throw", n];
        self.say("Throw the grenade which way?", "info");
        return null;
      }
      self.end_turn();
      return null;
    },
    scan_at: function (dx, dy) {
      const self = this;
      let a, x, y, mob;
      a = self.area;
      { const $676 = $add($get(self.pos, 0), dx), $677 = $add($get(self.pos, 1), dy);
        x = $676;
        y = $677;
      }
      mob = ($T(a.inside(x, y)) ? a.mob_at(x, y) : null);
      if (!$T(mob)) {
        self.say("The medscanner reads the empty air.", "info");
        return null;
      }
      if (($T(mob.mimic) || ($T(mob.kind) && $in("hollow", $get(MONSTERS, mob.kind).traits)))) {
        self.say($fmt1("The medscanner chirps, and chirps again, and shows you a flat line. No heartbeat. Core temperature four degrees. Whatever %s is, it isn't alive.", (!$T(mob.kind) ? mob.name : self.the(mob))), "bad");
        if ($T(mob.mimic)) {
          self.flags.add("scanned");
          $K(self.gain_stress, self, [2], {quiet: true});
        }
      } else {
        self.say($fmt1("Heartbeat, too fast. Temperature normal. %s is alive, and frightened.", ($T(mob.role) ? mob.name : cap(self.the(mob)))), "good");
      }
      self.end_turn();
      return null;
    },
    bioscan: function () {
      const self = this;
      let a, living, cold;
      a = self.area;
      living = (($679) => {
        const $r = [];
        let m;
        for (const $680 of $679) {
          m = $680;
          if (!((!$T(m.mimic) && !(($T(m.kind) && $in("cold", $get(MONSTERS, m.kind).traits))) && !$in(m.kind, ["drone"])))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      cold = (($681) => {
        const $r = [];
        let m;
        for (const $682 of $681) {
          m = $682;
          if (!(($T(m.mimic) || ($T(m.kind) && $in("cold", $get(MONSTERS, m.kind).traits))))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      self.say($fmt("The bioscanner counts %d life sign%s here.%s", [$b.len(living), (($b.len(living) === 1) ? "" : "s"), ($T(cold) ? " It doesn't count everything that moves." : "")]), "info");
      if (((($683) => {
        let m;
        for (const $684 of $683) {
          m = $684;
          if ($T(m.mimic)) return true;
        }
        return false;
      })(a.mobs) && !$in("bio_mimic", self.flags))) {
        self.flags.add("bio_mimic");
        self.flags.add("scanned_bio");
        self.say("You count the people in the room with your eyes. One more than the scanner.", "bad");
      }
      self.end_turn();
      return null;
    },
    you_tile: function () {
      const self = this;
      let p, cls, suit, t;
      p = self.p;
      cls = $n.lower($get(p, "class"));
      suit = $and($get(p, "ap"), () => $get(ARMOUR, $get(p, "armour")).air);
      t = $fmt("you_%s_%s", [cls, ($T(suit) ? "S" : $get(p, "sex"))]);
      return ($T($get(p, "goggles")) ? ("warm_" + t) : t);
    },
    return_tooth: function () {
      const self = this;
      self.take_item("the tooth");
      self.flags.add("tooth_home");
      self.learn("tooth_home");
      self.say("You lay the Tooth in the ribbed wet floor of the throat, where a socket is waiting for it. It slides in. The Psalm stops, all at once, the way a held breath stops. In the silence you can hear your own heart. Then, very far down, something sighs.", "quest");
      self.sound.play("quest");
      self.lose_stress(2);
      self.end_turn();
      return null;
    },
    set_charges: function () {
      const self = this;
      self.say("You pack the charges into the ribs of the throat, run the wire, and arm the detonator.", "info");
      $K(self.pass_time, self, [20], {quiet: true});
      if ($T($K(self.check, self, ["Intellect", ["Explosives", "Asteroid Mining", "Engineering"]], {label: "setting the charges"}))) {
        self.take_item("mining charges");
        self.flags.add("charges_set");
        self.learn("charges_set");
        self.say("Set. Get out of the Dig, and blow them from above (Use).", "good");
      } else {
        self.say("Your hands won't do it right. You'll have to try again.", "bad");
      }
      self.end_turn();
      return null;
    },
    detonate: function () {
      const self = this;
      if (((self.area.kind === "dungeon") && (self.area.lead === "dig"))) {
        self.say("Not from down here. You'd be buried with it.", "bad");
        return null;
      }
      self.flags.add("sealed");
      self.learn("sealed");
      self.say("You press the button. A second, two, and then the whole station shudders, and a sound comes up through the deck plates like the ice clearing its throat. Then silence. The Reliquary is under four kilometres of ice again.", "quest");
      self.sound.play("fire");
      self.cache = (($687) => {
        const $r = new $D();
        let k, v;
        for (const $688 of $687) {
          const $689 = $u($688);
          k = $689[0];
          v = $689[1];
          if (!((($get(k, 0) !== "dun") || ($get(k, 1) !== "dig")))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      if ($in("tooth_home", self.flags)) {
        self.say("And the humming in the walls, that you'd stopped hearing because it never stopped, stops.", "quest");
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
        const $690 = self.pos;
        const $691 = $u($690);
        px = $691[0];
        py = $691[1];
      }
      near = (($692) => {
        const $r = [];
        let x, y;
        for (const $693 of $692) {
          const $694 = $u($693);
          x = $694[0];
          y = $694[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.hidden);
      traps = (($695) => {
        const $r = [];
        let x, y;
        for (const $696 of $695) {
          const $697 = $u($696);
          x = $697[0];
          y = $697[1];
          if (!((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 3))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(a.traps);
      self.say("You search carefully.", "info");
      if (!($T($K(self.check, self, ["Intellect"], {label: "searching", stress: false})))) {
        self.say("You find nothing.", "info");
      } else {
        for (const $699 of near) {
          pos = $699;
          $set(a.items, pos, $n.pop(a.hidden, pos));
        }
        for (const $700 of traps) {
          pos = $700;
          a.traps.discard(pos);
          $set(a.items, pos, "trap");
        }
        if ($T(near)) {
          self.say("You find something.", "gold");
        } else if ($T(traps)) {
          self.say("You find a live cable, sparking, right where you'd have stepped.", "gold");
        } else {
          self.say("There's nothing here to find.", "info");
        }
      }
      $K(self.pass_time, self, [4], {quiet: true});
      self.end_turn();
      return null;
    },
    step_on: function (x, y) {
      const self = this;
      let a, p, thing, body, t, n, guns, ammo, what, kit;
      { const $702 = self.area, $703 = self.p;
        a = $702;
        p = $703;
      }
      thing = a.items.get([x, y]);
      if ((!$T(thing) || (thing === "trap"))) {
        return false;
      }
      if ((thing === "corpse")) {
        self.loot_body(x, y);
        return false;
      }
      $del(a.items, [x, y]);
      if ((thing === "evidence")) {
        body = $n.pop(a.bodies, [x, y], $d(["things", []]));
        for (const $704 of $get(body, "things")) {
          t = $704;
          self.give_item(t);
        }
      } else if ((thing === "note")) {
        self.say($getattr(a, "note", "A scrap of paper. Illegible."), "talk");
        self.hear($getattr(a, "note", ""));
      } else if ((thing === "coins")) {
        n = $mul(roll("1d10"), 20);
        { const $705 = p, $706 = "credits"; $set($705, $706, $iadd($get($705, $706), n)); }
        self.say($fmt1("A Company scrip card with %d credits on it.", n), "gold");
        self.sound.play("gold");
      } else if ((thing === "ammo")) {
        guns = (($707) => {
          const $r = [];
          let w;
          for (const $708 of $707) {
            w = $708;
            if (!($T($get(WEAPONS, w).ammo))) continue;
            $r.push(w);
          }
          return $r;
        })($get(p, "guns"));
        ammo = (($T(guns) && (random.random() < 0.7)) ? $get(WEAPONS, random.choice(guns)).ammo : random.choice($b.list(AMMO)));
        self.give_item(ammo);
        self.say($fmt1("You find %s.", ammo), "gold");
        self.sound.play("gold");
      } else if ((thing === "medkit")) {
        what = random.choice(["first aid kit", "first aid kit", "stimpak", "sedatives", "chemlights", "radiation pills"]);
        self.give_item(what);
        self.say($fmt1("You find %s.", $get($n.split($get($get(ITEMS, what), 0), ":"), 0)), "gold");
        self.sound.play("gold");
      } else if ((thing === "tooth")) {
        self.give_item("the tooth");
        self.learn("got_tooth");
      } else if ((thing === "gear")) {
        kit = a.bodies.get([x, y]);
        if (($T(kit) && (kit.get("kind") === "kit"))) {
          $del(a.bodies, [x, y]);
          $n.remove(self.remains, kit);
          for (const $709 of $get(kit, "things")) {
            t = $709;
            self.give_item(t);
          }
          self.say($fmt("%s's kit, where they dropped it: %s.", [$get(kit, "who"), $n.join(", ", (($710) => {
            const $r = [];
            let t;
            for (const $711 of $710) {
              t = $711;
              $r.push($add(t, (($n.count($get(kit, "things"), t) > 1) ? $fmt1(" x%d", $n.count($get(kit, "things"), t)) : "")));
            }
            return $r;
          })($b.dict_fromkeys($get(kit, "things"))))]), "gold");
          self.sound.play("gold");
          if ($in("mining charges", $get(kit, "things"))) {
            self.flags.add("charges");
          }
        } else if ($eq($getattr(a, "charges", null), [x, y])) {
          self.give_item("mining charges");
          self.flags.add("charges");
          self.learn("charges");
          self.say("Mining charges, and a detonator. Enough to bring down a tunnel. Enough to bring down a Dig.", "quest");
        }
      }
      return false;
    },
    loot_body: function (x, y) {
      const self = this;
      let a, body, things, t;
      a = self.area;
      body = a.bodies.get([x, y]);
      if (!$T(body)) {
        self.say("A body. Nobody you knew. You don't look too long.", "info");
        return null;
      }
      if (!$in($fmt("body:%s:%d:%d", [a.key, x, y]), self.flags)) {
        self.flags.add($fmt("body:%s:%d:%d", [a.key, x, y]));
        self.gain_stress((!($T($get(body, "who"))) ? 0 : 1), ($T($get(body, "who")) ? $fmt1("%s. What's left of them.", cap($get(body, "who"))) : null));
      }
      if (!($T($get(body, "things")))) {
        if ($T($get(body, "who"))) {
          self.say($fmt1("%s. There's nothing on them you'd want.", cap($get(body, "who"))), "info");
        }
        return null;
      }
      things = $b.list($get(body, "things"));
      $set(body, "things", []);
      for (const $712 of things) {
        t = $712;
        self.give_item(t);
      }
      self.say($fmt1("On the body: %s.", $n.join(", ", (($713) => {
        const $r = [];
        let t;
        for (const $714 of $713) {
          t = $714;
          $r.push(($in(t, EVIDENCE) ? fill($get(EVIDENCE, t), self.world) : t));
        }
        return $r;
      })(things))), "gold");
      self.sound.play("gold");
      if ($in("survey", things)) {
        self.say("The foreman's recorder. His voice, tinny: 'Survey day forty. We told them it wasn't natural. The Director's reply came back in four minutes: continue, Directive 9. Recover sample. Personnel are secondary.' Then a lot of breathing. Then humming.", "talk");
      }
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, site, crew;
      a = self.area;
      site = $or(a.site, () => "");
      if ((t === "terminal")) {
        self.terminal(site, x, y);
      } else if (((t === "desk") && (site === "ops"))) {
        self.director_terminal();
      } else if ((t === "safe")) {
        self.safe();
      } else if ((t === "bed")) {
        self.bed_menu();
      } else if ((t === "medpod")) {
        self.medpod();
      } else if ((t === "cryopod")) {
        crew = (($715) => {
          const $r = [];
          let c;
          for (const $716 of $715) {
            c = $716;
            if (!((!$in(c, self.crew_lost) && !$eq(c, $get(self.p, "name"))))) continue;
            $r.push(c);
          }
          return $r;
        })($get(self.world, "crew"));
        self.say($fmt1("A cryopod, frosted over. %s", ($T(crew) ? $fmt1("%s is under, still and grey-lipped and alive.", $get(crew, 0)) : "Empty now.")), "info");
      } else if ((t === "morgue")) {
        self.say("Eleven drawers, all pulled open, all empty. The steel inside them is scratched. From the inside.", "info");
        if (!$in("morgue", self.flags)) {
          self.flags.add("morgue");
          $K(self.gain_stress, self, [1], {quiet: true});
        }
      } else if ((t === "altar")) {
        self.pray();
      } else if (((t === "crate") && $in([x, y], a.loot))) {
        self.open_loot(x, y);
      } else if ((t === "locker")) {
        self.locker(x, y);
      } else if ((t === "scrubber")) {
        self.scrubber(x, y);
      } else if ((t === "scrubber_ok")) {
        self.say("The scrubber bank, humming the ordinary hum of machinery. The new filter's light is green.", "good");
      } else if ((t === "vesper")) {
        self.vesper();
      } else if ((t === "gate")) {
        self.gate(x, y);
      } else if ((t === "console")) {
        self.ring_console();
      } else if ((t === "placard")) {
        self.say("STATION DIRECTORY. North: Ops, Infirmary, Security, Chapel, Dorms. Middle: Docking, Galley, Sump, Commissary, Hydroponics. South: Engineering, Blasting Store, Dig Head, Sector 7 (crossed out), Reclamation. Someone has scratched 4190 into the plastic.", "info");
      } else if ((t === "viewport" || t === "window")) {
        self.say($fmt1("Out there: the ice, white and flat to the edge of the world, and Megaera filling half the sky, banded and brown and huge.%s", ((self.turn >= (DUE - (6 * 60))) ? " A new star is moving against the others: the Due Diligence." : "")), "info");
      } else if ((t === "pipes")) {
        self.say("Pipes. If you put your hand on them, they hum. If you put your ear to them, they hum a tune.", "info");
      } else if ((t === "foam")) {
        self.say("Quarantine foam, gone hard and yellow. Behind it is Sector 7. Something behind it knocks, three times, when you touch it.", "info");
      } else if ((t === "taps")) {
        self.say("The beer taps. One of them still works.", "info");
      } else if ((t === "stove")) {
        self.say("The galley stove, still warm.", "info");
      } else if ((t === "tray")) {
        self.say("Hydroponic trays: lettuce, beans, and a lot of something pale that might be mould.", "info");
      } else if ((t === "rack")) {
        self.say("The armory rack, chained and padlocked. The deputy has the key.", "info");
      } else if ((t === "pew")) {
        self.say("A pew. Someone has scratched names into the back of it. Some of them are crossed out.", "info");
      } else if ((t === "shelf")) {
        self.say($fmt1("Shelves. %s", $d(["commissary", "Company-brand everything, at Company prices.", "infirmary", "Bandages, saline, sedatives, everything labelled in the doctor's tiny writing.", "engineering", "Spare parts for machines that aren't running any more."]).get(site, "Stores.")), "info");
      } else {
        self.bump();
      }
      return null;
    },
    open_loot: function (x, y) {
      const self = this;
      let a, r, kind, spots, m;
      a = self.area;
      a.loot.discard([x, y]);
      $set($get(a.grid, y), x, "crate_open");
      self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(a.key, 1), $get(a.key, 2), x, y]));
      self.say("You prise the crate open.", "info");
      r = random.random();
      if ((r < 0.15)) {
        kind = random.choice($get(LEADS, a.lead).monsters);
        if (!$in("still", $get(MONSTERS, kind).traits)) {
          self.say("Something was curled up in there.", "bad");
          spots = (($718) => {
            const $r = [];
            let dx, dy;
            for (const $719 of $718) {
              const $720 = $u($719);
              dx = $720[0];
              dy = $720[1];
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
        }
      } else if ((r < 0.85)) {
        { const $721 = random.choice(["coins", "medkit", "ammo", "ammo"]);
          $set(a.items, $b.tuple(self.pos), $721);
        }
        self.step_on(...self.pos);
      } else {
        self.say("Ice core samples, labelled and frozen. Nothing useful.", "info");
      }
      self.end_turn();
      return null;
    },
    locker: function (x, y) {
      const self = this;
      let a, key, rng, found, f;
      a = self.area;
      key = $fmt("locker:%s:%d:%d", [a.key, x, y]);
      if ($in(key, self.flags)) {
        self.say("A locker, already emptied.", "info");
        return null;
      }
      self.flags.add(key);
      rng = random.Random($fmt("%s:%s", [$get(self.world, "seed"), key]));
      found = rng.choice([["flashlight"], ["mre"], ["chemlights"], ["cigarettes"], ["patch kit"], ["first aid kit"], [], ["oxygen tank"], ["whiskey"]]);
      if ((a.site === "patience")) {
        found = ["patch kit", "mre", "first aid kit", "oxygen tank"];
      }
      if (!$T(found)) {
        self.say("A locker: a coat, a photo of someone's kids, a pair of boots. You leave them.", "info");
        return null;
      }
      for (const $722 of found) {
        f = $722;
        self.give_item(f);
      }
      self.say($fmt1("In the locker: %s.", $n.join(", ", found)), "gold");
      self.sound.play("gold");
      return null;
    },
    gate: function (x, y) {
      const self = this;
      let p, opts;
      p = self.p;
      opts = [];
      if (($T($get(p, "items").get("hand welder")) || $T($get(p, "items").get("laser cutter")))) {
        $n.append(opts, ["Cut through it (a few minutes)", (() => self.try_gate(x, y, "cut"))]);
      }
      opts = $iadd(opts, [[$fmt1("Force it (Strength%s)", ($T($get(p, "items").get("crowbar")) ? ", [+] crowbar" : "")), (() => self.try_gate(x, y, "force"))], ["Override the lock (Intellect, Computers or Hacking)", (() => self.try_gate(x, y, "hack"))], ["Leave it", (() => null)]]);
      self.open_menu("A blast door, sealed. Beyond it: the deepest part of this place.", opts);
      return null;
    },
    try_gate: function (x, y, how) {
      const self = this;
      let a, p, ok;
      { const $723 = self.area, $724 = self.p;
        a = $723;
        p = $724;
      }
      if ((how === "cut")) {
        $K(self.pass_time, self, [10], {quiet: true});
        ok = true;
      } else if ((how === "force")) {
        ok = $K(self.check, self, ["Strength", ["Industrial Equipment", "Athletics"]], {adv: ($T($get(p, "items").get("crowbar")) ? 1 : 0), label: "forcing the door"});
        if (!$T(ok)) {
          self.alert(14);
        }
      } else {
        ok = $K(self.check, self, ["Intellect", ["Hacking", "Computers"]], {adv: (($T($get(p, "items").get("lockpick set")) || $T($get(p, "items").get("portable terminal"))) ? 1 : 0), label: "the lock"});
      }
      if ($T(ok)) {
        $set($get(a.grid, y), x, "dfloor");
        self.say("The door grinds open.", "good");
        self.sound.play("door");
      } else {
        self.say("It holds.", "info");
      }
      self.end_turn();
      return null;
    },
    blasting_door: function () {
      const self = this;
      let p, opts;
      p = self.p;
      opts = [];
      if ($T($get(p, "items").get("blasting key"))) {
        $n.append(opts, ["Use the blasting key", (() => self.open_blasting("The key turns. The door unlocks with a heavy clunk."))]);
      }
      if (($T($get(p, "items").get("hand welder")) || $T($get(p, "items").get("laser cutter")))) {
        $n.append(opts, ["Cut the lock out", (() => self.open_blasting("Ten minutes of sparks and stink, and the lock falls out.", 10))]);
      }
      opts = $iadd(opts, [["Crack the keypad (Intellect, Hacking)", (() => self.hack_blasting())], ["Leave it", (() => null)]]);
      self.open_menu("The Blasting Store: a heavy door, a keypad, a sign with a skull on it. Locked.", opts);
      return null;
    },
    open_blasting: function (text, minutes = 0) {
      const self = this;
      if ($T(minutes)) {
        $K(self.pass_time, self, [minutes], {quiet: true});
      }
      self.flags.add("open:blasting");
      self.say(text, "good");
      self.enter_link(["bld", "blasting"], 0, 0);
      return null;
    },
    hack_blasting: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T($K(self.check, self, ["Intellect", ["Hacking"]], {adv: (($T($get(p, "items").get("portable terminal")) || $T($get(p, "items").get("lockpick set"))) ? 1 : 0), mod: (!($T($get(p, "skills").get("Hacking"))) ? -10 : 0), label: "the keypad"}))) {
        self.open_blasting("The keypad blinks green.");
      } else {
        self.say("The keypad blinks red, and locks you out for a while.", "bad");
        $K(self.pass_time, self, [10], {quiet: true});
        self.render();
      }
      return null;
    },
    terminal: function (site, x, y) {
      const self = this;
      let a;
      a = self.area;
      if (((site === "patience") && $eq([x, y], $getattr(a, "helm", null)))) {
        self.helm();
      } else if ((site === "ops")) {
        self.array();
      } else if ((site === "infirmary")) {
        self.doc_terminal();
      } else if ((site === "security")) {
        self.say("Security log, last entry, Chief Marsh: 'Going in after them. Seal it behind me. That's an order, deputy. Seal it and don't open it for anything that sounds like me.'", "talk");
      } else if ((site === "engineering")) {
        self.say($fmt1("ENVIRONMENTAL: CO2 scrubbers at %s. Reactor stable. VESPER: QUARANTINE ORDER 9 IN EFFECT. ALL CLAMPS ENGAGED.", ($in("scrubbed", self.flags) ? "100%" : ($in("airbad", self.flags) ? "19%" : "31%"))), "talk");
      } else if ((site === "dighead")) {
        self.say("DIG STATUS: shaft depth 4,190 m. Lift: operational. Personnel below: 0. Personnel below: 0. Personnel below: 34. Personnel below: 0.", "talk");
        ;(!$in("dig_term", self.flags) ? $K(self.gain_stress, self, [1], {quiet: true}) : null);
        self.flags.add("dig_term");
      } else if ((site === "dock")) {
        self.say("DOCKING: Port clamp: Patience, ENGAGED. Starboard umbilical: Magdalene, ENGAGED, hull breached, no atmosphere. Release requires Director override or VESPER authority.", "talk");
        self.learn("clamps");
      } else {
        self.say("A terminal, locked to someone else's login.", "info");
      }
      return null;
    },
    director_terminal: function () {
      const self = this;
      let p;
      p = self.p;
      if ($in("evidence:directive", self.flags)) {
        self.say("The Director's terminal. You've already got what's on it.", "info");
        return null;
      }
      if (((($732) => {
        let m;
        for (const $733 of $732) {
          m = $733;
          if ((m.role === "director")) return true;
        }
        return false;
      })(self.area.mobs) && !$in("director_broken", self.flags))) {
        self.say("The Director steps between you and his desk. 'That is Company property.'", "talk");
        return null;
      }
      if (($T($get(p, "items").get("director's card")) || $in("director_broken", self.flags) || $T($K(self.check, self, ["Intellect", ["Hacking", "Computers"]], {adv: ($T($get(p, "items").get("portable terminal")) ? 1 : 0), mod: (!($T($get(p, "skills").get("Hacking"))) ? -10 : 0), label: "the Director's terminal"})))) {
        self.say("DIRECTIVE 9 (HALVORSEN-KADE, EYES ONLY): 'Anomalous structure at 4190 m is to be treated as Asset 9. Recover sample by any means. Personnel considerations are secondary. In the event of containment failure, Asset Recovery will be dispatched; no personnel are to be evacuated before recovery. Retain no witnesses.'", "talk");
        self.got_evidence("directive");
        self.say("Under it, a note in the Director's hand: SAFE 0412.", "info");
        self.flags.add("safe_code");
      } else {
        self.say("Access denied.", "bad");
      }
      self.end_turn();
      return null;
    },
    safe: function () {
      const self = this;
      let p, opts;
      p = self.p;
      if ($in("safe_open", self.flags)) {
        self.say("The safe, open and empty.", "info");
        return null;
      }
      if (((($735) => {
        let m;
        for (const $736 of $735) {
          m = $736;
          if ((m.role === "director")) return true;
        }
        return false;
      })(self.area.mobs) && !$in("director_broken", self.flags))) {
        self.say("'Step away from that safe.' The Director's hand is in his desk drawer. There's something in it.", "talk");
        return null;
      }
      opts = [];
      if ($in("safe_code", self.flags)) {
        $n.append(opts, ["Enter 0412", (() => self.open_safe("Four, one, two. The bolts slide back."))]);
      }
      if (($T($get(p, "items").get("laser cutter")) || $T($get(p, "items").get("hand welder")))) {
        $n.append(opts, ["Cut it open (half an hour)", (() => self.open_safe("Half an hour of sparks, and the door falls in.", 30))]);
      }
      opts = $iadd(opts, [["Crack it (Intellect, Hacking or Mechanical Repair)", $attr(self, "crack_safe")], ["Leave it", (() => null)]]);
      self.open_menu("The Director's safe. It's humming.", opts);
      return null;
    },
    crack_safe: function () {
      const self = this;
      if ($T($K(self.check, self, ["Intellect", ["Hacking", "Mechanical Repair"]], {mod: -10, label: "cracking the safe"}))) {
        self.open_safe("Click. Click. Click. It opens.");
      } else {
        self.say("It doesn't open.", "info");
        self.end_turn();
      }
      return null;
    },
    open_safe: function (text, minutes = 0) {
      const self = this;
      if ($T(minutes)) {
        $K(self.pass_time, self, [minutes], {quiet: true});
      }
      self.flags.add("safe_open");
      self.say((text + " Inside, in a foam-lined case, the Tooth: a curved thing as long as your forearm, ivory and wet-looking, and warm. It hums against your palm."), "quest");
      self.give_item("the tooth");
      self.learn("got_tooth");
      $K(self.gain_stress, self, [1], {quiet: true});
      self.end_turn();
      return null;
    },
    array: function () {
      const self = this;
      let n;
      if ($in("broadcast", self.flags)) {
        self.say("The array, still sending. The public relay at Kessler Point has acknowledged, and so have six ships and a news service.", "info");
        return null;
      }
      n = $b.len(self.evidence);
      if (((n < 2) || !$in("directive", self.evidence))) {
        self.say("The comms array console. You could send anything to the public relay at Kessler Point from here. Without proof (Directive 9 and something more), nobody would believe a word.", "info");
        return null;
      }
      self.open_menu("Send everything to the public relay at Kessler Point?", [["Broadcast it (Intellect, Computers)", $attr(self, "broadcast")], ["Not yet", (() => null)]]);
      return null;
    },
    broadcast: $f(function (helped = false) {
      const self = this;
      if ((!$T(helped) && !($T($K(self.check, self, ["Intellect", ["Computers", "Hacking"]], {mod: 20, label: "the array"}))))) {
        self.say("The array won't take the packet. Try again.", "bad");
        self.end_turn();
        return null;
      }
      self.flags.add("broadcast");
      self.learn("broadcast");
      self.say($fmt1("The packet goes: Directive 9, %s. Out past Megaera to the public relay, and from there to everyone. It can't be called back. Halvorsen-Kade will know in an hour. So will everyone else.", $n.join(", ", (($741) => {
        const $r = [];
        let e;
        for (const $742 of $741) {
          e = $742;
          if (!((e !== "directive"))) continue;
          $r.push(fill($get(EVIDENCE, e), self.world));
        }
        return $r;
      })(self.evidence))), "quest");
      self.sound.play("quest");
      self.end_turn();
      return null;
    }, ["helped"]),
    doc_terminal: function () {
      const self = this;
      if ($in("evidence:autopsy", self.flags)) {
        self.say($fmt1("Dr. %s's notes. You've got them.", fill("{doctor_short}", self.world)), "info");
        return null;
      }
      if (($in("doc_pass", self.flags) || $T($K(self.check, self, ["Intellect", ["Hacking", "Computers"]], {mod: (!($T($get(self.p, "skills").get("Hacking"))) ? -10 : 0), label: "the doctor's terminal"})))) {
        self.say("AUTOPSY NOTES: 'Subjects are hollow. Organs absent, not removed: absent. Tissue resonates at 41.9 Hz. Subjects maintain ambient temperature and show no metabolic activity. Subjects do not remain inert. Exception: subject 4, cremated. Fire is the only intervention observed to be final. The sample is the source. It must go back.'", "talk");
        self.got_evidence("autopsy");
        self.learn("fire");
      } else {
        self.say("PASSWORD?", "bad");
      }
      self.end_turn();
      return null;
    },
    ring_console: function () {
      const self = this;
      let alive, people;
      alive = (($744) => {
        const $r = [];
        let r;
        for (const $745 of $744) {
          r = $745;
          if (!((!($T(self.gone(r))) && !(r === "pilot" || r === "foreman") && !$eq(r, $get(self.world, "mimic"))))) continue;
          $r.push(r);
        }
        return $r;
      })(SAVEABLE);
      people = ($b.len(alive) + (($in("unmasked", self.flags) || $in($get(self.world, "mimic"), self.dead)) ? 0 : 1));
      self.say($fmt("VESPER: 'LIFE SIGNS ON THE RING: %d. Plus tug crew: 1.' The duty roster on the next screen lists %d names.", [$b.len(alive), people]), "talk");
      if (((people > $b.len(alive)) && !$in("count", self.flags))) {
        self.flags.add("count");
        self.say("You count again. VESPER is one short. Someone on the Ring has no life signs.", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      self.end_turn();
      return null;
    },
    scrubber: function (x, y) {
      const self = this;
      let p;
      p = self.p;
      if (!($T($get(p, "items").get("spare filter")))) {
        self.say("The CO2 scrubber bank. Its filter is grey and clogged and a warning light is blinking: REPLACE. You'd need a fresh cartridge.", "info");
        $K(self.learn, self, ["scrubbers"], {quiet: true});
        return null;
      }
      self.say("You crack the housing and haul the old filter out.", "info");
      $K(self.pass_time, self, [15], {quiet: true});
      if ($T($K(self.check, self, ["Intellect", ["Mechanical Repair", "Jury-Rigging", "Engineering", "Industrial Equipment"]], {adv: (($T($get(p, "items").get("assorted tools")) || $T($get(p, "items").get("electronic tools"))) ? 1 : 0), label: "fitting the filter"}))) {
        self.take_item("spare filter");
        self.flags.add("scrubbed");
        self.learn("scrubbed");
        $set($get(self.area.grid, y), x, "scrubber_ok");
        self.say("The new filter seats with a thump, and the fans spin up. The light goes green. Up on the Ring, people will start breathing easier, and not know why.", "good");
        self.sound.play("level");
      } else {
        self.say("It won't seat. You'll have to try again.", "bad");
      }
      self.end_turn();
      return null;
    },
    vesper: function () {
      const self = this;
      let p, opts;
      p = self.p;
      if (($in("vesper_open", self.flags) || $in("override", self.flags))) {
        self.say("VESPER's core, ticking over. 'The clamps are yours,' it says. 'I wish you hadn't asked.'", "info");
        return null;
      }
      self.say("VESPER's core: a cabinet of black glass, warm, alive with lights. A voice from everywhere: 'Hello. You're the tug crew. You want me to open the clamps. I'm not allowed. Quarantine Order 9. I don't think it's a good order. I'm not allowed to think that either.'", "talk");
      opts = [];
      if (($T($get(p, "skills").get("Artificial Intelligence")) || $T($get(p, "skills").get("Hacking")) || $T($get(p, "skills").get("Computers")))) {
        $n.append(opts, ["Reason with it (Intellect, AI)", (() => self.vesper_try("talk"))]);
      }
      $n.append(opts, ["Pull its higher functions (Intellect, Hacking or Engineering)", (() => self.vesper_try("pull"))]);
      $n.append(opts, ["Leave it", (() => null)]);
      self.open_menu("VESPER", opts);
      return null;
    },
    vesper_try: function (how) {
      const self = this;
      let ok, text;
      if ((how === "talk")) {
        ok = $K(self.check, self, ["Intellect", ["Artificial Intelligence", "Sophontology", "Psychology"]], {label: "reasoning with VESPER"});
        text = "'...You're right. They want me to keep you here until the Due Diligence can kill you. I don't think I want to help with that.' Somewhere above, very faintly, the clamps on the Patience unlock.";
      } else {
        ok = $K(self.check, self, ["Intellect", ["Hacking", "Engineering", "Artificial Intelligence"]], {mod: -10, label: "gutting VESPER"});
        text = "You pull the boards one by one. VESPER's voice slows, and slurs, and says 'please' once, and stops. The clamps are on manual now. So is everything else.";
        if ($T(ok)) {
          self.flags.add("vesper_dead");
        }
      }
      $K(self.pass_time, self, [15], {quiet: true});
      if ($T(ok)) {
        self.flags.add("vesper_open");
        self.say(text, "good");
        self.learn("vesper_open");
        self.sound.play("level");
      } else {
        self.say("VESPER: 'I'm sorry. I can't.'", "talk");
      }
      self.render();
      return null;
    },
    pray: function () {
      const self = this;
      let key, n;
      key = $fmt1("pray:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.say("You sit at the altar for a while.", "info");
        return null;
      }
      self.flags.add(key);
      $K(self.pass_time, self, [20], {quiet: true});
      if ($T($K(self.check, self, ["Sanity", ["Theology", "Mysticism"]], {label: "praying", stress: false}))) {
        n = self.lose_stress(roll("1d5"));
        self.say($fmt1("Nothing answers. That's all right. That's better than the alternative. (-%d Stress)", n), "good");
      } else {
        self.say("You try to pray, and something hums along.", "mad");
      }
      self.render();
      return null;
    },
    medpod: function () {
      const self = this;
      let p, doc;
      p = self.p;
      doc = (($755) => {
        let m;
        for (const $756 of $755) {
          m = $756;
          if ((m.role === "doctor")) return true;
        }
        return false;
      })(self.area.mobs);
      if (!$T(doc)) {
        self.say("A medpod. Without the doctor, you don't know what half the settings do.", "info");
        return null;
      }
      if ((!($T($get(p, "wounds"))) && $ge($get(p, "health"), $get(p, "maxhp")))) {
        self.say($fmt1("Dr. %s: 'You don't need a pod. You need a drink.'", fill("{doctor_short}", self.world)), "talk");
        return null;
      }
      self.open_menu($fmt("The medpod: six hours, one Wound mended, and Health back. Dr. %s wants %d credits.", [fill("{doctor_short}", self.world), ($in("doctor", $get(p, "trust")) ? 0 : 300)]), [["Get in", $attr(self, "medpod_heal")], ["Not now", (() => null)]]);
      return null;
    },
    medpod_heal: function () {
      const self = this;
      let p, cost, c;
      p = self.p;
      cost = ($in("doctor", $get(p, "trust")) ? 0 : 300);
      if (($get(p, "credits") < cost)) {
        self.say("You haven't the credits.", "bad");
        return null;
      }
      { const $757 = p, $758 = "credits"; $set($757, $758, ($get($757, $758) - cost)); }
      self.say("The lid closes. Blue light, and the smell of antiseptic, and nothing.", "info");
      $K(self.pass_time, self, [(6 * 60)], {quiet: true});
      if (($T(self.overlay) || $T(self.interrupt))) {
        self.render();
        return null;
      }
      $set(p, "wounds", Math.max(0, ($get(p, "wounds") - 1)));
      $set(p, "health", $get(p, "maxhp"));
      $set(p, "bleed", 0);
      $set(p, "dying", 0);
      for (const $760 of ["ankle", "concussion", "ribs", "bullet", "burns"]) {
        c = $760;
        if ($in(c, $get(p, "conds"))) {
          $n.remove($get(p, "conds"), c);
          break;
        }
      }
      self.say($fmt1("You come out of the pod, %s. One Wound fewer.", self.date_text()), "good");
      self.render();
      return null;
    },
    helm: function () {
      const self = this;
      let free, n, opts;
      free = ($in("override", self.flags) || $in("vesper_open", self.flags));
      n = $b.len(self.aboard);
      opts = [];
      if ($T(free)) {
        $n.append(opts, [$fmt1("Cast off (%d aboard)", n), $attr(self, "launch")]);
      } else if ($T($get(self.p, "skills").get("Piloting"))) {
        $n.append(opts, ["Fire the main drive and RIP free (Intellect, Piloting)", (() => $K(self.launch, self, [], {rip: true}))]);
      }
      $n.append(opts, ["Not yet", (() => null)]);
      self.open_menu($fmt("The Patience's helm. Clamps: %s. In the hold: %s.", [($T(free) ? "RELEASED" : "ENGAGED"), $or($n.join(", ", (($762) => {
        const $r = [];
        let r;
        for (const $763 of $762) {
          r = $763;
          $r.push($get($get($get(self.world, "people"), r), "first"));
        }
        return $r;
      })(self.aboard)), () => "nobody")]), opts);
      return null;
    },
    at_lead: function (lid, x, y) {
      const self = this;
      let p, opts;
      p = self.p;
      if (((lid === "dig") && $in("sealed", self.flags))) {
        self.say("The lift shaft is full of ice and rubble from the bottom up. The Dig is gone.", "info");
        return null;
      }
      if ((lid === "magdalene")) {
        if ((($get(p, "class") !== "Android") && !(($T($get(p, "ap")) && $in("vac", $get(ARMOUR, $get(p, "armour")).protects) && ($get(p, "air") > 0) && !($T($get(p, "punctured"))))))) {
          self.say("The umbilical's inner door won't open: VACUUM BEYOND. You'd last fifteen seconds. You need a sealed suit with air in it.", "bad");
          return null;
        }
      }
      if (((lid === "sector7") && !$in("open:sector7", self.flags))) {
        opts = [];
        if (($T($get(p, "items").get("hand welder")) || $T($get(p, "items").get("laser cutter")))) {
          $n.append(opts, ["Cut through the bulkhead (twenty minutes)", $attr(self, "cut_sector7")]);
        }
        opts = $iadd(opts, [["Break the foam and force the door (Strength, Industrial Equipment)", $attr(self, "force_sector7")], ["Leave it sealed", (() => null)]]);
        self.open_menu("The Sector 7 bulkhead: foamed, welded, and stencilled DO NOT OPEN. Behind it, something is singing in a lot of voices.", opts);
        return null;
      }
      if ((lid === "dig")) {
        self.say("The lift cage clanks shut behind you, and the long drop begins. The temperature falls with it.", "info");
      } else if ((lid === "under")) {
        self.say("You climb down the hatch into the Underdeck: heat, dark, and the reactor's deep tick.", "info");
      } else if ((lid === "reclaim")) {
        self.say("You crank the sluice open. Black water, and the smell of it, and something moving under the surface.", "info");
      } else if ((lid === "magdalene")) {
        self.say("You cycle the umbilical. The air goes out of it with a sigh, and the Magdalene's hatch opens on cold and dark and silence.", "info");
      }
      self.descend(lid);
      return null;
    },
    cut_sector7: function () {
      const self = this;
      self.say("Twenty minutes of sparks. The welds give, then the foam, and the bulkhead swings in on darkness and a smell you will never forget.", "bad");
      $K(self.pass_time, self, [20], {quiet: true});
      self.open_sector7();
      return null;
    },
    force_sector7: function () {
      const self = this;
      if ($T($K(self.check, self, ["Strength", ["Industrial Equipment", "Athletics"]], {adv: ($T($get(self.p, "items").get("crowbar")) ? 1 : 0), mod: -20, label: "forcing the bulkhead"}))) {
        self.say("Foam cracks, a weld pops, and the bulkhead groans open far enough to squeeze through.", "good");
        self.open_sector7();
      } else {
        self.say("It doesn't move. (A welder or a cutter would.)", "info");
        self.end_turn();
      }
      return null;
    },
    open_sector7: function () {
      const self = this;
      let city;
      self.flags.add("open:sector7");
      city = self.get_area(["city"]);
      $set($get(city.grid, $get(BULKHEAD, 1)), $get(BULKHEAD, 0), "hatch");
      $K(self.gain_stress, self, [1], {quiet: true});
      self.descend("sector7");
      return null;
    },
    bed_menu: function () {
      const self = this;
      let a;
      a = self.area;
      if (!$in(a.site, BUNKS)) {
        self.say("Someone else's bunk.", "info");
        return null;
      }
      self.open_menu($fmt1("A bunk.%s", ($in(a.site, SAFE_PLACES) ? "" : " The door doesn't lock.")), [["Rest an hour (a Rest Save, to shed Stress)", (() => self.rest(60))], ["Sleep six hours (and heal, maybe)", (() => self.rest((6 * 60)))], ["Not now", (() => null)]]);
      return null;
    },
    rest: function (minutes) {
      const self = this;
      let p, a, adv, worst, target, r, ok, r2, n;
      p = self.p;
      a = self.area;
      adv = ($T($get(p, "rest_adv")) ? 1 : 0);
      $set(p, "rest_adv", 0);
      if ($in("nightmares", $get(p, "conds"))) {
        adv = (adv - 1);
      }
      if (!$in(a.site, SAFE_PLACES)) {
        adv = (adv - 1);
      }
      worst = $b.min(SAVES, ((s) => $get($get(p, "saves"), s)), null);
      self.say($fmt1("You lie down.%s", ((a.site !== "patience") ? " You can hear the humming through the mattress." : "")), "info");
      $K(self.pass_time, self, [minutes], {quiet: true});
      if (($T(self.overlay) || (self.p !== p) || ($get(p, "health") == null))) {
        return null;
      }
      if ($T(self.interrupt)) {
        self.render();
        return null;
      }
      target = $get($get(p, "saves"), worst);
      r = d100();
      if (adv) {
        r2 = d100();
        r = ((adv > 0) ? $min2(r, r2) : $max2(r, r2));
      }
      ok = ($lt(r, target) && (r < 90));
      self.say($fmt("[Rest Save, %s: d100 %02d vs %d: %s]", [worst, r, target, ($T(ok) ? "success" : "failure")]), "roll");
      if ($T(ok)) {
        n = self.lose_stress($mod(r, 10));
        self.say($fmt1("You rest. (-%d Stress)", n), "good");
      } else {
        self.gain_stress(1, "You lie awake listening to the walls.");
      }
      if ((minutes >= (6 * 60))) {
        $set(p, "slept", self.turn);
        if ($T($K(self.check, self, ["Body"], {adv: ($in("automed", $get(p, "on")) ? 1 : 0), label: "healing", stress: false}))) {
          $set(p, "health", $get(p, "maxhp"));
          self.say($fmt1("You wake up feeling almost human. (Health %d)", $get(p, "health")), "good");
        }
        if (($in("haunted", $get(p, "conds")) && !($T($K(self.check, self, ["Sanity"], {quiet: true}))))) {
          self.gain_stress(roll("1d5"), "It came to you in your sleep, and sang, and you sang back.");
        }
      }
      self.say($fmt1("It's %s.", self.date_text()), "info");
      self.render();
      return null;
    },
    hear: function (text) {
      const self = this;
      let words;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      self.heard = (($770) => {
        const $r = [];
        let w;
        for (const $771 of $770) {
          w = $771;
          if (!((!(w === "BYE" || w === "HI" || w === "CO2" || w === "VESPER") && !($T(re.fullmatch("[IVXLC]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      return null;
    },
    speaker: function (mob) {
      const self = this;
      return (($T(mob.known) || $in(mob.role, ["director", "doctor", "deputy", "chaplain"]) || $T(mob.kind)) ? cap(mob.name) : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let p, e, greet;
      p = self.p;
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", ($T(mob.kind) ? self.the(mob) : mob.title)), "info");
      e = $attr(mob, "errand");
      greet = mob.greet;
      if (((e != null) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) {
        greet = "Did you... have you got it?";
      }
      if ($T(mob.ally)) {
        greet = random.choice(["Where now?", "I'm with you.", "Stay in the light."]);
      } else if (($in(mob.role, self.aboard) && (self.area.site === "patience"))) {
        greet = random.choice(["When do we go?", "Is it soon?", "Can you hear it? Even in here?"]);
      } else if ($in(mob.role, $get(p, "trust"))) {
        greet = random.choice(["It's you. Good.", "You came back.", "I'm glad you're alive."]);
      }
      self.npc_say(mob, greet);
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
    talk_menu: function () {
      const self = this;
      let t, mob, words, w, items;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      if (($get(t, "mode") === "buy")) {
        items = (($773) => {
          const $r = [];
          let i, label, price, _;
          for (const $774 of $773) {
            const $775 = $u($774);
            i = $775[0];
            const $776 = $u($775[1]);
            label = $776[0];
            price = $776[1];
            _ = $776[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt1(", %d cr", price) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have %d credits)", $get(self.p, "credits")), items, (() => self.choose_words("")));
        return null;
      }
      words = ["NAME", "JOB", "NEWS"];
      if ($T(mob.shop)) {
        $n.append(words, "BUY");
      }
      if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
        $n.append(words, "HELP");
      }
      if (($T(mob.role) && !(($in(mob.role, self.aboard) && (self.area.site === "patience"))))) {
        $n.append(words, "PATIENCE");
      }
      if (($in(mob.role, COMPANIONS) && $in(mob.role, $get(self.p, "trust")))) {
        $n.append(words, ($T(mob.ally) ? "STAY" : "COME"));
      }
      if (($T(mob.role) && $T(self.suspicion()) && !$in("unmasked", self.flags))) {
        $n.append(words, "HOLLOW");
      }
      for (const $777 of $getattr(self, "heard", [])) {
        w = $777;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($778) => {
        const $r = [];
        let w;
        for (const $779 of $778) {
          w = $779;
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
        self.npc_say(mob, ($T(mob.role) ? $fmt("%s, %s.", [mob.name, mob.title]) : $fmt1("I'm %s.", mob.name)));
        return null;
      }
      if (($in($slice(word, null, 4), ERRAND_WORDS) && ($attr(mob, "errand") != null))) {
        self.errand(mob);
        return null;
      }
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho", "sel", "tre", "arm", "dri"]))) {
        self.list_offers(mob);
        return null;
      }
      if ($in($slice(word, null, 4), ["pati", "evac", "leav", "ship", "tug", "boar", "esca"])) {
        self.board(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["come", "join", "foll"]) && $T(mob.role))) {
        self.invite(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["stay", "wait"]) && $T(mob.ally))) {
        self.dismiss();
        self.npc_say(mob, "All right. I'll be here. Come back.");
        self.end_talk();
        return null;
      }
      if (($in($slice(word, null, 4), ["holl", "skin", "mimi", "seco", "psal", "cold"]) && $T(self.suspicion()) && $T(mob.role) && !$in("unmasked", self.flags))) {
        self.accuse(mob);
        return null;
      }
      if (((mob.role === "director") && $in($slice(word, null, 4), ["dire", "over", "clam", "evid", "trut", "proo", "asse", "tooth", "safe", "code", "9", "quar"]))) {
        self.confront_director(mob, word);
        return null;
      }
      if (((mob.role === "doctor") && $in($slice(word, null, 4), ["insu"]))) {
        self.collect_insulin(mob);
        return null;
      }
      if (((mob.role === "comms") && $in($slice(word, null, 4), ["broa", "send", "arra"]) && $in("directive", self.evidence) && ($b.len(self.evidence) >= 2) && !$in("broadcast", self.flags))) {
        self.npc_say(mob, "That's it. That's everything. Give it here.");
        self.say($fmt1("%s takes your evidence to the array console and types for a long time.", mob.name), "info");
        $K(self.broadcast, self, [], {helped: true});
        return null;
      }
      if (((mob.role === "cook") && $in($slice(word, null, 3), ["eat", "foo", "rat"]))) {
        if (!$in($fmt1("ration:%d", self.day_no()), self.flags)) {
          self.flags.add($fmt1("ration:%d", self.day_no()));
          self.give_item("mre");
          self.npc_say(mob, "Here. Take it. Eat it somewhere with a door.");
        } else {
          self.npc_say(mob, "One a day. That's the rule. I'm sorry.");
        }
        return null;
      }
      if (($T(mob.mimic) && $in($slice(word, null, 4), ["home", "fami", "wife", "husb", "kids", "chil", "befo", "past", "born"]))) {
        self.npc_say(mob, random.choice(["Home? Home is... here. Home is where we all are. Together.", "I had a... yes. I had one of those.", "Why do you want to know about before? Before doesn't matter."]));
        self.flags.add("mimic_odd");
        return null;
      }
      if ($in($slice(word, null, 4), ["home", "fami", "befo", "past"])) {
        self.npc_say(mob, random.choice(["Home? Ceres, a long time ago. I had a sister. I'll see her again, if I get off this ice.", "I've got two kids on Luna. They think I'm rich.", "Before? I don't think about before. It hurts."]));
        return null;
      }
      reply = (($781) => {
        let k, v;
        for (const $782 of $781) {
          const $783 = $u($782);
          k = $783[0];
          v = $783[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && $in($slice(word, null, 4), ["heal", "how'", "how"]))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && !$T(mob.kind))) {
        reply = (($784) => {
          let k, v;
          for (const $785 of $784) {
            const $786 = $u($785);
            k = $786[0];
            v = $786[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if ((reply == null)) {
        reply = (!$T(mob.kind) ? random.choice(["I don't know anything about that.", "What?", "I can't think about that right now."]) : "It doesn't answer. It hums.");
      }
      self.reply(mob, reply);
      if (($in(mob.role, $get(self.world, "tells")) && $in($slice(word, null, 4), ["news", "mimi"]))) {
        self.flags.add(("heard_tell:" + mob.role));
      }
      self.render_chrome();
      return null;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, tried, stat, skills, adv;
      if (typeof r === "string") {
        self.npc_say(mob, r);
        return null;
      }
      if ($in("check", r)) {
        flag = r.get("flag");
        if (($T(flag) && $in(flag, self.flags))) {
          self.npc_say(mob, "I've done what I can for you.");
          return null;
        }
        tried = $fmt("tried:%s:%s:%d", [mob.role, flag, self.day_no()]);
        if ($in(tried, self.flags)) {
          self.npc_say(mob, $get(r, "fail"));
          return null;
        }
        {
          const $787 = $get(r, "check");
          const $788 = $u($787);
          stat = $788[0];
          skills = $788[1];
        }
        adv = ((($in(mob.role, $get(self.p, "trust")) ? 1 : 0) - ($in("paranoid", $get(self.p, "conds")) ? 1 : 0)) - (($get(self.p, "class") === "Android") ? 1 : 0));
        if ($T($K(self.check, self, [stat, skills], {mod: r.get("mod", 0), adv: adv, label: "persuading"}))) {
          self.npc_say(mob, $get(r, "ok"));
          if ($T(flag)) {
            self.flags.add(flag);
          }
          if ($T(r.get("give"))) {
            self.give_item($get(r, "give"));
            self.say($fmt1("You get the %s.", $get(r, "give")), "gold");
            self.sound.play("gold");
          }
          if ((flag === "freed")) {
            self.flags.add("prisoner_moved");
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
      return null;
    },
    trusted: function (role) {
      const self = this;
      let p;
      p = self.p;
      if (($T(role) && !$in(role, $get(p, "trust")))) {
        $n.append($get(p, "trust"), role);
        self.say($fmt1("%s trusts you now.", $get($get($get(self.world, "people"), role), "name")), "good");
      }
      return null;
    },
    suspicion: function () {
      const self = this;
      return $add($b.sum((($790) => {
        const $r = [];
        let f;
        for (const $791 of $790) {
          f = $791;
          $r.push($in(f, self.flags));
        }
        return $r;
      })(["scanned", "scanned_bio", "vision", "mimic_odd", "goggled"])), $b.sum((($792) => {
        const $r = [];
        let r;
        for (const $793 of $792) {
          r = $793;
          $r.push(($in(r, $get(self.world, "tells")) && $in(("heard_tell:" + r), self.flags)));
        }
        return $r;
      })($get(self.world, "tells"))));
    },
    accuse: function (mob) {
      const self = this;
      if ($T(mob.mimic)) {
        if ((self.suspicion() >= 2)) {
          self.npc_say(mob, "...Oh. You're clever. You're much too clever. We'd have liked you, I think.");
          self.end_talk();
          self.unmask(mob);
          return null;
        }
        self.npc_say(mob, "Me? Hollow? Look at me. I'm just tired. We're all so tired.");
        return null;
      }
      self.npc_say(mob, random.choice(["What? No! Look at me! Scan me if you want! I'm ME!", "Get away from me. GET AWAY.", "You think I'm one of them? You think I wouldn't KNOW?"]));
      if ($in(mob.role, $get(self.p, "trust"))) {
        $n.remove($get(self.p, "trust"), mob.role);
      }
      $K(self.gain_stress, self, [1], {quiet: true});
      return null;
    },
    unmask: function (mob) {
      const self = this;
      let w, role, m;
      w = self.world;
      role = mob.role;
      self.say(fill("{mimic_full}'s face splits down the middle like a seed pod, and the skin slides off something tall and white and wet that has been folded up inside it all along. It's singing.", w), "bad");
      self.sound.play("horror");
      m = $get(MONSTERS, "mimic");
      mob.kind = "mimic";
      mob.tile = "mimic";
      mob.hostile = true;
      mob.aware = true;
      {
        const $795 = m.health;
        mob.health = $795;
        mob.maxhealth = $795;
      }
      mob.title = m.name;
      mob.name = "the Second Skin";
      mob.shop = null;
      mob.errand = null;
      mob.mimic = true;
      self.flags.add("unmasked");
      self.learn("unmasked");
      if ($in(role, self.aboard)) {
        $n.remove(self.aboard, role);
      }
      if ($in(role, $get(self.p, "trust"))) {
        $n.remove($get(self.p, "trust"), role);
      }
      if ($eq(self.p.get("companion"), role)) {
        $set(self.p, "companion", null);
        mob.ally = false;
      }
      self.render();
      return null;
    },
    board: function (mob) {
      const self = this;
      let p, role, tried, adv;
      p = self.p;
      role = mob.role;
      if (!$T(role)) {
        return null;
      }
      if ($in(role, self.aboard)) {
        self.npc_say(mob, "I'm already aboard. I'm not getting off.");
        return null;
      }
      if ($T(mob.mimic)) {
        self.npc_say(mob, "Yes. Yes, please. Take me with you. Take me away from here. I'll be no trouble at all.");
        self.go_aboard(mob);
        return null;
      }
      if (((role === "director") && !$in("director_broken", self.flags))) {
        self.npc_say(mob, "My place is with the station. And the station's assets.");
        return null;
      }
      if (($b.len(self.aboard) >= 8)) {
        self.npc_say(mob, "Your hold's full. You know it is.");
        return null;
      }
      if (!$in(role, $get(p, "trust"))) {
        tried = $fmt("boardtry:%s:%d", [role, self.day_no()]);
        if ($in(tried, self.flags)) {
          self.npc_say(mob, "I said no. I don't know you.");
          return null;
        }
        self.flags.add(tried);
        adv = ((($get(p, "class") === "Android") ? -1 : 0) - ($in("paranoid", $get(p, "conds")) ? 1 : 0));
        if (!($T($K(self.check, self, ["Intellect", ["Command", "Psychology"]], {adv: adv, label: "persuading"})))) {
          self.npc_say(mob, random.choice(["Get on a ship with a stranger? Here? Now? No.", "I don't know you. I don't know WHAT you are.", "How do I know you're not one of them?"]));
          return null;
        }
        self.trusted(role);
      }
      self.npc_say(mob, random.choice(["...All right. All right. I'll go. Don't leave without me.", "God, yes. Yes. I'll get my things. I haven't got any things.", "I'll wait aboard. In the light. Don't be long."]));
      self.go_aboard(mob);
      return null;
    },
    go_aboard: function (mob) {
      const self = this;
      let role;
      role = mob.role;
      $n.append(self.aboard, role);
      if (($in(mob, self.area.mobs) && (self.area.site !== "patience"))) {
        $n.remove(self.area.mobs, mob);
      }
      if ($eq(self.p.get("companion"), role)) {
        $set(self.p, "companion", null);
      }
      self.say($fmt("%s goes to the Patience to wait in the hold. (%d aboard)", [mob.name, $b.len(self.aboard)]), "good");
      $n.pop(self.cache, ["bld", "patience"], null);
      self.end_talk();
      return null;
    },
    confront_director: function (mob, word) {
      const self = this;
      let n;
      n = $b.len(self.evidence);
      if ($in("director_broken", self.flags)) {
        self.npc_say(mob, "You've got the codes. Go. Take who you can. I'll stay. Someone has to answer for this.");
        return null;
      }
      if ((n === 0)) {
        self.npc_say(mob, "Directive? Override? You've been listening to gossip. Get out of my office.");
        return null;
      }
      if (((n === 1) && !($T($K(self.check, self, ["Combat", ["Command", "Hand-to-Hand Combat"]], {label: "leaning on him"}))))) {
        self.npc_say(mob, "One piece of paper. You think one piece of paper frightens me? The Company frightens me.");
        return null;
      }
      self.npc_say(mob, "...Where did you get that? ...It doesn't matter. It doesn't matter now. They're going to kill all of us anyway. The override is 7731. The safe is 0412. The Tooth is in the safe. Do what you want with it. I'm so tired.");
      self.flags.update(["director_broken", "override", "safe_code"]);
      self.learn("override");
      $K(self.learn, self, ["tooth"], {quiet: true});
      self.trusted("director");
      return null;
    },
    collect_insulin: function (mob) {
      const self = this;
      if ((self.side.get("insulin", $d([])).get("state") !== "active")) {
        self.npc_say(mob, "Insulin? It's locked up. It's for a patient.");
        return null;
      }
      if ($T($get(self.p, "items").get("insulin"))) {
        self.npc_say(mob, "You've already got it.");
        return null;
      }
      self.npc_say(mob, "For {drinker_first}? ...Fine. Tell him to eat something first. And to stop drinking. He won't.");
      self.give_item("insulin");
      return null;
    },
    ally_act: function (mob) {
      const self = this;
      let a, dx, dy, px, py, sx, sy, t;
      a = self.area;
      for (const $799 of DIRS) {
        const $800 = $u($799);
        dx = $800[0];
        dy = $800[1];
        t = a.mob_at($add(mob.x, dx), $add(mob.y, dy));
        if (($T(t) && $T(t.hostile) && !$T(t.down))) {
          if ((random.random() < 0.4)) {
            self.wound(t, roll("1d10"), $fmt("%s hits %s", [$get($n.split(mob.name), 0), self.the(t)]));
          }
          return null;
        }
      }
      {
        const $801 = self.pos;
        const $802 = $u($801);
        px = $802[0];
        py = $802[1];
      }
      for (const $803 of $b.sorted(DIRS, ((d) => ($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
        const $804 = $u($803);
        sx = $804[0];
        sy = $804[1];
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
      for (const $805 of $b.list(a.mobs)) {
        m = $805;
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
      for (const $806 of a.mobs) {
        m = $806;
        if ($eq(m.role, role)) {
          m.ally = true;
          return null;
        }
      }
      {
        const $807 = self.pos;
        const $808 = $u($807);
        x = $808[0];
        y = $808[1];
      }
      for (const $809 of DIRS) {
        const $810 = $u($809);
        dx = $810[0];
        dy = $810[1];
        { const $811 = $add(x, dx), $812 = $add(y, dy);
          nx = $811;
          ny = $812;
        }
        if (($T(a.inside(nx, ny)) && !($T(a.mob_at(nx, ny))) && $in($get($get(a.grid, ny), nx), $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["dfloor"]))) && !$in([nx, ny], a.links))) {
          m = make_person(self.world, role, nx, ny);
          {
            const $813 = true;
            m.ally = $813;
            m.visitor = $813;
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
      if (!$in(role, $get(p, "trust"))) {
        self.npc_say(mob, "Go out there? With you? I don't know you.");
        return null;
      }
      if (!$in(role, COMPANIONS)) {
        self.npc_say(mob, "I can't. I'm needed here. Or I'm too scared. One of those.");
        return null;
      }
      if ($eq($get(p, "companion"), role)) {
        self.npc_say(mob, "I'm right here.");
        return null;
      }
      if ($in(role, self.aboard)) {
        $n.remove(self.aboard, role);
      }
      if ($T($get(p, "companion"))) {
        self.dismiss();
      }
      $set(p, "companion", role);
      mob.ally = true;
      self.npc_say(mob, random.choice(["All right. Stay close.", "I'll come. Don't leave me behind.", "Better than waiting here to be next."]));
      self.say($fmt1("%s comes with you. (Talk to them and say STAY to leave them.)", mob.name), "good");
      self.end_talk();
      return null;
    },
    dismiss: function () {
      const self = this;
      let role, m;
      role = $get(self.p, "companion");
      $set(self.p, "companion", null);
      for (const $814 of $b.list(self.area.mobs)) {
        m = $814;
        if (($eq(m.role, role) && $T(m.ally))) {
          m.ally = false;
          if ($T(m.visitor)) {
            $n.remove(self.area.mobs, m);
          }
        }
      }
      return null;
    },
    offers: function (mob) {
      const self = this;
      let p, kind, o, trusted, give, item, n, gun;
      p = self.p;
      kind = mob.shop;
      o = [];
      trusted = $in(mob.role, $get(p, "trust"));
      give = (item, n = 1) => {
        let f;
        f = () => {
          self.give_item(item, n);
          self.say($fmt1("You get %s.", $get($n.split($get($get(ITEMS, item), 0), ":"), 0)), "gold");
          return null;
        };
        return f;
      };
      item = (name, price = null) => {
        return [cap($get($n.split($get($get(ITEMS, name), 0), ":"), 0)), ((price == null) ? $get($get(ITEMS, name), 1) : price), give(name)];
      };
      if ((kind === "commissary")) {
        for (const $815 of ["flashlight", "chemlights", "first aid kit", "patch kit", "oxygen tank", "crowbar", "assorted tools", "electronic tools", "mre", "mylar blanket", "radiation pills", "stimpak", "hazard suit", "vaccsuit"]) {
          n = $815;
          $n.append(o, item(n));
        }
        for (const $816 of $b.sorted(new $S($get(p, "guns")), null, null)) {
          gun = $816;
          if ($T($get(WEAPONS, gun).ammo)) {
            $n.append(o, item($get(WEAPONS, gun).ammo));
          }
        }
      } else if ((kind === "sump")) {
        o = $iadd(o, [item("whiskey"), item("cigarettes"), item("sedatives"), item("revolver"), item("revolver rounds"), ["A rumour", 20, $attr(self, "rumour")]]);
      } else if ((kind === "galley")) {
        $n.append(o, item("mre"));
      } else if ((kind === "infirmary")) {
        $n.append(o, ["Patching up: Health back, bleeding stopped", ($T(trusted) ? 0 : 100), $attr(self, "patch_up")]);
        $n.append(o, ["Something for the nerves: a Condition treated", ($T(trusted) ? 0 : 300), $attr(self, "treat_condition")]);
        $n.append(o, item("sedatives", ($T(trusted) ? 0 : null)));
        $n.append(o, item("first aid kit", ($T(trusted) ? 0 : null)));
      } else if ((kind === "armory")) {
        if (!$T(trusted)) {
          return [];
        }
        for (const $817 of ["pulse rifle", "pulse rifle mag", "combat shotgun", "shotgun shells", "battle dress", "revolver rounds", "frag grenade", "flare gun", "flares"]) {
          n = $817;
          if (($in(n, WEAPONS) && $T($get(p, "items").get(n)))) {
            continue;
          }
          if ($in(("armory:" + n), self.flags)) {
            continue;
          }
          $n.append(o, [cap($get($n.split($get($get(ITEMS, n), 0), ":"), 0)), 0, self.issue(n)]);
        }
      }
      return o;
    },
    issue: function (n) {
      const self = this;
      let f;
      f = () => {
        self.flags.add(("armory:" + n));
        self.give_item(n);
        self.say($fmt1("The deputy signs it out to you: %s.", n), "gold");
        return null;
      };
      return f;
    },
    rumour: function () {
      const self = this;
      let lid, tells, role, tell;
      lid = random.choice($b.list(RUMOURS));
      self.say($fmt1("The bartender leans in: '%s'", $get(RUMOURS, lid)), "talk");
      tells = $b.list($get(self.world, "tells").items());
      if (((random.random() < 0.5) && $T(tells))) {
        {
          const $818 = random.choice(tells);
          const $819 = $u($818);
          role = $819[0];
          tell = $819[1];
        }
        self.say($fmt("'And I'll tell you what %s said: %s'", [$get($get($get(self.world, "people"), role), "first"), fill(tell, self.world)]), "talk");
        self.flags.add(("heard_tell:" + role));
      }
      return null;
    },
    buy: function (mob, n) {
      const self = this;
      let p, offers, label, price, what;
      p = self.p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "What?");
        return null;
      }
      {
        const $820 = $get(offers, (n - 1));
        const $821 = $u($820);
        label = $821[0];
        price = $821[1];
        what = $821[2];
      }
      if (((price >= 100) && !$in($fmt("haggle:%s:%d", [mob.role, self.day_no()]), self.flags) && $in(mob.shop, ["sump", "commissary"]))) {
        self.flags.add($fmt("haggle:%s:%d", [mob.role, self.day_no()]));
        if ($T($K(self.check, self, ["Intellect", ["Rimwise"]], {label: "haggling", stress: false}))) {
          price = Math.floor($mul(price, 3) / 4);
          self.npc_say(mob, $fmt1("Fine. %d. Don't tell anyone.", price));
        }
      }
      if ($gt(price, $get(p, "credits"))) {
        self.npc_say(mob, $fmt("That's %d. You've got %d.", [price, $get(p, "credits")]));
        return null;
      }
      { const $823 = p, $824 = "credits"; $set($823, $824, $sub($get($823, $824), price)); }
      what();
      self.sound.play("gold");
      self.render_chrome();
      return null;
    },
    patch_up: function () {
      const self = this;
      let p;
      p = self.p;
      if (($ge($get(p, "health"), $get(p, "maxhp")) && !($T($get(p, "bleed"))))) {
        self.say($fmt1("Dr. %s looks you over. 'You'll live. For now.'", fill("{doctor_short}", self.world)), "talk");
        return null;
      }
      $set(p, "health", $get(p, "maxhp"));
      $set(p, "bleed", 0);
      $set(p, "dying", 0);
      $K(self.pass_time, self, [20], {quiet: true});
      self.say($fmt1("Twenty minutes of antiseptic and staples. (Health %d)", $get(p, "health")), "good");
      return null;
    },
    treat_condition: function () {
      const self = this;
      let p, psych, body, c;
      p = self.p;
      psych = (($826) => {
        const $r = [];
        let c;
        for (const $827 of $826) {
          c = $827;
          if (!((c === "coward" || c === "frightened" || c === "nightmares" || c === "shaky" || c === "paranoid" || c === "spiraling" || c === "doomed" || c === "lost_skill" || c === "haunted"))) continue;
          $r.push(c);
        }
        return $r;
      })($get(p, "conds"));
      body = (($828) => {
        const $r = [];
        let c;
        for (const $829 of $828) {
          c = $829;
          if (!((c === "bullet" || c === "ankle" || c === "arm" || c === "ribs" || c === "concussion"))) continue;
          $r.push(c);
        }
        return $r;
      })($get(p, "conds"));
      if ((!$T(psych) && !$T(body))) {
        self.say("'There's nothing wrong with you that leaving won't fix.'", "talk");
        return null;
      }
      c = $get(($T(body) ? body : psych), 0);
      $n.remove($get(p, "conds"), c);
      if ((c === "lost_skill")) {
        $set(p, "lost_skill", null);
      }
      $K(self.pass_time, self, [(2 * 60)], {quiet: true});
      self.say($fmt1("Two hours on the Infirmary couch. %s", $d(["bullet", "She digs the bullet out, and you scream, and then it's out.", "ankle", "Strapped and splinted.", "arm", "Set and splinted.", "ribs", "Strapped tight. Breathing hurts less.", "concussion", "Bed rest, of a kind."]).get(c, "Pills, and talking, and pills.")), "good");
      self.render();
      return null;
    },
    errand: function (mob) {
      const self = this;
      let e, st;
      e = $attr(mob, "errand");
      st = self.side.get($get(e, "id"));
      if ((st == null)) {
        $set(self.side, $get(e, "id"), $d(["state", "active"]));
        if ($T(self.errand_ready(e))) {
          self.finish_errand(mob, e);
          return null;
        }
        self.npc_say(mob, $get(e, "ask"));
        if (($get(e, "kind") === "rescue")) {
          self.trusted(mob.role);
          self.invite(mob);
        }
      } else if (($get(st, "state") === "done")) {
        self.npc_say(mob, "Thank you. I mean it.");
      } else if ($T(self.errand_ready(e))) {
        self.finish_errand(mob, e);
      } else {
        self.npc_say(mob, $get(e, "ask"));
      }
      return null;
    },
    errand_ready: function (e) {
      const self = this;
      let k;
      if ((self.side.get($get(e, "id"), $d([])).get("state") !== "active")) {
        return false;
      }
      k = $get(e, "kind");
      if ((k === "fetch" || k === "deliver")) {
        return $T($get(self.p, "items").get($get(e, "thing")));
      }
      if ((k === "pet")) {
        return $in(("pet:" + $get(e, "id")), self.flags);
      }
      if ((k === "fix")) {
        return $in("scrubbed", self.flags);
      }
      if ((k === "rescue")) {
        return $in(("rescued:" + $get(e, "id")), self.flags);
      }
      return false;
    },
    finish_errand: function (mob, e) {
      const self = this;
      $set($get(self.side, $get(e, "id")), "state", "done");
      if ($in($get(e, "kind"), ["fetch", "deliver"])) {
        self.take_item($get(e, "thing"));
      }
      self.npc_say(mob, $get(e, "thanks"));
      if ($T($get(e, "pay"))) {
        { const $831 = self.p, $832 = "credits"; $set($831, $832, $iadd($get($831, $832), $get(e, "pay"))); }
        self.say($fmt1("You get %d credits.", $get(e, "pay")), "gold");
      }
      self.trusted($get(e, "giver"));
      if (($get(e, "id") === "cat")) {
        self.trusted("widow");
      }
      self.lose_stress(1);
      self.sound.play("gold");
      return null;
    },
    catch_pet: function (mob) {
      const self = this;
      let e, _;
      e = mob.pet;
      if ($T($K(self.check, self, ["Speed", ["Zoology", "Athletics"]], {label: "catching the cat", stress: false}))) {
        $n.remove(self.area.mobs, mob);
        self.flags.add(("pet:" + $get(e, "id")));
        self.say("You scoop up Mister Buttons, who is wet and furious and alive. One white foot.", "good");
        self.sound.play("gold");
      } else {
        self.say("The cat slips out from under your hands and hisses at you from the dark.", "info");
        for (let $834 = 0, $834e = 3; $834 < $834e; $834 += 1) {
          _ = $834;
          self.drift(mob);
        }
      }
      self.end_turn();
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, p, role, key, text, e;
      a = self.area;
      p = self.p;
      role = p.get("companion");
      if (((role === "pilot") && (a.kind !== "dungeon") && (self.side.get("pilot", $d([])).get("state") === "active"))) {
        self.flags.add("rescued:pilot");
        $set($get(self.side, "pilot"), "state", "done");
        e = (($835) => {
          let e;
          for (const $836 of $835) {
            e = $836;
            if (!(($get(e, "id") === "pilot"))) continue;
            return e;
          }
          return $stop();
        })($get(self.world, "errands"));
        self.say(fill($fmt1("The pilot blinks at the lights. '%s'", $get(e, "thanks")), self.world), "talk");
        self.trusted("pilot");
      }
      key = $fmt("arrive:%s", [a.key]);
      if ($in(key, self.flags)) {
        return null;
      }
      self.flags.add(key);
      text = $d([["dun", "dig", 1], "The shaft foot: a cavern of blue ice, four kilometres down. Your breath freezes on your face. Scratched into the ice by the lift, over and over: 4190.", ["dun", "dig", 2], "The breach. The ice here is ribbed, like the inside of a chest, and there are faces in it.", ["dun", "dig", 3], "The Reliquary. The walls are wet and warm and they move, very slowly, in and out. You're inside something's throat. At the bottom of it, something sings.", ["dun", "magdalene", 1], "The Magdalene's hold: no air, no gravity worth the name, no light but yours. Frost on everything. Frost on the crew.", ["dun", "sector7", 1], "Sector 7. The dorms where the Dig crew slept. Somebody wrote on every wall, in something brown: 4190.", ["dun", "under", 2], "The reactor deck. A Geiger counter on the wall clicks like rain."]).get(a.key);
      if ($T(text)) {
        self.say(text, "bad");
        $K(self.gain_stress, self, [($in($get(a.key, 1), ["dig", "sector7"]) ? 1 : 0)], {quiet: true});
      }
      return null;
    },
    launch: $f(function (rip = false) {
      const self = this;
      let p, lost, ok, hold, n, r;
      p = self.p;
      lost = [];
      if ($T(rip)) {
        self.say("You fire the main drive with the clamps still on. The Patience screams. Metal tears.", "bad");
        ok = $K(self.check, self, ["Intellect", ["Piloting", "Hyperspace"]], {label: "ripping free"});
        hold = $b.list(self.aboard);
        random.shuffle(hold);
        n = ($T(self.crit) ? 0 : ($T(ok) ? Math.floor($b.len(hold) / 3) : Math.floor(($b.len(hold) + 1) / 2)));
        lost = $slice(hold, null, n);
        for (const $839 of lost) {
          r = $839;
          $n.remove(self.aboard, r);
          $n.append(self.dead, r);
        }
        if ($T(lost)) {
          self.say($fmt("The hold breaches. %s %s gone.", [$n.join(", ", (($840) => {
            const $r = [];
            let r;
            for (const $841 of $840) {
              r = $841;
              $r.push($get($get($get(self.world, "people"), r), "first"));
            }
            return $r;
          })(lost)), (($b.len(lost) === 1) ? "is" : "are")]), "bad");
        }
      }
      if (($T(p.get("companion")) && !$in($get(p, "companion"), self.aboard))) {
        $n.append(self.aboard, $get(p, "companion"));
      }
      self.flags.add("won");
      self.lost_in_launch = lost;
      self.save();
      self.sound.play("quest");
      self.render();
      self.shell.after(800, $attr(self, "show_won"));
      return null;
    }, ["rip"]),
    rating: function () {
      const self = this;
      let w, saved, living;
      w = self.world;
      saved = (($842) => {
        const $r = [];
        let r;
        for (const $843 of $842) {
          r = $843;
          if (!(!$eq(r, $get(w, "mimic")))) continue;
          $r.push(r);
        }
        return $r;
      })(self.aboard);
      living = (($844) => {
        const $r = [];
        let r;
        for (const $845 of $844) {
          r = $845;
          if (!((!$in(r, self.dead) && !$in(r, self.taken) && !$eq(r, $get(w, "mimic")) && (r !== "foreman")))) continue;
          $r.push(r);
        }
        return $r;
      })(SAVEABLE);
      return ((((1 + (($b.len(saved) * 2) >= $b.len(living))) + ($in("tooth_home", self.flags) && $in("sealed", self.flags))) + $in("broadcast", self.flags)) + ($in("skin_dead", self.flags) || ($in("unmasked", self.flags) && !$in($get(w, "mimic"), self.aboard))));
    },
    show_won: function () {
      const self = this;
      let w, p, stars, saved, lines;
      w = self.world;
      p = self.p;
      stars = self.rating();
      saved = (($846) => {
        const $r = [];
        let r;
        for (const $847 of $846) {
          r = $847;
          if (!(!$eq(r, $get(w, "mimic")))) continue;
          $r.push(r);
        }
        return $r;
      })(self.aboard);
      lines = ["THE PATIENCE CASTS OFF", "", "Lazarus Deep falls away behind you: a ring of lights on", "the ice, getting smaller, and then just the ice.", ""];
      if ($T(saved)) {
        lines = $iadd(lines, wrap($fmt1("In the hold: %s.", $n.join(", ", (($848) => {
          const $r = [];
          let r;
          for (const $849 of $848) {
            r = $849;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })(saved))), 60));
      } else {
        $n.append(lines, "The hold is empty. It's just you.");
      }
      $n.append(lines, "");
      if ($in($get(w, "mimic"), self.aboard)) {
        lines = $iadd(lines, wrap(fill("Three days out, someone wakes in the hold to find {mimic_full} standing over the cryopods, humming. You took it with you. Wherever you're going, it's going too.", w), 60));
      } else if ($in("skin_dead", self.flags)) {
        $n.append(lines, "The Second Skin is ash on a deck you'll never");
        $n.append(lines, "walk again.");
      }
      if (($in($get(w, "mimic"), self.aboard) || $in("skin_dead", self.flags))) {
        $n.append(lines, "");
      }
      if (($in("tooth_home", self.flags) && $in("sealed", self.flags))) {
        lines = $iadd(lines, wrap("Four kilometres down, under the rubble, something with its tooth back settles into sleep. It will wake. Not for a long time.", 60));
      } else if ($in("sealed", self.flags)) {
        lines = $iadd(lines, wrap("The Dig is buried. But the Reliquary is missing a tooth, and it knows where the tooth went.", 60));
      } else if ($T($get(p, "items").get("the tooth"))) {
        lines = $iadd(lines, wrap("The Tooth is in your locker. It hums. Halvorsen-Kade would pay anything for it. So would the thing it belongs to.", 60));
      } else {
        lines = $iadd(lines, wrap("Under the ice, the Psalm goes on. Someone else will come. Someone always comes.", 60));
      }
      $n.append(lines, "");
      if ($in("broadcast", self.flags)) {
        lines = $iadd(lines, wrap("Directive 9 is on every newsfeed on the Rim. Halvorsen-Kade has a lot of explaining to do, and lawyers to do it.", 60));
      } else {
        lines = $iadd(lines, wrap("Halvorsen-Kade will say there was an accident. Nobody will say otherwise. Nobody who was there.", 60));
      }
      lines = $iadd(lines, ["", $fmt1("Rating: %s", $add($mul("*", stars), $mul(".", (5 - stars)))), $fmt("Crew: %s survived; %d lost.", [$get(p, "name"), $b.len(self.crew_lost)]), "", "Press N for a new station."]);
      self.overlay = "won";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    due_diligence: function () {
      const self = this;
      if (($in("won", self.flags) || $in("doom", self.flags))) {
        return null;
      }
      self.doom(($in("broadcast", self.flags) ? "witness" : "due"));
      return null;
    },
    doom: function (how) {
      const self = this;
      let w, text;
      if ((self.overlay === "doom")) {
        return null;
      }
      w = self.world;
      self.flags.add("doom");
      self.flags.add(("doom:" + how));
      self.busy = false;
      self.menu = null;
      self.end_talk();
      self.overlay = "doom";
      if ((how === "crew")) {
        text = "THE LAST POD\n\nThe Patience's crew are gone, all four of them.\nThe tug sits clamped to the ring, its cryopods\nopen and empty, until the Due Diligence comes\nand Asset Recovery goes aboard.\n\nIn the walls, the Psalm.";
      } else if ((how === "witness")) {
        text = "THE DUE DILIGENCE\n\nShe docks at eight, on the dot. Asset Recovery\ncomes through the airlocks in black armour.\nBut the whole Rim is watching now: a news feed\nfrom Kessler Point, ships on the way, a senator\nasking questions. They take everyone off the\nice, alive, into custody. Witnesses.\n\nIt's not a rescue. But you're alive.";
      } else {
        text = fill($fmt1("THE DUE DILIGENCE\n\nShe docks at eight, on the dot. Asset Recovery\ncomes through the airlocks in black armour,\nand goes from module to module, very\nmethodically. Directive 9 is very clear about\nwitnesses.\n\nThe official report will say there was an\naccident on Lazarus Deep. There were no\nsurvivors. %s", (!$in("tooth_home", self.flags) ? "\n\nThe Tooth goes home with them, to the\nCompany. It hums all the way." : "")), w);
      }
      self.overlay_text = (text + "\n\nPress N for a new station.");
      self.sound.play("horror");
      self.render();
      return null;
    },
    journal: function () {
      const self = this;
      let w, p, lines, left, cid, gone, dead, errs, e, wrapped, ln, st, who;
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
      left = (DUE - self.turn);
      $n.append(lines, ((left > 0) ? $fmt("The Due Diligence docks in %d hours %d minutes (Day 4, 20:00).", [Math.floor(left / 60), $modn(left, 60)]) : "The Due Diligence is here."));
      $n.append(lines, "");
      for (const $850 of self.clues) {
        cid = $850;
        $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
      }
      $n.append(lines, "");
      $n.append(lines, ("Evidence: " + $or($n.join(", ", (($851) => {
        const $r = [];
        let e;
        for (const $852 of $851) {
          e = $852;
          $r.push(fill($get(EVIDENCE, e), w));
        }
        return $r;
      })(self.evidence)), () => "none yet")));
      if ($T(self.aboard)) {
        lines = $iadd(lines, ["", $add(("Waiting in the Patience's hold: " + $n.join(", ", (($853) => {
          const $r = [];
          let r;
          for (const $854 of $853) {
            r = $854;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })(self.aboard))), $fmt1(" (%d of 8)", $b.len(self.aboard)))]);
      }
      if ($T($get(p, "trust"))) {
        lines = $iadd(lines, ["", $add(("People who trust you: " + $n.join(", ", (($855) => {
          const $r = [];
          let r;
          for (const $856 of $855) {
            r = $856;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })($get(p, "trust")))), ($T($get(p, "companion")) ? $fmt1("; %s is with you.", $get($get($get(w, "people"), $get(p, "companion")), "first")) : ""))]);
      }
      gone = (($857) => {
        const $r = [];
        let r;
        for (const $858 of $857) {
          r = $858;
          $r.push($get($get($get(w, "people"), r), "name"));
        }
        return $r;
      })(self.taken);
      if ($T(gone)) {
        lines = $iadd(lines, ["", ("Missing: " + $n.join(", ", gone))]);
      }
      dead = (($859) => {
        const $r = [];
        let r;
        for (const $860 of $859) {
          r = $860;
          $r.push($get($get($get(w, "people"), r), "name"));
        }
        return $r;
      })(self.dead);
      if ($T(dead)) {
        lines = $iadd(lines, ["", ("Dead: " + $n.join(", ", dead))]);
      }
      errs = [];
      for (const $861 of $get(w, "errands")) {
        e = $861;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((st === "active")) {
          who = $get($get($get(w, "people"), $get(e, "giver")), "name");
          $n.append(errs, $mod($get($d(["tags", "Find Tomas Iwu's dog tags in Sector 7 for %s", "ring", "Find Annika Brandt's ring in Sector 7 for %s", "cat", "Find Mister Buttons in Reclamation for %s", "insulin", "Get %s's insulin from the doctor", "filter", "Fit a scrubber filter in the Underdeck for %s", "pilot", "Get %s out of Reclamation, up to the Ring"]), $get(e, "id")), who));
        }
      }
      if ($T(errs)) {
        lines = $iadd(lines, $add(["", "Promises:"], (($862) => {
          const $r = [];
          let s;
          for (const $863 of $862) {
            s = $863;
            $r.push(("  " + s));
          }
          return $r;
        })(errs)));
      }
      wrapped = [];
      for (const $864 of lines) {
        ln = $864;
        wrapped = $iadd(wrapped, $or(wrap(ln, 64), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, w, lines, crew, wrapped, ln;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      w = $get(p, "weapon");
      lines = [$fmt("%s: %s, %s", [$get(p, "name"), $get(p, "class"), $get(p, "spec")]), "", $n.join("  ", (($865) => {
        const $r = [];
        let s;
        for (const $866 of $865) {
          s = $866;
          $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
        }
        return $r;
      })(STATS)), $n.join("  ", (($867) => {
        const $r = [];
        let s;
        for (const $868 of $867) {
          s = $868;
          $r.push($fmt("%s Save %d", [s, $get($get(p, "saves"), s)]));
        }
        return $r;
      })(SAVES)), "", $fmt("Health %d/%d   Wounds %d/%d   Stress %d (minimum %d)", [$max2(0, $or($get(p, "health"), () => 0)), $get(p, "maxhp"), $get(p, "wounds"), $get(p, "maxwounds"), $get(p, "stress"), $get(p, "minstress")]), $fmt("Armour: %s, AP %d%s", [$get(p, "armour"), $get(p, "ap"), (!($T($get(p, "ap"))) ? " (wrecked)" : "")]), $fmt("Weapon: %s%s", [w, (($in(w, WEAPONS) && $T($get(WEAPONS, w).shots)) ? $fmt(" (%d/%d loaded, %d reloads)", [$get(p, "guns").get(w, 0), $get(WEAPONS, w).shots, $get(p, "items").get($get(WEAPONS, w).ammo, 0)]) : "")]), $fmt1("Credits %d", $get(p, "credits")), ""];
      lines = $iadd(lines, $add(["Skills:"], (($869) => {
        const $r = [];
        let s, n;
        for (const $870 of $869) {
          const $871 = $u($870);
          s = $871[0];
          n = $871[1];
          $r.push($fmt("  %s +%d%s  (%s)", [s, $get(SKILL_BONUS, n), ($eq(s, p.get("lost_skill")) ? " LOST" : ""), $get($get(SKILLS, s), 2)]));
        }
        return $r;
      })($b.sorted($get(p, "skills").items(), null, null))));
      if ($T($get(p, "conds"))) {
        lines = $iadd(lines, $add(["", "Conditions:"], (($872) => {
          const $r = [];
          let c;
          for (const $873 of $872) {
            c = $873;
            $r.push(("  " + $get(CONDITIONS, c)));
          }
          return $r;
        })($get(p, "conds"))));
      }
      lines = $iadd(lines, ["", ("Trauma response: " + $get($get(CLASSES, $get(p, "class")), "trauma"))]);
      lines = $iadd(lines, ["", $fmt("Trinket: %s.  Patch: %s.", [$get(p, "trinket"), $get(p, "patch")])]);
      crew = (($874) => {
        const $r = [];
        let c;
        for (const $875 of $874) {
          c = $875;
          if (!(!$in(c, self.crew_lost))) continue;
          $r.push(c);
        }
        return $r;
      })($get(self.world, "crew"));
      lines = $iadd(lines, ["", $fmt1("Still in cryo aboard the Patience: %s.", $or($n.join(", ", crew), () => "nobody"))]);
      lines = $iadd(lines, ["", "Any key closes."]);
      wrapped = [];
      for (const $876 of lines) {
        ln = $876;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Journal", $attr(self, "journal")], ["Your crew member", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Reload", $attr(self, "reload")], ["Use something", $attr(self, "use_menu")]];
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
      if ((($T(m) && !$T(m.ally)) || $in([x, y], a.links))) {
        return false;
      }
      return $and(self.can_stand(x, y), () => !(t === "stairs_up" || t === "stairs_down" || t === "exit" || t === "crevasse" || t === "rad" || t === "steam" || t === "breach" || t === "sludge"));
    },
    light_radius: function () {
      const self = this;
      let a, p, light, ph;
      { const $877 = self.area, $878 = self.p;
        a = $877;
        p = $878;
      }
      light = 2;
      if (($T($get(p, "items").get("flashlight")) || $T($get(p, "items").get("headlamp")))) {
        light = 7;
      } else if ($in("chem", $get(p, "on"))) {
        light = 4;
      }
      if ($in("flare", $get(p, "on"))) {
        light = Math.max(light, 10);
      }
      if ($in("eyes", $get(p, "conds"))) {
        light = Math.max(1, (light - 3));
      }
      if ($T(a.dark)) {
        return light;
      }
      if ((a.kind !== "city")) {
        return null;
      }
      ph = self.phase();
      if ((ph === "day")) {
        return null;
      }
      return Math.max(light, ((ph === "dawn" || ph === "dusk") ? 12 : 5));
    },
    mob_tile: function (m) {
      const self = this;
      let cold, name;
      if ($T(m.down)) {
        return "corpse";
      }
      if (!($T($get(self.p, "goggles")))) {
        return m.tile;
      }
      cold = $or(m.mimic, () => $and(m.kind, () => $in("cold", $get(MONSTERS, m.kind).traits)));
      if (($T(m.mimic) && !$T(m.kind) && !$in("goggled", self.flags))) {
        self.flags.add("goggled");
        self.say(fill("Through the goggles, everyone glows: warm, orange, alive. Except {mimic_full}, who is the same cold blue as the walls.", self.world), "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      name = $add(($T(cold) ? "cold_" : "warm_"), m.tile);
      return ($in(name, self.tile_names) ? name : m.tile);
    },
    MAP_LABEL_ZOOM: 7,
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#e0a040" : ((t === "lamp") ? "#f0e0a0" : $get(self.avg, t)));
    },
    map_label: function (a, x, y) {
      const self = this;
      return $in([x, y], a.links);
    },
    map_title: function (a) {
      const self = this;
      return "The Ring   (orange: hatches and ways down; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, here, near, left, w, lines, things, n, v, cond, k, label;
      p = self.p;
      a = self.area;
      here = ((a.kind !== "city") ? a.name : ("The Ring: " + district(...self.pos)));
      near = (($880) => {
        const $r = [];
        let dx, dy;
        for (const $881 of $880) {
          const $882 = $u($881);
          dx = $882[0];
          dy = $882[1];
          if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
          $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($T(near) && (a.kind === "city"))) {
        here = $iadd(here, (", by " + $get(near, 0)));
      }
      self.shell.set_status(cap(here));
      left = (DUE - self.turn);
      self.shell.set_clock($fmt("%s   (%s)", [self.date_text(), ((left > 0) ? $fmt("Due Diligence in %dh %02dm", [Math.floor(left / 60), $modn(left, 60)]) : "THE DUE DILIGENCE IS HERE")]));
      w = $get(p, "weapon");
      lines = [$get(p, "name"), $fmt("%s, %s", [$get(p, "class"), $get(p, "spec")]), "", $fmt("Health %2d/%-2d", [$max2(0, $or($get(p, "health"), () => 0)), $get(p, "maxhp")]), $fmt("Wounds %d/%d", [$get(p, "wounds"), $get(p, "maxwounds")]), $fmt("Stress %d (min %d)", [$get(p, "stress"), $get(p, "minstress")]), $fmt("Armour %s, AP %d", [$get(p, "armour"), $get(p, "ap")]), $fmt1("Credits %d", $get(p, "credits")), ""];
      if (($in(w, WEAPONS) && $T($get(WEAPONS, w).shots))) {
        $n.append(lines, $fmt("%s %d/%d (+%d)", [w, $get(p, "guns").get(w, 0), $get(WEAPONS, w).shots, $get(p, "items").get($get(WEAPONS, w).ammo, 0)]));
      } else {
        $n.append(lines, $fmt1("In hand: %s", w));
      }
      if (($T(a.vacuum) && ($get(p, "class") !== "Android"))) {
        $n.append(lines, $fmt1("Air: %d min", $get(p, "air")));
      }
      $n.append(lines, "");
      things = [];
      for (const $883 of $b.sorted($get(p, "items").items(), null, null)) {
        const $884 = $u($883);
        n = $884[0];
        v = $884[1];
        if (($T(v) && !$in(n, AMMO) && !$eq(n, w))) {
          $n.append(things, $fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
      }
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($885) => {
          const $r = [];
          let t;
          for (const $886 of $885) {
            t = $886;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      if ($T($get(p, "companion"))) {
        lines = $iadd(lines, ["", $fmt1("With you: %s", $get($get($get(self.world, "people"), $get(p, "companion")), "first"))]);
      }
      if ($T(self.aboard)) {
        lines = $iadd(lines, ["", $fmt1("In the hold: %d", $b.len(self.aboard))]);
      }
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "out"))) {
        $n.append(cond, "UNCONSCIOUS");
      }
      if ($T($get(p, "dying"))) {
        $n.append(cond, $fmt1("DYING (%d)", $get(p, "dying")));
      }
      if ($T($get(p, "bleed"))) {
        $n.append(cond, $fmt1("BLEEDING %d", $get(p, "bleed")));
      }
      if ($T($get(p, "burning"))) {
        $n.append(cond, "ON FIRE");
      }
      if ($T($get(p, "punctured"))) {
        $n.append(cond, "SUIT PUNCTURED");
      }
      if ($T($get(p, "held"))) {
        $n.append(cond, "HELD");
      }
      if ($T(self.air_bad())) {
        $n.append(cond, "BAD AIR");
      }
      for (const $887 of [["adrenaline", "ADRENALINE"], ["stim", "STIMPAK"], ["overwhelmed", "OVERWHELMED"], ["cryosick", "CRYOSICK"], ["sedated", "SEDATED"], ["rage", "RAGE"], ["heart", "HEART"], ["sick", "SICK"]]) {
        const $888 = $u($887);
        k = $888[0];
        label = $888[1];
        if ($in(k, $get(p, "on"))) {
          $n.append(cond, label);
        }
      }
      cond = $iadd(cond, (($889) => {
        const $r = [];
        let c;
        for (const $890 of $889) {
          c = $890;
          $r.push($get($n.split($get(CONDITIONS, c), ":"), 0));
        }
        return $r;
      })($get(p, "conds")));
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = (!$in("won", self.flags) ? ((a.lead === "dig") ? "dig" : $get(TUNE_OF, a.kind)) : "inside");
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
      self.open_menu("Abandon this station and start again?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
  });
  $M.Game = Game;
  an = (s) => {
    let vowel;
    vowel = ($in($slice(s, null, 1), "aeiou") && !($n.startswith(s, ["uni", "use", "eu"])));
    return $add(($T(vowel) ? "an " : "a "), s);
  };
  $M.an = an;
}
