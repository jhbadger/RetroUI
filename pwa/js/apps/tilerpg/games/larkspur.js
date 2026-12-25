// Written by tools/port_tilerpg.py from the Python TileRPG game larkspur: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, namedtuple, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, wrap, art_pixels, disc, grid_of, rect, shade, speckle, F, MONO, keys, SAVE_FILE, DAY, START, DOWAGER, INSPECTION, PARTY, PHANTOM_HOUR, WEEKDAYS, WALKABLE, OPAQUE, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, d66, ATTRS, MAID_TYPES, TYPE_ORDER, COLOR_TABLE, COLORS, roll_color, QUALITIES, SUB_QUALITIES, roll_quality, ROOTS, EXPLOSIONS, POWERS, POWER_NAMES, WEAPONS, UNIFORM, roll_maid, MASTER_TYPES, MASTER_QUALITIES, POWER_SOURCES, master_age, roll_master, FAVOR, ITEMS, MEALS, CAKE_BASE, FLAVOURS, PRESENTS, STOLEN, Trouble, MONSTERS, FIRST_M, FIRST_F, SURNAMES, MAID_FIRST, SCENTS, SNACKS, person_name, BYES, HEALTH, MAID_SHAPE, MAID_EXTRAS, QUALITY_LOOKS, SKIN, maid_art, PERSON_SHAPES, EYE, person, PEOPLE, ART, FLOOR_ITEMS, grass, boarding, bricks, flags, papered, draw_terrain, THEME_NAMES, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, HOUSE, CORRIDORS, GRAND_HALL, ATTIC_STAIRS, CELLAR_STAIRS, MAZE_GATE, SITES, INDOOR_SITES, district, make_city, ROOMS, ROOM_TILES, make_interior, ROLES, MAIDS, SUSPECTS, SHOPS, make_people, make_person, pronouns, fill, TOPICS, ROLE_TALK, MAID_TALK, WISHES, NIGHTS, CARD_TEXT, MOTIVES, phantom_tells, ERRANDS, MAID_ERRANDS, EVENTS, AUTO_EVENTS, Lead, LEADS, THEMES, LEVEL_NAMES, STASH_PLACES, LORE, generate_world, Area, Mob, make_monster, role_talk, make_dungeon, maze_grid, CLUES, MUSIC, TUNE_OF, TITLE, BANNER, BANNER_FONT, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, an;
  datetime = $req("datetime");
  $M.datetime = datetime;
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
  rect = $req("art").rect;
  shade = $req("art").shade;
  speckle = $req("art").speckle;
  $M.art_pixels = art_pixels;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.rect = rect;
  $M.shade = shade;
  $M.speckle = speckle;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "larkspur";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2001, 1, 1, 6, 0);
  $M.START = START;
  DOWAGER = ((6 * DAY) + (8 * 60));
  $M.DOWAGER = DOWAGER;
  INSPECTION = ((6 * DAY) + (9 * 60));
  $M.INSPECTION = INSPECTION;
  PARTY = ((6 * DAY) + (11 * 60));
  $M.PARTY = PARTY;
  PHANTOM_HOUR = 1;
  $M.PHANTOM_HOUR = PHANTOM_HOUR;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  WALKABLE = new $S(["lawn", "path", "flowers", "marble", "runner", "parquet", "mud", "lamp", "lamppost", "bridge", "door", "gate_open", "stairs_cellar", "stairs_attic", "maze_gate", "rug", "floor", "tiles", "carpet", "boards", "exit", "stairs_down", "stairs_up", "dfloor", "cobweb", "puddle", "hay"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["stone", "wall_room", "hedge", "tree", "pillar", "glasshouse", "henhouse", "lodge", "statue"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  CITY_GROUND = new $S(["lawn", "path", "flowers", "marble", "runner", "parquet", "mud", "lamp", "lamppost", "bridge", "rug"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "tiles", "carpet", "boards"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "cobweb", "puddle", "hay", "stairs_up", "stairs_down"]);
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
  d66 = (rng = random) => {
    return $add($mul(rng.randint(1, 6), 10), rng.randint(1, 6));
  };
  $M.d66 = d66;
  ATTRS = ["Athletics", "Affection", "Skill", "Cunning", "Luck", "Will"];
  $M.ATTRS = ATTRS;
  MAID_TYPES = $d(["Cute", ["Luck", "Athletics", "childish, young, innocent and sweet"], "Glamorous", ["Cunning", "Will", "charming, coquettish, a little dangerous"], "Pure", ["Affection", "Cunning", "maidenly, clean, a bit fragile"], "Cool", ["Skill", "Affection", "composed, unflappable, doll-like"], "Boyish", ["Athletics", "Skill", "wild, energetic, at first glance a boy"], "Heroine", ["Will", "Luck", "earnest, single-minded, tries her very best"]]);
  $M.MAID_TYPES = MAID_TYPES;
  TYPE_ORDER = ["Cute", "Glamorous", "Pure", "Cool", "Boyish", "Heroine"];
  $M.TYPE_ORDER = TYPE_ORDER;
  COLOR_TABLE = [["Red", "Purple", "Orange", "Pink", "Brown", "Vermillion"], ["Purple", "Blue", "Green", "Sky Blue", "Navy", "Indigo"], ["Orange", "Green", "Yellow", "Cream", "Beige", "Gold"], ["Pink", "Sky Blue", "Cream", "White", "Gray", "Silver"], ["Brown", "Navy", "Beige", "Gray", "Black", "Metallic"], ["Vermillion", "Indigo", "Gold", "Silver", "Metallic", "Rainbow"]];
  $M.COLOR_TABLE = COLOR_TABLE;
  COLORS = $d(["Red", "#c02a30", "Purple", "#7a3a9a", "Orange", "#e07a20", "Pink", "#f08ab0", "Brown", "#7a4a2a", "Vermillion", "#e04a2a", "Blue", "#2a5ac0", "Green", "#3a8a3a", "Sky Blue", "#7ab8e8", "Navy", "#1a2a5a", "Indigo", "#3a2a7a", "Yellow", "#e8d040", "Cream", "#f0e6c0", "Beige", "#c8b088", "Gold", "#d0a020", "White", "#f4f4f4", "Gray", "#8a8a8a", "Silver", "#c0c4cc", "Black", "#1e1e22", "Metallic", "#8aa0b0", "Rainbow", "#e05ab0"]);
  $M.COLORS = COLORS;
  roll_color = (rng = random) => {
    return $get($get(COLOR_TABLE, rng.randint(0, 5)), rng.randint(0, 5));
  };
  $M.roll_color = roll_color;
  QUALITIES = $d([11, ["Glasses", "You wear glasses, and can't wear contact lenses."], 12, ["Freckles", "You have freckles."], 13, ["Sickly", "You have a delicate constitution, which doesn't slow you down a bit."], 14, ["Quiet", "You have a cool, subtle demeanour."], 15, ["Easygoing", "You take things slow and calm, at your own pace."], 16, ["Neat Freak", "You can't let the tiniest bit of dirt go unnoticed. (+1 to the die cleaning)"], 21, ["Brown Skin", "Your skin is a deep brown."], 22, ["Albino", "You're very pale, hair and all."], 23, ["Shy", "You're very shy. Strangers get nothing out of you at first."], 24, null, 25, ["Overactive Imagination", "You're often lost in a world of your own."], 26, ["Greedy", "You'll do anything for money. (Double wages)"], 31, ["Elf Ears", "You have long, pointed ears."], 32, ["Nekomimi", "You have the ears (and the tail) of a cat. Animals trust you. (+1 to the die with animals)"], 33, ["Android", "You're not human, but a human-looking robot. Parts of you are very obviously artificial."], 34, ["Vampire", "You're a vampire, with long fangs. Be sure to act... vampiric."], 35, ["Princess", "You're secretly the daughter of a family grander than the Master's."], 36, ["Angel/Devil", "You're a being from another world, here to judge good and evil."], 41, "Uniform", 42, "Symbol", 43, "Delinquent", 44, "Accent", 45, "Hairstyle", 46, "Accessory", 51, "Relationship", 52, "Criminal", 53, "Injury", 54, null, 55, "Dark Past", 56, null, 61, "Secret Job", 62, "Membership", 63, "Shapeshifter", 64, "Monster", 65, "Magic", 66, "Absurd"]);
  $M.QUALITIES = QUALITIES;
  SUB_QUALITIES = $d(["Uniform", [["Tights", "Tights of some colour instead of a skirt."], ["China Dress", "A cheongsam maid uniform."], ["Armour", "Your maid uniform is a stylish suit of metal armour."], null, null, ["Kappougi", "A Japanese-style uniform, kimono and apron."]], "Symbol", $b.tuple((($9) => {
    const $r = [];
    let s, d;
    for (const $10 of $9) {
      const $11 = $u($10);
      s = $11[0];
      d = $11[1];
      $r.push([$fmt1("%s Mark", s), $fmt1("Your headdress bears a %s.", d)]);
    }
    return $r;
  })([["Skull", "skull"], ["Bat", "bat"], ["Cross", "cross"], ["Yin-Yang", "yin-yang"], ["Star", "star"], ["Card Suit", "playing-card heart"]])), "Delinquent", [null, null, ["Sunglasses", "You wear sunglasses. Even at night."], ["Bad Expression", "You always look about to kick someone. First meetings are hard."], null, ["Rough Speak", "You talk like a gangster."]], "Accent", [["Southern Accent", "Y'all talk like a country bumpkin."], ["British Accent", "Frightfully British. Even for here."], null, ["Meow", "You sprinkle cat sounds in your speech, nya."], ["Knightly Speech", "Thou speakest as a knight of old."], ["Foreign Accent", "You're from far away, and it shows."]], "Hairstyle", [["Long Ringlets", "Your hair is in long ringlets."], ["Dumplings", "Your hair has dumplings on top."], ["Mesh Cut", "A short, stylish mesh haircut."], ["Curly Hair", "Hair that defies gravity."], ["One Eye Hair", "Your hair hides one of your eyes."], ["Antenna Hair", "A lock of hair with a mind of its own."]], "Accessory", [null, ["Large Ribbon", "You wear a large ribbon in your hair."], ["Spikes", "Your uniform has spikes on it."], ["Chains", "Your uniform jangles with chains."], ["Black Gloves", "You wear black leather gloves."], ["Pet", "A small animal rides on your shoulder."]], "Relationship", [["Sibling", "You're the sister of %s."], ["Childhood Friends", "You grew up next door to %s."], ["Mentor", "You look up to %s as your mentor."], ["Friendly Rival", "You and %s are always competing."], null, ["Vengeance", "%s wronged you once. She may not even know it. You'll never forget."]], "Criminal", [null, null, null, null, ["Otaku", "You have an obsession you pursue with no regard for common sense."], null], "Injury", [["Patchwork", "You're covered in stitching scars."], ["One Eye", "You have one eye, and a dashing eyepatch."], null, null, ["Bandages", "You're wrapped in bandages that never come off."], null], "Dark Past", [["Former Delinquent", "You used to be a delinquent. Nobody here knows."], null, ["Amnesiac", "You don't remember being very young."], ["Bad Reputation", "You're a legend, for all the wrong reasons."], null, ["Runaway", "You left home without permission."]], "Secret Job", [null, ["Hacker", "You're secretly a hacker."], ["Mad Scientist", "You're secretly a mad scientist."], ["Pharmacist", "You have a pharmacist's skills."], ["Comic Artist", "You draw comics in your spare time."], ["Pro Creator", "You're a professional craftswoman on the side."]], "Membership", [["Evil Secret Society", "You belong to a society bent on world domination. They meet on Thursdays."], ["Secret Agency", "You're secretly a spy."], ["Eccentric Club", "You belong to a very peculiar club."], null, ["Shadow Clan", "You're a ninja of an ancient clan."], ["Undercover Official", "You're a government official, undercover."]], "Shapeshifter", [["Fox", "You're really a fox, ears and tail and all."], ["Spider", "You're really a spider. Extra arms help with the dusting."], ["Raven", "You're really a raven, with black wings."], ["Bunny", "You're really a bunny."], ["Tiger", "You're really a tiger, claws and all."], ["Snake", "You're really a snake."]], "Monster", [["Mermaid", "You're a mermaid. You love water."], ["Zombie", "You're technically dead. It hardly shows."], ["Werewolf", "You're a werewolf, at the full moon."], null, ["Ghost", "You're a ghost, of a maid who served here long ago."], ["Shinigami", "You're a death reaper, on holiday."]], "Magic", [["Priestess", "You work magic through religious ceremony."], ["Onmyouji", "You work magic with brush-written charms."], ["Fortuneteller", "You can see a little way into the future."], ["Western Magician", "You're a staff-wielding sorceress."], ["Devil Summoner", "You know how to summon demons. Small ones."], null], "Absurd", [["Alien", "You came here from outer space."], ["Cyborg", "You were turned into a cyborg by an evil secret society."], ["Runaway Ninja", "You ran away from your ninja village."], ["Magical Girl", "You came from a land of magic, to train."], ["Fairy", "You're one of the fae folk."], ["Mutant", "You've suffered a strange mutation."]]]);
  $M.SUB_QUALITIES = SUB_QUALITIES;
  roll_quality = (rng = random, taken = []) => {
    let q;
    while (true) {
      q = $get(QUALITIES, d66(rng));
      if ((q == null)) {
        continue;
      }
      if (typeof q === "string") {
        q = $get($get(SUB_QUALITIES, q), rng.randint(0, 5));
        if ((q == null)) {
          continue;
        }
      }
      if (!$in($get(q, 0), taken)) {
        return q;
      }
    }
    return null;
  };
  $M.roll_quality = roll_quality;
  ROOTS = [["Debts", "Your family ran up massive debts, and you came to work here to pay them off."], ["Orphan", "You're an orphan, taken in by the Master's family."], ["Hereditary Maid", "Your family has served Larkspur for generations."], ["Self Punishment", "To make up for your inexperience, you took up the work of a maid."], ["Business", "You're a maid for the wages. That's all."], ["Infiltrator", "An organization opposed to the Master sent you to spy. You haven't sent a report yet."], ["Loyalty", "You feel great loyalty to the Master."], ["Childhood Friend", "You were the Master's childhood friend."], ["Admirer of Maids", "You always admired maids, and worked hard to become one."], ["Returning a Favor", "The Master did you a great kindness once, and you came to repay it."], ["Distant Relative", "You're a distant relative of the Master's, put into the family's care."], ["Bridal Training", "You're a maid to learn how to run a household of your own one day."], ["Who Knows?", "You're really not sure how you ended up a maid."]];
  $M.ROOTS = ROOTS;
  EXPLOSIONS = [["Tantrum", "You lash out at everyone and everything, with pillows.", "tantrum"], ["Racing", "You commandeer the ride-on mower and go for a drive, at twice the speed limit.", "racing"], ["Teasing", "You start persistently tormenting the other maids.", "teasing"], ["Mischief", "You start playing tricks on the Master and the maids.", "mischief"], ["Running Away", "You run away from the house.", "running"], ["Complaining", "You complain, incessantly, to everyone.", "complaining"], ["Seclusion", "You go to your room and won't come out, not even for food.", "seclusion"], ["Crying", "You burst into tears.", "crying"], ["Rampage", "You run around the house knocking things over.", "rampage"], ["Shopping", "You ring the village shop and order things. Lots of things.", "shopping"], ["Sleep", "You fall asleep, wherever you are.", "sleep"], ["Binge", "You go crazy eating. Whatever there is.", "binge"], ["Prayer", "You escape into prayer, for protection from all this.", "prayer"], ["Spoiled Child", "You act like a spoiled child and make demands of the Master.", "spoiled"], ["Player Choice", "Whatever comes over you at the time.", "choice"]];
  $M.EXPLOSIONS = EXPLOSIONS;
  POWERS = $d(["Athletics", [["evasion", "Super Evasion", "Lose a contest? Take 1d6 Stress instead of what it would cost."], ["iron_wall", "Iron Wall", "Nothing can hurt the Master while you're beside them."], ["trespass", "Trespass", "For 1d6 Stress you can barge into any locked room."], ["nowhere", "Weapon From Nowhere", "The first blow in any contest is yours: they don't get to roll."], ["giant", "Giant Weapon", "+1 Athletics when you go on the attack."], ["retort", "Ultimate Retort", "Once a confrontation, 2 Stress wins an exchange outright."]], "Affection", [["tears", "Maiden's Tears", "2d6 Stress: a request that can't be refused (say PLEASE)."], ["world", "World for Two", "1d6 Stress: a moment with the Master nobody can intrude on (roll twice for the Favor)."], ["friendship", "Power of Friendship", "1d6 Stress to take 2d6 off another maid's, and win her over (say FRIEND)."], ["cooked", "Cooked With Love", "Whoever eats what you've cooked loses 1d6 Stress (and the Master is pleased: +1 Favor)."], ["windows", "Windows of the Soul", "You understand the Master best: +2 to all Favor gained."], ["gaze", "Passionate Gaze", "1d6 Stress for 1d3 Favor, with just a glance (say GAZE)."]], "Skill", [["lockpick", "Lock Picking", "You can get in anywhere, any time."], ["stalking", "Stalking", "Nobody you follow knows you're there: you see the Phantom's face."], ["lie", "Lie Detector", "1 Stress: anyone you ask about the Phantom has to tell you if they're lying."], ["menu", "Ultimate Menu", "+1 Skill for cooking."], ["cleaning", "Instant Cleaning", "+1 Skill for cleaning and laundry."], ["dress", "4-D Dress", "Once a day you can produce anything the house has from inside your uniform."]], "Cunning", [["punish", "Punishment", "When another maid makes a mistake, you get to punish her: her Favor, yours."], ["restraint", "Instant Restraint", "Win with Cunning against Athletics and they're restrained: caught."], ["coercion", "Coercion", "Win with Cunning and the loser takes twice the Stress."], ["trap", "Trap", "You can lay traps, and they work when you're not there."], ["fake_cry", "Fake Crying", "You can use Cunning when you'd use Affection."], ["mockery", "Mockery", "Whoever takes Stress from you takes 2 more."]], "Luck", [["karma", "Karma", "Defend with Luck; a roll of 10 or more sends twice the Stress back."], ["saw_it", "Saw It", "Once a day, you saw something: a clue (Use)."], ["teleport", "Teleport", "You can go anywhere in the house at once (Use)."], ["escape", "Escape", "You can always walk away from a contest, without a scratch."], ["foreboding", "Foreboding", "You know when something's about to happen."], ["chance", "Chance Meeting", "2 Stress: someone new turns out to be an old acquaintance."]], "Will", [["immune", "Immune to Pain", "Athletics can't Stress you in a contest."], ["adrenaline", "Crisis Adrenaline", "Spend 1d6 Favor to shed an Athletics roll of Stress (Use)."], ["persistence", "Persistence", "Whenever you take Stress, take 1 less."], ["tenacity", "Tenacity", "Once a day, you shrug off a Stress Explosion before it starts."], ["hard_work", "Hard Work", "+3 to the result of every Skill roll."], ["absolute", "Absolute Maid", "No penalties for your uniform, however it looks."]]]);
  $M.POWERS = POWERS;
  POWER_NAMES = (($12) => {
    const $r = new $D();
    let t, pid, name, text;
    for (const $13 of $12) {
      t = $13;
      for (const $14 of t) {
        const $15 = $u($14);
        pid = $15[0];
        name = $15[1];
        text = $15[2];
        $r.set(pid, [name, text]);
      }
    }
    return $r;
  })(POWERS.values());
  $M.POWER_NAMES = POWER_NAMES;
  WEAPONS = ["mop", "broom", "frying pan", "vase", "bare hands", "squeaky hammer", "wooden sword", "nunchucks", "shuriken", "book", "magic", "psychic powers", "a summoned spirit", "paper charms", "feather duster", "umbrella", "rolling pin", "tea tray"];
  $M.WEAPONS = WEAPONS;
  UNIFORM = [["headdress", 2], ["apron", 1], ["blouse", 1], ["skirt", 1], ["stockings", 1]];
  $M.UNIFORM = UNIFORM;
  roll_maid = (rng = random) => {
    let base, types, attrs, t, quals, _, best, tops, powers, up, down, table, pid;
    base = (($16) => {
      const $r = new $D();
      let a;
      for (const $17 of $16) {
        a = $17;
        $r.set(a, Math.floor(roll("2d6", rng) / 3));
      }
      return $r;
    })(ATTRS);
    types = (() => {
      const $r = [];
      let _;
      for (let $19 = 0, $19e = 2; $19 < $19e; $19 += 1) {
        _ = $19;
        $r.push($get(TYPE_ORDER, rng.randint(0, 5)));
      }
      return $r;
    })();
    attrs = $dict(base);
    for (const $20 of types) {
      t = $20;
      {
        const $21 = $get(MAID_TYPES, t);
        const $22 = $u($21);
        up = $22[0];
        down = $22[1];
        _ = $22[2];
      }
      { const $23 = attrs, $24 = up; $set($23, $24, ($get($23, $24) + 1)); }
      $set(attrs, down, Math.max(0, ($get(attrs, down) - 1)));
    }
    quals = [];
    for (let $25 = 0, $25e = 2; $25 < $25e; $25 += 1) {
      _ = $25;
      $n.append(quals, roll_quality(rng, (($26) => {
        const $r = [];
        let q;
        for (const $27 of $26) {
          q = $27;
          $r.push($get(q, 0));
        }
        return $r;
      })(quals)));
    }
    best = $b.max(attrs.values());
    tops = (($28) => {
      const $r = [];
      let a;
      for (const $29 of $28) {
        a = $29;
        if (!($eq($get(attrs, a), best))) continue;
        $r.push(a);
      }
      return $r;
    })(ATTRS);
    powers = [];
    for (let $30 = 0, $30e = (($b.sum(attrs.values()) <= 9) ? 2 : 1); $30 < $30e; $30 += 1) {
      _ = $30;
      table = $get(POWERS, rng.choice(tops));
      pid = $get($get(table, rng.randint(0, 5)), 0);
      while ($in(pid, powers)) {
        pid = $get($get(table, rng.randint(0, 5)), 0);
      }
      $n.append(powers, pid);
    }
    return $d(["base", base, "types", types, "attrs", attrs, "uniform", roll_color(rng), "hair", roll_color(rng), "eyes", roll_color(rng), "quals", (($31) => {
      const $r = [];
      let q;
      for (const $32 of $31) {
        q = $32;
        $r.push($b.list(q));
      }
      return $r;
    })(quals), "roots", rng.randrange($b.len(ROOTS)), "boom", rng.randrange($b.len(EXPLOSIONS)), "powers", powers, "weapon", rng.choice(WEAPONS), "age", (14 + roll("1d6", rng))]);
  };
  $M.roll_maid = roll_maid;
  MASTER_TYPES = [["Small Child", "2d6", "a small child, who knows nothing of the world outside"], ["Legitimate Child", "5+2d6", "still a child, just beginning to understand what it means to be the Master"], ["Layman", "8+2d6", "an ordinary person who came into Larkspur by chance"], ["Natural Born", "12+2d6", "young, and probably learned a few things wrong"], ["Aristocrat", "1d6*10+1d6", "born to it, and of excellent self-control"], ["Recluse", "1d6*10+1d6+10", "long since done with the world outside"]];
  $M.MASTER_TYPES = MASTER_TYPES;
  MASTER_QUALITIES = ["Glasses", "Sickly", "Royalty", "Quiet", "My Pace", "Neat Freak", "Brown Skin", "Albino", "Shy", "Imagination", "Noble Hair", "Hedonist", "Vampire", "Otaku", "Angel/Devil", "Capable Sibling", "Amnesiac", "Artist", "Evil Emperor", "Scientist", "Oracle", "Magician", "Priest", "Bishonen"];
  $M.MASTER_QUALITIES = MASTER_QUALITIES;
  POWER_SOURCES = $d([2, "None", 3, "Renown", 4, "Magical Power", 5, "Blood Ties", 6, "Military Might", 7, "Assets", 8, "Political Power", 9, "Mansion", 10, "Talent", 11, "Renown", 12, "Popularity"]);
  $M.POWER_SOURCES = POWER_SOURCES;
  master_age = (expr, rng) => {
    let n;
    if ($in("*", expr)) {
      n = $add($mul(rng.randint(1, 6), 10), rng.randint(1, 6));
      return (n + ($n.endswith(expr, "+10") ? 10 : 0));
    }
    return roll(expr, rng);
  };
  $M.master_age = master_age;
  roll_master = (rng) => {
    let t, quals;
    t = rng.randrange(6);
    quals = rng.sample(MASTER_QUALITIES, 2);
    return $d(["type", t, "age", $max2(6, master_age($get($get(MASTER_TYPES, t), 1), rng)), "quals", quals, "power", $b.sorted((() => {
      const $r = new $S();
      let _;
      for (let $34 = 0, $34e = 2; $34 < $34e; $34 += 1) {
        _ = $34;
        $r.add($get(POWER_SOURCES, roll("2d6", rng)));
      }
      return $r;
    })(), null, null), "favourite", $get(TYPE_ORDER, rng.randint(0, 5)), "boom", rng.randrange(($b.len(EXPLOSIONS) - 1)), "attrs", $dict((($35) => {
      const $r = new $D();
      let a;
      for (const $36 of $35) {
        a = $36;
        $r.set(a, Math.floor(roll("2d6", rng) / 4));
      }
      return $r;
    })(ATTRS), $d(["Will", 2])), "hair", roll_color(rng), "eyes", roll_color(rng)]);
  };
  $M.roll_master = roll_master;
  FAVOR = $d(["chore", "1d6", "moment", "2d6", "mission", "2d6", "big_mission", "3d6", "saved", "3d6", "hero", "4d6"]);
  $M.FAVOR = FAVOR;
  ITEMS = $d(["flour", ["flour: a bag of plain flour", 1], "sugar", ["sugar: caster sugar", 1], "butter", ["butter: a pound of best butter", 1], "eggs", ["eggs: a basket of eggs", 2], "cream", ["cream: a jug of double cream", 2], "strawberries", ["strawberries: a punnet of strawberries", 3], "chocolate", ["chocolate: a slab of dark chocolate", 3], "lemons", ["lemons: a bag of lemons", 2], "honey", ["honey: a jar of honey", 3], "earl grey", ["earl grey: a tin of the good tea", 3], "yarn", ["yarn: soft wool, in the Master's colour", 4], "paints", ["paints: a box of watercolours", 5], "kite kit", ["kite kit: sticks, string and silk", 5], "ribbon", ["ribbon: gift ribbon and wrapping paper", 2], "sewing kit", ["sewing kit: for torn uniforms", 3], "bell", ["bell: a little bell on a string (a trap)", 2], "batteries", ["batteries: a packet of batteries", 2], "fish", ["fish: a paper of sprats", 2], "lantern", ["lantern: a storm lantern, for the dark places", null], "candle", ["candle: a candle stub, for the dark places", null], "recipe book", ["recipe book: the Larkspur family recipe book", null], "spoons", ["spoons: the silver teaspoons", null], "portrait", ["portrait: the portrait of the founder", null], "slippers", ["slippers: the Master's slippers", null], "the Larkspur Star", ["the Larkspur Star: the family brooch, a sapphire the size of a quail's egg", null], "music box", ["music box: an old music box, wound down", null], "mended music box", ["mended music box: it plays again", null], "scarf", ["scarf: a hand-knitted scarf", null], "painting", ["painting: a watercolour of the family", null], "kite", ["kite: a silk kite, ready to fly", null], "scrapbook", ["scrapbook: Larkspur, by the people who live in it", null], "photo", ["photo: an old photograph, for the scrapbook", null], "medicine", ["medicine: honey and lemon, warm", null], "map", ["map: an old map of the hedge maze, marked with an X", null], "old coins", ["old coins: a pouch of old gold sovereigns", null], "locket", ["locket: a silver locket with a lock of hair inside", null], "egg", ["egg: an enormous speckled egg, warm to the touch", null], "letter", ["letter: a letter from the Master's parents", null], "teacup", ["teacup: a teacup, for an alien", null], "breakfast", ["breakfast: a breakfast tray, hot", null], "lunch", ["lunch: luncheon on a tray", null], "tea", ["tea: a tea tray: pot, cups, little cakes", null], "dinner", ["dinner: dinner under a silver dome", null], "practice cake", ["practice cake: a practice cake", null], "the cake", ["the cake: the birthday cake", null], "fresh uniform", ["fresh uniform: a clean, pressed uniform piece", null], "post", ["post: a letter, to go in the post", null], "baby dinosaur", ["baby dinosaur: a baby dinosaur, who thinks you're its mother", null]]);
  $M.ITEMS = ITEMS;
  MEALS = ["breakfast", "lunch", "tea", "dinner"];
  $M.MEALS = MEALS;
  CAKE_BASE = ["flour", "sugar", "butter", "eggs", "cream"];
  $M.CAKE_BASE = CAKE_BASE;
  FLAVOURS = $d(["strawberry", "strawberries", "chocolate", "chocolate", "lemon", "lemons", "honey", "honey", "earl grey", "earl grey"]);
  $M.FLAVOURS = FLAVOURS;
  PRESENTS = ["scarf", "painting", "kite", "scrapbook", "mended music box", "music box", "letter", "locket", "old coins", "baby dinosaur"];
  $M.PRESENTS = PRESENTS;
  STOLEN = ["recipe book", "spoons", "slippers", "portrait", "the Larkspur Star"];
  $M.STOLEN = STOLEN;
  Trouble = namedtuple("Trouble", "name tile level spirit ways attack traits hint beaten");
  $M.Trouble = Trouble;
  MONSTERS = $d(["dust", Trouble("dust bunny", "dust", 1, 0, ["Athletics", "Skill"], "Athletics", ["slow", "dust"], "a ball of fluff the size of a cat, and growing", "You sweep it up into nothing."), "mouse", Trouble("mouse", "mouse", 1, 2, ["Athletics", "Cunning", "Affection"], "Cunning", ["fast", "erratic", "animal"], "a mouse, quick as anything", "It scurries off outside, and won't be back."), "moth", Trouble("moth", "moth", 1, 1, ["Athletics", "Skill"], "Athletics", ["erratic"], "a moth with a taste for linen", "It flutters off out of a window."), "bat", Trouble("bat", "bat", 2, 4, ["Athletics", "Cunning", "Will"], "Will", ["fast", "erratic", "animal"], "a bat, squeaking in circles round your head", "It flaps off into the rafters and stays there."), "spider", Trouble("spider", "spider", 2, 5, ["Will", "Athletics", "Cunning"], "Will", ["slow"], "a spider as big as your hand", "You trap it under a teacup and put it outside."), "rat", Trouble("rat", "rat", 2, 6, ["Athletics", "Cunning"], "Athletics", ["animal"], "a rat with opinions", "It flees for the drains."), "raccoon", Trouble("raccoon", "raccoon", 2, 6, ["Cunning", "Affection", "Athletics"], "Cunning", ["animal", "erratic"], "a raccoon, wearing its own little mask", "It waddles off with dignity, and a biscuit."), "goose", Trouble("goose", "goose", 3, 8, ["Athletics", "Will", "Cunning"], "Athletics", ["fast", "animal"], "a goose. A GOOSE", "The goose honks once, magnificently, and leaves."), "knight", Trouble("clockwork knight", "knight", 3, 12, ["Athletics", "Cunning", "Skill"], "Athletics", ["slow", "boss"], "a suit of armour, clanking, with a key turning in its back", "Its key runs down. It stands to attention, and stops."), "doll", Trouble("laughing doll", "doll", 3, 10, ["Will", "Affection", "Cunning"], "Will", ["erratic"], "a porcelain doll, giggling, all by itself", "The doll stops laughing, and sniffs. It only wanted someone to play with."), "hen", Trouble("hen", "hen", 1, 3, ["Athletics", "Affection", "Cunning"], "Athletics", ["erratic", "animal", "catch"], "one of the hens, loose and loving it", "You tuck the hen under your arm."), "penguin", Trouble("penguin", "penguin", 2, 6, ["Affection", "Athletics", "Cunning"], "Athletics", ["fast", "animal", "catch"], "a penguin, a long way from anywhere", "The penguin sits down, and lets you pick it up."), "ninja", Trouble("ninja", "ninja", 3, 8, ["Athletics", "Cunning", "Will"], "Athletics", ["fast"], "a ninja, in black, on the stairs, in broad daylight", "The ninja bows, and vanishes in a puff of smoke."), "agent", Trouble("man in sunglasses", "agent", 3, 10, ["Cunning", "Will", "Athletics"], "Cunning", [], "a man in a dark suit and sunglasses, looking for someone", "He decides she isn't here after all, and leaves."), "wasp", Trouble("wasp", "wasp", 2, 3, ["Athletics", "Will"], "Will", ["fast", "erratic"], "a wasp, cross about something", "It loses interest in you.")]);
  $M.MONSTERS = MONSTERS;
  FIRST_M = ["Albert", "Arthur", "Barnaby", "Cecil", "Edmund", "Felix", "Gideon", "Hugo", "Jasper", "Laurence", "Montague", "Nigel", "Oliver", "Percy", "Rupert", "Sebastian", "Theodore", "Wilfred"];
  $M.FIRST_M = FIRST_M;
  FIRST_F = ["Agatha", "Beatrice", "Clementine", "Daisy", "Edith", "Florence", "Harriet", "Imogen", "Ivy", "Lavinia", "Mabel", "Nell", "Odette", "Pippa", "Rosalind", "Tilly", "Violet", "Winifred"];
  $M.FIRST_F = FIRST_F;
  SURNAMES = ["Ashby", "Bellweather", "Crumb", "Dimsdale", "Fairweather", "Gilbey", "Hargreaves", "Inchbald", "Jessop", "Kettering", "Lovelace", "Mortimer", "Nettlefold", "Oakes", "Pennyfeather", "Quill", "Rookwood", "Spragg", "Thistlewood", "Underhill", "Wexley", "Yarrow"];
  $M.SURNAMES = SURNAMES;
  MAID_FIRST = ["Akane", "Bianca", "Coco", "Delphine", "Emi", "Fleur", "Greta", "Hana", "Isolde", "Juno", "Kiki", "Lulu", "Mimi", "Nanami", "Ottilie", "Petra", "Rin", "Saffron", "Tamsin", "Yuki"];
  $M.MAID_FIRST = MAID_FIRST;
  SCENTS = ["lavender water", "violet cachous", "rosewater", "peppermint", "orange blossom", "talcum powder", "vanilla", "lily of the valley"];
  $M.SCENTS = SCENTS;
  SNACKS = ["toffee", "liquorice", "sherbet lemons", "ginger biscuits", "shortbread", "fudge", "humbugs", "jelly babies"];
  $M.SNACKS = SNACKS;
  person_name = (rng, sex) => {
    let first;
    first = rng.choice(((sex === "M") ? FIRST_M : FIRST_F));
    return $fmt("%s %s", [first, rng.choice(SURNAMES)]);
  };
  $M.person_name = person_name;
  BYES = ["Mind how you go.", "Off you pop.", "Back to work, then.", "Don't let the Head Maid catch you dawdling."];
  $M.BYES = BYES;
  HEALTH = ["Run off my feet. As usual.", "Very well, thank you for asking.", "Tired. It's a big house."];
  $M.HEALTH = HEALTH;
  MAID_SHAPE = ["................", "....dddddddd....", "...hhhhhhhhhh...", "...hhhhhhhhhh...", "...hkkkkkkkkh...", "...hkekkkkekh...", "...hkkkkkkkkh...", "....hkkookkh....", ".....ccaacc.....", "....cccaaccc....", "...kccaaaacck...", "...kcaaaaaack...", "....caaaaaac....", "...cccaaaaccc...", "....ll....ll....", "....ss....ss...."];
  $M.MAID_SHAPE = MAID_SHAPE;
  MAID_EXTRAS = $d(["cat", $d([[0, 3], "h", [0, 12], "h", [1, 3], "h", [1, 12], "h", [0, 4], "x", [0, 11], "x"]), "bunny", $d([[0, 4], "h", [0, 11], "h", [1, 4], "h", [1, 11], "h"]), "elf", $d([[4, 2], "k", [5, 2], "k", [4, 13], "k", [5, 13], "k", [3, 1], "k", [3, 14], "k"]), "glasses", $d([[5, 4], "g", [5, 6], "g", [5, 9], "g", [5, 11], "g", [5, 7], "g", [5, 8], "g"]), "shades", $d([[5, 4], "b", [5, 5], "b", [5, 6], "b", [5, 7], "b", [5, 8], "b", [5, 9], "b", [5, 10], "b", [5, 11], "b"]), "patch", $d([[5, 9], "b", [5, 10], "b", [5, 11], "b", [4, 10], "b", [3, 12], "b"]), "halo", $d([[0, 5], "y", [0, 6], "y", [0, 7], "y", [0, 8], "y", [0, 9], "y", [0, 10], "y"]), "horns", $d([[0, 3], "r", [1, 2], "r", [0, 12], "r", [1, 13], "r"]), "ribbon", $d([[0, 6], "r", [0, 7], "r", [0, 8], "r", [0, 9], "r", [1, 5], "r", [1, 10], "r"]), "wings", $d([[9, 1], "w", [10, 1], "w", [9, 2], "w", [11, 2], "w", [9, 14], "w", [10, 14], "w", [9, 13], "w", [11, 13], "w"]), "pet", $d([[8, 13], "p", [8, 14], "p", [7, 13], "p", [7, 14], "e"]), "fangs", $d([[7, 6], "W", [7, 9], "W"]), "tail", $d([[12, 12], "h", [13, 13], "h", [12, 13], "h"])]);
  $M.MAID_EXTRAS = MAID_EXTRAS;
  QUALITY_LOOKS = $d(["Nekomimi", ["cat", "tail"], "Fox", ["cat", "tail"], "Tiger", ["cat", "tail"], "Bunny", ["bunny"], "Elf Ears", ["elf"], "Fairy", ["elf", "wings"], "Glasses", ["glasses"], "Sunglasses", ["shades"], "One Eye", ["patch"], "Large Ribbon", ["ribbon"], "Raven", ["wings"], "Pet", ["pet"], "Vampire", ["fangs"], "Angel/Devil", ["halo"], "Devil Summoner", ["horns"], "Werewolf", ["cat"]]);
  $M.QUALITY_LOOKS = QUALITY_LOOKS;
  SKIN = ["#f0c8a0", "#c08a60", "#8a5a3a", "#f4d8bc", "#5a3a28"];
  $M.SKIN = SKIN;
  maid_art = (m, rng = null) => {
    let names, skin, hair, dress, apron, pal, rows, n, look, y, x, key;
    names = (($37) => {
      const $r = [];
      let q;
      for (const $38 of $37) {
        q = $38;
        $r.push($get(q, 0));
      }
      return $r;
    })($get(m, "quals"));
    skin = ($in("Albino", names) ? $get(SKIN, 3) : ($in("Brown Skin", names) ? $get(SKIN, 2) : $get(SKIN, $modn($b.len($get(m, "uniform")), 2))));
    if (($in("Android", names) || $in("Cyborg", names))) {
      skin = "#d0d8e4";
    }
    if ($in("Zombie", names)) {
      skin = "#b0c8a0";
    }
    if ($in("Ghost", names)) {
      skin = "#e8eef4";
    }
    hair = (!$in("Albino", names) ? $get(COLORS, $get(m, "hair")) : "#f4f4f4");
    dress = $get(COLORS, $get(m, "uniform"));
    apron = (($get(m, "uniform") !== "White") ? "#f8f8f8" : "#d8d8e0");
    pal = $d(["d", "#fafafa", "h", hair, "k", skin, "e", $get(COLORS, $get(m, "eyes")), "c", dress, "a", apron, "l", "#f4f4f4", "s", "#2a2228", "o", "#c05060", "x", "#f0a0b0", "g", "#3a3a40", "b", "#141418", "y", "#f8e060", "r", "#e02a4a", "w", "#2a2a30", "p", "#a07050", "W", "#ffffff"]);
    if ($in("Tights", names)) {
      $set(pal, "l", dress);
    }
    if ($in("Armour", names)) {
      $set(pal, "c", "#a8b0b8");
    }
    if (($in("Kappougi", names) || $in("China Dress", names))) {
      $set(pal, "a", ($in("China Dress", names) ? shade(dress, 1.25) : apron));
    }
    if (($in("Fairy", names) || $in("Angel/Devil", names))) {
      $set(pal, "w", "#e8f0ff");
    }
    rows = (($39) => {
      const $r = [];
      let r;
      for (const $40 of $39) {
        r = $40;
        $r.push($b.list(r));
      }
      return $r;
    })(MAID_SHAPE);
    for (const $41 of names) {
      n = $41;
      for (const $42 of QUALITY_LOOKS.get(n, [])) {
        look = $42;
        if (((look === "halo") && $T(m.get("devil")))) {
          look = "horns";
        }
        for (const $43 of $get(MAID_EXTRAS, look).items()) {
          const $44 = $u($43);
          const $45 = $u($44[0]);
          y = $45[0];
          x = $45[1];
          key = $44[1];
          $set($get(rows, y), x, key);
        }
      }
    }
    return [pal, $b.tuple((($46) => {
      const $r = [];
      let r;
      for (const $47 of $46) {
        r = $47;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows))];
  };
  $M.maid_art = maid_art;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "C", ["................", "................", "................", "................", "......hhhh......", ".....hhhhhh.....", ".....hekkeh.....", "......kkkk......", ".....cccccc.....", "....kccwwcck....", "....kcccccck....", ".....cccccc.....", ".....pp..pp.....", ".....pp..pp.....", ".....ss..ss.....", "................"], "B", ["................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cwwwwc.....", "....cccttccc....", "...cccwttwccc...", "...cccwwwwccc...", "...kccwwwwcck...", "...cc.pppp.cc...", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "O", ["....tttttttt....", "...tttttttttt.f.", "..tttttttttttff.", "......hhhh......", ".....hkkkkh.....", ".....hekkeh.....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "...kccccccccck..", "...kcccccccck...", "....cccccccc....", "...pppppppppp...", "..pppppppppppp..", "..pppppppppppp..", "....sss..sss...."], "K", [".....wwwwww.....", ".....wwwwww.....", ".....wwwwww.....", "....wwwwwwww....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....wwwwww.....", "....wwwwwwww....", "...kwwwwwwwwk...", "...kwwwwwwwwk...", "....wwwwwwww....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a3a44", shoes = "#2a2a2a", skin = $get(SKIN, 0), tie = null, collar = null, hat = null) => {
    return [shape, $bits("|", $d(["h", hair, "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes, "f", "#e05a8a", "o", "#1a0a0a"]), ($T(hat) ? $d(["t", hat]) : $d([])))];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "hat"]);
  $M.person = person;
  PEOPLE = $d(["headmaid", $K(person, null, ["F", "#3a2a2a", "#1a1a2a", "#1a1a2a"], {skin: $get(SKIN, 3)}), "butler", $K(person, null, ["B", "#c8c8c8", "#1a1a1e", "#1a1a1e"], {collar: "#f4f4f4", tie: "#f4f4f4", skin: $get(SKIN, 0)}), "cook", $K(person, null, ["K", "#5a3a1a", "#f4f4f0", "#4a4a5a"], {collar: "#f4f4f0", skin: $get(SKIN, 1)}), "gardener", $K(person, null, ["M", "#7a5a3a", "#5a7a3a", "#5a4a2a"], {skin: $get(SKIN, 1), tie: "#7a5a2a"}), "grocer", $K(person, null, ["M", "#2a2a2a", "#e8e0c0", "#3a3a5a"], {skin: $get(SKIN, 2), tie: "#3a6a3a"}), "cousin", $K(person, null, ["M", "#e0c070", "#6a2a3a", "#e8e0d0"], {skin: $get(SKIN, 3), tie: "#d0a020", collar: "#f4f4f4"}), "tutor", $K(person, null, ["F", "#5a5a6a", "#4a5a4a", "#3a3a3a"], {skin: $get(SKIN, 0), tie: "#2a2a2a"}), "dowager", $K(person, null, ["O", "#e0e0e8", "#4a2a5a", "#3a1a4a"], {collar: "#f0f0f0", skin: $get(SKIN, 3), hat: "#3a1a4a"}), "zookeeper", $K(person, null, ["M", "#3a2a1a", "#6a7a3a", "#5a4a2a"], {skin: $get(SKIN, 4)}), "princess", $K(person, null, ["F", "#f0d060", "#f0a0c0", "#f0a0c0"], {skin: $get(SKIN, 0), collar: "#ffffff"}), "director", $K(person, null, ["M", "#2a2a2a", "#3a3a3a", "#2a2a2a"], {skin: $get(SKIN, 0), tie: "#c02020", collar: "#f4f4f4"}), "agent", $K(person, null, ["M", "#141414", "#1a1a1e", "#1a1a1e"], {skin: $get(SKIN, 1), tie: "#141414", collar: "#f4f4f4"}), "ninja", $K(person, null, ["M", "#141418", "#1a1a22", "#1a1a22"], {skin: "#1a1a22", collar: "#1a1a22"})]);
  $M.PEOPLE = PEOPLE;
  ART = $d(["dust", [$d(["g", "#a8a090", "G", "#807868", "w", "#d8d0c0", "e", "#2a2a2a"]), ["................", "................", "................", "................", "................", "......gwg.......", "....gGgwggw.....", "...gwggGgwgg....", "..gggegggeggg...", "..gwgggggggwg...", "..ggGggwgggGg...", "...gggGgggwg....", "....ggwggGg.....", "......ggg.......", "................", "................"]], "mouse", [$d(["g", "#8a8078", "p", "#e8a0a8", "e", "#141414"]), ["................", "................", "................", "................", "................", "................", "................", "....pp..........", "...pggg.........", "...geggggg......", "..pggggggggg....", "....gggggggg..p.", ".....g.g..g.pp..", "................", "................", "................"]], "moth", [$d(["b", "#c8b898", "B", "#8a7a5a", "e", "#2a2a2a"]), ["................", "................", "................", "................", "...bb......bb...", "..bBbb....bbBb..", "..bbBbb..bbBbb..", "...bbbbeebbbb...", "....bbbBBbbb....", "...bbBbBBbBbb...", "..bbBbb..bbBbb..", "...bb......bb...", "................", "................", "................", "................"]], "bat", [$d(["b", "#3a2a3a", "B", "#5a4a5a", "r", "#e02020"]), ["................", "................", "................", "................", "......b..b......", "b....bbbbbb....b", "bb..bbrbbrbb..bb", "bbbbbbbbbbbbbbbb", "bBbbbbbbbbbbbbBb", ".bBbbBbbbbBbbBb.", "..b..bb..bb..b..", "................", "................", "................", "................", "................"]], "spider", [$d(["b", "#2a2a2a", "B", "#4a4a4a", "r", "#e04040"]), ["................", "................", "................", "................", "..b..........b..", "...b..bbbb..b...", "b...bbBBBBbb...b", ".bbbbBrBBrBbbbb.", "....bBBBBBBb....", ".bbbbbBBBBbbbbb.", "b...bbbbbbbb...b", "...b..bbbb..b...", "..b..........b..", "................", "................", "................"]], "rat", [$d(["g", "#5a5048", "G", "#3a342e", "p", "#d89098", "e", "#e02020"]), ["................", "................", "................", "................", "................", "................", "...pp...........", "..pgggg.........", "..geggggggg.....", ".pgggggGggggg...", "...gggggGgggg...", "....g.g...g.gppp", "................", "................", "................", "................"]], "raccoon", [$d(["g", "#7a7a80", "G", "#3a3a40", "w", "#e8e8e8", "e", "#141414"]), ["................", "................", "................", "....g......g....", "...ggg....ggg...", "...gggggggggg...", "..gGGwGGGGwGGg..", "..gGeGggggGeGg..", "...gggwwwwggg...", "....ggweewgg....", "...gggggggggg...", "..ggggggggggggGg", "..gggggggggggGgG", "...gg..gg..ggGgG", "................", "................"]], "goose", [$d(["w", "#f4f4f4", "W", "#c8c8c8", "o", "#f08a20", "e", "#141414"]), ["................", ".......www......", "......wwwew.....", "......wwwwoooo..", ".......www......", ".......ww.......", ".......ww.......", "......www.......", "..wwwwwwww......", ".wwWwwwwwwww....", "wwWwWwwwwwwww...", "wwwWwwwwwwwww...", ".wwwwwwwwwww....", "....oo..oo......", "...ooo.ooo......", "................"]], "knight", [$d(["s", "#a8b0b8", "S", "#6a7078", "d", "#2a2c30", "y", "#d0a020", "r", "#c02a30"]), ["......rr........", ".....ssss.......", "....sSSSSs......", "....sdddds......", "....sSSSSs......", ".....ssss.......", "...ssSSSSss.....", "..sSssSSssSs....", "..sSssyyssSs.yy.", "..s.sSSSSs.s.y..", "..s.sSssSs.s....", "....sSssSs......", "....ss..ss......", "....sS..Ss......", "....ss..ss......", "...sss..sss....."]], "doll", [$d(["k", "#f4e8e0", "h", "#d8a040", "d", "#e05a8a", "e", "#2a5ac0", "w", "#ffffff", "o", "#c02040"]), ["................", ".....hhhhhh.....", "....hhhhhhhh....", "...hhkkkkkkhh...", "...hkekkkkekh...", "...hkkkookkkh...", "...hhkkookkhh...", "....hhkkkkhh....", ".....dwwwwd.....", "....dddwwddd....", "...kddddddddk...", "....dddddddd....", "...dwdwdwdwdwd..", ".....kk..kk.....", ".....dd..dd.....", "................"]], "hen", [$d(["b", "#a0602a", "B", "#6a3a1a", "r", "#e02020", "y", "#f0c020", "e", "#141414"]), ["................", "................", "................", "......r.........", ".....rbb........", ".....beby.......", "......bbyy......", "......bb........", ".....bbbb...b...", "....bbBbbbbbb...", "....bbbBbbbbb...", ".....bbbbBbb....", "......bbbbb.....", ".......y.y......", "......yy.yy.....", "................"]], "penguin", [$d(["b", "#1a1a24", "w", "#f4f4f4", "o", "#f0a020", "e", "#ffffff"]), ["................", "................", "......bbbb......", ".....bbbbbb.....", ".....bebbeb.....", ".....bbooob.....", "....bbwwwwbb....", "...bbwwwwwwbb...", "...bbwwwwwwbb...", "..b.bwwwwwwb.b..", "....bwwwwwwb....", "....bbwwwwbb....", ".....bbbbbb.....", "....oo....oo....", "................", "................"]], "wasp", [$d(["y", "#f0c020", "b", "#1a1a1a", "w", "#d8e8f4"]), ["................", "................", "................", "................", "................", "......ww..ww....", ".....wwww.www...", "......ww.ww.....", "...bbyybbyyb....", "..byybbyybbyyb..", "...bbyybbyyb.b..", "................", "................", "................", "................", "................"]], "dinosaur", [$d(["g", "#5ab05a", "G", "#3a7a3a", "y", "#f0e0a0", "e", "#141414"]), ["................", "................", "................", "........gggg....", ".......ggeggg...", ".......gggggggg.", ".......gggyyyy..", "..g....gggg.....", "..gg..ggggg.....", "...gggggGgggg...", "....ggGgggGgg...", ".....gggyyygg...", "......gg..gg....", "......gg..gg....", ".....ggg.ggg....", "................"]], "alien", [$d(["g", "#80d080", "G", "#40a040", "e", "#141414", "s", "#c0c8d0"]), ["................", "......g...g.....", ".......g.g......", ".....ggggggg....", "....ggggggggg...", "....geeggggeeg..", "....geegggeeg...", ".....ggggggg....", "......ggggg.....", ".....sssssss....", "....gsssssssg...", "....g.sssss.g...", "......ss.ss.....", "......gg.gg.....", "................", "................"]], "ghost", [$d(["w", "#e8eef8", "W", "#b8c4d8", "e", "#3a4a6a"]), ["................", ".....wwwwww.....", "....wwwwwwww....", "...wwWwwwwWww...", "...wweWwwWeww...", "...wwwwwwwwww...", "...wwwwWWwwww...", "..wwwwwwwwwwww..", "..wwWwwwwwwWww..", "..wwwwwwwwwwww..", "..wwwwwwwwwwww..", "..wWwwwwwwwwWw..", "..wwwwwwwwwwww..", "..ww.ww.ww.ww...", "..w...w..w...w..", "................"]], "card", [$d(["w", "#f8f4e8", "b", "#1a1a2a", "r", "#c02a4a"]), ["................", "................", "................", "................", "................", "...wwwwwwwwww...", "...wbbwwwwwwr...", "...wwwwbbbwww...", "...wwbwwwwwbw...", "...wwwbbbwwww...", "...rwwwwwwbbw...", "...wwwwwwwwww...", "................", "................", "................", "................"]], "clue", [$d(["b", "#7a5a2a", "g", "#c8d8e8", "G", "#8aa8c8", "y", "#d0a020"]), ["................", "................", "................", "......yyyy......", ".....yggggy.....", "....yggGGggy....", "....ygGggggy....", "....yggggggy....", ".....yggggy.....", "......yyyyb.....", "..........bb....", "...........bb...", "............bb..", "................", "................", "................"]], "chest", [$d(["b", "#7a4a1a", "B", "#4a2a0a", "y", "#e0b020"]), ["................", "................", "................", "................", "................", "...bbbbbbbbbb...", "..bBBBBBBBBBBb..", "..byyyyyyyyyyb..", "..bbbbbyybbbbb..", "..bBBBByyBBBBb..", "..bbbbbbbbbbbb..", "..bBBBBBBBBBBb..", "..byyyyyyyyyyb..", "................", "................", "................"]], "coins", [$d(["y", "#e8c020", "Y", "#a88010"]), ["................", "................", "................", "................", "................", "................", "................", "......yyy.......", ".....yYyyy......", "......yyy.yyy...", "....yyy..yYyyy..", "...yYyyy..yyy...", "....yyy.........", "................", "................", "................"]], "parcel", [$d(["b", "#b08a5a", "B", "#8a6a3a", "r", "#e02a4a"]), ["................", "................", "................", "................", "................", "....r....r......", ".....r..r.......", "...bbbbrbbbbb...", "...bBBBrBBBBb...", "...rrrrrrrrrr...", "...bBBBrBBBBb...", "...bBBBrBBBBb...", "...bbbbrbbbbb...", "................", "................", "................"]], "egg", [$d(["w", "#f0e8d0", "b", "#8a6a3a", "g", "#6a9a5a"]), ["................", "................", "................", "................", "......wwww......", ".....wwbwww.....", "....wwwwwgww....", "....wbwwwwww....", "....wwwgwwbw....", "....wwwwwwww....", ".....wbwwww.....", "......wwww......", "................", "................", "................", "................"]], "saucer", [$d(["s", "#c0c8d0", "S", "#8090a0", "g", "#80f0c0", "y", "#f8e060"]), ["................", "................", "................", "................", "......gggg......", ".....gggggg.....", "...ssssssssss...", ".sSSySSySSySSSs.", "ssssssssssssssss", ".sSSSSSSSSSSSSs.", "...ssssssssss...", "....y......y....", "...y........y...", "................", "................", "................"]], "dustpile", [$d(["g", "#a8a090", "G", "#807868"]), ["................", "................", "................", "................", "................", "................", "................", "................", "................", "................", "......g.G.......", "....gGggGgg.....", "...gggGgggGg....", "................", "................", "................"]], "hit", [$d(["r", "#f04080", "y", "#f0e040", "w", "#ffffff"]), ["................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....r.y.r......", "..rrryywyyrrr...", ".....r.y.r......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................", "................"]], "heart", [$d(["r", "#f04070", "R", "#c02050", "w", "#ffc0d0"]), ["................", "................", "................", "...rrr...rrr....", "..rwwrr.rrrrr...", "..rwrrrrrrrRr...", "..rrrrrrrrrRr...", "...rrrrrrrRr....", "....rrrrrRr.....", ".....rrrRr......", "......rRr.......", ".......r........", "................", "................", "................", "................"]], "sparkle", [$d(["y", "#f8e060", "w", "#ffffff"]), ["................", "................", ".......y........", ".......y........", "......ywy.......", "..yyyywwwyyyy...", "......ywy.......", ".......y.....y..", ".......y....ywy.", "..y..........y..", ".ywy............", "..y.....y.......", "........y.......", "......yywyy.....", "........y.......", "........y......."]], "puff", [$d(["g", "#d8d8e0", "G", "#a8a8b8"]), ["................", "................", ".....ggg........", "....gGggg..gg...", "...ggggGgggggg..", "..ggGgggggGgggg.", "..gggggGggggggg.", "...ggGggggggGg..", "..gggggggGggggg.", "...gggGgggggg...", "....ggggggGg....", "......gggg......", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["card", "clue", "chest", "coins", "parcel", "egg", "saucer", "dustpile"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  grass = (rng, base = "#5a9a4a") => {
    let g, _, x, y;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.12), shade(base, 0.88), "#6aaa52"], 0.4);
    for (let $48 = 0, $48e = 5; $48 < $48e; $48 += 1) {
      _ = $48;
      { const $49 = rng.randrange(16), $50 = rng.randrange(1, 16);
        x = $49;
        y = $50;
      }
      {
        const $51 = shade(base, 1.25);
        $set($get(g, y), x, $51);
        $set($get(g, (y - 1)), x, $51);
      }
    }
    return g;
  };
  $M.grass = grass;
  boarding = (rng, base = "#9a6a3a", seam = "#6a4420", width = 4) => {
    let g, y, x;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.07), shade(base, 0.93)], 0.3);
    for (const $52 of $b.range(0, 16, width)) {
      y = $52;
      rect(g, 0, y, 15, y, seam);
      x = rng.randrange(16);
      rect(g, x, (y + 1), x, ((y + width) - 1), seam);
    }
    return g;
  };
  $M.boarding = boarding;
  bricks = (rng, base = "#8a4a3a", mortar = "#4a2a20") => {
    let g, y, off, x;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.1), shade(base, 0.88)], 0.3);
    for (let $53 = 0, $53e = 16; $53 < $53e; $53 += 4) {
      y = $53;
      rect(g, 0, y, 15, y, mortar);
      off = (($modn(y, 8) === 0) ? 0 : 4);
      for (let $54 = off, $54e = 16; $54 < $54e; $54 += 8) {
        x = $54;
        rect(g, x, y, x, (y + 3), mortar);
      }
    }
    return g;
  };
  $M.bricks = bricks;
  flags = (rng, base = "#8a8478", seam = "#5a564e") => {
    let g, y, x, y0, y1;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.08), shade(base, 0.92)], 0.35);
    for (const $55 of [0, 7]) {
      y = $55;
      rect(g, 0, y, 15, y, seam);
    }
    for (const $56 of [[5, 0, 7], [11, 7, 15], [0, 0, 15]]) {
      const $57 = $u($56);
      x = $57[0];
      y0 = $57[1];
      y1 = $57[2];
      rect(g, x, y0, x, y1, seam);
    }
    return g;
  };
  $M.flags = flags;
  papered = (rng, base, stripe, dado = "#5a3a2a") => {
    let g, x;
    g = grid_of(base);
    for (let $58 = 0, $58e = 16; $58 < $58e; $58 += 4) {
      x = $58;
      rect(g, x, 0, x, 10, stripe);
    }
    rect(g, 0, 11, 15, 15, dado);
    rect(g, 0, 11, 15, 11, shade(dado, 1.4));
    speckle(g, rng, [shade(base, 0.96)], 0.05);
    return g;
  };
  $M.papered = papered;
  draw_terrain = (name, frame = 0) => {
    let rng, g, _, speckle_disc, x, y, i, wood, k, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "lawn")) {
      return grass(rng);
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $59 = 0, $59e = 7; $59 < $59e; $59 += 1) {
        _ = $59;
        { const $60 = rng.randrange(1, 15), $61 = rng.randrange(1, 15);
          x = $60;
          y = $61;
        }
        c = rng.choice(["#f05a8a", "#f0e040", "#ffffff", "#c060e0", "#f08a2a"]);
        $set($get(g, y), x, c);
        {
          const $62 = shade(c, 0.85);
          $set($get(g, (y - 1)), x, $62);
          $set($get(g, (y + 1)), x, $62);
          $set($get(g, y), (x - 1), $62);
          $set($get(g, y), (x + 1), $62);
        }
        $set($get(g, y), x, "#f8f0a0");
      }
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#c8b890");
      speckle(g, rng, ["#b0a078", "#d8c8a0", "#a89870"], 0.5);
      return g;
    }
    if ((name === "mud")) {
      g = grid_of("#6a4a2a");
      speckle(g, rng, ["#5a3a1a", "#7a5a3a", "#4a321a"], 0.5);
      for (let $63 = 0, $63e = 2; $63 < $63e; $63 += 1) {
        _ = $63;
        disc(g, rng.randrange(3, 13), rng.randrange(3, 13), 2, "#4a3a2a");
      }
      return g;
    }
    if ((name === "hedge")) {
      g = grid_of("#2a6a2a");
      speckle(g, rng, ["#3a7a32", "#1e5a22", "#4a8a3a"], 0.6);
      rect(g, 0, 14, 15, 15, "#1a4a1a");
      return g;
    }
    if ((name === "tree")) {
      g = grass(rng);
      disc(g, 7.5, 6, 6.5, "#2a6a2a");
      speckle_disc = (() => {
        const $r = [];
        let y, x;
        for (let $65 = 0, $65e = 16; $65 < $65e; $65 += 1) {
          y = $65;
          for (let $66 = 0, $66e = 16; $66 < $66e; $66 += 1) {
            x = $66;
            if (!(($get($get(g, y), x) === "#2a6a2a"))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      for (const $67 of speckle_disc) {
        const $68 = $u($67);
        x = $68[0];
        y = $68[1];
        if ((rng.random() < 0.4)) {
          $set($get(g, y), x, rng.choice(["#3a8a3a", "#1e5a22"]));
        }
      }
      rect(g, 7, 12, 8, 15, "#5a3a1a");
      return g;
    }
    if ((name === "pond" || name === "fountain")) {
      g = grid_of("#3a6aa8");
      for (let $69 = 0, $69e = 16; $69 < $69e; $69 += 1) {
        y = $69;
        for (let $70 = 0, $70e = 16; $70 < $70e; $70 += 1) {
          x = $70;
          if (($mod($add($add(x, $mul(y, 3)), $mul(frame, 2)), 9) === 0)) {
            $set($get(g, y), x, "#6a9ad0");
          }
        }
      }
      if ((name === "fountain")) {
        for (let $71 = 0, $71e = 10; $71 < $71e; $71 += 1) {
          _ = $71;
          { const $72 = rng.randrange(16), $73 = rng.randrange(16);
            x = $72;
            y = $73;
          }
          $set($get(g, y), x, "#e8f4ff");
        }
      }
      return g;
    }
    if ((name === "bridge")) {
      g = boarding(rng, "#a07040", "#6a4420", 4);
      rect(g, 0, 0, 0, 15, "#5a3a1a");
      rect(g, 15, 0, 15, 15, "#5a3a1a");
      return g;
    }
    if ((name === "lamp" || name === "lamppost")) {
      g = draw_terrain(((name === "lamp") ? "marble" : "path"));
      rect(g, 7, 4, 8, 14, "#3a3a3a");
      rect(g, 5, 13, 10, 14, "#3a3a3a");
      rect(g, 5, 1, 10, 4, ($T(frame) ? "#f8e8a0" : "#f0d070"));
      return g;
    }
    if ((name === "statue")) {
      g = grass(rng);
      rect(g, 4, 12, 11, 15, "#a8a49c");
      disc(g, 7.5, 3.5, 2.5, "#d8d4cc");
      rect(g, 5, 6, 10, 11, "#d8d4cc");
      rect(g, 4, 7, 4, 9, "#d8d4cc");
      return g;
    }
    if ((name === "stone")) {
      return bricks(rng, "#b8a888", "#8a7a5a");
    }
    if ((name === "wall_room")) {
      return papered(rng, "#d8c8a8", "#c8b494");
    }
    if ((name === "pillar")) {
      g = draw_terrain("marble");
      rect(g, 4, 0, 11, 15, "#e8e4dc");
      for (const $74 of [5, 8, 10]) {
        x = $74;
        rect(g, x, 0, x, 15, "#c8c4bc");
      }
      return g;
    }
    if ((name === "marble")) {
      g = grid_of("#e4e0d8");
      speckle(g, rng, ["#d8d4cc", "#eceae4"], 0.3);
      for (let $75 = 0, $75e = 16; $75 < $75e; $75 += 1) {
        x = $75;
        $set($get(g, $modn(($mul(x, 5) + 3), 16)), x, "#c0bcb4");
      }
      rect(g, 0, 0, 15, 0, "#c8c4bc");
      rect(g, 0, 0, 0, 15, "#c8c4bc");
      return g;
    }
    if ((name === "parquet")) {
      g = grid_of("#a8743a");
      for (let $76 = 0, $76e = 16; $76 < $76e; $76 += 1) {
        y = $76;
        for (let $77 = 0, $77e = 16; $77 < $77e; $77 += 1) {
          x = $77;
          if (((($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2) === 0) && ($mod(x, 4) === 0)) || (($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2) === 1) && ($mod(y, 4) === 0)))) {
            $set($get(g, y), x, "#7a4a22");
          }
        }
      }
      speckle(g, rng, ["#b8844a"], 0.1);
      return g;
    }
    if ((name === "runner")) {
      g = boarding(rng);
      rect(g, 2, 0, 13, 15, "#8a2a3a");
      rect(g, 3, 0, 3, 15, "#d0a040");
      rect(g, 12, 0, 12, 15, "#d0a040");
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#7a2a3a");
      rect(g, 1, 1, 14, 14, "#2a3a6a");
      rect(g, 3, 3, 12, 12, "#7a2a3a");
      disc(g, 7.5, 7.5, 2.5, "#d0a040");
      return g;
    }
    if ((name === "door")) {
      g = papered(rng, "#d8c8a8", "#c8b494");
      rect(g, 3, 1, 12, 15, "#6a3a1a");
      rect(g, 4, 2, 11, 7, "#7a4a22");
      rect(g, 4, 9, 11, 14, "#7a4a22");
      rect(g, 10, 8, 10, 8, "#e0c040");
      return g;
    }
    if ((name === "glasshouse" || name === "henhouse" || name === "lodge")) {
      if ((name === "glasshouse")) {
        g = grid_of("#a8d8c8");
        for (let $78 = 0, $78e = 16; $78 < $78e; $78 += 4) {
          x = $78;
          rect(g, x, 0, x, 15, "#f0f0f0");
        }
        for (let $79 = 0, $79e = 16; $79 < $79e; $79 += 5) {
          y = $79;
          rect(g, 0, y, 15, y, "#f0f0f0");
        }
        speckle(g, rng, ["#c8f0e0"], 0.1);
        return g;
      }
      if ((name === "henhouse")) {
        return boarding(rng, "#a05a2a", "#6a3a1a", 3);
      }
      return bricks(rng, "#a06a4a", "#6a4430");
    }
    if ((name === "maze_gate")) {
      g = draw_terrain("hedge");
      rect(g, 3, 2, 12, 15, "#3a2a1a");
      for (let $80 = 4, $80e = 12; $80 < $80e; $80 += 2) {
        x = $80;
        rect(g, x, 2, x, 15, "#1a1a1a");
      }
      rect(g, 3, 2, 12, 2, "#5a4a2a");
      return g;
    }
    if ((name === "stairs_cellar" || name === "stairs_attic")) {
      g = draw_terrain("parquet");
      for (let $81 = 0, $81e = 5; $81 < $81e; $81 += 1) {
        i = $81;
        c = ((name === "stairs_cellar") ? shade("#8a7050", (1 - (i * 0.12))) : shade("#8a7050", (0.6 + (i * 0.12))));
        rect(g, 1, (2 + (i * 3)), 14, (3 + (i * 3)), c);
      }
      return g;
    }
    if ((name === "gate_open")) {
      g = draw_terrain("path");
      rect(g, 0, 0, 1, 15, "#2a2a2a");
      rect(g, 14, 0, 15, 15, "#2a2a2a");
      return g;
    }
    if ((name === "floor")) {
      return boarding(rng);
    }
    if ((name === "boards")) {
      return boarding(rng, "#8a7a5a", "#5a4a32", 5);
    }
    if ((name === "tiles")) {
      g = grid_of("#f0ece0");
      for (let $82 = 0, $82e = 16; $82 < $82e; $82 += 1) {
        y = $82;
        for (let $83 = 0, $83e = 16; $83 < $83e; $83 += 1) {
          x = $83;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#3a3a44");
          }
        }
      }
      return g;
    }
    if ((name === "carpet")) {
      g = grid_of("#6a2a3a");
      speckle(g, rng, ["#7a3a4a", "#5a2030"], 0.3);
      for (let $84 = 2, $84e = 16; $84 < $84e; $84 += 6) {
        y = $84;
        for (let $85 = 2, $85e = 16; $85 < $85e; $85 += 6) {
          x = $85;
          rect(g, x, y, (x + 1), (y + 1), "#c89040");
        }
      }
      return g;
    }
    if ((name === "wall")) {
      return papered(rng, "#c8b8d8", "#b8a8c8");
    }
    if ((name === "exit")) {
      g = boarding(rng);
      rect(g, 4, 6, 11, 15, "#3a2a1a");
      rect(g, 5, 6, 10, 6, "#f0e0a0");
      return g;
    }
    if ((name === "bed" || name === "table" || name === "counter" || name === "desk" || name === "shelf" || name === "stove" || name === "sink" || name === "tub" || name === "wardrobe" || name === "bath" || name === "piano" || name === "sofa" || name === "fireplace" || name === "window" || name === "display" || name === "clock" || name === "rota" || name === "plant" || name === "crate" || name === "crate_open" || name === "nest" || name === "chair" || name === "telephone" || name === "basket" || name === "mangle" || name === "bench")) {
      g = boarding(rng);
      wood = "#6a3a1a";
      if ((name === "bed")) {
        rect(g, 2, 1, 13, 14, wood);
        rect(g, 3, 2, 12, 5, "#f4f4f4");
        rect(g, 3, 6, 12, 13, "#5a7ac0");
        rect(g, 3, 6, 12, 6, "#7a9ae0");
      } else if ((name === "table")) {
        rect(g, 1, 3, 14, 11, "#7a4a22");
        rect(g, 2, 4, 13, 10, "#f4f0e8");
        rect(g, 2, 12, 3, 15, wood);
        rect(g, 12, 12, 13, 15, wood);
      } else if ((name === "counter")) {
        rect(g, 0, 2, 15, 13, "#9a7a5a");
        rect(g, 0, 2, 15, 4, "#d8d0c0");
      } else if ((name === "desk")) {
        rect(g, 1, 3, 14, 12, "#5a2a12");
        rect(g, 3, 5, 7, 8, "#f4f0e0");
        rect(g, 10, 4, 11, 6, "#2a2a2a");
      } else if ((name === "shelf")) {
        rect(g, 0, 0, 15, 15, wood);
        for (const $86 of [1, 6, 11]) {
          y = $86;
          for (let $87 = 1, $87e = 15; $87 < $87e; $87 += 1) {
            x = $87;
            if ((rng.random() < 0.85)) {
              rect(g, x, y, x, (y + 3), rng.choice(["#a02a2a", "#2a5a8a", "#3a7a3a", "#c0a030", "#5a2a6a", "#e0d8c0"]));
            }
          }
        }
      } else if ((name === "stove")) {
        rect(g, 1, 1, 14, 14, "#2a2a2e");
        rect(g, 2, 2, 13, 5, "#4a4a50");
        for (const $88 of [4, 10]) {
          x = $88;
          disc(g, x, 4, 1.5, ($T(frame) ? "#e04010" : "#a02a10"));
        }
        rect(g, 3, 8, 12, 13, "#3a3a40");
        rect(g, 6, 9, 9, 9, "#c0a040");
      } else if ((name === "sink" || name === "tub")) {
        rect(g, 1, 3, 14, 13, "#d8dce4");
        rect(g, 3, 5, 12, 11, ((name === "sink") ? "#8ab0d0" : "#a8c8e8"));
        rect(g, 7, 1, 8, 4, "#a8a8b0");
        if (((name === "tub") && $T(frame))) {
          rect(g, 5, 6, 6, 7, "#ffffff");
        }
      } else if ((name === "bath")) {
        rect(g, 0, 2, 15, 14, "#f4f4f4");
        rect(g, 2, 4, 13, 12, "#a8d0f0");
        rect(g, 1, 15, 2, 15, "#d0a020");
        rect(g, 13, 15, 14, 15, "#d0a020");
      } else if ((name === "wardrobe")) {
        rect(g, 1, 0, 14, 15, "#5a2a12");
        rect(g, 7, 0, 8, 15, "#3a1a08");
        rect(g, 6, 7, 6, 8, "#e0c040");
        rect(g, 9, 7, 9, 8, "#e0c040");
      } else if ((name === "piano")) {
        rect(g, 0, 1, 15, 13, "#1a1a1e");
        rect(g, 1, 9, 14, 12, "#f4f4f4");
        for (let $89 = 2, $89e = 14; $89 < $89e; $89 += 2) {
          x = $89;
          rect(g, x, 9, x, 10, "#1a1a1e");
        }
      } else if ((name === "sofa")) {
        rect(g, 0, 3, 15, 14, "#5a7a4a");
        rect(g, 2, 6, 13, 11, "#7a9a6a");
      } else if ((name === "fireplace")) {
        g = papered(rng, "#c8b8d8", "#b8a8c8");
        rect(g, 1, 3, 14, 15, "#c8c0b0");
        rect(g, 4, 7, 11, 15, "#1a1010");
        for (let $90 = 5, $90e = 11; $90 < $90e; $90 += 1) {
          x = $90;
          if ($T($mod($add(x, frame), 2))) {
            rect(g, x, 11, x, 14, "#f08020");
          } else {
            rect(g, x, 12, x, 14, "#f0c040");
          }
        }
      } else if ((name === "window")) {
        g = papered(rng, "#c8b8d8", "#b8a8c8");
        rect(g, 2, 1, 13, 12, "#f0f0f0");
        rect(g, 3, 2, 12, 11, (!$T(frame) ? "#8ac0f0" : "#9ad0f8"));
        rect(g, 7, 2, 8, 11, "#f0f0f0");
        rect(g, 3, 6, 12, 6, "#f0f0f0");
      } else if ((name === "display")) {
        rect(g, 2, 1, 13, 14, "#5a2a12");
        rect(g, 3, 2, 12, 10, "#c8e0f0");
        disc(g, 7.5, 6, 2, "#2a5ae0");
        if ($T(frame)) {
          $set($get(g, 5), 7, "#ffffff");
        }
      } else if ((name === "clock")) {
        rect(g, 4, 0, 11, 15, "#5a2a12");
        disc(g, 7.5, 4, 3, "#f4f0e0");
        rect(g, 7, 2, 7, 4, "#1a1a1a");
        rect(g, 7, 9, 8, 13, ($T(frame) ? "#d0a020" : "#a08010"));
      } else if ((name === "rota")) {
        g = papered(rng, "#c8b8d8", "#b8a8c8");
        rect(g, 2, 1, 13, 11, "#5a3a1a");
        rect(g, 3, 2, 12, 10, "#f4f0e0");
        for (const $91 of [3, 5, 7, 9]) {
          y = $91;
          rect(g, 4, y, rng.randrange(7, 12), y, "#3a3a5a");
        }
      } else if ((name === "plant")) {
        rect(g, 5, 10, 10, 14, "#a05a2a");
        disc(g, 7.5, 6, 4.5, "#3a8a3a");
      } else if ((name === "crate" || name === "crate_open")) {
        rect(g, 1, 3, 14, 14, "#8a5a2a");
        rect(g, 1, 3, 14, 4, "#a06a3a");
        rect(g, 1, 8, 14, 8, "#5a3a1a");
        if ((name === "crate_open")) {
          rect(g, 3, 5, 12, 12, "#2a1a10");
        } else {
          rect(g, 7, 6, 8, 9, "#d0a020");
        }
      } else if ((name === "nest")) {
        g = draw_terrain("boards");
        disc(g, 7.5, 8, 5, "#c0a060");
        disc(g, 7.5, 8, 3, "#8a6a3a");
      } else if ((name === "chair")) {
        rect(g, 4, 2, 11, 5, "#6a3a1a");
        rect(g, 4, 6, 11, 10, "#8a2a3a");
        rect(g, 4, 11, 5, 14, "#6a3a1a");
        rect(g, 10, 11, 11, 14, "#6a3a1a");
      } else if ((name === "telephone")) {
        rect(g, 3, 6, 12, 14, "#5a2a12");
        rect(g, 5, 3, 10, 7, "#1a1a1a");
        rect(g, 4, 3, 11, 4, "#1a1a1a");
      } else if ((name === "basket")) {
        rect(g, 2, 6, 13, 13, "#c09050");
        for (let $92 = 3, $92e = 13; $92 < $92e; $92 += 2) {
          x = $92;
          rect(g, x, 6, x, 13, "#a07030");
        }
        rect(g, 3, 4, 12, 6, "#f4f4f4");
      } else if ((name === "mangle")) {
        rect(g, 2, 2, 13, 13, "#4a4a52");
        rect(g, 3, 5, 12, 6, "#c8c8d0");
        rect(g, 3, 8, 12, 9, "#c8c8d0");
        rect(g, 13, 3, 15, 4, "#6a3a1a");
      } else if ((name === "bench")) {
        g = grass(rng);
        rect(g, 1, 6, 14, 9, "#8a5a2a");
        rect(g, 2, 10, 3, 13, "#3a3a3a");
        rect(g, 12, 10, 13, 13, "#3a3a3a");
      }
      return g;
    }
    if ($n.startswith(name, "dwall_")) {
      k = $slice(name, 6);
      if ((k === "cellar")) {
        return bricks(rng, "#5a4a42", "#2a201c");
      }
      if ((k === "tunnels")) {
        return bricks(rng, "#4a3a3a", "#1a1414");
      }
      if ((k === "attic")) {
        g = boarding(rng, "#5a4430", "#3a2818", 16);
        for (let $93 = 0, $93e = 16; $93 < $93e; $93 += 5) {
          x = $93;
          rect(g, x, 0, (x + 1), 15, "#3a2818");
        }
        return g;
      }
      if ((k === "tower")) {
        return bricks(rng, "#6a6a72", "#3a3a40");
      }
      if ((k === "maze")) {
        return draw_terrain("hedge");
      }
    }
    if ($n.startswith(name, "dfloor_")) {
      k = $slice(name, 7);
      if ((k === "cellar")) {
        return flags(rng, "#6a645a", "#3a362e");
      }
      if ((k === "tunnels")) {
        return flags(rng, "#5a544a", "#2a2620");
      }
      if ((k === "attic" || k === "tower")) {
        return ((k === "attic") ? boarding(rng, "#7a6448", "#4a3a26", 4) : boarding(rng, "#6a5a4a", "#3a3028", 3));
      }
      if ((k === "maze")) {
        return grass(rng, "#5a8a42");
      }
    }
    if ((name === "cobweb")) {
      g = draw_terrain("dfloor_attic");
      for (let $94 = 0, $94e = 16; $94 < $94e; $94 += 1) {
        i = $94;
        {
          const $95 = "#e8e8e8";
          $set($get(g, i), i, $95);
          $set($get(g, i), (15 - i), $95);
        }
        {
          const $96 = "#d0d0d0";
          $set($get(g, 8), i, $96);
          $set($get(g, i), 8, $96);
        }
      }
      return g;
    }
    if ((name === "puddle")) {
      g = draw_terrain("dfloor_cellar");
      disc(g, 7.5, 8, 5, "#3a5a7a");
      if ($T(frame)) {
        $set($get(g, 7), 6, "#8ab0d0");
      }
      return g;
    }
    if ((name === "hay")) {
      g = grid_of("#d0b060");
      speckle(g, rng, ["#e0c070", "#b09040", "#f0d890"], 0.6);
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#2a2420");
      for (let $97 = 0, $97e = 5; $97 < $97e; $97 += 1) {
        i = $97;
        c = ((name === "stairs_down") ? shade("#8a7a64", (1 - (i * 0.15))) : shade("#8a7a64", (0.45 + (i * 0.15))));
        rect(g, 1, (1 + (i * 3)), 14, (2 + (i * 3)), c);
      }
      return g;
    }
    if ((name === "gate")) {
      g = grid_of("#2a2420");
      rect(g, 1, 0, 14, 15, "#5a3a1a");
      for (let $98 = 2, $98e = 14; $98 < $98e; $98 += 3) {
        x = $98;
        rect(g, x, 0, x, 15, "#2a1a10");
      }
      rect(g, 11, 7, 12, 8, "#d0a020");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  THEME_NAMES = ["cellar", "tunnels", "attic", "tower", "maze"];
  $M.THEME_NAMES = THEME_NAMES;
  TERRAIN = $add($add($add(["lawn", "flowers", "path", "mud", "hedge", "tree", "pond", "fountain", "bridge", "lamp", "lamppost", "statue", "stone", "wall_room", "pillar", "marble", "parquet", "runner", "rug", "door", "glasshouse", "henhouse", "lodge", "maze_gate", "stairs_cellar", "stairs_attic", "gate_open", "floor", "boards", "tiles", "carpet", "wall", "exit", "bed", "table", "counter", "desk", "shelf", "stove", "sink", "tub", "bath", "wardrobe", "piano", "sofa", "fireplace", "window", "display", "clock", "rota", "plant", "crate", "crate_open", "nest", "chair", "telephone", "basket", "mangle", "bench"], (($99) => {
    const $r = [];
    let t;
    for (const $100 of $99) {
      t = $100;
      $r.push(("dwall_" + t));
    }
    return $r;
  })(THEME_NAMES)), (($101) => {
    const $r = [];
    let t;
    for (const $102 of $101) {
      t = $102;
      $r.push(("dfloor_" + t));
    }
    return $r;
  })(THEME_NAMES)), ["cobweb", "puddle", "hay", "stairs_down", "stairs_up", "gate"]);
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["pond", "fountain", "lamp", "lamppost", "stove", "tub", "fireplace", "window", "display", "clock", "puddle"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px;
    tiles = $d([]);
    for (const $103 of TERRAIN) {
      name = $103;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $104 of PEOPLE.items()) {
      const $105 = $u($104);
      name = $105[0];
      const $106 = $u($105[1]);
      shape = $106[0];
      pal = $106[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $107 of ART.items()) {
      const $108 = $u($107);
      name = $108[0];
      const $109 = $u($108[1]);
      pal = $109[0];
      rows = $109[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "heart", "sparkle", "puff", "saucer"]), FLOOR_ITEMS);
    for (const $110 of sprites.items()) {
      const $111 = $u($110);
      name = $111[0];
      px = $111[1];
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
  { const $112 = 64, $113 = 44;
    CITY_W = $112;
    CITY_H = $113;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  HOUSE = [4, 2, 59, 26];
  $M.HOUSE = HOUSE;
  CORRIDORS = [9, 18];
  $M.CORRIDORS = CORRIDORS;
  GRAND_HALL = [28, 35];
  $M.GRAND_HALL = GRAND_HALL;
  ATTIC_STAIRS = [31, 3];
  $M.ATTIC_STAIRS = ATTIC_STAIRS;
  CELLAR_STAIRS = [5, 18];
  $M.CELLAR_STAIRS = CELLAR_STAIRS;
  MAZE_GATE = [58, 37];
  $M.MAZE_GATE = MAZE_GATE;
  SITES = $d(["kitchen", ["the kitchen", "kitchen", [10, 8]], "dining", ["the dining room", "dining", [21, 8]], "study", ["the study", "study", [40, 8]], "library", ["the library", "library", [52, 8]], "pantry", ["the butler's pantry", "pantry", [8, 10]], "office", ["the Head Maid's office", "office", [24, 10]], "parlour", ["the parlour", "parlour", [41, 10]], "laundry", ["the laundry", "laundry", [15, 17]], "bedroom", ["the Master's bedroom", "bedroom", [52, 17]], "quarters", ["the maids' quarters", "quarters", [10, 19]], "bathroom", ["the bathroom", "bathroom", [18, 19]], "schoolroom", ["the schoolroom", "schoolroom", [24, 19]], "ballroom", ["the ballroom", "ballroom", [42, 19]], "guestroom", ["the guest room", "guestroom", [53, 19]], "greenhouse", ["the greenhouse", "greenhouse", [50, 36]], "henhouse", ["the henhouse", "henhouse", [6, 33]], "lodge", ["the gatehouse lodge", "lodge", [31, 40]]]);
  $M.SITES = SITES;
  INDOOR_SITES = (($114) => {
    const $r = [];
    let s;
    for (const $115 of $114) {
      s = $115;
      if (!(!(s === "greenhouse" || s === "henhouse" || s === "lodge"))) continue;
      $r.push(s);
    }
    return $r;
  })(SITES);
  $M.INDOOR_SITES = INDOOR_SITES;
  district = (x, y) => {
    let x0, y0, x1, y1, side;
    {
      const $116 = HOUSE;
      const $117 = $u($116);
      x0 = $117[0];
      y0 = $117[1];
      x1 = $117[2];
      y1 = $117[3];
    }
    if ((($lt(x0, x) && $lt(x, x1)) && ($lt(y0, y) && $lt(y, y1)))) {
      if (($le($get(GRAND_HALL, 0), x) && $le(x, $get(GRAND_HALL, 1)))) {
        return "the Grand Hall";
      }
      side = ($lt(x, $get(GRAND_HALL, 0)) ? "west" : "east");
      if ($eq(y, $get(CORRIDORS, 0))) {
        return $fmt("the %s %s", [((side === "east") ? "portrait gallery, in the" : "north"), ((side === "east") ? "north corridor" : "corridor")]);
      }
      return $fmt1("the south corridor, %s side", side);
    }
    if ((y <= (y1 + 2))) {
      return "the terrace";
    }
    if ((x >= 56)) {
      return "the hedges, by the maze";
    }
    if ((y >= 38)) {
      return "the drive, by the lodge";
    }
    if ((x <= 20)) {
      return "the lawns, by the pond";
    }
    if ((x >= 44)) {
      return "the lawns, by the greenhouse";
    }
    return "the fountain lawn";
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, area, x, y, x0, y0, x1, y1, cy, sid, name, kind, door, _, d;
    rng = random.Random("larkspur");
    { const $118 = CITY_W, $119 = CITY_H;
      W = $118;
      H = $119;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $121 = 0, $121e = H; $121 < $121e; $121 += 1) {
        _ = $121;
        $r.push($mul(["lawn"], W));
      }
      return $r;
    })();
    area = $K(Area, null, ["city", ["city"], g, "Larkspur Hall"], {edge: "tree"});
    for (let $122 = 0, $122e = W; $122 < $122e; $122 += 1) {
      x = $122;
      {
        const $123 = "tree";
        $set($get(g, 0), x, $123);
        $set($get(g, (H - 1)), x, $123);
      }
    }
    for (let $124 = 0, $124e = H; $124 < $124e; $124 += 1) {
      y = $124;
      {
        const $125 = "tree";
        $set($get(g, y), 0, $125);
        $set($get(g, y), (W - 1), $125);
      }
    }
    {
      const $126 = HOUSE;
      const $127 = $u($126);
      x0 = $127[0];
      y0 = $127[1];
      x1 = $127[2];
      y1 = $127[3];
    }
    for (let $128 = y0, $128e = (y1 + 1); $128 < $128e; $128 += 1) {
      y = $128;
      for (let $129 = x0, $129e = (x1 + 1); $129 < $129e; $129 += 1) {
        x = $129;
        $set($get(g, y), x, (($in(x, [x0, x1]) || $in(y, [y0, y1])) ? "stone" : "wall_room"));
      }
    }
    for (const $130 of CORRIDORS) {
      cy = $130;
      for (let $131 = (x0 + 1), $131e = x1; $131 < $131e; $131 += 1) {
        x = $131;
        $set($get(g, cy), x, (($eq(cy, $get(CORRIDORS, 0)) && $gt(x, $get(GRAND_HALL, 1))) ? "parquet" : "runner"));
      }
    }
    for (let $132 = (y0 + 1), $132e = (y1 + 1); $132 < $132e; $132 += 1) {
      y = $132;
      for (let $133 = $get(GRAND_HALL, 0), $133e = ($get(GRAND_HALL, 1) + 1); $133 < $133e; $133 += 1) {
        x = $133;
        $set($get(g, y), x, "marble");
      }
    }
    for (const $134 of [[29, 6], [34, 6], [29, 13], [34, 13], [29, 22], [34, 22]]) {
      const $135 = $u($134);
      x = $135[0];
      y = $135[1];
      $set($get(g, y), x, "pillar");
    }
    for (const $136 of [[30, 15], [33, 15]]) {
      const $137 = $u($136);
      x = $137[0];
      y = $137[1];
      $set($get(g, y), x, "rug");
    }
    for (const $138 of [[31, 11], [32, 20]]) {
      const $139 = $u($138);
      x = $139[0];
      y = $139[1];
      $set($get(g, y), x, "lamp");
    }
    $set(area.labels, [31, 14], "the Grand Hall");
    $set($get(g, $get(ATTIC_STAIRS, 1)), $get(ATTIC_STAIRS, 0), "stairs_attic");
    $set(area.links, ATTIC_STAIRS, ["lead", "attic"]);
    $set(area.labels, ATTIC_STAIRS, "the attic stairs");
    $set($get(g, $get(CELLAR_STAIRS, 1)), $get(CELLAR_STAIRS, 0), "stairs_cellar");
    $set(area.links, CELLAR_STAIRS, ["lead", "cellar"]);
    $set(area.labels, CELLAR_STAIRS, "the cellar steps");
    for (const $140 of [(y1 + 1), (y1 + 2)]) {
      y = $140;
      for (let $141 = x0, $141e = (x1 + 1); $141 < $141e; $141 += 1) {
        x = $141;
        $set($get(g, y), x, "path");
      }
    }
    for (let $142 = (y1 + 3), $142e = 40; $142 < $142e; $142 += 1) {
      y = $142;
      for (const $143 of [31, 32]) {
        x = $143;
        $set($get(g, y), x, "path");
      }
    }
    for (let $144 = 31, $144e = 36; $144 < $144e; $144 += 1) {
      y = $144;
      for (let $145 = 28, $145e = 36; $145 < $145e; $145 += 1) {
        x = $145;
        $set($get(g, y), x, "path");
      }
    }
    for (let $146 = 32, $146e = 35; $146 < $146e; $146 += 1) {
      y = $146;
      for (let $147 = 30, $147e = 34; $147 < $147e; $147 += 1) {
        x = $147;
        $set($get(g, y), x, "fountain");
      }
    }
    $set(area.labels, [31, 31], "the fountain");
    for (let $148 = 8, $148e = 27; $148 < $148e; $148 += 1) {
      x = $148;
      if ($T($mod(x, 3))) {
        $set($get(g, (y1 + 3)), x, "flowers");
      }
    }
    for (let $149 = 37, $149e = 56; $149 < $149e; $149 += 1) {
      x = $149;
      if ($T($mod(x, 3))) {
        $set($get(g, (y1 + 3)), x, "flowers");
      }
    }
    for (let $150 = 32, $150e = 40; $150 < $150e; $150 += 1) {
      y = $150;
      for (let $151 = 7, $151e = 22; $151 < $151e; $151 += 1) {
        x = $151;
        d = (Math.pow(((x - 14) / 7.5), 2) + Math.pow(((y - 35.5) / 3.6), 2));
        if ((d < 1)) {
          $set($get(g, y), x, "pond");
        } else if (((d < 1.35) && $T($mod($add(x, y), 3)))) {
          $set($get(g, y), x, "mud");
        }
      }
    }
    $set(area.labels, [14, 31], "the pond");
    for (let $152 = 6, $152e = 58; $152 < $152e; $152 += 1) {
      x = $152;
      if ($in($get($get(g, 37), x), ["lawn", "mud"])) {
        $set($get(g, 37), x, "path");
      }
    }
    for (let $153 = 34, $153e = 38; $153 < $153e; $153 += 1) {
      y = $153;
      $set($get(g, y), 6, "path");
    }
    for (let $154 = 31, $154e = 37; $154 < $154e; $154 += 1) {
      y = $154;
      for (let $155 = 46, $155e = 56; $155 < $155e; $155 += 1) {
        x = $155;
        $set($get(g, y), x, "glasshouse");
      }
    }
    for (let $156 = 30, $156e = 34; $156 < $156e; $156 += 1) {
      y = $156;
      for (let $157 = 3, $157e = 10; $157 < $157e; $157 += 1) {
        x = $157;
        $set($get(g, y), x, "henhouse");
      }
    }
    for (let $158 = 40, $158e = 43; $158 < $158e; $158 += 1) {
      y = $158;
      for (let $159 = 27, $159e = 37; $159 < $159e; $159 += 1) {
        x = $159;
        $set($get(g, y), x, "lodge");
      }
    }
    for (const $160 of SITES.items()) {
      const $161 = $u($160);
      sid = $161[0];
      const $162 = $u($161[1]);
      name = $162[0];
      kind = $162[1];
      door = $162[2];
      {
        const $163 = door;
        const $164 = $u($163);
        x = $164[0];
        y = $164[1];
      }
      $set($get(g, y), x, "door");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
    }
    for (let $165 = 30, $165e = (H - 1); $165 < $165e; $165 += 1) {
      y = $165;
      for (let $166 = 57, $166e = (W - 1); $166 < $166e; $166 += 1) {
        x = $166;
        $set($get(g, y), x, "hedge");
      }
    }
    $set($get(g, $get(MAZE_GATE, 1)), $get(MAZE_GATE, 0), "maze_gate");
    $set($get(g, $get(MAZE_GATE, 1)), ($get(MAZE_GATE, 0) - 1), "path");
    $set(area.links, MAZE_GATE, ["lead", "maze"]);
    $set(area.labels, MAZE_GATE, "the hedge maze");
    for (const $167 of [[24, 31], [39, 31], [14, 30]]) {
      const $168 = $u($167);
      x = $168[0];
      y = $168[1];
      $set($get(g, y), x, "bench");
    }
    for (const $169 of [[26, 33], [37, 33]]) {
      const $170 = $u($169);
      x = $170[0];
      y = $170[1];
      $set($get(g, y), x, "statue");
    }
    for (const $171 of [[29, 27], [34, 27], [30, 38], [33, 38]]) {
      const $172 = $u($171);
      x = $172[0];
      y = $172[1];
      $set($get(g, y), x, "lamppost");
    }
    for (let $173 = 0, $173e = 70; $173 < $173e; $173 += 1) {
      _ = $173;
      { const $174 = rng.randrange(2, (W - 2)), $175 = rng.randrange((y1 + 5), (H - 2));
        x = $174;
        y = $175;
      }
      if ((($get($get(g, y), x) === "lawn") && (($176) => {
        let dx, dy;
        for (const $177 of $176) {
          dx = $177;
          for (const $178 of [-1, 0, 1]) {
            dy = $178;
            if (!($in($get($get(g, $add(y, dy)), $add(x, dx)), ["lawn", "tree", "flowers"]))) return false;
          }
        }
        return true;
      })([-1, 0, 1]))) {
        $set($get(g, y), x, "tree");
      }
    }
    area.lit = new $S();
    area.start = [31, (y1 + 1)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["kitchen", ["tiles", ["WWWWWWWWWWWWW", "WOO.KK..SSS.W", "W...........W", "W.CCCC..1...W", "W.......tt..W", "W...........W", "WWWWWW+WWWWWW"], $d(["1", "cook"])], "dining", ["floor", ["WWWWWWWWWWWWW", "WN.N.H.N.N.LW", "W...........W", "W.ctttttttc.W", "W.....m.....W", "W...........W", "WWWWWW+WWWWWW"], $d([])], "study", ["carpet", ["WWWWWWWWWWWWW", "WSSS.Y.N.SSSW", "W...........W", "W.D....m....W", "W.c.........W", "W..........EW", "WWWWWW+WWWWWW"], $d([])], "library", ["carpet", ["WWWWWWWWWWWWW", "WSSSSSHSSSSSW", "W...........W", "WS.c..m..c.SW", "WS.........SW", "WS.F.....E.SW", "WWWWWW+WWWWWW"], $d([])], "pantry", ["floor", ["WWWWWW", "WSSS.W", "W..1.W", "W.t..W", "WL...W", "WWW+WW"], $d(["1", "butler"])], "office", ["carpet", ["WWWWWW", "WQ.N.W", "W..1.W", "W.D..W", "WS..EW", "WWW+WW"], $d(["1", "headmaid"])], "parlour", ["carpet", ["WWWWWWWWWWWWW", "WN.N.H.N.P.NW", "W...........W", "W.F.m.F.....W", "W..tt.......W", "WE.........LW", "WWWWWW+WWWWWW"], $d([])], "laundry", ["tiles", ["WWWWWWWWWWWWW", "WUUU..MM.RRRW", "W...........W", "W.A.........W", "WK....tt...AW", "W...........W", "WWWWWW+WWWWWW"], $d([])], "bedroom", ["carpet", ["WWWWWWWWWWWWW", "WN.BB..N.RR.W", "W.......m...W", "W...........W", "WS..c.....D.W", "WE.........LW", "WWWWWW+WWWWWW"], $d([])], "quarters", ["floor", ["WWWWWWWWWWWWW", "WB.B.N.B.B.RW", "W...........W", "W...........W", "W.t.......R.W", "WE..........W", "WWWWWW+WWWWWW"], $d([])], "bathroom", ["tiles", ["WWWWWW", "WXX.NW", "W....W", "WK...W", "W...EW", "WWW+WW"], $d([])], "schoolroom", ["floor", ["WWWWWW", "WSQNSW", "W.1..W", "WD.D.W", "Wc..cW", "WWW+WW"], $d(["1", "tutor"])], "ballroom", ["floor", ["WWWWWWWWWWWWWWW", "WN.N.N.P.N.N.NW", "W.............W", "W.............W", "W......m......W", "W.............W", "W.c.c.....c.c.W", "WE...........EW", "WWWWWWW+WWWWWWW"], $d([])], "guestroom", ["carpet", ["WWWWWW", "WBBNRW", "W..1.W", "W.D..W", "WE..cW", "WWW+WW"], $d(["1", "cousin"])], "greenhouse", ["tiles", ["WWWWWWWWWWWWW", "WEEE.EEE.EEEW", "W...........W", "WE.E.1.E.E.EW", "W...........W", "WEE.EE.EEE.EW", "WWWWWW+WWWWWW"], $d(["1", "gardener"])], "henhouse", ["boards", ["WWWWWW", "Wnnn.W", "W....W", "WA...W", "W.n..W", "WWW+WW"], $d([])], "lodge", ["floor", ["WWWWWWWWWWWWW", "WT..A..N.SS.W", "W...........W", "WCCCCC......W", "W...........W", "W.c.....A...W", "WWWWWW+WWWWWW"], $d([])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "B", "bed", "t", "table", "C", "counter", "D", "desk", "S", "shelf", "O", "stove", "K", "sink", "U", "tub", "R", "wardrobe", "X", "bath", "P", "piano", "F", "sofa", "H", "fireplace", "N", "window", "Y", "display", "L", "clock", "Q", "rota", "E", "plant", "c", "chair", "T", "telephone", "A", "basket", "M", "mangle", "n", "nest", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  make_interior = (world, sid, flags) => {
    let name, kind, _, floor, rows, cast, g, spots, seat, y, row, area, role, x, line, ch, t;
    {
      const $179 = $get(SITES, sid);
      const $180 = $u($179);
      name = $180[0];
      kind = $180[1];
      _ = $180[2];
    }
    {
      const $181 = $get(ROOMS, kind);
      const $182 = $u($181);
      floor = $182[0];
      rows = $182[1];
      cast = $182[2];
    }
    { const $183 = [], $184 = $d([]), $185 = null;
      g = $183;
      spots = $184;
      seat = $185;
    }
    { let $186n = 0; for (const $186 of rows) {
      y = $186n++;
      row = $186;
      line = [];
      { let $187n = 0; for (const $187 of row) {
        x = $187n++;
        ch = $187;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else if ((ch === "m")) {
          seat = [x, y];
          $n.append(line, floor);
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    area = $K(Area, null, ["inside", ["bld", sid], g, name], {edge: null});
    area.site = sid;
    area.seat = seat;
    { let $188n = 0; for (const $188 of rows) {
      y = $188n++;
      row = $188;
      { let $189n = 0; for (const $189 of row) {
        x = $189n++;
        ch = $189;
        if ((ch === "+")) {
          area.start = [x, (y - 1)];
        }
      } }
    } }
    if (((sid === "study") && $in("taken:the Larkspur Star", flags))) {
      { let $190n = 0; for (const $190 of g) {
        y = $190n++;
        row = $190;
        { let $191n = 0; for (const $191 of row) {
          x = $191n++;
          t = $191;
          if ((t === "display")) {
            $set(row, x, "shelf");
          }
        } }
      } }
    }
    for (const $192 of spots.items()) {
      const $193 = $u($192);
      role = $193[0];
      const $194 = $u($193[1]);
      x = $194[0];
      y = $194[1];
      if ($in(role, $get(world, "people"))) {
        $n.append(area.mobs, make_person(world, role, x, y));
      }
    }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["master", ["master", null, "", "the Master of Larkspur"], "headmaid", ["headmaid", "F", "Mrs.", "the Head Maid"], "butler", ["butler", "M", "Mr.", "the butler"], "cook", ["cook", null, "", "the cook"], "gardener", ["gardener", null, "", "the gardener"], "grocer", ["grocer", "M", "", "the grocer, from the village"], "tutor", ["tutor", "F", "Miss", "the Master's secretary"], "cousin", ["cousin", "M", "", "the Master's cousin, visiting"], "maid1", ["maid1", "F", "", "a maid"], "maid2", ["maid2", "F", "", "a maid"], "maid3", ["maid3", "F", "", "a maid"], "dowager", ["dowager", "F", "Lady", "the Dowager"]]);
  $M.ROLES = ROLES;
  MAIDS = ["maid1", "maid2", "maid3"];
  $M.MAIDS = MAIDS;
  SUSPECTS = ["maid1", "maid2", "maid3", "cousin", "tutor", "butler"];
  $M.SUSPECTS = SUSPECTS;
  SHOPS = $d(["grocer", "van", "cook", "kitchen"]);
  $M.SHOPS = SHOPS;
  make_people = (rng) => {
    let people, used, role, tile, sex, honorific, title, name, first, last, full, short;
    people = $d([]);
    used = new $S();
    for (const $195 of ROLES.items()) {
      const $196 = $u($195);
      role = $196[0];
      const $197 = $u($196[1]);
      tile = $197[0];
      sex = $197[1];
      honorific = $197[2];
      title = $197[3];
      sex = ($T(sex) ? sex : rng.choice("MF"));
      name = null;
      while ((!$T(name) || $in(name, used) || $in($get($n.split(name), -1), (($198) => {
        const $r = new $S();
        let n;
        for (const $199 of $198) {
          n = $199;
          if (!$in(" ", n)) continue;
          $r.add($get($n.split(n), -1));
        }
        return $r;
      })(used)))) {
        if ($in(role, MAIDS)) {
          name = rng.choice(MAID_FIRST);
        } else {
          name = person_name(rng, sex);
        }
      }
      used.add(name);
      first = $get($n.split(name), 0);
      last = $get($n.split(name), -1);
      full = ($T(honorific) ? $fmt("%s %s", [honorific, name]) : name);
      short = ($T(honorific) ? $fmt("%s %s", [honorific, last]) : first);
      $set(people, role, $d(["first", first, "sex", sex, "tile", tile, "name", full, "short", short, "title", title, "hon", honorific]));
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
    {
      const $200 = role_talk(world, role);
      const $201 = $u($200);
      m.talk = $201[0];
      m.greet = $201[1];
    }
    return m;
  };
  $M.make_person = make_person;
  pronouns = (sex, key) => {
    let m;
    m = (sex === "M");
    return $get($d(["he", ($T(m) ? "he" : "she"), "He", ($T(m) ? "He" : "She"), "his", ($T(m) ? "his" : "her"), "him", ($T(m) ? "him" : "her"), "His", ($T(m) ? "His" : "Her")]), key);
  };
  $M.pronouns = pronouns;
  fill = (text, world) => {
    let p, names, r, v, ph, k, m;
    p = $get(world, "people");
    names = (($202) => {
      const $r = new $D();
      let r, v;
      for (const $203 of $202) {
        const $204 = $u($203);
        r = $204[0];
        v = $204[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($205) => {
      const $r = new $D();
      let r, v;
      for (const $206 of $205) {
        const $207 = $u($206);
        r = $207[0];
        v = $207[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    names.update((($208) => {
      const $r = new $D();
      let r, v;
      for (const $209 of $208) {
        const $210 = $u($209);
        r = $210[0];
        v = $210[1];
        $r.set((r + "_first"), $get(v, "first"));
      }
      return $r;
    })(p.items()));
    for (const $211 of p.items()) {
      const $212 = $u($211);
      r = $212[0];
      v = $212[1];
      for (const $213 of ["he", "He", "his", "him", "His"]) {
        k = $213;
        $set(names, $fmt("%s_%s", [r, k]), pronouns($get(v, "sex"), k));
      }
      $set(names, (r + "_title"), $get(v, "title"));
    }
    ph = $get(p, $get(world, "phantom"));
    for (const $214 of ["he", "He", "his", "him", "His"]) {
      k = $214;
      $set(names, ("phantom_" + k), pronouns($get(ph, "sex"), k));
    }
    m = $get(world, "master");
    names.update($d(["phantom", $get(ph, "short"), "phantom_full", $get(ph, "name"), "master_age", $get(m, "age"), "sir", $get(world, "sir"), "master_type", $n.lower($get($get(MASTER_TYPES, $get(m, "type")), 0)), "flavour", $get(world, "flavour"), "fav_type", $get(m, "favourite")]));
    $set(names, "Flavour", cap($get(world, "flavour")));
    $set(names, "wish", $format($get($get(WISHES, $get(world, "wish")), 1), [], names));
    for (const $215 of MAIDS) {
      r = $215;
      $set(names, (r + "_colour"), $n.lower($get($get($get(world, "maids"), r), "uniform")));
    }
    return $format(text, [], names);
  };
  $M.fill = fill;
  TOPICS = $d(["birt", "The Master's birthday's on Sunday. {master_age}, this year. The Master says no fuss. There's always a CAKE, though. And PRESENTS.", "part", "A party? The Master's never wanted one. Not since the old Master and Mistress went abroad. We have one anyway, in the BALLROOM, at five on Sunday.", "cake", "The cake! It's always the maids' job. Flour, sugar, butter, eggs, cream, and the Master's favourite FLAVOUR. The family RECIPE book's in the kitchen. Or it was.", "flav", "The Master's favourite? You'd have to ask someone who's known {master_him} a long time. {butler}, maybe.", "pres", "Every maid gives the Master a present. Something you've made is best. Something the Master WISHES for is better.", "wish", "What does the Master wish for? I've no idea. The Master never says. {butler} might know. Or ask the Master, nicely.", "dowa", "{dowager}. The Master's great-aunt. She holds the purse strings, and she's coming on Sunday to see if Larkspur's fit to keep. If it isn't, it's sold, and we're all out on our ears.", "phan", "The Phantom of Larkspur. Leaves a calling card, and takes something, every night. {headmaid} is beside herself.", "card", "The Phantom's calling cards. Every morning, a new one, saying what's next. Cheek!", "head", "{headmaid}, the Head Maid. Her office is on the north side of the south corridor. She keeps the ROTA.", "rota", "The rota's on the board in {headmaid}'s office: who does what, when. Whoever gets there first, mostly.", "butl", "{butler}. Been at Larkspur since before the Master was born. The pantry, off the north corridor.", "cook", "{cook}'s in the kitchen, north-west corner. Ask nicely and you'll get flour and sugar and butter.", "gard", "{gardener} keeps the greenhouse, and the hens, and the maze. Out past the fountain, east side.", "groc", "The grocer's van comes to the lodge, ten till four. Bring your wages.", "lodg", "The lodge is at the end of the drive, south of the fountain.", "maze", "The hedge maze, east of the greenhouse. Mind the GEESE.", "gees", "The geese in the maze. Vicious. Utterly vicious.", "cell", "The cellar steps are at the west end of the south corridor. The wine cellar, and past it, they say, the old servants' TUNNELS.", "tunn", "The old tunnels under the house. Nobody's been down since the war. Which war, nobody remembers.", "atti", "The attic stairs are at the top of the Grand Hall. Bats. And the old nursery things, and the TOWER room.", "towe", "The tower room's at the top of the attic. Locked for years.", "star", "The Larkspur Star. A sapphire brooch, the family's pride. In the display case in the study.", "reci", "The Larkspur recipe book: two hundred years of cakes.", "laun", "The laundry's off the south corridor, west side. Fresh uniforms in the wardrobe, if there are any clean.", "unif", "A maid's uniform is her pride. Headdress, apron, blouse, skirt, stockings. A smudge and you're half the maid you were.", "fresh", "Fresh uniforms are in the laundry wardrobe.", "ball", "The ballroom's off the south corridor, east side.", "hens", "The hens are in the henhouse, west of the pond. Eggs in the nest boxes, mornings.", "egg", "Eggs come from the henhouse, or the grocer's van.", "cous", "The Master's cousin, {cousin_full}. Staying in the guest room. Says it's to wish the Master many happy returns.", "secr", "{tutor}, the Master's secretary. Keeps the Master's papers in the schoolroom.", "mast", "The Master? {master_age} on Sunday. Kind, really, under it all. Lonely, if you ask me. Which you didn't.", "pare", "The old Master and Mistress? Abroad. Have been for years. They write, sometimes. Not often enough."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["headmaid", ["Ah. You. Is your headdress straight?", $d(["job", "I am the Head Maid of Larkspur, and I run this house. You will do your share of the ROTA, keep your uniform spotless, and not dawdle.", "rota", "Morning: wake the Master, half six. BREAKFAST, seven. LAUNDRY, nine. LUNCH, half eleven. CLEANING, one. TEA, three. A WALK with the Master, half four. DINNER, half six. The BATH, eight. BEDTIME, nine. Whoever does it first gets the credit. Whoever does it badly gets me.", "brea", "Breakfast is cooked in the kitchen and served in the dining room, seven till half past eight.", "lunc", "Luncheon: cooked in the kitchen, served in the dining room, half eleven till one.", "tea", "Afternoon tea: made in the kitchen, served in the parlour, three till four.", "dinn", "Dinner: cooked in the kitchen, served in the dining room, half six till half seven.", "laun", "The laundry: wash, mangle, press. Nine till half eleven. It's how there come to be clean uniforms.", "clea", "One till three, dust. Every room collects it. Sweep it up by walking over it. I will be checking.", "walk", "Half four till six, someone takes the Master for a walk in the grounds. Ask the Master to COME.", "bath", "Eight till nine: the Master's bath. The taps in the bathroom.", "bedt", "Nine till ten: the Master is to be in bed, tucked in, with a story if requested. In the Master's bedroom.", "wake", "Half six till half seven: wake the Master. Gently.", "wage", "Wages are paid every morning at six. Don't spend them all at the grocer's.", "phan", "The Phantom! In MY house! If you see anything, anything at all, you tell me. Better still, catch them.", "card", "Every morning a card, saying what goes next. It came with the post the first time. Now it's just... there.", "dowa", "{dowager} arrives at two on Sunday. She'll inspect the house at three, with tea in the parlour. If Larkspur isn't spotless, it will be sold. And then where will we be?", "favo", "Favor is the Master's to give, not mine. Work hard and you'll have it. Make a mess of things and you'll lose it. Lose it all and you're dismissed.", "stre", "Stress? In my day we didn't have Stress. We had WORK. ...Have a cup of tea. A sit-down in your quarters helps."])], "butler", ["Good day to you, miss.", $d(["job", "I am the butler, miss. The silver, the wine, the door, and keeping an eye on the Master. I've done it since before the Master was born.", "mast", "The Master is {master_age} on Sunday, and lonelier than anyone should be at any age. The old Master and Mistress went abroad. They write. Not often enough.", "flav", $d(["check", ["Affection", 6], "ok", "The Master's favourite? {Flavour}, miss. Always has been. Since {master_he} was small enough to need a cushion at the table.", "fail", "Oh, I couldn't say, miss. Not to someone I hardly know.", "flag", "know:flavour"]), "wish", $d(["check", ["Affection", 8], "ok", "What does the Master wish for? Never says. But I think... {wish}.", "fail", "The Master's wishes are the Master's business, miss.", "flag", "know:wish"]), "mend", "Mend something? I'm handy with old clocks and music boxes. Bring it to me.", "musi", "There was a music box. The Mistress's. It played a lullaby. It went up to the attic, years ago, with her things. The TOWER room, I think.", "lant", "A lantern? For the cellar? Here, miss. Mind the steps.", "spoo", "The silver teaspoons! Twelve of them, since 1820. Whoever took them had better bring them back.", "phan", "A bad business, miss. A very bad business.", "cell", "The cellar's mine. The wine, anyway. Past it, the old TUNNELS. I keep the door locked. Something clanks.", "clan", "The suit of armour from the old hall went down to the tunnels, years ago. Clockwork. It still walks, some nights. Wind it down and it'll stand still.", "memo", $d(["check", ["Affection", 6], "ok", "A memory, for a scrapbook? Here. The Master's first birthday at Larkspur. You can see me in the back. I had hair.", "fail", "I'm not one for keepsakes, miss.", "flag", "photo:butler", "give", "photo"])])], "cook", ["Mind the floor, it's just been done.", $d(["job", "I cook. You maids carry it in and take the credit. Well, someone has to. Use the STOVE if you're cooking for the Master.", "stov", "The stove's at the back. Breakfast, lunch, tea, dinner: cook it there, carry it in hot.", "flou", "Flour and sugar and butter? I'll spare you some. Say INGREDIENTS.", "ingr", "Flour, sugar, butter. Here. Eggs from the henhouse, cream from the grocer, and whatever else you need.", "reci", "My recipe book! Two hundred years of Larkspur cakes, and the Phantom had it away in the night. I could cry.", "cake", "For the birthday? You maids bake it, it's tradition. Every maid lends a hand, and the more of you the better it turns out. PRACTICE first, at the stove.", "prac", "Practise on a little one. Use the stove. Flour, sugar, butter, eggs.", "flav", "The Master's favourite flavour? The Master eats what's put in front of {master_him}. Ask {butler}; he'd know.", "memo", $d(["check", ["Affection", 6], "ok", "A photo? Oh, go on then. That's the Master with flour all down {master_his} front. Wouldn't sit still for the camera.", "fail", "I've no time for photographs. Can't you see I'm busy?", "flag", "photo:cook", "give", "photo"])])], "gardener", ["Wipe your feet when you go back in.", $d(["job", "Greenhouse, the beds, the hens, the maze, the lawns. On my own. Ask for STRAWBERRIES, LEMONS or HONEY, if you've a use for them.", "stra", $d(["check", ["Affection", 4], "ok", "Strawberries. The first of them. Mind you use them well.", "fail", "They're not ripe. Ask me again tomorrow.", "flag", "gave:strawberries", "give", "strawberries"]), "lemo", $d(["check", ["Affection", 4], "ok", "Lemons, off the old tree. Here.", "fail", "I can spare none today.", "flag", "gave:lemons", "give", "lemons"]), "hone", $d(["check", ["Affection", 6], "ok", "Honey, from the hives by the maze. Don't tell the bees.", "fail", "Honey's for those that earn it.", "flag", "gave:honey", "give", "honey"]), "gees", "Those geese have taken the maze. Can't get in to clip the hedges. Somebody wants to calm them down.", "maze", "The maze is east of the greenhouse. The geese are in it. And something else, at the middle.", "kite", "A kite? Fly it from the lawn by the fountain. Plenty of wind.", "memo", $d(["check", ["Affection", 8], "ok", "A photo? This one. The Master and the old Master, planting the rose by the fountain.", "fail", "Photos. Hmph.", "flag", "photo:gardener", "give", "photo"])])], "grocer", ["Morning! What'll it be?", $d(["job", "The van comes up from the village, ten till four. Flour, eggs, cream, and anything else. Say BUY.", "lett", "A letter to post? Give it here, I'll see it goes.", "phan", "A Phantom? Up at the Hall? It'll be in the papers by Friday."])], "tutor", ["Hm? Oh. Hello.", $d(["job", "I keep the Master's papers in order. Letters, accounts, the estate. Somebody has to read all of it.", "dowa", "{dowager} wants the accounts in order by Sunday. They are. She'll find something wrong with them anyway.", "writ", "Writing? Me? I write... letters. Business letters. Why?", "phan", "The Phantom. Isn't it thrilling? I mean... dreadful. Dreadful.", "memo", $d(["check", ["Affection", 6], "ok", "From the files. The household, all together on the terrace, ten years ago.", "fail", "Those are estate papers, not keepsakes.", "flag", "photo:tutor", "give", "photo"])])], "cousin", ["Oh, it's one of the maids. What?", $d(["job", "I'm the Master's cousin. Family. Just visiting. For the birthday, you understand.", "hous", "Larkspur? A drafty old pile. Worth a fortune, mind. Not that I'd know.", "dowa", "Great-Aunt {dowager}? Dear old thing. If she sells up, well, someone has to buy it.", "phan", "A Phantom, is it? How very exciting. Probably one of you maids.", "lett", "Actually, yes. Take this to the grocer for the post. And don't read it."])], "dowager", ["You may curtsey.", $d(["job", "I am the Dowager {dowager}, and I hold the Larkspur purse. I am here to see whether this house is fit to keep.", "hous", "Larkspur is a great deal of house for one young person and a parcel of maids. We shall see.", "mast", "My great-nephew... niece... the Master is a dear, and far too much alone.", "tea", "Tea is at three, in the parlour. It had better be hot.", "phan", "A PHANTOM? In a house of mine? I trust it has been dealt with."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  MAID_TALK = $d(["job", "I'm a maid, same as you. Better than you, mostly.", "rota", "First come, first served. If you want the credit, get there first.", "cake", "The cake's all of us together. If you're nice to me, I'll help.", "phan", "Don't look at me! ...Why are you looking at me?", "mast", "The Master's sweet. A bit sad. I'd like to see {master_him} smile on Sunday."]);
  $M.MAID_TALK = MAID_TALK;
  WISHES = $d(["warm", ["scarf", "something warm, made by hand, like the scarves {master_his} mother used to knit"], "music", ["mended music box", "to hear {master_his} mother's music box play again. It's up in the attic somewhere, broken"], "sky", ["kite", "to fly a kite on the lawn, the way {master_he} did with {master_his} father"], "home", ["scrapbook", "to know Larkspur is a home and not just a house: the people in it, and their memories"], "faces", ["painting", "a picture of the family, all together, the way it was"]]);
  $M.WISHES = WISHES;
  NIGHTS = [["kitchen", "recipe book"], ["pantry", "spoons"], ["bedroom", "slippers"], ["parlour", "portrait"], ["laundry", "stockings"], ["study", "the Larkspur Star"]];
  $M.NIGHTS = NIGHTS;
  CARD_TEXT = ["Larkspur. Tonight: the {room}. Yours, the Phantom.", "With compliments. Tonight: the {room}. The Phantom.", "Too slow! Tonight: the {room}. -P.", "Tonight: the {room}. Try to keep up. -P.", "Tomorrow, on the eve of the birthday, I take the STAR. And tonight: the {room}. -P.", "Tonight: the Larkspur STAR, from the {room}. -P."];
  $M.CARD_TEXT = CARD_TEXT;
  MOTIVES = $d(["maid", "I only wanted the Master to notice me. If the rest of you looked hopeless, I'd win the week, and the Master would thank ME at the party. I put it all somewhere safe. I'm sorry.", "cousin", "Oh, very well! If the house looked a shambles, Aunt {dowager} would sell it, and I'd have bought it, cheap. It's a perfectly good plan. It's just that you've spoiled it.", "tutor", "I'm writing a novel. A mystery. I needed to know how it FELT, a real Phantom, a real country house. Chapter Seven was going so well. I'd have given everything back.", "butler", "The Master loves detective stories, miss. Has since {master_he} was small. I thought, a real mystery, for the birthday. Everything's quite safe. I'm afraid I got rather carried away."]);
  $M.MOTIVES = MOTIVES;
  phantom_tells = (world, rng) => {
    let ph, w, looks, hair, common, m, tells;
    ph = $get(world, "phantom");
    w = world;
    looks = (($216) => {
      const $r = new $D();
      let r;
      for (const $217 of $216) {
        r = $217;
        $r.set(r, $get($get(w, "looks"), r));
      }
      return $r;
    })(SUSPECTS);
    hair = $n.lower($get($get(looks, ph), "hair"));
    common = [[$fmt1("a long %s hair, caught on the latch", hair), (($218) => {
      const $r = [];
      let r;
      for (const $219 of $218) {
        r = $219;
        if (!($eq($n.lower($get($get(looks, r), "hair")), hair))) continue;
        $r.push(r);
      }
      return $r;
    })(SUSPECTS)]];
    if ($in(ph, MAIDS)) {
      m = $get($get(w, "maids"), ph);
      tells = [[$fmt1("a thread of %s cloth, snagged on a nail: the colour of a maid's uniform", $n.lower($get(m, "uniform"))), (($220) => {
        const $r = [];
        let r;
        for (const $221 of $220) {
          r = $221;
          if (!($eq($get($get($get(w, "maids"), r), "uniform"), $get(m, "uniform")))) continue;
          $r.push(r);
        }
        return $r;
      })(MAIDS)], [$fmt1("a lingering smell of %s", $get(m, "scent")), (($222) => {
        const $r = [];
        let r;
        for (const $223 of $222) {
          r = $223;
          if (!($eq($get($get($get(w, "maids"), r), "scent"), $get(m, "scent")))) continue;
          $r.push(r);
        }
        return $r;
      })(MAIDS)], [$fmt1("a sweet wrapper: %s", $get(m, "snack")), (($224) => {
        const $r = [];
        let r;
        for (const $225 of $224) {
          r = $225;
          if (!($eq($get($get($get(w, "maids"), r), "snack"), $get(m, "snack")))) continue;
          $r.push(r);
        }
        return $r;
      })(MAIDS)], ["small footprints, in a maid's shoes", $b.list(MAIDS)]];
    } else if ((ph === "cousin")) {
      tells = [["a whiff of expensive cologne", ["cousin"]], [$fmt1("a gold cufflink, engraved %s", $get($get($get($get(w, "people"), "cousin"), "first"), 0)), ["cousin"]], ["riding-boot prints on the carpet", ["cousin"]], ["a London estate agent's card, with a pencilled valuation of the house", ["cousin"]]];
    } else if ((ph === "tutor")) {
      tells = [["chalk dust on the sill", ["tutor"]], ["a page in tiny, neat handwriting: 'CHAPTER SEVEN. The Phantom strikes again...'", ["tutor"]], ["an inky fingerprint", ["tutor"]], ["a chewed pencil stub", ["tutor"]]];
    } else {
      tells = [["a faint smell of silver polish", ["butler"]], ["white cotton fibres, from a butler's gloves", ["butler"]], ["everything put back very neatly. Even the thief tidied up", ["butler"]], ["the winding key of the hall clock", ["butler"]]];
    }
    rng.shuffle(tells);
    return $add(tells, common);
  };
  $M.phantom_tells = phantom_tells;
  ERRANDS = [$d(["id", "eggs", "giver", "cook", "kind", "fetch", "thing", "eggs", "ask", "Fetch me eggs from the henhouse, would you? My knees won't take the path.", "thanks", "Lovely. Here, for your trouble.", "pay", 3]), $d(["id", "geese", "giver", "gardener", "kind", "calm", "thing", "goose", "ask", "Those geese in the maze. The big one, at the middle. Calm it down for me and you can have anything from the greenhouse.", "thanks", "You did it? You're braver than me. Help yourself, any time.", "pay", 0]), $d(["id", "spoons", "giver", "butler", "kind", "stolen", "thing", "spoons", "ask", "If you should come across the silver teaspoons, miss, I would be very grateful.", "thanks", "All twelve! Thank you, miss. I shan't forget it.", "pay", 5]), $d(["id", "recipe", "giver", "cook", "kind", "stolen", "thing", "recipe book", "ask", "My recipe book! Find it and you'll never go hungry in this kitchen.", "thanks", "My book! Oh, you lamb.", "pay", 0]), $d(["id", "letter", "giver", "cousin", "kind", "deliver", "thing", "post", "to", "grocer", "ask", "Take this letter to the grocer's van for the post. Today.", "thanks", "Done? Good. Run along.", "pay", 2])];
  $M.ERRANDS = ERRANDS;
  MAID_ERRANDS = [$d(["kind", "fetch", "thing", "ribbon", "ask", "I lost my best ribbon. Up in the ATTIC, I think, when I was chasing a bat. Would you look?", "thanks", "My ribbon! You're a dear. I'll help with the cake, promise."]), $d(["kind", "chore", "thing", "laundry", "ask", "Would you do the laundry for me today? I've got so much else on.", "thanks", "You did it? You're a lifesaver. I owe you."]), $d(["kind", "fetch", "thing", "chocolate", "ask", "I'd kill for some chocolate. Not really. But nearly. The grocer has it.", "thanks", "Chocolate! You angel."]), $d(["kind", "chore", "thing", "tea", "ask", "Would you do afternoon tea today? The Master makes me nervous when I pour.", "thanks", "Was the Master pleased? Oh, good. Thank you."]), $d(["kind", "deliver", "thing", "post", "to", "grocer", "ask", "Would you post this letter home for me? At the grocer's van.", "thanks", "Posted? Thank you. Mum worries."])];
  $M.MAID_ERRANDS = MAID_ERRANDS;
  EVENTS = $d(["hens", ["A herd of animals goes crazy!", "The hens are out! All over the lawns. Catch them and put them back in the henhouse."], "penguin", ["A wild animal escaped from the nearby zoo!", "There's a penguin loose in the house. The zookeeper's at the lodge."], "map", ["A treasure map is found in the study!", "An old map of the hedge maze, with an X at the middle."], "egg", ["Someone dug up a dinosaur egg in the yard!", "An enormous speckled egg, under the roses. It's warm. It should be kept warm."], "ghost", ["Ghost of one of the Master's ancestors!", "The Grey Lady walks the Grand Hall tonight."], "ufo", ["A UFO lands in the mansion's garden!", "A flying saucer, on the lawn by the pond, smoking slightly."], "doll", ["A cursed laughing doll is in the yard!", "A porcelain doll, giggling, on the terrace. Then in the house."], "princess", ["Princess of a ruined country flees to the mansion!", "A princess, at the lodge, in a hurry, and men in sunglasses not far behind."], "cold", ["Master caught a cold!", "The Master is in bed with a cold, and very sorry for {master_him}self."], "vase", ["An expensive vase gets smashed!", "The Ming vase in the Grand Hall is in pieces. Someone's saying it was you."], "fire", ["Fire!", "The kitchen's on fire! Only a bit. So far."], "ninjas", ["Surrounded by a mysterious group of ninjas!", "Ninjas. In the house. They seem to be looking for the Master."], "tv", ["A TV show comes to shoot some footage!", "A television crew, filming 'Great Houses of England' in the ballroom, today only."]]);
  $M.EVENTS = EVENTS;
  AUTO_EVENTS = ["hens", "penguin", "map", "egg", "ghost", "ufo", "doll", "princess", "cold", "vase", "fire", "ninjas", "tv"];
  $M.AUTO_EVENTS = AUTO_EVENTS;
  Lead = namedtuple("Lead", "name theme levels boss monsters hazard dark");
  $M.Lead = Lead;
  LEADS = $d(["cellar", Lead("the cellar", "cellar", 2, "knight", ["mouse", "dust", "spider", "rat"], "puddle", true), "attic", Lead("the attic", "attic", 2, null, ["dust", "moth", "bat", "spider"], "cobweb", true), "maze", Lead("the hedge maze", "maze", 1, "goose", ["goose", "wasp", "goose"], "hay", false)]);
  $M.LEADS = LEADS;
  THEMES = $d(["cellar", $d([1, "cellar", 2, "tunnels"]), "attic", $d([1, "attic", 2, "tower"]), "maze", $d([1, "maze"])]);
  $M.THEMES = THEMES;
  LEVEL_NAMES = $d([["cellar", 1], "the wine cellar", ["cellar", 2], "the old tunnels", ["attic", 1], "the attic", ["attic", 2], "the tower room", ["maze", 1], "the middle of the maze"]);
  $M.LEVEL_NAMES = LEVEL_NAMES;
  STASH_PLACES = [["cellar", 2], ["attic", 2], ["maze", 1]];
  $M.STASH_PLACES = STASH_PLACES;
  LORE = $d([["cellar", 1], "A wine list in faded ink: '1898. Do not drink. Do not let Cook near it.'", ["cellar", 2], "Chalked on the bricks, very old: 'Maids' way to the village. Mind the knight.'", ["attic", 1], "A child's drawing, in crayon: a big house, a lot of people in aprons, and a small one in the middle, smiling.", ["attic", 2], "A diary page: 'My darling will be grown before I know it. I shall leave the music box for when I'm away.'", ["maze", 1], "Carved into the sundial: 'I COUNT ONLY THE SUNNY HOURS.'"]);
  $M.LORE = LORE;
  generate_world = (seed) => {
    let rng, world, m, used_colours, used_scents, used_snacks, r, witnesses, events, errands, pool, e, md;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "people", make_people(rng)]);
    $set(world, "master", roll_master(rng));
    $set($get($get(world, "people"), "master"), "sex", rng.choice("MF"));
    m = $get(world, "master");
    $set(world, "sir", (($get($get($get(world, "people"), "master"), "sex") === "M") ? "sir" : "miss"));
    $set($get($get(world, "people"), "master"), "name", $fmt("%s %s", [(($get($get($get(world, "people"), "master"), "sex") === "M") ? "Master" : "Miss"), rng.choice((($get($get($get(world, "people"), "master"), "sex") === "M") ? FIRST_M : FIRST_F))]));
    $set($get($get(world, "people"), "master"), "first", $get($n.split($get($get($get(world, "people"), "master"), "name")), 1));
    $set($get($get(world, "people"), "master"), "short", "the Master");
    $set(world, "maids", $d([]));
    { const $226 = new $S(), $227 = new $S(), $228 = new $S();
      used_colours = $226;
      used_scents = $227;
      used_snacks = $228;
    }
    for (const $229 of MAIDS) {
      r = $229;
      md = roll_maid(rng);
      while ($in($get(md, "uniform"), used_colours)) {
        $set(md, "uniform", roll_color(rng));
      }
      used_colours.add($get(md, "uniform"));
      $set(md, "scent", rng.choice((($230) => {
        const $r = [];
        let s;
        for (const $231 of $230) {
          s = $231;
          if (!(!$in(s, used_scents))) continue;
          $r.push(s);
        }
        return $r;
      })(SCENTS)));
      used_scents.add($get(md, "scent"));
      $set(md, "snack", rng.choice((($232) => {
        const $r = [];
        let s;
        for (const $233 of $232) {
          s = $233;
          if (!(!$in(s, used_snacks))) continue;
          $r.push(s);
        }
        return $r;
      })(SNACKS)));
      used_snacks.add($get(md, "snack"));
      $set(md, "devil", (rng.random() < 0.5));
      $set($get(world, "maids"), r, md);
      $set($get($get(world, "people"), r), "title", $fmt("a %s maid in %s", [$n.lower($get($get(md, "types"), 0)), $n.lower($get(md, "uniform"))]));
    }
    $set(world, "looks", (($234) => {
      const $r = new $D();
      let r;
      for (const $235 of $234) {
        r = $235;
        $r.set(r, $d(["hair", $get($get($get(world, "maids"), r), "hair")]));
      }
      return $r;
    })(MAIDS));
    $get(world, "looks").update($d(["cousin", $d(["hair", "Gold"]), "tutor", $d(["hair", "Gray"]), "butler", $d(["hair", "Silver"])]));
    $set(world, "phantom", rng.choice(SUSPECTS));
    $set(world, "tells", phantom_tells(world, rng));
    witnesses = (($236) => {
      const $r = [];
      let r;
      for (const $237 of $236) {
        r = $237;
        if (!(!$eq(r, $get(world, "phantom")))) continue;
        $r.push(r);
      }
      return $r;
    })(["cook", "gardener", "butler", "tutor", "maid1", "maid2", "maid3", "headmaid"]);
    $set(world, "witness", $dict($b.zip(rng.sample(witnesses, 2), [4, 0])));
    $set(world, "stash", $b.list(rng.choice(STASH_PLACES)));
    $set(world, "wish", rng.choice($b.sorted(WISHES, null, null)));
    $set(world, "flavour", rng.choice($b.sorted(FLAVOURS, null, null)));
    events = $b.list(AUTO_EVENTS);
    rng.shuffle(events);
    $set(world, "events", (() => {
      const $r = new $D();
      let d;
      for (let $239 = 1, $239e = 6; $239 < $239e; $239 += 1) {
        d = $239;
        $r.set(d, [$get(events, (d - 1)), rng.randint(9, 15)]);
      }
      return $r;
    })());
    $set(world, "spare_events", $slice(events, 5));
    errands = (($240) => {
      const $r = [];
      let e;
      for (const $241 of $240) {
        e = $241;
        $r.push($dict(e));
      }
      return $r;
    })(ERRANDS);
    pool = $b.list(MAID_ERRANDS);
    rng.shuffle(pool);
    for (const $242 of $b.zip(MAIDS, pool)) {
      const $243 = $u($242);
      r = $243[0];
      e = $243[1];
      e = $dict(e);
      $set(e, "id", ("maid:" + r));
      $set(e, "giver", r);
      $set(e, "pay", 0);
      if (($get(e, "kind") === "chore")) {
        $set(e, "day", null);
      }
      $n.append(errands, e);
    }
    $set(world, "errands", errands);
    $set(world, "ribbon_maid", (($244) => {
      let e;
      for (const $245 of $244) {
        e = $245;
        if (!((e.get("thing") === "ribbon"))) continue;
        return $get(e, "giver");
      }
      return null;
    })(errands));
    $set($get(world, "looks"), "master", $d(["hair", $get(m, "hair")]));
    return world;
  };
  $M.generate_world = generate_world;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $246 = kind, $247 = key, $248 = grid, $249 = name;
        self.kind = $246;
        self.key = $247;
        self.grid = $248;
        self.name = $249;
      }
      { const $250 = $b.len(grid), $251 = $b.len($get(grid, 0));
        self.h = $250;
        self.w = $251;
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
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.down = null;
      self.site = null;
      self.lead = null;
      self.seat = null;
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
      for (const $252 of self.mobs) {
        m = $252;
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
      { const $253 = tile, $254 = name, $255 = x, $256 = y;
        self.tile = $253;
        self.name = $254;
        self.x = $255;
        self.y = $256;
      }
      self.kind = null;
      self.hostile = false;
      self.stress = 0;
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.stuck = 0;
      self.title = name;
      self.role = null;
      { const $257 = $d([]), $258 = "";
        self.talk = $257;
        self.greet = $258;
      }
      self.known = false;
      self.shop = null;
      self.roam = null;
      self.home = null;
      self.errand = null;
      self.ally = false;
      self.visitor = false;
      self.way = null;
      self.event = null;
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
    mob.boss = ($T(boss) ? boss : $in("boss", m.traits));
    if (($T(mob.boss) && (kind === "goose"))) {
      mob.name = "the Goose King";
    }
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  role_talk = (world, role) => {
    let n, greet, talk, text, _;
    if ($in(role, MAIDS)) {
      { const $259 = "Hello.", $260 = $dict(MAID_TALK);
        greet = $259;
        talk = $260;
      }
    } else {
      {
        const $261 = ROLE_TALK.get(role, ["...", $d([])]);
        const $262 = $u($261);
        greet = $262[0];
        talk = $262[1];
      }
      talk = $dict(talk);
    }
    n = $get(world, "witness").get(role);
    if ((n != null)) {
      {
        const $263 = $get($get(world, "tells"), n);
        const $264 = $u($263);
        text = $264[0];
        _ = $264[1];
      }
      $set(talk, "news", $fmt1("I saw something, the other night, by the Phantom's card. %s. Make of it what you like.", cap(text)));
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, theme, name, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, lore, special, kind, things, x, y, g, rooms, centers, end, openings, attempt, far_spots, kinds, want, _, carve, r, a, b, ring, w, h, i, j;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    {
      const $265 = ((lid !== "maze") ? [36, 26] : [31, 25]);
      const $266 = $u($265);
      W = $266[0];
      H = $266[1];
    }
    last = $eq(level, info.levels);
    if ((lid === "maze")) {
      {
        const $267 = maze_grid(W, H, rng);
        const $268 = $u($267);
        g = $268[0];
        rooms = $268[1];
        centers = $268[2];
      }
      end = $get(rooms, -1);
      openings = null;
    } else {
      for (let $269 = 0, $269e = 80; $269 < $269e; $269 += 1) {
        attempt = $269;
        g = blank(W, H, "dwall");
        rooms = [];
        want = rng.randint(6, 8);
        for (let $270 = 0, $270e = 400; $270 < $270e; $270 += 1) {
          _ = $270;
          if (($b.len(rooms) >= want)) {
            break;
          }
          { const $271 = rng.randint(4, 8), $272 = rng.randint(3, 6);
            w = $271;
            h = $272;
          }
          if (($T(last) && $T(info.boss) && ($b.len(rooms) === (want - 1)))) {
            { const $273 = 8, $274 = 5;
              w = $273;
              h = $274;
            }
          }
          { const $275 = rng.randint(1, ($sub(W, w) - 1)), $276 = rng.randint(1, ($sub(H, h) - 1));
            x = $275;
            y = $276;
          }
          if ((($277) => {
            let r;
            for (const $278 of $277) {
              r = $278;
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
        centers = (($279) => {
          const $r = [];
          let r;
          for (const $280 of $279) {
            r = $280;
            $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
          }
          return $r;
        })(rooms);
        carve = (a, b) => {
          let ax, ay, bx, by, x, y, pts;
          { const $281 = a, $282 = b;
            const $283 = $u($281);
            ax = $283[0];
            ay = $283[1];
            const $284 = $u($282);
            bx = $284[0];
            by = $284[1];
          }
          if ((rng.random() < 0.5)) {
            pts = (() => {
              const $r = [];
              let x;
              for (let $286 = $min2(ax, bx), $286e = ($max2(ax, bx) + 1); $286 < $286e; $286 += 1) {
                x = $286;
                $r.push([x, ay]);
              }
              return $r;
            })();
            pts = $iadd(pts, (() => {
              const $r = [];
              let y;
              for (let $288 = $min2(ay, by), $288e = ($max2(ay, by) + 1); $288 < $288e; $288 += 1) {
                y = $288;
                $r.push([bx, y]);
              }
              return $r;
            })());
          } else {
            pts = (() => {
              const $r = [];
              let y;
              for (let $290 = $min2(ay, by), $290e = ($max2(ay, by) + 1); $290 < $290e; $290 += 1) {
                y = $290;
                $r.push([ax, y]);
              }
              return $r;
            })();
            pts = $iadd(pts, (() => {
              const $r = [];
              let x;
              for (let $292 = $min2(ax, bx), $292e = ($max2(ax, bx) + 1); $292 < $292e; $292 += 1) {
                x = $292;
                $r.push([x, by]);
              }
              return $r;
            })());
          }
          for (const $293 of pts) {
            const $294 = $u($293);
            x = $294[0];
            y = $294[1];
            $set($get(g, y), x, "dfloor");
          }
          return null;
        };
        for (const $295 of rooms) {
          r = $295;
          for (let $296 = $get(r, 1), $296e = ($get(r, 3) + 1); $296 < $296e; $296 += 1) {
            y = $296;
            for (let $297 = $get(r, 0), $297e = ($get(r, 2) + 1); $297 < $297e; $297 += 1) {
              x = $297;
              $set($get(g, y), x, "dfloor");
            }
          }
        }
        for (const $298 of $b.zip(centers, $slice(centers, 1))) {
          const $299 = $u($298);
          a = $299[0];
          b = $299[1];
          carve(a, b);
        }
        for (let $300 = 0, $300e = 2; $300 < $300e; $300 += 1) {
          _ = $300;
          {
            const $301 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
            const $302 = $u($301);
            i = $302[0];
            j = $302[1];
          }
          carve($get(centers, i), $get(centers, j));
        }
        end = $get(rooms, -1);
        ring = (() => {
          const $r = [];
          let x, y;
          for (let $304 = ($get(end, 0) - 1), $304e = ($get(end, 2) + 2); $304 < $304e; $304 += 1) {
            x = $304;
            for (let $305 = ($get(end, 1) - 1), $305e = ($get(end, 3) + 2); $305 < $305e; $305 += 1) {
              y = $305;
              if (!(!(((($get(end, 0) <= x) && (x <= $get(end, 2))) && (($get(end, 1) <= y) && (y <= $get(end, 3))))))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        openings = (($306) => {
          const $r = [];
          let x, y;
          for (const $307 of $306) {
            const $308 = $u($307);
            x = $308[0];
            y = $308[1];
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
    }
    theme = $get($get(THEMES, lid), level);
    name = $get(LEVEL_NAMES, [lid, level]);
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s: %s", [cap(info.name), name])], {dark: info.dark});
    area.skin = $d(["dwall", ("dwall_" + theme), "dfloor", ("dfloor_" + theme)]);
    area.lead = lid;
    {
      const $309 = $get(centers, 0);
      const $310 = $u($309);
      sx = $310[0];
      sy = $310[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $311 = $get(centers, -1);
      const $312 = $u($311);
      ex = $312[0];
      ey = $312[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $314 = 0, $314e = H; $314 < $314e; $314 += 1) {
        y = $314;
        for (let $315 = 0, $315e = W; $315 < $315e; $315 += 1) {
          x = $315;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $317 = $get(end, 0), $317e = ($get(end, 2) + 1); $317 < $317e; $317 += 1) {
        x = $317;
        for (let $318 = $get(end, 1), $318e = ($get(end, 3) + 1); $318 < $318e; $318 += 1) {
          y = $318;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($319) => {
        const $r = [];
        let p;
        for (const $320 of $319) {
          p = $320;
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
    }
    if (($T(last) && $T(info.boss) && !$in($fmt1("beat:%s", lid), flags))) {
      $n.append(area.mobs, $K(make_monster, null, [info.boss, ex, ey], {boss: true}));
    }
    inner = (($321) => {
      const $r = [];
      let r, x, y;
      for (const $322 of $321) {
        r = $322;
        for (let $323 = ($get(r, 0) + 1), $323e = $get(r, 2); $323 < $323e; $323 += 1) {
          x = $323;
          for (let $324 = ($get(r, 1) + 1), $324e = $get(r, 3); $324 < $324e; $324 += 1) {
            y = $324;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    if ($T(info.hazard)) {
      for (const $325 of free(rng.randint(3, 7), 3, inner)) {
        const $326 = $u($325);
        x = $326[0];
        y = $326[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    for (let $327 = 0, $327e = rng.randint(2, 3); $327 < $327e; $327 += 1) {
      n = $327;
      {
        const $328 = rng.choice(($T(inner) ? inner : floor_spots));
        const $329 = $u($328);
        x = $329[0];
        y = $329[1];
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
      for (const $330 of free(1, 5)) {
        const $331 = $u($330);
        x = $331[0];
        y = $331[1];
        $set(area.items, [x, y], "clue");
        area.note = lore;
      }
    }
    special = [];
    if ($eq([lid, level], $get(world, "stash"))) {
      things = (($332) => {
        const $r = [];
        let t;
        for (const $333 of $332) {
          t = $333;
          if (!(($in(("taken:" + t), flags) && !$in(("back:" + t), flags)))) continue;
          $r.push(t);
        }
        return $r;
      })(STOLEN);
      if (!$in("stash_clue", flags)) {
        $n.append(things, "monogram");
      }
      if ($T(things)) {
        $n.append(special, ["chest", things]);
      }
    }
    if (($eq([lid, level], ["attic", 2]) && !$in("got:music box", flags))) {
      $n.append(special, ["chest", ["music box"]]);
    }
    if (($eq([lid, level], ["attic", 1]) && $T($get(world, "ribbon_maid")) && !$in("got:ribbon", flags))) {
      $n.append(special, ["chest", ["ribbon"]]);
    }
    if (($eq([lid, level], ["maze", 1]) && $in("has_map", flags) && !$in("got:old coins", flags))) {
      $n.append(special, ["chest", ["old coins"]]);
    }
    if (($eq([lid, level], ["cellar", 2]) && $in("ghost_locket", flags) && !$in("got:locket", flags))) {
      $n.append(special, ["chest", ["locket"]]);
    }
    for (const $334 of special) {
      const $335 = $u($334);
      kind = $335[0];
      things = $335[1];
      far_spots = ((lid !== "maze") ? (($336) => {
        const $r = [];
        let p;
        for (const $337 of $336) {
          p = $337;
          if (!(!$in(p, end_cells))) continue;
          $r.push(p);
        }
        return $r;
      })(floor_spots) : $b.list(end_cells));
      for (const $338 of free(1, 8, far_spots)) {
        const $339 = $u($338);
        x = $339[0];
        y = $339[1];
        $set(area.items, [x, y], kind);
        $set(area.bodies, [x, y], $d(["who", null, "things", things]));
      }
    }
    for (const $340 of free(rng.randint(1, 2), 4)) {
      const $341 = $u($340);
      x = $341[0];
      y = $341[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "coins", "photo"]));
    }
    n = ((2 + level) + ((lid === "maze") ? 1 : 0));
    for (const $342 of free(n, 7)) {
      const $343 = $u($342);
      x = $343[0];
      y = $343[1];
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
  maze_grid = (W, H, rng) => {
    let g, cx, cy, seen, start, stack, _, end, y, sx, sy, first, x, nxt, nx, ny;
    g = blank(W, H, "dwall");
    { const $344 = Math.floor(W / 2), $345 = Math.floor(H / 2);
      cx = $344;
      cy = $345;
    }
    seen = new $S();
    start = [1, 1];
    stack = [start];
    seen.add(start);
    $set($get(g, 1), 1, "dfloor");
    while ($T(stack)) {
      {
        const $346 = $get(stack, -1);
        const $347 = $u($346);
        x = $347[0];
        y = $347[1];
      }
      nxt = (($348) => {
        const $r = [];
        let dx, dy;
        for (const $349 of $348) {
          const $350 = $u($349);
          dx = $350[0];
          dy = $350[1];
          if (!(((($351) => (1 <= $351) && ($351 < (W - 1)))($add(x, dx)) && (($352) => (1 <= $352) && ($352 < (H - 1)))($add(y, dy)) && !$in([$add(x, dx), $add(y, dy)], seen)))) continue;
          $r.push([$add(x, dx), $add(y, dy)]);
        }
        return $r;
      })([[2, 0], [-2, 0], [0, 2], [0, -2]]);
      if (!$T(nxt)) {
        $n.pop(stack);
        continue;
      }
      {
        const $353 = rng.choice(nxt);
        const $354 = $u($353);
        nx = $354[0];
        ny = $354[1];
      }
      $set($get(g, Math.floor($add(y, ny) / 2)), Math.floor($add(x, nx) / 2), "dfloor");
      $set($get(g, ny), nx, "dfloor");
      seen.add([nx, ny]);
      $n.append(stack, [nx, ny]);
    }
    for (let $355 = 0, $355e = W; $355 < $355e; $355 += 1) {
      _ = $355;
      { const $356 = rng.randrange(2, (W - 2)), $357 = rng.randrange(2, (H - 2));
        x = $356;
        y = $357;
      }
      if (($T($mod($add(x, y), 2)) && ($get($get(g, y), x) === "dwall"))) {
        $set($get(g, y), x, "dfloor");
      }
    }
    end = [(cx - 2), (cy - 2), (cx + 2), (cy + 2)];
    for (let $358 = $get(end, 1), $358e = ($get(end, 3) + 1); $358 < $358e; $358 += 1) {
      y = $358;
      for (let $359 = $get(end, 0), $359e = ($get(end, 2) + 1); $359 < $359e; $359 += 1) {
        x = $359;
        $set($get(g, y), x, "dfloor");
      }
    }
    { const $360 = (cx - ($modn(cx, 2) === 0)), $361 = (H - 2);
      sx = $360;
      sy = $361;
    }
    if (($get($get(g, sy), sx) !== "dfloor")) {
      sx = (() => {
        let x;
        for (let $363 = 1, $363e = (W - 1); $363 < $363e; $363 += 1) {
          x = $363;
          if (!(($get($get(g, sy), x) === "dfloor"))) continue;
          return x;
        }
        return $stop();
      })();
    }
    first = [sx, sy, sx, sy];
    return [g, [first, end], [[sx, sy], [cx, cy]]];
  };
  $M.maze_grid = maze_grid;
  CLUES = $d(["arrival", "You're the new maid at Larkspur Hall. The Master's birthday is on Sunday (Day 7), and the Dowager, {dowager}, comes at two that day to decide whether the house is fit to keep. Tea and the inspection at three, in the parlour; the party at five, in the ballroom.", "phantom", "The Phantom of Larkspur leaves a calling card each morning saying where it will strike that night, at one o'clock. Be there and you might catch it. Search where it struck for clues; ask about the PHANTOM.", "cake", "The cake: flour, sugar, butter, eggs and cream, and the Master's favourite flavour. Practise at the kitchen stove; bake the real one on Sunday. Maids who like you will help.", "present", "A present for the Master: something made by hand. Something the Master wishes for is best.", "flavour", "The Master's favourite flavour is {flavour}.", "wish", "The Master wishes for {wish}.", "stash", "The Phantom hides what it takes somewhere below or beyond: the cellar, the attic, or the hedge maze.", "unmasked", "The Phantom was {phantom_full}.", "geese", "{gardener} wants the Goose King at the middle of the maze calmed down.", "music", "The Mistress's music box went up to the attic, to the tower room. {butler} could mend it."]);
  $M.CLUES = CLUES;
  MUSIC = $d(["city", $d(["tempo", 168, "bar", 6, "chords", "C C F G  C Am Dm G", "lead", ["triangle", 0.5, 0.07], "melody", "\n            E5 - - G5 - E5 | D5 - C5 - - . |\n            A4 - - C5 - F5 | E5 - D5 - - . |\n            E5 - - G5 - C6 | B5 - A5 - - E5 |\n            F5 - E5 - D5 - | C5 - - - . .", "voices", [["triangle", 0.5, 0.18, "R2 - - . . ."], ["square", 0.25, 0.02, ". . T4 . F4 ."]], "drums", "k . . h . h"]), "inside", $d(["tempo", 132, "bar", 6, "chords", "F F Bb C  F Dm Bb C", "lead", ["triangle", 0.5, 0.07], "melody", "\n            A5 - C6 - A5 - | G5 - F5 - - . |\n            D5 - F5 - Bb5 - | A5 - G5 - - . |\n            A5 - C6 - F6 - | E6 - D6 - A5 - |\n            Bb5 - A5 - G5 - | F5 - - - . .", "voices", [["triangle", 0.5, 0.12, "R3 . F3 . T4 ."]], "drums", ". . . . . ."]), "dungeon", $d(["tempo", 150, "bar", 8, "chords", "Am Am E E  Am Dm E Am", "lead", ["square", 0.25, 0.04], "melody", "\n            A4 . C5 . E5 . C5 . | B4 . . . G#4 . . . |\n            E4 . G#4 . B4 . G#4 . | B4 - - - . . . . |\n            A4 . C5 . E5 . A5 . | F5 . E5 . D5 . F5 . |\n            E5 . D5 . B4 . G#4 . | A4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . . . F2 . . ."]], "drums", "k . h . s . h ."]), "party", $d(["tempo", 140, "bar", 8, "chords", "G G C D  G Em C D", "lead", ["triangle", 0.5, 0.08], "melody", "\n            G5 - D5 - G5 - B5 - | A5 - G5 - F#5 - D5 - |\n            E5 - G5 - C6 - E6 - | D6 - C6 - B5 - A5 - |\n            G5 - B5 - D6 - G6 - | E6 - D6 - B5 - G5 - |\n            C6 - B5 - A5 - G5 - | A5 - - - D5 - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Larkspur Hall";
  $M.TITLE = TITLE;
  BANNER = "LARKSPUR HALL";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  MENU_SELECT = "#5a2a48";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet", "journal", "rota"];
  $M.BOXED = BOXED;
  PANEL = "#241a24";
  $M.PANEL = PANEL;
  LOG_BG = "#1a121a";
  $M.LOG_BG = LOG_BG;
  INK = "#f0e6e0";
  $M.INK = INK;
  INK_DIM = "#a8989c";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#f0a0c0";
  $M.ACCENT = ACCENT;
  GOOD = "#90e0a0";
  $M.GOOD = GOOD;
  BAD = "#f07070";
  $M.BAD = BAD;
  TALK = "#a8d0f0";
  $M.TALK = TALK;
  GOLD = "#f0d070";
  $M.GOLD = GOLD;
  MAD = "#d0a0f0";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "roll", "#7a6a70"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help"];
  $M.PAGED = PAGED;
  HELP = "LARKSPUR HALL\n\nArrow keys / WASD   move; walk into people to talk,\n                    into troublemakers to take them on\nSpace               wait       Z  wait until something happens\nTap or click        walk there; next to you, step\nC                   do the chore here (cook, wash, serve...)\nE                   search here (Cunning)\nF                   spend Favor      U  use something\nI                   your maid        J  journal   R  the rota\nM                   map of the house\nV / B               sound effects / music on and off\n+ / -               zoom   N  new game\n\nRolls: a die times an Attribute, against 4 to 10.  Each\ndirty, torn or missing piece of uniform takes 1 off the\ndie (the headdress 2).  Contests: both roll; the loser\ntakes the winner's total over her own Attribute in\nStress.  Over your Spirit (Will x 10): a Stress\nExplosion, until it drains away.\n\nFavor: chores 1d6, a nice moment with the Master 2d6,\ntroubles put right 2d6-3d6.  Spend it (F) to shed\nStress, try harder, raise an Attribute, or make\nsomething happen.  Below zero, you're dismissed.\n\nTalking: NAME, JOB, NEWS and BYE; words in CAPITALS are\nworth asking about.  Ask the Master to COME for a walk.\n\nSunday (Day 7): the Dowager at 2, tea and the\ninspection at 3, the party at 5.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX does a chore, Y spends Favor, LB uses, RB journal,\nView map, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["chore", "Chore", $attr(self, "chore_here")], ["search", "Search", $attr(self, "search")], ["favor", "Favor", $attr(self, "favor_menu")], ["use", "Use", $attr(self, "use_menu")], ["sheet", "Maid", $attr(self, "show_sheet")], ["journal", "Journal", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.interrupt = false;
      self.last_roll = null;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "chore_here"), "y", $attr(self, "favor_menu"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "journal")]));
    },
    paint_people: function () {
      const self = this;
      let w, looks, r, m, sex, shape, sh, pal, tiles, name, rows, px;
      w = self.world;
      looks = $d(["you", maid_art(self.p)]);
      for (const $364 of MAIDS) {
        r = $364;
        $set(looks, r, maid_art($get($get(w, "maids"), r)));
      }
      m = $get(w, "master");
      sex = $get($get($get(w, "people"), "master"), "sex");
      shape = (($get(m, "age") < 13) ? "C" : sex);
      {
        const $365 = $K(person, null, [shape, $get(COLORS, $get(m, "hair")), ((sex === "M") ? "#3a5a9a" : "#9a3a6a"), ((sex === "M") ? "#2a2a3a" : "#9a3a6a")], {skin: ($in("Albino", $get(m, "quals")) ? $get(SKIN, 3) : ($in("Brown Skin", $get(m, "quals")) ? $get(SKIN, 2) : $get(SKIN, 0))), collar: "#f4f4f4"});
        const $366 = $u($365);
        sh = $366[0];
        pal = $366[1];
      }
      $set(looks, "master", [pal, $get(PERSON_SHAPES, sh)]);
      tiles = $d([]);
      for (const $367 of looks.items()) {
        const $368 = $u($367);
        name = $368[0];
        const $369 = $u($368[1]);
        pal = $369[0];
        rows = $369[1];
        px = art_pixels(pal, rows);
        $set(tiles, name, px);
        $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
        SPRITES.add(name);
      }
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, (($370) => {
        const $r = new $S();
        let n;
        for (const $371 of $370) {
          n = $371;
          if (!($in((n + "@1"), tiles))) continue;
          $r.add(n);
        }
        return $r;
      })(tiles));
      self.tile_names = $bits("|=", self.tile_names, new $S(tiles));
      return null;
    },
    make_maid: $static((who) => {
      let r, p;
      r = $get(who, "rolled");
      p = $d(["name", $get(who, "name"), "base", $dict($get(r, "base")), "attrs", $dict($get(r, "attrs")), "types", $b.list($get(r, "types")), "uniform", $get(r, "uniform"), "hair", $get(r, "hair"), "eyes", $get(r, "eyes"), "quals", (($372) => {
        const $r = [];
        let q;
        for (const $373 of $372) {
          q = $373;
          $r.push($b.list(q));
        }
        return $r;
      })($get(r, "quals")), "roots", $get(r, "roots"), "boom", $get(r, "boom"), "powers", $b.list($get(r, "powers")), "weapon", $get(r, "weapon"), "age", $get(r, "age"), "devil", $T(r.get("devil")), "stress", 0, "favor", $mul($get($get(r, "attrs"), "Affection"), 2), "coins", 5, "items", $d([]), "dress", (($374) => {
        const $r = new $D();
        let k, _;
        for (const $375 of $374) {
          const $376 = $u($375);
          k = $376[0];
          _ = $376[1];
          $r.set(k, "ok");
        }
        return $r;
      })(UNIFORM), "exploding", null, "boost", 0, "trust", [], "companion", null, "used", $d([]), "cake", 0, "practised", [], "present", null, "moments", 0, "served", 0, "out", 0, "held", 0, "rel", null]);
      return p;
    }),
    ask_maid: function (done, title = "The new maid") {
      const self = this;
      let rng, state, who_of, sheet, reroll, requal, chosen;
      rng = random.Random();
      state = $d(["rolled", roll_maid(rng)]);
      $set($get(state, "rolled"), "devil", (rng.random() < 0.5));
      who_of = (w) => {
        return $d(["name", $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 24), () => "Maid"), "rolled", $get(state, "rolled")]);
      };
      sheet = (w) => {
        let p, lines, q, text, pid;
        p = self.make_maid(who_of(w));
        lines = [$fmt1("Maid Types: %s / %s", $b.tuple($get(p, "types"))), $n.join("  ", (($377) => {
          const $r = [];
          let a;
          for (const $378 of $377) {
            a = $378;
            $r.push($fmt("%s %d", [a, $get($get(p, "attrs"), a)]));
          }
          return $r;
        })($slice(ATTRS, null, 3))), $n.join("  ", (($379) => {
          const $r = [];
          let a;
          for (const $380 of $379) {
            a = $380;
            $r.push($fmt("%s %d", [a, $get($get(p, "attrs"), a)]));
          }
          return $r;
        })($slice(ATTRS, 3))), $fmt("Spirit %d   Favor %d", [$mul($get($get(p, "attrs"), "Will"), 10), $get(p, "favor")]), "", $fmt("Uniform %s, eyes %s, hair %s", [$n.lower($get(p, "uniform")), $n.lower($get(p, "eyes")), $n.lower($get(p, "hair"))]), ""];
        for (const $381 of $get(p, "quals")) {
          const $382 = $u($381);
          q = $382[0];
          text = $382[1];
          $n.append(lines, $fmt("%s: %s", [q, $n.replace(text, "%s", "another maid")]));
        }
        lines = $iadd(lines, ["", $fmt1("Roots: %s. %s", $get(ROOTS, $get(p, "roots"))), $fmt1("Stress Explosion: %s. %s", $slice($get(EXPLOSIONS, $get(p, "boom")), null, 2))]);
        for (const $383 of $get(p, "powers")) {
          pid = $383;
          $n.append(lines, $fmt1("Maid Power: %s. %s", $get(POWER_NAMES, pid)));
        }
        $n.append(lines, $fmt1("Maid Weapon: %s", $get(p, "weapon")));
        return [[$n.join("\n", lines), INK, F(...MONO)]];
      };
      reroll = (w) => {
        $set(state, "rolled", roll_maid(rng));
        $set($get(state, "rolled"), "devil", (rng.random() < 0.5));
        return null;
      };
      requal = (w) => {
        let q, _;
        q = [];
        for (let $384 = 0, $384e = 2; $384 < $384e; $384 += 1) {
          _ = $384;
          $n.append(q, $b.list(roll_quality(rng, (($385) => {
            const $r = [];
            let x;
            for (const $386 of $385) {
              x = $386;
              $r.push($get(x, 0));
            }
            return $r;
          })(q))));
        }
        $set($get(state, "rolled"), "quals", q);
        return null;
      };
      chosen = (w) => {
        done(((w == null) ? null : who_of(w)));
        return null;
      };
      self.shell.ask_form(title, $d(["heading", ["Who's the new maid?", F("Helvetica", 16, "bold")], "name", rng.choice(MAID_FIRST), "fields", [], "sheet", sheet, "sheet_wrap", 560, "actions", [["Roll again", reroll], ["New Qualities", requal], ["Another name", ((w) => rng.choice(MAID_FIRST))]], "begin", "Start work"]), chosen);
      return null;
    },
    default_maid: $static((name = "Hana") => {
      let rng, r;
      rng = random.Random(name);
      r = roll_maid(rng);
      $set(r, "devil", false);
      return $d(["name", name, "rolled", r]);
    }),
    new_game: function (who = null) {
      const self = this;
      let w, q, sid, area, p, chosen, r;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              w = self.default_maid();
            }
            self.new_game(w);
            return null;
          };
          self.ask_maid(chosen);
          return null;
        }
        who = self.default_maid();
      }
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_maid(who);
      w = self.world;
      for (const $387 of $get(self.p, "quals")) {
        q = $387;
        if ($in("%s", $get(q, 1))) {
          r = random.choice(MAIDS);
          $set(self.p, "rel", [$get(q, 0), r]);
          $set(q, 1, $mod($get(q, 1), $get($get($get(w, "people"), r), "name")));
        }
      }
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.tells = [];
      self.side = $d([]);
      self.st = $d(["fresh", 4, "dust", $d([]), "rival", (($388) => {
        const $r = new $D();
        let r;
        for (const $389 of $388) {
          r = $389;
          $r.set(r, roll("2d6"));
        }
        return $r;
      })(MAIDS), "rstress", (($390) => {
        const $r = new $D();
        let r;
        for (const $391 of $390) {
          r = $391;
          $r.set(r, 0);
        }
        return $r;
      })(MAIDS), "events", [], "event_day", $d([]), "mood", 0, "chores", $d([]), "verdict", null, "hens", 0, "trap", null, "seen_by", $d([])]);
      for (const $392 of INDOOR_SITES) {
        sid = $392;
        $set($get(self.st, "dust"), sid, random.randint(1, 3));
      }
      $set($get(self.st, "dust"), "hall", 4);
      self.turn = 0;
      self.city = null;
      self.paint_people();
      self.reset_view();
      self.shell.log_clear();
      self.city_pos = $b.list(self.door_of("quarters"));
      area = self.get_area(["bld", "quarters"]);
      { const $393 = area, $394 = $b.list(self.bed_spot(area));
        self.area = $393;
        self.pos = $394;
      }
      p = self.p;
      self.say("Larkspur Hall. Monday, 06:00. Day 1 of 7.", "quest");
      self.say($fmt("You wake in the maids' quarters on your first morning at Larkspur: %s, %s %s maid, in a %s uniform.", [$get(p, "name"), an($n.lower($get($get(p, "types"), 0))), (!$eq($get($get(p, "types"), 1), $get($get(p, "types"), 0)) ? ("and " + $n.lower($get($get(p, "types"), 1))) : "through and through"), $n.lower($get(p, "uniform"))]), "info");
      self.say(fill("{headmaid}, the Head Maid, is at the door. 'Up! The Master's birthday is on Sunday, {dowager} is coming to inspect the house that very day, and THIS came with the post.' She holds up a calling card. 'Larkspur. Tonight: the KITCHEN. Yours, the Phantom.' 'Wake the Master at half six. And see me about the ROTA.'", w), "talk");
      self.say("Arrow keys or WASD move; walk into people to talk; C does the chore where you're standing. Press ? for help.", "info");
      $K(self.learn, self, ["arrival"], {quiet: true});
      $K(self.learn, self, ["phantom"], {quiet: true});
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $397 of ["name", "attrs", "types", "quals", "powers", "items", "dress", "favor", "stress"]) {
        k = $397;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad maid");
        }
      }
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.tells = $b.list(g.get("tells", []));
      self.side = (($398) => {
        const $r = new $D();
        let k, v;
        for (const $399 of $398) {
          const $400 = $u($399);
          k = $400[0];
          v = $400[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.st = $dict($get(g, "st"));
      if ($in("stash_clue", self.flags)) {
        self.monogram();
      }
      self.turn = $b.int(g.get("turn", 0));
      self.city = null;
      self.reset_view();
      self.paint_people();
      city = self.get_area(["city"]);
      city.seen = unpack_bits($get(g, "seen"), (CITY_W * CITY_H));
      self.city_pos = g.get("city_pos");
      self.surface = g.get("surface");
      if ($T(self.surface)) {
        self.surface = [$b.tuple($get(self.surface, 0)), $get(self.surface, 1)];
      }
      key = $b.tuple($get(g, "key"));
      self.area = self.get_area(key);
      self.pos = (($401) => {
        const $r = [];
        let v;
        for (const $402 of $401) {
          v = $402;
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
        const $403 = 0;
        $set(p, "out", $403);
        $set(p, "held", $403);
      }
      self.say($fmt1("Larkspur Hall, %s.", self.date_text()), "quest");
      self.say($fmt1("Back to work, %s. Press ? for help.", $get(p, "name")), "info");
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
      return (($404) => {
        let f;
        for (const $405 of $404) {
          f = $405;
          if (!($n.startswith(f, "doom:"))) continue;
          return $slice(f, 5);
        }
        return "dismissed";
      })(self.flags);
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "tells", self.tells, "side", self.side, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T($getattr(self, "surface", null)) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    get_area: function (key) {
      const self = this;
      let w, area, lid, level;
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        area = make_city(w, self.flags);
        area.lit = (() => {
          const $r = new $S();
          let y, x, dx, dy;
          for (let $407 = 0, $407e = area.h; $407 < $407e; $407 += 1) {
            y = $407;
            for (let $408 = 0, $408e = area.w; $408 < $408e; $408 += 1) {
              x = $408;
              if (!($in($get($get(area.grid, y), x), ["lamp", "lamppost"]))) continue;
              for (let $409 = -3, $409e = 4; $409 < $409e; $409 += 1) {
                dx = $409;
                for (let $410 = -3, $410e = 4; $410 < $410e; $410 += 1) {
                  dy = $410;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
                  $r.add([(x + dx), (y + dy)]);
                }
              }
            }
          }
          return $r;
        })();
        area.folk = [];
      } else if (($get(key, 0) === "bld")) {
        if (!$in($get(key, 1), SITES)) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, $get(key, 1), self.flags);
      } else if (($get(key, 0) === "dun")) {
        { const $411 = $get(key, 1), $412 = $b.int($get(key, 2));
          lid = $411;
          level = $412;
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
      self.settle(area);
      return area;
    },
    MASTER_DAY: [[0, "bedroom"], [450, "dining"], [510, "study"], [690, "dining"], [780, "library"], [900, "parlour"], [990, "garden"], [1080, "library"], [1110, "dining"], [1170, "parlour"], [1200, "bathroom"], [1260, "bedroom"]],
    MAID_ROOMS: ["kitchen", "laundry", "dining", "parlour", "library", "ballroom", "office", "quarters", "bathroom"],
    where: function (role) {
      const self = this;
      let t, mins, day, here, m0, site, rng;
      t = self.now();
      mins = $add($mul(t.hour, 60), t.minute);
      day = self.day_no();
      if ((role === "master")) {
        if ((self.p.get("companion") === "master")) {
          return "with";
        }
        if ($in($fmt1("cold:%d", day), self.flags)) {
          return "bedroom";
        }
        if (((self.turn >= DOWAGER) && (mins < (17 * 60)))) {
          return "parlour";
        }
        if (((self.turn >= (PARTY - 30)) && (day === 6))) {
          return "ballroom";
        }
        here = "bedroom";
        for (const $413 of self.MASTER_DAY) {
          const $414 = $u($413);
          m0 = $414[0];
          site = $414[1];
          if ($ge(mins, m0)) {
            here = site;
          }
        }
        return here;
      }
      if ($in(role, MAIDS)) {
        if ($eq(self.p.get("companion"), role)) {
          return "with";
        }
        if (((mins >= (22 * 60)) || (mins < (6 * 60)))) {
          return "quarters";
        }
        if (((day === 6) && (self.turn >= (PARTY - 30)))) {
          return "ballroom";
        }
        rng = random.Random($fmt("%s:%s:%d:%d", [$get(self.world, "seed"), role, day, Math.floor(mins / 60)]));
        return rng.choice(self.MAID_ROOMS);
      }
      if ((role === "dowager")) {
        if (((DOWAGER <= self.turn) && (self.turn < (PARTY - 30)))) {
          return "parlour";
        }
        return (((self.turn >= (PARTY - 30)) && (day === 6)) ? "ballroom" : null);
      }
      if ((role === "grocer")) {
        return ((((10 * 60) <= mins) && (mins < (16 * 60))) ? "lodge" : null);
      }
      if ((role === "cousin" || role === "tutor" || role === "butler" || role === "headmaid" || role === "cook" || role === "gardener")) {
        if (((day === 6) && (self.turn >= (PARTY - 30)) && (role !== "gardener"))) {
          return "ballroom";
        }
        if ($in(role, self.st.get("gone", []))) {
          return null;
        }
        return $get($d(["cousin", "guestroom", "tutor", "schoolroom", "butler", "pantry", "headmaid", "office", "cook", "kitchen", "gardener", "greenhouse"]), role);
      }
      return null;
    },
    settle: function (area) {
      const self = this;
      let w, sid, n, spots, rng, x, y;
      w = self.world;
      if ((area.kind === "dungeon")) {
        return null;
      }
      if ((area.kind === "city")) {
        self.populate_city(area);
        return null;
      }
      sid = area.site;
      self.settle_people(area);
      self.event_people(area);
      n = $get(self.st, "dust").get(sid, 0);
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $416 = 0, $416e = area.h; $416 < $416e; $416 += 1) {
          y = $416;
          for (let $417 = 0, $417e = area.w; $417 < $417e; $417 += 1) {
            x = $417;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:dust:%s", [$get(w, "seed"), sid]));
      rng.shuffle(spots);
      for (const $418 of $slice((($419) => {
        const $r = [];
        let s;
        for (const $420 of $419) {
          s = $420;
          if (!(!($T(area.mob_at(...s))))) continue;
          $r.push(s);
        }
        return $r;
      })(spots), null, n)) {
        const $421 = $u($418);
        x = $421[0];
        y = $421[1];
        $set(area.items, [x, y], "dustpile");
      }
      return null;
    },
    settle_people: function (area) {
      const self = this;
      let w, sid, here, free, rng, role, m, spot;
      w = self.world;
      sid = area.site;
      area.mobs = (($422) => {
        const $r = [];
        let m;
        for (const $423 of $422) {
          m = $423;
          if (!((!$T(m.role) || $eq(self.where(m.role), sid)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      here = (($424) => {
        const $r = new $S();
        let m;
        for (const $425 of $424) {
          m = $425;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      free = (() => {
        const $r = [];
        let y, x;
        for (let $427 = 0, $427e = area.h; $427 < $427e; $427 += 1) {
          y = $427;
          for (let $428 = 0, $428e = area.w; $428 < $428e; $428 += 1) {
            x = $428;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start) && !($T(area.mob_at(x, y))) && ((Math.abs((x - $get(area.start, 0))) + Math.abs((y - $get(area.start, 1)))) > 1)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:%s:%d", [$get(w, "seed"), sid, Math.floor(self.turn / 60)]));
      rng.shuffle(free);
      for (const $429 of $add($add(["master"], MAIDS), ["dowager", "grocer", "cousin", "tutor", "butler", "headmaid", "cook"])) {
        role = $429;
        if (($in(role, here) || !$eq(self.where(role), sid))) {
          continue;
        }
        spot = (((role === "master") && $T(area.seat) && !($T(area.mob_at(...area.seat)))) ? area.seat : null);
        if ((spot == null)) {
          if ((role === "grocer")) {
            spot = [3, 2];
          } else if (!$T(free)) {
            continue;
          } else {
            spot = $n.pop(free);
          }
        }
        if ($T(area.mob_at(...spot))) {
          continue;
        }
        $n.append(area.mobs, make_person(w, role, ...spot));
      }
      for (const $430 of area.mobs) {
        m = $430;
        self.give_errand(m);
      }
      return null;
    },
    populate_city: function (area) {
      const self = this;
      let w, n, spots, rng, k, x, y, m;
      w = self.world;
      area.mobs = (($431) => {
        const $r = [];
        let m;
        for (const $432 of $431) {
          m = $432;
          if (!((!$T(m.role) || $T(m.ally)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      if (((self.where("master") === "garden") && !((($433) => {
        let m;
        for (const $434 of $433) {
          m = $434;
          if ((m.role === "master")) return true;
        }
        return false;
      })(area.mobs)))) {
        m = make_person(w, "master", 31, 30);
        m.roam = new $S(["lawn", "path", "flowers"]);
        m.home = [31, 30];
        $n.append(area.mobs, m);
      }
      n = $get(self.st, "dust").get("hall", 0);
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $436 = 0, $436e = area.h; $436 < $436e; $436 += 1) {
          y = $436;
          for (let $437 = 0, $437e = area.w; $437 < $437e; $437 += 1) {
            x = $437;
            if (!($in($get($get(area.grid, y), x), ["marble", "runner", "parquet"]))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt1("%s:dust:hall", $get(w, "seed")));
      rng.shuffle(spots);
      for (const $438 of (($439) => {
        const $r = [];
        let k, v;
        for (const $440 of $439) {
          const $441 = $u($440);
          k = $441[0];
          v = $441[1];
          if (!((v === "dustpile"))) continue;
          $r.push(k);
        }
        return $r;
      })(area.items.items())) {
        k = $438;
        $del(area.items, k);
      }
      for (const $442 of $slice(spots, null, n)) {
        const $443 = $u($442);
        x = $443[0];
        y = $443[1];
        $set(area.items, [x, y], "dustpile");
      }
      self.event_people(area);
      return null;
    },
    refresh_people: function () {
      const self = this;
      let a, before, keep, gone, m, master;
      a = self.area;
      if ((a.kind === "dungeon")) {
        return null;
      }
      before = (($444) => {
        const $r = new $S();
        let m;
        for (const $445 of $444) {
          m = $445;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      if ((a.kind === "city")) {
        master = (($446) => {
          let m;
          for (const $447 of $446) {
            m = $447;
            if (!(((m.role === "master") && !$T(m.ally)))) continue;
            return m;
          }
          return null;
        })(a.mobs);
        if (($T(master) && (self.where("master") !== "garden"))) {
          $n.remove(a.mobs, master);
        } else if ((!$T(master) && (self.where("master") === "garden"))) {
          self.populate_city(a);
        }
        return null;
      }
      keep = (($448) => {
        const $r = [];
        let m;
        for (const $449 of $448) {
          m = $449;
          if (!((!$T(m.role) || $T(m.ally) || $eq(self.where(m.role), a.site)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      gone = (($450) => {
        const $r = [];
        let m;
        for (const $451 of $450) {
          m = $451;
          if (!(!$in(m, keep))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      a.mobs = keep;
      for (const $452 of gone) {
        m = $452;
        if ($in([m.x, m.y], self.visible)) {
          self.say($fmt1("%s goes out.", self.speaker(m)), "info");
        }
      }
      self.settle_people(a);
      self.event_people(a);
      for (const $453 of a.mobs) {
        m = $453;
        if (($T(m.role) && !$in(m.role, before))) {
          self.say($fmt1("%s comes in.", self.speaker(m)), "info");
        }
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
      self.cache = (($454) => {
        const $r = new $D();
        let k, v;
        for (const $455 of $454) {
          const $456 = $u($455);
          k = $456[0];
          v = $456[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.populate_city(city);
      self.enter(city, $or(self.city_pos, () => city.start));
      self.say($fmt1("You step out into %s.", district(...self.pos)), "info");
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let kind, what, area;
      {
        const $457 = link;
        const $458 = $u($457);
        kind = $458[0];
        what = $458[1];
      }
      if ((kind === "bld")) {
        self.city_pos = $b.list(self.pos);
        $n.pop(self.cache, ["bld", what], null);
        area = self.get_area(["bld", what]);
        self.flags.add(("been:" + what));
        self.say($fmt1("You go into %s.", area.name), "info");
        self.enter(area, area.start);
        return null;
      }
      self.at_lead(what, x, y);
      return null;
    },
    at_lead: function (lid, x, y) {
      const self = this;
      if (((lid === "cellar") && !$in("cellar_ok", self.flags))) {
        self.flags.add("cellar_ok");
        self.say(fill("The cellar door is locked, but {butler} keeps the key on a nail beside it, which rather defeats the point.", self.world), "info");
      }
      self.descend(lid);
      return null;
    },
    descend: function (lid) {
      const self = this;
      let area;
      if ((self.area.kind === "city")) {
        self.city_pos = $b.list(self.pos);
      }
      self.surface = [self.area.key, $b.list(self.pos)];
      self.cache = (($459) => {
        const $r = new $D();
        let k, v;
        for (const $460 of $459) {
          const $461 = $u($460);
          k = $461[0];
          v = $461[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      area = self.get_area(["dun", lid, 1]);
      self.say($fmt1("You go into %s.", $get(LEADS, lid).name), "info");
      self.enter(area, area.start, "stairs");
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, area, key, pos;
      {
        const $462 = self.area.key;
        const $463 = $u($462);
        _ = $463[0];
        lid = $463[1];
        level = $463[2];
      }
      if (($add(level, delta) === 0)) {
        {
          const $464 = self.surface;
          const $465 = $u($464);
          key = $465[0];
          pos = $465[1];
        }
        self.cache = (($466) => {
          const $r = new $D();
          let k, v;
          for (const $467 of $466) {
            const $468 = $u($467);
            k = $468[0];
            v = $468[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You come back up, into the house.", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You go %s: %s.", [((delta > 0) ? "down" : "up"), $get(LEVEL_NAMES, [lid, $add(level, delta)])]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    has: function (power) {
      const self = this;
      return $in(power, $get(self.p, "powers"));
    },
    quality: function (name) {
      const self = this;
      return (($469) => {
        let q;
        for (const $470 of $469) {
          q = $470;
          if ($eq($get(q, 0), name)) return true;
        }
        return false;
      })($get(self.p, "quals"));
    },
    spirit: function () {
      const self = this;
      return $mul($get($get(self.p, "attrs"), "Will"), 10);
    },
    penalty: function () {
      const self = this;
      if ($T(self.has("absolute"))) {
        return 0;
      }
      return $b.sum((($471) => {
        const $r = [];
        let k, n;
        for (const $472 of $471) {
          const $473 = $u($472);
          k = $473[0];
          n = $473[1];
          if (!(($get($get(self.p, "dress"), k) !== "ok"))) continue;
          $r.push(n);
        }
        return $r;
      })(UNIFORM));
    },
    attr: function (a) {
      const self = this;
      let p, v;
      p = self.p;
      v = $get($get(p, "attrs"), a);
      if (((a === "Affection") && $T(self.has("fake_cry")))) {
        v = $max2(v, $get($get(p, "attrs"), "Cunning"));
      }
      return v;
    },
    die: $f(function (label = "", extra = 0) {
      const self = this;
      let p, r, why, pen;
      p = self.p;
      r = random.randint(1, 6);
      why = [$fmt1("d6 %d", r)];
      pen = self.penalty();
      if ($T(pen)) {
        $n.append(why, $fmt1("-%d uniform", pen));
      }
      if ($T($get(p, "boost"))) {
        $n.append(why, "+1 Favor");
        r = (r + 1);
        $set(p, "boost", 0);
      }
      if ($T(extra)) {
        $n.append(why, $fmt1("%+d", extra));
      }
      return [$max2(0, $add($sub(r, pen), extra)), why];
    }, ["label", "extra"]),
    check: $f(function (a, diff, label = null, extra = 0, bonus = 0, quiet = false) {
      const self = this;
      let v, d, why, total, ok;
      v = $add(self.attr(a), bonus);
      if (($T(label) && $T(self.quality("Neat Freak")) && (($474) => {
        let w;
        for (const $475 of $474) {
          w = $475;
          if ($in(w, label)) return true;
        }
        return false;
      })(["clean", "laund", "sweep"]))) {
        extra = (extra + 1);
      }
      if ((v <= 0)) {
        if (!$T(quiet)) {
          self.say($fmt("[%s%s 0: you can't]", [($T(label) ? (label + ", ") : ""), a]), "roll");
        }
        return false;
      }
      {
        const $476 = self.die(label, extra);
        const $477 = $u($476);
        d = $477[0];
        why = $477[1];
      }
      total = $mul(d, v);
      if (((a === "Skill") && $T(self.has("hard_work")))) {
        total = (total + 3);
        $n.append(why, "+3 hard work");
      }
      ok = $ge(total, diff);
      self.last_roll = total;
      if (!$T(quiet)) {
        self.say($fmt("[%s%s %d x (%s) = %d vs %d: %s]", [($T(label) ? (label + ", ") : ""), a, v, $n.join(", ", why), total, diff, ($T(ok) ? "success" : "failure")]), "roll");
      }
      return ok;
    }, ["a", "diff", "label", "extra", "bonus", "quiet"]),
    gain_stress: $f(function (n, why = null, quiet = false) {
      const self = this;
      let p;
      p = self.p;
      if (($T(self.has("persistence")) && (n > 0))) {
        n = (n - 1);
      }
      if ((n <= 0)) {
        return null;
      }
      { const $478 = p, $479 = "stress"; $set($478, $479, $iadd($get($478, $479), n)); }
      if ($T(why)) {
        self.say($fmt("%s (+%d Stress)", [why, n]), "mad");
      } else if (!$T(quiet)) {
        self.say($fmt1("(+%d Stress)", n), "mad");
      }
      if (($gt($get(p, "stress"), self.spirit()) && !($T($get(p, "exploding"))))) {
        if (($T(self.has("tenacity")) && !$eq($get(self.p, "used").get("tenacity"), self.day_no()))) {
          $set($get(p, "used"), "tenacity", self.day_no());
          $set(p, "stress", self.spirit());
          self.say("It's all too much... but you grit your teeth, and it isn't. (Tenacity)", "good");
          return null;
        }
        self.shell.after(1, $attr(self, "explode"));
      }
      return null;
    }, ["n", "why", "quiet"]),
    lose_stress: function (n) {
      const self = this;
      let p, before;
      p = self.p;
      before = $get(p, "stress");
      $set(p, "stress", $max2(0, $sub($get(p, "stress"), n)));
      return $sub(before, $get(p, "stress"));
    },
    gain_favor: function (n, why = null) {
      const self = this;
      let p;
      p = self.p;
      if ((n <= 0)) {
        return null;
      }
      if ($T(self.has("windows"))) {
        n = (n + 2);
      }
      if ($in($get($get(self.world, "master"), "favourite"), $get(p, "types"))) {
        n = (n + 1);
      }
      { const $480 = p, $481 = "favor"; $set($480, $481, $iadd($get($480, $481), n)); }
      self.say($fmt("%s(+%d Favor)", [($T(why) ? (why + " ") : ""), n]), "gold");
      self.sound.play("gold");
      return null;
    },
    lose_favor: function (n, why = null) {
      const self = this;
      let p;
      p = self.p;
      if ((n <= 0)) {
        return null;
      }
      { const $482 = p, $483 = "favor"; $set($482, $483, $sub($get($482, $483), n)); }
      self.say($fmt("%s(-%d Favor)", [($T(why) ? (why + " ") : ""), n]), "bad");
      if (($get(p, "favor") < 0)) {
        self.shell.after(1, $attr(self, "below_zero"));
      }
      return null;
    },
    below_zero: function () {
      const self = this;
      let p, ways;
      p = self.p;
      if ((($get(p, "favor") >= 0) || $T(self.overlay))) {
        return null;
      }
      ways = (($484) => {
        const $r = [];
        let a;
        for (const $485 of $484) {
          a = $485;
          if (!(($get($get(p, "attrs"), a) > 1))) continue;
          $r.push(a);
        }
        return $r;
      })(ATTRS);
      if (!$T(ways)) {
        self.doom("dismissed");
        return null;
      }
      if ($T($getattr(self, "headless", false))) {
        $n.lower(self, $b.max(ways, ((a) => $get($get(p, "attrs"), a)), null));
        return null;
      }
      self.say(fill("{headmaid}: 'The Master is not pleased with you. Not at ALL. Unless you can make yourself useful...'", self.world), "bad");
      self.open_menu("Your Favor is below zero. Give something up?", $add((($486) => {
        const $r = [];
        let a;
        for (const $487 of $486) {
          a = $487;
          $r.push([$fmt("Lower %s %d -> %d (+%d Favor)", [a, $get($get(p, "attrs"), a), ($get($get(p, "attrs"), a) - 1), (10 * ($get($get(p, "attrs"), a) - 1))]), (($a) => ((a = $a) => $n.lower(self, a)))(a)]);
        }
        return $r;
      })(ways), [["Pack your bags", (() => self.doom("dismissed"))]]), (() => self.doom("dismissed")));
      return null;
    },
    lower: function (a) {
      const self = this;
      let p;
      p = self.p;
      { const $488 = $get(p, "attrs"), $489 = a; $set($488, $489, ($get($488, $489) - 1)); }
      { const $490 = p, $491 = "favor"; $set($490, $491, $iadd($get($490, $491), $mul(10, $get($get(p, "attrs"), a)))); }
      self.say($fmt("You throw yourself into the work, whatever it costs you. (%s %d; Favor %d)", [a, $get($get(p, "attrs"), a), $get(p, "favor")]), "bad");
      if (($get(p, "favor") < 0)) {
        self.shell.after(1, $attr(self, "below_zero"));
      }
      self.render();
      return null;
    },
    QUIET_BOOMS: ["sleep", "seclusion", "prayer", "crying", "racing", "running", "shopping", "binge"],
    explode: function () {
      const self = this;
      let p, name, text, kind;
      p = self.p;
      if (($T($get(p, "exploding")) || $T(self.overlay) || $le($get(p, "stress"), self.spirit()))) {
        return null;
      }
      {
        const $492 = $get(EXPLOSIONS, $get(p, "boom"));
        const $493 = $u($492);
        name = $493[0];
        text = $493[1];
        kind = $493[2];
      }
      if ((kind === "choice")) {
        {
          const $494 = random.choice($slice(EXPLOSIONS, null, -1));
          const $495 = $u($494);
          name = $495[0];
          text = $495[1];
          kind = $495[2];
        }
      }
      self.sound.play("horror");
      self.say($fmt("STRESS EXPLOSION: %s! %s", [name, text]), "mad");
      self.walking = null;
      self.end_talk();
      self.menu = null;
      if ($T(p.get("companion"))) {
        self.dismiss();
      }
      if ($in(kind, self.QUIET_BOOMS)) {
        self.quiet_boom(kind);
        return null;
      }
      $set(p, "exploding", kind);
      self.render();
      return null;
    },
    quiet_boom: function (kind) {
      const self = this;
      let p, w, mins, city, n, food, k;
      p = self.p;
      w = self.world;
      mins = $get(p, "stress");
      if ((kind === "seclusion")) {
        self.say("You run to the maids' quarters and lock yourself in.", "mad");
        self.go_to_site("quarters");
      } else if ((kind === "running")) {
        self.say("You run, and keep running, all the way down the drive to the lodge, and sit on the wall, and sulk.", "mad");
        city = self.get_area(["city"]);
        self.cache = (($496) => {
          const $r = new $D();
          let k, v;
          for (const $497 of $496) {
            const $498 = $u($497);
            k = $498[0];
            v = $498[1];
            if (!(($get(k, 0) === "city"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        { const $499 = city, $500 = [31, 39];
          self.area = $499;
          self.pos = $500;
        }
      } else if ((kind === "racing")) {
        self.say("You take the ride-on mower round the lawns at twice the speed limit, shrieking. Divots fly.", "mad");
        if (((self.where("master") === "garden") || (random.random() < 0.3))) {
          self.lose_favor(roll("1d3"), "The Master saw.");
        }
      } else if ((kind === "shopping")) {
        n = $min2($get(p, "coins"), (roll("1d6") + 2));
        { const $501 = p, $502 = "coins"; $set($501, $502, $sub($get($501, $502), n)); }
        self.say($fmt1("You ring the village shop and order things. Lots of things. A bread maker. Bunting. A small canoe. (-%d pocket money)", n), "mad");
      } else if ((kind === "binge")) {
        food = (($503) => {
          const $r = [];
          let k;
          for (const $504 of $503) {
            k = $504;
            if (!($in(k, $add($add($add(CAKE_BASE, $b.tuple(FLAVOURS.values())), MEALS), ["practice cake", "the cake"])))) continue;
            $r.push(k);
          }
          return $r;
        })($get(p, "items"));
        if ($T(food)) {
          k = random.choice(food);
          self.take_item(k);
          self.say($fmt1("You eat... everything. Including the %s.", k), "mad");
        } else {
          self.say(fill("You eat the whole of the pie {cook} left on the windowsill to cool.", w), "mad");
          if ($in("cook", $get(p, "trust"))) {
            $n.remove($get(p, "trust"), "cook");
          }
        }
      } else if ((kind === "crying")) {
        self.say("You sit down where you are and cry your eyes out.", "mad");
      } else if ((kind === "prayer")) {
        self.say("You kneel, and pray, very earnestly, for it all to stop.", "mad");
      } else {
        self.say("You fall asleep where you stand.", "mad");
      }
      $set(p, "exploding", kind);
      $K(self.pass_time, self, [mins], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "stress", 0);
      $set(p, "exploding", null);
      self.say($fmt1("...and then it's over, and you feel much better. It's %s.", self.date_text()), "good");
      self.layout();
      return null;
    },
    boom_turn: function () {
      const self = this;
      let p, kind, a, near, site, m;
      p = self.p;
      kind = $get(p, "exploding");
      if (!$T(kind)) {
        return null;
      }
      { const $506 = p, $507 = "stress"; $set($506, $507, ($get($506, $507) - 1)); }
      if (($get(p, "stress") <= 0)) {
        $set(p, "stress", 0);
        $set(p, "exploding", null);
        self.say("You pull yourself together. Deep breaths.", "good");
        return null;
      }
      if ($T($mod(self.turn, 4))) {
        return null;
      }
      a = self.area;
      near = (($508) => {
        const $r = [];
        let m;
        for (const $509 of $508) {
          m = $509;
          if (!(($T(m.role) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if ((kind === "tantrum" || kind === "rampage")) {
        if (((a.kind !== "dungeon") && (random.random() < 0.4))) {
          self.say(random.choice(["You knock a vase off a table. It doesn't survive.", "You hurl a cushion at nothing in particular.", "You kick over a coal scuttle. Soot everywhere."]), "mad");
          site = $or(a.site, () => "hall");
          $set($get(self.st, "dust"), site, ($get(self.st, "dust").get(site, 0) + 1));
          if (($T(near) || (random.random() < 0.3))) {
            self.lose_favor(1, "Someone saw.");
          }
        }
      } else if (((kind === "teasing") && $T(near))) {
        m = random.choice(near);
        if ($in(m.role, MAIDS)) {
          { const $510 = $get(self.st, "rstress"), $511 = m.role; $set($510, $511, $iadd($get($510, $511), roll("1d6"))); }
          self.say($fmt1("You pull %s's apron strings, and won't stop.", m.name), "mad");
          if (($in(m.role, $get(p, "trust")) && (random.random() < 0.3))) {
            $n.remove($get(p, "trust"), m.role);
            self.say($fmt1("%s doesn't like you much any more.", m.name), "bad");
          }
        }
      } else if (((kind === "mischief") && $T(near))) {
        m = random.choice(near);
        self.say($fmt1("You put salt in %s's tea when nobody's looking.", self.speaker(m)), "mad");
        if (((m.role === "master") || (random.random() < 0.25))) {
          self.lose_favor(roll("1d3"), "You're found out.");
        }
      } else if (((kind === "complaining") && $T(near))) {
        m = random.choice(near);
        self.say($fmt1("You tell %s, at length, how hard done by you are.", self.speaker(m)), "mad");
      } else if ((kind === "spoiled")) {
        if ((($512) => {
          let m;
          for (const $513 of $512) {
            m = $513;
            if ((m.role === "master")) return true;
          }
          return false;
        })(near)) {
          self.say("You stamp your foot and demand the Master give you a pony.", "mad");
          self.lose_favor(roll("1d3"));
        }
      }
      return null;
    },
    boom_blocks: function (what = "that") {
      const self = this;
      let kind;
      kind = $get(self.p, "exploding");
      if (!$T(kind)) {
        return false;
      }
      self.say($fmt("You can't do %s right now. You're too busy %s.", [what, $d(["tantrum", "having a tantrum", "rampage", "rampaging", "teasing", "teasing everyone", "mischief", "making mischief", "complaining", "complaining", "spoiled", "being a spoiled child"]).get(kind, kind)]), "mad");
      return true;
    },
    phase: function () {
      const self = this;
      let h;
      h = self.now().hour;
      return (((h >= 22) || (h < 6)) ? "night" : ((h < 7) ? "dawn" : ((h >= 20) ? "dusk" : "day")));
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _;
      before = self.phase();
      self.interrupt = false;
      for (let $514 = 0, $514e = Math.floor(minutes / 10); $514 < $514e; $514 += 1) {
        _ = $514;
        self.turn = (self.turn + 10);
        if (($mod(self.turn, 30) < 10)) {
          self.hourly();
        }
        if (($T(self.overlay) || $in("won", self.flags))) {
          return null;
        }
        if ($T(self.interrupt)) {
          self.night_and_day();
          return null;
        }
      }
      self.turn = $iadd(self.turn, $mod(minutes, 10));
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It's %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      self.night_and_day();
      self.hourly();
      return null;
    }, ["minutes", "quiet"]),
    hourly: function () {
      const self = this;
      let t, day, mins, ev, r;
      if (($T(self.overlay) || $in("won", self.flags) || $in("doom", self.flags))) {
        return null;
      }
      t = self.now();
      day = self.day_no();
      mins = $add($mul(t.hour, 60), t.minute);
      if (((mins >= (6 * 60)) && !$in($fmt1("morning:%d", day), self.flags) && (day >= 1))) {
        self.flags.add($fmt1("morning:%d", day));
        self.morning();
      }
      if (((mins >= (PHANTOM_HOUR * 60)) && (mins < (6 * 60)) && !$in($fmt1("night:%d", day), self.flags) && ((1 <= day) && (day <= 6)))) {
        self.flags.add($fmt1("night:%d", day));
        self.phantom_night(day);
      }
      if (($T(self.has("foreboding")) && (mins >= 0) && (mins < 60) && !$in($fmt1("fore:%d", day), self.flags) && ((1 <= day) && (day <= 6)) && !$in("phantom_caught", self.flags))) {
        self.flags.add($fmt1("fore:%d", day));
        self.say($fmt1("You have a feeling: something's going to happen tonight, in %s, within the hour. (Foreboding)", $get($get(SITES, $get($get(NIGHTS, (day - 1)), 0)), 0)), "mad");
      }
      ev = $get(self.world, "events").get(day);
      if (($T(ev) && $ge(mins, $mul($get(ev, 1), 60)) && !$in($fmt1("event_day:%d", day), self.flags))) {
        self.flags.add($fmt1("event_day:%d", day));
        self.random_event($get(ev, 0));
      }
      if (($T(ev) && $T(self.has("foreboding")) && (mins >= ($mul($get(ev, 1), 60) - 60)) && !$in($fmt1("foreev:%d", day), self.flags))) {
        self.flags.add($fmt1("foreev:%d", day));
        self.say("You have a feeling something's about to happen. (Foreboding)", "mad");
      }
      self.rivals_work();
      self.event_tick();
      self.meals_cool();
      if ((day === 6)) {
        if (((self.turn >= DOWAGER) && !$in("dowager", self.flags))) {
          self.flags.add("dowager");
          self.say(fill("Two o'clock. A long black car comes up the drive, and out of it steps {dowager}, who looks at the house the way a cat looks at a mouse. She goes to the parlour to wait for her tea, at three.", self.world), "quest");
          self.sound.play("quest");
        }
        if (((self.turn >= (INSPECTION + 30)) && ($get(self.st, "verdict") == null))) {
          self.inspection();
        }
        if ((self.turn >= PARTY)) {
          self.party();
        }
      }
      if (((mins >= (22 * 60)) && !$in($fmt1("evening:%d", day), self.flags))) {
        self.flags.add($fmt1("evening:%d", day));
        for (const $515 of MAIDS) {
          r = $515;
          if ((!$eq(r, $get(self.world, "phantom")) || !$in("phantom_caught", self.flags))) {
            { const $516 = $get(self.st, "rival"), $517 = r; $set($516, $517, $iadd($get($516, $517), roll("2d6"))); }
          }
        }
      }
      self.night_and_day();
      return null;
    },
    morning: function () {
      const self = this;
      let w, p, day, pay, sid, room, thing, nxt;
      w = self.world;
      p = self.p;
      day = self.day_no();
      pay = ($T(self.quality("Greedy")) ? 10 : 5);
      { const $518 = p, $519 = "coins"; $set($518, $519, ($get($518, $519) + pay)); }
      for (const $520 of INDOOR_SITES) {
        sid = $520;
        $set($get(self.st, "dust"), sid, $min2(5, $add($get(self.st, "dust").get(sid, 0), random.randint(0, 1))));
      }
      $set($get(self.st, "dust"), "hall", $min2(12, $add($get(self.st, "dust").get("hall", 0), random.randint(2, 4))));
      self.cache = (($521) => {
        const $r = new $D();
        let k, v;
        for (const $522 of $521) {
          const $523 = $u($522);
          k = $523[0];
          v = $523[1];
          if (!$eq(k, self.area.key)) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      if ((self.area.kind === "city")) {
        self.populate_city(self.area);
      }
      self.say($fmt("%s. A new day at Larkspur. Your wages: %d. (%d day%s to the birthday.)", [$get(WEEKDAYS, $mod(day, 7)), pay, (6 - day), ((day === 5) ? "" : "s")]), "quest");
      if (((day <= 6) && !$in("phantom_caught", self.flags))) {
        {
          const $524 = $get(NIGHTS, (day - 1));
          const $525 = $u($524);
          room = $525[0];
          thing = $525[1];
        }
        if ($in($fmt1("foiled:%d", day), self.flags)) {
          self.say("The Phantom didn't get what it came for last night.", "good");
        } else {
          self.say(fill($fmt("{headmaid} is in a state: in the night the Phantom took %s, from %s, and left a calling card.", [((thing === "stockings") ? "every left stocking in the house" : (!($n.startswith(thing, "the")) ? ("the " + thing) : thing)), $get($get(SITES, room), 0)]), w), "bad");
        }
        if ((day < 6)) {
          nxt = $get($get(NIGHTS, day), 0);
          self.say(fill($fmt1("The card says: '%s'", $format($get(CARD_TEXT, day), [], $d(["room", $n.upper($n.replace($get($get(SITES, nxt), 0), "the ", ""))]))), w), "talk");
        }
      }
      if ((day === 6)) {
        self.say("SUNDAY. The Master's birthday. The Dowager at two, tea at three, the party at five. Bake the cake!", "quest");
      }
      return null;
    },
    night_and_day: function () {
      const self = this;
      let city;
      city = self.cache.get(["city"]);
      if (!$T(city)) {
        return null;
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["c C", $attr(self, "chore_here"), "f F", $attr(self, "favor_menu"), "z Z", $attr(self, "wait_until"), "r R", $attr(self, "show_rota")])));
    },
    move: function (dx, dy) {
      const self = this;
      let r, slow;
      if (!($T(self.ready()))) {
        return null;
      }
      r = self.step(dx, dy);
      if ((r === "moved" || r === "turn")) {
        slow = $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), ["mud", "cobweb", "hay"]);
        self.end_turn((((self.area.kind === "city") && (r === "moved")) ? 0.5 : 1));
        if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
          self.end_turn();
        }
      }
      return null;
    },
    TOUCHABLE: new $S(["bed", "table", "counter", "desk", "shelf", "stove", "sink", "tub", "bath", "wardrobe", "piano", "sofa", "fireplace", "window", "display", "clock", "rota", "plant", "crate", "nest", "telephone", "basket", "mangle", "bench", "pond", "fountain", "statue", "wall", "pillar", "stone", "wall_room", "hedge", "tree", "glasshouse", "henhouse", "lodge", "chair", "crate_open"]),
    LINK_TILES: new $S(["door", "stairs_cellar", "stairs_attic", "maze_gate"]),
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, behind;
      a = self.area;
      { const $526 = $add($get(self.pos, 0), dx), $527 = $add($get(self.pos, 1), dy);
        x = $526;
        y = $527;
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
          self.take_on(mob);
          self.end_turn();
        } else if (($T(mob.ally) && (mob.role !== "master"))) {
          { const $528 = $get(self.pos, 0), $529 = $get(self.pos, 1), $530 = [x, y];
            mob.x = $528;
            mob.y = $529;
            self.pos = $530;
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
      if (($T(link) && $in(t, self.LINK_TILES))) {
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
    end_turn: function (cost = 1) {
      const self = this;
      let a, before, ticked, now, mob;
      a = self.area;
      if (($in("won", self.flags) || $in("doom", self.flags))) {
        return null;
      }
      before = self.phase();
      self.half = $add($getattr(self, "half", 0), cost);
      ticked = ($attr(self, "half") >= 1);
      if ($T(ticked)) {
        self.half = (self.half - 1);
        self.turn = (self.turn + 1);
      }
      now = self.phase();
      if ((!$eq(now, before) && (a.kind === "city"))) {
        self.say($get($d(["dawn", "The sun comes up over the park.", "day", "The house is up and about.", "dusk", "The lamps are lit along the terrace.", "night", "Night. The house creaks, and settles."]), now), "info");
      }
      if (($T(ticked) && ($mod(self.turn, 30) === 0))) {
        self.hourly();
        if ($T(self.overlay)) {
          return null;
        }
      }
      if (($T(ticked) && ($mod(self.turn, 10) === 0))) {
        self.refresh_people();
      }
      if ($T(ticked)) {
        self.boom_turn();
      }
      if ($T(self.overlay)) {
        return null;
      }
      self.render();
      for (const $531 of $b.list(a.mobs)) {
        mob = $531;
        if (($T(self.overlay) || (self.area !== a))) {
          return null;
        }
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.ally)) {
          self.ally_act(mob);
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
      if ($T(mob.stuck)) {
        mob.stuck = (mob.stuck - 1);
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $532 = 0, $532e = steps; $532 < $532e; $532 += 1) {
        _ = $532;
        if ((!$in(mob, self.area.mobs) || !$T(mob.hostile) || $T(self.overlay))) {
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
      let px, py, dx, dy, dist, runs, chase, sx, sy, order;
      {
        const $533 = self.pos;
        const $534 = $u($533);
        px = $534[0];
        py = $534[1];
      }
      { const $535 = $sub(px, mob.x), $536 = $sub(py, mob.y);
        dx = $535;
        dy = $536;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (!$T(mob.aware)) {
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 6)))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      runs = ($in("catch", m.traits) || (mob.flee > 0));
      if ($T(runs)) {
        if ((mob.flee > 0)) {
          mob.flee = (mob.flee - 1);
        }
        if (((dist <= 4) && (random.random() < 0.7))) {
          for (const $537 of $b.sorted(DIRS, ((d) => ((-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + random.random())), null)) {
            const $538 = $u($537);
            sx = $538[0];
            sy = $538[1];
            if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
              mob.x = $iadd(mob.x, sx);
              mob.y = $iadd(mob.y, sy);
              break;
            }
          }
        } else {
          self.drift(mob);
        }
        return false;
      }
      if ((dist === 1)) {
        $K(self.contest, self, [mob], {attacking: false});
        return true;
      }
      chase = (dist <= 10);
      if (($in("erratic", m.traits) && (random.random() < 0.4))) {
        chase = false;
      }
      if ($T(chase)) {
        order = $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null);
      } else {
        order = [random.choice(DIRS)];
      }
      for (const $540 of $slice(order, null, 2)) {
        const $541 = $u($540);
        sx = $541[0];
        sy = $541[1];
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
      return null;
    },
    take_on: function (mob) {
      const self = this;
      let m, ways, verbs, items;
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.way)) {
        $K(self.contest, self, [mob], {attacking: true});
        return null;
      }
      ways = $or((($543) => {
        const $r = [];
        let w;
        for (const $544 of $543) {
          w = $544;
          if (!((self.attr(w) > 0))) continue;
          $r.push(w);
        }
        return $r;
      })(m.ways), () => $b.list(m.ways));
      if ((($b.len(ways) === 1) || $T($getattr(self, "headless", false)))) {
        mob.way = $b.max(ways, $attr(self, "attr"), null);
        $K(self.contest, self, [mob], {attacking: true});
        return null;
      }
      verbs = $d(["Athletics", "Grab it, swat it, chase it", "Affection", "Coax it, sweet-talk it", "Skill", "Deal with it properly, like a maid", "Cunning", "Trick it, trap it", "Will", "Stare it down", "Luck", "Trust to luck"]);
      items = (($546) => {
        const $r = [];
        let w;
        for (const $547 of $546) {
          w = $547;
          $r.push([$fmt("%s (%s %d)", [$get(verbs, w), w, self.attr(w)]), (($w) => ((w = $w) => self.pick_way(mob, w)))(w)]);
        }
        return $r;
      })(ways);
      if ($T(self.has("escape"))) {
        $n.append(items, ["Walk away (Escape)", (() => self.escape(mob))]);
      }
      self.open_menu($fmt("%s: %s. How will you take it on?", [cap(self.the(mob)), m.hint]), items, (() => null));
      return null;
    },
    pick_way: function (mob, way) {
      const self = this;
      mob.way = way;
      $K(self.contest, self, [mob], {attacking: true});
      self.end_turn();
      return null;
    },
    escape: function (mob) {
      const self = this;
      mob.aware = false;
      mob.flee = 5;
      self.say("You walk away, and it lets you. (Escape)", "good");
      return null;
    },
    contest: $f(function (mob, attacking = true) {
      const self = this;
      let p, m, way, theirs, extra, mine_a, d, why, mine, first, their_a, theirs_roll, name, n, text;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      if (!$in(mob, self.area.mobs)) {
        return null;
      }
      way = $or(mob.way, () => $or(($T(attacking) ? $get(m.ways, 0) : attacking), () => $b.max(["Athletics", "Will", "Cunning"], $attr(self, "attr"), null)));
      if ((!$T(attacking) && $T(self.has("karma")))) {
        way = "Luck";
      }
      if ((!$T(attacking) && $T(self.has("escape")) && (mob.way == null))) {
        self.escape(mob);
        return null;
      }
      theirs = ((!$in(way, m.ways) && $T(attacking)) ? $get(m.ways, 0) : (!$T(attacking) ? m.attack : way));
      extra = (($in("animal", m.traits) && ($T(self.quality("Nekomimi")) || $T(self.quality("Fox")))) ? 1 : 0);
      mine_a = (self.attr(way) + (($T(attacking) && (way === "Athletics") && $T(self.has("giant"))) ? 1 : 0));
      {
        const $550 = $K(self.die, self, [], {extra: extra});
        const $551 = $u($550);
        d = $551[0];
        why = $551[1];
      }
      mine = $mul(d, mine_a);
      first = ($T(attacking) ? $and(self.has("nowhere"), () => !($T($getattr(mob, "met", false)))) : attacking);
      mob.met = true;
      their_a = m.level;
      theirs_roll = ($T(first) ? 0 : $mul(random.randint(1, 6), their_a));
      self.say((!$T(first) ? $fmt("[%s %d x (%s) = %d vs %s %s %d x d6 = %d]", [way, mine_a, $n.join(", ", why), mine, self.the(mob), theirs, their_a, theirs_roll]) : $fmt("[%s %d x (%s) = %d; it doesn't get to roll: Weapon From Nowhere]", [way, mine_a, $n.join(", ", why), mine])), "roll");
      name = cap(self.the(mob));
      if ($gt(mine, theirs_roll)) {
        n = ($T(their_a) ? Math.floor(mine / their_a) : mine);
        if (((way === "Cunning") && $T(self.has("coercion")))) {
          n = $mul(n, 2);
        }
        if ($T(self.has("mockery"))) {
          n = (n + 2);
        }
        if ((!$T(attacking) && (way === "Luck") && (mine >= 10))) {
          n = $mul(n, 2);
        }
        mob.stress = $iadd(mob.stress, n);
        mob.aware = true;
        self.flash(mob.x, mob.y);
        self.sound.play("hit");
        text = $mod(random.choice($get(self.WIN_TEXT, way)), self.the(mob));
        if ((way === "Athletics")) {
          text = $iadd(text, (" with your " + $get(p, "weapon")));
        }
        self.say($fmt("%s. (%s takes %d Stress)", [text, name, n]), "good");
        if ((((way === "Cunning") && $T(self.has("restraint")) && (m.attack === "Athletics")) || $gt(mob.stress, $attr(m, "spirit")))) {
          self.beaten(mob);
        }
      } else if ($gt(theirs_roll, mine)) {
        n = (mine_a ? Math.floor(theirs_roll / mine_a) : theirs_roll);
        if (((theirs === "Athletics") && $T(self.has("immune")))) {
          n = 0;
        }
        if (($T(self.has("evasion")) && (n > 3))) {
          n = $min2(n, roll("1d6"));
          self.say("(Super Evasion)", "info");
        }
        self.sound.play("hurt");
        self.flash(...self.pos);
        self.say($fmt1("%s gets the better of you.", name), "bad");
        if ($T(n)) {
          $K(self.gain_stress, self, [n], {quiet: true});
          self.say($fmt1("(+%d Stress)", n), "mad");
        }
        if (((theirs === "Athletics") && ($sub(theirs_roll, mine) >= 6))) {
          self.spoil_uniform(random.choice(["torn", "dirty"]));
        }
      } else {
        self.say("You're evenly matched.", "info");
      }
      return null;
    }, ["mob", "attacking"]),
    WIN_TEXT: $d(["Athletics", ["You go at %s", "You swat at %s"], "Affection", ["You coax %s, ever so sweetly"], "Skill", ["You deal with %s briskly, like a professional"], "Cunning", ["You outfox %s"], "Will", ["You give %s a look that could curdle milk"], "Luck", ["By sheer luck, %s trips over its own feet"]]),
    spoil_uniform: function (how, piece = null) {
      const self = this;
      let p, ok;
      p = self.p;
      ok = (($553) => {
        const $r = [];
        let k, _;
        for (const $554 of $553) {
          const $555 = $u($554);
          k = $555[0];
          _ = $555[1];
          if (!(($get($get(p, "dress"), k) === "ok"))) continue;
          $r.push(k);
        }
        return $r;
      })(UNIFORM);
      if (!$T(ok)) {
        return null;
      }
      piece = ($in(piece, ok) ? piece : random.choice(ok));
      $set($get(p, "dress"), piece, how);
      self.say($fmt("Your %s %s %s! (-%d to the die until you change it)", [piece, ($n.endswith(piece, "s") ? "are" : "is"), how, $get($dict(UNIFORM), piece)]), "bad");
      return null;
    },
    beaten: function (mob) {
      const self = this;
      let a, m, k;
      a = self.area;
      m = $get(MONSTERS, mob.kind);
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      self.flash(mob.x, mob.y, "puff");
      self.sound.play("kill");
      self.say($attr(m, "beaten"), "good");
      k = mob.kind;
      if ((k === "hen")) {
        { const $556 = self.st, $557 = "hens"; $set($556, $557, ($get($556, $557) + 1)); }
        self.say($fmt("(You have %d hen%s under your arms. Take them back to the henhouse.)", [$get(self.st, "hens"), (($get(self.st, "hens") > 1) ? "s" : "")]), "info");
      } else if ((k === "penguin")) {
        self.flags.add("have_penguin");
        self.say(fill("(Take the penguin to the zookeeper at the lodge.)", self.world), "info");
      } else if (($T(mob.boss) && $T(a.lead))) {
        self.flags.add(("beat:" + a.lead));
        if ((a.lead === "maze")) {
          self.say("The geese fall back, honking respectfully. The maze is yours.", "quest");
        }
      } else if ((k === "doll")) {
        self.end_event("doll", "mission");
      } else if ((k === "ninja")) {
        self.ninja_beaten();
      } else if ((k === "agent")) {
        self.agent_beaten();
      }
      return null;
    },
    CHORES: $d(["wake", ["wake the Master", 390, 450, "bedroom"], "breakfast", ["serve breakfast", 420, 510, "dining"], "laundry", ["do the laundry", 540, 690, "laundry"], "lunch", ["serve luncheon", 690, 780, "dining"], "cleaning", ["do the cleaning", 780, 900, null], "tea", ["serve afternoon tea", 900, 960, "parlour"], "walk", ["take the Master for a walk", 990, 1080, null], "dinner", ["serve dinner", 1110, 1170, "dining"], "bath", ["draw the Master's bath", 1200, 1260, "bathroom"], "bedtime", ["put the Master to bed", 1260, 1320, "bedroom"]]),
    MEAL_CHORE: $d(["breakfast", "breakfast", "lunch", "lunch", "tea", "tea", "dinner", "dinner"]),
    chore_key: function (cid) {
      const self = this;
      return $fmt("%s:%d", [cid, self.day_no()]);
    },
    chore_open: function (cid) {
      const self = this;
      let _, t0, t1;
      {
        const $558 = $get(self.CHORES, cid);
        const $559 = $u($558);
        _ = $559[0];
        t0 = $559[1];
        t1 = $559[2];
        _ = $559[3];
      }
      return ((($560) => $le(t0, $560) && $lt($560, t1))(self.clock()) && !$in(self.chore_key(cid), $get(self.st, "chores")));
    },
    did_chore: function (cid, text = null) {
      const self = this;
      let e;
      $set($get(self.st, "chores"), self.chore_key(cid), "you");
      self.gain_favor(roll($get(FAVOR, "chore")), ($T(text) ? text : "The Master is pleased."));
      { const $561 = self.st, $562 = "mood"; $set($561, $562, ($get($561, $562) + 1)); }
      for (const $563 of $get(self.world, "errands")) {
        e = $563;
        if ((($get(e, "kind") === "chore") && $eq($get(e, "thing"), cid) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) {
          self.flags.add(("chore:" + $get(e, "id")));
        }
      }
      return null;
    },
    rivals_work: function () {
      const self = this;
      let now, cid, name, t0, t1, _, key, rng, maids, r, gain, sid;
      now = self.clock();
      if (((self.day_no() === 6) && (self.turn >= DOWAGER))) {
        return null;
      }
      for (const $564 of self.CHORES.items()) {
        const $565 = $u($564);
        cid = $565[0];
        const $566 = $u($565[1]);
        name = $566[0];
        t0 = $566[1];
        t1 = $566[2];
        _ = $566[3];
        key = self.chore_key(cid);
        if (($in(key, $get(self.st, "chores")) || (now < (t0 + Math.floor($mul($sub(t1, t0), 2) / 3))))) {
          continue;
        }
        rng = random.Random($fmt("%s:%s", [$get(self.world, "seed"), key]));
        if ($ge(now, t1)) {
          $set($get(self.st, "chores"), key, "nobody");
          continue;
        }
        if ((rng.random() < 0.2)) {
          continue;
        }
        maids = (($567) => {
          const $r = [];
          let m;
          for (const $568 of $567) {
            m = $568;
            if (!(!(($eq(m, $get(self.world, "phantom")) && $in("phantom_caught", self.flags))))) continue;
            $r.push(m);
          }
          return $r;
        })(MAIDS);
        r = $b.max(maids, ((m) => $add($get($get($get($get(self.world, "maids"), m), "attrs"), "Skill"), $mul(rng.random(), 4))), null);
        $set($get(self.st, "chores"), key, r);
        if ((cid === "cleaning")) {
          for (const $569 of rng.sample(INDOOR_SITES, 6)) {
            sid = $569;
            $set($get(self.st, "dust"), sid, Math.max(0, ($get($get(self.st, "dust"), sid) - 2)));
          }
          $set($get(self.st, "dust"), "hall", Math.max(0, ($get($get(self.st, "dust"), "hall") - 4)));
        }
        gain = roll("1d6+1", rng);
        if ($in($get($get(self.world, "master"), "favourite"), $get($get($get(self.world, "maids"), r), "types"))) {
          gain = (gain + 1);
        }
        { const $570 = $get(self.st, "rival"), $571 = r; $set($570, $571, $iadd($get($570, $571), gain)); }
        if (((self.area.kind === "inside") && $eq(self.area.site, $get($get(self.CHORES, cid), 3)))) {
          self.say($fmt("%s gets there first, and does it: %s.", [$get($get($get(self.world, "people"), r), "name"), name]), "info");
        }
      }
      return null;
    },
    meals_cool: function () {
      const self = this;
      let cid, meal;
      for (const $572 of self.MEAL_CHORE.items()) {
        const $573 = $u($572);
        cid = $573[0];
        meal = $573[1];
        if (($T($get(self.p, "items").get(meal)) && (self.clock() >= ($get($get(self.CHORES, cid), 2) + 30)))) {
          self.take_item(meal, $get($get(self.p, "items"), meal));
          self.say($fmt1("The %s has gone cold. You take it back to the kitchen.", meal), "info");
        }
      }
      return null;
    },
    chore_here: function () {
      const self = this;
      let a, x, y, near, nx, ny, m, t, p;
      if (!($T(self.ready()))) {
        return null;
      }
      if ($T(self.boom_blocks("chores"))) {
        return null;
      }
      a = self.area;
      {
        const $574 = self.pos;
        const $575 = $u($574);
        x = $575[0];
        y = $575[1];
      }
      near = (($576) => {
        const $r = [];
        let dx, dy;
        for (const $577 of $576) {
          const $578 = $u($577);
          dx = $578[0];
          dy = $578[1];
          if (!($T(a.inside($add(x, dx), $add(y, dy))))) continue;
          $r.push([$add(x, dx), $add(y, dy)]);
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      for (const $579 of near) {
        const $580 = $u($579);
        nx = $580[0];
        ny = $580[1];
        m = a.mob_at(nx, ny);
        if (($T(m) && (m.role === "master"))) {
          self.start_talk(m);
          return null;
        }
      }
      for (const $581 of near) {
        const $582 = $u($581);
        nx = $582[0];
        ny = $582[1];
        t = $get($get(a.grid, ny), nx);
        if ((t === "stove" || t === "tub" || t === "mangle" || t === "wardrobe" || t === "bath" || t === "nest" || t === "rota" || t === "display" || t === "telephone" || t === "bed")) {
          self.touch(t, nx, ny);
          return null;
        }
      }
      if ((($583) => {
        let p;
        for (const $584 of $583) {
          p = $584;
          if ((a.items.get(p) === "dustpile")) return true;
        }
        return false;
      })(near)) {
        p = (($585) => {
          let p;
          for (const $586 of $585) {
            p = $586;
            if (!((a.items.get(p) === "dustpile"))) continue;
            return p;
          }
          return $stop();
        })(near);
        self.sweep(...p);
        self.end_turn();
        return null;
      }
      self.say("Nothing wants doing just here. (Press R for the rota.)", "info");
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, w;
      a = self.area;
      w = self.world;
      if (($T($get(self.p, "exploding")) && !(t === "bed"))) {
        if ($T(self.boom_blocks("that"))) {
          return null;
        }
      }
      if (((t === "stove") && $T(self.active_event("fire")))) {
        self.take_fire();
      } else if ((t === "stove")) {
        self.stove_menu();
      } else if (((t === "tub" || t === "mangle" || t === "basket") && (a.site === "laundry"))) {
        self.do_laundry();
      } else if (((t === "wardrobe") && (a.site === "laundry"))) {
        self.change_uniform();
      } else if ((t === "wardrobe")) {
        self.say("Somebody else's wardrobe. Fresh uniforms are in the laundry.", "info");
      } else if ((t === "bath")) {
        if ($T(self.chore_open("bath"))) {
          if ($T(self.check("Skill", 4, "drawing the bath"))) {
            $K(self.pass_time, self, [10], {quiet: true});
            self.say("Hot, not too hot, and bubbles. Perfect.", "good");
            self.did_chore("bath");
          } else {
            self.say("Too cold. Then too hot. Then you flood the floor.", "bad");
            $K(self.gain_stress, self, [1], {quiet: true});
            self.spoil_uniform("dirty", "stockings");
          }
          self.end_turn();
        } else {
          self.say("A big claw-footed bath. The Master's bath is drawn at eight.", "info");
        }
      } else if ((t === "nest")) {
        self.henhouse();
      } else if ((t === "rota")) {
        self.show_rota();
      } else if ((t === "display")) {
        if (($in("taken:the Larkspur Star", self.flags) && !$in("back:the Larkspur Star", self.flags))) {
          self.say("The display case is empty.", "bad");
        } else {
          self.say("The Larkspur Star, on blue velvet under glass: a sapphire as big as a quail's egg.", "info");
        }
      } else if ((t === "bed")) {
        self.bed_menu();
      } else if ((t === "telephone")) {
        self.say($format("A telephone. It's for the Master's business, and {headmaid} counts the calls.", [], $d(["headmaid", $get($get($get(w, "people"), "headmaid"), "short")])), "info");
      } else if ((t === "crate")) {
        self.open_loot(x, y);
      } else if (((t === "shelf") && (a.site === "kitchen"))) {
        self.say("The pantry shelves: flour, sugar, butter, jars of this and that. Ask the cook for INGREDIENTS.", "info");
      } else if (((t === "shelf") && (a.site === "library"))) {
        self.say("Books, floor to ceiling. A lot of them are detective stories, and the Master's read them all.", "info");
      } else if ((t === "piano")) {
        self.say("You pick out a tune on the piano. Not well.", "info");
      } else if (((t === "plant") && (a.site === "greenhouse"))) {
        self.say(fill("Strawberries, lemons, tomatoes. {gardener} would rather you ASKED.", w), "info");
      } else if ((t === "pond" || t === "fountain")) {
        self.say("Water, and the carp in it, looking hopeful.", "info");
      } else if ((t === "fireplace")) {
        self.say("A good fire. You warm your hands.", "info");
        if ($T($get(self.p, "items").get("egg"))) {
          self.warm_egg();
        }
      } else if ((t === "window")) {
        self.say(((self.phase() !== "night") ? "You look out at the park." : "Your own reflection, and the dark."), "info");
      } else if ((t === "clock")) {
        self.say($fmt1("The clock says %s.", self.date_text()), "info");
      } else {
        self.bump();
      }
      return null;
    },
    stove_menu: function () {
      const self = this;
      let p, items, cid, meal, have, _, t0, t1;
      p = self.p;
      items = [];
      for (const $589 of self.MEAL_CHORE.items()) {
        const $590 = $u($589);
        cid = $590[0];
        meal = $590[1];
        {
          const $591 = $get(self.CHORES, cid);
          const $592 = $u($591);
          _ = $592[0];
          t0 = $592[1];
          t1 = $592[2];
          _ = $592[3];
        }
        if (((($593) => ((t0 - 30) <= $593) && $lt($593, t1))(self.clock()) && !($T($get(p, "items").get(meal))))) {
          $n.append(items, [$fmt1("Cook %s (Skill)", meal), (($m) => ((m = $m) => self.cook(m)))(meal)]);
        }
      }
      have = (($594) => {
        let k;
        for (const $595 of $594) {
          k = $595;
          if (!($T($get(p, "items").get(k)))) return false;
        }
        return true;
      })($slice(CAKE_BASE, null, 4));
      if ((self.day_no() < 6)) {
        if ($in(self.day_no(), $get(p, "practised"))) {
        } else if ($T(have)) {
          $n.append(items, ["Bake a practice cake (Skill, hard)", $attr(self, "practice")]);
        } else {
          $n.append(items, ["Bake a practice cake (need flour, sugar, butter, eggs)", (() => null)]);
        }
      } else if ((!$in("baked", self.flags) && (self.turn < PARTY))) {
        $n.append(items, ["BAKE THE BIRTHDAY CAKE", $attr(self, "bake_cake")]);
      }
      if (($T(self.active_event("cold")) && $T($get(p, "items").get("honey")) && $T($get(p, "items").get("lemons")) && !($T($get(p, "items").get("medicine"))))) {
        $n.append(items, ["Make honey and lemon for the Master", $attr(self, "make_medicine")]);
      }
      if (!$T(items)) {
        self.say("The stove's hot. Nothing to cook just now: meals are on the rota (R).", "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("The kitchen stove", items);
      return null;
    },
    cook: function (meal) {
      const self = this;
      let bonus, extra;
      bonus = ($T(self.has("menu")) ? 1 : 0);
      extra = (((meal === "tea") && $T($get(self.p, "items").get("earl grey"))) ? 1 : 0);
      $K(self.pass_time, self, [15], {quiet: true});
      if ($T($K(self.check, self, ["Skill", 6, ("cooking " + meal)], {extra: extra, bonus: bonus}))) {
        self.give_item(meal);
        self.say($fmt1("%s, done to a turn. Take it to the Master, while it's hot.", cap(meal)), "good");
      } else {
        self.say("Burnt. Start again.", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
        if ((random.random() < 0.3)) {
          self.spoil_uniform("dirty", "apron");
        }
      }
      self.end_turn();
      return null;
    },
    practice: function () {
      const self = this;
      let p, k;
      p = self.p;
      for (const $599 of $slice(CAKE_BASE, null, 4)) {
        k = $599;
        self.take_item(k);
      }
      $n.append($get(p, "practised"), self.day_no());
      $K(self.pass_time, self, [60], {quiet: true});
      if ($T($K(self.check, self, ["Skill", 8, "a practice cake"], {bonus: ($T(self.has("menu")) ? 1 : 0)}))) {
        if (($get(p, "cake") < 2)) {
          { const $602 = p, $603 = "cake"; $set($602, $603, ($get($602, $603) + 1)); }
        }
        self.say($fmt1("It rises! You've got the knack of it. (+1 to the birthday cake, now +%d)", $get(p, "cake")), "good");
        self.give_item("practice cake");
      } else {
        self.say("It comes out flat as a doormat. Well, that's what practice is for.", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      self.end_turn();
      return null;
    },
    bake_cake: function () {
      const self = this;
      let p, missing, flav, bonus, notes, k, helpers;
      p = self.p;
      missing = (($605) => {
        const $r = [];
        let k;
        for (const $606 of $605) {
          k = $606;
          if (!(!($T($get(p, "items").get(k))))) continue;
          $r.push(k);
        }
        return $r;
      })(CAKE_BASE);
      flav = (($607) => {
        let f, k;
        for (const $608 of $607) {
          const $609 = $u($608);
          f = $609[0];
          k = $609[1];
          if (!($T($get(p, "items").get(k)))) continue;
          return f;
        }
        return null;
      })(FLAVOURS.items());
      if ($T(missing)) {
        self.say($fmt1("You still need: %s.", $n.join(", ", missing)), "bad");
        return null;
      }
      bonus = $get(p, "cake");
      notes = [];
      if (($T($get(p, "items").get("recipe book")) || $in("back:recipe book", self.flags))) {
        bonus = (bonus + 1);
        $n.append(notes, "the family recipe (+1)");
      }
      if ($eq(flav, $get(self.world, "flavour"))) {
        bonus = (bonus + 1);
        $n.append(notes, $fmt1("the Master's favourite, %s (+1)", flav));
      } else if ((flav == null)) {
        bonus = (bonus - 1);
        $n.append(notes, "plain sponge (-1)");
      }
      for (const $610 of CAKE_BASE) {
        k = $610;
        self.take_item(k);
      }
      if ($T(flav)) {
        self.take_item($get(FLAVOURS, flav));
      }
      helpers = (($611) => {
        const $r = [];
        let r;
        for (const $612 of $611) {
          r = $612;
          if (!($in(r, $get(p, "trust")))) continue;
          $r.push(r);
        }
        return $r;
      })(MAIDS);
      self.flags.add("baked");
      $set(self.st, "cake", $d(["bonus", bonus, "flavour", flav, "helpers", helpers]));
      $K(self.pass_time, self, [90], {quiet: true});
      self.say($fmt("You bake the birthday cake%s%s. %s", [($T(flav) ? (", " + flav) : ""), ($T(notes) ? (" with " + $n.join(", ", notes)) : ""), ($T(helpers) ? $fmt("%s help%s, of course.", [$n.join(" and ", (($614) => {
        const $r = [];
        let r;
        for (const $615 of $614) {
          r = $615;
          $r.push($get($get($get(self.world, "people"), r), "name"));
        }
        return $r;
      })(helpers)), (($b.len(helpers) === 1) ? "s" : "")]) : "Nobody helps. The other maids are making their own.")]), "good");
      self.say("It goes to the ballroom, under a cloth, for five o'clock.", "info");
      self.end_turn();
      return null;
    },
    make_medicine: function () {
      const self = this;
      self.take_item("honey");
      self.take_item("lemons");
      self.give_item("medicine");
      self.say("Hot honey and lemon, in the Master's favourite mug.", "good");
      return null;
    },
    do_laundry: function () {
      const self = this;
      if (($in(self.chore_key("laundry"), $get(self.st, "chores")) && ($get(self.st, "fresh") >= 6))) {
        self.say("The laundry's done for today.", "info");
        return null;
      }
      self.say("You wash, and mangle, and press, for an hour.", "info");
      $K(self.pass_time, self, [60], {quiet: true});
      if ($T($K(self.check, self, ["Skill", 6, "the laundry"], {bonus: ($T(self.has("cleaning")) ? 1 : 0)}))) {
        $set(self.st, "fresh", Math.min(9, ($get(self.st, "fresh") + 4)));
        self.say($fmt1("Everything clean and folded. (%d fresh uniform pieces in the wardrobe)", $get(self.st, "fresh")), "good");
        if ($T(self.chore_open("laundry"))) {
          self.did_chore("laundry", $fmt1("Mrs. %s nods.", $get($n.split($get($get($get(self.world, "people"), "headmaid"), "name")), -1)));
        }
      } else {
        self.say("Something red got in with the whites.", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
        $set(self.st, "fresh", Math.min(9, ($get(self.st, "fresh") + 1)));
      }
      self.end_turn();
      return null;
    },
    change_uniform: function () {
      const self = this;
      let p, bad, n, k;
      p = self.p;
      bad = (($619) => {
        const $r = [];
        let k, _;
        for (const $620 of $619) {
          const $621 = $u($620);
          k = $621[0];
          _ = $621[1];
          if (!(($get($get(p, "dress"), k) !== "ok"))) continue;
          $r.push(k);
        }
        return $r;
      })(UNIFORM);
      if (!$T(bad)) {
        self.say("Your uniform's spotless.", "info");
        return null;
      }
      if (!($T($get(self.st, "fresh")))) {
        self.say("The wardrobe's empty: nothing's clean. Do the laundry.", "bad");
        return null;
      }
      n = 0;
      for (const $622 of bad) {
        k = $622;
        if ($T($get(self.st, "fresh"))) {
          { const $623 = self.st, $624 = "fresh"; $set($623, $624, ($get($623, $624) - 1)); }
          $set($get(p, "dress"), k, "ok");
          n = (n + 1);
        }
      }
      self.say($fmt("You change into fresh %s. (%d left in the wardrobe)", [$n.join(", ", $slice(bad, null, n)), $get(self.st, "fresh")]), "good");
      self.end_turn();
      return null;
    },
    henhouse: function () {
      const self = this;
      let p, n;
      p = self.p;
      if ($T($get(self.st, "hens"))) {
        n = $get(self.st, "hens");
        $set(self.st, "hens", 0);
        $set(self.st, "hens_home", $add(self.st.get("hens_home", 0), n));
        self.say($fmt("You put %d hen%s back in the henhouse.", [n, ((n > 1) ? "s" : "")]), "good");
        if (($T(self.active_event("hens")) && $ge($get(self.st, "hens_home"), self.st.get("hens_out", 4)))) {
          self.end_event("hens", "mission");
        }
        return null;
      }
      if ($in($fmt1("eggs:%d", self.day_no()), self.flags)) {
        self.say("You've had today's eggs.", "info");
        return null;
      }
      if ($T(self.active_event("hens"))) {
        self.say("The nest boxes are empty. The hens are all OUT.", "bad");
        return null;
      }
      self.flags.add($fmt1("eggs:%d", self.day_no()));
      self.give_item("eggs");
      self.say("Warm brown eggs, from under indignant hens.", "good");
      if (($T($get(p, "items").get("eggs")) && (random.random() < 0.2))) {
        self.spoil_uniform("dirty", "stockings");
      }
      return null;
    },
    sweep: function (x, y) {
      const self = this;
      let a, site, key;
      a = self.area;
      if ((a.items.get([x, y]) !== "dustpile")) {
        return null;
      }
      $del(a.items, [x, y]);
      site = $or(a.site, () => "hall");
      $set($get(self.st, "dust"), site, Math.max(0, ($get(self.st, "dust").get(site, 0) - 1)));
      key = $fmt1("swept:%d", self.day_no());
      $set(self.st, key, (self.st.get(key, 0) + ((($625) => $le($get($get(self.CHORES, "cleaning"), 1), $625) && $lt($625, $get($get(self.CHORES, "cleaning"), 2)))(self.clock()) ? 1 : 0)));
      self.say("You sweep up the dust.", "info");
      if ((($get(self.st, key) >= 6) && $T(self.chore_open("cleaning")))) {
        self.did_chore("cleaning", "The house gleams.");
      }
      return null;
    },
    bed_menu: function () {
      const self = this;
      let a;
      a = self.area;
      if ((a.site !== "quarters")) {
        self.say("That's not your bed.", "info");
        return null;
      }
      self.open_menu("Your bed in the maids' quarters", [["Sit down for half an hour (shed Stress)", (() => self.rest(30))], ["Sleep until six", $attr(self, "sleep_night")], ["Not now", (() => null)]]);
      return null;
    },
    rest: function (minutes) {
      const self = this;
      let p, n;
      p = self.p;
      self.say("You put your feet up.", "info");
      $K(self.pass_time, self, [minutes], {quiet: true});
      if (($T(self.overlay) || $T(self.interrupt))) {
        self.render();
        return null;
      }
      n = self.lose_stress($add(roll("1d6"), $get($get(p, "attrs"), "Will")));
      self.say($fmt1("Much better. (-%d Stress)", n), "good");
      self.render();
      return null;
    },
    sleep_night: function () {
      const self = this;
      let p, t, until;
      p = self.p;
      t = self.clock();
      if ((((6 * 60) <= t) && (t < (21 * 60)))) {
        self.say($format("Sleep? At this hour? Mrs. {0} would have a fit.", [$get($get($get(self.world, "people"), "headmaid"), "short")], $d([])), "info");
        return null;
      }
      until = $modn(((6 * 60) - t), DAY);
      self.say("You turn in.", "info");
      $K(self.pass_time, self, [until], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "stress", 0);
      self.say($fmt1("You wake refreshed. It's %s.", self.date_text()), "good");
      self.layout();
      return null;
    },
    serve: function (mob) {
      const self = this;
      let p, site, cid, meal, a;
      p = self.p;
      site = self.area.site;
      for (const $628 of self.MEAL_CHORE.items()) {
        const $629 = $u($628);
        cid = $629[0];
        meal = $629[1];
        if (($T($get(p, "items").get(meal)) && $eq($get($get(self.CHORES, cid), 3), site))) {
          if (!($T(self.chore_open(cid)))) {
            self.npc_say(mob, $fmt1("Oh, I've already had %s, thank you.", meal));
            return true;
          }
          self.take_item(meal);
          self.say($fmt1("You serve the Master %s.", meal), "info");
          if (((self.penalty() >= 2) && (random.random() < 0.5))) {
            self.npc_say(mob, "...Is that a stain on your apron?");
          }
          self.did_chore(cid, "The Master eats every scrap.");
          if ($T(self.has("cooked"))) {
            self.gain_favor(1, "Cooked with love.");
            self.lose_stress(roll("1d6"));
          }
          { const $630 = p, $631 = "served"; $set($630, $631, ($get($630, $631) + 1)); }
          return true;
        }
      }
      if (((site === "parlour") && (self.turn >= DOWAGER) && $T($get(p, "items").get("tea")))) {
        return false;
      }
      if (((site === "bedroom") && $T(self.chore_open("wake")))) {
        if ($T(self.check("Affection", 4, "waking the Master"))) {
          self.npc_say(mob, "Mm... five more minutes... oh, it's you. Good morning.");
          self.did_chore("wake");
        } else {
          self.npc_say(mob, "Go AWAY. ...Sorry. Good morning.");
          $set($get(self.st, "chores"), self.chore_key("wake"), "you");
        }
        return true;
      }
      if (((site === "bedroom") && $T(self.chore_open("bedtime")))) {
        a = $b.max(["Affection", "Cunning"], $attr(self, "attr"), null);
        if ($T(self.check(a, 6, "a bedtime story"))) {
          self.npc_say(mob, "...and then what happened? ...And then...? Mm. Goodnight.");
          self.did_chore("bedtime", "The Master falls asleep smiling.");
        } else {
          self.npc_say(mob, "I've heard that one. Goodnight.");
          $set($get(self.st, "chores"), self.chore_key("bedtime"), "you");
        }
        return true;
      }
      if (($T(self.active_event("cold")) && (site === "bedroom") && $T($get(p, "items").get("medicine")))) {
        self.take_item("medicine");
        if ($T(self.check("Affection", 6, "nursing the Master"))) {
          self.npc_say(mob, "That's lovely. I feel better already. Will you sit with me a bit?");
          self.end_event("cold", "moment");
        } else {
          self.npc_say(mob, "Thank you. *sniff*");
        }
        return true;
      }
      return false;
    },
    give_item: function (n, k = 1) {
      const self = this;
      let p;
      p = self.p;
      $set($get(p, "items"), n, $add($get(p, "items").get(n, 0), k));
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
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, thing, need, attr;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if ($T($get(p, "items").get("practice cake"))) {
        $n.append(items, ["Eat a slice of practice cake", $attr(self, "eat_cake")]);
      }
      if (!($T($get(p, "present")))) {
        for (const $632 of [["scarf", ["yarn"], "Skill"], ["painting", ["paints"], "Skill"], ["kite", ["kite kit"], "Skill"]]) {
          const $633 = $u($632);
          thing = $633[0];
          need = $633[1];
          attr = $633[2];
          if ((($634) => {
            let k;
            for (const $635 of $634) {
              k = $635;
              if (!($T($get(p, "items").get(k)))) return false;
            }
            return true;
          })(need)) {
            $n.append(items, [$fmt("Make a %s (%s, two hours)", [thing, attr]), (($t, $n, $a) => ((t = $t, n = $n, a = $a) => self.craft(t, n, a)))(thing, need, attr)]);
          }
        }
        if (($get(p, "items").get("photo", 0) >= 4)) {
          $n.append(items, ["Make a scrapbook of the photos (Affection)", (() => self.craft("scrapbook", ["photo"], "Affection", 4))]);
        }
        for (const $636 of PRESENTS) {
          thing = $636;
          if (($T($get(p, "items").get(thing)) && !(thing === "music box" || thing === "egg"))) {
            $n.append(items, [$fmt1("Choose the %s as your present", thing), (($t) => ((t = $t) => self.choose_present(t)))(thing)]);
          }
        }
      } else if (($T($get(p, "items").get("ribbon")) && !($T($get(p, "present").get("wrapped"))))) {
        $n.append(items, ["Wrap your present (ribbon)", $attr(self, "wrap_present")]);
      }
      if (($T($get(p, "items").get("sewing kit")) && (($637) => {
        let v;
        for (const $638 of $637) {
          v = $638;
          if ((v === "torn")) return true;
        }
        return false;
      })($get(p, "dress").values()))) {
        $n.append(items, ["Mend your uniform (sewing kit, Skill)", $attr(self, "mend")]);
      }
      if (($T($get(p, "items").get("bell")) && (self.area.kind === "inside"))) {
        $n.append(items, ["Set the bell trap here", $attr(self, "set_trap")]);
      }
      if (($T(self.has("trap")) && (self.area.kind === "inside") && !$eq(self.st.get("trap"), self.area.site))) {
        $n.append(items, ["Lay a trap here (Trap)", $attr(self, "set_trap")]);
      }
      if ($T($get(p, "items").get("map"))) {
        $n.append(items, ["Read the map", (() => self.say("The hedge maze, drawn small, with an X at the very middle.", "info"))]);
      }
      if ($T($get(p, "items").get("egg"))) {
        $n.append(items, ["Keep the egg warm", $attr(self, "warm_egg")]);
      }
      if ($T(self.has("teleport"))) {
        $n.append(items, ["Teleport somewhere in the house", $attr(self, "teleport_menu")]);
      }
      if (($T(self.has("saw_it")) && !$eq($get(p, "used").get("saw_it"), self.day_no()))) {
        $n.append(items, ["Saw It: you saw something...", $attr(self, "saw_it")]);
      }
      if (($T(self.has("dress")) && !$eq($get(p, "used").get("dress"), self.day_no()))) {
        $n.append(items, ["4-D Dress: produce something", $attr(self, "dress_menu")]);
      }
      if (($T(self.has("adrenaline")) && $T($get(p, "stress")))) {
        $n.append(items, ["Crisis Adrenaline (1d6 Favor)", $attr(self, "adrenaline")]);
      }
      if (($T($get(p, "items").get("lantern")) || $T($get(p, "items").get("candle")))) {
        $n.append(items, ["Look at your light", (() => self.say($fmt1("Your %s burns steadily.", ($T($get(p, "items").get("lantern")) ? "lantern" : "candle")), "info"))]);
      }
      if (!$T(items)) {
        self.say("You've nothing to use just now.", "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    eat_cake: function () {
      const self = this;
      let n;
      self.take_item("practice cake");
      n = self.lose_stress(roll("1d6"));
      self.say($fmt1("Not bad at all. (-%d Stress)", n), "good");
      return null;
    },
    craft: function (thing, need, attr, n = 1) {
      const self = this;
      let k, ok, good;
      for (const $639 of need) {
        k = $639;
        self.take_item(k, ((k === "photo") ? n : 1));
      }
      self.say($fmt1("You sit down to make the %s.", thing), "info");
      $K(self.pass_time, self, [((thing === "kite" || thing === "scrapbook") ? 60 : 120)], {quiet: true});
      ok = self.check(attr, 6, ("making the " + thing));
      good = ($T(ok) ? (self.last_roll >= 12) : ok);
      self.give_item(thing);
      $set(self.p, "present", $d(["item", thing, "bonus", ($T(good) ? 1 : ($T(ok) ? 0 : -1))]));
      self.say($fmt1("%s. It's your present for the Master.", ($T(good) ? "It's beautiful" : ($T(ok) ? "It'll do" : "It's... homemade"))), ($T(ok) ? "good" : "bad"));
      self.render();
      return null;
    },
    choose_present: function (thing) {
      const self = this;
      $set(self.p, "present", $d(["item", thing, "bonus", ((thing === "mended music box" || thing === "letter") ? 1 : 0)]));
      self.say($fmt1("The %s will be your present for the Master.", thing), "good");
      return null;
    },
    wrap_present: function () {
      const self = this;
      self.take_item("ribbon");
      $set($get(self.p, "present"), "wrapped", true);
      self.say("You wrap it in paper and tie the ribbon in a bow.", "good");
      return null;
    },
    mend: function () {
      const self = this;
      let k, v;
      if ($T(self.check("Skill", 6, "mending"))) {
        for (const $641 of $get(self.p, "dress").items()) {
          const $642 = $u($641);
          k = $642[0];
          v = $642[1];
          if ((v === "torn")) {
            $set($get(self.p, "dress"), k, "ok");
          }
        }
        self.take_item("sewing kit");
        self.say("Neat little stitches. Good as new.", "good");
      }
      $K(self.pass_time, self, [20], {quiet: true});
      return null;
    },
    set_trap: function () {
      const self = this;
      let p;
      p = self.p;
      if (($T($get(p, "items").get("bell")) && !($T(self.has("trap"))))) {
        self.take_item("bell");
      }
      $set(self.st, "trap", self.area.site);
      self.say($fmt1("You set a trap in %s: a bell on a thread across the dark.", self.area.name), "good");
      return null;
    },
    warm_egg: function () {
      const self = this;
      if ($in("egg_warm", self.flags)) {
        self.say("The egg is warm. Something inside it is moving.", "info");
        return null;
      }
      if (($in(self.area.site, ["kitchen", "library", "parlour"]) || ((self.area.kind === "inside") && (($647) => {
        let x, y;
        for (const $648 of $647) {
          const $649 = $u($648);
          x = $649[0];
          y = $649[1];
          if (!($T(self.area.inside(x, y)))) continue;
          if ($in($get($get(self.area.grid, y), x), ["stove", "fireplace"])) return true;
        }
        return false;
      })((($644) => {
        const $r = [];
        let dx, dy;
        for (const $645 of $644) {
          const $646 = $u($645);
          dx = $646[0];
          dy = $646[1];
          $r.push([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]);
        }
        return $r;
      })(DIRS))))) {
        self.flags.add("egg_warm");
        $set(self.st, "egg_day", self.day_no());
        self.say("You tuck the egg in by the fire, wrapped in a tea towel. It shivers.", "good");
      } else {
        self.say("It needs somewhere properly warm: by a stove or a fire.", "info");
      }
      return null;
    },
    teleport_menu: function () {
      const self = this;
      self.open_menu("Teleport where?", (($650) => {
        const $r = [];
        let s;
        for (const $651 of $650) {
          s = $651;
          $r.push([cap($get($get(SITES, s), 0)), (($s) => ((s = $s) => self.go_to_site(s)))(s)]);
        }
        return $r;
      })(SITES));
      return null;
    },
    go_to_site: function (sid) {
      const self = this;
      let area;
      if ($T(self.p.get("companion"))) {
        self.dismiss();
      }
      self.city_pos = $b.list(self.door_of(sid));
      $n.pop(self.cache, ["bld", sid], null);
      area = self.get_area(["bld", sid]);
      self.enter(area, area.start);
      self.say($fmt1("You're in %s.", area.name), "info");
      return null;
    },
    saw_it: function () {
      const self = this;
      let unseen;
      $set($get(self.p, "used"), "saw_it", self.day_no());
      unseen = (() => {
        const $r = [];
        let i;
        for (let $653 = 0, $653e = $b.len($get(self.world, "tells")); $653 < $653e; $653 += 1) {
          i = $653;
          if (!(!$in(i, self.tells))) continue;
          $r.push(i);
        }
        return $r;
      })();
      if ((!$T(unseen) || $in("phantom_caught", self.flags))) {
        self.say("You saw... nothing much, today.", "info");
        return null;
      }
      self.found_tell(random.choice(unseen), "You saw it, didn't you? Yes. You definitely saw it");
      return null;
    },
    dress_menu: function () {
      const self = this;
      let make;
      make = (k) => {
        $set($get(self.p, "used"), "dress", self.day_no());
        self.give_item(k);
        self.say($fmt1("You reach into your apron and pull out %s. Don't ask how. (4-D Dress)", an(k)), "good");
        return null;
      };
      self.open_menu("Produce what?", (($654) => {
        const $r = [];
        let k;
        for (const $655 of $654) {
          k = $655;
          $r.push([cap(k), (($k) => ((k = $k) => make(k)))(k)]);
        }
        return $r;
      })(["flour", "sugar", "butter", "eggs", "cream", "sewing kit", "candle", "ribbon", "bell"]));
      return null;
    },
    adrenaline: function () {
      const self = this;
      let n, d;
      n = roll("1d6");
      self.lose_favor(n, "Crisis Adrenaline.");
      d = $mul(random.randint(1, 6), self.attr("Athletics"));
      self.say($fmt1("You shake it off. (-%d Stress)", self.lose_stress(d)), "good");
      return null;
    },
    favor_menu: function () {
      const self = this;
      let p, items, a, n, cost;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if (($T($get(p, "stress")) && $T($get(p, "favor")))) {
        n = $min2($get(p, "stress"), $get(p, "favor"));
        $n.append(items, [$fmt("Shed %d Stress (%d Favor)", [n, n]), (() => self.buy_calm(n))]);
        if ((n > 5)) {
          $n.append(items, ["Shed 5 Stress (5 Favor)", (() => self.buy_calm(5))]);
        }
      }
      if (!($T($get(p, "boost")))) {
        $n.append(items, ["Try harder: +1 to your next die (1d6 Favor)", $attr(self, "buy_boost")]);
      }
      for (const $656 of ATTRS) {
        a = $656;
        cost = (($get($get(p, "attrs"), a) + 1) * 10);
        if (($get(p, "favor") >= cost)) {
          $n.append(items, [$fmt("Raise %s to %d (%d Favor)", [a, ($get($get(p, "attrs"), a) + 1), cost]), (($a, $c) => ((a = $a, c = $c) => self.raise_attr(a, c)))(a, cost)]);
        }
      }
      if (($T($get(self.world, "spare_events")) && (self.day_no() < 6))) {
        $n.append(items, ["Make something happen: a Random Event (1d6 Favor)", $attr(self, "buy_event")]);
      }
      if (($T(self.has("gaze")) && $T(self.near_master()))) {
        $n.append(items, ["Passionate Gaze (1d6 Stress, 1d3 Favor)", $attr(self, "gaze")]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt1("Favor: %d", $get(p, "favor")), items);
      return null;
    },
    buy_calm: function (n) {
      const self = this;
      { const $657 = self.p, $658 = "favor"; $set($657, $658, $sub($get($657, $658), n)); }
      self.lose_stress(n);
      self.say($fmt("You remember the Master's smile, and feel better. (-%d Stress, -%d Favor)", [n, n]), "good");
      self.render();
      return null;
    },
    buy_boost: function () {
      const self = this;
      let n;
      n = roll("1d6");
      $set(self.p, "boost", 1);
      self.lose_favor(n, "You'll try your very hardest.");
      return null;
    },
    raise_attr: function (a, cost) {
      const self = this;
      { const $659 = self.p, $660 = "favor"; $set($659, $660, $sub($get($659, $660), cost)); }
      { const $661 = $get(self.p, "attrs"), $662 = a; $set($661, $662, ($get($661, $662) + 1)); }
      self.say($fmt("Your %s rises to %d. (-%d Favor)", [a, $get($get(self.p, "attrs"), a), cost]), "good");
      self.render();
      return null;
    },
    buy_event: function () {
      const self = this;
      let n, eid;
      n = roll("1d6");
      self.lose_favor(n, "You wish something would happen.");
      eid = $n.pop($get(self.world, "spare_events"), 0);
      self.random_event(eid);
      return null;
    },
    near_master: function () {
      const self = this;
      return (($663) => {
        let m;
        for (const $664 of $663) {
          m = $664;
          if (((m.role === "master") && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3))) return true;
        }
        return false;
      })(self.area.mobs);
    },
    gaze: function () {
      const self = this;
      if (($get(self.p, "used").get("gaze") === Math.floor(self.turn / 60))) {
        self.say("You've gazed enough for one hour.", "info");
        return null;
      }
      $set($get(self.p, "used"), "gaze", Math.floor(self.turn / 60));
      $K(self.gain_stress, self, [roll("1d6")], {quiet: true});
      self.gain_favor(roll("1d3"), "You catch the Master's eye, and hold it. The Master blushes.");
      return null;
    },
    search: function () {
      const self = this;
      let a, x, y, spots, found, clue, s, thing, n;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $666 = self.pos;
        const $667 = $u($666);
        x = $667[0];
        y = $667[1];
      }
      $K(self.pass_time, self, [10], {quiet: true});
      spots = (($669) => {
        const $r = [];
        let dx, dy;
        for (const $670 of $669) {
          const $671 = $u($670);
          dx = $671[0];
          dy = $671[1];
          $r.push([$add(x, dx), $add(y, dy)]);
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      found = (($672) => {
        const $r = [];
        let s;
        for (const $673 of $672) {
          s = $673;
          if (!$in(s, a.hidden)) continue;
          $r.push(s);
        }
        return $r;
      })(spots);
      clue = (($674) => {
        let s;
        for (const $675 of $674) {
          s = $675;
          if (!((a.items.get(s) === "clue"))) continue;
          return s;
        }
        return null;
      })(spots);
      if ($T(clue)) {
        self.examine(...clue);
      } else if (($T(found) && $T(self.check("Cunning", 6, "searching")))) {
        for (const $676 of found) {
          s = $676;
          thing = $n.pop(a.hidden, s);
          if ((thing === "coins")) {
            n = roll("1d6");
            { const $677 = self.p, $678 = "coins"; $set($677, $678, $iadd($get($677, $678), n)); }
            self.say($fmt1("Coins, down the back of something. (+%d)", n), "gold");
          } else {
            self.give_item(thing);
            self.say($fmt1("You find %s.", an(thing)), "gold");
          }
        }
      } else {
        self.say("You look around carefully. Nothing.", "info");
      }
      self.end_turn();
      return null;
    },
    examine: function (x, y) {
      const self = this;
      let a, n;
      a = self.area;
      n = $getattr(a, "scene", null);
      if ((a.kind === "dungeon")) {
        self.say(fill($getattr(a, "note", "A scrap of paper."), self.world), "talk");
        $del(a.items, [x, y]);
        return null;
      }
      if ((n == null)) {
        $del(a.items, [x, y]);
        return null;
      }
      if ($T(self.check("Cunning", 6, "looking for clues"))) {
        $del(a.items, [x, y]);
        self.flags.add($fmt1("examined:%d", n));
        self.found_tell(n, "Where the Phantom was, you find");
      } else {
        self.say("There's something here, if only you could see it. Search again.", "info");
      }
      return null;
    },
    found_tell: function (i, how) {
      const self = this;
      let text, _;
      if (($in(i, self.tells) || (i >= $b.len($get(self.world, "tells"))))) {
        return null;
      }
      $n.append(self.tells, i);
      {
        const $679 = $get($get(self.world, "tells"), i);
        const $680 = $u($679);
        text = $680[0];
        _ = $680[1];
      }
      self.say($fmt("%s %s. (A clue: J lists them.)", [how, text]), "quest");
      self.sound.play("gold");
      return null;
    },
    step_on: function (x, y) {
      const self = this;
      let a, thing, n;
      a = self.area;
      thing = a.items.get([x, y]);
      if ((thing === "dustpile")) {
        self.sweep(x, y);
        return true;
      }
      if ((thing === "clue")) {
        self.examine(x, y);
        return true;
      }
      if ((thing === "chest")) {
        self.loot_chest(x, y);
        return true;
      }
      if ((thing === "coins")) {
        $del(a.items, [x, y]);
        n = roll("2d6");
        { const $681 = self.p, $682 = "coins"; $set($681, $682, $iadd($get($681, $682), n)); }
        self.say($fmt1("Coins! (+%d)", n), "gold");
        return true;
      }
      if ((thing === "egg")) {
        $del(a.items, [x, y]);
        self.give_item("egg");
        self.say("You pick up the egg. It's enormous, and warm, and something inside it taps back.", "good");
        return true;
      }
      if ((thing === "parcel")) {
        $del(a.items, [x, y]);
        self.parcel();
        return true;
      }
      return false;
    },
    loot_chest: function (x, y) {
      const self = this;
      let a, body, things, t;
      a = self.area;
      body = $n.pop(a.bodies, [x, y], $d(["things", []]));
      $del(a.items, [x, y]);
      things = $get(body, "things");
      self.say("An old chest. Inside...", "info");
      for (const $683 of things) {
        t = $683;
        if ((t === "monogram")) {
          self.flags.add("stash_clue");
          self.monogram();
          self.found_tell(($b.len($get(self.world, "tells")) - 1), "In the Phantom's hiding place there's");
          continue;
        }
        self.give_item(t);
        self.say($fmt1("...%s!", $n.strip($get($n.split($get($get(ITEMS, t), 0), ":"), 1))), "gold");
        if ($in(t, STOLEN)) {
          self.flags.add(("found:" + t));
        }
        if ((t === "music box")) {
          self.learn("music");
        }
      }
      self.sound.play("gold");
      return null;
    },
    monogram: function () {
      const self = this;
      let w, initial, fits;
      w = self.world;
      initial = $get($get($get($get(w, "people"), $get(w, "phantom")), "first"), 0);
      fits = (($684) => {
        const $r = [];
        let r;
        for (const $685 of $684) {
          r = $685;
          if (!($eq($get($get($get($get(w, "people"), r), "first"), 0), initial))) continue;
          $r.push(r);
        }
        return $r;
      })(SUSPECTS);
      $n.append($get(w, "tells"), [$fmt1("a handkerchief embroidered with the letter %s", initial), fits]);
      return null;
    },
    open_loot: function (x, y) {
      const self = this;
      let a, r, n;
      a = self.area;
      if (!$in([x, y], a.loot)) {
        self.say("Empty.", "info");
        return null;
      }
      a.loot.discard([x, y]);
      $set($get(a.grid, y), x, "crate_open");
      self.flags.add($fmt("loot:%s:%d:%d:%d", [$get(a.key, 1), $get(a.key, 2), x, y]));
      r = random.random();
      if ((r < 0.35)) {
        n = roll("1d6");
        { const $686 = self.p, $687 = "coins"; $set($686, $687, $iadd($get($686, $687), n)); }
        self.say($fmt1("An old trunk: a few coins in a sock. (+%d)", n), "gold");
      } else if ((r < 0.6)) {
        self.give_item("photo");
        self.say("An old trunk: photographs of Larkspur, long ago. You keep one.", "gold");
      } else if ((r < 0.8)) {
        self.give_item("candle");
        self.say("An old trunk: candles.", "gold");
      } else {
        self.say("An old trunk: moth-eaten curtains. A moth flies out and looks at you.", "info");
      }
      return null;
    },
    hear: function (text) {
      const self = this;
      let words;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      self.heard = (($688) => {
        const $r = [];
        let w;
        for (const $689 of $688) {
          w = $689;
          if (!((!(w === "BYE" || w === "HI" || w === "ME" || w === "YOU" || w === "AWAY" || w === "ALL" || w === "THE" || w === "AND") && !($T(re.fullmatch("[IVXLC]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if ((mob.role === "master")) {
        return "The Master";
      }
      return (($T(mob.known) || $in(mob.role, ["headmaid", "butler", "dowager", "grocer"]) || $T(mob.kind) || $T(mob.event)) ? cap(mob.name) : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let p, e, greet;
      p = self.p;
      if (($T(mob.event) && $T(self.event_talk(mob)))) {
        return null;
      }
      if ($in($get(p, "exploding"), ["crying"])) {
        self.npc_say(mob, "There, there.");
        return null;
      }
      if (((mob.role === "master") && !($T($get(p, "exploding"))) && $T(self.serve(mob)))) {
        self.end_turn();
        return null;
      }
      if (((mob.role === "dowager") && $T(self.serve_dowager(mob)))) {
        return null;
      }
      if (((mob.role === "headmaid") && $T(self.active_event("vase")))) {
        self.vase_talk(mob);
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", ($T(mob.kind) ? self.the(mob) : ((mob.role === "master") ? "the Master" : mob.title))), "info");
      if (($T(self.quality("Shy")) && !$in($fmt1("met:%s", mob.role), self.flags))) {
        self.flags.add($fmt1("met:%s", mob.role));
        self.say("You're too shy to say anything at all, the first time. You curtsey, and go pink.", "info");
      }
      self.flags.add($fmt1("met:%s", mob.role));
      e = $attr(mob, "errand");
      greet = mob.greet;
      if ((mob.role === "master")) {
        greet = random.choice(["Oh, hello.", "Yes?", "Is it time for something?"]);
      }
      if ($in(mob.role, MAIDS)) {
        greet = (!$in(mob.role, $get(p, "trust")) ? random.choice(["Hello, you.", "Busy?", "What?"]) : random.choice(["Oh, it's you! Hello!", "Hi! How's it going?"]));
      }
      if (((e != null) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) {
        greet = "Did you... any luck?";
      }
      self.npc_say(mob, greet);
      self.hand_back(mob);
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
    hand_back: function (mob) {
      const self = this;
      let p, owners, t, who;
      p = self.p;
      owners = $d(["recipe book", ["cook"], "spoons", ["butler"], "slippers", ["master", "butler"], "portrait", ["butler", "master", "headmaid"], "the Larkspur Star", ["master", "butler", "headmaid"]]);
      for (const $691 of owners.items()) {
        const $692 = $u($691);
        t = $692[0];
        who = $692[1];
        if (($T($get(p, "items").get(t)) && $in(mob.role, who) && !$in(("back:" + t), self.flags))) {
          if ((($693) => {
            let e;
            for (const $694 of $693) {
              e = $694;
              if (($eq($get(e, "thing"), t) && $eq($get(e, "giver"), mob.role) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) return true;
            }
            return false;
          })($get(self.world, "errands"))) {
            continue;
          }
          self.take_item(t);
          self.flags.add(("back:" + t));
          self.say($fmt1("You give back %s.", (!($n.startswith(t, "the")) ? ("the " + t) : t)), "good");
          self.npc_say(mob, "You found it! Oh, well done!");
          self.gain_favor(roll($get(FAVOR, "mission")), "Something lost is found.");
          self.trusted(mob.role);
        }
      }
      return null;
    },
    talk_menu: function () {
      const self = this;
      let t, mob, p, words, w, items;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      p = self.p;
      if (($get(t, "mode") === "buy")) {
        items = (($695) => {
          const $r = [];
          let i, label, price, _;
          for (const $696 of $695) {
            const $697 = $u($696);
            i = $697[0];
            const $698 = $u($697[1]);
            label = $698[0];
            price = $698[1];
            _ = $698[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt1(", %d", price) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have %d)", $get(p, "coins")), items, (() => self.choose_words("")));
        return null;
      }
      if (($get(t, "mode") === "confront")) {
        self.confront_menu(mob);
        return null;
      }
      words = ["NAME", "JOB", "NEWS"];
      if ($T(mob.shop)) {
        $n.append(words, "BUY");
      }
      if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
        $n.append(words, "HELP");
      }
      $n.append(words, "PHANTOM");
      if ($T(self.can_accuse(mob))) {
        $n.append(words, "ACCUSE");
      }
      if ((mob.role === "master")) {
        words = $iadd(words, ["WISH", (!$T(mob.ally) ? "COME" : "STAY")]);
        if ($T(self.has("gaze"))) {
          $n.append(words, "GAZE");
        }
      } else {
        words = $iadd(words, ["CAKE", "WISH"]);
      }
      if (($in(mob.role, ["butler", "cook", "gardener", "tutor"]) && !$in(("photo:" + mob.role), self.flags))) {
        $n.append(words, "MEMORY");
      }
      if (((mob.role === "butler") && $T($get(p, "items").get("music box")))) {
        $n.append(words, "MEND");
      }
      if (((mob.role === "butler") && !($T($get(p, "items").get("lantern"))))) {
        $n.append(words, "LANTERN");
      }
      if (($in(mob.role, MAIDS) && $T(self.has("friendship")) && !$in(mob.role, $get(p, "trust")))) {
        $n.append(words, "FRIEND");
      }
      if ($T(self.has("tears"))) {
        $n.append(words, "PLEASE");
      }
      for (const $699 of $getattr(self, "heard", [])) {
        w = $699;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($700) => {
        const $r = [];
        let w;
        for (const $701 of $700) {
          w = $701;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, p, world, word, reply, key, k;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      p = self.p;
      world = self.world;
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
      if (($get(t, "mode") === "confront")) {
        return null;
      }
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        self.npc_say(mob, ((mob.role !== "master") ? random.choice(BYES) : "See you later."));
        self.end_talk();
        return null;
      }
      if (($get(p, "exploding") === "complaining")) {
        self.say("You complain about everything instead.", "mad");
        self.npc_say(mob, "...Right. Yes. I see.");
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if ($n.startswith(word, "name")) {
        mob.known = true;
        if ((mob.role === "master")) {
          self.npc_say(mob, $fmt("You know who I am. I'm %s. I'm %s on Sunday. Don't tell anyone.", [$get($get($get(world, "people"), "master"), "name"), $get($get(world, "master"), "age")]));
        } else {
          self.npc_say(mob, ($T(mob.role) ? $fmt("%s, %s.", [mob.name, mob.title]) : $fmt1("I'm %s.", mob.name)));
        }
        return null;
      }
      if (($in($slice(word, null, 4), ["help", "erra", "favo", "task", "need"]) && ($attr(mob, "errand") != null))) {
        self.errand(mob);
        return null;
      }
      if (((mob.shop === "van") && $in($slice(word, null, 3), ["buy", "pur", "sho", "sel"]))) {
        self.list_offers(mob);
        return null;
      }
      if ($in($slice(word, null, 4), ["phan", "thie", "stol", "card", "accu", "cul"])) {
        self.ask_phantom(mob, ($slice(word, null, 4) === "accu"));
        return null;
      }
      if ((mob.role === "master")) {
        if ($T(self.master_words(mob, word))) {
          return null;
        }
      }
      if (($in($slice(word, null, 4), ["memo", "phot"]) && $in(mob.role, ROLE_TALK) && $in("memo", mob.talk))) {
        self.reply(mob, $get(mob.talk, "memo"));
        return null;
      }
      if ((($slice(word, null, 4) === "mend") && (mob.role === "butler"))) {
        if ($T($get(p, "items").get("music box"))) {
          self.take_item("music box");
          self.give_item("mended music box");
          $K(self.pass_time, self, [30], {quiet: true});
          self.npc_say(mob, "The Mistress's music box... A spring, and a little oil. There. Listen.");
          self.say("It plays a lullaby, very sweetly. It's the best present you could imagine.", "good");
          if (($T($get(p, "present")) && ($get($get(p, "present"), "item") === "music box"))) {
            $set(p, "present", null);
          }
        } else {
          self.npc_say(mob, "Mend what, miss?");
        }
        return null;
      }
      if ((($slice(word, null, 4) === "lant") && (mob.role === "butler"))) {
        if (!($T($get(p, "items").get("lantern")))) {
          self.give_item("lantern");
          self.npc_say(mob, "Here you are, miss. Keep it trimmed.");
        } else {
          self.npc_say(mob, "You've got one, miss.");
        }
        return null;
      }
      if (($in($slice(word, null, 4), ["ingr", "flou", "suga", "butt"]) && (mob.role === "cook"))) {
        key = $fmt1("ingr:%d", self.day_no());
        if ($in(key, self.flags)) {
          self.npc_say(mob, "I gave you some this morning! What did you DO with it?");
          return null;
        }
        self.flags.add(key);
        for (const $703 of ["flour", "sugar", "butter"]) {
          k = $703;
          self.give_item(k);
        }
        self.npc_say(mob, "Flour, sugar, butter. Don't waste them.");
        return null;
      }
      if (($in($slice(word, null, 4), ["frie"]) && $T(self.has("friendship")) && $in(mob.role, MAIDS))) {
        self.gain_stress(roll("1d6"), "You take some of her troubles on yourself.");
        $set($get(self.st, "rstress"), mob.role, 0);
        self.trusted(mob.role);
        self.npc_say(mob, "You'd do that? For me? ...Friends, then.");
        return null;
      }
      if ((($slice(word, null, 4) === "plea") && $T(self.has("tears")))) {
        self.maidens_tears(mob);
        return null;
      }
      if ((($slice(word, null, 4) === "lett") && (mob.role === "grocer"))) {
        self.errand_deliver(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["come", "foll", "walk"]) && (mob.role === "master"))) {
        self.invite(mob);
        return null;
      }
      reply = (($704) => {
        let k, v;
        for (const $705 of $704) {
          const $706 = $u($705);
          k = $706[0];
          v = $706[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && $in($slice(word, null, 4), ["heal", "how'", "how"]))) {
        reply = random.choice(HEALTH);
      }
      if (((reply == null) && $in($slice(word, null, 4), ["cake", "wish", "flav"]) && $in(mob.role, MAIDS))) {
        reply = ($n.startswith(word, "cake") ? MAID_TALK.get("cake") : "I wish I knew. The Master never says what {master_he} wants.");
      }
      if (((reply == null) && !$T(mob.kind))) {
        reply = (($707) => {
          let k, v;
          for (const $708 of $707) {
            const $709 = $u($708);
            k = $709[0];
            v = $709[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if ((reply == null)) {
        reply = random.choice(["I don't know anything about that.", "What?", "Couldn't say, I'm sure."]);
      }
      self.reply(mob, reply);
      if ((($slice(word, null, 4) === "news") && $in(mob.role, $get(world, "witness")))) {
        self.found_tell($get($get(world, "witness"), mob.role), $fmt1("%s saw", mob.name));
      }
      if ((($slice(word, null, 4) === "flav") && $in("know:flavour", self.flags))) {
        self.learn("flavour");
      }
      if ((($slice(word, null, 4) === "wish") && $in("know:wish", self.flags))) {
        self.learn("wish");
      }
      if (($slice(word, null, 4) === "cake")) {
        $K(self.learn, self, ["cake"], {quiet: true});
      }
      if (($slice(word, null, 4) === "pres")) {
        $K(self.learn, self, ["present"], {quiet: true});
      }
      self.render_chrome();
      return null;
    },
    master_words: function (mob, word) {
      const self = this;
      let w, key;
      w = self.world;
      if ($in($slice(word, null, 4), ["wish", "pres", "birt", "want"])) {
        key = $fmt1("askwish:%d", self.day_no());
        if ($in("know:wish", self.flags)) {
          self.npc_say(mob, $fmt1("I told you. I'd like %s. But it's silly.", fill($get($get(WISHES, $get(w, "wish")), 1), w)));
          return true;
        }
        if ($in(key, self.flags)) {
          self.npc_say(mob, "I don't want anything. Honestly.");
          return true;
        }
        self.flags.add(key);
        if ($T(self.check("Affection", 8, "asking what the Master wishes for"))) {
          self.npc_say(mob, $fmt1("Promise you won't laugh? I'd like %s.", fill($get($get(WISHES, $get(w, "wish")), 1), w)));
          self.flags.add("know:wish");
          self.learn("wish");
        } else {
          self.npc_say(mob, "Nothing. I don't want a fuss.");
        }
        return true;
      }
      if ($in($slice(word, null, 4), ["flav", "cake", "favo"])) {
        if ($T(self.check("Affection", 6, "asking about cake"))) {
          self.npc_say(mob, $fmt1("Cake? %s, of course. Is there any other kind?", cap($get(w, "flavour"))));
          self.flags.add("know:flavour");
          self.learn("flavour");
        } else {
          self.npc_say(mob, "Any cake's nice. I don't mind.");
        }
        return true;
      }
      if (($in($slice(word, null, 4), ["stay", "wait"]) && $T(mob.ally))) {
        self.dismiss();
        self.npc_say(mob, "All right. Thank you for the walk.");
        self.end_talk();
        return true;
      }
      if ((($slice(word, null, 4) === "gaze") && $T(self.has("gaze")))) {
        self.end_talk();
        self.gaze();
        return true;
      }
      if ($in($slice(word, null, 4), ["pare", "moth", "fath", "lone"])) {
        self.npc_say(mob, "They're abroad. They write. Sometimes. It's a big house when it's just you and the maids.");
        return true;
      }
      if ($in($slice(word, null, 4), ["dowa", "aunt"])) {
        self.npc_say(mob, $fmt1("Great-Aunt %s is coming on my birthday to see if Larkspur's fit to keep. I don't want to live with her in Bath. I want to live HERE.", $n.replace($get($get($get(w, "people"), "dowager"), "short"), "Lady ", "")));
        return true;
      }
      if (($slice(word, null, 4) === "phan")) {
        return false;
      }
      if (($slice(word, null, 4) === "job")) {
        self.npc_say(mob, "I'm the Master. It isn't a job, it's a... I don't know what it is.");
        return true;
      }
      return false;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, tried, a, diff;
      if (typeof r === "string") {
        self.npc_say(mob, r);
        return null;
      }
      if ($in("check", r)) {
        flag = r.get("flag");
        if (($T(flag) && $in(flag, self.flags))) {
          self.npc_say(mob, ($n.startswith(flag, "know:") ? $get(r, "ok") : "I've already done what I can for you."));
          return null;
        }
        tried = $fmt("tried:%s:%s:%d", [mob.role, flag, self.day_no()]);
        if ($in(tried, self.flags)) {
          self.npc_say(mob, $get(r, "fail"));
          return null;
        }
        {
          const $712 = $get(r, "check");
          const $713 = $u($712);
          a = $713[0];
          diff = $713[1];
        }
        if ($in(mob.role, $get(self.p, "trust"))) {
          diff = (diff - 2);
        }
        if (($T(flag) && $n.startswith(flag, "gave:") && (self.side.get("geese", $d([])).get("state") === "done"))) {
          diff = 0;
        }
        if ($T(self.check(a, diff, "persuading"))) {
          self.npc_say(mob, $get(r, "ok"));
          if (($T(flag) && !($n.startswith(flag, "gave:")))) {
            self.flags.add(flag);
          } else if ($T(flag)) {
            self.flags.add(tried);
          }
          if ($T(r.get("give"))) {
            self.give_item($get(r, "give"));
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
      return null;
    },
    maidens_tears: function (mob) {
      const self = this;
      self.gain_stress(roll("2d6"), "Your eyes fill with tears.");
      self.end_talk();
      if (($eq(mob.role, $get(self.world, "phantom")) && !$in("phantom_caught", self.flags))) {
        self.npc_say(mob, "Oh, don't cry! Don't! ...All right. It was me.");
        self.confess(mob);
      } else if ((mob.role === "master")) {
        self.npc_say(mob, $fmt1("Don't cry! I'll tell you anything. I wish for %s.", fill($get($get(WISHES, $get(self.world, "wish")), 1), self.world)));
        self.flags.add("know:wish");
        self.learn("wish");
      } else if ($in(mob.role, MAIDS)) {
        self.trusted(mob.role);
        self.npc_say(mob, "Oh, don't! Of course I'll help you. With anything.");
      } else {
        self.npc_say(mob, "There, there. What is it you want?");
        self.trusted(mob.role);
      }
      return null;
    },
    trusted: function (role) {
      const self = this;
      let p;
      p = self.p;
      if (($T(role) && !$in(role, $get(p, "trust")) && $in(role, $get(self.world, "people")))) {
        $n.append($get(p, "trust"), role);
        self.say($fmt1("%s likes you now.", $get($get($get(self.world, "people"), role), "name")), "good");
      }
      return null;
    },
    fits: function (role) {
      const self = this;
      return $b.sum((($714) => {
        const $r = [];
        let i;
        for (const $715 of $714) {
          i = $715;
          $r.push($in(role, $get($get($get(self.world, "tells"), i), 1)));
        }
        return $r;
      })(self.tells));
    },
    can_accuse: function (mob) {
      const self = this;
      return ($in(mob.role, SUSPECTS) && !$in("phantom_caught", self.flags) && (self.fits(mob.role) >= 2) && !$in($fmt1("accused:%s", mob.role), self.flags));
    },
    ask_phantom: function (mob, accuse = false) {
      const self = this;
      let w;
      w = self.world;
      if ($in("phantom_caught", self.flags)) {
        self.npc_say(mob, $fmt1("The Phantom's been caught! %s, of all people.", $get($get($get(w, "people"), $get(w, "phantom")), "name")));
        return null;
      }
      if (($T(accuse) && $T(self.can_accuse(mob)))) {
        self.accuse(mob);
        return null;
      }
      if ($T(accuse)) {
        self.npc_say(mob, ($in(mob.role, SUSPECTS) ? "Accuse me? On what evidence?" : "Accuse ME? Don't be absurd."));
        return null;
      }
      if (($T(self.has("lie")) && $in(mob.role, SUSPECTS))) {
        $K(self.gain_stress, self, [1], {quiet: true});
        self.npc_say(mob, "The Phantom? I don't know anything about it.");
        if ($eq(mob.role, $get(w, "phantom"))) {
          self.say("You can always tell. That was a lie. (Lie Detector)", "quest");
          self.flags.add(("lie:" + mob.role));
        } else {
          self.say("You can always tell. That was the truth. (Lie Detector)", "info");
        }
        return null;
      }
      if ($eq(mob.role, $get(w, "phantom"))) {
        self.npc_say(mob, random.choice(["The Phantom? How should I know?", "Isn't it awful? Whoever could it be?", "I was asleep! All night! Every night!"]));
        return null;
      }
      self.reply(mob, $or(mob.talk.get("phan"), () => $get(TOPICS, "phan")));
      if ($in(mob.role, $get(w, "witness"))) {
        self.found_tell($get($get(w, "witness"), mob.role), $fmt1("%s saw", mob.name));
      }
      return null;
    },
    accuse: function (mob) {
      const self = this;
      let w;
      w = self.world;
      if (!$eq(mob.role, $get(w, "phantom"))) {
        self.flags.add($fmt1("accused:%s", mob.role));
        self.npc_say(mob, random.choice(["ME? How dare you! I've never been so insulted!", "The Phantom? Me? You've got it all wrong.", "I can't believe you'd think that of me."]));
        if ($in(mob.role, $get(self.p, "trust"))) {
          $n.remove($get(self.p, "trust"), mob.role);
        }
        self.gain_stress(roll("1d6"), "You were wrong.");
        self.lose_favor(roll("1d6"), "Word gets round.");
        return null;
      }
      self.npc_say(mob, "...I don't know what you mean.");
      self.say($fmt("You lay it all out. %s goes pale. (A confrontation: wear %s down.)", [mob.name, fill("{phantom_him}", w)]), "quest");
      $set(self.talk, "mode", "confront");
      $set(self.st, "conf", 0);
      return null;
    },
    confront_menu: function (mob) {
      const self = this;
      let items;
      items = [["Lay out the evidence (Cunning)", (() => self.confront(mob, "Cunning"))], [$fmt1("Appeal to %s better nature (Affection)", fill("{phantom_his}", self.world)), (() => self.confront(mob, "Affection"))], [$fmt1("Stare %s down (Will)", fill("{phantom_him}", self.world)), (() => self.confront(mob, "Will"))]];
      if (($T(self.has("retort")) && !$in("retort", self.st.get("conf_used", [])))) {
        $n.append(items, ["Ultimate Retort (2 Stress)", (() => self.confront(mob, "retort"))]);
      }
      $n.append(items, ["Back off, for now", $attr(self, "back_off")]);
      self.open_menu($fmt("Confronting %s (%d Stress of %d)", [mob.name, self.st.get("conf", 0), self.phantom_spirit()]), items, $attr(self, "back_off"));
      return null;
    },
    back_off: function () {
      const self = this;
      self.flags.discard($fmt1("accused:%s", $get(self.world, "phantom")));
      self.say("You let it go, for now.", "info");
      self.end_talk();
      return null;
    },
    phantom_attr: function (a) {
      const self = this;
      let ph;
      ph = $get(self.world, "phantom");
      if ($in(ph, MAIDS)) {
        return $max2(1, $get($get($get($get(self.world, "maids"), ph), "attrs"), a));
      }
      return 3;
    },
    phantom_spirit: function () {
      const self = this;
      return Math.max(4, (14 - $mul(2, self.fits($get(self.world, "phantom")))));
    },
    confront: function (mob, way) {
      const self = this;
      let v, d, why, mine, ta, theirs, n;
      if ((way === "retort")) {
        $n.append(self.st.setdefault("conf_used", []), "retort");
        $K(self.gain_stress, self, [2], {quiet: true});
        self.say("You deliver the perfect retort. There's no answer to it. (Ultimate Retort)", "good");
        $set(self.st, "conf", (self.phantom_spirit() + 1));
      } else {
        v = self.attr(way);
        {
          const $718 = self.die();
          const $719 = $u($718);
          d = $719[0];
          why = $719[1];
        }
        mine = $mul(d, v);
        ta = self.phantom_attr(way);
        theirs = $mul(random.randint(1, 6), ta);
        self.say($fmt("[%s %d x (%s) = %d vs %s %d x d6 = %d]", [way, v, $n.join(", ", why), mine, way, ta, theirs]), "roll");
        if ($gt(mine, theirs)) {
          n = Math.floor(mine / ta);
          if ($T(self.has("mockery"))) {
            n = (n + 2);
          }
          { const $720 = self.st, $721 = "conf"; $set($720, $721, $iadd($get($720, $721), n)); }
          self.npc_say(mob, random.choice(["That... that proves nothing!", "I... you can't...", "Stop LOOKING at me like that!"]));
        } else if ($gt(theirs, mine)) {
          n = ($T(v) ? Math.floor(theirs / v) : theirs);
          self.npc_say(mob, random.choice(["You're making a fool of yourself, you know.", "Everyone's going to laugh at you.", "Prove it. Go on."]));
          $K(self.gain_stress, self, [n], {quiet: true});
          self.say($fmt1("(+%d Stress)", n), "mad");
        } else {
          self.npc_say(mob, "...");
        }
      }
      if ($gt($get(self.st, "conf"), self.phantom_spirit())) {
        self.confess(mob);
        self.end_talk();
      }
      return null;
    },
    confess: function (mob) {
      const self = this;
      let w, ph, kind, t, n;
      w = self.world;
      ph = $get(w, "phantom");
      self.flags.add("phantom_caught");
      kind = ($in(ph, MAIDS) ? "maid" : ph);
      self.npc_say(mob, "All right! ALL RIGHT. It was me. I'm the Phantom.");
      self.npc_say(mob, $get(MOTIVES, kind));
      self.say(fill("{phantom_full} was the Phantom of Larkspur!", w), "quest");
      self.sound.play("quest");
      self.learn("unmasked");
      for (const $723 of STOLEN) {
        t = $723;
        if (($in(("taken:" + t), self.flags) && !$in(("back:" + t), self.flags) && !($T($get(self.p, "items").get(t))))) {
          self.flags.add(("back:" + t));
        }
      }
      self.gain_favor(roll($get(FAVOR, "big_mission")), "Everything the Phantom took goes back where it belongs.");
      if ($in(ph, $get(self.p, "trust"))) {
        $n.remove($get(self.p, "trust"), ph);
      }
      if ($in(ph, MAIDS)) {
        n = roll("3d6");
        { const $724 = $get(self.st, "rival"), $725 = ph; $set($724, $725, $sub($get($724, $725), n)); }
        self.say($fmt("%s loses a great deal of Favor. (-%d)", [$get($get($get(w, "people"), ph), "name"), n]), "info");
      }
      return null;
    },
    invite: function (mob) {
      const self = this;
      let p;
      p = self.p;
      if ($T(mob.ally)) {
        self.npc_say(mob, "I'm right here.");
        return null;
      }
      if (!($T(self.chore_open("walk")))) {
        self.npc_say(mob, "A walk? Not now. Half past four's walk time.");
        return null;
      }
      $set(p, "companion", "master");
      mob.ally = true;
      self.npc_say(mob, random.choice(["A walk? Yes, please.", "All right. Where shall we go?"]));
      self.say("The Master comes with you. Take the Master somewhere nice in the grounds: the fountain, the pond, the flowers.", "good");
      self.end_talk();
      return null;
    },
    ally_act: function (mob) {
      const self = this;
      let a, px, py, sx, sy;
      a = self.area;
      {
        const $726 = self.pos;
        const $727 = $u($726);
        px = $727[0];
        py = $727[1];
      }
      if (((mob.role === "master") && (a.kind === "city"))) {
        self.walk_moment(mob);
      }
      for (const $728 of $b.sorted(DIRS, ((d) => ($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
        const $729 = $u($728);
        sx = $729[0];
        sy = $729[1];
        if ((($b.abs($sub(px, mob.x)) + $b.abs($sub(py, mob.y))) <= 1)) {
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
    walk_moment: function (mob) {
      const self = this;
      let a, nice, p, ok;
      a = self.area;
      if (!($T(self.chore_open("walk")))) {
        if ($ge(self.clock(), $get($get(self.CHORES, "walk"), 2))) {
          self.say("The Master yawns. 'I'd better go in.'", "info");
          self.dismiss();
        }
        return null;
      }
      nice = new $S(["fountain", "pond", "flowers", "bench", "statue"]);
      if (!((($730) => {
        let dx, dy;
        for (const $731 of $730) {
          dx = $731;
          for (const $732 of [-1, 0, 1]) {
            dy = $732;
            if (($T(a.inside($add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy))) && $in($get($get(a.grid, $add($get(self.pos, 1), dy)), $add($get(self.pos, 0), dx)), nice))) return true;
          }
        }
        return false;
      })([-1, 0, 1]))) {
        return null;
      }
      p = self.p;
      $set($get(self.st, "chores"), self.chore_key("walk"), "you");
      self.flash(mob.x, mob.y, "heart");
      ok = self.check("Affection", 6, "a moment with the Master");
      if ((!$T(ok) && $T(self.has("world")))) {
        self.gain_stress(roll("1d6"), "(World for Two)");
        ok = self.check("Affection", 6, "a world for two");
      }
      if ($T(ok)) {
        { const $733 = p, $734 = "moments"; $set($733, $734, ($get($733, $734) + 1)); }
        { const $735 = self.st, $736 = "mood"; $set($735, $736, ($get($735, $736) + 2)); }
        self.npc_say(mob, random.choice(["It's nice out here. I don't come out enough.", "My father and I used to sit here. I'd forgotten.", "Thank you. I mean it. This is nice."]));
        self.gain_favor(roll($get(FAVOR, "moment")), "A lovely moment.");
      } else {
        self.npc_say(mob, "Hm. It's a bit cold. Let's go in.");
      }
      self.dismiss();
      return null;
    },
    place_companion: function () {
      const self = this;
      let role, a, m, x, y, dx, dy, nx, ny;
      role = self.p.get("companion");
      a = self.area;
      for (const $737 of $b.list(a.mobs)) {
        m = $737;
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
      for (const $738 of a.mobs) {
        m = $738;
        if ($eq(m.role, role)) {
          m.ally = true;
          return null;
        }
      }
      {
        const $739 = self.pos;
        const $740 = $u($739);
        x = $740[0];
        y = $740[1];
      }
      for (const $741 of DIRS) {
        const $742 = $u($741);
        dx = $742[0];
        dy = $742[1];
        { const $743 = $add(x, dx), $744 = $add(y, dy);
          nx = $743;
          ny = $744;
        }
        if (($T(a.inside(nx, ny)) && !($T(a.mob_at(nx, ny))) && $in($get($get(a.grid, ny), nx), $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["dfloor"]))) && !$in([nx, ny], a.links))) {
          m = make_person(self.world, role, nx, ny);
          {
            const $745 = true;
            m.ally = $745;
            m.visitor = $745;
          }
          $n.append(a.mobs, m);
          return null;
        }
      }
      return null;
    },
    dismiss: function () {
      const self = this;
      let role, m;
      role = $get(self.p, "companion");
      $set(self.p, "companion", null);
      for (const $746 of $b.list(self.area.mobs)) {
        m = $746;
        if (($eq(m.role, role) && $T(m.ally))) {
          m.ally = false;
          if (($T(m.visitor) || !$eq(self.where(role), ((self.area.kind === "inside") ? self.area.site : "garden")))) {
            $n.remove(self.area.mobs, m);
          }
        }
      }
      return null;
    },
    offers: function (mob) {
      const self = this;
      let o, give, n, desc, price;
      o = [];
      give = (item) => {
        let f;
        f = () => {
          self.give_item(item);
          self.say($fmt1("You get %s.", $n.strip($get($n.split($get($get(ITEMS, item), 0), ":"), 1))), "gold");
          return null;
        };
        return f;
      };
      if ((mob.shop === "van")) {
        for (const $747 of ITEMS.items()) {
          const $748 = $u($747);
          n = $748[0];
          const $749 = $u($748[1]);
          desc = $749[0];
          price = $749[1];
          if ((price != null)) {
            $n.append(o, [cap($get($n.split(desc, ":"), 0)), price, give(n)]);
          }
        }
      }
      return o;
    },
    buy: function (mob, n) {
      const self = this;
      let p, offers, label, price, what;
      p = self.p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "What's that?");
        return null;
      }
      {
        const $750 = $get(offers, (n - 1));
        const $751 = $u($750);
        label = $751[0];
        price = $751[1];
        what = $751[2];
      }
      if ($gt(price, $get(p, "coins"))) {
        self.npc_say(mob, $fmt("That's %d. You've got %d.", [price, $get(p, "coins")]));
        return null;
      }
      { const $752 = p, $753 = "coins"; $set($752, $753, $sub($get($752, $753), price)); }
      what();
      self.sound.play("gold");
      self.render_chrome();
      return null;
    },
    errand: function (mob) {
      const self = this;
      let e, st;
      e = $attr(mob, "errand");
      st = self.side.get($get(e, "id"));
      if ((st == null)) {
        $set(self.side, $get(e, "id"), $d(["state", "active", "day", self.day_no()]));
        if (($get(e, "kind") === "deliver")) {
          self.give_item("post");
        }
        if (($get(e, "kind") === "calm")) {
          self.learn("geese");
        }
        if ($T(self.errand_ready(e))) {
          self.finish_errand(mob, e);
          return null;
        }
        self.npc_say(mob, $get(e, "ask"));
      } else if (($get(st, "state") === "done")) {
        self.npc_say(mob, "You've done plenty. Thank you.");
      } else if ($T(self.errand_ready(e))) {
        self.finish_errand(mob, e);
      } else {
        self.npc_say(mob, $get(e, "ask"));
      }
      return null;
    },
    errand_ready: function (e) {
      const self = this;
      let st, k;
      st = self.side.get($get(e, "id"), $d([]));
      if ((st.get("state") !== "active")) {
        return false;
      }
      k = $get(e, "kind");
      if ((k === "fetch")) {
        return $T($get(self.p, "items").get($get(e, "thing")));
      }
      if ((k === "stolen")) {
        return $T($get(self.p, "items").get($get(e, "thing")));
      }
      if ((k === "deliver")) {
        return st.get("delivered", false);
      }
      if ((k === "chore")) {
        return $in(("chore:" + $get(e, "id")), self.flags);
      }
      if ((k === "calm")) {
        return $in("beat:maze", self.flags);
      }
      return false;
    },
    finish_errand: function (mob, e) {
      const self = this;
      $set($get(self.side, $get(e, "id")), "state", "done");
      if ($in($get(e, "kind"), ["fetch", "stolen"])) {
        self.take_item($get(e, "thing"));
      }
      if (($get(e, "kind") === "stolen")) {
        self.flags.add(("back:" + $get(e, "thing")));
      }
      self.npc_say(mob, $get(e, "thanks"));
      if ($T($get(e, "pay"))) {
        { const $754 = self.p, $755 = "coins"; $set($754, $755, $iadd($get($754, $755), $get(e, "pay"))); }
        self.say($fmt1("You get %d pocket money.", $get(e, "pay")), "gold");
      }
      self.trusted($get(e, "giver"));
      if (($get(e, "kind") === "stolen")) {
        self.gain_favor(roll($get(FAVOR, "mission")), "Something lost is found.");
      }
      self.lose_stress(1);
      self.sound.play("gold");
      return null;
    },
    errand_deliver: function (mob) {
      const self = this;
      let e, st;
      if (!($T($get(self.p, "items").get("post")))) {
        self.npc_say(mob, "Letter? You haven't got one.");
        return null;
      }
      for (const $756 of $get(self.world, "errands")) {
        e = $756;
        st = self.side.get($get(e, "id"), $d([]));
        if ((($get(e, "kind") === "deliver") && (st.get("state") === "active") && !($T(st.get("delivered"))))) {
          $set(st, "delivered", true);
          self.take_item("post");
          self.npc_say(mob, "I'll see it goes with the afternoon post.");
          return null;
        }
      }
      self.npc_say(mob, "Hm?");
      return null;
    },
    random_event: function (eid) {
      const self = this;
      let w, title, text, city;
      w = self.world;
      if (($in(eid, $get(self.st, "events")) || $in(eid, self.st.get("done_events", [])))) {
        return null;
      }
      {
        const $757 = $get(EVENTS, eid);
        const $758 = $u($757);
        title = $758[0];
        text = $758[1];
      }
      $n.append($get(self.st, "events"), eid);
      $set($get(self.st, "event_day"), eid, self.day_no());
      self.say($fmt1("RANDOM EVENT: %s", title), "quest");
      self.say(fill(text, w), "info");
      self.sound.play("quest");
      if ((eid === "hens")) {
        $set(self.st, "hens_loose", 4);
        $set(self.st, "hens_out", 4);
        $set(self.st, "hens_home", 0);
      } else if ((eid === "penguin")) {
        $set(self.st, "penguin_site", random.choice((($759) => {
          const $r = [];
          let s;
          for (const $760 of $759) {
            s = $760;
            if (!((s !== "quarters"))) continue;
            $r.push(s);
          }
          return $r;
        })(INDOOR_SITES)));
      } else if ((eid === "map")) {
        self.give_item("map");
        self.flags.add("has_map");
        self.say("You find it yourself, tucked in a book you're dusting. The X is at the middle of the maze.", "good");
      } else if ((eid === "egg")) {
        $set(self.st, "egg_spot", [36, 30]);
      } else if ((eid === "cold")) {
        self.flags.add($fmt1("cold:%d", self.day_no()));
        self.say($fmt1("The Master needs honey and lemon, from the stove, and someone to sit with %s.", fill("{master_him}", w)), "info");
      } else if ((eid === "fire")) {
        $set(self.st, "fire_until", (self.turn + 60));
      } else if ((eid === "ninjas")) {
        $set(self.st, "ninjas", 3);
      } else if ((eid === "princess")) {
        $set(self.st, "agents", 0);
      } else if ((eid === "vase")) {
        self.say(fill("{headmaid} wants a word with you in her office. About the VASE.", w), "bad");
      } else if ((eid === "doll")) {
        $set(self.st, "doll", 1);
      }
      city = self.cache.get(["city"]);
      if ((city != null)) {
        self.event_people(city);
      }
      if ((self.area.kind === "inside")) {
        self.event_people(self.area);
      }
      return null;
    },
    end_event: function (eid, kind = null) {
      const self = this;
      if (!$in(eid, $get(self.st, "events"))) {
        return null;
      }
      $n.remove($get(self.st, "events"), eid);
      $n.append(self.st.setdefault("done_events", []), eid);
      if ($T(kind)) {
        self.gain_favor(roll($get(FAVOR, kind)), $fmt1("%s: put right.", $n.rstrip($get($get(EVENTS, eid), 0), "!")));
      }
      { const $761 = self.st, $762 = "mood"; $set($761, $762, ($get($761, $762) + 1)); }
      return null;
    },
    event_mob: function (area, tile, name, x, y, eid, kind = null) {
      const self = this;
      let m;
      if ($T(kind)) {
        m = make_monster(kind, x, y);
      } else {
        m = Mob(tile, name, x, y);
      }
      m.event = eid;
      if (($T(area.inside(x, y)) && !($T(area.mob_at(x, y))) && !$eq([x, y], $getattr(self, "pos", null)))) {
        $n.append(area.mobs, m);
      }
      return m;
    },
    event_people: function (area) {
      const self = this;
      let st, ev, have, count, m, rng, sid, lawn, hall, spots, _;
      st = self.st;
      ev = $get(st, "events");
      have = (($763) => {
        const $r = new $S();
        let m;
        for (const $764 of $763) {
          m = $764;
          if (!$T(m.event)) continue;
          $r.add([m.event, $or(m.kind, () => m.tile)]);
        }
        return $r;
      })(area.mobs);
      count = $d([]);
      for (const $765 of area.mobs) {
        m = $765;
        if ($T(m.event)) {
          $set(count, $or(m.kind, () => m.tile), (count.get($or(m.kind, () => m.tile), 0) + 1));
        }
      }
      rng = random.Random($fmt("%s:%d", [$get(self.world, "seed"), self.turn]));
      if ((area.kind === "city")) {
        lawn = (() => {
          const $r = [];
          let y, x;
          for (let $767 = 28, $767e = 42; $767 < $767e; $767 += 1) {
            y = $767;
            for (let $768 = 3, $768e = 56; $768 < $768e; $768 += 1) {
              x = $768;
              if (!($in($get($get(area.grid, y), x), ["lawn", "path", "flowers"]))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        hall = (() => {
          const $r = [];
          let y, x;
          for (let $770 = 3, $770e = 26; $770 < $770e; $770 += 1) {
            y = $770;
            for (let $771 = 5, $771e = 59; $771 < $771e; $771 += 1) {
              x = $771;
              if (!($in($get($get(area.grid, y), x), ["runner", "marble", "parquet"]))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        if ($in("hens", ev)) {
          for (let $772 = 0, $772e = $sub(st.get("hens_loose", 0), count.get("hen", 0)); $772 < $772e; $772 += 1) {
            _ = $772;
            self.event_mob(area, null, null, ...rng.choice(lawn), "hens", "hen");
          }
        }
        if ($in("ninjas", ev)) {
          for (let $773 = 0, $773e = $sub(st.get("ninjas", 0), count.get("ninja", 0)); $773 < $773e; $773 += 1) {
            _ = $773;
            self.event_mob(area, null, null, ...rng.choice(hall), "ninjas", "ninja");
          }
        }
        if ($in("princess", ev)) {
          for (let $774 = 0, $774e = $sub(st.get("agents", 0), count.get("agent", 0)); $774 < $774e; $774 += 1) {
            _ = $774;
            self.event_mob(area, null, null, ...rng.choice(lawn), "princess", "agent");
          }
        }
        if (($in("doll", ev) && $T(st.get("doll")) && !($T(count.get("doll"))))) {
          self.event_mob(area, null, null, 31, 28, "doll", "doll");
        }
        if ($in("ufo", ev)) {
          $set(area.items, [15, 30], "saucer");
          if (!$in(["ufo", "alien"], have)) {
            m = self.event_mob(area, "alien", "Zib", 16, 29, "ufo");
            m.title = "a small green person from the stars";
          }
        } else if ((area.items.get([15, 30]) === "saucer")) {
          $del(area.items, [15, 30]);
        }
        if (($in("egg", ev) && !$in("got:egg", self.flags) && $T(st.get("egg_spot")))) {
          $set(area.items, $b.tuple($get(st, "egg_spot")), "egg");
        }
        if (($in("ghost", ev) && (self.phase() === "night") && !$in(["ghost", "ghost"], have))) {
          m = self.event_mob(area, "ghost", "the Grey Lady", 31, 8, "ghost");
          m.title = "a lady in grey, a long time dead";
        }
        if (($in("ghost", ev) && (self.phase() !== "night"))) {
          area.mobs = (($775) => {
            const $r = [];
            let m;
            for (const $776 of $775) {
              m = $776;
              if (!((m.event !== "ghost"))) continue;
              $r.push(m);
            }
            return $r;
          })(area.mobs);
        }
        return null;
      }
      sid = area.site;
      if (($in("penguin", ev) && $eq(sid, st.get("penguin_site")) && !$in("have_penguin", self.flags) && !($T(count.get("penguin"))))) {
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $778 = 0, $778e = area.h; $778 < $778e; $778 += 1) {
            y = $778;
            for (let $779 = 0, $779e = area.w; $779 < $779e; $779 += 1) {
              x = $779;
              if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !($T(area.mob_at(x, y))) && !$eq([x, y], area.start)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        if ($T(spots)) {
          self.event_mob(area, null, null, ...rng.choice(spots), "penguin", "penguin");
        }
      }
      if (((sid === "lodge") && $in("penguin", ev) && !$in(["penguin", "zookeeper"], have))) {
        m = self.event_mob(area, "zookeeper", "the zookeeper", 8, 4, "penguin");
        m.title = "a zookeeper, flustered";
      }
      if (((sid === "lodge") && $in("princess", ev) && !$in("hid_princess", self.flags) && !$in(["princess", "princess"], have))) {
        m = self.event_mob(area, "princess", "the Princess", 10, 2, "princess");
        m.title = "a princess in a hurry";
      }
      if (((sid === "ballroom") && $in("tv", ev) && !$in(["tv", "director"], have))) {
        m = self.event_mob(area, "director", "the director", 7, 3, "tv");
        m.title = "a television director, with a megaphone";
      }
      if (((sid === "kitchen") && $in("fire", ev))) {
        self.say("FIRE! The stove's ablaze! Smoke everywhere!", "bad");
      }
      return null;
    },
    event_talk: function (mob) {
      const self = this;
      let p, e;
      p = self.p;
      e = mob.event;
      if ((e === "penguin")) {
        if ($in("have_penguin", self.flags)) {
          self.flags.discard("have_penguin");
          self.say("The zookeeper: 'Percival! You found him! Oh, you marvel.'", "talk");
          self.end_event("penguin", "mission");
        } else {
          self.say("The zookeeper: 'A penguin. About so high. Answers to Percival. He's in the house somewhere, I just know it.'", "talk");
        }
        return true;
      }
      if ((e === "princess")) {
        if ($in("hid_princess", self.flags)) {
          return true;
        }
        self.say("The Princess: 'Please! They're after me. Hide me, I beg you!'", "talk");
        self.open_menu("Hide the Princess?", [["Hide her in the attic, and deal with her pursuers", (() => self.hide_princess(mob))], ["Not now", (() => null)]]);
        return true;
      }
      if ((e === "ufo")) {
        if ($T($get(p, "items").get("batteries"))) {
          self.take_item("batteries");
          self.say("Zib: 'Power cells! Primitive but adequate. Many thanks, Earth maid.' The saucer hums, lifts, and is gone over the trees, trailing sparks.", "talk");
          self.area.mobs = (($780) => {
            const $r = [];
            let m;
            for (const $781 of $780) {
              m = $781;
              if (!((m.event !== "ufo"))) continue;
              $r.push(m);
            }
            return $r;
          })(self.area.mobs);
          self.end_event("ufo", "mission");
          self.lose_stress(roll("1d6"));
        } else {
          self.say("Zib: 'Greetings. My craft has expired. I require power cells. You call them BATTERIES.'", "talk");
        }
        return true;
      }
      if ((e === "ghost")) {
        if ($T($get(p, "items").get("locket"))) {
          self.take_item("locket");
          self.say("The Grey Lady takes the locket, and smiles, and is gone. Behind her, a whisper: 'The music box is in the tower. My grandchild's child should have it.'", "talk");
          self.learn("music");
          self.area.mobs = (($782) => {
            const $r = [];
            let m;
            for (const $783 of $782) {
              m = $783;
              if (!((m.event !== "ghost"))) continue;
              $r.push(m);
            }
            return $r;
          })(self.area.mobs);
          self.end_event("ghost", "mission");
        } else if ($in("ghost_locket", self.flags)) {
          self.say("The Grey Lady: 'My locket. In the old tunnels. Please.'", "talk");
        } else {
          self.flags.add("ghost_locket");
          self.say("The Grey Lady, very softly: 'I lost my locket in the old tunnels under the house, a hundred years ago. Would you find it for me?'", "talk");
          $K(self.gain_stress, self, [1], {quiet: true});
        }
        return true;
      }
      if ((e === "tv")) {
        if ($in("filmed", self.flags)) {
          self.say("The director: 'That's a wrap, darling!'", "talk");
          return true;
        }
        self.flags.add("filmed");
        self.say("The director: 'Just do what you'd normally do, darling, but more so. And... ACTION!'", "talk");
        if ($T(self.check("Skill", 8, "being a maid on television"))) {
          self.say("You glide about with a tea tray as if you'd been born to it. 'Marvellous! Marvellous!'", "good");
          self.flags.add("on_tv");
          self.end_event("tv", "mission");
        } else {
          self.say("You trip over a cable and take the director down with you. It'll be on the blooper reel.", "bad");
          $K(self.gain_stress, self, [roll("1d6")], {quiet: true});
          self.end_event("tv");
        }
        return true;
      }
      return false;
    },
    hide_princess: function (mob) {
      const self = this;
      let city;
      self.flags.add("hid_princess");
      if ($in(mob, self.area.mobs)) {
        $n.remove(self.area.mobs, mob);
      }
      $set(self.st, "agents", 2);
      self.say("You smuggle the Princess up to the attic. Moments later, two men in dark suits and sunglasses come up the drive. See them off.", "info");
      city = self.cache.get(["city"]);
      if ((city != null)) {
        self.event_people(city);
      }
      return null;
    },
    agent_beaten: function () {
      const self = this;
      $set(self.st, "agents", Math.max(0, (self.st.get("agents", 0) - 1)));
      if (!($T($get(self.st, "agents")))) {
        self.say("The men in sunglasses get back in their car and go. The Princess comes down from the attic, kisses you on both cheeks, and leaves for the station, in disguise. As a maid.", "quest");
        self.end_event("princess", "big_mission");
      }
      return null;
    },
    ninja_beaten: function () {
      const self = this;
      $set(self.st, "ninjas", Math.max(0, (self.st.get("ninjas", 0) - 1)));
      if (!($T($get(self.st, "ninjas")))) {
        self.give_item("letter");
        self.say("The last ninja kneels and holds out a scroll. 'Courier service. For the Master, from abroad. You may deliver it.' A puff of smoke. It's a letter from the Master's parents. It would make a wonderful present.", "quest");
        self.end_event("ninjas", "mission");
      }
      return null;
    },
    parcel: function () {
      const self = this;
      self.say("A parcel, addressed to you. A small canoe.", "info");
      return null;
    },
    event_tick: function () {
      const self = this;
      let st;
      st = self.st;
      if (($T(self.active_event("fire")) && $ge(self.turn, st.get("fire_until", 0)))) {
        self.say(fill("{cook} puts the kitchen fire out with a wet towel and a great deal of language.", self.world), "info");
        self.end_event("fire");
      }
      if (($T(self.active_event("cold")) && !$in($fmt1("cold:%d", self.day_no()), self.flags))) {
        self.end_event("cold");
      }
      if (($in("egg_warm", self.flags) && $gt(self.day_no(), st.get("egg_day", 99)) && !$in("hatched", self.flags))) {
        self.flags.add("hatched");
        if ($T($get(self.p, "items").get("egg"))) {
          self.take_item("egg");
        }
        self.give_item("baby dinosaur");
        self.say("The egg hatches! Out comes a baby dinosaur, which looks at you and decides you're its mother. It would make an unforgettable present.", "quest");
        self.end_event("egg", "moment");
      }
      return null;
    },
    vase_talk: function (mob) {
      const self = this;
      let a;
      a = $b.max(["Cunning", "Skill"], $attr(self, "attr"), null);
      self.say("You explain about the vase.", "info");
      if ($T(self.check(a, 8, ((a === "Cunning") ? "clearing your name" : "gluing it back together")))) {
        self.npc_say(mob, ((a === "Cunning") ? "Hm. Very well. I believe you." : "Good heavens. You can't see the join."));
        self.end_event("vase", "mission");
      } else {
        self.npc_say(mob, "I'm very disappointed in you.");
        self.lose_favor(roll("1d6"));
        self.end_event("vase");
      }
      return null;
    },
    take_fire: function () {
      const self = this;
      if ($T(self.check("Athletics", 6, "the fire"))) {
        self.say("You throw a bucket of water and a wet sack over the stove, and it goes out with a hiss.", "good");
        self.end_event("fire", "saved");
      } else {
        self.gain_stress(roll("1d6"), "The smoke drives you back.");
        self.spoil_uniform("dirty");
      }
      self.end_turn();
      return null;
    },
    phantom_night: function (day) {
      const self = this;
      let room, thing, here, tells, unseen;
      if ($in("phantom_caught", self.flags)) {
        return null;
      }
      {
        const $786 = $get(NIGHTS, (day - 1));
        const $787 = $u($786);
        room = $787[0];
        thing = $787[1];
      }
      here = ((self.area.kind === "inside") ? self.area.site : null);
      if (($eq(here, room) && !$in($get(self.p, "exploding"), ["sleep"]))) {
        self.caught_in_act(day);
        return null;
      }
      if ($eq(self.st.get("trap"), room)) {
        $set(self.st, "trap", null);
        self.flags.add($fmt1("foiled:%d", day));
        self.say("In the night, somewhere in the house, a little bell rings. Your trap!", "quest");
        unseen = (() => {
          const $r = [];
          let i;
          for (let $789 = 0, $789e = $b.len($get(self.world, "tells")); $789 < $789e; $789 += 1) {
            i = $789;
            if (!(!$in(i, self.tells))) continue;
            $r.push(i);
          }
          return $r;
        })();
        if ($T(unseen)) {
          $set(self.st.setdefault("scenes", $d([])), room, $get(unseen, 0));
        }
        return null;
      }
      if ((thing === "stockings")) {
        $set(self.st, "fresh", 0);
      } else {
        self.flags.add(("taken:" + thing));
      }
      tells = $b.len($get(self.world, "tells"));
      { const $790 = Math.min((day - 1), (tells - 1));
        $set(self.st.setdefault("scenes", $d([])), room, $790);
      }
      $n.pop(self.cache, ["bld", room], null);
      return null;
    },
    caught_in_act: function (day) {
      const self = this;
      let w, a, v, d, why, ta, theirs, unseen, i;
      w = self.world;
      self.interrupt = true;
      self.busy = false;
      self.flags.add($fmt1("foiled:%d", day));
      self.say("One o'clock. The door opens, very softly, and in slips a figure in a black cloak and a domino mask. It sees you, and freezes.", "quest");
      self.sound.play("horror");
      if ($T(self.has("stalking"))) {
        self.say(fill("You were watching from the shadows, and it never saw you. You see the face under the mask: {phantom_full}!", w), "quest");
        self.unmask_phantom();
        return null;
      }
      a = $b.max(["Athletics", "Cunning"], $attr(self, "attr"), null);
      v = self.attr(a);
      {
        const $791 = self.die();
        const $792 = $u($791);
        d = $792[0];
        why = $792[1];
      }
      ta = (self.phantom_attr(a) + 2);
      theirs = $mul(random.randint(1, 6), ta);
      self.say($fmt("[%s %d x (%s) = %d vs the Phantom's %s %d x d6 = %d]", [a, v, $n.join(", ", why), $mul(d, v), a, ta, theirs]), "roll");
      if ($ge($mul(d, v), $mul(2, theirs))) {
        self.say("You grab the mask, and off it comes.", "good");
        self.unmask_phantom();
      } else if ($gt($mul(d, v), theirs)) {
        self.say("You catch hold of the cloak! It tears, and the Phantom is gone through the window, but you've got a handful of it, and a good look...", "good");
        unseen = (() => {
          const $r = [];
          let i;
          for (let $794 = 0, $794e = $b.len($get(w, "tells")); $794 < $794e; $794 += 1) {
            i = $794;
            if (!(!$in(i, self.tells))) continue;
            $r.push(i);
          }
          return $r;
        })();
        for (const $795 of $slice(unseen, null, 2)) {
          i = $795;
          self.found_tell(i, "You noticed");
        }
      } else {
        self.say("It's out of the window before you can blink, and away. But it dropped what it came for, and you got a good look...", "bad");
        unseen = (() => {
          const $r = [];
          let i;
          for (let $797 = 0, $797e = $b.len($get(w, "tells")); $797 < $797e; $797 += 1) {
            i = $797;
            if (!(!$in(i, self.tells))) continue;
            $r.push(i);
          }
          return $r;
        })();
        for (const $798 of $slice(unseen, null, 2)) {
          i = $798;
          self.found_tell(i, "You noticed");
        }
      }
      return null;
    },
    unmask_phantom: function () {
      const self = this;
      let w, ph, mob;
      w = self.world;
      ph = $get(w, "phantom");
      mob = make_person(w, ph, ...self.pos);
      self.confess(mob);
      return null;
    },
    scene_clue: function (area) {
      const self = this;
      let n, spots;
      n = self.st.get("scenes", $d([])).get(area.site);
      if (((n == null) || $in(n, self.tells))) {
        return null;
      }
      area.scene = n;
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $800 = 0, $800e = area.h; $800 < $800e; $800 += 1) {
          y = $800;
          for (let $801 = 0, $801e = area.w; $801 < $801e; $801 += 1) {
            x = $801;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !($T(area.mob_at(x, y))) && !$eq([x, y], area.start) && !$in([x, y], area.items)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      if ($T(spots)) {
        $set(area.items, random.Random(area.site).choice(spots), "clue");
      }
      return null;
    },
    serve_dowager: function (mob) {
      const self = this;
      let p, ok;
      p = self.p;
      if ((!($T($get(p, "items").get("tea"))) || !(((INSPECTION <= self.turn) && (self.turn < (INSPECTION + 30)))) || $in("dtea", self.st))) {
        return false;
      }
      self.take_item("tea");
      self.say("You pour the Dowager's tea, with the very best china.", "info");
      ok = self.check("Skill", 8, "tea for the Dowager");
      $set(self.st, "dtea", ok);
      self.npc_say(mob, ($T(ok) ? "...Adequate. More than adequate." : "This tea is STEWED."));
      return true;
    },
    inspection: function () {
      const self = this;
      let w, st, p, score, notes, dust, loose;
      w = self.world;
      st = self.st;
      p = self.p;
      { const $802 = 0, $803 = [];
        score = $802;
        notes = $803;
      }
      dust = ($b.sum((($804) => {
        const $r = [];
        let k, v;
        for (const $805 of $804) {
          const $806 = $u($805);
          k = $806[0];
          v = $806[1];
          if (!((k !== "hall"))) continue;
          $r.push(v);
        }
        return $r;
      })($get(st, "dust").items())) + Math.floor($get(st, "dust").get("hall", 0) / 3));
      if ((dust <= 12)) {
        score = (score + 1);
        $n.append(notes, "the house is spotless");
      } else if ((dust >= 30)) {
        score = (score - 1);
        $n.append(notes, "there's dust everywhere");
      }
      if ($in("dtea", st)) {
        score = (score + ($T($get(st, "dtea")) ? 1 : -1));
        $n.append(notes, $fmt1("your tea was %s", ($T($get(st, "dtea")) ? "perfect" : "stewed")));
      } else if ((random.random() < 0.5)) {
        score = (score + 1);
        $n.append(notes, "the tea was very nice");
      }
      if ((($807) => {
        let v;
        for (const $808 of $807) {
          v = $808;
          if (!((v === "ok"))) return false;
        }
        return true;
      })($get(p, "dress").values())) {
        score = (score + 1);
        $n.append(notes, "the maids are turned out beautifully");
      } else {
        score = (score - 1);
        $n.append(notes, "one maid's uniform is a disgrace");
      }
      if ($in("phantom_caught", self.flags)) {
        score = (score + 1);
        $n.append(notes, "the Phantom was caught");
      }
      if (($in("taken:the Larkspur Star", self.flags) && !$in("back:the Larkspur Star", self.flags))) {
        score = (score - 2);
        $n.append(notes, "the Larkspur Star is GONE");
      }
      loose = (($809) => {
        const $r = [];
        let e;
        for (const $810 of $809) {
          e = $810;
          if (!((e === "hens" || e === "penguin" || e === "ninjas" || e === "doll" || e === "princess" || e === "fire"))) continue;
          $r.push(e);
        }
        return $r;
      })($get(st, "events"));
      if ($T(loose)) {
        score = (score - Math.min(2, $b.len(loose)));
        $n.append(notes, $fmt1("there are %s about the place", ($in("hens", loose) ? "hens" : "goings-on")));
      }
      if (($get(st, "mood") >= 8)) {
        score = (score + 1);
        $n.append(notes, "the Master looks happier than she's seen in years");
      }
      if (($get(p, "favor") >= 25)) {
        score = (score + 1);
        $n.append(notes, "the Master speaks up for you");
      }
      if ($in("on_tv", self.flags)) {
        score = (score + 1);
        $n.append(notes, "she saw Larkspur on television");
      }
      $set(st, "verdict", score);
      $set(st, "verdict_notes", notes);
      self.say(fill("{dowager} puts down her cup, and goes round the house with a white glove, and says nothing at all. 'I shall announce my decision at the party.'", w), "quest");
      return null;
    },
    party: function () {
      const self = this;
      if ($in("won", self.flags)) {
        return null;
      }
      if (($get(self.st, "verdict") == null)) {
        self.inspection();
      }
      self.flags.add("won");
      if ($T(self.p.get("companion"))) {
        self.dismiss();
      }
      self.end_talk();
      self.menu = null;
      self.go_to_site("ballroom");
      self.results = self.party_results();
      self.save();
      self.sound.play("quest");
      self.show_won();
      return null;
    },
    CAKES: [[5, "Completely inedible. Everyone is fired.", "-"], [10, "The cake doesn't taste very good.", "-2d6"], [20, "Yup. It's a cake.", "0"], [30, "The cake is tasty, and made with care.", "1d6"], [40, "The cake is delicious, and well made.", "2d6"], [50, "The cake is so good the Master is moved to tears.", "3d6"], [999, "The cake is just too good. The Master can't stop crying.", "4d6"]],
    PRESENT_TABLE: [[0, "comes off as some kind of prank", "-2d6"], [3, "isn't to the Master's taste", "-1d6"], [7, "gets a polite thank you", "0"], [11, "pleases the Master", "1d6"], [17, "makes the Master very happy", "2d6"], [23, "overwhelms the Master with gratitude", "3d6"], [29, "makes the Master throw their arms around you", "4d6"], [999, "leaves the Master frozen, then in tears of joy", "5d6"]],
    table: $static((rows, n) => {
      return (($811) => {
        let r;
        for (const $812 of $811) {
          r = $812;
          if (!($le(n, $get(r, 0)))) continue;
          return r;
        }
        return $stop();
      })(rows);
    }),
    party_results: function () {
      const self = this;
      let w, p, st, res, L, cake, _, text, gain, fired, pr, n, best, top, r, v, scores, d, total, who, bonus, wished, a, mine, md, t, g, k;
      w = self.world;
      p = self.p;
      st = self.st;
      res = $d(["lines", []]);
      L = $get(res, "lines");
      cake = st.get("cake");
      if ($T(cake)) {
        {
          const $813 = self.die();
          const $814 = $u($813);
          d = $814[0];
          _ = $814[1];
        }
        total = ($T(d) ? $mul($add(d, $get(cake, "bonus")), self.attr("Skill")) : 0);
        who = $add([$get(p, "name")], (($815) => {
          const $r = [];
          let r;
          for (const $816 of $815) {
            r = $816;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })($get(cake, "helpers")));
        for (const $817 of $get(cake, "helpers")) {
          r = $817;
          total = $iadd(total, $mul(random.randint(1, 6), $get($get($get($get(w, "maids"), r), "attrs"), "Skill")));
        }
      } else {
        total = $b.sum((($818) => {
          const $r = [];
          let r;
          for (const $819 of $818) {
            r = $819;
            $r.push($mul(random.randint(1, 6), $get($get($get($get(w, "maids"), r), "attrs"), "Skill")));
          }
          return $r;
        })(MAIDS));
        who = (($820) => {
          const $r = [];
          let r;
          for (const $821 of $820) {
            r = $821;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })(MAIDS);
      }
      {
        const $822 = self.table(self.CAKES, total);
        const $823 = $u($822);
        _ = $823[0];
        text = $823[1];
        gain = $823[2];
      }
      $set(res, "cake", total);
      L = $iadd(L, wrap($fmt("The cake, by %s: %d. %s", [$n.join(", ", who), total, text]), 62));
      fired = (gain === "-");
      $set(res, "fired", fired);
      if (!(gain === "-" || gain === "0")) {
        n = roll($n.lstrip(gain, "-"));
        if ($n.startswith(gain, "-")) {
          { const $824 = p, $825 = "favor"; $set($824, $825, $sub($get($824, $825), n)); }
          for (const $826 of MAIDS) {
            r = $826;
            { const $827 = $get(st, "rival"), $828 = r; $set($827, $828, $sub($get($827, $828), roll($n.lstrip(gain, "-")))); }
          }
        } else {
          { const $829 = p, $830 = "favor"; $set($829, $830, $iadd($get($829, $830), n)); }
          for (const $831 of MAIDS) {
            r = $831;
            { const $832 = $get(st, "rival"), $833 = r; $set($832, $833, $iadd($get($832, $833), roll(gain))); }
          }
        }
      }
      pr = $get(p, "present");
      if ($T(pr)) {
        bonus = (pr.get("bonus", 0) + ($T(pr.get("wrapped")) ? 1 : 0));
        wished = ($eq($get($get(WISHES, $get(w, "wish")), 0), $get(pr, "item")) || (($get(w, "wish") === "music") && ($get(pr, "item") === "mended music box")));
        if ($T(wished)) {
          bonus = (bonus + 2);
        }
        if ($in($get(pr, "item"), ["letter", "baby dinosaur"])) {
          bonus = (bonus + 2);
        }
        a = $b.max(["Affection", "Skill"], $attr(self, "attr"), null);
        {
          const $834 = self.die();
          const $835 = $u($834);
          d = $835[0];
          _ = $835[1];
        }
        mine = $mul((d + bonus), self.attr(a));
        {
          const $836 = self.table(self.PRESENT_TABLE, mine);
          const $837 = $u($836);
          _ = $837[0];
          text = $837[1];
          gain = $837[2];
        }
        L = $iadd(L, $add([""], wrap($fmt("Your present, the %s%s: %d. It %s.", [$get(pr, "item"), ($T(wished) ? " (just what the Master wished for!)" : ""), mine, text]), 62)));
      } else {
        mine = 0;
        gain = "-1d6";
        L = $iadd(L, ["", "You have no present for the Master."]);
      }
      n = ((gain !== "0") ? roll($n.lstrip(gain, "-")) : 0);
      { const $838 = p, $839 = "favor"; $set($838, $839, $iadd($get($838, $839), ($n.startswith(gain, "-") ? -n : n))); }
      best = mine;
      top = "you";
      for (const $840 of MAIDS) {
        r = $840;
        md = $get($get(w, "maids"), r);
        t = $mul((random.randint(1, 6) + 1), $max2($get($get(md, "attrs"), "Skill"), $get($get(md, "attrs"), "Affection")));
        {
          const $841 = self.table(self.PRESENT_TABLE, t);
          const $842 = $u($841);
          _ = $842[0];
          _ = $842[1];
          g = $842[2];
        }
        if (!(g === "0")) {
          k = roll($n.lstrip(g, "-"));
          { const $843 = $get(st, "rival"), $844 = r; $set($843, $844, $iadd($get($843, $844), ($n.startswith(g, "-") ? -k : k))); }
        }
        if ($gt(t, best)) {
          { const $845 = t, $846 = r;
            best = $845;
            top = $846;
          }
        }
      }
      if ((top === "you")) {
        { const $847 = p, $848 = "favor"; $set($847, $848, ($get($847, $848) + 10)); }
        L = $iadd(L, ["Yours is the best present of all. (+10 Favor)"]);
      } else {
        { const $849 = $get(st, "rival"), $850 = top; $set($849, $850, ($get($849, $850) + 10)); }
        L = $iadd(L, [$fmt1("The best present of all is %s's.", $get($get($get(w, "people"), top), "name"))]);
      }
      $set(res, "present", mine);
      v = $get(st, "verdict");
      $set(res, "verdict", v);
      L = $iadd(L, $add([""], wrap(fill($fmt("{dowager} rises. 'I have seen the house. %s. My decision: %s'", [cap($n.join("; ", $or(st.get("verdict_notes", []), () => ["I have seen enough"]))), ((v >= 2) ? "Larkspur Hall stays as it is, with its household. You may all thank the Master." : ((v >= 0) ? "Larkspur stays. On probation. I shall be back." : "Larkspur is to be sold."))]), w), 62)));
      scores = $dict($get(st, "rival"));
      $set(scores, "you", $get(p, "favor"));
      $set(res, "scores", scores);
      $set(res, "top", $b.max(scores, $attr(scores, "get"), null));
      return res;
    },
    ROOT_ENDINGS: ["The Master pays off your family's debts out of the birthday money, and won't hear a word about it.", "The Master says Larkspur is your home, and always will be.", "Your grandmother's grandmother would have been proud.", "You aren't inexperienced any more. Nobody could say so.", "The Master doubles your wages. You'd have stayed anyway. Probably.", "You tear up your report to the organization. Larkspur is on your side now.", "The Master says you're the most loyal maid Larkspur ever had.", "The Master remembers the games you played as children, and laughs.", "Watching the candles, you think: I'm a real maid. At last.", "The Master says the favour's repaid, and then some.", "The Master says family is family, however distant.", "You've learned how to run a household. You think you'll stay.", "You still don't know how you came to be a maid. You're glad you did."],
    rating: function () {
      const self = this;
      let r;
      r = self.results;
      if ($T($get(r, "fired"))) {
        return 1;
      }
      return Math.min(5, (((((1 + ($get(r, "verdict") >= 2)) + $in("phantom_caught", self.flags)) + ($get(r, "cake") >= 21)) + ($get(r, "present") >= 12)) + ($get(r, "top") === "you")));
    },
    show_won: function () {
      const self = this;
      let w, p, r, stars, lines, top;
      w = self.world;
      p = self.p;
      if (!($T($getattr(self, "results", null)))) {
        self.results = self.party_results();
      }
      r = self.results;
      stars = self.rating();
      lines = ["HAPPY BIRTHDAY", ""];
      lines = $iadd(lines, $add(wrap(fill("Five o'clock, in the ballroom. The whole household, the Master in the middle, and {master_age} candles.", w), 62), [""]));
      lines = $iadd(lines, $add($get(r, "lines"), [""]));
      if ($in("phantom_caught", self.flags)) {
        lines = $iadd(lines, wrap(fill("The Phantom of Larkspur, {phantom_full}, serves the punch, and is very sorry.", w), 62));
      } else {
        lines = $iadd(lines, wrap(fill("Nobody ever does find out who the Phantom was. {phantom_full} looks very innocent all evening.", w), 62));
      }
      $n.append(lines, "");
      if ($T($get(r, "fired"))) {
        lines = $iadd(lines, wrap(fill("Everyone is fired. {headmaid} hires you all back the next morning, because who else would do it?", w), 62));
      } else if (($get(r, "top") === "you")) {
        lines = $iadd(lines, wrap($fmt("You have the most Favor of any maid at Larkspur (%d), and the ending scene is yours: tea on the terrace at sunset, just you and the Master. %s", [$get(p, "favor"), $get(self.ROOT_ENDINGS, $get(p, "roots"))]), 62));
      } else {
        top = $get(r, "top");
        lines = $iadd(lines, wrap($fmt("%s has the most Favor (%d to your %d), and the Master's last dance of the evening. You don't mind. Much. There's always next year.", [$get($get($get(w, "people"), top), "name"), $get($get(r, "scores"), top), $get(p, "favor")]), 62));
      }
      lines = $iadd(lines, ["", ("Favor: " + $n.join(", ", (($851) => {
        const $r = [];
        let k, v;
        for (const $852 of $851) {
          const $853 = $u($852);
          k = $853[0];
          v = $853[1];
          $r.push($fmt("%s %d", [((k === "you") ? $get(p, "name") : $get($get($get(w, "people"), k), "name")), v]));
        }
        return $r;
      })($b.sorted($get(r, "scores").items(), ((kv) => -$get(kv, 1)), null)))), "", $fmt1("Rating: %s", $add($mul("*", stars), $mul(".", (5 - stars)))), "", "Press N for a new household."]);
      self.overlay = "won";
      self.overlay_text = $n.join("\n", lines);
      self.sound.tune = "party";
      self.render();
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
      text = fill("DISMISSED\n\nThe Master is not pleased with you, and {headmaid}\nhas your box packed before lunch. You walk\ndown the drive with your uniform in a paper\nbag, and don't look back. Well, once.\n\nThe Master's birthday goes on without you.", w);
      self.overlay_text = (text + "\n\nPress N for a new household.");
      self.sound.play("death");
      self.render();
      return null;
    },
    journal: function () {
      const self = this;
      let w, p, lines, left, cid, taken, evs, errs, e, rank, wrapped, ln, missing, st, i, points;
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
      left = (PARTY - self.turn);
      if ((left > 0)) {
        $n.append(lines, $fmt("The birthday party in %d hours %d minutes (Sunday, 17:00).", [Math.floor(left / 60), $modn(left, 60)]));
      }
      $n.append(lines, "");
      for (const $854 of self.clues) {
        cid = $854;
        $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
      }
      $n.append(lines, "");
      if ($in("phantom_caught", self.flags)) {
        $n.append(lines, fill("The Phantom was {phantom_full}.", w));
      } else if ($T(self.tells)) {
        $n.append(lines, "What the Phantom left behind:");
        for (const $855 of self.tells) {
          i = $855;
          $n.append(lines, ("  - " + $get($get($get(w, "tells"), i), 0)));
        }
        points = $b.sorted((($856) => {
          const $r = [];
          let r;
          for (const $857 of $856) {
            r = $857;
            if (!($T(self.fits(r)))) continue;
            $r.push([self.fits(r), r]);
          }
          return $r;
        })(SUSPECTS), null, true);
        if ($T(points)) {
          $n.append(lines, (("  It points at: " + $n.join(", ", (($858) => {
            const $r = [];
            let n, r;
            for (const $859 of $858) {
              const $860 = $u($859);
              n = $860[0];
              r = $860[1];
              $r.push($fmt("%s (%d)", [$get($get($get(w, "people"), r), "name"), n]));
            }
            return $r;
          })(points))) + ". (Two clues and you can ACCUSE.)"));
        }
      } else {
        $n.append(lines, "No clues to the Phantom yet. Search where it struck.");
      }
      taken = (($861) => {
        const $r = [];
        let t;
        for (const $862 of $861) {
          t = $862;
          if (!(($in(("taken:" + t), self.flags) && !$in(("back:" + t), self.flags)))) continue;
          $r.push(t);
        }
        return $r;
      })(STOLEN);
      if ($T(taken)) {
        $n.append(lines, ("Taken by the Phantom: " + $n.join(", ", taken)));
      }
      $n.append(lines, "");
      if ($in("baked", self.flags)) {
        $n.append(lines, "The birthday cake is baked.");
      } else {
        missing = (($863) => {
          const $r = [];
          let k;
          for (const $864 of $863) {
            k = $864;
            if (!(!($T($get(p, "items").get(k))))) continue;
            $r.push(k);
          }
          return $r;
        })(CAKE_BASE);
        $n.append(lines, $fmt("Cake: practice bonus +%d; %s.", [$get(p, "cake"), ($T(missing) ? ("still need " + $n.join(", ", missing)) : "you have the basics")]));
      }
      if ($T($get(p, "present"))) {
        $n.append(lines, $fmt("Your present: the %s%s.", [$get($get(p, "present"), "item"), ($T($get(p, "present").get("wrapped")) ? ", wrapped" : "")]));
      } else {
        $n.append(lines, "You have no present for the Master yet.");
      }
      evs = (($865) => {
        const $r = [];
        let e;
        for (const $866 of $865) {
          e = $866;
          $r.push($get($get(EVENTS, e), 0));
        }
        return $r;
      })($get(self.st, "events"));
      if ($T(evs)) {
        lines = $iadd(lines, ["", ("Going on: " + $n.join(" ", evs))]);
      }
      errs = [];
      for (const $867 of $get(w, "errands")) {
        e = $867;
        st = self.side.get($get(e, "id"), $d([])).get("state");
        if ((st === "active")) {
          $n.append(errs, $fmt("%s: %s", [$get($get($get(w, "people"), $get(e, "giver")), "name"), fill($get(e, "ask"), w)]));
        }
      }
      if ($T(errs)) {
        lines = $iadd(lines, $add(["", "Promises:"], (($868) => {
          const $r = [];
          let s;
          for (const $869 of $868) {
            s = $869;
            $r.push(("  " + s));
          }
          return $r;
        })(errs)));
      }
      rank = $b.sorted(MAIDS, ((r) => -($get($get(self.st, "rival"), r))), null);
      lines = $iadd(lines, ["", $fmt("Below stairs, they say the Master's favourite this week is %s%s.", [$get($get($get(w, "people"), $get(rank, 0)), "name"), ($gt($get($get(self.st, "rival"), $get(rank, 0)), $get(p, "favor")) ? "" : (($get($get(self.st, "rival"), $get(rank, 0)) > ($get(p, "favor") - 10)) ? ", or maybe you" : "... no, it's you"))])]);
      if ($T($get(p, "trust"))) {
        lines = $iadd(lines, ["", ("Friends: " + $n.join(", ", (($870) => {
          const $r = [];
          let r;
          for (const $871 of $870) {
            r = $871;
            $r.push($get($get($get(w, "people"), r), "name"));
          }
          return $r;
        })($get(p, "trust"))))]);
      }
      wrapped = [];
      for (const $872 of lines) {
        ln = $872;
        wrapped = $iadd(wrapped, $or(wrap(ln, 64), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_rota: function () {
      const self = this;
      let w, lines, cid, name, t0, t1, where, wrapped, ln, who, done;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "rota")) {
        self.close_overlay();
        return null;
      }
      w = self.world;
      lines = [$fmt1("THE ROTA, %s", $n.upper($get(WEEKDAYS, $mod(self.day_no(), 7)))), ""];
      for (const $873 of self.CHORES.items()) {
        const $874 = $u($873);
        cid = $874[0];
        const $875 = $u($874[1]);
        name = $875[0];
        t0 = $875[1];
        t1 = $875[2];
        where = $875[3];
        who = $get(self.st, "chores").get(self.chore_key(cid));
        done = ((who == null) ? "" : ((who === "you") ? "  - done by you" : ((who === "nobody") ? "  - nobody did it" : ("  - done by " + $get($get($get(w, "people"), who), "name")))));
        $n.append(lines, $fmt("%02d:%02d-%02d:%02d  %s%s%s", [Math.floor(t0 / 60), $mod(t0, 60), Math.floor(t1 / 60), $mod(t1, 60), cap(name), ($T(where) ? $fmt1(" (%s)", $get($get(SITES, where), 0)) : ""), done]));
      }
      lines = $iadd(lines, ["", "Cook meals at the kitchen stove (C), and carry them to the Master.", "Clean by sweeping up six piles of dust in the afternoon."]);
      lines = $iadd(lines, ["", "Any key closes."]);
      wrapped = [];
      for (const $876 of lines) {
        ln = $876;
        wrapped = $iadd(wrapped, $or(wrap(ln, 70), () => [""]));
      }
      self.overlay = "rota";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, lines, pid, m, wrapped, ln;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      lines = [$fmt("%s, %d: a %s / %s maid", [$get(p, "name"), $get(p, "age"), $get($get(p, "types"), 0), $get($get(p, "types"), 1)]), "", $n.join("  ", (($877) => {
        const $r = [];
        let a;
        for (const $878 of $877) {
          a = $878;
          $r.push($fmt("%s %d", [a, $get($get(p, "attrs"), a)]));
        }
        return $r;
      })($slice(ATTRS, null, 3))), $n.join("  ", (($879) => {
        const $r = [];
        let a;
        for (const $880 of $879) {
          a = $880;
          $r.push($fmt("%s %d", [a, $get($get(p, "attrs"), a)]));
        }
        return $r;
      })($slice(ATTRS, 3))), "", $fmt("Stress %d / Spirit %d    Favor %d    Pocket money %d", [$get(p, "stress"), self.spirit(), $get(p, "favor"), $get(p, "coins")]), $fmt("Uniform: %s, eyes %s, hair %s", [$n.lower($get(p, "uniform")), $n.lower($get(p, "eyes")), $n.lower($get(p, "hair"))]), ("  " + $n.join(", ", (($881) => {
        const $r = [];
        let k, v;
        for (const $882 of $881) {
          const $883 = $u($882);
          k = $883[0];
          v = $883[1];
          $r.push($fmt("%s %s", [k, v]));
        }
        return $r;
      })($get(p, "dress").items()))), ""];
      lines = $iadd(lines, $add(["Special Qualities:"], (($884) => {
        const $r = [];
        let q, t;
        for (const $885 of $884) {
          const $886 = $u($885);
          q = $886[0];
          t = $886[1];
          $r.push($fmt("  %s: %s", [q, t]));
        }
        return $r;
      })($get(p, "quals"))));
      lines = $iadd(lines, ["", $fmt1("Roots: %s. %s", $get(ROOTS, $get(p, "roots"))), $fmt1("Stress Explosion: %s. %s", $slice($get(EXPLOSIONS, $get(p, "boom")), null, 2))]);
      for (const $887 of $get(p, "powers")) {
        pid = $887;
        $n.append(lines, $fmt1("Maid Power: %s. %s", $get(POWER_NAMES, pid)));
      }
      lines = $iadd(lines, [$fmt1("Maid Weapon: %s", $get(p, "weapon")), ""]);
      m = $get(self.world, "master");
      lines = $iadd(lines, wrap(fill($fmt("The Master: {master_age} on Sunday, %s, %s. Favourite Maid Type: %s.%s", [$get($get(MASTER_TYPES, $get(m, "type")), 2), $n.join(" and ", (($888) => {
        const $r = [];
        let q;
        for (const $889 of $888) {
          q = $889;
          $r.push($n.lower(q));
        }
        return $r;
      })($get(m, "quals"))), $get(m, "favourite"), ($in($get(m, "favourite"), $get(p, "types")) ? " (That's you!)" : "")]), self.world), 66));
      lines = $iadd(lines, ["", "Any key closes."]);
      wrapped = [];
      for (const $890 of lines) {
        ln = $890;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    wait_until: function () {
      const self = this;
      let nxt, items;
      if (!($T(self.ready()))) {
        return null;
      }
      nxt = $b.sorted((($891) => {
        const $r = [];
        let _, t0;
        for (const $892 of $891) {
          const $893 = $u($892);
          _ = $893[0];
          t0 = $893[1];
          _ = $893[2];
          _ = $893[3];
          if (!($gt(t0, self.clock()))) continue;
          $r.push(t0);
        }
        return $r;
      })(self.CHORES.values()), null, null);
      items = [["Wait a quarter of an hour", (() => self.wait_for(15))], ["Wait an hour", (() => self.wait_for(60))]];
      if ($T(nxt)) {
        $n.append(items, [$fmt("Wait until %02d:%02d (the next chore)", [Math.floor($get(nxt, 0) / 60), $mod($get(nxt, 0), 60)]), (() => self.wait_for($sub($get(nxt, 0), self.clock())))]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Wait", items);
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, p, key, text;
      a = self.area;
      p = self.p;
      if ((a.kind === "inside")) {
        self.scene_clue(a);
        if (((a.site === "kitchen") && $T(self.active_event("fire")))) {
          self.say("(Walk into the stove to fight the fire.)", "info");
        }
      }
      if (((a.kind === "dungeon") && $T(a.dark) && !(($T($get(p, "items").get("lantern")) || $T($get(p, "items").get("candle")))))) {
        self.say(fill("It's pitch dark. You can hardly see your hand. ({butler} has a LANTERN.)", self.world), "bad");
      }
      key = $fmt("arrive:%s", [a.key]);
      if ($in(key, self.flags)) {
        return null;
      }
      self.flags.add(key);
      text = $d([["dun", "cellar", 1], "The wine cellar: racks, and dust, and the drip of water somewhere.", ["dun", "cellar", 2], "The old servants' tunnels, older than the house. Somewhere ahead, clanking.", ["dun", "attic", 1], "The attic: trunks, a rocking horse, dust sheets, and a great many bats.", ["dun", "attic", 2], "The tower room. The old Mistress's things, under dust sheets. A window over the whole park.", ["dun", "maze", 1], "The hedge maze. Somewhere in the middle, a honk."]).get(a.key);
      if ($T(text)) {
        self.say(text, "info");
      }
      return null;
    },
    door_of: function (sid) {
      const self = this;
      let city, x, y, link, dx, dy;
      city = self.get_area(["city"]);
      for (const $894 of city.links.items()) {
        const $895 = $u($894);
        const $896 = $u($895[0]);
        x = $896[0];
        y = $896[1];
        link = $895[1];
        if ($eq(link, ["bld", sid])) {
          for (const $897 of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
            const $898 = $u($897);
            dx = $898[0];
            dy = $898[1];
            if (($T(city.inside($add(x, dx), $add(y, dy))) && $in($get($get(city.grid, $add(y, dy)), $add(x, dx)), CITY_GROUND))) {
              return [$add(x, dx), $add(y, dy)];
            }
          }
        }
      }
      return city.start;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Journal", $attr(self, "journal")], ["The rota", $attr(self, "show_rota")], ["Your maid", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Do a chore here", $attr(self, "chore_here")], ["Search here", $attr(self, "search")], ["Spend Favor", $attr(self, "favor_menu")], ["Use something", $attr(self, "use_menu")], ["Wait...", $attr(self, "wait_until")]];
    },
    light_radius: function () {
      const self = this;
      let a, p, ph;
      { const $899 = self.area, $900 = self.p;
        a = $899;
        p = $900;
      }
      if ($T(a.dark)) {
        return ($T($get(p, "items").get("lantern")) ? 6 : ($T($get(p, "items").get("candle")) ? 3 : 1));
      }
      if ((a.kind === "inside")) {
        return null;
      }
      ph = self.phase();
      if ((ph === "day" || ph === "dawn")) {
        return null;
      }
      return ((ph === "dusk") ? 10 : 5);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#f0a0c0" : $get(self.avg, t));
    },
    map_label: function (a, x, y) {
      const self = this;
      return $in([x, y], a.links);
    },
    map_title: function (a) {
      const self = this;
      return "Larkspur Hall   (pink: doors and ways down; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, here, near, left, due, lines, things, cond, pen, e;
      p = self.p;
      a = self.area;
      here = ((a.kind !== "city") ? a.name : district(...self.pos));
      near = (($901) => {
        const $r = [];
        let dx, dy;
        for (const $902 of $901) {
          const $903 = $u($902);
          dx = $903[0];
          dy = $903[1];
          if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
          $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($T(near) && (a.kind === "city"))) {
        here = $iadd(here, (", by " + $get(near, 0)));
      }
      self.shell.set_status(cap(here));
      left = (PARTY - self.turn);
      self.shell.set_clock($fmt("%s   (%s)", [self.date_text(), ((left > 0) ? $fmt("the party in %dh %02dm", [Math.floor(left / 60), $modn(left, 60)]) : "THE PARTY")]));
      due = (($904) => {
        const $r = [];
        let cid, name, t0, t1, _;
        for (const $905 of $904) {
          const $906 = $u($905);
          cid = $906[0];
          const $907 = $u($906[1]);
          name = $907[0];
          t0 = $907[1];
          t1 = $907[2];
          _ = $907[3];
          if (!(((($908) => $le(t0, $908) && $lt($908, t1))(self.clock()) && $T(self.chore_open(cid))))) continue;
          $r.push(name);
        }
        return $r;
      })(self.CHORES.items());
      lines = [$get(p, "name"), $fmt1("%s / %s maid", $b.tuple($get(p, "types"))), ""];
      lines = $iadd(lines, (() => {
        const $r = [];
        let i;
        for (let $910 = 0, $910e = 3; $910 < $910e; $910 += 1) {
          i = $910;
          $r.push($fmt("%-9s %d   %-8s %d", [$get(ATTRS, i), $get($get(p, "attrs"), $get(ATTRS, i)), $get(ATTRS, (i + 3)), $get($get(p, "attrs"), $get(ATTRS, (i + 3)))]));
        }
        return $r;
      })());
      lines = $iadd(lines, ["", $fmt("Stress %d / %d", [$get(p, "stress"), self.spirit()]), $fmt1("Favor  %d", $get(p, "favor")), $fmt1("Pocket money %d", $get(p, "coins")), ""]);
      if ($T(due)) {
        lines = $iadd(lines, $add($add(["Now:"], (($911) => {
          const $r = [];
          let d;
          for (const $912 of $911) {
            d = $912;
            $r.push(("  " + cap(d)));
          }
          return $r;
        })(due)), [""]));
      }
      things = (($913) => {
        const $r = [];
        let n, v;
        for (const $914 of $913) {
          const $915 = $u($914);
          n = $915[0];
          v = $915[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
        return $r;
      })($b.sorted($get(p, "items").items(), null, null));
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($916) => {
          const $r = [];
          let t;
          for (const $917 of $916) {
            t = $917;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      if ($T($get(self.st, "hens"))) {
        $n.append(lines, $fmt("  %d hen%s", [$get(self.st, "hens"), (($get(self.st, "hens") > 1) ? "s" : "")]));
      }
      if ($T($get(p, "companion"))) {
        lines = $iadd(lines, ["", "With you: the Master"]);
      }
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "exploding"))) {
        $n.append(cond, $fmt1("STRESS EXPLOSION: %s", $n.upper($get(p, "exploding"))));
      }
      pen = self.penalty();
      if ($T(pen)) {
        $n.append(cond, $fmt("UNIFORM -%d (%s)", [pen, $n.join(", ", (($918) => {
          const $r = [];
          let k, v;
          for (const $919 of $918) {
            const $920 = $u($919);
            k = $920[0];
            v = $920[1];
            if (!((v !== "ok"))) continue;
            $r.push(k);
          }
          return $r;
        })($get(p, "dress").items()))]));
      }
      if ($T($get(p, "boost"))) {
        $n.append(cond, "TRYING HARDER (+1)");
      }
      for (const $921 of $get(self.st, "events")) {
        e = $921;
        $n.append(cond, $n.rstrip($n.upper($get($get(EVENTS, e), 0)), "!"));
      }
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = ($in("won", self.flags) ? "party" : $get(TUNE_OF, a.kind));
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
      self.open_menu("Leave Larkspur and start again?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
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
