// Written by tools/port_penultimate.py from the Python game Penultimate: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $bits, $caught, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $stop, $sub, $u } from "../grognard/py.js";
export const modules = {
penultimate($req, $M) {
  let math, random, re, time, namedtuple, deque, ANDROID, Gamepad, Sound, TILE_PNG, load_saved, pack_bits, unpack_bits, write_saved, WALKABLE, OPAQUE, LAND, WATER, DUNGEON_FLOOR, THEMED, HAZARDS, SPRITES, SITE_COLORS, DIRS, MAX_ZOOM, LIGHT_RADIUS, DAY, Weapon, Armour, WEAPONS, SHOP_WEAPONS, ARMOURS, SHOP_ARMOURS, Monster, MONSTERS, BOSS_TYPES, BOSS_TITLES, BOSS_NAMES, START_PLAYER, CLASSES, Spell, SPELLS, SHOP_SPELLS, DONUT_TIER, DONUT_FOOD, PUCK_DMG, PUCK_RANGE, BOLT_RANGE, BOLT_DMG, max_mp, MAX_LEVEL, BEAVER_HP, BEAVER_BITE, xp_needed, REALMS, TOWN_PRE, TOWN_SUF, DUNGEON_NAMES, ARTIFACTS, FIRST_NAMES, GREETINGS, HEALTH, BYES, JOBS, TIPS, BEAVER_LINES, JOKES, cap, compass, where, WORLD_W, WORLD_H, smooth_noise, fractal, terrain_at, flood, generate_world, try_world, place_inukshuks, build_world, SIDE_ITEMS, DELIVERIES, GOOSE_NAMES, ERRAND_WORDS, plural, make_side_quests, errand_text, BBM, HONOURS, TOWN_AFTER, CLIFFHANGERS, Area, Mob, make_monster, BOSS_HP, make_boss, person, town_rumours, townsfolk, blank, frame, fill, SHOP_KINDS, SHOP_TITLES, make_town, shopkeeper, make_castle, make_dungeon_level, furnish, dungeon_monster, RATE, MUSIC_VOLUME, MUSIC, NOTE_STEPS, note_number, freq_of, chord_note, synth_note, synth_drum, render_tune, SoundMaker, PAD_BUTTONS, PAD_STICK, PAD_HAT, PAD_DEADZONE, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MONO, LOG_TAGS, UI, PT, TEXT_SIZES, S, font_px, F, wrap, MOVE_KEYS, PAGED, HELP, Key, Tap, Game, reach;
  math = $req("math");
  random = $req("random");
  re = $req("re");
  time = $req("time");
  $M.math = math;
  $M.random = random;
  $M.re = re;
  $M.time = time;
  namedtuple = $req("collections").namedtuple;
  deque = $req("collections").deque;
  $M.namedtuple = namedtuple;
  $M.deque = deque;
  ANDROID = $req("shell").ANDROID;
  Gamepad = $req("shell").Gamepad;
  Sound = $req("shell").Sound;
  TILE_PNG = $req("shell").TILE_PNG;
  load_saved = $req("shell").load_saved;
  pack_bits = $req("shell").pack_bits;
  unpack_bits = $req("shell").unpack_bits;
  write_saved = $req("shell").write_saved;
  $M.ANDROID = ANDROID;
  $M.Gamepad = Gamepad;
  $M.Sound = Sound;
  $M.TILE_PNG = TILE_PNG;
  $M.load_saved = load_saved;
  $M.pack_bits = pack_bits;
  $M.unpack_bits = unpack_bits;
  $M.write_saved = write_saved;
  WALKABLE = new $S(["grass", "forest", "hills", "swamp", "sand", "town", "castle", "dungeon", "lair", "stone", "cobble", "wood", "carpet", "throne", "door", "dfloor", "stairs_up", "stairs_down", "chest", "inukshuk", "slick", "pool", "lava"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["world", new $S(["forest", "mountain"]), "town", new $S(["brick", "door"]), "castle", new $S(["brick", "door"]), "dungeon", new $S(["dwall", "torch"])]);
  $M.OPAQUE = OPAQUE;
  LAND = new $S(["grass", "forest", "hills", "swamp", "sand"]);
  $M.LAND = LAND;
  WATER = new $S(["deep", "water"]);
  $M.WATER = WATER;
  DUNGEON_FLOOR = new $S(["dfloor", "stairs_up", "stairs_down", "slick", "pool"]);
  $M.DUNGEON_FLOOR = DUNGEON_FLOOR;
  THEMED = ["dwall", "dfloor", "chest", "stairs_up", "stairs_down"];
  $M.THEMED = THEMED;
  HAZARDS = $d(["ice", "slick", "mine", "pool", "lava", "lava", "lair", "lava"]);
  $M.HAZARDS = HAZARDS;
  SPRITES = new $S(["avatar", "lord", "guard", "man", "woman", "merchant", "jester", "rat", "bat", "snake", "slime", "wolf", "goblin", "orc", "skeleton", "spider", "troll", "ghost", "daemon", "dragon", "serpent", "moosedain", "witch", "beaver", "wizard", "canoe", "goose", "hit", "bolt", "puck", "frost", "key", "trap", "donut", "zap"]);
  $M.SPRITES = SPRITES;
  SITE_COLORS = $d(["town", "#ff5040", "castle", "#ffffff", "dungeon", "#ffa020", "lair", "#d040ff"]);
  $M.SITE_COLORS = SITE_COLORS;
  DIRS = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  $M.DIRS = DIRS;
  MAX_ZOOM = 6;
  $M.MAX_ZOOM = MAX_ZOOM;
  LIGHT_RADIUS = 6;
  $M.LIGHT_RADIUS = LIGHT_RADIUS;
  DAY = 240;
  $M.DAY = DAY;
  Weapon = namedtuple("Weapon", "dmg price");
  $M.Weapon = Weapon;
  Armour = namedtuple("Armour", "ac price");
  $M.Armour = Armour;
  WEAPONS = $d(["Fists", Weapon([1, 2], 0), "Dagger", Weapon([1, 4], 10), "Club", Weapon([2, 5], 30), "Mace", Weapon([2, 7], 70), "Axe", Weapon([3, 8], 140), "Sword", Weapon([3, 10], 260), "Hockey Stick", Weapon([4, 12], 420), "Great Sword", Weapon([5, 14], 700), "Maple Blade", Weapon([8, 20], 2000)]);
  $M.WEAPONS = WEAPONS;
  SHOP_WEAPONS = ["Dagger", "Club", "Mace", "Axe", "Sword", "Hockey Stick", "Great Sword"];
  $M.SHOP_WEAPONS = SHOP_WEAPONS;
  ARMOURS = $d(["Clothes", Armour(0, 0), "Parka", Armour(1, 15), "Leather", Armour(2, 40), "Chain Mail", Armour(4, 150), "Plate Mail", Armour(6, 420), "Mithril", Armour(8, 950)]);
  $M.ARMOURS = ARMOURS;
  SHOP_ARMOURS = ["Parka", "Leather", "Chain Mail", "Plate Mail", "Mithril"];
  $M.SHOP_ARMOURS = SHOP_ARMOURS;
  Monster = namedtuple("Monster", "name tile tier hp dmg defense xp habitat traits");
  $M.Monster = Monster;
  MONSTERS = $d(["rat", Monster("giant rat", "rat", 1, 4, [1, 3], 0, 3, "both", ""), "bat", Monster("giant bat", "bat", 1, 5, [1, 3], 1, 4, "dungeon", "erratic"), "snake", Monster("snake", "snake", 1, 7, [1, 4], 0, 6, "world", "poison"), "slime", Monster("slime", "slime", 1, 10, [1, 4], 0, 6, "dungeon", "slow"), "goblin", Monster("goblin", "goblin", 1, 9, [2, 5], 1, 9, "both", ""), "wolf", Monster("wolf", "wolf", 2, 13, [2, 6], 1, 12, "world", ""), "orc", Monster("orc", "orc", 2, 16, [2, 7], 2, 16, "both", ""), "spider", Monster("giant spider", "spider", 3, 15, [2, 6], 2, 18, "both", "poison"), "skeleton", Monster("skeleton", "skeleton", 3, 20, [3, 8], 3, 22, "dungeon", ""), "serpent", Monster("sea serpent", "serpent", 3, 28, [3, 10], 2, 30, "water", ""), "troll", Monster("troll", "troll", 4, 34, [4, 10], 3, 40, "both", ""), "ghost", Monster("ghost", "ghost", 4, 24, [3, 9], 5, 45, "dungeon", ""), "daemon", Monster("daemon", "daemon", 5, 45, [5, 13], 5, 80, "both", "ranged"), "dragon", Monster("dragon", "dragon", 6, 80, [7, 18], 6, 180, "both", "ranged"), "witch", Monster("wood witch", "witch", 3, 18, [2, 6], 2, 35, "forest", "curse"), "moosedain", Monster("Moosedain", "moosedain", 8, 260, [10, 22], 7, 1000, "none", "ranged")]);
  $M.MONSTERS = MONSTERS;
  BOSS_TYPES = [["orc", "goblin"], ["spider", "skeleton"], ["troll", "ghost"], ["daemon", "dragon"]];
  $M.BOSS_TYPES = BOSS_TYPES;
  BOSS_TITLES = $d(["orc", "the Orc Warlord", "goblin", "the Goblin King", "spider", "the Spider Queen", "skeleton", "the Bone Lord", "troll", "the Troll Chieftain", "ghost", "the Wailing Wraith", "daemon", "the Pit Fiend", "dragon", "the Elder Wyrm"]);
  $M.BOSS_TITLES = BOSS_TITLES;
  BOSS_NAMES = ["Grubnak", "Skarr", "Vorgath", "Ulmog", "Krell", "Mortis", "Zhaal", "Brakka", "Thessaly", "Grimbold", "Nox", "Ragnor", "Sludge", "Fenwick"];
  $M.BOSS_NAMES = BOSS_NAMES;
  START_PLAYER = $d(["name", "Avatar", "class", "Fighter", "level", 1, "hp", 30, "maxhp", 30, "str", 10, "dex", 10, "int", 8, "mp", 6, "xp", 0, "gold", 60, "food", 250, "potions", 2, "weapon", "Dagger", "armor", "Clothes", "poison", false, "beaver", false, "spells", [], "canoe", false, "sling", false, "pucks", 0, "light", 0]);
  $M.START_PLAYER = START_PLAYER;
  CLASSES = $d(["Fighter", $d(["hp", 36, "str", 13, "dex", 9, "int", 6, "weapon", "Club", "armor", "Parka", "spells", [], "sling", false, "pucks", 0, "gain", $d(["hp", [10, 14], "str", 2, "dex", 1, "int", 0]), "desc", "Tough and strong. Starts with a club and a parka."]), "Mage", $d(["hp", 24, "str", 8, "dex", 10, "int", 15, "weapon", "Dagger", "armor", "Clothes", "spells", ["Frost Bolt", "Heal"], "sling", false, "pucks", 0, "gain", $d(["hp", [6, 9], "str", 0, "dex", 1, "int", 2]), "desc", "Frail, but knows the Frost Bolt and Heal spells, and has the most magic."]), "Ranger", $d(["hp", 30, "str", 10, "dex", 13, "int", 9, "weapon", "Dagger", "armor", "Leather", "spells", [], "sling", true, "pucks", 25, "gain", $d(["hp", [8, 11], "str", 1, "dex", 2, "int", 1]), "desc", "Quick and sure-eyed. Starts with a hockey puck sling and leather armour."])]);
  $M.CLASSES = CLASSES;
  Spell = namedtuple("Spell", "mp price aimed desc");
  $M.Spell = Spell;
  SPELLS = $d(["Heal", Spell(4, 60, false, "heals 8 + Int hit points"), "Cure", Spell(2, 40, false, "cures poison"), "Light", Spell(3, 50, false, "lights the dark for 150 turns"), "Frost Bolt", Spell(6, 120, true, "an icy bolt: 3-8 + Int/3 damage"), "Sorry", Spell(4, 100, false, "an apology so heartfelt that nearby monsters flee"), "Portage", Spell(12, 300, false, "carries thee home to Castle Canadian"), "Donutify", Spell(5, 150, true, "turns a lesser creature into a giant donut")]);
  $M.SPELLS = SPELLS;
  SHOP_SPELLS = ["Heal", "Cure", "Light", "Frost Bolt", "Sorry", "Portage"];
  $M.SHOP_SPELLS = SHOP_SPELLS;
  DONUT_TIER = 3;
  $M.DONUT_TIER = DONUT_TIER;
  DONUT_FOOD = 50;
  $M.DONUT_FOOD = DONUT_FOOD;
  PUCK_DMG = [2, 6];
  $M.PUCK_DMG = PUCK_DMG;
  PUCK_RANGE = 6;
  $M.PUCK_RANGE = PUCK_RANGE;
  BOLT_RANGE = 7;
  $M.BOLT_RANGE = BOLT_RANGE;
  BOLT_DMG = [3, 8];
  $M.BOLT_DMG = BOLT_DMG;
  max_mp = (p) => {
    return (Math.floor((Math.max(0, ($get(p, "int") - 6)) * 3) / 2) + $mul(2, $get(p, "level")));
  };
  $M.max_mp = max_mp;
  MAX_LEVEL = 10;
  $M.MAX_LEVEL = MAX_LEVEL;
  BEAVER_HP = 12;
  $M.BEAVER_HP = BEAVER_HP;
  BEAVER_BITE = [1, 3];
  $M.BEAVER_BITE = BEAVER_BITE;
  xp_needed = (level) => {
    return $mul($mul(30, level), (level + 1));
  };
  $M.xp_needed = xp_needed;
  REALMS = ["Tundria", "Borealia", "Mapleland", "Frostmarch", "Loonshire"];
  $M.REALMS = REALMS;
  TOWN_PRE = ["Tor", "Van", "Mon", "Win", "Sas", "Hal", "Kel", "Yel", "Nan", "Ot", "Reg", "Mus", "Thun", "Sud", "Bran", "Kam", "Lun", "Wha"];
  $M.TOWN_PRE = TOWN_PRE;
  TOWN_SUF = ["onto", "couver", "treal", "nipeg", "katoon", "ifax", "owna", "lowknife", "aimo", "tawa", "ina", "koka", "bury", "don", "loops", "dale", "horse"];
  $M.TOWN_SUF = TOWN_SUF;
  DUNGEON_NAMES = ["the Caves of Despyse", "the Dungeon of Deceat", "the Shamebles", "the Wrongway Mines", "Covetous Hollow", "the Pit of Dastard", "the Hythmoose Deeps", "the Sorry Pits", "the Frostmaw", "the Toque Barrows", "Goose Hollow", "the Loon Grotto"];
  $M.DUNGEON_NAMES = DUNGEON_NAMES;
  ARTIFACTS = ["the Golden Toque", "the Stanley Chalice", "the Great Syrup Reserve", "the Loonie of Destiny", "the Orb of Poutine", "the Beaver Crown", "the Antler of Wisdom", "the Timbit of Eternity", "the Mountie's Lost Badge", "the Paddle of the Ages"];
  $M.ARTIFACTS = ARTIFACTS;
  FIRST_NAMES = ["Gord", "Bob", "Doug", "Wayne", "Darryl", "Brent", "Tim", "Shirley", "Marie", "Joelle", "Pierre", "Sven", "Agnes", "Leslie", "Rory", "Kate", "Rick", "Gwen", "Moira", "Johnny", "Stevie", "Margaret", "Mabel", "Hector", "Yvette", "Fern", "Duncan", "Elsie", "Lorne", "Nell"];
  $M.FIRST_NAMES = FIRST_NAMES;
  GREETINGS = ["Hello there.", "Good day, eh!", "Oh! Sorry, didn't see thee there.", "Well met, traveller.", "Cold one today, eh?"];
  $M.GREETINGS = GREETINGS;
  HEALTH = ["I'm well, thanks for asking.", "Cold feet, but otherwise fine.", "Never better, eh!", "A touch of frostbite. Nothing serious."];
  $M.HEALTH = HEALTH;
  BYES = ["Take care, eh!", "Farewell.", "Mind the geese.", "Safe travels!"];
  $M.BYES = BYES;
  JOBS = [["farmer", "weather", "I grow wheat and worry about the WEATHER.", "Cold, mostly. It's always cold, eh?"], ["maple tapper", "syrup", "I tap the maple trees for their SYRUP.", "The finest syrup in the land was in the royal reserve, until Moosedain's minions carried it off."], ["fisher", "serpents", "I fish the lakes. Mind the SERPENTS out on the water.", "Sea serpents lurk in the deep water. They can't follow thee ashore, but they'll bite if thou walkest the beach."], ["hockey player", "hockey", "I play HOCKEY, of course.", "A good hockey stick makes a fine weapon. Some smithies sell them."], ["woodcutter", "forests", "I fell trees in the deep FORESTS.", "Forests block the view. Climb out of them to see what's about."], ["retired adventurer", "dungeons", "I once delved the DUNGEONS. My knees say no more.", "%D"], ["beaver trapper", "beavers", "I trap BEAVERS. Well, I try.", "They're cleverer than they look. They built a dam across my front door last week."], ["poet", "snow", "I write poems about SNOW. There are many words for it.", "Flurry. Drift. Slush. Sleet. Powder. That's my whole poem."], ["baker", "timbits", "I bake TIMBITS... er, doughnut holes.", "Every hero needs FOOD. Taverns sell rations, and thou'lt starve without them."], ["goose herder", "geese", "I herd the GEESE. Nobody herds geese, really. They herd you.", "Never turn thy back on a goose, traveller."], ["mapmaker", "map", "I make MAPs.", "Press M to see the map of all the lands thou hast seen."], ["pilgrim", "lord", "I'm on my way to see LORD Canadian.", "Lord Canadian raises the level of heroes who have earned it. Visit him often!"]];
  $M.JOBS = JOBS;
  TIPS = ["Monsters grow fiercer the farther thou strayest from the castle.", "Swamp vapours are poisonous. A healer can cure thee, or a potion.", "Only the Maple Blade can harm Moosedain, or so the bards sing.", "A night at the inn heals all wounds.", "Drink a healing potion when thou art hurt: press P.", "Lord Canadian raises thy level when thou hast gained the experience.", "Treasure chests lie deep in the dungeons.", "Townsfolk often need HELP with errands, and pay for it. Ask around!", "Mages in the towns sell spellbooks. Press C to cast what thou knowest.", "Outfitters sell canoes: carry one, and thou canst paddle the lakes and seas. Press F to fire a hockey puck sling, if thou hast one.", "The nights are dark and dangerous. Shops close at night, but inns and taverns stay open.", "Beware the wood witches of the deep forests: they turn travellers into beavers! Only Lord Canadian can undo their magic."];
  $M.TIPS = TIPS;
  BEAVER_LINES = ["What a cute beaver!", "Aww, look at its little teeth!", "Shoo! Don't thou chew on my porch!", "Here, beaver beaver beaver...", "That beaver is staring at me like it wants to say something.", "A beaver, in town? That's very %s of it.", "Someone should take that beaver to Lord Canadian. He loves animals.", "Oh! Does it want a stick? I think it wants a stick."];
  $M.BEAVER_LINES = BEAVER_LINES;
  JOKES = ["Why did the moose cross the road? To apologise to the other side!", "What is a moose's favourite music? Moose-ic! ...Moosedain never laughs at that one.", "How many Tundrians does it take to change a candle? Ten. One to change it, nine to say sorry for the dark.", "Why are geese so rude? Nobody ever apologised to them first."];
  $M.JOKES = JOKES;
  cap = (s) => {
    return $add($n.upper($slice(s, null, 1)), $slice(s, 1));
  };
  $M.cap = cap;
  compass = (dx, dy) => {
    let ang;
    ang = $modn(math.degrees(math.atan2(-dy, dx)), 360);
    return $get(["east", "north-east", "north", "north-west", "west", "south-west", "south", "south-east"], $modn(Math.trunc(Math.floor((ang + 22.5) / 45)), 8));
  };
  $M.compass = compass;
  where = (frm, to) => {
    let dx, dy, lg;
    { const $1 = $sub($get(to, 0), $get(frm, 0)), $2 = $sub($get(to, 1), $get(frm, 1));
      dx = $1;
      dy = $2;
    }
    if ((($b.abs(dx) + $b.abs(dy)) <= 3)) {
      return "close by";
    }
    lg = Math.max(1, $b.round((math.hypot(dx, dy) / 3)));
    return $fmt("about %d league%s to the %s", [lg, ((lg > 1) ? "s" : ""), compass(dx, dy)]);
  };
  $M.where = where;
  {
    const $3 = 64;
    WORLD_W = $3;
    WORLD_H = $3;
  }
  $M.WORLD_W = WORLD_W;
  $M.WORLD_H = WORLD_H;
  smooth_noise = (rng, w, h, cell) => {
    let gw, gh, pts, out, y, gy, y0, ty, row, x, gx, x0, tx, a, b;
    { const $4 = (Math.floor(w / cell) + 2), $5 = (Math.floor(h / cell) + 2);
      gw = $4;
      gh = $5;
    }
    pts = (() => {
      const $r = [];
      let _;
      for (let $7 = 0, $7e = gh; $7 < $7e; $7 += 1) {
        _ = $7;
        $r.push((() => {
          const $r = [];
          let _;
          for (let $9 = 0, $9e = gw; $9 < $9e; $9 += 1) {
            _ = $9;
            $r.push(rng.random());
          }
          return $r;
        })());
      }
      return $r;
    })();
    out = [];
    for (let $10 = 0, $10e = h; $10 < $10e; $10 += 1) {
      y = $10;
      gy = (y / cell);
      y0 = Math.trunc(gy);
      ty = (gy - y0);
      ty = ((ty * ty) * (3 - (2 * ty)));
      row = [];
      for (let $11 = 0, $11e = w; $11 < $11e; $11 += 1) {
        x = $11;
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
    layers = (($12) => {
      const $r = [];
      let c, wt;
      for (const $13 of $12) {
        const $14 = $u($13);
        c = $14[0];
        wt = $14[1];
        $r.push([smooth_noise(rng, w, h, c), wt]);
      }
      return $r;
    })([[16, 0.5], [8, 0.3], [4, 0.2]]);
    return (() => {
      const $r = [];
      let y;
      for (let $16 = 0, $16e = h; $16 < $16e; $16 += 1) {
        y = $16;
        $r.push((() => {
          const $r = [];
          let x;
          for (let $18 = 0, $18e = w; $18 < $18e; $18 += 1) {
            x = $18;
            $r.push($b.sum((($19) => {
              const $r = [];
              let l, wt;
              for (const $20 of $19) {
                const $21 = $u($20);
                l = $21[0];
                wt = $21[1];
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
  terrain_at = (e, m) => {
    if ((e < 0.3)) {
      return "deep";
    }
    if ((e < 0.36)) {
      return "water";
    }
    if ((e < 0.39)) {
      return "sand";
    }
    if ((e > 0.68)) {
      return "mountain";
    }
    if ((e > 0.61)) {
      return "hills";
    }
    if ((m > 0.56)) {
      return "forest";
    }
    if (((m < 0.4) && (e < 0.5))) {
      return "swamp";
    }
    return "grass";
  };
  $M.terrain_at = terrain_at;
  flood = (grid, start, passable) => {
    let dist, q, x, y, dx, dy, n;
    dist = $d([start, 0]);
    q = deque([start]);
    while ($T(q)) {
      {
        const $22 = q.popleft();
        const $23 = $u($22);
        x = $23[0];
        y = $23[1];
      }
      for (const $24 of DIRS) {
        const $25 = $u($24);
        dx = $25[0];
        dy = $25[1];
        n = [$add(x, dx), $add(y, dy)];
        if ((!$in(n, dist) && (($26) => (0 <= $26) && ($26 < WORLD_W))($get(n, 0)) && (($27) => (0 <= $27) && ($27 < WORLD_H))($get(n, 1)) && $in($get($get(grid, $get(n, 1)), $get(n, 0)), passable))) {
          $set(dist, n, ($get(dist, [x, y]) + 1));
          $n.append(q, n);
        }
      }
    }
    return dist;
  };
  $M.flood = flood;
  generate_world = (seed) => {
    let attempt, world;
    for (let $28 = 0, $28e = 100; $28 < $28e; $28 += 1) {
      attempt = $28;
      world = try_world(seed, attempt);
      if ($T(world)) {
        return world;
      }
    }
    throw $err("RuntimeError", "could not generate a world");
  };
  $M.generate_world = generate_world;
  try_world = (seed, attempt) => {
    let rng, elev, moist, grid, y, seen, best, cx, cy, inner, castle, dist, land, taken, pick, towns, far, lair, dungeons, realm, town_names, dnames, artifacts, boss_names, sites, world, i, x, tiers, quest_of, row, d, q, nx, ny, e, kind, comp;
    rng = random.Random($fmt("%s:world:%d", [seed, attempt]));
    elev = fractal(rng, WORLD_W, WORLD_H);
    moist = fractal(rng, WORLD_W, WORLD_H);
    grid = [];
    for (let $29 = 0, $29e = WORLD_H; $29 < $29e; $29 += 1) {
      y = $29;
      row = [];
      for (let $30 = 0, $30e = WORLD_W; $30 < $30e; $30 += 1) {
        x = $30;
        { const $31 = (($mul(2, x) / (WORLD_W - 1)) - 1), $32 = (($mul(2, y) / (WORLD_H - 1)) - 1);
          nx = $31;
          ny = $32;
        }
        e = (($get($get(elev, y), x) + 0.14) - (0.5 * ((nx * nx) + (ny * ny))));
        $n.append(row, terrain_at(e, $get($get(moist, y), x)));
      }
      $n.append(grid, row);
    }
    { const $33 = new $S(), $34 = new $S();
      seen = $33;
      best = $34;
    }
    for (let $35 = 0, $35e = WORLD_H; $35 < $35e; $35 += 1) {
      y = $35;
      for (let $36 = 0, $36e = WORLD_W; $36 < $36e; $36 += 1) {
        x = $36;
        if (($in($get($get(grid, y), x), LAND) && !$in([x, y], seen))) {
          comp = new $S(flood(grid, [x, y], LAND));
          seen = $bits("|=", seen, comp);
          if (($b.len(comp) > $b.len(best))) {
            best = comp;
          }
        }
      }
    }
    if (($b.len(best) < 1100)) {
      return null;
    }
    cx = ($b.sum((($37) => {
      const $r = [];
      let p;
      for (const $38 of $37) {
        p = $38;
        $r.push($get(p, 0));
      }
      return $r;
    })(best)) / $b.len(best));
    cy = ($b.sum((($39) => {
      const $r = [];
      let p;
      for (const $40 of $39) {
        p = $40;
        $r.push($get(p, 1));
      }
      return $r;
    })(best)) / $b.len(best));
    inner = (($41) => {
      const $r = [];
      let p;
      for (const $42 of $41) {
        p = $42;
        if (!((($43) => {
          let dx, dy;
          for (const $44 of $43) {
            const $45 = $u($44);
            dx = $45[0];
            dy = $45[1];
            if (!($in([$add($get(p, 0), dx), $add($get(p, 1), dy)], best))) return false;
          }
          return true;
        })(DIRS))) continue;
        $r.push(p);
      }
      return $r;
    })(best);
    castle = $b.min(inner, ((p) => (Math.pow(($get(p, 0) - cx), 2) + Math.pow(($get(p, 1) - cy), 2))), null);
    dist = flood(grid, castle, LAND);
    land = $b.sorted(best, null, null);
    rng.shuffle(land);
    taken = [castle];
    pick = (n, spacing, pool) => {
      let out, p;
      out = [];
      for (const $46 of pool) {
        p = $46;
        if ((($47) => {
          let q;
          for (const $48 of $47) {
            q = $48;
            if (!((($b.abs($sub($get(p, 0), $get(q, 0))) + $b.abs($sub($get(p, 1), $get(q, 1)))) >= spacing))) return false;
          }
          return true;
        })($add(taken, out))) {
          $n.append(out, p);
          if (($b.len(out) === n)) {
            break;
          }
        }
      }
      $n.extend(taken, out);
      return out;
    };
    towns = pick(5, 11, land);
    far = $b.sorted(land, ((p) => -(dist.get(p, 0))), null);
    lair = pick(1, 9, $slice(far, null, Math.floor($b.len(far) / 8)));
    dungeons = pick(5, 9, land);
    if ((($b.len(towns) < 5) || ($b.len(dungeons) < 5) || !$T(lair))) {
      return null;
    }
    $n.sort(dungeons, ((p) => dist.get(p, 0)), null);
    realm = rng.choice(REALMS);
    town_names = new $S();
    while (($b.len(town_names) < 5)) {
      town_names.add($add(rng.choice(TOWN_PRE), rng.choice(TOWN_SUF)));
    }
    town_names = $b.sorted(town_names, null, null);
    rng.shuffle(town_names);
    dnames = rng.sample(DUNGEON_NAMES, 5);
    artifacts = rng.sample(ARTIFACTS, 4);
    boss_names = rng.sample(BOSS_NAMES, 4);
    $set($get(grid, $get(castle, 1)), $get(castle, 0), "castle");
    sites = $d([castle, ["castle", 0]]);
    world = $d(["seed", seed, "realm", realm, "grid", grid, "castle", castle, "towns", [], "dungeons", [], "quests", [], "sites", sites]);
    { let $49n = 0; for (const $49 of towns) {
      i = $49n++;
      const $50 = $u($49);
      x = $50[0];
      y = $50[1];
      $set($get(grid, y), x, "town");
      $set(sites, [x, y], ["town", i]);
      $n.append($get(world, "towns"), $d(["name", $get(town_names, i), "x", x, "y", y]));
    } }
    tiers = [1, 2, 2, 3, 4];
    quest_of = $d([0, 0, 1, 1, 3, 2, 4, 3]);
    { let $51n = 0; for (const $51 of dungeons) {
      i = $51n++;
      const $52 = $u($51);
      x = $52[0];
      y = $52[1];
      $set($get(grid, y), x, "dungeon");
      $set(sites, [x, y], ["dungeon", i]);
      d = $d(["name", $get(dnames, i), "x", x, "y", y, "tier", $get(tiers, i), "levels", $get([2, 3, 3, 3, 4], i), "quest", quest_of.get(i), "lair", false, "boss", null, "boss_type", null, "artifact", null]);
      q = $get(d, "quest");
      if ((q != null)) {
        kind = rng.choice($get(BOSS_TYPES, q));
        $set(d, "boss_type", kind);
        $set(d, "boss", $fmt("%s %s", [$get(boss_names, q), $get(BOSS_TITLES, kind)]));
        $set(d, "artifact", $get(artifacts, q));
        $n.append($get(world, "quests"), i);
      }
      $n.append($get(world, "dungeons"), d);
    } }
    {
      const $53 = $get(lair, 0);
      const $54 = $u($53);
      x = $54[0];
      y = $54[1];
    }
    $set($get(grid, y), x, "lair");
    $set(sites, [x, y], ["dungeon", 5]);
    $n.append($get(world, "dungeons"), $d(["name", "Moosedain's Lair", "x", x, "y", y, "tier", 5, "levels", 4, "quest", null, "lair", true, "boss", "Moosedain the Wicked", "boss_type", "moosedain", "artifact", null]));
    return world;
  };
  $M.try_world = try_world;
  place_inukshuks = (world) => {
    let grid, rng, seen, spots, y, x, near, q, sea, comp, dx, dy, n;
    grid = $get(world, "grid");
    rng = random.Random($fmt1("%s:islands", $get(world, "seed")));
    seen = new $S(flood(grid, $get(world, "castle"), $bits("|", LAND, new $S(["town", "castle", "dungeon", "lair"]))));
    spots = [];
    for (let $55 = 0, $55e = WORLD_H; $55 < $55e; $55 += 1) {
      y = $55;
      for (let $56 = 0, $56e = WORLD_W; $56 < $56e; $56 += 1) {
        x = $56;
        if ((!$in($get($get(grid, y), x), LAND) || $in([x, y], seen))) {
          continue;
        }
        comp = $b.sorted(flood(grid, [x, y], LAND), null, null);
        seen.update(comp);
        if ((($57) => {
          let cx, cy, dx, dy;
          for (const $58 of $57) {
            const $59 = $u($58);
            cx = $59[0];
            cy = $59[1];
            for (const $60 of DIRS) {
              const $61 = $u($60);
              dx = $61[0];
              dy = $61[1];
              if (((($62) => (0 <= $62) && ($62 < WORLD_W))($add(cx, dx)) && (($63) => (0 <= $63) && ($63 < WORLD_H))($add(cy, dy)) && $in($get($get(grid, $add(cy, dy)), $add(cx, dx)), WATER))) return true;
            }
          }
          return false;
        })(comp)) {
          $n.append(spots, rng.choice(comp));
        }
      }
    }
    rng.shuffle(spots);
    spots = $slice(spots, null, 5);
    if (($b.len(spots) < 3)) {
      near = (() => {
        const $r = new $D();
        let y, x;
        for (let $65 = 0, $65e = WORLD_H; $65 < $65e; $65 += 1) {
          y = $65;
          for (let $66 = 0, $66e = WORLD_W; $66 < $66e; $66 += 1) {
            x = $66;
            if (!(!$in($get($get(grid, y), x), WATER))) continue;
            $r.set([x, y], 0);
          }
        }
        return $r;
      })();
      q = deque(near);
      while ($T(q)) {
        {
          const $67 = q.popleft();
          const $68 = $u($67);
          x = $68[0];
          y = $68[1];
        }
        for (const $69 of DIRS) {
          const $70 = $u($69);
          dx = $70[0];
          dy = $70[1];
          n = [$add(x, dx), $add(y, dy)];
          if ((!$in(n, near) && (($71) => (0 <= $71) && ($71 < WORLD_W))($get(n, 0)) && (($72) => (0 <= $72) && ($72 < WORLD_H))($get(n, 1)))) {
            $set(near, n, ($get(near, [x, y]) + 1));
            $n.append(q, n);
          }
        }
      }
      sea = (($73) => {
        const $r = [];
        let p, d;
        for (const $74 of $73) {
          const $75 = $u($74);
          p = $75[0];
          d = $75[1];
          if (!((((4 <= d) && (d <= 7)) && (($76) => (3 <= $76) && ($76 < (WORLD_W - 3)))($get(p, 0)) && (($77) => (3 <= $77) && ($77 < (WORLD_H - 3)))($get(p, 1))))) continue;
          $r.push(p);
        }
        return $r;
      })($b.sorted(near.items(), null, null));
      rng.shuffle(sea);
      for (const $78 of sea) {
        const $79 = $u($78);
        x = $79[0];
        y = $79[1];
        if (($b.len(spots) >= 3)) {
          break;
        }
        if ((($80) => {
          let a, b;
          for (const $81 of $80) {
            const $82 = $u($81);
            a = $82[0];
            b = $82[1];
            if ((($b.abs($sub(x, a)) + $b.abs($sub(y, b))) < 10)) return true;
          }
          return false;
        })(spots)) {
          continue;
        }
        for (const $83 of rng.sample(DIRS, rng.randint(2, 4))) {
          const $84 = $u($83);
          dx = $84[0];
          dy = $84[1];
          $set($get(grid, $add(y, dy)), $add(x, dx), "sand");
        }
        $set($get(grid, y), x, "grass");
        $n.append(spots, [x, y]);
      }
    }
    $set(world, "inukshuks", spots);
    for (const $85 of $get(world, "inukshuks")) {
      const $86 = $u($85);
      x = $86[0];
      y = $86[1];
      $set($get(grid, y), x, "inukshuk");
    }
    return null;
  };
  $M.place_inukshuks = place_inukshuks;
  build_world = (seed) => {
    let world, themes, d, theme;
    world = generate_world(seed);
    place_inukshuks(world);
    make_side_quests(world);
    themes = ["stone", "stone", "ice", "mine", "lava"];
    random.Random($fmt1("%s:themes", seed)).shuffle(themes);
    for (const $87 of $b.zip($get(world, "dungeons"), $add(themes, ["lair"]))) {
      const $88 = $u($87);
      d = $88[0];
      theme = $88[1];
      $set(d, "theme", theme);
    }
    return world;
  };
  $M.build_world = build_world;
  SIDE_ITEMS = ["a grandfather's pocket watch", "the town's lucky curling stone", "a wedding ring", "a jar of grandmother's maple fudge", "a lucky toque", "the chapel bell's clapper", "a book of terrible poems", "a prize-winning pie dish"];
  $M.SIDE_ITEMS = SIDE_ITEMS;
  DELIVERIES = ["a crate of maple syrup", "a love letter", "a parcel of poutine", "a hockey stick for a nephew", "a wheel of cheese curds", "a box of apology cards", "a very polite complaint"];
  $M.DELIVERIES = DELIVERIES;
  GOOSE_NAMES = ["Honker", "Gertrude", "Admiral Flap", "Mabel", "Sir Hisses-a-Lot", "Duchess", "Pickles"];
  $M.GOOSE_NAMES = GOOSE_NAMES;
  ERRAND_WORDS = ["help", "ques", "work", "task", "erra", "chor"];
  $M.ERRAND_WORDS = ERRAND_WORDS;
  plural = (name) => {
    if ($n.endswith(name, "f")) {
      return ($slice(name, null, -1) + "ves");
    }
    return $add(name, ($n.endswith(name, "ch") ? "es" : "s"));
  };
  $M.plural = plural;
  make_side_quests = (world) => {
    let rng, grid, cx, cy, mainland, used, out, hunt, fetch, goose, deliver, makers, ti, t, here, kinds, slot, kind, q;
    rng = random.Random($fmt1("%s:side", $get(world, "seed")));
    grid = $get(world, "grid");
    {
      const $89 = $get(world, "castle");
      const $90 = $u($89);
      cx = $90[0];
      cy = $90[1];
    }
    mainland = new $S(flood(grid, $get(world, "castle"), $bits("|", LAND, new $S(["town", "castle", "dungeon", "lair"]))));
    used = new $S();
    out = [];
    hunt = (q, here) => {
      let danger, kinds, tier;
      danger = Math.max(1, Math.min(6, (1 + Math.trunc(Math.floor(math.hypot($sub($get(here, 0), cx), $sub($get(here, 1), cy)) / 8)))));
      kinds = (($91) => {
        const $r = [];
        let k, m;
        for (const $92 of $91) {
          const $93 = $u($92);
          k = $93[0];
          m = $93[1];
          if (!(($in(m.habitat, ["world", "both", "forest"]) && (((danger - 1) <= m.tier) && (m.tier <= danger))))) continue;
          $r.push(k);
        }
        return $r;
      })(MONSTERS.items());
      $set(q, "monster", rng.choice(kinds));
      $set(q, "count", rng.randint(3, 6));
      tier = $get(MONSTERS, $get(q, "monster")).tier;
      $set(q, "gold", (20 + $mul($mul(15, $get(q, "count")), tier)));
      $set(q, "xp", $mul($mul(10, $get(q, "count")), tier));
      return true;
    };
    fetch = (q, here) => {
      let di, d, v;
      di = rng.randrange(5);
      d = $get($get(world, "dungeons"), di);
      q.update($d(["dungeon", di, "level", rng.randint(1, $get(d, "levels")), "item", rng.choice(SIDE_ITEMS)]));
      v = $add($get(d, "tier"), $get(q, "level"));
      { const $94 = $mul(50, v), $95 = $mul(30, v);
        $set(q, "gold", $94);
        $set(q, "xp", $95);
      }
      return true;
    };
    goose = (q, here) => {
      let spots, dist;
      spots = (($96) => {
        const $r = [];
        let x, y;
        for (const $97 of $96) {
          const $98 = $u($97);
          x = $98[0];
          y = $98[1];
          if (!(($in($get($get(grid, y), x), ["grass", "sand", "hills"]) && (($99) => (5 <= $99) && ($99 <= 12))(($b.abs($sub(x, $get(here, 0))) + $b.abs($sub(y, $get(here, 1)))))))) continue;
          $r.push([x, y]);
        }
        return $r;
      })($b.sorted(mainland, null, null));
      if (!$T(spots)) {
        return false;
      }
      $set(q, "home", rng.choice(spots));
      $set(q, "goose", rng.choice(GOOSE_NAMES));
      dist = ($b.abs($sub($get($get(q, "home"), 0), $get(here, 0))) + $b.abs($sub($get($get(q, "home"), 1), $get(here, 1))));
      { const $100 = (40 + (3 * dist)), $101 = 30;
        $set(q, "gold", $100);
        $set(q, "xp", $101);
      }
      return true;
    };
    deliver = (q, here) => {
      let options, tj, sk, t, dist;
      options = (() => {
        const $r = [];
        let tj, sk;
        for (let $103 = 0, $103e = $b.len($get(world, "towns")); $103 < $103e; $103 += 1) {
          tj = $103;
          if (!((tj !== $get(q, "town")))) continue;
          for (const $104 of $add(SHOP_KINDS, ["outfitter", "mage"])) {
            sk = $104;
            if (!(!$in([tj, sk], used))) continue;
            $r.push([tj, sk]);
          }
        }
        return $r;
      })();
      {
        const $105 = rng.choice(options);
        const $106 = $u($105);
        tj = $106[0];
        sk = $106[1];
      }
      used.add([tj, sk]);
      t = $get($get(world, "towns"), tj);
      dist = math.hypot($sub($get(t, "x"), $get(here, 0)), $sub($get(t, "y"), $get(here, 1)));
      q.update($d(["to_town", tj, "to_shop", sk, "to", rng.choice(FIRST_NAMES), "item", rng.choice(DELIVERIES), "gold", Math.trunc((30 + (4 * dist))), "xp", Math.trunc((20 + (2 * dist)))]));
      return true;
    };
    makers = $d(["hunt", hunt, "fetch", fetch, "goose", goose, "deliver", deliver]);
    { let $107n = 0; for (const $107 of $get(world, "towns")) {
      ti = $107n++;
      t = $107;
      here = [$get(t, "x"), $get(t, "y")];
      kinds = rng.sample($b.sorted(makers, null, null), 4);
      slot = 0;
      for (const $108 of kinds) {
        kind = $108;
        q = $d(["id", $b.str($b.len(out)), "town", ti, "slot", slot, "kind", kind, "giver", rng.choice(FIRST_NAMES)]);
        if ($T($get(makers, kind)(q, here))) {
          $n.append(out, q);
          slot = (slot + 1);
          if ((slot === 2)) {
            break;
          }
        }
      }
    } }
    $set(world, "side", out);
    return null;
  };
  $M.make_side_quests = make_side_quests;
  errand_text = (world, q) => {
    let town, here, t, d;
    town = $get($get(world, "towns"), $get(q, "town"));
    here = [$get(town, "x"), $get(town, "y")];
    if (($get(q, "kind") === "hunt")) {
      return $fmt("%s have been troubling us. Slay %d of them and I'll pay thee %d gold.", [cap(plural($get(MONSTERS, $get(q, "monster")).name)), $get(q, "count"), $get(q, "gold")]);
    }
    if (($get(q, "kind") === "fetch")) {
      d = $get($get(world, "dungeons"), $get(q, "dungeon"));
      return $fmt("Goblins stole %s and carried it off to %s, %s of here. It'll be in a chest on level %d, I'll wager. Bring it back and I'll pay thee %d gold!", [$get(q, "item"), $get(d, "name"), where(here, [$get(d, "x"), $get(d, "y")]), $get(q, "level"), $get(q, "gold")]);
    }
    if (($get(q, "kind") === "goose")) {
      return $fmt("My prize goose, %s, has run off! She was last seen %s of town. Catch her and bring her home, and I'll pay thee %d gold.", [$get(q, "goose"), where(here, $get(q, "home")), $get(q, "gold")]);
    }
    t = $get($get(world, "towns"), $get(q, "to_town"));
    return $fmt("Could thou take %s to %s, %s in %s? It lies %s of here. %s will pay thee %d gold for thy trouble.", [$get(q, "item"), $get(q, "to"), $get(SHOP_TITLES, $get(q, "to_shop")), $get(t, "name"), where(here, [$get(t, "x"), $get(t, "y")]), $get(q, "to"), $get(q, "gold")]);
  };
  $M.errand_text = errand_text;
  BBM = $d(["start", "Sorry to bother thee. When thou hast a moment, come to the castle and ask me about thy QUEST? No rush. Well, a little rush. Sorry.", "relic", "Sorry to message again. Any luck with %s? I don't mean to hover. I'm hovering. Sorry.", "held", "Thou HAST it? Wonderful! Bring %s home when thou canst. Sorry for all the exclamation marks!", "final", "The Maple Blade suits thee. Moosedain's lair lies %s. Mind the lava. Sorry about the lava.", "dead", "Is it true? Moosedain is no more? Come home! There will be pancakes! Sorry, I'm very excited.", "won", "Thank thee again. And sorry. For everything. Mostly the geese.", "beaver", "I hear thou art a beaver. Come to the castle and I'll set thee right. Sorry, I've no idea how thou'rt reading this."]);
  $M.BBM = BBM;
  HONOURS = [["kills", 200, "Scourge of the Wilderness (%d foes)"], ["errands", 4, "Errand-Runner of the Realm (%d errands)"], ["geese", 2, "Royal Goosewrangler (%d geese)"], ["sorry", 3, "Most Apologetic (said sorry %d times)"], ["beaver", 1, "Friend to Beavers (was one %d time%s)"], ["inukshuks", 3, "Seeker of Inukshuks (%d visited)"], ["pucks", 25, "Puckslinger Supreme (%d pucks slung)"], ["spells", 25, "Archmage of the Frozen North (%d spells cast)"], ["donuts", 3, "Lord of the Donuts (%d foes donutified)"], ["deaths", 1, "Died and Lived to Tell (%d time%s)"], ["potions", 15, "Connoisseur of Potions (%d drunk)"], ["paddled", 300, "Voyageur of the Seven Lakes (%d squares paddled)"]];
  $M.HONOURS = HONOURS;
  TOWN_AFTER = ["%s named its curling rink after thee", "%s holds a pancake breakfast in thy honour, every year", "%s put up a statue of thee. The geese use it", "%s's tavern serves a poutine named after thee. It is enormous", "%s painted thy face on the side of the grain elevator", "%s made thee an honorary member of the volunteer fire brigade"];
  $M.TOWN_AFTER = TOWN_AFTER;
  CLIFFHANGERS = ["Deep in the lair, where the ice is melting, a single antler twitches.", "Far to the south, a moose of unusual size crosses the border. It looks sorry. It is not.", "On the castle steps the next morning, a letter: 'Thou hast not seen the last of me. -M.' It is very rude, and spelled wrong."];
  $M.CLIFFHANGERS = CLIFFHANGERS;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge) {
      const self = this;
      { const $109 = kind, $110 = key, $111 = grid, $112 = name;
        self.kind = $109;
        self.key = $110;
        self.grid = $111;
        self.name = $112;
      }
      self.edge = edge;
      { const $113 = $b.len(grid), $114 = $b.len($get(grid, 0));
        self.h = $113;
        self.w = $114;
      }
      self.mobs = [];
      self.start = [0, 0];
      self.down = null;
      self.dark = false;
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.skin = $d([]);
      self.items = $d([]);
      self.traps = new $S();
      self.keys = 0;
      self.errand_chests = $d([]);
      return null;
    }, ["kind", "key", "grid", "name", "edge"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $115 of self.mobs) {
        m = $115;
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
      { const $116 = tile, $117 = name, $118 = x, $119 = y;
        self.tile = $116;
        self.name = $117;
        self.x = $118;
        self.y = $119;
      }
      self.hostile = false;
      self.kind = null;
      {
        const $120 = 1;
        self.hp = $120;
        self.maxhp = $120;
      }
      { const $121 = [1, 2], $122 = 0, $123 = 1, $124 = 0;
        self.dmg = $121;
        self.defense = $122;
        self.level = $123;
        self.xp = $124;
      }
      self.traits = "";
      self.boss = false;
      self.dungeon = null;
      self.roam = null;
      self.title = "";
      self.known = false;
      self.talk = $d([]);
      self.shop = null;
      self.lord = false;
      self.greet = "";
      self.flee = 0;
      self.quest = null;
      self.recipient = null;
      self.goose = null;
      self.home = null;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  make_monster = (kind, x, y) => {
    let t, m;
    t = $get(MONSTERS, kind);
    m = Mob(t.tile, t.name, x, y);
    { const $125 = true, $126 = kind;
      m.hostile = $125;
      m.kind = $126;
    }
    {
      const $127 = t.hp;
      m.hp = $127;
      m.maxhp = $127;
    }
    { const $128 = t.dmg, $129 = t.defense, $130 = t.tier, $131 = t.xp;
      m.dmg = $128;
      m.defense = $129;
      m.level = $130;
      m.xp = $131;
    }
    m.traits = t.traits;
    return m;
  };
  $M.make_monster = make_monster;
  BOSS_HP = [2.5, 3.5, 3.5, 2.5];
  $M.BOSS_HP = BOSS_HP;
  make_boss = (d, di, x, y) => {
    let m;
    m = make_monster($get(d, "boss_type"), x, y);
    if (!($T($get(d, "lair")))) {
      {
        const $132 = $b.int($mul(m.hp, $get(BOSS_HP, $or($get(d, "quest"), () => 0))));
        m.hp = $132;
        m.maxhp = $132;
      }
      m.dmg = [($get(m.dmg, 0) + 1), ($get(m.dmg, 1) + Math.floor($get(m.dmg, 1) / 4))];
      m.defense = (m.defense + 1);
      m.level = (m.level + 1);
      m.xp = $mul(m.xp, 5);
    }
    { const $133 = $get(d, "boss"), $134 = true, $135 = di;
      m.name = $133;
      m.boss = $134;
      m.dungeon = $135;
    }
    return m;
  };
  $M.make_boss = make_boss;
  person = $f((tile, title, name, x, y, talk, roam = null) => {
    let m;
    m = Mob(tile, name, x, y);
    { const $136 = title, $137 = roam;
      m.title = $136;
      m.roam = $137;
    }
    m.talk = $d(["name", $fmt1("My name is %s.", name), "health", random.choice(HEALTH)]);
    m.talk.update(talk);
    m.greet = random.choice(GREETINGS);
    return m;
  }, ["tile", "title", "name", "x", "y", "talk", "roam"]);
  $M.person = person;
  town_rumours = (world, here) => {
    let out, d, x, y, t, spot;
    out = $b.list(TIPS);
    for (const $138 of $get(world, "dungeons")) {
      d = $138;
      spot = [$get(d, "x"), $get(d, "y")];
      if ($T($get(d, "lair"))) {
        $n.append(out, $fmt1("Moosedain's lair lies %s, sealed by enchanted ice.", where(here, spot)));
        continue;
      }
      $n.append(out, $fmt("They say %s lies %s.", [$get(d, "name"), where(here, spot)]));
      if ($T($get(d, "boss"))) {
        $n.append(out, $fmt("%s lurks in the depths of %s, guarding %s.", [$get(d, "boss"), $get(d, "name"), $get(d, "artifact")]));
      }
    }
    $n.append(out, $fmt1("Lord Canadian's castle lies %s.", where(here, $get(world, "castle"))));
    for (const $139 of world.get("inukshuks", [])) {
      const $140 = $u($139);
      x = $140[0];
      y = $140[1];
      $n.append(out, $fmt1("An inukshuk stands on an island %s. Travellers leave gifts beneath them, they say. Thou'lt need a canoe.", where(here, [x, y])));
    }
    for (const $141 of $get(world, "towns")) {
      t = $141;
      if (!$eq([$get(t, "x"), $get(t, "y")], here)) {
        $n.append(out, $fmt("The town of %s lies %s.", [$get(t, "name"), where(here, [$get(t, "x"), $get(t, "y")])]));
      }
    }
    return out;
  };
  $M.town_rumours = town_rumours;
  townsfolk = (rng, world, here, x, y, roam) => {
    let job, kw, job_line, reply, rumours, news, name, tile, m, d;
    {
      const $142 = rng.choice(JOBS);
      const $143 = $u($142);
      job = $143[0];
      kw = $143[1];
      job_line = $143[2];
      reply = $143[3];
    }
    rumours = town_rumours(world, here);
    if ((reply === "%D")) {
      d = rng.choice($slice($get(world, "dungeons"), null, 5));
      reply = $fmt("%s lies %s. Bring torches... oh, and a sword.", [cap($get(d, "name")), where(here, [$get(d, "x"), $get(d, "y")])]);
    }
    news = rng.choice(rumours);
    name = rng.choice(FIRST_NAMES);
    tile = rng.choice(["man", "woman"]);
    m = person(tile, ("the " + job), name, x, y, $d(["job", (job_line + " Ask me for NEWS, if thou likest."), kw, reply, "news", news, "rumour", news, "rumor", news]), roam);
    $set(m.talk, "health", rng.choice(HEALTH));
    m.greet = rng.choice(GREETINGS);
    return m;
  };
  $M.townsfolk = townsfolk;
  blank = (w, h, tile) => {
    return (() => {
      const $r = [];
      let _;
      for (let $145 = 0, $145e = h; $145 < $145e; $145 += 1) {
        _ = $145;
        $r.push($mul([tile], w));
      }
      return $r;
    })();
  };
  $M.blank = blank;
  frame = (g, x0, y0, x1, y1, tile) => {
    let x, y;
    for (let $146 = x0, $146e = (x1 + 1); $146 < $146e; $146 += 1) {
      x = $146;
      {
        const $147 = tile;
        $set($get(g, y0), x, $147);
        $set($get(g, y1), x, $147);
      }
    }
    for (let $148 = y0, $148e = (y1 + 1); $148 < $148e; $148 += 1) {
      y = $148;
      {
        const $149 = tile;
        $set($get(g, y), x0, $149);
        $set($get(g, y), x1, $149);
      }
    }
    return null;
  };
  $M.frame = frame;
  fill = (g, x0, y0, x1, y1, tile) => {
    let y, x;
    for (let $150 = y0, $150e = (y1 + 1); $150 < $150e; $150 += 1) {
      y = $150;
      for (let $151 = x0, $151e = (x1 + 1); $151 < $151e; $151 += 1) {
        x = $151;
        $set($get(g, y), x, tile);
      }
    }
    return null;
  };
  $M.fill = fill;
  SHOP_KINDS = ["weapon", "armor", "healer", "inn", "tavern"];
  $M.SHOP_KINDS = SHOP_KINDS;
  SHOP_TITLES = $d(["outfitter", "the outfitter", "mage", "the mage", "weapon", "the blacksmith", "armor", "the armourer", "healer", "the healer", "inn", "the innkeeper", "tavern", "the barkeep", "quartermaster", "the quartermaster"]);
  $M.SHOP_TITLES = SHOP_TITLES;
  make_town = (world, ti) => {
    let t, here, rng, W, H, mx, my, g, y, x, area, slots, kinds, kind, sx, top, _, free_spot, gx, gy, folks, q, bw, bh, bx, by, dx, dy, out, keeper_y, counter_y, name, job, kw, job_line, reply, news, m;
    t = $get($get(world, "towns"), ti);
    here = [$get(t, "x"), $get(t, "y")];
    rng = random.Random($fmt("%s:town:%d", [$get(world, "seed"), ti]));
    { const $152 = 34, $153 = 26, $154 = 16, $155 = 12;
      W = $152;
      H = $153;
      mx = $154;
      my = $155;
    }
    g = blank(W, H, "grass");
    frame(g, 1, 1, (W - 2), (H - 2), "brick");
    for (let $156 = 0, $156e = H; $156 < $156e; $156 += 1) {
      y = $156;
      {
        const $157 = "cobble";
        $set($get(g, y), mx, $157);
        $set($get(g, y), (mx + 1), $157);
      }
    }
    for (let $158 = 0, $158e = W; $158 < $158e; $158 += 1) {
      x = $158;
      {
        const $159 = "cobble";
        $set($get(g, my), x, $159);
        $set($get(g, (my + 1)), x, $159);
      }
    }
    $set($get(g, my), mx, "fountain");
    area = Area("town", ["town", ti], g, ("the town of " + $get(t, "name")), "grass");
    area.start = [mx, (H - 1)];
    slots = (($160) => {
      const $r = [];
      let sx, top;
      for (const $161 of $160) {
        sx = $161;
        for (const $162 of [true, false]) {
          top = $162;
          $r.push([sx, top]);
        }
      }
      return $r;
    })([2, 9, 18, 25]);
    rng.shuffle(slots);
    kinds = $add(SHOP_KINDS, ["outfitter", "mage", "house"]);
    for (const $163 of $b.zip(kinds, slots)) {
      const $164 = $u($163);
      kind = $164[0];
      const $165 = $u($164[1]);
      sx = $165[0];
      top = $165[1];
      { const $166 = 6, $167 = rng.randint(5, 7);
        bw = $166;
        bh = $167;
      }
      bx = $add(sx, rng.randint(0, 1));
      by = ($T(top) ? ((my - 1) - bh) : (my + 3));
      frame(g, bx, by, ((bx + bw) - 1), ((by + bh) - 1), "brick");
      fill(g, (bx + 1), (by + 1), ((bx + bw) - 2), ((by + bh) - 2), "wood");
      dx = $add(bx, rng.randint(1, (bw - 2)));
      dy = ($T(top) ? ((by + bh) - 1) : by);
      out = ($T(top) ? (dy + 1) : (dy - 1));
      $set($get(g, dy), dx, "door");
      $set($get(g, out), dx, "cobble");
      if ((kind === "house")) {
        name = rng.choice(FIRST_NAMES);
        {
          const $168 = rng.choice($add($slice(JOBS, null, 5), $slice(JOBS, 6)));
          const $169 = $u($168);
          job = $169[0];
          kw = $169[1];
          job_line = $169[2];
          reply = $169[3];
        }
        news = rng.choice(town_rumours(world, here));
        $n.append(area.mobs, $K(person, null, [rng.choice(["man", "woman"]), ("the " + job), name, (bx + 2), (by + 2), $d(["job", (job_line + " Ask me for NEWS."), kw, reply, "news", news, "rumour", news, "rumor", news])], {roam: new $S(["wood"])}));
        continue;
      }
      $set($get(g, out), (dx + 1), ("sign_" + kind));
      keeper_y = ($T(top) ? (by + 1) : ((by + bh) - 2));
      counter_y = ($T(top) ? (keeper_y + 1) : (keeper_y - 1));
      fill(g, (bx + 1), counter_y, ((bx + bw) - 2), counter_y, "counter");
      $n.append(area.mobs, shopkeeper(rng, world, kind, (bx + Math.floor(bw / 2)), keeper_y, here));
    }
    for (let $170 = 0, $170e = 60; $170 < $170e; $170 += 1) {
      _ = $170;
      { const $171 = rng.randint(2, (W - 3)), $172 = rng.randint(2, (H - 3));
        x = $171;
        y = $172;
      }
      if ((($get($get(g, y), x) === "grass") && (($173) => {
        let dx, dy;
        for (const $174 of $173) {
          const $175 = $u($174);
          dx = $175[0];
          dy = $175[1];
          if (!($in($get($get(g, $add(y, dy)), $add(x, dx)), ["grass", "forest", "brick"]))) return false;
        }
        return true;
      })(DIRS))) {
        $set($get(g, y), x, "forest");
      }
    }
    free_spot = (tiles) => {
      let x, y;
      while (true) {
        { const $176 = rng.randint(2, (W - 3)), $177 = rng.randint(2, (H - 3));
          x = $176;
          y = $177;
        }
        if (($in($get($get(g, y), x), tiles) && !($T(area.mob_at(x, y))))) {
          return [x, y];
        }
      }
      return null;
    };
    for (const $178 of [[(mx - 1), (H - 3)], [(mx + 2), 2]]) {
      const $179 = $u($178);
      gx = $179[0];
      gy = $179[1];
      $set($get(g, gy), gx, "grass");
      name = rng.choice(FIRST_NAMES);
      $n.append(area.mobs, person("guard", "the Mountie", ("Constable " + name), gx, gy, $d(["job", $fmt1("I keep the peace in %s. We always get our MONSTER.", $get(t, "name")), "monster", "Monsters grow fiercer the farther thou travellest from Lord Canadian's castle. Start close to home.", "news", rng.choice(town_rumours(world, here))])));
    }
    folks = [];
    for (let $180 = 0, $180e = 6; $180 < $180e; $180 += 1) {
      _ = $180;
      {
        const $181 = free_spot(["grass", "cobble"]);
        const $182 = $u($181);
        x = $182[0];
        y = $182[1];
      }
      $n.append(folks, townsfolk(rng, world, here, x, y, new $S(["grass", "cobble"])));
    }
    area.mobs = $iadd(area.mobs, folks);
    for (const $183 of world.get("side", [])) {
      q = $183;
      if ($eq($get(q, "town"), ti)) {
        m = $get(folks, $get(q, "slot"));
        { const $184 = $get(q, "giver"), $185 = $get(q, "id");
          m.name = $184;
          m.quest = $185;
        }
        $set(m.talk, "name", $fmt1("My name is %s.", $get(q, "giver")));
        { const $186 = m.talk, $187 = "job"; $set($186, $187, $iadd($get($186, $187), " And I could use some HELP, if thou art willing.")); }
        m.greet = "Oh! Thou look'st like an adventurer. Couldst thou HELP me?";
      }
      if ((($get(q, "kind") === "deliver") && $eq($get(q, "to_town"), ti))) {
        m = (($188) => {
          let k;
          for (const $189 of $188) {
            k = $189;
            if (!(($T(k.shop) && $eq($get(k.shop, "kind"), $get(q, "to_shop"))))) continue;
            return k;
          }
          return $stop();
        })(area.mobs);
        { const $190 = $get(q, "to"), $191 = $get(q, "id");
          m.name = $190;
          m.recipient = $191;
        }
        $set(m.talk, "name", $fmt1("My name is %s.", $get(q, "to")));
      }
    }
    return area;
  };
  $M.make_town = make_town;
  shopkeeper = (rng, world, kind, x, y, here) => {
    let name, shop, news, m, job;
    name = rng.choice(FIRST_NAMES);
    shop = $d(["kind", kind]);
    if ((kind === "weapon")) {
      $set(shop, "title", $fmt1("%s's Smithy", name));
      $set(shop, "stock", $b.sorted(rng.sample(SHOP_WEAPONS, 4), ((n) => $get(WEAPONS, n).price), null));
      job = "I forge and sell weapons.";
    } else if ((kind === "armor")) {
      $set(shop, "title", $fmt1("%s's Armoury", name));
      $set(shop, "stock", $b.sorted(rng.sample(SHOP_ARMOURS, 3), ((n) => $get(ARMOURS, n).price), null));
      job = "I sell armour, to keep the monsters' teeth out of thee.";
    } else if ((kind === "healer")) {
      $set(shop, "title", "the House of Healing");
      job = "I heal wounds and cure poison, and I sell potions.";
    } else if ((kind === "inn")) {
      $set(shop, "title", $fmt("the %s %s Inn", [rng.choice(["Sleepy", "Frozen", "Snoring", "Drowsy", "Cozy"]), rng.choice(["Moose", "Goose", "Beaver", "Loon", "Caribou"])]));
      job = "I keep the inn. A night's rest heals all wounds.";
    } else if ((kind === "outfitter")) {
      $set(shop, "title", $fmt1("%s's Outfitters", name));
      job = "I outfit travellers: canoes, slings, pucks and rations.";
    } else if ((kind === "mage")) {
      $set(shop, "title", $fmt1("the %s Tower", rng.choice(["Aurora", "Northern Lights", "Starry", "Frostfire", "Moonlit"])));
      $set(shop, "stock", $b.sorted($add(rng.sample(SHOP_SPELLS, 4), ["Donutify"]), ((n) => $get(SPELLS, n).price), null));
      job = "I study the arcane arts, and sell spellbooks to those with the wit to read them.";
    } else {
      $set(shop, "title", $fmt("the %s %s", [rng.choice(["Tipsy", "Jolly", "Thirsty", "Rowdy", "Polite"]), rng.choice(["Loon", "Moose", "Puck", "Canoe", "Toque"])]));
      job = "I run the tavern. Food for the road, and ale for gossip.";
    }
    news = rng.choice(town_rumours(world, here));
    m = person($d(["healer", "woman", "mage", "wizard"]).get(kind, "merchant"), $get(SHOP_TITLES, kind), name, x, y, $d(["job", (job + " Wouldst thou BUY something?"), "news", news, "rumour", news, "rumor", news]));
    m.shop = shop;
    m.greet = $fmt1("Welcome to %s! Wouldst thou BUY something?", $get(shop, "title"));
    return m;
  };
  $M.shopkeeper = shopkeeper;
  make_castle = (world) => {
    let rng, W, H, mx, g, y, x, area, lord, gx, gy, jester, doc, qm, here, _, name;
    rng = random.Random($fmt1("%s:castle", $get(world, "seed")));
    { const $192 = 33, $193 = 27, $194 = 16;
      W = $192;
      H = $193;
      mx = $194;
    }
    g = blank(W, H, "grass");
    frame(g, 1, 1, (W - 2), (H - 2), "water");
    frame(g, 2, 2, (W - 3), (H - 3), "brick");
    frame(g, 9, 3, 23, 12, "brick");
    fill(g, 10, 4, 22, 11, "stone");
    for (let $195 = 5, $195e = 12; $195 < $195e; $195 += 1) {
      y = $195;
      $set($get(g, y), mx, "carpet");
    }
    $set($get(g, 4), mx, "throne");
    $set($get(g, 12), mx, "door");
    for (let $196 = 13, $196e = H; $196 < $196e; $196 += 1) {
      y = $196;
      $set($get(g, y), mx, "cobble");
    }
    for (let $197 = 4, $197e = 30; $197 < $197e; $197 += 1) {
      x = $197;
      $set($get(g, 19), x, "cobble");
    }
    {
      const $198 = "fountain";
      $set($get(g, 17), 8, $198);
      $set($get(g, 17), 24, $198);
    }
    area = Area("castle", ["castle"], g, "Castle Canadian", "grass");
    area.start = [mx, (H - 1)];
    lord = person("lord", "Lord Canadian", "Lord Canadian", mx, 4, $d([]));
    {
      const $199 = true;
      lord.lord = $199;
      lord.known = $199;
    }
    $n.append(area.mobs, lord);
    for (const $200 of [[13, 6], [19, 6], [13, 9], [19, 9], [15, 23], [17, 23]]) {
      const $201 = $u($200);
      gx = $201[0];
      gy = $201[1];
      name = rng.choice(FIRST_NAMES);
      $n.append(area.mobs, person("guard", "the royal Mountie", ("Sergeant " + name), gx, gy, $d(["job", "I guard His Lordship. Speak with him about thy QUEST.", "quest", "Lord Canadian sits upon his throne, at the end of the red carpet. Walk up and speak with him.", "news", rng.choice(TIPS)])));
    }
    jester = $K(person, null, ["jester", "the jester", "Pip", 11, 10, $d(["job", "I am the royal fool. Wouldst thou hear a JOKE?", "joke", $n.join(" / ", rng.sample(JOKES, 2)), "news", "Did thou knowest Lord Canadian once apologised to a door for walking into it?"])], {roam: new $S(["stone"])});
    $n.append(area.mobs, jester);
    doc = person("woman", "the royal physician", "Dame Agatha", 6, 20, $d(["job", "I tend the royal household. Wouldst thou BUY something?"]));
    doc.shop = $d(["kind", "healer", "title", "the royal infirmary"]);
    doc.greet = "Hurt, are we? Wouldst thou BUY something?";
    qm = person("merchant", "the quartermaster", "Master Hubert", 26, 20, $d(["job", "I keep the royal stores. Wouldst thou BUY something?"]));
    qm.shop = $d(["kind", "quartermaster", "title", "the royal stores"]);
    qm.greet = "Provisions for the road? Wouldst thou BUY something?";
    area.mobs = $iadd(area.mobs, [doc, qm]);
    here = $get(world, "castle");
    for (let $202 = 0, $202e = 3; $202 < $202e; $202 += 1) {
      _ = $202;
      while (true) {
        { const $203 = rng.randint(4, 28), $204 = rng.randint(14, 22);
          x = $203;
          y = $204;
        }
        if (($in($get($get(g, y), x), ["grass", "cobble"]) && !($T(area.mob_at(x, y))))) {
          break;
        }
      }
      $n.append(area.mobs, townsfolk(rng, world, here, x, y, new $S(["grass", "cobble"])));
    }
    for (let $205 = 0, $205e = 40; $205 < $205e; $205 += 1) {
      _ = $205;
      { const $206 = rng.randint(3, (W - 4)), $207 = rng.randint(13, (H - 4));
        x = $206;
        y = $207;
      }
      if ((($get($get(g, y), x) === "grass") && !($T(area.mob_at(x, y))) && (($208) => {
        let dx, dy;
        for (const $209 of $208) {
          const $210 = $u($209);
          dx = $210[0];
          dy = $210[1];
          if (!($in($get($get(g, $add(y, dy)), $add(x, dx)), ["grass", "forest", "brick"]))) return false;
        }
        return true;
      })(DIRS))) {
        $set($get(g, y), x, "forest");
      }
    }
    return area;
  };
  $M.make_castle = make_castle;
  make_dungeon_level = (world, di, level, flags) => {
    let d, rng, W, H, g, rooms, _, rx, ry, rw, rh, centers, corridor, order, a, b, up, far, last, area, chests, q, x, y, spots;
    d = $get($get(world, "dungeons"), di);
    rng = random.Random($fmt("%s:dungeon:%d:%d", [$get(world, "seed"), di, level]));
    { const $211 = 44, $212 = 30;
      W = $211;
      H = $212;
    }
    g = blank(W, H, "dwall");
    rooms = [];
    for (let $213 = 0, $213e = 400; $213 < $213e; $213 += 1) {
      _ = $213;
      if (($b.len(rooms) >= 10)) {
        break;
      }
      { const $214 = rng.randint(4, 9), $215 = rng.randint(3, 6);
        rw = $214;
        rh = $215;
      }
      { const $216 = rng.randint(1, ((W - rw) - 1)), $217 = rng.randint(1, ((H - rh) - 1));
        rx = $216;
        ry = $217;
      }
      if ((($218) => {
        let x, y, w, h;
        for (const $219 of $218) {
          const $220 = $u($219);
          x = $220[0];
          y = $220[1];
          w = $220[2];
          h = $220[3];
          if ((((rx - 2) < $add(x, w)) && ((x - 2) < $add(rx, rw)) && ((ry - 2) < $add(y, h)) && ((y - 2) < $add(ry, rh)))) return true;
        }
        return false;
      })(rooms)) {
        continue;
      }
      $n.append(rooms, [rx, ry, rw, rh]);
    }
    for (const $221 of rooms) {
      const $222 = $u($221);
      rx = $222[0];
      ry = $222[1];
      rw = $222[2];
      rh = $222[3];
      fill(g, rx, ry, ($add(rx, rw) - 1), ($add(ry, rh) - 1), "dfloor");
    }
    centers = (($223) => {
      const $r = [];
      let rx, ry, rw, rh;
      for (const $224 of $223) {
        const $225 = $u($224);
        rx = $225[0];
        ry = $225[1];
        rw = $225[2];
        rh = $225[3];
        $r.push([(rx + Math.floor(rw / 2)), (ry + Math.floor(rh / 2))]);
      }
      return $r;
    })(rooms);
    corridor = (a, b) => {
      let x1, y1, x2, y2;
      { const $226 = a, $227 = b;
        const $228 = $u($226);
        x1 = $228[0];
        y1 = $228[1];
        const $229 = $u($227);
        x2 = $229[0];
        y2 = $229[1];
      }
      if ((rng.random() < 0.5)) {
        fill(g, $min2(x1, x2), y1, $max2(x1, x2), y1, "dfloor");
        fill(g, x2, $min2(y1, y2), x2, $max2(y1, y2), "dfloor");
      } else {
        fill(g, x1, $min2(y1, y2), x1, $max2(y1, y2), "dfloor");
        fill(g, $min2(x1, x2), y2, $max2(x1, x2), y2, "dfloor");
      }
      return null;
    };
    order = $b.sorted($b.range($b.len(rooms)), ((i) => $get(centers, i)), null);
    for (const $230 of $b.zip(order, $slice(order, 1))) {
      const $231 = $u($230);
      a = $231[0];
      b = $231[1];
      corridor($get(centers, a), $get(centers, b));
    }
    for (let $232 = 0, $232e = 2; $232 < $232e; $232 += 1) {
      _ = $232;
      corridor(...rng.sample(centers, 2));
    }
    up = $get(centers, 0);
    far = $b.max(centers, ((c) => ($b.abs($sub($get(c, 0), $get(up, 0))) + $b.abs($sub($get(c, 1), $get(up, 1))))), null);
    $set($get(g, $get(up, 1)), $get(up, 0), "stairs_up");
    last = $eq(level, $get(d, "levels"));
    area = Area("dungeon", ["dungeon", di, level], g, $fmt("%s, level %d", [cap($get(d, "name")), level]), null);
    area.dark = true;
    area.start = up;
    area.far = far;
    if (!$T(last)) {
      $set($get(g, $get(far, 1)), $get(far, 0), "stairs_down");
      area.down = far;
    }
    chests = rng.randint(2, 4);
    if (($T(last) && ($get(d, "quest") == null) && !($T($get(d, "lair"))))) {
      chests = (chests + 4);
    }
    for (let $233 = 0, $233e = chests; $233 < $233e; $233 += 1) {
      _ = $233;
      {
        const $234 = rng.choice(rooms);
        const $235 = $u($234);
        rx = $235[0];
        ry = $235[1];
        rw = $235[2];
        rh = $235[3];
      }
      { const $236 = rng.randint(rx, ($add(rx, rw) - 1)), $237 = rng.randint(ry, ($add(ry, rh) - 1));
        x = $236;
        y = $237;
      }
      if ((($get($get(g, y), x) === "dfloor") && !$in([x, y], centers))) {
        if (!$in($fmt("chest:%d:%d:%d,%d", [di, level, x, y]), flags)) {
          $set($get(g, y), x, "chest");
        }
      }
    }
    if (($T(last) && $T($get(d, "boss")) && !$in($fmt1("boss:%d", di), flags))) {
      $n.append(area.mobs, make_boss(d, di, $get(far, 0), $get(far, 1)));
    }
    for (const $238 of world.get("side", [])) {
      q = $238;
      if ((($get(q, "kind") === "fetch") && $eq($get(q, "dungeon"), di) && $eq($get(q, "level"), level) && !$in(("item:" + $get(q, "id")), flags))) {
        spots = (() => {
          const $r = [];
          let y, x;
          for (let $240 = 0, $240e = H; $240 < $240e; $240 += 1) {
            y = $240;
            for (let $241 = 0, $241e = W; $241 < $241e; $241 += 1) {
              x = $241;
              if (!((($get($get(g, y), x) === "dfloor") && !$in([x, y], centers)))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
        {
          const $242 = random.Random($fmt("%s:side:%s", [$get(world, "seed"), $get(q, "id")])).choice(spots);
          const $243 = $u($242);
          x = $243[0];
          y = $243[1];
        }
        $set($get(g, y), x, "chest");
        $set(area.errand_chests, [x, y], $get(q, "id"));
      }
    }
    furnish(world, area, d, di, level, rooms, centers);
    area.floor = (() => {
      const $r = [];
      let y, x;
      for (let $245 = 0, $245e = H; $245 < $245e; $245 += 1) {
        y = $245;
        for (let $246 = 0, $246e = W; $246 < $246e; $246 += 1) {
          x = $246;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    return area;
  };
  $M.make_dungeon_level = make_dungeon_level;
  furnish = (world, area, d, di, level, rooms, centers) => {
    let g, H, W, rng, theme, up, far, far_room, rx, ry, rw, rh, ring, ways, hazard, spots, x, y, inside, open_, _, walls, r, iw, ih, bw, bh, bx, by;
    g = area.grid;
    { const $247 = area.h, $248 = area.w;
      H = $247;
      W = $248;
    }
    rng = random.Random($fmt("%s:furnish:%d:%d", [$get(world, "seed"), di, level]));
    theme = d.get("theme", "stone");
    if ((theme !== "stone")) {
      area.skin = (($249) => {
        const $r = new $D();
        let t;
        for (const $250 of $249) {
          t = $250;
          $r.set(t, $fmt("%s_%s", [t, theme]));
        }
        return $r;
      })(THEMED);
    }
    { const $251 = area.start, $252 = area.far;
      up = $251;
      far = $252;
    }
    far_room = (($253) => {
      let r, c;
      for (const $254 of $253) {
        const $255 = $u($254);
        r = $255[0];
        c = $255[1];
        if (!$eq(c, far)) continue;
        return r;
      }
      return $stop();
    })($b.zip(rooms, centers));
    {
      const $256 = far_room;
      const $257 = $u($256);
      rx = $257[0];
      ry = $257[1];
      rw = $257[2];
      rh = $257[3];
    }
    ring = (() => {
      const $r = [];
      let x, y;
      for (let $259 = (rx - 1), $259e = ($add(rx, rw) + 1); $259 < $259e; $259 += 1) {
        x = $259;
        for (let $260 = (ry - 1), $260e = ($add(ry, rh) + 1); $260 < $260e; $260 += 1) {
          y = $260;
          if (!(!$eq($in(x, [(rx - 1), $add(rx, rw)]), $in(y, [(ry - 1), $add(ry, rh)])))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    ways = (($261) => {
      const $r = [];
      let x, y;
      for (const $262 of $261) {
        const $263 = $u($262);
        x = $263[0];
        y = $263[1];
        if (!(($get($get(g, y), x) === "dfloor"))) continue;
        $r.push([x, y]);
      }
      return $r;
    })(ring);
    if (((($264) => (1 <= $264) && ($264 <= 3))($b.len(ways)) && (rng.random() < 0.6))) {
      for (const $265 of ways) {
        const $266 = $u($265);
        x = $266[0];
        y = $266[1];
        $set($get(g, y), x, "gate");
      }
      inside = (() => {
        const $r = new $S();
        let x, y;
        for (let $268 = rx, $268e = $add(rx, rw); $268 < $268e; $268 += 1) {
          x = $268;
          for (let $269 = ry, $269e = $add(ry, rh); $269 < $269e; $269 += 1) {
            y = $269;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      open_ = reach(area, up, $bits("|", DUNGEON_FLOOR, new $S(["chest"])));
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $271 = 0, $271e = H; $271 < $271e; $271 += 1) {
          y = $271;
          for (let $272 = 0, $272e = W; $272 < $272e; $272 += 1) {
            x = $272;
            if (!((($get($get(g, y), x) === "dfloor") && !$in([x, y], inside) && $in([x, y], open_) && ((Math.abs((x - $get(up, 0))) + Math.abs((y - $get(up, 1)))) >= 4)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      if ($T(spots)) {
        $set(area.items, rng.choice(spots), "key");
      } else {
        for (const $273 of ways) {
          const $274 = $u($273);
          x = $274[0];
          y = $274[1];
          $set($get(g, y), x, "dfloor");
        }
      }
    }
    hazard = HAZARDS.get(theme);
    if ($T(hazard)) {
      for (let $275 = 0, $275e = rng.randint(2, 4); $275 < $275e; $275 += 1) {
        _ = $275;
        r = rng.choice(rooms);
        if (($eq(r, far_room) || ($in($sub($get(up, 0), $get(r, 0)), $b.range($get(r, 2))) && $in($sub($get(up, 1), $get(r, 1)), $b.range($get(r, 3)))))) {
          continue;
        }
        { const $276 = ($get(r, 2) - 2), $277 = ($get(r, 3) - 2);
          iw = $276;
          ih = $277;
        }
        { const $278 = rng.randint(1, Math.min(4, iw)), $279 = rng.randint(1, Math.min(3, ih));
          bw = $278;
          bh = $279;
        }
        bx = rng.randint(($get(r, 0) + 1), ((($get(r, 0) + 1) + iw) - bw));
        by = rng.randint(($get(r, 1) + 1), ((($get(r, 1) + 1) + ih) - bh));
        for (let $280 = by, $280e = $add(by, bh); $280 < $280e; $280 += 1) {
          y = $280;
          for (let $281 = bx, $281e = $add(bx, bw); $281 < $281e; $281 += 1) {
            x = $281;
            if ((($get($get(g, y), x) === "dfloor") && !$in([x, y], centers) && !$in([x, y], area.items))) {
              $set($get(g, y), x, hazard);
            }
          }
        }
      }
    }
    if ((theme === "stone" || theme === "lair")) {
      walls = (() => {
        const $r = [];
        let y, x;
        for (let $283 = 1, $283e = (H - 1); $283 < $283e; $283 += 1) {
          y = $283;
          for (let $284 = 1, $284e = (W - 1); $284 < $284e; $284 += 1) {
            x = $284;
            if (!((($get($get(g, y), x) === "dwall") && $in($get($get(g, (y + 1)), x), DUNGEON_FLOOR)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      for (const $285 of rng.sample(walls, Math.min($b.len(walls), 10))) {
        const $286 = $u($285);
        x = $286[0];
        y = $286[1];
        $set($get(g, y), x, "torch");
      }
    }
    spots = (() => {
      const $r = [];
      let y, x;
      for (let $288 = 0, $288e = H; $288 < $288e; $288 += 1) {
        y = $288;
        for (let $289 = 0, $289e = W; $289 < $289e; $289 += 1) {
          x = $289;
          if (!((($get($get(g, y), x) === "dfloor") && !$in([x, y], centers) && !$in([x, y], area.items) && ((Math.abs((x - $get(up, 0))) + Math.abs((y - $get(up, 1)))) >= 5)))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    area.traps = new $S(rng.sample(spots, Math.min($b.len(spots), (1 + level))));
    return null;
  };
  $M.furnish = furnish;
  dungeon_monster = (d, level) => {
    let eff, kinds;
    eff = Math.min(6, ($add($get(d, "tier"), level) - 1));
    kinds = (($290) => {
      const $r = [];
      let k, t;
      for (const $291 of $290) {
        const $292 = $u($291);
        k = $292[0];
        t = $292[1];
        if (!(($in(t.habitat, ["dungeon", "both"]) && (((eff - 2) <= t.tier) && (t.tier <= eff))))) continue;
        $r.push(k);
      }
      return $r;
    })(MONSTERS.items());
    return random.choice(kinds);
  };
  $M.dungeon_monster = dungeon_monster;
  RATE = 22050;
  $M.RATE = RATE;
  MUSIC_VOLUME = 0.6;
  $M.MUSIC_VOLUME = MUSIC_VOLUME;
  MUSIC = $d(["world", $d(["tempo", 280, "bar", 8, "chords", "C G Am F  C G F G  Am F C G  F G C C", "lead", ["square", 0.25, 0.09], "melody", "\n            E5 - - G5 E5 - C5 -  | D5 - - B4 D5 - G5 -  |\n            C5 - E5 - A5 - G5 E5 | F5 - - - A4 - C5 -   |\n            E5 - G5 - C6 - - -   | B5 - A5 - G5 - D5 -  |\n            C5 - A4 - C5 - F5 -  | D5 - - - - - . .     |\n            A4 - C5 - E5 - A5 -  | A5 - G5 - F5 - C5 -  |\n            E5 - G5 - E5 - C5 -  | D5 - B4 - G4 - B4 -  |\n            C5 - F5 - A5 - C6 -  | B5 - - A5 G5 - D5 -  |\n            E5 - D5 - C5 - G4 -  | C5 - - - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 . R3 . F2 . R3 ."], ["square", 0.125, 0.035, ". T4 . F4 . T4 . F4"]], "drums", "k . h . s . h h"]), "town", $d(["tempo", 300, "bar", 6, "chords", "F C Dm Bb  F C Bb C  Dm Bb F C  Bb C F F", "lead", ["square", 0.5, 0.075], "melody", "\n            A4 - C5 - F5 -  | E5 - D5 - C5 -  | D5 - F5 - A5 -  |\n            G5 - F5 - D5 -  | C5 - A4 - C5 -  | G4 - - - . .    |\n            F4 - Bb4 - D5 - | E5 - - - . .    | F5 - E5 - D5 -  |\n            D5 - C5 - Bb4 - | A4 - C5 - F5 -  | E5 - G5 - E5 -  |\n            D5 - F5 - Bb5 - | A5 - G5 - E5 -  | F5 - C5 - A4 -  |\n            F4 - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 - . . . ."], ["square", 0.25, 0.04, ". . T4 F4 T4 F4"]], "drums", "k . h . h ."]), "castle", $d(["tempo", 200, "bar", 8, "chords", "D A Bm G  D G A A  G A F#m Bm  G A D D", "lead", ["square", 0.25, 0.085], "melody", "\n            F#5 - - - A5 - - -    | E5 - - - C#5 - A4 -  |\n            D5 - F#5 - B5 - - -   | G5 - F#5 - E5 - D5 - |\n            F#5 - A5 - D6 - - -   | B5 - - - G5 - - -    |\n            A5 - G5 - F#5 - E5 -  | E5 - - - - - . .     |\n            D5 - E5 - G5 - - -    | E5 - F#5 - A5 - - -  |\n            F#5 - E5 - C#5 - - -  | D5 - - - B4 - - -    |\n            B4 - D5 - G5 - B5 -   | A5 - - - G5 - E5 -   |\n            F#5 - E5 - D5 - A4 -  | D5 - - - - - . .", "voices", [["triangle", 0.5, 0.2, "R2 - - - F2 - - -"], ["square", 0.5, 0.03, "T4 - F4 - T4 - F4 -"]], "drums", "k . s . k . s s"]), "dungeon", $d(["tempo", 168, "bar", 8, "chords", "Am Am F E  Am Dm E E  Am G F E  Dm E Am Am", "lead", ["square", 0.125, 0.07], "melody", "\n            A4 - - - - - - -   | C5 - - - B4 - - -  |\n            A4 - - - F4 - - -  | E4 - - - G#4 - - - |\n            A4 - - - E5 - - -  | F5 - - - D5 - - -  |\n            E5 - - - D5 - C5 - | B4 - - - - - - -   |\n            E5 - - - C5 - - -  | D5 - - - B4 - - -  |\n            C5 - - - A4 - - -  | G#4 - - - B4 - - - |\n            A4 - - - F4 - - -  | G#4 - - - E4 - - - |\n            A4 - - - - - - -   | . . . . . . . .", "voices", [["triangle", 0.5, 0.2, "R2 - - - - - - -"], ["square", 0.5, 0.03, "R3 F3 R4 F3 T4 F3 R4 F3"]], "drums", "k . . . . . . ."])]);
  $M.MUSIC = MUSIC;
  NOTE_STEPS = $d(["C", 0, "D", 2, "E", 4, "F", 5, "G", 7, "A", 9, "B", 11]);
  $M.NOTE_STEPS = NOTE_STEPS;
  note_number = (name) => {
    let n;
    n = ($get(NOTE_STEPS, $get(name, 0)) + (12 * ($b.int($get(name, -1)) + 1)));
    return ((n + $n.count($slice(name, 1, -1), "#")) - $n.count($slice(name, 1, -1), "b"));
  };
  $M.note_number = note_number;
  freq_of = (midi) => {
    return (440.0 * Math.pow(2, ((midi - 69) / 12)));
  };
  $M.freq_of = freq_of;
  chord_note = (chord, token) => {
    let minor, root;
    minor = $n.endswith(chord, "m");
    root = note_number($add(($T(minor) ? $slice(chord, null, -1) : chord), $get(token, 1)));
    return $add(root, $get($d(["R", 0, "T", ($T(minor) ? 3 : 4), "F", 7]), $get(token, 0)));
  };
  $M.chord_note = chord_note;
  synth_note = (buf, start, n, freq, wave, duty, gain) => {
    let att, rel, step, k, ph, env, v;
    att = Math.trunc((0.004 * RATE));
    rel = Math.max(1, Math.min(Math.trunc((0.025 * RATE)), Math.floor(n / 3)));
    step = (freq / RATE);
    for (let $293 = 0, $293e = $min2(n, ($b.len(buf) - start)); $293 < $293e; $293 += 1) {
      k = $293;
      ph = $modn((k * step), 1.0);
      if ((wave === "square")) {
        v = ((ph < duty) ? 1.0 : -1.0);
      } else {
        v = ((ph < 0.5) ? ((4 * ph) - 1) : (3 - (4 * ph)));
      }
      env = $mul(gain, (1 - ((0.3 * k) / n)));
      if ((k < att)) {
        env = $mul(env, (k / att));
      } else if ((k > (n - rel))) {
        env = $mul(env, ((n - k) / rel));
      }
      { const $294 = buf, $295 = (start + k); $set($294, $295, $iadd($get($294, $295), $mul(v, env))); }
    }
    return null;
  };
  $M.synth_note = synth_note;
  synth_drum = (buf, start, kind, rng) => {
    let n, gain, a, y, x_prev, k, x, t;
    if ((kind === "k")) {
      n = Math.trunc((0.12 * RATE));
      for (let $296 = 0, $296e = $min2(n, ($b.len(buf) - start)); $296 < $296e; $296 += 1) {
        k = $296;
        t = (k / RATE);
        { const $297 = buf, $298 = (start + k); $set($297, $298, ($get($297, $298) + ((0.35 * Math.pow((1 - (k / n)), 2)) * math.sin(((2 * math.pi) * ((110 * t) - ((160 * t) * t))))))); }
      }
      return null;
    }
    {
      const $299 = ((kind === "s") ? [Math.trunc((0.11 * RATE)), 0.12, 0.75] : [Math.trunc((0.03 * RATE)), 0.06, 0.95]);
      const $300 = $u($299);
      n = $300[0];
      gain = $300[1];
      a = $300[2];
    }
    {
      const $301 = 0.0;
      y = $301;
      x_prev = $301;
    }
    for (let $302 = 0, $302e = $min2(n, ($b.len(buf) - start)); $302 < $302e; $302 += 1) {
      k = $302;
      x = rng.uniform(-1, 1);
      y = $mul(a, $sub($add(y, x), x_prev));
      x_prev = x;
      { const $303 = buf, $304 = (start + k); $set($303, $304, $iadd($get($303, $304), $mul($mul(y, gain), Math.pow((1 - (k / n)), 2)))); }
    }
    return null;
  };
  $M.synth_drum = synth_drum;
  render_tune = (tune) => {
    let step, chords, bar, nsteps, buf, play, melody, wave, duty, gain, pattern, rng, i, t;
    step = Math.trunc(((RATE * 60) / $get(tune, "tempo")));
    chords = $n.split($get(tune, "chords"));
    bar = $get(tune, "bar");
    nsteps = $mul($b.len(chords), bar);
    buf = $mul([0.0], $mul(nsteps, step));
    play = (tokens, wave, duty, gain, pitch) => {
      let i, j;
      i = 0;
      while ((i < $b.len(tokens))) {
        j = (i + 1);
        while (((j < $b.len(tokens)) && ($get(tokens, j) === "-"))) {
          j = (j + 1);
        }
        if (!$in($get(tokens, i), ".-")) {
          synth_note(buf, (i * step), ((j - i) * step), freq_of(pitch(i, $get(tokens, i))), wave, duty, gain);
        }
        i = j;
      }
      return null;
    };
    melody = $n.split($n.replace($get(tune, "melody"), "|", " "));
    if (($b.len(melody) !== nsteps)) {
      throw $err("ValueError", $fmt("melody has %d steps, not %d", [$b.len(melody), nsteps]));
    }
    {
      const $305 = $get(tune, "lead");
      const $306 = $u($305);
      wave = $306[0];
      duty = $306[1];
      gain = $306[2];
    }
    play(melody, wave, duty, gain, ((i, t) => note_number(t)));
    for (const $307 of $get(tune, "voices")) {
      const $308 = $u($307);
      wave = $308[0];
      duty = $308[1];
      gain = $308[2];
      pattern = $308[3];
      play($mul($n.split(pattern), $b.len(chords)), wave, duty, gain, ((i, t) => chord_note($get(chords, Math.floor(i / bar)), t)));
    }
    rng = random.Random(1);
    { let $309n = 0; for (const $309 of $mul($n.split($get(tune, "drums")), $b.len(chords))) {
      i = $309n++;
      t = $309;
      if ((t !== ".")) {
        synth_drum(buf, (i * step), t, rng);
      }
    } }
    return (($310) => {
      const $r = [];
      let v;
      for (const $311 of $310) {
        v = $311;
        $r.push($mul(v, MUSIC_VOLUME));
      }
      return $r;
    })(buf);
  };
  $M.render_tune = render_tune;
  SoundMaker = $class("SoundMaker", null, {
    tone: function (buf, t0, freq, dur, wave_type = "sine", gain = 0.25, attack = 0.005) {
      const _self = this;
      let start, n, need, k, t, ph, env, v;
      start = $b.int($mul(t0, RATE));
      n = $b.int($mul(dur, RATE));
      need = (start + n);
      if (($b.len(buf) < need)) {
        $n.extend(buf, $mul([0.0], (need - $b.len(buf))));
      }
      for (let $312 = 0, $312e = n; $312 < $312e; $312 += 1) {
        k = $312;
        t = (k / RATE);
        if ((t < attack)) {
          env = (0.0001 * Math.pow((gain / 0.0001), (t / attack)));
        } else {
          env = $mul(gain, Math.pow((0.0001 / gain), ((t - attack) / $sub(dur, attack))));
        }
        ph = $mod($mul(freq, t), 1.0);
        if ((wave_type === "sine")) {
          v = math.sin($mul((2 * math.pi), ph));
        } else if ((wave_type === "square")) {
          v = ((ph < 0.5) ? 1.0 : -1.0);
        } else {
          v = ((ph < 0.5) ? ($mul(4, ph) - 1) : (3 - $mul(4, ph)));
        }
        { const $313 = buf, $314 = (start + k); $set($313, $314, $iadd($get($313, $314), $mul(v, env))); }
      }
      return null;
    },
    noise: function (buf, t0, dur, freq = 800, gain = 0.3) {
      const _self = this;
      let start, n, need, rc, a, y, x_prev, k, x, env;
      start = $b.int($mul(t0, RATE));
      n = $b.int($mul(dur, RATE));
      need = (start + n);
      if (($b.len(buf) < need)) {
        $n.extend(buf, $mul([0.0], (need - $b.len(buf))));
      }
      rc = (1 / $mul((2 * math.pi), freq));
      a = (rc / (rc + (1 / RATE)));
      {
        const $315 = 0.0;
        y = $315;
        x_prev = $315;
      }
      for (let $316 = 0, $316e = n; $316 < $316e; $316 += 1) {
        k = $316;
        x = random.uniform(-1, 1);
        y = (a * ((y + x) - x_prev));
        x_prev = x;
        env = $mul(gain, Math.pow((0.0001 / gain), (k / n)));
        { const $317 = buf, $318 = (start + k); $set($317, $318, $iadd($get($317, $318), $mul(y, env))); }
      }
      return null;
    },
    synthesize: function () {
      const self = this;
      let tone, noise, b, i, f, run;
      { const $319 = $attr(self, "tone"), $320 = $attr(self, "noise");
        tone = $319;
        noise = $320;
      }
      b = [];
      noise(b, 0, 0.07, 1400, 0.3);
      tone(b, 0, 200, 0.07, "square", 0.08);
      self.write("hit", b);
      b = [];
      noise(b, 0, 0.06, 3500, 0.12);
      self.write("miss", b);
      b = [];
      tone(b, 0, 160, 0.12, "square", 0.14);
      tone(b, 0.05, 110, 0.14, "square", 0.12);
      self.write("hurt", b);
      b = [];
      { let $321n = 0; for (const $321 of [660, 495, 330, 220]) {
        i = $321n++;
        f = $321;
        tone(b, (i * 0.06), f, 0.1, "triangle", 0.2);
      } }
      self.write("kill", b);
      b = [];
      tone(b, 0, 1318.5, 0.08, "triangle", 0.18);
      tone(b, 0.06, 1760, 0.14, "triangle", 0.16);
      self.write("gold", b);
      b = [];
      { let $322n = 0; for (const $322 of [523.25, 659.25, 783.99, 1046.5]) {
        i = $322n++;
        f = $322;
        tone(b, (i * 0.09), f, 0.3, "triangle", 0.22);
      } }
      self.write("level", b);
      b = [];
      for (let $323 = 0, $323e = 3; $323 < $323e; $323 += 1) {
        i = $323;
        noise(b, (i * 0.09), 0.06, (900 - (i * 200)), 0.2);
      }
      self.write("stairs", b);
      b = [];
      noise(b, 0, 0.1, 500, 0.18);
      tone(b, 0, 90, 0.1, "sine", 0.1);
      self.write("door", b);
      b = [];
      run = [392.0, 523.25, 659.25, 783.99, 1046.5];
      { let $324n = 0; for (const $324 of run) {
        i = $324n++;
        f = $324;
        tone(b, (i * 0.1), f, 0.45, "triangle", 0.25);
      } }
      tone(b, 0.55, 1046.5, 0.8, "triangle", 0.2);
      tone(b, 0.55, 1318.5, 0.8, "triangle", 0.15);
      self.write("quest", b);
      b = [];
      { let $325n = 0; for (const $325 of [392.0, 349.2, 311.1, 261.6]) {
        i = $325n++;
        f = $325;
        tone(b, (i * 0.22), f, 0.4, "square", 0.1);
      } }
      self.write("death", b);
      b = [];
      for (let $326 = 0, $326e = 8; $326 < $326e; $326 += 1) {
        i = $326;
        tone(b, (i * 0.03), (400 + (i * 90)), 0.06, "sine", 0.15);
      }
      self.write("potion", b);
      b = [];
      tone(b, 0, 110, 0.07, "square", 0.07);
      self.write("bump", b);
      b = [];
      tone(b, 0, 300, 0.12, "sine", 0.12);
      tone(b, 0.04, 200, 0.2, "sine", 0.1);
      noise(b, 0, 0.25, 300, 0.2);
      self.write("fire", b);
      b = [];
      noise(b, 0, 0.09, 2500, 0.18);
      tone(b, 0, 600, 0.06, "square", 0.05);
      self.write("throw", b);
      b = [];
      for (let $327 = 0, $327e = 6; $327 < $327e; $327 += 1) {
        i = $327;
        tone(b, (i * 0.035), (1200 + (i * 260)), 0.12, "sine", 0.12);
      }
      self.write("spell", b);
      self.synthesize_music();
      return null;
    },
  });
  $M.SoundMaker = SoundMaker;
  PAD_BUTTONS = $d([0, "a", 1, "b", 2, "x", 3, "y", 4, "lb", 5, "rb", 6, "view", 7, "start", 11, "left", 12, "right", 13, "up", 14, "down"]);
  $M.PAD_BUTTONS = PAD_BUTTONS;
  PAD_STICK = [0, 1];
  $M.PAD_STICK = PAD_STICK;
  PAD_HAT = [6, 7];
  $M.PAD_HAT = PAD_HAT;
  PAD_DEADZONE = 16000;
  $M.PAD_DEADZONE = PAD_DEADZONE;
  PANEL = "#17130f";
  $M.PANEL = PANEL;
  LOG_BG = "#0d0b09";
  $M.LOG_BG = LOG_BG;
  INK = "#efe6d2";
  $M.INK = INK;
  INK_DIM = "#a99f8a";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#d7a24a";
  $M.ACCENT = ACCENT;
  GOOD = "#9be08a";
  $M.GOOD = GOOD;
  BAD = "#ff8a7a";
  $M.BAD = BAD;
  TALK = "#9fd3ff";
  $M.TALK = TALK;
  GOLD = "#f0c85a";
  $M.GOLD = GOLD;
  MONO = ["Menlo", 12];
  $M.MONO = MONO;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT]);
  $M.LOG_TAGS = LOG_TAGS;
  UI = [1.0];
  $M.UI = UI;
  PT = [1.0];
  $M.PT = PT;
  TEXT_SIZES = [0.8, 0.9, 1.0, 1.15, 1.3, 1.5, 1.75];
  $M.TEXT_SIZES = TEXT_SIZES;
  S = (n) => {
    return Math.max(1, $b.round($mul(n, $get(UI, 0))));
  };
  $M.S = S;
  font_px = (size) => {
    return -(Math.max(6, $b.round($mul($mul(size, $get(UI, 0)), $get(PT, 0)))));
  };
  $M.font_px = font_px;
  F = (family, size, style = "") => {
    return [family, size, ($T(style) ? style : "")];
  };
  $M.F = F;
  wrap = (text, width) => {
    let out, line, word;
    { const $328 = [], $329 = "";
      out = $328;
      line = $329;
    }
    for (const $330 of $n.split(text)) {
      word = $330;
      if (($T(line) && ((($b.len(line) + 1) + $b.len(word)) > width))) {
        $n.append(out, line);
        line = word;
      } else {
        line = ($T(line) ? $add((line + " "), word) : word);
      }
    }
    if ($T(line)) {
      $n.append(out, line);
    }
    return out;
  };
  $M.wrap = wrap;
  MOVE_KEYS = $d(["Up", [0, -1], "w", [0, -1], "KP_Up", [0, -1], "KP_8", [0, -1], "Down", [0, 1], "s", [0, 1], "KP_Down", [0, 1], "KP_2", [0, 1], "Left", [-1, 0], "a", [-1, 0], "KP_Left", [-1, 0], "KP_4", [-1, 0], "Right", [1, 0], "d", [1, 0], "KP_Right", [1, 0], "KP_6", [1, 0]]);
  $M.MOVE_KEYS = MOVE_KEYS;
  PAGED = ["help"];
  $M.PAGED = PAGED;
  HELP = "PENULTIMATE\n\nArrow keys / WASD   move; walk into monsters to fight\n                    and into people to talk\nSpace               wait a turn\nTap or click        walk to a square; next to you: step,\n                    fight or talk; on you: wait\nF + direction       fire your hockey puck sling\nC + number          cast a spell (aimed ones then\n                    ask for a direction)\nP                   drink a healing potion\nM                   map of the lands you have seen\nJ                   journal: your quest and errands\nL                   thy MIM Blueberry: a to-do list, and\n                    thy particulars\n+ / -               zoom in / out (the Menu also has bigger\n                    and smaller text)\nV                   sound effects on / off\nB                   music on / off\nN                   new game (a whole new world)\nClosing the window  quits (the game is saved)\n\nTalking: choose a word with the arrow keys, or type one,\nand press Return. Everyone knows NAME, JOB and BYE; most\nknow NEWS. Try words in CAPITALS.\nShopkeepers answer BUY; talk across their counters.\n\nLord Canadian heals you and raises your level once you\nhave enough experience. Visit him often.\n\nTownsfolk who need HELP will say so: ask them, and\nthey'll send you on errands for gold and experience.\n\nOutfitters sell canoes (paddle the lakes and seas),\npuck slings and pucks; mages sell spellbooks. Nights\nare dark and dangerous, and only inns and taverns stay\nopen. A night at the inn takes you to the morning.\n\nGamepad: d-pad or stick moves,\nA waits or chooses, B backs out, X sling, Y cast,\nLB potion, RB Blueberry, View map, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Key = namedtuple("Key", "keysym state");
  $M.Key = Key;
  Tap = namedtuple("Tap", "x y");
  $M.Tap = Tap;
  Game = $class("Game", null, {
    __init__: $f(function (shell) {
      const self = this;
      let saved, zoom, text;
      self.shell = shell;
      self.sound = Sound();
      saved = load_saved();
      self.sound.muted = $T(saved.get("muted"));
      self.sound.music_off = $T(saved.get("music_off"));
      zoom = saved.get("zoom");
      self.zoom_d = ($in(zoom, $b.range(-2, 3)) ? zoom : 0);
      text = saved.get("text");
      self.text_k = ($in(text, TEXT_SIZES) ? text : 1.0);
      self.scale = ((shell.screen_height() >= 1000) ? 3 : 2);
      self.tall = null;
      self.fit_job = null;
      self.screen = shell.build(self, [["wait", "Wait", $attr(self, "wait")], ["sling", "Sling", $attr(self, "ready_sling")], ["cast", "Cast", $attr(self, "choose_spell")], ["potion", "Potion", $attr(self, "drink")], ["map", "Map", $attr(self, "toggle_map")], ["phone", "Blueberry", $attr(self, "blueberry")], ["menu", "Menu", $attr(self, "action_menu")]], (self.scale >= 3));
      self.load_images();
      self.shown = [];
      self.frame = 0;
      self.view = [0, 0];
      self.fx_token = 0;
      self.overlay = null;
      self.talk = null;
      self.busy = false;
      self.aim = null;
      self.menu = null;
      self.menu_rows = [];
      self.walking = null;
      self.visible = new $S();
      self.cache = $d([]);
      try {
        self.restore($get(saved, "game"));
      } catch ($e) {
        if (!$caught($e, ["KeyError", "TypeError", "ValueError", "IndexError", "zlib.error"])) throw $e;
        self.shell.after(50, $attr(self, "new_game"));
      }
      self.shell.after(300, self.sound.begin);
      self.music_tick();
      self.animate();
      self.pad = Gamepad();
      self.pad_dir = null;
      self.pad_axes = $d([]);
      self.pad_poll();
      return null;
    }, ["shell"]),
    pad_poll: function () {
      const self = this;
      let name, kind, number, value, held, ax, ay, vx, vy;
      while (true) {
        try {
          {
            const $331 = self.pad.events.get_nowait();
            const $332 = $u($331);
            kind = $332[0];
            number = $332[1];
            value = $332[2];
          }
        } catch ($e) {
          if (!$caught($e, ["queue.Empty"])) throw $e;
          break;
        }
        name = ((kind & 1) ? PAD_BUTTONS.get(number) : null);
        if ((name === "left" || name === "right" || name === "up" || name === "down")) {
          self.pad_hold(($T(value) ? $get($d(["left", [-1, 0], "right", [1, 0], "up", [0, -1], "down", [0, 1]]), name) : null));
        } else if (($T(name) && $T(value))) {
          self.pad_button(name);
        } else if (((kind & 2) && $in(number, $add(PAD_STICK, PAD_HAT)))) {
          $set(self.pad_axes, number, value);
          held = null;
          for (const $333 of [PAD_HAT, PAD_STICK]) {
            const $334 = $u($333);
            ax = $334[0];
            ay = $334[1];
            { const $335 = self.pad_axes.get(ax, 0), $336 = self.pad_axes.get(ay, 0);
              vx = $335;
              vy = $336;
            }
            if ((Math.max($b.abs(vx), $b.abs(vy)) > PAD_DEADZONE)) {
              held = (($b.abs(vx) >= $b.abs(vy)) ? [((vx > 0) ? 1 : -1), 0] : [0, ((vy > 0) ? 1 : -1)]);
              break;
            }
          }
          if (!$eq(held, self.pad_dir)) {
            self.pad_hold(held);
          }
        }
      }
      self.shell.after(30, $attr(self, "pad_poll"));
      return null;
    },
    pad_hold: function (d) {
      const self = this;
      self.pad_dir = d;
      if ($T(d)) {
        self.pad_direction(d);
        self.shell.after(350, $attr(self, "pad_repeat"), d);
      }
      return null;
    },
    pad_repeat: function (d) {
      const self = this;
      if ($eq(self.pad_dir, d)) {
        self.pad_direction(d);
        self.shell.after(160, $attr(self, "pad_repeat"), d);
      }
      return null;
    },
    pad_direction: function (d) {
      const self = this;
      self.walking = null;
      if ($T(self.menu)) {
        self.menu_move(($in(d, [[0, -1], [-1, 0]]) ? -1 : 1));
      } else if (($T(self.busy) || $T(self.talk))) {
      } else if ($T(self.overlay)) {
        if ((self.overlay !== "won")) {
          self.overlay = null;
          self.render();
        }
      } else if ($T(self.aim)) {
        self.fire(...d);
      } else {
        self.move(...d);
      }
      return null;
    },
    pad_button: function (name) {
      const self = this;
      self.walking = null;
      if ($T(self.busy)) {
        return null;
      }
      if ($T(self.menu)) {
        if ((name === "a")) {
          self.menu_pick();
        } else if ((name === "b")) {
          self.menu_cancel();
        }
        return null;
      }
      if ($T(self.talk)) {
        return null;
      }
      if ($T(self.overlay)) {
        if (((name === "a") && $T(self.next_page()))) {
          return null;
        }
        if (((self.overlay === "won") || (name === "start"))) {
          self.action_menu();
        } else {
          self.overlay = null;
          self.render();
        }
        return null;
      }
      if ($T(self.aim)) {
        if ((name === "b")) {
          self.aim = null;
          self.say("Never mind.", "info");
        }
        return null;
      }
      $d(["a", $attr(self, "wait"), "x", $attr(self, "ready_sling"), "y", $attr(self, "choose_spell"), "lb", $attr(self, "drink"), "rb", $attr(self, "journal"), "view", $attr(self, "toggle_map"), "start", $attr(self, "action_menu")]).get(name, (() => null))();
      return null;
    },
    animate: function () {
      const self = this;
      let scr, idx, base, top, nb, nt;
      self.frame = (self.frame ^ 1);
      if (($T(self.shown) && !$T(self.overlay))) {
        scr = self.screen;
        { let $337n = 0; for (const $337 of self.shown) {
          idx = $337n++;
          const $338 = $u($337);
          base = $338[0];
          top = $338[1];
          { const $339 = self.framed(base), $340 = self.framed(top);
            nb = $339;
            nt = $340;
          }
          if ($eq([nb, nt], [base, top])) {
            continue;
          }
          $set(self.shown, idx, [nb, nt]);
          if (!$eq(nb, base)) {
            scr.cell(idx, 0, nb);
          }
          if (!$eq(nt, top)) {
            scr.cell(idx, 1, nt);
          }
        } }
      }
      self.shell.after(450, $attr(self, "animate"));
      return null;
    },
    framed: function (name) {
      const self = this;
      let root;
      if ((!$T(name) || ($get(name, 0) === "~"))) {
        return name;
      }
      root = ($n.endswith(name, "@1") ? $slice(name, null, -2) : name);
      return (($T(self.frame) && $in(root, self.animated)) ? (root + "@1") : root);
    },
    music_tick: function () {
      const self = this;
      self.sound.tick();
      self.shell.after(100, $attr(self, "music_tick"));
      return null;
    },
    load_images: function () {
      const self = this;
      self.avg = self.screen.load_tiles();
      self.animated = (($341) => {
        const $r = new $S();
        let n;
        for (const $342 of $341) {
          n = $342;
          if (!($in((n + "@1"), TILE_PNG))) continue;
          $r.add(n);
        }
        return $r;
      })(TILE_PNG);
      self.screen.set_scale(self.scale);
      return null;
    },
    setup_world: function (seed) {
      const self = this;
      self.world = build_world(seed);
      self.world_area = Area("world", ["world"], $get(self.world, "grid"), $get(self.world, "realm"), "deep");
      self.cache = $d([]);
      return null;
    },
    tapped: function (ev) {
      const self = this;
      if (($lt(time.time(), self.shell.tap_guard) || !($T($getattr(self, "area", null))))) {
        return null;
      }
      self.on_tap(ev);
      return null;
    },
    ask_hero: function (done) {
      const self = this;
      let chosen;
      chosen = (hero) => {
        let name, cls;
        if ((hero != null)) {
          {
            const $343 = hero;
            const $344 = $u($343);
            name = $344[0];
            cls = $344[1];
          }
          hero = [$or($slice($n.join(" ", $n.split(name)), null, 20), () => "Avatar"), cls];
        }
        done(hero);
        return null;
      };
      self.shell.ask_hero($get($getattr(self, "p", START_PLAYER), "name"), chosen);
      return null;
    },
    new_game: function (hero = null) {
      const self = this;
      let name, cls, c, k, cx, cy, start, chosen;
      if ((hero == null)) {
        chosen = (h) => {
          if ((h == null)) {
            if ($T($getattr(self, "p", null))) {
              return null;
            }
            h = ["Avatar", "Fighter"];
          }
          self.new_game(h);
          return null;
        };
        self.ask_hero(chosen);
        return null;
      }
      {
        const $345 = hero;
        const $346 = $u($345);
        name = $346[0];
        cls = $346[1];
      }
      c = $get(CLASSES, cls);
      self.setup_world(random.randrange(2147483648));
      self.p = $dict(START_PLAYER);
      self.p.update($d(["name", name, "maxhp", $get(c, "hp"), "hp", $get(c, "hp"), "weapon", $get(c, "weapon"), "armor", $get(c, "armor"), "spells", $b.list($get(c, "spells")), "sling", $get(c, "sling"), "pucks", $get(c, "pucks")]));
      $set(self.p, "class", cls);
      for (const $347 of ["str", "dex", "int"]) {
        k = $347;
        $set(self.p, k, $get(c, k));
      }
      $set(self.p, "mp", max_mp(self.p));
      { const $348 = new $S(), $349 = [], $350 = new $S();
        self.flags = $348;
        self.held = $349;
        self.returned = $350;
      }
      self.side = $d([]);
      self.release_geese();
      self.turn = 0;
      {
        const $351 = $get(self.world, "castle");
        const $352 = $u($351);
        cx = $352[0];
        cy = $352[1];
      }
      start = (($353) => {
        let dx, dy;
        for (const $354 of $353) {
          const $355 = $u($354);
          dx = $355[0];
          dy = $355[1];
          if (!($in($get($get($get(self.world, "grid"), $add(cy, dy)), $add(cx, dx)), LAND))) continue;
          return [$add(cx, dx), $add(cy, dy)];
        }
        return $stop();
      })([[0, 1], [-1, 0], [1, 0], [0, -1]]);
      self.area = self.world_area;
      self.pos = $b.list(start);
      self.world_pos = $b.list(start);
      self.overlay = null;
      self.end_talk();
      self.busy = false;
      self.aim = null;
      self.menu = null;
      self.walking = null;
      self.shell.log_clear();
      self.say($fmt("Welcome to %s, %s the %s!", [$get(self.world, "realm"), $get(self.p, "name"), cls]), "quest");
      self.say("Lord Canadian's castle stands beside thee. Walk into it and speak with His Lordship: he has a QUEST for thee.");
      self.say("Arrow keys or WASD move. Walk into people to talk and into monsters to fight. Press ? for help.", "info");
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let key, t;
      self.setup_world($b.int($get(g, "seed")));
      self.p = $dict(START_PLAYER);
      self.p.update($get(g, "player"));
      if ((!$in($get(self.p, "weapon"), WEAPONS) || !$in($get(self.p, "armor"), ARMOURS))) {
        throw $err("ValueError", "bad equipment");
      }
      $set(self.p, "mp", $min2($get(self.p, "mp"), max_mp(self.p)));
      self.flags = new $S(g.get("flags", []));
      self.held = (($356) => {
        const $r = [];
        let i;
        for (const $357 of $356) {
          i = $357;
          $r.push($b.int(i));
        }
        return $r;
      })(g.get("held", []));
      self.returned = new $S((($358) => {
        const $r = [];
        let i;
        for (const $359 of $358) {
          i = $359;
          $r.push($b.int(i));
        }
        return $r;
      })(g.get("returned", [])));
      self.side = (($360) => {
        const $r = new $D();
        let k, v;
        for (const $361 of $360) {
          const $362 = $u($361);
          k = $362[0];
          v = $362[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.release_geese();
      self.turn = $b.int(g.get("turn", 0));
      self.world_area.seen = unpack_bits($get(g, "seen"), (WORLD_W * WORLD_H));
      self.world_pos = (($363) => {
        const $r = [];
        let v;
        for (const $364 of $363) {
          v = $364;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "world_pos"));
      key = $b.tuple($get(g, "key"));
      self.area = (($get(key, 0) === "world") ? self.world_area : self.get_area(key));
      self.pos = (($365) => {
        const $r = [];
        let v;
        for (const $366 of $365) {
          v = $366;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      t = $get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0));
      if ((!$in(t, WALKABLE) && !(($in(t, WATER) && (self.area.kind === "world"))))) {
        self.pos = $b.list(self.area.start);
      }
      if (($get(self.p, "hp") <= 0)) {
        self.resurrect();
      }
      self.say($fmt("Welcome back to %s, %s.", [$get(self.world, "realm"), $get(self.p, "name")]), "quest");
      self.say("Press ? for help.", "info");
      self.layout();
      return null;
    },
    save: function () {
      const self = this;
      let data;
      data = $d(["muted", self.sound.muted, "music_off", self.sound.music_off, "zoom", self.zoom_d, "text", self.text_k]);
      if ($T($getattr(self, "p", null))) {
        $set(data, "game", $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "held", self.held, "returned", $b.sorted(self.returned, null, null), "turn", self.turn, "side", self.side, "key", $b.list(self.area.key), "pos", self.pos, "world_pos", self.world_pos, "seen", pack_bits(self.world_area.seen)]));
      }
      write_saved(data);
      return null;
    },
    quit: function () {
      const self = this;
      self.save();
      self.sound.stop_music();
      self.shell.close();
      return null;
    },
    get_area: function (key) {
      const self = this;
      let area, di, level, d, sx, sy, spots, x, y;
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      if (($get(key, 0) === "town")) {
        area = make_town(self.world, $get(key, 1));
      } else if (($get(key, 0) === "castle")) {
        area = make_castle(self.world);
      } else if (($get(key, 0) === "dungeon")) {
        { const $367 = $get(key, 1), $368 = $get(key, 2);
          di = $367;
          level = $368;
        }
        area = make_dungeon_level(self.world, di, level, self.flags);
        d = $get($get(self.world, "dungeons"), di);
        {
          const $369 = area.start;
          const $370 = $u($369);
          sx = $370[0];
          sy = $370[1];
        }
        spots = (($371) => {
          const $r = [];
          let p;
          for (const $372 of $371) {
            p = $372;
            if (!((($b.abs($sub($get(p, 0), sx)) + $b.abs($sub($get(p, 1), sy))) >= 8))) continue;
            $r.push(p);
          }
          return $r;
        })(area.floor);
        for (const $373 of random.sample(spots, Math.min($b.len(spots), (5 + $mul(2, level))))) {
          const $374 = $u($373);
          x = $374[0];
          y = $374[1];
          $n.append(area.mobs, make_monster(dungeon_monster(d, level), x, y));
        }
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      return area;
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
    leave_to_world: function () {
      const self = this;
      self.cache = (($375) => {
        const $r = new $D();
        let k, v;
        for (const $376 of $375) {
          const $377 = $u($376);
          k = $377[0];
          v = $377[1];
          if (!(($get(k, 0) !== "dungeon"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.say($fmt1("You return to the wilderness of %s.", $get(self.world, "realm")), "info");
      self.enter(self.world_area, self.world_pos);
      return null;
    },
    enter_site: function (kind, i) {
      const self = this;
      let area, d;
      self.world_pos = $b.list(self.pos);
      if ((kind === "town")) {
        area = self.get_area(["town", i]);
        self.say($fmt1("You enter %s.", area.name), "info");
      } else if ((kind === "castle")) {
        area = self.get_area(["castle"]);
        self.say("You enter Castle Canadian. A Mountie salutes.", "info");
      } else {
        d = $get($get(self.world, "dungeons"), i);
        area = self.get_area(["dungeon", i, 1]);
        self.say($fmt1("You climb down into %s.", $get(d, "name")), "info");
        self.enter(area, area.start, "stairs");
        return null;
      }
      self.enter(area, area.start);
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, di, level, area;
      {
        const $378 = self.area.key;
        const $379 = $u($378);
        _ = $379[0];
        di = $379[1];
        level = $379[2];
      }
      if (($add(level, delta) === 0)) {
        self.leave_to_world();
        return null;
      }
      area = self.get_area(["dungeon", di, $add(level, delta)]);
      self.say($fmt("You climb %s to level %d.", [((delta > 0) ? "down" : "up"), $add(level, delta)]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    say: function (text, tag = null) {
      const self = this;
      self.shell.log_add(text, tag);
      return null;
    },
    max_hp: function () {
      const self = this;
      return ($T($get(self.p, "beaver")) ? $min2(BEAVER_HP, $get(self.p, "maxhp")) : $get(self.p, "maxhp"));
    },
    armour_ac: function () {
      const self = this;
      return ($T($get(self.p, "beaver")) ? 0 : $get(ARMOURS, $get(self.p, "armor")).ac);
    },
    the: function (mob) {
      const _self = this;
      return ($T(mob.boss) ? mob.name : ("the " + mob.name));
    },
    on_key: function (ev) {
      const self = this;
      let k;
      if (($T(self.talk) && $T(self.menu) && !$T(self.busy) && !((ev.state & 12)))) {
        k = ev.keysym;
        if ((k === "Up" || k === "KP_Up" || k === "Down" || k === "KP_Down")) {
          self.menu_move(($n.endswith(k, "Up") ? -1 : 1));
          return null;
        }
        if ((k === "Return" || k === "KP_Enter")) {
          self.menu_pick();
          return null;
        }
      }
      k = ev.keysym;
      if (($T(self.talk) && (k === "Escape"))) {
        self.end_talk();
        return null;
      }
      if (($T(self.talk) || $T(self.busy) || (ev.state & 12))) {
        return null;
      }
      self.walking = null;
      if ($T(self.menu)) {
        k = ($n.startswith(k, "KP_") ? $slice(k, 3) : k);
        if ((k === "Up" || k === "w" || k === "Left" || k === "a")) {
          self.menu_move(-1);
        } else if ((k === "Down" || k === "s" || k === "Right" || k === "d" || k === "Tab")) {
          self.menu_move(1);
        } else if ((k === "Return" || k === "space" || k === "KP_Enter")) {
          self.menu_pick();
        } else if (($n.isdigit(k) && (($380) => (1 <= $380) && ($380 <= $b.len($get(self.menu, "items"))))($b.int(k)))) {
          self.menu_pick(($b.int(k) - 1));
        } else {
          self.menu_cancel();
        }
        return null;
      }
      if ($T(self.overlay)) {
        if ($in(self.overlay, PAGED)) {
          if ((k === "Left" || k === "Up" || k === "Prior" || k === "BackSpace" || k === "KP_Left" || k === "KP_Up" || k === "KP_Prior" || k === "a" || k === "w")) {
            self.turn_page(-1);
            return null;
          }
          if (((k === "Escape") || ((self.overlay === "help") && (k === "question" || k === "slash" || k === "?" || k === "/" || k === "h" || k === "H" || k === "F1")))) {
            self.overlay = null;
            self.render();
            return null;
          }
        }
        if (((self.overlay === "won") && (k === "n" || k === "N"))) {
          self.new_game();
        } else if (((k !== "Escape") && $T(self.next_page()))) {
        } else if (((self.overlay !== "won") || (k === "Escape" || k === "Return"))) {
          self.overlay = null;
          self.render();
        }
        return null;
      }
      if ($T(self.aim)) {
        if ($in(k, MOVE_KEYS)) {
          self.fire(...$get(MOVE_KEYS, k));
        } else {
          self.aim = null;
          self.say("Never mind.", "info");
        }
        return null;
      }
      if ($in(k, MOVE_KEYS)) {
        self.move(...$get(MOVE_KEYS, k));
      } else if ((k === "f" || k === "F")) {
        self.ready_sling();
      } else if ((k === "c" || k === "C")) {
        self.choose_spell();
      } else if ((k === "space" || k === "period" || k === "KP_5")) {
        self.wait();
      } else if ((k === "p" || k === "P")) {
        self.drink();
      } else if ((k === "m" || k === "M")) {
        self.toggle_map();
      } else if ((k === "j" || k === "J")) {
        self.journal();
      } else if ((k === "l" || k === "L")) {
        self.blueberry();
      } else if ((k === "question" || k === "slash" || k === "?" || k === "/" || k === "h" || k === "H" || k === "F1")) {
        self.show_help();
      } else if ((k === "v" || k === "V")) {
        self.toggle_mute();
      } else if ((k === "b" || k === "B")) {
        self.toggle_music();
      } else if ((k === "plus" || k === "equal" || k === "+" || k === "=" || k === "KP_Add")) {
        self.zoom(1);
      } else if ((k === "minus" || k === "underscore" || k === "-" || k === "_" || k === "KP_Subtract")) {
        self.zoom(-1);
      } else if ((k === "n" || k === "N")) {
        self.ask_new_game();
      }
      return null;
    },
    move: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, p, water, site, wading, behind;
      if (($T(self.busy) || $T(self.talk) || $T(self.overlay) || $T(self.menu))) {
        return null;
      }
      a = self.area;
      { const $381 = $add($get(self.pos, 0), dx), $382 = $add($get(self.pos, 1), dy);
        x = $381;
        y = $382;
      }
      if (!($T(a.inside(x, y)))) {
        if ($in(a.kind, ["town", "castle"])) {
          self.leave_to_world();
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
      if ((t === "gate")) {
        if ($T(a.keys)) {
          a.keys = (a.keys - 1);
          $set($get(a.grid, y), x, "dfloor");
          self.say("You unlock the gate with your iron key.", "good");
          self.sound.play("door");
          self.end_turn();
        } else {
          self.say("The gate is locked. There must be a key somewhere on this level.", "info");
          self.sound.play("bump");
        }
        return null;
      }
      if (((t === "lair") && !$in("final_quest", self.flags))) {
        self.say("A wall of enchanted ice seals the entrance to Moosedain's lair. Perhaps Lord Canadian knows a way in.", "info");
        self.sound.play("bump");
        return null;
      }
      p = self.p;
      water = ((a.kind === "world") && $in(t, WATER));
      if (($T(water) && !(($T($get(p, "canoe")) || $T($get(p, "beaver")))))) {
        self.say("You need a canoe to go out on the water.", "info");
        self.sound.play("bump");
        return null;
      }
      if ((!$in(t, WALKABLE) && !$T(water))) {
        self.bump();
        return null;
      }
      if (($T(water) && !$in($get($get(a.grid, $get(self.pos, 1)), $get(self.pos, 0)), WATER))) {
        self.say(($T($get(p, "beaver")) ? "You swim out into the water, as beavers do." : "You set your canoe in the water and paddle off."), "info");
      }
      self.pos = [x, y];
      if ($T(water)) {
        self.tally("paddled");
      }
      site = ((a.kind === "world") ? $get(self.world, "sites").get([x, y]) : null);
      if ($T(site)) {
        self.enter_site(...site);
        return null;
      }
      if ((t === "slick")) {
        {
          const $383 = self.slide(dx, dy);
          const $384 = $u($383);
          x = $384[0];
          y = $384[1];
        }
        t = $get($get(a.grid, y), x);
      }
      if ((a.items.get([x, y]) === "donut")) {
        self.eat_donut(x, y);
      }
      if ((t === "stairs_down")) {
        self.change_level(1);
        return null;
      }
      if ((t === "stairs_up")) {
        self.change_level(-1);
        return null;
      }
      if ((t === "inukshuk")) {
        self.visit_inukshuk(x, y);
      } else if ((t === "chest")) {
        self.open_chest(x, y);
      } else if (((t === "swamp") && !($T($get(self.p, "poison"))) && (random.random() < 0.15))) {
        $set(self.p, "poison", true);
        self.say("The swamp's foul vapours poison you!", "bad");
        self.sound.play("hurt");
      }
      wading = ((a.kind === "dungeon") && self.dungeon_step(x, y));
      self.end_turn();
      if (($T(wading) && !$T(self.busy))) {
        self.end_turn();
      }
      return null;
    },
    slide: function (dx, dy) {
      const self = this;
      let a, x, y, moved, nx, ny;
      a = self.area;
      {
        const $385 = self.pos;
        const $386 = $u($385);
        x = $386[0];
        y = $386[1];
      }
      moved = false;
      while (($get($get(a.grid, y), x) === "slick")) {
        { const $387 = $add(x, dx), $388 = $add(y, dy);
          nx = $387;
          ny = $388;
        }
        if ((!($T(a.inside(nx, ny))) || !$in($get($get(a.grid, ny), nx), WALKABLE) || $T(a.mob_at(nx, ny)))) {
          break;
        }
        { const $389 = nx, $390 = ny, $391 = true;
          x = $389;
          y = $390;
          moved = $391;
        }
      }
      self.pos = [x, y];
      if ($T(moved)) {
        self.say("Whee! You slide across the ice.", "info");
      }
      return [x, y];
    },
    dungeon_step: function (x, y) {
      const self = this;
      let a, p, t, tier, dmg;
      { const $392 = self.area, $393 = self.p;
        a = $392;
        p = $393;
      }
      if ((a.items.get([x, y]) === "key")) {
        $del(a.items, [x, y]);
        a.keys = (a.keys + 1);
        self.say("You pick up an iron key.", "gold");
        self.sound.play("gold");
      }
      if (($in([x, y], a.traps) || (a.items.get([x, y]) === "trap"))) {
        a.traps.discard([x, y]);
        $set(a.items, [x, y], "trap");
        self.spring_trap(x, y);
      }
      t = $get($get(a.grid, y), x);
      if ((t === "lava")) {
        tier = $get($get($get(self.world, "dungeons"), $get(a.key, 1)), "tier");
        dmg = $add(random.randint(4, 8), tier);
        { const $394 = p, $395 = "hp"; $set($394, $395, $sub($get($394, $395), dmg)); }
        self.say($fmt1("The lava burns you! (%d)", dmg), "bad");
        self.flash(x, y, "bolt");
        self.sound.play("hurt");
      } else if ((t === "pool")) {
        self.say("You wade through the cold, dark water.", "info");
        return true;
      }
      return false;
    },
    spring_trap: function (x, y) {
      const self = this;
      let a, p, kind, dmg, d, spots, sx, sy;
      { const $396 = self.area, $397 = self.p;
        a = $396;
        p = $397;
      }
      kind = random.choice(["pit", "dart", "alarm"]);
      self.sound.play("hurt");
      if ((kind === "pit")) {
        dmg = $add(random.randint(3, 8), $get(a.key, 2));
        { const $398 = p, $399 = "hp"; $set($398, $399, $sub($get($398, $399), dmg)); }
        self.say($fmt1("A trapdoor! You tumble into a spiked pit. (%d)", dmg), "bad");
        self.flash(x, y);
      } else if ((kind === "dart")) {
        { const $400 = p, $401 = "hp"; $set($400, $401, $sub($get($400, $401), random.randint(1, 3))); }
        $set(p, "poison", true);
        self.say("Click! A poisoned dart strikes you.", "bad");
        self.flash(x, y);
      } else {
        self.say("Click! A bell clangs somewhere in the dark. Monsters come running!", "bad");
        d = $get($get(self.world, "dungeons"), $get(a.key, 1));
        spots = (($402) => {
          const $r = [];
          let s;
          for (const $403 of $402) {
            s = $403;
            if (!(((($404) => (4 <= $404) && ($404 <= 8))(($b.abs($sub($get(s, 0), x)) + $b.abs($sub($get(s, 1), y)))) && !($T(a.mob_at(...s)))))) continue;
            $r.push(s);
          }
          return $r;
        })(a.floor);
        for (const $405 of random.sample(spots, Math.min(2, $b.len(spots)))) {
          const $406 = $u($405);
          sx = $406[0];
          sy = $406[1];
          $n.append(a.mobs, make_monster(dungeon_monster(d, $get(a.key, 2)), sx, sy));
        }
      }
      return null;
    },
    bump: function () {
      const self = this;
      self.say("Blocked!", "info");
      self.sound.play("bump");
      return null;
    },
    end_turn: function () {
      const self = this;
      let p, a, before, now, mob, px, py, tx, ty;
      { const $407 = self.p, $408 = self.area;
        p = $407;
        a = $408;
      }
      before = self.phase();
      self.turn = (self.turn + 1);
      now = self.phase();
      if ((!$eq(now, before) && (a.kind !== "dungeon"))) {
        self.say($get($d(["dawn", "Dawn breaks.", "day", "The sun is up.", "dusk", "The sun is setting.", "night", "Night falls. Beware what walks in the dark."]), now), "info");
      }
      if (((a.kind === "world") || ((a.kind === "dungeon") && ($mod(self.turn, 2) === 0)))) {
        if (($get(p, "food") > 0)) {
          { const $409 = p, $410 = "food"; $set($409, $410, ($get($409, $410) - 1)); }
          if (($get(p, "food") === 0)) {
            self.say("You have run out of food!", "bad");
          } else if (($get(p, "food") === 30)) {
            self.say("Your food is running low.", "bad");
          }
        } else {
          { const $411 = p, $412 = "hp"; $set($411, $412, ($get($411, $412) - 1)); }
          if (($mod(self.turn, 6) === 0)) {
            self.say("You are starving!", "bad");
          }
        }
      }
      if ($T($get(p, "poison"))) {
        { const $413 = p, $414 = "hp"; $set($413, $414, ($get($413, $414) - 1)); }
        if ((random.random() < 0.05)) {
          $set(p, "poison", false);
          self.say("The poison has worn off.", "good");
        }
      } else if ((($get(p, "food") > 0) && ($mod(self.turn, 6) === 0) && $lt($get(p, "hp"), self.max_hp()))) {
        { const $415 = p, $416 = "hp"; $set($415, $416, ($get($415, $416) + 1)); }
      }
      if ((($mod(self.turn, 4) === 0) && $lt($get(p, "mp"), max_mp(p)) && !($T($get(p, "beaver"))))) {
        { const $417 = p, $418 = "mp"; $set($417, $418, ($get($417, $418) + 1)); }
      }
      if (($get(p, "light") > 0)) {
        { const $419 = p, $420 = "light"; $set($419, $420, ($get($419, $420) - 1)); }
        if (($get(p, "light") === 0)) {
          self.say("Your magical light fades.", "info");
        }
      }
      if (($get(p, "hp") <= 0)) {
        self.die();
        return null;
      }
      if ((a.kind === "dungeon")) {
        {
          const $421 = self.pos;
          const $422 = $u($421);
          px = $422[0];
          py = $422[1];
        }
        for (const $423 of $b.list(a.traps)) {
          const $424 = $u($423);
          tx = $424[0];
          ty = $424[1];
          if (((($b.abs($sub(tx, px)) + $b.abs($sub(ty, py))) <= 2) && $lt(random.random(), $mul($get(p, "dex"), 0.015)))) {
            a.traps.discard([tx, ty]);
            $set(a.items, [tx, ty], "trap");
            self.say("You spot a trap!", "info");
          }
        }
      }
      self.render();
      for (const $425 of $b.list(a.mobs)) {
        mob = $425;
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.hostile)) {
          self.monster_act(mob);
          if (($get(p, "hp") <= 0)) {
            self.die();
            return null;
          }
        } else {
          self.wander(mob);
        }
      }
      if ((a.kind === "world")) {
        self.spawn_world();
      } else if ((a.kind === "dungeon")) {
        self.spawn_dungeon();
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
      if (($get(MONSTERS, mob.kind).habitat === "water")) {
        return $in(t, WATER);
      }
      if ((a.kind === "world")) {
        return $in(t, LAND);
      }
      return $in(t, DUNGEON_FLOOR);
    },
    monster_act: function (mob) {
      const self = this;
      let px, py, dx, dy, dist, chase, sx, sy, steps;
      if (($in("slow", mob.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      {
        const $426 = self.pos;
        const $427 = $u($426);
        px = $427[0];
        py = $427[1];
      }
      { const $428 = $sub(px, mob.x), $429 = $sub(py, mob.y);
        dx = $428;
        dy = $429;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if ((mob.flee > 0)) {
        mob.flee = (mob.flee - 1);
        for (const $430 of $slice($b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null), null, 2)) {
          const $431 = $u($430);
          sx = $431[0];
          sy = $431[1];
          if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
            mob.x = $iadd(mob.x, sx);
            mob.y = $iadd(mob.y, sy);
            break;
          }
        }
        return null;
      }
      if ((dist === 1)) {
        self.monster_attack(mob);
        return null;
      }
      if (($in("curse", mob.traits) && !($T($get(self.p, "beaver"))) && (dist <= 5) && $T(self.line_clear(self.area, mob.x, mob.y, px, py)) && (random.random() < 0.3))) {
        self.witch_curse(mob);
        return null;
      }
      if (($in("ranged", mob.traits) && ((dx === 0) || (dy === 0)) && (dist <= 6) && $T(self.line_clear(self.area, mob.x, mob.y, px, py)) && (random.random() < 0.35))) {
        self.monster_ranged(mob);
        return null;
      }
      chase = ((dist <= 10) && ((dist <= 4) || $in([mob.x, mob.y], self.visible)));
      if (($in("erratic", mob.traits) && (random.random() < 0.5))) {
        chase = false;
      }
      if ($T(chase)) {
        steps = $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null);
      } else if ((random.random() < 0.5)) {
        steps = [random.choice(DIRS)];
      } else {
        return null;
      }
      for (const $432 of $slice(steps, null, 2)) {
        const $433 = $u($432);
        sx = $433[0];
        sy = $433[1];
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
          return null;
        }
      }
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
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && ((mob.home == null) || (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 4)))) {
        { const $438 = x, $439 = y;
          mob.x = $438;
          mob.y = $439;
        }
      }
      return null;
    },
    spawn_world: function () {
      const self = this;
      let a, px, py, night, _, ang, r, x, y, t, cx, cy, danger, kind;
      a = self.area;
      {
        const $440 = self.pos;
        const $441 = $u($440);
        px = $441[0];
        py = $441[1];
      }
      a.mobs = (($442) => {
        const $r = [];
        let m;
        for (const $443 of $442) {
          m = $443;
          if (!(((m.goose != null) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 24)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      night = (self.phase() === "night");
      if ((($b.sum((($444) => {
        const $r = [];
        let m;
        for (const $445 of $444) {
          m = $445;
          $r.push(m.hostile);
        }
        return $r;
      })(a.mobs)) >= 6) || (random.random() > ($T(night) ? 0.12 : 0.07)))) {
        return null;
      }
      for (let $446 = 0, $446e = 10; $446 < $446e; $446 += 1) {
        _ = $446;
        ang = $mul($mul(random.random(), 2), math.pi);
        r = random.uniform(6, 10);
        { const $447 = (px + $b.round($mul(r, math.cos(ang)))), $448 = (py + $b.round($mul(r, math.sin(ang))));
          x = $447;
          y = $448;
        }
        if ((!($T(a.inside(x, y))) || $T(a.mob_at(x, y)))) {
          continue;
        }
        t = $get($get(a.grid, y), x);
        {
          const $449 = $get(self.world, "castle");
          const $450 = $u($449);
          cx = $450[0];
          cy = $450[1];
        }
        danger = Math.min(6, ((1 + night) + Math.trunc(Math.floor(math.hypot((x - cx), (y - cy)) / 8))));
        if (((t === "deep") && (random.random() < 0.3))) {
          kind = "serpent";
        } else if (((t === "forest") && (danger >= 2) && (random.random() < 0.25))) {
          kind = "witch";
        } else if ($in(t, LAND)) {
          kind = random.choice((($451) => {
            const $r = [];
            let k, m;
            for (const $452 of $451) {
              const $453 = $u($452);
              k = $453[0];
              m = $453[1];
              if (!(($in(m.habitat, ["world", "both"]) && (((danger - 2) <= m.tier) && (m.tier <= danger))))) continue;
              $r.push(k);
            }
            return $r;
          })(MONSTERS.items()));
        } else {
          continue;
        }
        $n.append(a.mobs, make_monster(kind, x, y));
        return null;
      }
      return null;
    },
    spawn_dungeon: function () {
      const self = this;
      let a, x, y, d;
      a = self.area;
      if ((($b.len(a.mobs) >= 14) || (random.random() > 0.02))) {
        return null;
      }
      {
        const $454 = random.choice(a.floor);
        const $455 = $u($454);
        x = $455[0];
        y = $455[1];
      }
      if (($in([x, y], self.visible) || $T(a.mob_at(x, y)) || $eq([x, y], self.pos))) {
        return null;
      }
      d = $get($get(self.world, "dungeons"), $get(a.key, 1));
      $n.append(a.mobs, make_monster(dungeon_monster(d, $get(a.key, 2)), x, y));
      return null;
    },
    attack: function (mob) {
      const self = this;
      let p, roll, dmg;
      p = self.p;
      roll = ($add(random.randint(1, 20), $get(p, "level")) + Math.floor($get(p, "dex") / 4));
      if ((roll < (10 + mob.defense))) {
        self.say($fmt1("You miss %s.", self.the(mob)), "info");
        self.sound.play("miss");
        return null;
      }
      self.flash(mob.x, mob.y);
      if (((mob.kind === "moosedain") && (($get(p, "weapon") !== "Maple Blade") || $T($get(p, "beaver"))))) {
        self.say("Your blow glances off Moosedain's enchanted hide! Only the Maple Blade can harm him.", "bad");
        self.sound.play("miss");
        return null;
      }
      if ($T($get(p, "beaver"))) {
        dmg = random.randint(...BEAVER_BITE);
      } else {
        dmg = Math.max(1, (random.randint(...$get(WEAPONS, $get(p, "weapon")).dmg) + Math.floor(($get(p, "str") - 10) / 3)));
      }
      mob.hp = $sub(mob.hp, dmg);
      if ((mob.hp > 0)) {
        self.say($fmt("You %s %s. (%d)", [($T($get(p, "beaver")) ? "bite" : "hit"), self.the(mob), dmg]));
        self.sound.play("hit");
        return null;
      }
      self.kill(mob);
      return null;
    },
    tally: function (key, n = 1) {
      const self = this;
      let t;
      t = self.p.setdefault("tally", $d([]));
      $set(t, key, $add(t.get(key, 0), n));
      return null;
    },
    kill: function (mob, verb = "kill") {
      const self = this;
      let p, gold, q, st, d, town;
      p = self.p;
      $n.remove(self.area.mobs, mob);
      self.tally("kills");
      self.tally(("kill:" + mob.name));
      gold = random.randint(0, (Math.floor(mob.xp / 2) + 1));
      if ($T(mob.boss)) {
        gold = $iadd(gold, $mul(50, mob.level));
      }
      { const $456 = p, $457 = "xp"; $set($456, $457, $iadd($get($456, $457), mob.xp)); }
      { const $458 = p, $459 = "gold"; $set($458, $459, $iadd($get($458, $459), gold)); }
      self.say($fmt("You %s %s! (%d xp%s)", [verb, self.the(mob), mob.xp, ($T(gold) ? $fmt1(", %d gold", gold) : "")]), "good");
      self.sound.play("kill");
      for (const $460 of $get(self.world, "side")) {
        q = $460;
        st = self.side.get($get(q, "id"));
        if ((($get(q, "kind") === "hunt") && $eq($get(q, "monster"), mob.kind) && $T(st) && ($get(st, "state") === "active") && $lt($get(st, "count"), $get(q, "count")))) {
          { const $461 = st, $462 = "count"; $set($461, $462, ($get($461, $462) + 1)); }
          town = $get($get($get(self.world, "towns"), $get(q, "town")), "name");
          self.say($fmt("(%d of %d %s for %s in %s%s)", [$get(st, "count"), $get(q, "count"), plural(mob.name), $get(q, "giver"), town, ($eq($get(st, "count"), $get(q, "count")) ? ": return for thy reward" : "")]), "info");
        }
      }
      if ($T(mob.boss)) {
        self.flags.add($fmt1("boss:%d", mob.dungeon));
        d = $get($get(self.world, "dungeons"), mob.dungeon);
        if ($T($get(d, "artifact"))) {
          $n.append(self.held, mob.dungeon);
          self.say($fmt1("You recover %s! Return it to Lord Canadian.", $get(d, "artifact")), "quest");
          self.shell.after(400, $attr(self.sound, "play"), "quest");
        } else if ((mob.kind === "moosedain")) {
          self.flags.add("moosedain_dead");
          self.say("Moosedain the Wicked is no more! Hasten back to Lord Canadian with the news.", "quest");
          self.shell.after(400, $attr(self.sound, "play"), "quest");
        }
        self.save();
      }
      return null;
    },
    monster_attack: function (mob) {
      const self = this;
      let p, ac, dmg;
      p = self.p;
      ac = self.armour_ac();
      if ((($add(random.randint(1, 20), mob.level) + 2) < ((10 + ac) + Math.floor($get(p, "dex") / 5)))) {
        self.say($fmt1("%s misses you.", cap(self.the(mob))), "info");
        return null;
      }
      dmg = Math.max(1, (random.randint(...mob.dmg) - Math.floor(ac / 3)));
      { const $463 = p, $464 = "hp"; $set($463, $464, ($get($463, $464) - dmg)); }
      self.say($fmt("%s hits you! (%d)", [cap(self.the(mob)), dmg]), "bad");
      self.flash(...self.pos);
      self.sound.play("hurt");
      if (($in("poison", mob.traits) && !($T($get(p, "poison"))) && (random.random() < 0.3))) {
        $set(p, "poison", true);
        self.say("You are poisoned!", "bad");
      }
      return null;
    },
    monster_ranged: function (mob) {
      const self = this;
      let p, ac, verb, dmg;
      p = self.p;
      ac = self.armour_ac();
      verb = ((mob.kind === "moosedain") ? "hurls a bolt of dark magic" : ((mob.kind === "dragon") ? "breathes fire" : "hurls fire"));
      self.sound.play("fire");
      if (($add(random.randint(1, 20), mob.level) < ((10 + ac) + Math.floor($get(p, "dex") / 5)))) {
        self.say($fmt("%s %s, but misses.", [cap(self.the(mob)), verb]), "info");
        return null;
      }
      dmg = Math.max(1, (random.randint(...mob.dmg) - Math.floor(ac / 3)));
      { const $465 = p, $466 = "hp"; $set($465, $466, ($get($465, $466) - dmg)); }
      self.say($fmt("%s %s! (%d)", [cap(self.the(mob)), verb, dmg]), "bad");
      $K(self.flash, self, [...self.pos], {tile: "bolt"});
      return null;
    },
    witch_curse: function (mob) {
      const self = this;
      let p;
      p = self.p;
      self.sound.play("fire");
      $K(self.flash, self, [...self.pos], {tile: "bolt"});
      if (($add(random.randint(1, 20), mob.level) < (10 + Math.floor($get(p, "dex") / 4)))) {
        self.say($fmt1("%s points her gnarled staff at you and cackles, but you shake off the spell.", cap(self.the(mob))), "info");
        return null;
      }
      $set(p, "beaver", true);
      self.tally("beaver");
      $set(p, "hp", $min2($get(p, "hp"), BEAVER_HP));
      self.say($fmt1("%s points her gnarled staff at you and cackles... You have been turned into a BEAVER!", cap(self.the(mob))), "bad");
      self.say("You can only bite, you have little strength, and no one understands you. Only Lord Canadian can undo such magic.", "info");
      return null;
    },
    die: function () {
      const self = this;
      self.tally("deaths");
      self.busy = true;
      self.render();
      self.say("You have died...", "bad");
      self.sound.play("death");
      self.shell.after(1800, $attr(self, "revive"));
      return null;
    },
    resurrect: function () {
      const self = this;
      let p;
      p = self.p;
      $set(p, "hp", $get(p, "maxhp"));
      $set(p, "poison", false);
      $set(p, "beaver", false);
      $set(p, "mp", max_mp(p));
      $set(p, "gold", 0);
      $set(p, "food", $max2($get(p, "food"), 100));
      self.cache = (($469) => {
        const $r = new $D();
        let k, v;
        for (const $470 of $469) {
          const $471 = $u($470);
          k = $471[0];
          v = $471[1];
          if (!(($get(k, 0) !== "dungeon"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.world_pos = $b.list($get(self.world, "castle"));
      self.area = self.get_area(["castle"]);
      self.pos = [16, 6];
      return null;
    },
    revive: function () {
      const self = this;
      self.resurrect();
      self.busy = false;
      self.say("A warm light surrounds you... Lord Canadian has resurrected you. \"Sorry about that, eh!\" Your gold, alas, is lost.", "quest");
      self.enter(self.area, self.pos, "level");
      return null;
    },
    open_chest: function (x, y) {
      const self = this;
      let qid, _, di, level, key, rng, d, gold, msg, q;
      qid = self.area.errand_chests.get([x, y]);
      if ((qid != null)) {
        q = $get($get(self.world, "side"), $b.int(qid));
        self.flags.add(("item:" + qid));
        $set($get(self.area.grid, y), x, "dfloor");
        self.say($fmt("Inside the chest you find %s! %s in %s will be glad to see it.", [$get(q, "item"), $get(q, "giver"), $get($get($get(self.world, "towns"), $get(q, "town")), "name")]), "quest");
        self.sound.play("gold");
        return null;
      }
      {
        const $472 = self.area.key;
        const $473 = $u($472);
        _ = $473[0];
        di = $473[1];
        level = $473[2];
      }
      key = $fmt("chest:%d:%d:%d,%d", [di, level, x, y]);
      self.flags.add(key);
      $set($get(self.area.grid, y), x, "dfloor");
      rng = random.Random($fmt("%s:%s", [$get(self.world, "seed"), key]));
      d = $get($get(self.world, "dungeons"), di);
      gold = $mul(rng.randint(10, 30), $add($get(d, "tier"), level));
      { const $474 = self.p, $475 = "gold"; $set($474, $475, $iadd($get($474, $475), gold)); }
      msg = $fmt1("You open the chest and find %d gold", gold);
      if ((rng.random() < 0.3)) {
        { const $476 = self.p, $477 = "potions"; $set($476, $477, ($get($476, $477) + 1)); }
        msg = $iadd(msg, " and a healing potion");
      }
      self.say((msg + "!"), "gold");
      self.sound.play("gold");
      return null;
    },
    open_menu: function (title, items, cancel = null) {
      const self = this;
      self.menu = $d(["title", title, "items", items, "sel", 0, "cancel", cancel]);
      self.render();
      return null;
    },
    menu_move: function (d) {
      const self = this;
      let m;
      m = self.menu;
      $set(m, "sel", $mod($add($get(m, "sel"), d), $b.len($get(m, "items"))));
      self.render();
      return null;
    },
    menu_pick: function (i = null) {
      const self = this;
      let m, page;
      if ((i === "up" || i === "down")) {
        m = self.menu;
        page = m.get("page", 1);
        $set(m, "sel", $max2(0, $min2(($b.len($get(m, "items")) - 2), $add($get(m, "sel"), ((i === "down") ? page : -page)))));
        self.render();
        return null;
      }
      { const $478 = self.menu, $479 = null;
        m = $478;
        self.menu = $479;
      }
      self.render();
      $get($get($get(m, "items"), ((i == null) ? $get(m, "sel") : i)), 1)();
      return null;
    },
    menu_cancel: function () {
      const self = this;
      let m;
      { const $480 = self.menu, $481 = null;
        m = $480;
        self.menu = $481;
      }
      self.render();
      if ($T($get(m, "cancel"))) {
        $get(m, "cancel")();
      }
      return null;
    },
    draw_menu: function () {
      const self = this;
      let scr, m, W, H, size, f, bold, rh, labels, title, tw, bw, th, fit, n_items, bh, x0, y0, n, i, label, shown, page, first, ry;
      { const $482 = self.screen, $483 = self.menu;
        scr = $482;
        m = $483;
      }
      {
        const $484 = scr.size();
        const $485 = $u($484);
        W = $485[0];
        H = $485[1];
      }
      size = ($T(ANDROID) ? 16 : 14);
      { const $486 = F("Helvetica", size), $487 = F("Helvetica", size, "bold");
        f = $486;
        bold = $487;
      }
      rh = $add(scr.linespace(f), S(($T(ANDROID) ? 16 : 10)));
      labels = (($488) => {
        const $r = [];
        let label, _;
        for (const $489 of $488) {
          const $490 = $u($489);
          label = $490[0];
          _ = $490[1];
          $r.push(label);
        }
        return $r;
      })($get(m, "items"));
      title = $get(m, "title");
      tw = scr.measure(bold, title);
      bw = Math.min((W - 20), ($b.max($add((($491) => {
        const $r = [];
        let t;
        for (const $492 of $491) {
          t = $492;
          $r.push(scr.measure(f, t));
        }
        return $r;
      })(labels), [tw])) + 40));
      if ((tw > (bw - 40))) {
        title = $n.join("\n", wrap(title, Math.max(20, Math.floor(($b.len(title) * (bw - 40)) / tw))));
      }
      th = $mul(($n.count(title, "\n") + 1), rh);
      fit = Math.max(1, Math.floor($sub($sub(H, $mul(2, rh)), th) / rh));
      n_items = $b.len(labels);
      if ((n_items <= fit)) {
        shown = $b.list($b.enumerate(labels));
      } else {
        page = Math.max(1, (fit - 3));
        $set(m, "page", page);
        first = Math.max(0, Math.min(($get(m, "sel") - Math.floor(page / 2)), ((n_items - 1) - page)));
        shown = $add($add([["up", (first ? "▲ more" : "")]], (() => {
          const $r = [];
          let i;
          for (let $494 = first, $494e = (first + page); $494 < $494e; $494 += 1) {
            i = $494;
            $r.push([i, $get(labels, i)]);
          }
          return $r;
        })()), [["down", (((first + page) < (n_items - 1)) ? "▼ more" : "")], [(n_items - 1), $get(labels, -1)]]);
      }
      bh = ($add($mul($b.len(shown), rh), th) + 16);
      { const $495 = Math.floor((W - bw) / 2), $496 = Math.max(8, Math.floor((H - bh) / 2));
        x0 = $495;
        y0 = $496;
      }
      $K(scr.rect, scr, [x0, y0, (x0 + bw), (y0 + bh)], {fill: PANEL, outline: ACCENT, width: 2});
      $K(scr.text, scr, [(x0 + 20), ((y0 + 8) + Math.floor(th / 2)), title, bold, ACCENT], {anchor: "w"});
      self.menu_rows = [];
      { let $499n = 0; for (const $499 of shown) {
        n = $499n++;
        const $500 = $u($499);
        i = $500[0];
        label = $500[1];
        ry = (((y0 + 8) + th) + $mul(n, rh));
        if ($eq(i, $get(m, "sel"))) {
          $K(scr.rect, scr, [(x0 + 6), ry, ((x0 + bw) - 6), (ry + rh)], {fill: "#3a2f1c"});
        }
        if (typeof i === "string") {
          if ($T(label)) {
            scr.text((x0 + Math.floor(bw / 2)), (ry + Math.floor(rh / 2)), label, f, ACCENT);
            $n.append(self.menu_rows, [x0, ry, (x0 + bw), (ry + rh), i]);
          }
          continue;
        }
        $K(scr.text, scr, [(x0 + 20), (ry + Math.floor(rh / 2)), label, f, INK], {anchor: "w"});
        $n.append(self.menu_rows, [x0, ry, (x0 + bw), (ry + rh), i]);
      } }
      return null;
    },
    on_tap: function (ev) {
      const self = this;
      let cols, rows, ox, oy, ts, tx, ty, dx, dy, step, x0, y0, x1, y1, i;
      self.walking = null;
      if ($T(self.menu)) {
        for (const $503 of self.menu_rows) {
          const $504 = $u($503);
          x0 = $504[0];
          y0 = $504[1];
          x1 = $504[2];
          y1 = $504[3];
          i = $504[4];
          if ((($le(x0, ev.x) && $le(ev.x, x1)) && ($le(y0, ev.y) && $le(ev.y, y1)))) {
            self.menu_pick(i);
            return null;
          }
        }
        if (!$T(self.talk)) {
          self.menu_cancel();
        }
        return null;
      }
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ($T(self.overlay)) {
        if ($T(self.next_page())) {
          return null;
        }
        if ((self.overlay === "won")) {
          self.action_menu();
        } else {
          self.overlay = null;
          self.render();
        }
        return null;
      }
      {
        const $505 = self.view;
        const $506 = $u($505);
        cols = $506[0];
        rows = $506[1];
        ox = $506[2];
        oy = $506[3];
        ts = $506[4];
      }
      tx = (($get(self.pos, 0) - Math.floor(cols / 2)) + Math.floor($sub(ev.x, ox) / ts));
      ty = (($get(self.pos, 1) - Math.floor(rows / 2)) + Math.floor($sub(ev.y, oy) / ts));
      { const $507 = (tx - $get(self.pos, 0)), $508 = (ty - $get(self.pos, 1));
        dx = $507;
        dy = $508;
      }
      step = ((Math.abs(dx) >= Math.abs(dy)) ? [((dx > 0) ? 1 : -1), 0] : [0, ((dy > 0) ? 1 : -1)]);
      if ($T(self.aim)) {
        if ($eq([dx, dy], [0, 0])) {
          self.aim = null;
          self.say("Never mind.", "info");
        } else {
          self.fire(...step);
        }
      } else if ($eq([dx, dy], [0, 0])) {
        self.wait();
      } else if (((Math.abs(dx) + Math.abs(dy)) === 1)) {
        self.move(dx, dy);
      } else {
        self.walk_to(tx, ty);
      }
      return null;
    },
    passable: function (x, y, goal) {
      const self = this;
      let a, p, t;
      { const $509 = self.area, $510 = self.p;
        a = $509;
        p = $510;
      }
      if (!($T(a.inside(x, y)))) {
        return false;
      }
      if ($eq([x, y], goal)) {
        return true;
      }
      t = $get($get(a.grid, y), x);
      if (($T(a.mob_at(x, y)) || (a.items.get([x, y]) === "trap"))) {
        return false;
      }
      if (((a.kind === "world") && $in(t, WATER))) {
        return $or($get(p, "canoe"), () => $get(p, "beaver"));
      }
      return ($in(t, WALKABLE) && !(t === "town" || t === "castle" || t === "dungeon" || t === "lair" || t === "stairs_up" || t === "stairs_down" || t === "lava"));
    },
    walk_to: function (tx, ty) {
      const self = this;
      let start, goal, prev, q, path, x, y, dx, dy, n;
      { const $511 = $b.tuple(self.pos), $512 = [tx, ty];
        start = $511;
        goal = $512;
      }
      prev = $d([start, null]);
      q = deque([start]);
      while (($T(q) && !$in(goal, prev))) {
        {
          const $513 = q.popleft();
          const $514 = $u($513);
          x = $514[0];
          y = $514[1];
        }
        if ((($b.abs($sub(x, $get(start, 0))) + $b.abs($sub(y, $get(start, 1)))) > 40)) {
          continue;
        }
        for (const $515 of DIRS) {
          const $516 = $u($515);
          dx = $516[0];
          dy = $516[1];
          n = [$add(x, dx), $add(y, dy)];
          if ((!$in(n, prev) && $T(self.passable($get(n, 0), $get(n, 1), goal)))) {
            $set(prev, n, [x, y]);
            $n.append(q, n);
          }
        }
      }
      if (!$in(goal, prev)) {
        self.say("You can't find a way there.", "info");
        return null;
      }
      path = [];
      while (!$eq(goal, start)) {
        $n.append(path, goal);
        goal = $get(prev, goal);
      }
      self.walking = $slice(path, null, null, -1);
      self.walk_area = self.area;
      self.walk_seen = self.hostiles_in_view();
      self.walk_step();
      return null;
    },
    hostiles_in_view: function () {
      const self = this;
      return (($517) => {
        const $r = new $S();
        let m;
        for (const $518 of $517) {
          m = $518;
          if (!(($T(m.hostile) && $in([m.x, m.y], self.visible)))) continue;
          $r.add($b.id(m));
        }
        return $r;
      })(self.area.mobs);
    },
    walk_step: function () {
      const self = this;
      let x, y, before;
      if ((!$T(self.walking) || $T(self.busy) || $T(self.talk) || $T(self.menu) || $T(self.overlay) || (self.area !== self.walk_area))) {
        self.walking = null;
        return null;
      }
      {
        const $519 = $n.pop(self.walking, 0);
        const $520 = $u($519);
        x = $520[0];
        y = $520[1];
      }
      before = $b.tuple(self.pos);
      self.move($sub(x, $get(before, 0)), $sub(y, $get(before, 1)));
      if ((!$eq($b.tuple(self.pos), [x, y]) || $T($sub(self.hostiles_in_view(), self.walk_seen)))) {
        self.walking = null;
        return null;
      }
      if ($T(self.walking)) {
        self.shell.after(110, $attr(self, "walk_step"));
      }
      return null;
    },
    wait: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk) || $T(self.overlay) || $T(self.menu))) {
        return null;
      }
      self.say("You wait.", "info");
      self.end_turn();
      return null;
    },
    action_menu: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      self.overlay = null;
      self.open_menu("Penultimate", [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["Blueberry (to do, and thy particulars)", $attr(self, "blueberry")], ["Journal", $attr(self, "journal")], ["Zoom in", (() => self.zoom(1))], ["Zoom out", (() => self.zoom(-1))], ["Bigger text", (() => self.text_size(1))], ["Smaller text", (() => self.text_size(-1))], [$fmt1("Sound effects: %s", ($T(self.sound.muted) ? "off" : "on")), $attr(self, "toggle_mute")], [$fmt1("Music: %s", ($T(self.sound.music_off) ? "off" : "on")), $attr(self, "toggle_music")], ["New game", $attr(self, "ask_new_game")], ["Quit (the game is saved)", $attr(self, "quit")], ["Back to the game", (() => null)]]);
      return null;
    },
    choose_spell: function () {
      const self = this;
      let p;
      if (($T(self.busy) || $T(self.talk) || $T(self.overlay) || $T(self.menu))) {
        return null;
      }
      p = self.p;
      if ($T($get(p, "beaver"))) {
        self.say("You chitter the magic words, but beavers can't cast spells.", "info");
        return null;
      }
      if (!($T($get(p, "spells")))) {
        self.say("You know no spells. The mages in the towns sell spellbooks.", "info");
        return null;
      }
      self.open_menu($fmt1("Cast which spell? (you have %d MP)", $get(p, "mp")), (($521) => {
        const $r = [];
        let i, n;
        for (const $522 of $521) {
          const $523 = $u($522);
          i = $523[0];
          n = $523[1];
          $r.push([$fmt("%d) %s  (%d MP): %s", [i, n, $get(SPELLS, n).mp, $get(SPELLS, n).desc]), (($n) => ((n = $n) => self.cast(n)))(n)]);
        }
        return $r;
      })($b.enumerate($get(p, "spells"), 1)), (() => self.say("Never mind.", "info")));
      return null;
    },
    cast: function (name) {
      const self = this;
      let p, a, sp, heal, px, py, fled, m;
      { const $524 = self.p, $525 = self.area;
        p = $524;
        a = $525;
      }
      sp = $get(SPELLS, name);
      if ($lt($get(p, "mp"), sp.mp)) {
        self.say($fmt("You haven't the magic for %s (%d MP).", [name, sp.mp]), "info");
        return null;
      }
      if (((name === "Cure") && !($T($get(p, "poison"))))) {
        self.say("You are not poisoned.", "info");
        return null;
      }
      if (((name === "Portage") && (a.kind === "castle"))) {
        self.say("You are already at Castle Canadian.", "info");
        return null;
      }
      if ($T(sp.aimed)) {
        self.aim = $d(["spell", name]);
        self.say($fmt1("Cast %s in which direction?", name), "info");
        return null;
      }
      { const $526 = p, $527 = "mp"; $set($526, $527, $sub($get($526, $527), sp.mp)); }
      self.sound.play("spell");
      if ((name === "Heal")) {
        heal = $min2($sub(self.max_hp(), $get(p, "hp")), (8 + $get(p, "int")));
        { const $528 = p, $529 = "hp"; $set($528, $529, $iadd($get($528, $529), heal)); }
        self.say($fmt1("Warmth flows through you. (+%d)", heal), "good");
      } else if ((name === "Cure")) {
        $set(p, "poison", false);
        self.say("The poison leaves your blood.", "good");
      } else if ((name === "Light")) {
        $set(p, "light", 150);
        self.say("A soft, magical glow surrounds you.", "good");
      } else if ((name === "Sorry")) {
        {
          const $530 = self.pos;
          const $531 = $u($530);
          px = $531[0];
          py = $531[1];
        }
        fled = (($532) => {
          const $r = [];
          let m;
          for (const $533 of $532) {
            m = $533;
            if (!(($T(m.hostile) && !$T(m.boss) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 5)))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
        for (const $534 of fled) {
          m = $534;
          m.flee = 8;
        }
        if ($T(fled)) {
          self.say($fmt("\"Sorry! So sorry! Terribly sorry!\" Touched by your apology, %s %s off.", [$n.join(", ", (($535) => {
            const $r = [];
            let m;
            for (const $536 of $535) {
              m = $536;
              $r.push(self.the(m));
            }
            return $r;
          })(fled)), (($b.len(fled) === 1) ? "runs" : "run")]), "good");
        } else {
          self.say("You apologise to no one in particular. It feels nice, anyway.", "info");
        }
      }
      if ((name !== "Portage")) {
        self.tally("spells");
      }
      if ((name === "Portage")) {
        self.tally("spells");
        self.say("You hoist your pack, take a deep breath... and find yourself at the gates of Castle Canadian.", "quest");
        self.cache = (($537) => {
          const $r = new $D();
          let k, v;
          for (const $538 of $537) {
            const $539 = $u($538);
            k = $539[0];
            v = $539[1];
            if (!(($get(k, 0) !== "dungeon"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        self.world_pos = $b.list($get(self.world, "castle"));
        self.enter(self.get_area(["castle"]), [16, 21], "spell");
        return null;
      }
      self.end_turn();
      return null;
    },
    ready_sling: function () {
      const self = this;
      let p;
      if (($T(self.busy) || $T(self.talk) || $T(self.overlay) || $T(self.menu))) {
        return null;
      }
      p = self.p;
      if ($T($get(p, "beaver"))) {
        self.say("Your little paws can't work a sling.", "info");
      } else if (!($T($get(p, "sling")))) {
        self.say("You have no sling. Outfitters sell them.", "info");
      } else if (($get(p, "pucks") <= 0)) {
        self.say("You are out of hockey pucks!", "info");
      } else {
        self.aim = $d(["puck", true]);
        self.say("Fire a puck in which direction?", "info");
      }
      return null;
    },
    fire: function (dx, dy) {
      const self = this;
      let p, a, aim, path, x, y, _, target, tile, reach, dmg, skill, t;
      { const $540 = self.p, $541 = self.area;
        p = $540;
        a = $541;
      }
      { const $542 = self.aim, $543 = null;
        aim = $542;
        self.aim = $543;
      }
      self.tally(($in("spell", aim) ? "spells" : "pucks"));
      if ((aim.get("spell") === "Donutify")) {
        { const $544 = p, $545 = "mp"; $set($544, $545, $sub($get($544, $545), $get(SPELLS, "Donutify").mp)); }
        self.sound.play("spell");
        { const $546 = "zap", $547 = BOLT_RANGE, $548 = 0, $549 = 0;
          tile = $546;
          reach = $547;
          dmg = $548;
          skill = $549;
        }
      } else if ($in("spell", aim)) {
        { const $550 = p, $551 = "mp"; $set($550, $551, $sub($get($550, $551), $get(SPELLS, $get(aim, "spell")).mp)); }
        self.sound.play("spell");
        { const $552 = "frost", $553 = BOLT_RANGE;
          tile = $552;
          reach = $553;
        }
        dmg = (random.randint(...BOLT_DMG) + Math.floor($get(p, "int") / 3));
        skill = Math.floor($get(p, "int") / 3);
      } else {
        { const $554 = p, $555 = "pucks"; $set($554, $555, ($get($554, $555) - 1)); }
        self.sound.play("throw");
        { const $556 = "puck", $557 = PUCK_RANGE;
          tile = $556;
          reach = $557;
        }
        dmg = Math.max(1, (random.randint(...PUCK_DMG) + Math.floor(($get(p, "dex") - 10) / 2)));
        skill = Math.floor($get(p, "dex") / 3);
      }
      { const $558 = [], $559 = self.pos;
        path = $558;
        const $560 = $u($559);
        x = $560[0];
        y = $560[1];
      }
      for (let $561 = 0, $561e = reach; $561 < $561e; $561 += 1) {
        _ = $561;
        { const $562 = $add(x, dx), $563 = $add(y, dy);
          x = $562;
          y = $563;
        }
        if (!($T(a.inside(x, y)))) {
          break;
        }
        t = $get($get(a.grid, y), x);
        if (($in(t, a.opaque) || (!$in(t, WALKABLE) && !$in(t, WATER)))) {
          break;
        }
        $n.append(path, [x, y]);
        if ($T(a.mob_at(x, y))) {
          break;
        }
      }
      target = ($T(path) ? a.mob_at(...$get(path, -1)) : null);
      self.busy = true;
      self.fly(path, tile, (() => self.missile_hit(target, tile, dmg, skill)));
      return null;
    },
    fly: function (path, tile, done) {
      const self = this;
      let cols, rows, ox, oy, ts, x, y, i, j;
      {
        const $564 = self.view;
        const $565 = $u($564);
        cols = $565[0];
        rows = $565[1];
        ox = $565[2];
        oy = $565[3];
        ts = $565[4];
      }
      if (!$T(path)) {
        self.screen.sprite("missile", 0, 0, null);
        done();
        return null;
      }
      {
        const $566 = $get(path, 0);
        const $567 = $u($566);
        x = $567[0];
        y = $567[1];
      }
      { const $568 = ($sub(x, $get(self.pos, 0)) + Math.floor(cols / 2)), $569 = ($sub(y, $get(self.pos, 1)) + Math.floor(rows / 2));
        i = $568;
        j = $569;
      }
      self.screen.sprite("missile", $add(ox, $mul(i, ts)), $add(oy, $mul(j, ts)), tile);
      self.shell.after(35, $attr(self, "fly"), $slice(path, 1), tile, done);
      return null;
    },
    missile_hit: function (mob, tile, dmg, skill) {
      const self = this;
      let what;
      self.busy = false;
      if ((tile === "zap")) {
        self.donutify(mob);
        self.end_turn();
        return null;
      }
      what = ((tile === "puck") ? "puck" : "bolt of frost");
      if ((mob == null)) {
        self.say($fmt("The %s %s.", [what, ((tile === "puck") ? "clatters away" : "fizzles out")]), "info");
      } else if (!$T(mob.hostile)) {
        self.say($fmt("The %s bounces off %s. \"Ow! Sorry!\"", [what, mob.title]), "info");
      } else if (($add($add(random.randint(1, 20), $get(self.p, "level")), skill) < (10 + mob.defense))) {
        self.say($fmt("The %s misses %s.", [what, self.the(mob)]), "info");
      } else if (((mob.kind === "moosedain") && ((tile === "puck") || ($get(self.p, "weapon") !== "Maple Blade")))) {
        self.flash(mob.x, mob.y);
        self.say($fmt("The %s glances off Moosedain's enchanted hide!%s", [what, ((tile === "puck") ? "" : " Perhaps with the Maple Blade in hand...")]), "bad");
      } else {
        self.flash(mob.x, mob.y);
        mob.hp = $sub(mob.hp, dmg);
        if ((mob.hp > 0)) {
          self.say($fmt("The %s hits %s. (%d)", [what, self.the(mob), dmg]));
          self.sound.play("hit");
        } else {
          self.kill(mob);
        }
      }
      self.end_turn();
      return null;
    },
    donutify: function (mob) {
      const self = this;
      let a, x, y;
      a = self.area;
      if ((mob == null)) {
        self.say("A shower of sprinkles patters harmlessly to the ground.", "info");
        return null;
      }
      if ($T(mob.lord)) {
        self.npc_say(mob, "Ha! Nice try, eh. Sprinkles in my beard again...");
        return null;
      }
      if ((mob.goose != null)) {
        self.say($fmt1("The spell bounces off %s. Geese are immune to everything.", mob.name), "info");
        return null;
      }
      if (($T(mob.hostile) && ($T(mob.boss) || (mob.level > DONUT_TIER)))) {
        self.flash(mob.x, mob.y, "zap");
        self.say($fmt1("%s is too mighty to be donutified, and shakes off the sprinkles.", cap(self.the(mob))), "bad");
        return null;
      }
      { const $570 = mob.x, $571 = mob.y;
        x = $570;
        y = $571;
      }
      if ($T(mob.hostile)) {
        self.tally("donuts");
        self.kill(mob, "donutify");
      } else {
        $n.remove(a.mobs, mob);
        self.say($fmt1("Poof! %s turns into a giant donut. Somewhere, a Mountie frowns.", ($T(mob.known) ? mob.name : cap(mob.title))), "bad");
        self.sound.play("kill");
      }
      $set(a.items, [x, y], "donut");
      self.flash(x, y, "zap");
      return null;
    },
    eat_donut: function (x, y) {
      const self = this;
      $del(self.area.items, [x, y]);
      { const $572 = self.p, $573 = "food"; $set($572, $573, ($get($572, $573) + DONUT_FOOD)); }
      self.say($fmt1("You eat the giant donut. Delicious! (+%d food)", DONUT_FOOD), "good");
      self.sound.play("potion");
      return null;
    },
    visit_inukshuk: function (x, y) {
      const self = this;
      let key, p, rng, gold, extra;
      key = $fmt("inuk:%d,%d", [x, y]);
      if ($in(key, self.flags)) {
        self.say("The inukshuk stands silent, pointing the way home.", "info");
        return null;
      }
      self.flags.add(key);
      self.tally("inukshuks");
      p = self.p;
      rng = random.Random($fmt("%s:%s", [$get(self.world, "seed"), key]));
      gold = rng.randint(60, 160);
      { const $574 = p, $575 = "gold"; $set($574, $575, $iadd($get($574, $575), gold)); }
      { const $576 = p, $577 = "potions"; $set($576, $577, ($get($576, $577) + 1)); }
      { const $578 = p, $579 = "xp"; $set($578, $579, ($get($578, $579) + 40)); }
      extra = "";
      if ($T($get(p, "sling"))) {
        { const $580 = p, $581 = "pucks"; $set($580, $581, ($get($580, $581) + 10)); }
        extra = ", ten hockey pucks";
      }
      self.say($fmt("An inukshuk stands here, built by travellers long ago. Beneath its stones you find %d gold%s and a healing potion. (+40 xp)", [gold, extra]), "gold");
      self.sound.play("gold");
      return null;
    },
    drink: function () {
      const self = this;
      let p, heal;
      if (($T(self.busy) || $T(self.talk) || $T(self.overlay) || $T(self.menu))) {
        return null;
      }
      p = self.p;
      if (($get(p, "potions") <= 0)) {
        self.say("You have no potions!", "info");
        return null;
      }
      { const $582 = p, $583 = "potions"; $set($582, $583, ($get($582, $583) - 1)); }
      self.tally("potions");
      heal = $min2($sub(self.max_hp(), $get(p, "hp")), (15 + $mul(5, $get(p, "level"))));
      { const $584 = p, $585 = "hp"; $set($584, $585, $iadd($get($584, $585), heal)); }
      $set(p, "poison", false);
      self.say($fmt1("You drink a healing potion. (+%d)", heal), "good");
      self.sound.play("potion");
      self.end_turn();
      return null;
    },
    speaker: function (mob) {
      const self = this;
      return ($T(mob.known) ? mob.name : cap(mob.title));
    },
    npc_say: function (mob, text) {
      const self = this;
      self.say($fmt("%s says: %s", [self.speaker(mob), text]), "talk");
      self.heard = re.findall("\\b[A-Z]{3,}\\b", text);
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let greet, st;
      if ((mob.goose != null)) {
        self.catch_goose(mob);
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      if (($T($get(self.p, "beaver")) && !$T(mob.lord))) {
        self.beaver_talk(mob);
        return null;
      }
      if ($T(mob.lord)) {
        self.lord_greet(mob);
        if ((self.overlay === "won")) {
          self.end_talk();
        } else {
          self.talk_menu();
        }
        return null;
      }
      self.say($fmt1("You meet %s.", mob.title), "info");
      greet = mob.greet;
      if ((mob.quest != null)) {
        st = self.side.get(mob.quest);
        greet = (($T(st) && ($get(st, "state") === "done")) ? random.choice(GREETINGS) : ($T(st) ? "Oh, it's thee! Any luck with my errand?" : greet));
      }
      self.npc_say(mob, ($T(self.closed(mob)) ? "Oh! We're closed for the night, sorry. Come back in the morning." : greet));
      if ((mob.recipient != null)) {
        self.deliver(mob);
      }
      if (((mob.quest != null) && (self.side.get(mob.quest, $d([])).get("state") === "active") && $T(self.errand_ready(mob.quest)))) {
        self.finish_errand(mob);
      }
      if (!$in("talked", self.flags)) {
        self.flags.add("talked");
        self.say("(Choose what to ask about with the arrow keys and Return, or type a word such as NAME, JOB or NEWS and press Return. BYE, or Escape, ends the conversation.)", "info");
      }
      self.talk_menu();
      return null;
    },
    beaver_talk: function (mob) {
      const self = this;
      let line;
      self.talk = null;
      self.shell.hide_entry();
      self.say($fmt1("You squeak and chitter at %s.", mob.title), "info");
      if ($T(mob.shop)) {
        line = "No beavers in the shop, please! Sorry, little fellow.";
      } else if ((mob.tile === "guard")) {
        line = "Move along, little beaver. Unless... art thou trying to tell me something? Lord Canadian would know.";
      } else {
        line = random.choice(BEAVER_LINES);
        if ($in("%s", line)) {
          line = $mod(line, $get(self.world, "realm"));
        }
      }
      self.npc_say(mob, line);
      self.render();
      return null;
    },
    closed: function (mob) {
      const self = this;
      return ((mob.shop != null) && (self.phase() === "night") && !$in($get(mob.shop, "kind"), ["inn", "tavern"]));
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
        items = (($587) => {
          const $r = [];
          let i, label, price, _;
          for (const $588 of $587) {
            const $589 = $u($588);
            i = $589[0];
            const $590 = $u($589[1]);
            label = $590[0];
            price = $590[1];
            _ = $590[2];
            _ = $590[3];
            $r.push([$fmt("%d) %s, %d gold", [i, label, price]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have %d gold)", $get(self.p, "gold")), items, (() => self.choose_words("")));
        return null;
      }
      words = ["NAME", "JOB"];
      if ($T(mob.lord)) {
        words = $iadd(words, ["QUEST", "MOOSEDAIN", "LEVEL"]);
      } else {
        words = $iadd(words, $add($add(["NEWS"], ($T(mob.shop) ? ["BUY"] : [])), ((mob.quest != null) ? ["HELP"] : [])));
      }
      for (const $591 of $getattr(self, "heard", [])) {
        w = $591;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu((!$T(mob.known) ? $fmt1("Ask %s about:", $n.lower(self.speaker(mob))) : $fmt1("Ask %s about:", mob.name)), (($592) => {
        const $r = [];
        let w;
        for (const $593 of $592) {
          w = $593;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    choose_words: function (w) {
      const self = this;
      self.say(("> " + ($T(w) ? w : "nothing")), "you");
      self.converse($n.lower(w));
      self.talk_menu();
      return null;
    },
    end_talk: function () {
      const self = this;
      self.menu = null;
      self.talk = null;
      self.shell.hide_entry();
      if ($b.hasattr(self, "p")) {
        self.render();
      }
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
      self.say(("> " + ($T(text) ? text : "bye")), "you");
      self.converse($n.lower(text));
      self.talk_menu();
      return null;
    },
    converse: function (w) {
      const self = this;
      let t, mob, reply;
      t = self.talk;
      mob = $get(t, "mob");
      if (($get(t, "mode") === "buy")) {
        $set(t, "mode", "kw");
        self.shell.set_prompt("Your interest:");
        if ($n.isdigit(w)) {
          self.buy(mob, $b.int(w));
          return null;
        }
        if (!$T(w)) {
          self.npc_say(mob, "Anything else, then?");
          return null;
        }
      }
      if ($in($slice(w, null, 4), ["sorr", "apol", "pard", "excu"])) {
        self.tally("sorry");
      }
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        self.npc_say(mob, ($T(mob.lord) ? "Safe travels, and mind the geese!" : random.choice(BYES)));
        self.end_talk();
        return null;
      }
      if ($n.startswith(w, "name")) {
        mob.known = true;
      }
      if (((mob.quest != null) && $in($slice($get($n.split(w), 0), null, 4), ERRAND_WORDS))) {
        self.errand(mob);
        self.render_chrome();
        return null;
      }
      if ($T(mob.lord)) {
        reply = self.lord_reply(w);
      } else if (($T(mob.shop) && $in($slice(w, null, 3), ["buy", "pur", "sho", "war", "goo"]))) {
        if ($T(self.closed(mob))) {
          self.npc_say(mob, "Sorry, we're closed for the night. Come back in the morning, eh!");
          return null;
        }
        self.list_offers(mob);
        return null;
      } else {
        reply = (($594) => {
          let k, v;
          for (const $595 of $594) {
            const $596 = $u($595);
            k = $596[0];
            v = $596[1];
            if (!($eq($slice(k, null, 4), $slice($get($n.split(w), 0), null, 4)))) continue;
            return v;
          }
          return null;
        })(mob.talk.items());
      }
      self.npc_say(mob, ($T(reply) ? reply : random.choice(["Sorry, I can't help thee with that.", "I don't know anything about that, sorry.", "Hmm? Sorry, I'm not sure what thou meanest."])));
      self.render_chrome();
      return null;
    },
    release_geese: function () {
      const self = this;
      let a, q, g;
      a = self.world_area;
      a.mobs = (($597) => {
        const $r = [];
        let m;
        for (const $598 of $597) {
          m = $598;
          if (!((m.goose == null))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $599 of $get(self.world, "side")) {
        q = $599;
        if ((($get(q, "kind") === "goose") && !$in(("goose:" + $get(q, "id")), self.flags) && (self.side.get($get(q, "id"), $d([])).get("state") !== "done"))) {
          g = Mob("goose", $get(q, "goose"), ...$get(q, "home"));
          { const $600 = "a goose", $601 = $get(q, "id"), $602 = $get(q, "home"), $603 = LAND;
            g.title = $600;
            g.goose = $601;
            g.home = $602;
            g.roam = $603;
          }
          $n.append(a.mobs, g);
        }
      }
      return null;
    },
    catch_goose: function (mob) {
      const self = this;
      let q, town;
      q = $get($get(self.world, "side"), $b.int(mob.goose));
      $n.remove(self.area.mobs, mob);
      self.flags.add(("goose:" + $get(q, "id")));
      self.tally("geese");
      town = $get($get($get(self.world, "towns"), $get(q, "town")), "name");
      self.say($fmt1("You scoop up %s the goose. She honks indignantly and nips your ear.", $get(q, "goose")), "quest");
      self.say(($in($get(q, "id"), self.side) ? $fmt("Take her home to %s in %s.", [$get(q, "giver"), town]) : $fmt1("Someone in %s must be missing her.", town)), "info");
      self.sound.play("gold");
      self.render();
      return null;
    },
    errand_ready: function (qid) {
      const self = this;
      let q, st;
      q = $get($get(self.world, "side"), $b.int(qid));
      st = self.side.get(qid, $d([]));
      if (($get(q, "kind") === "hunt")) {
        return $ge(st.get("count", 0), $get(q, "count"));
      }
      if (($get(q, "kind") === "fetch")) {
        return $in(("item:" + qid), self.flags);
      }
      if (($get(q, "kind") === "goose")) {
        return $in(("goose:" + qid), self.flags);
      }
      return false;
    },
    errand: function (mob) {
      const self = this;
      let q, st, town, here, text, d, t;
      q = $get($get(self.world, "side"), $b.int(mob.quest));
      st = self.side.get($get(q, "id"));
      if (($T(st) && ($get(st, "state") === "done"))) {
        self.npc_say(mob, "Thou hast done me a great kindness already. Thank thee!");
        return null;
      }
      if ((st == null)) {
        $set(self.side, $get(q, "id"), $d(["state", "active", "count", 0]));
        self.npc_say(mob, errand_text(self.world, q));
        if (($get(q, "kind") === "deliver")) {
          self.say($fmt1("You take %s.", $get(q, "item")), "info");
        }
        if ($T(self.errand_ready($get(q, "id")))) {
          self.finish_errand(mob);
        } else {
          self.say("(Errand accepted. Press J to see your journal.)", "info");
        }
        self.save();
        return null;
      }
      if ($T(self.errand_ready($get(q, "id")))) {
        self.finish_errand(mob);
        return null;
      }
      town = $get($get(self.world, "towns"), $get(q, "town"));
      here = [$get(town, "x"), $get(town, "y")];
      if (($get(q, "kind") === "hunt")) {
        text = $fmt("Thou hast slain %d of the %d %s so far. Keep at it!", [$get(st, "count"), $get(q, "count"), plural($get(MONSTERS, $get(q, "monster")).name)]);
      } else if (($get(q, "kind") === "fetch")) {
        d = $get($get(self.world, "dungeons"), $get(q, "dungeon"));
        text = $fmt("Hast thou found %s? It's in %s, on level %d.", [$get(q, "item"), $get(d, "name"), $get(q, "level")]);
      } else if (($get(q, "kind") === "goose")) {
        text = $fmt("Hast thou found %s? She was last seen %s of town.", [$get(q, "goose"), where(here, $get(q, "home"))]);
      } else {
        t = $get($get(self.world, "towns"), $get(q, "to_town"));
        text = $fmt("Hast thou delivered it yet? %s is %s in %s.", [$get(q, "to"), $get(SHOP_TITLES, $get(q, "to_shop")), $get(t, "name")]);
      }
      self.npc_say(mob, text);
      return null;
    },
    reward: function (q) {
      const self = this;
      let p;
      p = self.p;
      { const $604 = p, $605 = "gold"; $set($604, $605, $iadd($get($604, $605), $get(q, "gold"))); }
      { const $606 = p, $607 = "xp"; $set($606, $607, $iadd($get($606, $607), $get(q, "xp"))); }
      $set($get(self.side, $get(q, "id")), "state", "done");
      self.tally("errands");
      self.say($fmt("(+%d gold, +%d xp)", [$get(q, "gold"), $get(q, "xp")]), "good");
      self.shell.after(200, $attr(self.sound, "play"), "quest");
      self.save();
      return null;
    },
    finish_errand: function (mob) {
      const self = this;
      let q, text;
      q = $get($get(self.world, "side"), $b.int(mob.quest));
      if (($get(q, "kind") === "hunt")) {
        text = "Thou hast done it! We can sleep soundly again.";
      } else if (($get(q, "kind") === "fetch")) {
        text = $fmt1("Thou found %s! I could hug thee. Sorry, is that too much?", $get(q, "item"));
      } else {
        text = $fmt("%s! Oh, my sweet girl! (%s honks, and bites %s.)", [$get(q, "goose"), $get(q, "goose"), $get(q, "giver")]);
      }
      self.npc_say(mob, (text + " Here's thy reward, as promised."));
      self.reward(q);
      return null;
    },
    deliver: function (mob) {
      const self = this;
      let q, st, giver_town;
      q = $get($get(self.world, "side"), $b.int(mob.recipient));
      st = self.side.get($get(q, "id"));
      if ((!$T(st) || ($get(st, "state") !== "active"))) {
        return null;
      }
      giver_town = $get($get($get(self.world, "towns"), $get(q, "town")), "name");
      self.say($fmt("You hand over %s from %s.", [$get(q, "item"), $get(q, "giver")]), "info");
      self.npc_say(mob, $fmt("From %s in %s? How thoughtful! Here's %d gold for thy trouble.", [$get(q, "giver"), giver_town, $get(q, "gold")]));
      self.reward(q);
      return null;
    },
    journal: function () {
      const self = this;
      let w, castle, di, active, done, q, main, st, town, ready, what, lair, d;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      w = self.world;
      castle = $get(w, "castle");
      self.say("~ Journal ~", "quest");
      di = self.current_quest();
      if ($in("won", self.flags)) {
        main = $fmt1("Moosedain is defeated. %s is saved!", $get(w, "realm"));
      } else if ($in("moosedain_dead", self.flags)) {
        main = "Tell Lord Canadian that Moosedain is dead.";
      } else if ($in("final_quest", self.flags)) {
        lair = $get($get(w, "dungeons"), 5);
        main = $fmt1("Slay Moosedain in his lair, %s of the castle.", where(castle, [$get(lair, "x"), $get(lair, "y")]));
      } else if ((di == null)) {
        main = "Bring the relics to Lord Canadian.";
      } else if ($in(di, self.held)) {
        main = $fmt1("Bring %s back to Lord Canadian.", $get($get($get(w, "dungeons"), di), "artifact"));
      } else {
        d = $get($get(w, "dungeons"), di);
        main = $fmt("Recover %s from %s, %s of the castle.", [$get(d, "artifact"), $get(d, "name"), where(castle, [$get(d, "x"), $get(d, "y")])]);
      }
      self.say(("Quest: " + main), "talk");
      active = (($608) => {
        const $r = [];
        let q;
        for (const $609 of $608) {
          q = $609;
          if (!((self.side.get($get(q, "id"), $d([])).get("state") === "active"))) continue;
          $r.push(q);
        }
        return $r;
      })($get(w, "side"));
      done = $b.sum((($610) => {
        const $r = [];
        let v;
        for (const $611 of $610) {
          v = $611;
          $r.push(($get(v, "state") === "done"));
        }
        return $r;
      })(self.side.values()));
      for (const $612 of active) {
        q = $612;
        st = $get(self.side, $get(q, "id"));
        town = $get($get($get(w, "towns"), $get(q, "town")), "name");
        if (($get(q, "kind") === "hunt")) {
          what = $fmt("slay %d %s (%d so far)", [$get(q, "count"), plural($get(MONSTERS, $get(q, "monster")).name), $get(st, "count")]);
        } else if (($get(q, "kind") === "fetch")) {
          d = $get($get(w, "dungeons"), $get(q, "dungeon"));
          what = $fmt("find %s in %s, level %d", [$get(q, "item"), $get(d, "name"), $get(q, "level")]);
        } else if (($get(q, "kind") === "goose")) {
          what = $fmt("catch %s the goose, %s of %s", [$get(q, "goose"), where([$get($get($get(w, "towns"), $get(q, "town")), "x"), $get($get($get(w, "towns"), $get(q, "town")), "y")], $get(q, "home")), town]);
        } else {
          what = $fmt("take %s to %s, %s in %s", [$get(q, "item"), $get(q, "to"), $get(SHOP_TITLES, $get(q, "to_shop")), $get($get($get(w, "towns"), $get(q, "to_town")), "name")]);
        }
        ready = self.errand_ready($get(q, "id"));
        self.say($fmt("Errand for %s in %s: %s%s", [$get(q, "giver"), town, what, ($T(ready) ? " (done: return for thy reward)" : "")]), "talk");
      }
      if (!$T(active)) {
        self.say("No errands under way. Townsfolk who need HELP will say so.", "info");
      }
      if ($T(done)) {
        self.say($fmt("Errands completed: %d of %d.", [done, $b.len($get(w, "side"))]), "info");
      }
      return null;
    },
    offers: function (mob) {
      const self = this;
      let s, p;
      { const $613 = mob.shop, $614 = self.p;
        s = $613;
        p = $614;
      }
      if (($get(s, "kind") === "weapon")) {
        return (($615) => {
          const $r = [];
          let n;
          for (const $616 of $615) {
            n = $616;
            $r.push([$fmt1("%s (%d-%d)", $add([n], $get(WEAPONS, n).dmg)), $get(WEAPONS, n).price, "weapon", n]);
          }
          return $r;
        })($get(s, "stock"));
      }
      if (($get(s, "kind") === "armor")) {
        return (($617) => {
          const $r = [];
          let n;
          for (const $618 of $617) {
            n = $618;
            $r.push([$fmt("%s (AC %d)", [n, $get(ARMOURS, n).ac]), $get(ARMOURS, n).price, "armor", n]);
          }
          return $r;
        })($get(s, "stock"));
      }
      if (($get(s, "kind") === "healer")) {
        return [["Healing potion", 25, "potion", null], ["Cure poison", 15, "cure", null], ["Heal all wounds", $max2(5, $sub($get(p, "maxhp"), $get(p, "hp"))), "heal", null]];
      }
      if (($get(s, "kind") === "inn")) {
        return [["A room for the night", (8 + $mul(4, $get(p, "level"))), "room", null]];
      }
      if (($get(s, "kind") === "tavern")) {
        return [["Rations (50 meals)", 15, "food", null], ["A mug of ale", 2, "ale", null]];
      }
      if (($get(s, "kind") === "outfitter")) {
        return [["Canoe", 100, "canoe", null], ["Hockey puck sling", 40, "sling", null], ["20 hockey pucks", 10, "pucks", null], ["Rations (50 meals)", 15, "food", null]];
      }
      if (($get(s, "kind") === "mage")) {
        return (($619) => {
          const $r = [];
          let n;
          for (const $620 of $619) {
            n = $620;
            $r.push([$fmt("Spellbook: %s (%d MP)", [n, $get(SPELLS, n).mp]), $get(SPELLS, n).price, "spell", n]);
          }
          return $r;
        })($get(s, "stock"));
      }
      return [["Rations (50 meals)", 18, "food", null], ["Healing potion", 30, "potion", null]];
    },
    list_offers: function (mob) {
      const self = this;
      let i, label, price, _;
      self.npc_say(mob, "Here's what I have:");
      { let $621n = 1; for (const $621 of self.offers(mob)) {
        i = $621n++;
        const $622 = $u($621);
        label = $622[0];
        price = $622[1];
        _ = $622[2];
        _ = $622[3];
        self.say($fmt("   %d) %-24s %5d gold", [i, label, price]), "gold");
      } }
      self.say($fmt1("You have %d gold.", $get(self.p, "gold")), "info");
      $set(self.talk, "mode", "buy");
      self.shell.set_prompt("Which one (number)?");
      return null;
    },
    buy: function (mob, n) {
      const self = this;
      let p, offers, label, price, kind, arg, trade, cost, h, t, here;
      p = self.p;
      offers = self.offers(mob);
      if (!(((1 <= n) && (n <= $b.len(offers))))) {
        self.npc_say(mob, "Sorry, I don't have that.");
        return null;
      }
      {
        const $623 = $get(offers, (n - 1));
        const $624 = $u($623);
        label = $624[0];
        price = $624[1];
        kind = $624[2];
        arg = $624[3];
      }
      if (((kind === "weapon") && $le($get(WEAPONS, arg).price, $get(WEAPONS, $get(p, "weapon")).price))) {
        self.npc_say(mob, $fmt1("That's no better than thy %s!", $get(p, "weapon")));
        return null;
      }
      if (((kind === "armor") && $le($get(ARMOURS, arg).price, $get(ARMOURS, $get(p, "armor")).price))) {
        self.npc_say(mob, $fmt1("That's no better than thy %s!", $get(p, "armor")));
        return null;
      }
      if (((kind === "canoe" || kind === "sling") && $T($get(p, kind)))) {
        self.npc_say(mob, "Thou hast one already!");
        return null;
      }
      if (((kind === "spell") && $in(arg, $get(p, "spells")))) {
        self.npc_say(mob, "Thou knowest that spell already.");
        return null;
      }
      if (((kind === "cure") && !($T($get(p, "poison"))))) {
        self.npc_say(mob, "Thou art not poisoned. Lucky thee!");
        return null;
      }
      if (((kind === "heal") && $ge($get(p, "hp"), $get(p, "maxhp")))) {
        self.npc_say(mob, "Thou art not hurt.");
        return null;
      }
      trade = 0;
      if ((kind === "weapon")) {
        trade = Math.floor($get(WEAPONS, $get(p, "weapon")).price / 2);
      } else if ((kind === "armor")) {
        trade = Math.floor($get(ARMOURS, $get(p, "armor")).price / 2);
      }
      cost = (price - trade);
      if ((cost > $get(p, "gold"))) {
        self.npc_say(mob, "Sorry, thou canst not afford that.");
        return null;
      }
      { const $625 = p, $626 = "gold"; $set($625, $626, ($get($625, $626) - cost)); }
      self.sound.play("gold");
      if ((kind === "weapon")) {
        if (trade) {
          self.npc_say(mob, $fmt("I'll take thy %s in trade, %d gold off.", [$get(p, "weapon"), trade]));
        }
        $set(p, "weapon", arg);
        self.npc_say(mob, $fmt1("Here is thy %s. Use it well!", arg));
      } else if ((kind === "armor")) {
        if (trade) {
          self.npc_say(mob, $fmt("I'll take thy %s in trade, %d gold off.", [$get(p, "armor"), trade]));
        }
        $set(p, "armor", arg);
        self.npc_say(mob, $fmt1("Thy %s fits thee perfectly.", arg));
      } else if ((kind === "potion")) {
        { const $627 = p, $628 = "potions"; $set($627, $628, ($get($627, $628) + 1)); }
        self.npc_say(mob, "One healing potion. Drink it with P.");
      } else if ((kind === "cure")) {
        $set(p, "poison", false);
        self.npc_say(mob, "The poison is gone from thy blood.");
      } else if ((kind === "heal" || kind === "room")) {
        $set(p, "hp", $get(p, "maxhp"));
        self.npc_say(mob, ((kind === "heal") ? "Thy wounds are healed." : "Thou sleepest soundly, and wakest refreshed."));
        if ((kind === "room")) {
          $set(p, "mp", max_mp(p));
          h = (Math.floor($mul(self.turn, 24) / DAY) + 8);
          h = (((Math.floor(h / 24) + ($modn(h, 24) >= 8)) * 24) + 8);
          self.turn = Math.floor(((h - 8) * DAY) / 24);
          self.say($fmt1("It is morning, day %d.", $get(self.clock(), 0)), "info");
        }
      } else if ((kind === "canoe")) {
        $set(p, "canoe", true);
        self.npc_say(mob, "A fine cedar canoe! Carry it on thy back, and paddle out wherever there's water. Portage, we call it.");
      } else if ((kind === "sling")) {
        $set(p, "sling", true);
        { const $629 = p, $630 = "pucks"; $set($629, $630, ($get($629, $630) + 10)); }
        self.npc_say(mob, "Here's a sling, and ten pucks to start. Press F to fire.");
      } else if ((kind === "pucks")) {
        { const $631 = p, $632 = "pucks"; $set($631, $632, ($get($631, $632) + 20)); }
        self.npc_say(mob, "Twenty pucks. Keep thy head up!");
      } else if ((kind === "spell")) {
        $n.append($get(p, "spells"), arg);
        self.npc_say(mob, $fmt1("The %s spell: study it well. Press C to cast.", arg));
      } else if ((kind === "food")) {
        { const $633 = p, $634 = "food"; $set($633, $634, ($get($633, $634) + 50)); }
        self.npc_say(mob, "Fifty meals of rations. Don't eat them all at once!");
      } else if ((kind === "ale")) {
        t = ((self.area.kind === "town") ? $get($get(self.world, "towns"), $get(self.area.key, 1)) : null);
        here = ($T(t) ? [$get(t, "x"), $get(t, "y")] : $get(self.world, "castle"));
        self.npc_say(mob, ("Cheers! Here's what I hear: " + random.choice(town_rumours(self.world, here))));
      }
      self.render_chrome();
      return null;
    },
    lord_greet: function (mob) {
      const self = this;
      let p, di, raised, g, d, gold, xp, gain, k;
      p = self.p;
      if ($T($get(p, "beaver"))) {
        self.say("You waddle up to the throne.", "info");
        self.npc_say(mob, $fmt1("Goodness, a beaver! Wait... those eyes... %s, is that thee? One of Moosedain's wood witches, I'll wager. Hold still, sorry, this might tickle.", $get(p, "name")));
        $set(p, "beaver", false);
        self.say("Lord Canadian waves his sceptre. You grow taller, your tail shrinks away, and wood looks much less tasty. You are yourself again!", "quest");
        self.sound.play("level");
      } else {
        self.say("You kneel before Lord Canadian.", "info");
      }
      for (const $635 of $b.list(self.held)) {
        di = $635;
        d = $get($get(self.world, "dungeons"), di);
        $n.remove(self.held, di);
        self.returned.add(di);
        { const $636 = $mul(150, $get(d, "tier")), $637 = $mul(100, $get(d, "tier"));
          gold = $636;
          xp = $637;
        }
        { const $638 = p, $639 = "gold"; $set($638, $639, $iadd($get($638, $639), gold)); }
        { const $640 = p, $641 = "xp"; $set($640, $641, $iadd($get($640, $641), xp)); }
        self.npc_say(mob, $fmt("Thou hast recovered %s! Canada... er, %s thanks thee. Take this reward of %d gold.", [$get(d, "artifact"), $get(self.world, "realm"), gold]));
        self.say($fmt("(+%d xp, +%d gold)", [xp, gold]), "good");
        self.sound.play("quest");
      }
      raised = false;
      g = $get(CLASSES.get($get(p, "class"), $get(CLASSES, "Fighter")), "gain");
      while ((($get(p, "level") < MAX_LEVEL) && $ge($get(p, "xp"), xp_needed($get(p, "level"))))) {
        { const $642 = p, $643 = "level"; $set($642, $643, ($get($642, $643) + 1)); }
        gain = random.randint(...$get(g, "hp"));
        { const $644 = p, $645 = "maxhp"; $set($644, $645, $iadd($get($644, $645), gain)); }
        for (const $646 of ["str", "dex", "int"]) {
          k = $646;
          { const $647 = p, $648 = k; $set($647, $648, $iadd($get($647, $648), $add($get(g, k), random.randint(0, 1)))); }
        }
        raised = true;
        self.say($fmt("Thou art now level %d! (+%d max HP)", [$get(p, "level"), gain]), "quest");
      }
      if ($T(raised)) {
        self.shell.after(300, $attr(self.sound, "play"), "level");
      }
      if (($lt($get(p, "hp"), $get(p, "maxhp")) || $T($get(p, "poison")) || $lt($get(p, "mp"), max_mp(p)))) {
        $set(p, "hp", $get(p, "maxhp"));
        $set(p, "mp", max_mp(p));
        $set(p, "poison", false);
        self.say("Lord Canadian lays his hands upon thee. Thy wounds are healed.", "good");
      }
      if (($in("moosedain_dead", self.flags) && !$in("won", self.flags))) {
        self.flags.add("won");
        self.npc_say(mob, $fmt1("Moosedain is defeated! %s is saved! I declare a holiday, with fireworks and pancakes. And sorry it took so long to thank thee properly.", $get(self.world, "realm")));
        self.show_feast();
        self.shell.after(300, $attr(self.sound, "play"), "quest");
        self.save();
        return null;
      }
      self.npc_say(mob, $fmt1("Welcome, %s! How may I help thee, eh? (Ask me about thy QUEST.)", $get(p, "name")));
      self.save();
      return null;
    },
    show_feast: function () {
      const self = this;
      self.pages = self.feast_pages();
      self.page = 0;
      self.overlay = "won";
      self.render();
      return null;
    },
    current_quest: function () {
      const self = this;
      let di;
      for (const $649 of $get(self.world, "quests")) {
        di = $649;
        if (!$in(di, self.returned)) {
          return di;
        }
      }
      return null;
    },
    lord_reply: function (w) {
      const self = this;
      let p, world, k, castle, di, lair, spot, d, held, n;
      { const $650 = self.p, $651 = self.world;
        p = $650;
        world = $651;
      }
      k = $slice($get($n.split(w), 0), null, 4);
      castle = $get(world, "castle");
      if ((k === "name")) {
        return $fmt1("I am Lord Canadian, ruler of %s. Sorry, I should have introduced myself sooner.", $get(world, "realm"));
      }
      if ((k === "job")) {
        return "I rule this fair and chilly land. Mostly I apologise to people. Thou couldst help me with a QUEST.";
      }
      if ((k === "ques" || k === "miss" || k === "task")) {
        di = self.current_quest();
        if ((di != null)) {
          d = $get($get(world, "dungeons"), di);
          held = ($in(di, self.held) ? " Thou hast it already, it seems: bring it here!" : "");
          n = $b.len(self.returned);
          return $fmt("%s relics were stolen by the minions of MOOSEDAIN; %d of 4 are home again. %s has carried off %s to %s, %s of my castle. Recover it, I beg thee!%s", ["Four", n, $get(d, "boss"), $get(d, "artifact"), $get(d, "name"), where(castle, [$get(d, "x"), $get(d, "y")]), held]);
        }
        lair = $get($get(world, "dungeons"), 5);
        spot = where(castle, [$get(lair, "x"), $get(lair, "y")]);
        if (!$in("final_quest", self.flags)) {
          self.flags.add("final_quest");
          if ($lt($get(WEAPONS, $get(p, "weapon")).price, $get(WEAPONS, "Maple Blade").price)) {
            $set(p, "weapon", "Maple Blade");
          }
          self.sound.play("quest");
          self.save();
          return $fmt1("All four relics are home! From their power I have forged the MAPLE BLADE: take it, for only it can harm Moosedain. His lair lies %s. The ice that sealed it has melted. Go, and end his wickedness!", spot);
        }
        return $fmt1("Moosedain's lair lies %s. Only the Maple Blade can harm him. Go!", spot);
      }
      if ((k === "witc" || k === "beav" || k === "curs")) {
        return "The wood witches lurk in the deep forests and turn travellers into beavers. Come to me if it happens to thee, and I shall set thee right.";
      }
      if ((k === "moos" || k === "evil" || k === "enem")) {
        return "Moosedain the Wicked, a sorcerer with the head of a moose and the manners of a goose. He sends his minions to plunder my realm. Only the MAPLE BLADE can harm him.";
      }
      if ((k === "mapl")) {
        return "The Maple Blade can be forged only from the power of the four stolen relics. Ask me about thy QUEST.";
      }
      if ((k === "heal" || k === "help")) {
        return "I have healed thee. Always happy to help, eh?";
      }
      if ((k === "leve" || k === "expe" || k === "trai")) {
        if (($get(p, "level") >= MAX_LEVEL)) {
          return "Thou art as mighty as any hero can be!";
        }
        return $fmt1("Return when thou hast gained experience and I shall raise thy level. Thou needest %d more experience.", $sub(xp_needed($get(p, "level")), $get(p, "xp")));
      }
      if ($in(k, ["cana", $slice($n.lower($get(world, "realm")), null, 4)])) {
        return "True north, strong and... well, chilly.";
      }
      if ((k === "syru")) {
        return "Never trust a man with no syrup on his pancakes.";
      }
      if ((k === "sorr")) {
        return "No, I'm sorry.";
      }
      if ((k === "hock")) {
        return "The royal team hasn't won the cup in years. Sorry.";
      }
      if ((k === "brit")) {
        return "Lord who? Some fellow across the sea, I believe. Never heard of him. He sounds very sure of himself.";
      }
      return null;
    },
    layout: function () {
      const self = this;
      let scr, scale, ts, W, H, cols, rows, ox, oy;
      if (!($b.hasattr(self, "area"))) {
        return null;
      }
      scr = self.screen;
      scale = self.auto_scale();
      if (!$eq(scale, self.scale)) {
        self.scale = scale;
        scr.set_scale(scale);
      }
      ts = $mul(16, self.scale);
      {
        const $652 = scr.size();
        const $653 = $u($652);
        W = $653[0];
        H = $653[1];
      }
      { const $654 = $max2(W, $mul(ts, 5)), $655 = $max2(H, $mul(ts, 5));
        W = $654;
        H = $655;
      }
      { const $656 = Math.floor(W / ts), $657 = Math.floor(H / ts);
        cols = $656;
        rows = $657;
      }
      cols = (cols - (1 - $modn(cols, 2)));
      rows = (rows - (1 - $modn(rows, 2)));
      { const $658 = Math.floor($sub(W, $mul(cols, ts)) / 2), $659 = Math.floor($sub(H, $mul(rows, ts)) / 2);
        ox = $658;
        oy = $659;
      }
      self.view = [cols, rows, ox, oy, ts];
      scr.grid(cols, rows, ox, oy, ts);
      self.shown = $mul([[null, null]], (cols * rows));
      self.render();
      return null;
    },
    line_clear: function (a, x0, y0, x1, y1) {
      const _self = this;
      let dx, dy, sx, sy, err, x, y, e2;
      { const $660 = $b.abs($sub(x1, x0)), $661 = -($b.abs($sub(y1, y0)));
        dx = $660;
        dy = $661;
      }
      { const $662 = ($lt(x0, x1) ? 1 : -1), $663 = ($lt(y0, y1) ? 1 : -1);
        sx = $662;
        sy = $663;
      }
      err = (dx + dy);
      { const $664 = x0, $665 = y0;
        x = $664;
        y = $665;
      }
      while (!$eq([x, y], [x1, y1])) {
        if ((!$eq([x, y], [x0, y0]) && $in($get($get(a.grid, y), x), a.opaque))) {
          return false;
        }
        e2 = (2 * err);
        if ((e2 >= dy)) {
          err = (err + dy);
          x = (x + sx);
        }
        if ((e2 <= dx)) {
          err = (err + dx);
          y = (y + sy);
        }
      }
      return true;
    },
    clock: function () {
      const self = this;
      let h;
      h = (Math.floor($mul(self.turn, 24) / DAY) + 8);
      return [(Math.floor(h / 24) + 1), $modn(h, 24)];
    },
    phase: function () {
      const self = this;
      let h;
      h = $get(self.clock(), 1);
      return (((h >= 21) || (h < 5)) ? "night" : ((h < 7) ? "dawn" : ((h >= 19) ? "dusk" : "day")));
    },
    light_radius: function () {
      const self = this;
      let a, bonus, ph;
      a = self.area;
      bonus = (($get(self.p, "light") > 0) ? 3 : 0);
      if ($T(a.dark)) {
        return (LIGHT_RADIUS + bonus);
      }
      ph = self.phase();
      if ((ph === "day")) {
        return null;
      }
      if ((a.kind === "world")) {
        return (((ph === "night") ? 4 : 8) + bonus);
      }
      return (((ph === "night") ? 6 : 10) + bonus);
    },
    compute_visible: function () {
      const self = this;
      let a, cols, rows, px, py, r, r2, vis, y, x;
      a = self.area;
      { const $666 = $get(self.view, 0), $667 = $get(self.view, 1);
        cols = $666;
        rows = $667;
      }
      {
        const $668 = self.pos;
        const $669 = $u($668);
        px = $669[0];
        py = $669[1];
      }
      r = self.light_radius();
      r2 = ($T(r) ? $mul(r, r) : null);
      vis = new $S();
      for (let $670 = Math.max(0, (py - Math.floor(rows / 2))), $670e = $min2(a.h, ((py + Math.floor(rows / 2)) + 1)); $670 < $670e; $670 += 1) {
        y = $670;
        for (let $671 = Math.max(0, (px - Math.floor(cols / 2))), $671e = $min2(a.w, ((px + Math.floor(cols / 2)) + 1)); $671 < $671e; $671 += 1) {
          x = $671;
          if (($T(r2) && ((Math.pow((x - px), 2) + Math.pow((y - py), 2)) > r2))) {
            continue;
          }
          if ($T(self.line_clear(a, px, py, x, y))) {
            vis.add([x, y]);
            $set(a.seen, ($mul(y, a.w) + x), 1);
          }
        }
      }
      return vis;
    },
    render: function () {
      const self = this;
      let scr, a, cols, rows, px, py, vis, mobs, x0, y0, j, y, i, x, base, top, idx, old, t, m;
      if (!$T(self.shown)) {
        return null;
      }
      { const $672 = self.screen, $673 = self.area;
        scr = $672;
        a = $673;
      }
      { const $674 = $get(self.view, 0), $675 = $get(self.view, 1);
        cols = $674;
        rows = $675;
      }
      {
        const $676 = self.pos;
        const $677 = $u($676);
        px = $677[0];
        py = $677[1];
      }
      {
        const $678 = self.compute_visible();
        self.visible = $678;
        vis = $678;
      }
      mobs = (($679) => {
        const $r = new $D();
        let m;
        for (const $680 of $679) {
          m = $680;
          $r.set([m.x, m.y], m);
        }
        return $r;
      })(a.mobs);
      { const $681 = (px - Math.floor(cols / 2)), $682 = (py - Math.floor(rows / 2));
        x0 = $681;
        y0 = $682;
      }
      for (let $683 = 0, $683e = rows; $683 < $683e; $683 += 1) {
        j = $683;
        y = (y0 + j);
        for (let $684 = 0, $684e = cols; $684 < $684e; $684 += 1) {
          i = $684;
          x = (x0 + i);
          {
            const $685 = null;
            base = $685;
            top = $685;
          }
          if ($T(a.inside(x, y))) {
            t = $get($get(a.grid, y), x);
            if ($in([x, y], vis)) {
              base = self.framed(a.skin.get(t, t));
              m = mobs.get([x, y]);
              top = ($T(m) ? m.tile : a.items.get([x, y]));
            } else if (($T(a.dark) && $T($get(a.seen, ($mul(y, a.w) + x))))) {
              base = ("~" + a.skin.get(t, t));
            }
          } else if ($T(a.edge)) {
            base = self.framed(a.edge);
          }
          if (((x === px) && (y === py))) {
            top = ($T($get(self.p, "beaver")) ? "beaver" : ($in($get($get(a.grid, y), x), WATER) ? "canoe" : "avatar"));
          }
          top = self.framed(top);
          idx = ($mul(j, cols) + i);
          old = $get(self.shown, idx);
          if ($eq(old, [base, top])) {
            continue;
          }
          $set(self.shown, idx, [base, top]);
          if (!$eq(base, $get(old, 0))) {
            scr.cell(idx, 0, base);
          }
          if (!$eq(top, $get(old, 1))) {
            scr.cell(idx, 1, top);
          }
        }
      }
      scr.clear_overlay();
      if (!$in(self.overlay, PAGED)) {
        self.paged_for = null;
      }
      if ((self.overlay === "map")) {
        self.draw_map();
      } else if ((self.overlay === "help")) {
        self.draw_paged(HELP);
      } else if ((self.overlay === "won")) {
        if (!($T($getattr(self, "pages", null)))) {
          { const $686 = self.feast_pages(), $687 = 0;
            self.pages = $686;
            self.page = $687;
          }
        }
        self.draw_text_box($get(self.pages, self.page), ACCENT);
      } else if ((self.overlay === "phone")) {
        self.draw_text_box($get(self.pages, self.page), INK);
      }
      if ($T(self.menu)) {
        self.draw_menu();
      }
      self.render_chrome();
      return null;
    },
    flash: $f(function (x, y, tile = "hit") {
      const self = this;
      let cols, rows, ox, oy, ts, i, j, token, hide;
      {
        const $688 = self.view;
        const $689 = $u($688);
        cols = $689[0];
        rows = $689[1];
        ox = $689[2];
        oy = $689[3];
        ts = $689[4];
      }
      i = ($sub(x, $get(self.pos, 0)) + Math.floor(cols / 2));
      j = ($sub(y, $get(self.pos, 1)) + Math.floor(rows / 2));
      if (!((((0 <= i) && (i < cols)) && ((0 <= j) && (j < rows))))) {
        return null;
      }
      self.fx_token = (self.fx_token + 1);
      token = self.fx_token;
      self.screen.sprite("fx", $add(ox, $mul(i, ts)), $add(oy, $mul(j, ts)), tile);
      hide = () => {
        if ($eq(token, self.fx_token)) {
          self.screen.sprite("fx", 0, 0, null);
        }
        return null;
      };
      self.shell.after(160, hide);
      return null;
    }, ["x", "y", "tile"]),
    draw_paged: function (text) {
      const self = this;
      let pages, body;
      if (!$eq($getattr(self, "paged_for", null), self.overlay)) {
        { const $690 = self.overlay, $691 = 0;
          self.paged_for = $690;
          self.text_page = $691;
        }
      }
      pages = self.text_pages(text);
      self.text_pages_n = $b.len(pages);
      self.text_page = $min2(self.text_page, ($b.len(pages) - 1));
      body = $get(pages, self.text_page);
      if (($b.len(pages) > 1)) {
        body = $iadd(body, $fmt("\n\n(Page %d of %d. %s)", [(self.text_page + 1), $b.len(pages), ((self.text_page < ($b.len(pages) - 1)) ? "Tap or Space for more, Left to go back" : "Tap or Space to close, Left to go back")]));
      }
      self.draw_text_box(body);
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let W, H, lh, room, paras, cur, line, pages, page, para;
      {
        const $692 = self.screen.size();
        const $693 = $u($692);
        W = $693[0];
        H = $693[1];
      }
      lh = $max2(1, self.screen.linespace(F(...MONO)));
      room = Math.max(6, (Math.trunc(((H - 40) / lh)) - 3));
      { const $694 = [], $695 = [];
        paras = $694;
        cur = $695;
      }
      for (const $696 of $n.split(text, "\n")) {
        line = $696;
        if ($T($n.strip(line))) {
          $n.append(cur, line);
        } else if ($T(cur)) {
          $n.append(paras, cur);
          cur = [];
        }
      }
      if ($T(cur)) {
        $n.append(paras, cur);
      }
      { const $697 = [], $698 = [];
        pages = $697;
        page = $698;
      }
      for (const $699 of paras) {
        para = $699;
        while (($b.len(para) > room)) {
          if ($T(page)) {
            $n.append(pages, page);
            page = [];
          }
          $n.append(pages, $slice(para, null, room));
          para = $slice(para, room);
        }
        if (($T(page) && ((($b.len(page) + 1) + $b.len(para)) > room))) {
          $n.append(pages, page);
          page = [];
        }
        page = $add($add(page, ($T(page) ? [""] : [])), para);
      }
      if ($T(page)) {
        $n.append(pages, page);
      }
      return $or((($700) => {
        const $r = [];
        let p;
        for (const $701 of $700) {
          p = $701;
          $r.push($n.join("\n", p));
        }
        return $r;
      })(pages), () => [""]);
    },
    draw_text_box: function (text, color = INK) {
      const self = this;
      let scr, W, H, w, h, x0, y0;
      scr = self.screen;
      {
        const $702 = scr.size();
        const $703 = $u($702);
        W = $703[0];
        H = $703[1];
      }
      {
        const $704 = scr.text_size(text, F(...MONO));
        const $705 = $u($704);
        w = $705[0];
        h = $705[1];
      }
      { const $706 = ($sub(W, w) / 2), $707 = ($sub(H, h) / 2);
        x0 = $706;
        y0 = $707;
      }
      $K(scr.rect, scr, [(x0 - 20), (y0 - 16), ((x0 + w) + 20), ((y0 + h) + 16)], {fill: PANEL, outline: ACCENT, width: 2});
      scr.text((W / 2), (H / 2), text, F(...MONO), color);
      return null;
    },
    draw_map: function () {
      const self = this;
      let scr, a, W, H, rows, y, z, mx, my, px, py, row, x, t;
      { const $709 = self.screen, $710 = self.world_area;
        scr = $709;
        a = $710;
      }
      {
        const $711 = scr.size();
        const $712 = $u($711);
        W = $712[0];
        H = $712[1];
      }
      rows = [];
      for (let $713 = 0, $713e = WORLD_H; $713 < $713e; $713 += 1) {
        y = $713;
        row = [];
        for (let $714 = 0, $714e = WORLD_W; $714 < $714e; $714 += 1) {
          x = $714;
          if (!($T($get(a.seen, ((y * WORLD_W) + x))))) {
            $n.append(row, "#000000");
          } else {
            t = $get($get(a.grid, y), x);
            $n.append(row, $or(SITE_COLORS.get(t), () => $get(self.avg, t)));
          }
        }
        $n.append(rows, row);
      }
      z = Math.max(1, Math.floor($b.int($mul($min2(W, (H - 40)), 0.9)) / WORLD_W));
      $K(scr.rect, scr, [0, 0, W, H], {fill: "#000000"});
      { const $716 = Math.floor((W - (WORLD_W * z)) / 2), $717 = (Math.floor((H - (WORLD_H * z)) / 2) + 10);
        mx = $716;
        my = $717;
      }
      scr.map_image(rows, z, mx, my);
      {
        const $718 = ((self.area.kind === "world") ? self.pos : self.world_pos);
        const $719 = $u($718);
        px = $719[0];
        py = $719[1];
      }
      $K(scr.rect, scr, [((mx + $mul(px, z)) - 2), ((my + $mul(py, z)) - 2), ((mx + ((px + 1) * z)) + 2), ((my + ((py + 1) * z)) + 2)], {outline: "#ffff00", width: 2});
      scr.text((W / 2), (my - 14), $fmt1("Map of %s   (white: castle, red: towns, orange: dungeons; any key closes)", $get(self.world, "realm")), F(...MONO), ACCENT);
      return null;
    },
    render_chrome: function () {
      const self = this;
      let p, day, hour, need, lines, gear, di, cond, d, mark;
      p = self.p;
      self.shell.set_status(cap(self.area.name));
      {
        const $721 = self.clock();
        const $722 = $u($721);
        day = $722[0];
        hour = $722[1];
      }
      self.shell.set_clock($fmt("Day %d, %d %s (%s)", [day, ($modn((hour - 1), 12) + 1), ((hour < 12) ? "am" : "pm"), self.phase()]));
      need = (($get(p, "level") < MAX_LEVEL) ? $fmt1("%d", xp_needed($get(p, "level"))) : "max");
      lines = [$get(p, "name"), ("the " + $get(p, "class")), "", $fmt1("Level   %d", $get(p, "level")), $fmt("HP      %d/%d", [$max2(0, $get(p, "hp")), self.max_hp()]), $fmt("MP      %d/%d", [$get(p, "mp"), max_mp(p)]), $fmt("Str %d  Dex %d  Int %d", [$get(p, "str"), $get(p, "dex"), $get(p, "int")]), $fmt("XP      %d/%s", [$get(p, "xp"), need]), $fmt1("Gold    %d", $get(p, "gold")), $fmt1("Food    %d", $get(p, "food")), $fmt1("Potions %d", $get(p, "potions")), "", "Weapon", $fmt1("  %s (%d-%d)", ($T($get(p, "beaver")) ? $add(["Teeth"], BEAVER_BITE) : $add([$get(p, "weapon")], $get(WEAPONS, $get(p, "weapon")).dmg))), "Armour", $fmt("  %s (AC %d)", [($T($get(p, "beaver")) ? "Fur" : $get(p, "armor")), self.armour_ac()])];
      gear = $add(($T($get(p, "canoe")) ? ["Canoe"] : []), ($T($get(p, "sling")) ? [$fmt1("Sling, %d pucks", $get(p, "pucks"))] : []));
      if ($T(gear)) {
        lines = $iadd(lines, $add(["Gear"], (($723) => {
          const $r = [];
          let g;
          for (const $724 of $723) {
            g = $724;
            $r.push(("  " + g));
          }
          return $r;
        })(gear)));
      }
      if ($T($get(p, "spells"))) {
        lines = $iadd(lines, $add(["Spells"], (($725) => {
          const $r = [];
          let n;
          for (const $726 of $725) {
            n = $726;
            $r.push(("  " + n));
          }
          return $r;
        })($get(p, "spells"))));
      }
      lines = $iadd(lines, ["", $fmt1("Relics  %d/4", $b.len(self.returned))]);
      for (const $727 of $get(self.world, "quests")) {
        di = $727;
        d = $get($get(self.world, "dungeons"), di);
        mark = ($in(di, self.returned) ? "+" : ($in(di, self.held) ? "*" : "-"));
        $n.append(lines, $fmt(" %s %s", [mark, $slice($get(d, "artifact"), 4)]));
      }
      if ($in("moosedain_dead", self.flags)) {
        lines = $iadd(lines, ["", "Moosedain is slain!"]);
      } else if ($in("final_quest", self.flags)) {
        lines = $iadd(lines, ["", "Slay Moosedain!"]);
      }
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "beaver"))) {
        $n.append(cond, "BEAVER");
      }
      if (($get(p, "light") > 0)) {
        $n.append(cond, "GLOWING");
      }
      if ($T($get(p, "poison"))) {
        $n.append(cond, "POISONED");
      }
      if (($get(p, "food") <= 0)) {
        $n.append(cond, "STARVING");
      }
      if ((($728) => (0 < $728) && ($728 <= Math.floor(self.max_hp() / 4)))($get(p, "hp"))) {
        $n.append(cond, "BADLY HURT");
      }
      self.shell.set_condition($n.join("\n", cond));
      self.sound.tune = self.area.kind;
      return null;
    },
    blueberry: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "phone")) {
        self.overlay = null;
        self.render();
        return null;
      }
      self.menu = null;
      self.pages = [self.bb_todo(), self.bb_hero()];
      self.page = 0;
      self.overlay = "phone";
      self.sound.play("gold");
      self.render();
      return null;
    },
    bb_head: function (app) {
      const self = this;
      let day, hour;
      {
        const $729 = self.clock();
        const $730 = $u($729);
        day = $730[0];
        hour = $730[1];
      }
      return [$fmt("MIM BLUEBERRY  .ill  [|||]   Day %d, %d %s", [day, ($modn((hour - 1), 12) + 1), ((hour < 12) ? "am" : "pm")]), $mul("-", 46), app, ""];
    },
    todo: function () {
      const self = this;
      let w, p, f, castle, out, di, q, seen, d, lair, st, town, what;
      { const $731 = self.world, $732 = self.p, $733 = self.flags;
        w = $731;
        p = $732;
        f = $733;
      }
      castle = $get(w, "castle");
      out = [];
      for (const $734 of $get(w, "quests")) {
        di = $734;
        d = $get($get(w, "dungeons"), di);
        if ($in(di, self.returned)) {
          $n.append(out, [true, $fmt1("%s, home at the castle", cap($get(d, "artifact")))]);
        } else if ($in(di, self.held)) {
          $n.append(out, [false, $fmt1("Bring %s to Lord Canadian", $get(d, "artifact"))]);
        } else {
          $n.append(out, [false, $fmt("Recover %s from %s (%s of the castle; %s guards it)", [$get(d, "artifact"), $get(d, "name"), where(castle, [$get(d, "x"), $get(d, "y")]), $get(d, "boss")])]);
        }
      }
      if (($b.len(self.returned) === 4)) {
        lair = $get($get(w, "dungeons"), 5);
        $n.append(out, [$in("final_quest", f), "Take up the Maple Blade (ask Lord Canadian about thy QUEST)"]);
        if ($in("final_quest", f)) {
          $n.append(out, [$in("moosedain_dead", f), $fmt1("Slay Moosedain in his lair, %s of the castle", where(castle, [$get(lair, "x"), $get(lair, "y")]))]);
          $n.append(out, [$in("won", f), "Tell Lord Canadian the news"]);
        }
      }
      if ((($get(p, "level") < MAX_LEVEL) && $ge($get(p, "xp"), xp_needed($get(p, "level"))))) {
        $n.append(out, [false, $fmt1("Visit Lord Canadian: thou art ready for level %d", ($get(p, "level") + 1))]);
      }
      if ($T($get(p, "beaver"))) {
        $n.append(out, [false, "Have Lord Canadian lift the beaver curse"]);
      }
      if ($T($get(p, "poison"))) {
        $n.append(out, [false, "Cure the poison (a healer, or Lord Canadian)"]);
      }
      if (($get(p, "food") < 60)) {
        $n.append(out, [false, "Buy food (an inn or a tavern)"]);
      }
      if (!($T($get(p, "potions")))) {
        $n.append(out, [false, "Buy healing potions (the House of Healing)"]);
      }
      for (const $735 of $get(w, "side")) {
        q = $735;
        st = self.side.get($get(q, "id"), $d([]));
        if ((st.get("state") !== "active")) {
          continue;
        }
        town = $get($get(w, "towns"), $get(q, "town"));
        if (($get(q, "kind") === "hunt")) {
          what = $fmt("Slay %d %s for %s (%d so far)", [$get(q, "count"), plural($get(MONSTERS, $get(q, "monster")).name), $get(q, "giver"), st.get("count", 0)]);
        } else if (($get(q, "kind") === "fetch")) {
          what = $fmt("Find %s in %s, level %d, for %s", [$get(q, "item"), $get($get($get(w, "dungeons"), $get(q, "dungeon")), "name"), $get(q, "level"), $get(q, "giver")]);
        } else if (($get(q, "kind") === "goose")) {
          what = $fmt("Catch %s the goose, %s of %s", [$get(q, "goose"), where([$get(town, "x"), $get(town, "y")], $get(q, "home")), $get(town, "name")]);
        } else {
          what = $fmt("Take %s to %s, %s in %s", [$get(q, "item"), $get(q, "to"), $get(SHOP_TITLES, $get(q, "to_shop")), $get($get($get(w, "towns"), $get(q, "to_town")), "name")]);
        }
        if ($T(self.errand_ready($get(q, "id")))) {
          what = $iadd(what, $fmt(": DONE, back to %s in %s", [$get(q, "giver"), $get(town, "name")]));
        }
        $n.append(out, [false, what]);
      }
      seen = $b.sum((($736) => {
        const $r = [];
        let x, y;
        for (const $737 of $736) {
          const $738 = $u($737);
          x = $738[0];
          y = $738[1];
          if (!($in($fmt("inuk:%d,%d", [x, y]), f))) continue;
          $r.push(1);
        }
        return $r;
      })($get(w, "inukshuks")));
      if (($T($get(p, "canoe")) && (seen < $b.len($get(w, "inukshuks"))))) {
        $n.append(out, [false, $fmt("Paddle out to the inukshuks (%d of %d)", [seen, $b.len($get(w, "inukshuks"))])]);
      }
      return out;
    },
    bb_todo: function () {
      const self = this;
      let w, f, lines, done, text, di, lair, parts, msg;
      { const $739 = self.world, $740 = self.flags;
        w = $739;
        f = $740;
      }
      lines = self.bb_head("TO DO");
      for (const $741 of self.todo()) {
        const $742 = $u($741);
        done = $742[0];
        text = $742[1];
        parts = wrap(text, 42);
        lines = $iadd(lines, $add([$add(($T(done) ? "[x] " : "[ ] "), $get(parts, 0))], (($743) => {
          const $r = [];
          let x;
          for (const $744 of $743) {
            x = $744;
            $r.push(("    " + x));
          }
          return $r;
        })($slice(parts, 1))));
      }
      lines = $iadd(lines, ["", "BBM from Lord Canadian:"]);
      di = self.current_quest();
      lair = $get($get(w, "dungeons"), 5);
      if ($T($get(self.p, "beaver"))) {
        msg = $get(BBM, "beaver");
      } else if ($in("won", f)) {
        msg = $get(BBM, "won");
      } else if ($in("moosedain_dead", f)) {
        msg = $get(BBM, "dead");
      } else if ($in("final_quest", f)) {
        msg = $mod($get(BBM, "final"), where($get(w, "castle"), [$get(lair, "x"), $get(lair, "y")]));
      } else if ((!$T(self.returned) && !$T(self.held) && (self.turn < 40))) {
        msg = $get(BBM, "start");
      } else if (((di != null) && $in(di, self.held))) {
        msg = $mod($get(BBM, "held"), $get($get($get(w, "dungeons"), di), "artifact"));
      } else if ((di != null)) {
        msg = $mod($get(BBM, "relic"), $get($get($get(w, "dungeons"), di), "artifact"));
      } else {
        msg = $get(BBM, "start");
      }
      lines = $iadd(lines, (($745) => {
        const $r = [];
        let x;
        for (const $746 of $745) {
          x = $746;
          $r.push(("  " + x));
        }
        return $r;
      })(wrap(msg, 44)));
      lines = $iadd(lines, ["", "(Roll the trackball: any key, or a tap, for thy", "particulars.)"]);
      return $n.join("\n", lines);
    },
    bb_hero: function () {
      const self = this;
      let p, t, need, lines, gear;
      p = self.p;
      t = p.get("tally", $d([]));
      need = (($get(p, "level") < MAX_LEVEL) ? $fmt1("%d", xp_needed($get(p, "level"))) : "max");
      lines = self.bb_head("THY PARTICULARS");
      lines = $iadd(lines, [$fmt("%s the %s%s, level %d", [$get(p, "name"), $get(p, "class"), ($T($get(p, "beaver")) ? " (a BEAVER)" : ""), $get(p, "level")]), "", $fmt("HP %d/%d   MP %d/%d   XP %d/%s", [$max2(0, $get(p, "hp")), self.max_hp(), $get(p, "mp"), max_mp(p), $get(p, "xp"), need]), $fmt("Str %d   Dex %d   Int %d", [$get(p, "str"), $get(p, "dex"), $get(p, "int")]), $fmt("Gold %d   Food %d   Potions %d", [$get(p, "gold"), $get(p, "food"), $get(p, "potions")]), "", $fmt1("Weapon: %s", ($T($get(p, "beaver")) ? "Teeth" : $get(p, "weapon"))), $fmt("Armour: %s (AC %d)", [($T($get(p, "beaver")) ? "Fur" : $get(p, "armor")), self.armour_ac()])]);
      gear = $add(($T($get(p, "canoe")) ? ["a canoe"] : []), ($T($get(p, "sling")) ? [$fmt1("a sling and %d pucks", $get(p, "pucks"))] : []));
      if ($T(gear)) {
        lines = $iadd(lines, wrap(("Gear: " + $n.join(", ", gear)), 46));
      }
      if ($T($get(p, "spells"))) {
        lines = $iadd(lines, wrap(("Spells: " + $n.join(", ", $get(p, "spells"))), 46));
      }
      lines = $iadd(lines, ["", $fmt("Relics home: %d of 4.  Errands done: %d.", [$b.len(self.returned), t.get("errands", 0)]), $fmt("Foes defeated: %d.  Days abroad: %d.", [t.get("kills", 0), $get(self.clock(), 0)]), "", "(Any key, or a tap, puts it away.)"]);
      return $n.join("\n", lines);
    },
    feast_pages: function () {
      const self = this;
      let w, p, t, realm, feast, honours, kinds, key, need, title, titles, page2, rng, towns, after, later, town, text, helped, q, n, name;
      { const $747 = self.world, $748 = self.p;
        w = $747;
        p = $748;
      }
      t = p.get("tally", $d([]));
      realm = $get(w, "realm");
      feast = ["VICTORY!", "", $fmt1("Moosedain the Wicked is no more, and %s is saved.", realm), "", "Lord Canadian declares a holiday, and a feast:", "pancakes stacked to the rafters, maple syrup by", "the barrel, poutine, butter tarts, and fireworks", "over the castle. He apologises for the fireworks.", "", $fmt("Thou finished at level %d, after %d day%s abroad.", [$get(p, "level"), $get(self.clock(), 0), (($get(self.clock(), 0) === 1) ? "" : "s")]), "", "(Return, or a tap: the honours.)"];
      honours = [];
      kinds = (($749) => {
        const $r = [];
        let k, n;
        for (const $750 of $749) {
          const $751 = $u($750);
          k = $751[0];
          n = $751[1];
          if (!($n.startswith(k, "kill:"))) continue;
          $r.push([n, $slice(k, 5)]);
        }
        return $r;
      })(t.items());
      if ($T(kinds)) {
        {
          const $752 = $b.max(kinds);
          const $753 = $u($752);
          n = $753[0];
          name = $753[1];
        }
        if ((n >= 5)) {
          $n.append(honours, [(n / 5.0), $fmt("Slayer of %d %s", [n, cap(plural(name))])]);
        }
      }
      for (const $754 of HONOURS) {
        const $755 = $u($754);
        key = $755[0];
        need = $755[1];
        title = $755[2];
        n = t.get(key, 0);
        if ($ge(n, need)) {
          text = $mod(title, (($n.count(title, "%") === 2) ? [n, ((n === 1) ? "" : "s")] : [n]));
          $n.append(honours, [(n / $b.float(need)), text]);
        }
      }
      if (!($T(t.get("deaths")))) {
        $n.append(honours, [1.2, "The Undying (never once fell)"]);
      }
      if ((($get(p, "class") === "Mage") && !($T(t.get("kills"))))) {
        $n.append(honours, [3.0, "The Gentle Mage (no foe slain)"]);
      }
      $n.sort(honours, ((h) => -$get(h, 0)), null);
      titles = $or((($756) => {
        const $r = [];
        let h;
        for (const $757 of $756) {
          h = $757;
          $r.push($get(h, 1));
        }
        return $r;
      })($slice(honours, null, 5)), () => [$fmt1("Hero of %s (it says so on the scroll)", realm)]);
      page2 = ["THE ROYAL HONOURS", "", "Lord Canadian rises, clears his throat, apologises", "for clearing his throat, and names thee:", ""];
      page2 = $iadd(page2, (($758) => {
        const $r = [];
        let x;
        for (const $759 of $758) {
          x = $759;
          $r.push(("  * " + x));
        }
        return $r;
      })(titles));
      page2 = $iadd(page2, ["", "(Return, or a tap: what became of everyone.)"]);
      rng = random.Random($fmt1("%s:after", $get(w, "seed")));
      towns = (($760) => {
        const $r = [];
        let x;
        for (const $761 of $760) {
          x = $761;
          $r.push($get(x, "name"));
        }
        return $r;
      })($get(w, "towns"));
      rng.shuffle(towns);
      after = $b.list(TOWN_AFTER);
      rng.shuffle(after);
      later = ["WHAT BECAME OF EVERYONE", ""];
      later = $iadd(later, wrap($fmt1("Lord Canadian is still apologising. He has sent a sorry card to every household in %s, and one to Moosedain's mother.", realm), 50));
      for (const $762 of $b.zip($slice(towns, null, 3), after)) {
        const $763 = $u($762);
        town = $763[0];
        text = $763[1];
        later = $iadd(later, wrap((cap($mod(text, town)) + "."), 50));
      }
      helped = (($764) => {
        const $r = [];
        let q;
        for (const $765 of $764) {
          q = $765;
          if (!((self.side.get($get(q, "id"), $d([])).get("state") === "done"))) continue;
          $r.push(q);
        }
        return $r;
      })($get(w, "side"));
      for (const $766 of $slice(helped, null, 2)) {
        q = $766;
        town = $get($get($get(w, "towns"), $get(q, "town")), "name");
        if (($get(q, "kind") === "goose")) {
          later = $iadd(later, wrap($fmt1("%s the goose was made a Royal Goose, and bites only nobility now.", $get(q, "goose")), 50));
        } else {
          later = $iadd(later, wrap($fmt("%s of %s still tells anyone who'll listen how thou helped.", [$get(q, "giver"), town]), 50));
        }
      }
      later = $iadd(later, $add([""], wrap(rng.choice(CLIFFHANGERS), 50)));
      later = $iadd(later, ["", "Press N for a new world, or Escape to keep", "wandering."]);
      return [$n.join("\n", feast), $n.join("\n", page2), $n.join("\n", later)];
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
    next_page: function () {
      const self = this;
      let pages;
      if (($in(self.overlay, PAGED) && $T(self.turn_page(1)))) {
        return true;
      }
      pages = $getattr(self, "pages", null);
      if (($in(self.overlay, ["phone", "won"]) && $T(pages) && (self.page < ($b.len(pages) - 1)))) {
        self.page = (self.page + 1);
        self.render();
        return true;
      }
      return false;
    },
    toggle_map: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      self.overlay = ((self.overlay === "map") ? null : "map");
      self.render();
      return null;
    },
    show_help: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      self.overlay = ((self.overlay === "help") ? null : "help");
      self.render();
      return null;
    },
    zoom: function (d) {
      const self = this;
      let z;
      z = $max2(-2, $min2(2, $add(self.zoom_d, d)));
      if (!$eq(z, self.zoom_d)) {
        self.zoom_d = z;
        self.layout();
      }
      return null;
    },
    auto_scale: function () {
      const self = this;
      let short;
      short = $b.min(self.screen.size());
      return Math.max(1, Math.min(MAX_ZOOM, ($b.round((short / (16 * 13))) + self.zoom_d)));
    },
    on_resize: function () {
      const self = this;
      if ((self.fit_job != null)) {
        self.shell.cancel(self.fit_job);
      }
      self.fit_job = self.shell.after(80, $attr(self, "fit"));
      return null;
    },
    fit: function (force = false) {
      const self = this;
      let W, H, tall, u;
      self.fit_job = null;
      if (($T(self.shell.dialog_shrunk()) && !$T(force))) {
        return null;
      }
      {
        const $767 = self.shell.window_size();
        const $768 = $u($767);
        W = $768[0];
        H = $768[1];
      }
      if (((W < 100) || (H < 100))) {
        return null;
      }
      tall = $gt(H, $mul(W, 1.15));
      u = ($T(tall) ? Math.min((W / 620), (H / 1000)) : Math.min((W / 1000), (H / 740)));
      u = $mul($max2(0.6, $min2(4.0, u)), self.text_k);
      if ((!$T(force) && ($b.abs($sub(u, $get(UI, 0))) < 0.02) && $eq(tall, $getattr(self, "tall", null)))) {
        return null;
      }
      self.tall = tall;
      self.shell.set_ui_scale(u);
      self.shell.arrange(tall, W);
      if ($b.hasattr(self, "panel_lines")) {
        self.show_panel(self.panel_lines);
      }
      self.layout();
      return null;
    },
    show_panel: function (lines) {
      const self = this;
      let mid, cuts, cut, first, second;
      self.panel_lines = lines;
      if ((!$T(self.tall) || ($b.len(lines) < 8))) {
        self.shell.set_panel(lines);
        return null;
      }
      mid = Math.floor($b.len(lines) / 2);
      cuts = (($769) => {
        const $r = [];
        let i, line;
        for (const $770 of $769) {
          const $771 = $u($770);
          i = $771[0];
          line = $771[1];
          if (!(!($T($n.strip(line))))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(lines));
      cut = ($T(cuts) ? $b.min(cuts, ((i) => Math.abs((i - mid))), null) : mid);
      if ((Math.abs((cut - mid)) > Math.floor($b.len(lines) / 4))) {
        cut = mid;
      }
      { const $772 = $slice(lines, null, cut), $773 = $slice(lines, cut);
        first = $772;
        second = $773;
      }
      while (($T(second) && !($T($n.strip($get(second, 0)))))) {
        second = $slice(second, 1);
      }
      self.shell.set_panel(first, second);
      return null;
    },
    text_size: function (d) {
      const self = this;
      let i;
      i = $add($n.index(TEXT_SIZES, self.text_k), d);
      if (((0 <= i) && (i < $b.len(TEXT_SIZES)))) {
        self.text_k = $get(TEXT_SIZES, i);
        self.fit(true);
        self.say($fmt1("(Text size %d%%.)", $b.round($mul(self.text_k, 100))), "info");
      }
      return null;
    },
    toggle_mute: function () {
      const self = this;
      self.sound.muted = !$T(self.sound.muted);
      self.render_chrome();
      return null;
    },
    toggle_music: function () {
      const self = this;
      self.sound.music_off = !$T(self.sound.music_off);
      self.sound.tick();
      self.render_chrome();
      return null;
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ($in("won", self.flags)) {
        self.new_game();
        return null;
      }
      self.open_menu("Abandon this game, and start again in a whole new world?", [["Yes, a new world", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
  });
  $M.Game = Game;
  reach = (area, start, passable) => {
    let seen, q, x, y, dx, dy, n;
    { const $774 = new $S([start]), $775 = deque([start]);
      seen = $774;
      q = $775;
    }
    while ($T(q)) {
      {
        const $776 = q.popleft();
        const $777 = $u($776);
        x = $777[0];
        y = $777[1];
      }
      for (const $778 of DIRS) {
        const $779 = $u($778);
        dx = $779[0];
        dy = $779[1];
        n = [$add(x, dx), $add(y, dy)];
        if ((!$in(n, seen) && $T(area.inside(...n)) && $in($get($get(area.grid, $get(n, 1)), $get(n, 0)), passable))) {
          seen.add(n);
          $n.append(q, n);
        }
      }
    }
    return seen;
  };
  $M.reach = reach;
},
};
